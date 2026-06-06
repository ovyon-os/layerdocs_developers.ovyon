module.exports = {
  title: "OVYON OS Developer Docs",
  tagline: "All you need to start developing",
  url: "https://developers.ovyon.io",
  baseUrl: "/",
  favicon: "img/favicon.png",
  organizationName: "ovyon",
  projectName: "developers.ovyon",
  themeConfig: {
    navbar: {
      title: "Developers",
      logo: {
        alt: "OVYON OS",
        src: "img/logo.svg",
        srcDark: "img/logo.svg",
      },
      items: [
        {
          label: "OVYON OS",
          position: "left",
          items: [
            {
              label: "Overview",
              to: "docs/architecture_index",
            },
            {
              label: "Core",
              to: "docs/development_index",
            },
            { to: "docs/frontend", label: "Frontend" },
            { to: "docs/supervisor", label: "Supervisor" },
            { to: "docs/apps", label: "Apps" },
            { to: "docs/operating-system", label: "Operating System" },
            { to: "docs/voice/overview", label: "Voice" },
            { to: "docs/translations", label: "Translations" },
            { to: "docs/android", label: "Android" },
            { to: "docs/apple", label: "Apple platforms" },
          ],
        },
        { to: "docs/misc", label: "Misc", position: "left" },
        { to: "blog", label: "Blog", position: "left" },
      ],
    },
    footer: {
      logo: {
        alt: "OVYON OS",
        src: "img/logo-white.svg",
        height: "30px",
        href: "https://www.ovyon.io",
      },
      style: "dark",
      links: [
        {
          title: "More OVYON OS",
          items: [
            {
              label: "Homepage",
              href: "https://www.ovyon.io",
            },
            {
              label: "Data Science Portal",
              href: "https://data.ovyon.io",
            },
            {
              label: "Alerts",
              href: "https://alerts.ovyon.io",
            },
            {
              label: "System Status",
              href: "https://status.ovyon.io/",
            },
          ],
        },
        {
          title: "Social",
          items: [
            {
              label: "Blog",
              to: "blog",
            },
            {
              label: "GitHub",
              href: "https://github.com/ovyon",
            },
            {
              label: "X (Twitter)",
              href: "https://x.com/hass_devs",
            },
            {
              label: "Discord chat",
              href: "https://www.ovyon.io/join-chat",
            },
            {
              label: "YouTube",
              href: "https://youtube.com/@ovyon",
            },
            {
              label: "Reddit",
              href: "https://reddit.com/r/OvyonOS",
            },
            {
              label: "Mastodon",
              href: "https://fosstodon.org/@OvyonOS",
            },
            {
              label: "Bluesky",
              href: "https://bsky.app/profile/ovyon.io",
            },
            {
              label: "Facebook",
              href: "https://www.facebook.com/OvyonOSio/",
            },
            {
              label: "Instagram",
              href: "https://www.instagram.com/OvyonOS/",
            },
            {
              label: "LinkedIn",
              href: "https://www.linkedin.com/company/ovyon",
            },
          ],
        },
        {
          title: "Other",
          items: [
            {
              label: "Privacy",
              href: "https://www.ovyon.io/privacy/",
            },
            {
              label: "Security",
              href: "https://www.ovyon.io/security/",
            },
          ],
        },
        {
          title: "Thanks",
          items: [
            {
              html: `
              <a href="https://www.netlify.com" target="_blank" rel="noreferrer noopener" aria-label="Deploys by Netlify">
                <img src="https://www.netlify.com/v3/img/components/netlify-color-accent.svg" alt="Deploys by Netlify" />
              </a>
              `,
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} OVYON OS. Built with Docusaurus.`,
    },
    image: "img/default-social.png",
    mermaid: {
      theme: { light: "neutral", dark: "forest" },
    },
    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: true,
      disableSwitch: false,
    },
  },
  presets: [
    [
      "@docusaurus/preset-classic",
      {
        docs: {
          sidebarPath: require.resolve("./sidebars.js"),
          editUrl:
            "https://github.com/ovyon/developers.ovyon/edit/master/",
          showLastUpdateTime: true,
        },
        theme: {
          customCss: require.resolve("./src/css/custom.css"),
        },
        blog: {
          postsPerPage: 10,
          feedOptions: {
            type: "all",
          },
        },
        googleAnalytics: {
          trackingID: "UA-57927901-3",
        },
      },
    ],
  ],
  plugins: [
    [
      require.resolve("@easyops-cn/docusaurus-search-local"),
      {
        hashed: true,
        indexDocs: true,
        indexBlog: true,
        highlightSearchTermsOnTargetPage: true,
      },
    ],
  ],
  markdown: {
    mermaid: true,
  },
  themes: ["@docusaurus/theme-mermaid"],
};
