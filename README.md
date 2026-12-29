# Suyash Vishnoi — Portfolio

## Local development
Install Node.js 22, then run `npm install` and `npm run dev`. Open http://localhost:3000.

## Deploy to Netlify
Push the extracted project (including package.json and netlify.toml) to GitHub. Import the repository in Netlify. Build command: `npm run build`; publish directory: `out`. Configuration is included. Alternatively run the build locally and upload the generated out folder to Netlify Drop.

## Resume updates
Replace public/resumes/sde-resume.pdf or public/resumes/aiml-resume.pdf and redeploy.

The Let's Talk button opens the existing contact room with email, phone, LinkedIn and resume links. No persistent contact card remains.

## Update project exhibits

Edit `app/projects.js` to update project cards and detailed exhibits together. The data contains the repository name, optional live/preview link, optional video link, technology stack and key features. The latest gallery features MetroGo Studio, ClearCount, WinterRescue AI, Desi-Scribe, Deepfake Image and Video Detection, Code Clone Detection, TrafficVision AI and three earlier projects.
