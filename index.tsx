import { createFileRoute, Link } from "@tanstack/react-router";
import { Instagram, Facebook, Mail, Phone, Music2 } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import logo from "@/assets/uniqo-mondo-logo.png";
import basics from "@/assets/basiques-collection.jpg";
import custom from "@/assets/personnalises-collection.jpg";
import hoodies from "@/assets/hoodies-collection.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Uniqo Mondo — Acheter des vetements en ligne" },
      { name: "description", content: "Découvrez notre collections de vetements pour femme et homme.Commandez en ligne chez uniqo mondo et profitez d'une livraison rapide." },
      { property: "og:title", content: "Uniqo Mondo — Tee-shirts et hoodies personnalisés" },
      { property: "og:description", content: "Découvrez nos collections et créez votre vêtement unique." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const contacts = [
  { icon: Phone, label: "phone", value: "93 375 989", href: "tel:+21693375989" },
  { icon: Mail, label: "email", value: "uniqomonndo165@gmail.com", href: "mailto:uniqomonndo165@gmail.com" },
  { icon: Instagram, label: "Instagram", value: "Uniqo Mondo", href: "https://www.instagram.com/uniqomondo?dlrf=b3k4Nmw3cDVyeXA3" },
  { icon: Facebook, label: "Facebook", value: "Uniqo Mondo", href: "https://www.facebook.com/share/1Fr7tePUKA/" },
  { icon: Music2, label: "TikTok", value: "@uniqomondo", href: "https://tiktok.com/@uniqomondo" },
] as const;

function Index() {
  const { t, lang } = useLang();
  const ar = lang === "ar";
  return (
    <main className="mx-auto max-w-7xl px-6 pb-20">
      <section className="-mx-6 bg-promo px-6 py-4 text-center text-promo-foreground" aria-label="Black Friday">
        <p className="font-semibold">Black Friday · {ar ? "قريباً لدى Uniqo Mondo" : "Bientôt chez Uniqo Mondo"}</p>
        <p className="mt-1 text-sm">{ar ? "سيتم الإعلان عن العروض قريباً." : "Les offres seront annoncées prochainement."}</p>
      </section>
      <section className="flex flex-col items-center py-8 text-center">
        <img src={logo} alt="Logo Uniqo Mondo" width={768} height={768} className="h-48 w-48 object-contain sm:h-56 sm:w-56" />
        <h1 >Acheter des vetements en ligne</h1>
        <p className="mt-3 max-w-xl text-muted-foreground">{t.heroText}</p>
        <Button asChild size="lg" className="mt-5"><Link to="/personnaliser">{t.heroCta}</Link></Button>
      </section>

      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[{ image: basics, title: t.basicsTitle, text: t.basicsText, product: "tshirt" as const }, { image: custom, title: t.customTitle, text: t.customText, product: "tshirt" as const }, { image: hoodies, title: "Hoodies", text: ar ? "هودي بتصميمك الخاص، 75 DT." : "Votre hoodie personnalisé, à 75 DT.", product: "hoodie" as const }].map(({ image, title, text, product }) => (
          <article key={title} className="overflow-hidden rounded-lg border border-border bg-card">
            <img src={image} alt={title} width={1024} height={1024} loading="lazy" className="aspect-[4/3] w-full object-cover" />
            <div className="p-5">
              <h2 className="text-2xl font-semibold">{title}</h2>
              <p className="mt-2 min-h-12 text-sm text-muted-foreground">{text}</p>
              <Button asChild variant="outline" className="mt-4"><Link to="/personnaliser" search={{ product }}>{ar ? "صمّم ملابسك" : "Personnaliser"}</Link></Button>
            </div>
          </article>
        ))}
      </section>

      <section className="mt-16 grid gap-10 rounded-3xl bg-card p-8 shadow-soft md:grid-cols-2 md:p-12">
        <div>
          <h2 className="text-3xl font-semibold">{t.aboutTitle}</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">{t.aboutText}</p>
        </div>
        <div>
          <h2 className="text-3xl font-semibold">{t.contactTitle}</h2>
          <ul className="mt-4 space-y-3">
            {contacts.map(({ icon: Icon, label, value, href }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl border border-border px-4 py-3 transition hover:border-primary">
                  <Icon className="h-5 w-5 text-primary" />
                  <span className="text-sm text-muted-foreground">{label === "phone" ? t.phone : label === "email" ? t.email : label}</span>
                  <span className="ms-auto font-medium" dir="ltr">{value}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
