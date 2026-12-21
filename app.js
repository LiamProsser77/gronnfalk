const SEARXNG_API = "https://gronnfalk-api-aijg.onrender.com/";
const SEARCH_ENGINES = ["searxng", "4get", "degoog", "mwmbl"];

const searchForm = document.querySelector(".search-form");
const searchInput = document.querySelector(".search-box input");

let currentQuery = "";
let currentCategory = "general";

function getQueryFromURL() {
    const params = new URLSearchParams(window.location.search);
    return params.get("q") || "";
}

function getCategoryFromURL() {
    const params = new URLSearchParams(window.location.search);
    return params.get("category") || "general";
}

function getEnabledEngines() {
    let saved = {};

    try {
        saved = JSON.parse(
            localStorage.getItem("gronnfalk-search-engines")
        ) || {};
    } catch (error) {
        saved = {};
    }

    return SEARCH_ENGINES.filter(function (engine) {
        return saved[engine] !== false;
    });
}

function escapeHTML(text) {
    const div = document.createElement("div");
    div.textContent = text === null || text === undefined ? "" : String(text);
    return div.innerHTML;
}

function createSearchURL(query, category) {
    const params = new URLSearchParams();

    params.set("q", query);

    if (category !== "general") {
        params.set("category", category);
    }

    return `?${params.toString()}`;
}

function performSearch(query, category = "general") {
    query = query.trim();

    if (!query) {
        return;
    }

    window.location.href = createSearchURL(query, category);
}

function setupSearchForm() {
    if (!searchForm || !searchInput) {
        return;
    }

    searchForm.addEventListener("submit", function (event) {
        event.preventDefault();

        performSearch(
            searchInput.value,
            currentCategory
        );
    });
}

function createNavigation() {
    const navigation = document.createElement("nav");

    navigation.className = "search-navigation";

    navigation.innerHTML = `
        <a href="${createSearchURL(currentQuery, "general")}"
           class="${currentCategory === "general" ? "active" : ""}">
            Web
        </a>

        <a href="${createSearchURL(currentQuery, "images")}"
           class="${currentCategory === "images" ? "active" : ""}">
            Images
        </a>

        <a href="${createSearchURL(currentQuery, "news")}"
           class="${currentCategory === "news" ? "active" : ""}">
            News
        </a>
    `;

    return navigation;
}

function createResultsContainer() {
    let container = document.querySelector(".results-container");

    if (!container) {
        container = document.createElement("main");
        container.className = "results-container";

        document.body.appendChild(container);
    }

    return container;
}

function showLoading() {
    const container = createResultsContainer();

    container.innerHTML = `
        <div class="results-status">
            Searching GronnFalk...
        </div>
    `;
}

function showError(message) {
    const container = createResultsContainer();

    container.innerHTML = `
        <div class="results-status error">
            <h2>Something went wrong</h2>
            <p>${escapeHTML(message)}</p>
        </div>
    `;
}

function calculateExpression(query) {
    const input = query
        .toLowerCase()
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
        .replace(/\bsquare root of\b/g, "sqrt")
        .trim();

    if (!/[+\-*/%^()]|\bsqrt\b/.test(input)) {
        return null;
    }

    const tokens = input.match(
        /sqrt|\d+(?:\.\d*)?|\.\d+|[+\-*/%^()]|\s+/g
    );

    if (!tokens) {
        return null;
    }

    const allTokens = tokens.filter(function (token) {
        return !/^\s+$/.test(token);
    });

    if (
        allTokens.join("") !== input.replace(/\s+/g, "")
    ) {
        return null;
    }

    let position = 0;

    function peek() {
        return allTokens[position];
    }

    function parseExpression() {
        let value = parseTerm();

        while (peek() === "+" || peek() === "-") {
            const operator = allTokens[position++];
            const right = parseTerm();

            value = operator === "+"
                ? value + right
                : value - right;
        }

        return value;
    }

    function parseTerm() {
        let value = parsePower();

        while (
            peek() === "*" ||
            peek() === "/" ||
            peek() === "%"
        ) {
            const operator = allTokens[position++];
            const right = parsePower();

            if (
                (operator === "/" || operator === "%") &&
                right === 0
            ) {
                throw new Error("Division by zero");
            }

            if (operator === "*") value *= right;
            if (operator === "/") value /= right;
            if (operator === "%") value %= right;
        }

        return value;
    }

    function parsePower() {
        let value = parseUnary();

        if (peek() === "^") {
            position++;
            value = Math.pow(value, parsePower());
        }

        return value;
    }

    function parseUnary() {
        if (peek() === "+") {
            position++;
            return parseUnary();
        }

        if (peek() === "-") {
            position++;
            return -parseUnary();
        }

        return parsePrimary();
    }

    function parsePrimary() {
        const token = peek();

        if (token === "sqrt") {
            position++;

            let value;

            if (peek() === "(") {
                position++;
                value = parseExpression();

                if (peek() !== ")") {
                    throw new Error("Invalid expression");
                }

                position++;
            } else {
                value = parseUnary();
            }

            if (value < 0) {
                throw new Error("Invalid square root");
            }

            return Math.sqrt(value);
        }

        if (token === "(") {
            position++;

            const value = parseExpression();

            if (peek() !== ")") {
                throw new Error("Invalid expression");
            }

            position++;

            return value;
        }

        if (token && /^\d*\.?\d+$/.test(token)) {
            position++;
            return Number(token);
        }

        throw new Error("Invalid expression");
    }

    try {
        const result = parseExpression();

        if (
            position !== allTokens.length ||
            !Number.isFinite(result)
        ) {
            return null;
        }

        return Number.parseFloat(result.toPrecision(12));

    } catch (error) {
        return null;
    }
}

