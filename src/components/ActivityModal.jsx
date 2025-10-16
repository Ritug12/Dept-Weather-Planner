import React, { useEffect, useRef, useState } from "react";
import useFetch from "../hooks/useFetch";
import './ActivityModal.css';

const API_BASE = "https://dtnl-frontend-case.vercel.app/api";

export default function ActivityModal({ id, onClose }) {
  const { data, loading } = useFetch(id ? `${API_BASE}/get-things-to-do?id=${encodeURIComponent(id)}` : null);
  const [index, setIndex] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    if (data) setIndex(0);
  }, [data]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setIndex((i) => Math.min((data?.images?.length ?? 1) - 1, i + 1));
      if (e.key === "ArrowLeft") setIndex((i) => Math.max(0, i - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [data, onClose]);

  if (!id) return null;

  return (
    <div
      className="modal-overlay"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div ref={ref} className="modal-container">
        <div className="modal-header">
          <h2>{data?.title ?? "Loading..."}</h2>
          <button onClick={onClose} aria-label="Close modal" className="modal-close">
            ✕
          </button>
        </div>

        {loading && <p className="modal-loading">Loading...</p>}

        {data && (
          <>
            <div className="modal-image-section">
              <img
                src={data.images?.[index] ?? data.mainImage}
                alt={data.title}
                className="modal-main-image"
              />
              <div className="modal-thumbnails">
                {data.images?.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setIndex(i)}
                    className={`thumbnail-button ${i === index ? "active" : ""}`}
                  >
                    <img src={img} alt="" className="thumbnail-image" />
                  </button>
                ))}
              </div>
            </div>

            <div className="modal-description">
              <p>{data.description}</p>
              <p className="modal-temp">
                Temp range: {data.minTemp ?? "any"}° — {data.maxTemp ?? "any"}°C
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
