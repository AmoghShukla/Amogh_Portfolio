"use client";

import { useState } from "react";

function Churn() {
  const [months, tenure] = useState(2);
  const [bill, charge] = useState(71);
  const [term, contract] = useState(0);
  const [net, service] = useState(1);
  const [support, toggle] = useState(false);
  // IBM Telco, stratified 80/20 split, seed 42. Tenure in years, bill in hundreds.
  const z = -0.67526499 - 0.37749726 * months / 12 + 0.93973939 * bill / 100
    + [0,-0.83541092,-1.55706112][term] + [0,0.84062913,-0.90685463][net]
    - (support && net !== 2 ? 0.46552365 : 0);
  const risk = Math.round(1000 / (1 + Math.exp(-z))) / 10;
  return <>
    <label>Tenure · {months} months<input type="range" min="1" max="72" value={months} onChange={e=>tenure(+e.target.value)}/></label>
    <label>Monthly bill · ${bill}<input type="range" min="19" max="119" value={bill} onChange={e=>charge(+e.target.value)}/></label>
    <label>Contract<select value={term} onChange={e=>contract(+e.target.value)}>
      <option value="0">Month-to-month</option><option value="1">One year</option><option value="2">Two years</option>
    </select></label>
    <label>Internet<select value={net} onChange={e=>service(+e.target.value)}>
      <option value="0">DSL</option><option value="1">Fiber optic</option><option value="2">None</option>
    </select></label>
    {net!==2 && <label><input type="checkbox" checked={support} onChange={e=>toggle(e.target.checked)}/> Technical support</label>}
    <output>Estimated churn probability · {risk}%<progress aria-label="Churn risk" max="100" value={risk}/></output>
    <p>This demo runs a smaller logistic regression model in your browser. The full API uses XGBoost and SHAP.</p>
  </>;
}

function Shipment() {
  const [limit,budget] = useState(500);
  const [cost,quote] = useState(650);
  const [auto,enable] = useState(true);
  const [approved,approve] = useState(false);
  const review = cost>limit || !auto;
  return <>
    <p>A shipment is delayed. Adjust the freight quote or approval limit to see who can approve recovery.</p>
    <label>Freight quote · ${cost}<input type="range" min="100" max="1200" step="50" value={cost} onChange={e=>{quote(+e.target.value);approve(false)}}/></label>
    <label>Approval limit · ${limit}<input type="range" min="100" max="1200" step="50" value={limit} onChange={e=>{budget(+e.target.value);approve(false)}}/></label>
    <label><input type="checkbox" checked={auto} onChange={e=>{enable(e.target.checked);approve(false)}}/> Auto-approve within budget</label>
    <output>{approved ? "Reviewer approved · Recovery scheduled" : !review ? "Within budget · Recovery scheduled automatically" : cost>limit ? "$"+(cost-limit)+" over budget · Review required" : "Automatic approval off · Review required"}</output>
    {review && <button type="button" className="btn" onClick={()=>approve(!approved)}>{approved?"Reset decision":"Simulate reviewer approval"}</button>}
  </>;
}

function Rules({exam}:{exam:boolean}) {
  const [available,setAvailable] = useState(true);
  const [valid,setValid] = useState(false);
  return <>
    <label><input type="checkbox" checked={available} onChange={e=>setAvailable(e.target.checked)}/> {exam?"Exam slot available":"Venue available"}</label>
    <label><input type="checkbox" checked={valid} onChange={e=>setValid(e.target.checked)}/> {exam?"Candidate eligible":"Both teams meet rest requirements"}</label>
    <output>{!available ? (exam?"Select a different exam slot":"Find a free venue") : !valid ? (exam?"Booking blocked · Eligibility required":"Reschedule · Insufficient rest") : (exam?"Candidate can book this slot":"Fixture can be scheduled")}</output>
  </>;
}

export default function ProjectLab({name,steps,decision}:{name:string;steps:string;decision:string}) {
  return <details className="lab">
    <summary>{name==="ChurnGuard"?"Try a prediction":"Try a simulation"}</summary>
    <div className="panel">
      <small>{name==="ChurnGuard"?"Local model":"Interactive example · simulated"}</small>
      {name==="ChurnGuard"?<Churn/>:name==="SupplyMind AI"?<Shipment/>:<Rules exam={name==="CertivaX"}/>}
    </div>
    <h4>How the full project works</h4>
    <ol>{steps.split("|").map(step=><li key={step}>{step}</li>)}</ol>
    {name === "ChurnGuard" && (
      <table>
        <caption>IBM Telco · 7,043 customers</caption>
        <thead><tr><th scope="col">Model</th><th scope="col">ROC-AUC</th></tr></thead>
        <tbody>
          <tr><th scope="row">Browser demo</th><td>0.832</td></tr>
          <tr><th scope="row">Full logistic baseline</th><td>0.848</td></tr>
          <tr><th scope="row">XGBoost API</th><td>0.838</td></tr>
        </tbody>
      </table>
    )}
    <p>{decision}</p>
  </details>;
}
