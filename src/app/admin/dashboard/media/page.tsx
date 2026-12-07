"use client";
import { useCallback, useEffect, useRef, useState } from "react";

const API = "/api/admin/images";

const PAGES: Record<string, { label: string; slots: { key: string; label: string }[] }> = {
 home: {
  label: "Home",
  slots: [
    { key: "hero", label: "Hero background" },
    { key: "essence", label: "Essence section image" },
    { key: "amrit-snan", label: "Experience: Amrit Snan" },
    { key: "ganga-aarti", label: "Experience: Ganga Aarti" },
    { key: "kalpvas", label: "Experience: Kalpvas" },
  ],
},
  about: {
    label: "About",
    slots: [
      { key: "hero", label: "Hero background" },
      { key: "intro", label: "Intro image (Ramkund)" },
      { key: "godavari", label: "Why Nashik image (Godavari)" },
      { key: "saints", label: "Saints & Akharas image" },
      { key: "place-ramkund", label: "Explore: Ramkund" },
      { key: "place-kalaram", label: "Explore: Kalaram Temple" },
      { key: "place-trimbakeshwar", label: "Explore: Trimbakeshwar" },
      { key: "place-pandavleni", label: "Explore: Pandavleni Caves" },
    ],
  },
  events: {
    label: "Events",
    slots: [
      { key: "hero", label: "Hero background" },
      { key: "gathering", label: "Simhastha Mahakumbh big image" },
      { key: "ramkund", label: "Nashik – Ramkund" },
      { key: "kushavarta", label: "Trimbakeshwar – Kushavarta" },
    ],
  },
  gallery: {
    label: "Gallery",
    slots: [{ key: "logo", label: "Logo" }],
  },
};

type Img = {
  _id: string;
  title: string;
  imageUrl: string;
  altText?: string;
  page: string;
  slot: string;
  section?: string;
};
type Target = { page: string; slot: string; label: string };

