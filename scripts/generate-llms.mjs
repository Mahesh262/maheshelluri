import fs from "node:fs/promises";
import * as cheerio from "cheerio";

const SITE_URL = "https://maheshelluri-one.vercel.app";

async function getSitemapUrls(sitemapUrl) {
  const response = await fetch(sitemapUrl);

  if (!response.ok) {
    throw new Error(`Sitemap failed: ${sitemapUrl}`);
  }

  const xml = await response.text();
  const $ = cheerio.load(xml, { xmlMode: true });

  const locations = $("loc")
    .map((_, el) => $(el).text().trim())
    .get();

  // Support sitemap indexes
  if ($("sitemapindex").length) {
    const nested = await Promise.all(
      locations.map((url) => getSitemapUrls(url)),
    );
    return nested.flat();
  }

  return locations;
}

async function extractPage(url) {
  try {
    const response = await fetch(url, {
      headers: { "User-Agent": "LLMSTxtGenerator/1.0" },
    });

    if (!response.ok) return null;

    const html = await response.text();
    const $ = cheerio.load(html);

    // Exclude pages marked noindex
    const robots = (
      $('meta[name="robots"]').attr("content") || ""
    ).toLowerCase();

    if (robots.includes("noindex")) return null;

    const title = $("title").first().text().trim();
    const description =
      $('meta[name="description"]').attr("content")?.trim() || "";
    const heading = $("h1").first().text().trim();

    if (!title) return null;

    return { url, title, description, heading };
  } catch (error) {
    console.log("Skipped:", url);
    return null;
  }
}

async function generate() {
  console.log("Reading sitemap...");

  const urls = await getSitemapUrls(`${SITE_URL}/sitemap.xml`);

  const filteredUrls = [...new Set(urls)].filter((url) => {
    const path = new URL(url).pathname.toLowerCase();

    return (
      new URL(url).origin === new URL(SITE_URL).origin &&
      !path.includes("thank-you") &&
      !path.includes("thankyou") &&
      !path.includes("test") &&
      !path.includes("draft") &&
      !path.includes("login")
    );
  });

  console.log(`Found ${filteredUrls.length} URLs`);

  const pages = (await Promise.all(filteredUrls.map(extractPage))).filter(
    Boolean,
  );

  const groups = {};

  for (const page of pages) {
    const path = new URL(page.url).pathname;
    const section = path.split("/").filter(Boolean)[0] || "Main Pages";

    groups[section] ??= [];
    groups[section].push(page);
  }

  let output = `# Mahesh Elluri

> SEO Executive and Digital Marketer specializing in SEO, organic growth, technical SEO, local SEO and digital advertising.

Website: ${SITE_URL}

This file provides an index of the website's public pages.

`;

  for (const [section, items] of Object.entries(groups)) {
    output += `## ${section}\n\n`;

    for (const page of items) {
      const summary = page.description || page.heading || page.title;

      output += `- [${page.title}](${page.url}): ${summary}\n`;
    }

    output += "\n";
  }

  await fs.mkdir("public", { recursive: true });
  await fs.writeFile("public/llms.txt", output, "utf8");

  console.log(`Successfully generated ${pages.length} pages!`);
}

generate().catch((error) => {
  console.error("Generation failed:", error);
  process.exitCode = 1;
});
