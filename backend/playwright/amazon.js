import { getBrowser } from "./browser.js";

export const amazonSearch = async (task) => {
    const browser = await getBrowser();
    const context = await browser.newContext({
        viewport: {
            width: 1440,
            height: 900,
        },
        locale: "en-IN",
        userAgent:
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36",
    });

    const page = await context.newPage();

    try {
        let loaded = false;

        for (let i = 0; i < 3; i++) {
            try {
                await page.goto("https://www.amazon.in", {
                    waitUntil: "domcontentloaded",
                    timeout: 60000,
                });
                await page.waitForLoadState("domcontentloaded");

                const continueBtn = page.locator("text=Continue shopping");

                if (await continueBtn.count()) {
                    console.log("Continue Shopping detected");

                    await continueBtn.click();

                    await page.waitForLoadState("networkidle");
                }

                loaded = true;
                break;
            } catch (err) {
                console.log(`Retry ${i + 1}`);
            }
        }

        if (!loaded) {
            throw new Error("Unable to open Amazon");
        }

        const searchBox = page.locator("#twotabsearchtextbox");
        await searchBox.waitFor();

        await searchBox.click();

        await searchBox.pressSequentially(task.prompt, {
            delay: 80,
        });

        await page.keyboard.press("Enter");

        await page.waitForSelector(
            "[data-component-type='s-search-result']",
            {
                timeout: 30000,
            }
        );
        const cards = page.locator(
            "[data-component-type='s-search-result']"
        );

        const count = await cards.count();

        const products = await page.$$eval(
            "[data-component-type='s-search-result']",
            (cards) =>
                cards.slice(0, 20).map((card) => {
                    const title =
                        card.querySelector("h2 span")?.textContent?.trim() || "";

                    const priceText =
                        card.querySelector(".a-price-whole")?.textContent?.trim() || "";

                    const rating =
                        card.querySelector(".a-icon-alt")?.textContent?.trim() || "";

                    const image =
                        card.querySelector("img")?.src || "";

                    const productUrl =
                        card.querySelector("h2 a")?.href || "";

                    return {
                        title,
                        price: Number(priceText.replace(/,/g, "")) || 0,
                        rating,
                        image,
                        productUrl,
                    };
                })
        );
        console.log(products.length);
        return products.filter((item) => item.title);
    } finally {
        await context.close();
    }
};