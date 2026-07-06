import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: '두산 AI Agent 구축 가이드',
  tagline: 'Copilot Studio 새 경험으로 만드는 두산 9개 팀 AI Agent',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://doosan-agent-handson.vercel.app',
  baseUrl: '/',
  clientModules: ['./src/client/clipboardFallback.ts'],
  organizationName: 'builders',
  projectName: 'doosan-agent-handson',
  onBrokenLinks: 'throw',
  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'ko',
    locales: ['ko'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          path: 'course',
          sidebarPath: './sidebars.ts',
          routeBasePath: 'docs',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],
  themes: ['@docusaurus/theme-mermaid'],

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',
    docs: {
      sidebar: {
        hideable: false,
        autoCollapseCategories: false,
      },
    },
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: '두산 AI Agent 구축 가이드',
      items: [
        {
          type: 'doc',
          docId: 'intro',
          position: 'left',
          label: '홈',
        },
        {
          type: 'doc',
          docId: 'agents/agents-overview',
          position: 'left',
          label: '2. HRD 데모',
        },
        {
          type: 'doc',
          docId: 'business-finance-api',
          position: 'left',
          label: '3. 커스텀 커넥터 실습',
        },
        {
          type: 'doc',
          docId: 'patterns/index',
          position: 'left',
          label: '4. 기능 패턴',
        },
      ],
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
