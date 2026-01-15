var n;
(function(e) {
  function t(e, t, r) {
    (n.entryInfo.param || {}).showRmLog4Ext ? n.fsAdapter.exists(e, (function(o) {
      if (!o) return r();
      console.log("rmFile-------\x3e>>>>>>", e), n.fsAdapter.rm(e, r, t)
    })) : n.fsAdapter.rm(e, r, t)
  }

  function r(n, e) {
    e = e || {};
    var t = n.uuids || {},
      r = n.paths || {},
      o = n.versions || {},
      i = n.types || [];
    for (var s in o)
      for (var f = o[s], c = 0, a = f.length; c < a; c++) {
        var u = f[c],
          l = f[++c];
        if ("string" != typeof l) break;
        var d = t[u];
        if (d) {
          var p = "cc.JsonAsset";
          if ("import" != s) {
            var g = r[u];
            if (!g) continue;
            p = i[g[1]]
          }
          p && (e[s + "." + d + "." + l] = p)
        }
      }
    return e
  }

  function o(e, t, o, i) {
    var s = e + t;
    n.fsAdapter.read(s, "json", (function(n, e) {
      if (n) return console.error(n), i();
      r(e, o), i()
    }))
  }
  e.EXT_NAMES_MAP = {
    "cc.JsonAsset": [".json"],
    "cc.Prefab": [".json"],
    "cc.ImageAsset": [".png", ".jpg"],
    "cc.Texture2D": [".png", ".jpg"],
    "cc.SpriteFrame": [".png", ".jpg"],
    "cc.AudioClip": [".mp3"],
    "cc.TTFFont": [".ttf"],
    "cc.BitmapFont": [".fnt", ".png"],
    "cc.BufferAsset": [".bin", ".jsonbin"],
    "sp.SkeletonData": [".skel", ".json"],
    default: [".json", ".plist", ".bin", ".png", ".jpg"]
  }, e.getVerMap = r;
  var i = /config.[\d\w]+.json$/;

  function s(e, t, r, s) {
    var f = {},
      c = {
        curVer: t,
        curCfgVer: r,
        curCfgName: "",
        jsList: [],
        configList: [],
        deltaMap: f
      },
      a = null,
      u = "cc.config." + (r = r || "_") + ".json",
      l = "config." + r + ".json",
      d = "index." + t + ".js",
      p = c.configList,
      g = {},
      m = {},
      A = !1,
      v = function(n) {
        if (!A) {
          if (A = !0, !n)
            for (var o in m) {
              var i = m[o],
                a = g[o];
              a && a == i || (f[o] = i)
            }
          console.log("getDeltaInfo[" + e + " " + t + " " + r + "] [" + c.curCfgName + "]: " + Object.keys(f).length), console.log("    oldBundleJsToRemove:", JSON.stringify(c.jsList)), console.log("    oldBundleConfigToRemove:", JSON.stringify(c.configList)), s(n, c)
        }
      };
    n.fsAdapter.existsDir(e, (function(t) {
      if (!t) return v();
      n.fsAdapter.readdir(e, (function(t, r) {
        if (t) return v(t);
        for (var s = 0, f = r.length; s < f; s++) {
          var A = r[s];
          ".js" != n.PATH.extname(A) ? A != u && A != l ? A.match(i) && p.push(A) : a = A : A != d && c.jsList.push(A)
        }
        c.curCfgName = a, n.CHAIN.limit(p, 1, (function(n, t, r) {
          o(e, n, m, r)
        }), (function(n) {
          return n ? v(n) : a && p.length ? void o(e, a, g, v) : v()
        }))
      }))
    }))
  }

  function f(r, o, i, f, c) {
    var a = n.fsAdapter.getWritablePath() + "data/assets/" + r + "/";
    o || (o = (n.indexInfo.bundleVers || {})[r]), c || (c = (n.indexInfo.bundleConfigVers || {})[r] || o), s(a, o, c, (function(r, o) {
      if (r) return f(r);
      n.CHAIN.limit(o.jsList, 5, (function(n, e, r) {
        t(a + n, !0, r)
      }), (function(r) {
        var i = !1,
          s = function(n) {
            i || (i = !0, n && console.error(n), f())
          },
          c = cc.assetManager.utils,
          u = Object.keys(o.deltaMap),
          l = 0;
        n.CHAIN.limit(u, 5, (function(r, i, s) {
          var f = o.deltaMap[r],
            u = e.EXT_NAMES_MAP[f] || e.EXT_NAMES_MAP.default;
          if (!u) return s();
          var d = r.split("."),
            p = d[0],
            g = d[1],
            m = d[2],
            A = c.decodeUuid(g),
            v = p + "/" + A.substring(0, 2) + "/" + A + "." + m;
          n.CHAIN.limit(u, 5, (function(n, e, r) {
            t(a + v + n, !0, (function(n) {
              ++l >= 10 ? (l = 0, setTimeout((function() {
                r()
              }), 16)) : r()
            }))
          }), s)
        }), (function(e) {
          n.CHAIN.limit(o.configList, 5, (function(n, e, r) {
            t(a + n, !0, r)
          }), s)
        }))
      }))
    }))
  }

  function c(e, t) {
    if (!n.isJsb && !n.MG) return t();
    if (n.trustPlatformCache) return t();
    var r = n.indexInfo.bundleVers || {},
      o = r ? Object.keys(r) : [],
      i = ["internal", "main"];
    o.indexOf("resources") >= 0 && i.push("resources");
    for (var s = 0, c = o.length; s < c; s++) {
      var a = o[s];
      i.indexOf(a) < 0 && i.push(a)
    }
    console.log("bundleNames to handler:", i), n.CHAIN.limit(i, 1, (function(n, e, t) {
      f(n, null, 0, (function(n) {
        n && console.error(n), t()
      }))
    }), t)
  }

  function a(e) {
    var r = n.entryInfo.path;
    if (!n.isJsb || !r) return e();
    if (n.trustPlatformCache) return e();
    var o = r.split("/"),
      i = o.pop(),
      s = (n.fsAdapter.getWritablePath() + "data/" + o.join("/") + "/").replace(/\/\/$/, "/");
    console.log("rmOldIndexJsons localDir:", s), n.fsAdapter.readdir(s, (function(r, o) {
      if (r) return e();
      for (var f = /^index-[\d\w\-._]+\.json$/, c = [], a = 0, u = o.length; a < u; a++) {
        var l = o[a];
        l != i && l.match(f) && c.push(l)
      }
      n.CHAIN.limit(c, 5, (function(n, e, r) {
        t(s + n, !0, r)
      }), e)
    }))
  }
  e.getDeltaInfo = s, e.rmOldBundle = f, e.rmOldVers = c, e.rmOldIndexJsons = a, n.dontPreloadRes && n.onBeforeBundle ? n.onBeforeBundle((function(e) {
    a((function() {
      c(n.entryInfo.param.ccbWaitRmOldVers, e)
    }))
  })) : n.onBeforeInitApp && n.onBeforeInitApp((function(e) {
    a((function() {
      c(n.entryInfo.param.ccbWaitRmOldVers, e)
    }))
  }))
})((n = window.CCB || {}).ASSET || (n.ASSET = {}));