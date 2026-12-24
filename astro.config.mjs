import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  integrations: [
    starlight({
      title: 'AKAYUKI Wiki',
      description: 'The community encyclopedia for AKAYUKI: Steel Blossoms Red.',
      defaultLocale: 'root',
      customCss: ['./src/styles/custom.css'],
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/FadingBlade/Akayukii-Wiki',
        },
      ],
      sidebar: [
        { label: 'Wiki', items: [{ label: 'Main Page', link: '/' }] },
        { label: 'Game Information', items: [{ autogenerate: { directory: 'game-information' } }] },
        { label: 'Game Mechanics', items: [{ autogenerate: { directory: 'mechanics' } }] },
        { label: 'Characters', items: [{ autogenerate: { directory: 'characters' } }] },
        { label: 'Weapons & Equipment', items: [{ autogenerate: { directory: 'weapons' } }] },
        { label: 'Locations', items: [{ autogenerate: { directory: 'locations' } }] },
        { label: 'Items', items: [{ autogenerate: { directory: 'items' } }] },
        { label: 'Factions', items: [{ autogenerate: { directory: 'factions' } }] },
        { label: 'Updates', items: [{ autogenerate: { directory: 'updates' } }] },
        { label: 'Community', items: [{ autogenerate: { directory: 'community' } }] },
      ],
    }),
  ],
});
