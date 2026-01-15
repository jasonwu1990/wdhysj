var t = require("../../../../../../@babel/runtime/helpers/typeof"),
  e = window.__reflect,
  r = window.__extends;
u = window.mo = window.mo || {}, window.CONST = window.CONST || {}, window.modosdk = window.modosdk || {}, l = window.G = window.G || {}, "undefined" == typeof globalThis && ("undefined" != typeof window ? window.globalThis = window : "undefined" != typeof global && (global.globalThis = global)), "undefined" == typeof global && (globalThis.global = globalThis);
for (var n = ["mo", "moe", "CONST", "modosdk", "G", "egret", "moegret", "mocs"], i = 0, o = n.length; i < o; i++) {
  var a = n[i];
  globalThis[a] = globalThis[a] || {}
}
var s, u = globalThis.mo,
  l = (globalThis.moe, globalThis.CONST, globalThis.modosdk, globalThis.G),
  f = (globalThis.moegret, globalThis.mocs, globalThis.env, globalThis.egret, globalThis.eui, globalThis.cc),
  c = globalThis.jsb,
  p = (e = globalThis.__reflect = function(t, e, r) {
    var n = t.constructor;
    n || console.error(1003, "classDefinition"), n.prototype || console.error(1012, "classDefinition"), void 0 === e && console.error(1003, "className");
    var i = n.prototype;
    Object.defineProperty(i, "__class__", {
      value: e,
      enumerable: !1,
      writable: !0
    });
    var o = [e];
    r && (o = o.concat(r));
    var a = i.__types__;
    if (i.__types__)
      for (var s = a.length, u = 0; u < s; u++) {
        var l = a[u]; - 1 == o.indexOf(l) && o.push(l)
      }
    Object.defineProperty(i, "__types__", {
      value: o,
      enumerable: !1,
      writable: !0
    });
    var f = globalThis.mo;
    f && f.DECORATOR && f.DECORATOR.reflect && f.DECORATOR.reflect(t.constructor, e, r)
  }, r = globalThis.__extends = globalThis.__extends || function(t, e) {
    for (var r in e) e.hasOwnProperty(r) && (t[r] = e[r]);

    function n() {
      this.constructor = t
    }
    t.prototype = null === e ? Object.create(e) : (n.prototype = e.prototype, new n)
  }, globalThis.__decorate = globalThis.__decorate || function(e, r, n, i) {
    var o, a = arguments.length,
      s = a < 3 ? r : null === i ? i = Object.getOwnPropertyDescriptor(r, n) : i;
    if ("object" == ("undefined" == typeof Reflect ? "undefined" : t(Reflect)) && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, r, n, i);
    else
      for (var u = e.length - 1; u >= 0; u--)(o = e[u]) && (s = (a < 3 ? o(s) : a > 3 ? o(r, n, s) : o(r, n)) || s);
    return a > 3 && s && Object.defineProperty(r, n, s), s
  }, globalThis.__awaiter = globalThis.__awaiter || function(t, e, r, n) {
    return new(r || (r = Promise))((function(i, o) {
      function a(t) {
        try {
          u(n.next(t))
        } catch (t) {
          o(t)
        }
      }

      function s(t) {
        try {
          u(n.throw(t))
        } catch (t) {
          o(t)
        }
      }

      function u(t) {
        t.done ? i(t.value) : new r((function(e) {
          e(t.value)
        })).then(a, s)
      }
      u((n = n.apply(t, e || [])).next())
    }))
  }, globalThis.__assign = globalThis.__assign || Object.assign || function(t) {
    for (var e, r = 1, n = arguments.length; r < n; r++)
      for (var i in e = arguments[r]) Object.prototype.hasOwnProperty.call(e, i) && (t[i] = e[i]);
    return t
  }, globalThis.__encodeURIComponent = globalThis.encodeURIComponent || globalThis.encodeURI || function(t) {
    return t
  });
globalThis.__spreadArrays = globalThis.__spreadArrays || function() {
  for (var t = 0, e = 0, r = arguments.length; e < r; e++) t += arguments[e].length;
  var n = Array(t),
    i = 0;
  for (e = 0; e < r; e++)
    for (var o = arguments[e], a = 0, s = o.length; a < s; a++, i++) n[i] = o[a];
  return n
};
Number.EPSILON || (Number.EPSILON = Math.pow(2, -52)),
  function(t) {
    t.NET_$requestHttp = "NET.$requestHttp", t.PROJ_$loadCfg = "PROJ.$loadCfg", t.$tsx = "$tsx", t.PB_$fromJSON = "PB.$fromJSON", t.PB_$lookupType = "PB.$lookupType"
  }((s = u || (u = {})).HANDLER_TYPE || (s.HANDLER_TYPE = {})),
  function(t) {
    t.SYS_isNative = "SYS.isNative", t.SYS_isMobile = "SYS.isMobile", t.SYS_isBrowser = "SYS.isBrowser", t.SYS_isWebView = "SYS.isWebView", t.SYS_isMiniGame = "SYS.isMiniGame", t.SYS_isMiniProgram = "SYS.isMiniProgram", t.SYS_isNodeJs = "SYS.isNodeJs", t.SYS_isIOS = "SYS.isIOS", t.SYS_isMOMA = "SYS.isMOMA"
  }(s.BOOL_TYPE || (s.BOOL_TYPE = {})),
  function(t) {
    t.SYS_runtimeType = "SYS.runtimeType", t.SYS_os = "SYS.os", t.SYS_language = "SYS.language", t.SYS_languageCode = "SYS.languageCode", t.SYS_mgPlatform = "SYS.mgPlatform"
  }(s.STR_TYPE || (s.STR_TYPE = {})),
  function(t) {
    t.SYS_osType = "SYS.osType"
  }(s.NUM_TYPE || (s.NUM_TYPE = {})),
  function(t) {
    t.SYS_localStorage = "SYS.localStorage", t.SYS_asyncLocalStorage = "SYS.asyncLocalStorage"
  }(s.OBJ_TYPE || (s.OBJ_TYPE = {})), (u || (u = {})).$setEnumValues = function(t, e, r, n, i) {
    for (var o = e.split("."), a = t, s = 0; s < o.length; s++) {
      var u = o[s];
      if (!u) return;
      a = a[u] = a[u] || {}
    }
    if (r)
      for (var l = 0, f = r.length; l < f; ++l) {
        var c = r[l],
          p = c;
        n && (p = n[l]), a[c] = p
      }
    if (i)
      for (var h in i) a[h] = i[h]
  },
  function(t) {
    function e(e, r, n, i) {
      t.$setEnumValues(t, e, r, n, i)
    }
    e("CLASS_EVT.Emitter", ["ON_DATA", "_ON_DATA_AFTER", "__ON_DCHG", "__ON_DCHG_A"]), e("EVT_NET", ["ON_NET_CHANGED"]), e("NET_TYPE", ["wifi", "unknown", "none"], null, {
      _2g: "2g",
      _3g: "3g",
      _4g: "4g"
    }), e("SYS.API", ["doJsReady", "openUrl", "setClipboard", "getClipboard", "closeLoading", "reloadGame", "exitGame", "showLoadingMsg", "runProgress", "openDebug", "closeDebug", "tagModule", "tagLayerList"]), e("ERR_CODE", [], null, {
      common: -1e4,
      timeout: -10001,
      isNotJson: -10002
    }), e("SYS.OS_TYPE", [], null, {
      unknown: 0,
      ios: 1,
      android: 2,
      windowsPhone: 3,
      windowsPC: 4,
      macOS: 5,
      ohos: 6
    })
  }(u || (u = {})),
  function(t) {
    ! function(t) {
      function e(e, r, n) {
        var i = t[e] = t[e] || {};
        if (r)
          for (var o = 0, a = (r = r.sort()).length; o < a; ++o) {
            var s = u = r[o];
            i[u] = s
          }
        if (n)
          for (var u in n) i[u] = n[u]
      }
      e("API", ["stat", "access", "exists", "rm", "rename", "download"]), e("ACCESS_MODE", [], {
        F_OK: 0,
        R_OK: 1,
        W_OK: 2,
        X_OK: 3
      })
    }(t.FS = t.FS || {})
  }(u || (u = {})), l || (l = {}),
  function(t) {
    t.lang = "zh";
    var e = {};

    function r(t, e, r) {
      t[e + "_b"] && t[e + "_b"].apply(t, r || []), t["" + e] && t["" + e].apply(t, r || []), t[e + "_a"] && t[e + "_a"].apply(t, r || [])
    }

    function n(t, e, r, n, i) {
      var o = t.prototype;
      t.hasOwnProperty(n) || Object.defineProperty(t, n, {
        value: {}
      });
      var a = t[n],
        s = a[r];
      if (!s) {
        var u = Object.getPrototypeOf(o);
        if (null == u) return;
        for (; !u.hasOwnProperty(r);)
          if (null == (u = Object.getPrototypeOf(u))) return;
        s = Object.getOwnPropertyDescriptor(u, r)["__sets__" == n ? "set" : "get"]
      }
      if (s && (a[r] = s), s) return "__sets__" == n ? s.call(e, i) : s.call(e)
    }
    t.getLangText = function(r, n, i) {
      if (null == r || "" == r) return r;
      var o = n || t.lang,
        a = e[o],
        s = e.$,
        u = a && a[r] || s && s[r];
      return null == u ? i ? null : r : u
    }, t.setLangTextMap = function(t, r) {
      if (!r)
        for (var n in e) delete e[n];
      for (var i in t) {
        var o = t[i],
          a = e[i] = e[i] || {};
        if (o)
          if (r)
            for (var s in o) a[s] = o[s];
          else e[i] = o
      }
    }, t.__doPhase = r, t.__ctor = function(t) {
      r(t, "ctor")
    }, t.__define = function(t, e, r, n) {
      var i = {
        configurable: !0,
        enumerable: !0
      };
      i.get = r || function() {}, i.set = n || function() {}, Object.defineProperty(t, e, i)
    }, t.defineClassProp = function(t, e, r, n) {
      var i = {
        configurable: !0,
        enumerable: !1
      };
      r && (i.get = r), n && (i.set = n), Object.defineProperty(t, e, i)
    }, t.__cb_empty = function(t, e) {}, t.__emptyFunc = function() {}, t.cb_defaultLog = function(e, r) {
      e ? t.error(e) : t.warn(r)
    }, t.runFunc = function(t, e, r, n) {
      var i = !1,
        o = function(t, e) {
          i || (i = !0, r ? r.apply(n, arguments) : t && console.error(t), r = null, n = null)
        };
      try {
        var a = [].concat(e);
        return a.push(o), t.apply(null, a)
      } catch (t) {
        if (i) throw t;
        return void o(t)
      }
    }, t.tsx = function() {
      return t.handlerMgr.run(t.HANDLER_TYPE.$tsx, arguments)
    }, t.superSetter = function(t, e, r, i) {
      n(t, e, r, "__sets__", i)
    }, t.superGetter = function(t, e, r) {
      return n(t, e, r, "__gets__")
    }
  }(u || (u = {})),
  function(e) {
    ! function(e) {
      e.getValue = function(e, r, n) {
        var i = function e(r, n) {
          if (null == r || null == n) return null;
          if (void 0 !== r[n]) return r[n];
          if ("string" != typeof n || !n) return null;
          var i = n.indexOf(".");
          if (i <= 0) return null;
          var o = r[n.substring(0, i)];
          if (!o || "object" != t(o)) return null;
          var a = n.substring(i + 1);
          return void 0 !== o[a] ? o[a] : o.getValue && "function" == typeof o.getValue ? o.getValue(a) : e(o, a)
        }(e, r);
        return null == i && null != n ? n : i
      }
    }(e.OBJ || (e.OBJ = {}))
  }(u || (u = {})),
  function(e) {
    ! function(e) {
      e.fmt = function() {
        for (var e = [], r = 0; r < arguments.length; r++) e[r] = arguments[r];
        var n = e.length;
        if (n < 1) return "";
        var i = e[0],
          o = !0;
        if ("object" == t(i)) {
          try {
            i = i instanceof Error ? i.stack : JSON.stringify(i)
          } catch (e) {
            i += ""
          }
          o = !1
        }
        null == i && (i = "null"), i += "";
        var a = 1;
        o && (i = i.replace(/(%d)|(%i)|(%s)|(%f)|(%o)/g, (function(r) {
          if (e.length <= a) return r;
          var n = e[a++];
          if ("%d" == r || "%i" == r) return parseInt(n);
          if ("object" == t(n)) try {
            return n instanceof Error ? n.stack : JSON.stringify(n)
          } catch (t) {
            return n + ""
          }
          return n
        })));
        for (var s = a; s < n; ++s) {
          var u = e[s];
          if ("object" == t(u)) try {
            if (u instanceof Error) return u.stack;
            u = JSON.stringify(u)
          } catch (e) {
            u += ""
          }
          i += "    " + u
        }
        return i
      }
    }(e.STR || (e.STR = {}))
  }(u || (u = {})),
  function(t) {
    ! function(e) {
      e.__classId = 1;
      var r = [];

      function n(t, n, o) {
        if (t.__classId = e.__classId++, n) {
          t.__classPath = n;
          var a = n.split(".");
          t.__className = a[a.length - 1]
        } else t.__classPath = null, t.__className = null;
        i(t.prototype);
        for (var s = 0, u = r.length; s < u; s++)(0, r[s])(t, n)
      }

      function i(e) {
        t.defineClassProp(e, "__class", (function() {
          return this.constructor
        })), t.defineClassProp(e, "__classPath", (function() {
          var t = this.__class;
          return t ? t.__classPath : null
        })), t.defineClassProp(e, "__className", (function() {
          var t = this.__class;
          return t ? t.__className : null
        }))
      }
      e.reflect = n, e.onRegisterClass = function(t) {
        r.push(t)
      }, e.__genGetterForClassInfo = i, e.clazz = function(t) {
        if ("string" == typeof t || !t) return function(e) {
          n(e, t)
        };
        n(t, null)
      }, e.redecorateClassProp = function(r, n, i) {
        t.__define(r.prototype, n, (function() {
          return t.superGetter(r, this, n)
        }), (function(e) {
          t.superSetter(r, this, n, e)
        })), e.decorate(i, r.prototype, n, null)
      }
    }(t.DECORATOR || (t.DECORATOR = {}))
  }(u || (u = {})), u.DECORATOR.decorate = function(e, r, n, i) {
    var o, a = arguments.length,
      s = a < 3 ? r : null === i ? i = Object.getOwnPropertyDescriptor(r, n) : i;
    if ("object" == ("undefined" == typeof Reflect ? "undefined" : t(Reflect)) && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, r, n, i);
    else
      for (var u = e.length - 1; u >= 0; u--)(o = e[u]) && (s = (a < 3 ? o(s) : a > 3 ? o(r, n, s) : o(r, n)) || s);
    return a > 3 && s && Object.defineProperty(r, n, s), s
  }, u.$require = function(t) {
    throw Error("Cannot use $require in current js engine")
  }, e = window.__reflect = function(t, e, r) {
    t.__class__ = e, r ? r.push(e) : r = [e], t.__types__ = t.__types__ ? r.concat(t.__types__) : r, u.DECORATOR.reflect(t.constructor, e, r)
  };
window.moclass = function() {
  return clazz.apply(u.DECORATOR, arguments)
};
! function(t) {
  ! function(t) {
    var e = {};

    function r() {
      return JSON.stringify(e)
    }
    t.set = function(t, r) {
      e[t] = r
    }, t.get = function(t) {
      return e[t]
    }, t.getInfo = r, t.print = function() {
      console.info(r())
    }
  }(t.VERSION || (t.VERSION = {}))
}(u || (u = {})),
function(t) {
  t.__extendsGS = function(t, e) {
    for (var r = [], n = 2; n < arguments.length; n++) r[n - 2] = arguments[n];
    if (e)
      for (var i = 0; i < r.length; i++) {
        var o = r[i],
          a = Object.getOwnPropertyDescriptor(e, o);
        a ? Object.defineProperty(t, o, a) : console.error("cannot get OwnPropertyDescriptor of [" + o + "]")
      } else console.error("src of __extendsGs cannot be null!")
  }, t.__defineIfEmpty = function(t, e, r, n, i) {
    if (!Object.getOwnPropertyDescriptor(t, e)) {
      var o = {
        configurable: !0,
        enumerable: !!i
      };
      r && (o.get = r), n && (o.set = n), Object.defineProperty(t, e, o)
    }
  }, t.setExt = function(t, e, r) {
    var n = t.$$extData = t.$$extData || {};
    if ("string" == typeof e || "number" == typeof e) n[e] = r;
    else
      for (var i in e) n[i] = e[i]
  }, t.getExt = function(t, e) {
    var r = t.$$extData;
    return r ? r[e] : null
  }, t.clearExt = function(t) {
    delete t.$$extData
  };
  var r = 1;
  t.genHashCode = function() {
    return r++
  }, t.each = function(t, e, r) {
    if (t instanceof Array)
      for (var n = 0, i = t.length; n < i; n++) e.call(r, t[n], n);
    else
      for (var o in t) e.call(r, t[o], o)
  }, t.$timeHandlerInfo = {};
  var n = function() {
    function t() {
      this.list = [], this.tmpList = []
    }
    return t.prototype._swap = function() {
      var t = this.tmpList;
      this.tmpList = this.list, this.list = t, this.tmpList.length = 0
    }, t.prototype.exec = function(t, e) {
      var r = !1,
        n = this.list,
        i = this.tmpList;
      i.length = 0;
      var o = n.length;
      if (o) {
        for (var a = 0, s = o; a < s; a++) {
          var u = n[a];
          u && u[0] ? i.push(u) : r = !0
        }
        for (var l = 0, f = i.length; l < f; l++) {
          var c = i[l];
          c[0].apply(c[1], e)
        }
        if (i.length = 0, t) {
          for (var p = o; p < n.length; ++p) i.push(n[p]);
          this._swap()
        } else if (r) {
          for (var h = 0, d = n.length; h < d; h++) {
            var g = n[h];
            g && g[0] && i.push(g)
          }
          this._swap()
        }
      }
    }, t.prototype.register = function(t, e) {
      if (t) {
        for (var r = this.list, n = !1, i = 0, o = r.length; i < o; i++) {
          var a = r[i];
          if (a && a[0] == t && a[1] == e) {
            n = !0;
            break
          }
        }
        n || r.push([t, e])
      }
    }, t.prototype.unRegister = function(t, e, r) {
      for (var n = this.list, i = 0, o = n.length; i < o; i++) {
        var a = n[i];
        if (a && a[0] == e && a[1] == r && (n[i] = null, t)) break
      }
    }, t.prototype.clear = function() {
      this.list.length = 0, this.tmpList.length = 0
    }, t
  }();
  t.ListenerExecutor = n, e(n.prototype, "mo.ListenerExecutor");
  var i = new n,
    o = new n;
  t.nextTick = function(e, r) {
    i.register(e, r), i.custInited || (i.custInited = !0, t.$timeHandlerInfo.nextTick ? t.$timeHandlerInfo.nextTick((function() {
      i.custInited = !1, i.exec(!0, [])
    })) : window.setTimeout((function() {
      i.custInited = !1, i.exec(!0, [])
    }), 1))
  };
  var a = null,
    s = null,
    u = 0,
    l = 0;

  function f(e) {
    var r = Date.now();
    null == e && (e = 0, a && (e = r - a)), s && 0 != e ? (u += e, l >= t.PROJ.countOfCalTimerDeviation && (e += r - s - u, l = 0, u = 0, s = r)) : (s = r, l = 0, u = 0), a = r, o.exec(!1, [e])
  }
  var c, p = null;
  t.tick = function(e, r) {
    if (o.register(e, r), !o.custInited)
      if (t.$timeHandlerInfo.tick) o.custInited = !0, null != p && (window.clearInterval(p), p = null), t.$timeHandlerInfo.tick((function(t) {
        f(t)
      }));
      else {
        if (o.defaultInited) return;
        o.defaultInited = !0, p = window.setInterval((function() {
          f(null)
        }), window.__tickDuration || 16)
      }
  }, t.$changeAppState = function() {
    null != p && (window.clearInterval(p), p = null), o.custInited || t.isBackground || (p = window.setInterval((function() {
      f(null)
    }), window.__tickDuration || 16))
  }, t.clearTick = function(t, e) {
    o.unRegister(!0, t, e)
  }, t.__extendsStaticObj = function(e, r) {
    if (!e || !r) return null;
    var n = e.__classId,
      i = e[r];
    return i && i.__classId == n || ((i = e[r] = t.OBJ.merge({}, i)).__classId = n), i
  }, t.ON_WIN_ERROR = "ON_WIN_ERROR", t.$onFillWinErrInfo = function(t) {
    c = t
  }, t.$doWinError = function(e, r, n, i, o, a, s) {
    var u = "";
    s && s instanceof Error && (u = s.stack, n || (n = s.message)), !n && s && "string" == typeof s && (n = s);
    var l = {};
    l.clientVersion = t.PROJ.version, l.msg = n, l.fileName = i, l.lineNo = o, l.colNo = a, l.error = s, l.stack = u;
    try {
      c && c(l)
    } catch (t) {
      console.error(t)
    }
    return t.emitter.emit(t.ON_WIN_ERROR, l), t.PROJ.alertErrorEnabled && alert(n + "\n" + u), e && e.apply(r, Array.prototype.slice.call(arguments, 2)), !!t.PROJ.alertErrorEnabled
  }
}(u || (u = {})),
function(r) {
  var n = function() {
    function e() {
      this._getterMap = {}, this._defaultMap = {}
    }
    return e.prototype.has = function(t) {
      return !!this._getterMap[t]
    }, e.prototype.register = function(t, e) {
      this._getterMap[t] = e
    }, e.prototype.setDefault = function(t, e) {
      this._defaultMap[t] = e
    }, e.prototype.get = function(t) {
      var e = this._getterMap[t],
        r = e ? e() : void 0;
      return null == r && (r = this._defaultMap[t]), r
    }, e.prototype.is = function(t) {
      return !!this.get(t)
    }, e.prototype.num = function(e) {
      var r = this.get(e);
      if (null == r) return r;
      var n = t(r);
      return "number" == n ? r : "string" == n ? parseFloat(r) : NaN
    }, e.prototype.str = function(t) {
      var e = this.get(t);
      return null == e || "string" == typeof e ? e : e + ""
    }, e
  }();
  r.GetterMgr = n, e(n.prototype, "mo.GetterMgr")
}(u || (u = {})),
function(t) {
  var r = function() {
    function t() {
      this._handlerMap = {}, this._ctxMap = {}
    }
    return t.prototype.has = function(t) {
      return !!this._handlerMap[t]
    }, t.prototype.run = function(t, e, r) {
      var n = this._handlerMap[t];
      if (!n) throw r && r.recycle(e), new Error((this.name ? "HandlerMgr [" + this.name + "] : " : "") + "Please register handler of type [" + t + "]!");
      var i = n.apply(this._ctxMap[t], e);
      return r && r.recycle(e), i
    }, t.prototype._set = function(t, e, r) {
      null != t && "" != t && (void 0 === e ? (delete this._handlerMap[t], delete this._ctxMap[t]) : (this._handlerMap[t] = e, this._ctxMap[t] = r))
    }, t.prototype.set = function(t, e, r) {
      if (Array.isArray(t))
        for (var n = 0, i = t.length; n < i; n++) this._set(t[n], e, r);
      else this._set(t, e, r)
    }, t.prototype.register = function(t, e) {
      this._set(t, e)
    }, t
  }();
  t.HandlerMgr = r, e(r.prototype, "mo.HandlerMgr"), t.bindGetter = function(e, r) {
    var n = function(e) {
      var r = e.lastIndexOf(".");
      if (r < 0) return {
        target: t,
        prop: e
      };
      var n = e.substring(0, r),
        i = e.substring(r + 1);
      return {
        target: 0 == n.indexOf("G.") || 0 == n.indexOf("mo.") ? t.OBJ.getValue(window, n) : t.OBJ.getValue(t, n),
        prop: i
      }
    }(e);
    n.target && n.prop && t.__define(n.target, n.prop, r.bind({
      exp: e
    }))
  }, t.handlerMgr = new r, t.boolGetterMgr = new t.GetterMgr, t.strGetterMgr = new t.GetterMgr, t.numGetterMgr = new t.GetterMgr, t.objGetterMgr = new t.GetterMgr
}(u || (u = {})),
function(e) {
  ! function(r) {
    var n = {},
      i = {},
      o = {};
    r.initLogger = function(t, e, r) {
      f(t, e, r >= 0 ? r : 3)
    };
    var a = [],
      s = function() {},
      u = ["debug", "log", "info", "warn", "error"];

    function l(t, e, n) {
      for (var i = c(e), o = 0, a = u.length; o < a; o++) i > o ? t[u[o]] = s : n ? (console[u[o]] || console.log).bind(console) : r.$bindLog(t, o, e)
    }

    function f(t, r, o) {
      n[r] = t, null != o && (i[r] = o);
      var s = globalThis.env;
      if (!(s && s.get || e.SYS && void 0 !== e.SYS.isNative)) return a.push([t, r]), void l(t, r, !0);
      for (var u = 0, f = a.length; u < f; u++) {
        var c = a[u];
        l(c[0], c[1])
      }
      a.length = 0, l(t, r)
    }

    function c(t) {
      var r = o[t];
      if (null != r) return r;
      var n = function(t) {
        var r = globalThis.env,
          n = null,
          i = r && r.get ? r.get("logLvl") : e.PROJ ? e.PROJ.logLvl : null;
        return "number" == typeof i && (i = {
          default: i
        }), null == (n = (i = i || {})[t]) && (n = i.default), n
      }(t);
      return null == n && (n = i[t]), n || 0
    }
    r.$bindLog = function(r, n, i) {
      var o, a = u[n],
        s = console[a] || console.log;
      r[a] = e.SYS && e.SYS.isNative ? (o = s, function() {
        for (var e = [], r = 0; r < arguments.length; r++) e[r] = arguments[r];
        o = o || console.log;
        try {
          for (var n = [], i = 0, a = e.length; i < a; i++) {
            var s = e[i];
            try {
              s instanceof Error ? n.push(s.message + "\n", s.stack) : "object" == t(s) ? n.push(JSON.stringify(s)) : n.push(s)
            } catch (e) {
              n.push(s)
            }
          }
          o.apply(console, n)
        } catch (r) {
          o.apply(console, e)
        }
      }) : s.bind(console)
    }, r.setLvl = function(t, e, r) {
      if (o[t] = e, "default" == t) {
        for (var i in n)
          if ("default" != i) {
            var a = n[i];
            a && f(a, i, e)
          }
      } else {
        var s = n[t];
        if (!s) return;
        f(s, t, e)
      }
    }, r.getLoggerLvl = c, r.reload = function() {
      for (var t in n) f(n[t], t)
    }, f(e, "mo", 3), f(e.LOG, "mo.LOG", 3)
  }(e.LOG || (e.LOG = {}))
}(u || (u = {})),
function(t) {
  var r = function() {
    function t() {
      this._list = [], this.volume = 20
    }
    return t.prototype.goc = function() {
      var t = this._list.pop();
      return t || (t = []), t
    }, t.prototype.recycle = function(t) {
      t && (t.length = 0, this._list.length < this.volume && this._list.push(t))
    }, t
  }();
  t.ListPool = r, e(r.prototype, "mo.ListPool")
}(u || (u = {})),
function(t) {
  var r = function() {
    function e() {
      this.count = 0
    }
    return e.prototype.gen = function(e, r) {
      this.count++, this.count >= 1e10 && (this.count = 0);
      var n = e + "|" + Date.now() + "|" + this.count,
        i = t.MD5;
      return r && i && i.encode ? i.encode(n) : n
    }, e
  }();
  t.UkGenerator = r, e(r.prototype, "mo.UkGenerator")
}(u || (u = {})),
function(t) {
  var r = new t.UkGenerator,
    n = function() {
      function t() {
        this._map = {}, this._curCount = 0, this.volume = 100, this._hashKey = r.gen("ArrPool-hash")
      }
      return t.prototype.get = function() {
        var t = this,
          e = t._map;
        for (var r in e) {
          var n = e[r];
          if (n) return delete e[r], t._curCount--, n
        }
        return t._curCount = 0, []
      }, t.prototype.recycle = function(t) {
        if (t && !(this._curCount >= this.volume)) {
          var e = this._map,
            n = t.$uk$ = t.$uk$ || r.gen(this._hashKey);
          e[n] || (t.length = 0, this._curCount++, e[n] = t)
        }
      }, t.prototype.clear = function() {
        this._map = {}, this._curCount = 0
      }, t
    }();
  t.ArrPool = n, e(n.prototype, "mo.ArrPool"), t.arrPool = new n, t.arrPool.volume = 1e3
}(u || (u = {})),
function(t) {
  var r = function() {
    function t() {
      this._volume = 20, this._list = []
    }
    return t.prototype.setVolume = function(t) {
      this._volume = t
    }, t.prototype.get = function(t) {
      var e = this._list.pop() || this._creator(t);
      return this._onReset && this._onReset(e, t), e
    }, t.prototype.recycle = function(t) {
      this._list.length >= this._volume ? this._onRelease && this._onRelease(t) : (this._onRecycle && this._onRecycle(t), this._list.push(t))
    }, t.prototype.setCreator = function(t) {
      this._creator = t
    }, t.prototype.onReset = function(t) {
      this._onReset = t
    }, t.prototype.onRecycle = function(t) {
      this._onRecycle = t
    }, t.prototype.onRelease = function(t) {
      this._onRelease = t
    }, t.prototype.clear = function() {
      var t = this._onRelease;
      if (t) {
        var e = [].concat(this._list);
        this._list.length = 0;
        for (var r = 0, n = e.length; r < n; r++) t.call(this, e[r])
      } else this._list.length = 0
    }, t
  }();
  t.EasyPool = r, e(r.prototype, "mo.EasyPool")
}(u || (u = {})),
function(t) {
  function r(e) {
    if (e) {
      var r = e.prototype;
      t.__define(r, "_hasDtored", (function() {
        return this.destroyed
      }), (function(t) {
        this.destroyed = t
      })), t.__define(r, "hasDtored", (function() {
        return this.destroyed
      }))
    }
  }

  function n(e) {
    if (e) {
      var r = e.prototype;
      r.wrapEmitter = function(e) {
        return t.EmitterWrapper.wrap(this, e)
      }, r.unwrapEmitter = r.rmWrapper = function(e) {
        e && t.EmitterWrapper.destroyWrapper(this, e)
      }, r.onEmitter = function(t, e, r) {
        if (t) {
          var n = this.wrapEmitter(t);
          n && n.on(e, r)
        }
      }, r.unEmitter = function() {
        t.EmitterWrapper.destroyWrapper(this)
      }, r.offEmitter = function(e) {
        var r = [this];
        arguments.length > 0 && r.push(e), t.EmitterWrapper.destroyWrapper.apply(t.EmitterWrapper, r)
      }
    }
  }
  t.$initHasDtoredProp = r, t.$initEmitterWrapper = n, t.doNew = function(t, e) {
    e = e || {};
    var r = t.prototype;
    r.doCtor && (e.autoCtorDisabled = !0);
    var n = new t(e);
    return r.doCtor && n.doCtor(), n
  }, t.__instMap = {}, t.inst = function(e) {
    if (!e) return null;
    var r = e.__classId;
    if (!r) return null;
    var n = t.__instMap[r];
    return n || (n = t.__instMap[r] = new e), n
  };
  var i = function() {
    function e(t) {
      t = this._ctorOpt = t || {}, this._onFCtor(), this._onNew(), t.autoCtorDisabled || this.doCtor()
    }
    return Object.defineProperty(e.prototype, "hashCode", {
      get: function() {
        return this._hashCode || (this._hashCode = t.genHashCode()), this._hashCode
      },
      enumerable: !1,
      configurable: !0
    }), e.prototype._onFCtor = function() {}, e.prototype._onNew = function() {}, e.prototype.doCtor = function() {
      this._ctored || (this._ctored = !0, t.__doPhase(this, "ctor"))
    }, e.prototype.ctor_b = function() {}, e.prototype.ctor_a = function() {}, e.prototype.$reset = function(t, e) {}, e.prototype.$recycle = function() {}, e.prototype.dtor_b = function() {}, e.prototype.dtor_a = function() {}, e.prototype.dtor_d = function() {}, e.prototype.doDtor = function() {
      this.destroy()
    }, e.prototype.destroy = function() {
      this.destroyed || (this.destroyed = !0, t.EmitterWrapper.destroyWrapper(this), t.__doPhase(this, "dtor"), t.clearExt(this), this.dontDelDataWhenDtor || delete this.$$data, delete this._deriveMap, delete this._cache4derive, this.$emitterExecutor && this.$emitterExecutor.destroy())
    }, e
  }();
  t.Class = i, e(i.prototype, "mo.Class"), t.DECORATOR.__genGetterForClassInfo(i.prototype), r(i), n(i)
}(u || (u = {})),
function(t) {
  var r = function() {
    function t() {
      this._values = [], this._key2Index = {}, this._indexCounter = 0
    }
    return t.prototype.get = function(t) {
      var e = this._key2Index[t];
      if (null != e) return this._values[e]
    }, t.prototype.set = function(t, e) {
      if (null != t) {
        var r = this._key2Index[t];
        null == r && (this._key2Index[t] = this._indexCounter++), this._values[r] = e
      }
    }, t.prototype.clear = function() {
      this._values.length = 0
    }, t.prototype.reset = function() {
      this.clear(), this._key2Index = {}, this._indexCounter = 0
    }, t
  }();
  t.DataStore = r, e(r.prototype, "mo.DataStore")
}(u || (u = {})),
function(t) {
  var r = function() {
    function e() {
      this._length = 0
    }
    return e.prototype.getLength = function() {
      return this._length
    }, e.prototype._add = function(t, e, r) {
      var i = this.pool,
        o = i ? i.get() : null;
      return o || (o = new n), o.list = this, o.target = t, this._length++, e && (e.next = o), r && (r.prev = o), o.prev = e, o.next = r, e || (this.head = o), r || (this.tail = o), o
    }, e.prototype.push = function(t, e) {
      return e ? this._add(t, null, this.head) : this._add(t, this.tail, null)
    }, e.prototype.insert = function(e, r) {
      return r ? r.list != this ? (t.error("LinkList#insert: item not in this list"), null) : this._add(e, r.prev, r) : null
    }, e.prototype.append = function(e, r) {
      return r ? r.list != this ? (t.error("LinkList#append: item not in this list"), null) : this._add(e, r, r.next) : null
    }, e.prototype.find = function(t) {
      for (var e = this.head; e;) {
        if (e.target === t) return e;
        e = e.next
      }
      return null
    }, e.prototype.rm = function(e) {
      if (!e) return null;
      if (e.list != this) return t.error("LinkList#rm: item not in this list"), null;
      var r = this.pool,
        n = e.prev,
        i = e.next,
        o = e.target;
      return n && (n.next = i), i && (i.prev = n), this.head == e && (this.head = i), this.tail == e && (this.tail = n), this._length--, e.list = null, e.prev = null, e.next = null, e.target = null, r && r.recycle(e), o
    }, e.prototype.pop = function(t) {
      return this.rm(t ? this.head : this.tail)
    }, e.prototype.each = function(t, e, r) {
      var n = r ? this.tail : this.head;
      n && t && n.go(t, e, r)
    }, e.prototype.swap = function(e, r) {
      if (!e || !r || e == r) return !1;
      if (e.list != this || r.list != this) return t.error("LinkList#swap: item not in this list"), !1;
      var n = e.prev,
        i = e.next,
        o = r.prev,
        a = r.next;
      return n ? n.next = r : this.head = r, i ? i.prev = r : this.tail = r, o ? o.next = e : this.head = e, a ? a.prev = e : this.tail = e, !0
    }, e.prototype.clear = function() {
      for (; this.getLength();) this.pop();
      this.head = null, this.tail = null, this._length = 0
    }, e
  }();
  t.LinkList = r, e(r.prototype, "mo.LinkList");
  var n = function() {
    function t() {}
    return t.prototype.go = function(t, e, r) {
      if (t) {
        var n = this.list,
          i = r ? this.prev : this.next;
        t.call(e, this) || i && i.list == n && i.go(t, e, r)
      }
    }, t.prototype.rm = function() {
      var t = this.list;
      return t ? t.rm(this) : null
    }, t.prototype.insert = function(t) {
      var e = this.list;
      return e ? e.insert(t, this) : null
    }, t.prototype.append = function(t) {
      var e = this.list;
      return e ? e.append(t, this) : null
    }, t
  }();
  t.LinkListItem = n, e(n.prototype, "mo.LinkListItem")
}(u || (u = {})),
function(t) {
  ! function(t) {
    var e, r = [],
      n = 3988292384;

    function i(t, i) {
      var o;
      return function() {
        if (!e) {
          var t, i, o;
          for (i = 0; i < 256; i += 1) {
            for (t = i, o = 0; o < 8; o += 1) 1 & t ? t = n ^ t >>> 1 : t >>>= 1;
            r[i] = t >>> 0
          }
          e = !0
        }
      }(), t = "string" == typeof t ? (o = t, Array.prototype.map.call(o, (function(t) {
        return t.charCodeAt(0)
      }))) : t, ((i ? function(t) {
        var e, r, i, o, a = -1;
        for (e = 0, i = t.length; e < i; e += 1) {
          for (o = 255 & (a ^ t[e]), r = 0; r < 8; r += 1) 1 == (1 & o) ? o = o >>> 1 ^ n : o >>>= 1;
          a = a >>> 8 ^ o
        }
        return -1 ^ a
      }(t) : function(t) {
        for (var e = -1, n = 0, i = t.length; n < i; n++) e = e >>> 8 ^ r[255 & (e ^ t[n])];
        return -1 ^ e
      }(t)) >>> 0).toString(16)
    }
    t.encode = i, t.sign = function(t, e) {
      if (e = e || "smallaitt", "string" == typeof t) return i(t + e);
      var r = Object.keys(t);
      r.sort();
      for (var n = [], o = 0, a = r.length; o < a; o++) {
        var s = r[o];
        n.push(s + "=" + t[s])
      }
      return i(n.join("&") + e)
    }
  }(t.CRC32 || (t.CRC32 = {}))
}(u || (u = {})),
function(t) {
  ! function(t) {
    var e = [];

    function r(t, e) {
      for (var r = 0; r < e.length; r++) t ^= e.charCodeAt(r);
      return t
    }

    function n(t, e) {
      for (var r = e.length - 1; r >= 0; r--) t ^= e.charCodeAt(r);
      return t
    }
    t.getSrcSign = function(t, r) {
      var n = Object.keys(t).sort();
      e.length = 0;
      for (var i = 0; i < n.length; i++) {
        var o = n[i];
        if (!(r.indexOf(o) >= 0)) {
          var a = t[o];
          void 0 !== a && e.push(o + "=" + a)
        }
      }
      var s = e.join("&");
      return e.length = 0, s
    }, t.enCharCode = function(t, e) {
      e = e || "smallaitt";
      for (var n = "", i = 0; i < t.length; i++) {
        var o = t.charCodeAt(i);
        n += String.fromCharCode(r(o, e))
      }
      return function(t) {
        for (var e = [], r = 0; r < t.length; r++) {
          var n = t.charCodeAt(r);
          e.push(n)
        }
        return JSON.stringify(e)
      }(n)
    }, t.deCharCode = function(t, e) {
      e = e || "smallaitt";
      var r = "";
      t = function(t) {
        for (var e = "", r = JSON.parse(t), n = 0; n < r.length; n++) e += String.fromCharCode(r[n]);
        return e
      }(t);
      for (var i = 0; i < t.length; i++) {
        var o = t.charCodeAt(i);
        r += String.fromCharCode(n(o, e))
      }
      return r
    }
  }(t.CRYPTO || (t.CRYPTO = {}))
}(u || (u = {})),
function(t) {
  ! function(t) {
    function e(t, e) {
      var r = (65535 & t) + (65535 & e);
      return (t >> 16) + (e >> 16) + (r >> 16) << 16 | 65535 & r
    }

    function r(t, r, n, i, o, a) {
      return e((s = e(e(r, t), e(i, a))) << (u = o) | s >>> 32 - u, n);
      var s, u
    }

    function n(t, e, n, i, o, a, s) {
      return r(e & n | ~e & i, t, e, o, a, s)
    }

    function i(t, e, n, i, o, a, s) {
      return r(e & i | n & ~i, t, e, o, a, s)
    }

    function o(t, e, n, i, o, a, s) {
      return r(e ^ n ^ i, t, e, o, a, s)
    }

    function a(t, e, n, i, o, a, s) {
      return r(n ^ (e | ~i), t, e, o, a, s)
    }

    function s(t, r) {
      var s, u, l, f, c;
      t[r >> 5] |= 128 << r % 32, t[14 + (r + 64 >>> 9 << 4)] = r;
      var p = 1732584193,
        h = -271733879,
        d = -1732584194,
        g = 271733878;
      for (s = 0; s < t.length; s += 16) u = p, l = h, f = d, c = g, h = a(h = a(h = a(h = a(h = o(h = o(h = o(h = o(h = i(h = i(h = i(h = i(h = n(h = n(h = n(h = n(h, d = n(d, g = n(g, p = n(p, h, d, g, t[s], 7, -680876936), h, d, t[s + 1], 12, -389564586), p, h, t[s + 2], 17, 606105819), g, p, t[s + 3], 22, -1044525330), d = n(d, g = n(g, p = n(p, h, d, g, t[s + 4], 7, -176418897), h, d, t[s + 5], 12, 1200080426), p, h, t[s + 6], 17, -1473231341), g, p, t[s + 7], 22, -45705983), d = n(d, g = n(g, p = n(p, h, d, g, t[s + 8], 7, 1770035416), h, d, t[s + 9], 12, -1958414417), p, h, t[s + 10], 17, -42063), g, p, t[s + 11], 22, -1990404162), d = n(d, g = n(g, p = n(p, h, d, g, t[s + 12], 7, 1804603682), h, d, t[s + 13], 12, -40341101), p, h, t[s + 14], 17, -1502002290), g, p, t[s + 15], 22, 1236535329), d = i(d, g = i(g, p = i(p, h, d, g, t[s + 1], 5, -165796510), h, d, t[s + 6], 9, -1069501632), p, h, t[s + 11], 14, 643717713), g, p, t[s], 20, -373897302), d = i(d, g = i(g, p = i(p, h, d, g, t[s + 5], 5, -701558691), h, d, t[s + 10], 9, 38016083), p, h, t[s + 15], 14, -660478335), g, p, t[s + 4], 20, -405537848), d = i(d, g = i(g, p = i(p, h, d, g, t[s + 9], 5, 568446438), h, d, t[s + 14], 9, -1019803690), p, h, t[s + 3], 14, -187363961), g, p, t[s + 8], 20, 1163531501), d = i(d, g = i(g, p = i(p, h, d, g, t[s + 13], 5, -1444681467), h, d, t[s + 2], 9, -51403784), p, h, t[s + 7], 14, 1735328473), g, p, t[s + 12], 20, -1926607734), d = o(d, g = o(g, p = o(p, h, d, g, t[s + 5], 4, -378558), h, d, t[s + 8], 11, -2022574463), p, h, t[s + 11], 16, 1839030562), g, p, t[s + 14], 23, -35309556), d = o(d, g = o(g, p = o(p, h, d, g, t[s + 1], 4, -1530992060), h, d, t[s + 4], 11, 1272893353), p, h, t[s + 7], 16, -155497632), g, p, t[s + 10], 23, -1094730640), d = o(d, g = o(g, p = o(p, h, d, g, t[s + 13], 4, 681279174), h, d, t[s], 11, -358537222), p, h, t[s + 3], 16, -722521979), g, p, t[s + 6], 23, 76029189), d = o(d, g = o(g, p = o(p, h, d, g, t[s + 9], 4, -640364487), h, d, t[s + 12], 11, -421815835), p, h, t[s + 15], 16, 530742520), g, p, t[s + 2], 23, -995338651), d = a(d, g = a(g, p = a(p, h, d, g, t[s], 6, -198630844), h, d, t[s + 7], 10, 1126891415), p, h, t[s + 14], 15, -1416354905), g, p, t[s + 5], 21, -57434055), d = a(d, g = a(g, p = a(p, h, d, g, t[s + 12], 6, 1700485571), h, d, t[s + 3], 10, -1894986606), p, h, t[s + 10], 15, -1051523), g, p, t[s + 1], 21, -2054922799), d = a(d, g = a(g, p = a(p, h, d, g, t[s + 8], 6, 1873313359), h, d, t[s + 15], 10, -30611744), p, h, t[s + 6], 15, -1560198380), g, p, t[s + 13], 21, 1309151649), d = a(d, g = a(g, p = a(p, h, d, g, t[s + 4], 6, -145523070), h, d, t[s + 11], 10, -1120210379), p, h, t[s + 2], 15, 718787259), g, p, t[s + 9], 21, -343485551), p = e(p, u), h = e(h, l), d = e(d, f), g = e(g, c);
      return [p, h, d, g]
    }

    function u(t) {
      for (var e = "", r = 32 * t.length, n = 0; n < r; n += 8) e += String.fromCharCode(t[n >> 5] >>> n % 32 & 255);
      return e
    }

    function l(t) {
      var e, r = [];
      for (r[(t.length >> 2) - 1] = void 0, e = 0; e < r.length; e += 1) r[e] = 0;
      var n = 8 * t.length;
      for (e = 0; e < n; e += 8) r[e >> 5] |= (255 & t.charCodeAt(e / 8)) << e % 32;
      return r
    }
    var f = "0123456789abcdef";

    function c(t) {
      for (var e = "", r = 0; r < t.length; r += 1) {
        var n = t.charCodeAt(r);
        e += f.charAt(n >>> 4 & 15) + f.charAt(15 & n)
      }
      return e
    }

    function p(t) {
      return unescape(encodeURIComponent(t))
    }

    function h(t) {
      return function(t) {
        return u(s(l(t), 8 * t.length))
      }(p(t))
    }

    function d(t, e) {
      return function(t, e) {
        var r, n = l(t),
          i = [],
          o = [];
        i[15] = o[15] = void 0, n.length > 16 && (n = s(n, 8 * t.length));
        for (var a = 0; a < 16; a += 1) i[a] = 909522486 ^ n[a], o[a] = 1549556828 ^ n[a];
        return r = s(i.concat(l(e)), 512 + 8 * e.length), u(s(o.concat(r), 640))
      }(p(t), p(e))
    }

    function g(t, e, r) {
      return e ? r ? d(e, t) : c(d(e, t)) : r ? h(t) : c(h(t))
    }
    t.encode = g, t.sign = function(t, e) {
      if (e = e || "smallaitt", "string" == typeof t) return g(t + e);
      var r = Object.keys(t);
      r.sort();
      for (var n = [], i = 0, o = r.length; i < o; i++) {
        var a = r[i];
        n.push(a + "=" + t[a])
      }
      return g(n.join("&") + e)
    }
  }(t.MD5 || (t.MD5 = {}))
}(u || (u = {})),
function(t) {
  ! function(e) {
    e.AFTER_CFG = "AFTER_CFG", e.AFTER_ENV = "AFTER_ENV", e.srcUrlParam = {};
    var r, n = {};

    function i(t, e, r, n) {
      var o = e[n];
      n >= e.length - 1 ? t[o] = r : i(t[o] = t[o] || {}, e, r, n + 1)
    }

    function o() {
      if (r) {
        var e = t.CRYPTO;
        if (e && e.deCharCode) {
          r = e.deCharCode(r);
          try {
            a(JSON.parse(r))
          } catch (t) {}
          r = null
        }
      }
    }

    function a(r) {
      if (r) {
        r.__envCfg && (e.__envCfg = r.__envCfg), r.__area2EnvCfg && (e.__area2EnvCfg = r.__area2EnvCfg);
        var i = r.__osCfg;
        for (var o in delete r.__envCfg, delete r.__area2EnvCfg, delete r.__osCfg, r) n[o] = t.OBJ.$clone(r[o]);
        if (i) {
          var a = (window.egret || {}).Capabilities,
            s = t.SYS.os;
          a && a.os && (s = a.os);
          var u = t.OBJ.merge({}, i.default, i[s]);
          for (var l in u) n[l] = t.OBJ.$clone(u[l])
        }
      }
    }! function() {
      try {
        if ("undefined" == typeof window || !window.location) return;
        var t = {},
          r = window.location.href,
          n = r.indexOf("?");
        if (n > 0)
          for (var o = r.substring(n + 1).split("&"), a = 0, s = o.length; a < s; a++) {
            var u = o[a].split("="),
              l = u[0],
              f = u[1];
            null == f || (f.match(/(^\d+$)/) ? f = parseInt(f) : f.match(/(^\d+.\d+$)/) && (f = parseFloat(f))), i(t, l.split("."), f, 0)
          }
        e.srcUrlParam = t
      } catch (t) {
        console.error(t)
      }
    }(), t.handlerMgr.set(t.HANDLER_TYPE.PROJ_$loadCfg, (function(r, n, i) {
      var o = t.R;
      if (!o) return t.NET.getJson(n, {}, i);
      o.setRetryCount(n, e.importantResRetryCount || 10), t.tagRes(r, n, null, !0), o.loadTo("global", n, (function() {
        var e = o.get(n);
        o.unload("global", [n]), t.tagRes(r, n, e ? 1 : 0, !0), i(null, e)
      }))
    })), e.setImgInfo = function(t) {
      t && (r = "[" + t + "]")
    }, e.__dc = o, e.onV = function() {
      for (var e = [], r = 0; r < arguments.length; r++) e[r] = arguments[r];
      for (var n = 0, i = e.length; n < i; n++) c(e[n], t.PROJ[e[n]])
    }, e.onB = function() {
      for (var e = [], r = 0; r < arguments.length; r++) e[r] = arguments[r];
      for (var n = 0, i = e.length; n < i; n++) f(e[n], t.PROJ[e[n]])
    }, e._parse = a, e.handleEnvCfg = function(t) {
      var r = e.__envCfg;
      e.__envCfg = null, r && r[t] && a(r[t]), e.emitter.emit(e.AFTER_ENV)
    }, e.handleAreaEnvCfg = function(r, n) {
      var i = e.__area2EnvCfg;
      if (e.__area2EnvCfg = null, !i) return !1;
      var o = i[r];
      return o ? (a(o.default), a(o[n]), e.emitter.emit(e.AFTER_ENV), !0) : (t.error("未给【" + r + "】大区配置环境配置信息，请检查！"), !1)
    }, e.load = function(r, n) {
      o(),
        function(r) {
          if (e.cfgDisabled) return r();
          var n = e.cfgUrl || "/project.json",
            i = window.CCB,
            o = i && i.entryInfo,
            a = o && o.path;
          if (a) {
            var s = t.PATH.extname(a),
              u = t.PATH.basename(a, s).split("-").pop();
            u && (e.version = u)
          }
          var l = n + t.STR.fmt("?version=%s", e.version);
          t.handlerMgr.run(t.HANDLER_TYPE.PROJ_$loadCfg, ["project.json", l, function(i, o) {
            if (i) return r();
            if (!o) return r();
            e._parse(o);
            var a = o.my;
            if (!a) return r();
            t.PATH.isAbsolute(a) || (a = t.PATH.join(t.PATH.dirname(n) || "/", a)), t.handlerMgr.run(t.HANDLER_TYPE.PROJ_$loadCfg, ["my-project.json", a, function(t, n) {
              if (t) return r();
              e._parse(n), r()
            }])
          }])
        }((function() {
          a(e.srcUrlParam);
          var i = e.logLvl;
          if ("number" == typeof i) t.LOG.setLvl("default", i);
          else {
            var o = i.default;
            for (var s in null != o && t.LOG.setLvl("default", o), i) "default" != s && t.LOG.setLvl(s, i[s])
          }
          e.emitter.emit(e.AFTER_CFG), r.call(n)
        }))
    };
    var s = {
        get: function(t) {
          return null
        },
        set: function(t, e) {}
      },
      u = {};

    function l(t, e) {
      s.get = t, s.set = e
    }

    function f(e, r) {
      u[e] = !!r, t.__define(t.PROJ, e, (function() {
        var t = s.get(e);
        return null == t ? u[e] : !!t
      }), (function(t) {
        s.set(e, !!t)
      }))
    }

    function c(e, r) {
      null != r && (u[e] = r), t.__define(t.PROJ, e, (function() {
        var t = s.get(e);
        return null == t ? u[e] : t
      }), (function(t) {
        s.set(e, t)
      }))
    }
    e.registerEnvGetterAndSetter = l, l((function(t) {
      return n[t]
    }), (function(t, e) {
      n[t] = e
    })), e.genBGs = f, e.genVGs = c, c("logLvl", {}), c("countOfCalTimerDeviation", 10), e.hostProxyMap = {}, c("hostProxyMap", {}), c("httpTimeout", 3e4), f("alertErrorEnabled"), c("juHuaTimeout", 2e4), f("cloneDeepEnabled")
  }(t.PROJ || (t.PROJ = {}))
}(u || (u = {})),
function(e) {
  ! function(r) {
    function n(t, r) {
      var n = e.DATE;
      return "string" == typeof r && r.match(/^\d\d\d\d-\d\d-\d\dT\d\d:\d\d:\d\d.\d\d\dZ$/) ? n && n.date ? n.date(r) : new Date(r) : r
    }

    function i(e, r, n) {
      if (2 == n) return e === r;
      if (e === r) return !0;
      if (null == e) return 1 == n ? e === r : e == r;
      if (e instanceof Array) {
        if (!(r instanceof Array)) return !1;
        if (e.length != r.length) return !1;
        for (var a = 0, s = e.length; a < s; a++)
          if (!i(e[a], r[a], n)) return !1;
        return !0
      }
      if (e instanceof Date) return r instanceof Date && o(e) == o(r);
      if ("object" == t(e)) {
        if ("object" != t(r) || null == r) return !1;
        var u = Object.keys(e),
          l = Object.keys(r);
        if (u.length != l.length) return !1;
        for (var f in e)
          if (!i(e[f], r[f], n)) return !1;
        return !0
      }
      return e === r
    }

    function o(t) {
      var r = e.DATE;
      return r && r.getTime ? r.getTime(t) : t.getTime()
    }

    function a(r) {
      if (!r) return r;
      if (r instanceof Date) {
        var n = e.DATE;
        return n && n.date ? n.date(r) : new Date(r.getTime())
      }
      if (r instanceof Array) {
        for (var i = [], o = 0, s = r.length; o < s; o++) i.push(a(r[o]));
        return i
      }
      if ("object" == t(r)) {
        var u = {};
        for (var l in r) u[l] = a(r[l]);
        return u
      }
      return r
    }
    r.jsonReviverEnabled = !1, r.__JsonReviver = n, r.merge = function() {
      for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
      if (0 == t.length) return {};
      for (var r = t[0], n = 1, i = t.length; n < i; n++) {
        var o = t[n];
        for (var a in o) r[a] = o[a]
      }
      return r
    }, r.isEmpty = function(t) {
      if (t)
        for (var e in t) return !1;
      return !0
    }, r.empty = function(t) {
      if (t)
        if (t instanceof Array) t.length = 0;
        else
          for (var e in t) delete t[e]
    }, r.equals = i, r.$getTime = o, r.clone = function(t) {
      if (null == t) return t;
      if (e.PROJ.cloneDeepEnabled) return a(t);
      var i = JSON.stringify(t);
      return JSON.parse(i, r.jsonReviverEnabled ? n : null)
    }, r.clone2 = function(t) {
      return a(t)
    }, r.$clone = a, r.getV = function(t, e) {
      return r.getValue(t, e)
    }, r.has = function(t, e, r) {
      if (t == e) return !0;
      if (!t) return !1;
      if (!e) return !0;
      for (var n in e)
        if (!i(e[n], t[n], r)) return !1;
      return !0
    }, r.freeze = function(e) {
      return Object.freeze && function e(r) {
        if (null != r && "object" == t(r)) {
          if (Array.isArray(r))
            for (var n = 0, i = r.length; n < i; n++) e(r[n]);
          else
            for (var o in r) e(r[o]);
          Object.freeze(r)
        }
      }(e), e
    }
  }(e.OBJ || (e.OBJ = {}))
}(u || (u = {})),
function(e) {
  ! function(e) {
    e.sort = function(e) {
      for (var r = [], n = 1; n < arguments.length; n++) r[n - 1] = arguments[n];
      return e.sort((function(e, n) {
        if (null == e) return -1;
        if (null == n) return 1;
        for (var i = 0, o = r.length; i < o; i++) {
          var a = r[i],
            s = 1;
          if (null != a) {
            if ("object" == t(a)) {
              var u = a.type;
              "number" == typeof u ? s = u : u && "desc" == u.toLowerCase() && (s = -1), a = a.name
            } else {
              if ("function" == typeof a) {
                var l = a(e, n);
                if (0 == l) continue;
                return l
              }
              if ("string" == typeof a) {
                var f = a.split(":"),
                  c = f[1];
                a = f[0], c && "desc" == c.toLowerCase() && (s = -1)
              }
            }
            if ("object" == t(e) && "object" == t(n)) {
              for (var p = a.split("."), h = e, d = n, g = 0, v = p.length; g < v; g++) {
                var _ = p[g];
                null != h && (h = h[_]), null != d && (d = d[_])
              }
              if (h < d) return s <= 0 ? 1 : -1;
              if (h > d) return s <= 0 ? -1 : 1
            } else {
              if (e < n) return s <= 0 ? 1 : -1;
              if (e > n) return s <= 0 ? -1 : 1
            }
          }
        }
        return 0
      })), e
    }
  }(e.ARR || (e.ARR = {}))
}(u || (u = {})),
function(t) {
  ! function(t) {
    t.obj = /^([\d\w\-+]+:[\d\w\-+]+)+(,([\d\w\-+]+:[\d\w\-+]+)+)*$/i, t.obj_arr = /^([\d\w\-+]+,[\d\w\-+]+)+(;([\d\w\-+]+,[\d\w\-+]+)+)*$/i, t.CN = /[\u4E00-\u9FA5]/, t.CN_gi = /[\u4E00-\u9FA5]/gi, t.KOR = /[\u1100-\u11ff\uac00-\ud7af\u3130–\u318F\u3200–\u32FF\uA960–\uA97F\uD7B0–\uD7FF\uFF00–\uFFEF]/, t.KOR_gi = /[\u1100-\u11ff\uac00-\ud7af\u3130–\u318F\u3200–\u32FF\uA960–\uA97F\uD7B0–\uD7FF\uFF00–\uFFEF]/gi, t.JP = /[\u30a1-\u30f6\u3041-\u3093\uFF00-\uFFFF\u4e00-\u9fa5]/, t.JP_gi = /[\u30a1-\u30f6\u3041-\u3093\uFF00-\uFFFF\u4e00-\u9fa5]/gi, t.THAI = null, t.THAI_gi = null, t.EMOJI = /(?:[\u2600-\u27BF]|\uD83C[\uDF00-\uDFFF]|\uD83D[\uDC00-\uDE4F\uDE80-\uDFFF]|\uD83E[\uDC00-\uDE6F])/, t.EMOJI_g = /(?:[\u2600-\u27BF]|\uD83C[\uDF00-\uDFFF]|\uD83D[\uDC00-\uDE4F\uDE80-\uDFFF]|\uD83E[\uDC00-\uDE6F])/g,
      function() {
        for (var e = ["-ะ", "-า", "-ิ", "-ี", "-ึ", "-ื", "-ุ", "-ู", "เ-ะ", "เ-", "แ-ะ", "แ-", "โ-ะ", "โ-", "เ-าะ", "-อ", "-อะ", "เ-อ", "เ-ิยะ", "เ-ีย", "เ-ือะ", "เ-ือ", "-ัวะ", "-ัว", "-ำ", "ไ-", "ใ-", "เ-า", "ฤ", "ฤา"], r = [], n = 0, i = e.length; n < i; n++)
          for (var o = e[n], a = 0, s = o.length; a < s; a++) {
            var u = o[a];
            "-" != u && r.push(u)
          }
        r = (r = r.concat(["่", "้", "๊", "๋"])).concat(["ก", "จ", "ด", "ต", "ฎ", "ฏ", "บ", "ป", "อ", "ข", "ฉ", "ฐ", "ถ", "ผ", "ฝ", "ศ", "ษ", "ส", "ห", "ค", "ฆ", "ง", "ช", "ซ", "ฌ", "ญ", "ฑ", "ฒ", "ณ", "ท", "ธ", "น", "พ", "ฟ", "ภ", "ม", "ย", "ร", "ล", "ง", "ฬ", "ฮ"]), t.THAI = new RegExp("[" + r.join("") + "]"), t.THAI_gi = new RegExp("[" + r.join("") + "]", "gi")
      }()
  }(t.REG || (t.REG = {}))
}(u || (u = {})),
function(t) {
  ! function(e) {
    function r(r) {
      if (!r || !r.match(t.REG.THAI)) return {
        content: r
      };
      for (var n = {
          content: r,
          list: []
        }, i = null, o = 0, a = r.length; o < a; o++) {
        var s = r[o];
        i ? e.$zeroCharMap[s] ? i[1] = o : (n.list.push(i), i = [o]) : i = [o]
      }
      return null != i && n.list.push(i), n
    }

    function n(t, e) {
      if (!t || !t.list || e <= 0) return e;
      for (var r = t.list, n = r.length, i = -1, o = n - 1, a = Math.min(e, o); a >= 0 && a < n && i < o;) {
        if (a < i || a > o) return e;
        var s = r[a],
          u = s[0],
          l = s[1];
        if (null == l && (l = u), u <= e) {
          if (l >= e) return a;
          i = a, (a += e - l) == o && (a -= 1)
        } else o = a, (a -= u - e) == i && (a += 1)
      }
      return e
    }

    function i(t, e, r) {
      if (!t || !t.content || null == e || "" == e) return -1;
      r = Math.max(r || 0, 0);
      var i = t.content,
        o = t.list;
      if (!o) return i.indexOf(e, r);
      var a = o[r];
      return a ? n(t, i.indexOf(e, a[0])) : -1
    }
    e.NUM_EXP = /(^([\-+]?[\d]+)$)|(^([\-+]?[\d]+\.[\d]+)$)/, e.PLACEHOLDER_EXP = /\$\{[^\{\}]+\}/g, e.TRANS_EXP = /\$@\{[^\{\}\|]+[\|]?[^\{\}]*\}/g, e.placeholder = function(r, n) {
      return n = n || {}, r.replace(e.PLACEHOLDER_EXP, (function(e) {
        var r = e.substring(2, e.length - 1),
          i = r.split(":")[1],
          o = n[r];
        if (null == o)
          for (var a = r.split("||"), s = !1, u = 0, l = a.length; u < l && !s; u++) {
            var f = a[u].trim(),
              c = f.substring(0, 1),
              p = f.length;
            if (c == f.substring(p - 1, p) && "`" == c) {
              o = t.STR.parseNumOrStr(f.substring(1, p - 1)), s = !0;
              break
            }
            var h = f.split(".");
            o = n;
            for (var d = 0, g = h.length; d < g && null != (o = o[h[d]]); d++);
            s = null != o
          }
        return null == o ? null == i ? e : i : "string" == typeof o ? o.replace(/\\/g, "\\\\") : o
      }))
    }, e.fill = function(t, e, r) {
      void 0 === r && (r = !0);
      var n = (t += "").length,
        i = e.length;
      return n >= i ? t : r ? e.substring(0, i - n) + t : t + e.substring(n)
    }, e.getStrInfo = r, e.trainsIndex = n, e.indexOfByStrInfo = i, e.indexOf = function(t, e, n) {
      return i(r(t), e, n)
    }, e.$zeroCharMap = {};
    var o = [];

    function a(t) {
      t && o.push(t)
    }

    function s(t) {
      return t && t.content ? t.list ? t.list.length : t.content.length : 0
    }
    e.addCountZeroReg = a,
      function() {
        for (var t = ["-ิ", "-ี", "-ึ", "-ื", "-ุ", "-ู", "-ั", "-็", "-์", "-่", "-้", "-๊", "-๋", "-ั"], r = [], n = 0, i = t.length; n < i; n++)
          for (var o = t[n], s = 0, u = o.length; s < u; s++) {
            var l = o[s];
            "-" != l && (e.$zeroCharMap[l] = !0, r.push(l))
          }
        a(new RegExp("[" + r.join("") + "]", "gi"))
      }(), e.getCountByStrInfo = s, e.getCount = function(t) {
        if (!t) return 0;
        for (var e = 0, r = o.length; e < r; e++) {
          var n = o[e];
          t = t.replace(n, "")
        }
        return t.length
      };
    var u = [];

    function l(t) {
      if (t) {
        for (var e = 0, r = t.length; e < r; e++) {
          var n = t[e];
          if (n) {
            var i = n.name;
            if (i) {
              for (var o = 0, a = u.length; o < a; o++)
                if (u[o].name == i) {
                  u.splice(o, 1);
                  break
                } n.ms = Date.now(), n.order = n.order || 0, u.push(n)
            }
          }
        }
        u.sort((function(t, e) {
          if (null == t) return -1;
          if (null == e) return 1;
          var r = t.order,
            n = e.order,
            i = t.ms,
            o = e.ms;
          return r < n ? -1 : r > n ? 1 : i < o ? -1 : i > o ? 1 : 0
        }))
      }
    }

    function f(t, e, r) {
      if (!t) return "";
      var n = t.content,
        i = t.list;
      if (!n) return "";
      var o = 0,
        a = n.length,
        s = i ? i.length : n.length;
      if (null == e ? e = 0 : e < 0 && (e = s + e), null == r ? r = s : r < 0 && (r = s + r), e < 0 && (e = 0), e >= s || e >= r) return "";
      if (i) {
        var u = i[e],
          l = i[r];
        o = u[0], l && (a = l[0])
      } else o = e, a = r;
      return n.slice(o, a)
    }

    function c(t, e, r) {
      if (!t) return "";
      var n = t.content,
        i = t.list;
      if (!n || null != r && r <= 0) return "";
      var o = i ? i.length : n.length;
      null == e ? e = 0 : e < 0 && (e = o + e), e < 0 && (e = 0);
      var a = null;
      return null != r && (a = e + r), f(t, e, a)
    }

    function p(t) {
      return 0 == (t + "").search(e.NUM_EXP)
    }

    function h(t, e) {
      if (!t) return t;
      if (p(t += "")) {
        if (t.indexOf(".") > 0) {
          if (null != e) {
            var r = Math.pow(10, e);
            return Math.round(parseFloat(t) * r) / r
          }
          return parseFloat(t)
        }
        return parseInt(t)
      }
      return t
    }

    function d(t) {
      return t && !!t.match(/^\d{1,3}.\d{1,3}.\d{1,3}.\d{1,3}$/)
    }
    e.setCharLengthInfo = l, l([{
      name: "cn-symbol",
      reg: /[@（）【】「」、；：，。《》、？]/,
      order: 100,
      length: 2800 / 1565
    }, {
      name: "emoji",
      reg: t.REG.EMOJI,
      order: 110,
      length: 2800 / 1565
    }, {
      name: "en-symbol001",
      reg: /[#$%^*\-=+]/,
      order: 120,
      length: 1896 / 1565
    }, {
      name: "en-upperCase",
      reg: /A-Z/,
      order: 130,
      length: 1896 / 1565
    }, {
      name: "num",
      reg: /[0-9]/,
      order: 140,
      length: 1680 / 1565
    }, {
      name: "cn",
      reg: t.REG.CN,
      order: 1e3,
      length: 2800 / 1565
    }, {
      name: "jp",
      reg: t.REG.JP,
      order: 2e3,
      length: 2800 / 1565
    }, {
      name: "kor",
      reg: t.REG.KOR,
      order: 3e3,
      length: 2800 / 1565
    }]), e.lenV = function(t) {
      if (!t) return 0;
      for (var r = 0, n = 0, i = t.length; n < i; n++) {
        var o = t[n];
        if (!e.$zeroCharMap[o]) {
          for (var a = !1, s = 0, l = u.length; s < l; s++) {
            var f = u[s],
              c = f.reg;
            if (c && o.match(c)) {
              r += f.length || 0, a = !0;
              break
            }
          }
          a || (r += 1)
        }
      }
      return r
    }, e.sliceByStrInfo = f, e.subByStrInfo = c, e.slice = function(t, e, n) {
      return f(r(t), e, n)
    }, e.sub = function(t, e, n) {
      return c(r(t), e, n)
    }, e.toObj = function(e) {
      var r = {};
      if (!e) return r;
      if (e = (e + "").replace(/，/g, ",").replace(/：/g, ":").replace(/；/g, ";").trim(), t.REG.obj_arr.test(e)) {
        for (var n = e.split(";"), i = 0, o = n.length; i < o; i++) {
          var a = n[i].split(",");
          r[a[0].trim()] = h(a[1].trim())
        }
        return r
      }
      for (var s = e.split(","), u = 0; u < s.length; u++) {
        var l = s[u];
        if (l) {
          var f = l.split(":");
          r[f[0].trim()] = h(f[1].trim())
        }
      }
      return r
    }, e.toNums = function(t, e) {
      if (void 0 === e && (e = ","), "number" == typeof t) return [t];
      var r = [];
      if (t)
        for (var n = t.split(e), i = 0, o = n.length; i < o; i++) r.push(parseFloat(n[i]));
      return r
    }, e.toNumsList = function(t) {
      if ("number" == typeof t) return [
        [t]
      ];
      var e = [];
      if (t)
        for (var r = t.split(";"), n = 0, i = r.length; n < i; n++) {
          for (var o = r[n].split(","), a = [], s = 0, u = o.length; s < u; s++) a.push(parseFloat(o[s]));
          e.push(a)
        }
      return e
    }, e.isNum = p, e.parseNumOrStr = h, e.isPhone = function(t) {
      return !!t && /^0?1[3|4|5|8][0-9]\d{8}$/.test(t += "")
    }, e.isIp = d, e.ip2Num = function(t) {
      if (!d(t)) return -1;
      var e = t.split(".");
      return 256 * parseInt(e[0]) * 256 * 256 + 256 * parseInt(e[1]) * 256 + 256 * parseInt(e[2]) + parseInt(e[3])
    }, e.num2Ip = function(t) {
      var e = Math.floor(t / 16777216);
      t -= 256 * e * 256 * 256;
      var r = Math.floor(t / 65536);
      t -= 256 * r * 256;
      var n = Math.floor(t / 256);
      return e + "." + r + "." + n + "." + (t - 256 * n)
    };
    var g = new t.UkGenerator;
    e.genUk = function(t, e) {
      return g.gen(t, e)
    };
    var v = {
      "()": {
        reg: /\([^)]*\)/gi,
        replace: [
          [/（/gi, "("],
          [/）/gi, ")"]
        ]
      },
      "[]": {
        reg: /\[[^\]]*\]/gi,
        replace: [
          [/【/gi, "["],
          [/】/gi, "]"]
        ]
      },
      "{}": {
        reg: /\{[^}]*\}/gi,
        replace: [
          [/「/gi, "{"],
          [/」/gi, "}"]
        ]
      }
    };
    e.getStrInKuohao = function(e, r, n) {
      if (!e) return null;
      var i = v[r || "()"];
      if (!i) return t.error("未注册kuohao替换类型：" + r), null;
      if (!n) {
        var o = i.replace;
        if (o)
          for (var a = 0, s = o.length; a < s; a++) e = e.replace.apply(e, o[a])
      }
      var u = e.match(i.reg);
      if (!u || !u.length) return null;
      var l = u[0];
      return (l = l.substring(1)).substring(0, l.length - 1)
    }, e.delKuohao = function(e, r, n) {
      if (!e) return null;
      var i = v[r || "()"];
      if (!i) return t.error("未注册kuohao替换类型：" + r), e;
      if (!n) {
        var o = i.replace;
        if (o)
          for (var a = 0, s = o.length; a < s; a++) e = e.replace.apply(e, o[a])
      }
      return e.replace(i.reg, "")
    }, e.getVerNum = function(t, r) {
      var n = t.split(".");
      if (3 != n.length) return 0;
      var i = n[0],
        o = n[1],
        a = n[2];
      return e.isNum(i) && e.isNum(o) && e.isNum(a) ? 1e6 * parseInt(i) + 1e3 * parseInt(o) + (r ? 0 : parseInt(a)) : 0
    }, e.fmtVer = function(t, e) {
      var r = [],
        n = Math.floor(t / 1e6);
      return r.push(n), t %= 1e6, n = Math.floor(t / 1e3), r.push(n), e ? r.push(0) : (t %= 1e3, r.push(t)), r.join(".")
    };
    var _ = {};

    function y(t, r, n) {
      var i = e.subByStrInfo(t, r, 1);
      if (!i) return null;
      for (var o = null, a = 0, s = i.length; a < s; a++) {
        var u = i[a];
        if (o = _[u]) break
      }
      if (!o) return null;
      for (var l = e.getCountByStrInfo(t), f = 0, c = o.length; f < c; f++) {
        var p = o[f],
          h = p.contents,
          d = h.length,
          g = p.countIndex,
          v = p.placeholderCountIndex,
          y = r - g;
        if (!(y + d > l || -1 == n && g >= v || 1 == n && g <= v)) {
          for (var m = !0, b = 0; b < d; ++b) {
            var E = e.subByStrInfo(t, y + b, 1),
              M = h[b];
            if (E != M && "-" != M && (0 != M.indexOf("-") || M.substring(1) != E.substring(1))) {
              m = !1;
              break
            }
          }
          if (m) return [y, y + d]
        }
      }
      return null
    }! function() {
      var t = ["เ-ะ", "เ-", "แ-ะ", "แ-", "โ-ะ", "โ-", "เ-าะ", "-อะ", "เ-ยะ", "เ-ย", "เ-อะ", "เ-อ", "-ัวะ", "-ัว", "-ำ", "ไ-", "ใ-", "เ-า", "ไ-ย", "-าย", "-าว", "โ-ย", "-อย", "เ-อย", "-วย", "เ-ว", "แ-ว", "เ-ยว"];
      t.sort((function(t, e) {
        return t.length > e.length ? -1 : 1
      }));
      for (var n = {}, i = 0, o = t.length; i < o; i++) {
        var a = t[i];
        if (!n[a]) {
          n[a] = !0;
          var s = e.getCount(a);
          if (!(a.indexOf("-") < 0)) {
            for (var u = [], l = r(a), f = {}, c = null, p = 0; p < s; ++p) {
              var h = e.subByStrInfo(l, p, 1);
              u.push(h);
              for (var d = 0, g = h.length; d < g; d++) {
                var v = h[d];
                f[v] = p, "-" == v && (c = p)
              }
            }
            for (var y = 0, m = a.length; y < m; y++) {
              var b = a[y];
              if ("-" != b) {
                var E = _[b] = _[b] || [],
                  M = {
                    strInfo: l,
                    countIndex: f[b],
                    placeholderCountIndex: c,
                    contents: u
                  };
                E.push(M)
              }
            }
          }
        }
      }
    }(), e.getThaiRuleWordRange = function(t, e) {
      var r = s(t);
      if (r <= 1) return null;
      e < 0 ? e = 0 : e > r - 1 && (e = r - 1);
      var n = y(t, e, 0);
      if (n || (n = y(t, e - 1, -1)), n || (n = y(t, e + 1, 1)), !n) {
        var i = c(t, e, 1),
          o = c(t, e - 1, 1);
        if (o && o.indexOf("ั") > 0) return [e - 1, e + 1];
        if ("ว" == i && o && o.length > 1) return [e - 1, e + 1];
        if (e < r - 1) {
          if (i && i.indexOf("ั") > 0) return [e, e + 2];
          if (i && i.length > 1 && "ว" == c(t, e + 1, 1)) return [e, e + 2]
        }
      }
      return n
    }, e.$optimizeWithZeroWidth = function(t, r) {
      for (var n = t[r]; n && e.$zeroCharMap[n];) n = t[r += 1];
      return r
    }, e.$optimizeBreak = function(r, n, i) {
      if (n > i) return [n];
      var o = e.getCountByStrInfo(r);
      if (o <= i && (i = o), !e.subByStrInfo(r, i - 1, 1).match(t.REG.THAI_gi)) return [i];
      var a = e.getThaiRuleWordRange(r, i - 1),
        s = null;
      a && (s = a[0], i = a[1]);
      var u = [i];
      if (null != s && u.push(s), o <= i) return u;
      var l = c(r, i, 1);
      return l && l.indexOf("์") > 0 && (i += 1, u[0] = i), u
    }, e.parseIp = function(t) {
      if (!t) return t;
      var e = t.match(/\d+\.\d+\.\d+\.\d+/);
      return e && (t = e[0]), t
    }
  }(t.STR || (t.STR = {}))
}(u || (u = {})),
function(t) {
  ! function(t) {
    var e = /(\.[^\.\/\?\\]*)(\?.*)?$/;

    function r(t) {
      var e = "",
        r = t.lastIndexOf("://"),
        n = t.lastIndexOf(":\\");
      return r >= 0 ? (e = t.substring(0, r + 3), t = t.substring(r + 3)) : n >= 0 && (e = t.substring(0, n + 2), t = t.substring(n + 2)), [e, t]
    }

    function n(t) {
      for (var e = r(t), n = (t = (t = (t = (t = e[1]).replace(/\\\\/g, "/")).replace(/\\/g, "/")).replace(/[\/]+/g, "/")).split("../"), i = [], o = 0, a = n.length; o < a; o++) {
        var s = n[o];
        if (s = n[o] = s.replace(/(\.\/)/g, ""), 0 != o && (i.length && ".." != i[i.length - 1] ? i.pop() : i.push("..")), o == a - 1) i.push(s);
        else
          for (var u = s.split("/"), l = 0, f = u.length; l < f - 1; l++) i.push(u[l])
      }
      return t = i.join("/"), e[0] + t
    }
    t.isAbsolute = function(t) {
      if (!t) return !1;
      var e = (t = n(t)).indexOf("/");
      if (0 == e) return !0; - 1 == e && (e = 999999);
      var r = t.lastIndexOf(":\\");
      if (r >= 0 && r < e) return !0;
      var i = t.indexOf("://");
      return i > 0 && i < e
    }, t._formatPathStr = n, t.join = function() {
      for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
      for (var i = t.length, o = "", a = 0; a < i; a++) {
        var s = t[a];
        if (s) {
          s = n(s);
          for (var u = null; 0 == s.indexOf("../");) {
            u || (o = (u = r(o))[1]);
            var l = o.lastIndexOf("/");
            if (l <= 0) break;
            if (l == o.length - 1 && (l = (o = o.substring(0, l)).lastIndexOf("/")), l <= 0) break;
            o = o.substring(0, l), s = s.substring(3)
          }
          u && (o = u[0] + o), o = o + ("" == o || "/" == o[o.length - 1] ? "" : "/") + s
        }
      }
      return o
    }, t.extname = function(t) {
      var r = e.exec(t);
      return r ? r[1] : null
    }, t.basename = function(t, e) {
      var r = t.indexOf("?");
      r > 0 && (t = t.substring(0, r));
      var i = (t = n(t)).split("/"),
        o = i[i.length - 1];
      return "" == o && i.length > 1 && (o = i[i.length - 2]), e && t.substring(t.length - e.length).toLowerCase() == e.toLowerCase() ? o.substring(0, o.length - e.length) : o
    }, t.dirname = function(t) {
      var e = t.indexOf("?");
      e >= 0 && (t = t.substring(0, e));
      var r = (t = n(t)).split("/");
      return "" == r[r.length - 1] && r.pop(), r.pop(), r.join("/")
    }, t.changeExtname = function(t, e) {
      e = e || "";
      var r = t.indexOf("?"),
        n = "";
      return r > 0 && (n = t.substring(r), t = t.substring(0, r)), (r = t.lastIndexOf(".")) < 0 ? t + e + n : t.substring(0, r) + e + n
    }, t.changeBasename = function(t, e, r) {
      if (0 == e.indexOf(".")) return this.changeExtname(t, e);
      var n = t.indexOf("?"),
        i = "",
        o = r ? this.extname(t) : "";
      return n > 0 && (i = t.substring(n), t = t.substring(0, n)), n = (n = t.lastIndexOf("/")) <= 0 ? 0 : n + 1, t.substring(0, n) + e + o + i
    }
  }(t.PATH || (t.PATH = {}))
}(u || (u = {})),
function(t) {
  ! function(t) {
    t.parse = function(t) {
      if (t && (t = t.trim()), !t) return null;
      var e = {},
        r = t,
        n = null,
        i = t.split("://");
      if (1 != i.length && (n = i[0].trim().toLowerCase(), r = i[1].trim()), 0 == r.indexOf("/") && (r = r.substring(1)), n) {
        e.protocol = n;
        var o = t.substring(n.length + 3),
          a = o.indexOf("/"),
          s = o;
        a <= 0 ? r = "" : (s = o.substring(0, a), r = o.substring(a + 1));
        var u = s.split(":");
        e.host = u[0], u[1] && (e.port = parseInt(u[1]))
      }
      if (r) {
        var l = r.split("?");
        r = l[0], l[1] && (e.query = l[1])
      }
      return e.relativePath = r, e.path = "/" + r, e
    };
    var e = [];
    t.toStr = function(t) {
      return t ? (e.length = 0, t.protocol && t.host && (e.push(t.protocol + "://" + t.host), t.port && e.push(t.port)), t.path && e.push(t.path), t.query && e.push("?" + t.query), e.join("")) : null
    }
  }(t.URL || (t.URL = {}))
}(u || (u = {})),
function(e) {
  ! function(r) {
    e.__define(r, "headerKey_ContentType", (function() {
      return window._headerKey_ContentType || "Content-Type"
    }));
    var n = {};

    function i(t, e, i) {
      if (!r.simulateEnabled) return null;
      var o = n[t];
      if (!o) return null;
      var a = o[e];
      if (a)
        for (var s = 0; s < a.length; s++) {
          var u = a[s];
          if (u && u.exp && (i == u.exp || i.match(u.exp))) return u
        }
      return null
    }

    function o(t) {
      if (!t) return t;
      var r = e.PROJ.hostProxyMap;
      if (e.OBJ.isEmpty(r)) return t;
      var n = t.indexOf("://");
      if (n < 0) return t;
      var i = t.substring(0, n + 3),
        o = t.substring(n + 3);
      for (var a in r) {
        var s = r[a],
          u = a + "/",
          l = a + ":";
        if (o == a) return "" + i + s;
        if (0 == o.indexOf(u)) return "" + i + s + "/" + o.substring(u.length);
        if (0 == o.indexOf(l)) return "" + i + s + ":" + o.substring(l.length)
      }
      return t
    }
    r.registerSimulate = function(t, e, r) {
      (n[t] = n[t] || {})[e] = r
    }, r.checkSimulate = i, r.simulateDelay = function(t, r, n) {
      e.CHAIN.then((function(n, o) {
        var a = i("delay", t, r);
        if (!a || !a.delay || a.delay <= 0) return o();
        e.setTimeout((function() {
          o()
        }), a.delay)
      })).end(n)
    }, r.joinUrl = function(t) {
      for (var e = [], r = 1; r < arguments.length; r++) e[r - 1] = arguments[r];
      t = (t || "").trim();
      var n = e.join("/").replace(/\/\//gi, "/");
      return "/" == n[0] && (n = n.substring(1)), t ? "/" == t[t.length - 1] ? t + n : t + "/" + n : n
    }, r.getRealUrl = o, r.addParams2Url = function(t, r) {
      if (!t || e.OBJ.isEmpty(r)) return t;
      var n = [];
      for (var i in r) {
        var o = r[i];
        null != o && n.push(i + "=" + p(o))
      }
      if (!n.length) return t;
      var a = n.join("&");
      return t.indexOf("?") < 0 ? t + "?" + a : t + "&" + a
    };
    var a, s = {},
      u = null;

    function l(t, n, i, a, l) {
      i = i || {};
      var f = ((n = n || {}).method || "GET").toUpperCase(),
        c = n.headers = n.headers || {},
        p = "POST" == f,
        h = i.$isFormMode;
      null == h && (h = n.isFormMode), i.$headers && (c = e.OBJ.merge(c, i.$headers)), delete i.$isJsonMode, delete i.$isFormMode, delete i.$headers;
      var d = t = t.trim(),
        g = d.indexOf("http://"),
        v = d.indexOf("https://"),
        _ = 0 == v,
        y = (d = _ ? d.substring(8) : 0 == g ? d.substring(7) : d).indexOf("?"),
        m = y > 0 ? d.substring(0, y) : d,
        b = y > 0 ? d.substring(y + 1) : "",
        E = null,
        M = m;
      if (0 == g || 0 == v) {
        var S = m.indexOf("/");
        if (0 == S) throw "error format of url: [" + t + "]";
        S > 0 && (E = m.substring(0, S), M = m.substring(S))
      }
      var T = E ? E.split(":") : [],
        O = {};
      p && (O[r.headerKey_ContentType] = h ? "application/x-www-form-urlencoded" : "application/json");
      var w = null;
      if (n.onBefore && (w = e.PathNodeMgr.resolve(t, "/"), n.onBefore(w, n, i)), u) {
        w = w || e.PathNodeMgr.resolve(t, "/");
        var D = u.match(w) || [];
        D.indexOf(w) < 0 && D.push(w);
        for (var C = 0, R = D.length; C < R; C++) {
          var I = D[C],
            x = s[I];
          x && x(w, n, i)
        }
      }
      var N = n.encoder;
      N && (i = N(n, i));
      var P = {
        host: T[0],
        port: T[1] ? parseInt(T[1]) : null,
        path: M,
        method: f,
        timeout: n.timeout || e.PROJ.httpTimeout,
        protocol: _ ? "https:" : "http:",
        data: i,
        queryStr: b,
        isFormMode: h,
        responseType: n.responseType
      };
      P.host = o(P.host), c && (O = e.OBJ.merge(O, c)), e.OBJ.isEmpty(O) || (P.headers = O), e.handlerMgr.run(e.HANDLER_TYPE.NET_$requestHttp, [P, function(t, e) {
        if (a) {
          var r = a;
          a = null, r.call(l, t, e), r = null
        }
      }])
    }

    function f(t, e, r, n) {
      l(t, {
        method: "GET"
      }, e, r, n)
    }

    function c(t, e, r, n) {
      l(t, {
        method: "POST"
      }, e, r, n)
    }

    function h(t, r, n, i) {
      if (n) return t(n);
      var o;
      try {
        i && "" != i.trim() && (o = JSON.parse(i))
      } catch (n) {
        return e.error("net result to parse json error:"), e.error("responseStr--\x3e", i), e.error(n), t.call(r, n)
      }
      t.call(r, null, o)
    }

    function d(t, r, n, i, o) {
      if (i = i || {}, 0 != r.indexOf("http://") && 0 != r.indexOf("https://")) {
        var a = 0;
        if (!t || !t.length) return o("hosts不能为空！");
        var s = i.retryCount || 1,
          u = {
            bizName: r,
            retryCount: t.length * s,
            handler: function(o, s) {
              var u = a % t.length,
                f = t[u];
              if (!f) return s("host不能为空！");
              var c = f = f.trim();
              "/" == r ? "/" != f[f.length - 1] && (c = f + "/") : c = e.PATH.join(f, r), a++, l(c, {
                method: i.type
              }, n, (function(t, r) {
                t && (e.error("请求【" + c + "】失败, ", "param: ", n), e.error(t)), s(t, r)
              }))
            },
            cb: o
          };
        e.UT.retry(u)
      } else l(r, {
        method: i.type
      }, n, (function(t, i) {
        t && (e.error("请求【" + r + "】失败, ", "param: ", n), e.error(t)), o(t, i)
      }))
    }
    r.onBeforeHttp = function(t, r) {
      u || ((u = new e.PathNodeMgr).defaultRootKey = "/");
      var n = null;
      r ? (n = u.add(t)) && (s[n] = r) : (n = u.del(t)) && delete s[n], n || console.error("url [" + t + "] for onBeforeRequest is invalid!")
    }, r.$getContent2Write = function(e, r, n, i) {
      if (e instanceof ArrayBuffer || e instanceof Uint8Array) return {
        body: e,
        queryStr: r
      };
      var o = "";
      if (n)
        if (i) {
          var a = [];
          for (var s in e) {
            var u = e[s];
            "object" == t(u) && (u = JSON.stringify(u)), a.push(s + "=" + p(u))
          }
          o = a.join("&")
        } else o = JSON.stringify(e);
      else {
        var l = [];
        for (var f in r && l.push(r), e) {
          var c = e[f];
          "object" == t(c) && (c = JSON.stringify(c)), l.push(f + "=" + p(c))
        }
        r = l.join("&")
      }
      return {
        body: o,
        queryStr: r
      }
    }, r.requestHttp = l, r.get = f, r.post = c, r.getJson = function(t, e, r, n) {
      f(t, e, (function(t, e) {
        h(r, n, t, e)
      }))
    }, r.postJson = function(t, e, r, n) {
      c(t, e, (function(t, e) {
        h(r, n, t, e)
      }))
    }, e.$setEnumValues(r, "REQ_TYPE", ["GET", "POST"]), r.req = function(t, e, r, n, i, o) {
      d(t, e, r, n, (function(t, e) {
        i.call(o, t, e.resultStr)
      }))
    }, r.reqJson = function(t, e, r, n, i, o) {
      d(t, e, r, n, (function(t, e) {
        h(i, o, t, e)
      }))
    }, r.setPemPathGetter = function(t) {
      a = t
    }, r.getPemPath = function(t) {
      return t && a ? a(t) : null
    }
  }(e.NET || (e.NET = {}))
}(u || (u = {})),
function(t) {
  (t.UT || (t.UT = {})).retry = function(e) {
    ! function e(r, n, i, o) {
      var a = Math.max(n.delay || 0, 0),
        s = n.retryCount || 0;
      r && t.warn("业务【" + n.bizName + "】进行第【" + r + "】次retry操作！");
      var u = {
        retryCount: s,
        curCount: ++r,
        toBreak: !1,
        isLast: r >= s
      };
      i(u, (function(s, l) {
        return u.isLast ? o(s, l) : s || n.judgeFailed && n.judgeFailed(l) ? void(u.toBreak ? n.onBreak && n.onBreak() : a ? t.setTimeout((function() {
          e(r, n, i, o)
        }), a) : e(r, n, i, o)) : o(s, l)
      }))
    }(0, e, e.handler, (function(r, n) {
      e.cb ? e.cb(r, n) : r && (t.error(r), n && t.error(n))
    }))
  }
}(u || (u = {})),
function(t) {
  var n = new t.ListPool,
    i = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return r(e, t), Object.defineProperty(e.prototype, "d", {
        get: function() {
          return this.data
        },
        enumerable: !1,
        configurable: !0
      }), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this.data = {}, this._listenerMap = {}, this._emittingCountMap = {}
      }, e.prototype.clearData = function() {
        var t = this.data;
        for (var e in t) delete t[e]
      }, e.prototype._on = function(t, e, r, n) {
        if (r) {
          n = void 0 === n ? null : n;
          for (var i = this._listenerMap, o = i[e] = i[e] || [], a = 0, s = o.length; a < s; a++) {
            var u = o[a];
            if (u) {
              var l = u[0] == r && u[1] == n;
              if (2 == t) {
                if (l) return;
                this._emittingCountMap[e] ? o[a] = null : o.splice(a, 1);
                break
              }
              if (l && u[2] == t) return
            }
          }
          o.push([r, n, t])
        }
      }, e.prototype._off = function(t, e, r, n, i) {
        if (t || n) {
          i = void 0 === i ? null : i;
          var o = this._listenerMap,
            a = this._emittingCountMap[r],
            s = o[r];
          if (s) {
            if (!a && t) return s.length = 0, void delete o[r];
            for (var u = s.length - 1; u >= 0; u--) {
              var l = s[u];
              if (l)
                if (t) s[u] = null;
                else if (e == l[2] && (2 == e || l[0] == n && l[1] == i)) {
                a ? s[u] = null : s.splice(u, 1);
                break
              }
            }
            s.length || delete o[r]
          }
        }
      }, e.prototype.on = function(t, e, r) {
        this._on(0, t, e, r)
      }, e.prototype.once = function(t, e, r) {
        this._on(1, t, e, r)
      }, e.prototype.single = function(t, e, r) {
        this._on(2, t, e, r)
      }, e.prototype.off = function(t, e, r) {
        this._off(!1, 0, t, e, r)
      }, e.prototype.offOnce = function(t, e, r) {
        this._off(!1, 1, t, e, r)
      }, e.prototype.offSingle = function(t) {
        this._off(!1, 2, t)
      }, e.prototype.offAll = function(t) {
        var e = this._listenerMap;
        if (t) this._off(!0, 0, t);
        else
          for (var r in e) this._off(!0, 0, r)
      }, e.prototype.offCtx = function(t, e) {
        var r = this._listenerMap;
        for (var n in r) {
          var i = r[n];
          if (!e || n == e)
            if (i) {
              for (var o = this._emittingCountMap[n], a = i.length - 1; a >= 0; a--) {
                var s = i[a];
                s && s[1] == t && (o ? i[a] = null : i.splice(a, 1))
              }
              i.length || delete r[n]
            } else delete r[n]
        }
      }, e.prototype.setData = function(t) {
        if (t) {
          var e = this._listenerMap,
            r = t.$$reset;
          delete t.$$reset;
          var i = this.data;
          if (r)
            for (var o in i) delete i[o];
          var a = e.ON_DATA,
            s = e.__ON_DCHG,
            u = e._ON_DATA_AFTER,
            l = e.__ON_DCHG_A,
            f = a && a.length || s && s.length || u && u.length || l && l.length,
            c = null;
          for (var p in t) {
            var h = t[p],
              d = i[p],
              g = e[p];
            if (i[p] = h, f || g && g.length) {
              c || (c = {});
              var v = n.goc();
              v.push(h, d), c[p] = v
            }
          }
          if (c) {
            for (var _ in c) {
              var y = c[_];
              this.emit(_, y[0], y[1]), f || n.recycle(y)
            }
            if (f)
              for (var m in a && this.emit("ON_DATA", c), s && this.emit("__ON_DCHG", c), u && this.emit("_ON_DATA_AFTER", c), l && this.emit("__ON_DCHG_A", c), c) n.recycle(c[m])
          }
        }
      }, e
    }(t.Class);
  t.FastEmitter = i, e(i.prototype, "mo.FastEmitter");
  var o = i.prototype;
  t.__define(o, "$$data", (function() {
    return this.data
  })), o.emit = function() {
    var t = arguments[0];
    if (!t) return this;
    var e = this._listenerMap,
      r = this._emittingCountMap,
      i = e[t];
    if (!i || !i.length) return this;
    for (var o = !1, a = n.goc(), s = 1, u = arguments.length; s < u; s++) a[s - 1] = arguments[s];
    r[t] = (r[t] || 0) + 1, a.push(t, this);
    for (var l = 0, f = i.length; l < f; l++) {
      var c = i[l];
      c && c[0] ? (1 == c[2] && (i[l] = null, o = !0), c[0].apply(c[1], a)) : o = !0
    }
    if (o) {
      for (var p = i.length - 1; p >= 0; p--) {
        var h = i[p];
        h && h[0] || i.splice(p, 1)
      }
      i.length || delete e[t]
    }
    return r[t] = r[t] - 1, n.recycle(a), this
  }, t.fastEmitter = new i
}(u || (u = {})),
function(t) {
  var r = function() {
    function t() {
      this.pool = {}, this.pool4Single = {}
    }
    return t.prototype.isEmpty = function() {
      var t = this.pool,
        e = this.pool4Single;
      if (!t || !e) return !0;
      for (var r in t)
        if (a = t[r])
          for (var n in a) {
            var i = a[n];
            if (i && i.length) return !1
          }
      for (var o in e) {
        var a;
        if ((a = e[o]) && Object.keys(a).length > 0) return !1
      }
      return !0
    }, t.prototype.register = function(t, e, r, n, i) {
      var o = this.pool;
      if (o) {
        var a = o[t];
        a || (o[t] = a = {});
        var s = a[e];
        s || (s = a[e] = []);
        for (var u = 0, l = s.length; u < l; u++) {
          var f = s[u];
          if (f && f.listener == r && f.ctx == n) return
        }
        var c = {
          listener: r,
          ctx: n,
          priority: i
        };
        if (null == i) s.push(c);
        else {
          for (var p = 0, h = 0, d = s.length; h < d; h++) {
            var g = s[h];
            if (null == g.priority || g.priority <= i) p = h + 1;
            else if (g.priority > i) {
              p = h;
              break
            }
          }
          s.splice(p, 0, c)
        }
      }
    }, t.prototype.unRegister = function(t, e, r, n) {
      var i = this.pool;
      if (i) {
        var o = i[t];
        if (o) {
          var a = o[e];
          if (a) {
            for (var s = 0, u = a.length; s < u; s++) {
              var l = a[s];
              if (l.listener == r && l.ctx == n) return void a.splice(s, 1)
            }
            a.length || delete o[e]
          }
        }
      }
    }, t.prototype.clear = function(t, e) {
      var r = this.pool;
      if (r) {
        var n = r[t];
        n && delete n[e]
      }
    }, t.prototype.registerSingle = function(t, e, r, n) {
      var i = this.pool4Single;
      if (i) {
        var o = i[t];
        o || (o = i[t] = {}), o[e] = {
          listener: r,
          ctx: n
        }
      }
    }, t.prototype.unRegisterSingle = function(t, e) {
      var r = this.pool4Single;
      if (r) {
        var n = r[t];
        n && delete n[e]
      }
    }, t.prototype.offCtx = function(t, e) {
      if (t) {
        var r = this.pool,
          n = this.pool4Single;
        if (r && n) {
          for (var i in r) {
            var o = r[i];
            if (o)
              for (var a in o)
                if (!e || e == a) {
                  var s = o[a];
                  if (s)
                    for (var u = 0; u < s.length;) s[u].ctx == t ? s.splice(u, 1) : u++
                }
          }
          for (var l in n) {
            var f = n[l];
            if (f)
              for (var c in f) f[c].ctx == t && delete f[c]
          }
        }
      }
    }, t.prototype.unRegisterAll = function(t, e) {
      var r = this.pool,
        n = this.pool4Single;
      if (r && n) {
        var i = r[t],
          o = n[t];
        if (1 == arguments.length) {
          if (i)
            for (var a in i) delete i[a];
          if (o)
            for (var s in o) delete o[s]
        } else {
          if (i) {
            var u = i[e];
            u && (u.length = 0)
          }
          o && delete o[e]
        }
      }
    }, t.prototype.getTempArr = function(t, e) {
      var r = this.pool;
      if (!r) return null;
      var n = r[t];
      if (!n) return null;
      var i = n[e];
      return i ? [].concat(i) : null
    }, t.prototype.getSingle = function(t, e) {
      var r = this.pool4Single;
      if (!r) return null;
      var n = r[t];
      return n ? n[e] : null
    }, t.prototype.doDtor = function() {
      this.destroyed || (this.destroyed = !0, this.dtor_b(), this.dtor && this.dtor(), this.dtor_a())
    }, t.prototype.dtor_a = function() {}, t.prototype.dtor_b = function() {}, t.prototype.dtor_d = function() {
      delete this.pool, delete this.pool4Single
    }, t
  }();
  t.EmitterStore = r, e(r.prototype, "mo.EmitterStore")
}(u || (u = {})),
function(t) {
  var r = "on",
    n = "once",
    i = {
      emit: 1,
      off: 1,
      offSingle: 1,
      offOnce: 1,
      offAll: 1
    },
    o = {},
    a = function() {
      function e() {}
      return e.getExecutor = function(t) {
        if (!t || t.destroyed) return null;
        var r = t.$emitterExecutor;
        return r || ((r = t.$emitterExecutor = new e).owner = t), r
      }, e.getExecutorForClass = function(t) {
        if (!t) return null;
        var r = t.__classId;
        if (null == r) return null;
        var n = o[r];
        return n || ((n = o[r] = new e).owner = t), n
      }, e.exec = function(t, e, r, n) {
        if (!t || t.destroyed) return t;
        if (i[e])
          if (r) {
            var a = t.__classId;
            if (null == a || !o[a]) return t
          } else if (!t.$emitterExecutor) return t;
        var s = r ? this.getExecutorForClass(t) : this.getExecutor(t);
        return s && s[e].apply(s, n), t
      }, e.prototype._getStore = function() {
        var e = this._store;
        return e || (e = this._store = new t.EmitterStore), e
      }, e.prototype.$emitByList = function(t, e, r, n) {
        if (r && 0 != r.length) {
          (n = [].concat(n)).push(e), n.push(t);
          for (var i = 0, o = r.length; i < o; i++) {
            var a = r[i];
            a && a.listener && a.listener.apply(a.ctx, n)
          }
          r.length = 0
        }
      }, e.prototype.destroy = function() {
        this.destroyed || (this.destroyed = !0, this.offAll(), delete this.owner, delete this.$proxyList)
      }, e.prototype.$setProxy = function(t) {
        if (this.destroyed || !t || t.destroyed) return !1;
        if (t.target != this.owner) return !1;
        for (var e = this.$proxyList = this.$proxyList || [], r = 0, n = e.length; r < n; ++r)
          if (e[r] == t) return !0;
        return e.push(t), !0
      }, e.prototype.$rmProxy = function(t) {
        if (!t) return !1;
        var e = this.$proxyList;
        if (e) {
          for (var r = 0; r < e.length;) {
            var n = e[r];
            if ((!n || n.destroyed || t == n) && (e.splice(r, 1), t == n)) return !0;
            ++r
          }
          return !1
        }
      }, e.prototype.has = function(t) {
        if (this.destroyed) return !1;
        var e = this._store;
        if (!e) return !1;
        if (e.getSingle(r, t)) return !0;
        var i = e.getTempArr(n, t);
        return !(!i || i.length) || !(!(i = e.getTempArr(r, t)) || i.length)
      }, e.prototype._emit = function(t, e, i, o) {
        if (e) {
          var a = e._store;
          if (a) {
            var s = a.getSingle(r, i);
            s && e.$emitByList(t, i, [s], o);
            var u = a.getTempArr(n, i);
            a.clear(n, i), e.$emitByList(t, i, u, o), u = a.getTempArr(r, i), e.$emitByList(t, i, u, o)
          }
        }
      }, e.prototype.$emit = function(t, e, r) {
        if (!t.destroyed) {
          var n = t.owner;
          if (n) {
            this._emit(n, t, e, r);
            var i = t.$proxyList;
            if (i && i.length)
              for (var o = 0; o < i.length;) {
                var a = i[o];
                if (a && !a.destroyed) {
                  ++o;
                  var s = a.$emitterExecutor;
                  this._emit(n, s, e, r)
                } else i.splice(o, 1)
              }
          }
        }
      }, e.prototype.on = function(t, e, n) {
        this.destroyed || this._getStore().register(r, t, e, n, null)
      }, e.prototype.once = function(t, e, r) {
        this.destroyed || this._getStore().register(n, t, e, r, null)
      }, e.prototype.single = function(t, e, n) {
        this.destroyed || this._getStore().registerSingle(r, t, e, n)
      }, e.prototype.off = function(t, e, n) {
        var i = this._store;
        i && i.unRegister(r, t, e, n)
      }, e.prototype.offOnce = function(t, e, r) {
        var i = this._store;
        i && i.unRegister(n, t, e, r)
      }, e.prototype.offSingle = function(t) {
        var e = this._store;
        e && e.unRegisterSingle(r, t)
      }, e.prototype.offAll = function(t) {
        var e = this._store;
        if (e)
          for (var i = arguments.length, o = [r, n], a = 0, s = o.length; a < s; a++) {
            var u = o[a];
            0 == i ? e.unRegisterAll(u) : e.unRegisterAll(u, t)
          }
      }, e.prototype.offCtx = function(t, e) {
        var r = this._store;
        r && r.offCtx(t, e)
      }, e.prototype.emit = function(t) {
        for (var e = [], r = 1; r < arguments.length; r++) e[r - 1] = arguments[r];
        var n = this.owner;
        if (!this.destroyed && n && !this.disabled && (this.$emit(this, t, e), "Emitter" != n.__className && !n.classModeDisabled)) {
          var i = n.__class;
          if (i) {
            var a = i.__classId;
            if (null != a) {
              var s = o[a];
              s && this.$emit(s, t, e)
            }
          }
        }
      }, e
    }();
  t.EmitterExecutor = a, e(a.prototype, "mo.EmitterExecutor")
}(u || (u = {})),
function(n) {
  function i(t, e, r, i) {
    var o = n.EmitterExecutor;
    e || r || (t.emit = function() {
      return o.exec(this, "emit", !1, arguments)
    }), t.on = function(t, r, n) {
      return o.exec(this, "on", e, arguments)
    }, t.once = function(t, r, n) {
      return o.exec(this, "once", e, arguments)
    }, t.single = function(t, r, n) {
      return o.exec(this, "single", e, arguments)
    }, t.off = function(t, r, n) {
      return o.exec(this, "off", e, arguments)
    }, t.offOnce = function(t, r, n) {
      return o.exec(this, "offOnce", e, arguments)
    }, t.offSingle = function(t) {
      return o.exec(this, "offSingle", e, arguments)
    }, t.offAll = function(t) {
      return o.exec(this, "offAll", e, arguments)
    }, t.offCtx = function(t, r) {
      return o.exec(this, "offCtx", e, arguments)
    }, i || (t.un = t.off, t.unOnce = t.offOnce, t.unSingle = t.offSingle, t.unAll = t.offAll, t.unCtx = t.offCtx), e ? (t.formatBeforeEvent = function(t) {
      return t + ".before"
    }, t.formatAfterEvent = function(t) {
      return t + ".after"
    }) : (t.destroy || (t.destroy = n.Class.prototype.destroy), t.doDtor || (t.doDtor = t.destroy))
  }
  n._initEmitterFuncs = i;
  var o = {},
    a = {},
    s = {};
  o._setDataEventPaused = function(t) {
    this._dataEventPaused = t;
    var e = this._pausedChgMap;
    if (!t && !n.OBJ.isEmpty(e) && (delete this._pausedChgMap, this.$emitterExecutor)) {
      for (var r in e) this.emit(r, e[r][0], e[r][1]);
      this.emit("ON_DATA", e), this.emit("__ON_DCHG", e), this.emit("_ON_DATA_AFTER", e), this.emit("__ON_DCHG_A", e)
    }
  }, o.isDataChangedWhenPaused = function(t) {
    var e = this._pausedChgMap;
    return null == t ? !n.OBJ.isEmpty(e) : e && !!e[t]
  }, o.onPipeData = function(t, e) {
    this._onPipeData = t, this._onPipeDataCtx = e
  }, o.rePipeData = function(e) {
    if (!this._onPipeData) return null;
    var r = {},
      i = !1,
      o = {
        changed: i,
        changedMap: r,
        paused: !1
      },
      a = this.$$data,
      s = {};
    for (var u in this._onPipeData.call(this._onPipeDataCtx, s, r, !0), s) {
      var l = s[u],
        f = a[u];
      a[u] = l, (null != l && "object" == t(l) || !n.OBJ.equals(f, l, 1)) && (r[u] = [l, f], i = !0)
    }
    if (o.changed = i, i && this.$emitterExecutor) {
      if (this._dataEventPaused) return this._pausedChgMap = n.OBJ.merge(this._pausedChgMap || {}, r), o.paused = !0, o;
      e || n.Emitter.$$emitSetDataResult(this, o)
    }
    return o
  };
  var u = [];

  function l(t) {
    i(t.prototype, !1), i(t, !0)
  }

  function f(t) {
    for (var e = t.prototype, r = [t.prototype, o, t, a, t, s], i = 0; i < r.length; i++) {
      var u = r[i],
        l = r[++i];
      for (var f in l) u[f] || (u[f] = l[f])
    }
    n.__defineIfEmpty(e, "dataEventPaused", (function() {
      return this._dataEventPaused
    }), (function(t) {
      this._setDataEventPaused(t)
    })), n.__defineIfEmpty(e, "data", (function() {
      return this.$$data = this.$$data || {}
    }), null), n.__defineIfEmpty(e, "d", (function() {
      return this.data
    }), null)
  }
  o.$$setData = function(e, r, i) {
    if (!e || this.destroyed) return null;
    var o = this.__class.$$propMergeMap,
      a = e.$$reset;
    delete e.$$reset, i && (a = !0);
    var s = this._deriveMap,
      l = this.$$data,
      f = this.dataIdKeyName;
    l && f && void 0 !== e[f] && e[f] !== l[f] && (a = !0);
    var c, p = {},
      h = {
        changed: !!a,
        changedMap: p,
        paused: !1
      };
    if (a && l)
      for (var d in l) s && s[d] || void 0 === e[d] && void 0 !== l[d] && (p[d] = [void 0, l[d]], c = !0);
    if (a && this.clearData(), !n.OBJ.isEmpty(o)) {
      var g = {};
      for (var v in e) g[v] = e[v], o[v] && null != e[v] && (g[v] = n.OBJ.merge({}, this[v], e[v]));
      e = g
    }
    var _ = this.$$data;
    for (var y in _ || (_ = this.$$data = {}, this._initDerives()), e) {
      var m = _[y],
        b = e[y];
      _[y] = b, (null != b && "object" == t(b) || !n.OBJ.equals(m, b, 1)) && (p[y] = [b, m], c = !0)
    }
    if (c) {
      if (h.changed = !0, this._onPipeData) {
        var E = {};
        for (var M in this._onPipeData.call(this._onPipeDataCtx, E, p), E) {
          var S = _[M],
            T = E[M];
          _[M] = T, p[M] ? p[M][0] = T : (null != T && "object" == t(T) || !n.OBJ.equals(S, T, 1)) && (p[M] = [T, S])
        }
      }
      if (s) {
        u.length = 0;
        var O = this.$$cache4Derive;
        for (var w in s) {
          var D = s[w];
          if (D) {
            var C = D.dependencies;
            if (C && C.length)
              for (var R = 0; R < C.length; R++)
                if (p[C[R]]) {
                  var I = O && O[w];
                  p[w] = [void 0, I && I.data], O && delete O[w], D.mode || u.push(w);
                  break
                }
          }
        }
        for (var x = 0; x < u.length; x++) {
          var N = u[x];
          p[N][0] = this.data[N]
        }
        u.length = 0
      }
    }
    if (c && this.$emitterExecutor) {
      if (this._dataEventPaused) return this._pausedChgMap = n.OBJ.merge(this._pausedChgMap || {}, p), h.paused = !0, h;
      r || n.Emitter.$$emitSetDataResult(this, h)
    }
    return h
  }, o.setData = function(t) {
    var e = this.$$setData(t);
    return !!e && !!e.changed
  }, o.clearData = function() {
    this.$$data = {}, this.$$cache4Derive = {}, this._initDerives(), this.$emitterExecutor && this.emit("ON_CLEAR_DATA")
  }, o.getValue = function(t, e) {
    var r = n.OBJ.getValue(this.$$data, t);
    return null == r && null != e ? e : r
  }, o.derive = function(t, e, r, n) {
    !this.destroyed && e && ((this._deriveMap || (this._deriveMap = {}))[t] = {
      getter: e,
      dependencies: r,
      mode: n
    }, this._appendDriver(t))
  }, o._initDerives = function() {
    var t = this._deriveMap;
    if (t)
      for (var e in t) t[e] && this._appendDriver(e)
  }, o._appendDriver = function(t) {
    var e = this,
      r = this.$$data || (this.$$data = {});
    n.__define(r, t, (function() {
      var r = e._deriveMap,
        n = r && r[t],
        i = n && n.getter;
      if (1 != (n && n.mode)) {
        var o = e.$$cache4Derive || (e.$$cache4Derive = {}),
          a = o[t];
        if (a) return a.data;
        var s = i && i.call(e);
        return o[t] = {
          data: s
        }, s
      }
      return i && i.call(e)
    }), (function(r) {
      n.error("[" + e.__className + "#" + t + "]是derive属性，不可赋值!")
    }))
  }, a.genGS = function(e, r) {
    var i = this.prototype;
    n.__define(i, e, (function() {
      var t = this,
        r = t["_get_" + e];
      if (r) return r.call(t);
      var n = t.$$data;
      return n ? n[e] : void 0
    }), (function(i) {
      var o = this;
      if (!o.destroyed) {
        var a = o.$$data;
        a || (a = o.$$data = {}, o._initDerives());
        var s = a[e],
          u = o["_set_" + e],
          l = o;
        if (u ? (u.call(o, i), i = a[e]) : o.$$data[e] = i, l && r && (null != i && "object" == t(i) || !n.OBJ.equals(s, i, 1))) {
          l.emit(e, i, s);
          var f = {};
          f[e] = [i, s], l.emit("ON_DATA", f), l.emit("__ON_DCHG", f), l.emit("_ON_DATA_AFTER", f), l.emit("__ON_DCHG_A", f)
        }
      }
    }))
  }, a.genGSList = function(t, e) {
    if (t)
      for (var r = 0, n = t.length; r < n; r++) this.genGS(t[r], e)
  }, a.setPropMergeMap = function(t) {
    for (var e = n.__extendsStaticObj(this, "$$propMergeMap"), r = 0, i = t.length; r < i; r++) e[t[r]] = !0
  }, a.ON_DATA = "ON_DATA", a._ON_DATA_AFTER = "_ON_DATA_AFTER", a.ON_CLEAR_DATA = "ON_CLEAR_DATA", a.$$emitSetDataResult = function(t, e) {
    if (!e || !e.changed || e.result) return !1;
    var r = e.changedMap;
    for (var n in r) t.emit(n, r[n][0], r[n][1]);
    return t.emit("ON_DATA", r), t.emit("__ON_DCHG", r), t.emit("_ON_DATA_AFTER", r), t.emit("__ON_DCHG_A", r), !0
  }, s.REGISTER_GS = a.genGS, s.REGISTER_GS_LIST = s.genGsList = a.genGSList, s.SET_PROP_MERGE_MAP = a.setPropMergeMap, n.$initEmitterClass = l, n.$initDataDriverClass = f;
  var c = function(t) {
    function e() {
      return null !== t && t.apply(this, arguments) || this
    }
    return r(e, t), e.prototype._onFCtor = function() {
      this.$$data = {}
    }, e
  }(n.Class);
  e(c.prototype, "mo.Emitter"), l(c), f(c), n.Emitter = c, n.emitter = new n.Emitter, n._devEmitter = new n.Emitter, n.PROJ.emitter = new n.Emitter, n.emitter.classModeDisabled = !0, n._devEmitter.classModeDisabled = !0, n.PROJ.emitter.classModeDisabled = !0, n.createEmitter = function(t) {
    var e = new n.Emitter;
    return e.setData(t), e
  }
}(u || (u = {})),
function(t) {
  var n = ["ctor_b", "ctor_a", "dtor_b", "dtor_a", "dtor_d"];
  t.mixin_Emitter = function(r, i) {
    for (var o = r.prototype, a = 0; a < n.length; a++) {
      var s = n[a];
      o[s] || (o[s] = function() {})
    }
    return t.DECORATOR.__genGetterForClassInfo(o), t.__extendsGS(o, t.Emitter.prototype, "data", "dataEventPaused"), t.$initHasDtoredProp(r), t.$initEmitterClass(r), t.$initDataDriverClass(r), t.$initEmitterWrapper(r), i && e(o, i), r
  }, t.implements_Emitter = function(e, n, i) {
    var o = function(t) {
      function e() {
        this.$$data = {};
        var e = null !== t && t.apply(this, arguments) || this;
        return this._onNew(), i && this.doCtor(), e
      }
      return r(e, t), e
    }(e);
    return t.mixin_Emitter(o, n)
  }
}(u || (u = {})),
function(t) {
  var n = t.EmitterExecutor,
    i = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return r(i, e), Object.defineProperty(i.prototype, "dataIdKeyName", {
        get: function() {
          return this.target ? this.target.dataIdKeyName : null
        },
        enumerable: !1,
        configurable: !0
      }), i.prototype.emit = function(t) {
        for (var e = [], r = 1; r < arguments.length; r++) e[r - 1] = arguments[r];
        if (this.disabled) return this;
        var n = this.target;
        return n && n.emit.apply(n, arguments), this
      }, i.prototype.setTarget = function(e, r) {
        if (this.target != e) {
          if (null == e);
          else if (!(e instanceof t.Emitter)) return;
          this.offTarget(), this.target = e;
          var i = t.EmitterExecutor.getExecutor(e);
          if (i && i.$setProxy(this), r) {
            var o = e.data,
              a = {};
            for (var s in o) n.exec(this, "emit", !1, [s, o[s], null]), a[s] = [o[s], null];
            n.exec(this, "emit", !1, [t.Emitter.ON_DATA, a]), n.exec(this, "emit", !1, [t.Emitter._ON_DATA_AFTER, a])
          }
        }
      }, i.prototype.offTarget = function() {
        var t = this.target;
        t && t.$emitterExecutor && t.$emitterExecutor.$rmProxy(this), delete this.target
      }, i.prototype.dtor_b = function() {
        e.prototype.dtor_b.call(this), this.offTarget()
      }, i.prototype.getValue = function(e, r) {
        var n = this.target;
        return n && n.getValue ? n.getValue(e, r) : t.OBJ.getValue(n, e, r)
      }, i.prototype.invoke = function(t, e) {
        var r = this.target;
        return r ? {
          result: r[t].apply(r, e || [])
        } : null
      }, i.prototype.setData = function(t) {
        return !!this.target && this.target.setData(t)
      }, i
    }(t.Class);
  t.EmitterProxy = i, e(i.prototype, "mo.EmitterProxy"), t._initEmitterFuncs(i.prototype, !1, !0, !0), t.__define(i.prototype, "data", (function() {
    return this.target ? this.target.data : {}
  })), i.prototype.derive = function() {
    t.warn("[derive] in EmitterProxy can not be used!")
  }
}(u || (u = {})),
function(t) {
  var n = function(e) {
    function n() {
      return null !== e && e.apply(this, arguments) || this
    }
    return r(n, e), n.wrap = function(e, r) {
      if (!e) return null;
      if (!(r && r.on && r.once && r.single && r.off && r.offOnce && r.offSingle && r.offAll && r.offCtx)) return t.error('arg "target" of EmitterWrapper.wrap should be an emitter mode type!'), null;
      var i = r.hashCode;
      null == i && r.__class && (i = r.__class.__classId);
      var o = r.__className + "|" + i,
        a = e._emitterWrapperMap = e._emitterWrapperMap || {},
        s = a[o];
      return s || ((s = a[o] = new n).owner = e, s.setTarget(r)), s
    }, n.destroyWrapper = function(t, e) {
      if (t) {
        var r = t._emitterWrapperMap;
        if (r)
          if (1 != arguments.length) {
            if (e) {
              var n = e.hashCode;
              null == n && e.__class && (n = e.__class.__classId);
              var i = e.__className + "|" + n,
                o = r[i];
              delete r[i], o && o.destroy()
            }
          } else
            for (var a in r) {
              var s = r[a];
              s && s.destroy(), delete r[a]
            }
      }
    }, n.prototype.dtor_b = function() {
      e.prototype.dtor_b.call(this), delete this.owner
    }, n.prototype.on = function(t, r) {
      return this.owner && e.prototype.on.call(this, t, r, this.owner), this
    }, n.prototype.once = function(t, r) {
      return this.owner && e.prototype.once.call(this, t, r, this.owner), this
    }, n.prototype.single = function(t, r) {
      return this.owner && e.prototype.single.call(this, t, r, this.owner), this
    }, n.prototype.off = function(t, r) {
      return this.owner && e.prototype.off.call(this, t, r, this.owner), this
    }, n.prototype.offOnce = function(t, r) {
      return this.owner && e.prototype.offOnce.call(this, t, r, this.owner), this
    }, n
  }(t.EmitterProxy);
  t.EmitterWrapper = n, e(n.prototype, "mo.EmitterWrapper")
}(u || (u = {})),
function(t) {
  var n = function(e) {
    function n() {
      return null !== e && e.apply(this, arguments) || this
    }
    return r(n, e), n.prototype.ctor_b = function() {
      e.prototype.ctor_b.call(this), this._infoList = []
    }, n.prototype.emit = function(e) {
      for (var r = this._infoList, n = !1, i = 0, o = r.length; i < o; ++i) {
        var a = r[i];
        if (a) try {
          a[0].call(a[1], e)
        } catch (e) {
          t.error(e)
        } else n = !0
      }
      if (n)
        for (var s = r.length - 1; s >= 0; s--) r[s] || r.splice(s, 1)
    }, n.prototype.on = function(t, e) {
      if (t) {
        for (var r = this._infoList, n = !1, i = 0, o = r.length; i < o; ++i) {
          var a = r[i];
          if (a && a[0] == t && e == a[1]) {
            n = !0;
            break
          }
        }
        n || r.push([t, e])
      }
    }, n.prototype.off = function(t, e) {
      if (t)
        for (var r = this._infoList, n = 0, i = r.length; n < i; ++n) {
          var o = r[n];
          if (o && o[0] == t && e == o[1]) {
            r[n] = null;
            break
          }
        }
    }, n.prototype.clear = function() {
      this._infoList.length = 0
    }, n
  }(t.Class);
  t.SingleEventEmitter = n, e(n.prototype, "mo.SingleEventEmitter")
}(u || (u = {})),
function(t) {
  var n = [],
    i = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return r(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._map = {}
      }, e.prototype.register = function(t, e, r, n) {
        var i = this._map;
        n && delete i[t];
        var o = i[t] = i[t] || {};
        e && (o.rules = (o.rules || []).concat(e)), r && (o.ignores = (o.ignores || []).concat(r))
      }, e.prototype.match = function(t, e) {
        var r = this._map[t];
        if (!r || !e) return !1;
        var n = r.rules,
          i = r.ignores;
        if (!n || !n.length) return !1;
        for (var o = 0, a = n.length; o < a; o++) {
          var s = n[o];
          if (this._match(e, s)) {
            if (i)
              for (var u = 0, l = i.length; u < l; u++) {
                var f = i[u];
                if (this._match(e, f)) return !1
              }
            return !0
          }
        }
        return !1
      }, e.prototype._getTypes = function(t, e, r) {
        if (!t) return e;
        var n = this._map;
        for (var i in n)
          if (this.match(i, t) && (e.push(i), r)) break;
        return e
      }, e.prototype.getTypes = function(t) {
        return this._getTypes(t, [])
      }, e.prototype.getType = function(t) {
        n.length = 0, this._getTypes(t, n);
        var e = n[0];
        return n.length = 0, e
      }, e.prototype._match = function(t, e) {
        return !(!e || t != e && (e instanceof RegExp ? !t.match(e) : "string" == typeof e ? 0 != t.indexOf(e) : !e[t]))
      }, e
    }(t.Class);
  t.StrMatcher = i, e(i.prototype, "mo.StrMatcher")
}(u || (u = {})),
function(t) {
  ! function(n) {
    var i = function() {
      function e(t) {
        this.juHuaClass = t
      }
      return e.create = function(t, e) {
        var r = new this;
        return r.juHuaClass = t, r._onCreate = e, r
      }, e.prototype.show = function(e) {
        var r = this._instance;
        r || ((r = this._instance = t.doNew(this.juHuaClass)).isAutoDtor = !1, r.setJHCtrl ? r.setJHCtrl(e) : t.warn("ensure class [" + r.__className + '] has a method called "setJHCtrl"'), this._onCreate && this._onCreate.call(null, r)), r.show()
      }, e.prototype.close = function() {
        var t = this._instance;
        t && t.close()
      }, e
    }();
    n.JuHuaProxy = i, e(i.prototype, "mo.JH.JuHuaProxy");
    var o = function(e) {
      function n() {
        return null !== e && e.apply(this, arguments) || this
      }
      return r(n, e), n.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this.count = 0, this._juHuaId = 1, this.priority = 0, this.opened = !1, this.active = !1
      }, n.prototype.show = function() {
        var e = this;
        return e.count++, t.timer_alive.clearTimeout(e._timeId), e._timeId = t.timer_alive.setTimeout((function() {
          e.timeoutEnabled && (e.reset(), e.emit("ON_JUHUA_OVERTIME"))
        }), e.timeout || t.PROJ.juHuaTimeout), e.opened = !0, 1 == e.count && e._proxy && e._proxy.show(e), s(), e._juHuaId
      }, n.prototype.wait = function(e, r, n) {
        var i = this,
          o = i.show(),
          a = t.setInterval((function() {
            i._juHuaId != o && (o = i.show())
          }), 16),
          s = t.timer_alive.setTimeout((function() {
            t.clearInterval(a)
          }), i.timeout || t.PROJ.juHuaTimeout);
        try {
          e((function() {
            t.clearInterval(a), t.timer_alive.clearTimeout(s), i.close(o), r.apply(n, arguments)
          }))
        } catch (e) {
          t.error(e), t.clearInterval(a), t.timer_alive.clearTimeout(s)
        }
      }, n.prototype.close = function(e) {
        var r = this;
        r._juHuaId == e && (r.count--, r.count = Math.max(r.count, 0), r.count <= 0 && (r.opened = !1, t.timer_alive.clearTimeout(r._timeId), r._proxy && r._proxy.close()), s())
      }, n.prototype.reset = function() {
        var e = this;
        e.opened = !1, t.timer_alive.clearTimeout(e._timeId), e._proxy && e._proxy.close(), e.count = 0, e._juHuaId++, s()
      }, n.prototype.register = function(t) {
        this._proxy = t
      }, n
    }(t.Emitter);
    n.Ctrl = o, e(o.prototype, "mo.JH.Ctrl");
    var a = !1;

    function s() {
      t.ARR.sort(l, "priority", "ms");
      for (var e = [], r = !1, n = !1, i = l.length - 1; i >= 0; i--) {
        var o = l[i].type,
          s = u[o];
        s && (r ? s.active = !1 : s.opened ? (r = !0, s.active = !0) : s.active = !1, s.active && (n = !0), e.push(s))
      }
      a = n;
      for (var f = 0, c = e.length; f < c; f++) e[f].emit("refresh")
    }
    t.__define(n, "hasJHActive", (function() {
      return a
    })), n.refreshCtrls = s;
    var u = {},
      l = [];

    function f(e, r, n) {
      if (u[e]) return t.warn("JH ctrl of type [" + e + "] exists, init failed!"), !1;
      var i = u[e] = new o;
      return i.type = e, i.priority = r, l.push({
        type: e,
        priority: r,
        ms: Date.now()
      }), n && n(i), !0
    }

    function c(t) {
      return u[t]
    }
    n.initCtrl = f, n.getCtrl = c, n.getActiveCtrl = function() {
      for (var t = 0, e = l.length; t < e; t++) {
        var r = l[t].type,
          n = u[r];
        if (n && n.opened && n.active) return n
      }
      return null
    }, f("default", 0, (function(e) {
      e.timeoutEnabled = !0, e.on("ON_JUHUA_OVERTIME", (function() {
        t.emitter.emit("ON_JUHUA_OVERTIME")
      }))
    })), f("default_timeoutDisabled", 10), n.wait = function(t, e, r) {
      c("default").wait(t, e, r)
    }, n.show = function() {
      return c("default").show()
    }, n.close = function(t) {
      c("default").close(t)
    }, n.reset = function() {
      c("default").reset()
    }
  }(t.JH || (t.JH = {}))
}(u || (u = {})),
function(t) {
  var n = function(t) {
    function e() {
      return null !== t && t.apply(this, arguments) || this
    }
    return r(e, t), e.prototype.run = function() {
      this.yes = !0, this.emit("cancel")
    }, e
  }(t.Emitter);
  t.Canceller = n, e(n.prototype, "mo.Canceller")
}(u || (u = {})),
function(t) {
  var n, i = function(t, e, r) {
      r()
    },
    o = function(t, e, r, n, i) {
      i(r, n)
    };
  ! function(t) {
    ! function(t) {
      t.EVT = {
        ON_END: "ON_END"
      }
    }(t.Api || (t.Api = {}))
  }(n = t.NS || (t.NS = {}));
  var a = function(e) {
    function a() {
      return null !== e && e.apply(this, arguments) || this
    }
    return r(a, e), a.prototype.ctor_b = function() {
      e.prototype.ctor_b.call(this), this._handlerTotalMap = {}, this._redirectMapOfHas = {}, this._redirectMapOfRun = {}, this._timeoutMap = {}, this._apiInfoMap = {}
    }, a.prototype.setRedirectOfHas = function(t, e) {
      this._redirectMapOfHas[t] = e
    }, a.prototype.setRedirectOfRun = function(t, e) {
      this._redirectMapOfRun[t] = e
    }, a.prototype.setHasProxy = function(t) {
      this._hasProxy = t
    }, a.prototype._getHandler = function(t, e, r) {
      var n = this._handlerTotalMap[t] = this._handlerTotalMap[t] || {},
        i = n[e] || {},
        o = this.getEnvType(),
        a = null;
      return (a = r ? i[r] : i.all || i[o] || i.default) ? a : (i = n["*"] || {}, a = r ? i[r] : i.all || i[o] || i.default)
    }, a.prototype.setTimeout = function(t, e) {
      this._timeoutMap[t] = e
    }, a.prototype.setMode = function(t, e) {
      var r = this._apiInfoMap;
      if (e) {
        var n = r[t];
        n && n.mode == e || (r[t] = {
          mode: e
        })
      } else delete r[t]
    }, a.prototype.has = function(t) {
      return this._hasProxy ? this._hasProxy.has(t) : this._has(this._redirectMapOfHas[t] || t)
    }, a.prototype._has = function(t) {
      if (!t) return !1;
      try {
        var e = this._getHandler("has", t, "check");
        if (e && !e(t)) return !1;
        var r = this._getHandler("has", t);
        return r ? !!r(t) : !!this._hasDefault(t)
      } catch (t) {
        return console.error(t), !1
      }
    }, a.prototype._hasDefault = function(t) {
      return !1
    }, a.prototype._genErr_apiDisabled = function(t) {
      var e = this.type ? this.type + " " : "";
      return {
        code: this._errCode_apiDisabled || 1,
        msg: e + " api [" + t + "] disabled!"
      }
    }, a.prototype.run = function(e, r, n, i) {
      var o = this,
        s = o._apiInfoMap[e],
        u = null;
      if (s && (1 == s.mode || 2 == s.mode)) {
        if (u = s.cbList = s.cbList || [], n && u.push({
            cb: n,
            ctx: i
          }), s.running) return;
        s.running = !0
      }
      o._run(e, r, (function(r, l) {
        if (s && (s.running = !1), r != a.ERR_STOP)
          if (o.emit(e, r, l), s && (s.cbList = []), u) {
            for (var f = 0; f < u.length; f++) {
              var c = u[f],
                p = c.cb;
              p && p.call(c.ctx, r, l)
            }
            r && !u.length && t.error("api [" + e + "] error: ", r)
          } else n ? n.call(i, r, l) : r && t.error("api [" + e + "] error: ", r);
        else s && (s.cbList = [])
      }))
    }, a.prototype._run = function(e, r, s) {
      var u = this,
        l = this,
        f = this._timeoutMap,
        c = f[e] || f["*"],
        p = !1,
        h = s;
      s = function(i, o) {
        p || (p = !0, d && t.clearTimeout(d), l.emit(n.Api.EVT.ON_END, e, r, i, o), h(i, o))
      };
      var d = c ? t.setTimeout((function() {
        s(a.ERR_TIMEOUT)
      }), c) : null;
      t.runFunc((function(e, r, n) {
        if (e = u._redirectMapOfRun[e] || e, !u.has(e)) return n(u._genErr_apiDisabled(e));
        var o = u._getHandler("run", e, "before");
        t.runFunc(o || i, [e, r], (function(i, o) {
          if (i != a.ERR_STOP) {
            if (i) return n(i, o);
            var s = u._getHandler("run", e);
            s || (s = function(t, e, r) {
              u._runDefault(t, e, r)
            }), t.runFunc(s, [e, r], n)
          }
        }))
      }), [e, r], (function(n, i) {
        if (n != a.ERR_STOP) {
          var l = n ? "failure" : "success",
            f = u._getHandler("filter", e, l) || o;
          t.runFunc(f, [e, r, n, i], (function(n, i) {
            if (n != a.ERR_STOP) {
              var l = u._getHandler("filter", e, "finally") || o;
              t.runFunc(l, [e, r, n, i], s)
            }
          }))
        }
      }))
    }, a.prototype.getEnvType = function() {
      return t.SYS.isNative ? "native" : t.SYS.isBrowser ? "browser" : t.SYS.isMiniGame ? "mini_game" : t.SYS.isWebView ? "webview" : null
    }, a.prototype._runDefault = function(t, e, r) {
      r("Please register handler for run [" + t + "]!")
    }, a.prototype._register = function(t, e, r, n, i) {
      if ("function" == typeof n) {
        var o = n;
        (n = {})[r || "all"] = o
      }
      var a = this._handlerTotalMap[t] = this._handlerTotalMap[t] || {};
      if (i) a[e] = n;
      else if (n) {
        var s = a[e] = a[e] || {};
        for (var u in n) s[u] = n[u]
      }
    }, a.prototype.register = function(t, e, r) {
      this._register("run", t, "all", e, r)
    }, a.prototype.registerHas = function(t, e, r) {
      this._register("has", t, "all", e, r)
    }, a.prototype.registerFilter = function(t, e, r) {
      this._register("filter", t, "finally", e, r)
    }, a.prototype.clearRegisterInfo = function(t) {
      "*" == t ? this._handlerTotalMap = {} : this._handlerTotalMap[t] = {}
    }, a
  }(t.Emitter);
  a.STOP = "__$$STOP$$__", a.ERR_STOP = "__$$STOP$$__", a.ERR_TIMEOUT = "__$$TIMEOUT$$__", t.Api = a, e(a.prototype, "mo.Api")
}(u || (u = {})),
function(t) {
  var n = function(e) {
    function n() {
      return null !== e && e.apply(this, arguments) || this
    }
    return r(n, e), n.prototype.ctor_b = function() {
      e.prototype.ctor_b.call(this), this.maxLimit = 10, this._taskPool = {}, this._waitingList = []
    }, n.prototype.delayMode = function(t) {
      return void 0 === t && (t = !0), this._delayMode = t, this
    }, n.prototype._runEnd = function(e) {
      if (!this._finished) {
        this._finished = !0;
        var r = this._endListener,
          n = this._endCtx,
          i = this._result;
        if (this.listenerInfoList.length = 0, this._taskPool = {}, this._waitingList.length = 0, delete this._endListener, delete this._endCtx, delete this._result, !r) return e && t.error(e), void t.error("为设置callback，请检查！");
        e ? r.call(n, e) : r.call(n, e, i)
      }
    }, n.prototype._do = function() {
      var t = this;
      if (!t._finished) {
        for (var e = t.listenerInfoList, r = Math.min(t.limit || t.maxLimit, t.maxLimit), n = Math.min(r - Object.keys(t._taskPool).length, e.length), i = e.splice(0, n), o = 0, a = i.length; o < a; o++) {
          var s = i[o];
          t._taskPool[s[1]] = {
            status: 0,
            list: s
          }
        }
        t._runPool()
      }
    }, n.prototype._runSingle = function(e) {
      var r = this,
        n = r._taskPool;
      e.status = 1;
      try {
        var i = e.list,
          o = i[0],
          a = i[1],
          s = i[2],
          u = i[3];
        s.call(u, o, a, (function(t, e) {
          if (delete n[a], t) return r._runEnd(t);
          if (!r._finished) {
            if (r._result[a] = e, !Object.keys(n).length && !r.listenerInfoList.length) return r._runEnd();
            r._do()
          }
        }))
      } catch (e) {
        if (!e.$$ignoreChainErrLog) {
          if (t.$$throwChainErr && e instanceof Error) throw e;
          t.error("CHAIN捕获异常："), t.error(e)
        }
        r._runEnd(e)
      }
    }, n.prototype._runPool = function() {
      var t = this,
        e = !1,
        r = t._taskPool,
        n = t._waitingList;
      for (var i in r) {
        var o = r[i];
        0 == o.status && (e = !0, o.status = 1, n.push(o))
      }
      if (!e && !Object.keys(r).length && !t.listenerInfoList.length) return t._runEnd();
      if (!t._isDoingWaiting) {
        for (; n.length;) {
          t._isDoingWaiting = !0;
          var a = n.shift();
          t._runSingle(a)
        }
        t._isDoingWaiting = !1
      }
    }, n.prototype.$register = function(t, e) {
      return this.listenerInfoList = t, this._finished = !1, this._result = e ? {} : [], this
    }, n.prototype.setLimit = function(t) {
      return this.limit = t, this
    }, n.prototype.each = function(e, r, n) {
      var i = [];
      return t.each(e, (function(t, e) {
        i.push([t, e, r, n])
      })), this.$register(i, !(e instanceof Array)), this
    }, n.prototype.end = function(e, r) {
      var n = this;
      if (n._endListener = e, n._endCtx = r, 0 == n.listenerInfoList.length) return n._runEnd(null);
      n._delayMode ? t.nextTick((function() {
        n._do()
      })) : n._do()
    }, n
  }(t.Emitter);
  t.Spawn = n, e(n.prototype, "mo.Spawn")
}(u || (u = {})),
function(t) {
  var n = function(e) {
    function n() {
      return null !== e && e.apply(this, arguments) || this
    }
    return r(n, e), n.prototype.ctor_b = function() {
      e.prototype.ctor_b.call(this), this.arr = []
    }, n.prototype.delayMode = function(t) {
      return void 0 === t && (t = !0), this._delayMode = t, this
    }, n.prototype.begin = function(t) {
      return this._lastResult = t, this
    }, n.prototype.then = function(t, e) {
      return this.arr.push(["then", t, e]), this
    }, n.prototype.repeat = function(t, e, r) {
      for (var n = 0; n < t; ++n) this.then(e, r);
      return this
    }, n.prototype.parallel = function(t, e) {
      var r = this.arr,
        n = r[r.length - 1];
      return n && "spawn" == n[0] || (n = ["spawn", []], r.push(n)), n[1].push([t, e]), this
    }, n.prototype.spawn = function(t, e) {
      return this.parallel(t, e)
    }, n.prototype.each = function(t, e) {
      return this.arr.push(["each", t, e]), this
    }, n.prototype.limit = function(t, e, r) {
      return this.arr.push(["limit", t, e, r]), this
    }, n.prototype._runEnd = function(e, r) {
      this.arr;
      var n = this._endListener,
        i = this._endCtx;
      this._finished || (this._finished = !0, delete this._endListener, delete this._endCtx, delete this._lastResult, n ? n.call(i, e, r) : e && t.error(e))
    }, n.prototype._do = function() {
      var e = this,
        r = e.arr,
        n = r.shift(),
        i = e._lastResult,
        o = n[0];
      if (!e._finished)
        if ("then" == o) try {
          n[1].call(n[2], i, (function(t, n) {
            if (delete e._lastResult, t || 0 == r.length) return e._runEnd(t, n);
            e._lastResult = n, e._do()
          }))
        } catch (r) {
          if (!r.$$ignoreChainErrLog) {
            if (t.$$throwChainErr && r instanceof Error) throw r;
            t.error("CHAIN捕获异常："), t.error(r)
          }
          e._runEnd(r, null)
        } else if ("spawn" == o) {
          for (var a = n[1], s = [], u = 0, l = a.length; u < l; u++) {
            var f = a[u];
            s.push([e._lastResult, u].concat(function(t, e, r) {
              this[0].call(this[1], t, r)
            }.bind(f)))
          }(new t.Spawn).delayMode(!!e._delayMode).$register(s, !1).end(e._doSpawnEnd, e)
        } else "each" == o ? (new t.Spawn).delayMode(!!e._delayMode).each(e._lastResult || {}, n[1], n[2]).end(e._doSpawnEnd, e) : "limit" == o && (new t.Spawn).delayMode(!!e._delayMode).setLimit(n[1]).each(e._lastResult || {}, n[2], n[3]).end(e._doSpawnEnd, e)
    }, n.prototype._doSpawnEnd = function(t, e) {
      var r = this,
        n = r.arr;
      delete r._lastResult, !t && n.length > 0 ? (r._lastResult = e, r._do()) : r._runEnd(t, e)
    }, n.prototype.end = function(e, r) {
      var n = this;
      if (n._delayMode) t.nextTick((function() {
        var t = n.arr;
        if (n._endListener = e, n._endCtx = r, 0 == t.length) return n._runEnd(null, null);
        n._do()
      }));
      else {
        var i = n.arr;
        if (n._endListener = e, n._endCtx = r, 0 == i.length) return n._runEnd(null, null);
        n._do()
      }
    }, n
  }(t.Emitter);
  t.Chain = n, e(n.prototype, "mo.Chain")
}(u || (u = {})),
function(t) {
  ! function(e) {
    function r(e, r) {
      var n = new t.Chain;
      return n.parallel(e, r), n
    }
    e.delayMode = function(e) {
      return void 0 === e && (e = !0), (new t.Chain).delayMode(e)
    }, e.begin = function(e) {
      var r = new t.Chain;
      return r.begin(e), r
    }, e.then = function(e, r) {
      var n = new t.Chain;
      return n.then(e, r), n
    }, e.parallel = r, e.spawn = function(t, e) {
      return r(t, e)
    }
  }(t.CHAIN || (t.CHAIN = {}))
}(u || (u = {})),
function(t) {
  t._timeoutIncreaseId = 0;
  var n = function(e) {
    function n() {
      return null !== e && e.apply(this, arguments) || this
    }
    return r(n, e), Object.defineProperty(n.prototype, "timer", {
      get: function() {
        return this._timer
      },
      set: function(e) {
        e != this._timer && (this._timer ? this._timer.clearTick(this._onLoop4Timer, this) : t.clearTick(this._onLoop4Timer, this), this._timer = e, this.status && (e ? e.tick(this._onLoop4Timer, this) : t.tick(this._onLoop4Timer, this)))
      },
      enumerable: !1,
      configurable: !0
    }), n.prototype.ctor_b = function() {
      e.prototype.ctor_b.call(this), this._loopList = [], this._passTimeInfoList = [], this.status = 0, this._lastTime = 0, this._curLazyCalDt = 1e4, this._lazyCalMs = 100, this.cost = 0, this._curCost = 0
    }, Object.defineProperty(n.prototype, "paused", {
      get: function() {
        return this._paused
      },
      set: function(t) {
        this._setPaused(this._paused = t)
      },
      enumerable: !1,
      configurable: !0
    }), n.prototype._setPaused = function(t) {}, n.prototype.start = function() {
      this.status = 1, this._paused = !1, this.timer ? this.timer.tick(this._onLoop4Timer, this) : t.tick(this._onLoop4Timer, this)
    }, n.prototype.end = function() {
      this.stop()
    }, n.prototype.stop = function() {
      this.status = 0, this._lastTime = 0, this._curCost = 0, this._curLazyCalDt = 1e4, t.clearTick(this._onLoop4Timer, this), this.timer && this.timer.clearTick(this._onLoop4Timer, this)
    }, n.prototype._onLoop4Timer = function(t) {
      this._paused || (this._curCost += t, this.cost && this._curCost < this.cost || (t = this._curCost, this._curCost = 0, this.loop(t)))
    }, n.prototype.setTimeout = function(e, r, n) {
      var i = arguments.length >= 3 ? r : null,
        o = arguments[arguments.length - 1];
      return t._timeoutIncreaseId++, (!o || o < 1) && (o = 1), o ? this._passTimeInfoList.push({
        id: t._timeoutIncreaseId,
        cb: e,
        ctx: i,
        time: o
      }) : e.call(i), t._timeoutIncreaseId
    }, n.prototype.setInterval = function(e, r, n) {
      var i = arguments.length >= 3 ? r : null,
        o = arguments[arguments.length - 1];
      if (t._timeoutIncreaseId++, (!o || o < 1) && (o = 1), !o) throw "setInterval不能设置定时为0";
      return this._passTimeInfoList.push({
        id: t._timeoutIncreaseId,
        cb: e,
        ctx: i,
        time: o,
        isInterval: !0
      }), t._timeoutIncreaseId
    }, n.prototype.clearTimeout = function(t) {
      if (null != t)
        for (var e = this._passTimeInfoList, r = 0, n = e.length; r < n; r++) {
          var i = e[r];
          if (i && i.id == t) {
            e[r] = null;
            break
          }
        }
    }, n.prototype.clearCtx = function(t) {
      if (t)
        for (var e = this._passTimeInfoList, r = 0, n = e.length; r < n; r++) {
          var i = e[r];
          i && i.ctx == t && (e[r] = null)
        }
    }, n.prototype.clearAll = function() {
      for (var t = this._passTimeInfoList, e = 0, r = t.length; e < r; e++) t[e] = null
    }, n.prototype.clearInterval = function(t) {
      this.clearTimeout(t)
    }, n.prototype.loop = function(e) {
      if (!this.sleepWhenBackground || !t.isBackground) {
        this._curLazyCalDt += e, this._curLazyCalDt >= this._lazyCalMs && (this._curLazyCalDt = 0), this.canLazyCal = 0 == this._curLazyCalDt;
        for (var r = [].concat(this._passTimeInfoList), n = [], i = 0, o = r.length; i < o && !this._paused; i++) {
          var a = r[i];
          if (a) {
            var s = a.time || 0,
              u = a.pass || 0;
            if (a.pass = u + e, a.isInterval) {
              var l = Math.floor(a.pass / s);
              a.pass -= s * l;
              for (var f = 0; f < l && !(r.indexOf(a) < 0) && a.cb; ++f) {
                a.cb.call(a.ctx, l);
                break
              }
            } else s <= a.pass && (r[i] = null, n.push(a.id), a.cb && a.cb.call(a.ctx, a.pass - s))
          }
        }
        r = this._passTimeInfoList;
        for (var c = 0; c < r.length;) {
          var p = r[c];
          !p || n.indexOf(p.id) >= 0 ? r.splice(c, 1) : c++
        }
        for (var h = this._loopList, d = 0, g = h.length; d < g; d++) {
          var v = h[d];
          if (v) {
            var _ = v[0];
            _ && _.call(v[1], e)
          }
        }
        for (var y = h.length - 1; y >= 0; y--) h[y] || h.splice(y, 1)
      }
    }, n.prototype.tick = function(t, e) {
      for (var r = this._loopList, n = 0, i = r.length; n < i; n++) {
        var o = r[n];
        if (o && o[0] == t && o[1] == e) return
      }
      r.push([t, e])
    }, n.prototype.clearTick = function(t, e) {
      for (var r = this._loopList, n = 0, i = r.length; n < i; n++) {
        var o = r[n];
        o && o[0] == t && o[1] == e && (r[n] = null)
      }
    }, n.prototype.clearAllTick = function() {
      for (var t = this._loopList, e = 0, r = t.length; e < r; e++) t[e] = null
    }, n.bind_setTimeout = function(e, r, n, i) {
      if (e && !e.destroyed && !e._hasDtored && t._innerTimer) {
        var o = arguments.length >= 4 ? n : null,
          a = arguments[arguments.length - 1],
          s = t.getExt(e, "timerIdMap") || {};
        t.setExt(e, "timerIdMap", s);
        var u = t._innerTimer.setTimeout((function() {
          delete s[u], r && r.apply(o || e, arguments)
        }), o || e, a);
        return s[u] = u, u
      }
    }, n.bind_setInterval = function(e, r, n, i) {
      if (e && !e.destroyed && !e._hasDtored && t._innerTimer) {
        var o = arguments.length >= 4 ? n : null,
          a = arguments[arguments.length - 1],
          s = t.getExt(e, "timerIdMap") || {};
        t.setExt(e, "timerIdMap", s);
        var u = t._innerTimer.setInterval(r, o || e, a);
        return s[u] = u, u
      }
    }, n.bind_clearTimeout = function(e, r) {
      if (e && !e._hasDtored && t._innerTimer) {
        var n = t.getExt(e, "timerIdMap");
        n && n[r] && (t._innerTimer.clearTimeout(r), delete n[r])
      }
    }, n.bind_clearInterval = function(t, e) {
      this.bind_clearTimeout(t, e)
    }, n.bind_clearAllTimeoutOrInterval = function(e) {
      if (e && t._innerTimer) {
        var r = t.getExt(e, "timerIdMap");
        if (r)
          for (var n in r) t._innerTimer.clearTimeout(r[n]), delete r[n]
      }
    }, n
  }(t.FastEmitter);
  t.Timer = n, e(n.prototype, "mo.Timer"), t.timer = new n, t.timer_alive = new n, t._innerTimer = new n, t.setTimeout = function(e, r, n) {
    return t._innerTimer.setTimeout.apply(t._innerTimer, arguments)
  }, t.setInterval = function(e, r, n) {
    return t._innerTimer.setInterval.apply(t._innerTimer, arguments)
  }, t.clearTimeout = function(e) {
    return t._innerTimer.clearTimeout.apply(t._innerTimer, arguments)
  }, t.clearInterval = function(e) {
    return t._innerTimer.clearInterval.apply(t._innerTimer, arguments)
  }, t.clearTimerByCtx = function(e) {
    t._innerTimer.clearCtx(e)
  }, t.clearCtx_timer = function(e) {
    t._innerTimer.clearCtx(e)
  }, t.timer_alive.sleepWhenBackground = !0, t._innerTimer.start(), t.timer.start(), t.timer_alive.start()
}(u || (u = {})),
function(t) {
  var r = function() {
    function e() {}
    return e.parsePath = function(t, e) {
      if (!t) return null;
      var r = e || "",
        n = t.indexOf("://");
      n >= 0 ? (r = t.substring(0, n + 3), t = t.substring(n + 3)) : "/" == t[0] && (r = "/", t = t.substring(1));
      var i = t.indexOf("?");
      return i > 0 && (t = t.substring(0, i)), "/" == t[t.length - 1] && (t = t.substring(0, t.length - 1)), {
        rootKey: r,
        path: t,
        list: t.split("/")
      }
    }, e.resolve = function(t, e) {
      var r = this.parsePath(t);
      return r ? r.rootKey + r.path : null
    }, e.prototype.add = function(t) {
      if ("*" == t) return (this._map = this._map || {})[t] = {
        path: "*"
      }, "*";
      var r = e.parsePath(t, this.defaultRootKey);
      if (!r) return null;
      if (t.indexOf("*") >= 0) {
        var n = this._map = this._map || {},
          i = n[r.rootKey] = n[r.rootKey] || {};
        this._add(t, i, r.list, 0)
      }
      return r.rootKey + r.path
    }, e.prototype._add = function(t, e, r, n) {
      if (!(n >= r.length)) {
        var i = r[n],
          o = e.map = e.map || {},
          a = o[i] = o[i] || {};
        a.key = i, ++n == r.length && (a.path = t), this._add(t, e, r, n)
      }
    }, e.prototype.match = function(r) {
      var n = this._map;
      if (t.OBJ.isEmpty(n)) return null;
      var i = e.parsePath(r, this.defaultRootKey);
      if (!i) return null;
      var o = [];
      n["*"] && n["*"].path && o.push("*");
      var a = n[i.rootKey];
      return a && this._match(o, a, i.list, -1), o
    }, e.prototype._match = function(e, r, n, i) {
      if (r && !(i >= n.length)) {
        var o = n[i],
          a = !1; - 1 == i ? a = !0 : "*" == r.key ? (a = !0, r.path && e.push(r.path)) : r.key == o && (a = !0, r.path && i == n.length - 1 && e.push(r.path));
        var s = r.map;
        if (a && !t.OBJ.isEmpty(s) && ++i != n.length)
          for (var u = Object.keys(s).sort(), l = 0, f = u.length; l < f; l++) this._match(e, s[u[l]], n, i)
      }
    }, e.prototype.del = function(r) {
      var n = this._map;
      "*" == r && n && delete n["*"];
      var i = e.parsePath(r, this.defaultRootKey);
      if (!i) return null;
      if (!t.OBJ.isEmpty(n)) {
        var o = n[i.rootKey];
        o && this._del(o, i.list, 0)
      }
      return i.rootKey + i.path
    }, e.prototype._del = function(e, r, n) {
      var i = r[n];
      if (!(e.key != i || n >= r.length)) {
        if (n == r.length - 1) delete e.path;
        else {
          var o = e.map;
          if (o)
            for (var a in o) {
              var s = o[a];
              s && (this._del(o[a], r, n + 1), !s.path && t.OBJ.isEmpty(s.map) && delete o[a])
            }
        }
        t.OBJ.isEmpty(e.map) && delete e.map
      }
    }, e
  }();
  t.PathNodeMgr = r, e(r.prototype, "mo.PathNodeMgr")
}(u || (u = {})),
function(t) {
  var n, i;
  n = t.NET || (t.NET = {}), i = function(e) {
    function n(r) {
      var n = e.call(this) || this;
      r && (n.code = r.code);
      var i = "SOCKET." + n.mode + ".";
      return n._ht_create = i + "create", n._ht_initEvents = i + "initEvents", n._ht_connect = i + "connect", n._ht_close = i + "close", n._ht_write = i + "write", n._ht_ping = i + "ping", n.code = n.code || t.STR.genUk("__socketCode__", !0), n.$bindEvents(r), n.connectStatus = 0, n.autoConnectDuration = 1e4, n
    }
    return r(n, e), Object.defineProperty(n.prototype, "writable", {
      get: function() {
        var t = this.src;
        return !!t && t.writable
      },
      enumerable: !1,
      configurable: !0
    }), n.prototype.$bindEvents = function(e) {
      e && (this.src = e, e.code = this.code, t.handlerMgr.run(this._ht_initEvents, [this, e]))
    }, n.prototype._on_close = function(e, r) {
      var n = this;
      n.connectStatus = 0, n.autoReconnectEnabled && !n._connectIntervalId && (n._connectIntervalId = t.setInterval((function() {
        if (n.connectStatus >= 2) n._connectIntervalId && (t.clearInterval(n._connectIntervalId), n._connectIntervalId = null);
        else if (n.connectStatus >= 1) return;
        n.src = null, n.connect(n.url), n.connectStatus = 1
      }), n.autoConnectDuration)), n.emit("close", e, r)
    }, n.prototype._on_error = function(t) {
      this.emit("error", t)
    }, n.prototype._on_open = function() {
      this.isAlive = !0, this.connectStatus = 2, this._connectIntervalId && (t.clearInterval(this._connectIntervalId), this._connectIntervalId = null), this.emit("connect")
    }, n.prototype._on_message = function(t) {
      this.emit("message", t)
    }, n.prototype._on_ping = function(t) {
      this.emit("ping", t)
    }, n.prototype._on_pong = function(t) {
      this.isAlive = !0, this.emit("pong", t)
    }, n.prototype.write = function(e) {
      t.handlerMgr.run(this._ht_write, [this, this.src, e])
    }, n.prototype.send = function(t, e) {}, n.prototype.getIp = function() {
      if (!t.SYS.isNodeJs) return null;
      var e = this.src;
      if (this._ip) return this._ip;
      var r = e.handshake,
        n = e.ip;
      return n || t.OBJ.isEmpty(r) || (n = r.headers["x-forwarded-for"] || r.address || r.connection.remoteAddress), e.address && (n = n || e.address().address), t.STR.parseIp(n) || "127.0.0.1"
    }, n.prototype.connect = function(e) {
      if (this.url = e, this.connectStatus = 0, this._connectIntervalId && (t.clearInterval(this._connectIntervalId), this._connectIntervalId = null), !this.src) {
        var r = this.src = t.handlerMgr.run(this._ht_create, [this, e]);
        r && (r.code = this.code, "ws" == this.mode && (r.binaryType = "arraybuffer"))
      }
      this.src && t.handlerMgr.run(this._ht_connect, [this, this.src, e])
    }, n.prototype.ping = function() {
      this.src && t.handlerMgr.run(this._ht_ping, [this, this.src, ["", !1, !0]])
    }, n.prototype.close = function() {
      var e = this;
      e._connectIntervalId && (t.clearInterval(e._connectIntervalId), e._connectIntervalId = null), e.src ? t.handlerMgr.run(this._ht_close, [e, e.src]) : e.emit("close", 0, "no src")
    }, n
  }(t.FastEmitter), n.BaseSocket = i, e(i.prototype, "mo.NET.BaseSocket")
}(u || (u = {})),
function(t) {
  var n, i;
  i = function(e) {
    function n() {
      return null !== e && e.apply(this, arguments) || this
    }
    return r(n, e), n.prototype.ctor_b = function() {
      e.prototype.ctor_b.call(this), this.mode = "ws"
    }, n.prototype.setStrContentHandler = function(t) {
      this._strContentHandler = t
    }, n.prototype.sendStr = function(e) {
      try {
        this._strContentHandler && (e = this._strContentHandler(e)), this.write(e)
      } catch (r) {
        t.error("WebSocket#sendStr error:"), t.error(r), t.error(e)
      }
    }, n.prototype.send = function(t, e) {
      var r = null;
      if (0 != arguments.length) {
        r = (r = 1 == arguments.length ? t : "string" == typeof t ? {
          e: t,
          d: e
        } : t) || {}, this.proxy && (r.p = this.proxy);
        try {
          this.sendStr(JSON.stringify(r))
        } catch (t) {}
      }
    }, n
  }((n = t.NET || (t.NET = {})).BaseSocket), n.WebSocket = i, e(i.prototype, "mo.NET.WebSocket")
}(u || (u = {})),
function(t) {
  var e;
  (e = t.FS || (t.FS = {})).$api = new t.Api, e.stat = function(t, r) {
    e.$api.run("stat", {
      path: t
    }, r)
  }, e.access = function(t, r, n) {
    var i = n,
      o = null;
    if ("function" == typeof r ? i = r : o = r, !i) throw new Error("mo.FS.access requires a callback!");
    e.$api.run("stat", {
      path: t,
      mode: o
    }, n)
  }, e.exists = function(t, r) {
    e.$api.run("exists", {
      path: t
    }, r)
  }, e.rm = function(t, r) {
    e.$api.run("rm", {
      path: t
    }, r)
  }, e.move = function(t, r, n) {
    e.$api.run("rm", {
      path: t,
      dstPath: r
    }, n)
  }, e.rename = function(t, r, n) {
    e.$api.run("rename", {
      path: t,
      dstPath: r
    }, n)
  }, e.download = function(t, r) {
    e.$api.run("download", t, r)
  }
}(u || (u = {})),
function(t) {
  ! function(e) {
    t.LOG.initLogger(t.SYS, "mo.SYS");
    for (var r = ["__miniGame__", "wx"], n = 0, i = r.length; n < i; n++) {
      var o = r[n];
      if (t.SYS.miniGame) break;
      t.SYS.miniGame = window[o]
    }
    var a = t.boolGetterMgr;
    a.register(t.BOOL_TYPE.SYS_isNative, (function() {
      return "native" == e.runtimeType
    })), a.register(t.BOOL_TYPE.SYS_isBrowser, (function() {
      return "browser" == e.runtimeType
    })), a.register(t.BOOL_TYPE.SYS_isWebView, (function() {
      return "webview" == e.runtimeType
    })), a.register(t.BOOL_TYPE.SYS_isMiniGame, (function() {
      return "minigame" == e.runtimeType
    })), a.register(t.BOOL_TYPE.SYS_isMiniProgram, (function() {
      return "miniprogram" == e.runtimeType
    })), a.register(t.BOOL_TYPE.SYS_isNodeJs, (function() {
      return "nodejs" == e.runtimeType
    })), a.register(t.BOOL_TYPE.SYS_isIOS, (function() {
      return "iOS" == e.os
    })), t.numGetterMgr.register(t.NUM_TYPE.SYS_osType, (function() {
      var t = e.os;
      return "iOS" == t ? 1 : "Android" == t ? 2 : "Windows" == t ? 4 : "OS X" == t ? 5 : 0
    })), e.is = function(e) {
      return t.boolGetterMgr.is(e)
    }
  }(t.SYS || (t.SYS = {}))
}(u || (u = {})),
function(t) {
  for (var e in t.BOOL_TYPE) t.bindGetter(t.BOOL_TYPE[e], (function() {
    return t.boolGetterMgr.is(this.exp)
  }));
  for (var e in t.STR_TYPE) t.bindGetter(t.STR_TYPE[e], (function() {
    return t.strGetterMgr.str(this.exp)
  }));
  for (var e in t.NUM_TYPE) t.bindGetter(t.NUM_TYPE[e], (function() {
    return t.numGetterMgr.num(this.exp)
  }));
  for (var e in t.OBJ_TYPE) t.bindGetter(t.OBJ_TYPE[e], (function() {
    return t.objGetterMgr.get(this.exp)
  }))
}(u || (u = {})),
function(n) {
  var i = function(e) {
    function i() {
      return null !== e && e.apply(this, arguments) || this
    }
    return r(i, e), i.prototype.ctor_b = function() {
      e.prototype.ctor_b.call(this), this.cacheData = {}, this._defaultMap = {}
    }, i.prototype.setDefault = function(t, e) {
      this._defaultMap[t] = e
    }, i.prototype._getK = function(t) {
      var e = this.pre,
        r = this.$inner_pre;
      return e && (t = e + "_" + t), r && (t = r + "|" + t), n.MD5.encode(t)
    }, i.prototype._getVFromSrc = function(t, e) {
      this.adapter.getItem(t, (function(t, r) {
        null != r && "" != r && "null" != r || (r = null);
        try {
          null != r && (r = n.CRYPTO.deCharCode(r + ""))
        } catch (t) {}
        try {
          r = JSON.parse(r)
        } catch (t) {
          return e(null, r)
        }
        null != r && (r = r.v), e(null, r)
      }))
    }, i.prototype._getV = function(t, e) {
      var r = this.cacheData,
        n = r[t],
        i = this.cacheEnabled;
      if (void 0 !== n) return e(null, n);
      this._getVFromSrc(t, (function(n, o) {
        !n && i && (r[t] = o), e(n, o)
      }))
    }, i.prototype._get = function(t, e) {
      var r = this;
      this._getV(this._getK(t), (function(n, i) {
        n || null != i || (i = r._defaultMap[t]), e(n, i)
      }))
    }, i.prototype._setVToSrc = function(t, e, r) {
      var i = n.CRYPTO.enCharCode(JSON.stringify({
        v: e
      }));
      this.adapter.setItem(t, i, r)
    }, i.prototype._setV = function(e, r, i) {
      var o = this,
        a = o.cacheEnabled,
        s = !0;
      n.CHAIN.then((function(n, i) {
        if (a) return i();
        o._getV(e, (function(e, n) {
          null != r && "object" == t(r) || n != r || (s = !1), i()
        }))
      })).then((function(t, n) {
        if (!s) return n();
        o._setVToSrc(e, r, (function(t) {
          !t && a && (o.cacheData[e] = r), n(t)
        }))
      })).end(i)
    }, i.prototype._set = function(t, e, r) {
      this._setV(this._getK(t), e, r)
    }, i.prototype._rm = function(t, e) {
      var r = this,
        n = this._getK(t);
      this.adapter.removeItem(n, (function(n) {
        n || delete r.cacheData[t], e(n)
      }))
    }, i
  }(n.Emitter);
  n.BaseStorage = i, e(i.prototype, "mo.BaseStorage");
  var o = function(t) {
    function e() {
      return null !== t && t.apply(this, arguments) || this
    }
    return r(e, t), e.prototype.ctor_b = function() {
      t.prototype.ctor_b.call(this), this.adapter = {
        getItem: function(t, e) {
          var r = null;
          try {
            r = n.SYS.localStorage.getItem(t)
          } catch (t) {
            return e(t)
          }
          e(null, r)
        },
        setItem: function(t, e, r) {
          try {
            n.SYS.localStorage.setItem(t, e)
          } catch (t) {
            return r(t)
          }
          r()
        },
        removeItem: function(t, e) {
          try {
            n.SYS.localStorage.removeItem(t)
          } catch (t) {
            return e(t)
          }
          e()
        }
      }
    }, e.prototype.set = function(t, e) {
      this._set(t, e, (function(t) {
        if (t) throw t
      }))
    }, e.prototype.setMap = function(t) {
      var e = this;
      n.CHAIN.begin(t).limit(5, (function(t, r, n) {
        e._set(r, t, n)
      })).end((function(t) {
        throw t
      }))
    }, e.prototype.getMap = function(t) {
      for (var e = {}, r = function(r) {
          var i = t[r];
          n._get(i, (function(t, r) {
            if (t) throw t;
            e[i] = r
          }))
        }, n = this, i = 0; i < t.length; i++) r(i);
      return e
    }, e.prototype.get = function(t) {
      var e = void 0;
      return this._get(t, (function(t, r) {
        if (t) throw t;
        e = r
      })), e
    }, e.prototype.rm = function(t) {
      this._rm(t, (function(t) {
        if (t) throw t
      }))
    }, e.prototype.rmKeys = function(t) {
      var e = this;
      n.CHAIN.begin(t).limit(5, (function(t, r, n) {
        e._rm(t, n)
      })).end((function(t) {
        throw t
      }))
    }, e
  }(i);
  n.Storage = o, e(o.prototype, "mo.Storage");
  var a = function(t) {
    function e() {
      return null !== t && t.apply(this, arguments) || this
    }
    return r(e, t), e.prototype.ctor_b = function() {
      t.prototype.ctor_b.call(this), this.adapter = {
        getItem: function(t, e) {
          n.SYS.asyncLocalStorage.getItem(t, e)
        },
        setItem: function(t, e, r) {
          n.SYS.asyncLocalStorage.setItem(t, e, r)
        },
        removeItem: function(t, e) {
          n.SYS.asyncLocalStorage.removeItem(t, e)
        }
      }
    }, e.prototype.set = function(t, e, r) {
      this._set(t, e, r)
    }, e.prototype.setMap = function(t, e) {
      var r = this;
      n.CHAIN.begin(t).limit(5, (function(t, e, n) {
        r._set(e, t, n)
      })).end(e)
    }, e.prototype.getMap = function(t, e) {
      var r = this,
        i = {};
      n.CHAIN.begin(t).limit(5, (function(t, e, n) {
        r._get(t, (function(e, r) {
          if (e) return n(e);
          i[t] = r, n()
        }))
      })).end((function(t) {
        e(t, i)
      }))
    }, e.prototype.get = function(t, e) {
      this._get(t, e)
    }, e.prototype.rm = function(t, e) {
      this._rm(t, e)
    }, e.prototype.rmKeys = function(t, e) {
      var r = this;
      n.CHAIN.begin(t).limit(5, (function(t, e, n) {
        r._rm(t, n)
      })).end(e)
    }, e
  }(i);
  n.AsyncStorage = a, e(a.prototype, "mo.AsyncStorage"), n.gwStorage = new o, n.gsStorage = new o, n.objGetterMgr.register(n.OBJ_TYPE.SYS_asyncLocalStorage, (function() {
    return {
      getItem: function(t, e) {
        e(null, n.SYS.localStorage.getItem(t))
      },
      setItem: function(t, e, r) {
        n.SYS.localStorage.setItem(t, e), r()
      },
      removeItem: function(t, e) {
        n.SYS.localStorage.removeItem(t), e()
      }
    }
  }))
}(u || (u = {})),
function(t) {
  var n = function(e) {
    function n() {
      return null !== e && e.apply(this, arguments) || this
    }
    return r(n, e), n.prototype.ctor_b = function() {
      e.prototype.ctor_b.call(this), this._cbInfoMap = {}, this._requestHandlerMap = {}, this._type2eventSenderMap = {}, this._increaseId = 0, this.timeout = 3e5, this.name = this.__className, this._noTimeoutMap = {}, this._timeoutMap = {}
    }, n.prototype.dtor_b = function() {
      e.prototype.dtor_b.call(this);
      var r = this._cbInfoMap;
      for (var n in t.clearInterval(this._intervalId), this._increaseId = null, this._cbInfoMap = {}, this._cbInfoMap = {}, this._requestHandlerMap = {}, this._type2eventSenderMap = {}, r) {
        var i = r[n];
        i && i.cb && i.cb.call(i.ctx, {
          code: -1e4,
          msg: "MsgBridge [" + this.name + "] has destroyed!"
        }, {})
      }
    }, n.prototype.onInitEvents = function(t) {
      this.destroyed || (this._onInitEvents = t)
    }, n.prototype._initEvents = function() {
      this._onInitEvents && (this.destroyed || this._eventsInited || (this._eventsInited = !0, this._onInitEvents()))
    }, n.prototype.receive = function(e, r) {
      var n = this;
      if (!this.destroyed) {
        var i = e;
        if ("string" == typeof e) try {
          i = JSON.parse(e)
        } catch (t) {
          return void console.error("Received content is not a json: " + e)
        }
        t.log("MsgBridge [" + this.name + "] receive:"), t.log(i);
        var o = i.type,
          a = i.uk,
          s = i.event,
          u = i.data || {},
          l = i.err,
          f = this._cbInfoMap;
        if ("request" != o)
          if (a) {
            var c = f[a];
            delete f[a], c && c.cb ? c.cb.call(c.ctx, l, u) : l && (t.error("MsgBridge [" + this.name + "] receive an error:"), console.error(l))
          } else if ("response" == o);
        else {
          if (l) return t.error("MsgBridge [" + this.name + "] receive an error:"), void console.error(l);
          s && this.emit(s, u || {})
        } else {
          if (l) return;
          var p = this._requestHandlerMap,
            h = p[s] || p["*"];
          if (h) t.runFunc(h, [s, {
            uk: a,
            event: s,
            data: u
          }], (function(t, e) {
            var i = {
              type: "response",
              uk: a,
              data: e
            };
            t && (i.err = t), n._send("response", s, i, r)
          }));
          else {
            var d = "MsgBridge [" + this.name + "] can not found requestHandler for event [" + s + "]",
              g = {
                type: "response",
                uk: a,
                data: {},
                err: {
                  code: -10003,
                  msg: d
                }
              };
            t.error(d), n._send("response", s, g, r)
          }
        }
      }
    }, n.prototype.onRequest = function(t, e) {
      this.destroyed || (this._requestHandlerMap[t] = e)
    }, n.prototype.registerSender = function(t, e, r) {
      if (!this.destroyed)
        for (var n = this._type2eventSenderMap, i = t.split("|"), o = 0; o < i.length; o++) {
          var a = i[o];
          a && ((n[a] = n[a] || {})[e] = r)
        }
    }, n.prototype._getSender = function(t, e) {
      var r, n = this._type2eventSenderMap,
        i = n[t],
        o = n["*"];
      return i && (r = i[e] || i["*"]) || o && (r = o[e] || o["*"]), r
    }, n.prototype._send = function(e, r, n, i) {
      t.log(this.name + " send event [" + r + "] for type [" + e + "] :");
      try {
        t.log(n)
      } catch (t) {}
      var o = this._getSender(e, r);
      o ? o(e, r, n, i) : t.error(this.name + "  can not find sender of event [" + r + "] for type [" + e + "]!")
    }, n.prototype._checkBeforeRequest = function(t, e) {
      return null
    }, n.prototype.request = function(e, r, n, i) {
      var o = this.destroyed ? {
        code: -1e4,
        msg: "MsgBridge [" + this.name + "] has destroyed!"
      } : null;
      if (o || (o = this._checkBeforeRequest(e, r)), null == o) {
        r = r || {}, this._increaseId++, this._increaseId >= 1e10 && (this._increaseId = 1);
        var a = r.$$timeout || this._timeoutMap[e] || this.timeout,
          s = !!r.$$noTimeout || !!this._noTimeoutMap[e],
          u = Date.now(),
          l = e + "|" + u + "|" + Math.random() + "|" + this._increaseId;
        delete r.$$timeout, delete r.$$noTimeout, n && (this._cbInfoMap[l] = {
          cb: n,
          ctx: i,
          ms: u,
          timeout: a,
          noTimeout: s
        }, this.destroyed || this._intervalId || (this._intervalId = t.setInterval(this._checkTimeout, this, 100))), this._eventsInited || this._initEvents(), this._send("request", e, {
          type: "request",
          uk: l,
          data: r,
          event: e
        })
      } else n ? n.call(i, o) : console.error(o)
    }, n.prototype.setNoTimeout = function(t) {
      this._noTimeoutMap[t] = !0
    }, n.prototype.setTimeout = function(t, e) {
      this._timeoutMap[t] = e
    }, n.prototype.notify = function(t, e) {
      this.destroyed || (e = e || {}, this._send("notify", t, {
        data: e,
        event: t
      }))
    }, n.prototype._checkTimeout = function() {
      var e, r = this._cbInfoMap,
        n = Date.now();
      for (var i in r) {
        var o = r[i];
        o ? !o.noTimeout && n - o.ms >= o.timeout && (delete r[i], (e = e || []).push(o)) : delete r[i]
      }
      if (e)
        for (var a = 0; a < e.length; a++) {
          var s = e[a],
            u = {
              code: -10001,
              msg: "timeout:<" + s.timeout + ">"
            };
          s.cb.call(s.ctx, u, {})
        }
      t.OBJ.isEmpty(r) && (t.clearInterval(this._intervalId), this._intervalId = null)
    }, n.prototype.on = function(t, r, n) {
      return e.prototype.on.call(this, t, r, n), this._eventsInited || this._initEvents(), this
    }, n.prototype.once = function(t, r, n) {
      return e.prototype.once.call(this, t, r, n), this._eventsInited || this._initEvents(), this
    }, n.prototype.single = function(t, r, n) {
      return e.prototype.single.call(this, t, r, n), this._eventsInited || this._initEvents(), this
    }, n
  }(t.Emitter);
  t.MsgBridge = n, e(n.prototype, "mo.MsgBridge")
}(u || (u = {})),
function(t) {
  var n = function(e) {
    function n() {
      return null !== e && e.apply(this, arguments) || this
    }
    return r(n, e), n.prototype.ctor_b = function() {
      e.prototype.ctor_b.call(this), this._canceller = new t.Canceller, this._cbInfoList = []
    }, n.prototype.addCb = function(t, e) {
      this.done || this.canceled || this.destroyed || !t || this._cbInfoList.push([t, e])
    }, n.prototype.setHandler = function(t, e) {
      this.running || this.done || this.canceled || this.destroyed || (this._handler = t, this._handlerCtx = e)
    }, n.prototype.run = function() {
      var t = this;
      this.running || this.done || this.canceled || this.destroyed || (this.running = !0, this._handler.call(this._handlerCtx, this._canceller, this.arg, (function(e, r) {
        t.done || (t.running = !1, t.done = !0, t._doDone(e, r))
      })))
    }, n.prototype._doDone = function(t, e) {
      if (!this.destroyed) {
        var r = this.mgr;
        r && r.$done(this), this._runCbList(t, e), this.destroy(), r && r.check()
      }
    }, n.prototype._runCbList = function(e, r) {
      if (!this._cbListHandled) {
        this._cbListHandled = !0, this._canceller.yes && (e = "task canceled", r = null);
        for (var n = this._cbInfoList, i = 0; i < n.length; i++) {
          var o = n[i];
          try {
            o[0].call(o[1], e, r)
          } catch (e) {
            t.error(e)
          }
        }
        n.length = 0
      }
    }, n.prototype.cancel = function() {
      if (this.canceled || this.done || this.destroyed) return !1;
      this._canceller.run(), this._doDone(null, null)
    }, n.prototype.dtor_b = function() {
      e.prototype.dtor_b.call(this), this._handler = this._handlerCtx = null, this._canceller.destroy(), this.mgr = null
    }, n
  }(t.Class);
  t.Task = n, e(n.prototype, "mo.Task")
}(u || (u = {})),
function(t) {
  var n = function(e) {
    function n() {
      return null !== e && e.apply(this, arguments) || this
    }
    return r(n, e), n.prototype.ctor_b = function() {
      e.prototype.ctor_b.call(this), this._waitingList = [], this._runningList = [], this._map = {}, this.limit = 0
    }, n.prototype.check = function() {
      var t = this._waitingList,
        e = this._runningList,
        r = t.length,
        n = this.limit;
      if (r && !(n > 0 && e.length >= n)) {
        var i = t.shift(),
          o = this._map[i];
        o && i && (e.push(i), o.run()), this.check()
      }
    }, n.prototype.exists = function(t) {
      return !!this._map[t]
    }, n.prototype.add = function(e, r, n, i, o, a, s) {
      e = e || t.STR.genUk("task-" + this.hashCode);
      var u = this._map;
      if (u[e]) return u[e].addCb(a), void(null != s && s(null, {
        status: 0,
        id: e
      }));
      if (r)
        for (var l in u) {
          var f = u[l];
          if (f.same == r) return f.addCb(a), void(null != s && s(null, {
            status: 2,
            id: f.id
          }))
        }
      var c = new t.Task;
      c.mgr = this, c.id = e, c.same = r, c.arg = n, c.addCb(a), c.setHandler(i, o), u[e] = c, this._waitingList.push(e), null != s && s(null, {
        status: 1,
        id: e
      }), this.check()
    }, n.prototype.cancel = function(t) {
      var e = this._map[t];
      return !!e && e.cancel()
    }, n.prototype.$done = function(t) {
      if (t.mgr == this) {
        var e = this._runningList,
          r = this._map,
          n = e.indexOf(t.id);
        n < 0 || (e.splice(n, 1), delete r[t.id])
      }
    }, n.prototype.getTask = function(t) {
      return this._map[t]
    }, n
  }(t.Class);
  t.TaskMgr = n, e(n.prototype, "mo.TaskMgr")
}(u || (u = {})),
function(t) {
  var n = function(t) {
    function e() {
      return null !== t && t.apply(this, arguments) || this
    }
    return r(e, t), e.prototype.ctor_b = function() {
      t.prototype.ctor_b.call(this), this._infoMap = {}
    }, e.prototype.isDone = function(t) {
      var e = this._infoMap[t];
      return !(!e || !e.done)
    }, e.prototype.isDoing = function(t) {
      var e = this._infoMap[t];
      return !(!e || !e.doing)
    }, e.prototype.run = function(t, e, r, n, i) {
      var o = this._infoMap,
        a = o[t] = o[t] || {};
      if (a.done) return n.call(i);
      (a.cbInfoList = a.cbInfoList || []).push([n, i]), a.doing || (a.doing = !0, r(e, function(t) {
        var e = this.info,
          r = e.cbInfoList;
        e.done = !t, delete e.doing, delete e.cbInfoList;
        for (var n = 0; n < r.length; n++) {
          var i = r[n],
            o = i[0],
            a = i[1];
          o && o.call(a, t)
        }
      }.bind({
        info: a
      })))
    }, e.prototype.reset = function(t) {
      delete this._infoMap[t]
    }, e.prototype.resetAll = function() {
      this._infoMap = {}
    }, e
  }(t.Emitter);
  t.SingleRunner = n, e(n.prototype, "mo.SingleRunner")
}(u || (u = {})),
function(t) {
  t.isNetConnected = !0, t.chgNetStatus = function(e, r) {
    t.isNetConnected = e;
    var n = t.JH.getCtrl("default_netStatus");
    e ? (t.warn("网络恢复！【type: %s】", r), n && n.show()) : (t.warn("网络断开！【type: %s】", r), n && n.reset()), t.emitter.emit("ON_NET_CHANGED", e, r)
  }
}(u || (u = {})),
function(t) {
  var n = function(t) {
    function e() {
      return null !== t && t.apply(this, arguments) || this
    }
    return r(e, t), e.prototype.register = function(t, e) {
      (this._uiMap = this._uiMap || {})[t] = e
    }, e.prototype.hasRegistered = function(t) {
      return this._uiMap && !!this._uiMap[t]
    }, e.prototype.show = function(t, e, r) {
      e = e || {};
      var n = (this._uiMap = this._uiMap || {})[t];
      if (!n) throw new Error("请先注册type为[" + t + "]的IViewObj");
      var i = n;
      return "function" == typeof n ? i = n(e) : i.show(e), r && r(i, e), i
    }, e
  }(t.Emitter);
  t.ViewMgr = n, e(n.prototype, "mo.ViewMgr")
}(u || (u = {})),
function(t) {
  var n = function() {
    function t() {}
    return t.prototype.show = function(t, e, r) {
      this.dataCtrl = t, this.action = e;
      var n = this._curDataCtrl;
      n && n != t && n.off("ON_DATA", this._onRefresh, this), this._curDataCtrl = t, t.on("ON_DATA", this._onRefresh, this), this._prepared || (this._prepared = !0, this._onPrepare()), this._show(r), this._onRefresh()
    }, t.prototype.destroy = function() {
      var t = this._curDataCtrl;
      t && t.off("ON_DATA", this._onRefresh, this), this._curDataCtrl = null, this._onDestroy()
    }, t
  }();
  t.ViewImplCtrl = n, e(n.prototype, "mo.ViewImplCtrl");
  var i = function(e) {
    function n() {
      return null !== e && e.apply(this, arguments) || this
    }
    return r(n, e), n.prototype.ctor_b = function() {
      e.prototype.ctor_b.call(this), this.dataCtrl = new t.Emitter
    }, n.prototype.dtor_b = function() {
      e.prototype.dtor_b.call(this), this.dataCtrl.destroy();
      var t = this._impl;
      t && t.destroy && t.destroy(), this._impl = null
    }, n.prototype.setActionGenerator = function(t, e) {
      this._actionGenerator = t, this._actionGeneratorCtx = e
    }, n.prototype._initFieldGetters = function() {
      if (!this._fieldGettersInited) {
        this._fieldGettersInited = !0;
        for (var e = this.dataCtrl, r = this.fields || [], n = 0; n < r.length; n++) {
          var i = r[n];
          i && t.__define(e, i, function() {
            return t.OBJ.getValue(e.$$data, this.field)
          }.bind({
            field: i
          }))
        }
      }
    }, n.prototype.show = function(e, r, n) {
      var i = this;
      if (this._shown) return n({
        originCode: 1,
        originType: "ViewProxy"
      });
      this._shown = !0, this._initFieldGetters(), this.dataCtrl.setData(e);
      var o = this._impl = this.$mgr.genImpl(this.type),
        a = this._actionGenerator,
        s = (a ? a.call(this._actionGeneratorCtx, this, r) : null) || {};
      s.close || (s.close = function(t) {
        i.close(t)
      }), o.show(this.dataCtrl, s, n || function(e) {
        e && t.error(e)
      })
    }, n.prototype.close = function(e) {
      this._impl && this._impl.close(e || function(e) {
        e && t.error(e)
      }), this.destroy()
    }, n
  }(t.Class);
  t.ViewProxy = i, e(i.prototype, "mo.ViewProxy");
  var o = function(t) {
    function e() {
      return null !== t && t.apply(this, arguments) || this
    }
    return r(e, t), e.prototype.ctor_b = function() {
      t.prototype.ctor_b.call(this), this._implGeneratorMap = {}
    }, e.prototype.genProxy = function(t) {
      var e = new t;
      return e.$mgr = this, e
    }, e.prototype.setImplGenerator = function(t, e) {
      this._implGeneratorMap[t] = e
    }, e.prototype.genImpl = function(t) {
      var e = this._implGeneratorMap[t];
      if (!e) throw Error("Please set implGenerator for [" + t + "]!");
      return e()
    }, e
  }(t.Emitter);
  t.ViewProxyMgr = o, e(o.prototype, "mo.ViewProxyMgr")
}(u || (u = {})),
function(t) {
  var n, i;
  n = t.SYS || (t.SYS = {}), i = function(t) {
    function e() {
      return null !== t && t.apply(this, arguments) || this
    }
    return r(e, t), e.prototype._checkBeforeRequest = function(t, e) {
      if (!n.isNative) return {
        code: -1e4,
        msg: "native.request can only effect when it is native!"
      }
    }, e
  }(t.MsgBridge), n.Native = i, e(i.prototype, "mo.SYS.Native"), n.native = new i, n.abNative = new i, n.onN2J = function(t) {
    n.native.receive(t)
  }
}(u || (u = {})),
function(t) {
  var n, i;
  n = t.SYS || (t.SYS = {}), i = function(t) {
    function e() {
      return null !== t && t.apply(this, arguments) || this
    }
    return r(e, t), e.prototype.ctor_b = function() {
      t.prototype.ctor_b.call(this);
      for (var e = this._openedMapByDefault = {}, r = ["doJsReady", "openUrl", "setClipboard", "closeLoading", "reloadGame", "exitGame", "showLoadingMsg", "runProgress", "openDebug", "closeDebug", "tagModule", "tagLayerList"], n = 0; n < r.length; n++) e[r[n]] = !0
    }, e.prototype._runDefault = function(e, r, i) {
      if (n.isNative) {
        if (n.isMOMA) {
          var o = window.moma;
          return o.isEnabled && o.isEnabled(e) ? o.run(e, r, i) : i()
        }
        var a = window.CCB;
        if (a && a.entryInfo && a.entryInfo.isDev && "closeLoading" != e) return i();
        n.native.request(e, r, i)
      } else this._openedMapByDefault[e] ? i() : t.prototype._runDefault.call(this, e, r, i)
    }, e.prototype._hasDefault = function(t) {
      return !!this._openedMapByDefault[t]
    }, e
  }(t.Api), n.SysApi = i, e(i.prototype, "mo.SYS.SysApi"), n.api = new i
}(u || (u = {})),
function(t) {
  ! function(e) {
    var r = null;

    function n(t) {
      var e = window.__logBakFuncMap = window.__logBakFuncMap || {};
      e[t] && (console[t] = e[t])
    }
    t.boolGetterMgr.register(t.BOOL_TYPE.SYS_isMOMA, (function() {
      return r
    })), e.api.registerHas("openUrl", {
      check: function() {
        return !e.isMiniGame
      }
    }), e.api.register("openUrl", {
      browser: function(t, e, r) {
        try {
          var n = e.url;
          "undefined" != typeof window && (window.open ? window.open(n) : window.location && (window.location.href = n)), r()
        } catch (t) {
          r(t)
        }
      }
    }), e.api.registerHas("setClipboard", {
      check: function() {
        return t.AB.mgr.has("basic", "setClipboardData")
      }
    }), e.api.register("setClipboard", {
      default: function(e, r, n) {
        var i = t.AB.mgr.getPlugin("basic");
        if (!i) return n("Ability can not use!");
        i.run(null, "setClipboardData", {
          data: null == r.data ? r.content : r.data
        }, n)
      }
    }), e.native.setTimeout("closeLoading", 1e3), e.api.register("closeLoading", {
      before: function(t, r, n) {
        try {
          var i = window.CCB;
          i && i.closeLoading && i.closeLoading();
          var o = window.LD;
          o && o.stop && o.stop()
        } catch (t) {
          e.error(t)
        }
        try {
          if (e.isBrowser && document && document.getElementsByTagName)
            for (var a = document.getElementsByTagName("canvas"), s = 0, u = a.length; s < u; s++) a[s].style.backgroundColor = "black"
        } catch (t) {
          e.error(t)
        }
        n()
      }
    }), e.api.registerFilter("closeLoading", (function(e, r, n, i, o) {
      t.emitter.emit("closeLoading"), t.emitter.emit("ON_CLOSE_LOADING"), o(n, i)
    })), e.api.register("reloadGame", {
      default: function(e, r, n) {
        return t.AB.mgr.getPlugin("basic").run(null, "reloadApp", r, n)
      }
    }), e.api.register("exitGame", {
      default: function(e, r, n) {
        return t.AB.mgr.getPlugin("basic").run(null, "exitApp", r, n)
      }
    }), e.api.register("showLoadingMsg", {
      before: function(r, n, i) {
        try {
          var o = window.LD;
          o && o.showLoadingMsg && o.showLoadingMsg(n)
        } catch (t) {
          e.error(t)
        }
        t.emitter.emit(r, n), i()
      },
      default: function(t, e, r) {
        r()
      },
      native: function(r, n, i) {
        delete t.OBJ.merge({}, n).sdk, e.native.request(r, n, i)
      }
    }), e.api.register("runProgress", {
      before: function(t, r, n) {
        try {
          var i = window.LD;
          i && i.runProgress && i.runProgress(r)
        } catch (t) {
          e.error(t)
        }
        n()
      },
      mini_game: function(e, r, n) {
        t.emitter.emit(e, r), n()
      }
    }), e.appInfo = {}, e.native.setTimeout("doJsReady", 3e3), e.api.setMode("doJsReady", 1), e.api.register("doJsReady", {
      before: function(t, r, i) {
        try {
          var o = window.LD;
          o && o.doJsReady && o.doJsReady()
        } catch (t) {
          e.error(t)
        }
        try {
          e.isNative || (n("debug"), n("log"), n("info"), n("warn"), n("error")), i(null, {})
        } catch (t) {
          console.error(t), i(null, {})
        }
      },
      webview: function(t, e, r) {
        var n = window.moma;
        if (n && n.doJsReady) return n.doJsReady(r);
        r()
      }
    }), e.api.registerFilter("doJsReady", (function(n, i, o, a, s) {
      for (var u in o && console.error(o), a = a || {}) e.appInfo[u] = a[u];
      var l = window.modosdk;
      l && (l.__appInfo = a);
      var f = t.AB,
        c = a.ab,
        p = f && f.mgr;
      if (c && p && (c.bootResult && p._initBootResult && p._initBootResult(null, c.bootResult), c.bootPluginResult && p._initBootPluginResult && p._initBootPluginResult(null, c.bootPluginResult)), r = !1, a.isMOMA) {
        var h = window.moma;
        r = !!h, h && h.$handleDoJsReadyResult && h.$handleDoJsReadyResult(o, a)
      }
      o || t.emitter.emit("$handleCdnList"), s()
    })), e.abNative.on("restart", (function() {
      e.api.run("reloadGame", {}, (function(t) {
        t && e.error(t)
      }))
    }))
  }(t.SYS || (t.SYS = {}))
}(u || (u = {})),
function(t) {
  var e;
  e = t.NT || (t.NT = {}), t.__define(t.NT, "canUse", (function() {
    return t.SYS.isNative
  }), (function(t) {})), t.__define(t.NT, "releaseDate", (function() {
    return t.SYS.appInfo.releaseDate
  })), e.EVENT_LOG = "LOG", e.call = function(e, r, n, i) {
    t.SYS.native.request(e, r, n, i)
  }, e.on = function(e, r, n) {
    t.SYS.native.on(e, r, n)
  }, e.once = function(e, r, n) {
    t.SYS.native.once(e, r, n)
  }, e.un = function(e, r, n) {
    t.SYS.native.off(e, r, n)
  }, e.unOnce = function(e, r, n) {
    t.SYS.native.off(e, r, n)
  }
}(u || (u = {})),
function(t) {
  var r = function() {
    function t() {}
    return t.prototype.get = function(t, e) {
      return {
        moduleName: this.moduleName,
        code: t,
        arg: e
      }
    }, t
  }();
  t.NTMsgMgr = r, e(r.prototype, "mo.NTMsgMgr"), t.ntMsgMgr_common = new r
}(u || (u = {})),
function(t) {
  ! function(n) {
    t.LOG.initLogger(t.AB, "mo.AB"), t.LOG.setLvl("mo.AB", 3);
    var i = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return r(e, t), e.prototype.setConfig = function(t) {
        this.config = t
      }, e.prototype.setSwitch = function(t) {
        this.$switch = t
      }, e.prototype.has = function(t) {
        return this._checkHas(null, t)
      }, e.prototype.isOpened = function(t) {
        return this._checkOpened(null, t)
      }, e.prototype.isEnabled = function(t) {
        return this.has(t) && this.isOpened(t)
      }, e.prototype.isAdapterHas = function(t, e) {
        return this._checkHas(t, e)
      }, e.prototype.isAdapterOpened = function(t, e) {
        return this._checkOpened(t, e)
      }, e.prototype.isAdapterEnabled = function(t, e) {
        return this.isAdapterHas(t, e) && this.isAdapterOpened(t, e)
      }, e.prototype._checkOpened = function(t, e) {
        var r = this.$switch;
        if (!r) return !0;
        var n = r.adapters;
        if (n) {
          if (!n.length) return !1;
          if (t && n.indexOf(t) < 0) return !1
        }
        var i = r.apiAdaptersMap,
          o = i ? i[e] : null;
        if (!o) return !0;
        if (!o.length) return !1;
        for (var a = 0; a < o.length; a++) {
          var s = o[a];
          if ((!t || t == s) && (!n || n.indexOf(s) >= 0)) return !0
        }
        return !1
      }, e.prototype._checkHas = function(t, e) {
        if (!this.installed) return !1;
        var r = this.adapterMap,
          n = this.apiMap,
          i = n ? n[e] : null;
        if (!i || i.count <= 0) return !1;
        if (t) {
          if (!r || !r[t]) return !1;
          if (i.disabledList) return i.disabledList.indexOf(t) < 0
        }
        return !0
      }, e.prototype.run = function(t, e, r, n) {
        if (t) {
          if (!this.isAdapterEnabled(t, e)) return n("There is no adapter in plugin " + this.name + " for api [" + e + "]!")
        } else {
          var i = this.$switch;
          if (i) {
            var o = i.adapters;
            if (o && !o.length) return n("There is no adapter in plugin " + this.name + "!");
            var a = (p = i.apiAdaptersMap) ? p[e] : null;
            if (a && !a.length) return n("There is no adapter in plugin " + this.name + " for api [" + e + "]!");
            if (a = a || i.adapters) {
              if (!a.length) return n("There is no api [" + e + "] in plugin " + this.name + "!");
              for (var s = 0; s < a.length; s++) {
                var u = a[s];
                if (this.isAdapterHas(u, e)) {
                  t = u;
                  break
                }
              }
            }
          } else if (this.isAdapterHas("default", e)) t = "default";
          else {
            var l = this.adapterMap,
              f = this.apiMap,
              c = f ? f[e] : null,
              p = c ? c.disabledList : null;
            if (l)
              for (var h in l)
                if (!p || !p.length || p.indexOf(h) < 0) {
                  t = h;
                  break
                }
          }
        }
        if (!t) return n("Cannot find any adapter!");
        r = r || {};
        var d = {
          plugin: this.name,
          adapter: t,
          api: e,
          opt: r
        };
        this.mgr.checkNoTimeout(this.name, e) && (d.$$noTimeout = !0), this.mgr.request("run", d, n)
      }, e
    }(t.Emitter);
    n.Plugin = i, e(i.prototype, "mo.AB.Plugin");
    var o = function(e) {
      function n() {
        return null !== e && e.apply(this, arguments) || this
      }
      return r(n, e), n.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._pluginMap = {}, this._noTimeoutMap = {};
        var r = this,
          n = this.wrapEmitter(t.SYS.native),
          i = this.msgBridgeApi = new t.Api;
        n.on("onPluginEvent", this._onPluginEvent), i.registerHas("*", (function() {
          return !0
        })), i.register("request", {
          default: function(e, r, n) {
            n(t.handlerMgr.run("mo.AB.WEB.request", [r.api, r.opt, n]))
          },
          native: function(e, r, n) {
            t.SYS.abNative.request(r.api, r.opt, n)
          }
        }), t.SYS.abNative.on("$notify", (function(t) {
          var e = t.plugin,
            n = t.event,
            i = t.data,
            o = r.getPlugin(e, !0);
          o && o.emit(n, i), r.emit(e + "." + n, i)
        }))
      }, n.prototype.setNoTimeout = function(t, e, r) {
        t && e && (this._noTimeoutMap[t + "." + e] = !!r)
      }, n.prototype.checkNoTimeout = function(t, e) {
        return !!this._noTimeoutMap[t + "." + e]
      }, n.prototype.request = function(t, e, r) {
        this.msgBridgeApi.run("request", {
          api: t,
          opt: e
        }, r)
      }, n.prototype._onPluginEvent = function(t) {
        this.getPlugin(t.plugin).emit(t.event, t.data)
      }, n.prototype.setConfig = function(t) {
        this.config = t || {}
      }, n.prototype.getPlugin = function(t, e) {
        var r = this._pluginMap,
          n = r[t];
        return e || n || ((n = r[t] = new i).name = t, n.mgr = this), n
      }, n.prototype.boot = function(e) {
        var r = this;
        this.request("boot", {
          config: this.config || {}
        }, (function(n, i) {
          r._initBootResult(n, i), t.SYS.isNative ? e(n) : r.bootPlugin("*", e)
        }))
      }, n.prototype._initBootResult = function(t, e) {
        var r = this;
        e = this._bootResult = e || {};
        var n = r._pluginMap,
          i = e.plugins || [];
        for (var o in r.appInfo = e.appInfo || {}, n) n[o].installed = !t && i.indexOf(o) >= 0;
        for (var a = 0, s = i.length; a < s; a++) {
          var u = i[a];
          r.getPlugin(u).installed = !t && !0
        }
      }, n.prototype.bootPlugin = function(t, e) {
        var r = this,
          n = [],
          i = this._pluginMap;
        for (var o in i) {
          var a = i[o];
          a.installed && ("*" != t && t.indexOf(o) < 0 || n.push({
            name: o,
            config: a.config || {}
          }))
        }
        this.request("bootPlugin", {
          list: n
        }, (function(t, n) {
          r._initBootPluginResult(t, n), e(t)
        }))
      }, n.prototype._initBootPluginResult = function(e, r) {
        var n = this._handler_bootPluginResult;
        n && (r = n(r));
        for (var i = (r = this._bootPluginResult = r || {}).list || [], o = 0, a = i.length; o < a; o++) {
          var s = i[o],
            u = s.name,
            l = this.getPlugin(u),
            f = l.adapterMap = {},
            c = l.apiMap = {},
            p = s.adapters || [],
            h = s.apiList || [];
          l.version = s.version, l.versionNum = t.STR.getVerNum(l.version);
          for (var d = 0, g = h.length; d < g; d++) c[h[d]] = {
            count: p.length,
            disabledList: []
          };
          for (var v = 0, _ = p.length; v < _; v++) {
            var y = p[v],
              m = y.name,
              b = y.disabledList || [];
            f[m] = {
              version: y.version,
              versionNum: t.STR.getVerNum(y.version)
            };
            for (var E = 0, M = b.length; E < M; E++) {
              var S = c[b[E]];
              S && (S.count--, S.disabledList.push(m))
            }
          }
        }
      }, n.prototype.has = function(t, e) {
        return this.getPlugin(t).has(e)
      }, n.prototype.isOpened = function(t, e) {
        return this.getPlugin(t).isOpened(e)
      }, n.prototype.isEnabled = function(t, e) {
        return this.getPlugin(t).isEnabled(e)
      }, n.prototype.setBootPluginResultHandler = function(t) {
        this._handler_bootPluginResult = t
      }, n
    }(t.Emitter);
    n.Mgr = o, e(o.prototype, "mo.AB.Mgr"), n.mgr = new o
  }(t.AB || (t.AB = {}))
}(u || (u = {})),
function(t) {
  function e(e) {
    if (e) {
      var r = e.setClassName;
      r && (e.setClassName = function(n, i) {
        r.apply(e, arguments), t.DECORATOR.reflect(i, n, null)
      })
    }
  }
  t.ccclass = function() {
    for (var e = [], r = 0; r < arguments.length; r++) e[r] = arguments[r];
    return function() {
      for (var r = [], n = 0; n < arguments.length; n++) r[n] = arguments[n];
      var i = e[0],
        o = f._decorator.ccclass.apply(null, e).apply(null, r);
      return t.DECORATOR.reflect(o, i, null), o
    }
  }, t.$timeHandlerInfo.tick = function(t) {
    f.director.on(f.Director.EVENT_BEFORE_UPDATE, (function() {
      t(null)
    }))
  }, t.$timeHandlerInfo.nextTick = function(t) {
    f.director.on(f.Director.EVENT_END_FRAME, (function() {
      t(null)
    }))
  }, t.$hack_setClassName = e, e(f.js)
}(u || (u = {})),
function(t) {
  var e;
  e = t.NET || (t.NET = {}), t.handlerMgr.set(t.HANDLER_TYPE.NET_$requestHttp, (function(t, r) {
    var n = e.$getContent2Write(t.data, t.queryStr, "POST" == t.method, t.isFormMode),
      i = new XMLHttpRequest;
    t.responseType && (i.responseType = t.responseType), i.onreadystatechange = function() {
      if (4 == i.readyState)
        if (i.status >= 200 && i.status < 400) {
          var t = i.responseType;
          if (!t || "text" == t) return r(null, i.responseText);
          r(null, i.response)
        } else 0 == i.status ? r({
          code: 100001,
          msg: "timeout"
        }) : r({
          code: i.status
        })
    }, i.ontimeout = function() {
      r({
        code: 100001,
        msg: "timeout"
      })
    }, i.onabort = function() {
      r({
        code: 100002,
        msg: "abort"
      })
    };
    var o = t.protocol || "http:",
      a = t.host,
      s = t.port,
      u = t.path || "/";
    n.queryStr && (u += "?" + n.queryStr);
    var l = u;
    (a || s) && (a = a || "localhost", "/" != u[0] && (u = "/" + u), l = o + "//" + a + (s ? ":" + s : "") + u), i.open(t.method, l, !0), t.timeout && (i.timeout = t.timeout);
    var f = t.headers || {};
    for (var c in f) i.setRequestHeader(c, f[c]);
    i.send(n.body || "")
  }))
}(u || (u = {})),
function(t) {
  ! function(e) {
    e.EVENT_J2N = "J2N", e.EVENT_N2J = "N2J", e.initCCNative = function(t) {
      f.native || (f.native = t, n())
    }, e.__jsBridge = null;
    var r = !1;

    function n() {
      if (!r && void 0 !== c) {
        r = !0;
        var t = c.ModoJSBridge,
          n = c.bridge,
          i = window.CCB,
          o = i && i.DEV ? i.DEV.jsBridge : null;
        if (o)
          for (var a = [{
              native: e.native,
              pre: ""
            }, {
              native: e.abNative,
              pre: "AB."
            }], s = 0, u = a.length; s < u; s++) {
            var l = a[s];
            l.native.registerSender("*", "*", function(t, r, n) {
              try {
                this.native == e.native && delete n.type;
                var i = JSON.stringify(n);
                o.dispatchEventToNative(this.pre + e.EVENT_J2N, i)
              } catch (t) {
                this.native.receive({
                  uk: n.uk,
                  err: {
                    code: -1e4,
                    msg: t
                  }
                })
              }
            }.bind(l)), o.addNativeEventListener(l.pre + e.EVENT_N2J, function(t) {
              this.native.receive(t)
            }.bind(l))
          } else if (n) {
            for (var f = c.jsbBridgeWrapper, p = [{
                native: e.native,
                pre: ""
              }, {
                native: e.abNative,
                pre: "AB."
              }], h = 0, d = p.length; h < d; h++) {
              var g = p[h];
              g.native.registerSender("*", "*", function(t, r, i) {
                try {
                  this.native == e.native && delete i.type;
                  var o = JSON.stringify(i);
                  n.sendToNative(this.pre + e.EVENT_J2N, o)
                } catch (t) {
                  this.native.receive({
                    uk: i.uk,
                    err: {
                      code: -1e4,
                      msg: t
                    }
                  })
                }
              }.bind(g))
            }
            f ? (f.addNativeEventListener(e.EVENT_N2J, (function(t) {
              e.native.receive(t)
            })), f.addNativeEventListener("AB." + e.EVENT_N2J, (function(t) {
              e.abNative.receive(t)
            }))) : n.onNative = function(t, r) {
              t == e.EVENT_N2J ? e.native.receive(r) : t == "AB." + e.EVENT_N2J && e.abNative.receive(r)
            }
          } else t && (e.__jsBridge = t.getInstance(), e.native.registerSender("*", "*", (function(t, r, n) {
            try {
              var i = JSON.stringify(n);
              e.__jsBridge.callNativeJSBridgeCallback(i)
            } catch (t) {
              e.native.receive({
                uk: n.uk,
                err: {
                  code: -1e4,
                  msg: t
                }
              })
            }
          })), e.__jsBridge.setSdkJSBridgeCallback((function(t) {
            e.native.receive(t)
          })))
      }
    }
    n(), t.boolGetterMgr.register(t.BOOL_TYPE.SYS_isMobile, (function() {
      return f.sys.isMobile
    })), t.strGetterMgr.register(t.STR_TYPE.SYS_os, (function() {
      return f.sys.os
    })), t.objGetterMgr.register(t.OBJ_TYPE.SYS_localStorage, (function() {
      return f.sys.localStorage
    })), t.strGetterMgr.register(t.STR_TYPE.SYS_runtimeType, (function() {
      if (window.ReactNativeWebView) return "webview";
      if (f.sys.isNative) return "native";
      var t = window.wx || window.mg;
      return t && t.getSystemInfoSync ? "minigame" : "browser"
    })), t.strGetterMgr.register(t.STR_TYPE.SYS_language, (function() {
      return f.sys.language
    })), t.strGetterMgr.register(t.STR_TYPE.SYS_languageCode, (function() {
      return f.sys.languageCode
    })), t.strGetterMgr.register(t.STR_TYPE.SYS_mgPlatform, (function() {
      return e.isMiniGame ? f.sys.platform : null
    }))
  }(t.SYS || (t.SYS = {}))
}(u || (u = {})),
function(t) {
  t.projCfg = {}, t.$myProjCfg = {}, t.handlerMgr.register(t.HANDLER_TYPE.PROJ_$loadCfg, (function(e, r, n) {
    if ("project.json" == e) n(null, t.OBJ.merge({}, t.projCfg, l.projCfg, {
      my: "my-project.json"
    }));
    else if ("my-project.json" == e) {
      var i = window.CCB,
        o = i && i.indexInfo,
        a = {};
      if (o) {
        a = t.OBJ.merge({}, o.config);
        var s = i.appInfo,
          u = a.__envCfg,
          f = s ? s.env : null;
        if (s && u && f && "prod" != f) {
          var c = f || "prod";
          delete a.__envCfg, t.OBJ.merge(a, u.default, u[c])
        }
        return n(null, a)
      }
      n(null, t.OBJ.merge({}, t.$myProjCfg, l.$myProjCfg))
    } else n("Tag [" + e + "] for PROJ error!")
  })), void 0 !== c && c.onError && c.onError((function(e, r, n) {
    var i = {};
    i.clientVersion = t.PROJ.version, i.msg = r, i.fileName = e, i.error = r, i.stack = n, t.emitter.emit(t.ON_WIN_ERROR, i)
  }))
}(u || (u = {})),
function(t) {
  function e(e, r, n, i) {
    t.$setEnumValues(t, e, r, n, i)
  }
  e("CLASS_EVT.Emitter", ["__ON_DCHG", "__ON_DCHG_A"]), e("RED.RED_CTRL_OPT_TYPE", [], null, {
    cnd: 1,
    item: 2,
    prop: 3,
    logic: 4
  }), e("CND.CLASS_EVT.Cnd", ["CHGD"]), e("CND.__TYPE", [], null, {
    or: 1,
    and: 2
  }), e("CND.RST_exec", [], null, {
    NONE: -1,
    FALSE: 1,
    TRUE: 2
  }), e("DATE.MINUS_RESULT_TYPE", ["day", "hour", "min", "sec", "ms"]), e("DATE.DATE_NUM_RESULT_TYPE", ["year", "month", "date", "hour", "min", "sec", "ms"]), e("DATE.MINUS_ESTIMATE_TYPE", ["floor", "ceil", "round", "origin"]), e("DATE.ONE", [], null, {
    day_ms: 864e5,
    hour_ms: 36e5,
    min_ms: 6e4,
    day_sec: 86400,
    hour_sec: 3600
  }), e("JH.CTRL_TYPE", ["default", "default_timeoutDisabled", "default_netStatus"]), e("DS.ENUM_IComboOpt_type", ["string", "boolean"]), e("ENUM", [], null, {
    GLOBAL: "global",
    SKIN: "$skin"
  }), e("EVT", ["ON_PROFILE", "ON_CLEAR_DATA", "ON_FIRST", "ON_SECOND", "ON_END", "TAG_RES", "TAG_PHASE", "ON_AUDIO_GLOBAL_VOLUME", "showLoadingMsg"]), e("EVT_Trigger", ["ON_FIRST", "ON_SECOND", "ON_END"]), e("EVT_TOUCH", [], null, {
    ON_TAP: "ON_TAP",
    TOUCH_BEGIN_0: "touchBegin_0",
    TOUCH_BEGIN_1: "touchBegin_1",
    TOUCH_END_0: "touchEnd_0",
    TOUCH_END_1: "touchEnd_1",
    TOUCH_MOVE_0: "touchMove_0",
    TOUCH_MOVE_1: "touchMove_1",
    TOUCH_TAP_0: "touchTap_0",
    TOUCH_TAP_1: "touchTap_1"
  }), e("EVT_MODULE", ["BEFORE_SHOW_MODULE", "OLD_MODULE_DISAPPEAR"], null, {
    MODULE_CHANGED: "onModuleChanged",
    MODULE_DTOR: "onModuleDTOR"
  }), e("EVT_RES", ["AFTER_MANIFEST", "AFTER_RES_PRE_CFG", "ON_RES_FAILED", "LOADED", "ON_RES_READ_FAILED"]), e("EVT_egret", [], null, {
    COMPLETE: "complete",
    LOOP_COMPLETE: "loopComplete"
  }), e("EVT_UI", ["ON_JUHUA_OVERTIME", "ON_ADD_LAYER_TO_TRAY", "ON_SHOW", "ON_CLOSE", "ON_CLOSE_LOADING"]), e("EVT_LazyLoader", ["ON_START_LOAD", "ON_PROGRESS", "ON_PHASE", "ON_ERROR", "ON_READY"]), e("EVT_lifecycle", ["ON_BACKGROUND", "ON_FOREGROUND"]), e("EVT_SoundCtrl", ["bgEnd"])
}(u || (u = {})),
function(t) {
  ! function(t) {
    t.genVGs("code"), t.genVGs("dataEnv"), t.genBGs("needToHandleDST"), t.genVGs("juHuaOvertime", 2e4), t.genVGs("modoGameId"), t.genVGs("sdkGameName"), t.genVGs("host"), t.genVGs("port"), t.genVGs("port_ssl"), t.genBGs("isHttps"), t.genBGs("tagProcessEnabled"), t.genVGs("importantResRetryCount", 10), t.genVGs("tagRes", {}), t.genBGs("isHaiWai"), t.genVGs("zone"), t.checkZone = function(e) {
      return (e = e || "default") == (t.zone || "default")
    }
  }(t.PROJ || (t.PROJ = {}))
}(u || (u = {})),
function(t) {
  t.lifecycle = new t.Emitter, t.lifecycle.classModeDisabled = !1
}(u || (u = {})),
function(t) {
  var n = function(e) {
    function n() {
      return null !== e && e.apply(this, arguments) || this
    }
    return r(n, e), n.rm = function(e) {
      if (e) {
        var r = t.getExt(e, "poolInfo"),
          n = r && r.pool;
        if (n) return n.rm(e);
        e.doDtor ? e.doDtor() : e.release && e.release()
      }
    }, n.prototype.ctor_b = function() {
      e.prototype.ctor_b.call(this), this._batchId = 0, this._map = {}, this._volumeMap = {}, this._createFuncMap = {}, this._resetFuncMap = {}, this._recycleFuncMap = {}, this._releaseFuncMap = {}, this._batchId = 0, this.closed = !1, this.released = !1
    }, n.prototype.setVolume = function(t, e) {
      this._volumeMap[t] = e
    }, n.prototype.getVolume = function(t) {
      return this._volumeMap[t] || this._volumeMap["*"] || 10
    }, n.prototype.onCreate = function(t, e) {
      this._createFuncMap[t] = e
    }, n.prototype.onReset = function(t, e) {
      this._resetFuncMap[t] = e
    }, n.prototype.onRecycle = function(t, e) {
      this._recycleFuncMap[t] = e
    }, n.prototype.onRelease = function(t, e) {
      this._releaseFuncMap[t] = e
    }, n.prototype.get = function(e, r) {
      if (!e) return null;
      r = r || {};
      var n = this._batchId,
        i = this._map,
        o = this._createFuncMap,
        a = this._resetFuncMap,
        s = i[e] || (i[e] = []),
        u = a[e] || a["*"],
        l = null;
      if (s.length && (l = s.pop()), !l) {
        var f = o[e] || o["*"];
        if (!f) return t.error("TypePool.get: creator not found for type [" + e + "]"), null;
        l = f(r, e)
      }
      return t.setExt(l, "poolInfo", {
        pool: this,
        type: e,
        recycled: !1,
        batchId: n
      }), l.$$resetOrRecycle && l.$$resetOrRecycle(), l.$$reset && l.$$reset(r, e), u && u(l, r, e), l.isManualDtor = !1, l
    }, n.prototype.rm = function(e) {
      if (e && !(e.destroyed || e._hasDtored || e.released)) {
        var r = t.getExt(e, "poolInfo"),
          n = r && r.pool,
          i = r && r.type;
        if (i && n && this == n) {
          e.isManualDtor = !0;
          var o = r.batchId,
            a = r.recycled,
            s = this._recycleFuncMap;
          if (!e.released && !a) {
            e.$$resetOrRecycle && e.$$resetOrRecycle(), e.$$recycle && e.$$recycle();
            var u = s[i] || s["*"];
            u && u(e, i)
          }
          if (o != this._batchId || this.closed || this.released) this._releaseTarget(e, i);
          else if (!a) {
            var l = this.getVolume(i),
              f = this._map,
              c = f[i] = f[i] || [];
            c.length >= l ? this._releaseTarget(e, i) : (r.recycled = !0, c.push(e))
          }
        } else this._releaseTarget(e, i, !0)
      }
    }, n.prototype._releaseTarget = function(e, r, n) {
      if (e && (t.setExt(e, "poolInfo", null), !e.released && !e.destroyed)) {
        if (!n) {
          var i = this._releaseFuncMap,
            o = i[r] || i["*"];
          o && o(e, r)
        }
        e.doDtor ? e.doDtor() : e.release && e.release()
      }
    }, n.prototype.clear = function() {
      var t = this._map;
      for (var e in this._batchId++, t) {
        var r = t[e];
        for (delete t[e]; r.length;) this._releaseTarget(r.pop(), e)
      }
    }, n.prototype.dtor_a = function() {
      e.prototype.dtor_a.call(this), this.clear(), this._createFuncMap = {}, this._resetFuncMap = {}, this._recycleFuncMap = {}, this._releaseFuncMap = {}, this.released = !1
    }, n
  }(t.Class);
  t.TypePool = n, e(n.prototype, "mo.TypePool")
}(u || (u = {})),
function(t) {
  var n = function(e) {
    function n() {
      return null !== e && e.apply(this, arguments) || this
    }
    return r(n, e), n.registerClass = function(t) {
      this._classMap = this._classMap || {}, t.__n && (this._classMap[t.__n] = t)
    }, n.getClass = function(t) {
      return this._classMap = this._classMap || {}, this._classMap[t]
    }, n.prototype.ctor_b = function() {
      e.prototype.ctor_b.call(this), this._map = {}, this.limit = 2, this._batchId = 0
    }, n.prototype.onCreate = function(t) {
      this._createFunc = t
    }, n.prototype.onReset = function(t) {
      this._resetFunc = t
    }, n.prototype.onRecycle = function(t) {
      this._recycleFunc = t
    }, n.prototype.onRelease = function(t) {
      this._releaseFunc = t
    }, n.prototype.prepare = function(e, r, n) {
      n = n || "$";
      for (var i = this, o = i._batchId, a = i._map[n] = i._map[n] || [], s = 0; s < r; ++s) {
        var u = i._createFunc(e, n);
        u && (t.setExt(u, "batchId", o), a.push(u))
      }
    }, n.prototype.getByKey = function(e, r) {
      var n, i = this,
        o = i._batchId,
        a = i._map,
        s = a[e] = a[e] || [];
      if (s.length > 0 && (n = s.pop()), !n) {
        if (!(n = i._createFunc(r, e))) return n;
        t.setExt(n, "batchId", o)
      }
      return n.$$resetOrRecycle && n.$$resetOrRecycle(), n.$$reset && n.$$reset(r, e), i._resetFunc && i._resetFunc(n, r, e), t.setExt(n, "pool", i), t.setExt(n, "poolKey", e), t.setExt(n, "isRecycled", !1), n.isManualDtor = !1, n
    }, n.prototype.get = function(t) {
      return this.getByKey("$", t)
    }, n.prototype.rm = function(e) {
      if (e) {
        var r = this,
          n = t.getExt(e, "poolKey");
        if (n && !e.destroyed && !e._hasDtored && !e.released) {
          t.setExt(e, "poolKey", null);
          var i = t.getExt(e, "pool");
          if (i && r == i) {
            t.setExt(e, "pool", null);
            var o = t.getExt(e, "batchId"),
              a = t.getExt(e, "isRecycled");
            if (e.isManualDtor = !0, e.released || a || (e.$$resetOrRecycle && e.$$resetOrRecycle(), e.$$recycle && e.$$recycle(), r._recycleFunc && r._recycleFunc(e)), o != r._batchId || r.closed || r.released) {
              if (e.released) return;
              r._releaseFunc ? r._releaseFunc(e) : e.doDtor ? e.doDtor() : e.release && e.release()
            } else if (!a) {
              var s = r.limit,
                u = r._map,
                l = u[n] = u[n] || [];
              l.length >= s ? (r._releaseFunc && r._releaseFunc(e), e.doDtor ? e.doDtor() : e.release && e.release()) : (t.setExt(e, "isRecycled", !0), l.push(e))
            }
          } else e.doDtor ? e.doDtor() : e.release && e.release()
        }
      }
    }, n.prototype.dtor_a = function() {
      this.clear(), this._createFunc = null, this._resetFunc = null, this._recycleFunc = null, this._releaseFunc = null, this.released = !0
    }, n.prototype.clear = function() {
      var t = this._map;
      for (var e in this._batchId++, t) {
        for (var r = t[e]; r.length;) {
          var n = r.pop();
          n && n.doDtor && n.doDtor()
        }
        delete t[e]
      }
    }, n
  }(t.Emitter);
  t.Pool = n, e(n.prototype, "mo.Pool")
}(u || (u = {})),
function(t) {
  function n(t, e, r) {
    var n = t.__operKeys = t.__operKeys || [];
    n.indexOf(e) >= 0 || (n.push(e), !r) || ((t.__mapOperTypeMap = t.__mapOperTypeMap || {})[e] = !0)
  }

  function i(t, e, r) {
    r = r || t.__operKeys;
    var n = t.__mapOperTypeMap;
    if (r)
      for (var i = 0, o = r.length; i < o; i++) {
        var a = r[i],
          s = t[a];
        if (!s) return;
        if (s instanceof Array)
          for (var u = 0, l = s.length; u < l; u++) {
            var f = s[u];
            f && e(f)
          } else if (n && n[a])
            for (var c in s) {
              var p = s[c];
              p && e(p)
            } else e(s, a)
      }
  }
  t.__addOperKey = n, t.__eachOperKey = i;
  var o = function(e) {
    function o() {
      return null !== e && e.apply(this, arguments) || this
    }
    return r(o, e), o.REGISTER = function(t, e, r) {
      return this.register.apply(this, arguments)
    }, o.register = function(e, r, n) {
      if (!e) return t.error("REGISTER PropClass的时候出错了，PropClass为空，请确保类的编译顺序正确！");
      var i = this.__classId,
        o = this.__PROP_CLASS_MAP;
      if (o.__classId != i && ((o = this.__PROP_CLASS_MAP = t.OBJ.merge({}, o)).__classId = i), r || (r = e.__className) && (r = r.substring(0, 1).toLowerCase() + r.substring(1)), !r) return t.error("GMgr.REGISTER中，propName获取失败！");
      o[r] = [e, n]
    }, o.REGISTER_LIST = function(t) {
      return this.registerList.apply(this, arguments)
    }, o.registerList = function(t) {
      for (var e = 0, r = t.length; e < r; e++) {
        var n = t[e];
        n && (n instanceof Array ? this.register.apply(this, n) : this.register(n))
      }
    }, o.prototype.ctor_b = function() {
      e.prototype.ctor_b.call(this), this.onAddOperMbs_b(), this._addOperMbs(null), this.onAddOperMbs && this.onAddOperMbs(), this.onAddOperMbs_a()
    }, o.prototype._addOperMbs = function(e) {
      var r = this.__class.__PROP_CLASS_MAP;
      for (var i in r) {
        var o = r[i],
          a = o[0],
          s = o[1];
        if (i = this._renameOperMbName(i)) {
          if (!e || !this[i]) {
            var u = a ? new a : null;
            this[i] = u, u && (this._onCreateOperMb(u, i), s && s(u, i), n(this, i), e && e.push(i))
          }
        } else t.error("请确保_renamePropName()有返回值！")
      }
    }, o.prototype.loadNewOperMbs = function() {
      var t = [];
      return this._addOperMbs(t), t
    }, o.prototype._addOperKey = function(t, e) {
      n(this, t, e)
    }, o.prototype._renameOperMbName = function(t) {
      return t
    }, o.prototype._onCreateOperMb = function(t, e) {}, o.prototype.onAddOperMbs_b = function() {}, o.prototype.onAddOperMbs_a = function() {}, o.prototype.dtor_b = function() {
      e.prototype.dtor_b.call(this), i(this, (function(t) {
        t.destroy ? t.destroy() : t.doDtor && t.doDtor()
      }))
    }, o
  }(t.Emitter);
  o.__PROP_CLASS_MAP = {}, t.DyPropCtrl = o, e(o.prototype, "mo.DyPropCtrl");
  var a = function(t) {
    function e() {
      return null !== t && t.apply(this, arguments) || this
    }
    return r(e, t), e
  }(o);
  t.DyPropMgr = a, e(a.prototype, "mo.DyPropMgr")
}(u || (u = {})),
function(t) {
  ! function(t) {
    var r = function() {
      function t(t, e) {
        this.x = t || 0, this.y = e || 0
      }
      return t.prototype.set = function(t, e) {
        return this.x = t || 0, this.y = e || 0, this
      }, t.prototype.clone = function(e) {
        return e ? e.set(this.x, this.y) : e = new t(this.x, this.y), e
      }, t.prototype.copy = function(t) {
        return this.x = t.x, this.y = t.y, this
      }, t.prototype.equals = function(t) {
        return this.x === t.x && this.y === t.y
      }, t.prototype.add = function(t, e) {
        return (e = e || this).x = this.x + t.x, e.y = this.y + t.y, e
      }, t.prototype.addXY = function(t, e, r) {
        return (r = r || this).x = this.x + t, r.y = this.y + e, r
      }, t.prototype.subtract = function(t, e) {
        return (e = e || this).x = this.x - t.x, e.y = this.y - t.y, e
      }, t.prototype.subtractXY = function(t, e, r) {
        return (r = r || this).x = this.x - t, r.y = this.y - e, r
      }, t.prototype.multiplyScalar = function(t, e) {
        return (e = e || this).x = this.x * t, e.y = this.y * t, e
      }, t.prototype.multiply = function(t, e) {
        return (e = e || this).x = this.x * t.x, e.y = this.y * t.y, e
      }, t.prototype.divide = function(t, e) {
        return (e = e || this).x = this.x /= t.x, e.y = this.y /= t.y, e
      }, t.prototype.dot = function(t) {
        return this.x * t.x + this.y * t.y
      }, t.prototype.cross = function(t) {
        return this.x * t.y - this.y * t.x
      }, t.prototype.length = function() {
        var t = this.x,
          e = this.y;
        return Math.sqrt(t * t + e * e)
      }, t.prototype.squaredLength = function() {
        var t = this.x,
          e = this.y;
        return t * t + e * e
      }, t.prototype.normalize = function(t) {
        t = t || this;
        var e = this.length();
        if (e > 0) {
          var r = 1 / e;
          t.x = this.x * r, t.y = this.y * r
        }
        return t
      }, t.prototype.rotate = function(t, e) {
        e = e || this;
        var r = Math.sin(t),
          n = Math.cos(t),
          i = this.x,
          o = this.y;
        return e.x = i * n - o * r, e.y = i * r + o * n, e
      }, t.prototype.perpendicular = function(t) {
        t = t || this;
        var e = this.x;
        return t.x = this.y, t.y = -e, t
      }, t.prototype.negative = function(t) {
        return (t = t || this).x = -this.x, t.y = -this.y, t
      }, t.prototype.angle = function(t) {
        var e = this.squaredLength(),
          r = t.squaredLength();
        if (0 === e || 0 == r) return 0;
        var n = this.dot(t) / Math.sqrt(e * r);
        return n = Math.max(-1, Math.min(1, n)), Math.acos(n)
      }, t.prototype.signAngle = function(t) {
        var e = this.angle(t);
        return this.cross(t) < 0 ? -e : e
      }, t.prototype.project = function(t, e) {
        e = e || this;
        var r = this.dot(t) / t.dot(t);
        return e.x = t.x * r, e.y = t.y * r, e
      }, t.prototype.reflect = function(t, e) {
        return e ? e.copy(this) : e = this, e.normalize(), e.subtract(t.multiplyScalar(2 * e.dot(t))), e
      }, t.prototype.getDistance = function(t) {
        var e = this.x - t.x,
          r = this.y - t.y;
        return Math.sqrt(e * e + r * r)
      }, t.prototype.getSquaredDistance = function(t) {
        var e = this.x - t.x,
          r = this.y - t.y;
        return e * e + r * r
      }, t
    }();
    t.Vec2 = r, e(r.prototype, "mo.VEC.Vec2"), t.v2 = function(t, e) {
      return new r(t, e)
    }
  }(t.VEC || (t.VEC = {}))
}(u || (u = {})),
function(t) {
  var r = function() {
    function e(t, e) {
      "string" == typeof t ? this._srcArray = new Uint8Array((new TextEncoder).encode(t)) : "number" == typeof t ? this._srcArray = new Uint8Array(t) : t instanceof Uint8Array ? this._srcArray = t : this._srcArray = new Uint8Array(t)
    }
    return e.alloc = function(t, r, n) {
      void 0 === r && (r = 0), void 0 === n && (n = "utf-8");
      var i = new e(t);
      return "string" == typeof r ? i.fill(e.from(r, n)) : i.fill(r)
    }, e.byteLength = function(t, e) {
      return void 0 === e && (e = "utf-8"), (new TextEncoder).encode(t).length
    }, e.concat = function(t, r) {
      for (var n = new e(r = null != r ? r : t.reduce((function(t, e) {
          return t + e.length
        }), 0)), i = 0, o = 0, a = t; o < a.length; o++) {
        var s = a[o];
        n.$set(s, i), i += s.length
      }
      return n
    }, e.from = function(t, r) {
      if (void 0 === r && (r = "utf-8"), "string" == typeof t) return new e(t, r);
      if (t instanceof ArrayBuffer || t instanceof Uint8Array) return new e(t);
      if (t instanceof e) return new e(t.buffer.slice(0));
      if (t instanceof DataView) return new e(t.buffer);
      throw new TypeError("Unsupported input type")
    }, e.isBuffer = function(t) {
      return t instanceof e
    }, e.prototype._getDv = function() {
      return this._dv || (this._dv = new DataView(this.buffer))
    }, Object.defineProperty(e.prototype, "length", {
      get: function() {
        return this._srcArray.length
      },
      enumerable: !1,
      configurable: !0
    }), Object.defineProperty(e.prototype, "buffer", {
      get: function() {
        return this._srcArray.buffer
      },
      enumerable: !1,
      configurable: !0
    }), Object.defineProperty(e.prototype, "uint8Array", {
      get: function() {
        return this._srcArray
      },
      enumerable: !1,
      configurable: !0
    }), e.prototype.$subarray = function(t, e) {
      return this._srcArray.subarray(t, e)
    }, e.prototype.$set = function(t, r) {
      var n = t instanceof e ? t._srcArray : t;
      this._srcArray.set(n, r || 0)
    }, e.prototype.copy = function(t, e, r, n) {
      void 0 === e && (e = 0), void 0 === r && (r = 0), void 0 === n && (n = this.length);
      var i = Math.min(n - r, t.length - e);
      return t.$set(this.$subarray(r, r + i), e), i
    }, e.prototype.equals = function(t) {
      if (this.length !== t.length) return !1;
      for (var e = 0; e < this.length; e++)
        if (this[e] !== t[e]) return !1;
      return !0
    }, e.prototype.fill = function(t, r, n, i) {
      var o = r,
        a = n,
        s = arguments.length;
      if (s < 4 && (2 === s && "string" == typeof r && (i = r, o = a = null), 3 === s && "string" == typeof n && (i = n, a = null)), null == o && (o = 0), null == a && (a = this.length), "number" == typeof t) this.$set(new Uint8Array(a - o).fill(t), o);
      else if ("string" == typeof t)
        for (var u = e.from(t, i), l = o; l < a; l += u.length) this.$set(u.$subarray(0, a - l), l);
      else if (t instanceof e)
        for (var f = o; f < a; f += t.length) this.$set(t.$subarray(0, a - f), f);
      return this
    }, e.prototype.includes = function(t, e, r) {
      return void 0 === e && (e = 0), void 0 === r && (r = "utf-8"), -1 !== this.indexOf(t, e, r)
    }, e.prototype.indexOf = function(t, r, n) {
      void 0 === r && (r = 0), void 0 === n && (n = "utf-8"), "string" == typeof t ? t = e.from(t, n) : "number" == typeof t && (t = new e([t]));
      for (var i = r; i < this.length; i++)
        if (this.$subarray(i, i + t.length).every((function(e, r) {
            return e === t[r]
          }))) return i;
      return -1
    }, e.prototype.lastIndexOf = function(t, r, n) {
      void 0 === r && (r = this.length - 1), void 0 === n && (n = "utf-8"), "string" == typeof t ? t = e.from(t, n) : "number" == typeof t && (t = new e([t]));
      for (var i = r; i >= 0; i--)
        if (this.$subarray(i, i + t.length).every((function(e, r) {
            return e === t[r]
          }))) return i;
      return -1
    }, e.prototype._readInt = function(t, e, r, n) {
      if (e < 1 || e > 6) throw new RangeError("byteLength must be between 1 and 6.");
      for (var i = this._getDv(), o = 0, a = 0, s = 0, u = 0; u < e; u++) {
        var l = i.getUint8(t + (r ? u : e - 1 - u));
        o += l * Math.pow(256, a), a++, n || u != e - 1 || (s = 128 & l)
      }
      return n || 1 === s && (o -= Math.pow(2, 8 * e)), o
    }, e.prototype.readInt8 = function(t) {
      return this._getDv().getInt8(t)
    }, e.prototype.readInt16LE = function(t) {
      return this._getDv().getInt16(t, !0)
    }, e.prototype.readInt16BE = function(t) {
      return this._getDv().getInt16(t, !1)
    }, e.prototype.readInt32LE = function(t) {
      return this._getDv().getInt32(t, !0)
    }, e.prototype.readInt32BE = function(t) {
      return this._getDv().getInt32(t, !1)
    }, e.prototype.readIntLE = function(t, e) {
      return this._readInt(t, e, !0, !1)
    }, e.prototype.readIntBE = function(t, e) {
      return this._readInt(t, e, !1, !1)
    }, e.prototype.readUInt8 = function(t) {
      return this._getDv().getUint8(t)
    }, e.prototype.readUInt16LE = function(t) {
      return this._getDv().getUint16(t, !0)
    }, e.prototype.readUInt16BE = function(t) {
      return this._getDv().getUint16(t, !1)
    }, e.prototype.readUInt32LE = function(t) {
      return this._getDv().getUint32(t, !0)
    }, e.prototype.readUInt32BE = function(t) {
      return this._getDv().getUint32(t, !1)
    }, e.prototype.readUIntLE = function(t, e) {
      return this._readInt(t, e, !1, !0)
    }, e.prototype.readUIntBE = function(t, e) {
      return this._readInt(t, e, !0, !0)
    }, e.prototype.readFloatLE = function(t) {
      return this._getDv().getFloat32(t, !0)
    }, e.prototype.readFloatBE = function(t) {
      return this._getDv().getFloat32(t, !1)
    }, e.prototype.readDoubleLE = function(t) {
      return this._getDv().getFloat64(t, !0)
    }, e.prototype.readDoubleBE = function(t) {
      return this._getDv().getFloat64(t, !1)
    }, e.prototype.write = function(t, r, n) {
      void 0 === r && (r = 0), void 0 === n && (n = "utf-8");
      var i = e.from(t, n);
      return this.$set(i, r), i.length
    }, e.prototype.toString = function(e, r, n) {
      void 0 === e && (e = "utf-8"), void 0 === r && (r = 0), void 0 === n && (n = this.length);
      var i = arguments.length <= 1 ? this._srcArray : this.$subarray(r, n),
        o = globalThis.TextDecoder;
      return o ? new o(e).decode(i) : t.STR.from(i.buffer, e)
    }, e.prototype.slice = function(t, r) {
      return new e(this._srcArray.slice(t, r))
    }, e.prototype._writeInt = function(t, e, r, n, i) {
      if (r < 1 || r > 6) throw new RangeError("byteLength must be between 1 and 6.");
      var o = this._getDv(),
        a = t;
      if (i) {
        if (a < 0) throw new RangeError("Value cannot be negative for unsigned integers.")
      } else t < 0 && (a = Math.pow(2, 8 * r) + t);
      for (var s = 0; s < r; s++) {
        var u = 255 & a;
        o.setUint8(e + (n ? s : r - 1 - s), u), a >>>= 8
      }
    }, e.prototype.writeInt8 = function(t, e) {
      this._getDv().setInt8(e, t)
    }, e.prototype.writeInt16LE = function(t, e) {
      this._getDv().setInt16(e, t, !0)
    }, e.prototype.writeInt16BE = function(t, e) {
      this._getDv().setInt16(e, t, !1)
    }, e.prototype.writeInt32LE = function(t, e) {
      this._getDv().setInt32(e, t, !0)
    }, e.prototype.writeInt32BE = function(t, e) {
      this._getDv().setInt32(e, t, !1)
    }, e.prototype.writeIntLE = function(t, e, r) {
      this._writeInt(t, e, r, !0, !1)
    }, e.prototype.writeIntBE = function(t, e, r) {
      this._writeInt(t, e, r, !1, !1)
    }, e.prototype.writeUInt8 = function(t, e) {
      this._getDv().setUint8(e, t)
    }, e.prototype.writeUInt16LE = function(t, e) {
      this._getDv().setUint16(e, t, !0)
    }, e.prototype.writeUInt16BE = function(t, e) {
      this._getDv().setUint16(e, t, !1)
    }, e.prototype.writeUInt32LE = function(t, e) {
      this._getDv().setUint32(e, t, !0)
    }, e.prototype.writeUInt32BE = function(t, e) {
      this._getDv().setUint32(e, t, !1)
    }, e.prototype.writeUIntLE = function(t, e, r) {
      this._writeInt(t, e, r, !0, !0)
    }, e.prototype.writeUIntBE = function(t, e, r) {
      this._writeInt(t, e, r, !1, !0)
    }, e.prototype.writeFloatLE = function(t, e) {
      this._getDv().setFloat32(e, t, !0)
    }, e.prototype.writeFloatBE = function(t, e) {
      this._getDv().setFloat32(e, t, !1)
    }, e.prototype.writeDoubleLE = function(t, e) {
      this._getDv().setFloat64(e, t, !0)
    }, e.prototype.writeDoubleBE = function(t, e) {
      this._getDv().setFloat64(e, t, !1)
    }, e
  }();
  t._Buffer = r, e(r.prototype, "mo._Buffer"), r.from = r.from, t.MOBuffer = r, t.getPLMBuffer = function(e) {
    return e ? t.SYS.isNodeJs ? e : e.uint8Array : e
  }, t.getUint8Array = function(t) {
    return t ? t.uint8Array || new Uint8Array(t.buffer) : t
  }
}(u || (u = {})),
function(e) {
  ! function(r) {
    function n(t, e, r) {
      return e === r ? 0 : void 0 === e ? -1 : void 0 === r ? 1 : null === e ? -1 : null === r ? 1 : e == r ? 0 : (t && ("string" != typeof e && "string" != typeof r || (e += "", r += "")), e > r ? 1 : e < r ? -1 : 0)
    }

    function i(t, r, n) {
      if (!t || 0 == t.length) return !1;
      for (var i = t.length - 1; i >= 0; --i)
        if (e.OBJ.equals(t[i], r, n)) return !0;
      return !1
    }

    function o(t, r, n) {
      if (!t || 0 == t.length) return !1;
      if (!r || 0 == r.length) return !1;
      for (var i = 0, o = r.length; i < o; i++)
        for (var a = r[i], s = 0, u = t.length; s < u; s++)
          if (e.OBJ.equals(t[s], a, n)) return !0;
      return !1
    }

    function a(t, r, n) {
      if (!t || 0 == t.length) return !1;
      if (!r || 0 == r.length) return !1;
      for (var i = 0, o = r.length; i < o; i++) {
        for (var a = r[i], s = !1, u = 0, l = t.length; u < l; u++)
          if (e.OBJ.equals(t[u], a, n)) {
            s = !0;
            break
          } if (!s) return !1
      }
      return !0
    }

    function s(t, r, n) {
      for (var i = t.length - 1; i >= 0; --i) e.OBJ.equals(t[i], r, n) && t.splice(i, 1);
      return t
    }
    r.$sorter = function(t, e) {
      return n(!1, t, e)
    }, r.$keySorter = n, r.verifyType = function(t, e) {
      if (t && t.length > 0)
        for (var r = 0; r < t.length; r++)
          if (!(t[r] instanceof e)) return !1;
      return !0
    }, r.has = i, r.hasStrict = function(t, e) {
      return i(t, e, 2)
    }, r.hasOr = o, r.hasOrStrict = function(t, e) {
      return o(t, e, 2)
    }, r.hasAnd = a, r.hasAndStrict = function(t, e) {
      return a(t, e, 2)
    }, r.rm = s, r.rmInArr = function(t, e, r) {
      for (var n = 0, i = e.length; n < i; n++) s(t, e[n], r);
      return t
    }, r.rmSame = function(t, r) {
      for (var n = t.length - 1; n >= 0; n--)
        for (var i = t[n], o = n - 1; o >= 0; --o)
          if (e.OBJ.equals(i, t[o], r)) {
            t.splice(n, 1);
            break
          } return t
    }, r.mvTo = function(t, e, r) {
      if (r >= t.length) return t;
      if (e == r) return t;
      if (r >= t.length)
        for (var n = r - t.length; 1 + n--;) t.push(void 0);
      return t.splice(r, 0, t.splice(e, 1)[0]), t
    }, r.swap = function(t, e, r) {
      return t[e] = t.splice(r, 1, t[e])[0], t
    }, r.filter = function(t, e, r, n, o) {
      return t.filter((function(t) {
        var a;
        return a = i(e, n ? null == t ? t : t[n] : t, o), r ? a : !a
      }))
    }, r.reset = function(t) {
      if (t)
        for (var e = t.length - 1; e >= 0; --e) null == t[e] && t.splice(e, 1);
      return t
    };
    var u = [],
      l = [];
    r.rand = function(t, r) {
      r = null == r ? 1 : r, r = Math.min(t.length, r), u.length = 0, l.length = 0;
      for (var n = t.length, i = [], o = 0; o < n; ++o) u.push(o);
      for (; l.length < r;) {
        var a = e.NUM.rand(u.length - 1);
        l.push(u[a]), u.splice(a, 1)
      }
      for (var s = 0, f = l.length; s < f; s++) {
        var c = l[s];
        i.push(t[c])
      }
      return i
    }, r.toObj = function(t) {
      for (var e = {}, r = 0, n = t.length; r < n; r++) {
        var i = t[r];
        e[i[0]] = i[1]
      }
      return e
    }, r.filterKeys = function(t, e) {
      if (!t) return t;
      for (var r = [], n = 0, i = t.length; n < i; n++) {
        var o = t[n];
        if (o) {
          var a = {};
          if (r.push(a), e)
            for (var s = 0, u = e.length; s < u; s++) {
              var l = e[s];
              a[l] = o[l]
            }
        } else r.push(o)
      }
      return r
    }, r.split = function(t, e) {
      if (!t) return null;
      var r = t.length;
      if (!r || !e || e < 1) return [];
      for (var n = 0, i = []; n < r;) i.push(t.slice(n, n += e));
      return i
    }, r.isIn = function(r, n, i) {
      if (null == n) return !1;
      var o = n + "";
      if (r.indexOf("*") >= 0 || r.indexOf(n) >= 0 || r.indexOf(o) >= 0) return !0;
      i = i || "~";
      for (var a = 0, s = r.length; a < s; a++) {
        var u = r[a];
        if (null != u)
          if ("number" == typeof u) {
            if (u == n) return !0
          } else if ("string" == typeof u) {
          var l = u.split(i),
            f = l[0],
            c = l[1];
          if (f && (f = f.trim()), c && (c = c.trim()), 2 != l.length || !e.STR.isNum(f) || !e.STR.isNum(c)) {
            e.error("【" + u + "】格式不满足mo.ARR.isIn的格式！");
            continue
          }
          var p = e.STR.parseNumOrStr(f),
            h = e.STR.parseNumOrStr(c);
          if (p <= n && h >= n) return !0
        } else e.error("【" + u + "】的类型【" + t(u) + "】不满足mo.ARR.isIn的类型要求！")
      }
      return !1
    }, r.inc = function(t, e) {
      if (t && e)
        for (var r = 0, n = t.length; r < n; r++) {
          var i = t[r],
            o = e[r];
          null != i && null != o && (t[r] = i + o)
        }
      return t
    }, r.shuffle = function(t) {
      for (var e = t.length; --e;) {
        var r = Math.floor(Math.random() * e),
          n = t[e];
        t[e] = t[r], t[r] = n
      }
      return t
    }, r.toRanges = function(t) {
      if (!t) return null;
      for (var e = [], r = null, n = t.concat().sort((function(t, e) {
          return t > e ? 1 : t < e ? -1 : 0
        })), i = 0, o = n.length; i < o; i++) {
        var a = n[i];
        if (null != a)
          if (null == r) r = [a], e.push(r);
          else {
            var s = r[0],
              u = null == r[1] ? s : r[1];
            if (a >= s && a <= u) continue;
            u == a - 1 ? (r[1] = a, r[0] == r[1] && (r.length = 1)) : (r = [a], e.push(r))
          }
      }
      return e
    }, r.mergeRanges = function() {
      for (var t = [], r = 0; r < arguments.length; r++) t[r] = arguments[r];
      if (!t.length) return [];
      for (var n = e.OBJ.clone2(t[0] || []), i = 1, o = t.length; i < o; i++) {
        var a = t[i];
        if (a && a.length)
          for (var s = 0, u = 0, l = a.length; u < l; u++) {
            var f = a[u],
              c = f[0],
              p = null == f[1] ? c : f[1];
            if (n.length)
              for (var h = s, d = n.length; h < d; h++) {
                var g = n[h],
                  v = g[0],
                  _ = null == g[1] ? v : g[1];
                if (c >= v && p <= _) break;
                if (p < v - 1) {
                  n.splice(h, 0, c == p ? [c] : [c, p]);
                  break
                }
                if (!(c > _ + 1)) {
                  for (var y = Math.min(v, c), m = Math.max(_, p), b = 0, E = 0, M = h - 1; M >= 0; M--) {
                    var S = n[M],
                      T = S[0];
                    if (y > (null == S[1] ? T : S[1]) + 1) break;
                    y > T && (y = T), b++
                  }
                  for (var O = h + 1, w = n.length; O < w; O++) {
                    var D = n[O],
                      C = D[0],
                      R = null == D[1] ? C : D[1];
                    if (m < C - 1) break;
                    m < R && (m = R), E++
                  }
                  n[h] = m == y ? [y] : [y, m], b && n.splice(h - b, b), E && n.splice(h + 1, E);
                  break
                }
                if (h == d - 1) {
                  n.push(c == p ? [c] : [c, p]), s = h + 1;
                  break
                }
              } else n.push(c == p ? [c] : [c, p]), s = 0
          }
      }
      return n
    }, r.countRanges = function(t) {
      for (var e = 0, r = 0, n = t.length; r < n; r++) {
        var i = t[r],
          o = i[0],
          a = i[i.length - 1];
        null != o && null != a && (e += a - o + 1)
      }
      return e
    }
  }(e.ARR || (e.ARR = {}))
}(u || (u = {}));
var h = window.atob,
  d = window.btoa;
! function(t) {
  ! function(t) {
    var e = "function" == typeof h,
      r = "function" == typeof d,
      n = "function" == typeof Buffer,
      i = "function" == typeof TextDecoder ? new TextDecoder : void 0,
      o = "function" == typeof TextEncoder ? new TextEncoder : void 0,
      a = Array.prototype.slice.call("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/="),
      s = function(t) {
        var e = {};
        return a.forEach((function(t, r) {
          return e[t] = r
        })), e
      }(),
      u = /^(?:[A-Za-z\d+\/]{4})*?(?:[A-Za-z\d+\/]{2}(?:==)?|[A-Za-z\d+\/]{3}=?)?$/,
      l = /[\uD800-\uDBFF][\uDC00-\uDFFFF]|[^\x00-\x7F]/g,
      f = /[\xC0-\xDF][\x80-\xBF]|[\xE0-\xEF][\x80-\xBF]{2}|[\xF0-\xF7][\x80-\xBF]{3}/g,
      c = String.fromCharCode.bind(String),
      p = "function" == typeof Uint8Array.from ? Uint8Array.from.bind(Uint8Array) : function(t) {
        return new Uint8Array(Array.prototype.slice.call(t, 0))
      };

    function g(t) {
      return t.replace(/=/g, "").replace(/[+\/]/g, (function(t) {
        return "+" == t ? "-" : "_"
      }))
    }

    function v(t) {
      return t.replace(/[^A-Za-z0-9\+\/]/g, "")
    }
    var _ = n ? function(t) {
      return Buffer.from(t).toString("base64")
    } : function(t) {
      for (var e = [], r = 0, n = t.length; r < n; r += 4096) e.push(c.apply(null, t.subarray(r, r + 4096)));
      return T(e.join(""))
    };

    function y(t) {
      if (t.length < 2) {
        var e = t.charCodeAt(0);
        return e < 128 ? t : e < 2048 ? c(192 | e >>> 6) + c(128 | 63 & e) : c(224 | e >>> 12 & 15) + c(128 | e >>> 6 & 63) + c(128 | 63 & e)
      }
      var r = 65536 + 1024 * (t.charCodeAt(0) - 55296) + (t.charCodeAt(1) - 56320);
      return c(240 | r >>> 18 & 7) + c(128 | r >>> 12 & 63) + c(128 | r >>> 6 & 63) + c(128 | 63 & r)
    }
    var m = n ? function(t) {
      return Buffer.from(t, "utf8").toString("base64")
    } : o ? function(t) {
      return _(o.encode(t))
    } : function(t) {
      return T(t.replace(l, y))
    };

    function b(t) {
      switch (t.length) {
        case 4:
          var e = ((7 & t.charCodeAt(0)) << 18 | (63 & t.charCodeAt(1)) << 12 | (63 & t.charCodeAt(2)) << 6 | 63 & t.charCodeAt(3)) - 65536;
          return c(55296 + (e >>> 10)) + c(56320 + (1023 & e));
        case 3:
          return c((15 & t.charCodeAt(0)) << 12 | (63 & t.charCodeAt(1)) << 6 | 63 & t.charCodeAt(2));
        default:
          return c((31 & t.charCodeAt(0)) << 6 | 63 & t.charCodeAt(1))
      }
    }
    var E = n ? function(t) {
        return p(Buffer.from(t, "base64"))
      } : function(t) {
        return p(O(t).split("").map((function(t) {
          return t.charCodeAt(0)
        })))
      },
      M = n ? function(t) {
        return Buffer.from(t, "base64").toString("utf8")
      } : i ? function(t) {
        return i.decode(E(t))
      } : function(t) {
        return O(t).replace(f, b)
      };

    function S(t) {
      return v(t.replace(/[-_]/g, (function(t) {
        return "-" == t ? "+" : "/"
      })))
    }

    function T(t) {
      return r ? d(t) : n ? Buffer.from(t, "binary").toString("base64") : function(t) {
        for (var e, r, n, i, o = "", s = t.length % 3, u = 0; u < t.length;) {
          if ((r = t.charCodeAt(u++)) > 255 || (n = t.charCodeAt(u++)) > 255 || (i = t.charCodeAt(u++)) > 255) throw new TypeError("invalid character found");
          o += a[(e = r << 16 | n << 8 | i) >> 18 & 63] + a[e >> 12 & 63] + a[e >> 6 & 63] + a[63 & e]
        }
        return s ? o.slice(0, s - 3) + "===".substring(s) : o
      }(t)
    }

    function O(t) {
      return e ? h(v(t)) : n ? Buffer.from(t, "base64").toString("binary") : function(t) {
        if (t = t.replace(/\s+/g, ""), !u.test(t)) throw new TypeError("malformed base64.");
        t += "==".slice(2 - (3 & t.length));
        for (var e, r, n, i = "", o = 0; o < t.length;) e = s[t.charAt(o++)] << 18 | s[t.charAt(o++)] << 12 | (r = s[t.charAt(o++)]) << 6 | (n = s[t.charAt(o++)]), i += 64 === r ? c(e >> 16 & 255) : 64 === n ? c(e >> 16 & 255, e >> 8 & 255) : c(e >> 16 & 255, e >> 8 & 255, 255 & e);
        return i
      }(t)
    }
    t.btoa = T, t.atob = O, t.encode = function(t, e) {
      return e ? g(m(t)) : m(t)
    }, t.decode = function(t) {
      return M(S(t))
    }, t.fromUint8Array = function(t, e) {
      return e ? g(_(t)) : _(t)
    }, t.toUint8Array = function(t) {
      return E(S(t))
    }, t.isValid = function(t) {
      if ("string" != typeof t) return !1;
      var e = t.replace(/\s+/g, "").replace(/={0,2}$/, "");
      return !/[^\s0-9a-zA-Z\+/]/.test(e) || !/[^\s0-9a-zA-Z\-_]/.test(e)
    }
  }(t.B64 || (t.B64 = {}))
}(u || (u = {})),
function(t) {
  ! function(n) {
    var i = function() {
      function e(t) {
        this.exp = t, this._typeList = [{
          type: 1,
          str: "=="
        }, {
          type: 2,
          str: "!="
        }, {
          type: 11,
          str: ">="
        }, {
          type: 12,
          str: ">"
        }, {
          type: 21,
          str: "<="
        }, {
          type: 22,
          str: "<"
        }]
      }
      return e.prototype._transV = function(e, r) {
        for (var n = "格式有误:  " + (e = e.trim()), i = 0; 0 == e.indexOf("!");) i++, e = e.substring(1);
        var o = e.match(t.STR.PLACEHOLDER_EXP),
          a = null;
        if (o) {
          if (o.length > 1) throw n;
          if (0 != e.indexOf("${") || "}" != e[e.length - 1]) throw n;
          a = s(o[0], r)
        } else a = "`" == e[0] && "`" == e[e.length - 1] ? e.substring(1, e.length - 1) : "true" == e || "false" != e && t.STR.parseNumOrStr(e);
        for (var u = 0; u < i; ++u) a = !a;
        return a
      }, e.prototype.exec = function(t) {
        for (var e = this, r = e.exp, n = e._typeList, i = "格式有误:  " + r, o = 0, a = n.length; o < a; o++) {
          var s = n[o],
            u = s.type;
          if (r.indexOf(s.str) > 0) {
            var l = r.split(s.str);
            if (2 != l.length) throw i;
            var f = e._transV(l[0], t),
              c = e._transV(l[1], t);
            if (1 == u) return f == c;
            if (2 == u) return f != c;
            if (11 == u) return f >= c;
            if (12 == u) return f > c;
            if (21 == u) return f <= c;
            if (22 == u) return f < c;
            throw i
          }
        }
        return !!e._transV(r, t)
      }, e
    }();
    n.ExpItem = i, e(i.prototype, "mo.CND.ExpItem");
    var o = function() {
      function t() {
        this.list = []
      }
      return t.prototype.exec = function(t) {
        var e = this.list,
          r = this.type;
        if (!e.length) return !0;
        for (var n = 0, i = e.length; n < i; n++) {
          var o = e[n].exec(t);
          if (r && !o) return !1;
          if (!r && o) return !0
        }
        return !!r
      }, t
    }();

    function a(t) {
      var e = t.list;
      return e && 1 == e.length ? a(e[0]) : t
    }

    function s(e, r) {
      var n = e.substring(2, e.length - 1),
        i = r[n];
      if (null != i) return i;
      for (var o = n.split("||"), a = !1, s = 0, u = o.length; s < u && !a; s++) {
        var l = o[s].trim(),
          f = l[0],
          c = l.length;
        if (f == l[c - 1] && "`" == f) {
          var p = (i = l.substring(1, c - 1)).length - 1;
          i = "'" == i[0] && "'" == i[p] || '"' == i[0] && '"' == i[p] ? l.substring(1, i.length - 1) : t.STR.parseNumOrStr(i), a = !0;
          break
        }
        var h = l.replace(/#/gi, ".").split("."),
          d = h[0],
          g = r;
        if (h.length > 2 && ("G" == d || "mo" == d)) {
          if (null == (g = globalThis[d][h[1]])) break;
          h.shift(), h.shift()
        }
        for (var v = 0, _ = h.length; v < _; v++) {
          if (null == (i = (0 == v ? g : i)[h[v]])) break
        }
        if (a = null != i) break
      }
      return i
    }
    n.ExpGrp = o, e(o.prototype, "mo.CND.ExpGrp"), n.transV = s, n.exec = function(e, r) {
      if (!r) return -1;
      try {
        return function(e) {
          var r = 0,
            n = 0,
            s = "格式不正确:  " + (e = e.trim()),
            u = [],
            l = {
              parentGrp: new o,
              curGrp: new o
            };
          if (!e) throw s;
          for (; n < e.length;) {
            var f = void 0,
              c = l.parentGrp,
              p = l.curGrp,
              h = null,
              d = e[n],
              g = e[n + 1],
              v = null,
              _ = !1,
              y = !1;
            if ("(" != d) {
              if ("&" != d && "|" != d || g != d)
                if (")" == d) h = e.substring(r, n).trim(), _ = !0, y = !0;
                else {
                  if (n != e.length - 1) {
                    n++;
                    continue
                  }
                  h = e.substring(r).trim(), _ = !0
                }
              else h = e.substring(r, n).trim(), v = "&" == d ? 1 : 0, f = null != p.type && v != p.type, n++;
              if (null != h) {
                if (h.indexOf(")") >= 0) throw s;
                if (h) {
                  if (l.item) throw s;
                  if (!h.match(t.STR.PLACEHOLDER_EXP)) throw s;
                  l.item = new i(h)
                } else if (!l.item) throw s;
                p.list.push(a(l.item)), 1 == p.list.length && (p.type = v), l.item = null, (f || _) && (c.list.push(a(p)), 1 == c.list.length && (c.type = v)), f && (p = l.curGrp = new o)
              }
              if (y) {
                var m = l.parentGrp;
                if (!(l = u.pop())) throw s;
                c = l.parentGrp, p = l.curGrp, l.item = m, n == e.length - 1 && (p.list.push(a(l.item)), c.list.push(a(p)))
              }
              r = ++n
            } else u.push(l), l = {
              parentGrp: new o,
              curGrp: new o
            }, r = ++n
          }
          return a(l.parentGrp)
        }(e).exec(r) ? 1 : 0
      } catch (e) {
        t.error(e)
      }
      return -1
    };
    var u = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return r(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._list = []
      }, e.prototype.dtor_a = function() {
        t.prototype.dtor_a.call(this);
        for (var e = this._list || [], r = 0, n = e.length; r < n; r++) {
          var i = e[r];
          i.doDtor && i.doDtor()
        }
        this._list = []
      }, e.prototype.onSubDirty = function(t) {
        var e = this,
          r = e._result != e.getResult();
        return r && (e.master ? e.master.onSubDirty() : t || e.emit("CHGD")), r
      }, e.prototype.getResult = function() {
        var t = this,
          e = t._list || [],
          r = t.isAnd;
        if (!e.length) return t._result = !1;
        for (var n = 0, i = e.length; n < i; n++) {
          var o = e[n].getResult();
          if (r && !o) return t._result = !1;
          if (!r && o) return t._result = !0
        }
        return t._result = !!r
      }, e.prototype.setList = function(t) {
        var e = this;
        if (e._list = [], delete e._result, t)
          for (var r = 0, n = t.length; r < n; r++) {
            var i = t[r];
            i.master = e, e._list.push(i)
          }
      }, e.create = function(t, r) {
        var n = new e;
        return n.isAnd = !!t, n.setList(r), n
      }, e
    }(t.Emitter);
    n.Cnd = u, e(u.prototype, "mo.CND.Cnd")
  }(t.CND || (t.CND = {}))
}(u || (u = {})),
function(t) {
  var n = function(e) {
    function n() {
      return null !== e && e.apply(this, arguments) || this
    }
    return r(n, e), n.prototype.ctor_b = function() {
      e.prototype.ctor_b.call(this), this._map = {}, this._subMap = {}, this.flag = !1
    }, n.prototype.set = function(t, e) {
      this._map[t] = e
    }, n.prototype.setSub = function(t, e) {
      this._subMap[t] = e
    }, n.prototype.setCfgGetter = function(t) {
      this._cfgGetter = t
    }, n.prototype.has = function(t) {
      return !!this._map[t]
    }, n.prototype.hasSub = function(t) {
      return !!this._subMap[t]
    }, n.prototype.run = function(e, r) {
      this.flag = !0;
      var n = this._map[e];
      if (n) return n(e, r);
      var i = this._cfgGetter ? this._cfgGetter(e) : null;
      if (i) {
        var o = i.subType;
        if (o) {
          var a = this._subMap[o];
          if (a) return a(e, i, r);
          t.warn("未注册子类型为【" + o + "】的转换器子处理器")
        } else if (i.txt) return i.txt
      }
      return this.flag = !1, t.warn("未注册类型为【" + e + "】的转换器处理器"), null
    }, n
  }(t.Class);
  t.Converter = n, e(n.prototype, "mo.Converter"), t.converter = new n, t.converter.setCfgGetter((function(e) {
    return t.D.get("c_trans", e)
  })), t.converter.set("cfg", (function(e, r) {
    var n = t.D.get(r[0], r[2]);
    return n ? n[r[1]] : null
  })), t.converter.setSub("cfg", (function(e, r, n) {
    var i = r.params;
    if (!i) return t.error("转换器的cfg表达式至少要设置配置表名称和列名称！"), null;
    var o = t.D.get(i[0], i[2] || n[0]);
    return o ? o[i[1]] : null
  })), t.converter.setSub("cfgTmp", (function(e, r, n) {
    var i = r.params,
      o = i[0],
      a = i[1],
      s = i[2],
      u = i[3],
      l = n[0];
    return l || null != u ? t.D.convert(o, a, s, l, u) : ""
  })), t.converter.setSub("res", (function(t, e, r) {
    var n = e.params[0],
      i = 0;
    return r.indexOf(null) >= 0 || r.indexOf("") >= 0 || r.indexOf("null") >= 0 ? "" : n.replace(/%s/gi, (function(t) {
      var e = r[i++];
      return null == e ? t : e
    }))
  })), t.converter.setSub("res1", (function(e, r, n) {
    var i = r.params,
      o = i[0],
      a = n[0];
    if (!a) {
      var s = i[1],
        u = i[2],
        l = i[3],
        f = s && u && l ? t.D.get(s, l) : null;
      f && (a = f[u])
    }
    return a ? o.replace(/%s/gi, a + "") : null
  })), t.converter.set("date", (function(e, r) {
    var n = [];
    if (null == r[0]) return null;
    for (var i = 0; i < r.length; i++) {
      var o = r[i];
      null != o && (o instanceof Date && (o = t.DATE.getTime(o)), o += ""), n.push(o)
    }
    return t.STR.$transDate(n)
  }))
}(u || (u = {})),
function(e) {
  ! function(r) {
    r.mCfgKeySeparated = !1;
    var n, i = {},
      o = {},
      a = {},
      s = {},
      u = {};

    function l(t, e) {
      for (var r = 0, n = 0; n < t.length; n++) r += t.charCodeAt(n);
      return e && (r %= Math.pow(10, Math.min(e, 5))), r
    }

    function f(e, r, n, i) {
      if (null != n && n < 0 && i && r && r < 0 && (r = Math.abs(r)), !r) return e;
      if (null == e) return null;
      var o = t(e);
      if (e instanceof Array) {
        for (var a = [], s = 0; s < e.length; s++) a[s] = f(e[s], r, n, i);
        return a
      }
      if ("object" == o) {
        var u = {};
        for (var l in e) u[l] = f(e[l], r, n, i);
        return u
      }
      return "number" == o && e >= 10 && (e -= r) < 1e8 && e % 1 && (e = Math.round(1e4 * e) / 1e4), e
    }

    function c(t, n, a) {
      var s = e.PROJ.dataEnv;
      if (a && s) {
        ! function(t) {
          var n = i[t];
          if (n) {
            var o = n.colMap;
            if (!e.OBJ.isEmpty(o) && !r.__cfgName2DataEnvMap[t]) {
              var a = r.__cfgName2DataEnvMap[t] = {};
              for (var s in o)
                if ("$" != s) {
                  var u = s.replace(/\$[a-z0-9]+\$$/i, "");
                  if (u && u != s) {
                    var l = s.substring(u.length + 1, s.length - 1);
                    (a[l] = a[l] || {})[u] = s
                  }
                }
            }
          }
        }(t);
        var u = r.__cfgName2DataEnvMap[t],
          l = u ? u[s] : null;
        if (!e.OBJ.isEmpty(l))
          for (var f in l) {
            var c = a[l[f]];
            null != c && (a[f] = c)
          }
      }
      var p = o[t];
      if (p)
        for (var h = 0, d = p.length; h < d; h++) {
          var g = p[h];
          g && (a = g(t, n, a))
        }
      return a
    }

    function p(n, i, o, a, s, c) {
      c = c || s;
      var p = 0,
        h = i + "";
      e.STR.isNum(h) && (p = parseInt(h) % 100), i = e.STR.parseNumOrStr(h);
      var d = o.a,
        g = o.c,
        v = o.e,
        _ = o.b,
        y = {},
        m = s.$;
      for (var b in c)
        if ("$" != b) {
          if (r.mCfgKeySeparated) {
            if ("$" == b[0] && "-1" != h) continue;
            if ("$" != b[0] && "-1" == h) continue
          }
          var E = s[b],
            M = n[E],
            S = v[E] || 0;
          d && (M = f(M, (p + S) % 100, e.STR.isNum(h) ? parseInt(h) : null, !!o.f));
          var T = null != g ? g[E] : null;
          if (null == M) M = a ? a[E] : M;
          else if (T) {
            var O = t(M);
            if (1 == T && null != M && "number" == O) M -= l(S, 2);
            else if (2 == T && "number" == O) {
              var w = u[_];
              M = w && w[M] || M
            } else if (3 == T && d && "string" == O) M = e.CRYPTO.deCharCode("[" + M + "]", d);
            else if (4 == T && d && "string" == O) try {
              M = JSON.parse(e.CRYPTO.deCharCode("[" + M + "]", d))
            } catch (t) {}
          }
          null != M && (y[b] = M)
        } return m && null == y[m] && (y[m] = i), y
    }

    function h(t, o, a) {
      n && n(t);
      var u = i[t];
      if (!u) return null;
      var l = r.cacheEnabled && !!Object.freeze,
        f = u.list;
      if (!f) return null;
      l && (a = null);
      var h = u.colMap;
      if (!h) return null;
      for (var d = 0, g = f.length; d < g; d++) {
        var v = f[d];
        if (v) {
          var _ = v.v,
            y = v.d,
            m = _[o];
          if (m) {
            if (m.$$ || (m = c(t, o, m = p(m, o, u, y, h, r.cacheEnabled ? null : a)), r.cacheEnabled && (m.$$ = 1, l && e.OBJ.freeze(m), _[o] = m)), !a || !r.cacheEnabled) return m;
            var b = {};
            for (var E in a) b[E] = m;
            return l && e.OBJ.freeze(b), b
          }
        }
      }
      var M = s[t];
      return M ? M(t, o, a) : null
    }

    function d(t) {
      return "string" == typeof t && 0 == t.indexOf("${{") && t.indexOf("}}") == t.length - 2
    }

    function g(n, i) {
      if (!n) return n;
      e.lang || e.error("未开启国际化！"), d(n) || (n = "${{" + n + "}}");
      var o = e.lang && r.langCodeTranser ? r.langCodeTranser(n) : n;
      return null == i ? o : i instanceof Array ? 0 == i.length ? o : e.STR.format.apply(e.STR, [o].concat(i)) : "object" == t(i) ? e.STR.placeholder(o, i) : o
    }
    r.$reset = function() {
      i = {}, a = {}, u = {}
    }, r.cacheEnabled = !0, r.register = function(t) {
      if (t) {
        var r = t._;
        delete t._;
        var n = null;
        for (var o in r && r instanceof Array && r.length && (n = e.STR.genUk("cfg", !0), u[n] = r), t) {
          var a = t[o];
          if (a) {
            var s = a.a;
            s && (o = e.CRYPTO.deCharCode("[" + o + "]", s));
            var f = i[o] = i[o] || {
              a: s,
              list: []
            };
            n && (f.b = n), a.f && (f.f = 1);
            for (var c = ["c", "d", "m"], p = 0; p < c.length; p++) {
              var h = c[p],
                d = a[h];
              if (d) {
                if (s) try {
                  d = JSON.parse(e.CRYPTO.deCharCode("[" + d + "]", s))
                } catch (t) {}
                f[h] = d
              }
            }
            f.m ? f.colMap = f.m : f.colMap || (f.colMap = a.colMap), delete f.m;
            var g = f.colMap || {},
              v = f.e = {};
            for (var _ in g)
              if ("$" != _) {
                var y = g[_];
                v[y] = l(o + "#" + y, 2)
              } var m = a.list;
            if (m)
              for (var b = 0; b < m.length; b++) {
                var E = m[b];
                if (!e.OBJ.isEmpty(E)) {
                  if (s)
                    for (var M = ["d"], S = 0; S < M.length; S++) {
                      var T = M[S];
                      if (E[T]) try {
                        E[T] = JSON.parse(e.CRYPTO.deCharCode("[" + E[T] + "]", s))
                      } catch (t) {}
                    }
                  f.list.push(E)
                }
              }
          }
        }
      }
    }, r.registerTranser = function(t, e) {
      if (arguments.length > 1)(o[t] = o[t] || []).push(e);
      else if (arguments.length = 1)
        for (var r in t)(o[r] = o[r] || []).push(t[r])
    }, r.registerHandle = function(t, e) {
      s[t] = e
    }, r.doBeforeGet = function(t) {
      n = t
    }, r.get = h, r.__cfgName2DataEnvMap = {}, r.getMCfg = function(t, e) {
      return h(t, -1)
    }, r.each = function(t, r, o, s) {
      n && n(t);
      var u = i[t];
      if (u) {
        var l = u.list;
        if (l) {
          var f = a[t];
          if (!f) {
            f = [];
            for (var c = 0, p = l.length; c < p; c++) {
              var d = l[c];
              if (d) {
                var g = d.v,
                  v = Object.keys(g);
                f = f.concat(v)
              }
            }(f = a[t] = f).sort((function(t, r) {
              return e.STR.parseNumOrStr(t) > e.STR.parseNumOrStr(r) ? 1 : -1
            }))
          }
          for (var _ = 0, y = f.length; _ < y; _++) {
            var m = e.STR.parseNumOrStr(f[_]);
            if (-1 != m && 1 == r.call(o, h(t, m, s), m)) break
          }
        }
      }
    }, r.beginEach = function(t, e, r, n, i) {
      for (;;) {
        var o = h(t, e, i);
        if (!o) break;
        if (1 == r.call(n, o, e)) break;
        e++
      }
    }, r.eachSrc = function(t, r, o) {
      n && n(t);
      var a = i[t];
      if (a) {
        var s = a.list;
        if (s)
          for (var u = 0, l = s.length; u < l; u++) {
            var f = s[u];
            if (f) {
              var c = f.v;
              for (var p in c) {
                var h = e.STR.parseNumOrStr(p);
                if (-1 != h && 1 == r.call(o, c[p], h)) return
              }
            }
          }
      }
    }, r.has = function(t, e) {
      n && n(t);
      var r = i[t];
      if (!r) return !1;
      var o = r.list;
      if (!o) return !1;
      for (var a = 0, s = o.length; a < s; a++) {
        var u = o[a];
        if (u && null != u.v[e]) return !0
      }
      return !1
    }, r.length = function(t) {
      n && n(t);
      var e = i[t];
      if (e) {
        var r = e.list;
        if (r) {
          for (var o = 0, a = 0, s = r.length; a < s; a++) {
            var u = r[a].v;
            o += Object.keys(u).length
          }
          return o
        }
      }
    }, r.registerLangCodeTranser = function(t) {
      r.langCodeTranser = t
    }, r.LANGCODE_EXP = /\$\{\{[^\s\{\}]*\}\}/g, r.getLangCode = function(t) {
      return null == t ? null : t.match(r.LANGCODE_EXP)
    }, r.fillLangCodeStr = function(t) {
      var e = "" + t,
        n = r.getLangCode(t);
      if (n)
        for (var i = 0; i < n.length; i++) {
          var o = n[i];
          e = e.replace(o, g(o))
        }
      return e
    }, r.isLangCode = d, r.langCodeToTxt = g, e.D.registerLangCodeTranser((function(t) {
      var r = t.replace("${{", "").replace("}}", "");
      if (!e.lang) return r;
      var n = e.D.get("c_language", r);
      return n ? n[e.lang] || t : r
    })), r.convert = function(t, n, i, o, a, s) {
      var u = r.get(n, o),
        l = u ? u[i] : null;
      return null == (l = null == l ? a : l) ? (e.error("找不到配置表【" + n + "】的【" + o + "】的【" + i + "】列的数据！"), "") : s && null == (l = s(l)) ? (e.error("模板【" + t + "】对应的转换器的值转换器返回了null值！"), "") : t ? t.replace(/%s/gi, l) : l + ""
    }
  }(e.D || (e.D = {}))
}(u || (u = {})),
function(t) {
  ! function(e) {
    var r = {
        day: 864e5,
        hour: 36e5,
        min: 6e4,
        sec: 1e3,
        ms: 1
      },
      n = (new Date).getTimezoneOffset();
    e.__timezoneOffsetMs = 60 * n * 1e3, e.__standardTimezoneOffsetMs = 60 * n * 1e3 * -1, e.__localDeltaMinutes = 0;
    var i, o, a = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      s = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
      u = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      l = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      f = ["$$dateNum"];

    function c() {
      return t.PROJ.needToHandleDST && J && !t.OBJ.isEmpty(Y)
    }

    function p(t) {
      var r = t;
      if (t += e.__timezoneOffsetMs + e.__standardTimezoneOffsetMs, c()) {
        H || q();
        var n = N(r, Y, F),
          i = 0;
        null != n && (i = e.__standardTimezoneOffsetMs - 6e4 * n.timezoneOffset * -1, I(n), n = null), t -= i;
        var o = new Date(t);
        return i && (o.$$dateNum = k(T(o, "YYYY/MM/DD HH24:MI:SS:MS"))), o
      }
      return new Date(t)
    }

    function h(t) {
      if (!t) return null;
      if ("string" == typeof t) {
        var e = t;
        if (t.match(/^\d\d\d\d-\d\d-\d\dT\d\d:\d\d:\d\d.\d\d\dZ$/)) return p(new Date(t).getTime());
        (t.match(/^\d\d\d\d-[\d]{1,2}-[\d]{1,2}$/) || t.match(/^\d\d\d\d-[\d]{1,2}-[\d]{1,2} /)) && (e = t.replace(/\-/gi, "/"));
        var r = new Date(e);
        return c() && (r.$$dateNum = k(T(r, "YYYY/MM/DD HH24:MI:SS:MS"))), r
      }
      if ("number" == typeof t) return p(t);
      if (t instanceof Date) {
        for (var n = new Date(t.getTime()), i = 0, o = f.length; i < o; i++) {
          var a = f[i];
          null != t[a] && (n[a] = t[a])
        }
        return n
      }
      return null
    }

    function d(t) {
      if (e.__timezoneOffsetMs = 60 * (new Date).getTimezoneOffset() * 1e3, !(i = h(t))) {
        var r = (new Date).getTime();
        r += e.__timezoneOffsetMs + e.__standardTimezoneOffsetMs, i = new Date(r)
      }
      o = new Date
    }
    e.isNeedToHandleDST = function() {
      return c()
    }, e.setStandard = d;
    var g = 0;

    function v(e) {
      e = e || t.DATE.now();
      var r = g;
      r || (r = D(E()));
      var n = e - r;
      return e - n % 864e5 - (n < 0 ? 864e5 : 0)
    }

    function _(t) {
      if (t) return h(t);
      if (c()) return h(y());
      i || d();
      var e = (new Date).getTime() + i.getTime() - o.getTime();
      return new Date(e)
    }

    function y() {
      return i || d(), (new Date).getTime() + i.getTime() - o.getTime() - e.__timezoneOffsetMs - e.__standardTimezoneOffsetMs
    }

    function m(e, r) {
      var n = "%s" + (r = r || "-") + "%s" + r + "%s";
      return t.STR.format(n, e.getFullYear(), t.STR.fill(e.getMonth() + 1, "00"), t.STR.fill(e.getDate(), "00"))
    }

    function b(t) {
      return t.setHours(0), t.setMinutes(0), t.setSeconds(0), t.setMilliseconds(0), t
    }

    function E() {
      return c() ? _(T(_(), "YYYY/MM/DD")) : b(t.DATE.date())
    }

    function M(t) {
      return _(T(t, "YYYY/MM/DD"))
    }
    e.setStandardMidnight = function(t) {
      g = t
    }, e.getMidnightMs = v, e.date = _, e.dateByHMS = function(e, r) {
      var n;
      n = e instanceof Date ? e : _(e);
      for (var i = r.split(":"), o = 0; o < 3; ++o) {
        var a = i[o] || "";
        i[o] = t.STR.fill(a, "00")
      }
      return i[3] = t.STR.fill(i[3] || "", "000"), _(T(n, "YYYY/MM/DD") + " " + i.join(":"))
    }, e.now = function() {
      return c() ? y() : D(_())
    }, e.addSeconds = function(t, e) {
      return t.setSeconds(t.getSeconds() + e), t
    }, e.addMinutes = function(t, e) {
      return t.setMinutes(t.getMinutes() + e), t
    }, e.addHours = function(t, e) {
      return t.setHours(t.getHours() + e), t
    }, e.addDays = function(t, e) {
      return t.setDate(t.getDate() + e), t
    }, e.addMonths = function(t, e) {
      return t.setMonth(t.getMonth() + e), t
    }, e.isBefore = function(t, e) {
      return D(t) < D(e)
    }, e.isAfter = function(t, e) {
      return D(t) > D(e)
    }, e.toYMD = m, e.equalsDay = function(t, e) {
      return t instanceof Date && e instanceof Date && m(t) === m(e)
    }, e.clear = b, e.today = E, e.thatDay = M;
    e.format = function(t, e) {
      return T(t, e)
    };
    var S = {
      Y: [
        [4, "YYYY"],
        [2, "YY"]
      ],
      M: [
        [4, "MMMM"],
        [3, "MMM"],
        [2, "MM", "MS", "MI"],
        [1, "M"]
      ],
      D: [
        [4, "DDDD"],
        [3, "DDD"],
        [2, "DD"],
        [1, "D"]
      ],
      H: [
        [4, "HH24"],
        [2, "HH"],
        [1, "H"]
      ],
      S: [
        [2, "SS"],
        [1, "S"]
      ],
      P: [
        [2, "PP"],
        [1, "P"]
      ],
      L: [
        [3, "LLL"],
        [2, "LL"]
      ]
    };

    function T(t, e) {
      if (!t) return null;
      e = e || "YYYY/MM/DD HH24:MI:SS";
      var r, n = t.getHours(),
        i = t.getFullYear(),
        o = t.getMonth(),
        f = t.getMinutes(),
        c = t.getDay(),
        p = t.getDate(),
        h = t.getSeconds(),
        d = t.getMilliseconds(),
        g = n % 12 ? n % 12 : 12;
      r = d <= 9 ? "00" + d : d <= 99 ? "0" + d : "" + d;
      for (var v = [], _ = "", y = e.length, m = 0; m < y;) {
        var b = e[m],
          E = S[b];
        if (E) {
          for (var M = 0, T = 0; T < E.length; T++) {
            var O = E[T],
              w = O[0],
              D = e.substring(m, m + w);
            if (O.indexOf(D) > 0) {
              M = w, _ && (v.push(_), _ = ""), "YYYY" == D ? v.push(i) : "YY" == D ? v.push(String(i).slice(-2)) : "MMMM" == D ? v.push(s[o]) : "MMM" == D ? v.push(a[o]) : "MM" == D ? v.push((o + 1 > 9 ? "" : "0") + (o + 1)) : "M" == D ? v.push(o + 1) : "MS" == D ? v.push(r) : "MI" == D ? v.push((f > 9 ? "" : "0") + f) : "DDDD" == D ? v.push(l[c]) : "DDD" == D ? v.push(u[c]) : "DD" == D ? v.push((p > 9 ? "" : "0") + p) : "D" == D ? v.push(p) : "HH24" == D ? v.push((n > 9 ? "" : "0") + n) : "HH" == D ? v.push((g > 9 ? "" : "0") + g) : "H" == D ? v.push(g) : "SS" == D ? v.push((h > 9 ? "" : "0") + h) : "S" == D ? v.push(h) : "PP" == D ? v.push(n >= 12 ? "PM" : "AM") : "P" == D ? v.push(n >= 12 ? "pm" : "am") : "LLL" != D && "LL" != D || v.push(r);
              break
            }
          }
          if (M) {
            m += M;
            continue
          }
        }
        _ += b, ++m
      }
      return _ && v.push(_), v.join("")
    }

    function O(r) {
      return new Date(t.DATE.getTime(r) + 6e4 * e.__localDeltaMinutes)
    }

    function w(t, e, n, i) {
      var o = r[n = n || "ms"];
      if (null == o) throw "minusResultType【" + n + "】有误，请检查！";
      i = i || "floor";
      var a = (D(t) - D(e)) / o;
      if (!a || "origin" == i) return a;
      var s = a > 0 ? 1 : -1;
      return a = Math.abs(a), (a = "ceil" == i ? Math.ceil(a) : "round" == i ? Math.round(a) : Math.floor(a)) * s
    }

    function D(t) {
      var r = t.getTime() - e.__timezoneOffsetMs - e.__standardTimezoneOffsetMs,
        n = t.$$dateNum;
      if (n && c()) {
        H || q();
        var i = x(n, Y);
        null != i && (r += e.__standardTimezoneOffsetMs - 6e4 * i.timezoneOffset * -1, I(i), i = null)
      }
      return r
    }
    e.fmt = T, e.fmtLocal = function(t, e) {
      return T(O(t), e)
    }, e.toLocal = O, e.toHMS = function(t) {
      var e = Math.floor(t / 36e5);
      t -= 1e3 * e * 60 * 60;
      var r = Math.floor(t / 6e4);
      return t -= 1e3 * r * 60, [e, r, Math.floor(t / 1e3)]
    }, e.minus = w, e.getSensoryDays = function(t, e) {
      return w(t = M(t), e = M(e), "day", "round")
    }, e.getDaysBetween = function(t, e) {
      return parseInt((D(t) - D(e)) / 864e5)
    }, e.getHoursBetween = function(t, e) {
      return parseInt((D(t) - D(e)) / 36e5)
    }, e.getMinutesBetween = function(t, e) {
      return parseInt((D(t) - D(e)) / 6e4)
    }, e.getSecondsBetween = function(t, e) {
      return parseInt((D(t) - D(e)) / 1e3)
    }, e.getMillisecondsBetween = function(t, e) {
      return parseInt(D(t) - D(e))
    }, e.compare = function(e, r) {
      if (null == e) throw "要比较的Date不能为null";
      if (t.OBJ.isEmpty(r)) return !0;
      var n = {},
        i = D(e);
      if (null != r.gt && (n.gt = D(r.gt)), null != r.gte && (n.gte = D(r.gte)), null != r.lt && (n.lt = D(r.lt)), null != r.lte && (n.lte = D(r.lte)), null != r.eq && (n.eq = D(r.eq)), null != r.ne && (n.ne = D(r.ne)), null != r.in)
        for (var o = r.in, a = n.in = [], s = 0, u = o.length; s < u; s++) {
          var l = o[s];
          l && a.push(l.getTime())
        }
      if (null != r.nin)
        for (var f = r.nin, c = n.nin = [], p = 0, h = f.length; p < h; p++) {
          var d = f[p];
          d && c.push(d.getTime())
        }
      return t.NUM.compare(i, n)
    }, e.getTime = D;
    var C = [];

    function R() {
      return C.length ? C.pop() : {
        isDST: !0,
        timezoneOffset: 0
      }
    }

    function I(t) {
      C.length < 5 && (t.isDST = !0, t.timezoneOffset = 0, C.push(t))
    }

    function x(e, r) {
      if (!r || t.OBJ.isEmpty(r.splitMap)) return null;
      var n = null;
      if ("number" == typeof e) n = e;
      else {
        if ("string" != typeof e) throw "judgeDST的参数格式有误！";
        n = k(e)
      }
      var i = Math.floor(n / 1e13),
        o = r.splitMap[i];
      if (!o || !o.length) return null;
      for (var a = R(), s = null, u = 0, l = o.length; u < l; u++) {
        var f = o[u];
        f.isDST && (s = f)
      }
      for (var c = 0, p = o.length; c < p; c++) {
        var h = o[c];
        if (n < h.dateNum) {
          a.isDST = !h.isDST, a.timezoneOffset = h.timezoneOffset, a.timezoneOffset += a.isDST ? -60 : 60;
          break
        }
        a.isDST = !!h.isDST, a.timezoneOffset = h.timezoneOffset
      }
      return a.isDST && n >= s.dateNum && n - s.dateNum < 1e7 && (a.timezoneOffset += 60), a
    }

    function N(e, r, n) {
      if (!r || t.OBJ.isEmpty(r.splitMap) || !n) return null;
      for (var i = r.splitMap, o = null, a = 0, s = n.length; a < s; a++) {
        var u = i[n[a]];
        if (u && u.length) {
          o = R();
          for (var l = !1, f = 0, c = u.length; f < c; f++) {
            var p = u[f];
            p.isDST
          }
          for (var h = 0, d = u.length; h < d; h++) {
            var g = u[h];
            if (e < g.ms - (g.isDST ? 0 : 36e5)) {
              o.isDST = !g.isDST, o.timezoneOffset = g.timezoneOffset, o.timezoneOffset += o.isDST ? -60 : 60, l = !0;
              break
            }
            o.isDST = !!g.isDST, o.timezoneOffset = g.timezoneOffset
          }
          if (l) break
        }
      }
      return o
    }
    e.judgeDST = x, e.judgeDST_ms = N, e.getDaysOfMonth = function(e) {
      var r = _(e),
        n = r.getFullYear(),
        i = n,
        o = r.getMonth() + 1,
        a = o + 1;
      13 == a && (i += 1, a = 1);
      var s = n + "/" + t.STR.fill(o, "00") + "/01",
        u = i + "/" + t.STR.fill(a, "00") + "/01",
        l = new Date(s);
      return w(new Date(u), l, "day", "round")
    };
    var P = {
        year: 1,
        month: 2,
        date: 3,
        hour: 4,
        min: 5,
        sec: 6
      },
      A = [100, 100, 100, 100, 100, 100, 1e3],
      $ = ["", "/", "/", " ", ":", ":", ":"],
      B = ["00", "00", "00", "00", "00", "00", "000"],
      L = [];

    function k(t, e) {
      e = e || "ms";
      for (var r = [1, 1, 1, 0, 0, 0, 0], n = 0, i = (t = t.replace(/\-/gi, "/")).split(" "), o = i[0].trim().split("/"), a = (i[1] || "").trim(), s = 0; s < 3; ++s) {
        var u = (o[s] || "").trim();
        u && (r[s] = parseInt(u))
      }
      if (a)
        for (var l = a.split(":"), f = 0; f < 4; ++f) {
          var c = (l[f] || "").trim();
          c && (r[3 + f] = parseInt(c))
        }
      for (var p = 1, h = r.length - (P[e] || r.length), d = r.length - 1; d >= 0; d--) --h >= 0 || (n += r[d] * p, p *= A[d]);
      return n
    }
    e.getDateNum = k, e.fmtDateNum = function(e, r) {
      var n = A.length - (P[r = r || "ms"] || A.length),
        i = e;
      L.length = 0;
      for (var o = A.length - 1; o >= 0; o--) {
        n--;
        var a = A[o];
        n < 0 && L.push(t.STR.fill(i % a, B[o]), $[o]), i = Math.floor(i / a)
      }
      L.push(i), L.reverse();
      var s = L.join("");
      return L.length = 0, s
    };
    var G, J = !1,
      H = null,
      Y = null,
      F = null;

    function j(t) {
      for (var e = new Date(t + "/01/01"), r = [], n = 1; n <= 12; ++n) {
        var i = new Date(12 == n ? t + 1 + "/01/01" : t + "/" + (n + 1) + "/01"),
          o = i.getTime() - e.getTime(),
          a = Math.round(o / 864e5);
        if (o % 864e5 != 0)
          for (var s = t + "/" + n + "/01", u = new Date(s), l = 1; l <= a; ++l) {
            var f = l == a ? t + "/" + (n + 1) + "/01" : t + "/" + n + "/" + (l + 1),
              c = new Date(f);
            if (0 != 864e5 - (c.getTime() - u.getTime())) {
              for (var p = s + " 00:00:00", h = new Date(p), d = 1; d <= 24; ++d) {
                var g = 24 == d ? f : s + " " + d + ":00:00",
                  v = new Date(g),
                  _ = v.getTime() - h.getTime();
                if (_ < 36e5 ? (console.log(g, h, -1), r.push({
                    isDST: 1,
                    ms: v.getTime(),
                    dateNum: k(p),
                    timezoneOffset: h.getTimezoneOffset()
                  })) : _ > 36e5 && (console.log(g, 11), r.push({
                    isDST: 0,
                    ms: v.getTime(),
                    dateNum: k(g),
                    timezoneOffset: v.getTimezoneOffset()
                  })), 36e5 != _) break;
                p = g, h = v
              }
              break
            }
            s = f, u = c
          }
        e = i
      }
      return r
    }

    function V(t) {
      var e = (new Date).getTimezoneOffset();
      G != e && (H = null), null == H && (H = {
        splitMap: {},
        timezoneOffset: (new Date).getTimezoneOffset()
      }), G = e;
      var r = H.splitMap,
        n = r[t];
      return n || (n = r[t] = j(t)), n
    }

    function U() {
      if (t.OBJ.isEmpty(Y)) J = !1;
      else {
        if (!H) return;
        var e = H.splitMap,
          r = Y.splitMap;
        if (t.OBJ.isEmpty(e) && t.OBJ.isEmpty(r)) J = !1;
        else
          for (var n in J = !0, e) {
            var i = e[n],
              o = r[n];
            if (o) {
              for (var a = 0, s = i.length; a < s; a++) {
                var u = i[a],
                  l = o[a];
                if (!u || !l) break;
                if (u.ms == l.ms) {
                  J = !1;
                  break
                }
              }
              break
            }
          }
      }
    }

    function q() {
      for (var t = (new Date).getFullYear(), e = t - 4; e <= t + 2; ++e) V(e);
      U()
    }
    e.calDSTSplitInfoListByYear = j, e.getDSTSplitInfoListByYear = V, e.initLocalDST = q, e.rsetLocalDST = function() {
      H = null, q()
    }, e.getLocalDST = function() {
      return H || q(), t.OBJ.$clone(H)
    }, e.setStandardDST = function(t) {
      F = null, (Y = t) && Y.splitMap && (F = Object.keys(Y.splitMap).sort()), U()
    }, e.getStandardDST = function() {
      return Y ? t.OBJ.$clone(Y) : null
    }, q(), e.check = function(t, e, r, n, i, o, a) {
      if ((a = a || []).length = 0, a[0] = 0, !e) return a[0] = 1, a;
      if (i = i || 0, r.length <= i || t < e) return a;
      (n = n || 0) < 0 && (n = 0);
      for (var s = v(t), u = i; u < r.length; u++) {
        var l = r[u],
          f = s + 36e5 * l[0] + 6e4 * (l[1] || 0),
          c = f - t;
        if (c - n > 0) return a[1] = f, a[2] = c, a[3] = u, a;
        if (!o && f >= e) return a[0] = 1, a[1] = f, a[2] = c, a[3] = u, a
      }
      var p = s + 864e5 + 36e5 * r[i][0] + 6e4 * (r[i][1] || 0);
      return a[1] = p, a[2] = p - t, a[3] = i, a
    }
  }(t.DATE || (t.DATE = {}))
}(u || (u = {})),
function(e) {
  ! function(r) {
    r.genKeyWhenSetSingleEnabled = !1, r.parseDateEnabled = !1, r.dsMapDisabled = !1, r.DSMAP_EXP = /^\{[\s]*\[[\s]*[_$0-9a-z]+[\s]*:[\s]*[a-z]+[\s]*\][\s]*:[\s]*[._$0-9a-z]+[\s]*\}(\[\])*$/i;
    var n = /^\{[\s]*\[[\s]*[_$0-9a-z]+[\s]*:[\s]*[a-z]+[\s]*\][\s]*:[\s]*/i,
      i = /[\s]*\}(\[\])*$/i,
      o = {
        any: 1,
        number: 1,
        boolean: 1,
        string: 1,
        Date: 1
      };

    function a(t) {
      var e = r._finalKeyMap[t];
      if (e) return e;
      var n = r._keyMap[t] || {},
        i = t.lastIndexOf("."),
        o = i > 0 ? t.substring(0, i) : null;
      for (var u in e = {}, n) {
        var l = n[u] + "",
          f = l.indexOf(":"),
          c = l,
          p = null;
        f >= 0 && (c = l.substring(0, f), p = l.substring(f + 1, l.length)), e[u] = {
          fullDsName: s(p, o),
          ns: o,
          srcMiniKey: c,
          miniKey: c,
          defKey: p,
          depth: 0
        }
      }
      var h = r._extendsFullNameMap[t],
        d = r._extendsMap[t];
      if (!h && d) {
        for (var g = o; g;) {
          var v = g + "." + d;
          if (r._keyMap[v]) {
            d = v;
            break
          }
          var _ = g.lastIndexOf(".");
          if (_ < 0) break;
          g = g.substring(0, _)
        }
        h = r._extendsFullNameMap[t] = d
      }
      if (h) {
        var y = a(h);
        for (var m in y)
          if (!e[m]) {
            var b = y[m];
            e[m] = {
              fullDsName: b.fullDsName,
              ns: b.ns,
              srcMiniKey: b.srcMiniKey,
              defKey: b.defKey,
              depth: b.depth + 1,
              miniKey: b.depth + 1 + ":" + b.srcMiniKey
            }
          }
      }
      return r._finalKeyMap[t] = e, e
    }

    function s(t, e) {
      if (!t) return t;
      if (t = t.replace(/\[\]/g, ""), o[t]) return t;
      for (;;) {
        var n = e + "." + t;
        if (r._keyMap[n]) {
          t = n;
          break
        }
        var i = e.lastIndexOf(".");
        if (i < 0) break;
        e = e.substring(0, i)
      }
      return t
    }
    r._keyMap = {}, r._ignoreMap = {}, r._extendsMap = {}, r._extendsFullNameMap = {}, r._name2FullName = {}, r._fullKeyMap = {}, r._finalKeyMap = {}, r.setKeyMap = function(t) {
      for (var e in t) r._keyMap[e] = t[e]
    }, r.getKeyInfo = a, r.getKeys = function(t) {
      var e = a(t);
      return Object.keys(e)
    }, r.each = function(t) {
      for (var e in r._keyMap) t(e, a(e))
    }, r.setSingle = function(t, n, i) {
      var o = r._keyMap[t] = r._keyMap[t] || {};
      if (n) {
        var a = null;
        if (r.genKeyWhenSetSingleEnabled) {
          var s = t.split(".");
          a = globalThis;
          for (var u = 0, l = s.length; u < l; u++) {
            var f = s[u];
            u == l - 1 && (a = a.DS_KEY = a.DS_KEY || {}), a = a[f] = a[f] || {}
          }
        }
        for (var c in n) {
          var p = n[c];
          o[c] = p, a && (a[c] = c)
        }
      }
      e.OBJ.merge(o, n), r._finalKeyMap[t] = null, i && (r._extendsMap[t] = i)
    }, r.getFullDsName = s, r.setIgnore = function(t, n) {
      r._ignoreMap[t] = e.OBJ.merge(r._ignoreMap[t] || {}, n)
    }, r.enCode = function o(u, l, f, c) {
      if (!l) return u;
      if (!u) return u;
      if (u instanceof Array) {
        for (var p = [], h = 0, d = u.length; h < d; h++) p[h] = o(u[h], l, f, c);
        return p
      }
      if ("INumMap" == l) return u;
      if (!r.dsMapDisabled && l.match(r.DSMAP_EXP)) {
        if (u instanceof Date) return null;
        if ("object" == t(u)) {
          var g = {},
            v = l.replace(n, "").replace(i, "").trim();
          for (var _ in v = s(v, c), u) g[_] = o(u[_], v, f);
          return g
        }
        return null
      }
      if ("{" == l[0] && "}" == l[l.length - 1]) return u;
      if ("object" == t(u)) {
        if ("Date" == l) return e.DATE.getTime(e.DATE.date(u));
        var y = a(l),
          m = {},
          b = r._ignoreMap[l];
        for (var E in y)
          if (!b || !b[E]) {
            var M = y[E],
              S = f ? E : M.miniKey,
              T = M.fullDsName,
              O = u[E];
            void 0 !== O && (m[S] = null == O ? O : T ? o(O, T, f, M.ns) : O)
          } return m
      }
      return "Date" == l ? e.DATE.getTime(e.DATE.date(u)) : u
    }, r.deCode = function o(u, l, f, c) {
      if (!l) return u;
      if (!u) return u;
      if (u instanceof Date) return u;
      if (u instanceof Array) {
        for (var p = [], h = 0, d = u.length; h < d; h++) p[h] = o(u[h], l, f, c);
        return p
      }
      var g = t(u);
      if (!r.dsMapDisabled && l.match(r.DSMAP_EXP)) {
        if (u instanceof Date) return null;
        if ("object" == g) {
          var v = {},
            _ = l.replace(n, "").replace(i, "").trim();
          for (var y in _ = s(_, c), u) v[y] = o(u[y], _, f);
          return v
        }
        return null
      }
      if ("INumMap" == l) return u;
      if ("{" == l[0] && "}" == l[l.length - 1]) return u;
      if ("object" == g) {
        var m = a(l),
          b = {},
          E = r._ignoreMap[l];
        for (var M in m)
          if (!E || !E[M]) {
            var S = m[M],
              T = f ? M : S.miniKey,
              O = S.fullDsName,
              w = u[T];
            void 0 !== w && (b[M] = null == w ? w : O ? o(w, O, f, S.ns) : w)
          } return b
      }
      return "Date" == l || r.parseDateEnabled && "string" == g && u.match(/^\d\d\d\d-\d\d-\d\dT\d\d:\d\d:\d\d.\d\d\dZ$/) ? e.DATE.date(u) : u
    }
  }(e.DS || (e.DS = {}))
}(u || (u = {})),
function(t) {
  ! function(e) {
    t.LOG.initLogger(t.ITEM, "mo.ITEM");
    var r = {};

    function n(t, e) {
      r[t] = e
    }
    e.registerRule = n, e.cal = function(e) {
      var n = null;
      if ("string" == typeof e ? n = t.STR.toNumsList(e) : e instanceof Array && (n = t.OBJ.$clone(e)), 0 == (n = n || []).length) return [];
      var i = n[0];
      if (0 == i.length) return [];
      var o = 0;
      1 == i.length && (o = i[0], (n = [].concat(n)).shift());
      var a = r[o];
      if (!a) throw t.STR.format("未配置类型为【%s】的物品规则！", o);
      return a(n)
    }, e.toObj = function(t) {
      for (var e = {}, r = 0, n = t.length; r < n; r++) {
        var i = t[r];
        e[i.id] = (e[i.id] || 0) + i.num
      }
      return e
    }, e.toStr = function(t) {
      for (var e = [], r = 0, n = t.length; r < n; r++) {
        var i = t[r];
        e.push(i.id + "," + i.num)
      }
      return e.join(";")
    }, e.add = function(t, e, r) {
      if (null != e && r) {
        for (var n = 0, i = t.length; n < i; n++) {
          var o = t[n];
          if (o.id == e) return void(o.num = (o.num || 0) + r)
        }
        var a = {};
        a.id = e, a.num = r, t.push(a)
      }
    }, n(0, (function(t) {
      for (var e = [], r = 0, n = t.length; r < n; r++) {
        var i = t[r];
        if (i && !(i.length <= 1)) {
          var o = i[0],
            a = i[1],
            s = i[2];
          if (a && !(null != s && s / 1e4 < Math.random())) {
            var u = {};
            u.id = o, u.num = a, u.index = r, u.src = i, e.push(u)
          }
        }
      }
      return e
    })), n(1, (function(e) {
      var r = [],
        n = 1,
        i = !1,
        o = e[e.length - 1];
      1 == o.length && (n = o[0]), (n = n || 1) < 0 && (i = !0, n *= -1);
      for (var a = [], s = [], u = 0, l = e.length; u < l; u++) {
        var f = e[u];
        if (f && !(f.length <= 1)) {
          var c = f[0],
            p = f[1];
          if (null != f[2]) a.push(f), s.push(u);
          else {
            var h = {};
            h.id = c, h.num = p, h.index = u, h.src = f, r.push(h)
          }
        }
      }
      for (var d = 0; d < n && 0 != a.length; d++) {
        for (var g = [], v = 0; v < a.length; v++) {
          var _ = a[v];
          g.push(_[2])
        }
        var y = t.NUM.calWeight(g);
        if (!(y < 0)) {
          var m = a[y],
            b = {};
          b.id = m[0], b.num = m[1], b.index = s[y], b.src = m, r.push(b), i && a.splice(y, 1)
        }
      }
      return r
    })), n(2, (function(e) {
      var r = [],
        n = e[0];
      if (!n) return [];
      var i = n[0],
        o = n[1] || 0,
        a = n[2] || 0,
        s = o;
      if (o <= 0 || a <= 0) return [];
      for (; a > 0;) {
        var u = {},
          l = o - s;
        a > 1 && (l = Math.floor(s / a * t.NUM.rand(50, 125) / 100)), u.id = i, u.num = Math.max(1, l), r.push(u), s = o - l, a--
      }
      return r
    })), e.inc = function(t) {
      for (var e = [], r = 1; r < arguments.length; r++) e[r - 1] = arguments[r];
      for (var n = {}, i = 0, o = (t = t || []).length; i < o; i++) {
        var a = t[i];
        if ("number" != typeof a[1]) throw "请确保每项的数据格式是： [num, num] 的数组！";
        null == n[a[0]] && (n[a[0]] = i)
      }
      for (var s = 0, u = e.length; s < u; s++)
        for (var l = e[s], f = 0, c = l.length; f < c; f++) {
          var p = l[f],
            h = p[0],
            d = p[1],
            g = n[h];
          if ("number" != typeof d) throw "请确保每项的数据格式是： [num, num] 的数组！";
          if (null == g) t.push([h, d]), n[h] = t.length - 1;
          else {
            var v = t[g];
            v[1] = v[1] + d
          }
        }
      return t
    }, e.multiply = function(t, e) {
      for (var r = [], n = 0, i = t.length; n < i; n++) {
        var o = t[n];
        r.push([o[0], o[1] * e])
      }
      return r
    }
  }(t.ITEM || (t.ITEM = {}))
}(u || (u = {})),
function(n) {
  ! function(i) {
    var o = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return r(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this.args = []
      }, e.prototype._transDInfo = function(t) {
        return null == t ? null : t.$cfg && t.$col && null != t.$id ? (n.D.get(t.$cfg, t.$id) || {})[t.$col] : t
      }, e.prototype.getDisplayMsg = function() {
        var t = this,
          e = t.msg;
        e || (e = t.code);
        var r = t.param;
        if (r) {
          for (var i in r = n.OBJ.merge({}, r)) {
            var o = t._transDInfo(r[i]);
            null != o && (r[i] = o)
          }
          return n.STR.placeholder(e + "", r)
        }
        for (var a = t.args || [], s = 0; s < a.length; s++) a[s] = t._transDInfo(a[s]);
        return n.STR.fmt.apply(n.STR, [e].concat(t.args || []))
      }, e
    }(n.Emitter);
    o.ON_OK = "ON_OK", o.ON_CANCEL = "ON_CANCEL", i.Msg = o, e(o.prototype, "mo.MSG.Msg");
    var a = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return r(i, e), i.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this);
        var t = this;
        this._defaultType = 0, this._creatorMap = {}, this._creatorMap4Code = {}, this._msgCode2DisplayHandler = {}, this.onTranslate((function(e) {
          var r = n.D.get(t.cfgName || "c_msgCode", e),
            i = new n.MSG.Msg;
          return r ? (i.msg = n.lang ? n.D.langCodeToTxt(r.langCode) : r.text, null == i.msg && (i.msg = r.text), i.code = e, i.type = r.type, i.cfg = r) : i.msg = e, i
        }))
      }, i.prototype.setDefaultType = function(t) {
        this._defaultType = t
      }, i.prototype.register = function(t, e, r) {
        this._creatorMap[t] = [e, r]
      }, i.prototype.registerByCode = function(t, e, r) {
        this._creatorMap4Code[t] = [e, r]
      }, i.prototype.onTranslate = function(t, e) {
        this._onTranslate = t, this._onTranslateCtx = e
      }, i.prototype.onDisplay = function(t, e) {
        this._msgCode2DisplayHandler[t] = e
      }, i.prototype.show = function(e) {
        for (var r = [], i = 1; i < arguments.length; i++) r[i - 1] = arguments[i];
        if (n.SYS.isNodeJs) return null;
        for (var a, s, u, l, f = this._onTranslate, c = this._onTranslateCtx, p = this._creatorMap4Code, h = this._creatorMap, d = this._defaultType, g = []; r.length > 0 && "function" != typeof r[0];) g.push(r.shift());
        if (r.length > 0 && "function" == typeof r[0] && (s = r.shift()), r.length > 0 && "function" == typeof r[0] && (u = r.shift()), r.length > 0 && (l = r.shift()), e instanceof o) a = e;
        else if ("object" == t(e)) {
          if (a = new o, n.OBJ.merge(a, e), !a.msg && a.code)
            if (f) {
              var v = f.call(c, a.code);
              v && (a.msg = v.msg, null == a.type && (a.type = v.type))
            } else n.warn("msg---\x3e", a), n.error("请先注册消息转换器！")
        } else {
          if (!f) return n.warn("msg---\x3e", e, g), n.error("请先注册消息转换器！"), null;
          a = f.call(c, e)
        }
        if (g.length > 0) {
          var _ = g[0];
          1 == g.length && "object" == t(_) ? a.param = a.param ? n.OBJ.merge(a.param, _) : _ : a.args = g
        }
        s && a.on(o.ON_OK, s, l), u && a.on(o.ON_CANCEL, u, l);
        var y = a.type || d,
          m = null;
        if (null == a.code && (a.code = a.msg), this.emit(a.code + "", a), a.code && (m = p[a.code]), !m && !(m = h[y])) {
          if (n.warn(a.getDisplayMsg()), n.warn("未注册type为【%s】的消息创建器！", y), y == d) return null;
          if (!(m = h[d])) return null
        }
        var b = m[0].call(m[1], a);
        if (!b) return null;
        b.msg = a;
        var E = this._msgCode2DisplayHandler[a.code];
        return E && E(b), b.show(), b
      }, i.prototype.confirm = function(t, e, r, n) {
        var i = this._handler_confirm;
        i ? i(t, e, r, n) : console.error("请先注册confirm实现！")
      }, i.prototype.registerConfirm = function(t) {
        this._handler_confirm = t
      }, i.prototype.success = function(t) {
        var e = this._handler_success;
        e ? e(t) : console.error("请先注册success实现！")
      }, i.prototype.registerSuccess = function(t) {
        this._handler_success = t
      }, i
    }(n.Emitter);
    i.Mgr = a, e(a.prototype, "mo.MSG.Mgr"), i.mgr = new a, i.codeEmitter = i.mgr;
    var s = {};

    function u(t, e) {
      s[t] = e
    }
    i.getMgr = function(t) {
      return s[t]
    }, i.registerMgr = u, u("default", i.mgr), i.setDefaultType = function(t) {
      i.mgr.setDefaultType(t)
    }, i.register = function(t, e, r) {
      i.mgr.register(t, e)
    }, i.registerByCode = function(t, e, r) {
      i.mgr.registerByCode(t, e)
    }, i.onTranslate = function(t, e) {
      i.mgr.onTranslate(t, e)
    }, i.show = function(t) {
      for (var e = [], r = 1; r < arguments.length; r++) e[r - 1] = arguments[r];
      return i.mgr.show.apply(i.mgr, arguments)
    }, i.onDisplay = function(t, e) {
      i.mgr.onDisplay(t, e)
    }, i.confirm = function(t, e, r, n) {
      return i.mgr.confirm.apply(i.mgr, arguments)
    }, i.registerConfirm = function(t) {
      i.mgr.registerConfirm(t)
    }, i.success = function(t) {
      return i.mgr.success(t)
    }, i.registerSuccess = function(t) {
      i.mgr.registerSuccess(t)
    }
  }(n.MSG || (n.MSG = {}))
}(u || (u = {})),
function(t) {
  var e, r;
  e = t.NUM || (t.NUM = {}), r = Math.PI / 180, e.DEG_TO_RAD = r, e.rand = function(t, e) {
    var r = Math.random();
    1 == arguments.length && (e = t, t = 0);
    var n = e - t + 1;
    return t - 1 + Math.ceil(r * n)
  }, e.c3b = function(t, e, r) {
    var n = t.toString(16),
      i = e.toString(16),
      o = r.toString(16);
    return parseInt((t < 16 ? "0" + n : n) + (e < 16 ? "0" + i : i) + (r < 16 ? "0" + o : o), 16)
  }, e.c3bStr = function(t, e, r) {
    var n = t.toString(16),
      i = e.toString(16),
      o = r.toString(16);
    return "#" + (t < 16 ? "0" + n : n) + (e < 16 ? "0" + i : i) + (r < 16 ? "0" + o : o)
  }, e.toArgb = function(e, r) {
    r ? r.length = 0 : r = [], e = Math.min(4294967295, Math.max(0, e));
    var n = t.STR.fill(e.toString(16), "00000000");
    return r[0] = parseInt("0x" + n[0] + n[1]), r[1] = parseInt("0x" + n[2] + n[3]), r[2] = parseInt("0x" + n[4] + n[5]), r[3] = parseInt("0x" + n[6] + n[7]), r
  }, e.hexToInt = function(t) {
    return 0 == t.indexOf("0x") || (t = 0 == t.indexOf("#") ? t.replace(/^#/, "0x") : "0x" + t), parseInt(t)
  }, e.calWeight = function(t, e) {
    if (!t || 0 == t.length) return -1;
    for (var r = 0, n = [], i = 0, o = t.length; i < o; i++) {
      var a = t[i];
      e && -1 != e.indexOf(i) && (a = 0), a <= 0 ? n.push(-1) : (r += a, n.push(r))
    }
    if (!r) return -1;
    for (var s = Math.random(), u = 0, l = n.length; u < l; u++) {
      var f = n[u];
      if (!(f <= 0) && f / r >= s) return u
    }
    return -1
  }, e.compare = function(e, r) {
    return !(!t.OBJ.isEmpty(r) && (null != r.gte && r.gte > e || null != r.gt && r.gt >= e || null != r.lte && r.lte < e || null != r.lt && r.lt <= e || null != r.eq && r.eq != e || null != r.ne && r.ne == e || null != r.in && r.in.indexOf(e) < 0 || null != r.nin && r.nin.indexOf(e) >= 0))
  }, e.lerp = function(t, e, r) {
    return t + (e - t) * r
  }, e.approx = function(t, e, r) {
    return Math.abs(t - e) <= Math.abs(t - r) ? e : r
  }, e.clamp = function(t, e, r) {
    var n = e;
    return e > r && (e = r, r = n), t < e ? e : t > r ? r : t
  }, e.epsilon = function(t, e) {
    return Math.abs(t) <= (e ? Number.EPSILON : 1e-11)
  }, e.equals = function(t, e, r) {
    return Math.abs(t - e) <= (r ? Number.EPSILON : 1e-11)
  }, e.skew = function(t, e, n) {
    var i = e %= 360,
      o = (t %= 360) - e;
    n && (n.length = 0), (n || []).length = 0;
    var a = 0,
      s = 1,
      u = 0,
      l = 1,
      f = i;
    if (o) {
      var c = 90 - o,
        p = c / 2 * r,
        h = Math.tan(p);
      a = 45, s = h, u = -c, l = Math.sin(p) / h / Math.sin(45 * r), f = i + c / 2
    }
    return [a, s, u, l, f]
  }
}(u || (u = {})),
function(e) {
  var r;
  (r = e.OBJ || (e.OBJ = {})).newModeEnabled_getItems = !1, r.inc = function() {
    for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
    if (0 == t.length) return {};
    for (var r = t.shift(), n = 0, i = t.length; n < i; n++) {
      var o = t[n];
      for (var a in o) r[a] = (r[a] || 0) + (o[a] || 0)
    }
    return r
  }, r.getDiff = function(t, e) {
    var r = {};
    if (e)
      for (var n in e) {
        var i = e[n];
        i != t[n] && (r[n] = i)
      }
    return r
  }, r.getInc = function(t, e) {
    var r = {};
    if (e)
      for (var n in e) {
        var i = (e[n] || 0) - (t[n] || 0);
        i && (r[n] = i)
      }
    return r
  }, r.sort = function r(n, i) {
    if (!n || Array.isArray(n) || "object" != t(n)) return n;
    var o = Object.keys(n),
      a = !1,
      s = !1;
    if (i)
      for (var u = 0; u < o.length; u++) {
        var l = o[u];
        e.STR.isNum(l) ? (a = !0, o[u] = e.STR.parseNumOrStr(l)) : s = !0
      }
    a ? o.sort((function(t, r) {
      return e.ARR.$keySorter(s, t, r)
    })) : o.sort();
    for (var f = [], c = 0; c < o.length; c++) {
      var p = o[c];
      f.push([p + "", r(n[p])])
    }
    return f
  }, r.getItems = function(e, n) {
    if (!e) return null;
    var i = {};
    if (e instanceof Array) {
      null == n && (n = !!r.newModeEnabled_getItems);
      for (var o = 0, a = e.length; o < a; o++) {
        var s = e[o];
        s instanceof Array && s.length >= 2 && "number" == typeof s[1] && (i[s[0]] = n ? (i[s[0]] || 0) + s[1] : s[1])
      }
      return i
    }
    if ("object" == t(e)) {
      for (var u in e) {
        var l = e[u];
        "number" == typeof l && (i[u] = l)
      }
      return i
    }
    return null
  }, r.eachItems = function(e, r) {
    if (e)
      if (e instanceof Array)
        for (var n = 0, i = e.length; n < i; n++) {
          var o = e[n];
          if (o instanceof Array && o.length >= 2 && "number" == typeof o[1] && 1 == r(o[0] + "", o[1])) return
        } else if ("object" == t(e))
          for (var n in e)
            if ("number" == typeof(i = e[n]) && 1 == r(n, i)) return
  }, r.toJsContent = function r(n) {
    if (null == n) return "null";
    if (n instanceof Array) {
      for (var i = [], o = 0, a = n.length; o < a; o++) {
        var s = n[o];
        i.push(r(s))
      }
      return "[" + i.join(",") + "]"
    }
    if ("object" == t(n)) {
      for (var u in o = [], n)
        if (null != n[u]) {
          var l = e.STR.isNum(u),
            f = e.STR.isNum(u[0]),
            c = "-" == u[0] || "+" == u[0] || !l && f ? '"' + u + '"' : u;
          (0 == u.indexOf("0") || u.match(/[^$a-z0-9_]/gi)) && (c = '"' + u + '"'), o.push(c + ":" + r(n[u]))
        } return "{" + o.join(",") + "}"
    }
    return "string" == typeof n ? '"' + n.replace(/"/g, '\\"').replace(/\r/g, "").replace(/\n/g, "\\n") + '"' : n
  }, r.getMaxKey = function(t) {
    var r = 0;
    for (var n in t)
      if (e.STR.isNum(n)) {
        var i = e.STR.parseNumOrStr(n);
        i > r && (r = i)
      } return r
  }, r.list2Map = function(t, e) {
    if (!t) return null;
    for (var r = {}, n = 0, i = t.length; n < i; n++) {
      var o = t[n];
      if (o) {
        for (var a = [], s = 0, u = e.length; s < u; s++) {
          var l = e[s];
          a.push(o[l])
        }
        a.length && (r[a.join("|")] = o)
      }
    }
    return r
  }, r.filterKeys = function(t, e) {
    if (!t) return t;
    var r = {};
    if (e)
      for (var n = 0, i = e.length; n < i; n++) {
        var o = e[n];
        r[o] = t[o]
      }
    return r
  }, r.handle = function(t, e, r) {
    t && e && function t(e, r, n, i, o) {
      if (r) {
        var a = {};
        if (n.length == o) return i(r, e) || a;
        var s = n[o];
        if (!s) return a;
        var u = o + 1;
        if ("*" == s) {
          if (r instanceof Array)
            for (var l = 0; l < r.length; l++) {
              var f = t(r, r[l], n, i, u);
              if (f && (f.toDel && (r.splice(l, 1), l--), f.toBreak)) {
                a.toBreak = !0;
                break
              }
            } else
              for (var c in r) {
                var p = t(r, r[c], n, i, u);
                if (p && (p.toDel && delete r[c], p.toBreak)) {
                  a.toBreak = !0;
                  break
                }
              }
          return a
        }
        var h = r[s];
        if (!h && u < n.length) return a;
        var d = t(r, h, n, i, u);
        return d.toDel && delete r[s], d.toBreak && (a.toBreak = !0), a
      }
    }(null, t, e.split("."), r, 0)
  }, r.multiply = function(t, e) {
    var r = {};
    for (var n in t) "number" == typeof t[n] && (r[n] = t[n] * e);
    return r
  }
}(u || (u = {})),
function(t) {
  ! function(t) {
    t.attrStr_gi = /[a-zA-Z0-9_:.-]+="[^"]+"/gi, t.attrStr_easy_gi = /[a-zA-Z0-9_:.-]+=[^" =]+/gi, t.tagPre_gi = /<[a-zA-Z0-9_]+[\s]*([a-zA-Z0-9_.]+="[^"]+)*>/gi, t.getTag = function(t, e) {
      return e = e || "i", new RegExp("<" + t + "[^>]*>((?:(?!</" + t + ">)[\\s\\S])*)</" + t + ">", e)
    }, t.getTagPre = function(t) {
      return new RegExp("<" + t + "(([\\s]+[^>]*>)|([\\s]*>))", "i")
    }, t.getTagPost = function(t) {
      return new RegExp("</" + t + ">", "i")
    }, t.getTagClose = function(t) {
      return new RegExp("<" + t + "[^>]*/>", "i")
    }
  }(t.REG || (t.REG = {}))
}(u || (u = {})),
function(t) {
  ! function(e) {
    var r = /[\u4E00-\u9FA5]/,
      n = /[\u4E00-\u9FA5]/gi,
      i = [],
      o = {};

    function a(t, r) {
      if (!t) return t;
      for (var n in r && (t = t.toLowerCase()), e._replaceExpBeforeSensitive) {
        var i = e._replaceExpBeforeSensitive[n];
        i && (t = t.replace(i, ""))
      }
      return t
    }
    e.format = function() {
      for (var r = [], n = 0; n < arguments.length; n++) r[n] = arguments[n];
      return e.fmt.apply(t.STR, arguments)
    }, e.getLength = function(t) {
      return t.replace(n, "01").length
    }, e.hasChinese = function(t) {
      return r.test(t)
    }, e._replaceExpBeforeSensitive = {}, e.setReplaceExpBeforeSensitive = function(t) {
      e._replaceExpBeforeSensitive[t.toString()] = t
    }, e.clearSensitiveInfo = function() {
      i.length = 0
    }, e.registerSensitive = function(t) {
      for (var e = 0, r = t.length; e < r; e++) {
        var n = t[e];
        n && "" != (n = n.trim().toLowerCase()) && i.indexOf(n) < 0 && i.push(n)
      }
    }, e.hasSensitive = function(t) {
      var e = a(t, !0);
      if (!e) return !1;
      for (var r = 0; r < i.length; r++) {
        var n = i[r];
        if (-1 !== e.indexOf(n)) return !0
      }
      return !1
    }, e.replaceSensitive = function(t) {
      var e = t;
      if (!(t = a(t))) return e;
      for (var r = t, n = 0; n < i.length; n++) {
        for (var s = i[n], u = s.length, l = "", f = 0; f < u; ++f) l += "*";
        var c = o[s];
        c || (s = (s = (s = (s = (s = (s = (s = (s = (s = (s = s.replace(/\?/gi, "\\?")).replace(/\\/gi, "\\\\")).replace(/\(/gi, "\\(")).replace(/\)/gi, "\\)")).replace(/\[/gi, "\\[")).replace(/\]/gi, "\\]")).replace(/\{/gi, "\\{")).replace(/\}/gi, "\\}")).replace(/\*/gi, "\\*")).replace(/\./gi, "\\."), c = o[s] = new RegExp(s, "gi")), t = t.replace(c, l)
      }
      return r == t ? e : t
    }, e.filterEmoji = function(e, r) {
      return e ? e.replace(t.REG.EMOJI_g, r || "") : e
    };
    var s = {},
      u = {};

    function l(t, e) {
      s[t] = e
    }

    function f(t, e) {
      u[t] = e
    }

    function c(e, r) {
      return t.DATE.date().getFullYear() + "/" + e.replace(r, "/")
    }
    e.trans = function(r) {
      return r ? "string" != typeof r ? r : r.match(e.TRANS_EXP) ? r.replace(e.TRANS_EXP, (function(e) {
        try {
          var r = e.substring(3, e.length - 1),
            n = r.indexOf("|"),
            i = r,
            o = "";
          n > 0 && (i = r.substring(0, n), o = r.substring(n + 1)), i = i.trim(), o = o.trim();
          var a = s[i];
          if (a) return a(o);
          var l = t.D.get("c_trans", i);
          if (l) {
            var f = l.subType;
            if (f) {
              var c = u[f];
              if (c) return c(l.params || [], o);
              t.warn("未注册子类型为【" + f + "】的subTranser")
            } else if (l.txt) return l.txt
          }
          return t.warn("未注册类型为【" + i + "】的transer"), e
        } catch (r) {
          return t.error(r), e
        }
      })) : r : r
    }, e.registerTranser = l, e.registerSubTranser = f, l("cfg", (function(e) {
      var r = e.split(","),
        n = t.D.get(r[0], r[2]);
      if (!n) return e;
      var i = n[r[1]];
      return null == i ? e : i
    })), f("cfg", (function(e, r) {
      if (e.length < 2) return t.error("registerSubTranser的cfg表达式至少要设置配置表名称和列名称！"), null;
      var n = t.D.get(e[0], e[2] || r);
      return n ? n[e[1]] : null
    })), f("cfgTmp", (function(e, r) {
      var n = e[0],
        i = e[1],
        o = e[2],
        a = e[3],
        s = "null" == r || "0" == r ? null : r;
      return s || null != a ? t.D.convert(n, i, o, s, a) : ""
    })), t.STR.registerSubTranser("res", (function(t, e) {
      var r = t[0],
        n = e ? e.split(",") : t.slice(1),
        i = 0;
      return n.indexOf(null) >= 0 || n.indexOf("") >= 0 || n.indexOf("null") >= 0 ? "" : r.replace(/%s/gi, (function(t) {
        var e = n[i++];
        return null == e ? t : e
      }))
    })), t.STR.registerSubTranser("res1", (function(e, r) {
      var n = e[0];
      if ("null" != r && "0" != r || (r = null), !r) {
        var i = e[1],
          o = e[2],
          a = e[3],
          s = i && o && a && t.D.get(i, a);
        s && (r = s[o])
      }
      return r ? n.replace(/%s/gi, r + "") : ""
    }));
    var p = {
        "YYYY/MM/DD HH24:MI": {
          reg: /^[\d]{4}\/[\d]{1,2}\/[\d]{1,2} [\d]{1,2}:[\d]{1,2}$/gi
        },
        "YYYY-MM-DD HH24:MI": {
          reg: /^[\d]{4}-[\d]{1,2}-[\d]{1,2} [\d]{1,2}:[\d]{1,2}$/gi
        },
        "YYYY.MM.DD HH24:MI": {
          reg: /^[\d]{4}.[\d]{1,2}.[\d]{1,2} [\d]{1,2}:[\d]{1,2}$/gi
        },
        "YYYY/MM/DD HH24:MI:SS": {
          reg: /^[\d]{4}\/[\d]{1,2}\/[\d]{1,2} [\d]{1,2}:[\d]{1,2}:[\d]{1,2}$/gi
        },
        "YYYY-MM-DD HH24:MI:SS": {
          reg: /^[\d]{4}-[\d]{1,2}-[\d]{1,2} [\d]{1,2}:[\d]{1,2}:[\d]{1,2}$/gi
        },
        "YYYY.MM.DD HH24:MI:SS": {
          reg: /^[\d]{4}.[\d]{1,2}.[\d]{1,2} [\d]{1,2}:[\d]{1,2}:[\d]{1,2}$/gi
        },
        "MM/DD HH24:MI": {
          reg: /^[\d]{1,2}\/[\d]{1,2} [\d]{1,2}:[\d]{1,2}$/gi,
          trans: function(t) {
            return c(t, "/")
          }
        },
        "MM-DD HH24:MI": {
          reg: /^[\d]{1,2}-[\d]{1,2} [\d]{1,2}:[\d]{1,2}$/gi,
          trans: function(t) {
            return c(t, "-")
          }
        },
        "MM.DD HH24:MI": {
          reg: /^[\d]{1,2}.[\d]{1,2} [\d]{1,2}:[\d]{1,2}$/gi,
          trans: function(t) {
            return c(t, ".")
          }
        },
        "HH24:MI": {
          reg: /^[\d]{1,2}:[\d]{1,2}$/gi,
          trans: function(e) {
            return t.DATE.date().getFullYear() + "/01/01 " + e
          }
        }
      },
      h = /^w[\d]+ [\d]{1,2}:[\d]{1,2}$/gi,
      d = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"],
      g = [];

    function v(r) {
      var n = r[0];
      if (e.isNum(n)) {
        var i = r[1];
        return i && (i = i.trim()), t.DATE.fmtLocal(t.DATE.date(parseInt(n)), i)
      }
      for (var o in p) {
        var a = p[o],
          s = a.reg;
        if (n.match(s)) {
          var u = n;
          return a.trans && (u = a.trans(u)), t.DATE.fmtLocal(t.DATE.date(u), o)
        }
      }
      return n.match(h) ? function(e) {
        var r = e.indexOf(" "),
          n = e.substring(1, r),
          i = e.substring(r + 1),
          o = t.DATE.dateByHMS(t.DATE.date(), i),
          a = o.getDay(),
          s = parseInt(n) % 7;
        t.DATE.addDays(o, s - a);
        var u = t.DATE.toLocal(o);
        return _(u.getDay()) + t.DATE.fmt(u, "HH24:MI")
      }(n) : n
    }

    function _(t) {
      return g[t %= 7] || d[t]
    }
    l("date", (function(t) {
      return t ? v(t.split(",")) : t
    })), e.$transDate = v, e.setWeekStr = function(t, e, r, n, i, o, a) {
      g[0] = t, g[1] = e, g[2] = r, g[3] = n, g[4] = i, g[5] = o, g[6] = a
    }, e.getWeekStr = _, e.toCamel = function(t, e) {
      for (var r = t.split("_"), n = 0, i = r.length; n < i; n++) {
        var o = r[n];
        (e || 0 != n) && (r[n] = o.substring(0, 1).toUpperCase() + o.substring(1))
      }
      return r.join("")
    }, e.$arabicNumMap = {
      0: "۰",
      1: "۱",
      2: "۲",
      3: "۳",
      4: "٤",
      5: "٥",
      6: "٦",
      7: "٧",
      8: "۸",
      9: "۹"
    }, e.replaceArabicNum = function(t) {
      return t ? t.replace(/\d/g, (function(t) {
        return e.$arabicNumMap[t] || t
      })) : t
    }, e.from = function(t, e) {
      if (!t) return null;
      var r = "utf-8" == (e = e || "utf8") ? "utf8" : e,
        n = globalThis.TextDecoder,
        i = globalThis.Buffer,
        o = globalThis.CCB,
        a = o && o.MG;
      if (a && a.decode) return a.decode({
        data: t,
        format: r
      });
      if (n) return new n(e).decode(new Uint8Array(t));
      if (i) return (t instanceof i ? t : i.from(t)).toString(e);
      if ("utf8" != e && "utf-8" != e) throw new Error("Can not support encoding [" + e + "] for STR.form in current env!");
      return function(t) {
        for (var e = "", r = new Uint8Array(t), n = 0; n < r.length;) {
          var i = r[n];
          i < 128 ? (e += String.fromCharCode(i), n++) : i >> 5 == 6 ? (e += String.fromCharCode((31 & r[n]) << 6 | 63 & r[n + 1]), n += 2) : i >> 4 == 14 ? (e += String.fromCharCode((15 & r[n]) << 12 | (63 & r[n + 1]) << 6 | 63 & r[n + 2]), n += 3) : i >> 3 == 30 ? (e += String.fromCharCode((7 & r[n]) << 18 | (63 & r[n + 1]) << 12 | (63 & r[n + 2]) << 6 | 63 & r[n + 3]), n += 4) : n++
        }
        return e
      }(t)
    }
  }(t.STR || (t.STR = {}))
}(u || (u = {})),
function(t) {
  var n = function(e) {
    function n() {
      return null !== e && e.apply(this, arguments) || this
    }
    return r(n, e), n.prototype.run = function(e) {
      var r = e.startValue,
        n = e.expectValue,
        i = e.padding;
      i ? i < 0 && (i = 1, t.warn("padding must > 0")) : i = 1, e.padding = i;
      var o = {
          value: r
        },
        a = {
          value: n
        },
        s = this._test(e, n) || {
          success: !1
        };
      if (a.data = s.data, s.success) return a;
      var u = this._test(e, r);
      if (!u || !u.success) return null;
      o.data = u.data;
      var l = n > r ? 1 : -1;
      return this._recur(l, null, o, a, e, i)
    }, n.prototype._recur = function(t, e, r, n, i, o) {
      var a = r.value,
        s = n.value;
      if (Math.abs(a - s) <= o) return r;
      var u = this._getOffset(i, e, r, n);
      if (!u || u < 0) return {
        value: a,
        data: r.data
      };
      var l = a + u * t;
      if (l = 1 == t ? Math.min(s - o, l) : Math.max(s + o, l), Math.abs(a - l) < o) return r;
      var f = this._test(i, l) || {
          success: !1
        },
        c = {
          value: l,
          data: f.data
        };
      return f.success ? r = c : n = c, this._recur(t, e, r, n, i, o)
    }, n
  }(t.Class);
  t.Survey = n, e(n.prototype, "mo.Survey")
}(u || (u = {})),
function(t) {
  ! function(e) {
    var r = [];

    function n(e, n) {
      var i = {};
      if (!e) return i;
      if (!(e = e.trim())) return i;
      r.length = 0;
      var o = e,
        a = e.match(t.REG.attrStr_gi);
      if (a && a.length && (r.push(0, a), e = e.replace(t.REG.attrStr_gi, "")), n) {
        var s = e.match(t.REG.attrStr_easy_gi);
        s && s.length && (r.push(2, s), e = e.replace(t.REG.attrStr_easy_gi, ""))
      } else e = e.replace(t.REG.attrStr_easy_gi, "");
      e.match(/["=]/gi) && t.error("mo.TAG.getAttr error: " + o);
      var u = (e = e.trim()) ? e.replace(/[\s]+/gi, " ").split(" ") : null;
      u && u.length && r.push(1, u);
      for (var l = 0, f = r.length; l < f;) {
        var c = r[l],
          p = r[l + 1];
        l += 2;
        for (var h = 0, d = p.length; h < d; h++) {
          var g = p[h].trim();
          if (g)
            if (1 != c) {
              var v = g.split("="),
                _ = v[0].trim();
              if (_) {
                var y = 2 == c ? v[1] : v[1].replace(/"/gi, ""),
                  m = t.STR.parseNumOrStr(y.trim());
                "string" == typeof m && ("true" == m.toLowerCase() ? m = !0 : "false" == m.toLowerCase() && (m = !1)), i[_] = m
              }
            } else i[g] = !0
        }
      }
      return r.length = 0, i
    }

    function i(t, e) {
      var r = t.indexOf(e);
      if (r < 0) return r;
      if ((t.substring(0, r).match(/"/g) || []).length % 2 == 0) return r;
      var n = (t = t.substring(r + e.length)).indexOf('"');
      return n < 0 ? -1 : r + e.length + (n + '"'.length) + i(t.substring(n + '"'.length), e)
    }

    function o(t) {
      if (!t) return null;
      var e = i(t, "<");
      if (e < 0) return null;
      var r = t.substring(e + 1),
        n = i(r, ">");
      return n < 0 ? null : {
        result: "<" + r.substring(0, n + 1),
        preContent: t.substring(0, e),
        leftContent: r.substring(n + 1)
      }
    }
    e.getAttr = n, e.parse = function(t, e) {
      if (!t) return [];
      if ("" == (t = function t(e) {
          var r = i(e, "\x3c!--");
          if (r < 0) return e;
          var n = e.substring(r + "\x3c!--".length),
            o = i(n, "--\x3e");
          return o < 0 ? e : t(e.substring(0, r) + n.substring(o + "--\x3e".length))
        }(t = t.replace(/<\?[^>]*\?>/gi, ""))).trim()) return [];
      var r = {};
      ! function t(e, r, n) {
        var i = o(e);
        if (!i) return r.inner = e, null;
        var a = r.children = r.children || [],
          s = i.result,
          u = /<[a-zA-Z0-9:_]+/gi.exec(s);
        if (!u) return r.inner = e, null;
        n.newMode && i.preContent && a.push(i.preContent);
        var l = u[0].substring(1),
          f = i.leftContent,
          c = s.lastIndexOf("/>") == s.length - 2,
          p = {};
        if (p.tagName = l, c) p.attrContent = s.substring(l.length + 1, s.length - 2);
        else {
          var h = o(f);
          if (!h) throw "解析tagName【" + l + "】出错咯！";
          var d = h.result;
          if (0 == d.indexOf("</")) {
            if ((d = d.substring("</".length, d.length - 1).trim()) != l) throw "解析tagName【" + l + "】出错咯！";
            p.inner = h.preContent, f = h.leftContent
          } else {
            p.attrContent = s.substring(l.length + 1, s.length - 2);
            var g = o(t(f, p, n));
            if (!g) throw "解析tagName【" + l + "】出错咯！";
            var v = h.result;
            if (0 == v.indexOf("</") && (v = v.substring("</".length, v.length - 1).trim()) != l) throw "解析tagName【" + l + "】出错咯！";
            f = g.leftContent
          }
          p.attrContent = s.substring(l.length + 1, s.length - 1)
        }
        a.push(p);
        var _ = o(f);
        if (_) {
          if (_ && 0 == _.result.indexOf("</")) return n.newMode && _.preContent && a.push(_.preContent), f
        } else n.newMode && f && a.push(f);
        return t(f, r, n)
      }(t, r, e = e || {});
      var a = function t(e, r) {
        if ("string" == typeof e) return e;
        var i = {};
        i.tagName = e.tagName, i.attr = n(e.attrContent, r.easyAttr), e.inner && (i.innerText = i.inner = e.inner);
        var o = e.children || [];
        if (o.length)
          for (var a = i.children = [], s = 0, u = o.length; s < u; s++) {
            var l = o[s];
            a.push(t(l, r))
          }
        return i
      }(r, e);
      if ("string" == typeof a) return e.newMode ? [a] : [];
      var s = a.children;
      return s && s.length ? s : e.newMode && a.innerText ? [a.innerText] : []
    }, e.toStr = function e(r, n, i) {
      if (!r) return null;
      if ("string" == typeof r) return r;
      n = n || "", i = i || 0;
      var o = [],
        a = [],
        s = r.attr,
        u = r.children;
      if (s)
        for (var l in s) void 0 !== s[l] && o.push(t.STR.format(' %s="%s"', l, s[l]));
      if (u)
        for (var f = 0, c = u.length; f < c; f++) {
          var p = i + 1,
            h = e(u[f], n, p);
          if (h)
            if ("" != n) {
              for (var d = 0; d < p; ++d);
              a.push(h + "\n")
            } else a.push(h)
        }
      var g = a.join("");
      "" != g && "" != n && (g = "\n" + g);
      var v = "",
        _ = "";
      if ("" != n && i)
        for (var y = 0; y < i; ++y) v += n, _ += n;
      return 0 == a.length && (_ = "", g = r.innerText || ""), t.STR.placeholder("${blank1}<${tagName}${attr}>${inner}${blank2}</${tagName}>", {
        tagName: r.tagName,
        attr: o.join(""),
        inner: g,
        blank1: v,
        blank2: _
      })
    }
  }(t.TAG || (t.TAG = {}))
}(u || (u = {})),
function(t) {
  var e;
  e = t.TIME_COST || (t.TIME_COST = {}), t.LOG.initLogger(t.TIME_COST, "mo.TIME_COST"), e.tag = function(e, r) {
    e && e.push([t.DATE.now(), r])
  }, e.print = function(r, n) {
    if (r && r.length) {
      r.push([t.DATE.now()]);
      for (var i = 0, o = r.length; i < o; i++) {
        var a = r[i];
        if (a) {
          var s = a[0];
          if (!s) return;
          var u = r[i + 1];
          if (!u) return;
          var l = u[0];
          if (!l) return;
          n ? console.log("【%s】cost %s sec.", a[1], (l - s) / 1e3) : e.log("【%s】cost %s sec.", a[1], (l - s) / 1e3)
        }
      }
    }
  }
}(u || (u = {})),
function(t) {
  ! function(t) {
    t.walk = function(t, e, r) {
      var n = {};
      ! function t(e, r, n, i, o, a, s) {
        if (o && !a(o, i, n, r)) {
          var u = o.children || o.$children;
          if (s && (u = o[s]), u)
            for (var l = 0, f = u.length; l < f; l++) {
              var c = u[l];
              if (e.stop) break;
              t(e, r, n + 1, o, c, a)
            }
        }
      }(n, (function() {
        n.stop = !0
      }), 0, null, t, e, r)
    }, t.walkUp = function(t, e, r) {
      ! function t(e, r, n, i, o) {
        if (n && !i(n, r, e)) {
          var a = n.parent;
          o && (a = n[o]), a && t(e + 1, n, a, i)
        }
      }(0, null, t, e, r)
    }
  }(t.TREE || (t.TREE = {}))
}(u || (u = {})),
function(t) {
  var e;
  (e = t.UT || (t.UT = {})).survey = function(t, e) {
    return function t(e, r, n) {
      e = e || [];
      var i = r.optHandler(n, e);
      if (i)
        for (var o = 0, a = e.length; o < a; o++) {
          var s = e[o];
          if (s && r.boundEquals(i, s.opt)) {
            i = null;
            break
          }
        }
      if (!i) {
        for (var u = 0, l = e.length; u < l; u++) {
          var f = e[u];
          if (f && f.success) return f
        }
        return null
      }
      var c = r.handler(n, i);
      if (c.success) {
        var p = {
          success: !0,
          opt: i,
          data: c.data
        };
        return e[0] ? t([e[0], p], r, n) : p
      }
      return t([{
        success: !1,
        opt: i,
        data: c.data
      }, e[1]], r, n)
    }(null, t, e)
  }, e.getValue = function(e, r, n) {
    return t.OBJ.getValue(e, r)
  }
}(u || (u = {})),
function(t) {
  ! function(t) {
    t.genVGs("lineBreakType")
  }(t.PROJ || (t.PROJ = {}))
}(u || (u = {})),
function(t) {
  ! function(r) {
    var n = {},
      i = {};

    function o(t, e) {
      delete n[t], i[t] = e
    }
    r.register = o, r.getBreaker = function(e) {
      var r = null,
        o = null;
      if (e = e || t.PROJ.lineBreakType) {
        if (r = n[e]) return r;
        (o = i[e]) && (r = o()) && (n[e] = r)
      }
      if (!r) {
        if (r = n[e = "default"]) return r;
        (o = i[e]) && (r = o()) && (n[e] = r)
      }
      return r
    };
    var a = function() {
      function e() {}
      return e.prototype.setOpt = function(t) {}, e.prototype.getBreakIndex = function(t, e, r) {
        var n = t.length;
        if (r >= n) return n;
        var i = this.__class.REG;
        e = e || 0;
        for (var o = r; o > e;) {
          if (!t[o].match(i)) return Math.min(r, o + 1);
          o--
        }
        return -1
      }, e.prototype._getBreakCountIndex = function(e, r, n) {
        var i = t.STR.getCountByStrInfo(e);
        if (n >= i) return i;
        if (!t.STR.subByStrInfo(e, n - 1, 1).match(this.__class.REG)) return n;
        if (!t.STR.subByStrInfo(e, n, 1).match(this.__class.REG)) return n;
        for (var o = n - 1; o > r;) {
          if (!t.STR.subByStrInfo(e, o, 1).match(this.__class.REG)) return o + 1;
          o--
        }
        for (o = n + 1; o < i;) {
          if (!t.STR.subByStrInfo(e, o, 1).match(this.__class.REG)) return o;
          o++
        }
        return i
      }, e.prototype.getBreak = function(e, r, n) {
        if (r > n) return [r];
        r == n && (n = r + 1);
        var i = t.STR.getCountByStrInfo(e);
        return n = n >= i ? i : this._getBreakCountIndex(e, r, n), t.STR.$optimizeBreak(e, r, n)
      }, e
    }();
    a.REG = /[A-ZА-Я0-9`ẮẰẲẴẶĂẤẦẨẪẬÂÁÀÃẢẠĐẾỀỂỄỆÊÉÈẺẼẸÍÌỈĨỊÎỐỒỔỖỘÔỚỜỞỠỢƠÓÒÕỎỌỨỪỬỮỰƯÚÙỦŨỤÛÝỲỶỸỴÑÄÖÜẞßÇĞŞæïœç\u0600-\u06FF]/i, r.DefaultBreaker = a, e(a.prototype, "mo.LB.DefaultBreaker"), o("default", (function() {
      return new a
    }))
  }(t.LB || (t.LB = {}))
}(u || (u = {})),
function(t) {
  ! function(t) {
    t.genBGs("bigPkgEnabled")
  }(t.PROJ || (t.PROJ = {}))
}(u || (u = {})),
function(t) {
  ! function(n) {
    t.LOG.initLogger(t.PKG, "mo.PKG"), n.defaultEncoding = 1;
    var i = {},
      o = {},
      a = Math.pow(2, 16),
      s = Math.pow(2, 32),
      u = Math.pow(2, 14);

    function l(t, e) {
      o[t] = e
    }
    n.setHeaderCoder = function(t, e) {
      i[t] = e
    }, n.setBodyCoder = l;
    var f = function(e) {
      function l() {
        return null !== e && e.apply(this, arguments) || this
      }
      return r(l, e), l.prototype.encode = function(e, r, n) {
        var o = null,
          l = (o = 2 == n ? i[n].encode(e) : t.MOBuffer.from(JSON.stringify(e))).length,
          f = l + (r ? r.length : 0),
          c = 4 + f;
        if (u < l) throw new Error("Header size is too long: " + l + " > " + u);
        if (a < c) {
          var p = a;
          if (t.PROJ.bigPkgEnabled && (p = s, c = 8 + f, t.warn("use big pkg mode")), p < c) throw new Error("Packet size is too long: " + c + " > " + p);
          var h = t.MOBuffer.alloc(c);
          return h.writeUInt16BE(0, 0), h.writeUInt32BE(c, 2), h.writeUInt16BE(l << 2 | n, 6), o.copy(h, 8), r && r.copy(h, 8 + l), h
        }
        var d = t.MOBuffer.alloc(c);
        return d.writeUInt16BE(c, 0), d.writeUInt16BE(l << 2 | n, 2), o.copy(d, 4), r && r.copy(d, 4 + l), d
      }, l.prototype.encodeBody = function(e, r) {
        if (r) {
          var i = null == e.e ? n.defaultEncoding : e.e;
          return 3 == i || 4 == i || 2 == i ? o[i].encode(e, r) : t.MOBuffer.from(JSON.stringify(r))
        }
      }, l.prototype.decodeHeader = function(e, r) {
        var n = e.length;
        if (n < 4) {
          var o = "Invalid packet length: " + n;
          if (r) throw new Error(o);
          return t.error(o), null
        }
        var a = e.readUInt16BE(0),
          s = 4;
        if (0 == a && (s = 8, a = e.readUInt32BE(2)), n != a) {
          var u = "Invalid packet size: pkgSize should be [" + a + "] but is [" + n + "]";
          if (r) throw new Error(u);
          return t.error(u), null
        }
        var l = s - 2,
          f = e.readUInt16BE(l),
          c = f >> 2,
          p = 3 & f;
        if (n < c + s) return null;
        var h = e.slice(s, c + s);
        return {
          header: 2 == p ? i[p].decode(h) : JSON.parse(h.toString("utf-8")),
          body: c + s == n ? null : e.slice(c + s)
        }
      }, l.prototype.decodeBody = function(t, e) {
        if (!t || !e) return null;
        var r = null == t.e ? n.defaultEncoding : t.e;
        return 3 == r || 4 == r || 2 == r ? o[r].decode(t, e) : JSON.parse(e.toString("utf-8"))
      }, l.prototype.decode = function(t) {
        var e = this.decodeHeader(t),
          r = e ? e.header : null;
        return {
          header: r,
          body: this.decodeBody(r, e ? e.body : null)
        }
      }, l.prototype.getSign = function(e, r, n) {
        return t.MD5.encode(t.CRYPTO.getSrcSign(e, ["s"]) + r.toString("utf-8") + (n || ""))
      }, l
    }(t.Class);
    n.Compiler = f, e(f.prototype, "mo.PKG.Compiler"), n.compiler = new f;
    var c = {
      encode: function(e, r) {
        return t.MOBuffer.from(JSON.stringify(t.DS.enCode(r, e.sn, 4 == e.e)))
      },
      decode: function(e, r) {
        return t.DS.deCode(JSON.parse(r.toString("utf-8")), e.sn, 4 == e.e)
      }
    };
    l(3, c), l(4, c)
  }(t.PKG || (t.PKG = {}))
}(u || (u = {})),
function(t) {
  ! function(t) {
    t.genVGs("cryptoKey"), t.genBGs("ifaceDebugEnabled")
  }(t.PROJ || (t.PROJ = {}))
}(u || (u = {})),
function(t) {
  var n, i;
  n = t.NET || (t.NET = {}), (i = function(e) {
    function i() {
      return null !== e && e.apply(this, arguments) || this
    }
    return r(i, e), Object.defineProperty(i.prototype, "$msgMgr", {
      get: function() {
        return t.MSG.getMgr(this.msgMgrType || "default") || t.MSG.getMgr("default")
      },
      enumerable: !1,
      configurable: !0
    }), i.prototype.ctor_b = function() {
      e.prototype.ctor_b.call(this), this._ignorePausedMap = {}
    }, Object.defineProperty(i.prototype, "net", {
      get: function() {
        return this._net
      },
      set: function(t) {
        this._net && (this._net.mgr = null), this._net = t, t && (t.mgr = this)
      },
      enumerable: !1,
      configurable: !0
    }), i.prototype.pause = function() {
      this._paused = !0
    }, i.prototype.setIgnorePaused = function(t) {
      this._ignorePausedMap[t] = !0
    }, i.prototype.resume = function() {
      this._paused = !1
    }, i.prototype.checkPaused = function(t) {
      return this._paused && !this._ignorePausedMap[t]
    }, i.prototype.onArg = function(t) {
      this._argHandler = t
    }, i.prototype.onArgs = function(t) {
      this.onArg(t)
    }, i.prototype.request = function(t, e, r, n) {
      this.checkPaused(t) || (this._argHandler && this._argHandler(t, e), this.requestWithErr(t, e, r, null, n))
    }, i.prototype.requestWithErr = function(e, r, i, o, a) {
      var s = this.net;
      s ? this.checkPaused(e) || (this._argHandler && this._argHandler(e, r), s.lang = this.lang || n.lang || t.lang, s.newMode = this.newMode, s.requestWithErr(e, r, i, o, a)) : n.warn("net未设置")
    }, i.prototype.wait = function(t, e, r, n) {
      this.checkPaused(t) || this.waitWithErr(t, e, r, (function() {}), n)
    }, i.prototype.waitWithErr = function(e, r, n, i, o) {
      if (!this.checkPaused(e)) {
        var a = t.JH.getCtrl(this.jhCtrlType) || t.JH.getCtrl("default"),
          s = a.show();
        this.requestWithErr(e, r, (function() {
          a.close(s), n && n.apply(o, arguments)
        }), (function() {
          a.close(s), i && i.apply(o, arguments)
        }))
      }
    }, i.prototype.onNotify = function(t, e, r) {
      this.on("notify:" + t, e, r)
    }, i.prototype.unNotify = function(t, e, r) {
      this.off("notify:" + t, e, r)
    }, i.prototype.notify = function(t) {
      for (var e = [], r = 1; r < arguments.length; r++) e[r - 1] = arguments[r];
      var n = ["notify:" + t].concat(e);
      this.emit.apply(this, n)
    }, i.prototype.profile = function() {
      var t = this,
        e = {},
        r = t.net;
      t._paused && (e.paused = !0), r && (e.url = t.net.url), console.log(e)
    }, i.prototype.dtor_b = function() {
      e.prototype.dtor_b.call(this);
      var t = this.net;
      t && t.socket && t.socket.close && t.socket.close()
    }, i.prototype.onWashRsp = function(t) {
      this._onWashRsp = t
    }, i
  }(t.Emitter)).ON_RSP_DELAY = "ON_RSP_DELAY", n.NetMgr = i, e(i.prototype, "mo.NET.NetMgr"), n.gwMgr = new i, n.gsMgr = new i
}(u || (u = {})),
function(t) {
  var n, i;
  n = t.NET || (t.NET = {}), i = function(e) {
    function i() {
      return null !== e && e.apply(this, arguments) || this
    }
    return r(i, e), Object.defineProperty(i.prototype, "$msgMgr", {
      get: function() {
        return this.mgr ? this.mgr.$msgMgr : t.MSG.getMgr("default")
      },
      enumerable: !1,
      configurable: !0
    }), i.prototype.ctor_b = function() {
      e.prototype.ctor_b.call(this);
      var r = this;
      r.cryptoEnabled = !0, r.signEnabled = !0;
      var n = r._handlerPool = new t.Pool;
      n.onCreate((function() {
        return new r._handlerClass
      })), n.onReset((function(t) {
        t.net = r, t.url = r.url
      }))
    }, i.prototype.handleRsp = function(e) {
      if (e) return e.header || e instanceof t.MOBuffer || e instanceof Uint8Array || e instanceof ArrayBuffer ? this.handleRsp_newMode(e) : this.handleRspStr(e)
    }, i.prototype.handleRspStr = function(t) {
      return t
    }, i.prototype.handleRsp_newMode = function(e) {
      var r = null;
      if (e.header) r = e;
      else {
        var n = e instanceof t.MOBuffer ? e : t.MOBuffer.from(e);
        r = t.PKG.compiler.decode(n)
      }
      var i = r.header,
        o = r.body;
      return console.log("接收到服务端返回：", i, o), r
    }, i.prototype.handleRspErr = function(t) {
      return t
    }, i.prototype._washRsp = function(e, r) {
      if (e.header) {
        var n = e.header,
          i = e.body;
        return {
          errMsg: n.mc,
          value: i,
          dsName: n.sn,
          $msg$: i.$msg$
        }
      }
      var o = e,
        a = o.m,
        s = o.v,
        u = o.d,
        l = null,
        f = null;
      return null != s && u && (l = t.CRYPTO.deCharCode(u), s = t.DS.deCode(s, l, !!o.f)), s && (f = s.$msg$), {
        errMsg: a,
        value: s,
        dsName: l,
        $msg$: f,
        receivedMs: o.r,
        rspMs: o.t
      }
    }, i.prototype._handleRsp = function(e, r, i, o, a, s, u) {
      var l = this._washRsp(o, e);
      if (l) {
        var f = this.mgr;
        f && f._onWashRsp && f._onWashRsp(l);
        var c, p = l.receivedMs,
          h = l.rspMs,
          d = Date.now(),
          g = l.dsName,
          v = l.value,
          _ = l.errMsg,
          y = l.$msg$,
          m = this.$msgMgr;
        if (f && f.rspDelayEnabled && v && p && h && p <= h)(c = r < p && h < d ? d - h : Math.floor(Math.max(0, d - r - (h - p)) / 2)) && f && f.emit(n.NetMgr.ON_RSP_DELAY, c, v);
        g && f && f.emit(g, e, i, v, !!_), _ ? (!t.OBJ.isEmpty(i) && i.$noShowErr || (_ instanceof Array ? m.show.apply(m, _) : m.show(_)), s && s.call(u, _)) : (a && a.call(u, v, g), y && m.show(y))
      }
    }, i.prototype._request = function(t, e, r) {
      var n = this,
        i = function(t, e) {
          n._handlerPool.rm(e), r(t)
        };
      n._handlerPool.get({
        iface: t,
        lang: n.lang,
        arg: e,
        onSuccess: i,
        onError: i
      }).send()
    }, i.prototype.request = function(t, e, r, n) {
      this.requestWithErr(t, e, r, null, n)
    }, i.prototype.requestWithErr = function(t, e, r, n, i) {
      var o = this,
        a = Date.now();
      o._request(t, e, (function(s) {
        o._handleRsp(t, a, e, s, r, n, i)
      }))
    }, i
  }(t.Emitter), n.BaseNet = i, e(i.prototype, "mo.NET.BaseNet")
}(u || (u = {})),
function(t) {
  ! function(n) {
    function i(e) {
      return t.CRYPTO.deCharCode(e)
    }
    t.LOG.initLogger(t.NET, "mo.NET");
    var o = function(e) {
      function o() {
        return null !== e && e.apply(this, arguments) || this
      }
      return r(o, e), o.prototype.$$reset = function(t) {
        this.iface = t.iface, this.arg = t.arg, this.onSuccess = t.onSuccess, this.onError = t.onError, this.ctx = t.ctx, this.lang = t.lang
      }, o.prototype.$$recycle = function() {
        this.url = this.iface = this.arg = this.onSuccess = this.onError = this.ctx = this.net = null
      }, o.prototype.doResponse = function(t, e) {
        var r = this,
          i = r.net;
        if (t) {
          n.error(t);
          var o = i ? i.handleRspErr(t) : t;
          n.log("[", r.iface, "] rsp error---\x3e", o), r.onError && r.onError.call(r.ctx, o, r)
        } else {
          var a = i ? i.handleRsp(e) : e;
          n.log("[", r.iface, "] rsp success---\x3e", a), r.onSuccess && r.onSuccess.call(r.ctx, a, r)
        }
      }, o.prototype._getPkg = function(t) {
        if (this.net && this.net.newMode) return this._getPkg_newMode(t);
        var e = this.iface,
          r = e.indexOf(".");
        return {
          r: e.substring(0, r),
          p: this._getGameParam(),
          k: t
        }
      }, o.prototype._getPkg_newMode = function(e) {
        var r = this.iface,
          n = this.net ? this.net.token : null,
          i = this.arg || {},
          o = i.$fileMap;
        if (!this._fileMapDisabled && !t.OBJ.isEmpty(o)) {
          var a = {};
          for (var s in i) "$fileMap" != s && (a[s] = i[s]);
          i = a
        }
        var u = {
          i: r,
          t: "request",
          m: t.DATE.now(),
          l: this.lang,
          e: 1,
          tk: n
        };
        t.PROJ.zone && (u.z = t.PROJ.zone), e && (u.k = e);
        var l = {
          h: u,
          b: i
        };
        return this._fileMapDisabled || t.OBJ.isEmpty(o) || (l.$fileMap = o), l
      }, o.prototype._getGameParam = function() {
        var e = {},
          r = this.iface,
          n = r.indexOf("."),
          o = r.substring(n + 1),
          a = this.net ? this.net.token : null,
          s = this.arg || {},
          u = s.$iface,
          l = s.$tokenOpt,
          f = s.$plaintext;
        delete s.$iface, delete s.$tokenOpt, delete s.$plaintext;
        var c = s.$fileMap;
        if (!this._fileMapDisabled && !t.OBJ.isEmpty(c)) {
          var p = {};
          for (var h in s) "$fileMap" != h && (p[h] = s[h]);
          s = p
        }
        var d = [o, s || {}, a];
        l && d.push(l);
        var g = JSON.stringify(d),
          v = this.net,
          _ = v ? v.cryptoKey : null;
        _ = _ || t.PROJ.cryptoKey, v && v.cryptoEnabled && (g = t.CRYPTO.enCharCode(g, _)), v.signEnabled && (e[i("[4,30,16,25]")] = t.MD5.sign(g, _)), t.PROJ.ifaceDebugEnabled && (e[i("[30]")] = u || r), e[i("[22]")] = g, this.lang && (e[i("[27]")] = this.lang);
        var y = 0;
        return v.signEnabled || (y += 1), v.cryptoEnabled || (y += 10), y && (e[i("[1]")] = y), f && "string" == typeof f && (e[i("[7]")] = f), t.PROJ.zone && (e[i("[13]")] = t.PROJ.zone), this._fileMapDisabled || t.OBJ.isEmpty(c) || (e.$fileMap = c), e
      }, o
    }(t.Emitter);
    n.BaseReqHandler = o, e(o.prototype, "mo.NET.BaseReqHandler")
  }(t.NET || (t.NET = {}))
}(u || (u = {})),
function(t) {
  ! function(t) {
    var n = function(e) {
      function n() {
        return null !== e && e.apply(this, arguments) || this
      }
      return r(n, e), n.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._handlerClass = t.HttpReqHandler
      }, n.prototype.handleRspStr = function(e) {
        try {
          return JSON.parse(e)
        } catch (e) {
          return t.error(e), {
            m: 90005
          }
        }
      }, n.prototype.handleRspErr = function(t) {
        return {
          m: 90004
        }
      }, n
    }(t.BaseNet);
    t.HttpNet = n, e(n.prototype, "mo.NET.HttpNet")
  }(t.NET || (t.NET = {}))
}(u || (u = {})),
function(t) {
  var n, i;
  i = function(e) {
    function i() {
      return null !== e && e.apply(this, arguments) || this
    }
    return r(i, e), i.prototype.ctor_b = function() {
      e.prototype.ctor_b.call(this), this.method = "POST"
    }, i.prototype._getFinalUrl = function() {
      var t = this.iface,
        e = t.indexOf("."),
        r = t.substring(0, e);
      return this.net && this.net.newMode && (r += "-b"), n.joinUrl(this.url, r)
    }, i.prototype._getReqOpt = function() {
      var e = {
          method: this.method
        },
        r = this.net;
      return r && r.newMode && (e.method = "POST", e.headers = {
        "New-Mode": "1"
      }, e.responseType = "arraybuffer", e.encoder = function(e, i) {
        e.headers[n.headerKey_ContentType] = "application/octet-stream";
        var o = i.h,
          a = t.PKG.compiler,
          s = a.encodeBody(i.h, i.b);
        o.s = a.getSign(o, s, r.cryptoKey || t.PROJ.cryptoKey);
        var u = a.encode(o, s);
        return t.getPLMBuffer(u)
      }), e
    }, i.prototype.send = function() {
      var t = this,
        e = t._getFinalUrl(),
        r = t._getReqOpt(),
        i = t._getPkg(),
        o = i && i.r ? i.p : i;
      n.requestHttp(e, r, o, (function(e, r) {
        t.doResponse(e, r)
      }))
    }, i
  }((n = t.NET || (t.NET = {})).BaseReqHandler), n.HttpReqHandler = i, e(i.prototype, "mo.NET.HttpReqHandler")
}(u || (u = {})),
function(n) {
  ! function(i) {
    function o(t, e, r, n) {
      try {
        var o = t.toString();
        0 == o.indexOf(e) && (o = o.substring(e.length));
        for (var a = o.split(e), s = 0, u = a.length; s < u; s++) {
          var l = a[s],
            f = l;
          try {
            f = JSON.parse(l)
          } catch (t) {}
          r.call(n, f)
        }
      } catch (t) {
        i.error(t)
      }
    }
    i.$handlerWsMsg = o;
    var a = function(e) {
      function a() {
        return null !== e && e.apply(this, arguments) || this
      }
      return r(a, e), Object.defineProperty(a.prototype, "autoReconnectEnabled", {
        get: function() {
          return this._autoReconnectEnabled
        },
        set: function(t) {
          this._autoReconnectEnabled = t, this.socket && (this.socket.autoReconnectEnabled = t)
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(a.prototype, "autoConnectDuration", {
        get: function() {
          return this._autoConnectDuration
        },
        set: function(t) {
          this._autoConnectDuration = t, this.socket && (this.socket.autoConnectDuration = t)
        },
        enumerable: !1,
        configurable: !0
      }), a.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this.splitStr = "$#|#$", this._handlerClass = i.WebSocketReqHandler, this._waitingMap = {}
      }, a.prototype._on_response = function(t) {
        if (t) {
          var e = this._waitingMap,
            r = t.k,
            n = e[r];
          delete e[r], n && n.doResponse(null, t)
        }
      }, a.prototype._on_error = function(t) {
        i.error(this.__className, "_on_error---\x3e", t), this.emit("error"), this.mgr && this.mgr.emit("error")
      }, a.prototype._on_notify = function(t) {
        var e = this;
        e.mgr && e.mgr.emit("notify", t);
        var r = t.n;
        r && e.mgr && e.mgr.emit("notify:" + r, t.v)
      }, a.prototype._on_param = function(e) {
        var r = this;
        if (e)
          if ("object" == t(e)) {
            var n = e.e,
              i = e.d;
            "response" == n ? r._on_response(i) : "notify" == n && r._on_notify(i)
          } else "string" == typeof e && r.emit(e);
        r.mgr && r.mgr.emit("param", e)
      }, a.prototype._on_connect = function() {
        this.emit("connect"), this.mgr && this.mgr.emit("connect")
      }, a.prototype._on_close = function() {
        i.warn(this.__className, "_on_close"), this.emit("close"), this.mgr && this.mgr.emit("close")
      }, a.prototype._on_message = function(t) {
        if (t instanceof n.MOBuffer || t instanceof Uint8Array || t instanceof ArrayBuffer) {
          var e = n.PKG.compiler,
            r = e.decodeHeader(n.MOBuffer.from(t)),
            i = r.header,
            a = i.t,
            s = i.k,
            u = this._waitingMap,
            l = u[s];
          if ("response" == a) {
            var f = e.decodeBody(i, r.body);
            delete u[s], l && l.doResponse(null, {
              header: i,
              body: f
            })
          } else if ("notify" == a) {
            var c = e.decodeBody(i, r.body);
            this._on_notify({
              n: i.i,
              v: c
            })
          } else this.mgr && this.mgr.emit("package", i, r.body)
        } else o(t, this.splitStr, this._on_param, this)
      }, a.prototype.connect = function(t) {
        var e = this,
          r = e.socket;
        if (r || ((r = e.socket = new i.WebSocket).setStrContentHandler((function(t) {
            return e.splitStr + t
          })), r.on("message", e._on_message, e), r.on("error", e._on_error, e), r.on("connect", e._on_connect, e), r.on("close", e._on_close, e)), r.autoReconnectEnabled = e.autoReconnectEnabled, e.autoConnectDuration && (r.autoConnectDuration = e.autoConnectDuration), r.connectStatus < 2) {
          var n = {
            onConnect: function() {
              e.offOnce("error", n.onError), t && t(null, r)
            },
            onError: function(i) {
              e.offOnce("connect", n.onConnect), t && t(i || "connect error", r)
            }
          };
          r.once("connect", n.onConnect), r.once("error", n.onError), r.connectStatus || r.connect(i.addParams2Url(i.getRealUrl(e.url), e.cnnParams))
        } else t && t(null, r)
      }, a.prototype.requestSocket = function(t, e) {
        var r = this,
          o = e.h,
          a = !!o,
          s = r._waitingMap,
          u = a ? o.k : e.k;
        s[u] = t, r.connect((function(t, l) {
          if (t) {
            i.error("Connect error when requestSocket:"), i.error(t);
            var f = s[u];
            if (delete s[u], !f) return;
            f.doResponse(t, {})
          } else if (l)
            if (l.proxy = r.proxy, a) {
              var c = n.PKG.compiler,
                p = c.encodeBody(o, e.b);
              o.s = c.getSign(o, p, r.cryptoKey || n.PROJ.cryptoKey);
              var h = c.encode(o, p);
              l.write(n.getPLMBuffer(h))
            } else l.send("request", e)
        }))
      }, a.prototype.handleRspStr = function(e) {
        if ("object" == t(e)) return e;
        try {
          return JSON.parse(e)
        } catch (e) {
          return i.error(e), {
            m: 90005
          }
        }
      }, a.prototype.handleRspErr = function(t) {
        return {
          m: 90004
        }
      }, a.prototype.close = function() {
        this.socket && this.socket.close()
      }, a
    }(i.BaseNet);
    i.WebSocketNet = a, e(a.prototype, "mo.NET.WebSocketNet")
  }(n.NET || (n.NET = {}))
}(u || (u = {})),
function(t) {
  var n, i;
  i = function(e) {
    function n() {
      return null !== e && e.apply(this, arguments) || this
    }
    return r(n, e), n.prototype.ctor_b = function() {
      e.prototype.ctor_b.call(this), this._fileMapDisabled = !0
    }, n.prototype.send = function() {
      var e = t.STR.genUk("ws"),
        r = this._getPkg(e);
      this.net.requestSocket(this, r)
    }, n
  }((n = t.NET || (t.NET = {})).BaseReqHandler), n.WebSocketReqHandler = i, e(i.prototype, "mo.NET.WebSocketReqHandler")
}(u || (u = {})),
function(t) {
  ! function(n) {
    var i;
    n.$ITEM_CHGD = "$ITEM_CHGD", n.ITEM_CHGD = "$ITEM_CHGD", n.setItemCountGetter = function(t) {
      i = t
    };
    var o = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return r(e, t), e.prototype.getResult = function() {
        return this.ctrl.isRed(this.sys)
      }, e.prototype.onSubDirty = function(t) {
        return this.master && this.master.onSubDirty(), !1
      }, e
    }(t.Emitter);
    n.RedCndItem = o, e(o.prototype, "mo.RED.RedCndItem");
    var a = function(e) {
      function a() {
        return null !== e && e.apply(this, arguments) || this
      }
      return r(a, e), a.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._redMap = {}, this._optMap = {}, this._dirtySysNames = []
      }, a.prototype._setDirty = function(e) {
        if (!this.destroyed) {
          var r = this._dirtySysNames; - 1 == r.indexOf(e) && r.push(e), this._nextTickStarted || (this._nextTickStarted = !0, t.nextTick(this._handleDirtyList, this))
        }
      }, a.prototype._handleDirtyList = function() {
        if (!this.destroyed) {
          this._nextTickStarted = !1;
          var t = this._dirtySysNames,
            e = [].concat(t);
          t.length = 0;
          for (var r = this._optMap, n = 0, i = e.length; n < i; n++) {
            var o = e[n],
              a = r[o];
            if (a) {
              var s = a.type;
              2 == s ? this.doItemRed(o) : 3 == s ? this.doPropRed(o) : 4 == s && this.doLogicRed(o)
            }
          }
        }
      }, a.prototype.dtor_a = function() {
        e.prototype.dtor_a.call(this), this._redMap = {}, this._optMap = {}, this.usrCtrl && this.usrCtrl.offCtx(this)
      }, a.prototype.genCndItem = function(t) {
        var e = new o;
        e.ctrl = this, e.sys = t;
        var r = e.wrapEmitter(e.ctrl);
        return r && r.on(t, e.onSubDirty), e
      }, a.prototype.isRed = function(t) {
        var e = this._optMap[t],
          r = this._redMap[t];
        if (!e) return !!r;
        if (1 == e.type) {
          var n = e.cnd;
          if (n) return n.getResult()
        }
        return null != r && r
      }, a.prototype.setRed = function(t, e) {
        var r = this,
          n = r._optMap[t];
        if (!n || 1 != n.type) {
          var i = !!r._redMap[t];
          e = !!e, r._redMap[t] = e, i != e && r.emit(t)
        }
      }, a.prototype._clearOpt = function(t) {
        var e = this,
          r = e._optMap[t];
        if (delete e._optMap[t], delete e._redMap[t], r) {
          var n = r.cnd;
          n && n.doDtor();
          var i = r.logicEmitter,
            o = r._listenerMap,
            a = e.usrCtrl;
          if (i && i.offCtx(r), a && o)
            for (var s in o) {
              var u = o[s];
              delete o[s], a.off(s, u, e)
            }
          delete r.logicEmitter, delete r.logicEvent, delete r.logicEvents, delete r._logicListener, delete r._listenerMap
        }
      }, a.prototype._checkNumInfoMap = function(e, r) {
        var n = r.numInfoMap;
        if (!n) return t.error("【item】类型请设置numInfoMap参数！"), delete this._optMap[e], !1;
        for (var i in n) {
          var o = n[i];
          null != o.numRequired && o.numRequired <= 0 && t.warn("numRequire必须是大于0的数")
        }
        return !0
      }, a.prototype.register = function(e, r, n) {
        var i = this,
          o = this.isRed(e);
        i._clearOpt(e);
        var a = i._optMap,
          s = i._redMap;
        a[e] = r;
        var u = r.type || 0;
        if (0 == u) this.setRed(e, !!r.value);
        else if (1 == u) {
          var l = r.cnd;
          if (!l) return t.error("【cnd】类型请设置cnd参数！"), void delete a[e];
          l && (l.on("CHGD", (function() {
            i.emit(e)
          }), i), n && l.onSubDirty())
        } else if (2 == u) {
          if (!i._checkNumInfoMap(e, r)) return;
          n && i.doItemRed(e, !0)
        } else if (3 == u) {
          if (!i._checkNumInfoMap(e, r)) return;
          n && i.doPropRed(e, !0), r._listenerMap = {};
          var f = r.numInfoMap;
          for (var c in f)
            if (i.usrCtrl) {
              var p = r._listenerMap[c];
              p && i.usrCtrl.off(c, p, i), p = r._listenerMap[c] = function() {
                i._setDirty(e)
              }, i.usrCtrl.on(c, p, i)
            }
        } else {
          if (4 != u) return void t.error("type【" + u + "】不正确！");
          var h = r.logicHandler;
          if (!h) {
            var d = r.logicName;
            if (!d) return t.error("【logic】类型请设置logicHandler或者logicName参数！"), void delete a[e];
            if (0 != d.indexOf("logic_")) return t.warn("logicName必须以【logic_】开头，请修改！"), void delete a[e];
            if ("function" != typeof(h = i[d])) return t.warn("【" + i.__className + "】中未找到【" + d + "】方法，请修改！"), void delete a[e]
          }
          var g = r.logicEmitter,
            v = r.logicEvent,
            _ = r.logicEvents;
          if (g && (v || _ && _.length)) {
            var y = r._logicListener = function() {
              i._setDirty(e)
            };
            if (v && g.on(v, y, r), _)
              for (var m = 0, b = _.length; m < b; m++) {
                var E = _[m];
                E && g.on(E, y, r)
              }
          }
          n && (s[e] = !!h.call(i, e))
        }
        i.usrCtrl && i._checkItemListener(), o != i.isRed(e) && i.emit(e)
      }, a.prototype.unRegister = function(t) {
        this._clearOpt(t), this._checkItemListener(), this.emit(t)
      }, a.prototype.unRegisterAll = function() {
        var t = this._optMap,
          e = [];
        for (var r in t) e.push(r), this._clearOpt(r);
        this._checkItemListener();
        for (var n = 0, i = e.length; n < i; n++) this.emit(e[n])
      }, a.prototype._onItemChgd = function(t) {
        var e = this._optMap;
        for (var r in e) {
          var n = e[r],
            i = n.type,
            o = n.numInfoMap;
          if (2 == i && o)
            for (var a in o)
              if (t[a]) {
                this._setDirty(r);
                break
              }
        }
      }, a.prototype._checkItemListener = function() {
        var t = this._optMap,
          e = !1,
          r = this.usrCtrl;
        if (r) {
          for (var i in t) {
            var o = t[i];
            if (2 == o.type && o.numInfoMap) {
              e = !0;
              break
            }
          }
          e ? r.on(n.$ITEM_CHGD, this._onItemChgd, this) : r.offCtx(this, n.$ITEM_CHGD)
        }
      }, a.prototype.doItemRed = function(t, e) {
        var r = this,
          n = r._optMap[t];
        if (!n || 2 != n.type) return !1;
        var o = n.numInfoMap,
          a = r._redMap[t],
          s = !0;
        for (var u in o) {
          var l = o[u],
            f = parseInt(u),
            c = i(f, r);
          if (!(s = r._checkNumRequired(c, f, l, n.type))) break
        }
        return a != s && (r._redMap[t] = s, e || r.emit(t), !0)
      }, a.prototype.doPropRed = function(t, e) {
        var r = this,
          n = r._optMap[t],
          i = r.usrCtrl;
        if (!n || 3 != n.type || !i) return !1;
        var o = n.numInfoMap,
          a = r._redMap[t],
          s = !0;
        for (var u in o) {
          var l = o[u],
            f = i[u];
          if (!(s = r._checkNumRequired(f, u, l, n.type))) break
        }
        return a != s && (r._redMap[t] = s, e || r.emit(t), !0)
      }, a.prototype.doLogicRed = function(t, e) {
        var r = this,
          n = r._redMap[t],
          i = r._optMap[t];
        if (!i) return !1;
        if (4 != i.type) return !1;
        var o = i.logicHandler;
        if (!o) {
          var a = i.logicName;
          if (!a || 0 != a.indexOf("logic_")) return !1;
          o = r[a]
        }
        if ("function" != typeof o) return !1;
        var s = n != (r._redMap[t] = o.call(r, t));
        return s && !e && r.emit(t), s
      }, a.prototype.doAll = function() {
        var t = this,
          e = t._optMap,
          r = {};
        for (var n in e) {
          var i = e[n].type;
          1 == i || (4 == i ? t.doLogicRed(n, !0) && (r[n] = !0) : 2 == i ? t.doItemRed(n, !0) && (r[n] = !0) : 3 == i && t.doPropRed(n, !0) && (r[n] = !0))
        }
        for (var o in r) t.emit(o)
      }, a.prototype._checkNumRequired = function(t, e, r, n) {
        var i = this;
        if (!t) return !1;
        var o = r.numRequired;
        return null == o && (o = (r.numRequiredGetter || i.numRequiredGetter).call(i, i, r, e, n)), null == o && (o = 999999999), r.numRequired <= 0 && (o = 999999999), t >= o
      }, a.prototype.numRequiredGetter = function(t, e, r, n) {}, a
    }(t.Emitter);
    n.RedCtrl = a, e(a.prototype, "mo.RED.RedCtrl")
  }(t.RED || (t.RED = {}))
}(u || (u = {})),
function(t) {
  var n, i;
  n = t.RED || (t.RED = {}), i = function(e) {
    function n() {
      return null !== e && e.apply(this, arguments) || this
    }
    return r(n, e), n.prototype.ctor_b = function() {
      e.prototype.ctor_b.call(this), this._ctrlMap = {}
    }, n.prototype.get = function(t) {
      return this._ctrlMap[t]
    }, n.prototype.isRed = function(e, r) {
      if (t.EDITOR) return !0;
      var n = this._ctrlMap[e];
      return !!n && n.isRed(r)
    }, n.prototype.watch = function(e, r, n, i) {
      if (t.EDITOR) return !0;
      if (e && r) {
        var o = this._ctrlMap[e];
        if (!o) return t.warn("RedCtrl【" + e + "】not registered！");
        o.on(r, n, i)
      }
    }, n.prototype.offWatch = function(e, r, n, i) {
      if (t.EDITOR) return !0;
      if (e && r) {
        var o = this._ctrlMap[e];
        o && o.off(r, n, i)
      }
    }, n.prototype.reset = function(t) {
      this.offAll();
      var e = this._ctrlMap;
      for (var r in e) {
        var n = e[r];
        delete e[r], n && (t ? n.destroy() : n.offCtx(this))
      }
    }, n.prototype.register = function(e) {
      if (e && e.name) {
        var r = e.name;
        if (!r) return t.warn("Register failed: RedCtrl【" + e.__className + "】has no name！");
        var n = this._ctrlMap,
          i = n[r];
        i != e && (i && i.offCtx(this), n[r] = e)
      }
    }, n.prototype.unRegister = function(t, e) {
      var r = this._ctrlMap[t];
      delete this._ctrlMap[t], r && (e ? r.destroy() : r.offCtx(this))
    }, n
  }(t.Emitter), n.Mgr = i, e(i.prototype, "mo.RED.Mgr"), n.mgr = new i
}(u || (u = {})),
function(t) {
  ! function(t) {
    t.genBGs("remoteCfgEnabled"), t.genVGs("remoteCfgRoot")
  }(t.PROJ || (t.PROJ = {}))
}(u || (u = {})),
function(t) {
  var e, r, n;
  e = t.D || (t.D = {}), r = {}, n = {}, e.hasCfgFailed = function() {
    return !t.OBJ.isEmpty(n)
  }, e.load = function(i, o, a) {
    if (!i) return a();
    var s = t.PROJ.zone,
      u = s && "default" != s ? "[" + s + "]" : "";
    t.CHAIN.begin(i).each((function(i, a, s) {
      i = i.toLowerCase();
      var l = t.PROJ.remoteCfgEnabled && t.PROJ.remoteCfgRoot;
      if (l) {
        t.lang && (i = "(" + t.lang + ")/" + i);
        var f = /^http[s]?:\/\//i;
        if (!l.match(f)) {
          var c = location && location.href;
          if (c) {
            var p = c.match(f),
              h = p && p[0];
            l = h + c.replace(h, "").split("/")[0] + "/" + l
          }
        }
        i = "" + l + i
      }
      var d = t.PATH.extname(i),
        g = i.substring(0, i.length - d.length),
        v = u ? "" + g + u + d : i;
      if (r[i]) return s();
      var _ = t.R,
        y = t.PROJ.importantResRetryCount;
      _.setRetryCount && y && _.setRetryCount && _.setRetryCount(v, t.PROJ.importantResRetryCount), (t.PROJ.tagRes = t.PROJ.tagRes || {})[v] = 1, _.loadTo("global", v, (function() {
        var a = _.get(v, "content");
        _.unload("global", [v]), a ? (".bin" == d && (a = t.STR.from(a)), ".json" != d && (a = JSON.parse(a)), r[i] = !0, delete n[v]) : n[v] = !0, a = a || {}, e.register(a || {}), o && o(v), s()
      }))
    })).end(a)
  }
}(u || (u = {})),
function(t) {
  var e = "SOCKET.ws.";

  function r(t, e) {
    e.__eventsInited || (e.onmessage = function(e) {
      t._on_message(e.data)
    }, e.onopen = function() {
      t._on_open()
    }, e.onclose = function() {
      t._on_close(0, "close")
    }, e.onerror = function() {
      t._on_error(new Error("socket error"))
    }, e.__eventsInited = !0)
  }
  t.isBackground = !1, f.game.on(f.Game.EVENT_HIDE, (function() {
    t.isBackground = !0, t.lifecycle.emit("ON_BACKGROUND")
  })), f.game.on(f.Game.EVENT_SHOW, (function() {
    t.isBackground = !1, t.lifecycle.emit("ON_FOREGROUND")
  })), t.handlerMgr.set(e + "initEvents", (function(t, e) {
    r(t, e)
  })), t.handlerMgr.set(e + "create", (function(e, n) {
    var i = t.NET.getPemPath(n),
      o = i ? new WebSocket(n, [], i) : new WebSocket(n);
    return r(e, o), o
  })), t.handlerMgr.set(e + "connect", (function(t, e, r) {})), t.handlerMgr.set(e + "close", (function(t, e) {
    e.close()
  })), t.handlerMgr.set(e + "write", (function(t, e, r) {
    e.send(r)
  })), t.handlerMgr.set(e + "ping", (function(t, e) {}))
}(u || (u = {})),
function(t) {
  ! function(t) {
    t.genBGs("soundGlobalEnabled", !0)
  }(t.PROJ || (t.PROJ = {}))
}(u || (u = {})),
function(t) {
  var n = function(t) {
    function e() {
      return null !== t && t.apply(this, arguments) || this
    }
    return r(e, t), e.prototype.ctor_b = function() {
      t.prototype.ctor_b.call(this), this.defaultVolume_bg = .8, this.defaultVolume_eff = 1, this._histList = [], this._chnMap = {}, this.maxEffCount = 3, this._uk2Url = {}
    }, e.prototype._getV = function(t, e) {
      var r = this.storage;
      if (r) {
        var n = r.get(t);
        if (null != n) return n
      }
      return e
    }, e.prototype._setV = function(t, e) {
      var r = this.storage;
      r && r.set(t, e)
    }, Object.defineProperty(e.prototype, "enabled_bg", {
      get: function() {
        return this._getV("enabled_soundBg", !0)
      },
      set: function(t) {
        this._setV("enabled_soundBg", t)
      },
      enumerable: !1,
      configurable: !0
    }), Object.defineProperty(e.prototype, "enabled_eff", {
      get: function() {
        return this._getV("enabled_soundEff", !0)
      },
      set: function(t) {
        this._setV("enabled_soundEff", t)
      },
      enumerable: !1,
      configurable: !0
    }), Object.defineProperty(e.prototype, "volume_bg", {
      get: function() {
        return this._getV("volume_bg", this.defaultVolume_bg)
      },
      set: function(t) {
        this._setV("volume_bg", t), this._chn_bg && (this._chn_bg.volume = t)
      },
      enumerable: !1,
      configurable: !0
    }), Object.defineProperty(e.prototype, "volume_eff", {
      get: function() {
        return this._getV("volume_eff", this.defaultVolume_eff)
      },
      set: function(t) {
        this._setV("volume_eff", t)
      },
      enumerable: !1,
      configurable: !0
    }), e.prototype.playBg = function(t) {
      this._stoped_bg = !1;
      var e = this.url_bg;
      if (t && e && this._chn_bg) {
        if (t == e) return;
        this._stop(this._chn_bg), this._chn_bg = null
      }
      e = this.url_bg = t || e, this._play(e, !0)
    }, e.prototype.stopBg = function() {
      this._stoped_bg = !0, this._chn_bg && (this._stop(this._chn_bg), this._chn_bg = null)
    }, e.prototype.playEff = function(t, e, r) {
      return this._play(t, !1, e, r)
    }, e.prototype.stopEff = function(t) {
      if (t) {
        this._stopChnByUrl(t);
        var e = this._uk2Url;
        for (var r in e) t == e[r] && delete e[r]
      }
    }, e.prototype.stopEffByUk = function(t) {
      var e = this._histList;
      if (t) {
        for (var r = 0; r < e.length;) e[r] == t ? e.splice(r, 1) : r++;
        delete this._uk2Url[t], this._stop(this._chnMap[t])
      }
    }, e.prototype.click = function() {
      this.playEff(this.url_click)
    }, e.prototype.clickTab = function() {
      var t = this.url_clickTab || this.url_click;
      this.playEff(t)
    }, e.prototype._onB = function() {
      this.stopBg()
    }, e.prototype._onF = function() {
      this.playBg()
    }, e.prototype._stop = function(t) {}, e.prototype._stopChnByUrl = function(t) {
      for (var e = this, r = e._chnMap, n = e._histList, i = 0; i < n.length;) {
        var o = r[n[i]];
        o && o.url == t ? (n.splice(i, 1), e._stop(o)) : i++
      }
    }, e.prototype._play = function(t, e, r, n) {
      return null
    }, e.prototype.getCompleteEventNameByUrl = function(t) {
      return t ? "complete-" + t : null
    }, e.prototype.getCompleteEventNameByUk = function(t) {
      return t ? "complete_uk-" + t : null
    }, e
  }(t.Emitter);
  t.SoundCtrl = n, e(n.prototype, "mo.SoundCtrl")
}(u || (u = {})),
function(t) {
  var n;
  ! function(n) {
    t.LOG.initLogger(t.AB.WEB, "mo.AB.WEB"), t.LOG.setLvl("mo.AB.WEB", 3);
    var i = {};
    n.setCustDeviceInfo = function(e) {
      t.OBJ.merge(i, e)
    };
    var o = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return r(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this.apiList = []
      }, e.prototype.emit = function(t, e) {
        this.plugin && this.plugin.emit("$every", t, e || {})
      }, e.prototype.isEnabled = function() {
        return !0
      }, e.prototype.isApiEnabled = function(t) {
        return this.apiList.indexOf(t) >= 0
      }, e.prototype._onBeforeBoot = function() {}, e.prototype.boot = function(t) {
        this._onBeforeBoot();
        for (var e = {
            name: this.name,
            version: this.version
          }, r = this.plugin.apiList, n = 0; n < r.length; n++) {
          var i = r[n];
          this.isApiEnabled(i) || (e.disabledList = e.disabledList || []).push(i)
        }
        this._onBoot(e, t)
      }, e.prototype._onBoot = function(t, e) {
        e(null, t)
      }, e
    }(t.Class);
    n.RawPluginAdapter = o, e(o.prototype, "mo.AB.WEB.RawPluginAdapter");
    var a = ["windows", "linux", "mac", "android", "ios", "ipad", "ohos", "openharmony", "qnx", "web-mobile", "devtools"],
      s = function(e) {
        function i() {
          return null !== e && e.apply(this, arguments) || this
        }
        return r(i, e), i.prototype.ctor_b = function() {
          e.prototype.ctor_b.call(this), this.apiList = [], this._adapterMap = {}
        }, i.prototype.isEnabled = function() {
          return !0
        }, i.prototype.register = function(t) {
          if (t) {
            var e = this._adapterMap;
            e[t.name] || (e[t.name] = t, t.plugin = this)
          }
        }, i.prototype.boot = function(e, r) {
          var i = this,
            o = {
              name: this.name,
              version: this.version,
              apiList: this.apiList,
              adapters: [],
              data: {}
            };
          t.CHAIN.begin(this._adapterMap).limit(1, (function(t, e, r) {
            t.boot((function(t, e) {
              t && (e.err = t), o.adapters.push(e), r()
            }))
          })).end((function(t) {
            t && n.error(t), i._onBoot(o, r)
          }))
        }, i.prototype._onBoot = function(t, e) {
          e(null, t)
        }, i.prototype.run = function(e, r, n, i) {
          var o = this._adapterMap[e],
            a = this.apiList;
          if (!o) throw t.ntMsgMgr_common.get("adapterNotExists");
          if (a.indexOf(r) < 0) throw t.ntMsgMgr_common.get("apiNotExists");
          if (o.apiList.indexOf(r) < 0) throw t.ntMsgMgr_common.get("apiNotExists");
          var s = o[r];
          if (!s) throw t.ntMsgMgr_common.get("apiNotExists");
          s.call(o, n, i)
        }, i
      }(t.Emitter);
    n.RawPlugin = s, e(s.prototype, "mo.AB.WEB.RawPlugin");
    var u = function(e) {
      function o() {
        return null !== e && e.apply(this, arguments) || this
      }
      return r(o, e), o.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._registeredList = [], this._pluginMap = {}
      }, o.prototype.register = function(t) {
        var e = this;
        if (t && t.isEnabled()) {
          var r = t.__classPath,
            n = this._registeredList;
          if (!(n.indexOf(r) >= 0)) {
            n.push(r);
            var i = t.name;
            this._pluginMap[i] = t, t.on("$every", (function(t, r) {
              e.emit(i, t, r)
            }))
          }
        }
      }, o.prototype.boot = function(e, r) {
        var o = this,
          s = navigator.appVersion,
          u = s.substring(s.indexOf("(") + 1, s.indexOf(")")).split(" "),
          l = window.innerWidth,
          f = window.innerHeight,
          c = {
            name: i.name,
            packageVersion: i.packageVersion,
            packageName: i.packageName,
            deviceId: i.deviceId,
            deviceName: u[0].replace(";", ""),
            systemVersion: u[u.length - 1].replace(/_/gi, "."),
            systemLang: navigator.language,
            memoryState: null,
            networkType: "unknown",
            cpuType: null,
            screenWidth: l,
            screenHeight: f,
            platform: t.SYS.os
          },
          p = function() {
            if (!c.deviceId) {
              var t = localStorage.getItem("MO.__deviceId");
              t && (c.deviceId = t)
            }
            var e = {
              plugins: Object.keys(o._pluginMap),
              appInfo: c,
              data: {}
            };
            r(null, e)
          };
        if (!t.SYS.isMiniGame) return p();
        t.SYS.miniGame.getSystemInfo({
          success: function(t) {
            try {
              var e = t.platform,
                r = t.system;
              if (r) {
                var i = /[\d]+.[\d]+.[\d]+$/,
                  o = (r = r.toLowerCase()).match(i);
                if (o && o.length && (c.systemVersion = o[0]), 0 == r.indexOf("ipad")) e = "ipad";
                else if ("devtools" == e)
                  for (var s = r.replace(i, ""), u = 0, l = a.length; u < l; u++) {
                    var f = a[u];
                    if (0 == s.indexOf(f)) {
                      e = f;
                      break
                    }
                  }
              }
              c.platform = e, c.deviceName = t.model
            } catch (t) {
              n.error(t)
            }
            p()
          },
          fail: function(t) {
            n.error(t), p()
          }
        })
      }, o.prototype.bootPlugin = function(e, r) {
        var i = this,
          o = {
            list: []
          };
        t.CHAIN.begin(e).limit(1, (function(t, e, r) {
          var n = t.name,
            a = t.config || {};
          i._pluginMap[n].boot(a, (function(t, e) {
            t && (e.err = t), o.list.push(e), r()
          }))
        })).end((function(t) {
          t && n.error(t), r(null, o)
        }))
      }, o.prototype.run = function(e, r, n, i, o) {
        var a = this._pluginMap[e];
        if (!a) throw t.ntMsgMgr_common.get("pluginNotExists");
        a.run(r, n, i, o)
      }, o
    }(t.Emitter);
    n.RawPluginMgr = u, e(u.prototype, "mo.AB.WEB.RawPluginMgr"), n.rawPluginMgr = new u, t.handlerMgr.register("mo.AB.WEB.request", (function(t, e, r) {
      try {
        "boot" == t ? n.rawPluginMgr.boot(e.config, r) : "bootPlugin" == t ? n.rawPluginMgr.bootPlugin(e.list, r) : "run" == t ? n.rawPluginMgr.run(e.plugin, e.adapter, e.api, e.opt, r) : r("Api [" + t + "] not exists!")
      } catch (t) {
        r(t)
      }
    }))
  }((n = t.AB || (t.AB = {})).WEB || (n.WEB = {}))
}(u || (u = {})),
function(t) {
  var n;
  ! function(n) {
    var i = "exitApp",
      o = "reloadApp",
      a = "setClipboardData",
      s = function(t) {
        function e() {
          return null !== t && t.apply(this, arguments) || this
        }
        return r(e, t), e.prototype.ctor = function() {
          this.name = "basic", this.version = "1.0.0", this.apiList.push(i, o, a), this.register(new u)
        }, e
      }(n.RawPlugin);
    n.RawPlugin_basic = s, e(s.prototype, "mo.AB.WEB.RawPlugin_basic");
    var u = function(e) {
      function n() {
        return null !== e && e.apply(this, arguments) || this
      }
      return r(n, e), n.prototype.ctor = function() {
        this.name = "default", this.version = "1.0.0";
        var e = this.apiList;
        e.push(i, o);
        var r = !0;
        t.SYS.isMiniGame ? r = !(!t.SYS.miniGame || !t.SYS.miniGame.setClipboardData) : t.SYS.isBrowser && (r = !!(document && document.createElement && document.execCommand)), r && e.push(a)
      }, n.prototype.exitApp = function(e, r) {
        if (t.SYS.isMiniGame) {
          var n = t.SYS.miniGame;
          return n && n.exitMiniProgram ? void n.exitMiniProgram({
            success: function() {
              r()
            },
            fail: r
          }) : r()
        }
        try {
          window.close(), -1 != navigator.userAgent.indexOf("Firefox") || -1 != navigator.userAgent.indexOf("Chrome") ? (window.location.href = "about:blank", window.close()) : (window.opener = null, window.open("", "_self"), window.close())
        } catch (t) {
          return console.error(t), r(t)
        }
        r()
      }, n.prototype.reloadApp = function(e, r) {
        if (t.SYS.isMiniGame) {
          var n = t.SYS.miniGame;
          return n && n.restartMiniProgram ? void n.restartMiniProgram({}) : void this.exitApp({}, r)
        }
        try {
          if ("undefined" != typeof window && window.parent) try {
            window.parent.location.reload()
          } catch (t) {
            location.reload()
          } else location.reload()
        } catch (t) {
          r(t)
        }
      }, n.prototype.setClipboardData = function(e, r) {
        var n = e.data || e.content;
        if (t.SYS.isMiniGame) t.SYS.miniGame.setClipboardData({
          data: e.content,
          success: function(t) {
            r(null, t)
          },
          fail: function(t) {
            r({
              msg: "failed",
              res: t
            })
          }
        });
        else {
          var i = document.createElement("input");
          document.body.appendChild(i), i.value = n, i.select(), document.execCommand("Copy"), i.className = "copyDocument", i.style.display = "none", document.body.removeChild(i), r()
        }
      }, n
    }(n.RawPluginAdapter);
    n.RawPluginAdapter_basic = u, e(u.prototype, "mo.AB.WEB.RawPluginAdapter_basic"), n.rawPluginMgr.register(new s)
  }((n = t.AB || (t.AB = {})).WEB || (n.WEB = {}))
}(u || (u = {})),
function(t) {
  ! function(t) {
    t.genVGs("patchCdn"), t.genVGs("patchGameId")
  }(t.PROJ || (t.PROJ = {}))
}(u || (u = {})),
function(t) {
  ! function(n) {
    var i = void 0,
      o = function() {
        function t(t) {
          this._content = {}, this.parent = t
        }
        return t.getGlobal = function() {
          return void 0 !== i ? i : i = "undefined" != typeof window ? window : "undefined" != typeof globalThis ? globalThis : null
        }, t.prototype.setVar = function(t, e) {
          this._content[t] = e
        }, t.prototype.var = function(t) {
          var e = this._content;
          e.hasOwnProperty(t) || (e[t] = void 0)
        }, t.prototype.get = function(e) {
          var r = this._content;
          if (r.hasOwnProperty(e)) return r[e];
          if (this.parent) return this.parent.get(e);
          var n = t.getGlobal();
          if (n) return n[e];
          throw new Error("getErr:var " + e + " not exist")
        }, t.prototype.set = function(t, e) {
          var r = this._content;
          if (r.hasOwnProperty(t)) return r[t] = e, e;
          if (this.parent) return this.parent.set(t, e);
          throw new Error("setErr:var " + t + " not exist")
        }, t
      }();
    n.Scope = o, e(o.prototype, "mo.INTERPRETER.Scope");
    var a = function(t, e, r) {
      void 0 === e && (e = 0), this.scope = t, this.pc = e, this.stack = r || []
    };
    n.Executer = a, e(a.prototype, "mo.INTERPRETER.Executer");
    var s = {},
      u = {},
      l = {};

    function f(t, e) {
      if (!e) return e;
      var r = s[t];
      return r ? r(e, t) : e
    }

    function c(t, e) {
      var r = u[t];
      return r ? r(e) : null
    }

    function p(t) {
      return l[t]
    }
    n.setDecoder = function(t, e) {
      s[t] = e
    }, n.decode = f, n.setVMCfgParser = function(t, e) {
      u[t] = e
    }, n.parseVMCfg = c, n.setExecuterClass = function(t, e) {
      l[t] = e
    }, n.getExecuterClass = p;
    var h = function() {
      function t(t) {
        this._srcContent = "string" == typeof t ? JSON.parse(t) : t, this.type = this._srcContent[0]
      }
      return t.prototype.prepare = function() {
        if (!this._codesPrepared) {
          this._codesPrepared = !0;
          var t = this._srcContent,
            e = this.type = t[0],
            r = f(e, t[1]),
            n = f(e, t[2]),
            i = f(e, t[3]);
          this.cfg = c(e, r) || {}, this.codes = n, this.valueReferences = i, delete this._srcContent
        }
      }, t.prototype.run = function() {
        this.prepare();
        var t = this._rootExecuter || (this._rootExecuter = this.createExecuter(null, 0, []));
        return t.scope.setVar("__vm__", this), t.run(), this.returnValue
      }, t.prototype.createExecuter = function(t, e, r) {
        var n = new o(t),
          i = new(p(this.type))(n, e, r);
        return i.vm = this, i
      }, t.prototype.destroy = function() {}, t
    }();
    n.VM = h, e(h.prototype, "mo.INTERPRETER.VM");
    var d = function() {
      function e(t) {
        var e = t[0],
          r = t[1],
          n = t[2],
          i = t[3],
          o = t[4];
        this._key = e, this._version = r, this._script = n ? "string" == typeof n ? JSON.parse(n) : n : null, this._condition = o ? "string" == typeof o ? JSON.parse(o) : o : null, this._replacePaths = i || [], this._bakMap = {}
      }
      return e.prototype._check = function(e) {
        for (var r = this._replacePaths, n = 0, i = r.length; n < i; n++) {
          var a = r[n] && r[n].trim();
          if (a) {
            for (var s = a.split("."), u = s.pop(), l = o.getGlobal(), f = 0, c = s.length; f < c && (l = l[s[f]]); f++);
            if (!l) return !1;
            e[a] = l[u]
          }
        }
        try {
          var p = this._condition && new h(this._condition);
          if (p) {
            var d = p.run();
            if (p.destroy(), !d) return !1
          }
        } catch (e) {
          return t.error(e), !1
        }
        return !0
      }, e.prototype.load = function() {
        if (this._done) return !0;
        var e = {},
          r = "[" + this._key + ": " + this.version + "]";
        if (!this._check(e)) return t.warn("Condition of patch " + r + " condition not satisfied."), !1;
        t.warn("Begin to load patch " + r + "."), this._bakMap = e;
        try {
          var n = new h(this._script);
          n.run(), n.destroy()
        } catch (e) {
          return t.error("Patch " + r + " error:"), t.error(e), !1
        }
        return this._done = !0, t.warn("Patch " + r + " is done!"), !0
      }, e.prototype.unload = function() {
        var t = this._bakMap;
        for (var e in this._bakMap = {}, t) {
          for (var r = e.split("."), n = r.pop(), i = o.getGlobal(), a = 0, s = r.length; a < s && (i = i[r[a]]); a++);
          i && (i[n] = t[e])
        }
        return !0
      }, e
    }();
    n.Patch = d, e(d.prototype, "mo.INTERPRETER.Patch");
    var g = d.prototype;
    t.__define(g, "key", (function() {
      return this._key
    })), t.__define(g, "version", (function() {
      return this._version
    })), t.__define(g, "done", (function() {
      return this._done
    }));
    var v = function(e) {
      function n() {
        return null !== e && e.apply(this, arguments) || this
      }
      return r(n, e), n.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._map = {}, this._versionMap = {}, this._patchInfoMap = {}, this.setPatchJsonGetter((function(e, r, n, i, o, a) {
          var s = e + "/patch/" + r + "/" + n + "/" + i + "-" + o + ".json";
          t.NET.getJson(s, {}, a)
        }))
      }, n.prototype.setPatchJsonGetter = function(t) {
        this._patchJsonGetter = t
      }, n.prototype._getPatchJson = function(e, r, n, i) {
        var o = this._patchJsonGetter;
        if (!o) return i("patch json getter is null");
        o(this.cdn || t.PROJ.patchCdn, this.gameId || t.PROJ.patchGameId, e, r, n, i)
      }, n.prototype.getPatch = function(t) {
        return this._map[t]
      }, n.prototype.loadPatch = function(e, r) {
        var n = this,
          i = e.key;
        this._loadPatch(e, (function(e, o) {
          if (r) {
            if (e) return r(e);
            var a = n._map[i];
            r(null, {
              changed: !!o,
              done: a && a.done
            })
          } else e && t.error(e)
        }))
      }, n.prototype._loadPatch = function(e, r) {
        if (!e) return r("patch info is null");
        var n = this,
          i = this._versionMap,
          o = e.key,
          a = this._map[o],
          s = e.version,
          u = e.md5,
          l = e.scriptMd5,
          f = i[o],
          c = e.clientVersion;
        if (c && c != t.PROJ.version) return r();
        if (null != f && f >= s) return r();
        if (i[o] = s, a) {
          if (a.version >= s) return t.warn("Ignore patch [" + o + ": " + s + "]: local version [" + a.version + "]."), r();
          if (a.md5 && a.md5 == u || a.scriptMd5 && a.scriptMd5 == l) return t.warn("Ignore patch [" + o + ": " + s + "]: md5 or scriptMd5 is same."), r()
        }
        this._getPatchJson(o, s, u, (function(t, e) {
          if (t) return r(t);
          if (i[o] != s) return r("Patch [" + o + ": " + s + "] has been changed version!");
          if (e[0] != o || e[1] != s) return r("patch json error");
          var f = new d(e);
          f.md5 = u, f.scriptMd5 = l, a && a.unload(), n._map[o] = f, f.load(), f.done && n.emit("DONE", f), r(null, f)
        }))
      }, n.prototype.unloadPatch = function(e) {
        var r = this._map[e];
        return delete this._map[e], delete this._versionMap[e], r ? r.unload() : (t.warn("patch " + e + " not exist"), !1)
      }, n.prototype.unloadAllPatch = function() {
        for (var t in this._map) this.unloadPatch(t)
      }, n.prototype.checkAll = function() {
        var t = this._map;
        for (var e in t) {
          var r = t[e];
          r.done || (r.load(), r.done && this.emit("DONE", r))
        }
      }, n
    }(t.Emitter);
    n.PatchMgr = v, e(v.prototype, "mo.INTERPRETER.PatchMgr"), n.patchMgr = new v
  }(t.INTERPRETER || (t.INTERPRETER = {}))
}(u || (u = {})),
function(n) {
  ! function(n) {
    for (var i = function(t, e, r) {
        throw new Error("Unexpected code " + r)
      }, o = [], a = {
        0: function(t, e) {},
        4: function(t, e) {
          e.push(void 0)
        },
        5: function(t, e) {
          e.push(null)
        },
        6: function(t, e) {
          e.push({})
        },
        7: function(t, e) {
          e.push([])
        },
        8: function(t, e) {
          e.push(!0)
        },
        9: function(t, e) {
          e.push(!1)
        },
        10: function(t, e) {
          t.num()
        },
        11: function(t, e) {
          t.addr()
        },
        12: function(t, e) {
          t.str()
        },
        60: function(t, e) {
          t.str(!0)
        },
        1: function(t, e) {
          e.pop()
        },
        13: function(t, e) {
          var r = t.vm.codes;
          e.push(r[t.pc++]), t.vm.cfg.isByte && (t.pc += r[t.pc])
        },
        2: function(t, e) {
          e.push(e[e.length - 1])
        },
        3: function(t, e) {
          e.push(e[e.length - 2], e[e.length - 1])
        },
        26: function(t, e) {
          t.scope.var(e.pop())
        },
        27: function(t, e) {
          e.push(t.scope.get(e.pop()))
        },
        28: function(t, e) {
          e.push(t.scope.set(e.pop(), e.pop()))
        },
        14: function(t, e) {
          t.pc = e.pop()
        },
        15: function(t, e) {
          var r = e.pop();
          e.pop() && (t.pc = r)
        },
        16: function(t, e) {
          var r = e.pop();
          e.pop() || (t.pc = r)
        },
        21: function(t, e) {
          var r = e.pop(),
            n = e.pop(),
            i = e.pop(),
            o = function() {
              for (var e = [], n = 0; n < arguments.length; n++) e[n] = arguments[n];
              var i = t.vm.createExecuter(t.scope, r, [e]),
                o = i.scope;
              return o.setVar("this", this), o.setVar("arguments", e), i.run()
            };
          Object.defineProperty(o, "name", {
            value: i
          }), Object.defineProperty(o, "length", {
            value: n
          }), Object.defineProperty(o, "hf", {
            value: 1
          }), e.push(o)
        },
        22: function(t, e) {
          var r = e.pop(),
            n = e.pop(),
            i = e.pop();
          e.push(n.apply(i, r))
        },
        23: function(t, e) {
          var r = e.pop(),
            n = e.pop();
          e.push(new(n.bind.apply(n, [null].concat(r))))
        },
        25: function(t, e) {
          for (var r = e.pop(), n = 0; n < r; n++) t.scope.set(e.pop(), void 0)
        },
        29: function(t, e) {
          var r = e.pop(),
            n = e.pop();
          e.push(n[r])
        },
        30: function(t, e) {
          var r = e.pop(),
            n = e.pop(),
            i = e.pop();
          e.push(i[n] = r)
        },
        31: function(t, e) {
          var r = e.pop(),
            n = e.pop();
          e.push(n in r)
        },
        32: function(t, e) {
          var r = e.pop(),
            n = e.pop();
          e.push(delete n[r])
        },
        33: function(t, e) {
          var r = e.pop(),
            n = e.pop();
          e.push(n == r)
        },
        34: function(t, e) {
          var r = e.pop(),
            n = e.pop();
          e.push(n != r)
        },
        35: function(t, e) {
          var r = e.pop(),
            n = e.pop();
          e.push(n === r)
        },
        36: function(t, e) {
          var r = e.pop(),
            n = e.pop();
          e.push(n !== r)
        },
        37: function(t, e) {
          var r = e.pop(),
            n = e.pop();
          e.push(n < r)
        },
        38: function(t, e) {
          var r = e.pop(),
            n = e.pop();
          e.push(n <= r)
        },
        39: function(t, e) {
          var r = e.pop(),
            n = e.pop();
          e.push(n > r)
        },
        40: function(t, e) {
          var r = e.pop(),
            n = e.pop();
          e.push(n >= r)
        },
        41: function(t, e) {
          var r = e.pop(),
            n = e.pop();
          e.push(n + r)
        },
        42: function(t, e) {
          var r = e.pop(),
            n = e.pop();
          e.push(n - r)
        },
        43: function(t, e) {
          var r = e.pop(),
            n = e.pop();
          e.push(n * r)
        },
        44: function(t, e) {
          var r = e.pop(),
            n = e.pop();
          e.push(Math.pow(n, r))
        },
        45: function(t, e) {
          var r = e.pop(),
            n = e.pop();
          e.push(n / r)
        },
        46: function(t, e) {
          var r = e.pop(),
            n = e.pop();
          e.push(n % r)
        },
        47: function(t, e) {
          var r = e.pop();
          e.push(~r)
        },
        48: function(t, e) {
          var r = e.pop(),
            n = e.pop();
          e.push(n | r)
        },
        49: function(t, e) {
          var r = e.pop(),
            n = e.pop();
          e.push(n ^ r)
        },
        50: function(t, e) {
          var r = e.pop(),
            n = e.pop();
          e.push(n & r)
        },
        51: function(t, e) {
          var r = e.pop(),
            n = e.pop();
          e.push(n << r)
        },
        52: function(t, e) {
          var r = e.pop(),
            n = e.pop();
          e.push(n >> r)
        },
        53: function(t, e) {
          var r = e.pop(),
            n = e.pop();
          e.push(n >>> r)
        },
        54: function(t, e) {
          var r = e.pop(),
            n = e.pop();
          e.push(n || r)
        },
        55: function(t, e) {
          var r = e.pop(),
            n = e.pop();
          e.push(n && r)
        },
        56: function(t, e) {
          var r = e.pop();
          e.push(!r)
        },
        57: function(t, e) {
          var r = e.pop(),
            n = e.pop();
          e.push(n instanceof r)
        },
        58: function(e, r) {
          var n = r.pop();
          r.push(t(n))
        },
        18: function(t, e) {
          throw e.pop()
        },
        20: function(t, e) {
          var r = e.pop(),
            n = e.pop(),
            i = e.pop();
          try {
            t.run()
          } catch (r) {
            if (!i) throw r;
            e.push(r), t.pc = i, t.run()
          } finally {
            n && (t.pc = n, t.run())
          }
          t.pc = r
        },
        17: function(t, e) {
          var r = e.pop(),
            n = e.pop(),
            i = e.pop();
          for (var o in i) e.push(o), t.pc = n, t.run();
          t.pc = r
        },
        19: function(t, e) {
          for (var r = e.pop(), n = e.pop(), i = 0, o = e.pop(); i < o.length; i++) {
            var a = o[i];
            e.push(a), t.pc = r, t.run()
          }
          t.pc = n
        }
      }, s = 0; s < 255; s++) o.push(a[s] ? a[s] : i);
    var u = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return r(e, t), e.prototype.getAddr = function(t, e) {
        return this.vm.codes[t]
      }, e.prototype.setNOP = function(t, e) {
        for (var r = this.vm.codes, n = 0; n < e; n++) r[t + n] = 0
      }, e.prototype.addr = function() {
        var t = this.vm.codes,
          e = this.pc - 1;
        this.stack.push(t[this.pc++]), t[e] = 13
      }, e.prototype.num = function() {
        var t = this.vm.codes,
          e = this.pc - 1;
        this.stack.push(t[this.pc++]), t[e] = 13
      }, e.prototype.str = function(t) {
        var e = this.vm.codes,
          r = this.pc,
          n = r - 1;
        t && (e[r] = this.vm.valueReferences[e[r]]), this.stack.push(e[this.pc++]), e[n] = 13
      }, e.prototype.run = function() {
        for (var t = this.vm.codes;;) {
          var e = t[this.pc++];
          if (24 == e) return this.stack.pop();
          0 != e && o[e](this, this.stack, e)
        }
      }, e
    }(n.Executer);
    n.SimpleExecuter = u, e(u.prototype, "mo.INTERPRETER.SimpleExecuter"), n.setExecuterClass(1, u), n.setDecoder(1, (function(t) {
      return "string" == typeof t && (t = JSON.parse(t)), t
    })), n.setVMCfgParser(1, (function(t) {
      return {}
    }))
  }(n.INTERPRETER || (n.INTERPRETER = {}))
}(u || (u = {}));