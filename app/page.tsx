"use client";

import { FormEvent, useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../convex/_generated/api";

const leafRows = Array.from({ length: 10 }, (_, index) => index);
const songRows = Array.from({ length: 3 }, (_, index) => index);

export default function Home() {
  const [attendance, setAttendance] = useState<"yes" | "no" | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const submitRsvp = useMutation(api.rsvps.submit);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!attendance) {
      setError("Selecciona si podrás asistir.");
      return;
    }

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const guestsValue = Number(formData.get("guests") ?? 0);
    const diet = String(formData.get("diet") ?? "").trim();
    const songs = songRows
      .map((row) => String(formData.get(`song-${row + 1}`) ?? "").trim())
      .filter(Boolean);

    if (!name) {
      setError("Escribe tu nombre.");
      return;
    }

    setIsSubmitting(true);

    try {
      await submitRsvp({
        attendance,
        name,
        guests: Number.isFinite(guestsValue) ? Math.max(0, guestsValue) : 0,
        diet,
        songs,
      });
      setSubmitted(true);
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : "No se pudo enviar la respuesta. Intenta de nuevo.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <main className="flex min-h-screen w-full items-start justify-center bg-[#ededeb] text-[#5a5a5a] sm:py-6">
        <section className="story-page success-page" aria-live="polite">
          <DecorativeLeaves />
          <h1 className="success-title">Respuestas enviadas</h1>
        </section>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen w-full items-start justify-center bg-[#ededeb] text-[#565656] sm:py-6">
      <section className="story-page invite-page">
        <DecorativeLeaves />

        <header className="invite-header">
          <div className="rule rule-left" aria-hidden="true" />
          <p className="save-date">APARTA LA FECHA</p>
          <div className="rule rule-right" aria-hidden="true" />
        </header>

        <h1 className="couple-name">Catalina &amp; Sergio</h1>
        <div className="flourish" aria-hidden="true">
          <span />
        </div>

        <form className="rsvp-form" onSubmit={handleSubmit}>
          <h2>CONFIRMAR ASISTENCIA</h2>
          <p className="deadline">Confirma antes del 31 de octubre</p>

          <fieldset className="attendance-group" aria-label="Confirmar asistencia">
            <button
              className={attendance === "yes" ? "choice active" : "choice"}
              type="button"
              disabled={isSubmitting}
              onClick={() => setAttendance("yes")}
            >
              CONFIRMO
            </button>
            <button
              className={attendance === "no" ? "choice active" : "choice"}
              type="button"
              disabled={isSubmitting}
              onClick={() => setAttendance("no")}
            >
              NO PUEDO IR
            </button>
          </fieldset>

          <div className="fields" aria-label="Información de asistencia">
            <label className="field">
              <span>Nombre:</span>
              <input
                name="name"
                type="text"
                autoComplete="name"
                disabled={isSubmitting}
                placeholder="Tu nombre"
              />
            </label>

            <label className="field">
              <span>Invitados:</span>
              <input
                name="guests"
                type="number"
                min="0"
                inputMode="numeric"
                defaultValue={0}
                disabled={isSubmitting}
                placeholder="0"
              />
            </label>

            <label className="field field-wide">
              <span>Dieta:</span>
              <input
                name="diet"
                type="text"
                disabled={isSubmitting}
                placeholder="Alergias o restricciones"
              />
            </label>
          </div>

          <div className="songs">
            <p>
              Escribenos qué canciones te
              gustaría escuchar en la boda
            </p>
            {songRows.map((row) => (
              <label key={row} className="song-row">
                <span>{row + 1}</span>
                <input
                  type="text"
                  name={`song-${row + 1}`}
                  aria-label={`Canción ${row + 1}`}
                  disabled={isSubmitting}
                />
              </label>
            ))}
          </div>

          <button className="send-button" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "ENVIANDO" : "ENVIAR"}
          </button>
          {error ? (
            <p className="form-error" role="alert">
              {error}
            </p>
          ) : null}
        </form>
      </section>
    </main>
  );
}

function DecorativeLeaves() {
  return (
    <>
      <div className="botanical botanical-left" aria-hidden="true">
        {leafRows.map((row) => (
          <span key={row} />
        ))}
      </div>
      <div className="botanical botanical-right" aria-hidden="true">
        {leafRows.map((row) => (
          <span key={row} />
        ))}
      </div>
    </>
  );
}
