"use client";
import dynamic from "next/dynamic";
import { kinds, statuses } from "@/content/postTypes";
const RichEditor = dynamic(() => import("./RichEditor"), {
  ssr: false,
  loading: () => <p>Loading editor…</p>,
});
import { useState, useEffect, useRef } from "react";
import {
  PageSize,
  Pagination,
  paginate,
  preferredSize,
  type Size,
} from "./Pagination";
import type { Content } from "@/cms/store";
import { workCategories } from "@/content/work";
type Section = keyof Content;
type Snapshot = { body: Content; revision: number; saved: string };
const names = {
  posts: "Posts",
  hero: "Homepage",
  work: "Portfolio",
  services: "Services",
  packages: "Packages",
  clients: "Clients",
  team: "Team",
};
const templates = {
  posts: {
    title: "",
    kind: "Blog",
    slug: "",
    author: "Renoun Studio",
    body: "",
    cover: "",
    alt: "",
    summary: "",
    metaTitle: "",
    metaDescription: "",
    status: "Draft",
  },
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
  slug: "URL slug",
  alt: "Image description",
  imagePosition: "Image position",
  metaTitle: "SEO title",
  metaDescription: "SEO description",
  idealFor: "Ideal for",
};
export default function Dashboard() {
  const [size, setSize] = useState<Size>(10);
  const [page, setPage] = useState(1);
  const [home, setHome] = useState(true);
  const [compact, setCompact] = useState(false);
  const [query, setQuery] = useState("");
  const drawer = useRef<HTMLDialogElement>(null);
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
        if (active) {
          load(s);
          setCompact(localStorage.getItem("renounRail") === "small");
        }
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
  const matches = rows
    .map((r, i) => ({ r, i }))
    .filter(({ r }) =>
      title(r).toLowerCase().includes(search.trim().toLowerCase()),
    );
  const range = paginate(matches, size, page);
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
    if (!search.trim()) setPage(Math.floor((i + by) / range.limit) + 1);
    update(list);
  }
  function open(i: number | null) {
    edit(i);
    document.querySelector(".desk")?.scrollTo(0, 0);
  }
  function go(k: Section | null, i: number | null = null) {
    setHome(k === null);
    if (k) {
      select(k);
      const preference = preferredSize(k);
      setSize(preference);
      setPage(preference === "all" ? 1 : Math.floor((i ?? 0) / preference) + 1);
    }
    filter("");
    setQuery("");
    open(i);
    drawer.current?.close();
  }
  const menu = (
    <div className="rail">
      <div className="brand">
        <span>R</span>
        <b>Renoun Studio</b>
        <button
          className="mobile"
          aria-label="Close navigation"
          onClick={() => drawer.current?.close()}
        >
          ✕
        </button>
      </div>
      <nav aria-label="Studio navigation">
        <small>Workspace</small>
        <button
          title="Dashboard"
          aria-label="Dashboard"
          aria-pressed={home}
          onClick={() => go(null)}
        >
          <Icon id="dashboard" />
          <b>Dashboard</b>
        </button>
        <small>Content</small>
        {sections.map((k) => (
          <button
            key={k}
            title={names[k]}
            aria-label={names[k]}
            aria-pressed={!home && section === k}
            onClick={() => go(k)}
          >
            <Icon id={k} />
            <b>{names[k]}</b>
            <span>{draft[k].length}</span>
          </button>
        ))}
      </nav>
      <button
        className="exit"
        title="Sign out"
        aria-label="Sign out"
        onClick={() => {
          if (!dirty || confirm("Discard edits and sign out?"))
            run(async () => {
              await api("logout");
              go(null);
              setLive(undefined);
              setDraft(undefined);
            });
        }}
      >
        <Icon id="exit" />
        <b>Sign out</b>
      </button>
    </div>
  );
  const results = query.trim()
    ? sections.flatMap((k) =>
        draft[k]
          .map((r, i) => ({ k, i, r }))
          .filter(({ r }) =>
            JSON.stringify(Object.values(r))
              .toLowerCase()
              .includes(query.trim().toLowerCase()),
          ),
      )
    : [];
  return (
    <fieldset disabled={busy} className={compact ? "compact" : ""}>
      <aside>{menu}</aside>
      <dialog
        aria-label="Menu"
        ref={drawer}
        onClick={(e) => {
          if (e.target === drawer.current) drawer.current.close();
        }}
      >
        {menu}
      </dialog>
      <div className="bar">
        <button
          aria-label={compact ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!compact}
          className="desktop"
          onClick={() => {
            localStorage.setItem("renounRail", compact ? "wide" : "small");
            setCompact(!compact);
          }}
        >
          <Icon id="menu" />
        </button>
        <button
          aria-label="Open navigation"
          className="mobile"
          onClick={() => drawer.current?.showModal()}
        >
          <Icon id="menu" />
        </button>
        <div className="find">
          <Icon id="search" />
          <input
            type="search"
            aria-label="Search all content"
            placeholder="Search…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") setQuery("");
              if (e.key === "Enter" && results.length)
                go(results[0].k, results[0].i);
            }}
          />
          {query.trim() && (
            <div className="hits">
              {results.length ? (
                results.map(({ k, i, r }) => (
                  <button key={k + i} onClick={() => go(k, i)}>
                    {title(r)}
                    <p>{names[k]}</p>
                  </button>
                ))
              ) : (
                <p>No matches</p>
              )}
            </div>
          )}
        </div>
        <a href="/" target="_blank" rel="noreferrer" aria-label="View site">
          <span>View site</span> <Icon id="arrow" />
        </a>
        <strong title="Administrator">A</strong>
      </div>
      <div className="shell" onClick={() => setQuery("")}>
        {home ? (
          <Overview data={draft} go={go} live={live} dirty={dirty} />
        ) : (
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
                      setPage(
                        size === "all" ? 1 : Math.floor(rows.length / size) + 1,
                      );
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
                  onChange={(e) => {
                    filter(e.target.value);
                    setPage(1);
                  }}
                />
                {section !== "hero" && (
                  <PageSize
                    key={section}
                    section={section}
                    size={size}
                    range={range}
                    onSize={(n) => {
                      setSize(n);
                      setPage(1);
                    }}
                  />
                )}
                {!matches.length && <p>No entries found.</p>}
                {range.visible.map(({ r, i }) => (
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
                            (r.status ? r.kind + " · " + r.status : "") ||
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
                ))}
                {section !== "hero" && matches.length > 0 && (
                  <Pagination range={range} onPage={setPage} />
                )}
              </>
            ) : (
              <div className="fields">
                {section === "posts" && (
                  <p>
                    Use a lowercase URL slug like dhaka-film. Draft posts stay
                    private. Save all also publishes other pending site changes.
                  </p>
                )}
                {Object.keys(templates[section]).map((k) => {
                  const value = row[k],
                    v = String(value ?? ""),
                    choices =
                      k === "kind"
                        ? kinds
                        : k === "status"
                          ? statuses
                          : k === "category"
                            ? workCategories
                            : k === "concern"
                              ? ["studio", "wedding"]
                              : null;
                  if (k === "body" || k === "intro") {
                    const html =
                      k === "intro"
                        ? String(
                            row.richIntro ??
                              (value as string[])
                                .map(
                                  (t) =>
                                    "<p>" +
                                    t
                                      .replaceAll("&", "&amp;")
                                      .replaceAll("<", "&lt;") +
                                    "</p>",
                                )
                                .join(""),
                          )
                        : v;
                    return (
                      <div key={k}>
                        {k === "intro" ? "Introduction" : "Article body"}
                        <RichEditor
                          key={section + index}
                          html={html}
                          onChange={(next) =>
                            field(k === "intro" ? "richIntro" : k, next)
                          }
                          upload={async (file) =>
                            (await api("upload", file)).url
                          }
                          preview={async (html) =>
                            (await api("preview", { html })).html
                          }
                        />
                      </div>
                    );
                  }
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
                                placeholder={
                                  key === "q" ? "Question" : "Answer"
                                }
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
                                e.target.value
                                  ? e.target.value.split("\n")
                                  : [],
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
                          if (
                            confirm("Remove " + title(row) + " from draft?")
                          ) {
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
        )}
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
              notice("Saved · Draft posts stay private");
            })
          }
        >
          Save all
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
const sections = Object.keys(names) as Section[];
const icons = {
  posts: "M4 3h16v18H4z M8 8h8 M8 12h8 M8 16h5",
  arrow: "M5 19L19 5M6 5H19V18",
  dashboard: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  hero: "M3 10l9-7 9 7v11h-7v-7h-4v7H3z",
  work: "M3 6h12v12H3z M15 10l6-3v10l-6-3z",
  services: "M12 3l10 5-10 5L2 8z M2 12l10 5 10-5 M2 16l10 5 10-5",
  packages: "M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5 M12 12v10 M8 5l9 5",
  clients: "M3 7h18v14H3z M8 7V3h8v4 M3 12q9 4 18 0 M12 13v3",
  team: "M15 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2 M12 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M16 3q7 4 0 8 M17 14q5 1 5 7",
  exit: "M10 3H3v18h7 M10 12h12 M17 7l5 5-5 5",
  menu: "M3 6h18M3 12h12M3 18h18",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M15 15l6 6",
};
function Icon({ id }: { id: keyof typeof icons }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d={icons[id]} />
    </svg>
  );
}
function Overview({
  data,
  go,
  live,
  dirty,
}: {
  data: Content;
  go: (k: Section, i?: number) => void;
  live: Snapshot;
  dirty: boolean;
}) {
  const counts = workCategories.map(
    (c) => data.work.filter((w) => w.category === c).length,
  );
  const max = Math.max(...counts, 1);
  const wedding = data.packages.filter((p) => p.concern === "wedding").length;
  const total = data.packages.length;
  return (
    <div className="overview">
      <div className="line">
        <h1>Dashboard</h1>
        <p>{dirty ? "Draft overview" : "Published content"}</p>
      </div>
      <div className="stats">
        {sections.map((k) => (
          <button key={k} onClick={() => go(k)}>
            <Icon id={k} />
            {names[k]}
            <strong>{data[k].length}</strong>
          </button>
        ))}
      </div>
      <div className="widgets">
        <article>
          <div className="line">
            <h2>Portfolio breakdown</h2>
            <button onClick={() => go("work")}>
              Manage <Icon id="arrow" />
            </button>
          </div>
          <p>Projects by category</p>
          <div className="bars">
            {counts.map((n, i) => (
              <div key={i}>
                <span>{workCategories[i]}</span>
                <div>
                  <div style={{ width: (n / max) * 100 + "%" }} />
                </div>
                <b>{n}</b>
              </div>
            ))}
          </div>
        </article>
        <article>
          <h2>Package mix</h2>
          <div
            className="ring"
            style={{
              background: total
                ? "conic-gradient(#5076ee " +
                  (100 - (wedding / total) * 100) +
                  "%, #48d1bb 0)"
                : "#edf2fb",
            }}
          >
            <strong>{total}</strong>
          </div>
          <div className="legend">
            <span>
              Studio <b>{total - wedding}</b>
            </span>
            <span>
              Wedding <b>{wedding}</b>
            </span>
          </div>
          <button onClick={() => go("packages")}>
            Manage packages <Icon id="arrow" />
          </button>
        </article>
        <article>
          <div className="line">
            <h2>Client directory</h2>
            <button onClick={() => go("clients")}>
              View all <Icon id="arrow" />
            </button>
          </div>
          {data.clients.slice(0, 4).map((c, i) => (
            <button
              className="shortcut"
              key={c.id}
              onClick={() => go("clients", i)}
            >
              <Preview src={c.logo} />
              {c.name}
              <span>
                <Icon id="arrow" />
              </span>
            </button>
          ))}
          {!data.clients.length && <p>No clients yet</p>}
        </article>
        <article>
          <h2>Publishing</h2>
          <p>Last published</p>
          <h3>
            {new Date(live.saved).toLocaleString("en-GB", {
              dateStyle: "medium",
              timeStyle: "short",
            })}
          </h3>
          <p>Version {live.revision}</p>
          <h3>Pending changes</h3>
          <p>
            {sections
              .filter(
                (k) => JSON.stringify(data[k]) !== JSON.stringify(live.body[k]),
              )
              .map((k) => names[k])
              .join(", ") || "All changes published"}
          </p>
        </article>
      </div>
    </div>
  );
}
