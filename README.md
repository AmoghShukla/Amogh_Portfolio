# Amogh Shukla — portfolio

Next.js 16 App Router, React 19 and TypeScript. Use Node 22+, npm ci and npm run dev.
Run npm run lint, npm run build and npm start for a production check. Vercel uses the default Next.js configuration. No environment variables are required. Contact links open the visitor’s mail client.

## Updates

- Edit app/page.tsx for content. Replace public/resumes PDFs and regenerate the matching full-page WebP previews in place to keep links stable. These files are public, including the contact details inside them. The old /resume.pdf redirects to the chooser.
- The activity route checks the [GitHub Contributions API](https://github.com/grubersjoe/github-contributions-api) for the profile calendar (last year, inclusive). Counts reflect GitHub profile visibility. No repo access or token is required. The upstream cache lasts an hour and GitHub can take longer to update.
- Vercel can cache valid responses for 15 minutes. Browsers request updates on mount and every 15 minutes while open. The timestamp records when the server received the data. Local storage keeps the last successful response for outages. Use arrows on the calendar to move by day or week, Home/End to jump, or tap a date to inspect its count.
- Before release check the calendar against the profile, test offline fallback and compare downloaded PDFs with the originals.
