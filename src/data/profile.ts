import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Lang } from "~/i18n/ui";

export interface ProfileStat {
  value: string;
  label: string;
}

export interface ProfileRepo {
  name: string;
  href: string;
  topic: string;
  description: string;
  stars: number;
  language: string;
}

export interface ProfileLanguage {
  name: string;
  percent: number;
  color: string;
}

export interface ProfileActivity {
  date: string;
  count: number;
}

export interface ProfileContent {
  intro: string[];
  closing: string;
  stats: ProfileStat[];
  sections: {
    projects: string;
    latestRepos: string;
    stack: string;
    stackLabel: string;
    languagesLabel: string;
    activityLabel: string;
    chronicle: string;
  };
  repos: ProfileRepo[];
  latestRepos: ProfileRepo[];
  stack: string[];
  languages: ProfileLanguage[];
  activity: ProfileActivity[];
  chronicle: ProfileStat[];
}

interface ReadmeData {
  generated_on: string;
  hero: {
    total_repos: number;
    total_stars: number;
    total_followers: number;
  };
  pinned: Array<{
    title: string;
    description: string;
    stars: number;
    topic: string;
    language: string;
  }>;
  chronicle: {
    total_contribution_volume: number;
    growth_percentage: string;
    current_streak: number;
    peak_activity_day: { date: string };
    top_activities: Array<{ date: string; count: number }>;
    languages: ProfileLanguage[];
    stack: string[];
  };
}

interface GitHubRepo {
  name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  language: string | null;
  topics?: string[];
  fork: boolean;
  archived: boolean;
}

const README_DATA_URL = "https://raw.githubusercontent.com/linuxmobile/linuxmobile/main/.github/py/data.json";
const LATEST_REPOS_URL =
  "https://api.github.com/users/linuxmobile/repos?sort=updated&direction=desc&per_page=12&type=owner";

const intro: Record<Lang, string[]> = {
  en: [
    "I'm Braian, linuxmobile. I'm a systems engineer in Buenos Aires. Most of my work starts with the same question: can this be rebuilt?",
    "shin, my NixOS flake, makes every change bootable, reviewable and reversible. oxicord and hibiki try to make the desktop feel less like a compromise. hyprland-dots is a desktop tuned until nothing asks for attention.",
    "I care about open source because a system only becomes real when someone else can read it, run it and change it. Everything I publish is an invitation to do exactly that.",
  ],
  es: [
    "Soy Braian, linuxmobile. Ingeniero de sistemas en Buenos Aires. La mayoría de mi trabajo empieza con la misma pregunta: ¿esto se puede reconstruir?",
    "shin, mi flake de NixOS, hace que cada cambio se pueda arrancar, revisar y revertir. oxicord e hibiki intentan que el escritorio no se sienta como un compromiso. hyprland-dots es un escritorio ajustado hasta que nada pide atención.",
    "Me importa el código abierto porque un sistema solo se vuelve real cuando otra persona puede leerlo, ejecutarlo y cambiarlo. Todo lo que publico es una invitación a hacer exactamente eso.",
  ],
};

const closing: Record<Lang, string> = {
  en: "The system stays quiet so the work above it can be heard.",
  es: "El sistema calla para que se escuche el trabajo que sostiene.",
};

const labels: Record<Lang, ProfileContent["sections"]> = {
  en: {
    projects: "Selected projects",
    latestRepos: "Latest repositories",
    stack: "Stack & languages",
    stackLabel: "Stack",
    languagesLabel: "Languages",
    activityLabel: "Most active days",
    chronicle: "Chronicle",
  },
  es: {
    projects: "Proyectos seleccionados",
    latestRepos: "Últimos repositorios",
    stack: "Stack y lenguajes",
    stackLabel: "Stack",
    languagesLabel: "Lenguajes",
    activityLabel: "Días más activos",
    chronicle: "Crónica",
  },
};

function formatCompact(value: number) {
  if (value < 1000) return String(value);
  return `${(Math.round(value / 100) / 10).toFixed(1)}K`;
}

const CACHE_DIR = path.join(process.cwd(), "node_modules", ".cache", "kaneru");
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;

async function readCache<T>(file: string): Promise<{ data: T; mtime: number } | undefined> {
  try {
    const [contents, info] = await Promise.all([readFile(file, "utf8"), stat(file)]);
    return { data: JSON.parse(contents) as T, mtime: info.mtimeMs };
  } catch {
    return undefined;
  }
}

