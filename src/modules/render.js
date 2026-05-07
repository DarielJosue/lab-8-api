import { getRatingClass } from "./utils.js";

export function createShowHeaderHTML(show) {
  return `
    <img class="poster" src="${show.image}" alt="${show.name}">
    <h1>${show.name}</h1>
  `;
}

export function createEpisodeHTML(episode) {
  const ratingClass = getRatingClass(episode.rating);

  return `
    <div class="episode ${ratingClass}">
      ${episode.number}
    </div>
  `;
}

export function createSeasonHTML(episodes, seasonNumber) {
  return `
    <article class="season">
      <header class="season-header">
        T${seasonNumber}
      </header>

      ${episodes.map(createEpisodeHTML).join("")}
    </article>
  `;
}

export function renderShowHeader($header, show) {
  $header.innerHTML = createShowHeaderHTML(show);
}

export function renderEpisodes($episodes, seasons) {
  const html = Object.entries(seasons)
    .map(([seasonNumber, episodes]) =>
      createSeasonHTML(episodes, seasonNumber)
    )
    .join("");

  $episodes.innerHTML = html;
}

/* ========================= */
/* NUEVO */
/* ========================= */

export function createSuggestionHTML(show) {
  return `
    <article class="suggestion" data-id="${show.id}">
      <img src="${show.image}" alt="${show.name}">
      <span>${show.name}</span>
    </article>
  `;
}

export function renderSuggestions($container, shows) {
  if (!shows.length) {
    $container.innerHTML = "";
    return;
  }

  $container.innerHTML = shows
    .map(createSuggestionHTML)
    .join("");
}

export function clearSuggestions($container) {
  $container.innerHTML = "";
}