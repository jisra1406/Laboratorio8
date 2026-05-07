import { getShowData, getEpisodeList } from "../services/tvmaze.js";

import { createHeaderHTML } from "../components/Header.js";

import { createSeasonHTML } from "../components/Season.js";

const params = new URLSearchParams(window.location.search);

const id = params.get("id");

const $header = document.querySelector(".show-info");
const $seasons = document.querySelector(".seasons");

const init = async () => {
  const show = await getShowData(id);

  const seasons = await getEpisodeList(id);

  $header.innerHTML = createHeaderHTML(show);

  const html = Object.values(seasons)
    .map((season, index) => createSeasonHTML(season, index + 1, id))
    .join("");

  $seasons.innerHTML = html;
};

init();
