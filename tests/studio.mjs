import assert from "node:assert/strict";
import fs from "node:fs";
const origin = "http://127.0.0.1:3210";
if (
  process.env.STUDIO_TEST_DB !== "disposable" ||
  !process.env.STUDIO_ADMIN_KEY
)
  throw Error("Requires a disposable test server and test key");
let cookie = "";
async function api(action, data, expected = 200) {
  const r = await fetch(origin + "/api/studio?action=" + action, {
    method: "POST",
    headers: { origin, "x-studio": "1", cookie },
    body: Buffer.isBuffer(data) ? data : JSON.stringify(data),
  });
  console.log(action, r.status);
  assert.equal(r.status, expected);
  cookie = r.headers.get("set-cookie")?.split(";")[0] || cookie;
  return r.json();
}
(async () => {
  await api("load", {}, 401);
  await api("login", { username: "admin", password: "x".repeat(64) }, 401);
  await api(
    "login",
    { username: "other", password: process.env.STUDIO_ADMIN_KEY },
    401,
  );
  const s = await api("login", {
    username: "admin",
    password: process.env.STUDIO_ADMIN_KEY,
  });
  console.log(Object.keys(s.body), s.body.clients.length);
  const { url } = await api(
    "upload",
    fs.readFileSync("public/images/clients/ducsu.webp"),
  );
  assert.equal((await fetch(origin + url)).status, 200);
  s.body.clients[0].logo = url;
  s.body.clients[0].name = "Studio fixture";
  const post = {
    title: "Studio notes",
    slug: "studio-notes",
    kind: "Blog",
    author: "Editor",
    cover: "",
    body: "<p><strong>Studio</strong></p><script>alert(1)</script>",
  };
  s.body.posts = [
    { ...post, status: "Published" },
    { ...post, slug: "hidden-notes", status: "Draft" },
  ];
  await api("save", s);
  const article = await (await fetch(origin + "/insights/studio-notes")).text();
  assert(article.includes("<strong>Studio</strong>"));
  assert(!article.includes("alert(1)"));
  assert.equal((await fetch(origin + "/insights/hidden-notes")).status, 404);
  const map = await (await fetch(origin + "/sitemap.xml")).text();
  assert(
    map.includes("/insights/studio-notes") && !map.includes("hidden-notes"),
  );
  await api("save", s, 409);
  assert.equal((await api("previous")).revision, 1);
  assert.equal((await api("load")).body.clients[0].name, "Studio fixture");
  await api("logout");
  await api("load", {}, 401);
  for (const path of [
    "/clients",
    "/admin",
    "/",
    "/services/tvc-production",
    "/packages",
    "/work",
    "/team",
    "/wedding",
    "/llms.txt",
    "/sitemap.xml",
  ]) {
    const r = await fetch(origin + path),
      html = await r.text();
    console.log(path, r.status, html.includes("Studio fixture"));
    assert.equal(r.status, 200);
    if (path === "/clients") assert(html.includes("Studio fixture"));
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
