"use client";

import { useRef, useState, type FormEvent } from "react";
import { motel } from "@/data/motel";
import { Icon } from "./Icon";

const STARS = [1, 2, 3, 4, 5];
const REQUEST_TIMEOUT_MS = 35_000;

type Status = "idle" | "sending" | "sent" | "failed";

const messages: Record<Status, string> = {
  idle: "",
  sending: "Sending…",
  sent: "Thank you. Your review has been sent.",
  failed: `Your review was not sent. Please try again, or call ${motel.phone}.`,
};

const starLabel = (count: number) => `${count} ${count === 1 ? "star" : "stars"}`;

export function Review() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [rating, setRating] = useState(5);
  const [status, setStatus] = useState<Status>("idle");

  const open = (stars: number) => {
    setRating(stars);
    if (status !== "sending") setStatus("idle");
    dialogRef.current?.showModal();
  };

  const send = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });
      if (!response.ok) throw new Error(`Review failed with status ${response.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <section className="cell review" aria-labelledby="review-title">
      <h2 id="review-title">Review:</h2>
      <p>Tap a star to review your stay</p>
      <div className="stars">
        {STARS.map((star) => (
          <button
            key={star}
            type="button"
            className="star"
            aria-label={`Review with ${starLabel(star)}`}
            aria-haspopup="dialog"
            onClick={() => open(star)}
          >
            <Icon name="star" />
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="review-dialog"
        aria-labelledby="review-form-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <form onSubmit={send}>
          <div className="review-form-head">
            <h2 id="review-form-title">Your review</h2>
            <button
              type="button"
              aria-label="Close review form"
              onClick={() => dialogRef.current?.close()}
            >
              <Icon name="close" />
            </button>
          </div>
          <fieldset>
            <legend>How was your stay?</legend>
            <div className="stars">
              {STARS.map((star) => (
                <label key={star} className={`star ${star <= rating ? "is-on" : ""}`}>
                  <input
                    type="radio"
                    name="rating"
                    value={star}
                    checked={rating === star}
                    onChange={() => setRating(star)}
                    aria-label={starLabel(star)}
                  />
                  <Icon name="star" />
                </label>
              ))}
            </div>
          </fieldset>
          <div>
            <label htmlFor="review-name">Name</label>
            <input
              id="review-name"
              name="name"
              type="text"
              autoComplete="name"
              maxLength={100}
              required
            />
          </div>
          <div>
            <label htmlFor="review-text">Review</label>
            <textarea id="review-text" name="review" maxLength={2000} required />
          </div>
          {/* Hidden from people and assistive technology; bots fill it in. */}
          <div className="honeypot" aria-hidden="true">
            <label htmlFor="company_website">Leave this empty</label>
            <input
              id="company_website"
              name="company_website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>
          <button
            type="submit"
            className="btn"
            disabled={status === "sending" || status === "sent"}
          >
            Send review
          </button>
          <p className={`review-status ${status === "failed" ? "is-bad" : ""}`} role="status">
            {messages[status]}
          </p>
        </form>
      </dialog>
    </section>
  );
}
