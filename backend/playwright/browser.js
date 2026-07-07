import { chromium } from "playwright";

let browser = null;

export const getBrowser = async () => {
    if (browser && browser.isConnected()) {
        return browser;
    }

    browser = await chromium.launch({
        headless: true,
        args: [
            "--disable-blink-features=AutomationControlled",
            "--disable-dev-shm-usage",
            "--no-sandbox",
            "--disable-setuid-sandbox",
        ],
    });

    browser.on("disconnected", () => {
        browser = null;
    });
    return browser;
};