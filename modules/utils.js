export function groupEpisodesBySeason(episodes) {
    return episodes.reduce((acc, episode) => {
        const season = episode.season;

        if (!acc[season]) {
            acc[season] = [];
        }

        acc[season].push(episode);
        return acc;
    }, {});
}

export function getRatingClass(rating) {
    const value = Math.floor(rating || 0);
    return `rating-${Math.max(0, Math.min(10, value))}`;
}