export const createSeasonHTML = (episodes, seasonNumber, showId) => {
  return `
    <a
      href="./season.html?show=${showId}&season=${seasonNumber}"
      class="season-link"
    >

      <article class="season">

        <header class="season-header">
          T${seasonNumber}
        </header>

        <p>${episodes.length} episodios</p>

      </article>

    </a>
  `;
};
