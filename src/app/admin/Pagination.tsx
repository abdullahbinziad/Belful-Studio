"use client";
import { useState } from "react";

const presets = [5, 10, 20, 25, 50, 100];
const key = (section: string) => "renoun:rows:" + section;
export type Size = number | "all";
export function preferredSize(section: string): Size {
  try {
    const value = localStorage.getItem(key(section));
    if (value === "all") return value;
    const n = Number(value);
    if (Number.isSafeInteger(n) && n > 0) return n;
  } catch {
    /* Storage can be disabled. */
  }
  return 10;
}
export function paginate<T>(items: T[], size: Size, requested: number) {
  const total = items.length;
  const limit = size === "all" ? Math.max(total, 1) : size;
  const pages = Math.max(1, Math.ceil(total / limit));
  const page = Math.min(pages, Math.max(1, requested));
  const offset = (page - 1) * limit;
  const visible = items.slice(offset, offset + limit);
  return { visible, offset, page, pages, total, limit };
}
type Props = {
  section: string;
  size: Size;
  range: ReturnType<typeof paginate>;
  onSize: (size: Size) => void;
  onPage: (page: number) => void;
};
export function PageSize({
  section,
  size,
  range,
  onSize,
}: Omit<Props, "onPage">) {
  const [custom, setCustom] = useState(false);
  const selected =
    size === "all" || presets.includes(size) ? String(size) : "saved";
  function apply(next: Size) {
    setCustom(false);
    onSize(next);
    try {
      localStorage.setItem(key(section), String(next));
    } catch {
      /* Keep the in-memory choice. */
    }
  }
  return (
    <div className="pageTools">
      <label>
        Rows per page
        <select
          value={custom ? "custom" : selected}
          onChange={(e) => {
            const v = e.target.value;
            if (v === "custom") setCustom(true);
            else apply(v === "saved" ? size : v === "all" ? "all" : Number(v));
          }}
        >
          {presets.map((n) => (
            <option key={n}>{n}</option>
          ))}
          {selected === "saved" && <option value="saved">{size}</option>}
          <option value="all">All</option>
          <option value="custom">Custom</option>
        </select>
      </label>
      {custom && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            apply(Number(new FormData(e.currentTarget).get("rows")));
          }}
        >
          <input
            autoFocus
            name="rows"
            aria-label="Custom rows per page"
            type="number"
            inputMode="numeric"
            min={1}
            max={Number.MAX_SAFE_INTEGER}
            required
            step={1}
          />
          <button type="submit">Apply</button>
        </form>
      )}
      <span aria-live="polite">
        {range.total ? range.offset + 1 : 0}–
        {range.offset + range.visible.length} of {range.total}
      </span>
    </div>
  );
}
export function Pagination({ range, onPage }: Pick<Props, "range" | "onPage">) {
  const { page, pages } = range;
  const start = Math.max(1, Math.min(page - 1, pages - 2));
  function change(n: number) {
    onPage(n);
    document.querySelector(".desk")?.scrollTo(0, 0);
  }
  return (
    <nav aria-label="Pagination" className="pager">
      <span>
        Page {page} of {pages}
      </span>
      {pages > 1 && (
        <>
          <div>
            <button
              aria-label="First page"
              disabled={page === 1}
              onClick={() => change(1)}
            >
              «
            </button>
            <button
              aria-label="Previous page"
              disabled={page === 1}
              onClick={() => change(page - 1)}
            >
              ‹
            </button>
            {Array.from(
              { length: Math.min(3, pages) },
              (_, i) => start + i,
            ).map((n) => (
              <button
                key={n}
                aria-current={n === page ? "page" : undefined}
                onClick={() => change(n)}
              >
                {n}
              </button>
            ))}
            <button
              aria-label="Next page"
              disabled={page === pages}
              onClick={() => change(page + 1)}
            >
              ›
            </button>
            <button
              aria-label="Last page"
              disabled={page === pages}
              onClick={() => change(pages)}
            >
              »
            </button>
          </div>
          <form
            key={page + "-" + pages}
            onSubmit={(e) => {
              e.preventDefault();
              change(Number(new FormData(e.currentTarget).get("page")));
              e.currentTarget.reset();
            }}
          >
            <label>
              Go to
              <input
                name="page"
                required
                type="number"
                inputMode="numeric"
                min={1}
                max={pages}
                step={1}
              />
            </label>
            <button type="submit">Go</button>
          </form>
        </>
      )}
    </nav>
  );
}
