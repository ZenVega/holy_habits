import { ImageType } from "../content";

export type PostType = {
  slug: string;
  title: string;
  // ISO date (YYYY-MM-DD), used for sorting and display
  date: string;
  excerpt: string;
  image?: ImageType;
  blocks: string[];
};
