import fs from "node:fs";
import path from "node:path";
import { Resvg } from "@resvg/resvg-js";
import type { APIContext, InferGetStaticPropsType } from "astro";
import { render } from "astro:content";
import type { ReactNode } from "react";
import satori, { type SatoriOptions } from "satori";
import { html } from "satori-html";
import siteConfig from "~/site.config";
import { dateString, getSortedPosts, resolveThemeColorStyles } from "~/utils";

/* The card is built from the same art direction as the profile artwork:
   deep-sea ground, ASCII cell field, hairline panels, Playfair titles,
   JetBrains Mono labels. */

const fontFile = (name: string) => fs.readFileSync(path.resolve("./src/assets/fonts", name));
const assetUri = (name: string) =>
  `data:image/png;base64,${fs
    .readFileSync(path.resolve("./src/assets", name))
    .toString("base64")}`;

const playfair = fontFile("PlayfairDisplay-500.ttf");
const inter = fontFile("Inter-400.ttf");
const mono = fontFile("JetBrainsMono-400.ttf");
const delaGothic = fs.readFileSync(
  path.resolve("./node_modules/@expo-google-fonts/dela-gothic-one/400Regular/DelaGothicOne_400Regular.ttf"),
);

const fieldImage = assetUri("og-field.png");

const themeNames = siteConfig.themes.include;
const themeStyles = await resolveThemeColorStyles(themeNames, siteConfig.themes.overrides);
const darkTheme = themeNames.find((name) => name.includes("dark")) ?? themeNames[0];
const theme = themeStyles[darkTheme];

// Theme overrides carry an alpha channel; the card paints flat colors.
const solid = (value: string) => (/^#[0-9a-f]{8}$/i.test(value) ? value.slice(0, 7) : value);

// Palette pinned to the artwork rather than the visitor's theme: a card is
// rendered once and shown everywhere.
const ink = {
  bg: solid(theme?.background || "#040C0F"),
  panel: "#071419",
  line: solid(theme?.separator || "#183843"),
  muted: "#78A5AE",
  accent: solid(theme?.accent || "#66CFE2"),
  title: solid(theme?.heading1 || "#A9DFE8"),
};

const ogOptions: SatoriOptions = {
  fonts: [
    { data: playfair, name: "Playfair Display", style: "normal", weight: 500 },
    { data: inter, name: "Inter", style: "normal", weight: 400 },
    { data: mono, name: "JetBrains Mono", style: "normal", weight: 400 },
    { data: delaGothic, name: "Dela Gothic One", style: "normal", weight: 400 },
  ],
  height: 630,
  width: 1200,
};

const panelFill = "rgba(7, 20, 25, 0.82)";
const barFill = "rgba(7, 20, 25, 0.70)";

const monoLabel = (extra = "") =>
  `font-family: 'JetBrains Mono'; letter-spacing: 0.22em; text-transform: uppercase; ${extra}`;

const titleSize = (title: string) => {
  const length = title.length;
  if (length > 96) return 46;
  if (length > 72) return 54;
  if (length > 52) return 62;
  return 74;
};

interface CardProps {
  title: string;
  pubDate?: string;
  minutesRead?: string;
  number?: number;
  author: string;
}

const chip = (value: string) => `
	<div style="display: flex; align-items: center; border: 1px solid ${ink.line}; background: ${panelFill}; padding: 7px 12px; ${monoLabel(
    `color: ${ink.muted}; font-size: 13px;`,
  )}">
		${value}
	</div>`;

// satori treats whitespace-only text nodes as children, so the template is
// collapsed to a single line of markup before it reaches the renderer.
const compact = (source: string) => source.replace(/\n\s*/g, "").replace(/>\s+</g, "><");

const markup = ({ title, pubDate, minutesRead, number, author }: CardProps) =>
  compact(`
	<div style="display: flex; flex-direction: column; position: relative; overflow: hidden; width: 1200px; height: 630px; background: ${ink.bg}; border: 1px solid ${ink.line}; font-family: 'Inter';">
		<img src="${fieldImage}" style="position: absolute; top: 0; left: 0; width: 1200px; height: 630px; opacity: 0.34;" />

		<div style="display: flex; flex-direction: row; align-items: center; justify-content: space-between; position: relative; height: 76px; padding: 0 52px; border-bottom: 1px solid ${ink.line}; background: ${barFill};">
			<div style="display: flex; flex-direction: row; align-items: center; gap: 14px;">
				<span style="${monoLabel(`color: ${ink.accent}; font-size: 15px;`)}">kaneru / blog</span>
			</div>
			<span style="${monoLabel(`color: ${ink.muted}; font-size: 13px;`)}">${pubDate ? `${pubDate}` : "field notes"}</span>
		</div>

		<div style="display: flex; flex-direction: column; position: relative; flex: 1; padding: 52px; justify-content: space-between;">
			<div style="display: flex; flex-direction: column; gap: 22px;">
				<span style="${monoLabel(`color: ${ink.accent}; font-size: 14px;`)}">// ${number ? "post" : "kernel"}</span>
				<div style="display: flex; font-family: 'Playfair Display'; font-size: ${titleSize(title)}px; line-height: 1.06; color: ${ink.title}; max-width: 980px;">
					${title}
				</div>
			</div>
			<div style="display: flex; flex-direction: column; gap: 18px;">
				<div style="display: flex; height: 1px; width: 100%; background: ${ink.line};"></div>
				<div style="display: flex; flex-direction: row; align-items: center; justify-content: space-between;">
					<span style="${monoLabel(`color: ${ink.muted}; font-size: 13px;`)}">${pubDate ? `${pubDate} — ${author}` : author}</span>
					<div style="display: flex; flex-direction: row; gap: 8px;">
						${number ? chip(`#${String(number).padStart(2, "0")}`) : chip("kaneru.netlify.app")}
						${minutesRead ? chip(minutesRead) : ""}
					</div>
				</div>
			</div>
		</div>
	</div>
`);

type Props = InferGetStaticPropsType<typeof getStaticPaths>;

export async function GET(context: APIContext) {
  const props = context.props as Props;
  const card = markup(props);
  const svg = await satori(html(card) as ReactNode, ogOptions);
  const png = new Resvg(svg).render().asPng();
  return new Response(png, {
    headers: {
      "Cache-Control": "public, max-age=31536000, immutable",
      "Content-Type": "image/png",
    },
  });
}

export async function getStaticPaths() {
  const posts = await getSortedPosts();
  const cards = await Promise.all(
    posts.map(async (post, index) => {
      const { remarkPluginFrontmatter } = await render(post);
      return {
        params: { slug: post.id },
        props: {
          title: post.data.title,
          pubDate: post.data.published ? dateString(post.data.published) : undefined,
          minutesRead: remarkPluginFrontmatter.minutesRead as string | undefined,
          number: index + 1,
          author: post.data.author || siteConfig.author,
        },
      };
    }),
  );

  return cards.concat([
    {
      params: { slug: "__default" },
      props: {
        title: siteConfig.title,
        pubDate: undefined,
        minutesRead: undefined,
        number: undefined,
        author: siteConfig.author,
      },
    },
  ]);
}
