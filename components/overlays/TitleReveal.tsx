"use client";

import { useEffect, useRef } from "react";
import { bindMutedVideo, clamp01, smoothstep } from "@/lib/math";
import { signals } from "@/lib/signals";
import { ASSETS } from "@/lib/constants";
import { useRaf } from "@/lib/useRaf";
import styles from "./title.module.css";

/**
 * Section 7 — the AVENGERS: DOOMSDAY title reveal.
 *
 * A fullscreen autoplay + loop cinematic video (muted · playsInline · no
 * controls), object-fit cover — behaves like a cinematic background, not a
 * player. It fades in as the timeline artwork exits; playback is gated to the
 * section so it never restarts or flickers. Swap ASSETS.titleVideo to change it.
 */


export default function TitleReveal() {
  const layerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (v) {
      v.muted = true;
      v.defaultMuted = true;
      v.playsInline = true;
    }
  }, []);

  useRaf(() => {
    const t = signals.title;
    const layer = layerRef.current;
    const v = videoRef.current;
    if (!layer) return;

    // play while the section is (near) visible — resumes, never restarts
    if (v) {
      if (t > 0.006 && v.paused) v.play().catch(() => {});
      else if (t < 0.002 && !v.paused) v.pause();
    }

    if (t <= 0.0008) {
      if (layer.style.visibility !== "hidden") layer.style.visibility = "hidden";
      return;
    }
    layer.style.visibility = "visible";
    layer.style.opacity = smoothstep(0, 0.18, t).toFixed(3);
  });

  return (
    <div className="title-layer" ref={layerRef} style={{ opacity: 0, visibility: "hidden" }} aria-hidden>
      <video
        ref={(el) => {
          bindMutedVideo(el, (node) => {
            videoRef.current = node;
          });
        }}
        className={styles.video}
        src={ASSETS.titleVideo}
        poster={ASSETS.titlePoster}
        muted
        loop
        playsInline
        preload="none"
        disablePictureInPicture
      />
      <span className={styles.vignette} />
    </div>
  );
}
