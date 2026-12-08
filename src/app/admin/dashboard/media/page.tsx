// "use client";
// import { useCallback, useEffect, useRef, useState } from "react";

// const API = "/api/admin/images";

// const PAGES: Record<string, { label: string; slots: { key: string; label: string }[] }> = {
//  home: {
//   label: "Home",
//   slots: [
//     { key: "hero", label: "Hero background" },
//     { key: "essence", label: "Essence section image" },
//     { key: "amrit-snan", label: "Experience: Amrit Snan" },
//     { key: "ganga-aarti", label: "Experience: Ganga Aarti" },
//     { key: "kalpvas", label: "Experience: Kalpvas" },
//   ],
// },
//   about: {
//     label: "About",
//     slots: [
//       { key: "hero", label: "Hero background" },
//       { key: "intro", label: "Intro image (Ramkund)" },
//       { key: "godavari", label: "Why Nashik image (Godavari)" },
//       { key: "saints", label: "Saints & Akharas image" },
//       { key: "place-ramkund", label: "Explore: Ramkund" },
//       { key: "place-kalaram", label: "Explore: Kalaram Temple" },
//       { key: "place-trimbakeshwar", label: "Explore: Trimbakeshwar" },
//       { key: "place-pandavleni", label: "Explore: Pandavleni Caves" },
//     ],
//   },
//   events: {
//     label: "Events",
//     slots: [
//       { key: "hero", label: "Hero background" },
//       { key: "gathering", label: "Simhastha Mahakumbh big image" },
//       { key: "ramkund", label: "Nashik – Ramkund" },
//       { key: "kushavarta", label: "Trimbakeshwar – Kushavarta" },
//     ],
//   },
//   gallery: {
//     label: "Gallery",
//     slots: [{ key: "logo", label: "Logo" }],
//   },
// };

// type Img = {
//   _id: string;
//   title: string;
//   imageUrl: string;
//   altText?: string;
//   page: string;
//   slot: string;
//   section?: string;
// };
// type Target = { page: string; slot: string; label: string };

// export default function MediaPage() {
//   const [tab, setTab] = useState("home");
//   const [images, setImages] = useState<Img[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [busy, setBusy] = useState("");
//   const [error, setError] = useState("");
//   const [open, setOpen] = useState<{ img: Img; target: Target } | null>(null);

//   const fileRef = useRef<HTMLInputElement>(null);
//   const targetRef = useRef<Target | null>(null);

//   const load = useCallback(async () => {
//     try {
//       const res = await fetch(API, { cache: "no-store" });
//       const j = await res.json();
//       setImages(j.data || []);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     load();
//   }, [load]);

//   const find = (page: string, slot: string) =>
//     images.find((i) => i.page === page && i.slot === slot);
//   const unsorted = images.filter((i) => !i.slot || i.page === "unsorted");

//   // open the file picker for a slot
//   function pick(t: Target) {
//     targetRef.current = t;
//     setOpen(null);
//     fileRef.current?.click();
//   }

//   async function onFile(file?: File) {
//     const t = targetRef.current;
//     if (!file || !t) return;
//     setError("");
//     setBusy(`${t.page}-${t.slot}`);
//     try {
//       const body = new FormData();
//       body.append("image", file);
//       body.append("page", t.page);
//       body.append("slot", t.slot);
//       body.append("title", t.label);
//       const res = await fetch(API, { method: "POST", body });
//       const j = await res.json().catch(() => null);
//       if (!res.ok) throw new Error(j?.message || "Upload failed");
//       await load();
//     } catch (e) {
//       setError(e instanceof Error ? e.message : "Upload failed");
//     } finally {
//       setBusy("");
//     }
//   }

//   async function remove(img: Img) {
//     if (!window.confirm(`Delete "${img.title}" permanently?`)) return;
//     setOpen(null);
//     const res = await fetch(`${API}?id=${img._id}`, { method: "DELETE" });
//     if (!res.ok) setError("Failed to delete");
//     load();
//   }

