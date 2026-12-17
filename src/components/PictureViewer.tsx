"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { pictures } from "@/data/pictures";
import { Icon } from "./Icon";

const MAX_ZOOM = 4;
const ZOOM_STEP = 0.5;
const TAP_ZOOM = 2.5;
const SWIPE_DISTANCE = 50;
const TAP_TOLERANCE = 6;

interface View {
  zoom: number;
  x: number;
  y: number;
}

interface Point {
  x: number;
  y: number;
}

const FITTED: View = { zoom: 1, x: 0, y: 0 };
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

function measurePinch(pointers: Map<number, Point>) {
  const [a, b] = [...pointers.values()];
  return {
    distance: Math.hypot(a.x - b.x, a.y - b.y),
    center: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 },
  };
}

/** Fullscreen viewer: wheel, pinch, tap and buttons zoom; drag pans; swipe and arrows change picture. */
export function PictureViewer({
  index,
  onIndexChange,
  onClose,
}: {
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const pointers = useRef(new Map<number, Point>());
  const drag = useRef<{ from: Point; view: View; onImage: boolean; moved: boolean } | null>(null);
  const pinch = useRef<{ distance: number; zoom: number } | null>(null);
  const [view, setView] = useState(FITTED);
  const [gesturing, setGesturing] = useState(false);
  const picture = pictures[index];

  /** Keeps the picture's edges from being dragged inside the stage. */
  const bounded = useCallback(({ zoom, x, y }: View): View => {
    const stage = stageRef.current;
    const image = imageRef.current;
    if (!stage || !image) return FITTED;
    const maxX = Math.max(0, (image.offsetWidth * zoom - stage.clientWidth) / 2);
    const maxY = Math.max(0, (image.offsetHeight * zoom - stage.clientHeight) / 2);
    return { zoom, x: clamp(x, -maxX, maxX), y: clamp(y, -maxY, maxY) };
  }, []);

  /** Zooms while keeping the point under the cursor or fingers still. */
  const zoomTo = useCallback(
    (getZoom: (current: number) => number, at?: Point) => {
      const box = stageRef.current?.getBoundingClientRect();
      const px = at && box ? at.x - box.left - box.width / 2 : 0;
      const py = at && box ? at.y - box.top - box.height / 2 : 0;
      setView((current) => {
        const zoom = clamp(getZoom(current.zoom), 1, MAX_ZOOM);
        const ratio = zoom / current.zoom;
        return bounded({
          zoom,
          x: px - (px - current.x) * ratio,
          y: py - (py - current.y) * ratio,
        });
      });
    },
    [bounded],
  );

  const step = (offset: number) => {
    setView(FITTED);
    onIndexChange((index + offset + pictures.length) % pictures.length);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    const opener = document.activeElement;
    dialog?.showModal();
    return () => {
      dialog?.close();
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, []);

  // React's wheel listener is passive, so it cannot stop the browser zooming the whole page.
  useEffect(() => {
    const stage = stageRef.current;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      zoomTo((zoom) => zoom * Math.exp(-event.deltaY * 0.0022), {
        x: event.clientX,
        y: event.clientY,
      });
    };
    const onResize = () => setView(FITTED);
    stage?.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("resize", onResize);
    return () => {
      stage?.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", onResize);
    };
  }, [zoomTo]);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key === "ArrowLeft") step(-1);
    else if (event.key === "ArrowRight") step(1);
    else if (event.key === "+" || event.key === "=") zoomTo((zoom) => zoom + ZOOM_STEP);
    else if (event.key === "-") zoomTo((zoom) => zoom - ZOOM_STEP);
    else if (event.key === "0") setView(FITTED);
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const onImage = event.target === imageRef.current;
    event.currentTarget.setPointerCapture(event.pointerId);
    const from = { x: event.clientX, y: event.clientY };
    pointers.current.set(event.pointerId, from);
    if (pointers.current.size === 1) {
      drag.current = { from, view, onImage, moved: false };
    } else if (pointers.current.size === 2) {
      drag.current = null;
      pinch.current = { distance: measurePinch(pointers.current).distance, zoom: view.zoom };
      setGesturing(true);
    }
  };

  const onPointerMove = (event: PointerEvent) => {
    if (!pointers.current.has(event.pointerId)) return;
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (pointers.current.size === 2 && pinch.current) {
      const { distance, center } = measurePinch(pointers.current);
      const zoom = (pinch.current.zoom * distance) / pinch.current.distance;
      zoomTo(() => zoom, center);
    } else if (drag.current) {
      const { from, view: start } = drag.current;
      const dx = event.clientX - from.x;
      const dy = event.clientY - from.y;
      if (Math.hypot(dx, dy) > TAP_TOLERANCE) drag.current.moved = true;
      if (start.zoom > 1 && drag.current.moved) {
        setGesturing(true);
        setView(bounded({ zoom: start.zoom, x: start.x + dx, y: start.y + dy }));
      }
    }
  };

  const onPointerEnd = (event: PointerEvent) => {
    if (!pointers.current.delete(event.pointerId) || pointers.current.size > 0) return;
    const finished = drag.current;
    drag.current = null;
    pinch.current = null;
    setGesturing(false);
    if (!finished || event.type === "pointercancel") return;

    const dx = event.clientX - finished.from.x;
    const dy = event.clientY - finished.from.y;
    if (!finished.moved) {
      if (!finished.onImage) onClose();
      else if (view.zoom > 1) setView(FITTED);
      else zoomTo(() => TAP_ZOOM, { x: event.clientX, y: event.clientY });
    } else if (view.zoom === 1 && Math.abs(dx) > SWIPE_DISTANCE && Math.abs(dx) > Math.abs(dy)) {
      step(dx < 0 ? 1 : -1);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="viewer"
      aria-label="Motel pictures"
      onKeyDown={onKeyDown}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <div className="viewer-bar">
        <p className="viewer-count">
          {index + 1} / {pictures.length}
        </p>
        <div className="viewer-zoom">
          {/* aria-disabled rather than disabled: a disabled button would drop keyboard focus. */}
          <button
            type="button"
            aria-label="Zoom out"
            aria-disabled={view.zoom <= 1}
            onClick={() => zoomTo((zoom) => zoom - ZOOM_STEP)}
          >
            <Icon name="minus" />
          </button>
          <output>{Math.round(view.zoom * 100)}%</output>
          <button
            type="button"
            aria-label="Zoom in"
            aria-disabled={view.zoom >= MAX_ZOOM}
            onClick={() => zoomTo((zoom) => zoom + ZOOM_STEP)}
          >
            <Icon name="plus" />
          </button>
        </div>
        <button type="button" aria-label="Close pictures" onClick={onClose}>
          <Icon name="close" />
        </button>
      </div>

      <div className="viewer-body">
        <div
          ref={stageRef}
          className="viewer-stage"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd}
        >
          {/* Full-size file, so it stays sharp when zoomed in. */}
          <Image
            key={picture.src}
            ref={imageRef}
            src={picture.src}
            alt={picture.alt}
            width={picture.width}
            height={picture.height}
            unoptimized
            loading="eager"
            draggable={false}
            style={{
              transform: `translate(${view.x}px, ${view.y}px) scale(${view.zoom})`,
              transition: gesturing ? "none" : undefined,
              cursor: view.zoom > 1 ? "grab" : "zoom-in",
            }}
          />
        </div>
        <button
          type="button"
          className="viewer-previous"
          aria-label="Previous picture"
          onClick={() => step(-1)}
        >
          <Icon name="previous" />
        </button>
        <button
          type="button"
          className="viewer-next"
          aria-label="Next picture"
          onClick={() => step(1)}
        >
          <Icon name="next" />
        </button>
      </div>

      <p className="viewer-caption" aria-live="polite">
        {picture.caption}
      </p>
    </dialog>
  );
}