export default function MediaPage() {
  const [tab, setTab] = useState("home");
  const [images, setImages] = useState<Img[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [open, setOpen] = useState<{ img: Img; target: Target } | null>(null);

  const fileRef = useRef<HTMLInputElement>(null);
  const targetRef = useRef<Target | null>(null);

  const load = useCallback(async () => {
    try {
      const res = await fetch(API, { cache: "no-store" });
      const j = await res.json();
      setImages(j.data || []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const find = (page: string, slot: string) =>
    images.find((i) => i.page === page && i.slot === slot);
  const unsorted = images.filter((i) => !i.slot || i.page === "unsorted");

  // open the file picker for a slot
  function pick(t: Target) {
    targetRef.current = t;
    setOpen(null);
    fileRef.current?.click();
  }

  async function onFile(file?: File) {
    const t = targetRef.current;
    if (!file || !t) return;
    setError("");
    setBusy(`${t.page}-${t.slot}`);
    try {
      const body = new FormData();
      body.append("image", file);
      body.append("page", t.page);
      body.append("slot", t.slot);
      body.append("title", t.label);
      const res = await fetch(API, { method: "POST", body });
      const j = await res.json().catch(() => null);
      if (!res.ok) throw new Error(j?.message || "Upload failed");
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setBusy("");
    }
  }

  async function remove(img: Img) {
    if (!window.confirm(`Delete "${img.title}" permanently?`)) return;
    setOpen(null);
    const res = await fetch(`${API}?id=${img._id}`, { method: "DELETE" });
    if (!res.ok) setError("Failed to delete");
    load();
  }

  async function move(img: Img, value: string) {
    if (!value) return;
    const [page, slot] = value.split("|");
    const label = PAGES[page].slots.find((s) => s.key === slot)?.label;
    setError("");
    const res = await fetch(API, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: img._id, page, slot, title: label }),
    });
    if (!res.ok) {
      const j = await res.json().catch(() => null);
      setError(j?.message || "Failed to move");
    }
    load();
  }

  const tabBtn = (active: boolean) =>
    `rounded-md px-3 py-1.5 text-sm ${
      active ? "bg-white font-semibold shadow-sm" : "text-neutral-500"
    }`;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-semibold">Media Library</h1>
      <p className="mt-1 text-neutral-500">Pick a page, then manage the image for each place on it.</p>

      <input
        ref={fileRef}
        type="file"
        hidden
        accept="image/jpeg,image/png,image/webp,image/svg+xml"
        onChange={(e) => {
          onFile(e.target.files?.[0]);
          e.target.value = "";
        }}
      />

      {/* tabs */}
      <div className="mt-6 inline-flex flex-wrap gap-1 rounded-lg bg-neutral-100 p-1">
        {Object.entries(PAGES).map(([key, p]) => (
          <button key={key} onClick={() => setTab(key)} className={tabBtn(tab === key)}>
            {p.label} ({p.slots.filter((s) => find(key, s.key)).length}/{p.slots.length})
          </button>
        ))}
        {unsorted.length > 0 && (
          <button onClick={() => setTab("unsorted")} className={tabBtn(tab === "unsorted")}>
            Unsorted ({unsorted.length})
          </button>
        )}
      </div>

      {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

      <div className="mt-6 rounded-2xl border bg-white p-6">
        {loading ? (
          <p className="text-sm text-neutral-500">Loading…</p>
        ) : tab === "unsorted" ? (
          <>
            <h2 className="font-semibold">Unsorted images</h2>
            <p className="mb-4 text-sm text-neutral-500">
              Use "Move to…" to put each image on the right page and spot.
            </p>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {unsorted.map((img) => (
                <div key={img._id} className="overflow-hidden rounded-xl border">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img.imageUrl} alt={img.title} className="aspect-[16/10] w-full object-cover" />
                  <div className="space-y-2 p-3">
                    <p className="font-medium">{img.title}</p>
                    <select
                      defaultValue=""
                      onChange={(e) => move(img, e.target.value)}
                      className="w-full rounded-md border px-2 py-1.5 text-sm"
                    >
                      <option value="">Move to…</option>
                      {Object.entries(PAGES).map(([pk, p]) => (
                        <optgroup key={pk} label={p.label}>
                          {p.slots.map((s) => (
                            <option key={s.key} value={`${pk}|${s.key}`} disabled={!!find(pk, s.key)}>
                              {s.label}
                              {find(pk, s.key) ? " (filled)" : ""}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                    <button onClick={() => remove(img)} className="text-xs text-red-600 hover:underline">
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            <h2 className="font-semibold">{PAGES[tab].label} page images</h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PAGES[tab].slots.map((s) => {
                const img = find(tab, s.key);
                const target: Target = { page: tab, slot: s.key, label: s.label };
                const working = busy === `${tab}-${s.key}`;
                return (
                  <div key={s.key} className="overflow-hidden rounded-xl border">
                    <button
                      type="button"
                      disabled={working}
                      onClick={() => (img ? setOpen({ img, target }) : pick(target))}
                      className="relative block aspect-[16/10] w-full bg-neutral-50"
                    >
                      {img ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={img.imageUrl} alt={s.label} className="h-full w-full object-cover" />
                      ) : (
                        <span className="flex h-full items-center justify-center text-sm text-neutral-500">
                          + Upload image
                        </span>
                      )}
                      {working && (
                        <span className="absolute inset-0 flex items-center justify-center bg-white/80 text-sm">
                          Uploading…
                        </span>
                      )}
                    </button>
                    <div className="p-3">
                      <p className="font-medium">{s.label}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Preview / Replace popup */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setOpen(null)}
        >
          <div
            className="w-full max-w-3xl overflow-hidden rounded-2xl bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={open.img.imageUrl} alt={open.target.label} className="max-h-[70vh] w-full object-contain bg-neutral-100" />
            <div className="flex items-center justify-between gap-3 p-4">
              <p className="font-medium">{open.target.label}</p>
              <div className="flex gap-2">
                <button
                  onClick={() => pick(open.target)}
                  className="rounded-md bg-black px-4 py-2 text-sm text-white"
                >
                  Replace image
                </button>
                <button
                  onClick={() => remove(open.img)}
                  className="rounded-md border px-4 py-2 text-sm text-red-600"
                >
                  Delete
                </button>
                <button onClick={() => setOpen(null)} className="rounded-md border px-4 py-2 text-sm">
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}