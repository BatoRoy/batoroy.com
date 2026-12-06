// Loads site.json: the one file to edit when the projects or the about text change.
// Both pages (the shell at / and the Neovim page at /nvim/) read it through here.

const FALLBACK = { name: "batoroy", github: "BatoRoy", about: "", projects: {} };

export async function loadSite() {
  try {
    const res = await fetch("/site.json", { cache: "no-cache" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const site = { ...FALLBACK, ...(await res.json()) };
    return { ...site, error: null };
  } catch (err) {
    console.error("site.json could not be loaded:", err);
    return { ...FALLBACK, error: "site.json could not be loaded (" + err.message + ")" };
  }
}

export const githubUrl = (site) => "https://github.com/" + site.github;
export const githubLabel = (site) => "github.com/" + site.github;

// A project links to its GitHub repo unless it gives its own "url".
export const projectUrl = (site, project) => project.url || githubUrl(site) + "/" + project.name;
