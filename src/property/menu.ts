import { KeyRound, Home as HomeIcon, Info as InfoIcon, Compass, Recycle, ConciergeBell } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Translation } from "@/i18n/translations";

export type MenuItem = { label: string; desc?: string; icon: LucideIcon; to: string };

/** Rubriques du livret, dans l'ordre d'affichage (menu d'accueil mobile, onglets desktop). */
export function buildMenu(buildingSlug: string | undefined, t: Translation): MenuItem[] {
  return [
    { label: t.welcome.menu.checkin, icon: KeyRound, to: `/${buildingSlug}/checkin` },
    { label: t.welcome.menu.facilities, icon: HomeIcon, to: `/${buildingSlug}/facilities` },
    { label: t.welcome.menu.services, icon: ConciergeBell, to: `/${buildingSlug}/services` },
    { label: t.welcome.menu.info, icon: InfoIcon, to: `/${buildingSlug}/info` },
    { label: t.welcome.menu.explore, icon: Compass, to: `/${buildingSlug}/explore` },
    { label: t.welcome.menu.checkout, icon: Recycle, to: `/${buildingSlug}/checkout` },
  ];
}
