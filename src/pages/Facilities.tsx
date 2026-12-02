import { Link, useParams } from "react-router-dom";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Tv,
  CookingPot,
  Building2,
  DoorOpen,
  Sun,
  ExternalLink,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { PageShell } from "@/components/PageShell";
import { ExternalLink as ExternalLinkConfirm } from "@/components/ExternalLink";
import { useProperty, DEFAULT_BACKGROUND_URL } from "@/property/useProperty";

// Maps the "icone"/"icon" Select option chosen in Notion's "Guide de l'espace"
// tables to a lucide icon. Falls back to a generic icon per section kind below.
const SECTION_ICONS: Record<string, LucideIcon> = {
  "équipements": Tv,
  cuisine: CookingPot,
  "bâtiment": Building2,
  porte: DoorOpen,
  soleil: Sun,
};

export default function Facilities() {
  const { buildingSlug } = useParams<{ buildingSlug: string }>();
  const { t, lang } = useLanguage();
  const { data: property } = useProperty();

  const sections = (property?.facilities?.sections ?? []).map((section) => ({
    ...section,
    icon: SECTION_ICONS[section.icon ?? ""] ?? (section.kind === "video" ? Tv : Building2),
  }));

  return (
    <PageShell title={t.facilities.title} subtitle={t.facilities.subtitle}>
      {/* Widgets */}
      <div className="px-[30px] space-y-4 lg:px-10">
        {/* Sections accordion */}
        <Accordion type="multiple" className="space-y-3">
          {sections.map((section) => (
            <AccordionItem
              key={section.id}
              value={section.id}
              className="rounded-xl px-4 backdrop-blur-md bg-brand-surface/80 dark:bg-brand-ink/80"
            >
              <AccordionTrigger className="hover:no-underline py-4">
                <div className="flex items-center gap-3">
                  <section.icon
                    className="h-5 w-5 text-brand-ink dark:text-white"
                    strokeWidth={2}
                  />
                  <span className="font-semibold text-brand-ink dark:text-white">
                    {section.title[lang]}
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-4">
                {section.kind === "video" ? (
                  <div className="pt-1 space-y-3">
                    {section.items.map((item) => (
                      <div key={item.name.fr} className="flex items-center gap-3">
                        <img
                          src={item.imageUrl ?? property?.backgroundUrl ?? DEFAULT_BACKGROUND_URL}
                          alt=""
                          className="w-[5rem] h-[4rem] rounded-[0.5rem] object-cover shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-brand-ink dark:text-white truncate">
                            {item.name[lang]}
                          </p>
                          <p className="text-sm text-brand-ink/70 dark:text-white/70 truncate">
                            {item.detail?.[lang] ?? t.facilities.noticeLabel}
                          </p>
                        </div>
                        {item.videoUrl && (
                          <ExternalLinkConfirm
                            href={item.videoUrl}
                            newTab
                            aria-label={t.facilities.videoLinkLabel}
                            className="text-brand-ink dark:text-white shrink-0"
                          >
                            <ExternalLink className="h-5 w-5" strokeWidth={1.75} />
                          </ExternalLinkConfirm>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="pt-1">
                    <img
                      src={section.imageUrl ?? property?.backgroundUrl ?? DEFAULT_BACKGROUND_URL}
                      alt=""
                      className="w-full aspect-[16/7] rounded-lg object-cover mb-4"
                    />
                    <div className="space-y-3">
                      {section.items.map((item) => (
                        <div key={item.name.fr} className="grid grid-cols-2 items-start gap-4">
                          <p className="text-sm font-medium text-brand-ink dark:text-white">
                            {item.name[lang]}
                          </p>
                          <div className="text-left">
                            {(item.detail?.[lang] ?? "").split("\n").map((line, i) => (
                              <p
                                key={i}
                                className="text-sm text-brand-ink/70 dark:text-white/80 leading-snug"
                              >
                                {line}
                              </p>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </PageShell>
  );
}