function createCalculator(query) {
    if (currentCategory !== "general") {
        return null;
    }

    const answer = calculateExpression(query);

    if (answer === null) {
        return null;
    }

    const calculator = document.createElement("section");

    calculator.className = "calculator-box";

    calculator.innerHTML = `
        <div class="calculator-label">
            Calculator
        </div>

        <p class="calculator-expression">
            ${escapeHTML(query)}
        </p>

        <p class="calculator-answer">
            ${escapeHTML(answer)}
        </p>
    `;

    return calculator;
}

function addCalculator(container) {
    const calculator = createCalculator(currentQuery);

    if (calculator) {
        container.appendChild(calculator);
    }
}

function createWebResult(result) {
    const article = document.createElement("article");

    article.className = "search-result";

    const title = escapeHTML(
        result.title || "Untitled result"
    );

    const url = escapeHTML(
        result.url || ""
    );

    const content = escapeHTML(
        result.content || ""
    );

    article.innerHTML = `
        <a
            class="result-url"
            href="${url}"
            target="_self"
            rel="noopener noreferrer"
        >
            ${url}
        </a>

        <h2>
            <a
                href="${url}"
                target="_self"
                rel="noopener noreferrer"
            >
                ${title}
            </a>
        </h2>

        <p>
            ${content}
        </p>
    `;

    return article;
}

function createImageResult(result) {
    const article = document.createElement("article");

    article.className = "image-result";

    const title = escapeHTML(
        result.title || "Image"
    );

    const imageURL =
        result.img_src ||
        result.thumbnail_src ||
        "";

    const pageURL =
        result.url ||
        imageURL;

    article.innerHTML = `
        <a
            href="${escapeHTML(pageURL)}"
            target="_self"
            rel="noopener noreferrer"
        >
            ${
                imageURL
                    ? `
                        <img
                            src="${escapeHTML(imageURL)}"
                            alt="${title}"
                            loading="lazy"
                        >
                    `
                    : ""
            }

            <span>
                ${title}
            </span>
        </a>
    `;

    return article;
}

function createNewsResult(result) {
    const article = document.createElement("article");

    article.className = "search-result news-result";

    const title = escapeHTML(
        result.title || "News result"
    );

    const url = escapeHTML(
        result.url || ""
    );

    const content = escapeHTML(
        result.content || ""
    );

    const publishedDate = escapeHTML(
        result.publishedDate || ""
    );

    article.innerHTML = `
        <a
            class="result-url"
            href="${url}"
            target="_self"
            rel="noopener noreferrer"
        >
            ${url}
        </a>

        <h2>
            <a
                href="${url}"
                target="_self"
                rel="noopener noreferrer"
            >
                ${title}
            </a>
        </h2>

        ${
            publishedDate
                ? `<time>${publishedDate}</time>`
                : ""
        }

        <p>
            ${content}
        </p>
    `;

    return article;
}

async function searchSearXNG() {
    if (!SEARXNG_API) {
        showError(
            "The GronnFalk search backend has not been connected yet."
        );

        return;
    }

    showLoading();

    try {
        const params = new URLSearchParams();

        params.set("q", currentQuery);
        params.set("format", "json");

        if (currentCategory === "images") {
            params.set("categories", "images");
        }

        if (currentCategory === "news") {
            params.set("categories", "news");
        }

        params.set("category", currentCategory);
        params.set("engines", getEnabledEngines().join(","));

        const searchURL = new URL("/search", SEARXNG_API);
        searchURL.search = params.toString();

        const response = await fetch(searchURL.href);

        if (!response.ok) {
            throw new Error(
                `Search request failed (${response.status})`
            );
        }

        const data = await response.json();

        displayResults(data);

    } catch (error) {
        console.error(error);

        showError(
            "GronnFalk could not retrieve search results."
        );
    }
}

function displayResults(data) {
    const container = createResultsContainer();

    container.innerHTML = "";

    const navigation = createNavigation();

    container.appendChild(navigation);

    addCalculator(container);

    const results = data.results || [];

    if (results.length === 0) {
        container.insertAdjacentHTML(
            "beforeend",
            `
                <div class="results-status">
                    <h2>No results found</h2>
                    <p>
                        GronnFalk couldn't find anything for
                        "${escapeHTML(currentQuery)}".
                    </p>
                </div>
            `
        );

        return;
    }

    const resultsList = document.createElement("section");

    resultsList.className =
        currentCategory === "images"
            ? "image-results"
            : "web-results";

    results.forEach(function (result) {
        let element;

        if (currentCategory === "images") {
            element = createImageResult(result);
        } else if (currentCategory === "news") {
            element = createNewsResult(result);
        } else {
            element = createWebResult(result);
        }

        resultsList.appendChild(element);
    });

    container.appendChild(resultsList);
}

function setupResultsPage() {
    currentQuery = getQueryFromURL();
    currentCategory = getCategoryFromURL();

    if (!currentQuery) {
        return;
    }

    if (searchInput) {
        searchInput.value = currentQuery;
    }

    searchSearXNG();
}

function setupPage() {
    setupSearchForm();
    setupResultsPage();
}

document.addEventListener(
    "DOMContentLoaded",
    setupPage
);
