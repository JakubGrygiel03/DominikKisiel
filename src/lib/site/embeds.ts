export function bandcampEmbedUrl(albumId: string, tracklist = false): string {
  return `https://bandcamp.com/EmbeddedPlayer/album=${albumId}/size=large/bgcol=151513/linkcol=d39058/tracklist=${tracklist ? "true" : "false"}/artwork=small/transparent=true/`;
}

/** @alias bandcampEmbedUrl */
export const bandcampAlbumEmbedUrl = bandcampEmbedUrl;

export const DEFAULT_SPOTIFY_EMBED =
  "https://open.spotify.com/embed/artist/0z9KFAGvboZjTA1Li0OYuJ?utm_source=generator&theme=0";
