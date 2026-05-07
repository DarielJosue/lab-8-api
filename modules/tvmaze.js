const PLACEHOLDER_IMAGE = "https://placehold.co/210x295";

export async function searchShowByName(name) {
    const url = `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(name)}`;

    const results = await fetch(url).then((res) => res.json());

    return results.map((item) => ({
        id: item.show.id,
        name: item.show.name,
        image: item.show.image?.medium ?? PLACEHOLDER_IMAGE,
    }));
}

export async function getShowData(id) {
    const url = `https://api.tvmaze.com/shows/${id}`;
    const data = await fetch(url).then((res) => res.json());

    return {
        id: data.id,
        name: data.name,
        rating: data.rating?.average ?? 0,
        image: data.image?.medium ?? PLACEHOLDER_IMAGE,
    };
}

export async function getEpisodeList(id) {
    const url = `https://api.tvmaze.com/shows/${id}/episodes`;

    const episodes = await fetch(url).then((res) => res.json());

    return episodes.map((episode) => ({
        number: episode.number,
        season: episode.season,
        rating: episode.rating?.average ?? 0,
    }));
}