export type SiteSettings = {
  company_name: string;
  tagline: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  city: string;
  hours: string;
  about: string;
  logo_url: string;
  hero_title: string;
  hero_text: string;
  hero_image_url: string;
  seo_title: string;
  seo_description: string;
  instagram: string;
  facebook: string;
  maps_url: string;
};

export type Service = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_url: string;
  seo_title: string;
  seo_description: string;
  sort_order: number;
  published: boolean;
};

export type Project = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_url: string;
  location: string;
  year: string;
  seo_title: string;
  seo_description: string;
  sort_order: number;
  published: boolean;
  featured: boolean;
};

export type GalleryImage = {
  url: string;
  alt: string;
};

export type ReferenceItem = {
  id: string;
  name: string;
  logo_url: string;
  note: string;
  sort_order: number;
  published: boolean;
};

export type Slide = {
  id: string;
  image_url: string;
  alt: string;
  title: string;
  sort_order: number;
  published: boolean;
};

export type ActionState = {
  error: string;
  ok?: string;
};
