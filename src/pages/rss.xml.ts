import rss from "@astrojs/rss";
import type { AstroGlobal } from "astro";
import MarkdownIt from "markdown-it";
import sanitizeHtml from "sanitize-html";
import { getSiteMeta } from "~/i18n/ui";
import siteConfig from "~/site.config";
import { getSortedPosts, postPath } from "~/utils";

const parser = new MarkdownIt();

// https://docs.astro.build/en/recipes/rss/
export async function GET(_context: AstroGlobal) {
  if (!siteConfig.site) {
    console.warn("Site URL is required for RSS feed generation. Skipping RSS feed generation.");
    return;
  }
  const lang = "en";
  const meta = getSiteMeta(lang);
  const posts = await getSortedPosts(lang);
  return rss({
    stylesheet: "/rss.xsl",
    title: meta.title,
    description: meta.description,
    site: siteConfig.site,
    customData: `<language>${lang}</language>`,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.published,
      description: post.data.description,
      author: post.data.author || siteConfig.author,
      link: postPath(post, lang),
      content: sanitizeHtml(parser.render(post.body || ""), {
        allowedTags: sanitizeHtml.defaults.allowedTags.concat(["img"]),
      }),
    })),
    trailingSlash: false,
  });
}
