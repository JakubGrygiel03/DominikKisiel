const YOUTUBE_ID_RE = /^[a-zA-Z0-9_-]{11}$/;
const BANDCAMP_ALBUM_ID_RE = /^\d+$/;

export function bandcampEmbedUrl(albumId: string, tracklist = false): string | null {
  const id = (albumId || "").trim();
  if (!BANDCAMP_ALBUM_ID_RE.test(id)) return null;
  return `https://bandcamp.com/EmbeddedPlayer/album=${id}/size=large/bgcol=181510/linkcol=c8a878/tracklist=${tracklist ? "true" : "false"}/artwork=small/transparent=true/`;
}

/** @alias bandcampEmbedUrl */
export const bandcampAlbumEmbedUrl = bandcampEmbedUrl;

export const DEFAULT_SPOTIFY_EMBED =
  "https://open.spotify.com/embed/artist/0z9KFAGvboZjTA1Li0OYuJ?utm_source=generator&theme=0";

export const DEFAULT_YOUTUBE_CHANNEL = "https://www.youtube.com/@DominikKisielPiano";

function youtubeEmbedFromId(id: string): string | null {
  if (!YOUTUBE_ID_RE.test(id)) return null;
  return `https://www.youtube-nocookie.com/embed/${id}`;
}

/**
 * Convert a pasted YouTube watch / shorts / youtu.be / embed / @channel URL
 * into a privacy-enhanced embeddable URL. Channel (@) URLs fall back to the
 * channel videos page embed when no video id is present.
 */
export function youtubeEmbedUrl(raw?: string | null): string | null {
  const input = (raw || "").trim();
  if (!input) return null;

  try {
    const url = new URL(input);
    const host = url.hostname.replace(/^www\./, "");

    if (host === "youtu.be") {
      const id = url.pathname.split("/").filter(Boolean)[0];
      if (id) return youtubeEmbedFromId(id);
    }

    if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
      const watchId = url.searchParams.get("v");
      if (watchId) return youtubeEmbedFromId(watchId);

      const parts = url.pathname.split("/").filter(Boolean);
      if (parts[0] === "embed" && parts[1]) {
        return youtubeEmbedFromId(parts[1]);
      }
      if (parts[0] === "shorts" && parts[1]) {
        return youtubeEmbedFromId(parts[1]);
      }
      if (parts[0] === "live" && parts[1]) {
        return youtubeEmbedFromId(parts[1]);
      }
      // Channel / @handle — no single video yet; keep a neutral channel videos embed.
      if (parts[0]?.startsWith("@") || parts[0] === "channel" || parts[0] === "c") {
        return null;
      }
    }
  } catch {
    return null;
  }

  return null;
}
