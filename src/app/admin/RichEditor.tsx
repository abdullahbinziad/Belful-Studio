"use client";
import { useRef, useState } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Youtube from "@tiptap/extension-youtube";
import TextAlign from "@tiptap/extension-text-align";
import Highlight from "@tiptap/extension-highlight";
import { TextStyleKit } from "@tiptap/extension-text-style";
import { TableKit } from "@tiptap/extension-table";
import Subscript from "@tiptap/extension-subscript";
import Superscript from "@tiptap/extension-superscript";

type Props = {
  html: string;
  onChange: (html: string) => void;
  upload: (file: File) => Promise<string>;
  preview: (html: string) => Promise<string>;
};
export default function RichEditor({ html, onChange, upload, preview }: Props) {
  const file = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState("");
  const [output, setOutput] = useState<string | null>(null);
  const [full, expand] = useState(false);
  async function insertImage(f: File) {
    try {
      if (
        f.size > 3000000 ||
        !["image/png", "image/jpeg", "image/webp"].includes(f.type)
      )
        throw Error("Use PNG, JPEG or WebP up to 3 MB");
      const alt = prompt("Image description (alt text)", f.name.split(".")[0]);
      if (alt === null) return;
      setMessage("Uploading…");
      const src = await upload(f);
      editor?.chain().focus().setImage({ src, alt }).run();
      setMessage("");
    } catch (e) {
      setMessage(String(e));
    }
  }
  const editor = useEditor({
    immediatelyRender: false,
    shouldRerenderOnTransaction: true,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3, 4] },
        link: { openOnClick: false, defaultProtocol: "https" },
      }),
      TextStyleKit,
      Highlight,
      Subscript,
      Superscript,
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Image,
      Youtube.configure({ nocookie: true }),
      TableKit,
    ],
    content: html,
    editorProps: {
      attributes: {
        class: "articleCopy",
        role: "textbox",
        "aria-label": "Rich text body",
        "aria-multiline": "true",
      },
      handlePaste(_, event) {
        const f = event.clipboardData?.files[0];
        if (!f) return false;
        void insertImage(f);
        return true;
      },
      handleDrop(_, event) {
        const f = event.dataTransfer?.files[0];
        if (!f) return false;
        void insertImage(f);
        return true;
      },
    },
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
  });
  if (!editor) return <p>Loading editor…</p>;
  const chain = () => editor.chain().focus();
  const btn = (
    label: string,
    apply: () => void,
    active = false,
    display = label,
  ) => (
    <button
      type="button"
      key={label}
      title={label}
      aria-label={label}
      aria-pressed={active}
      onMouseDown={(e) => e.preventDefault()}
      onClick={apply}
    >
      {display}
    </button>
  );
  const text = editor.getText().trim();
  return (
    <div
      className={full ? "rich expanded" : "rich"}
      onKeyDown={(e) => {
        if (e.key === "Escape") expand(false);
      }}
    >
      <div className="tools">
        {output === null && (
          <>
            {btn("Undo", () => chain().undo().run())}
            {btn("Redo", () => chain().redo().run())}
            <select
              aria-label="Block format"
              value={editor.getAttributes("heading").level || 0}
              onChange={(e) => {
                const n = Number(e.target.value);
                if (n)
                  chain()
                    .setHeading({ level: n as 2 | 3 | 4 })
                    .run();
                else chain().setParagraph().run();
              }}
            >
              <option value="0">Paragraph</option>
              {[2, 3, 4].map((n) => (
                <option key={n} value={n}>
                  Heading {n}
                </option>
              ))}
            </select>
            <select
              aria-label="Font size"
              value={editor.getAttributes("textStyle").fontSize || ""}
              onChange={(e) =>
                e.target.value
                  ? chain().setFontSize(e.target.value).run()
                  : chain().unsetFontSize().run()
              }
            >
              <option value="">Size</option>
              {[12, 14, 16, 18, 20, 24, 28, 32, 40, 48].map((n) => (
                <option key={n}>{n}px</option>
              ))}
            </select>
            {btn(
              "Bold",
              () => chain().toggleBold().run(),
              editor.isActive("bold"),
              "B",
            )}
            {btn(
              "Italic",
              () => chain().toggleItalic().run(),
              editor.isActive("italic"),
              "I",
            )}
            {btn(
              "Underline",
              () => chain().toggleUnderline().run(),
              editor.isActive("underline"),
              "U",
            )}
            {btn(
              "Strike",
              () => chain().toggleStrike().run(),
              editor.isActive("strike"),
              "S",
            )}
            {btn(
              "Superscript",
              () => chain().toggleSuperscript().run(),
              editor.isActive("superscript"),
              "x²",
            )}
            {btn(
              "Subscript",
              () => chain().toggleSubscript().run(),
              editor.isActive("subscript"),
              "x₂",
            )}
            <input
              type="color"
              aria-label="Text color"
              title="Text color"
              onChange={(e) => chain().setColor(e.target.value).run()}
            />
            {btn(
              "Highlight",
              () => chain().toggleHighlight().run(),
              editor.isActive("highlight"),
            )}
            {(["left", "center", "right", "justify"] as const).map((a) =>
              btn(
                a,
                () => chain().setTextAlign(a).run(),
                editor.isActive({ textAlign: a }),
              ),
            )}
            {btn(
              "Bullets",
              () => chain().toggleBulletList().run(),
              editor.isActive("bulletList"),
            )}
            {btn(
              "Numbered",
              () => chain().toggleOrderedList().run(),
              editor.isActive("orderedList"),
            )}
            {btn(
              "Quote",
              () => chain().toggleBlockquote().run(),
              editor.isActive("blockquote"),
            )}
            {btn(
              "Code",
              () => chain().toggleCodeBlock().run(),
              editor.isActive("codeBlock"),
            )}
            {btn("Divider", () => chain().setHorizontalRule().run())}
            {btn(
              "Link",
              () => {
                const href = prompt(
                  "HTTPS URL or internal path (clear to unlink)",
                  editor.getAttributes("link").href || "",
                );
                if (href === null) return;
                if (!href) chain().extendMarkRange("link").unsetLink().run();
                else if (/^(https:\/\/|\/(?!\/)|#|mailto:|tel:)/i.test(href))
                  chain().extendMarkRange("link").setLink({ href }).run();
                else alert("Enter an HTTPS URL or a local path");
              },
              editor.isActive("link"),
            )}
            <button type="button" onClick={() => file.current?.click()}>
              Image
            </button>
            <input
              hidden
              type="file"
              ref={file}
              accept="image/jpeg,image/png,image/webp"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) void insertImage(f);
                e.target.value = "";
              }}
            />
            {btn("YouTube", () => {
              const src = prompt("YouTube video URL");
              if (src && !chain().setYoutubeVideo({ src }).run())
                alert("Check the YouTube URL");
            })}
            {btn("Table", () =>
              chain()
                .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
                .run(),
            )}
            {editor.isActive("table") && (
              <>
                {btn("+ Row", () => chain().addRowAfter().run())}
                {btn("+ Column", () => chain().addColumnAfter().run())}
                {btn("Remove row", () => chain().deleteRow().run())}
                {btn("Remove column", () => chain().deleteColumn().run())}
                {btn("Merge / split", () => chain().mergeOrSplit().run())}
                {btn("Delete table", () => chain().deleteTable().run())}
              </>
            )}
            {btn("Clear format", () =>
              chain().unsetAllMarks().clearNodes().run(),
            )}
          </>
        )}
        {btn(output === null ? "Preview" : "Write", async () => {
          if (output !== null) {
            setOutput(null);
            return;
          }
          try {
            setOutput(await preview(editor.getHTML()));
          } catch (e) {
            setMessage(String(e));
          }
        })}
        {btn(full ? "Exit focus" : "Focus", () => expand(!full))}
      </div>
      {output === null ? (
        <EditorContent editor={editor} />
      ) : (
        <div
          className="articleCopy"
          dangerouslySetInnerHTML={{ __html: output }}
        />
      )}
      <p role="status">
        {message ||
          (text ? text.split(/\s+/).length : 0) +
            " words · " +
            text.length +
            " characters"}
      </p>
    </div>
  );
}
