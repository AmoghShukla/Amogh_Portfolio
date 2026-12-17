"use client";

import { useState, useId, useRef, type PointerEvent } from "react";

// Keep the native range value clamped. Only the track stretches past its edge.
function stretch(event: PointerEvent<HTMLDivElement>) {
  const input=event.target;
  if(!(input instanceof HTMLInputElement) || input.type!=="range" || !event.buttons)return;
  const box=input.getBoundingClientRect();
  const left=event.clientX - box.left;
  const right=event.clientX - box.right;
  const overshoot=left<0 ? -left : Math.max(0,right);
  input.style.transformOrigin=left<0?"right":"left";
  input.style.setProperty("--stretch",String(1+12*Math.tanh(overshoot/85)/Math.max(1,box.width)));
}

function release(event:PointerEvent<HTMLDivElement>){
  if(event.target instanceof HTMLInputElement)event.target.style.removeProperty("--stretch");
}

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
    <output data-confirmed={approved}>{approved ? "Reviewer approved · Recovery scheduled" : !review ? "Within budget · Recovery scheduled automatically" : cost>limit ? "$"+(cost-limit)+" over budget · Review required" : "Automatic approval off · Review required"}</output>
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
  const id=useId();
  const [open,setOpen]=useState(false);
  const trigger=useRef<HTMLButtonElement>(null);
  const label=name==="ChurnGuard"?"Try a prediction":"Try a simulation";
  return <div className="lab" onKeyDown={event=>{
    if(event.key==="Escape"&&open){
      event.preventDefault();
      setOpen(false);
      trigger.current?.focus();
    }
  }}>
    <button className="lab-trigger" type="button" ref={trigger} aria-controls={id} aria-expanded={open} aria-label={(open?"Close demo":label)+" · "+name} onClick={()=>setOpen(!open)}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
        <path className="initial" d="M7 4v16l13-8z"/>
        <path className="confirmed" d="m6 6 12 12M6 18 18 6"/>
      </svg>
      {open?"Close demo":label}
    </button>
    <div id={id} className="lab-content" inert={!open} role="region" aria-label={name+" demo"}>
    <div className="lab-clip">
    <div className="panel" onPointerMove={stretch} onPointerUp={release} onPointerCancel={release} onLostPointerCapture={release}>
      <small>{name==="ChurnGuard"?"Local model":"Interactive example · simulated"}</small>
      {name==="ChurnGuard"?<Churn/>:name==="SupplyMind AI"?<Shipment/>:<Rules exam={name==="CertivaX"}/>}
    </div>
    <details className="implementation"><summary>How the full project works</summary>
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
  </details></div></div></div>;
}
