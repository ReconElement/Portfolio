# Portfolio

Omkar Panda's personal site: Next.js 16, React 19, Tailwind 4 and framer-motion,
exported as static files and served from GitHub Pages
(https://reconelement.github.io/Portfolio/, linked from omkarpanda.com).

```
npm install
npm run dev       # http://localhost:3000
npm run build     # static export to out/ under the /Portfolio base path
npm run deploy    # build, then publish out/ to the gh-pages branch
npm run resume    # compile resume/Omkar_Panda_Resume.typ to public/documents/ (needs typst)
```

All site content lives in `lib/data.ts`: personal info, tech stack, experience
and projects. Put project screenshots in `public/images/projects/` and set a
project's `image` (and optionally `video`) to the path.
