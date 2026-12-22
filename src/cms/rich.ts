import "server-only";
import sanitize from "sanitize-html";
export function clean(html: string) {
  return sanitize(html, {
    allowedTags: [
      "p",
      "div",
      "span",
      "strong",
      "b",
      "i",
      "em",
      "u",
      "s",
      "sub",
      "sup",
      "mark",
      "blockquote",
      "code",
      "pre",
      "hr",
      "br",
      "h2",
      "h3",
      "h4",
      "ul",
      "li",
      "ol",
      "a",
      "img",
      "iframe",
      "table",
      "thead",
      "tbody",
      "tr",
      "th",
      "td",
    ],
    allowedAttributes: {
      a: ["href", "title"],
      img: ["src", "alt", "title"],
      iframe: ["src", "allowfullscreen", "title"],
      div: ["data-youtube-video"],
      ol: ["start"],
      td: ["colspan", "rowspan"],
      th: ["colspan", "rowspan"],
      "*": ["style"],
    },
    allowedStyles: {
      "*": {
        "text-align": [/^(left|right|center|justify)$/],
        "font-size": [/^(1[2468]|20|24|28|32|40|48)px$/],
        color: [/^#[a-f0-9]{6}$/i, /^rgb\([\d, ]+\)$/],
      },
    },
    allowedSchemes: ["https", "mailto", "tel"],
    allowProtocolRelative: false,
    exclusiveFilter: ({ tag, attribs }) =>
      (tag === "img" &&
        !/^\/(?:media\/[a-f0-9-]{36}|images\/[\w/-]+\.(?:jpg|jpeg|png|webp))$/.test(
          attribs.src || "",
        )) ||
      (tag === "iframe" &&
        !/^https:\/\/www\.youtube-nocookie\.com\/embed\/[\w-]{11}(?:\?.*)?$/.test(
          attribs.src || "",
        )),
  });
}
