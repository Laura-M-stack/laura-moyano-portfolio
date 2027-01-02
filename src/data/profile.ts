export const profile = {
  name: 'Laura Moyano',
  role: 'Full Stack Developer',
  location: 'Argentina · Remote friendly',
  tagline:
    'Full Stack Developer with a focus on clean UX, scalable interfaces and AI integration. I enjoy combining design, technology and creativity to build meaningful digital products.',
  links: {
    linkedin: 'https://www.linkedin.com/in/laura-moyano-h',
    github: 'https://github.com/Laura-M-stack',
    email: 'mailto:lauraymh000@gmail.com',
    // Formulario de contacto del sitio de servicios, en el idioma del portfolio
    contactForm: { en: 'https://laura-moyano-web.pages.dev/en', es: 'https://laura-moyano-web.pages.dev/es' },
  },
  keywords: [
    'Front End Development',
    'React',
    'Aurelia',
    'TypeScript',
    'SCSS',
    'AI-driven Projects',
    'UX/UI Design',
    'Public Speaking'
  ]
};

/**
 * Canonical, language-independent data.
 * Translated text (role, period, description, highlights, project name, talk title, etc.)
 * lives in src/i18n.ts, keyed by the same `id` used here.
 * This is the single source of truth for anything that does NOT change between languages.
 */

export interface ExperienceEntry {
  id: string;
  company: string;
  tech: string[];
}

export const experiences: ExperienceEntry[] = [
  // Most recent first. Freelance is ongoing, so it leads.
  {
    id: 'freelance',
    company: 'Freelance',
    tech: ['React', 'TypeScript', 'HTML', 'CSS', 'Figma', 'Manual QA', 'Tiendanube']
  },
  {
    id: 'chicks-group',
    company: 'Chicks Group Inc.',
    tech: ['Aurelia', 'TypeScript', 'SCSS', 'Azure DevOps']
  },
  {
    id: 'outlier',
    company: 'Outlier.ai',
    tech: ['Prompt Engineering', 'AI Testing', 'Python']
  },
  {
    id: 'm1000ia',
    company: 'M1000IA Program',
    tech: ['Node.js', 'Python', 'MySQL']
  },
  {
    id: 'blockchain-hackathon',
    company: 'Latina Blockchain Hackathon',
    tech: ['React', 'Solidity', 'Web3']
  }
];

/** Bump the ?v= of an image when replacing it, so browsers and the GitHub Pages CDN fetch the new file. */
export interface ProjectEntry {
  id: string;
  link: string;
  image: string;
  tech: string[];
  /**
   * The demo isn't online yet: the project stays out of the site so it never shows a broken link.
   * Once the demo is live at `link`, delete this line, run `npm run build` and commit docs/.
   */
  unpublished?: true;
}

