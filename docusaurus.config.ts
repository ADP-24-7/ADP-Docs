import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'ADP',
  tagline: 'Evidence-driven privacy control for financial AI, SaaS and Digital Assets.',
  favicon: 'img/favicon.svg',
  url: 'https://adp-24-7.github.io',
  baseUrl: '/',
  organizationName: 'ADP-24-7',
  projectName: 'ADP-Docs',
  onBrokenLinks: 'throw',
  i18n: {
    defaultLocale: 'ko',
    locales: ['ko'],
  },
  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },
  themes: ['@docusaurus/theme-mermaid'],
  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: 'docs',
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/ADP-24-7/ADP-Docs/tree/main/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],
  themeConfig: {
    navbar: {
      title: 'ADP',
      items: [
        {type: 'docSidebar', sidebarId: 'docsSidebar', position: 'left', label: 'Documentation'},
        {to: '/docs/getting-started/overview', label: 'Getting Started', position: 'left'},
        {to: '/docs/architecture/overview', label: 'Architecture', position: 'left'},
        {to: '/docs/security/overview', label: 'Security', position: 'left'},
        {to: '/docs/reference/policy-contract', label: 'Reference', position: 'left'},
        {to: '/docs/release-notes', label: 'Release Notes', position: 'left'},
        {href: 'https://github.com/ADP-24-7/ADP-Docs', label: 'GitHub', position: 'right'},
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {label: 'Getting Started', to: '/docs/getting-started/overview'},
            {label: 'Architecture', to: '/docs/architecture/overview'},
            {label: 'Security', to: '/docs/security/overview'},
          ],
        },
        {
          title: 'Repositories',
          items: [
            {label: 'ADP-BE', href: 'https://github.com/ADP-24-7/ADP-BE'},
            {label: 'ADP-DA', href: 'https://github.com/ADP-24-7/ADP-DA'},
            {label: 'ADP-FE', href: 'https://github.com/ADP-24-7/ADP-FE'},
            {label: 'ADP-Infra', href: 'https://github.com/ADP-24-7/ADP-Infra'},
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} ADP.`,
    },
    prism: {
      additionalLanguages: ['bash', 'json', 'yaml'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
