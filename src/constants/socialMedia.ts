import type { SiteConfig } from "@/data/site";
import { SocialItem } from "@/types/socialMedia";

// The DJ's links from getSiteConfig() – an empty one isn't shown
export function getSocialMedia(links: SiteConfig["socialMedia"]): SocialItem[] {
  const items: SocialItem[] = [
    { name: "Instagram", url: links.instagram, icon: "instagram" },
    { name: "Facebook", url: links.facebook, icon: "facebook" },
    { name: "YouTube", url: links.youtube, icon: "youtube" },
  ];
  return items.filter((item) => item.url);
}
