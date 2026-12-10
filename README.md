# Portfolio

Omkar Panda's personal site: Next.js 16, React 19, Tailwind 4 and framer-motion,
exported as static files. Production is Vercel (omkarpanda.com); a copy is
also published to GitHub Pages (https://reconelement.github.io/Portfolio/).

```
npm install
npm run dev       # http://localhost:3000
npm run build     # static export to out/ at "/" (what Vercel runs, see vercel.json)
npm run deploy    # build with the /Portfolio base path, publish out/ to gh-pages
npm run resume    # compile resume/Omkar_Panda_Resume.typ to public/documents/ (needs typst)
```

All site content lives in `lib/data.ts`: personal info, tech stack, experience
and projects. Put project screenshots in `public/images/projects/` and set a
project's `image` (and optionally `video`) to the path.
