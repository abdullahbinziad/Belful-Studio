"use client";
import { useState, useEffect } from "react";
import type { Content } from "@/cms/store";
import { workCategories } from "@/content/work";
type Section = keyof Content;
type Snapshot = { body: Content; revision: number; saved: string };
const names = {
  hero: "Homepage",
  work: "Portfolio",
  services: "Services",
  packages: "Packages",
  clients: "Clients",
  team: "Team",
};
const templates = {
  hero: {
    eyebrow: "",
    title: "",
    accent: "",
    ending: "",
    description: "",
    image: "",
    alt: "",
  },
  clients: { name: "", label: "", website: "", logo: "" },
  team: { name: "", designation: "", image: "", imagePosition: "50% 40%" },
  work: {
    title: "",
    category: "TVC",
    client: "",
    year: "",
    youtubeId: "",
    videoUrl: "",
    cover: "",
    tone: "#153c4c",
  },
  packages: {
    name: "",
    concern: "studio",
    price: null,
    unit: "",
    blurb: "",
    features: [],
    featured: false,
  },
  services: {
    name: "",
    slug: "",
    concern: "studio",
    short: "",
    tagline: "",
    summary: "",
    intro: [],
    deliverables: [],
    idealFor: [],
    faqs: [],
    keyword: "",
    metaTitle: "",
    metaDescription: "",
  },
};
async function api(action: string, data?: unknown) {
  const res = await fetch("/api/studio?action=" + action, {
    method: "POST",
    headers: { "x-studio": "1" },
    body: data instanceof File ? data : JSON.stringify(data),
  });
  const json = await res.json();
  if (!res.ok) throw Error(json.error);
  return json;
}
type Row = Record<string, unknown>;
const title = (r: Row) => String(r.name || r.title || "Untitled");
const labels: Record<string, string> = {
  youtubeId: "YouTube ID · 11 characters",
  videoUrl: "Video URL · HTTPS",
  price: "Price in BDT · blank for custom quote",
  slug: "Service URL slug",
  alt: "Image description",
  imagePosition: "Image position",
  metaTitle: "SEO title",
  metaDescription: "SEO description",
  idealFor: "Ideal for",
};
export default function Dashboard() {
  const [live, setLive] = useState<Snapshot>();
  const [draft, setDraft] = useState<Content>();
  const [section, select] = useState<Section>("clients");
  const [index, edit] = useState<number | null>(null);
  const [search, filter] = useState("");
  const [busy, wait] = useState(false);
  const [message, notice] = useState("");
  const dirty = !!draft && JSON.stringify(draft) !== JSON.stringify(live?.body);
  function load(s: Snapshot) {
    setLive(s);
    setDraft(s.body);
    edit(null);
  }
  useEffect(() => {
    let active = true;
    api("load")
      .then((s) => {
        if (active) load(s);
      })
      .catch((e) => {
        if (active) notice(e.message);
      });
    return () => {
      active = false;
    };
  }, []);
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = true;
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);
  async function run(fn: () => Promise<void>) {
    wait(true);
    notice("");
    try {
      await fn();
    } catch (e) {
      notice(String((e as Error).message));
    } finally {
      wait(false);
    }
  }
  if (!live || !draft)
    return (
      <div className="gate">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            run(async () =>
              load(
                await api("login", {
                  username: data.get("username"),
                  password: data.get("key"),
                }),
              ),
            );
          }}
        >
          <small>RENOUN / ADMIN</small>
          <h1>Studio desk</h1>
          <label>
            Username
            <input
              name="username"
              defaultValue="admin"
              autoComplete="username"
              required
            />
          </label>
          <label>
            Password
            <input
              name="key"
              type="password"
              autoComplete="current-password"
              required
            />
          </label>
          <button className="primary" disabled={busy}>
            Sign in →
          </button>
          <p role="status">{message}</p>
        </form>
      </div>
    );
  const rows: Row[] = draft[section];
  const row = index === null ? null : rows[index];
  function update(list: Row[]) {
    setDraft((prev) => prev && { ...prev, [section]: list });
    notice("");
  }
  function field(k: string, value: unknown) {
    update(rows.map((r, i) => (i === index ? { ...r, [k]: value } : r)));
  }
  function move(i: number, by: number) {
    const list = rows.slice();
    list.splice(i + by, 0, ...list.splice(i, 1));
    update(list);
  }
  function open(i: number | null) {
    edit(i);
    document.querySelector(".desk")?.scrollTo(0, 0);
  }
  return (
    <fieldset disabled={busy}>
      <div className="bar">
        <strong>
          Renoun <em>Studio</em>
        </strong>
        <a href="/" target="_blank" rel="noreferrer">
          View site ↗
        </a>
        <button
          onClick={() => {
            if (!dirty || confirm("Discard edits and sign out?"))
              run(async () => {
                await api("logout");
                setLive(undefined);
                setDraft(undefined);
              });
          }}
        >
          Sign out
        </button>
      </div>
      <div className="shell">
        <nav>
          {(Object.keys(names) as Section[]).map((k) => (
            <button
              key={k}
              aria-pressed={k === section}
              onClick={() => {
                select(k);
                filter("");
                open(null);
              }}
            >
              {names[k]} <span>{draft[k].length}</span>
            </button>
          ))}
        </nav>
        <div className="panel">
          <small>CONTENT / {names[section].toUpperCase()}</small>
          <div className="line">
            <h1>{row ? "Edit entry" : names[section]}</h1>
            {row ? (
              <button onClick={() => open(null)}>← List</button>
            ) : (
              section !== "hero" && (
                <button
                  className="primary"
                  onClick={() => {
                    filter("");
                    update([
                      ...rows,
                      {
                        ...templates[section],
                        ...(["team", "clients"].includes(section)
                          ? { id: crypto.randomUUID() }
                          : {}),
                      },
                    ]);
                    open(rows.length);
                  }}
                >
                  ＋ Add
                </button>
              )
            )}
          </div>
          {!row ? (
            <>
              <input
                type="search"
                aria-label="Search entries"
                placeholder={"Search " + names[section].toLowerCase()}
                value={search}
                onChange={(e) => filter(e.target.value)}
              />
              {!rows.some((r) =>
                title(r).toLowerCase().includes(search.toLowerCase()),
              ) && <p>No entries found.</p>}
              {rows.map(
                (r, i) =>
                  title(r).toLowerCase().includes(search.toLowerCase()) && (
                    <div className="entry" key={i}>
                      <button className="record" onClick={() => open(i)}>
                        {r.image || r.logo || r.cover ? (
                          <Preview src={String(r.image || r.logo || r.cover)} />
                        ) : (
                          <span>{String(i + 1).padStart(2, "0")}</span>
                        )}
                        <div>
                          {title(r)}
                          <p>
                            {String(
                              r.label ||
                                r.designation ||
                                r.category ||
                                r.concern ||
                                r.accent ||
                                "",
                            )}
                          </p>
                        </div>
                      </button>
                      {rows.length > 1 && (
                        <>
                          <button
                            disabled={!i}
                            aria-label="Move up"
                            onClick={() => move(i, -1)}
                          >
                            ↑
                          </button>
                          <button
                            disabled={i === rows.length - 1}
                            aria-label="Move down"
                            onClick={() => move(i, 1)}
                          >
                            ↓
                          </button>
                        </>
                      )}
                      <button onClick={() => open(i)}>Edit</button>
                    </div>
                  ),
              )}
            </>
          ) : (
            <div className="fields">
              {Object.keys(templates[section]).map((k) => {
                const value = row[k],
                  v = String(value ?? ""),
                  choices =
                    k === "category"
                      ? workCategories
                      : k === "concern"
                        ? ["studio", "wedding"]
                        : null;
                if (k === "faqs") {
                  const pairs = value as { q: string; a: string }[];
                  return (
                    <div key={k}>
                      FAQs
                      {pairs.map((pair, i) => (
                        <div key={i}>
                          {(["q", "a"] as const).map((key) => (
                            <textarea
                              key={key}
                              aria-label={key === "q" ? "Question" : "Answer"}
                              placeholder={key === "q" ? "Question" : "Answer"}
                              value={pair[key]}
                              onChange={(e) =>
                                field(
                                  k,
                                  pairs.map((p, j) =>
                                    i === j
                                      ? { ...p, [key]: e.target.value }
                                      : p,
                                  ),
                                )
                              }
                            />
                          ))}
                          <button
                            onClick={() =>
                              field(
                                k,
                                pairs.filter((_, j) => j !== i),
                              )
                            }
                          >
                            Remove FAQ
                          </button>
                        </div>
                      ))}{" "}
                      <button
                        onClick={() => field(k, [...pairs, { q: "", a: "" }])}
                      >
                        ＋ FAQ
                      </button>
                    </div>
                  );
                }
                return (
                  <label key={k}>
                    {labels[k] || k[0].toUpperCase() + k.slice(1)}
                    {["image", "cover", "logo"].includes(k) ? (
                      <>
                        {v && <Preview src={v} />}
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file)
                              run(async () => {
                                if (file.size > 3000000)
                                  throw Error("Maximum 3 MB");
                                field(k, (await api("upload", file)).url);
                              });
                          }}
                        />
                        <input
                          aria-label="Local image path"
                          value={v}
                          onChange={(e) => field(k, e.target.value)}
                        />
                      </>
                    ) : choices ? (
                      <select
                        disabled={section === "services"}
                        value={v}
                        onChange={(e) => field(k, e.target.value)}
                      >
                        {choices.map((c) => (
                          <option key={c}>{c}</option>
                        ))}
                      </select>
                    ) : k === "featured" ? (
                      <input
                        type="checkbox"
                        checked={!!value}
                        onChange={(e) => field(k, e.target.checked)}
                      />
                    ) : Array.isArray(value) ? (
                      <>
                        {" "}
                        · one per line
                        <textarea
                          rows={5}
                          value={value.join("\n")}
                          onChange={(e) =>
                            field(
                              k,
                              e.target.value ? e.target.value.split("\n") : [],
                            )
                          }
                        />
                      </>
                    ) : [
                        "description",
                        "summary",
                        "blurb",
                        "metaDescription",
                        "tagline",
                      ].includes(k) ? (
                      <textarea
                        rows={4}
                        value={v}
                        onChange={(e) => field(k, e.target.value)}
                      />
                    ) : (
                      <input
                        disabled={k === "slug" && row.concern === "wedding"}
                        type={
                          k === "price"
                            ? "number"
                            : k === "tone"
                              ? "color"
                              : "text"
                        }
                        value={v}
                        onChange={(e) =>
                          field(
                            k,
                            k === "price"
                              ? e.target.value === ""
                                ? null
                                : Number(e.target.value)
                              : e.target.value,
                          )
                        }
                      />
                    )}
                  </label>
                );
              })}
              <div className="line">
                {section !== "hero" &&
                  row.slug !== "wedding-cinematography" && (
                    <button
                      className="remove"
                      onClick={() => {
                        if (confirm("Remove " + title(row) + " from draft?")) {
                          update(rows.filter((_, i) => i !== index));
                          open(null);
                        }
                      }}
                    >
                      Delete
                    </button>
                  )}
                <button onClick={() => open(null)}>Done ✓</button>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="publish">
        <div role="status">
          {busy
            ? "Working…"
            : message ||
              (dirty ? "Unpublished changes" : "Published · v" + live.revision)}
        </div>
        {!dirty && live.revision > 1 && (
          <button
            onClick={() =>
              run(async () => {
                const prev = await api("previous");
                setDraft(prev.body);
                open(null);
                notice("Version " + prev.revision + " loaded as draft");
              })
            }
          >
            Previous version
          </button>
        )}
        {dirty && (
          <button
            onClick={() => {
              if (confirm("Discard all changes?")) {
                load(live);
                notice("");
              }
            }}
          >
            Discard
          </button>
        )}
        <button
          className="primary"
          disabled={!dirty}
          onClick={() =>
            run(async () => {
              load(await api("save", { body: draft, revision: live.revision }));
              notice("Published successfully");
            })
          }
        >
          Publish all
        </button>
      </div>
    </fieldset>
  );
}
function Preview({ src }: { src: string }) {
  if (!/^\/(images|media)\//.test(src)) return null;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="" />;
}
