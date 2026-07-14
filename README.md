# The Practice Commons

A community-built collection of teaching stories for exploring social work in all the complexity of real life.

## What is included

- An illustrated, interactive community landscape
- Six fictional prototype teaching stories
- A keyboard-accessible case browser with learning-level filters
- Layered story views covering people, context, uncertainty, tensions, and reflection questions
- A contribution pathway ready to connect to a reviewed submission form
- Responsive layouts for desktop, tablet, and mobile

## Run locally

Use Node.js 22 or newer.

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Validate a production build

```bash
npm run build
```

## Publish with GitHub Pages

This repository includes an automatic GitHub Pages workflow. After the files
are pushed to the `main` branch:

1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment**, choose **GitHub Actions**.
3. Open the **Actions** tab and run “Deploy The Practice Commons to GitHub
   Pages,” or push another change to `main`.

The workflow detects the repository name and builds the correct asset paths for
both project Pages sites and `username.github.io` sites.

## Add an approved teaching story

Public teaching stories live in `data/cases.ts`. Add only material that has
completed editorial, privacy, consent, and de-identification review. Never add
contributor contact details, consent records, unpublished submissions, or
private review notes to this repository.

The private workflow remains:

`Google Form → private Google Sheet review → approved public entry in data/cases.ts`

## Before publishing

1. Replace the prototype contribution link with the approved form URL.
2. Establish a private editorial review and de-identification process.
3. Replace or expand the fictional prototype cases with reviewed teaching cases.
4. Confirm the final public URL and update social-sharing metadata if required by the host.
5. Complete institutional privacy, accessibility, and ethics review.

The teaching stories currently included are fictional and are clearly labelled as prototype content.
