# Hun Sen Phnom Kravanh High School

A responsive school website built with Next.js App Router, TypeScript, and Tailwind CSS. The visual system is inspired by the supplied school reference: deep forest green, warm gold accents, editorial serif headings, campus photography, and clear, compact navigation.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Pages

- `/` — school overview, learning, campus, news, and events
- `/about` — school story, vision, mission, and values
- `/academics` — curriculum, learning approach, and facilities
- `/teachers` — school leadership, teaching, and support roles
- `/news` and `/events` — sample school updates and calendar
- `/gallery` — responsive image gallery with keyboard-accessible lightbox
- `/contact` — school contact information and validated enquiry form

## Content and production notes

Page copy and sample content live in `src/lib/site-data.ts`. Contact details, event dates, news, and photos are illustrative; confirm school information and use approved, school-owned photography before publishing. The contact form validates input and opens the visitor's email application; connect it to an approved mail service or school backend for direct submission.

Run `npm run lint` and `npm run build` to check the project.
