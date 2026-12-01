import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  ChevronRight,
  UtensilsCrossed,
  ParkingSquare,
  TramFront,
  Landmark,
  Sparkles,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { PageShell } from "@/components/PageShell";
import { ExternalLink } from "@/components/ExternalLink";
import { useProperty } from "@/property/useProperty";

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  restaurants: UtensilsCrossed,
  parking: ParkingSquare,
  transport: TramFront,
  pratique: Wrench,
  wellness: Sparkles,
  culture: Landmark,
};

export default function Explore() {
  const { buildingSlug } = useParams<{ buildingSlug: string }>();
  const { t, lang } = useLanguage();
  const { data: property } = useProperty();
  const [active, setActive] = useState<string>("restaurants");

  const categories = t.explore.categories.map((cat) => ({
    ...cat,
    icon: CATEGORY_ICONS[cat.id],
  }));
  const displayList = property?.addresses?.[active] ?? [];


  return (
    <PageShell title={t.explore.title} subtitle={t.explore.subtitle}>
      {/* Widgets */}
      <div className="px-[30px] space-y-4 lg:px-10">
        <div className="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-6 gap-3 lg:max-w-[720px]">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={cn(
                "flex flex-col items-center justify-center gap-[6px] w-full aspect-[106/92] rounded-xl text-sm font-medium transition-colors backdrop-blur-md",
                active === cat.id
                  ? "bg-brand-ink text-white dark:bg-white dark:text-brand-ink"
                  : "bg-brand-surface/80 dark:bg-brand-ink/80 text-brand-ink dark:text-white hover:bg-brand-surface/90 dark:hover:bg-brand-ink/85"
              )}
            >
              <cat.icon className="h-7 w-7 shrink-0" strokeWidth={1.5} />
              <span className="truncate">{cat.label}</span>
            </button>
          ))}
        </div>

        <div className="space-y-3 lg:grid lg:grid-cols-2 lg:gap-3 lg:space-y-0">
          {displayList?.length === 0 && (
            <p className="text-center text-sm text-white/80 py-6 lg:col-span-2 lg:text-brand-ink/70 dark:lg:text-white/80">
              {t.explore.comingSoon}
            </p>
          )}
          {displayList?.map((place, i) => (
            <ExternalLink
              key={`${place.name}-${i}`}
              href={`https://www.google.com/maps/search/${encodeURIComponent(
                place.address ? `${place.name}, ${place.address}` : place.name
              )}`}
              newTab
              className="flex items-center justify-between rounded-xl px-4 py-3 backdrop-blur-md bg-brand-surface/80 dark:bg-brand-ink/80 hover:bg-brand-surface/90 dark:hover:bg-brand-ink/85 transition-colors"
            >
              <div className="min-w-0 flex-1">
                <p className="text-[17px] font-semibold text-brand-ink dark:text-white truncate">
                  {place.name}
                </p>
                {[place.description?.[lang], place.distance, place.price].filter(Boolean).length > 0 && (
                  <p className="text-[14px] text-brand-ink/70 dark:text-white/80 mt-0.5 truncate">
                    {[place.description?.[lang], place.distance, place.price].filter(Boolean).join(" · ")}
                  </p>
                )}
              </div>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-ink/10 dark:bg-white/10 shrink-0 ml-3">
                <ChevronRight
                  className="h-5 w-5 text-brand-ink dark:text-white"
                  strokeWidth={1.75}
                />
              </span>
            </ExternalLink>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
