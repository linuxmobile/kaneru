export const languages = {
  en: "English",
  es: "Español",
} as const;

export const defaultLang = "en";

export type Lang = keyof typeof languages;

const en = {
  "site.title": "霞る (Kaneru) Zen - Where Code Meets Kernel",
  "site.description":
    "A kernel of wisdom in the digital realm. Where elegant code meets system-level thinking, inspired by Unix philosophy and the art of minimal, purposeful programming.",
  "nav.home": "Home",
  "nav.blog": "Blog",
  "nav.about": "About",
  "nav.github": "GitHub",
  "header.path": "PATH",
  "header.online": "online",
  "header.menu": "Menu",
  "header.openSearch": "Open Search",
  "header.toggleTheme": "Toggle dark mode",
  "header.selectTheme": "Select theme",
  "header.language": "Language",
  "search.devMessage":
    "Search is only available in production builds. Try building and previewing the site to test it out locally.",
  "home.readme": "README",
  "home.profile": "PROFILE",
  "home.series": "Series",
  "home.tags": "Tags",
  "home.latest": "Latest",
  "home.articles": "Articles",
  "blog.archive": "Archive",
  "blog.archiveDescription": "All posts in the archive",
  "blog.entries": "entries",
  "blog.page": "Page",
  "blog.newer": "Newer Posts",
  "blog.older": "Older Posts",
  "blog.read": "read",
  "blog.nextInSeries": "Next",
  "blog.morePosts": "More Posts",
  "blog.comments": "Comments",
  "blog.seriesHeading": "Series",
  "blog.entriesIn": "entries in",
  "blog.tagHeading": "Tag",
  "blog.postsTagged": "All posts tagged with",
  "blog.seriesTitle": "Series",
  "blog.seriesDescription": "All posts in the",
  "post.minRead": "{minutes} min read",
  "post.tableOfContents": "Table of Contents",
  "about.title": "About Me",
  "about.who": "Who am I?",
  "about.latest": "Latest posts",
  "notFound.message": "page not found",
  "notFound.home": "cd ~",
  "calendar.contributions": "{count} contributions in {year}",
  "calendar.lastYear": "the last year",
  "calendar.less": "Less",
  "calendar.more": "More",
  "footer.copyright": "not really copyrighted, but we pretend",
  "footer.eof": "eof",
  "rss.description": "Posts on kaneru",
};

export type UIKey = keyof typeof en;

const es: Record<UIKey, string> = {
  "site.title": "霞る (Kaneru) Zen - Donde el código se encuentra con el kernel",
  "site.description":
    "Un núcleo de sabiduría en el reino digital. Donde el código elegante se encuentra con el pensamiento a nivel de sistema, inspirado en la filosofía Unix y el arte de la programación mínima y con propósito.",
  "nav.home": "Inicio",
  "nav.blog": "Blog",
  "nav.about": "Sobre mí",
  "nav.github": "GitHub",
  "header.path": "RUTA",
  "header.online": "en línea",
  "header.menu": "Menú",
  "header.openSearch": "Abrir búsqueda",
  "header.toggleTheme": "Cambiar modo oscuro",
  "header.selectTheme": "Elegir tema",
  "header.language": "Idioma",
  "search.devMessage":
    "La búsqueda solo está disponible en compilaciones de producción. Compilá y previsualizá el sitio para probarla localmente.",
  "home.readme": "README",
  "home.profile": "PERFIL",
  "home.series": "Series",
  "home.tags": "Etiquetas",
  "home.latest": "Últimos",
  "home.articles": "Artículos",
  "blog.archive": "Archivo",
  "blog.archiveDescription": "Todas las entradas del archivo",
  "blog.entries": "entradas",
  "blog.page": "Página",
  "blog.newer": "Entradas más recientes",
  "blog.older": "Entradas anteriores",
  "blog.read": "leer",
  "blog.nextInSeries": "Siguiente",
  "blog.morePosts": "Más entradas",
  "blog.comments": "Comentarios",
  "blog.seriesHeading": "Series",
  "blog.entriesIn": "entradas en",
  "blog.tagHeading": "Etiqueta",
  "blog.postsTagged": "Todas las entradas etiquetadas con",
  "blog.seriesTitle": "Serie",
  "blog.seriesDescription": "Todas las entradas de la serie",
  "post.minRead": "{minutes} min de lectura",
  "post.tableOfContents": "Índice",
  "about.title": "Sobre mí",
  "about.who": "¿Quién soy?",
  "about.latest": "Últimas entradas",
  "notFound.message": "página no encontrada",
  "notFound.home": "cd ~",
  "calendar.contributions": "{count} contribuciones en {year}",
  "calendar.lastYear": "el último año",
  "calendar.less": "Menos",
  "calendar.more": "Más",
  "footer.copyright": "en realidad no tiene copyright, pero fingimos",
  "footer.eof": "fin",
  "rss.description": "Entradas en kaneru",
};

export const ui = { en, es } as const;

export function isLang(value: string): value is Lang {
  return value in languages;
}

export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split("/");
  return first && first !== defaultLang && isLang(first) ? first : defaultLang;
}

export function getLocalePrefix(lang: Lang) {
  return lang === defaultLang ? "" : `/${lang}`;
}

/** Adds the locale prefix to an absolute site path. */
export function localizePath(path: string, lang: Lang) {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (lang === defaultLang) return clean;
  return clean === "/" ? `/${lang}` : `/${lang}${clean}`;
}

/** Removes a non-default locale prefix from a site path. */
export function stripLocale(path: string) {
  for (const lang of Object.keys(languages) as Lang[]) {
    if (lang === defaultLang) continue;
    if (path === `/${lang}`) return "/";
    if (path.startsWith(`/${lang}/`)) return path.slice(lang.length + 1);
  }
  return path;
}

/** Builds the equivalent path in another locale. */
export function switchLocalePath(path: string, lang: Lang) {
  return localizePath(stripLocale(path), lang);
}

export function useTranslations(lang: Lang) {
  return function t(key: UIKey, values?: Record<string, string | number>) {
    let text: string = ui[lang][key] ?? ui[defaultLang][key];
    if (values) {
      for (const [name, value] of Object.entries(values)) {
        text = text.replaceAll(`{${name}}`, String(value));
      }
    }
    return text;
  };
}

export function getSiteMeta(lang: Lang) {
  const t = useTranslations(lang);
  return {
    title: t("site.title"),
    description: t("site.description"),
  };
}
