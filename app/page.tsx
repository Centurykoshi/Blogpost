"use client";

import { useEffect, useState, type FormEvent } from "react";

type Entry = { id: string; title: string; body: string; updated: string };
const key = "blogpost.entries.v1";
const date = new Intl.DateTimeFormat("en", { dateStyle: "medium" });

export default function Home() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [editing, setEditing] = useState<string | null>(null);
  const [removing, setRemoving] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const stored: unknown = JSON.parse(raw);
        if (!Array.isArray(stored) || !stored.every((item) =>
          item && typeof item.id === "string" && typeof item.title === "string" &&
          typeof item.body === "string" && typeof item.updated === "string" &&
          Number.isFinite(Date.parse(item.updated)))) throw new Error("Invalid journal");
        setEntries(stored);
      }
      setReady(true);
    } catch {
      setNotice("Your saved journal couldn’t be read. Nothing has been overwritten.");
    }
  }, []);

  function persist(next: Entry[], message: string) {
    try {
      localStorage.setItem(key, JSON.stringify(next));
      setEntries(next);
      setNotice(message);
      return true;
    } catch {
      setNotice("This browser couldn’t save the change. Your entry is still here; try again.");
      return false;
    }
  }

  function reset() {
    setTitle("");
    setBody("");
    setEditing(null);
  }

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready || !title.trim() || !body.trim()) return;
    const entry = { id: editing ?? crypto.randomUUID(), title: title.trim(), body: body.trim(), updated: new Date().toISOString() };
    if (persist([entry, ...entries.filter(({ id }) => id !== entry.id)], editing ? "Entry updated." : "Entry saved.")) reset();
  }

  return (
    <main className="min-h-screen bg-stone-100 px-5 py-12 text-stone-900 dark:bg-stone-950 dark:text-stone-100">
      <div className="mx-auto max-w-3xl">
        <header className="mb-9">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-800 dark:text-teal-300">Blogpost</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">Writing Journal</h1>
          <p className="mt-3 text-stone-600 dark:text-stone-400">Start an idea or return to a draft. Entries stay in this browser and are not published.</p>
        </header>
        <form onSubmit={save} className="rounded-2xl border border-stone-300 bg-white p-5 dark:border-stone-700 dark:bg-stone-900 sm:p-7">
          <h2 className="text-xl font-semibold">{editing ? "Edit entry" : "New entry"}</h2>
          <label htmlFor="entry-title" className="mt-5 block text-sm font-medium">Title</label>
          <input id="entry-title" className="mt-1 w-full rounded-lg border border-stone-400 px-3 py-2" value={title} placeholder="Give your idea a title" maxLength={120} onChange={(e) => setTitle(e.target.value)} required />
          <label htmlFor="entry-body" className="mt-4 block text-sm font-medium">Entry</label>
          <textarea id="entry-body" className="mt-1 min-h-32 w-full rounded-lg border border-stone-400 px-3 py-2" value={body} placeholder="What do you want to write about?" maxLength={20000} onChange={(e) => setBody(e.target.value)} required />
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button className="rounded-lg bg-teal-800 px-4 py-2 font-medium text-white disabled:opacity-50" disabled={!ready || !title.trim() || !body.trim()}>{editing ? "Save changes" : "Save entry"}</button>
            {editing && <button type="button" onClick={reset} className="rounded-lg px-3 py-2 underline">Cancel edit</button>}
          </div>
          <p role="status" className="mt-2 min-h-5 text-sm text-stone-700 dark:text-stone-300">{notice}</p>
        </form>
        <section aria-labelledby="entries-heading" className="mt-10">
          <h2 id="entries-heading" className="text-2xl font-semibold">Saved entries</h2>
          {ready && !entries.length && <p className="mt-3 rounded-xl border border-dashed border-stone-400 p-5 text-stone-600 dark:text-stone-400">Nothing saved yet. Write your first entry above.</p>}
          <div className="mt-4 grid gap-4">
            {entries.map((entry) => (
              <article key={entry.id} className="rounded-xl border border-stone-300 bg-white p-5 dark:border-stone-700 dark:bg-stone-900">
                <h3 className="break-words text-xl font-semibold">{entry.title}</h3>
                <time dateTime={entry.updated} className="text-sm text-stone-600 dark:text-stone-400">{date.format(new Date(entry.updated))}</time>
                <p className="mt-3 whitespace-pre-wrap break-words">{entry.body}</p>
                <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
                  <button onClick={() => { setEditing(entry.id); setRemoving(null); setTitle(entry.title); setBody(entry.body); document.getElementById("entry-title")?.focus(); }} className="underline" aria-label={"Edit " + entry.title}>Edit</button>
                  {removing === entry.id ? (
                    <>
                      <span>Delete this entry?</span>
                      <button onClick={() => { if (persist(entries.filter(({ id }) => id !== entry.id), "Entry deleted.")) { if (editing === entry.id) reset(); setRemoving(null); } }} className="font-semibold text-red-800 underline dark:text-red-300">Confirm delete</button>
                      <button onClick={() => setRemoving(null)} className="underline">Keep entry</button>
                    </>
                  ) : <button onClick={() => setRemoving(entry.id)} className="text-red-800 underline dark:text-red-300" aria-label={"Delete " + entry.title}>Delete</button>}
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
