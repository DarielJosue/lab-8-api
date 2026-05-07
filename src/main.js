import {
    searchShowByName,
    getShowData,
    getEpisodeList,
} from "./modules/tvmaze.js";

import { groupEpisodesBySeason } from "./modules/utils.js";

import {
    renderShowHeader,
    renderEpisodes,
    renderSuggestions,
    clearSuggestions,
} from "./modules/render.js";

const $header = document.querySelector("header");
const $episodes = document.querySelector(".episodes");

const $searchInput = document.querySelector("#search-input");
const $suggestions = document.querySelector(".suggestions");

async function loadShowById(id) {
    const show = await getShowData(id);

    const episodes = await getEpisodeList(id);

    const seasons = groupEpisodesBySeason(episodes);

    renderShowHeader($header, show);

    renderEpisodes($episodes, seasons);
}

/* ========================= */
/* BUSQUEDA EN TIEMPO REAL */
/* ========================= */

async function handleSearchInput() {
    const query = $searchInput.value.trim();

    if (query.length < 2) {
        clearSuggestions($suggestions);
        return;
    }

    const shows = await searchShowByName(query);

    renderSuggestions($suggestions, shows);
}

$searchInput.addEventListener("input", handleSearchInput);

/* ========================= */
/* CLICK EN SUGERENCIA */
/* ========================= */

$suggestions.addEventListener("click", async (event) => {
    const suggestion = event.target.closest(".suggestion");

    if (!suggestion) return;

    const id = suggestion.dataset.id;

    await loadShowById(id);

    clearSuggestions($suggestions);

    $searchInput.value = "";
});

/* Serie inicial */

loadShowById(2993);