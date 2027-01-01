// astro.config.mjs
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

function rehypeFigureCaption() {
	function walk(node) {
		if (!node || !Array.isArray(node.children)) return;

		for (const child of node.children) {
			if (child.type === 'element' && child.tagName === 'p') {
				const meaningful = child.children.filter(
					(c) => !(c.type === 'text' && c.value.trim() === '')
				);

				if (
					meaningful.length === 1 &&
					meaningful[0].type === 'element' &&
					meaningful[0].tagName === 'img' &&
					meaningful[0].properties?.title
				) {
					const img = meaningful[0];
					const caption = String(img.properties.title);
					delete img.properties.title;

					child.tagName = 'figure';
					child.properties = {};
					child.children = [
						img,
						{
							type: 'element',
							tagName: 'figcaption',
							properties: {},
							children: [{ type: 'text', value: caption }],
						},
					];
					continue;
				}
			}

			walk(child);
		}
	}

	return (tree) => walk(tree);
}

export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
		rehypePlugins: [rehypeFigureCaption],
	},
});