import { getEpisodeList } from "../services/tvmaze.js";

import { createEpisodeHTML } from "../components/Episode.js";

const params = new URLSearchParams(window.location.search);

const showId = params.get("show");
const seasonNumber = params.get("season");

const $episodes = document.querySelector(".episodes");

const init = async () => {
  const seasons = await getEpisodeList(showId);

  const episodes = seasons[seasonNumber];

  const html = episodes.map(createEpisodeHTML).join("");

  $episodes.innerHTML = html;
};

init();