//   async function move(img: Img, value: string) {
//     if (!value) return;
//     const [page, slot] = value.split("|");
//     const label = PAGES[page].slots.find((s) => s.key === slot)?.label;
//     setError("");
//     const res = await fetch(API, {
//       method: "PUT",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ id: img._id, page, slot, title: label }),
//     });
//     if (!res.ok) {
//       const j = await res.json().catch(() => null);
//       setError(j?.message || "Failed to move");
//     }
//     load();
//   }

//   const tabBtn = (active: boolean) =>
//     `rounded-md px-3 py-1.5 text-sm ${
//       active ? "bg-white font-semibold shadow-sm" : "text-neutral-500"
//     }`;

//   return (
//     <div className="p-6">
//       <h1 className="text-3xl font-semibold">Media Library</h1>
//       <p className="mt-1 text-neutral-500">Pick a page, then manage the image for each place on it.</p>

//       <input
//         ref={fileRef}
//         type="file"
//         hidden
//         accept="image/jpeg,image/png,image/webp,image/svg+xml"
//         onChange={(e) => {
//           onFile(e.target.files?.[0]);
//           e.target.value = "";
//         }}
//       />

//       {/* tabs */}
//       <div className="mt-6 inline-flex flex-wrap gap-1 rounded-lg bg-neutral-100 p-1">
//         {Object.entries(PAGES).map(([key, p]) => (
//           <button key={key} onClick={() => setTab(key)} className={tabBtn(tab === key)}>
//             {p.label} ({p.slots.filter((s) => find(key, s.key)).length}/{p.slots.length})
//           </button>
//         ))}
//         {unsorted.length > 0 && (
//           <button onClick={() => setTab("unsorted")} className={tabBtn(tab === "unsorted")}>
//             Unsorted ({unsorted.length})
//           </button>
//         )}
//       </div>

//       {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

//       <div className="mt-6 rounded-2xl border bg-white p-6">
//         {loading ? (
//           <p className="text-sm text-neutral-500">Loading…</p>
//         ) : tab === "unsorted" ? (
//           <>
//             <h2 className="font-semibold">Unsorted images</h2>
//             <p className="mb-4 text-sm text-neutral-500">
//               Use "Move to…" to put each image on the right page and spot.
//             </p>
//             <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
//               {unsorted.map((img) => (
//                 <div key={img._id} className="overflow-hidden rounded-xl border">
//                   {/* eslint-disable-next-line @next/next/no-img-element */}
//                   <img src={img.imageUrl} alt={img.title} className="aspect-[16/10] w-full object-cover" />
//                   <div className="space-y-2 p-3">
//                     <p className="font-medium">{img.title}</p>
//                     <select
//                       defaultValue=""
//                       onChange={(e) => move(img, e.target.value)}
//                       className="w-full rounded-md border px-2 py-1.5 text-sm"
//                     >
//                       <option value="">Move to…</option>
//                       {Object.entries(PAGES).map(([pk, p]) => (
//                         <optgroup key={pk} label={p.label}>
//                           {p.slots.map((s) => (
//                             <option key={s.key} value={`${pk}|${s.key}`} disabled={!!find(pk, s.key)}>
//                               {s.label}
//                               {find(pk, s.key) ? " (filled)" : ""}
//                             </option>
//                           ))}
//                         </optgroup>
//                       ))}
//                     </select>
//                     <button onClick={() => remove(img)} className="text-xs text-red-600 hover:underline">
//                       Delete
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </>
//         ) : (
//           <>
//             <h2 className="font-semibold">{PAGES[tab].label} page images</h2>
//             <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
//               {PAGES[tab].slots.map((s) => {
//                 const img = find(tab, s.key);
//                 const target: Target = { page: tab, slot: s.key, label: s.label };
//                 const working = busy === `${tab}-${s.key}`;
//                 return (
//                   <div key={s.key} className="overflow-hidden rounded-xl border">
//                     <button
//                       type="button"
//                       disabled={working}
//                       onClick={() => (img ? setOpen({ img, target }) : pick(target))}
//                       className="relative block aspect-[16/10] w-full bg-neutral-50"
//                     >
//                       {img ? (
//                         // eslint-disable-next-line @next/next/no-img-element
//                         <img src={img.imageUrl} alt={s.label} className="h-full w-full object-cover" />
//                       ) : (
//                         <span className="flex h-full items-center justify-center text-sm text-neutral-500">
//                           + Upload image
//                         </span>
//                       )}
//                       {working && (
//                         <span className="absolute inset-0 flex items-center justify-center bg-white/80 text-sm">
//                           Uploading…
//                         </span>
//                       )}
//                     </button>
//                     <div className="p-3">
//                       <p className="font-medium">{s.label}</p>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </>
//         )}
//       </div>

