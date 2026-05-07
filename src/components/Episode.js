import { getRatingClass } from "../utils/rating.js";

export const createEpisodeHTML = (episode) => {
  return `
    <article class="episode-card">

      <img src="${episode.image}" alt="${episode.name}">

      <div class="episode-info">

        <div class="episode-number ${getRatingClass(episode.rating)}">
          EP ${episode.number}
        </div>

        <h3>${episode.name}</h3>

        <div>
          ${episode.summary}
        </div>

      </div>

    </article>
  `;
};
