import { useState } from "react";
import {
  Headphones,
  Play,
  Shuffle,
  SkipBack,
  SkipForward,
  ExternalLink,
  X,
  ListMusic,
} from "lucide-react";
import { playlist } from "../data/playlist";
import { Reveal } from "./Effects";
export function MusicPanel() {
  const [current, setCurrent] = useState(0),
    [opened, setOpened] = useState(false),
    [queue, setQueue] = useState(false);
  const track = playlist[current];
  const select = (i: number) => {
    setCurrent((i + playlist.length) % playlist.length);
    setOpened(true);
  };
  return (
    <Reveal className="sound-dock">
      <div className="sound-heading">
        <span className="sound-icon">
          <Headphones size={22} />
        </span>
        <div>
          <span className="eyebrow">OFF THE CLOCK / ON REPEAT</span>
          <h3>
            A little music. <em>A lot of ideas.</em>
          </h3>
        </div>
        <span className="sound-count">10 TRACKS</span>
      </div>
      <div className="sound-bar">
        <button
          className={"sound-play " + (opened ? "active" : "")}
          onClick={() => setOpened(!opened)}
          aria-label={
            opened ? "Tutup dan hentikan pemutar" : `Putar ${track.title}`
          }
        >
          {opened ? <X size={20} /> : <Play size={20} />}
        </button>
        <div className="sound-title">
          <strong>{track.title}</strong>
          <span>{track.artist}</span>
        </div>
        <div
          className={"sound-wave " + (opened ? "active" : "")}
          aria-hidden="true"
        >
          {Array.from({ length: 24 }, (_, i) => (
            <i
              key={i}
              style={{
                height: 8 + ((i * 13) % 28),
                animationDelay: `${i * 0.06}s`,
              }}
            />
          ))}
        </div>
        <div className="sound-controls">
          <button
            onClick={() => select(current - 1)}
            aria-label="Lagu sebelumnya"
          >
            <SkipBack size={18} />
          </button>
          <button
            onClick={() =>
              select(
                current + 1 + Math.floor(Math.random() * (playlist.length - 1)),
              )
            }
            aria-label="Acak lagu"
          >
            <Shuffle size={18} />
          </button>
          <button
            onClick={() => select(current + 1)}
            aria-label="Lagu berikutnya"
          >
            <SkipForward size={18} />
          </button>
          <button
            onClick={() => setQueue(!queue)}
            aria-expanded={queue}
            aria-label="Daftar lagu"
          >
            <ListMusic size={20} />
          </button>
          <a
            href={`https://www.youtube.com/watch?v=${track.id}`}
            target="_blank"
            rel="noreferrer"
            aria-label="Buka di YouTube"
          >
            <ExternalLink size={17} />
          </a>
        </div>
      </div>
      {opened && (
        <div className="sound-video">
          <iframe
            title={`${track.artist} — ${track.title}`}
            src={`https://www.youtube-nocookie.com/embed/${track.id}?autoplay=1&rel=0&playsinline=1`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
          <p>
            Jika video tidak tersedia di pemutar,{" "}
            <a
              href={"https://www.youtube.com/watch?v=" + track.id}
              target="_blank"
              rel="noreferrer"
            >
              buka lagu di YouTube ↗
            </a>
          </p>
        </div>
      )}
      {queue && (
        <div className="sound-queue">
          {playlist.map((song, i) => (
            <button
              key={song.id}
              aria-pressed={i === current}
              onClick={() => select(i)}
            >
              <span>{String(i + 1).padStart(2, "0")}</span>
              <strong>{song.title}</strong>
              <small>{song.artist}</small>
              <Play size={13} />
            </button>
          ))}
        </div>
      )}
    </Reveal>
  );
}
