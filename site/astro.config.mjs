// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
	site: 'https://lateral8.com',
	integrations: [mdx(), sitemap()],
	redirects: {
		'/openxml/':                                    '/articles/openxml/',
		'/generating-passwords-with-python/':          '/articles/generating-passwords-with-python/',
		'/articles-nextjs-create-static-site-part-1/':'/articles/articles-nextjs-create-static-site-part-1/',
		'/project-set-up/':                            '/articles/project-set-up/',
		'/articles-nextjs-create-static-site-part-3/':'/articles/articles-nextjs-create-static-site-part-3/',
		'/articles-nextjs-create-static-site-part-4/':'/articles/articles-nextjs-create-static-site-part-4/',
		'/articles-nextjs-create-static-site-part-5/':'/articles/articles-nextjs-create-static-site-part-5/',
		'/next-js-part-6-dynamic-routes/':             '/articles/next-js-part-6-dynamic-routes/',
	},
	vite: {
		plugins: [tailwindcss()],
	},
	fonts: [
		{
			provider: fontProviders.local(),
			name: 'Atkinson',
			cssVariable: '--font-atkinson',
			fallbacks: ['sans-serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/atkinson-regular.woff'],
						weight: 400,
						style: 'normal',
						display: 'swap',
					},
					{
						src: ['./src/assets/fonts/atkinson-bold.woff'],
						weight: 700,
						style: 'normal',
						display: 'swap',
					},
				],
			},
		},
	],
});
