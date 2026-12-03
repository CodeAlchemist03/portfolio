import { ogContentType, ogSize, renderOgImage } from './og-image';

export const alt = 'Sumit Chavda, full-stack software engineer and founder of LeelaRam Technologies: builder of Upfront and SellRank';
export const size = ogSize;
export const contentType = ogContentType;

export default async function OpengraphImage() {
  return renderOgImage();
}
