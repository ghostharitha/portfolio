# Haritha Kodagoda - Portfolio

A responsive frontend-only React portfolio with project filters, detail dialogs, mobile navigation, and a contact form that opens an email draft. No backend, database, or environment variables are required.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```powershell
npm install
npm run dev
```

Open http://127.0.0.1:5173.

## Personalize

- Edit your contact details, projects, and skills in `src/data.js`.
- Update your introduction and education in `src/main.jsx`.
- Adjust styles in `src/studio.css`.
- The CV download uses `public/CV_Haritha.pdf`.
- The contact form opens the visitor's email app with their entered details. They must send the draft themselves; the website does not store or send messages.

## Build and deploy

```powershell
npm run build
npm run preview
```

Deploy the generated `dist` folder to any static hosting service. `npm start` also previews the build locally; preview is not a production server.

## Visual direction

The complete page follows the supplied video reference: https://www.pinterest.com/pin/893331276101478357/. The design includes a bold character hero, two moving gallery rows, centered introduction, light numbered capabilities panel, stacked project cards, journey cards, light contact section, and geometric footer. Gallery and project images are illustrative concept visuals. Journey cards use actual education and project information rather than invented testimonials.

The active stylesheet is `src/studio.css`; the older stylesheets are no longer imported. Gallery animation pauses on hover or keyboard focus, and all motion and sticky project stacking respect reduced-motion preferences. On phones, project cards use a regular vertical layout.

The fictional mascot is saved at `public/developer-mascot.png`, generated with the built-in imagegen tool. It is an illustration, not a portrait of Haritha.

Generation prompt: Create a polished 3D stylized character asset for a developer portfolio website: a single floating head of a fictional young adult South Asian male with warm medium brown skin, voluminous swept dark hair, subtle stubble, rounded dark glasses, expressive brown eyes, friendly confident relaxed expression. Front view slightly tilted. Premium clay and animated movie rendering, dimensional sculpted hair, soft cinematic key light with subtle violet and warm peach rim lighting. Entire head including hair and ears fully visible, centered with 12 percent padding. No shoulders, no body, no text, no symbols. Isolated on a solid pure black #000000 background. Square composition. This is a fictional mascot, not a portrait of a real person.
