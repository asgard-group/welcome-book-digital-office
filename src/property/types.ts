/**
 * A text typed in French in the client app's admin (« Livrets d'accueil »),
 * translated to English by DeepL when saved. `en` repeats the French text when
 * translation wasn't available.
 */
export type Bilingual = { fr: string; en: string };

/**
 * Shape of a single building's guest-facing data.
 *
 * Served by `GET /api/building` (see `netlify/functions/building.ts`), which reads
 * it from the JORO client app (`WelcomeBookContent` in its `lib/welcomeBooks.ts`:
 * keep the two in step), falling back to `netlify/functions/_data/buildings.json`.
 */
export type PropertyData = {
  /** Stable building identifier; matches its key in `buildings.json`. */
  id: string;
  /** Public-facing building / property name (shown on the welcome screen). */
  name: string;
  /** Optional until every building sets it. */
  address?: string;
  wifi: {
    network: string;
    password: string;
  };
  /** Guest wifi network, separate from the main one above. Optional until every building sets it. */
  guestWifi?: {
    network: string;
    password: string;
  };
  entryCodes: {
    /** Street door / building entrance keypad code. */
    buildingDoor: string;
    /** Hall access code, entered on the intercom after the street door. */
    hallCode: string;
  };
  /** Brand colors as hex strings. Optional until every building sets them. */
  colors?: {
    primary: string;
    secondary: string;
  };
  /** Hero background photo, served from /buildings/<id>/. Optional until every building sets it. */
  backgroundUrl?: string;
  /** Client logo, served from /buildings/<id>/. Optional until every building sets it. */
  logoUrl?: string;
  /** « Services » tab of the admin. */
  services?: {
    included: { name: Bilingual; icon: string }[];
    quote: { name: Bilingual; icon: string; email?: string }[];
  };
  /**
   * « Adresses utiles » tab of the admin, grouped by category id.
   * `name`/`address` aren't translated (real place names/addresses).
   */
  addresses?: Record<
    string,
    { name: string; address: string; distance?: string; price?: string; description?: Bilingual }[]
  >;
  /**
   * « Guide de l'espace » tab of the admin: equipment and floor sections, in display order.
   */
  facilities?: {
    sections: {
      id: string;
      title: Bilingual;
      kind: "video" | "info";
      icon?: string;
      /** Shared image for "info" (floor) sections. */
      imageUrl?: string;
      items: {
        name: Bilingual;
        detail?: Bilingual;
        videoUrl?: string;
        /** Per-item image for "video" (equipment) sections. */
        imageUrl?: string;
      }[];
    }[];
  };
};
