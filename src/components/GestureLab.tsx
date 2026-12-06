import { useEffect, useRef, useState } from "react";
import { Camera, CameraOff, Hand, MousePointer2, Sparkles } from "lucide-react";
import type { HandLandmarker } from "@mediapipe/tasks-vision";
import { Reveal } from "./Effects";
const labModes = [
  {
    id: "orbit",
    title: "Orbit",
    detail: "Partikel mengikuti gerakanmu seperti konstelasi kecil.",
    symbol: "◎",
  },
  {
    id: "heart",
    title: "Heart",
    detail: "Satu gerakan mengubah energi menjadi bentuk yang hangat.",
    symbol: "♡",
  },
  {
    id: "laser",
    title: "Laser",
    detail: "Hubungkan titik-titik cahaya dengan ujung jarimu.",
    symbol: "✳",
  },
];
export function GestureLab() {
  const canvas = useRef<HTMLCanvasElement>(null),
    video = useRef<HTMLVideoElement>(null),
    stream = useRef<MediaStream | null>(null),
    model = useRef<HandLandmarker | null>(null),
    frame = useRef(0),
    generation = useRef(0);
  const pointer = useRef({ x: 0.5, y: 0.5, pinch: false }),
    hands = useRef<{ x: number; y: number }[][]>([]),
    variant = useRef("orbit");
  const [mode, setMode] = useState("orbit"),
    [status, setStatus] = useState("Mode pointer siap"),
    [active, setActive] = useState(false),
    [busy, setBusy] = useState(false);
  function stop() {
    generation.current++;
    stream.current?.getTracks().forEach((t) => t.stop());
    stream.current = null;
    model.current?.close();
    model.current = null;
    hands.current = [];
    if (video.current) video.current.srcObject = null;
    setActive(false);
    setBusy(false);
    setStatus("Mode pointer siap");
  }
  useEffect(() => {
    let previous = 0,
      lastVideo = -1;
    const c = canvas.current!,
      ctx = c.getContext("2d")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const draw = (now: number) => {
      frame.current = requestAnimationFrame(draw);
      if (document.hidden || now - previous < (reduced.matches ? 90 : 33))
        return;
      previous = now;
      const rect = c.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > innerHeight) return;
      const w = Math.max(1, Math.round(rect.width)),
        h = Math.max(1, Math.round(rect.height));
      if (c.width !== w || c.height !== h) {
        c.width = w;
        c.height = h;
      }
      ctx.clearRect(0, 0, w, h);
      const v = video.current;
      const videoWidth = v?.videoWidth || 640;
      const videoHeight = v?.videoHeight || 480;
      const coverScale = Math.max(w / videoWidth, h / videoHeight);
      const scaledWidth = videoWidth * coverScale;
      const scaledHeight = videoHeight * coverScale;
      const cropX = (scaledWidth - w) / 2;
      const cropY = (scaledHeight - h) / 2;
      const mapLandmark = (point: { x: number; y: number }) => ({
        x: w - (point.x * scaledWidth - cropX),
        y: point.y * scaledHeight - cropY,
      });
      if (
        model.current &&
        v &&
        v.readyState >= 2 &&
        v.currentTime !== lastVideo
      ) {
        lastVideo = v.currentTime;
        try {
          hands.current = model.current.detectForVideo(v, now).landmarks;
        } catch {
          stop();
          setStatus("Pelacakan terhenti. Coba aktifkan kamera lagi.");
        }
      }
      if (hands.current[0]) {
        const a = hands.current[0];
        const index = mapLandmark(a[8]);
        pointer.current = {
          x: Math.max(0, Math.min(1, index.x / w)),
          y: Math.max(0, Math.min(1, index.y / h)),
          pinch: Math.hypot(a[8].x - a[4].x, a[8].y - a[4].y) < 0.07,
        };
      }
      const p = pointer.current,
        x = p.x * w,
        y = p.y * h,
        t = now * 0.0004;
      ctx.strokeStyle = "#b28bff22";
      ctx.lineWidth = 1;
      for (let i = 0; i < w; i += 40) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, h);
        ctx.stroke();
      }
      for (let i = 0; i < h; i += 40) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(w, i);
        ctx.stroke();
      }
      const glow = ctx.createRadialGradient(x, y, 0, x, y, 170);
      glow.addColorStop(0, p.pinch ? "#e482ff55" : "#8759ff35");
      glow.addColorStop(1, "transparent");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 90; i++) {
        const angle = i * 2.39996 + t,
          radius = (p.pinch ? 25 : 75) + Math.sqrt(i) * 9;
        let px = x + Math.cos(angle) * radius,
          py = y + Math.sin(angle) * radius * 0.56;
        if (variant.current === "heart") {
          const a = (i / 90) * Math.PI * 2;
          px = x + 8 * 16 * Math.sin(a) ** 3;
          py =
            y -
            8 *
              (13 * Math.cos(a) -
                5 * Math.cos(2 * a) -
                2 * Math.cos(3 * a) -
                Math.cos(4 * a));
        }
        if (variant.current === "laser") {
          px = (i * 83 + now * 0.035) % w;
          py = (i * 59) % h;
          if (i % 8 === 0) {
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(px, py);
            ctx.strokeStyle = "#bb96ff55";
            ctx.stroke();
          }
        }
        ctx.fillStyle = i % 3 ? "#c4adff" : "#b8fff2";
        ctx.beginPath();
        ctx.arc(px, py, p.pinch ? 2.8 : 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = "#c5a7ff";
      ctx.beginPath();
      ctx.arc(x, y, p.pinch ? 12 : 22, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "#ddd0ff";
      ctx.font = "10px monospace";
      ctx.fillText(
        p.pinch ? "ENERGY / PINCH" : "MOVE / EXPLORE",
        x + 30,
        y + 4,
      );
      for (const hand of hands.current) {
        for (const chain of [
          [0, 1, 2, 3, 4],
          [0, 5, 6, 7, 8],
          [5, 9, 10, 11, 12],
          [9, 13, 14, 15, 16],
          [13, 17, 18, 19, 20],
          [0, 17],
        ]) {
          ctx.beginPath();
          chain.forEach((j, k) => {
            const a = mapLandmark(hand[j]);
            k ? ctx.lineTo(a.x, a.y) : ctx.moveTo(a.x, a.y);
          });
          ctx.strokeStyle = "#a8ffe9aa";
          ctx.stroke();
        }
        for (const a of hand) {
          const point = mapLandmark(a);
          ctx.beginPath();
          ctx.arc(point.x, point.y, 3, 0, Math.PI * 2);
          ctx.fillStyle = "#d3fff4";
          ctx.fill();
        }
      }
    };
    frame.current = requestAnimationFrame(draw);
    const visibility = () => {
      if (document.hidden) stop();
    };
    document.addEventListener("visibilitychange", visibility);
    return () => {
      generation.current++;
      cancelAnimationFrame(frame.current);
      stream.current?.getTracks().forEach((t) => t.stop());
      model.current?.close();
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);
  async function start() {
    const token = ++generation.current;
    setBusy(true);
    setStatus("Menyiapkan kamera dan model…");
    try {
      if (!navigator.mediaDevices?.getUserMedia)
        throw Error("Kamera membutuhkan HTTPS dan browser yang mendukung.");
      const media = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 720 },
          height: { ideal: 900 },
          aspectRatio: { ideal: 4 / 5 },
          facingMode: "user",
        },
        audio: false,
      });
      if (token !== generation.current) {
        media.getTracks().forEach((t) => t.stop());
        return;
      }
      stream.current = media;
      video.current!.srcObject = media;
      await video.current!.play();
      const { FilesetResolver, HandLandmarker } =
        await import("@mediapipe/tasks-vision");
      const vision = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.32/wasm",
      );
      const detector = await HandLandmarker.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath:
            "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",
        },
        runningMode: "VIDEO",
        numHands: 2,
      });
      if (token !== generation.current) {
        detector.close();
        return;
      }
      model.current = detector;
      setActive(true);
      setStatus("Kamera aktif · arahkan telunjuk, jepit untuk energi");
    } catch (e) {
      if (token !== generation.current) return;
      stop();
      setStatus(
        e instanceof DOMException && e.name === "NotAllowedError"
          ? "Izin kamera ditolak. Mode pointer tetap dapat digunakan."
          : e instanceof Error
            ? e.message
            : "Kamera belum dapat diaktifkan.",
      );
    } finally {
      if (token === generation.current) setBusy(false);
    }
  }
  return (
    <section id="playground" className="section container gesture-section">
      <Reveal>
        <div className="lab-heading">
          <div>
            <span className="eyebrow">EXPERIMENT 01 / HUMAN × DIGITAL</span>
            <h2>
              Beyond the <em>cursor.</em>
            </h2>
          </div>
          <p>
            Rasakan interaksinya.
            <br />
            Gerakkan tangan. Bentuk energinya.
          </p>
        </div>
        <div className="gesture-shell">
          <div className="lab-toolbar">
            <span>
              <i /> INTERACTION LAB
            </span>
            <span className="lab-version">
              LIVE EXPERIMENT <span>•</span> 01 / 03
            </span>
          </div>
          <div className="lab-workspace">
            <div
              className="gesture-stage"
              onPointerMove={(e) => {
                if (active) return;
                const r = e.currentTarget.getBoundingClientRect();
                pointer.current = {
                  ...pointer.current,
                  x: (e.clientX - r.left) / r.width,
                  y: (e.clientY - r.top) / r.height,
                };
              }}
              onPointerDown={() => {
                pointer.current.pinch = true;
              }}
              onPointerUp={() => {
                pointer.current.pinch = false;
              }}
              onPointerLeave={() => {
                pointer.current.pinch = false;
              }}
            >
              <video
                ref={video}
                className={active ? "lab-camera visible" : "lab-camera"}
                muted
                playsInline
              />
              <canvas
                ref={canvas}
                aria-label="Partikel interaktif mengikuti pointer atau gerakan tangan"
              />
              <div className="lab-frame-corner top-left" aria-hidden="true" />
              <div className="lab-frame-corner top-right" aria-hidden="true" />
              <div
                className="lab-frame-corner bottom-left"
                aria-hidden="true"
              />
              <div
                className="lab-frame-corner bottom-right"
                aria-hidden="true"
              />
              <div className="lab-screen-top" aria-hidden="true">
                <span>{active ? "CAMERA ONLINE" : "POINTER MODE"}</span>
                <span>04 : 05</span>
              </div>
              <div className="lab-overlay">
                <span>
                  <Hand size={15} />{" "}
                  {active ? "HAND TRACKING" : "POINTER EXPERIENCE"}
                </span>
                <span>{active ? "21 LANDMARKS" : "DRAG TO EXPLORE"}</span>
              </div>
            </div>
            <div className="lab-console">
              <div className="lab-console-intro">
                <span className="eyebrow">CONTROL THE EXPERIENCE</span>
                <h3>
                  Gerakmu jadi <em>cerita.</em>
                </h3>
                <p>
                  Gerakkan pointer atau aktifkan kamera. Setiap gerak membentuk
                  respons visual yang berbeda.
                </p>
              </div>
              <div className="lab-mode-list" aria-label="Pilih mode interaksi">
                {labModes.map((item, index) => (
                  <button
                    key={item.id}
                    className="lab-mode-card"
                    aria-label={item.title}
                    aria-pressed={mode === item.id}
                    onClick={() => {
                      setMode(item.id);
                      variant.current = item.id;
                    }}
                  >
                    <span className="lab-mode-number">0{index + 1}</span>
                    <span className="lab-mode-symbol" aria-hidden="true">
                      {item.symbol}
                    </span>
                    <span className="lab-mode-copy">
                      <strong>{item.title}</strong>
                      <small>{item.detail}</small>
                    </span>
                    <span className="lab-mode-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </button>
                ))}
              </div>
              <div className="lab-console-tip">
                <Sparkles size={16} />
                <span>
                  <strong>TRY THIS</strong> Jepit ibu jari dan telunjuk untuk
                  mengumpulkan energi.
                </span>
              </div>
            </div>
          </div>
          <div className="lab-bottom">
            <div>
              <strong>
                {active
                  ? "Your hands. Your interface."
                  : "Your next interaction starts here."}
              </strong>
              <p role="status">{status}</p>
            </div>
            <button
              className="button primary"
              onClick={active || busy ? stop : start}
            >
              {active || busy ? <CameraOff size={17} /> : <Camera size={17} />}{" "}
              {busy
                ? "Batalkan"
                : active
                  ? "Matikan kamera"
                  : "Aktifkan hand tracking"}
            </button>
          </div>
          <div className="lab-privacy">
            <MousePointer2 size={14} /> Geser pointer atau sentuh untuk mencoba.
            Kamera hanya aktif setelah izin Anda; video diproses di perangkat,
            tidak direkam atau dikirim.
          </div>
        </div>
      </Reveal>
    </section>
  );
}
