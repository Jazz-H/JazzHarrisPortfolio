const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://jazzharris.com";

function generateSiteMap() {
  const lastmod = new Date().toISOString().split("T")[0];
  // The one-page portfolio, plus its privacy policy (Dec 8)
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${SITE_URL}/</loc><lastmod>${lastmod}</lastmod></url>
  <url><loc>${SITE_URL}/privacy</loc><lastmod>${lastmod}</lastmod></url>
</urlset>`;
}

export default function Sitemap() {
  return null;
}

export async function getServerSideProps({ res }) {
  const sitemap = generateSiteMap();
  res.setHeader("Content-Type", "text/xml");
  res.setHeader(
    "Cache-Control",
    "public, s-maxage=86400, stale-while-revalidate=43200",
  );
  res.write(sitemap);
  res.end();
  return { props: {} };
}
