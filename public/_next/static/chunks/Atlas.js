import { i } from "./framework-D_rUT4EX.js";
const { createElement: h, useState, useEffect, useRef } = i();
const themes = [
  ["雪の森", "❄️", "#d1edfa", "#41799b"],
  ["梅の里", "🌺", "#ffd1de", "#9e596b"],
  ["菜の花畑", "🌼", "#e2eb87", "#54966e"],
  ["桜の丘", "🌸", "#ffd9eb", "#9480bc"],
  ["新緑の谷", "🌱", "#bcea7c", "#358072"],
  ["あじさい池", "🪻", "#cec7ff", "#467bb3"],
  ["星の浜", "⭐", "#ffeba5", "#3084ac"],
  ["ひまわり岬", "🌻", "#f7d962", "#248c93"],
  ["月見の原", "🌙", "#e7c686", "#4c5287"],
  ["かぼちゃ村", "🎃", "#fab876", "#745286"],
  ["紅葉の渓谷", "🍁", "#f4a66f", "#a35142"],
  ["灯りの街", "🎄", "#bfe8dd", "#28666d"],
];
const stamp = (t) =>
  new Date(t).toLocaleString("ja-JP", {
    timeZone: "Asia/Tokyo",
    hour12: false,
  });
const button = (label, fn, props = {}) =>
  h("button", { type: "button", onClick: fn, ...props }, label);
export function Atlas({
  room,
  World,
  Pet,
  Item,
  itemName,
  moving,
  placing,
  items,
  reset,
  expand,
}) {
  const { side, people, awards, today } = room;
  const self = people.find((p) => p.slot === side);
  const mine = awards.filter((a) => a.slot === side);
  const [map, setMap] = useState(mine.length ? "park" : "home"),
    [offset, setOffset] = useState(0),
    [details, show] = useState(null);
  const had = useRef(mine.length);
  const [yy, mm] = today.split("-").map(Number);
  const date = new Date(Date.UTC(yy, mm - 1 + offset, 1));
  const key = date.toISOString().slice(0, 7),
    month = date.getUTCMonth(),
    days = new Date(Date.UTC(date.getUTCFullYear(), month + 1, 0)).getUTCDate();
  const [theme, icon, grass, sea] = themes[month];
  const go = (where) => {
    expand();
    show(null);
    setMap(where);
  };
  useEffect(() => {
    if (!had.current && mine.length) {
      setOffset(0);
      go("bridge");
    }
    had.current = mine.length;
  }, [mine.length]);
  useEffect(() => {
    if (map !== "bridge") return;
    const id = setTimeout(
      () => setMap("park"),
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
        ? 0
        : 1600,
    );
    return () => clearTimeout(id);
  }, [map]);
  const rows = awards.filter((a) => a.date.startsWith(key));
  const cells = Array.from({ length: days }, (_, i) => {
    const day = i + 1,
      d = key + "-" + String(day).padStart(2, "0"),
      records = rows.filter((a) => a.date === d);
    const line = Math.floor(i / 7),
      col = line % 2 ? 7 - (i % 7) : 1 + (i % 7);
    return button(
      records.length ? icon : day,
      () =>
        show([
          d,
          ...(records.length
            ? records.map(
                (a) =>
                  a.name + " · " + a.title + " ／ " + stamp(a.at) + " 獲得",
              )
            : ["まだ記録がありません"]),
        ]),
      {
        key: d,
        "aria-label": d + " 達成 " + records.length + "人",
        style: {
          gridColumn: month % 2 ? 8 - col : col,
          gridRow: line + 1,
          transform:
            "translateY(" +
            Math.round(12 * Math.sin(col + month + line)) +
            "%)",
        },
        className: (d === today ? "now " : "") + (records.length ? "won" : ""),
      },
    );
  });
  const tabs = h(
    "div",
    { className: "routes" },
    button("わたしの島", () => go("home"), { "aria-pressed": map === "home" }),
    button("みんなの公園", () => go("park"), {
      "aria-pressed": map === "park",
    }),
    button("アイテム", items),
  );
  const journey = h(
    "div",
    { className: "cross" },
    h(
      "div",
      { className: "planks" },
      h("span", null, h(Pet, { slot: side, size: 48 })),
    ),
    button("公園へ →", () => go("park")),
  );
  const park = h(
    "div",
    { className: "terrace", key },
    h(
      "div",
      { className: "month" },
      button("‹", () => setOffset(offset - 1), { "aria-label": "前月" }),
      h(
        "strong",
        null,
        icon + " " + key.slice(0, 4) + "年 " + (month + 1) + "月　" + theme,
      ),
      button("›", () => setOffset(offset + 1), { "aria-label": "翌月" }),
    ),
    h("div", { className: "trail" }, cells),
    h(
      "div",
      { className: "crew" },
      people.map((p) =>
        h(
          "span",
          { key: p.island, title: p.name },
          h(Pet, { slot: p.slot, size: 28 }),
          p.name,
        ),
      ),
      button(
        offset
          ? "今月に戻る"
          : new Set(rows.map((a) => a.date)).size + " / " + days + "日",
        () => setOffset(0),
      ),
    ),
  );
  const home = h(
    "div",
    { className: "personal", "data-island": self.island },
    h(World, { island: true, slots: [side] }),
    button(
      self.name +
        "の島　" +
        (mine.length ? "公園へ →" : "ひとつ達成して橋を渡ろう"),
      () => go("bridge"),
      { className: "badge" },
    ),
  );
  return h(
    "div",
    { className: "atlas", style: { "--grass": grass, "--sea": sea } },
    moving
      ? placing
      : h(
          "div",
          null,
          tabs,
          map === "bridge" ? journey : map === "home" ? home : park,
        ),
    details &&
      h(
        "dialog",
        {
          ref: (d) => {
            if (d && !d.open) d.showModal();
          },
          onClose: () => show(null),
        },
        h("h2", null, details[0]),
        details.slice(1).map((v, i) => h("p", { key: i }, v)),
        button("閉じる", () => show(null)),
      ),
    !moving &&
      h(
        "div",
        { className: "keeps" },
        room.acquiredAt.map((time, index) =>
          button(
            h(Item, { index }),
            () => show([itemName(index), stamp(time) + " 獲得"]),
            { key: index, "aria-label": itemName(index) + " の獲得日時" },
          ),
        ),
        button("自分をリセット", () => {
          if (
            confirm(
              "自分の島・タスク・習慣・獲得記録を削除して退出します。最後の1人なら公園も削除されます。続けますか？",
            )
          )
            reset();
        }),
      ),
  );
}
