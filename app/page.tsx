import SmoothLinks from "@/components/SmoothLinks";
import ThemeToggle from "@/components/ThemeToggle";
import { resumes } from "./resumes";
import Image from "next/image";
import Activity from "@/components/Activity";

const github = "https://github.com/AmoghShukla";
const linkedin = "https://www.linkedin.com/in/amogh-shukla-57b1a7247/";
const email = "amoghshukla1616@gmail.com";
const projects = [
  [
    "SupplyMind AI",
    "supplymind-ai",
    "Shipment automation",
    "When shipments go off schedule, a five-stage Python workflow retrieves similar incidents, proposes a response and checks the budget before execution or human review.",
    "FastAPI,PostgreSQL,Python",
    "M12 3l9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5",
    "Detect a delay|Find similar incidents|Price a recovery plan|Check budget and approval",
    "The demo runs deterministically with seeded incidents. I can replay a delayed shipment, inspect each step and see why a plan went to a reviewer. Approved actions run against a simulated shipment.",
  ],
  [
    "ChurnGuard",
    "ChurnGuard-End-to-End-Customer-Churn-Prediction-System",
    "Applied ML",
    "To help retention teams prioritize outreach, I built an API that scores churn risk and shows the five factors with the strongest influence on each prediction.",
    "Python,FastAPI,SHAP",
    "M3 19h18M5 15l5-6 4 3 6-8M15 4h5v5",
    "Prepare customer data|Score with XGBoost|Explain with SHAP|Log the prediction",
    "On the 7,043-record IBM Telco dataset, logistic regression scored 0.848 ROC-AUC and XGBoost scored 0.838. I chose XGBoost for fast, per-customer explanations with TreeExplainer. The model caught 76% of churners in the reported evaluation.",
  ],
  [
    "CertivaX",
    "Certivax-certification-platform",
    "Backend",
    "I built services for certification candidates to book exam slots and access documents. The backend checks eligibility and generates time-limited links to files in S3.",
    "FastAPI,SQLAlchemy,AWS S3",
    "M12 2l8 3v6q0 7-8 11-8-4-8-11V5zM8 11l3 3 5-6",
    "Check eligibility|Allocate an exam slot|Issue a temporary file link|Retrieve from S3",
    "Booking an exam and accessing a document require different checks. The API handles eligibility and slot allocation, while a signed URL grants temporary access to a specific file without making the bucket public.",
  ],
  [
    "LeagueForge",
    "LeagueForge-Tournament-Management-System",
    "Software engineering",
    "Tournament organizers need to avoid double bookings. My scheduling service checks venue conflicts and team rest periods before saving match dates.",
    "Python,SQLAlchemy,Pydantic",
    "M3 6h18v15H3zM7 3v6m10-6v6M3 11h18M8 16l3 2 5-5",
    "Generate fixtures|Check venue availability|Check team rest|Save the schedule",
    "A free venue is only one constraint. If a team played too recently, the proposed slot still fails validation. Checking both constraints before saving keeps the fixture list consistent.",
  ],
];
function Icon({ path }: { path: string }) {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={path} />
    </svg>
  );
}
const out = <Icon path="M5 19 19 5M6 5h13v13" />;
const file = <Icon path="M5 2h9l5 5v15H5zM14 2v6h5M9 12h6m-6 4h5" />;
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Amogh Shukla",
            sameAs: [github, linkedin],
            alumniOf: {
              "@type": "CollegeOrUniversity",
              name: "Ajeenkya D Y Patil University",
            },
          }),
        }}
      />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SmoothLinks />
      <header>
        <nav aria-label="Main">
          <a className="brand" href="#main" aria-label="Amogh Shukla home">
            AS<span>.</span>
          </a>
          <div className="links">
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#about">About</a>
            <a href="#github">GitHub</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="tools">
            <ThemeToggle />
            <a className="btn" href="#resumes">
              {file} Resumes
            </a>
          </div>
        </nav>
      </header>
      <main id="main">
        <div className="hero">
          <div>
            <small>
              <i /> Pune, India · Open to full-time roles
            </small>
            <h1>
              Amogh Shukla<span>.</span>
            </h1>
            <strong>AI &amp; Backend Engineer</strong>
            <p>
              I build Python APIs that explain customer churn and help teams
              respond to shipment delays. At Coditas and Quick Heal, I’ve worked
              on backend services, AI workflows and test automation.
            </p>
            <div className="actions">
              <a className="btn primary" href="/resumes/Amogh_Shukla_Python_Backend.pdf" download>
                {file} Download resume
              </a>
              <a className="btn" href="#projects">
                View projects <Icon path="M12 4v16m-7-7 7 7 7-7" />
              </a>
            </div>
            <a href="#resumes" style={{marginTop: 14, color: "var(--accent)", width: "fit-content", fontSize: 14}}>All four role-specific resumes ↓</a>
            <div className="social">
              <a href={github}>GitHub {out}</a>
              <a href={linkedin}>LinkedIn {out}</a>
              <a href={"mailto:" + email}>Email {out}</a>
            </div>
          </div>
          <Image
            src="/knot.webp"
            unoptimized
            loading="eager"
            fetchPriority="high"
            width={1080}
            height={1080}
            alt=""
          />
        </div>
        <section id="projects">
          <div className="row">
            <h2>Selected projects</h2>
            <a href={github + "?tab=repositories"}>All repositories {out}</a>
          </div>
          <div className="grid">
            {projects.map(([name, slug, type, description, tags, path, steps, decision]) => (
              <div className="card" key={slug}>
                <div className="row">
                  <b>
                    <Icon path={path} />
                  </b>
                  <small>{type}</small>
                </div>
                <h3>{name}</h3>
                <p>{description}</p>
                <div className="tags">
                  {tags.split(",").map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <div style={{borderTop: "1px solid var(--line)", marginTop: 20, paddingTop: 16}}>
                  <div className="row" style={{justifyContent: "space-between", flexWrap: "wrap"}}>
                    <details style={{flex: "1 1 150px", minWidth: 0}}>
                      <summary style={{cursor: "pointer", color: "var(--accent)", fontWeight: 500}}>
                        How it works
                      </summary>
                      <ol style={{paddingLeft: 22, marginTop: 16, lineHeight: 1.75, listStyle: "decimal"}}>
                        {steps.split("|").map(step => <li key={step}>{step}</li>)}
                      </ol>
                      <p>{decision}</p>
                    </details>
                    <a href={github + "/" + slug} aria-label={name + " repository on GitHub"} style={{alignSelf: "flex-start"}}>GitHub {out}</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section id="experience">
          <h2>Experience</h2>
          <article>
            <div>Jul 2026 — Present</div>
            <div>
              <h3>Quick Heal Technologies</h3>
              <span>Software Engineer Intern</span>
              <p>
                I traced 20+ product defects using application logs, SQL and MongoDB.
                I also helped automate checks for 10+ features and APIs, including
                endpoint policy and reporting workflows with Java, Selenium and TestNG.
              </p>
            </div>
          </article>
          <article>
            <div>Jan — Jul 2026</div>
            <div>
              <h3>Coditas Solutions LLP</h3>
              <span>Software Engineer Intern · Backend &amp; AI</span>
              <p>
                I built FastAPI services with PostgreSQL, SQLAlchemy and JWT
                authentication. I added pytest coverage for API behavior and
                integrated document retrieval and multi-agent workflows into Python applications.
              </p>
            </div>
          </article>
        </section>
        <section id="about">
          <h2>About me</h2>
          <div className="grid">
            <div>
              <p>
                I’m a software engineer based in Pune. I’m interested in how AI
                fits into everyday decisions, especially when a system needs to
                explain a prediction or ask someone to approve an action.
              </p>
              <h3>Education</h3>
              <p>
                B.Tech in Artificial Intelligence and Data Science
                <br />
                Ajeenkya D Y Patil University, Pune
                <br />
                May 2026 · CGPA 8.80/10
              </p>
            </div>
            <div>
              <h3>Technical skills</h3>
              <p>
                <span>AI &amp; retrieval</span>
                <br />
                LangChain, LangGraph, RAG, embeddings, LLM evaluation
              </p>
              <p>
                <span>Backend &amp; data</span>
                <br />
                Python, FastAPI, SQLAlchemy, PostgreSQL, Redis
              </p>
              <p>
                <span>Testing &amp; delivery</span>
                <br />
                pytest, Postman, Docker, Jenkins, AWS S3
              </p>
            </div>
          </div>
        </section>
        <section id="github">
          <div className="row">
            <h2>GitHub activity</h2>
            <a href={github}>@AmoghShukla {out}</a>
          </div>
          <Activity />
        </section>
        <section id="resumes">
          <h2>Resumes by role</h2>
          <div className="grid">
            {resumes.map(([name, id, description]) => {
              const url = "/resumes/Amogh_Shukla_" + id + ".pdf";
              return (
                <div className="card" key={id}>
                  <small>{file} PDF</small>
                  <h3>{name}</h3>
                  <p>{description}</p>
                  <div className="actions">
                    <a
                      className="btn"
                      href={"/preview/" + id}
                      target="_blank"
                      rel="noopener"
                      aria-label={"Preview " + name + " PDF in new tab"}
                    >
                      Preview {out}
                    </a>
                    <a
                      className="btn primary"
                      href={url}
                      download
                      aria-label={"Download " + name + " PDF"}
                    >
                      Download{" "}
                      <Icon path="M12 2v13m-5-5 5 5 5-5M4 16v5h16v-5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
        <section id="contact">
          <h2>Get in touch</h2>
          <a href={"mailto:" + email}>
            {email} {out}
          </a>
          <div className="social">
            <a href={linkedin}>LinkedIn {out}</a>
            <a href={github}>GitHub {out}</a>
            <a href="#main">Back to top ↑</a>
          </div>
        </section>
      </main>
    </>
  );
}
