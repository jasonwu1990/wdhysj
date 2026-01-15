! function() {
  function e(e, t) {
    return (t || "") + " (SystemJS Error#" + e + " https://git.io/JvFET#" + e + ")"
  }
  var t, n = "undefined" != typeof Symbol,
    r = "undefined" != typeof self,
    i = "undefined" != typeof document,
    o = r ? self : global,
    s = /\\/g;

  function c(e, t) {
    if (-1 !== e.indexOf("\\") && (e = e.replace(s, "/")), "/" === e[0] && "/" === e[1]) return t.slice(0, t.indexOf(":") + 1) + e;
    if ("." === e[0] && ("/" === e[1] || "." === e[1] && ("/" === e[2] || 2 === e.length && (e += "/")) || 1 === e.length && (e += "/")) || "/" === e[0]) {
      var n, r = t.slice(0, t.indexOf(":") + 1);
      if (n = "/" === t[r.length + 1] ? "file:" !== r ? (n = t.slice(r.length + 2)).slice(n.indexOf("/") + 1) : t.slice(8) : t.slice(r.length + ("/" === t[r.length])), "/" === e[0]) return t.slice(0, t.length - n.length - 1) + e;
      for (var i = n.slice(0, n.lastIndexOf("/") + 1) + e, o = [], c = -1, u = 0; u < i.length; u++) - 1 !== c ? "/" === i[u] && (o.push(i.slice(c, u + 1)), c = -1) : "." === i[u] ? "." !== i[u + 1] || "/" !== i[u + 2] && u + 2 !== i.length ? "/" === i[u + 1] || u + 1 === i.length ? u += 1 : c = u : (o.pop(), u += 2) : c = u;
      return -1 !== c && o.push(i.slice(c)), t.slice(0, t.length - n.length) + o.join("")
    }
  }

  function u(e, t) {
    return c(e, t) || (-1 !== e.indexOf(":") ? e : c("./" + e, t))
  }

  function a(e, t, n, r, i) {
    for (var o in e) {
      var s = c(o, n) || o,
        u = e[o];
      if ("string" == typeof u) {
        var a = p(r, c(u, n) || u, i);
        a ? t[s] = a : d("W1", o, u, "bare specifier did not resolve")
      }
    }
  }

  function f(e, t, n) {
    var r;
    for (r in e.imports && a(e.imports, n.imports, t, n, null), e.scopes || {}) {
      var i = u(r, t);
      a(e.scopes[r], n.scopes[i] || (n.scopes[i] = {}), t, n, i)
    }
    for (r in e.depcache || {}) n.depcache[u(r, t)] = e.depcache[r];
    for (r in e.integrity || {}) n.integrity[u(r, t)] = e.integrity[r]
  }

  function l(e, t) {
    if (t[e]) return e;
    var n = e.length;
    do {
      var r = e.slice(0, n + 1);
      if (r in t) return r
    } while (-1 !== (n = e.lastIndexOf("/", n - 1)))
  }

  function h(e, t) {
    var n = l(e, t);
    if (n) {
      var r = t[n];
      if (null === r) return;
      if (!(e.length > n.length && "/" !== r[r.length - 1])) return r + e.slice(n.length);
      d("W2", n, r, "should have a trailing '/'")
    }
  }

  function d(t, n, r, i) {
    console.warn(e(t, "Package target " + i + ", resolving target '" + r + "' for " + n))
  }

  function p(e, t, n) {
    for (var r = e.scopes, i = n && l(n, r); i;) {
      var o = h(t, r[i]);
      if (o) return o;
      i = l(i.slice(0, i.lastIndexOf("/")), r)
    }
    return h(t, e.imports) || -1 !== t.indexOf(":") && t
  }
  var v = n && Symbol.toStringTag,
    m = n ? Symbol() : "@";

  function g() {
    this[m] = {}
  }
  var y, w = g.prototype;

  function S(e) {
    return e.id
  }

  function b(e, t, n, r) {
    if (e.onload(n, t.id, t.d && t.d.map(S), !!r), n) throw n
  }

  function E(t, n, r) {
    var i = t[m][n];
    if (i) return i;
    var o = [],
      s = Object.create(null);
    v && Object.defineProperty(s, v, {
      value: "Module"
    });
    var c = Promise.resolve().then((function() {
        return t.instantiate(n, r)
      })).then((function(r) {
        if (!r) throw Error(e(2, "Module " + n + " did not instantiate"));
        var c = r[1]((function(e, t) {
          i.h = !0;
          var n = !1;
          if ("string" == typeof e) e in s && s[e] === t || (s[e] = t, n = !0);
          else {
            for (var r in e) t = e[r], r in s && s[r] === t || (s[r] = t, n = !0);
            e.__esModule && (s.__esModule = e.__esModule)
          }
          if (n)
            for (var c = 0; c < o.length; c++) {
              var u = o[c];
              u && u(s)
            }
          return t
        }), 2 === r[1].length ? {
          import: function(e) {
            return t.import(e, n)
          },
          meta: t.createContext(n)
        } : void 0);
        return i.e = c.execute || function() {}, [r[0], c.setters || []]
      }), (function(e) {
        throw i.e = null, i.er = e, b(t, i, e, !0), e
      })),
      u = c.then((function(e) {
        return Promise.all(e[0].map((function(r, i) {
          var o = e[1][i];
          return Promise.resolve(t.resolve(r, n)).then((function(e) {
            var r = E(t, e, n);
            return Promise.resolve(r.I).then((function() {
              return o && (r.i.push(o), !r.h && r.I || o(r.n)), r
            }))
          }))
        }))).then((function(e) {
          i.d = e
        }))
      }));
    return u.catch((function() {})), i = t[m][n] = {
      id: n,
      i: o,
      n: s,
      I: c,
      L: u,
      h: !1,
      d: void 0,
      e: void 0,
      er: void 0,
      E: void 0,
      C: void 0,
      p: void 0
    }
  }
  w.import = function(e, t) {
    var n = this;
    return Promise.resolve(n.prepareImport()).then((function() {
      return n.resolve(e, t)
    })).then((function(e) {
      var t = E(n, e);
      return t.C || function(e, t) {
        return t.C = function e(t, n, r, i) {
          if (!i[n.id]) return i[n.id] = !0, Promise.resolve(n.L).then((function() {
            return n.p && null !== n.p.e || (n.p = r), Promise.all(n.d.map((function(n) {
              return e(t, n, r, i)
            })))
          })).catch((function(e) {
            if (n.er) throw e;
            throw n.e = null, b(t, n, e, !1), e
          }))
        }(e, t, t, {}).then((function() {
          return function e(t, n, r) {
            if (r[n.id]) return n.E;
            if (r[n.id] = !0, !n.e) {
              if (n.er) throw n.er;
              return n.E ? n.E : void 0
            }
            var i, o = n.e;
            if (n.e = null, n.d.forEach((function(o) {
                try {
                  var s = e(t, o, r);
                  s && (i = i || []).push(s)
                } catch (e) {
                  throw n.er = e, b(t, n, e, !1), e
                }
              })), i) return n.E = j.call(Promise.all(i).then(c), (function() {
              n.E = null
            }));
            var s = c();
            if (s) return n.E = j.call(s, (function() {
              n.E = null
            }));

            function c() {
              try {
                var e = o.call(O);
                if (e) return e = e.then((function() {
                  n.C = n.n, b(t, n, null, !0)
                }), (function(e) {
                  throw n.er = e, b(t, n, e, !0), e
                }));
                n.C = n.n, n.L = n.I = void 0
              } catch (e) {
                throw n.er = e, e
              } finally {
                b(t, n, n.er, !0)
              }
            }
          }(e, t, {})
        })).then((function() {
          return t.n
        }))
      }(n, t)
    }))
  }, w.createContext = function(e) {
    var t = this;
    return {
      url: e,
      resolve: function(n, r) {
        return Promise.resolve(t.resolve(n, r || e))
      }
    }
  }, w.onload = function() {}, w.register = function(e, t) {
    y = [e, t]
  }, w.getRegister = function() {
    var e = y;
    return y = void 0, e
  };
  var O = Object.freeze(Object.create(null)),
    j = Promise.prototype.finally || function(e) {
      if ("function" != typeof e) return this.then(e, e);
      var t = this.constructor || Promise;
      return this.then((function(n) {
        return t.resolve(e()).then((function() {
          return n
        }))
      }), (function(n) {
        return t.resolve(e()).then((function() {
          throw n
        }))
      }))
    };
  o.System = new g, o.System.useRequiredMode = !0;
  var x = "undefined" != typeof $global ? $global : "function" == typeof getApp ? getApp().GameGlobal : void 0,
    P = window.__newSystemJsMode__ ? o.System : (void 0 !== x ? x.System : o.System) || o.System,
    R = P.constructor.prototype;
  R.instantiate = function(e, t) {
    throw new Error("Unable to instantiate ".concat(e, " from ").concat(t))
  };
  var M = "undefined" != typeof Symbol && Symbol.toStringTag;
  w.get = function(e) {
    var t = this[m][e];
    if (t && null === t.e && !t.E) return t.er ? null : t.n
  }, w.set = function(t, n) {
    try {
      new URL(t)
    } catch (n) {
      console.warn(Error(e("W3", '"' + t + '" is not a valid URL to set in the module registry')))
    }
    var r;
    M && "Module" === n[M] ? r = n : (r = Object.assign(Object.create(null), n), M && Object.defineProperty(r, M, {
      value: "Module"
    }));
    var i = Promise.resolve(r),
      o = this[m][t] || (this[m][t] = {
        id: t,
        i: [],
        h: !1,
        d: [],
        e: null,
        er: void 0,
        E: void 0
      });
    return !o.e && !o.E && (Object.assign(o, {
      n: r,
      I: void 0,
      L: void 0,
      C: i
    }), r)
  }, w.has = function(e) {
    return !!this[m][e]
  }, w.delete = function(e) {
    var t = this[m],
      n = t[e];
    if (!n || n.p && null !== n.p.e || n.E) return !1;
    var r = n.i;
    return n.d && n.d.forEach((function(e) {
        var t = e.i.indexOf(n); - 1 !== t && e.i.splice(t, 1)
      })), delete t[e],
      function() {
        var n = t[e];
        if (!n || !r || null !== n.e || n.E) return !1;
        r.forEach((function(e) {
          n.i.push(e), e(n.n)
        })), r = null
      }
  };
  var _ = "undefined" != typeof Symbol && Symbol.iterator;
  w.entries = function() {
    var e, t, n = this,
      r = Object.keys(n[m]),
      i = 0,
      o = {
        next: function() {
          for (; void 0 !== (t = r[i++]) && void 0 === (e = n.get(t)););
          return {
            done: void 0 === t,
            value: void 0 !== t && [t, e]
          }
        }
      };
    return o[_] = function() {
      return this
    }, o
  };
  var C = Promise.resolve(),
    L = {
      imports: {},
      scopes: {},
      depcache: {},
      integrity: {}
    },
    I = i;

  function A() {
    [].forEach.call(document.querySelectorAll("script"), (function(n) {
      if (!n.sp)
        if ("systemjs-module" === n.type) {
          if (n.sp = !0, !n.src) return;
          P.import("import:" === n.src.slice(0, 7) ? n.src.slice(7) : u(n.src, t)).catch((function(e) {
            if (e.message.indexOf("https://git.io/JvFET#3") > -1) {
              var t = document.createEvent("Event");
              t.initEvent("error", !1, !1), n.dispatchEvent(t)
            }
            return Promise.reject(e)
          }))
        } else if ("systemjs-importmap" === n.type) {
        n.sp = !0;
        var r = n.src ? fetch(n.src, {
          integrity: n.integrity
        }).then((function(e) {
          if (!e.ok) throw Error("Invalid status code: " + e.status);
          return e.text()
        })).catch((function(t) {
          return t.message = e("W4", "Error fetching systemjs-import map " + n.src) + "\n" + t.message, console.warn(t), "{}"
        })) : n.innerHTML;
        C = C.then((function() {
          return r
        })).then((function(r) {
          ! function(t, n, r) {
            var i = {};
            try {
              i = JSON.parse(n)
            } catch (t) {
              console.warn(Error(e("W5", "systemjs-importmap contains invalid JSON") + "\n\n" + n + "\n"))
            }
            f(i, r, t)
          }(L, r, n.src || t)
        }))
      }
    }))
  }

  function J(e) {
    return function(t) {
      var n, r, i = this;
      try {
        n = e(t)
      } catch (e) {
        return Promise.reject(e)
      }
      return r = n, Boolean(r && "function" == typeof r.then) ? new Promise((function(e) {
        return n.then((function() {
          e(i.getRegister())
        }))
      })) : i.getRegister()
    }
  }

  function W(e, t) {
    var n = R.instantiate;
    R.instantiate = function(r, i) {
      var o = r.substr(0, e.length) === e ? r.substr(e.length) : null;
      return null === o ? n.call(this, r, i) : t.call(this, o, i)
    }
  }
  w.prepareImport = function(e) {
    return (I || e) && (A(), I = !1), C
  }, i && (A(), window.addEventListener("DOMContentLoaded", A)), P.warmup = function(e) {
    var n = e.defaultHandler,
      r = e.handlers,
      s = o.System.useRequiredMode;
    if (function(e) {
        if (e) t = "no-schema:/";
        else {
          if (i) {
            var n = document.querySelector("base[href]");
            n && (t = n.href)
          }
          if (!t && "undefined" != typeof location) {
            var r = (t = location.href.split("#")[0].split("?")[0]).lastIndexOf("/"); - 1 !== r && (t = t.slice(0, r + 1))
          }
          if (!t && "undefined" != typeof process) {
            var o = process.cwd();
            t = "file://" + ("/" === o[0] ? "" : "/") + o.replace(/\\/g, "/") + "/"
          }
        }
      }(s), f(e.importMap || {}, e.importMapUrl ? t + e.importMapUrl : t, L), s && (n && W("no-schema:", J(n)), r))
      for (var c in r) W(c, J(r[c]))
  };
  var T, U, N = "";
  i && (window.addEventListener("error", (function(e) {
    B = e.filename, $ = e.error
  })), "undefined" != typeof location && (N = location.origin)), w.createScript = function(e) {
    var t = document.createElement("script");
    t.async = !0, e.indexOf(N + "/") && (t.crossOrigin = "anonymous");
    var n = L.integrity[e];
    return n && (t.integrity = n), t.src = e, t
  };
  var B, $, k = {},
    q = w.register;
  w.register = function(e, t) {
    if (i && "loading" === document.readyState && "string" != typeof e) {
      var n = document.querySelectorAll("script[src]"),
        r = n[n.length - 1];
      if (r) {
        r.src, T = e;
        var o = this;
        U = setTimeout((function() {
          k[r.src] = [e, t], o.import(r.src)
        }))
      }
    } else T = void 0;
    return q.call(this, e, t)
  }, w.instantiate = function(t, n) {
    var r = k[t];
    if (r) return delete k[t], r;
    var i = this;
    return new Promise((function(r, o) {
      var s = w.createScript(t);
      s.addEventListener("error", (function() {
        o(Error(e(3, "Error loading " + t + (n ? " from " + n : ""))))
      })), s.addEventListener("load", (function() {
        if (document.head.removeChild(s), B === t) o($);
        else {
          var e = i.getRegister();
          e && e[0] === T && clearTimeout(U), r(e)
        }
      })), document.head.appendChild(s)
    }))
  }, w.shouldFetch = function() {
    return !1
  }, "undefined" != typeof fetch && (w.fetch = fetch);
  var F = w.instantiate,
    G = /^(text|application)\/(x-)?javascript(;|$)/;
  w.instantiate = function(t, n) {
    var r = this;
    return this.shouldFetch(t) ? this.fetch(t, {
      credentials: "same-origin",
      integrity: L.integrity[t]
    }).then((function(i) {
      if (!i.ok) throw Error(e(7, i.status + " " + i.statusText + ", loading " + t + (n ? " from " + n : "")));
      var o = i.headers.get("content-type");
      if (!o || !G.test(o)) throw Error(e(4, 'Unknown Content-Type "' + o + '", loading ' + t + (n ? " from " + n : "")));
      return i.text().then((function(e) {
        return e.indexOf("//# sourceURL=") < 0 && (e += "\n//# sourceURL=" + t), (0, eval)(e), r.getRegister()
      }))
    })) : F.apply(this, arguments)
  }, w.resolve = function(n, r) {
    return p(L, c(n, r = r || t) || n, r) || function(t, n) {
      throw Error(e(8, "Unable to resolve bare specifier '" + t + (n ? "' from " + n : "'")))
    }(n, r)
  };
  var D = w.instantiate;
  w.instantiate = function(e, t) {
      var n = L.depcache[e];
      if (n)
        for (var r = 0; r < n.length; r++) E(this, this.resolve(n[r], e), e);
      return D.call(this, e, t)
    }, r && "function" == typeof importScripts && (w.instantiate = function(e) {
      var t = this;
      return Promise.resolve().then((function() {
        return importScripts(e), t.getRegister()
      }))
    }),
    function(e) {
      var t, n, r, i = e.System.constructor.prototype,
        o = i.import;
      i.import = function(i, s) {
        return function() {
          for (var i in t = n = void 0, e) a(i) || (t ? n || (n = i) : t = i, r = i)
        }(), o.call(this, i, s)
      };
      var s = [
          [],
          function() {
            return {}
          }
        ],
        c = i.getRegister;
      i.getRegister = function() {
        var i = c.call(this);
        if (i) return i;
        var o, u = function(i) {
          var o, s, c = 0;
          for (var u in e)
            if (!a(u)) {
              if (0 === c && u !== t || 1 === c && u !== n) return u;
              o ? (r = u, s = i && s || u) : o = u === r, c++
            } return s
        }(this.firstGlobalProp);
        if (!u) return s;
        try {
          o = e[u]
        } catch (e) {
          return s
        }
        return [
          [],
          function(e) {
            return {
              execute: function() {
                e(o), e({
                  default: o,
                  __useDefault: !0
                })
              }
            }
          }
        ]
      };
      var u = "undefined" != typeof navigator && -1 !== navigator.userAgent.indexOf("Trident");

      function a(t) {
        return n = t, !(e.hasOwnProperty && e.hasOwnProperty(n)) || !isNaN(t) && t < e.length || u && e[t] && "undefined" != typeof window && e[t].parent === window;
        var n
      }
    }("undefined" != typeof self ? self : global),
    function(e) {
      var t = e.System.constructor.prototype,
        n = /^[^#?]+\.(css|html|json|wasm)([?#].*)?$/;
      t.shouldFetch = function(e) {
        return n.test(e)
      };
      var r = /^application\/json(;|$)/,
        i = /^text\/css(;|$)/,
        o = /^application\/wasm(;|$)/,
        s = t.fetch;
      t.fetch = function(t, n) {
        return s(t, n).then((function(n) {
          if (!n.ok) return n;
          var s = n.headers.get("content-type");
          return r.test(s) ? n.json().then((function(e) {
            return new Response(new Blob(['System.register([],function(e){return{execute:function(){e("default",' + JSON.stringify(e) + ")}}})"], {
              type: "application/javascript"
            }))
          })) : i.test(s) ? n.text().then((function(e) {
            return new Response(new Blob(["System.register([],function(e){return{execute:function(){var s=new CSSStyleSheet();s.replaceSync(" + JSON.stringify(e) + ');e("default",s)}}})'], {
              type: "application/javascript"
            }))
          })) : o.test(s) ? (WebAssembly.compileStreaming ? WebAssembly.compileStreaming(n) : n.arrayBuffer().then(WebAssembly.compile)).then((function(n) {
            e.System.wasmModules || (e.System.wasmModules = Object.create(null)), e.System.wasmModules[t] = n;
            var r = [],
              i = [];
            return WebAssembly.Module.imports && WebAssembly.Module.imports(n).forEach((function(e) {
              var t = JSON.stringify(e.module); - 1 === r.indexOf(t) && (r.push(t), i.push("function(m){i[" + t + "]=m}"))
            })), new Response(new Blob(["System.register([" + r.join(",") + "],function(e){var i={};return{setters:[" + i.join(",") + "],execute:function(){return WebAssembly.instantiate(System.wasmModules[" + JSON.stringify(t) + "],i).then(function(m){e(m.exports)})}}})"], {
              type: "application/javascript"
            }))
          })) : n
        }))
      }
    }("undefined" != typeof self ? self : global),
    function(e) {
      var t = ("undefined" != typeof self ? self : global).System;
      s(t);
      var n, r = t.constructor.prototype,
        i = t.constructor,
        o = function() {
          i.call(this), s(this)
        };

      function s(e) {
        e.registerRegistry = Object.create(null)
      }
      o.prototype = r, t.constructor = o;
      var c = r.register;
      r.register = function(e, t, r) {
        if ("string" != typeof e) return c.apply(this, arguments);
        var i = [t, r];
        return this.registerRegistry[e] = i, n || (n = i, Promise.resolve().then((function() {
          n = null
        }))), c.apply(this, arguments)
      };
      var u = r.resolve;
      r.resolve = function(e, t) {
        try {
          return u.call(this, e, t)
        } catch (t) {
          if (e in this.registerRegistry) return e;
          throw t
        }
      };
      var a = r.instantiate;
      r.instantiate = function(e, t) {
        var n = this.registerRegistry[e];
        return n ? (this.registerRegistry[e] = null, n) : a.call(this, e, t)
      };
      var f = r.getRegister;
      r.getRegister = function() {
        var e = f.call(this),
          t = n || e;
        return n = null, t
      }
    }()
}(), window.__SystemJsReady__ = !0, (window.CCB || CCB).__imports.push(["spine", "./src/cocos-js/"], ["spinejs", "./src/cocos-js/"], ["spine.asm", "./src/cocos-js/"], ["spine.wasm", "./src/cocos-js/"]);