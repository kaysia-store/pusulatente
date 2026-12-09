import type { SiteSettings } from "@/lib/types";

export const fallbackSettings: SiteSettings = {
  company_name: "Pusula Tente",
  tagline: "Antalya tente ve gölgelendirme",
  phone: "0537 477 89 33",
  whatsapp: "0537 477 89 33",
  email: "",
  address: "Kızılarık, Köroğlu Blv. Çil Apt No.53/A",
  city: "07100 Muratpaşa/Antalya",
  hours: "",
  about: "",
  logo_url: "/images/logo.png",
  hero_title: "Antalya’da mekânınıza göre tente",
  hero_text:
    "Muratpaşa’daki atölyemizden keşif, imalat ve montaj. Hangi tente sistemini kuracağımıza yerinde birlikte karar veririz.",
  hero_image_url: "/images/hero-antalya.jpg",
  seo_title: "Antalya Tente | Pusula Tente",
  seo_description:
    "Antalya’da ölçüye göre tente, branda ve gölgelendirme. Keşif, imalat ve montaj Muratpaşa’dan yapılır.",
  instagram: "",
  facebook: "",
  maps_url: "https://maps.google.com/?cid=2794640564828016704",
};

export const reviewUrl = "https://g.page/r/CUCQeH3JjsgmECE/review";

export const navLinks = [
  { href: "/hizmetler", label: "Hizmetler" },
  { href: "/referanslar", label: "Referanslar" },
  { href: "/galeri", label: "Galeri" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/iletisim", label: "İletişim" },
];

export const headerLinks = navLinks.filter((link) => link.href !== "/iletisim");

export const steps = [
  {
    n: "01",
    title: "Keşif",
    text: "Yeri görüp neye ihtiyaç olduğunu konuşuruz.",
    detail:
      "Yere gelir, güneşin gün içindeki yönünü ve oturmanın nerede kaldığını konuşuruz. Hangi sistemin uyacağı burada belli olur.",
    image: "/images/adimlar/kesif.jpg",
    alt: "Teras duvarının önünde keşif konuşması",
  },
  {
    n: "02",
    title: "Ölçü",
    text: "Sistemi mekâna göre seçer, ölçüyü yerinde alırız.",
    detail:
      "Genişlik, çıkıntı ve montaj yüksekliği yerinde alınır. Duvarın yükü taşıyıp taşımadığı da bu bakışta netleşir.",
    image: "/images/adimlar/olcu.jpg",
    alt: "Teras duvarında metre ile ölçü alınması",
  },
  {
    n: "03",
    title: "İmalat",
    text: "Tente, seçilen ölçü ve kumaşa göre hazırlanır.",
    detail:
      "Kumaş ve alüminyum kasa, alınan ölçüye göre Muratpaşa’daki atölyede hazırlanır. Renk, cepheyle birlikte seçilir.",
    image: "/images/adimlar/imalat.jpg",
    alt: "Atölyede tente kumaşı ve alüminyum kasanın hazırlanışı",
  },
  {
    n: "04",
    title: "Montaj",
    text: "Kararlaştırılan günde kurar, kullanımı yerinde gösteririz.",
    detail:
      "Kararlaştırılan günde kurar, açılıp toplanmasını yerinde gösteririz. Kullanım bu ziyarette kalır.",
    image: "/images/adimlar/montaj.jpg",
    alt: "Teras duvarına tente montajı",
  },
];

export function siteUrl() {
  const value = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return value.replace(/\/$/, "");
}

export function displaySettings(settings: SiteSettings): SiteSettings {
  return {
    ...settings,
    company_name: settings.company_name || fallbackSettings.company_name,
    tagline: settings.tagline || fallbackSettings.tagline,
    hero_title: settings.hero_title || fallbackSettings.hero_title,
    hero_text: settings.hero_text || fallbackSettings.hero_text,
    seo_title: settings.seo_title || fallbackSettings.seo_title,
    seo_description: settings.seo_description || fallbackSettings.seo_description,
    logo_url: settings.logo_url || fallbackSettings.logo_url,
    hero_image_url: settings.hero_image_url || fallbackSettings.hero_image_url,
  };
}

export function phoneDigits(value: string) {
  let digits = value.replace(/\D/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (digits.startsWith("0")) digits = `90${digits.slice(1)}`;
  if (digits.length === 10) digits = `90${digits}`;
  return digits;
}

export function telHref(phone: string) {
  const digits = phoneDigits(phone);
  return digits ? `tel:+${digits}` : "";
}

export function whatsappHref(phone: string, topic?: string) {
  const digits = phoneDigits(phone);
  if (!digits) return "";
  const text = topic ? `Merhaba Pusula Tente, ${topic} için yazıyorum.` : "Merhaba Pusula Tente";
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function cleanUrl(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return "";
  if (
    trimmed.startsWith("/") &&
    !trimmed.startsWith("//") &&
    !trimmed.includes("\\") &&
    !trimmed.includes("..")
  ) {
    return trimmed;
  }
  try {
    const url = new URL(trimmed);
    if (url.protocol === "https:" || url.protocol === "http:") return url.toString();
  } catch {
    return "";
  }
  return "";
}
