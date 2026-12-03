# Ilyas Abbas: portfolio

The source of my personal site, live at **[ilyas-abbas-portfolio.vercel.app](https://ilyas-abbas-portfolio.vercel.app)**.

I'm a computer vision and full-stack engineer, and my Master's thesis was about checking car insurance
claims against their photos. So the site borrows the look of an object detector: names and headlines get
bounding boxes with a class label and a confidence score, and the hero cycles through the kinds of things
the thesis system looks for in a claim (a dented bumper, an accident report, a plate number, reused video frames).

## What's on the page

One page, five sections: who I am, the work I've done (client projects and the thesis), skills,
education, and a contact form that emails me. There's also `/Contact`, which shows the form on its own.

## Stack

- Next.js 14 (App Router) and TypeScript
- Tailwind CSS 3, with five colours: `paper`, `ink`, `muted`, `line` and an orange `signal`
- Framer Motion for the animations. The detection boxes and the hero hold still when the visitor has reduced motion turned on.
- Bricolage Grotesque and JetBrains Mono, loaded with `next/font`
- Nodemailer, sending the contact form through Gmail

## Run it

You need Node 20 or newer and pnpm (the version is pinned in `package.json`).

```bash
pnpm install
pnpm dev     # http://localhost:3001
pnpm build
pnpm lint
```

The contact form needs two variables in `.env.local`:

```bash
EMAIL_USER=you@gmail.com
EMAIL_PASS=your-gmail-app-password   # an app password, not your account password
```

Without them the rest of the site works, but sending the form shows an error.

## Where things live

- `app/page.tsx`: the order of the sections
- `app/components/`: one file per section, plus `Detection.tsx`, the bounding-box wrapper used across the page
- `app/api/send_email/route.ts`: the contact form endpoint
- `tailwind.config.ts`: the colours and fonts

It's deployed on Vercel, with `EMAIL_USER` and `EMAIL_PASS` set in the project's environment variables.
