import { useCallback, useEffect, useRef, useState } from "react";
import { DESMOS_OPTIONS, loadDesmos } from "../../utils/desmos.js";

// Floating, draggable, resizable Desmos graphing calculator (like Bluebook's
// calculator window). It is mounted the first time it opens and then kept alive
// (just hidden), so the student's expressions survive closing it and moving
// between questions.
export default function DesmosCalculator({ open, onClose }) {
  const boxRef = useRef(null);
  const hostRef = useRef(null);
  const calcRef = useRef(null);
  const drag = useRef(null);
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [pos, setPos] = useState(() => ({
    x: Math.max(12, (typeof window !== "undefined" ? window.innerWidth : 1200) - 560),
    y: 150,
  }));

  const start = useCallback(() => {
    setStatus("loading");
    loadDesmos()
      .then((Desmos) => {
        if (!hostRef.current) return;
        calcRef.current = Desmos.GraphingCalculator(hostRef.current, DESMOS_OPTIONS);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, []);

  useEffect(() => {
    start();
    return () => {
      if (calcRef.current) calcRef.current.destroy();
      calcRef.current = null;
    };
  }, [start]);

  // keep Desmos sized to its window
  useEffect(() => {
    if (!boxRef.current || typeof ResizeObserver === "undefined") return undefined;
    const ro = new ResizeObserver(() => calcRef.current && calcRef.current.resize());
    ro.observe(boxRef.current);
    return () => ro.disconnect();
  }, []);
  useEffect(() => {
    if (open && calcRef.current) calcRef.current.resize();
  }, [open, status]);

  useEffect(() => {
    const move = (e) => {
      if (!drag.current) return;
      setPos({
        x: Math.min(Math.max(0, e.clientX - drag.current.dx), window.innerWidth - 120),
        y: Math.min(Math.max(0, e.clientY - drag.current.dy), window.innerHeight - 60),
      });
    };
    const up = () => {
      drag.current = null;
      document.body.classList.remove("xs-dragging");
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, []);

  return (
    <div
      ref={boxRef}
      className="xs-calc"
      style={{ left: pos.x, top: pos.y, display: open ? "flex" : "none" }}
      role="dialog"
      aria-label="Desmos calculator"
    >
      <div
        className="xs-calc__bar"
        onPointerDown={(e) => {
          if (e.target.closest("button")) return;
          drag.current = { dx: e.clientX - pos.x, dy: e.clientY - pos.y };
          document.body.classList.add("xs-dragging");
          e.preventDefault();
        }}
      >
        <strong>Calculator</strong>
        <span className="xs-calc__hint">Drag to move · drag the corner to resize</span>
        <button type="button" className="xs-icon-btn" onClick={onClose} aria-label="Close calculator">
          &times;
        </button>
      </div>
      <div className="xs-calc__body">
        <div ref={hostRef} className="xs-calc__host" />
        {status === "loading" && <p className="xs-calc__msg">Loading calculator…</p>}
        {status === "error" && (
          <div className="xs-calc__msg">
            <p>The calculator could not load. Check your internet connection.</p>
            <button type="button" className="xs-btn xs-btn--primary" onClick={start}>Try again</button>
            <p><a href="https://www.desmos.com/calculator" target="_blank" rel="noreferrer">Open Desmos in a new tab</a></p>
          </div>
        )}
      </div>
    </div>
  );
}
