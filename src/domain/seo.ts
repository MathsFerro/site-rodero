export type SeoImage = {
  /** Caminho a partir da raiz do site (ex.: /og-image.png). */
  path: string;
  width: number;
  height: number;
  alt: string;
};

export type SeoConfig = {
  /** URL canônica da home, com `www` e barra final. */
  siteUrl: string;
  title: string;
  description: string;
  /** Texto do único `h1` da página (serviço + região). */
  heading: string;
  /** Regiões atendidas, usadas nos dados estruturados. */
  areaServed: string[];
  ogImage: SeoImage;
};
