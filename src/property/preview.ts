import { useSyncExternalStore } from "react";
import type { PropertyData } from "./types";

/**
 * Aperçu en direct depuis l'admin de l'app clients JORO (« Livrets d'accueil »).
 *
 * L'éditeur affiche le livret dans un cadre (`/<slug>/home?preview=1`) et lui
 * envoie le brouillon non enregistré par `postMessage` à chaque modification.
 * Le brouillon reste en mémoire dans ce cadre : rien n'est enregistré, et un
 * visiteur normal (hors cadre, ou sans `?preview`) ne le voit jamais.
 *
 * Seules les origines ci-dessous peuvent envoyer un brouillon, sinon n'importe
 * quel site pourrait encadrer joro-office.fr et y afficher son propre contenu.
 * L'admin lancé en local n'est accepté que hors de joro-office.fr (aperçus de
 * déploiement Netlify, `netlify dev`).
 */
const ADMIN_ORIGINS = ["https://clients.asgard-pilotage.com"];
const LOCAL_ADMIN_ORIGINS = ["http://localhost:3000"];
const MESSAGE_READY = "joro-welcome-book:ready";
const MESSAGE_DRAFT = "joro-welcome-book:draft";

function allowedOrigin(origin: string): boolean {
  if (ADMIN_ORIGINS.includes(origin)) return true;
  const host = window.location.hostname;
  const production = host === "joro-office.fr" || host === "www.joro-office.fr";
  return !production && LOCAL_ADMIN_ORIGINS.includes(origin);
}

/** Décidé une fois au chargement : la navigation interne perd `?preview` mais pas le mode. */
const previewMode =
  typeof window !== "undefined" &&
  window.self !== window.top &&
  new URLSearchParams(window.location.search).has("preview");

const drafts = new Map<string, PropertyData>();
const listeners = new Set<() => void>();

if (previewMode) {
  window.addEventListener("message", (event: MessageEvent) => {
    if (!allowedOrigin(event.origin)) return;
    const message = event.data as { type?: unknown; slug?: unknown; content?: unknown } | null;
    if (!message || message.type !== MESSAGE_DRAFT || typeof message.slug !== "string") return;
    if (!message.content || typeof message.content !== "object") return;
    drafts.set(message.slug, { ...(message.content as Omit<PropertyData, "id">), id: message.slug });
    listeners.forEach((notify) => notify());
  });
  // Le message « prêt » ne porte aucune donnée : l'admin y répond par le brouillon.
  window.parent.postMessage({ type: MESSAGE_READY }, "*");
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  return () => listeners.delete(notify);
}

/** Le brouillon reçu de l'admin pour ce livret, ou `null` hors aperçu. */
export function usePreviewDraft(slug: string | undefined): PropertyData | null {
  return useSyncExternalStore(
    subscribe,
    () => (slug ? drafts.get(slug) ?? null : null),
    () => null,
  );
}
