# Amogh Shukla · AI & Backend Engineer

[Live portfolio](https://amoghshukla.vercel.app) · [Projects](https://amoghshukla.vercel.app/#projects) · [Experience](https://amoghshukla.vercel.app/#experience) · [GitHub activity](https://amoghshukla.vercel.app/#github) · [Contact](https://amoghshukla.vercel.app/#contact)

I build Python services that help people make decisions. My projects include a shipment recovery workflow that can pause for human approval and a churn prediction API that explains which factors influenced each score.

## Choose a resume

Each preview opens a full-page rendering. Use **Open PDF** for selectable text or **Download PDF** to save the original file.

| Role | Focus | Resume |
| --- | --- | --- |
| GenAI & Agentic AI | Retrieval, agent orchestration and evaluation | [Preview](https://amoghshukla.vercel.app/preview/GenAI_Agentic_AI) · [PDF](https://amoghshukla.vercel.app/resumes/Amogh_Shukla_GenAI_Agentic_AI.pdf) |
| Python Backend Engineering | FastAPI, PostgreSQL, Redis and authentication | [Preview](https://amoghshukla.vercel.app/preview/Python_Backend) · [PDF](https://amoghshukla.vercel.app/resumes/Amogh_Shukla_Python_Backend.pdf) |
| Applied AI & Machine Learning | Embeddings, semantic search and model integration | [Preview](https://amoghshukla.vercel.app/preview/Applied_AI_ML) · [PDF](https://amoghshukla.vercel.app/resumes/Amogh_Shukla_Applied_AI_ML.pdf) |
| Software Engineering | Service design, debugging, testing and releases | [Preview](https://amoghshukla.vercel.app/preview/Software_Engineering) · [PDF](https://amoghshukla.vercel.app/resumes/Amogh_Shukla_Software_Engineering.pdf) |

## Selected work

| Project | What to look for in the code |
| --- | --- |
| [SupplyMind AI](https://github.com/AmoghShukla/supplymind-ai) | A deterministic five-stage workflow checks shipment exceptions, retrieves related incidents and routes recovery plans through budget and approval checks. |
| [ChurnGuard](https://github.com/AmoghShukla/ChurnGuard-End-to-End-Customer-Churn-Prediction-System) | A FastAPI endpoint returns churn probability, a risk tier and the five strongest contributing factors using SHAP. |
| [CertivaX](https://github.com/AmoghShukla/Certivax-certification-platform) | Backend services check exam eligibility, manage slot bookings and issue time-limited S3 links for documents. |
| [LeagueForge](https://github.com/AmoghShukla/LeagueForge-Tournament-Management-System) | Scheduling rules catch venue conflicts and enforce rest periods between matches. |

## Run locally

This portfolio uses **Next.js 16 App Router**, **React 19**, **TypeScript**, CSS and Geist. Vercel serves the prebuilt pages and runs one server endpoint for GitHub activity.

Use Node.js 22 or 24 with npm. No environment variables, GitHub token or database are required.

```bash
git clone https://github.com/AmoghShukla/Amogh_Portfolio.git
cd Amogh_Portfolio
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The contact links open the visitor’s email client or social profile.

## How the calendar works

[GET /api/activity](https://amoghshukla.vercel.app/api/activity) requests the rolling year for [@AmoghShukla](https://github.com/AmoghShukla) from the [GitHub Contributions API](https://github.com/grubersjoe/github-contributions-api). The server checks that dates are consecutive and counts and colour levels are valid. The browser sums the displayed days.

- **Freshness** — The browser requests data on load and every 15 minutes. Vercel can cache successful responses for 15 minutes. The upstream service caches results for an hour, and GitHub may take longer to reflect activity. The timestamp records the last successful server fetch.
- **Recovery** — If a request fails, the calendar labels the last successful snapshot saved in local storage. First-time visitors see an unavailable message and a link to GitHub.
- **Accessibility** — Hover, tap or focus a day to read its date and count. Up and down move one day, left and right move one week, and Home and End jump to the first and last days.

## Maintain the site

| Change | Files |
| --- | --- |
| Bio, experience, projects and contact links | [app/page.tsx](app/page.tsx) |
| Resume labels and descriptions | [app/resumes.ts](app/resumes.ts) |
| Original PDFs and matching WebP previews | [public/resumes](public/resumes) |
| Calendar UI and server validation | [components/Activity.tsx](components/Activity.tsx) · [app/api/activity/route.ts](app/api/activity/route.ts) |
| Layout, metadata and styling | [app/layout.tsx](app/layout.tsx) · [app/globals.css](app/globals.css) |

When replacing a resume, keep its filename stable and regenerate the matching WebP from the same PDF. The current previews render one page at 1401 × 1980 pixels. Check that the entire document fits and that all contact details are intended for public access. The legacy `/resume.pdf` URL redirects to the resume chooser.

## Verify and deploy

```bash
npm run lint
npm run build
npm start
```

Check the production build at [localhost:3000](http://localhost:3000). Test each preview and download at desktop and phone widths, compare the calendar with GitHub, and check keyboard navigation. Block `/api/activity` in browser developer tools to test recovery after a successful load.

Push a feature branch for a Vercel preview. Merging into `main` triggers the production deployment. Confirm the Vercel check succeeds and verify the [public site](https://amoghshukla.vercel.app) after release.
