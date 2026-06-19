# 3D Starter

Minimal Next.js + Three.js site. One rotating wireframe shape on a full-screen
canvas, orbit controls enabled, nothing else — built to be extended.

## Stack

- Next.js 16 (App Router, TypeScript)
- Tailwind CSS 4
- Three.js via `@react-three/fiber` + `@react-three/drei`

## Structure

```
src/
  app/
    page.tsx           # the homepage — mounts <Scene /> + overlay text
    layout.tsx          # root layout, metadata
    globals.css
  components/
    Scene.tsx           # the <Canvas>: camera, lights, controls
    scene/
      RotatingShape.tsx # the actual 3D object
```

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Where to extend

- **Change the shape**: edit `RotatingShape.tsx`. Swap `<icosahedronGeometry>`
  for any other primitive (`boxGeometry`, `torusKnotGeometry`, `sphereGeometry`...),
  or replace the component entirely with a loaded 3D model using
  `useGLTF` from `@react-three/drei`.
- **Add more objects**: add them as siblings of `<RotatingShape />` inside
  `Scene.tsx`.
- **Camera/lighting/controls**: all live in `Scene.tsx`. Swap `OrbitControls`
  for `ScrollControls`, `PointerLockControls`, etc. from drei if you want
  scroll-driven or first-person interaction later.
- **Postprocessing (bloom, depth of field, etc.)**: add
  `@react-three/postprocessing`.
- **Pages/routes**: standard Next.js App Router — add folders under `src/app/`.
- **API routes / backend logic**: add `src/app/api/<name>/route.ts` files when
  you're ready to add server-side capabilities.

## Deploying to Vercel

You already have a Vercel account from Briva7, so this is the same flow.

**Option A — push to GitHub, import in Vercel dashboard**

```bash
git init
git add .
git commit -m "Initial 3D starter"
gh repo create my-3d-site --public --source=. --push
# or manually create a repo on GitHub and:
# git remote add origin <your-repo-url>
# git push -u origin main
```

Then in the Vercel dashboard: **Add New → Project → Import** your repo.
Vercel auto-detects Next.js — no config needed. Click **Deploy**.

**Option B — Vercel CLI**

```bash
npm install -g vercel
vercel        # first run links/creates the project, deploys a preview
vercel --prod # promotes to production
```

Either way, every subsequent `git push` to your main branch auto-deploys.

## Notes

- The `<Canvas>` only renders client-side (`next/dynamic` with `ssr: false`),
  since WebGL doesn't exist on the server. Keep that pattern for any future
  3D component.
- No external fonts are loaded, so the build doesn't depend on
  fonts.googleapis.com being reachable at build time.