export const projects: ProjectEntry[] = [
  {
    id: 'atrio',
    link: 'https://laura-m-stack.github.io/atrio/',
    image: 'projects/atrio.webp',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'SVG', 'Web Animations API', 'GitHub Actions']
  },
  {
    id: 'lenga',
    link: 'https://laura-m-stack.github.io/lenga/',
    image: 'projects/lenga.webp',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'SVG', 'Canvas', 'GitHub Actions']
  },
  {
    id: 'fanal',
    link: 'https://laura-m-stack.github.io/fanal/',
    image: 'projects/fanal.webp',
    tech: ['React', 'TypeScript', 'Vite', 'Vitest', 'Testing Library'],
    unpublished: true
  },
  {
    id: 'polea',
    link: 'https://laura-m-stack.github.io/polea/',
    image: 'projects/polea.webp',
    tech: ['Astro', 'TypeScript', 'Vitest'],
    unpublished: true
  },
  {
    id: 'quillay',
    link: 'https://laura-m-stack.github.io/quillay/',
    image: 'projects/quillay.webp',
    tech: ['Astro', 'TypeScript', 'Vitest'],
    unpublished: true
  },
  {
    id: 'bar-meridiano',
    link: 'https://laura-m-stack.github.io/bar-meridiano/',
    image: 'projects/bar-meridiano.webp',
    tech: ['Astro', 'TypeScript', 'CSS', 'Vitest', 'GitHub Actions']
  },
  {
    id: 'pistacho',
    link: 'https://laura-m-stack.github.io/pistacho/',
    image: 'projects/pistacho.webp',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'GitHub Actions']
  },
  {
    id: 'anden9-travel',
    link: 'https://anden9-travel.vercel.app/',
    image: 'projects/anden9-travel.webp',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Zustand', 'Zod', 'Vitest', 'Playwright']
  },
  {
    id: 'rancho-linz',
    link: 'https://rancholinz.com.ar',
    image: 'projects/rancho-linz.webp',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'SEO', 'Tiendanube']
  },
  {
    id: 'ralenti',
    link: 'https://laura-m-stack.github.io/ralenti/',
    image: 'projects/ralenti.webp',
    tech: ['React', 'TypeScript', 'Vite', 'Vitest', 'Testing Library'],
    unpublished: true
  },
  {
    id: 'renglon',
    link: 'https://laura-m-stack.github.io/renglon/',
    image: 'projects/renglon.webp',
    tech: ['Astro', 'TypeScript', 'Vitest'],
    unpublished: true
  },
  {
    id: 'glosa',
    link: 'https://laura-m-stack.github.io/glosa/',
    image: 'projects/glosa.webp',
    tech: ['Astro', 'TypeScript', 'Vitest'],
    unpublished: true
  },
  {
    id: 'ruido-sur',
    link: 'https://laura-m-stack.github.io/ruido-sur/',
    image: 'projects/ruido-sur.webp',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Web Audio API', 'GitHub Actions']
  },
  {
    id: 'vanta-studio',
    link: 'https://laura-m-stack.github.io/recorte-estudio/',
    image: 'projects/vanta-studio.webp?v=2',
    tech: ['HTML5', 'CSS3', 'JavaScript']
  },
  {
    id: 'casa-koi',
    link: 'https://laura-m-stack.github.io/casa-koi/',
    image: 'projects/casa-koi.webp?v=2',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'GitHub Actions']
  },
  {
    id: 'glamour-studio',
    link: 'https://laura-m-stack.github.io/glamour-studio/',
    image: 'projects/glamour-studio.webp?v=3',
    tech: ['React', 'TypeScript', 'Vite', 'Framer Motion', 'Vitest']
  },
  {
    id: 'harina-y-flor',
    link: 'https://laura-m-stack.github.io/harina-y-flor/',
    image: 'projects/harina-y-flor.webp?v=2',
    tech: ['Astro', 'TypeScript', 'Vitest', 'GitHub Actions']
  },
  {
    id: 'huella-vet',
    link: 'https://laura-m-stack.github.io/huella-vet/',
    image: 'projects/huella-vet.webp',
    tech: ['React', 'TypeScript', 'Vite', 'Vitest', 'GitHub Actions']
  },
  {
    id: 'stackproof',
    link: 'https://laura-m-stack.github.io/stackproof/',
    image: 'projects/stackproof.webp?v=3',
    tech: ['React', 'TypeScript', 'Viem']
  },
  {
    id: 'manada',
    link: 'https://laura-m-stack.github.io/manada/',
    image: 'projects/manada.webp',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'GitHub Actions']
  },
  {
    id: 'trama',
    link: 'https://laura-m-stack.github.io/trama/',
    image: 'projects/trama.webp',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'GitHub Actions']
  },
  {
    id: 'esmalte-club',
    link: 'https://laura-m-stack.github.io/esmalte-club/',
    image: 'projects/esmalte-club.webp?v=3',
    tech: ['Astro', 'TypeScript', 'CSS', 'GitHub Actions']
  },
  {
    id: 'tigre-turismo',
    link: 'https://laura-m-stack.github.io/tigre-turismo/',
    image: 'projects/tigre-turismo.webp?v=3',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Leaflet', 'Vitest']
  },
  {
    id: 'bazar-norte',
    link: 'https://laura-m-stack.github.io/bazar-norte/',
    image: 'projects/bazar-norte.webp',
    tech: ['React', 'TypeScript', 'Vite', 'GitHub Actions']
  },
  {
    id: 'hilo',
    link: 'https://laura-m-stack.github.io/hilo/',
    image: 'projects/hilo.webp',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Vitest']
  },
  {
    id: 'pipa',
    link: 'https://laura-m-stack.github.io/pipa/',
    image: 'projects/pipa.webp',
    tech: ['Svelte 5', 'TypeScript', 'Vite', 'Vitest']
  },
  {
    id: 'desktop-apps',
    link: 'https://laura-moyano-web.pages.dev/productos',
    image: 'projects/apps-escritorio.webp',
    tech: ['Tauri 2', 'React', 'TypeScript', 'Rust', 'Vitest']
  },
  {
    id: 'turnos-en-orden',
    link: 'https://turnisapp.com',
    image: 'projects/turnos-en-orden.webp',
    tech: ['Tauri', 'React', 'TypeScript', 'SQLite']
  },
  {
    id: 'currency-converter',
    link: 'https://laura-m-stack.github.io/Currency-Converter-App/',
    image: 'projects/currency-converter.webp?v=4',
    tech: ['Svelte 5', 'TypeScript', 'Vite', 'Vitest']
  }
];

/** Projects shown on the site: everything except demos that aren't online yet. */
export const visibleProjects: ProjectEntry[] = projects.filter((project) => !project.unpublished);

export interface TalkEntry {
  id: string;
  year: string;
}

export const talks: TalkEntry[] = [
  { id: 'm1000ia-webinar', year: '2024' },
  { id: 'intel-panel', year: '2024' },
  { id: 'mefeba-talk', year: '2024' }
];