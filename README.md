# Omprakashreddy SAGGAM - Portfolio

A responsive React and TypeScript portfolio for a Full-Stack Java Developer.
Includes a mobile expertise carousel, categorized skill cards, project filters, an interactive career timeline, and a contact form that sends messages through EmailJS.

## Run locally

```bash
npm install
npm start
```

## Verify

```bash
npm test -- --watchAll=false
npm run build
```

## Update portfolio content

- Personal information, skills, projects, experience, education, and languages: `src/components/Portfolio.tsx`
- Portfolio layout and responsive styles: `src/components/Portfolio.scss`
- Profile portrait: `src/assets/images/omprakash-reddy.jpg`
- Downloadable CV: `public/Omprakashreddy-Saggam-CV.pdf`
- The contact form sends through EmailJS using the browser-safe service ID, template ID, and public key configured in `src/components/Portfolio.tsx`. Set the recipient and matching template variables in EmailJS, and allow your deployed site origin in its security settings.

## Brand logos

- Technology logos in `public/logos/skills` are from [Devicon](https://github.com/devicons/devicon); see `public/logos/DEVICON-LICENSE.txt`. The Keycloak and JSON Web Tokens marks are from [Simple Icons](https://github.com/simple-icons/simple-icons) under CC0 1.0. Product names and logos remain the property of their respective owners.
- Organization logos in `public/logos/organizations` are sourced from the [Orange brand guidelines](https://boosted.orange.com/docs/5.3/about/brand/), [Yiron Technologies](https://yirontechnologies.com/), and the [ZubHub](https://www.linkedin.com/company/zubhub4c) and [Projxty](https://www.linkedin.com/company/projxty) company profiles. They are used for identification only.
- Education logos in `public/logos/education` are sourced from the [EPITA newsroom](https://newsroom.epita.fr/) and [Lovely Professional University](https://www.lpu.in/), and are used to identify the institutions.