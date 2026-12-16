export function bandcampEmbedUrl(albumId: string, tracklist = false): string {
  return `https://bandcamp.com/EmbeddedPlayer/album=${albumId}/size=large/bgcol=181510/linkcol=c8a878/tracklist=${tracklist ? "true" : "false"}/artwork=small/transparent=true/`;
}

/** @alias bandcampEmbedUrl */
export const bandcampAlbumEmbedUrl = bandcampEmbedUrl;

export const DEFAULT_SPOTIFY_EMBED =
  "https://open.spotify.com/embed/artist/0z9KFAGvboZjTA1Li0OYuJ?utm_source=generator&theme=0";

export const DEFAULT_YOUTUBE_CHANNEL = "https://www.youtube.com/@DominikKisielPiano";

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
      if (id) return `https://www.youtube-nocookie.com/embed/${id}`;
    }

    if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
      const watchId = url.searchParams.get("v");
      if (watchId) return `https://www.youtube-nocookie.com/embed/${watchId}`;

      const parts = url.pathname.split("/").filter(Boolean);
      if (parts[0] === "embed" && parts[1]) {
        return `https://www.youtube-nocookie.com/embed/${parts[1]}`;
      }
      if (parts[0] === "shorts" && parts[1]) {
        return `https://www.youtube-nocookie.com/embed/${parts[1]}`;
      }
      if (parts[0] === "live" && parts[1]) {
        return `https://www.youtube-nocookie.com/embed/${parts[1]}`;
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
