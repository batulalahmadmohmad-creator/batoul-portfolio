# Batoul Al Ahmad — Full Stack Web Developer

Personal portfolio built with React, Vite and Sass. The site supports Arabic (RTL), English, German and Spanish. Visitors can switch between Light Mauve and Light Mode. The browser remembers language and theme preferences.

## Local development

Use Node.js 24 LTS and npm. From the project root, run

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. The current base path is `/emily-park-react-portfolio/`.

## Production preview

```sh
npm run build
npm run preview
```

The build produces `dist/`. Preview the production build at the URL printed by Vite. A preview server is for local testing only.

## Editing the portfolio

- Edit profile details and the résumé path in `public/data/profile.json`.
- Configure languages and themes in `public/data/settings.json`.
- Manage navigation in `public/data/sections.json` and section content in `public/data/sections/`.
- Add project screenshots under `public/images/content/`. Check paths and capitalization on a case-sensitive host.
- Review `public/Batoul-Al-Ahmad-CV.pdf` and confirm contact information before deployment.
- Keep copy in all four languages aligned. Use only trusted content in fields rendered as HTML.

## Technology

React 18, React Bootstrap, Sass, Vite, Swiper, Smooth Scrollbar, React Icons, Font Awesome, PrimeIcons and EmailJS. The site uses Inter and Cairo.

## Contact and privacy

Everything in `public/` is publicly downloadable. Only client-facing EmailJS identifiers belong in the site. Never commit private credentials. Verify the destination mailbox and test the form with an authorized recipient before publishing.

## Deployment checklist

- Confirm the Vite base path matches the final site path.
- Review `.github/workflows/deploy.yml` before pushing to main. Deployment is manual via GitHub Actions.
- Check keyboard navigation, both themes, all languages, project links and the résumé.
- Run `npm run lint` before committing. There is currently no automated test script.

## Credits

Based on [React Portfolio Template by Ryan Balieiro](https://github.com/ryanbalieiro/react-portfolio-template). See [LICENSE](LICENSE) for the original license. Personal photographs and project screenshots belong to their respective owners.
