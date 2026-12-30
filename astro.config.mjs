// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://devwithkler.github.io',
  // Merged into one project. Resumes already sent still link to the old page.
  redirects: { '/projects/ai-agent-devsecops-eks': '/projects/devsecops-cicd-pipeline/' },
});
