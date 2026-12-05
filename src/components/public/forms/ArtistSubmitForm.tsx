"use client";

import Link from "next/link";
import { useEffect, useRef, useState, FormEvent } from "react";

import Field from "@/components/public/Field";
import ArtistNameSearchField from "@/components/public/forms/ArtistNameSearchField";
import GenreMultiSelectField from "@/components/public/forms/GenreMultiSelectField";
import ConfirmCard from "@/components/public/ConfirmCard";
import RequiredMark from "@/components/public/RequiredMark";

import { setFieldInvalid, validateForm } from "@/lib/validateForm";
import { INSTAGRAM_URL } from "@/lib/contact";
import {
  BIO_MAX_LENGTH,
  BIO_TOO_LONG_MESSAGE,
  INVALID_LINK_MESSAGE,
} from "@/lib/artistSubmission";

import {
  MAX_UPLOAD_BYTES,
  MAX_UPLOAD_LABEL,
  SUBMIT_FALLBACK_ERROR,
  submissionErrorMessage,
  totalFileBytes,
} from "@/lib/formSubmission";

import type { SpotifySearchArtist } from "@/app/api/integrations/spotify-search/route";

import styles from "./ArtistSubmitForm.module.css";

const COMMON_GENRES = [
  "pop",
  "hip-hop",
  "r-n-b",
  "rock",
  "electronic",
  "indie",
  "folk",
  "classical",
  "jazz",
  "soul",
  "alternative",
  "other",
];

