import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  integrations: [
    starlight({
      title: 'AKAYUKI Wiki',
      description: 'The community encyclopedia for AKAYUKI: Steel Blossoms Red.',
      defaultLocale: 'root',
      head: [
        { tag: 'link', attrs: { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@700;800&display=swap' } },
      ],
      editLink: { baseUrl: 'https://github.com/FadingBlade/Akayukii-Wiki/edit/main/' },
      customCss: ['./src/styles/custom.css'],
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/FadingBlade/Akayukii-Wiki',
        },
      ],
      sidebar: [
        { label: 'Main Page', link: '/' },
        { label: 'Start Here', items: [{ autogenerate: { directory: 'game-information' } }] },
        { label: 'Mechanics', items: [{ autogenerate: { directory: 'mechanics' } }] },
        { label: 'Weapons', items: [{ autogenerate: { directory: 'weapons' } }] },
        { label: 'World', items: [{ autogenerate: { directory: 'locations' } }] },
        { label: 'Characters', items: [{ autogenerate: { directory: 'characters' } }] },
        { label: 'Items & Codes', items: [{ autogenerate: { directory: 'items' } }] },
        { label: 'Updates', items: [{ autogenerate: { directory: 'updates' } }] },
        { label: 'Community', items: [{ autogenerate: { directory: 'community' } }] },
      ],
    }),
  ],
});
