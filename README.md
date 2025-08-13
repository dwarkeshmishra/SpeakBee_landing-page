# SpeakBee 3D Landing Page

A snap-scrolling, 3D React landing page using Tailwind CSS, @react-three/fiber, drei, postprocessing, Framer Motion, and lucide-react.

## Tech
- Vite + React + TypeScript
- TailwindCSS
- @react-three/fiber, @react-three/drei
- @react-three/postprocessing, postprocessing
- framer-motion, lucide-react

## Run locally
1. Install deps
   - Windows PowerShell
   - Node 18+ recommended

2. Commands
```powershell
cd "d:\PROJECTS\ai hackathon\landin page"
npm install
npm run dev
```
Open http://localhost:5173

## Build
```powershell
npm run build
npm run preview
```

## Notes
- The 3D Environment preset may fetch an HDRI from the web; the rest is procedural.
- Tailwind is wired via PostCSS; classes live inline in components.