// Posts to /api/integrations/artist-submit — an interim,
// frontend-hosted SendGrid route standing in for the real backend
// (see docs/DECISIONS.md DEC-017), including any uploaded
// files as email attachments.
//
// Spotify artist auto-fill uses
// /api/integrations/spotify-search.
//
// Genre suggestions use
// /api/integrations/spotify-genres.
export default function ArtistSubmitForm() {
  const formRef = useRef<HTMLFormElement | null>(null);

  const [status, setStatus] = useState<"idle" | "submitting" | "done">("idle");

  const [artistName, setArtistName] = useState("");

  const [spotifyUrl, setSpotifyUrl] = useState("");

  const [submitError, setSubmitError] = useState("");

  const [genres, setGenres] = useState<string[]>([]);

  const [artistGenres, setArtistGenres] = useState<string[]>([]);

  const [genreError, setGenreError] = useState(false);

  // Controlled for the live character counter; `maxLength` on the textarea
  // already stops typing or pasting past the limit.
  const [bio, setBio] = useState("");

  // Toggled on the DOM like validateForm's `.invalid`,
  // so the file field shares the same error styling
  // as every other field.
  const checkFileSize = (input: HTMLInputElement | null) => {
    const tooLarge = totalFileBytes(input?.files ?? []) > MAX_UPLOAD_BYTES;

    if (input) setFieldInvalid(input, tooLarge);

    return !tooLarge;
  };

  // The submit button is disabled while sending, which drops its focus; after
  // a failed send, put focus back on it (the error is announced by its alert).
  const submitRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (status === "idle" && submitError) submitRef.current?.focus();
  }, [status, submitError]);

  // Remembers what the last Spotify artist selection
  // filled in.
  //
  // If the artist name is edited afterwards we clear
  // the Spotify URL because it may no longer match.
  const pickedRef = useRef<{
    name: string;
    url: string;
  } | null>(null);

  const onArtistNameChange = (name: string) => {
    setArtistName(name);

    const picked = pickedRef.current;

    if (picked && name !== picked.name) {
      if (spotifyUrl === picked.url) {
        setSpotifyUrl("");
      }

      pickedRef.current = null;

      // The Spotify artist no longer matches the text,
      // so remove artist-specific suggestions.
      //
      // We DO NOT remove genres the user already selected.
      setArtistGenres([]);
    }
  };

  const onSelectSpotifyArtist = (artist: SpotifySearchArtist) => {
    const url = artist.externalUrl ?? "";

    pickedRef.current = {
      name: artist.name,
      url,
    };

    setSpotifyUrl(url);

    // Spotify artist search already gives us
    // associated genres, so use them as recommendations.
    setArtistGenres(artist.genres ?? []);
  };

  const onGenreChange = (nextGenres: string[]) => {
    setGenres(nextGenres);

    if (nextGenres.length > 0) {
      setGenreError(false);
    }
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = formRef.current;

    if (!form || !validateForm(form)) {
      return;
    }

    // GenreMultiSelectField is custom UI,
    // so validate it ourselves.
    if (genres.length === 0) {
      setGenreError(true);

      const genreSearch = document.getElementById("genre-search");

      genreSearch?.focus();

      return;
    }

    setGenreError(false);

    const filesInput = form.elements.namedItem("files");

    if (filesInput instanceof HTMLInputElement && !checkFileSize(filesInput)) {
      filesInput.focus();
      return;
    }

    setStatus("submitting");
    setSubmitError("");

    let message = SUBMIT_FALLBACK_ERROR;

    try {
      const formData = new FormData(form);

      /*
       * GenreMultiSelectField renders one hidden input
       * for each selected genre:
       *
       * genre=pop
       * genre=rock
       * genre=indie
       *
       * So FormData already contains the genres here.
       */

      const res = await fetch("/api/integrations/artist-submit", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        setStatus("done");
        return;
      }

      message = await submissionErrorMessage(res);
    } catch {
      // Network failure — keep
      // the generic message.
    }

    setStatus("idle");
    setSubmitError(message);
  };

  if (status === "done") {
    return (
      <ConfirmCard
        title="Got it. We're listening."
        actions={
          <>
            <Link className="btn fill" href="/">
              Back to Home
            </Link>

            <a
              className="btn"
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener"
            >
              Follow us on Instagram
            </a>
          </>
        }
      >
        Your submission is with our A&amp;R team. If it&apos;s a fit,
        you&apos;ll hear from us within the confirmed review window. Either way,
        keep making records.
      </ConfirmCard>
    );
  }

  return (
    <form
      className="form-card"
      id="artistForm"
      ref={formRef}
      onSubmit={onSubmit}
    >
      <div className={styles["form-grid"]}>
        <Field
          label="Full name"
          name="fullName"
          placeholder="e.g. Ayesha Khan"
          autoComplete="name"
          required
        />

        <ArtistNameSearchField
          value={artistName}
          onValueChange={onArtistNameChange}
          onSelectArtist={onSelectSpotifyArtist}
        />

        <Field
          label="Email"
          name="email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          required
        />

        <Field
          label="Phone"
          name="phone"
          type="tel"
          placeholder="+92 300 1234567"
          autoComplete="tel"
          required
        />

        <Field
          label="City"
          name="city"
          placeholder="e.g. Lahore"
          autoComplete="address-level2"
          required
        />

        <GenreMultiSelectField
          label="Genre"
          name="genre"
          commonOptions={COMMON_GENRES}
          recommendedOptions={artistGenres}
          value={genres}
          onChange={onGenreChange}
          required
          invalid={genreError}
          error="Choose at least one genre."
        />

        <div className="field full">
          <label htmlFor="files">Upload files (optional)</label>

          <input
            id="files"
            name="files"
            type="file"
            accept="audio/mpeg,audio/wav"
            multiple
            aria-describedby="files-helper"
            onChange={(e) => checkFileSize(e.currentTarget)}
          />

          <span className="helper" id="files-helper">
            Supported formats: MP3 or WAV. Maximum size: {MAX_UPLOAD_LABEL} in
            total. Bigger file? Add a link under Other links instead.
          </span>

          <span className="error" id="files-error">
            These files add up to more than {MAX_UPLOAD_LABEL}. Remove some, or
            add a link under Other links instead.
          </span>
        </div>

        {/* Links are all optional: Instagram | YouTube, then Spotify | Other
            links. A link is only validated once one is typed in. */}
        <Field
          label="Instagram"
          name="instagram"
          type="url"
          placeholder="https://instagram.com/yourhandle"
          error={INVALID_LINK_MESSAGE}
        />

        <Field
          label="YouTube"
          name="youtube"
          type="url"
          placeholder="https://youtube.com/@yourchannel"
          error={INVALID_LINK_MESSAGE}
        />

        <Field
          label="Spotify"
          name="spotify"
          type="url"
          autoComplete="off"
          value={spotifyUrl}
          onChange={(e) => setSpotifyUrl(e.target.value)}
          helper="Filled in automatically when you pick a match above — edit or clear it any time."
          placeholder="https://open.spotify.com/artist/..."
          error={INVALID_LINK_MESSAGE}
        />

        <Field
          label="Other links"
          name="musicLink"
          type="url"
          helper="SoundCloud, Google Drive, a website — any other link to your music."
          placeholder="https://soundcloud.com/..."
          error={INVALID_LINK_MESSAGE}
        />

        <div className="field full">
          <label htmlFor="bio">
            Tell us about yourself
            <RequiredMark />
          </label>

          <textarea
            id="bio"
            name="bio"
            placeholder="A few lines about your sound, influences, and story."
            maxLength={BIO_MAX_LENGTH}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            aria-describedby="bio-count"
            required
          />

          <div className="flex gap-3">
            <span className="helper text-[#ff708f]!" aria-live="polite">
              {bio.length >= BIO_MAX_LENGTH ? BIO_TOO_LONG_MESSAGE : ""}
            </span>

            <span id="bio-count" className="helper ml-auto tabular-nums">
              {bio.length}/{BIO_MAX_LENGTH}
            </span>
          </div>

          <span className="error" id="bio-error">
            Tell us a little about yourself.
          </span>
        </div>

        <Field
          label="How did you hear about us?"
          name="heard"
          placeholder="e.g. Instagram, a friend, Google"
        />
      </div>

      <div className={styles["form-actions"]}>
        {submitError ? (
          <p
            role="alert"
            className="mr-auto self-center text-sm text-[#ff708f]"
          >
            {submitError}
          </p>
        ) : null}

        <button
          ref={submitRef}
          className="btn fill"
          type="submit"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? "Submitting…" : "Submit"}
        </button>
      </div>
    </form>
  );
}
