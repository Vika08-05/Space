import { useEffect, useMemo, useState } from "react";
import "./NasaVideos.css";

function pickBestMp4Url(urls) {
  const mp4s = urls.filter((u) => typeof u === "string" && u.toLowerCase().endsWith(".mp4"));
  if (mp4s.length === 0) return null;

  const score = (u) => {
    const lower = u.toLowerCase();
    if (lower.includes("~orig.mp4")) return 5;
    if (lower.includes("~large.mp4")) return 4;
    if (lower.includes("~medium.mp4")) return 3;
    if (lower.includes("~small.mp4")) return 2;
    return 1;
  };

  return [...mp4s].sort((a, b) => score(b) - score(a))[0];
}

async function fetchNasaPlanetVideos({ signal, limit = 3 }) {
  const searchUrl = new URL("https://images-api.nasa.gov/search");
  searchUrl.searchParams.set("q", "planets");
  searchUrl.searchParams.set("media_type", "video");
  searchUrl.searchParams.set("page", "1");
  searchUrl.searchParams.set("page_size", String(limit));

  const searchRes = await fetch(searchUrl.toString(), { signal });
  if (!searchRes.ok) {
    throw new Error(`NASA search failed: ${searchRes.status}`);
  }

  const searchJson = await searchRes.json();
  const items = searchJson?.collection?.items ?? [];

  const normalized = items
    .map((item) => {
      const data = item?.data?.[0] ?? {};
      const link = item?.links?.[0]?.href ?? null;
      const nasaId = data?.nasa_id ?? null;

      return {
        nasaId,
        title: data?.title ?? "NASA video",
        description: data?.description ?? "",
        previewImage: link,
      };
    })
    .filter((v) => v.nasaId);

  const results = await Promise.all(
    normalized.map(async (video) => {
      try {
        const assetRes = await fetch(`https://images-api.nasa.gov/asset/${video.nasaId}`, {
          signal,
        });
        if (!assetRes.ok) {
          return { ...video, mp4Url: null };
        }
        const assetJson = await assetRes.json();
        const assetUrls = (assetJson?.collection?.items ?? []).map((i) => i?.href).filter(Boolean);
        const mp4Url = pickBestMp4Url(assetUrls);
        return { ...video, mp4Url };
      } catch {
        return { ...video, mp4Url: null };
      }
    })
  );

  return results;
}

export default function NasaVideos() {
  const [videos, setVideos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const liveEmbedUrl = useMemo(() => {
    const videoId = "fO9e9jnhYK8";
    return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&playsinline=1&rel=0`;
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    (async () => {
      try {
        setIsLoading(true);
        setError(null);
        const fetched = await fetchNasaPlanetVideos({ signal: controller.signal, limit: 3 });
        setVideos(fetched);
      } catch (e) {
        if (e?.name !== "AbortError") {
          setError("Не вдалося завантажити відео з NASA API. Спробуйте пізніше.");
        }
      } finally {
        setIsLoading(false);
      }
    })();

    return () => controller.abort();
  }, []);

  return (
    <section className="nasa-section" aria-label="NASA videos">
      <div className="nasa-wrapper">
        <div className="nasa-grid">

          <div className="nasa-card">
            <div className="nasa-embed">
              <iframe
                className="nasa-iframe"
                src={liveEmbedUrl}
                title="YouTube live stream"
                allow="autoplay; encrypted-media; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
