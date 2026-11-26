# Bantu Pharmacy Limited website

A mobile-first, frontend-only React + TypeScript + Vite website based on the Bantu Pharmacy Limited company profile supplied for this project.

## Run locally

Requires Node.js 20.19+ or 22.12+ and an internet connection for the initial dependency installation.

```bash
npm install
npm run dev
```

Open the address printed by Vite. Build for static hosting:

```bash
npm run build
npm run preview
```

The production site is generated inside `dist/`.

## Deploy on Vercel

1. Create a **private** GitHub repository and upload the project files.
2. In Vercel, import the GitHub repository as a new project.
3. Use framework preset **Vite**, build command `npm run build`, output directory `dist/`.
4. Configure suitable **Deployment Protection** before sharing a management preview.
5. Review and approve all facts, pages and functionality with management before making the website public.
6. Production domain and canonical URL must be configured after approval. `public/sitemap.xml` intentionally contains no URLs until the domain is confirmed.

A `vercel.json` file configures client-side routes and baseline security headers. Do not add secrets to the frontend.

## Content maintenance

Most information is centralised in `src/data/company.ts`. Update the exported `company`, `branches`, `categories` and `faqs` variables to change contacts, branches, hours, categories or FAQs. Ensure changes are verified.

- Add or remove a branch: update `branches`, including its own phone and verified weekly schedule. Do not copy unverified contact details from another branch.
- Add a product category: update `categories`. The initial website does **not** represent actual stock. Detailed product listings need genuine data and authorised approval.
- Add or edit a service: update the supported content in `src/pages/Information.tsx`.
- Change a photograph: put an approved optimised image in `public/images` and update the appropriate image reference. Do not add invented staff or buildings.
- Update contact details: edit the `company` object; core contact links reference it.
- Update the logo: replace `public/images/brand-mark.webp` with an approved official image of the same name. The current file is a crop of the supplied company profile.
- Add FAQ answers: update `faqs`. Don't publish unsupported operating hours or medical claims.
- Publish a website update: commit the changes to GitHub. Once a Vercel project is linked, Vercel builds the commit automatically according to configured Git deployment settings.

## Design and implementation notes

- React and React Router support navigable pages, while page titles and descriptions are updated per route.
- The site has no backend, user accounts, medicine checkout, patient record collection or database.
- Contact, supplier and quotation forms prepare `mailto:` links only. A working email application is needed. They never show a false "successfully submitted" message.
- `Shop 5` hours are displayed and used for Africa/Lusaka opening-status calculations. Opening status reflects published schedules, not real-time operational confirmation.
- Shop 1 and Shop 20 have no published hours in the supplied document; they do not show fabricated opening status.
- The profile lists `+260 77 909 6020` on the Shop 5 page but on the final branch page under Shop 20. This ambiguity must be resolved by management. The number is associated with Shop 5 in the website provisionally based on the explicitly labelled Shop 5 page, and not shown as Shop 20's number.
- The profile lists Shop 1 and Shop 5 at Plot 19 near the Post Office. Verify that they are distinct customer-facing locations, and confirm whether the storefront photos depict a specific shop.
- Official WhatsApp availability, social accounts and branch-specific phone numbers must be verified before adding them.
- Product photos, verified actual inventory and staff photos have not been supplied in a category-ready format. The website therefore uses genuine premises images and typography-led category designs.
- This website does not claim compliance with any healthcare, privacy, or ecommerce regulation. Management and legal/privacy review should precede launch.

## Known release gaps

- A genuine business logo file separate from the company profile would be preferable. The current mark has a white rectangular background.
- Pre-rendering for full SEO crawlability has not yet been implemented; the React SPA uses dynamic document metadata in the browser.
- Canonical URLs, a populated XML sitemap and social preview imagery await a confirmed production domain and approval.
- Actual testing requires dependencies and a browser environment. The initial development container could not reach npm's registry, so a production build has not been verified here. The TypeScript/TSX files passed a syntax transpilation check, but that is not a substitute for type checking or building.

## Source material

Business facts came from `Bantu Pharmacy Company Profile(3).pdf`, particularly pages 3, 5–9 and 11–13. Photographs were provided by the requester. The web-ready images were encoded in WebP without generating new imagery.
