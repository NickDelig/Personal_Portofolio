# Nikolaos Deligiannis — Portfolio

A responsive cybersecurity and engineering portfolio built with React, TypeScript and Vite. It presents selected coursework, a thesis in progress, work history and ways to get in touch.

## Project structure

```text
src/
  App.tsx       Page sections, navigation, topology illustration and case-study drawer
  data.ts       Profile links, projects, skills and experience content
  main.tsx      React entry point
  styles.css    Design system and responsive layouts
public/
  favicon.svg
  assets/cv/Nikolaos-Deligiannis-CV.pdf
.github/workflows/deploy.yml
```

## Technologies

- React and TypeScript
- Vite
- Framer Motion
- Lucide React
- Custom CSS with responsive layouts and reduced-motion support

## Local development

```sh
npm install
npm run dev
```

## Production build

```sh
npm run build
npm run preview
```

The build is written to `dist/`. Vite reads `GITHUB_REPOSITORY` during a deployment build to select `/` for a user site (`owner.github.io`) or a custom domain and `/<repository>/` for a project site.

## GitHub Pages

1. Push this repository to GitHub with `main` as its default branch.
2. In **Settings → Pages**, choose **GitHub Actions** as the source.
3. Push to `main` to build and deploy, or start **Deploy portfolio to GitHub Pages** manually from the Actions tab.

The workflow builds the app and deploys the `dist` artifact with GitHub's Pages Actions. No local deployment step is needed. A custom domain can be configured later through GitHub Pages settings; if one is supplied, add its domain to `public/CNAME` before building.

## Updating content

- Replace `public/assets/cv/Nikolaos-Deligiannis-CV.pdf` with the latest CV while keeping the filename, or update the path in `src/data.ts`.
- Update the GitHub, LinkedIn and email values at the top of `src/data.ts`.
- Update project descriptions, skills and experience in `src/data.ts`. Case-study content stays with each project record.
- Repository links are not currently provided for individual projects. Add a link field to the project data and render it when a repository is available.

## Content notes

The IoT gateway is labeled as an in-progress thesis. The hybrid X25519 and ML-KEM-768 integration and the performance benchmarks are described as research/planned work, not completed results. The résumé reports 88% accuracy and a 4% improvement for the IMDB project. Phone number and GPA are not published.
