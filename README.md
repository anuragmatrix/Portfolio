# Anurag Gupta — Personal Founder Portfolio

A futuristic, responsive, and content-driven personal portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

Everything on the website — profile details, education, Orvylio startup milestones, projects, achievements, certificates, skills, and resume links — is managed from centralized files inside `src/data/` so you can grow your portfolio without touching UI components.

---

## Quick Start

> **Windows PowerShell note:** If `npm` is blocked by execution policy, use `npm.cmd` (or `cmd /c npm ...`).

```bash
npm.cmd install
npm.cmd run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

For a production check:

```bash
npm.cmd run build
npm.cmd run start
```

---

## Project Architecture

```text
src/
├── app/
│   ├── api/contact/route.ts       # Validated contact endpoint (ready for Resend/Nodemailer)
│   ├── projects/[slug]/page.tsx   # Dynamic project case study pages
│   ├── layout.tsx                 # Global SEO metadata, fonts, Navbar & Footer
│   └── page.tsx                   # Main single-page portfolio assembly
├── components/
│   ├── layout/                    # Navbar & Footer
│   ├── sections/                  # Hero, About, Education, Experience, Projects,
│   │                              # Achievements, Certificates, Skills, Resume, Contact
│   └── ui/                        # MotionProvider, TiltCard, Reveal, SocialIcon
├── data/                          # <-- EDIT ALL YOUR CONTENT HERE
│   ├── profile.ts                 # Name, intro, photo, email, social links, resume PDF
│   ├── education.ts               # B.Tech & future academic degrees
│   ├── experience.ts              # Orvylio startup role & future experiences
│   ├── projects.ts                # Projects & auto-generated /projects/[slug] pages
│   ├── achievements.ts            # Hackathon wins, awards & event photos
│   ├── certificates.ts            # Certificate images/PDFs vault
│   ├── skills.ts                  # Honest beginner/foundational skill tracks
│   └── navigation.ts              # Top navigation links
├── lib/
│   └── content-service.ts         # Centralized data access layer (ready for DB/CMS swap)
└── types/
    └── portfolio.ts               # Shared TypeScript interfaces

public/
├── images/
│   ├── projects/                  # Drop project cover & gallery images here
│   └── achievements/              # Drop event/award photographs here
├── certificates/                  # Drop certificate PNG/JPG/PDF files here
└── resume/                        # Drop your PDF resume here
```

---

## How to Customize Everything (Without Touching UI Code)

### 1. Update Your Profile Photo, Introduction, Email & Social Links
Edit [`src/data/profile.ts`](src/data/profile.ts):
- **Profile Photo:** Place your photo at `public/images/profile.jpg` and set:
  ```ts
  photo: {
    src: "/images/profile.jpg",
    alt: "Anurag Gupta",
  }
  ```
- **Email:** Set `email: "you@example.com"`.
- **Social Links:** Replace `href: null` with your real GitHub, LinkedIn, X/Twitter, and Orvylio URLs. Any link kept as `null` automatically avoids broken anchors.
- **Introduction & Story:** Edit `heroIntro` and `about.paragraphs` / `about.visionStatement`.

### 2. Update Education (or Change Branch / Add Future Degrees)
Edit [`src/data/education.ts`](src/data/education.ts):
- Update `field` (e.g., Computer Science and Engineering vs. Electronics), `period`, or `highlights`.
- Append a new object to `educationData` whenever you add new qualifications.

### 3. Update Orvylio & Add New Experiences
Edit [`src/data/experience.ts`](src/data/experience.ts):
- Update Orvylio's `summary`, `responsibilities`, `milestones`, and `website`.
- Append new objects to `experienceData` for internships, collaborations, or future ventures.

### 4. Add Unlimited Projects (Auto-Creates Details Pages)
Edit [`src/data/projects.ts`](src/data/projects.ts):
- Add a new entry to `projectsData` with a unique `slug` (e.g., `"my-new-tool"`).
- Put optional cover images in `public/images/projects/` and set `image: "/images/projects/cover.png"`.
- Set `githubUrl` and `liveUrl` when published.
- Next.js automatically builds both its homepage card and its full detail page at `/projects/my-new-tool`.

### 5. Add Achievements & Event Photographs
Edit [`src/data/achievements.ts`](src/data/achievements.ts):
- Add new entries to `achievementsData`.
- Drop event photos in `public/images/achievements/` and reference them inside `images: [{ src: "/images/achievements/photo.jpg", caption: "..." }]`.

### 6. Add Certificates & Credentials (Images or PDFs)
1. Place certificate files (`.png`, `.jpg`, `.webp`, or `.pdf`) inside `public/certificates/`.
2. Add entries to [`src/data/certificates.ts`](src/data/certificates.ts):
   ```ts
   {
     id: "eureka-winner-cert",
     title: "Eureka 1.0 — 1st Place Certificate",
     issuer: "Eureka 1.0 Organizing Committee",
     issueDate: "2026",
     category: "Hackathon",
     description: "First place certificate for project LOCALINK with Team The Connecters.",
     fileUrl: "/certificates/eureka-1st-place.pdf",
     fileType: "pdf", // or "image"
     credentialId: "OPTIONAL-ID",
     verificationUrl: "https://optional-verification-url",
   }
   ```
- Visitors can search, filter by category, preview full-size images/PDFs in a modal, and download files.
- You can also test-preview local files directly in the browser using the **Test Preview File (Image / PDF)** button in the Certificates section without modifying code.

### 7. Update Skills as You Learn
Edit [`src/data/skills.ts`](src/data/skills.ts):
- Five categories are configured: `Programming`, `Web Development`, `AI & Machine Learning`, `Development Tools`, and `Creative Skills`.
- Supported honest proficiency levels: `"Exploring" | "Beginner" | "Learning" | "Foundational" | "Building"`.

### 8. Update Your Resume PDF
- **Option A (Custom PDF):** Drop your PDF into `public/resume/Anurag_Gupta_Resume.pdf` and set `resume.pdfUrl: "/resume/Anurag_Gupta_Resume.pdf"` in [`src/data/profile.ts`](src/data/profile.ts).
- **Option B (Built-in Verified Preview):** While `pdfUrl` is `null`, the Resume section renders directly from your verified data and provides a clean **Save / Print Resume PDF** button via `@media print`.

---

## Future Admin Panel Architecture

The app is intentionally structured so a real authenticated Admin Panel can be added without rewriting the frontend:
1. **Typed Models:** [`src/types/portfolio.ts`](src/types/portfolio.ts) defines strict schemas ready for PostgreSQL / Supabase / MongoDB.
2. **Data Repository Layer:** [`src/lib/content-service.ts`](src/lib/content-service.ts) abstracts all reads away from UI components. Swap its getters to query a database once your backend is ready.
3. **API & Auth Next Steps:** Add NextAuth / Supabase Auth / Clerk for admin authentication, protect `/admin` routes + `/api/admin/*` mutations, and connect `/api/contact/route.ts` to an email provider (e.g., Resend).

---

## GitHub Sync & Auto-Push

- **Remote (`origin`):** `https://github.com/anuragmatrix/Portfolio.git` (tracking `main`).
- **Auto-Push on Commit:** A local `.git/hooks/post-commit` hook is installed so every `git commit` automatically runs `git push origin <branch>`.

