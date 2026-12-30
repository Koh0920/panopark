import { Atlas } from "./Atlas.js";
import { r as e } from "./rolldown-runtime-C60lm6uB.js";
import { i as t, r as n } from "./framework-D_rUT4EX.js";
var r = (...e) =>
    e
      .filter((e, t, n) => !!e && e.trim() !== `` && n.indexOf(e) === t)
      .join(` `)
      .trim(),
  i = (e) => e.replace(/([a-z0-9])([A-Z])/g, `$1-$2`).toLowerCase(),
  a = (e) =>
    e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, n) =>
      n ? n.toUpperCase() : t.toLowerCase(),
    ),
  o = (e) => {
    let t = a(e);
    return t.charAt(0).toUpperCase() + t.slice(1);
  },
  s = {
    xmlns: `http://www.w3.org/2000/svg`,
    width: 24,
    height: 24,
    viewBox: `0 0 24 24`,
    fill: `none`,
    stroke: `currentColor`,
    strokeWidth: 2,
    strokeLinecap: `round`,
    strokeLinejoin: `round`,
  },
  c = (e) => {
    for (let t in e)
      if (t.startsWith(`aria-`) || t === `role` || t === `title`) return !0;
    return !1;
  },
  l = e(t(), 1),
  u = (0, l.createContext)({}),
  d = () => (0, l.useContext)(u),
  f = (0, l.forwardRef)(
    (
      {
        color: e,
        size: t,
        strokeWidth: n,
        absoluteStrokeWidth: i,
        className: a = ``,
        children: o,
        iconNode: u,
        ...f
      },
      p,
    ) => {
      let {
          size: ee = 24,
          strokeWidth: te = 2,
          absoluteStrokeWidth: m = !1,
          color: h = `currentColor`,
          className: ne = ``,
        } = d() ?? {},
        re = (i ?? m) ? (Number(n ?? te) * 24) / Number(t ?? ee) : (n ?? te);
      return (0, l.createElement)(
        `svg`,
        {
          ref: p,
          ...s,
          width: t ?? ee ?? s.width,
          height: t ?? ee ?? s.height,
          stroke: e ?? h,
          strokeWidth: re,
          className: r(`lucide`, ne, a),
          ...(!o && !c(f) && { "aria-hidden": `true` }),
          ...f,
        },
        [
          ...u.map(([e, t]) => (0, l.createElement)(e, t)),
          ...(Array.isArray(o) ? o : [o]),
        ],
      );
    },
  ),
  p = (e, t) => {
    let n = (0, l.forwardRef)(({ className: n, ...a }, s) =>
      (0, l.createElement)(f, {
        ref: s,
        iconNode: t,
        className: r(`lucide-${i(o(e))}`, `lucide-${e}`, n),
        ...a,
      }),
    );
    return ((n.displayName = o(e)), n);
  },
  ee = p(`bell`, [
    [`path`, { d: `M10.268 21a2 2 0 0 0 3.464 0`, key: `vwvbt9` }],
    [
      `path`,
      {
        d: `M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326`,
        key: `11g9vi`,
      },
    ],
  ]),
  te = p(`calendar-days`, [
    [`path`, { d: `M8 2v3`, key: `1ioesn` }],
    [`path`, { d: `M16 2v3`, key: `otl347` }],
    [
      `rect`,
      { x: `3`, y: `3`, width: `18`, height: `18`, rx: `2`, key: `h1oib` },
    ],
    [`path`, { d: `M3 9h18`, key: `1pudct` }],
    [`path`, { d: `M8 13h.01`, key: `1sbv64` }],
    [`path`, { d: `M12 13h.01`, key: `y0uutt` }],
    [`path`, { d: `M16 13h.01`, key: `wip0gl` }],
    [`path`, { d: `M8 17h.01`, key: `p3bg7i` }],
    [`path`, { d: `M12 17h.01`, key: `p32p05` }],
    [`path`, { d: `M16 17h.01`, key: `ql8jdd` }],
  ]),
  m = p(`check`, [[`path`, { d: `M20 6 9 17l-5-5`, key: `1gmf2c` }]]),
  h = p(`chevron-down`, [[`path`, { d: `m6 9 6 6 6-6`, key: `qrunsl` }]]),
  ne = p(`chevron-left`, [[`path`, { d: `m15 18-6-6 6-6`, key: `1wnfg3` }]]),
  re = p(`chevron-right`, [[`path`, { d: `m9 18 6-6-6-6`, key: `mthhwq` }]]),
  ie = p(`clock-3`, [
    [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
    [`path`, { d: `M12 6v6h4`, key: `135r8i` }],
  ]),
  ae = p(`copy`, [
    [
      `rect`,
      {
        width: `14`,
        height: `14`,
        x: `8`,
        y: `8`,
        rx: `2`,
        ry: `2`,
        key: `17jyea`,
      },
    ],
    [
      `path`,
      {
        d: `M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`,
        key: `zix9uf`,
      },
    ],
  ]),
  oe = p(`link-2`, [
    [`path`, { d: `M9 17H7A5 5 0 0 1 7 7h2`, key: `8i5ue5` }],
    [`path`, { d: `M15 7h2a5 5 0 1 1 0 10h-2`, key: `1b9ql8` }],
    [`line`, { x1: `8`, x2: `16`, y1: `12`, y2: `12`, key: `1jonct` }],
  ]),
  se = p(`list-filter`, [
    [`path`, { d: `M2 5h20`, key: `1fs1ex` }],
    [`path`, { d: `M6 12h12`, key: `8npq4p` }],
    [`path`, { d: `M9 19h6`, key: `456am0` }],
  ]),
  ce = p(`lock-keyhole`, [
    [`circle`, { cx: `12`, cy: `16`, r: `1`, key: `1au0dj` }],
    [
      `rect`,
      { x: `3`, y: `10`, width: `18`, height: `12`, rx: `2`, key: `6s8ecr` },
    ],
    [`path`, { d: `M7 10V7a5 5 0 0 1 10 0v3`, key: `1pqi11` }],
  ]),
  le = p(`pencil`, [
    [
      `path`,
      {
        d: `M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z`,
        key: `1a8usu`,
      },
    ],
    [`path`, { d: `m15 5 4 4`, key: `1mk7zo` }],
  ]),
  ue = p(`plus`, [
    [`path`, { d: `M5 12h14`, key: `1ays0h` }],
    [`path`, { d: `M12 5v14`, key: `s699le` }],
  ]),
  de = p(`repeat-2`, [
    [`path`, { d: `m2 9 3-3 3 3`, key: `1ltn5i` }],
    [`path`, { d: `M13 18H7a2 2 0 0 1-2-2V6`, key: `1r6tfw` }],
    [`path`, { d: `m22 15-3 3-3-3`, key: `4rnwn2` }],
    [`path`, { d: `M11 6h6a2 2 0 0 1 2 2v10`, key: `2f72bc` }],
  ]),
  fe = p(`settings-2`, [
    [`path`, { d: `M14 17H5`, key: `gfn3mx` }],
    [`path`, { d: `M19 7h-9`, key: `6i9tg` }],
    [`circle`, { cx: `17`, cy: `17`, r: `3`, key: `18b49y` }],
    [`circle`, { cx: `7`, cy: `7`, r: `3`, key: `dfmy0x` }],
  ]),
  pe = p(`share-2`, [
    [`circle`, { cx: `18`, cy: `5`, r: `3`, key: `gq8acd` }],
    [`circle`, { cx: `6`, cy: `12`, r: `3`, key: `w7nqdw` }],
    [`circle`, { cx: `18`, cy: `19`, r: `3`, key: `1xt0gg` }],
    [
      `line`,
      { x1: `8.59`, x2: `15.42`, y1: `13.51`, y2: `17.49`, key: `47mynk` },
    ],
    [
      `line`,
      { x1: `15.41`, x2: `8.59`, y1: `6.51`, y2: `10.49`, key: `1n3mei` },
    ],
  ]),
  me = p(`star`, [
    [
      `path`,
      {
        d: `M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z`,
        key: `r04s7s`,
      },
    ],
  ]),
  he = p(`user-plus`, [
    [`path`, { d: `M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2`, key: `1yyitq` }],
    [`circle`, { cx: `9`, cy: `7`, r: `4`, key: `nufk8` }],
    [`line`, { x1: `19`, x2: `19`, y1: `8`, y2: `14`, key: `1bvyxn` }],
    [`line`, { x1: `22`, x2: `16`, y1: `11`, y2: `11`, key: `1shjgl` }],
  ]),
  ge = p(`users`, [
    [`path`, { d: `M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2`, key: `1yyitq` }],
    [`path`, { d: `M16 3.128a4 4 0 0 1 0 7.744`, key: `16gr8j` }],
    [`path`, { d: `M22 21v-2a4 4 0 0 0-3-3.87`, key: `kshegd` }],
    [`circle`, { cx: `9`, cy: `7`, r: `4`, key: `nufk8` }],
  ]),
  _e = p(`x`, [
    [`path`, { d: `M18 6 6 18`, key: `1bl5f8` }],
    [`path`, { d: `m6 6 12 12`, key: `d8bk6v` }],
  ]),
  g = (e) => new Date(e + 9 * 36e5).toISOString().slice(0, 10);
function _(e, t) {
  let n = Object.keys(e.goals ?? {})
    .sort()
    .reverse()
    .find((e) => e <= t);
  return n ? e.goals[n] : e.goal;
}
var ve = (e) => Math.floor(e / 3),
  v = (e) => (e < 0 ? 0 : 3 * (e + 1) + Math.floor(e / 3) * 2),
  ye = (e) => b(e.filter((e) => !e.steps)),
  y = (e) =>
    e < 0
      ? `かざぐるま`
      : [
          `花壇`,
          `噴水`,
          `ベンチ`,
          `キャンプ場`,
          `みんなの家`,
          `果樹`,
          `灯台`,
          `キノコの家`,
          `時計台`,
        ][e % 9],
  be = (e) =>
    [`湖畔の広場`, `木もれびの森`, `夕焼けの岬`, `さくらの丘`, `雪あかりの庭`][
      e % 5
    ] + (e >= 5 ? ` ` + (Math.floor(e / 5) + 1) : ``),
  b = (e) =>
    e.reduce(
      (e, t) =>
        e +
        (t.steps
          ? t.steps.length
          : t.habit
            ? Object.entries(t.habit.logs).filter(
                ([e, n]) => n >= _(t.habit, e),
              ).length
            : Number(!!t.done)),
      0,
    );
function xe(e) {
  let t = new Map();
  function n(e) {
    t.set(e, (t.get(e) || 0) + 1);
  }
  for (let t of e)
    if (!t.steps)
      if (t.habit)
        for (let [e, r] of Object.entries(t.habit.logs)) r > 0 && n(e);
      else t.done && n(g(t.done));
  return t;
}
var x = n(),
  Se = [`#c1fa70`, `#bba6ff`, `#ffac82`, `#80d8ff`, `#ff9dcf`, `#ffd563`];
function S({ slot: e = 0, size: t }) {
  return (0, x.jsxs)(`svg`, {
    width: t ?? `100%`,
    height: t ?? `100%`,
    className: `panop`,
    viewBox: `0 0 24 24`,
    shapeRendering: `crispEdges`,
    "aria-label": `パノップ`,
    children: [
      (0, x.jsx)(`path`, {
        fill: `#151925`,
        d: `M6 7h12v2h3v3h2v7h-3v2h-2v2h-4v-2h-4v2H6v-2H4v-2H1v-7h2V9h3z`,
      }),
      (0, x.jsx)(`path`, { fill: `white`, d: `M8 11h3v6H8zm6 0h3v6h-3z` }),
      (0, x.jsx)(`path`, { fill: `#161728`, d: `M9 12h2v4H9zm6 0h2v4h-2z` }),
      (0, x.jsx)(`path`, {
        fill: Se[e % 6],
        d: [
          `M11 8V6H6V4H4V2h6v2h2V2h3V1h6v3h-2v2h-5v2z`,
          `M3 17h17v3H8v3H3v-2h2v-1H3z`,
          `M7 8V3h3v2h4V3h4v5h-5V7h-2v1z`,
          `M1 17v-6h2V8h2V6h14v2h2v3h2v6h-4v-7h-2V8H7v2H5v7z`,
          `M4 10V5h3V3h7v2h3v3h4v2z`,
          `M5 10V6H3V3h3v2h3V3h2V1h2v2h2v2h3V3h3v3h-2v4z`,
        ][e % 6],
      }),
    ],
  });
}
var Ce = (0, x.jsxs)(`g`, {
    children: [
      (0, x.jsx)(`ellipse`, {
        cx: `0`,
        cy: `1`,
        rx: `12`,
        ry: `4`,
        fill: `#418354`,
      }),
      (0, x.jsx)(`path`, { fill: `#714834`, d: `M-3 1v-14h6V1z` }),
      (0, x.jsx)(`path`, { fill: `#c68d4a`, d: `M-2 0v-8h2v8z` }),
      (0, x.jsx)(`path`, {
        fill: `#175443`,
        d: `M-12 -7h-3v-11h3v-6h5v-5H6v3h5v6h4v11h-4v4h-18v-2z`,
      }),
      (0, x.jsx)(`path`, {
        fill: `#389358`,
        d: `M-14 -12v-7h4v-6h5v-6h11v6h4v7h3v6H8v4H2v-4h-5v3h-7v-3z`,
      }),
      (0, x.jsx)(`path`, {
        fill: `#7ac549`,
        d: `M-12 -16v-5h3v-6h5v-4h9v4h3v6H4v3h-6v-3h-3v5zM4 -14h5v2H4z`,
      }),
      (0, x.jsx)(`path`, {
        fill: `#c0e560`,
        d: `M-7 -24v-4h4v-3h6v3h-5v4zM-10 -19h3v2h-3z`,
      }),
    ],
  }),
  we = (0, x.jsxs)(`g`, {
    children: [
      (0, x.jsx)(`path`, { fill: `#45833b`, d: `M0 0v-4h1v3h2v1z` }),
      (0, x.jsx)(`path`, {
        fill: `currentColor`,
        d: `M-1 -2v-1h-1v-2h1v-1h3v1h1v2H2v1z`,
      }),
      (0, x.jsx)(`path`, { fill: `#ffe368`, d: `M0 -5h1v2H0z` }),
    ],
  }),
  C = [
    (0, x.jsxs)(`g`, {
      children: [
        (0, x.jsx)(`path`, { fill: `#92563b`, d: `M0 11h23v8H0z` }),
        (0, x.jsx)(`path`, { fill: `#efb761`, d: `M0 12h23v2H0z` }),
        [3, 7, 11, 15, 19].map((e, t) =>
          (0, x.jsx)(
            `g`,
            {
              color: t % 2 ? `#ff6172` : `#fff`,
              transform:
                `translate(` + e + ` ` + (t % 2 ? 10 : 12) + `) scale(1.4)`,
              children: we,
            },
            e,
          ),
        ),
      ],
    }),
    (0, x.jsxs)(`g`, {
      children: [
        (0, x.jsx)(`ellipse`, {
          cx: `12`,
          cy: `16`,
          rx: `12`,
          ry: `5`,
          fill: `#647487`,
        }),
        (0, x.jsx)(`ellipse`, {
          cx: `12`,
          cy: `14`,
          rx: `12`,
          ry: `5`,
          fill: `#ffe5b0`,
        }),
        (0, x.jsx)(`ellipse`, {
          cx: `12`,
          cy: `14`,
          rx: `10`,
          ry: `3`,
          fill: `#55cced`,
        }),
        (0, x.jsx)(`path`, {
          stroke: `#c7ffff`,
          strokeWidth: `2`,
          fill: `none`,
          d: `M4 13Q5 -3 12 12Q18 -3 20 13M12 13V1`,
        }),
        (0, x.jsx)(`path`, { fill: `#c09575`, d: `M9 9h6v6H9z` }),
      ],
    }),
    (0, x.jsxs)(`g`, {
      children: [
        (0, x.jsx)(`path`, {
          stroke: `#593934`,
          strokeWidth: `2`,
          d: `M4 6v14M19 6v14`,
        }),
        (0, x.jsx)(`path`, { fill: `#c56837`, d: `M1 4h21v7H1zM0 13h23v4H0z` }),
        (0, x.jsx)(`path`, { stroke: `#ffce75`, d: `M1 5h21M1 8h21M0 13h23` }),
      ],
    }),
    (0, x.jsxs)(`g`, {
      children: [
        (0, x.jsx)(`path`, { fill: `#ffbc45`, d: `M0 19L8 3h9l7 16z` }),
        (0, x.jsx)(`path`, { fill: `#e76837`, d: `M0 19L8 3l8 16z` }),
        (0, x.jsx)(`path`, { fill: `#542f37`, d: `M4 19l4-10 4 10z` }),
      ],
    }),
    (0, x.jsxs)(`g`, {
      children: [
        (0, x.jsx)(`path`, { fill: `#ffe1a3`, d: `M2 7h20v14H2z` }),
        (0, x.jsx)(`path`, { fill: `#aa4137`, d: `M0 10L12 0l12 10z` }),
        (0, x.jsx)(`path`, {
          fill: `#764238`,
          d: `M5 13h5v8H5zM14 13h5v5h-5z`,
        }),
        (0, x.jsx)(`path`, { fill: `#fff889`, d: `M15 14h3v3h-3z` }),
      ],
    }),
    (0, x.jsxs)(`g`, {
      children: [
        (0, x.jsx)(`ellipse`, {
          cx: `12`,
          cy: `21`,
          rx: `7`,
          ry: `1.6`,
          fill: `#356333`,
          opacity: `.55`,
        }),
        (0, x.jsx)(`path`, {
          stroke: `#70452f`,
          strokeWidth: `2`,
          d: `M12 8v13`,
        }),
        (0, x.jsxs)(`g`, {
          className: `wind`,
          children: [
            [`#fa5653`, `#ffe074`, `#67c6ff`, `#fff6dc`].map((e, t) =>
              (0, x.jsx)(
                `path`,
                {
                  transform: `rotate(` + t * 90 + ` 12 9)`,
                  d: `M12 9L5 2h7l2 4z`,
                  fill: e,
                  stroke: `#563d43`,
                  strokeWidth: `.5`,
                },
                e,
              ),
            ),
            (0, x.jsx)(`circle`, {
              cx: `12`,
              cy: `9`,
              r: `1.7`,
              fill: `#703646`,
            }),
          ],
        }),
      ],
    }),
  ];
C.push(
  (0, x.jsxs)(`g`, {
    children: [
      (0, x.jsx)(`path`, { fill: `#824128`, d: `M10 20V8h4v12z` }),
      (0, x.jsx)(`path`, {
        fill: `#308742`,
        d: `M1 14V6h4V2h14v4h4v8h-4v3H5v-3z`,
      }),
      (0, x.jsx)(`path`, {
        fill: `#f75539`,
        d: `M6 6h3v3H6zm8 4h4v3h-4zm0-7h3v3h-3z`,
      }),
    ],
  }),
  (0, x.jsxs)(`g`, {
    children: [
      (0, x.jsx)(`path`, { fill: `#fff4bf`, d: `M6 21L9 4h6l3 17z` }),
      (0, x.jsx)(`path`, {
        fill: `#da5242`,
        d: `M7 14h10v4H7zM6 7h12v4H6zM4 3l8-5 8 5z`,
      }),
      (0, x.jsx)(`path`, { fill: `#ffdd60`, d: `M8 3h8v4H8z` }),
    ],
  }),
  (0, x.jsxs)(`g`, {
    children: [
      (0, x.jsx)(`path`, { fill: `#ffe097`, d: `M4 20V9h16v11z` }),
      (0, x.jsx)(`path`, {
        fill: `#ea5450`,
        d: `M0 12V7h3V4h4V1h10v3h4v3h3v5z`,
      }),
      (0, x.jsx)(`path`, { fill: `#fff`, d: `M5 6h3v3H5zm9-3h3v3h-3z` }),
      (0, x.jsx)(`path`, { fill: `#764539`, d: `M10 15h4v6h-4z` }),
    ],
  }),
  (0, x.jsxs)(`g`, {
    children: [
      (0, x.jsx)(`path`, { fill: `#934a32`, d: `M6 21V6h12v15z` }),
      (0, x.jsx)(`path`, { fill: `#304969`, d: `M2 6l10-8 10 8z` }),
      (0, x.jsx)(`circle`, { cx: `12`, cy: `11`, r: `5`, fill: `#ffefcd` }),
      (0, x.jsx)(`path`, { d: `M12 7v4h3`, fill: `none`, stroke: `#293250` }),
    ],
  }),
);
function Te(e) {
  return C[e < 0 ? 5 : e % 9 < 5 ? e % 9 : (e % 9) + 1];
}
function Ee({ index: e }) {
  return (0, x.jsx)(`svg`, {
    viewBox: `0 -2 24 26`,
    width: `38`,
    height: `38`,
    "aria-hidden": `true`,
    children: Te(e),
  });
}
var De = `M-60 -14h6v-12h10v-9h14v-6h17v-4h30v4h17v6h14v8h9v12h5v29h-6v11h-9v8H34v6H18v5h-34v-4h-17v-6h-13v-7h-9V15h-5Z`,
  w = `M-30 -6h4v-6h7v-4h10v-2h20v2h9v4h6v5h4V6h-4v6h-7v4H9v2h-20v-2h-9v-4h-6V7h-4Z`,
  T = [
    [37, 65],
    [198, 63],
    [201, 122],
  ],
  E = [
    [48, 65],
    [143, 122],
    [188, 62],
  ],
  D = [
    [`#8dcc54`, `#b6df69`, `#317caa`],
    [`#62b96e`, `#9dd874`, `#309595`],
    [`#efa663`, `#ffd487`, `#8b88be`],
    [`#e4a6bc`, `#fbdac1`, `#ae79ae`],
    [`#97c9d6`, `#e4f7fb`, `#6898c9`],
  ];
function Oe({
  reaction: e,
  slots: t,
  layout: n = [],
  choose: r,
  place: i,
  moving: a,
  zone: o = 0,
  island: s = !1,
  ready: c = !1,
  opening: l = !1,
  plant: u,
}) {
  let d = o
      ? [
          [65, 85],
          [120, 72],
          [159, 82],
          [20, 94],
          [200, 100],
          [53, 108],
        ]
      : [
          [101, 82],
          [24, 83],
          [187, 83],
          [34, 109],
          [170, 112],
          [14, 107],
        ],
    f = o ? E : T,
    p = o % 5,
    [ee, te, m] = D[p],
    h = s || l,
    ne = (e) => ({ left: f[e][0] / 2.4 + `%`, top: f[e][1] / 1.85 + `%` });
  return (0, x.jsxs)(`div`, {
    className: `park world` + (h ? ` closeup` : ``),
    "aria-label": h ? `はじまりの島` : `みんなの公園`,
    children: [
      (0, x.jsxs)(`svg`, {
        viewBox: `0 0 240 185`,
        shapeRendering: `crispEdges`,
        "aria-label": h ? `湖に浮かぶ小島` : `パノップたちの広場`,
        children: [
          (0, x.jsxs)(`defs`, {
            children: [
              (0, x.jsx)(`g`, { id: `oak`, children: Ce }),
              (0, x.jsx)(`g`, { id: `petal`, children: we }),
            ],
          }),
          (0, x.jsxs)(`g`, {
            className: `camera`,
            children: [
              (0, x.jsxs)(
                `g`,
                {
                  className: o ? `terrain` : ``,
                  children: [
                    (0, x.jsx)(`rect`, {
                      width: `240`,
                      height: `185`,
                      fill: ee,
                    }),
                    (0, x.jsx)(`path`, {
                      fill: te,
                      d: `M0 48h42V34h96v7h72v8h30v83h-32v15H66v-9H22v-12H0z`,
                    }),
                    Array.from({ length: 245 }, (e, t) =>
                      (0, x.jsx)(
                        `rect`,
                        {
                          x: (t * 71 + o * 7) % 241,
                          y: (t * t * 19 + t) % 153,
                          width: (t % 3) + 1,
                          height: `1`,
                          fill: t % 3 ? `#ffffad` : `#477f4a`,
                          opacity: `.45`,
                        },
                        t,
                      ),
                    ),
                    o > 0 &&
                      (0, x.jsx)(`path`, {
                        d:
                          `M` +
                          (70 + ((o * 9) % 65)) +
                          ` 0Q64 53 100 92T90 190`,
                        stroke: m,
                        strokeWidth: `24`,
                        fill: `none`,
                      }),
                    (0, x.jsx)(`path`, {
                      d: `M-8 103Q42 82 115 93T247 88`,
                      stroke: `#e1aa6a`,
                      strokeWidth: `16`,
                      fill: `none`,
                    }),
                    (0, x.jsx)(`path`, {
                      d: `M-8 103Q42 82 115 93T247 88`,
                      stroke: `#ffe4a7`,
                      strokeWidth: `13`,
                      fill: `none`,
                    }),
                    o > 0 &&
                      (0, x.jsxs)(`g`, {
                        children: [
                          (0, x.jsx)(`rect`, {
                            x: `69`,
                            y: `80`,
                            width: `52`,
                            height: `21`,
                            fill: `#804632`,
                          }),
                          Array.from({ length: 8 }, (e, t) =>
                            (0, x.jsx)(
                              `rect`,
                              {
                                x: 71 + t * 6,
                                y: `82`,
                                width: `5`,
                                height: `17`,
                                fill: `#e9ac63`,
                              },
                              t,
                            ),
                          ),
                        ],
                      }),
                    (0, x.jsxs)(`g`, {
                      style: {
                        filter: [
                          `none`,
                          `hue-rotate(38deg)`,
                          `hue-rotate(-65deg)`,
                          `hue-rotate(228deg) saturate(.67) brightness(1.4)`,
                          `hue-rotate(85deg) saturate(.45) brightness(1.4)`,
                        ][p],
                      },
                      children: [
                        [13, 30, 47, 171, 188, 204].map((e) =>
                          (0, x.jsx)(
                            `g`,
                            {
                              children: Array.from({ length: 13 }, (t, n) =>
                                (0, x.jsx)(
                                  `use`,
                                  {
                                    href: `#oak`,
                                    x: n * 21 + (e % 17) - 10,
                                    y: e + ((n * 11 + o * 7) % 8),
                                  },
                                  n,
                                ),
                              ),
                            },
                            e,
                          ),
                        ),
                        [0, 233].map((e) =>
                          (0, x.jsxs)(
                            `g`,
                            {
                              children: [
                                (0, x.jsx)(`use`, {
                                  href: `#oak`,
                                  x: e,
                                  y: `74`,
                                }),
                                (0, x.jsx)(`use`, {
                                  href: `#oak`,
                                  x: e,
                                  y: `139`,
                                }),
                              ],
                            },
                            e,
                          ),
                        ),
                      ],
                    }),
                    Array.from({ length: 29 }, (e, t) =>
                      (0, x.jsx)(
                        `use`,
                        {
                          href: `#petal`,
                          color: [`#fff`, `#f97f89`, `#ffb938`][t % 3],
                          x:
                            [18, 157, 72, 211, 133, 54][t % 6] + ((t * 7) % 17),
                          y: [79, 73, 66, 88, 132, 128][t % 6] + ((t * 13) % 8),
                        },
                        t,
                      ),
                    ),
                    !o &&
                      (0, x.jsxs)(`g`, {
                        transform: `translate(120 91)`,
                        children: [
                          (0, x.jsx)(`path`, {
                            d: De,
                            fill: `#ffda8c`,
                            transform: `scale(1.09)`,
                          }),
                          (0, x.jsx)(`path`, {
                            d: De,
                            fill: `#84ede0`,
                            transform: `scale(1.04)`,
                          }),
                          (0, x.jsx)(`path`, { d: De, fill: `#44c1cd` }),
                          (0, x.jsx)(`path`, {
                            d: De,
                            fill: `#33a8c3`,
                            transform: `scale(.92)`,
                          }),
                          Array.from({ length: 58 }, (e, t) =>
                            (0, x.jsx)(
                              `path`,
                              {
                                className: `ripples`,
                                d:
                                  `M` +
                                  (((t * 31) % 99) - 49) +
                                  ` ` +
                                  (((t * 19) % 65) - 32) +
                                  `h8`,
                                stroke: t % 3 ? `#83dfdf` : `#d5ffff`,
                                strokeDasharray: `3 6`,
                                opacity: `.7`,
                                strokeWidth: `.7`,
                              },
                              t,
                            ),
                          ),
                          [-40, 38, -30, 23].map((e, t) =>
                            (0, x.jsxs)(
                              `g`,
                              {
                                transform:
                                  `translate(` +
                                  e +
                                  ` ` +
                                  [-14, 15, 23, -23][t] +
                                  `)`,
                                children: [
                                  (0, x.jsx)(`ellipse`, {
                                    rx: `4`,
                                    ry: `2`,
                                    fill: `#71c94f`,
                                  }),
                                  (0, x.jsx)(`use`, {
                                    href: `#petal`,
                                    color: `#ff8ba8`,
                                    transform: `scale(.7)`,
                                  }),
                                ],
                              },
                              e,
                            ),
                          ),
                          (0, x.jsxs)(`g`, {
                            className: `footbridge`,
                            children: [
                              (0, x.jsx)(`rect`, {
                                x: `28`,
                                y: `-5`,
                                width: `41`,
                                height: `12`,
                                fill: `#834932`,
                              }),
                              Array.from({ length: 8 }, (e, t) =>
                                (0, x.jsx)(
                                  `rect`,
                                  {
                                    x: 29 + t * 5,
                                    y: `-4`,
                                    width: `4`,
                                    height: `10`,
                                    fill: `#e6a052`,
                                  },
                                  t,
                                ),
                              ),
                            ],
                          }),
                          (0, x.jsx)(`path`, {
                            d: w,
                            fill: `#80e6da`,
                            transform: `translate(0 2) scale(1.09)`,
                          }),
                          (0, x.jsx)(`path`, {
                            d: w,
                            fill: `#bd804d`,
                            transform: `translate(0 2)`,
                          }),
                          (0, x.jsx)(`path`, { d: w, fill: `#ffdf97` }),
                          (0, x.jsx)(`path`, {
                            d: w,
                            fill: `#91c957`,
                            transform: `translate(0 -1) scale(.95 .9)`,
                          }),
                          (0, x.jsx)(`path`, {
                            d: w,
                            fill: `#bce367`,
                            transform: `translate(0 -2) scale(.88 .75)`,
                          }),
                          [-22, -18, -3, 17, 20, 0].map((e, t) =>
                            (0, x.jsx)(
                              `use`,
                              {
                                href: `#petal`,
                                transform:
                                  `translate(` +
                                  e +
                                  ` ` +
                                  [-5, -7, 11, 9, 7, -11][t] +
                                  `) scale(.66)`,
                                color: t % 2 ? `#fff` : `#ffaf38`,
                              },
                              t,
                            ),
                          ),
                          s
                            ? (0, x.jsx)(`ellipse`, {
                                cx: `10`,
                                cy: `1`,
                                rx: `9`,
                                ry: `5`,
                                fill: `#629e43`,
                                stroke: `#fffbd0`,
                                strokeDasharray: `2 1`,
                              })
                            : (0, x.jsx)(`g`, {
                                transform: `translate(0 -15) scale(.81)`,
                                children: (0, x.jsx)(`g`, {
                                  className: `land`,
                                  children: Te(-1),
                                }),
                              }),
                        ],
                      }),
                    f.map(([e, t], r) => {
                      let i = n.indexOf(o * 3 + r);
                      return (0, x.jsx)(
                        `g`,
                        {
                          transform: `translate(` + e + ` ` + t + `)`,
                          children:
                            i < 0
                              ? (0, x.jsx)(`ellipse`, {
                                  rx: `12`,
                                  ry: `5`,
                                  fill: `#28492724`,
                                  stroke: `#fffa`,
                                  strokeDasharray: `3 2`,
                                })
                              : (0, x.jsx)(
                                  `g`,
                                  {
                                    transform: `translate(-12 -11)`,
                                    style: {
                                      filter:
                                        `hue-rotate(` +
                                        Math.floor(i / 9) * 42 +
                                        `deg)`,
                                    },
                                    children: (0, x.jsx)(`g`, {
                                      className: `land`,
                                      children: Te(i),
                                    }),
                                  },
                                  i,
                                ),
                        },
                        r,
                      );
                    }),
                  ],
                },
                o,
              ),
              t.slice(0, 6).map((t, n) => {
                let r = e?.slot === t ? e.kind : e?.from === t ? `wave` : ``;
                return (0, x.jsx)(
                  `g`,
                  {
                    transform: `translate(` + d[n][0] + ` ` + d[n][1] + `)`,
                    children: (0, x.jsxs)(`g`, {
                      className: !o && !n ? `isleWalk` : `walk`,
                      style: { animationDelay: -n * 2.3 + `s` },
                      children: [
                        (0, x.jsx)(`ellipse`, {
                          cx: `8`,
                          cy: `15`,
                          rx: `8`,
                          ry: `2`,
                          fill: `#745631`,
                          opacity: `.35`,
                        }),
                        (0, x.jsxs)(
                          `g`,
                          {
                            children: [
                              (0, x.jsx)(`g`, {
                                className: r ? `react ` + r : `hop`,
                                children: (0, x.jsx)(S, { slot: t, size: 16 }),
                              }),
                              r &&
                                (0, x.jsxs)(`g`, {
                                  className: `speech`,
                                  style: h
                                    ? {
                                        scale: `0.65`,
                                        transformOrigin: `8px 0px`,
                                      }
                                    : void 0,
                                  shapeRendering: `geometricPrecision`,
                                  children: [
                                    (0, x.jsx)(`path`, {
                                      fill: `#fffde9`,
                                      stroke: `#203825`,
                                      strokeWidth: `.6`,
                                      d: `M3 -25h10q4 0 4 4v7q0 4-4 4h-2l-4 4v-4H3q-4 0-4-4v-7q0-4 4-4Z`,
                                    }),
                                    (0, x.jsx)(`text`, {
                                      textAnchor: `middle`,
                                      x: `8`,
                                      y: `-13.5`,
                                      fontSize: `11`,
                                      fontWeight: `900`,
                                      fill: r === `win` ? `#ee9200` : `#193322`,
                                      children: {
                                        new: `!`,
                                        ask: `?`,
                                        win: `★`,
                                        wave: `♪`,
                                        note: `✓`,
                                        undo: `…`,
                                      }[r],
                                    }),
                                    r === `win` &&
                                      [-1, 1].map((e) =>
                                        (0, x.jsx)(
                                          `path`,
                                          {
                                            className: `spark`,
                                            fill: `#fff881`,
                                            stroke: `#b77615`,
                                            strokeWidth: `.4`,
                                            transform:
                                              `translate(` +
                                              (8 + e * 15) +
                                              ` -5)`,
                                            d: `M0 -5L1 -1L4 0L1 1L0 5L-1 1L-4 0L-1 -1Z`,
                                          },
                                          e,
                                        ),
                                      ),
                                  ],
                                }),
                            ],
                          },
                          r ? e?.key : `idle`,
                        ),
                      ],
                    }),
                  },
                  t,
                );
              }),
            ],
          }),
        ],
      }),
      s &&
        u &&
        (0, x.jsx)(`button`, {
          className: `isleSlot` + (c ? ` available` : ``),
          "aria-label": c ? `島にかざぐるまを置く` : `かざぐるまの獲得条件`,
          onClick: u,
          children: c
            ? `＋`
            : (0, x.jsxs)(`svg`, {
                width: `17`,
                height: `19`,
                viewBox: `0 0 18 20`,
                children: [
                  (0, x.jsx)(`path`, {
                    d: `M4 9V6a5 5 0 0110 0v3`,
                    fill: `none`,
                    stroke: `currentColor`,
                    strokeWidth: `2`,
                  }),
                  (0, x.jsx)(`rect`, {
                    x: `1`,
                    y: `8`,
                    width: `16`,
                    height: `11`,
                    rx: `3`,
                    fill: `currentColor`,
                  }),
                ],
              }),
        }),
      !h &&
        r &&
        f.map((e, t) => {
          let s = o * 3 + t,
            c = n.indexOf(s);
          return i
            ? c === a || (a === n.length && c >= 0)
              ? null
              : (0, x.jsx)(
                  `button`,
                  {
                    className: `spot`,
                    "aria-label": `配置場所 ` + (s + 1),
                    style: ne(t),
                    onClick: () => i(s),
                    children: `＋`,
                  },
                  t,
                )
            : c < 0
              ? null
              : (0, x.jsx)(
                  `button`,
                  {
                    className: `mapItem`,
                    "aria-label": y(c) + `を移動`,
                    onClick: () => r(c),
                    style: ne(t),
                  },
                  t,
                );
        }),
    ],
  });
}
var O = `みんなの有言実行公園`,
  ke = (e) => (e ? b(e.items.filter((t) => t.owner === e.side && t.steps)) : 0),
  k = (e) =>
    Math.abs(e) < 864e5
      ? `1970-01-01T00:00`
      : new Date(e - new Date(e).getTimezoneOffset() * 6e4)
          .toISOString()
          .slice(0, 16);
function Ae({ loginPath: e }) {
  let [t, n] = (0, l.useState)(!1),
    [r, i] = (0, l.useState)(0),
    [a, o] = (0, l.useState)(null),
    [s, c] = (0, l.useState)(``),
    [u, d] = (0, l.useState)(``),
    [f, p] = (0, l.useState)(`未完了`),
    [Ce, we] = (0, l.useState)(!1),
    [C, Te] = (0, l.useState)(!1),
    [De, w] = (0, l.useState)(!1),
    [T, E] = (0, l.useState)(0),
    [D, Ae] = (0, l.useState)(``),
    [A, j] = (0, l.useState)(``),
    [je, Me] = (0, l.useState)(``),
    [M, Ne] = (0, l.useState)(-1),
    [Pe, Fe] = (0, l.useState)(``);
  (0, l.useEffect)(() => {
    if (!A) return;
    let e = setTimeout(() => j(``), 3e3);
    return () => clearTimeout(e);
  }, [A]);
  let [N, Ie] = (0, l.useState)(),
    [Le, Re] = (0, l.useState)(!1),
    [ze, P] = (0, l.useState)(!1),
    [Be, F] = (0, l.useState)(0),
    [I, Ve] = (0, l.useState)(!1),
    [He, Ue] = (0, l.useState)(!1),
    [We, L] = (0, l.useState)([]),
    Ge = (0, l.useRef)(null),
    Ke = (0, l.useRef)(null),
    qe = (0, l.useRef)(0);
  (0, l.useEffect)(() => {
    if (!N) return;
    let e = setTimeout(() => Ie(void 0), 2300);
    return () => clearTimeout(e);
  }, [N]);
  function Je(e, t, n) {
    let r = Ke.current;
    if (((Ke.current = e), !r || r.code !== e.code)) return;
    let i = e.items.find((t) => t.owner === e.side && t.steps),
      a = r.items.find((e) => e.owner === r.side && e.steps),
      o = e.layout?.length || 0,
      s = r.layout?.length || 0;
    i?.windmillAt && !a?.windmillAt
      ? (F(0), Ve(!0), L([]), P(!1), window.scrollTo({ top: 0 }))
      : i && !i.windmillAt
        ? i.steps?.length === 4 && a?.steps?.length !== 4 && L([-1])
        : (ye(e.items) >= v(o)
            ? (o !== s || ye(r.items) < v(o)) && L([o])
            : L([]),
          o !== s && t === `get` && Ne(-1),
          ve(o) > ve(s) && (Ue(!0), t === `place` && F(ve(s))));
    let c = new Map(r.items.map((e) => [e.id, e])),
      l = g(Date.now()),
      u = n
        ? [...e.items].sort((e, t) => Number(t.id === n) - Number(e.id === n))
        : e.items;
    for (let r of u) {
      let i = c.get(r.id),
        a;
      if (
        (i
          ? r.ping > i.ping
            ? (a = `ask`)
            : b([r]) === b([i])
              ? r.habit &&
                (i.habit?.logs[l] !== r.habit.logs[l] ||
                  (t === `log` && r.id === n)) &&
                (a = `note`)
              : (a = b([r]) > b([i]) ? `win` : `undo`)
          : (a = `new`),
        a)
      ) {
        (Ie({
          kind: a,
          slot: r.owner,
          from: a === `ask` ? r.from : void 0,
          key: Date.now(),
        }),
          t !== `get` && (P(!1), window.scrollTo({ top: 0 })),
          a === `ask` &&
            j(
              r.owner === e.side
                ? `「` + r.title + `」の進捗どうなった？`
                : Ye(e, r.owner) + `に進捗を聞きました`,
            ));
        break;
      }
    }
  }
  function Ye(e, t) {
    return e.people.find((e) => e.slot === t)?.name || `メンバー`;
  }
  let Xe = (0, l.useRef)(!1);
  async function R(e, t = {}) {
    if (Xe.current) {
      e !== `get` && d(`同期中です。もう一度押してください。`);
      return;
    }
    ((Xe.current = !0), e !== `get` && (Te(!0), d(``)));
    try {
      let r = await fetch(`/api`, {
        method: `POST`,
        headers: { "Content-Type": `application/json` },
        body: JSON.stringify({ act: e, ...t }),
      });
      if (r.status === 401) {
        (n(!0), o(null), we(!0), d(``));
        return;
      }
      if ((n(!1), !r.ok))
        throw Error(
          r.status === 401
            ? `ログインして再読み込みしてください。`
            : e === `join`
              ? `コードが無効か、すでに参加済みです。`
              : `更新できませんでした。期限や最新の状態を確認してください。`,
        );
      let i = await r.json();
      if (e === "reset") {
        location.replace("/");
        return;
      }
      i ? Je(i, e, t.id) : ((Ke.current = null), L([]));
      let s = ke(i),
        l = ke(a);
      if (
        (i &&
          s > l &&
          e !== `get` &&
          (j(
            (s === 1
              ? `名前が決まったね！`
              : e === `visit`
                ? `はじめの一歩、達成！`
                : ``) +
              ` ★ ＋` +
              (s - l),
          ),
          e !== `add` &&
            e !== `habit` &&
            Ie({ kind: `win`, slot: i.side, key: Date.now() }),
          P(!1),
          window.scrollTo({ top: 0 })),
        i && a && (e === `log` || e === `check`))
      ) {
        let e = b(a.items);
        j(b(i.items) > e ? `目標達成！ スタンプ ＋1` : `記録を更新しました`);
      }
      (e === `place` &&
        (j(y(t.index) + `を配置しました`),
        Ie({ kind: `win`, slot: i.side, key: Date.now() })),
        i || (F(0), Ve(!1), Ue(!1)),
        o(i),
        we(!0),
        e !== `get` &&
          (Ne(-1),
          [`habit`, `add`, `join`, `leave`].includes(e) &&
            (E(0), (V !== i?.side || ![`habit`, `add`].includes(e)) && H(-1)),
          e !== `visit` && c(``),
          [`join`, `leave`, `add`].includes(e) &&
            (p(`未完了`),
            $e(``),
            history.replaceState(null, ``, location.pathname))),
        e === `get` &&
          d((e) =>
            e.startsWith(`ログイン`) || e.startsWith(`同期`) ? `` : e,
          ));
    } catch (t) {
      d(
        e === `get` && !String(t).includes(`ログイン`)
          ? `同期できません。再接続中です。`
          : String(t.message),
      );
    } finally {
      ((Xe.current = !1), Te(!1));
    }
  }
  (0, l.useEffect)(() => {
    (i(Date.now()), R(`get`));
    let e = setInterval(() => {
      (i(Date.now()), document.hidden || R(`get`));
    }, 1e4);
    return () => clearInterval(e);
  }, []);
  let z = a ?? { people: [], items: [], side: -1, code: `` },
    Ze = a?.people.find((e) => e.slot === a.side)?.name,
    B = (e) => {
      ((e === `items` || e === `history` || e === `share`) && Fe(``),
        (e === `add` || e === `habit`) && Re(e === `habit`),
        c(e === `habit` ? `add` : e),
        w(!1),
        Ce && d(``));
    },
    [V, H] = (0, l.useState)(-1),
    [Qe, $e] = (0, l.useState)(``),
    [et, tt] = (0, l.useState)(``);
  ((0, l.useEffect)(() => {
    function e() {
      let e = new URLSearchParams(location.hash.slice(1)).get(`join`);
      if (new URLSearchParams(location.search).has(`resume`)) {
        let t = sessionStorage.getItem(`startMode`);
        (sessionStorage.removeItem(`startMode`),
          t === `join` && c(`join`),
          (e ||= sessionStorage.getItem(`pendingJoin`)),
          sessionStorage.removeItem(`pendingJoin`),
          history.replaceState(null, ``, `/`));
      }
      e && /^[a-f0-9]{16}$/i.test(e) && ($e(e), c(`join`));
    }
    return (
      e(),
      window.addEventListener(`hashchange`, e),
      () => window.removeEventListener(`hashchange`, e)
    );
  }, []),
    (0, l.useEffect)(() => {
      (tt(``), w(!1));
    }, [s]));
  let U = [...z.people].sort(
      (e, t) => Number(t.slot === z.side) - Number(e.slot === z.side),
    ),
    W = U.find((e) => e.slot === V),
    nt = z.items.filter((e) => !e.steps && (!W || e.owner === V)),
    rt = z.items.find((e) => e.owner === z.side && e.steps),
    it = rt?.steps?.length,
    at = z.items.filter((e) => !e.steps && e.owner === z.side),
    ot = !!rt && !rt.windmillAt,
    st = ot && it === 4,
    G = !it || it === 4 ? 0 : it === 1 ? 1 : it === 2 ? 3 : b(at) > 0 ? 5 : 4,
    ct = Math.min(5, ke(z) + Number(it === 4 || b(at) > 0)),
    lt = G > 0 && (!W || V === z.side);
  function ut() {
    (E(0), B(`history`), G === 5 && !C && R(`visit`));
  }
  let dt = nt.filter((e) => !e.habit),
    ft = nt.filter((e) => e.habit),
    K = z.items.find((e) => e.id === je),
    q = g(r),
    pt = ye(z.items),
    mt = z.layout || [],
    J = mt.length,
    Y = ve(J),
    ht = J === M,
    X = Math.min(Be, Y),
    Z =
      a && (!s || (We[0] === -1 && s === `history`)) && M < 0 && !I && !He
        ? We[0]
        : void 0,
    gt = pt >= v(J);
  ((0, l.useEffect)(() => {
    if (!I) return;
    let e = setTimeout(() => {
      (Ve(!1), j(`みんなの公園が広がった！`));
    }, 1050);
    return () => clearTimeout(e);
  }, [I]),
    (0, l.useEffect)(() => {
      if (!He || s || M >= 0) return;
      let e = setTimeout(() => {
          (F(Y), j(be(Y) + `が開きました！`));
        }, 800),
        t = setTimeout(() => Ue(!1), 2700);
      return () => {
        (clearTimeout(e), clearTimeout(t));
      };
    }, [He, Y, s, M]));
  function _t(e) {
    (F(ve(mt[e] ?? J)), Ne(e), B(``), P(!1), window.scrollTo({ top: 0 }));
  }
  function vt() {
    st ? C || R(`place`, { index: -1, pos: -1 }) : B(`island`);
  }
  (0, l.useEffect)(() => {
    if (Z === void 0) return;
    let e = Ge.current,
      t = setTimeout(() => e?.showModal(), 450);
    return () => {
      (clearTimeout(t), e?.close());
    };
  }, [Z]);
  function yt(e) {
    (Z === -1 && c(``),
      L((e) => e.slice(1)),
      j(``),
      P(!1),
      window.scrollTo({ top: 0 }),
      e && Z !== void 0 && (Z === -1 ? vt() : _t(Z)));
  }
  let bt = s === `history` ? xe(nt) : new Map(),
    xt = Date.parse(q) + (((7 - new Date(q).getUTCDay()) % 7) - 84 * T) * 864e5,
    St = Array.from({ length: 84 }, (e, t) => g(xt - (83 - t) * 864e5));
  function Ct(e, t) {
    (Me(e), Ae(t), B(`log`));
  }
  let Q = Pe || q,
    wt = dt.filter((e) => e.done && g(e.done) === Q),
    Tt = (e) => (e.habit ? (e.habit.logs[q] || 0) >= _(e.habit, q) : !!e.done),
    Et = nt.filter((e) => !e.habit?.retired),
    Dt = Et.filter((e) => !Tt(e)).sort(
      (e, t) => (e.due || 1 / 0) - (t.due || 1 / 0),
    ),
    Ot = Dt.filter((e) => e.due && g(e.due) > q),
    kt = Dt.filter((e) => !e.due || g(e.due) <= q),
    At = Et.filter((e) => Tt(e) && (e.habit || g(e.done) === q)),
    jt = ot ? [z.side] : U.map((e) => e.slot);
  if (!ot && N)
    for (let e of [N.from, N.slot])
      e !== void 0 &&
        jt.indexOf(e) >= 6 &&
        jt.unshift(...jt.splice(jt.indexOf(e), 1));
  let $ = (e) => U.find((t) => t.slot === e)?.name || `メンバー`,
    Mt = (e) => Se[e % Se.length],
    Nt = r && a ? location.origin + `/#join=` + a.code : ``,
    Pt = [
      O + `｜未完了 ` + Dt.length + `件`,
      ...Dt.map(
        (e) =>
          $(e.owner) +
          ` ・ ` +
          e.title +
          `（` +
          (e.habit ? `毎日` : k(e.due).replace(`T`, ` `)) +
          `）`,
      ),
    ].join(`
`);
  async function Ft(e, t = ``, n = !1) {
    if ((d(``), w(!1), !n && navigator.share))
      try {
        await navigator.share({
          title: `Panopark`,
          text: e,
          ...(t ? { url: t } : {}),
        });
        return;
      } catch (e) {
        if (e.name === `AbortError`) return;
      }
    let r = [e, t].filter(Boolean).join(`
`);
    try {
      (await navigator.clipboard.writeText(r), w(!0));
    } catch {
      tt(r);
    }
  }
  let It = x.jsx("button", {
      onClick: () => location.replace("/"),
      children: "最初に戻る",
    }),
    Lt = (e, t) =>
      a
        ? R(e, { id: t, previous: a.items.find((i) => i.id === t)?.done })
        : B(`join`),
    Rt = () => B(a ? `invite` : `join`);
  function zt(e) {
    let t = e.habit,
      n = Tt(e),
      i = e.owner !== z.side,
      a = !!e.ping && r - e.ping < 36e5,
      o = !t && !n && e.due < r;
    return (0, x.jsxs)(
      `div`,
      {
        className: `row`,
        children: [
          (0, x.jsx)(`button`, {
            className: `box`,
            "aria-label": e.title + (n ? `を未完了に戻す` : `を完了にする`),
            disabled: i || C,
            "aria-pressed": n,
            onClick: () =>
              t
                ? R(`log`, { id: e.id, date: q, value: n ? 0 : _(t, q) })
                : Lt(`check`, e.id),
            children: n && (0, x.jsx)(m, { size: 17 }),
          }),
          (0, x.jsxs)(`div`, {
            className: `task`,
            children: [
              (0, x.jsxs)(`button`, {
                className: `summary`,
                onClick: () => {
                  (Me(e.id), t && !i ? Ct(e.id, q) : B(`task`));
                },
                children: [
                  (0, x.jsx)(`span`, {
                    className: n ? `done` : ``,
                    children: e.title,
                  }),
                  t
                    ? (0, x.jsxs)(`small`, {
                        children: [
                          (0, x.jsx)(de, { size: 15 }),
                          `毎日　`,
                          (_(t, q) !== 1 || t.unit !== `回`) &&
                            (t.logs[q] || 0) + `/` + _(t, q) + t.unit,
                        ],
                      })
                    : (0, x.jsxs)(`small`, {
                        className: o ? `red` : ``,
                        children: [
                          (0, x.jsx)(ie, { size: 15 }),
                          g(e.due) === q
                            ? ``
                            : k(e.due).slice(5, 10).replace(`-`, `/`),
                          ` `,
                          k(e.due).slice(-5),
                          ` `,
                          o
                            ? `期限超過`
                            : n && e.done > e.due
                              ? `期限後に完了`
                              : ``,
                        ],
                      }),
                ],
              }),
              i &&
                !n &&
                (0, x.jsxs)(`button`, {
                  className: `askBtn`,
                  disabled: a || C,
                  onClick: () => Lt(`ping`, e.id),
                  children: [
                    (0, x.jsx)(ee, { size: 14 }),
                    a ? `送信済み` : `進捗どうなった？`,
                  ],
                }),
              !i &&
                !n &&
                a &&
                (0, x.jsxs)(`small`, {
                  children: [$(e.from ?? -1), `から「進捗どうなった？」`],
                }),
            ],
          }),
          (0, x.jsx)(`span`, {
            className: `avatar`,
            role: `img`,
            title: $(e.owner),
            "aria-label": `担当者 ` + $(e.owner),
            style: { background: Mt(e.owner) },
            children: (0, x.jsx)(S, { slot: e.owner, size: 32 }),
          }),
        ],
      },
      e.id,
    );
  }
  return (0, x.jsxs)(x.Fragment, {
    children: [
      (0, x.jsx)(`header`, {
        className: a ? `overlay` : ``,
        children: (0, x.jsxs)(`nav`, {
          children: [
            (0, x.jsxs)(`strong`, {
              children: [
                (0, x.jsx)(S, { size: 36 }),
                (0, x.jsxs)(`span`, {
                  className: `roomTitle`,
                  children: [
                    `Panopark`,
                    a &&
                      (0, x.jsxs)(`small`, {
                        children: [O, ` · `, U.length, `人`],
                      }),
                  ],
                }),
              ],
            }),
            a &&
              (0, x.jsxs)(`div`, {
                className: `tools`,
                children: [
                  (0, x.jsx)(`button`, {
                    "aria-label": `友だちを招待`,
                    onClick: Rt,
                    children: (0, x.jsx)(he, { size: 23 }),
                  }),
                  a &&
                    (0, x.jsx)(`button`, {
                      "aria-label": `参加者の設定`,
                      onClick: () => B(`settings`),
                      children: (0, x.jsx)(fe, { size: 20 }),
                    }),
                ],
              }),
          ],
        }),
      }),
      a
        ? (0, x.jsxs)(`main`, {
            className: `home`,
            children: [
              (0, x.jsxs)(`div`, {
                className: `scene`,
                children: [
                  x.jsx(
                    Atlas,
                    {
                      room: a,
                      World: Oe,
                      Pet: S,
                      Item: Ee,
                      moving: M >= 0,
                      itemName: y,
                      items: () => B("items"),
                      reset: () => R("reset"),
                      expand: () => P(false),
                      placing: x.jsxs(x.Fragment, {
                        children: [
                          (0, x.jsx)(Oe, {
                            moving: M,
                            reaction: N,
                            slots: jt,
                            layout: mt,
                            choose: _t,
                            zone: X,
                            island: ot,
                            ready: st,
                            opening: I,
                            plant: vt,
                            place:
                              M >= 0
                                ? (e) => R(`place`, { index: M, pos: e })
                                : void 0,
                          }),
                          !ot &&
                            !I &&
                            M < 0 &&
                            Y > 0 &&
                            (0, x.jsxs)(`div`, {
                              className: `districtNav`,
                              children: [
                                (0, x.jsx)(`button`, {
                                  "aria-label": `前のエリア`,
                                  disabled: !X || ht,
                                  onClick: () => F(X - 1),
                                  children: (0, x.jsx)(ne, { size: 20 }),
                                }),
                                (0, x.jsxs)(`span`, {
                                  children: [be(X), `　`, X + 1, `/`, Y + 1],
                                }),
                                (0, x.jsx)(`button`, {
                                  "aria-label": `次のエリア`,
                                  disabled: X >= Y || ht,
                                  onClick: () => F(X + 1),
                                  children: (0, x.jsx)(re, { size: 20 }),
                                }),
                              ],
                            }),
                          ot
                            ? (0, x.jsxs)(`button`, {
                                className: `badge`,
                                onClick: () => (st ? L([-1]) : B(`island`)),
                                children: [
                                  (0, x.jsx)(Ee, { index: -1 }),
                                  st
                                    ? `かざぐるまを置こう`
                                    : `かざぐるままで あと` + (5 - ct) + `つ`,
                                ],
                              })
                            : I
                              ? (0, x.jsx)(`div`, {
                                  className: `badge`,
                                  children: `はじまりの島　1 / 1`,
                                })
                              : M >= 0
                                ? (0, x.jsxs)(`div`, {
                                    className: `placing badge`,
                                    children: [
                                      (0, x.jsxs)(`b`, {
                                        children: [y(M), `の置き場所を選ぶ`],
                                      }),
                                      (0, x.jsx)(`button`, {
                                        onClick: () => Ne(-1),
                                        children: `やめる`,
                                      }),
                                    ],
                                  })
                                : (0, x.jsxs)(`button`, {
                                    className: `badge`,
                                    onClick: () => B(`items`),
                                    children: [
                                      (0, x.jsx)(Ee, { index: J }),
                                      y(J) +
                                        (gt
                                          ? `を置こう`
                                          : `まであと` + (v(J) - pt) + `個`),
                                      (0, x.jsxs)(`span`, {
                                        children: [`配置 `, J % 3, `/3`],
                                      }),
                                    ],
                                  }),
                        ],
                      }),
                    },
                    a.code + ":" + a.side,
                  ),
                ],
              }),
              (0, x.jsxs)(`section`, {
                className: `sheet`,
                children: [
                  (0, x.jsx)(`button`, {
                    className: `handle`,
                    "aria-label": `公園と予定の表示を切り替え`,
                    "aria-expanded": ze,
                    onPointerDown: (e) => {
                      ((qe.current = e.clientY),
                        e.currentTarget.setPointerCapture(e.pointerId));
                    },
                    onPointerUp: (e) => {
                      Math.abs(qe.current - e.clientY) > 12 &&
                        (P(e.clientY < qe.current), (qe.current = -1));
                    },
                    onClick: (e) => {
                      (!e.detail || qe.current !== -1) && P(!ze);
                    },
                  }),
                  (0, x.jsxs)(`div`, {
                    className: `line heading`,
                    children: [
                      (0, x.jsxs)(`h1`, {
                        children: [
                          `きょうのやること `,
                          (0, x.jsxs)(`sub`, {
                            children: [At.length, `/`, kt.length + At.length],
                          }),
                        ],
                      }),
                      (0, x.jsxs)(`button`, {
                        className: `lime`,
                        onClick: () => B(`add`),
                        children: [(0, x.jsx)(ue, { size: 18 }), `追加`],
                      }),
                    ],
                  }),
                  u && !s && (0, x.jsx)(`p`, { role: `alert`, children: u }),
                  (0, x.jsxs)(`div`, {
                    role: `group`,
                    className: `taskFilter`,
                    "aria-label": `担当者で絞り込み`,
                    children: [
                      (0, x.jsx)(se, { size: 17, "aria-hidden": !0 }),
                      (0, x.jsx)(`button`, {
                        "aria-pressed": !W,
                        onClick: () => H(-1),
                        children: `全員`,
                      }),
                      (0, x.jsx)(`button`, {
                        "aria-pressed": V === z.side,
                        onClick: () => H(z.side),
                        children: `自分だけ`,
                      }),
                      U.length > 1 &&
                        (0, x.jsxs)(`select`, {
                          "aria-label": `他のメンバーで絞り込み`,
                          value: W && V !== z.side ? V : ``,
                          onChange: (e) =>
                            H(
                              e.target.value === ``
                                ? -1
                                : Number(e.target.value),
                            ),
                          children: [
                            (0, x.jsx)(`option`, {
                              value: ``,
                              children: `メンバー`,
                            }),
                            U.filter((e) => e.slot !== z.side).map((e) =>
                              (0, x.jsx)(
                                `option`,
                                { value: e.slot, children: e.name },
                                e.slot,
                              ),
                            ),
                          ],
                        }),
                    ],
                  }),
                  lt &&
                    (0, x.jsxs)(`div`, {
                      className: `first`,
                      children: [
                        (0, x.jsxs)(`div`, {
                          className: `trail`,
                          children: [
                            (0, x.jsxs)(`b`, {
                              children: [`はじめの一歩　`, ct, `/5`],
                            }),
                            [1, 2, 3, 4, 5].map((e) =>
                              (0, x.jsx)(
                                me,
                                {
                                  size: 15,
                                  fill: ct >= e ? `currentColor` : `none`,
                                },
                                e,
                              ),
                            ),
                            (0, x.jsx)(`span`, { children: `★ ＋1` }),
                          ],
                        }),
                        G === 1 &&
                          (0, x.jsxs)(`small`, {
                            children: [
                              (0, x.jsx)(m, { size: 14 }),
                              Ze,
                              ` で参加しました`,
                            ],
                          }),
                        (0, x.jsxs)(`button`, {
                          disabled: C,
                          onClick: () => {
                            if (
                              (G === 1 && R(`hello`),
                              G === 3 && B(`add`),
                              G === 4)
                            ) {
                              let e = at.find((e) => !e.habit?.retired);
                              if (!e) return B(`add`);
                              if (e.habit) return Ct(e.id, q);
                              (Me(e.id), B(`task`));
                            }
                            G === 5 && ut();
                          },
                          children: [
                            G === 1
                              ? (0, x.jsx)(`i`, { className: `box` })
                              : G === 3
                                ? (0, x.jsx)(ue, { size: 20 })
                                : G === 4
                                  ? (0, x.jsx)(m, { size: 20 })
                                  : (0, x.jsx)(te, { size: 20 }),
                            [
                              ``,
                              `パノップにあいさつする`,
                              ``,
                              `やることをひとつ追加する`,
                              `できたら、チェックをつける`,
                              `みんなの記録を見てみる`,
                            ][G],
                            G === 1
                              ? (0, x.jsx)(S, { slot: z.side, size: 30 })
                              : (0, x.jsx)(re, { size: 18 }),
                          ],
                        }),
                      ],
                    }),
                  kt.map(zt),
                  !kt.length &&
                    !lt &&
                    W &&
                    V !== z.side &&
                    (0, x.jsx)(`p`, {
                      children: `このメンバーの今日の未完了タスクはありません`,
                    }),
                  !kt.length &&
                    !lt &&
                    (!W || V === z.side) &&
                    (0, x.jsxs)(`button`, {
                      className: `startHabit`,
                      onClick: () => B(`add`),
                      children: [
                        At.length ? `きょうの分は達成！` : `やることを追加`,
                        ` `,
                        (0, x.jsx)(ue, { size: 16 }),
                      ],
                    }),
                  (0, x.jsxs)(`button`, {
                    className: `fold`,
                    "aria-expanded": f === `完了`,
                    onClick: () => p(f === `完了` ? `未完了` : `完了`),
                    children: [
                      (0, x.jsx)(h, { size: 19 }),
                      `完了したこと　`,
                      At.length,
                    ],
                  }),
                  f === `完了` &&
                    (At.length
                      ? At.map(zt)
                      : (0, x.jsx)(`p`, {
                          children: `完了したらここに表示されます。`,
                        })),
                  !!Ot.length &&
                    (0, x.jsxs)(`details`, {
                      children: [
                        (0, x.jsxs)(`summary`, {
                          children: [`これからの予定　`, Ot.length],
                        }),
                        Ot.map(zt),
                      ],
                    }),
                  (0, x.jsxs)(`div`, {
                    className: `more`,
                    children: [
                      (0, x.jsxs)(`button`, {
                        onClick: ut,
                        children: [
                          (0, x.jsx)(te, { size: 16 }),
                          `みんなの記録`,
                        ],
                      }),
                      (0, x.jsxs)(`button`, {
                        onClick: () => B(`share`),
                        children: [(0, x.jsx)(pe, { size: 16 }), `共有`],
                      }),
                    ],
                  }),
                ],
              }),
              A &&
                !s &&
                Z === void 0 &&
                (0, x.jsx)(`div`, {
                  role: `status`,
                  className: `toast`,
                  children: A,
                }),
            ],
          })
        : (0, x.jsxs)(`main`, {
            className: `guide`,
            children: [
              (0, x.jsx)(Oe, { island: !0, slots: [0] }),
              (0, x.jsx)(`h1`, { children: O }),
              (0, x.jsxs)(`p`, {
                children: [
                  `「今日はこれをやる」って、友だちに宣言しよう。`,
                  (0, x.jsx)(`br`, {}),
                  `一人ひとりが約束を果たすたび、公園が育ちます。`,
                ],
              }),
              (0, x.jsxs)(`div`, {
                className: `choices`,
                children: [
                  (0, x.jsxs)(`button`, {
                    className: `lime`,
                    onClick: () => B(`join`),
                    children: [
                      (0, x.jsx)(oe, { size: 18 }),
                      `招待コードで参加`,
                    ],
                  }),
                  x.jsx("button", {
                    onClick: () => {
                      $e("");
                      B("create");
                    },
                    children: "公園をつくる",
                  }),
                ],
              }),
              (0, x.jsx)(`p`, {
                className: `note`,
                children: `参加者全員に、名前・やること・進捗が見えます。`,
              }),
              u && !s && (0, x.jsx)(`p`, { role: `alert`, children: u }),
            ],
          }),
      Z !== void 0 &&
        (0, x.jsxs)(
          `dialog`,
          {
            ref: Ge,
            className: `unlock`,
            "aria-labelledby": `prizeName`,
            onCancel: (e) => {
              (e.preventDefault(), yt(!1));
            },
            children: [
              (0, x.jsxs)(`div`, {
                className: `prizeArt`,
                children: [
                  (0, x.jsx)(Ee, { index: Z }),
                  [0, 1, 2, 3, 4, 5].map((e) =>
                    (0, x.jsx)(
                      me,
                      { size: e % 2 ? 12 : 19, fill: `currentColor` },
                      e,
                    ),
                  ),
                ],
              }),
              (0, x.jsx)(`b`, {
                children:
                  Z === -1
                    ? `はじめの一歩　5 / 5`
                    : `みんなで ★ ` + v(Z) + ` スタンプ達成`,
              }),
              (0, x.jsxs)(`h2`, {
                id: `prizeName`,
                children: [y(Z), `を獲得！`],
              }),
              (0, x.jsx)(`p`, {
                children:
                  Z === -1
                    ? `小島に置くと、湖の向こうが見えてくるよ。`
                    : J % 3 == 2
                      ? `あとひとつ置くと、新しいエリアが開きます。`
                      : `公園の「＋」から置き場所を選んでね。`,
              }),
              (0, x.jsx)(`button`, {
                className: `lime`,
                autoFocus: !0,
                onClick: () => yt(!0),
                children: Z === -1 ? `島に置く` : `置き場所を選ぶ`,
              }),
              (0, x.jsx)(`button`, {
                onClick: () => yt(!1),
                children: `あとで置く`,
              }),
            ],
          },
          Z,
        ),
      s &&
        (0, x.jsx)(`div`, {
          className: `shade`,
          onClick: () => B(``),
          children: (0, x.jsxs)(`aside`, {
            role: `dialog`,
            "aria-modal": !0,
            onClick: (e) => e.stopPropagation(),
            children: [
              (0, x.jsx)(`button`, {
                className: `x`,
                "aria-label": `閉じる`,
                onClick: () => B(``),
                children: (0, x.jsx)(_e, {}),
              }),
              Ce
                ? t
                  ? (0, x.jsxs)(x.Fragment, {
                      children: [
                        (0, x.jsx)(`h2`, { children: O + `に参加` }),
                        (0, x.jsx)(`p`, {
                          children: `参加情報が期限切れです。招待コードを確認してください。`,
                        }),
                        It,
                      ],
                    })
                  : s === `island`
                    ? (0, x.jsxs)(`div`, {
                        className: `preview`,
                        children: [
                          (0, x.jsx)(Ee, { index: -1 }),
                          (0, x.jsx)(`h2`, { children: `はじまりの島` }),
                          (0, x.jsx)(`p`, {
                            children: `「はじめの一歩」を5つ終えると、かざぐるまが手に入ります。島に置いて、湖の向こうを見てみよう。`,
                          }),
                          (0, x.jsx)(`button`, {
                            className: `lime`,
                            onClick: () => {
                              (H(-1), B(``));
                            },
                            children: `やることに戻る`,
                          }),
                        ],
                      })
                    : s === `items`
                      ? (0, x.jsxs)(x.Fragment, {
                          children: [
                            (0, x.jsx)(`h2`, { children: `公園のアイテム` }),
                            (0, x.jsxs)(`p`, {
                              children: [
                                `みんなの達成　★ `,
                                pt,
                                ` 個`,
                                (0, x.jsx)(`br`, {}),
                                be(Y),
                                `にあと`,
                                3 - (J % 3),
                                `つ置くと、次のエリアが開きます。`,
                              ],
                            }),
                            (0, x.jsx)(`div`, {
                              className: `inventory collection`,
                              children: Array.from(
                                { length: (Y + 1) * 3 },
                                (e, t) =>
                                  (0, x.jsxs)(
                                    `button`,
                                    {
                                      title: y(t),
                                      "aria-label":
                                        y(t) +
                                        (t < J
                                          ? `を動かす`
                                          : t === J && gt
                                            ? `を置く`
                                            : `の獲得条件`),
                                      disabled: C,
                                      onClick: () => {
                                        t > J || (t === J && !gt)
                                          ? (Fe(String(t)), B(`reward`))
                                          : _t(t);
                                      },
                                      children: [
                                        (0, x.jsx)(Ee, { index: t }),
                                        y(t),
                                        (0, x.jsx)(`small`, {
                                          children:
                                            t < J
                                              ? `動かす`
                                              : t === J && gt
                                                ? `置く`
                                                : (0, x.jsxs)(x.Fragment, {
                                                    children: [
                                                      (0, x.jsx)(ce, {
                                                        size: 12,
                                                      }),
                                                      v(t),
                                                    ],
                                                  }),
                                        }),
                                      ],
                                    },
                                    t,
                                  ),
                              ),
                            }),
                          ],
                        })
                      : s === `history`
                        ? (0, x.jsxs)(x.Fragment, {
                            children: [
                              (0, x.jsx)(`h2`, { children: `みんなの記録` }),
                              A &&
                                (0, x.jsx)(`b`, {
                                  role: `status`,
                                  className: `intro`,
                                  children: A,
                                }),
                              ` `,
                              (0, x.jsxs)(`div`, {
                                className: `people`,
                                children: [
                                  (0, x.jsxs)(`button`, {
                                    "aria-pressed": !W,
                                    onClick: () => H(-1),
                                    children: [
                                      (0, x.jsx)(`i`, {
                                        children: (0, x.jsx)(ge, { size: 32 }),
                                      }),
                                      `全員`,
                                    ],
                                  }),
                                  U.map((e) =>
                                    (0, x.jsxs)(
                                      `button`,
                                      {
                                        title: e.name,
                                        "aria-pressed": V === e.slot,
                                        onClick: () =>
                                          H(e.slot === V ? -1 : e.slot),
                                        children: [
                                          (0, x.jsxs)(`i`, {
                                            style: { background: Mt(e.slot) },
                                            children: [
                                              (0, x.jsx)(S, {
                                                slot: e.slot,
                                                size: 48,
                                              }),
                                              (0, x.jsx)(`b`, {
                                                children: z.items.filter(
                                                  (t) =>
                                                    !t.steps &&
                                                    t.owner === e.slot &&
                                                    (t.habit
                                                      ? !t.habit.retired &&
                                                        (t.habit.logs[q] || 0) <
                                                          _(t.habit, q)
                                                      : !t.done),
                                                ).length,
                                              }),
                                            ],
                                          }),
                                          (0, x.jsxs)(`span`, {
                                            children: [
                                              e.name,
                                              e.slot === z.side
                                                ? ` (自分)`
                                                : ``,
                                            ],
                                          }),
                                        ],
                                      },
                                      e.slot,
                                    ),
                                  ),
                                  (0, x.jsxs)(`button`, {
                                    onClick: Rt,
                                    children: [
                                      (0, x.jsx)(`i`, {
                                        className: `dashed`,
                                        children: (0, x.jsx)(ue, { size: 28 }),
                                      }),
                                      `招待`,
                                    ],
                                  }),
                                ],
                              }),
                              (0, x.jsxs)(`div`, {
                                className: `line range`,
                                children: [
                                  (0, x.jsx)(`button`, {
                                    "aria-label": `前の12週間`,
                                    onClick: () => {
                                      (E(T + 1), Fe(g(xt - 84 * 864e5)));
                                    },
                                    children: (0, x.jsx)(ne, { size: 18 }),
                                  }),
                                  (0, x.jsx)(`button`, {
                                    onClick: () => {
                                      (E(0), Fe(``));
                                    },
                                    children: T
                                      ? St[0].slice(0, 7).replace(`-`, `.`) +
                                        ` – ` +
                                        St[83].slice(0, 7).replace(`-`, `.`)
                                      : `直近12週間`,
                                  }),
                                  (0, x.jsx)(`button`, {
                                    "aria-label": `次の12週間`,
                                    disabled: !T,
                                    onClick: () => {
                                      (E(T - 1),
                                        Fe(T === 1 ? `` : g(xt + 84 * 864e5)));
                                    },
                                    children: (0, x.jsx)(re, { size: 18 }),
                                  }),
                                ],
                              }),
                              (0, x.jsx)(`div`, {
                                className: `heat`,
                                children: St.map((e) => {
                                  let t = bt.get(e) || 0,
                                    n = e + ` ・ ` + t + `件`;
                                  return (0, x.jsx)(
                                    `button`,
                                    {
                                      "aria-label": n,
                                      title: n,
                                      disabled: e > q,
                                      "aria-pressed": e === Q,
                                      onClick: () => Fe(e),
                                      children: (0, x.jsx)(`i`, {
                                        "data-level": Math.min(t, 4),
                                      }),
                                    },
                                    e,
                                  );
                                }),
                              }),
                              (0, x.jsxs)(`div`, {
                                className: `legend`,
                                children: [
                                  (0, x.jsxs)(`b`, {
                                    children: [
                                      St.reduce(
                                        (e, t) => e + (bt.get(t) || 0),
                                        0,
                                      ),
                                      ` 件の記録`,
                                    ],
                                  }),
                                  `少`,
                                  [0, 1, 2, 3, 4].map((e) =>
                                    (0, x.jsx)(`i`, { "data-level": e }, e),
                                  ),
                                  `多`,
                                ],
                              }),
                              Pe &&
                                (0, x.jsxs)(`h3`, {
                                  className: `picked`,
                                  children: [
                                    Q.replaceAll(`-`, `/`),
                                    `　`,
                                    bt.get(Q) || 0,
                                    `件`,
                                  ],
                                }),
                              wt.map((e) =>
                                (0, x.jsxs)(
                                  `div`,
                                  {
                                    className: `entry`,
                                    children: [
                                      (0, x.jsx)(m, { size: 16 }),
                                      (0, x.jsx)(`span`, { children: e.title }),
                                      (0, x.jsx)(`small`, {
                                        children: $(e.owner),
                                      }),
                                      (0, x.jsx)(`button`, {
                                        disabled: C,
                                        onClick: () => {
                                          e.owner === z.side
                                            ? Lt(`check`, e.id)
                                            : (Me(e.id), B(`task`));
                                        },
                                        children:
                                          e.owner === z.side
                                            ? `未完了に戻す`
                                            : `詳細`,
                                      }),
                                    ],
                                  },
                                  e.id,
                                ),
                              ),
                              ft.map((e) => {
                                let t = e.habit,
                                  n = e.owner === z.side && !t.retired;
                                return !(Q >= (t.since || `2026-12-30`)) ||
                                  (!t.logs[Q] && t.retired)
                                  ? null
                                  : (0, x.jsxs)(
                                      `div`,
                                      {
                                        className: `entry`,
                                        children: [
                                          (0, x.jsxs)(`span`, {
                                            children: [
                                              e.title,
                                              (0, x.jsxs)(`small`, {
                                                children: [
                                                  $(e.owner),
                                                  t.retired
                                                    ? ` ・ 終了済み`
                                                    : ``,
                                                ],
                                              }),
                                            ],
                                          }),
                                          (0, x.jsxs)(`button`, {
                                            disabled: !n,
                                            onClick: () => Ct(e.id, Q),
                                            children: [
                                              t.logs[Q] || 0,
                                              `/`,
                                              _(t, Q),
                                              t.unit,
                                              n ? ` ・ 記録` : ``,
                                            ],
                                          }),
                                          n &&
                                            (0, x.jsx)(`button`, {
                                              "aria-label": e.title + `を編集`,
                                              onClick: () => {
                                                (Me(e.id), B(`editHabit`));
                                              },
                                              children: (0, x.jsx)(le, {
                                                size: 16,
                                              }),
                                            }),
                                        ],
                                      },
                                      e.id,
                                    );
                              }),
                            ],
                          })
                        : s === `task` && K
                          ? (0, x.jsxs)(x.Fragment, {
                              children: [
                                (0, x.jsx)(`h2`, { children: K.title }),
                                (0, x.jsxs)(`p`, {
                                  children: [
                                    $(K.owner),
                                    ` ・ `,
                                    K.habit
                                      ? `毎日 ` + _(K.habit, q) + K.habit.unit
                                      : k(K.due).replace(`T`, ` `),
                                  ],
                                }),
                                K.owner === z.side &&
                                  !K.habit &&
                                  (0, x.jsx)(`button`, {
                                    className: `lime`,
                                    disabled: C,
                                    onClick: () => Lt(`check`, K.id),
                                    children: K.done
                                      ? `未完了に戻す`
                                      : `完了にする`,
                                  }),
                                K.owner !== z.side &&
                                  !Tt(K) &&
                                  (0, x.jsx)(`button`, {
                                    disabled: C || r - K.ping < 36e5,
                                    onClick: () => Lt(`ping`, K.id),
                                    children:
                                      r - K.ping < 36e5
                                        ? `送信済み`
                                        : `進捗どうなった？`,
                                  }),
                                (0, x.jsx)(`button`, {
                                  onClick: ut,
                                  children: `みんなの記録`,
                                }),
                              ],
                            })
                          : s === `reward`
                            ? (0, x.jsxs)(`div`, {
                                className: `preview`,
                                children: [
                                  (0, x.jsx)(Ee, { index: Number(Pe) }),
                                  (0, x.jsx)(`h2`, { children: y(Number(Pe)) }),
                                  (0, x.jsxs)(`p`, {
                                    children: [
                                      Number(Pe) > J
                                        ? `先に` + y(J) + `を置こう。`
                                        : ``,
                                      `みんなの達成スタンプが`,
                                      v(Number(Pe)),
                                      `個になると配置できます。`,
                                    ],
                                  }),
                                  (0, x.jsx)(`button`, {
                                    className: `lime`,
                                    onClick: () => B(`items`),
                                    children: `一覧に戻る`,
                                  }),
                                ],
                              })
                            : s === `editHabit` && K?.habit
                              ? (0, x.jsxs)(`form`, {
                                  onSubmit: (e) => {
                                    e.preventDefault();
                                    let t = new FormData(e.currentTarget);
                                    R(`editHabit`, {
                                      id: je,
                                      title: t.get(`title`),
                                      goal: Number(t.get(`goal`)),
                                    });
                                  },
                                  children: [
                                    (0, x.jsx)(`h2`, {
                                      children: `習慣を編集`,
                                    }),
                                    (0, x.jsxs)(`label`, {
                                      children: [
                                        `習慣名`,
                                        (0, x.jsx)(`input`, {
                                          required: !0,
                                          name: `title`,
                                          maxLength: 40,
                                          defaultValue: K.title,
                                        }),
                                      ],
                                    }),
                                    (0, x.jsxs)(`label`, {
                                      children: [
                                        `今日からの目標（`,
                                        K.habit.unit,
                                        `）`,
                                        (0, x.jsx)(`input`, {
                                          name: `goal`,
                                          type: `number`,
                                          required: !0,
                                          min: 1,
                                          max: 99999,
                                          defaultValue: _(K.habit, q),
                                        }),
                                      ],
                                    }),
                                    (0, x.jsx)(`button`, {
                                      className: `lime`,
                                      disabled: C,
                                      children: `保存する`,
                                    }),
                                    (0, x.jsx)(`button`, {
                                      type: `button`,
                                      onClick: () => B(`retire`),
                                      children: `この習慣を終了`,
                                    }),
                                  ],
                                })
                              : s === `log` && K?.habit
                                ? (0, x.jsxs)(`form`, {
                                    onSubmit: (e) => {
                                      (e.preventDefault(),
                                        R(`log`, {
                                          id: je,
                                          date: D,
                                          value: Number(
                                            new FormData(e.currentTarget).get(
                                              `value`,
                                            ),
                                          ),
                                        }));
                                    },
                                    children: [
                                      (0, x.jsx)(`h2`, { children: K.title }),
                                      (0, x.jsxs)(`label`, {
                                        children: [
                                          D === q ? `今日` : D,
                                          `の合計（`,
                                          K.habit.unit,
                                          `）`,
                                          (0, x.jsx)(`input`, {
                                            name: `value`,
                                            type: `number`,
                                            min: 0,
                                            max: 99999,
                                            defaultValue:
                                              K.habit.logs[D] ?? _(K.habit, D),
                                            required: !0,
                                          }),
                                        ],
                                      }),
                                      (0, x.jsxs)(`p`, {
                                        children: [
                                          `この日の目標は`,
                                          _(K.habit, D),
                                          K.habit.unit,
                                          `。日本時間の午前0時に日付が切り替わります。`,
                                        ],
                                      }),
                                      (0, x.jsx)(`button`, {
                                        className: `lime`,
                                        disabled: C,
                                        children: `記録する`,
                                      }),
                                      (0, x.jsx)(`button`, {
                                        type: `button`,
                                        onClick: () => B(`editHabit`),
                                        children: `繰り返しを編集`,
                                      }),
                                      (0, x.jsx)(`button`, {
                                        type: `button`,
                                        onClick: ut,
                                        children: `みんなの記録`,
                                      }),
                                    ],
                                  })
                                : s === `retire`
                                  ? (0, x.jsxs)(x.Fragment, {
                                      children: [
                                        (0, x.jsx)(`h2`, {
                                          children: `習慣を終了しますか？`,
                                        }),
                                        (0, x.jsx)(`p`, {
                                          children: `過去の記録は達成度に残ります。終了後は新しい記録を追加できません。`,
                                        }),
                                        (0, x.jsx)(`button`, {
                                          onClick: () =>
                                            R(`retire`, { id: je }),
                                          children: `終了する`,
                                        }),
                                      ],
                                    })
                                  : s === `add`
                                    ? (0, x.jsxs)(`form`, {
                                        onSubmit: (e) => {
                                          e.preventDefault();
                                          let t = new FormData(e.currentTarget),
                                            n = t.get(`title`);
                                          Le
                                            ? R(`habit`, {
                                                title: n,
                                                unit: t.get(`unit`),
                                                goal: Number(t.get(`goal`)),
                                              })
                                            : R(`add`, {
                                                title: n,
                                                due: Date.parse(
                                                  String(t.get(`due`)),
                                                ),
                                              });
                                        },
                                        children: [
                                          (0, x.jsx)(`h2`, {
                                            children: `やることを追加`,
                                          }),
                                          (0, x.jsx)(`p`, {
                                            children: `公園のみんなに共有されます。`,
                                          }),
                                          (0, x.jsxs)(`label`, {
                                            children: [
                                              `何をやる？`,
                                              (0, x.jsx)(`input`, {
                                                autoFocus: !0,
                                                required: !0,
                                                name: `title`,
                                                maxLength: Le ? 40 : 80,
                                              }),
                                            ],
                                          }),
                                          (0, x.jsxs)(`label`, {
                                            className: `cycle`,
                                            children: [
                                              (0, x.jsx)(de, { size: 18 }),
                                              `毎日くり返す`,
                                              (0, x.jsx)(`input`, {
                                                type: `checkbox`,
                                                checked: Le,
                                                onChange: (e) =>
                                                  Re(e.target.checked),
                                              }),
                                            ],
                                          }),
                                          Le
                                            ? (0, x.jsxs)(`div`, {
                                                className: `goal`,
                                                children: [
                                                  (0, x.jsxs)(`label`, {
                                                    children: [
                                                      `1日の目標`,
                                                      (0, x.jsx)(`input`, {
                                                        type: `number`,
                                                        name: `goal`,
                                                        min: 1,
                                                        max: 99999,
                                                        defaultValue: 1,
                                                        required: !0,
                                                      }),
                                                    ],
                                                  }),
                                                  (0, x.jsxs)(`label`, {
                                                    children: [
                                                      `単位`,
                                                      (0, x.jsx)(`input`, {
                                                        name: `unit`,
                                                        defaultValue: `回`,
                                                        required: !0,
                                                        maxLength: 8,
                                                      }),
                                                    ],
                                                  }),
                                                ],
                                              })
                                            : (0, x.jsxs)(
                                                `label`,
                                                {
                                                  children: [
                                                    `期限`,
                                                    (0, x.jsx)(`input`, {
                                                      name: `due`,
                                                      required: !0,
                                                      type: `datetime-local`,
                                                      min: k(r + 6e4),
                                                      defaultValue: k(r + 36e5),
                                                    }),
                                                  ],
                                                },
                                                `due`,
                                              ),
                                          (0, x.jsx)(`button`, {
                                            className: `lime`,
                                            disabled: C,
                                            children: `追加する`,
                                          }),
                                        ],
                                      })
                                    : s === `leave`
                                      ? (0, x.jsxs)(x.Fragment, {
                                          children: [
                                            (0, x.jsx)(`h2`, {
                                              children: `公園を退出しますか？`,
                                            }),
                                            (0, x.jsxs)(`p`, {
                                              children: [
                                                `あなたの名前、やること、記録、スタンプは削除され、元に戻せません。`,
                                                U.length > 1
                                                  ? `再参加には招待リンクが必要です。`
                                                  : `最後の参加者が退出すると公園も削除されます。`,
                                              ],
                                            }),
                                            U.length === 1 &&
                                              (0, x.jsx)(`code`, {
                                                children: a?.code,
                                              }),
                                            (0, x.jsx)(`button`, {
                                              disabled: C,
                                              onClick: () => R(`leave`),
                                              children: `自分の記録を削除して退出`,
                                            }),
                                            (0, x.jsx)(`button`, {
                                              onClick: () => B(``),
                                              children: `キャンセル`,
                                            }),
                                          ],
                                        })
                                      : s === `invite` && a
                                        ? (0, x.jsxs)(x.Fragment, {
                                            children: [
                                              (0, x.jsx)(`h2`, {
                                                children: `友だちを招待`,
                                              }),
                                              (0, x.jsx)(`p`, {
                                                children: `リンクを受け取った人は、名前を入力すると参加できます。全員のやることが見えるので、招待したい人にだけ送ってください。`,
                                              }),
                                              (0, x.jsxs)(`button`, {
                                                className: `lime`,
                                                onClick: () =>
                                                  Ft(
                                                    O +
                                                      `で、今日やることを宣言しよう！ 招待コード ` +
                                                      a.code,
                                                    Nt,
                                                  ),
                                                children: [
                                                  (0, x.jsx)(pe, { size: 18 }),
                                                  `招待リンクを共有`,
                                                ],
                                              }),
                                              (0, x.jsxs)(`button`, {
                                                onClick: () => Ft(Nt, ``, !0),
                                                children: [
                                                  (0, x.jsx)(oe, { size: 18 }),
                                                  `リンクをコピー`,
                                                ],
                                              }),
                                              (0, x.jsx)(`label`, {
                                                children: `招待コード`,
                                              }),
                                              (0, x.jsxs)(`button`, {
                                                onClick: () =>
                                                  Ft(a.code, ``, !0),
                                                children: [
                                                  (0, x.jsx)(`code`, {
                                                    children: a.code,
                                                  }),
                                                  (0, x.jsx)(ae, { size: 16 }),
                                                ],
                                              }),
                                            ],
                                          })
                                        : s === `share` && a
                                          ? (0, x.jsxs)(x.Fragment, {
                                              children: [
                                                (0, x.jsx)(`h2`, {
                                                  children: `未完了のやることを共有`,
                                                }),
                                                (0, x.jsx)(`p`, {
                                                  children: `表示中のメンバーの未完了のやること一覧をテキストで共有します。招待リンクは含みません。`,
                                                }),
                                                (0, x.jsx)(`pre`, {
                                                  children: Pt,
                                                }),
                                                (0, x.jsxs)(`button`, {
                                                  disabled: !Dt.length,
                                                  className: `lime`,
                                                  onClick: () => Ft(Pt),
                                                  children: [
                                                    (0, x.jsx)(pe, {
                                                      size: 18,
                                                    }),
                                                    `一覧を共有`,
                                                  ],
                                                }),
                                                (0, x.jsxs)(`button`, {
                                                  onClick: () => B(`invite`),
                                                  children: [
                                                    (0, x.jsx)(he, {
                                                      size: 18,
                                                    }),
                                                    `友だちを招待`,
                                                  ],
                                                }),
                                              ],
                                            })
                                          : s === `join` && a
                                            ? (0, x.jsxs)(x.Fragment, {
                                                children: [
                                                  (0, x.jsx)(`h2`, {
                                                    children: `すでに参加しています`,
                                                  }),
                                                  (0, x.jsx)(`button`, {
                                                    onClick: () => B(``),
                                                    children: `公園に戻る`,
                                                  }),
                                                ],
                                              })
                                            : (0, x.jsxs)(x.Fragment, {
                                                children: [
                                                  (0, x.jsx)(`h2`, {
                                                    children: a
                                                      ? `参加者の設定`
                                                      : O + `に参加`,
                                                  }),
                                                  (0, x.jsxs)(`form`, {
                                                    onSubmit: (e) => {
                                                      e.preventDefault();
                                                      let t = String(
                                                        new FormData(
                                                          e.currentTarget,
                                                        ).get(`name`),
                                                      ).trim();
                                                      if (!t)
                                                        return d(
                                                          `名前を入力してください。`,
                                                        );
                                                      R(a ? `rename` : `join`, {
                                                        name: t,
                                                        code:
                                                          s === "join"
                                                            ? Qe.trim().toLowerCase()
                                                            : "",
                                                      });
                                                    },
                                                    children: [
                                                      !a &&
                                                        (0, x.jsxs)(`div`, {
                                                          className: `intro`,
                                                          children: [
                                                            (0, x.jsx)(S, {
                                                              size: 42,
                                                            }),
                                                            (0, x.jsx)(`b`, {
                                                              children: `はじめの一歩　★ ＋1`,
                                                            }),
                                                          ],
                                                        }),
                                                      (0, x.jsxs)(`label`, {
                                                        children: [
                                                          a
                                                            ? `表示名`
                                                            : `公園での名前を決めよう`,
                                                          (0, x.jsx)(`input`, {
                                                            name: `name`,
                                                            defaultValue: Ze,
                                                            placeholder: `あなたの名前`,
                                                            maxLength: 24,
                                                            required: !0,
                                                          }),
                                                        ],
                                                      }),
                                                      s === `join`
                                                        ? (0, x.jsxs)(
                                                            x.Fragment,
                                                            {
                                                              children: [
                                                                (0, x.jsxs)(
                                                                  `label`,
                                                                  {
                                                                    children: [
                                                                      `招待コード`,
                                                                      (0,
                                                                      x.jsx)(
                                                                        `input`,
                                                                        {
                                                                          value:
                                                                            Qe,
                                                                          onChange:
                                                                            (
                                                                              e,
                                                                            ) =>
                                                                              $e(
                                                                                e.target.value.trim(),
                                                                              ),
                                                                          placeholder: `16桁の招待コード`,
                                                                          pattern: `[a-fA-F0-9]{16}`,
                                                                          required:
                                                                            !0,
                                                                        },
                                                                      ),
                                                                    ],
                                                                  },
                                                                ),
                                                                (0, x.jsx)(
                                                                  `p`,
                                                                  {
                                                                    children: `参加者全員に名前・やること・進捗が共有されます。`,
                                                                  },
                                                                ),
                                                              ],
                                                            },
                                                          )
                                                        : null,
                                                      (0, x.jsx)(`button`, {
                                                        className: `lime`,
                                                        disabled: C || !Ce,
                                                        children:
                                                          s === "create"
                                                            ? "公園をつくる"
                                                            : a
                                                              ? `名前を保存`
                                                              : `参加する`,
                                                      }),
                                                    ],
                                                  }),
                                                  a &&
                                                    (0, x.jsx)(`button`, {
                                                      onClick: () => B(`leave`),
                                                      children: `退出して自分の記録を削除`,
                                                    }),
                                                ],
                                              })
                : (0, x.jsx)(`p`, { children: u || `接続中…` }),
              De &&
                (0, x.jsx)(`p`, { role: `status`, children: `コピーしました` }),
              et &&
                (0, x.jsxs)(`label`, {
                  children: [
                    `選択してコピー`,
                    (0, x.jsx)(`textarea`, {
                      readOnly: !0,
                      value: et,
                      onFocus: (e) => e.target.select(),
                    }),
                  ],
                }),
              Ce && u && (0, x.jsx)(`p`, { role: `alert`, children: u }),
            ],
          }),
        }),
    ],
  });
}
export { Ae as default };
