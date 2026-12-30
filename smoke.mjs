import { JSDOM } from "jsdom";
import { service } from "./server.js";
import { setTimeout as wait } from "node:timers/promises";
const s = service(":memory:");
await new Promise((r) => s.listen(0, "127.0.0.1", r));
const url = "http://127.0.0.1:" + s.address().port;
const { window } = new JSDOM('<div id="root"></div>', { url });
for (const key of [
  "window",
  "document",
  "FormData",
  "history",
  "location",
  "sessionStorage",
  "HTMLElement",
  "Node",
])
  globalThis[key] = window[key];
window.scrollTo = () => {};
window.HTMLDialogElement.prototype.showModal = function () {
  this.open = true;
};
let cookie = "";
const raw = fetch;
globalThis.fetch = async (path, opt) => {
  const r = await raw(url + path, {
    ...opt,
    headers: { ...opt.headers, cookie },
  });
  cookie = r.headers.get("set-cookie")?.split(";")[0] || cookie;
  return r;
};
const { t, i } =
  await import("./public/_next/static/chunks/framework-D_rUT4EX.js");
const { default: Board } =
  await import("./public/_next/static/chunks/Board-BNce2Y_i.js");
const root = t().createRoot(document.querySelector("#root"));
root.render(i().createElement(Board, {}));
const click = async (name) => {
  const el = [...document.querySelectorAll("button")].find(
    (b) => b.textContent.trim() === name,
  );
  if (!el) throw Error(name + document.body.textContent);
  el.click();
  await wait(120);
};
await wait(250);
await click("公園をつくる");
document.querySelector("[name=name]").value = "A";
document.querySelector("form").requestSubmit();
await wait(180);
await click("追加");
document.querySelector("[name=title]").value = "テスト";
document.querySelector("form").requestSubmit();
await wait(160);
import assert from "node:assert/strict";
document.querySelector('[aria-label="テストを完了にする"]').click();
await wait(160);
assert(document.querySelector(".cross"));
await wait(1700);
assert(document.querySelector(".trail .won"));
document.querySelector(".trail .won").click();
await wait(80);
assert(document.querySelector("dialog").textContent.includes("獲得"));
await click("閉じる");
document.querySelector("[aria-label=前月]").click();
await wait(80);
await click("今月に戻る");
assert(document.querySelector(".won"));
await click("わたしの島");
assert(document.querySelector(".personal"));
root.unmount();
s.close();
