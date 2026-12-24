import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://akayukii-wiki.pages.dev',
  integrations: [
    starlight({
      title: 'AKAYUKI Wiki',
      description: 'The community encyclopedia for AKAYUKI: Steel Blossoms Red.',
      defaultLocale: 'root',
      defaultTheme: 'dark',
      customCss: ['./src/styles/custom.css'],
      social: {
        github: 'https://github.com/FadingBlade/Akayukii-Wiki',
      },
      sidebar: [
        { label: 'Wiki', items: [{ label: 'Main Page', link: '/' }] },
        { label: 'Game Information', autogenerate: { directory: 'game-information' } },
        { label: 'Game Mechanics', autogenerate: { directory: 'mechanics' } },
        { label: 'Characters', autogenerate: { directory: 'characters' } },
        { label: 'Weapons & Equipment', autogenerate: { directory: 'weapons' } },
        { label: 'Locations', autogenerate: { directory: 'locations' } },
        { label: 'Items', autogenerate: { directory: 'items' } },
        { label: 'Factions', autogenerate: { directory: 'factions' } },
        { label: 'Updates', autogenerate: { directory: 'updates' } },
        { label: 'Community', autogenerate: { directory: 'community' } },
      ],
    }),
  ],
});
