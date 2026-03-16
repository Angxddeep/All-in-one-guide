import { defineConfig } from 'vitepress';

export default defineConfig({
  title: 'All in one guide',
  description:
    'Modern guides for POCO X4 GT, Redmi Note 11T Pro (+), and K50i (xaga).',
  base: '/All-in-one-guide/',
  lang: 'en-US',
  outDir: '../build',
  lastUpdated: true,
  head: [['link', { rel: 'icon', href: '/favicon.ico' }]],
  themeConfig: {
    logo: '/img/images/logo.jpg',
    nav: [
      { text: 'Start', link: '/unlocking-bootloader' },
      { text: 'Stock ROM', link: '/stock' },
      {
        text: 'GitHub',
        link: 'https://github.com/angxddeep/All-in-one-guide',
      },
    ],
    sidebar: [
      {
        text: 'Guide',
        items: [
          { text: 'Overview', link: '/' },
          { text: 'Unlocking bootloader', link: '/unlocking-bootloader' },
          { text: 'Rooting your device', link: '/root' },
          { text: 'Flashing stock ROM', link: '/stock' },
          { text: 'Flashing CFW on xaga and unbrick it', link: '/unbrick' },
        ],
      },
    ],
    outline: [2, 3],
    search: {
      provider: 'local',
    },
    socialLinks: [
      {
        icon: 'github',
        link: 'https://github.com/angxddeep/All-in-one-guide',
      },
    ],
    editLink: {
      pattern: 'https://github.com/angxddeep/All-in-one-guide/edit/main/docs/:path',
      text: 'Edit this page on GitHub',
    },
    footer: {
      message: 'Built with VitePress.',
      copyright: `Copyright © ${new Date().getFullYear()} Angaddeep Singh.`,
    },
  },
});
