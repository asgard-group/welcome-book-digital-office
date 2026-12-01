import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  ArrowRight,
  Check,
  Pencil,
  Wrench,
  KeyRound,
  Sparkles,
  Wifi,
  ShieldCheck,
  CookingPot,
  Coffee,
  Droplet,
  BellRing,
  Printer,
  Apple,
  Palette,
  Leaf,
  Armchair,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useProperty } from "@/property/useProperty";
import meetingImg from "@/assets/meeting.jpg";
import kaffeImg from "@/assets/kaffe.jpg";
import livingImg from "@/assets/living.jpg";
import { useLanguage } from "@/i18n/LanguageContext";
import { PageShell } from "@/components/PageShell";
import { ExternalLink } from "@/components/ExternalLink";

const JORO_SPACE_IMAGES = [meetingImg, kaffeImg, livingImg];

// Maps the "icone" Select option chosen in Notion's Services table to a lucide icon.
const SERVICE_ICONS: Record<string, LucideIcon> = {
  "clé": KeyRound,
  bouclier: ShieldCheck,
  wifi: Wifi,
  cuisine: CookingPot,
  "café": Coffee,
  "ménage": Sparkles,
  outil: Wrench,
  eau: Droplet,
  imprimante: Printer,
  nourriture: Apple,
  "déco": Palette,
  plante: Leaf,
  mobilier: Armchair,
  alarme: BellRing,
};

function ServiceCard({
  icon: Icon,
  title,
  indicator,
  href,
}: {
  icon: LucideIcon;
  title: string;
  indicator: React.ReactNode;
  href?: string;
}) {
  const content = (
    <>
      <Icon className="h-6 w-6 text-brand-ink dark:text-white" strokeWidth={1.75} />
      <span className="absolute top-3 right-3 flex h-7 w-7 items-center justify-center rounded-full bg-brand-ink/10 dark:bg-white/10">
        {indicator}
      </span>
      <p className="mt-4 pr-[36px] text-[15px] font-semibold text-brand-ink dark:text-white leading-snug">
        {title}
      </p>
    </>
  );
  const className = "relative rounded-xl p-4 backdrop-blur-md bg-brand-surface/80 dark:bg-brand-ink/80";

  if (href) {
    return (
      <ExternalLink href={href} className={className}>
        {content}
      </ExternalLink>
    );
  }
  return <div className={className}>{content}</div>;
}

export default function Services() {
  const { buildingSlug } = useParams<{ buildingSlug: string }>();
  const { t, lang } = useLanguage();
  const { data: property } = useProperty();
  const [active, setActive] = useState<string>("inclus");

  const includedItems = property?.services?.included ?? [];
  const quoteItems = property?.services?.quote ?? [];

  const tabs = [
    { id: "inclus", label: t.services.tabIncluded, count: includedItems.length },
    { id: "devis", label: t.services.tabQuote, count: quoteItems.length },
  ];

  return (
    <PageShell title={t.services.title} subtitle={t.services.subtitle}>
      {/* Widgets */}
      <div className="px-[30px] space-y-4 lg:px-10">
        <div className="flex rounded-full p-[0.1rem] lg:max-w-md backdrop-blur-md bg-brand-surface/80 dark:bg-brand-ink/80">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActive(tab.id)}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 rounded-full py-3 text-sm font-medium transition-colors",
                active === tab.id
                  ? "bg-brand-ink text-white dark:bg-white dark:text-brand-ink"
                  : "text-brand-ink dark:text-white"
              )}
            >
              <span>{tab.label}</span>
              <span
                className={cn(
                  "flex items-center justify-center h-5 min-w-[20px] px-1.5 rounded-full text-xs font-medium",
                  active === tab.id
                    ? "bg-white/20 text-white dark:bg-brand-ink/10 dark:text-brand-ink"
                    : "bg-brand-ink/10 text-brand-ink dark:bg-white/10 dark:text-white"
                )}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {active === "inclus" && (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
            {includedItems.map((item) => (
              <ServiceCard
                key={item.name.fr}
                icon={SERVICE_ICONS[item.icon] ?? Wrench}
                title={item.name[lang]}
                indicator={<Check className="h-4 w-4 text-brand-ink dark:text-white" strokeWidth={2.5} />}
              />
            ))}
          </div>
        )}

        {active === "devis" && (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
            {quoteItems.map((item) => (
              <ServiceCard
                key={item.name.fr}
                icon={SERVICE_ICONS[item.icon] ?? Wrench}
                title={item.name[lang]}
                href={`mailto:${item.email}`}
                indicator={<Pencil className="h-4 w-4 text-brand-ink dark:text-white" strokeWidth={2.5} />}
              />
            ))}
          </div>
        )}

        {/* Jöro Space */}
        <div className="rounded-xl p-4 backdrop-blur-md bg-brand-surface/80 dark:bg-brand-ink/80 text-brand-ink dark:text-white">
          <h2 className="text-xl font-semibold text-brand-ink dark:text-white leading-tight text-left">
            {t.services.joroSpaceTitle}
          </h2>
          <p className="text-[13px] text-brand-ink/70 dark:text-white/80 mb-4">
            {t.services.joroSpaceSubtitle}
          </p>

          <div className="space-y-3 lg:grid lg:grid-cols-2 lg:gap-3 lg:space-y-0">
            {t.services.joroSpaceItems.map((item, i) => (
              <ExternalLink
                key={item.name}
                href={item.link}
                newTab
                className="relative block aspect-[16/6] rounded-[0.5rem] overflow-hidden"
              >
                <img src={JORO_SPACE_IMAGES[i]} alt="" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-[0.8rem]">
                  <div className="min-w-0">
                    <p className="font-semibold text-white leading-tight">{item.name}</p>
                    <p className="text-sm text-white/80 mt-0.5">{item.role}</p>
                  </div>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/25 backdrop-blur-sm shrink-0">
                    <ArrowRight className="h-4 w-4 text-white" strokeWidth={2} />
                  </span>
                </div>
              </ExternalLink>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
