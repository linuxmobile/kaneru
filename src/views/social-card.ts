import fs from "node:fs";
import path from "node:path";
import { Resvg } from "@resvg/resvg-js";
import type { APIContext, InferGetStaticPropsType } from "astro";
import { render } from "astro:content";
import type { ReactNode } from "react";
import satori, { type SatoriOptions } from "satori";
import { getSiteMeta, useTranslations, type Lang } from "~/i18n/ui";
import siteConfig from "~/site.config";
import {
  dateString,
  getSortedPosts,
  postSlug,
  resolveThemeColorStyles,
} from "~/utils";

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

const fieldImage = assetUri("og-field.png");

const themeNames = siteConfig.themes.include;
const themeStyles = await resolveThemeColorStyles(themeNames, siteConfig.themes.overrides);
const darkTheme = themeNames.find((name) => name.includes("dark")) ?? themeNames[0];
const theme = themeStyles[darkTheme];

const solid = (value: string) => (/^#[0-9a-f]{8}$/i.test(value) ? value.slice(0, 7) : value);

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
  ],
  height: 630,
  width: 1200,
};

const panelFill = "rgba(7, 20, 25, 0.82)";
const barFill = "rgba(7, 20, 25, 0.70)";
const domain = siteConfig.site.replace(/^https?:\/\//, "").replace(/\/$/, "");

const titleSize = (title: string) => {
  const length = title.length;
  if (length > 96) return 46;
  if (length > 72) return 54;
  if (length > 52) return 62;
  return 74;
};

const plainTitle = (title: string) => {
  const cjk = /[\u3000-\u30ff\u3400-\u9fff\uff00-\uffef]/;
  const cleaned = title
    .replace(new RegExp(`${cjk.source}+`, "g"), " ")
    .replace(/\s+/g, " ")
    .trim();
  const withoutGloss = cjk.test(title[0] ?? "") ? cleaned.replace(/^\([^)]*\)\s*/, "") : cleaned;
  return withoutGloss || title;
};

interface CardProps {
  title: string;
  pubDate?: string;
  minutesRead?: string;
  number?: number;
  author: string;
}

type El = { type: string; props: { style?: Record<string, unknown>; children?: unknown } };

type Style = Record<string, string | number>;

const box = (style: Style, children: unknown = []): El => ({
  type: "div",
  props: { style: { display: "flex", ...style }, children },
});

const monoLabel = (style: Style, children: string): El => ({
  type: "span",
  props: {
    style: { fontFamily: "'JetBrains Mono'", letterSpacing: "0.22em", textTransform: "uppercase", ...style },
    children,
  },
});

const chip = (value: string): El =>
  box(
    {
      alignItems: "center",
      border: `1px solid ${ink.line}`,
      background: panelFill,
      padding: "7px 12px",
      fontFamily: "'JetBrains Mono'",
      letterSpacing: "0.22em",
      textTransform: "uppercase",
      color: ink.muted,
      fontSize: 13,
    },
    value,
  );

const markup = ({ title, pubDate, minutesRead, number, author }: CardProps): El => {
  const heading = plainTitle(title);
  return box(
    {
      flexDirection: "column",
      position: "relative",
      overflow: "hidden",
      width: 1200,
      height: 630,
      background: ink.bg,
      border: `1px solid ${ink.line}`,
      fontFamily: "'Inter'",
    },
    [
      {
        type: "img",
        props: {
          src: fieldImage,
          width: 1200,
          height: 630,
          style: { position: "absolute", top: 0, left: 0, width: 1200, height: 630, opacity: 0.34 },
        },
      },
      box(
        {
          alignItems: "center",
          justifyContent: "space-between",
          position: "relative",
          height: 76,
          padding: "0 52px",
          borderBottom: `1px solid ${ink.line}`,
          background: barFill,
        },
        [
          box({ alignItems: "center", gap: 14 }, [monoLabel({ color: ink.accent, fontSize: 15 }, "kaneru / blog")]),
          monoLabel({ color: ink.muted, fontSize: 13 }, pubDate ?? "field notes"),
        ],
      ),
      box({ flexDirection: "column", position: "relative", flex: 1, padding: 52, justifyContent: "space-between" }, [
        box({ flexDirection: "column", gap: 22 }, [
          monoLabel({ color: ink.accent, fontSize: 14 }, `// ${number ? "post" : "kernel"}`),
          box(
            {
              fontFamily: "'Playfair Display'",
              fontSize: titleSize(heading),
              lineHeight: 1.06,
              color: ink.title,
              maxWidth: 980,
            },
            heading,
          ),
        ]),
        box({ flexDirection: "column", gap: 18 }, [
          box({ height: 1, width: "100%", background: ink.line }, ""),
          box({ alignItems: "center", justifyContent: "space-between" }, [
            monoLabel({ color: ink.muted, fontSize: 13 }, pubDate ? `${pubDate} — ${author}` : author),
            box({ gap: 8 }, [
              chip(number ? `#${String(number).padStart(2, "0")}` : domain),
              ...(minutesRead ? [chip(minutesRead)] : []),
            ]),
          ]),
        ]),
      ]),
    ],
  );
};

export function createSocialCardRoute(lang: Lang) {
  const t = useTranslations(lang);
  const siteMeta = getSiteMeta(lang);

  type Props = InferGetStaticPropsType<typeof getStaticPaths>;

  async function getStaticPaths() {
    const posts = await getSortedPosts(lang);
    const cards: { params: { slug: string }; props: CardProps }[] = await Promise.all(
      posts.map(async (post, index) => {
        const { remarkPluginFrontmatter } = await render(post);
        const minutes = remarkPluginFrontmatter.minutes as number | undefined;
        return {
          params: { slug: postSlug(post) },
          props: {
            title: post.data.title,
            pubDate: post.data.published ? dateString(post.data.published) : undefined,
            minutesRead: minutes ? t("post.minRead", { minutes }) : undefined,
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
          title: siteMeta.title,
          pubDate: undefined,
          minutesRead: undefined,
          number: undefined,
          author: siteConfig.author,
        },
      },
    ]);
  }

  async function GET(context: APIContext) {
    const props = context.props as Props;
    const svg = await satori(markup(props) as unknown as ReactNode, ogOptions);
    const png = new Resvg(svg, { font: { loadSystemFonts: false } }).render().asPng();
    return new Response(new Uint8Array(png), {
      headers: {
        "Cache-Control": "public, max-age=31536000, immutable",
        "Content-Type": "image/png",
      },
    });
  }

  return { getStaticPaths, GET };
}
