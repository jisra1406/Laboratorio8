export const createHeaderHTML = (show) => {
  return `
    <img class="poster" src="${show.image}" alt="${show.name}">

    <div>
      <h1>${show.name}</h1>

      <p>⭐ ${show.rating}</p>

      <div class="summary">
        ${show.summary}
      </div>
    </div>
  `;
};