//       {/* Preview / Replace popup */}
//       {open && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
//           onClick={() => setOpen(null)}
//         >
//           <div
//             className="w-full max-w-3xl overflow-hidden rounded-2xl bg-white"
//             onClick={(e) => e.stopPropagation()}
//           >
//             {/* eslint-disable-next-line @next/next/no-img-element */}
//             <img src={open.img.imageUrl} alt={open.target.label} className="max-h-[70vh] w-full object-contain bg-neutral-100" />
//             <div className="flex items-center justify-between gap-3 p-4">
//               <p className="font-medium">{open.target.label}</p>
//               <div className="flex gap-2">
//                 <button
//                   onClick={() => pick(open.target)}
//                   className="rounded-md bg-black px-4 py-2 text-sm text-white"
//                 >
//                   Replace image
//                 </button>
//                 <button
//                   onClick={() => remove(open.img)}
//                   className="rounded-md border px-4 py-2 text-sm text-red-600"
//                 >
//                   Delete
//                 </button>
//                 <button onClick={() => setOpen(null)} className="rounded-md border px-4 py-2 text-sm">
//                   Close
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }




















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
  mediaType?: "image" | "video";
  mediaSource?: "upload" | "url";
};

type Target = { page: string; slot: string; label: string };

export default function MediaPage() {
  const [tab, setTab] = useState("home");
  const [images, setImages] = useState<Img[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");

  const [editor, setEditor] = useState<{
    target: Target;
    img?: Img;
  } | null>(null);

  const [preview, setPreview] = useState<Img | null>(null);
  const [mediaType, setMediaType] = useState<"image" | "video">("image");
  const [mediaSource, setMediaSource] = useState<"upload" | "url">("upload");
  const [mediaUrl, setMediaUrl] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);

  const fileRef = useRef<HTMLInputElement>(null);

  const load = useCallback(async () => {
    try {
      const res = await fetch(API, { cache: "no-store" });
      const j = await res.json();
      setImages(j.data || []);
    } catch {
      setError("Failed to load media");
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

  function openEditor(target: Target, img?: Img) {
    setError("");
    setFile(null);
    setMediaType(img?.mediaType || "image");
    setMediaSource("upload");
    setMediaUrl(img?.imageUrl || "");
    setEditor({ target, img });
  }

  function closeEditor() {
    setEditor(null);
    setFile(null);
    setMediaUrl("");
    if (fileRef.current) fileRef.current.value = "";
  }

  async function saveMedia(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!editor) return;

    setError("");

    if (mediaSource === "upload" && !file && !editor.img) {
      setError("Please select a file to upload.");
      return;
    }

    if (mediaSource === "url") {
      if (!mediaUrl.trim()) {
        setError("Please enter a media URL.");
        return;
      }

      try {
        const parsed = new URL(mediaUrl.trim());
        if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
          throw new Error();
        }
      } catch {
        setError("Please enter a valid HTTP or HTTPS URL.");
        return;
      }
    }

    const { target, img } = editor;
    setSaving(true);
    setBusy(`${target.page}-${target.slot}`);

    try {
      const body = new FormData();

      body.append("page", target.page);
      body.append("slot", target.slot);
      body.append("title", target.label);
      body.append("mediaType", mediaType);
      body.append("mediaSource", mediaSource);

      if (mediaSource === "upload") {
        if (file) body.append("media", file);
        else if (img) {
          // Keep the existing URL if the user edits without selecting a new file.
          body.append("mediaUrl", img.imageUrl);
          body.append("mediaSource", "url");
        }
      } else {
        body.append("mediaUrl", mediaUrl.trim());
      }

      const res = await fetch(API, {
        method: "POST",
        body,
      });

      const j = await res.json().catch(() => null);

      if (!res.ok) {
        throw new Error(j?.message || "Failed to save media");
      }

      closeEditor();
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to save media");
    } finally {
      setSaving(false);
      setBusy("");
    }
  }

  async function remove(img: Img) {
    if (!window.confirm(`Delete "${img.title}" permanently?`)) return;

    setError("");
    setPreview(null);

    try {
      const res = await fetch(`${API}?id=${img._id}`, {
        method: "DELETE",
      });

      const j = await res.json().catch(() => null);

      if (!res.ok) throw new Error(j?.message || "Failed to delete");

      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to delete");
    }
  }

  async function move(img: Img, value: string) {
    if (!value) return;

    const [page, slot] = value.split("|");
    const label = PAGES[page].slots.find((s) => s.key === slot)?.label;

    setError("");

    try {
      const res = await fetch(API, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: img._id, page, slot, title: label }),
      });

      const j = await res.json().catch(() => null);

      if (!res.ok) throw new Error(j?.message || "Failed to move");

      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to move");
    }
  }

  const tabBtn = (active: boolean) =>
    `rounded-md px-3 py-1.5 text-sm ${
      active ? "bg-white font-semibold shadow-sm" : "text-neutral-500"
    }`;

  function MediaPreview({ item, className = "" }: { item: Img; className?: string }) {
    if (item.mediaType === "video") {
      return (
        <video
          src={item.imageUrl}
          controls
          playsInline
          className={className}
        />
      );
    }

    // eslint-disable-next-line @next/next/no-img-element
    return (
      <img
        src={item.imageUrl}
        alt={item.altText || item.title}
        className={className}
      />
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-semibold">Media Library</h1>
      <p className="mt-1 text-neutral-500">
        Manage images and videos for every page of your website.
      </p>

      {/* Tabs */}
      <div className="mt-6 inline-flex flex-wrap gap-1 rounded-lg bg-neutral-100 p-1">
        {Object.entries(PAGES).map(([key, p]) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={tabBtn(tab === key)}
          >
            {p.label} ({p.slots.filter((s) => find(key, s.key)).length}/{p.slots.length})
          </button>
        ))}

        {unsorted.length > 0 && (
          <button
            onClick={() => setTab("unsorted")}
            className={tabBtn(tab === "unsorted")}
          >
            Unsorted ({unsorted.length})
          </button>
        )}
      </div>

      {error && (
        <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </p>
      )}

      <div className="mt-6 rounded-2xl border bg-white p-6">
        {loading ? (
          <p className="text-sm text-neutral-500">Loading…</p>
        ) : tab === "unsorted" ? (
          <>
            <h2 className="font-semibold">Unsorted media</h2>
            <p className="mb-4 text-sm text-neutral-500">
              Move each item to the correct page and slot.
            </p>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {unsorted.map((img) => (
                <div key={img._id} className="overflow-hidden rounded-xl border">
                  <button
                    type="button"
                    onClick={() => setPreview(img)}
                    className="block w-full bg-neutral-100"
                  >
                    <MediaPreview
                      item={img}
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </button>

                  <div className="space-y-3 p-3">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-medium">{img.title}</p>
                      <span className="rounded bg-neutral-100 px-2 py-1 text-[10px] uppercase text-neutral-500">
                        {img.mediaType || "image"}
                      </span>
                    </div>

                    <select
                      defaultValue=""
                      onChange={(e) => move(img, e.target.value)}
                      className="w-full rounded-md border px-2 py-1.5 text-sm"
                    >
                      <option value="">Move to…</option>
                      {Object.entries(PAGES).map(([pk, p]) => (
                        <optgroup key={pk} label={p.label}>
                          {p.slots.map((s) => (
                            <option
                              key={s.key}
                              value={`${pk}|${s.key}`}
                              disabled={!!find(pk, s.key)}
                            >
                              {s.label}
                              {find(pk, s.key) ? " (filled)" : ""}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() =>
                          openEditor(
                            { page: img.page, slot: img.slot, label: img.title },
                            img
                          )
                        }
                        className="text-xs font-medium text-blue-600 hover:underline"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => remove(img)}
                        className="text-xs font-medium text-red-600 hover:underline"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            <h2 className="mb-5 font-semibold">{PAGES[tab].label} page media</h2>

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
                      onClick={() => img && setPreview(img)}
                      className="relative block aspect-[16/10] w-full bg-neutral-50"
                    >
                      {img ? (
                        <MediaPreview
                          item={img}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span className="flex h-full items-center justify-center text-sm text-neutral-500">
                          No media added
                        </span>
                      )}

                      {working && (
                        <span className="absolute inset-0 flex items-center justify-center bg-white/80 text-sm">
                          Saving…
                        </span>
                      )}
                    </button>

                    <div className="flex items-center justify-between gap-2 p-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">{s.label}</p>
                        {img && (
                          <p className="mt-1 text-[10px] uppercase text-neutral-400">
                            {img.mediaType || "image"}
                          </p>
                        )}
                      </div>

                      <div className="flex shrink-0 items-center gap-3">
                        {img ? (
                          <>
                            <button
                              onClick={() => openEditor(target, img)}
                              className="text-xs font-medium text-blue-600 hover:underline"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => remove(img)}
                              className="text-xs font-medium text-red-600 hover:underline"
                            >
                              Delete
                            </button>
                          </>
                        ) : (
                          <button
                            onClick={() => openEditor(target)}
                            className="text-xs font-semibold text-[#a94f2d] hover:underline"
                          >
                            + Add
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Add / Edit Media Modal */}
      {editor && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-black/60 p-4">
          <form
            onSubmit={saveMedia}
            className="my-auto w-full max-w-lg space-y-5 rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold">
                  {editor.img ? "Edit Media" : "Add Media"}
                </h2>
                <p className="mt-1 text-sm text-neutral-500">
                  {editor.target.label}
                </p>
              </div>
              <button
                type="button"
                onClick={closeEditor}
                className="rounded-md border px-3 py-1.5 text-sm"
              >
                Close
              </button>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">Media type</label>
              <div className="grid grid-cols-2 gap-2">
                {(["image", "video"] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => {
                      setMediaType(type);
                      setFile(null);
                      if (fileRef.current) fileRef.current.value = "";
                    }}
                    className={`rounded-lg border px-4 py-3 text-sm font-medium capitalize ${
                      mediaType === type
                        ? "border-[#a94f2d] bg-[#a94f2d]/10 text-[#a94f2d]"
                        : "border-neutral-200"
                    }`}
                  >
                    {type === "image" ? "Image" : "Video"}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">Media source</label>
              <div className="grid grid-cols-2 gap-2">
                {(["upload", "url"] as const).map((source) => (
                  <button
                    key={source}
                    type="button"
                    onClick={() => setMediaSource(source)}
                    className={`rounded-lg border px-4 py-3 text-sm font-medium ${
                      mediaSource === source
                        ? "border-[#a94f2d] bg-[#a94f2d]/10 text-[#a94f2d]"
                        : "border-neutral-200"
                    }`}
                  >
                    {source === "upload" ? "Upload File" : "Paste URL"}
                  </button>
                ))}
              </div>
            </div>

            {mediaSource === "upload" ? (
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Select {mediaType}
                </label>
                <input
                  ref={fileRef}
                  type="file"
                  accept={
                    mediaType === "image"
                      ? "image/jpeg,image/png,image/webp,image/svg+xml"
                      : "video/mp4,video/webm,video/quicktime"
                  }
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                  className="w-full rounded-lg border p-3 text-sm"
                />
                <p className="mt-1 text-xs text-neutral-400">
                  {mediaType === "image"
                    ? "JPG, PNG, WEBP or SVG. Maximum 4 MB."
                    : "MP4, WEBM or MOV. Maximum 50 MB."}
                </p>
                {editor.img && !file && (
                  <p className="mt-2 text-xs text-neutral-500">
                    Leave this empty to keep the current media URL.
                  </p>
                )}
              </div>
            ) : (
              <div>
                <label className="mb-2 block text-sm font-medium">
                  {mediaType === "image" ? "Image URL" : "Video URL"}
                </label>
                <input
                  type="url"
                  value={mediaUrl}
                  onChange={(e) => setMediaUrl(e.target.value)}
                  placeholder={
                    mediaType === "image"
                      ? "https://example.com/image.jpg"
                      : "https://example.com/video.mp4"
                  }
                  className="w-full rounded-lg border px-3 py-3 text-sm outline-none focus:border-[#a94f2d]"
                  required
                />
                <p className="mt-1 text-xs text-neutral-400">
                  Use a direct media URL. Video URLs should point to a playable MP4 or WEBM file.
                </p>
              </div>
            )}

            {/* Preview before saving */}
            {(file || (mediaSource === "url" && mediaUrl.trim())) && (
              <div>
                <p className="mb-2 text-sm font-medium">Preview</p>
                <div className="overflow-hidden rounded-lg border bg-neutral-100">
                  {mediaType === "video" ? (
                    <video
                      key={file ? file.name : mediaUrl}
                      src={file ? URL.createObjectURL(file) : mediaUrl}
                      controls
                      playsInline
                      className="max-h-64 w-full object-contain"
                    />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={file ? URL.createObjectURL(file) : mediaUrl}
                      alt="Media preview"
                      className="max-h-64 w-full object-contain"
                    />
                  )}
                </div>
              </div>
            )}

            {error && <p className="text-sm text-red-600">{error}</p>}

            <div className="flex justify-end gap-3 border-t pt-4">
              <button
                type="button"
                onClick={closeEditor}
                className="rounded-lg border px-4 py-2 text-sm"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-lg bg-[#a94f2d] px-5 py-2 text-sm font-semibold text-white hover:bg-[#873b25] disabled:opacity-60"
              >
                {saving ? "Saving…" : editor.img ? "Save Changes" : "Add Media"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Full media preview */}
      {preview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setPreview(null)}
        >
          <div
            className="w-full max-w-4xl overflow-hidden rounded-xl bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 p-4">
              <p className="truncate text-sm font-semibold">{preview.title}</p>
              <button
                onClick={() => setPreview(null)}
                className="rounded-md border px-3 py-1.5 text-sm"
              >
                Close
              </button>
            </div>

            <div className="max-h-[70vh] bg-neutral-100">
              <MediaPreview
                item={preview}
                className="max-h-[70vh] w-full object-contain"
              />
            </div>

            <div className="flex justify-end gap-3 p-4">
              <button
                onClick={() => {
                  setPreview(null);
                  openEditor(
                    {
                      page: preview.page,
                      slot: preview.slot,
                      label: preview.title,
                    },
                    preview
                  );
                }}
                className="text-sm font-medium text-blue-600 hover:underline"
              >
                Edit
              </button>
              <button
                onClick={() => remove(preview)}
                className="text-sm font-medium text-red-600 hover:underline"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
