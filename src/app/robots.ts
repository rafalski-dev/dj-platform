import { MetadataRoute } from "next";

// The same for every deployment. The demo is kept out of search results by the noindex meta tag
// (app/[locale]/layout.tsx), not here: a page blocked in robots.txt is never crawled, so Google
// wouldn't see the noindex and could still list the address if someone links to it
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
  };
}
