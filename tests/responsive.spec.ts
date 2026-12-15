import fs from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";

const VIEWPORTS = [
  { width: 320, height: 568 },
  { width: 375, height: 812 },
  { width: 390, height: 844 },
  { width: 430, height: 932 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1280, height: 800 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
];

const PAGES = ["/", "/services", "/about"];

test.describe("Responsive integrity, images & visual screenshots", () => {
  test("zero horizontal overflow across all key viewports and loaded images", async ({
    page,
    browserName,
  }, testInfo) => {
    test.setTimeout(90_000);
    test.skip(
      testInfo.project.name !== "chromium-chrome",
      "Run exhaustive viewport sweep once on desktop Chrome project",
    );

    const screenshotDir = path.join(process.cwd(), "test-results", "visual-audit");
    fs.mkdirSync(screenshotDir, { recursive: true });

    for (const route of PAGES) {
      for (const vp of VIEWPORTS) {
        await page.setViewportSize(vp);
        await page.goto(route, { waitUntil: "networkidle" });

        // Step down gradually so every lazy-loaded Next/Image enters viewport and decodes
        await page.evaluate(async () => {
          const step = Math.max(Math.floor(window.innerHeight * 0.7), 300);
          const total = document.body.scrollHeight;
          for (let y = 0; y <= total; y += step) {
            window.scrollTo(0, y);
            await new Promise((r) => setTimeout(r, 90));
          }
          window.scrollTo(0, total);
          await new Promise((r) => setTimeout(r, 150));

          // Wait for any visible images to finish decoding
          const visibleImgs = Array.from(document.querySelectorAll("img")).filter((img) => {
            const rect = img.getBoundingClientRect();
            return rect.width > 0 && rect.height > 0;
          });
          await Promise.all(
            visibleImgs.map((img) =>
              img.complete
                ? Promise.resolve()
                : new Promise((resolve) => {
                    img.addEventListener("load", resolve, { once: true });
                    img.addEventListener("error", resolve, { once: true });
                    setTimeout(resolve, 2500);
                  }),
            ),
          );

          window.scrollTo(0, 0);
        });
        await page.waitForTimeout(250);

        const metrics = await page.evaluate(() => {
          const overflow = document.documentElement.scrollWidth > window.innerWidth;
          const brokenImages = Array.from(document.querySelectorAll("img"))
            .filter((img) => {
              const rect = img.getBoundingClientRect();
              return rect.width > 0 && rect.height > 0 && (!img.complete || img.naturalWidth === 0);
            })
            .map((img) => img.getAttribute("src"));

          return {
            overflow,
            scrollWidth: document.documentElement.scrollWidth,
            innerWidth: window.innerWidth,
            brokenImages,
          };
        });

        expect(
          metrics.overflow,
          `${route} at ${vp.width}x${vp.height} overflowed (${metrics.scrollWidth} > ${metrics.innerWidth})`,
        ).toBe(false);
        expect(
          metrics.brokenImages,
          `${route} at ${vp.width}x${vp.height} had broken images`,
        ).toEqual([]);

        if ((vp.width === 1440 || vp.width === 390) && browserName === "chromium") {
          const slug = route === "/" ? "home" : route.slice(1);
          await page.screenshot({
            path: path.join(screenshotDir, `${slug}-${vp.width}.png`),
            fullPage: true,
          });
        }
      }
    }
  });
});
