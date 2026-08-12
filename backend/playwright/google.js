export const googleSearch = async (task) => {
    const apiKey = process.env.SERPAPI_KEY;

    if (!apiKey) {
        throw new Error("SERPAPI_KEY not found in .env");
    }

    const query = encodeURIComponent(task.prompt);
    const url = `https://serpapi.com/search.json?engine=google&q=${query}&api_key=${apiKey}&num=10&hl=en&gl=in`;

    console.log(`SerpApi search: "${task.prompt}"`);

    const response = await fetch(url);

    if (!response.ok) {
        const errBody = await response.json().catch(() => ({}));
        const msg = errBody?.error || `HTTP ${response.status}`;
        throw new Error(`SerpApi error: ${msg}`);
    }

    const data = await response.json();

    if (data.error) {
        throw new Error(`SerpApi: ${data.error}`);
    }

    const items = data.organic_results || [];

    if (items.length === 0) {
        throw new Error("No results returned from SerpApi");
    }

    const results = items.slice(0, 10).map((item, i) => {
        let displayUrl = item.displayed_link || item.link || "";
        try {
            displayUrl = new URL(item.link).hostname.replace("www.", "");
        } catch (_) {}

        return {
            position: item.position || i + 1,
            title: item.title || "",
            url: item.link || "",
            displayUrl,
            description: item.snippet || "",
        };
    });

    console.log(`SerpApi: got ${results.length} results for "${task.prompt}"`);
    return results;
};