async function fetchJson<T>(url: string, cacheKey: string): Promise<T> {
  const cacheFile = path.join(CACHE_DIR, `${cacheKey}.json`);
  const cached = await readCache<T>(cacheFile);
  if (cached && Date.now() - cached.mtime < CACHE_TTL_MS) {
    return cached.data;
  }

  const token =
    import.meta.env.GH_TOKEN ??
    import.meta.env.GITHUB_TOKEN ??
    process.env.GH_TOKEN ??
    process.env.GITHUB_TOKEN;

  try {
    const response = await fetch(url, {
      headers: {
        Accept: "application/json",
        "User-Agent": "kaneru-site",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });
    if (!response.ok) {
      const hint =
        response.status === 403 && url.includes("api.github.com")
          ? " GitHub's unauthenticated limit is 60 requests an hour; set GH_TOKEN in .env or the environment."
          : "";
      throw new Error(`Failed to fetch ${url}: ${response.status} ${response.statusText}.${hint}`);
    }

    const data = (await response.json()) as T;
    try {
      await mkdir(CACHE_DIR, { recursive: true });
      await writeFile(cacheFile, JSON.stringify(data, null, 2));
    } catch {
      console.warn(`[profile] could not write cache/${cacheKey}.json`);
    }
    return data;
  } catch (error) {
    if (cached) {
      console.warn(`[profile] using cached ${cacheKey}; refresh failed`);
      return cached.data;
    }
    throw error;
  }
}

let readmeData: Promise<ReadmeData> | undefined;
let latestRepos: Promise<GitHubRepo[]> | undefined;

function getReadmeData() {
  readmeData ??= fetchJson<ReadmeData>(README_DATA_URL, "readme-data");
  return readmeData;
}

function getLatestRepos() {
  latestRepos ??= fetchJson<GitHubRepo[]>(LATEST_REPOS_URL, "latest-repos");
  return latestRepos;
}

function toProfileRepo(repo: ReadmeData["pinned"][number]): ProfileRepo {
  return {
    name: repo.title,
    href: `https://github.com/linuxmobile/${repo.title}`,
    topic: repo.topic,
    description: repo.description,
    stars: repo.stars,
    language: repo.language,
  };
}

function toLatestRepo(repo: GitHubRepo, lang: Lang): ProfileRepo {
  return {
    name: repo.name,
    href: repo.html_url,
    topic: repo.topics?.[0] ?? (lang === "es" ? "Repositorio" : "Repository"),
    description: repo.description ?? (lang === "es" ? "Sin descripción." : "No description."),
    stars: repo.stargazers_count,
    language: repo.language ?? "—",
  };
}

function formatActivityDate(value: string, generatedOn: string, lang: Lang) {
  const year = generatedOn.slice(0, 4);
  const parsed = new Date(`${year} ${value}`);
  if (Number.isNaN(parsed.getTime())) return value;
  return new Intl.DateTimeFormat(lang === "es" ? "es-AR" : "en-US", {
    month: "short",
    day: "numeric",
  }).format(parsed);
}

export async function getProfile(lang: Lang): Promise<ProfileContent> {
  const [data, repos] = await Promise.all([getReadmeData(), getLatestRepos()]);
  const pinnedNames = new Set(data.pinned.map((repo) => repo.title));
  const latest = repos
    .filter((repo) => !repo.fork && !repo.archived && !pinnedNames.has(repo.name))
    .slice(0, 3)
    .map((repo) => toLatestRepo(repo, lang));

  return {
    intro: intro[lang],
    closing: closing[lang],
    stats: [
      { value: String(data.hero.total_repos), label: "repos" },
      {
        value: formatCompact(data.hero.total_stars),
        label: lang === "es" ? "estrellas" : "stars",
      },
      {
        value: String(data.hero.total_followers),
        label: lang === "es" ? "lectores" : "readers",
      },
    ],
    sections: labels[lang],
    repos: data.pinned.map(toProfileRepo),
    latestRepos: latest,
    stack: data.chronicle.stack,
    languages: data.chronicle.languages,
    activity: data.chronicle.top_activities.map((activity) => ({
      date: formatActivityDate(activity.date, data.generated_on, lang),
      count: activity.count,
    })),
    chronicle: [
      {
        value: String(data.chronicle.total_contribution_volume),
        label: lang === "es" ? "contribuciones" : "contributions",
      },
      { value: data.chronicle.growth_percentage, label: lang === "es" ? "crecimiento" : "growth" },
      {
        value: String(data.chronicle.current_streak),
        label: lang === "es" ? "días de racha" : "day streak",
      },
      {
        value: String(data.chronicle.top_activities[0]?.count ?? 0),
        label:
          lang === "es"
            ? `día pico · ${data.chronicle.peak_activity_day.date}`
            : `peak day · ${data.chronicle.peak_activity_day.date}`,
      },
    ],
  };
}
