const PLACEHOLDER_IMAGE = "https://placehold.co/210x295";

// BUSCAR SERIES
export const searchShows = async (query) => {
  const URL = `https://api.tvmaze.com/search/shows?q=${query}`;

  const data = await fetch(URL).then((res) => res.json());

  return data.map((item) => ({
    id: item.show.id,
    name: item.show.name,
    image: item.show.image?.medium ?? PLACEHOLDER_IMAGE,
    rating: item.show.rating.average ?? 0,
  }));
};

// OBTENER INFO DE UNA SERIE
export const getShowData = async (id) => {
  const URL = `https://api.tvmaze.com/shows/${id}`;

  const data = await fetch(URL).then((res) => res.json());

  return {
    id: data.id,
    name: data.name,
    image: data.image?.medium ?? PLACEHOLDER_IMAGE,
    rating: data.rating.average ?? 0,
    summary: data.summary,
  };
};

// OBTENER EPISODIOS
export const getEpisodeList = async (id) => {
  const URL = `https://api.tvmaze.com/shows/${id}/episodes`;

  const episodes = await fetch(URL).then((res) => res.json());

  const episodeList = episodes.map((episode) => ({
    id: episode.id,
    name: episode.name,
    number: episode.number,
    season: episode.season,
    rating: Math.round(episode.rating.average ?? 0),
    image: episode.image?.medium ?? PLACEHOLDER_IMAGE,
    summary: episode.summary,
  }));

  return Object.groupBy(episodeList, (episode) => episode.season);
};
