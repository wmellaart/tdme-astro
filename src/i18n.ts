export type Lang = "nl" | "en";

export const paths: Record<Lang, string> = {
  nl: "/",
  en: "/en/",
};

export const t = {
  nl: {
    title: "tdme",
    headline: "Helderheid in complexiteit",
    subline: "Strategisch advies & actie: marketing, management en groei",
    contact: "Contact",
    imageAlt: "Skyline van Londen",
  },
  en: {
    title: "tdme",
    headline: "Clarity in complexity",
    subline: "Strategic advice & execution: marketing, management and growth",
    contact: "Contact",
    imageAlt: "London skyline",
  },
} satisfies Record<Lang, Record<string, string>>;
