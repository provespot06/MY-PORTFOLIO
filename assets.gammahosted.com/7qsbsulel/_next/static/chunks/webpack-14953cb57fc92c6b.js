(() => {
    "use strict";
    var e = {},
        t = {};

    function a(r) {
        var d = t[r];
        if (void 0 !== d) return d.exports;
        var c = t[r] = {
                id: r,
                loaded: !1,
                exports: {}
            },
            f = !0;
        try {
            e[r].call(c.exports, c, c.exports, a), f = !1
        } finally {
            f && delete t[r]
        }
        return c.loaded = !0, c.exports
    }
    a.m = e, a.amdD = function() {
        throw Error("define cannot be used indirect")
    }, a.amdO = {}, (() => {
        var e = [];
        a.O = (t, r, d, c) => {
            if (r) {
                c = c || 0;
                for (var f = e.length; f > 0 && e[f - 1][2] > c; f--) e[f] = e[f - 1];
                e[f] = [r, d, c];
                return
            }
            for (var o = 1 / 0, f = 0; f < e.length; f++) {
                for (var [r, d, c] = e[f], n = !0, b = 0; b < r.length; b++)(!1 & c || o >= c) && Object.keys(a.O).every(e => a.O[e](r[b])) ? r.splice(b--, 1) : (n = !1, c < o && (o = c));
                if (n) {
                    e.splice(f--, 1);
                    var i = d();
                    void 0 !== i && (t = i)
                }
            }
            return t
        }
    })(), a.n = e => {
        var t = e && e.__esModule ? () => e.default : () => e;
        return a.d(t, {
            a: t
        }), t
    }, (() => {
        var e, t = Object.getPrototypeOf ? e => Object.getPrototypeOf(e) : e => e.__proto__;
        a.t = function(r, d) {
            if (1 & d && (r = this(r)), 8 & d || "object" == typeof r && r && (4 & d && r.__esModule || 16 & d && "function" == typeof r.then)) return r;
            var c = Object.create(null);
            a.r(c);
            var f = {};
            e = e || [null, t({}), t([]), t(t)];
            for (var o = 2 & d && r;
                "object" == typeof o && !~e.indexOf(o); o = t(o)) Object.getOwnPropertyNames(o).forEach(e => f[e] = () => r[e]);
            return f.default = () => r, a.d(c, f), c
        }
    })(), a.d = (e, t) => {
        for (var r in t) a.o(t, r) && !a.o(e, r) && Object.defineProperty(e, r, {
            enumerable: !0,
            get: t[r]
        })
    }, a.f = {}, a.e = e => Promise.all(Object.keys(a.f).reduce((t, r) => (a.f[r](e, t), t), [])), a.u = e => "static/chunks/" + (({
        12: "profiler",
        248: "auto-track",
        521: "remoteMiddleware",
        1078: "ccdd186b",
        2931: "a7b4e759",
        2966: "69ea16bc",
        3104: "schemaFilter",
        4638: "2f53cf9a",
        5050: "ajs-destination",
        5307: "a02d8926",
        6273: "c1eae3d0",
        6935: "a3e3fa54",
        7155: "dd47488c",
        7538: "queryString",
        7547: "010a479d",
        9010: "tsub-middleware",
        9694: "legacyVideos",
        9777: "recorder"
    })[e] || e) + "." + ({
        12: "fb6daef7ec9be15a",
        164: "764893b1df2004c8",
        248: "2a9c7572ab3d6767",
        459: "113031546278b39a",
        521: "a60a3b3dcef79f14",
        643: "5b177f9d429c75f7",
        789: "fe02fb4582e10053",
        1078: "aeaf1482eb9d21bd",
        1124: "e8d51a24f17c5ec5",
        1438: "ddfe97ff5752f758",
        1452: "3c827e15911ee8fe",
        1695: "cc61032806c3d197",
        1863: "a8506e015eceb4ad",
        1951: "4b7e2cb946410f11",
        1997: "9b958a4f3c3e8cde",
        2004: "2417f35978e48df6",
        2125: "a742ccc2795a761f",
        2153: "236ee6b12986346b",
        2256: "690728cf5e693fc8",
        2315: "88813a11ef458d7b",
        2413: "9a22f6ecf8d93fe5",
        2931: "f41b4d0da8ff6a30",
        2966: "485b8ecb7d116c74",
        3104: "d0bd29534a04d0e0",
        3216: "f75618a2909e19fe",
        3223: "4c8c31603517323f",
        3787: "0b2026180bdaa879",
        3793: "b13c6e954c87e39a",
        3870: "d750b13abbd01b38",
        3881: "1d40d214ad7e88fa",
        4259: "9b5297f73475ec7f",
        4263: "c5de6255a036ba3c",
        4638: "4d81ab2c9c85d793",
        4686: "7a5de41fa47ebc81",
        4890: "49d94ec6e92227b6",
        5005: "ad2d1e441e1d3e60",
        5050: "f301bbd5d1982b0c",
        5212: "782222c0b4767123",
        5277: "45f87e305ae3523a",
        5282: "cf265fe0e653793f",
        5307: "a4a09b3736637a56",
        5320: "21c0d1201efc6aa9",
        5854: "ba81433a627a3a59",
        5894: "ee133d272812361f",
        6273: "7e25ea272b2603c0",
        6572: "4a5e27bad32b6787",
        6631: "c6fe2e114c5b0913",
        6935: "7de0999d979d965e",
        7096: "7f3bb8d372afaf82",
        7155: "e6f9dd8c97201a0c",
        7162: "f8ca952490786d41",
        7538: "a10e2564ca9144e8",
        7547: "112dce36f0247421",
        8329: "d7fedb3064ff6560",
        8493: "80955008f5fb9bb1",
        8579: "e28d0e2dc6981a5a",
        8701: "862827ed818d3db5",
        8738: "bd33a5f5aa1df451",
        8769: "effbae1c55f1b6af",
        8872: "c904aab3c89c5cc0",
        8901: "39e9c6cd69920a82",
        8914: "752b892202a1228b",
        9010: "c69aa50491e00dbf",
        9031: "fb0cea5ccbacea76",
        9221: "b168e4db7d80da52",
        9434: "913016a50920c142",
        9499: "04c5e8eb5ff56263",
        9565: "66558cff12d40618",
        9694: "dc8613b69c3922a6",
        9777: "c5718dd840151c33",
        9862: "e7c7a7aed09f5e54",
        9942: "7198cf107fa82a90",
        9978: "5312f71461aa47b2"
    })[e] + ".js", a.miniCssF = e => "static/css/" + ({
        5873: "3780b84344693788",
        6983: "6a04dfe25c3e2299"
    })[e] + ".css", a.g = function() {
        if ("object" == typeof globalThis) return globalThis;
        try {
            return this || Function("return this")()
        } catch (e) {
            if ("object" == typeof window) return window
        }
    }(), a.hmd = e => ((e = Object.create(e)).children || (e.children = []), Object.defineProperty(e, "exports", {
        enumerable: !0,
        set: () => {
            throw Error("ES Modules may not assign module.exports or exports.*, Use ESM export syntax, instead: " + e.id)
        }
    }), e), a.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t), (() => {
        var e = {},
            t = "_N_E:";
        a.l = (r, d, c, f) => {
            if (e[r]) return void e[r].push(d);
            if (void 0 !== c)
                for (var o, n, b = document.getElementsByTagName("script"), i = 0; i < b.length; i++) {
                    var l = b[i];
                    if (l.getAttribute("src") == r || l.getAttribute("data-webpack") == t + c) {
                        o = l;
                        break
                    }
                }
            o || (n = !0, (o = document.createElement("script")).charset = "utf-8", o.timeout = 120, a.nc && o.setAttribute("nonce", a.nc), o.setAttribute("data-webpack", t + c), o.src = a.tu(r)), e[r] = [d];
            var s = (t, a) => {
                    o.onerror = o.onload = null, clearTimeout(u);
                    var d = e[r];
                    if (delete e[r], o.parentNode && o.parentNode.removeChild(o), d && d.forEach(e => e(a)), t) return t(a)
                },
                u = setTimeout(s.bind(null, void 0, {
                    type: "timeout",
                    target: o
                }), 12e4);
            o.onerror = s.bind(null, o.onerror), o.onload = s.bind(null, o.onload), n && document.head.appendChild(o)
        }
    })(), a.r = e => {
        "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, {
            value: "Module"
        }), Object.defineProperty(e, "__esModule", {
            value: !0
        })
    }, a.nmd = e => (e.paths = [], e.children || (e.children = []), e), (() => {
        var e;
        a.tt = () => (void 0 === e && (e = {
            createScriptURL: e => e
        }, "undefined" != typeof trustedTypes && trustedTypes.createPolicy && (e = trustedTypes.createPolicy("nextjs#bundler", e))), e)
    })(), a.tu = e => a.tt().createScriptURL(e), a.p = "https://assets.gammahosted.com/7qsbsulel/_next/", (() => {
        var e = {
            8068: 0
        };
        a.f.miniCss = (t, r) => {
            e[t] ? r.push(e[t]) : 0 !== e[t] && ({
                5873: 1,
                6983: 1
            })[t] && r.push(e[t] = (e => new Promise((t, r) => {
                var d = a.miniCssF(e),
                    c = a.p + d;
                if (((e, t) => {
                        for (var a = document.getElementsByTagName("link"), r = 0; r < a.length; r++) {
                            var d = a[r],
                                c = d.getAttribute("data-href") || d.getAttribute("href");
                            if ("stylesheet" === d.rel && (c === e || c === t)) return d
                        }
                        for (var f = document.getElementsByTagName("style"), r = 0; r < f.length; r++) {
                            var d = f[r],
                                c = d.getAttribute("data-href");
                            if (c === e || c === t) return d
                        }
                    })(d, c)) return t();
                ((e, t, a, r) => {
                    var d = document.createElement("link");
                    return d.rel = "stylesheet", d.type = "text/css", d.onerror = d.onload = c => {
                        if (d.onerror = d.onload = null, "load" === c.type) a();
                        else {
                            var f = c && ("load" === c.type ? "missing" : c.type),
                                o = c && c.target && c.target.href || t,
                                n = Error("Loading CSS chunk " + e + " failed.\n(" + o + ")");
                            n.code = "CSS_CHUNK_LOAD_FAILED", n.type = f, n.request = o, d.parentNode.removeChild(d), r(n)
                        }
                    }, d.href = t, ! function(e) {
                        if ("function" == typeof _N_E_STYLE_LOAD) {
                            let {
                                href: t,
                                onload: a,
                                onerror: r
                            } = e;
                            _N_E_STYLE_LOAD(0 === t.indexOf(window.location.origin) ? new URL(t).pathname : t).then(() => null == a ? void 0 : a.call(e, {
                                type: "load"
                            }), () => null == r ? void 0 : r.call(e, {}))
                        } else document.head.appendChild(e)
                    }(d)
                })(e, c, t, r)
            }))(t).then(() => {
                e[t] = 0
            }, a => {
                throw delete e[t], a
            }))
        }
    })(), (() => {
        var e = {
            8068: 0
        };
        a.f.j = (t, r) => {
            var d = a.o(e, t) ? e[t] : void 0;
            if (0 !== d)
                if (d) r.push(d[2]);
                else if (/^(5873|6983|8068)$/.test(t)) e[t] = 0;
            else {
                var c = new Promise((a, r) => d = e[t] = [a, r]);
                r.push(d[2] = c);
                var f = a.p + a.u(t),
                    o = Error();
                a.l(f, r => {
                    if (a.o(e, t) && (0 !== (d = e[t]) && (e[t] = void 0), d)) {
                        var c = r && ("load" === r.type ? "missing" : r.type),
                            f = r && r.target && r.target.src;
                        o.message = "Loading chunk " + t + " failed.\n(" + c + ": " + f + ")", o.name = "ChunkLoadError", o.type = c, o.request = f, d[1](o)
                    }
                }, "chunk-" + t, t)
            }
        }, a.O.j = t => 0 === e[t];
        var t = (t, r) => {
                var d, c, [f, o, n] = r,
                    b = 0;
                if (f.some(t => 0 !== e[t])) {
                    for (d in o) a.o(o, d) && (a.m[d] = o[d]);
                    if (n) var i = n(a)
                }
                for (t && t(r); b < f.length; b++) c = f[b], a.o(e, c) && e[c] && e[c][0](), e[c] = 0;
                return a.O(i)
            },
            r = self.webpackChunk_N_E = self.webpackChunk_N_E || [];
        r.forEach(t.bind(null, 0)), r.push = t.bind(null, r.push.bind(r))
    })(), a.nc = void 0
})();
//# sourceMappingURL=webpack-14953cb57fc92c6b.js.map