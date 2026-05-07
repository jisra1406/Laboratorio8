import { searchShows } from "../services/tvmaze.js";
import { createShowCardHTML } from "../components/ShowCard.js";

const $form = document.querySelector(".search-form");
const $input = document.querySelector(".search-input");
const $shows = document.querySelector(".shows");

// PALABRAS PARA SERIES INICIALES
const defaultSearches = [
  "star",
  "love",
  "dark",
  "game",
  "the",
  "world",
  "office",
  "stranger",
];

// OBTENER UNA PALABRA ALEATORIA
const getRandomQuery = () => {
  const randomIndex = Math.floor(Math.random() * defaultSearches.length);

  return defaultSearches[randomIndex];
};

// RENDERIZAR SERIES
const renderShows = async (query) => {
  const shows = await searchShows(query);

  const html = shows.map(createShowCardHTML).join("");

  $shows.innerHTML = html;
};

// BUSCADOR
$form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const query = $input.value.trim();

  if (!query) return;

  renderShows(query);
});

// CARGA INICIAL
const init = async () => {
  const randomQuery = getRandomQuery();

  renderShows(randomQuery);
};

init();
