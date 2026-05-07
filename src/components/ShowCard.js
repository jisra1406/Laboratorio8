export const createShowCardHTML = (show) => {
  return `
    <a href="./show.html?id=${show.id}" class="show-card">

      <img src="${show.image}" alt="${show.name}">

      <h3>${show.name}</h3>

      <p>⭐ ${show.rating}</p>

    </a>
  `;
};
