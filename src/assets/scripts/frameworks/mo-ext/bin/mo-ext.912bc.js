var t = require("../../../../../../@babel/runtime/helpers/typeof"),
  e = window.__reflect,
  n = window.__extends;
s = window.mo = window.mo || {}, l = window.CONST = window.CONST || {}, u = window.modosdk = window.modosdk || {}, p = window.G = window.G || {}, "undefined" == typeof globalThis && ("undefined" != typeof window ? window.globalThis = window : "undefined" != typeof global && (global.globalThis = global)), "undefined" == typeof global && (globalThis.global = globalThis);
for (var r = 0, i = (f = ["mo", "moe", "CONST", "modosdk", "G", "egret", "moegret", "mocs"]).length; r < i; r++) {
  var o = f[r];
  globalThis[o] = globalThis[o] || {}
}
var a, s = globalThis.mo,
  l = (globalThis.moe, globalThis.CONST),
  u = globalThis.modosdk,
  p = globalThis.G,
  c = (globalThis.moegret, globalThis.mocs, globalThis.env, globalThis.egret, globalThis.eui, globalThis.cc);
globalThis.jsb;
(function(t) {
  t.operCharMap = {
    "+": "+",
    "-": "-",
    "*": "*",
    "/": "/",
    "%": "%",
    "&": "&",
    "|": "|",
    "=": "=",
    "!": "!",
    ">": ">",
    "<": "<",
    "?": "?",
    ":": ":"
  }, t.operPriority = {
    "+": 6,
    "-": 6,
    "*": 7,
    "/": 7,
    "%": 7,
    "&&": 3,
    "||": 2,
    "==": 4,
    "!=": 4,
    ">": 5,
    ">=": 5,
    "<": 5,
    "<=": 5,
    "?": 1,
    ":": 1,
    "!": 99,
    "!!": 99
  }, t.mathOperMap = {
    "+": "+",
    "-": "-",
    "*": "*",
    "/": "/",
    "%": "%"
  }, t.preLogicOperMap = {
    "!": !0,
    "!!": !0,
    "-": !0,
    "+": !0
  }, t.groupOpeStartrMap = {
    "(": ")"
  }, t.groupOperEndMap = {
    ")": "("
  }, t.code2Msg = {
    1001: "不支持的操作符: ${operator}",
    1002: "字符串未闭合",
    1003: "分组未闭合",
    1004: "语法有误",
    1005: "运算符不能连续出现",
    1006: "变量或者常量不能连续出现",
    1007: "不能以运算符结尾",
    2001: "未设置编译器实例，请先调用setCompiler方法",
    2002: "表达式内部不能嵌套表达式",
    2003: "表达式内部不能嵌套转换器",
    2004: "转换器内部不能嵌套转换器（包括转换器参数中）",
    2006: "表达式未闭合",
    2007: "转换器未闭合",
    2008: "转换器名称不能为空"
  };
  var n = function() {
    function e(e, n) {
      var r = t.code2Msg[e];
      r || (r = "未知错误(" + e + ")"), n && (r = a.STR.placeholder(r, n)), this.code = e, this.params = n || {}, this.err = new Error(r)
    }
    return e.prototype.check = function(t, e) {
      return this.code == t && (a.OBJ.equals(this.params, e) || a.OBJ.isEmpty(this.params) && a.OBJ.isEmpty(e))
    }, e.prototype.toString = function() {
      return this.err.toString()
    }, e
  }();
  t.ExpError = n, e(n.prototype, "mo.EXP.ExpError")
})((a = s || (s = {})).EXP || (a.EXP = {})),
function(r) {
  var i, o;
  i = r.EXP || (r.EXP = {}), o = function(e) {
    function r() {
      return null !== e && e.apply(this, arguments) || this
    }
    return n(r, e), r.prototype.ctor_b = function() {
      e.prototype.ctor_b.call(this), this._cacheMap = {}, this._valueGetterMap = {}
    }, r.prototype.parse = function(t, e) {
      t = t.trim();
      var n = this._cacheMap;
      if (!e && n[t]) return n[t];
      var r = this._parse(t);
      return n[t] = r, r
    }, r.prototype._handleOperStr = function(t, e) {
      var n = null,
        r = t.match(/[!]+$/);
      if (r) {
        var o = (n = r[0]).length;
        o == t.length ? (n = null, t = o % 2 ? "!" : "!!") : (t = t.substring(0, t.length - n.length), n = o % 2 ? "!" : "!!")
      }
      if (null == i.operPriority[t]) throw new i.ExpError(1001, {
        operator: t
      });
      return e.children.push(t), n && e.children.push(n), null
    }, r.prototype._parse = function(t) {
      for (var e = 0, n = {
          children: []
        }, r = 0, o = 0, a = null, s = !1, l = t.length, u = [], p = null; o < l;) {
        var c = t[o];
        if (" " !== c && "\t" !== c && "\n" !== c && "\r" !== c)
          if ("`" !== c)
            if (s) o++;
            else if (i.groupOpeStartrMap[c]) {
          null !== p && (p = this._handleOperStr(p, n)), r < o && this._processSegment(n, t, r, o);
          var h = {
            children: [],
            $parentStackIndex: e
          };
          n.children.push(h), u.push(n), e = u.length, n = h, r = o + 1, a = c, o++
        } else i.groupOperEndMap[c] && (null != p && (p = this._handleOperStr(p, n)), null !== a && i.groupOpeStartrMap[a] === c) ? (r < o && this._processSegment(n, t, r, o), u.length > 0 && (e = (n = u.pop()).$parentStackIndex || 0), r = o + 1, a = null, o++) : i.operCharMap[c] ? (null === p ? (r < o && this._processSegment(n, t, r, o), p = c) : p += c, r = o + 1, o++) : null === p ? o++ : p = this._handleOperStr(p, n);
        else {
          if (s) {
            s = !1;
            var f = t.substring(r + 1, o);
            null == i.operPriority[f] ? n.children.push(f) : n.children.push({
              value: f
            }), r = o + 1, a = null
          } else s = !0, null != p ? p = this._handleOperStr(p, n) : r < o && this._processSegment(n, t, r, o), r = o, a = "`";
          o++
        } else {
          if (s) {
            o++;
            continue
          }
          for (null !== p ? p = this._handleOperStr(p, n) : r < o && this._processSegment(n, t, r, o); o < l && (" " === t[o] || "\t" === t[o] || "\n" === t[o] || "\r" === t[o]);) o++;
          r = o
        }
      }
      if (null != p && this._handleOperStr(p, n), r < o && this._processSegment(n, t, r, o), s) throw new i.ExpError(1002);
      if (u.length > 0) throw new i.ExpError(1003);
      return this._miniNode(this._optimizeNode(n))
    }, r.prototype._processSegment = function(t, e, n, r) {
      var i = e.substring(n, r).trim();
      if (i) {
        var o = this._parseSegment(i);
        t.children.push(o)
      }
    }, r.prototype._parseSegment = function(t) {
      if (t = t.trim(), /^-?\d+(\.\d+)?$/.test(t)) return parseFloat(t);
      if ("true" === t) return !0;
      if ("false" === t) return !1;
      if ("null" === t) return null;
      if ("undefined" !== t) {
        var e = t,
          n = null,
          r = null;
        if (0 === e.indexOf("G.") ? (n = "G", e = e.substring(2)) : 0 === e.indexOf("mo.") && (n = "mo", e = e.substring(3)), n) {
          var i = this._getCtrlNameEndIndex(e, "Ctrl.", ".ctrl.");
          i < 0 && (i = this._getCtrlNameEndIndex(e, "Mgr.", ".mgr.")), r = e.substring(0, i), e = e.substring(i + 1)
        } else 0 == e.indexOf("$ctrl.") && (r = "$ctrl", e = e.substring(6));
        var o = {};
        return n && (o.scope = n), r && (o.ctrl = r), e && (o.path = e), o
      }
    }, r.prototype._getCtrlNameEndIndex = function(t, e, n) {
      var r = t.lastIndexOf(e),
        i = t.lastIndexOf(n),
        o = -1,
        a = 0;
      return r > i ? (o = r, a = e.length - 1) : (o = i, a = n.length - 1), o > 0 ? o + a : -1
    }, r.prototype._optimizeNode = function(e) {
      if ("object" != t(e) || null == e || !("children" in e)) return e;
      var n = e,
        r = n.children;
      if (!r || 0 === r.length) return null;
      if (delete n.$parentStackIndex, 1 === r.length) return this._optimizeNode(r[0]);
      for (var i = [], o = this._processOperatorPriority(n, i), a = 0, s = i.length; a < s; ++a) this._optimizeTernaryOperator(i[a]);
      return o
    }, r.prototype._processOperatorPriority = function(e, n) {
      for (var r = [], o = [], a = e.children, s = {
          children: []
        }, l = s, u = null, p = !1, c = 0, h = a.length; c < h; ++c) {
        var f = a[c];
        if ("object" == t(f) && null != f && "children" in f) {
          var d = this._processOperatorPriority(f, n);
          l.children.push(d), p = !1
        } else {
          var g = "string" == typeof f ? i.operPriority[f] : null;
          if (null != g) {
            if (null == u && (u = g), "!" == f || "!!" == f) {
              var _ = a[c + 1],
                y = "!" == f ? 1 : 2;
              if ("string" == typeof _ && null != i.operPriority[_]) throw new i.ExpError(1004);
              if ("object" == t(_) && null != _) {
                var v = _.boolType;
                _.boolType = 1 == v ? 1 == y ? 2 : 1 : y, l.children.push(_)
              } else l.children.push({
                boolType: y,
                value: _
              });
              c++, p = !1;
              continue
            }
            if ("?" === f && -1 == n.indexOf(l) && n.push(l), p) throw new i.ExpError(1005);
            if (p = !0, g > u) {
              var m = l.children.pop();
              if (null == m) throw new i.ExpError(1004);
              var C = {
                children: [m, f]
              };
              l.children.push(C), r.push(l), o.push(u), l = C, u = g;
              continue
            }
            if (g == u) l.children.push(f);
            else if (r.length > 0) l = r.pop(), u = o.pop(), c--, p = !1;
            else {
              var b = {
                children: [].concat(l.children)
              };
              l.children.length = 0, l.children.push(b), l.children.push(f), u = g
            }
          } else {
            if (!p && l.children.length > 0) throw new i.ExpError(1006);
            l.children.push(f), p = !1
          }
        }
      }
      return s
    }, r.prototype._optimizeTernaryOperator = function(t) {
      if (t && t.children && !(t.children.length < 5)) {
        for (var e = t.children, n = {
            children: []
          }, r = [], o = n, a = !1, s = 0, l = e.length; s < l; ++s) {
          var u = e[s];
          a && "?" != u && (o = r.pop()), a = !1;
          var p = o.children;
          if ("?" == u)
            if (p.indexOf("?") >= 0) {
              var c = {
                children: [p.pop(), u]
              };
              p.push(c), r.push(o), o = c
            } else p.push(u);
          else if (":" == u) {
            if (p.indexOf("?") < 0) throw new i.ExpError(1004);
            p.push(u)
          } else p.push(u), 5 == p.length && (a = !0)
        }
        if (a && (o = r.pop()), r.length > 0) throw new i.ExpError(1004);
        t.children = n.children
      }
    }, r.prototype._miniNode = function(e) {
      if ("object" != t(e) || null == e || !("children" in e)) return e;
      delete e.$parentStackIndex;
      var n = e.children;
      if (1 === n.length) return this._miniNode(n[0]);
      for (var r = 0, i = n.length; r < i; ++r) {
        var o = n[r];
        "object" == t(o) && null != o && "children" in o && (n[r] = this._miniNode(o))
      }
      return e
    }, r.prototype.setValueGetter = function(t, e) {
      this._valueGetterMap[t] = e
    }, r.prototype.run = function(t, e, n) {
      this.hnimo = !1;
      var r = this._run(t, e, n);
      return this.hnimo ? null : r
    }, r.prototype._run = function(e, n, r) {
      if (this.hnimo) return null;
      if (null == n || "object" != t(n)) return n;
      var o = n.boolType,
        a = n.value,
        s = n.children,
        l = n.path;
      if ("value" in n);
      else if (l) a = (0, this._valueGetterMap[n.scope || "*"])(e, n);
      else {
        if (!(s && s.length > 0)) throw new i.ExpError(1004);
        a = this._calc(e, s, r)
      }
      return 1 == o ? a = !a : 2 == o && (a = !!a), a
    }, r.prototype._calc = function(e, n, r) {
      var o = null,
        a = 1,
        s = n[0],
        l = n[1],
        u = n.length,
        p = t(s);
      if ("string" == p)
        if (i.preLogicOperMap[s]) {
          if (!i.preLogicOperMap[s]) throw new i.ExpError(1004);
          if (u < 2) throw new i.ExpError(1004);
          if ("string" == typeof l && null != i.operPriority[l]) throw new i.ExpError(1004);
          if (o = this._run(e, l, r), this.hnimo) return null;
          if (r && null == o && i.mathOperMap[s]) return this.hnimo = !0, null;
          "!" == s ? o = !o : "!!" == s ? o = !!o : "-" == s ? o = -o : "+" == s && (o = +o), a = 2
        } else o = s;
      else if (s && "object" == p) {
        if (o = this._run(e, s, r), this.hnimo) return null
      } else o = s;
      if (a >= u) return o;
      for (var c = null, h = a, f = u; h < f; ++h) {
        var d = n[h],
          g = null;
        if ("object" == t(d)) {
          if (g = this._run(e, d, r), this.hnimo) return null
        } else if (g = d, "string" == typeof d && null != i.operPriority[d]) {
          if (c) throw new i.ExpError(1005);
          c = d;
          continue
        }
        if (!c) throw new i.ExpError(1006);
        if (r && (null == g || null == o) && i.mathOperMap[c]) return this.hnimo = !0, null;
        if ("+" == c) o += g;
        else if ("-" == c) o -= g;
        else if ("*" == c) o *= g;
        else if ("/" == c) o /= g;
        else if ("%" == c) o %= g;
        else if ("&&" == c) o = o && g;
        else if ("||" == c) o = o || g;
        else if ("==" == c) o = o == g;
        else if ("!=" == c) o = o != g;
        else if (">" == c) o = o > g;
        else if (">=" == c) o = o >= g;
        else if ("<" == c) o = o < g;
        else if ("<=" == c) o = o <= g;
        else {
          if ("?" == c) {
            if (5 != u || 2 != h || ":" != n[3]) throw new i.ExpError(1004);
            var _ = o ? n[2] : n[4];
            if (o = this._run(e, _, r), this.hnimo) return null;
            c = null;
            break
          }
          if (":" == c) throw new i.ExpError(1004)
        }
        c = null
      }
      if (c) throw new i.ExpError(1007);
      return o
    }, r
  }(r.Class), i.Compiler = o, e(o.prototype, "mo.EXP.Compiler"), i.compiler = new o
}(s || (s = {})),
function(r) {
  var i, o, a;
  i = r.EXP || (r.EXP = {}), o = [], a = function(e) {
    function a() {
      return null !== e && e.apply(this, arguments) || this
    }
    return n(a, e), a.prototype.setCompiler = function(t) {
      this._compiler = t
    }, a.prototype.setLangTransfer = function(t) {
      this._langTransfer = t
    }, a.prototype.setConverter = function(t) {
      this._converter = t
    }, a.prototype.parseOrigin = function(t) {
      return this._parseOrigin(t, 0)
    }, a.prototype._parseOrigin = function(t, e) {
      if (!t) return [];
      for (var n = [], r = 0, o = t.length, a = !1, s = !1, l = !1, u = 0, p = 0; r < o;) {
        var c = t.charAt(r),
          h = r + 1 < o ? t.charAt(r + 1) : "",
          f = r + 2 < o ? t.charAt(r + 2) : "";
        if ("`" !== c)
          if (a) r++;
          else if ("$" !== c || "{" !== h || s || l)
          if ("$" !== c || "@" !== h || "{" !== f || s || l)
            if (!s && !l || "{" !== c)
              if (!s && !l || "}" !== c) {
                if (s && "$" === c && "@" === h && "{" === f) throw new i.ExpError(2003);
                if (s && "$" === c && "{" === h) throw new i.ExpError(2002);
                if (l && "$" === c && "@" === h && "{" === f) throw new i.ExpError(2004);
                1 !== e || s || l || "," !== c || (r > p && (n.push(0), n.push(t.substring(p, r))), p = r + 1), r++
              } else {
                if (u > 0) {
                  u--, r++;
                  continue
                }
                s ? (n.push(1), n.push(t.substring(p, r)), s = !1) : l && (n.push(2), n.push(t.substring(p, r)), l = !1), p = r + 1, r++
              }
        else u++, r++;
        else r > p && (n.push(0), n.push(t.substring(p, r))), l = !0, p = r + 3, r += 3;
        else r > p && (n.push(0), n.push(t.substring(p, r))), s = !0, p = r + 2, r += 2;
        else a = !a, r++
      }
      if (s) throw new i.ExpError(2006);
      if (l) throw new i.ExpError(2007);
      return p < o && (n.push(0), n.push(t.substring(p))), n
    }, a.prototype._handleBaseSegment = function(t) {
      var e = t;
      return "null" == e ? e = null : "undefined" == e ? e = void 0 : "true" == e ? e = !0 : "false" == e ? e = !1 : r.STR.isNum(e) ? e = r.STR.parseNumOrStr(e) : "`" == e[0] && "`" == e[e.length - 1] && (e = e.substring(1, e.length - 1)), e
    }, a.prototype.parse = function(t) {
      if (!this._compiler) throw new i.ExpError(2001);
      if (!t) return [];
      var e = t;
      if ("#" === t.charAt(0) && this._langTransfer) {
        var n = t.substring(1);
        e = this._langTransfer(n) || t
      }
      for (var r = this.parseOrigin(e), o = [], a = 0, s = r.length; a < s; a += 2) {
        var l = r[a],
          u = r[a + 1];
        switch (l) {
          case 0:
            o.push(this._handleBaseSegment(u));
            break;
          case 1:
            var p = this._compiler.parse(u);
            o.push(p);
            break;
          case 2:
            var c = this._parseConverter(u);
            o.push(c)
        }
      }
      return o
    }, a.prototype._parseConverter = function(t) {
      var e = t.indexOf("|"),
        n = (e < 0 ? t : t.substring(0, e)).trim(),
        r = [];
      if (!n) throw new i.ExpError(2008);
      if (e > 0) {
        var o = t.substring(e + 1).trim();
        o && this._parseConverterParams(o, r)
      }
      return {
        name: n,
        params: r,
        tmpNodeType: 1
      }
    }, a.prototype._parseConverterParams = function(t, e) {
      for (var n = this._parseOrigin(t, 1), r = 0, o = n.length; r < o; r += 2) {
        var a = n[r],
          s = n[r + 1];
        switch (a) {
          case 0:
            var l = s.trim();
            l ? e.push(this._handleBaseSegment(l)) : e.push(null);
            break;
          case 1:
            var u = this._compiler.parse(s);
            e.push(u);
            break;
          case 2:
            throw new i.ExpError(2004)
        }
      }
    }, a.prototype._runNode = function(e, n, r) {
      if (this.srvboin) return r;
      var i = this._compiler;
      if (null != n && "object" == t(n)) {
        if (1 == n.tmpNodeType) {
          for (var o = n.params, a = [], s = 0, l = o.length; s < l; s++) {
            var u = o[s];
            if (u && "object" == t(u) ? a.push(i.run(e, u, void 0 !== r)) : a.push(u), i.hnimo) return this.srvboin = !0, r
          }
          var p = this._converter(n.name, a);
          return null == p && void 0 !== r && (this.srvboin = !0, p = r), p
        }
        var c = i.run(e, n, void 0 !== r);
        return i.hnimo && (this.srvboin = !0), c
      }
      return n
    }, a.prototype.runNode = function(t, e, n) {
      return this.srvboin = !1, this._runNode(t, e, n)
    }, a.prototype.run = function(t, e, n) {
      this.srvboin = !1;
      var r = e ? e.length : 0,
        i = void 0 !== n;
      if (!r) return i ? n : null;
      for (var a = o, s = 0; s < r; s++) {
        var l = this._runNode(t, e[s], n);
        if (null == l && i) {
          this.srvboin = !0;
          break
        }
        1 == r ? a.push(l) : a.push(l + "")
      }
      if (this.srvboin) return o.length = 0, n;
      var u = 1 == a.length ? a[0] : a.join("");
      return o.length = 0, u
    }, a.prototype.getValue = function(t, e, n) {
      var r = this.parse(e);
      return this.run(t, r, n)
    }, a
  }(r.Class), i.TemplateParser = a, e(a.prototype, "mo.EXP.TemplateParser"), i.templateParser = new a, i.templateParser.setCompiler(i.compiler), i.templateParser.setLangTransfer((function(t) {
    var e = t.substring(0),
      n = r.getLangText(e);
    return null == n ? (r.error("语言包中找不到【" + e + "】对应的值！"), t) : n
  })), i.templateParser.setConverter((function(t, e) {
    return r.converter.run(t, e)
  }))
}(s || (s = {})),
function(t) {
  var n = function() {
    function t() {
      this.autoRefresh = !0
    }
    return t.prototype.batch = function(t) {
      if (t) {
        var e = this.autoRefresh,
          n = t(this.owner);
        this.autoRefresh = e, n && this._refresh()
      }
    }, t.prototype.refresh = function() {
      this._refresh()
    }, t.prototype.refreshInner = function() {
      this.autoRefresh && this._refresh()
    }, t.prototype._refresh = function() {
      var t = {},
        e = this.owner,
        n = this.onBefore,
        r = this.onRefresh,
        i = this.onAfter;
      n && n.call(e, t) || (r && r.call(e, t), i && i.call(e, t))
    }, t
  }();
  t.RefreshCtrl = n, e(n.prototype, "mo.RefreshCtrl")
}(s || (s = {})),
function(t) {
  t.__define(t, "EDITOR", (function() {
    return t.isEditorMode
  }))
}(s || (s = {})),
function(e) {
  ! function(n) {
    n.isEditorMode = !1, e.__define(n, "VALUE_TYPE", (function() {
        return {
          str: 0,
          num: 1,
          bool: 2
        }
      })),
      function(t) {
        t.none = "", t.linear = "linear", t.smooth = "smooth", t.fade = "fade", t.constant = "constant", t.quadIn = "quadIn", t.quadOut = "quadOut", t.quadInOut = "quadInOut", t.quadOutIn = "quadOutIn", t.cubicIn = "cubicIn", t.cubicOut = "cubicOut", t.cubicInOut = "cubicInOut", t.cubicOutIn = "cubicOutIn", t.quartIn = "quartIn", t.quartOut = "quartOut", t.quartInOut = "quartInOut", t.quartOutIn = "quartOutIn", t.quintIn = "quintIn", t.quintOut = "quintOut", t.quintInOut = "quintInOut", t.quintOutIn = "quintOutIn", t.sineIn = "sineIn", t.sineOut = "sineOut", t.sineInOut = "sineInOut", t.sineOutIn = "sineOutIn", t.expoIn = "expoIn", t.expoOut = "expoOut", t.expoInOut = "expoInOut", t.expoOutIn = "expoOutIn", t.circIn = "circIn", t.circOut = "circOut", t.circInOut = "circInOut", t.circOutIn = "circOutIn", t.elasticIn = "elasticIn", t.elasticOut = "elasticOut", t.elasticInOut = "elasticInOut", t.elasticOutIn = "elasticOutIn", t.backIn = "backIn", t.backOut = "backOut", t.backInOut = "backInOut", t.backOutIn = "backOutIn", t.bounceIn = "bounceIn", t.bounceOut = "bounceOut", t.bounceInOut = "bounceInOut", t.bounceOutIn = "bounceOutIn"
      }(n.ANI_NAME || (n.ANI_NAME = {}));
    var r, i, o = {
      str: 0,
      num: 1,
      bool: 2
    };

    function a(t) {
      return i ? i(t) : e.OBJ.getValue(globalThis, t)
    }
    n.getExpType = function(t) {
      return o[t] || 0
    }, n.checkExpType = function(t) {
      for (var e = [], n = 1; n < arguments.length; n++) e[n - 1] = arguments[n];
      if (!e.length) return !1;
      var r = null;
      if ("number" == typeof t ? r = t : "string" == typeof t && (r = o[t]), null != r)
        for (var i = 0, a = e.length; i < a; i++)
          if (r == e[i]) return !0;
      return !1
    }, n.setGlobalDataCtrlGetter = function(t) {
      r = t
    }, n.getGlobalDataCtrl = function(t) {
      return r ? r(t) : e.OBJ.getValue(globalThis, t)
    }, n.setGlobalValueGetter = function(t) {
      i = t
    }, n.getGlobalValue = a, n.newExpMode = !1;
    var s = e.EXP.compiler,
      l = function(t, e) {
        var n = e.scope + ".";
        return e.ctrl && (n += e.ctrl + "."), a(n += e.path)
      };
    s.setValueGetter("mo", l), s.setValueGetter("G", l), s.setValueGetter("*", (function(t, n) {
      var r = n.path;
      return "$ctrl" == n.ctrl && (r = "$ctrl." + r), t && t.getValue ? t.getValue(r) : e.OBJ.getValue(t, r)
    })), n.CTRL_EXP = /\$\{[^\{\}]+\}/g, n.CTRL_EXP_2 = /^\$\{[^\{\}]+\}$/g, n.LANG_EXP = /#[a-z0-9_\$]+/gi, n.TRANS_PRE_EXP = /\$@\{/g;
    var u = {};
    n.setCompPropType = function(t, e, n) {
      for (var r = u[t] = u[t] || {}, i = 0, o = e.length; i < o; ++i) r[e[i]] = n
    };
    var p = {};

    function c(t, e) {
      var n = p[t],
        r = n ? n[e] || n["*"] : null;
      if (r) return r;
      var i = p.$;
      return i ? i[e] : null
    }
    n.setPropDescMap = function(t, n, r) {
      r && (p[t] = {}), p[t] = e.OBJ.merge(p[t] || {}, n)
    }, n.getPropDesc = c, n.setProp = function r(i, o, a, s, l) {
      if (s && o && !1 !== o.isValid) {
        !i && a && (i = c(a, s));
        var u = null,
          p = null;
        if (i) {
          u = i.setter, p = i.linker, i.transValue && (l = i.transValue(l));
          var h = t(l),
            f = i.type;
          if (1 == f) {
            if ("string" == h && (l = e.STR.parseNumOrStr(l)), "" === l) l = null;
            else if ("string" == typeof l) return
          } else 0 == f ? null != l && "string" != h && (l += "") : 2 == f ? l = !!l : 3 == f && (l = l || "FFFFFF", "string" == h && (l = n.toColor(l)));
          if (i.cannotBeNull && null == l) return
        }
        u ? u(o, l, s, a) : o[s] = l, e.EDITOR && e.emitter.emit("EDITOR_ON_PROP", o, s, l);
        var d = p && p(l);
        if (d)
          for (var g in d) r(c(a, g), o, a, g, d[g])
      }
    }, n.setPropDescMap("$", {
      __style__: {
        type: 0,
        setter: function(t, e, r, i) {
          n.styleMgr.exec(t, i, e)
        }
      },
      __d__: {
        type: 0,
        setter: function(n, r, i) {
          null == r || "object" != t(r) || Array.isArray(r) || (n.setData ? n.setData(r) : e.error(i + " has no setData method"))
        }
      }
    }), n.toColor = function(t) {
      return t
    }
  }(e.DD || (e.DD = {}))
}(s || (s = {})),
function(t) {
  ! function(t) {
    var e = {
        "+": !0,
        "-": !0,
        "*": !0,
        "/": !0,
        "%": !0,
        "&&": !0,
        "||": !0,
        "?": !0,
        ":": !0,
        "==": !0,
        "!=": !0,
        ">": !0,
        ">=": !0,
        "<": !0,
        "<=": !0
      },
      n = {};

    function r(t, n) {
      if (!(n = n.trim())) return n;
      var r = t.children = t.children || [],
        a = n.substring(0, 2);
      if (e[a] ? (r.push({
          type: "oper",
          content: a
        }), n = n.substring(2)) : "?" != (a = n[0]) && e[a] && (r.push({
          type: "oper",
          content: a
        }), n = n.substring(1)), n) {
        var s = null,
          l = n.length,
          u = n,
          p = l >= 2 ? n.substring(n.length - 2) : null;
        e[p] ? (u = n.substring(0, n.length - 2).trim(), s = p) : (p = l >= 1 ? n.substring(n.length - 1) : null, e[p] && (u = n.substring(0, n.length - 1).trim(), s = p));
        var c = o(u, ["||", "&&", /==|!=|>=|<=|>|</], (function(t) {
            var e = t.indexOf("?");
            if (e >= 0) {
              var n = {
                  type: "group",
                  children: []
                },
                r = n.children,
                o = t.indexOf(":"),
                a = t.substring(0, e),
                s = t.substring(e + 1, o),
                l = t.substring(o + 1);
              return r.push(i(a)), r.push({
                type: "oper",
                content: "?"
              }), r.push(i(s)), r.push({
                type: "oper",
                content: ":"
              }), r.push(i(l)), n
            }
            return i(t)
          })),
          h = c.children;
        if (h && h.length > 2 && !h[0].content && "?" == h[1].content) {
          if (r.length > 1) {
            var f = {
              type: "group",
              children: r
            };
            r = t.children = [f]
          }
          for (var d = 1; d < h.length; d++) r.push(h[d]);
          t.type = "group"
        } else r.push(c);
        s && r.push({
          type: "oper",
          content: s
        })
      }
    }

    function i(t) {
      return o(t, [/[+\-]/, /[*/%]/], (function(t) {
        var e = (t = t.trim()).replace(/^[!]+/, ""),
          n = t.length - e.length,
          r = n % 2 == 1,
          i = {
            content: e
          };
        return r ? (i.antonymous = r, i.isBool = !0) : n > 0 && (i.isBool = !0), i
      }))
    }

    function o(t, e, n, r) {
      return r = r || 0, e.length <= r ? n(t) : function(t, e, n) {
        var r = t.split(e);
        if (1 == r.length) return n(t);
        for (var i = {
            type: "group",
            children: []
          }, o = 0, a = 0, s = r.length; a < s; a++) {
          var l = r[a];
          if (!l.trim()) throw "表达式【" + t + "】有误！";
          var u = t.indexOf(l, o);
          if (o) {
            var p = t.substring(o, u);
            i.children.push({
              type: "oper",
              content: p
            })
          }
          o = u + l.length, i.children.push(n(l))
        }
        return i
      }(t, e[r], (function(t) {
        return o(t, e, n, r + 1)
      }))
    }

    function a(t, e, n, i) {
      if (e.needPriority = !0, !(i >= n.length)) {
        var o = n.indexOf("(", i),
          s = n.indexOf(")", i);
        if (o < 0 && s < 0) {
          if (0 != t.count) throw "表达式【" + n + "】的括号未对称，请检查！";
          r(e, i ? n.substring(i) : n)
        } else if (o >= 0 && (s < 0 || s > o)) {
          var l = e.children = e.children || [];
          r(e, n.substring(i, o)), t.count++, t.stack.push(e);
          var u = {
            type: "group"
          };
          l.push(u), a(t, u, n, o + 1)
        } else {
          if (!(s >= 0 && (o < 0 || o > s))) throw "表达式【" + n + "】有误，请检查！";
          if (r(e, n.substring(i, s).trim()), t.count--, !(e = t.stack.pop())) throw "表达式【" + n + "】的括号未对称，请检查！";
          a(t, e, n, s + 1)
        }
      }
    }
    t.parseExp = function(t, e) {
      t = t.trim(), e && delete n[t];
      var r = n[t];
      if (r) return r;
      var i = {};
      return a({
        stack: [],
        count: 0
      }, i, t, 0), r = function t(e, n) {
        var r = e.children;
        if (!r || !r.length) return e;
        for (var i = 0, o = r.length; i < o; i++) r[i] = t(r[i]);
        return (n || !e.needPriority || (function(e) {
          var n = e.children;
          if (!n) return e;
          if (1 == n.length) return n[0];
          for (var r = [], i = {}, o = 0, s = n.length; o < s; o++) {
            var l = n[o];
            r.push("oper" == l.type ? l.content : o), i[o] = l
          }
          var u = {};
          a({
            stack: [],
            count: 0
          }, u, r.join(""), 0), (u = function t(e, n) {
            if ("oper" == e.type) return e;
            var r = e.children;
            if (!r || !r.length) return n[e.content] || e;
            for (var i = 0, o = r.length; i < o; i++) r[i] = t(r[i], n);
            return e
          }(u = t(u, !0), i)).children && u.children.length && (1 == u.children.length ? u.children[0] : (e.children = u.children, 1 == e.children.length && e.children[0]))
        }(e), r = e.children, delete e.needPriority, r && r.length)) && 1 == r.length ? r[0] : e
      }(i), n[t] = r, r
    }
  }(t.DD || (t.DD = {}))
}(s || (s = {})),
function(r) {
  var i, o, a;
  i = r.DD || (r.DD = {}), o = {}, a = function(e) {
    function a() {
      return null !== e && e.apply(this, arguments) || this
    }
    return n(a, e), a.prototype.ctor_b = function() {
      e.prototype.ctor_b.call(this), this._expNodeMap = {}, this._cacheMap = {}
    }, a.prototype._handleAstNode = function(e, n) {
      if (null != e && "object" == t(e) && !("value" in e)) {
        var r = e.path;
        if (r) {
          var i = r.indexOf("."),
            o = i > 0 ? r.substring(0, i) : r,
            a = e.scope,
            s = e.ctrl;
          e.path;
          var l = null;
          if (a ? "G" != a && "mo" != a || s && (l = a + "." + s) : l = s || "*", l) {
            var u = n[l] = n[l] || [];
            u.indexOf(o) < 0 && u.push(o)
          }
        } else {
          var p = e.children;
          if (p)
            for (var c = 0, h = p.length; c < h; c++) {
              var f = p[c];
              this._handleAstNode(f, n)
            }
        }
      }
    }, a.prototype._parse = function(e, n) {
      var i = this._cacheMap,
        o = i[e];
      if (o) return o.invalid && r.error("非法的表达式【" + e + "】，请检查！"), o;
      o = i[e] = {};
      try {
        var a = r.EXP.templateParser.parse(e);
        if (1 == a.length) {
          var s = a[0];
          if (null == s || "object" != t(s)) return delete i[e], o.value = s, o
        }
        o.tNodes = a;
        for (var l = o.ctrlMap = o.ctrlMap || {}, u = 0, p = a.length; u < p; u++) {
          var c = a[u];
          if (null != c && "object" == t(c))
            if (null == c.tmpNodeType) this._handleAstNode(c, l);
            else {
              var h = c.params;
              if (h)
                for (var f = 0, d = h.length; f < d; f++) {
                  var g = h[f];
                  null != g && "object" == t(g) && this._handleAstNode(g, l)
                }
            }
        }
      } catch (n) {
        r.error("非法的表达式【" + e + "】，请检查！"), r.error(n), o.invalid = !0
      }
      return o
    }, a.prototype.parse = function(t, e) {
      if (i.newExpMode) {
        var n = e.exp;
        n = n.replace(i.LANG_EXP, (function(t) {
          var e = t.substring(1),
            n = r.getLangText(e);
          return null == n ? (r.error("语言包中找不到【" + e + "】对应的值！"), t) : n
        }));
        var o = this._parse(n, e.type);
        if ("value" in o) e.value = o.value;
        else {
          var a = o.ctrlMap,
            s = e.ctrlMap;
          for (var l in a) s[l] = [].concat(a[l])
        }
      } else {
        var u = this,
          p = e.type,
          c = e.exp,
          h = c.match(i.CTRL_EXP);
        if (!h) return 0 == p && "null" == c ? void(e.value = null) : "`" == c[0] && "`" == c[c.length - 1] ? void(e.value = c.substring(1, c.length - 1)) : ("true" == c ? e.value = !0 : "false" == c ? e.value = !1 : "null" == c ? e.value = null : r.STR.isNum(c) ? e.value = r.STR.parseNumOrStr(c) : e.value = 2 == p ? "0" != c && "false" != c : 1 == p ? c.indexOf(".") > 0 ? parseFloat(c) : parseInt(c) : c, void(2 == p ? e.value = !!e.value : 1 == p ? (isNaN(e.value) || "number" != typeof e.value) && r.warn("[" + c + "] not a number!") : 0 == p && (e.value = e.value + "")));
        if ((2 == p || 1 == p) && 1 != h.length) return r.error("表达式【" + c + "】不符合bool或者num类型的规范！"), void(e.invalid = !0);
        for (var f = e.ctrlMap = e.ctrlMap || {}, d = {}, g = 0, _ = h.length; g < _; g++) {
          var y = h[g];
          if (d[y]) return;
          d[y] = !0, y = y.substring(2, y.length - 1);
          var v = u.getExpNode(y);
          r.TREE.walk(v, (function(t) {
            var e = t.content;
            if (!t.type && e) {
              if (r.STR.isNum(e)) return !1;
              if ("`" == e[0] && "`" == e[e.length - 1]) return !1;
              var n = u._parseCtrlInfo(e);
              if (!n) return !1;
              var i = n.name,
                o = n.key,
                a = o.indexOf(".");
              if (a > 0 && (o = o.substring(0, a)), i) {
                var s = f[i] = f[i] || [];
                s.indexOf(o) < 0 && s.push(o)
              }
            }
            return !1
          }))
        }
      }
    }, a.prototype._parseCtrlInfo = function(t) {
      var e = null,
        n = null;
      if (0 == t.indexOf("G.") || 0 == t.indexOf("mo.")) {
        var r = this._getCtrlNameEndIndex(t, "Ctrl.", ".ctrl.");
        if (r < 0 && (r = this._getCtrlNameEndIndex(t, "Mgr.", ".mgr.")), r < 0) return null;
        e = t.substring(0, r), n = t.substring(r + 1)
      } else 0 == t.indexOf("$ctrl.") ? (e = "$ctrl", n = t.substring(6)) : (e = "*", n = t);
      return {
        name: e,
        key: n
      }
    }, a.prototype._getCtrlNameEndIndex = function(t, e, n) {
      var r = t.lastIndexOf(e),
        i = t.lastIndexOf(n),
        o = -1,
        a = 0;
      return r > i ? (o = r, a = e.length - 1) : (o = i, a = n.length - 1), o > 0 ? o + a : -1
    }, a.prototype.runExpNode = function(t, e, n) {
      var o, a = e.type,
        s = e.content;
      if (!a) return r.STR.isNum(s) ? r.STR.parseNumOrStr(s) : "`" == s[0] && "`" == s[s.length - 1] ? s.substring(1, s.length - 1) : (o = 0 == s.indexOf("G.") || 0 == s.indexOf("mo.") ? i.getGlobalValue(s) : t.getValue(s), e.antonymous ? !o : e.isBool ? !!o : n && o instanceof Date ? r.DATE.getTime(o) : o);
      if ("oper" == a) throw "表达式有误！";
      var l = e.children,
        u = this.runExpNode(t, l[0], n),
        p = l[1];
      if (p && "oper" == p.type && "?" == p.content) return u ? this.runExpNode(t, l[2], n) : this.runExpNode(t, l[4], n);
      for (var c = 1, h = l.length; c < h;) {
        var f = l[c],
          d = l[c + 1];
        c += 2;
        var g = f.content;
        if ("||" == g && u) return u;
        if ("&&" == g && !u) return u;
        var _ = this.runExpNode(t, d, n);
        if (">" == g) return u > _;
        if (">=" == g) return u >= _;
        if ("<" == g) return u < _;
        if ("<=" == g) return u <= _;
        if ("!=" == g) return u != _;
        if ("==" == g) return u == _;
        if ("+" == g) u += _;
        else if ("-" == g) u -= _;
        else if ("*" == g) u *= _;
        else if ("/" == g) u /= _;
        else if ("%" == g) u %= _;
        else if ("||" == g) u = u || _;
        else {
          if ("&&" != g) return r.error("未对oper【" + g + "】的操作进行处理！"), null;
          u = u && _
        }
      }
      return u
    }, a.prototype.getValue = function(t, e, n, a, s) {
      if (i.newExpMode) {
        if (e = e.replace(i.LANG_EXP, (function(t) {
            var e = t.substring(1),
              n = r.getLangText(e);
            return null == n ? (r.error("语言包中找不到【" + e + "】对应的值！"), t) : n
          })), void 0 !== n && e.search(i.CTRL_EXP) >= 0 && (n = void 0), null != n) return n;
        var l = this._parse(e, a);
        if (l.invalid) return e;
        if ("value" in l) return l.value;
        var u = r.EXP.templateParser.run(t, l.tNodes, s);
        return "string" == typeof u && u.match(r.STR.TRANS_EXP) ? r.EXP.templateParser.getValue(o, u, s) : u
      }
      var p = this,
        c = e;
      if (e = e.replace(i.LANG_EXP, (function(t) {
          var e = t.substring(1),
            n = r.getLangText(e);
          return null == n ? (r.error("语言包中找不到【" + e + "】对应的值！"), t) : n
        })), void 0 !== n && e.search(i.CTRL_EXP) >= 0 && (n = void 0), void 0 === n) {
        if (e.match(i.CTRL_EXP_2)) {
          var h = e.substring(2, e.length - 1),
            f = p.getExpNode(h);
          try {
            var d = p.runExpNode(t, f);
            if (null == d) return void 0 !== s ? s : null;
            if (i.checkExpType(a, 0)) d += "";
            else {
              if (i.checkExpType(a, 2)) return "false" != d && "0" != d && 0 != d && 0 != d && !!d;
              if (i.checkExpType(a, 1)) {
                if ("number" == typeof d) return d;
                if (!r.STR.isNum(d)) return r.error("表达式【" + e + "】的结果【" + d + "】不是数字类型，请检查！"), NaN;
                d = r.STR.parseNumOrStr(d)
              }
            }
            return "null" == d && (d = null), d
          } catch (t) {
            return r.error(t), e
          }
        }
        var g = !1,
          _ = e.search(i.TRANS_PRE_EXP) >= 0,
          y = e.replace(i.CTRL_EXP, (function(e) {
            if (!_ && g) return e;
            var n = e.substring(2, e.length - 1),
              i = p.getExpNode(n);
            try {
              var o = p.runExpNode(t, i, !0);
              return void 0 === s || null != o && "null" != o || (g = !0), o
            } catch (n) {
              return r.error(n), e
            }
          }));
        if (g && y.search(r.STR.TRANS_EXP) < 0) return s;
        "string" == typeof y && (y = r.STR.trans(y)), "null" == y ? n = null : i.checkExpType(a, 2) ? n = "false" != y && "0" != y && 0 != y && 0 != y && !!y : i.checkExpType(a, 1) ? r.STR.isNum(y) ? n = r.STR.parseNumOrStr(y) : (r.error("表达式【" + c + "】的结果【" + y + "】不是数字类型，请检查！"), n = NaN) : n = y
      } else "string" == typeof n && (c == n && (n = e), n = r.STR.trans(n));
      return n
    }, a.prototype.getExpNode = function(t) {
      if (!t || this.destroyed) return null;
      var e = this._expNodeMap[t];
      return e || (e = this._expNodeMap[t] = i.parseExp(t)), e.ms = Date.now(), e
    }, a.prototype.getExpValue = function(t, e) {
      var n = e;
      return e ? (e = e.trim(), r.STR.isNum(e) ? n = r.STR.parseNumOrStr(e) : "false" == e ? n = !1 : "true" == e ? n = !0 : "null" == e ? n = null : "`" == e[0] && "`" == e[e.length - 1] ? n = e.substring(1, e.length - 1) : t && e.match(r.DD.CTRL_EXP) && (n = this.getValue(t, e, void 0, null, null)), n) : n
    }, a
  }(r.Class), i.ExpHelper = a, e(a.prototype, "mo.DD.ExpHelper"), i.expHelper = new a
}(s || (s = {})),
function(t) {
  var r, i;
  r = t.DD || (t.DD = {}), i = function(e) {
    function r() {
      return null !== e && e.apply(this, arguments) || this
    }
    return n(r, e), r.prototype.ctor_b = function() {
      e.prototype.ctor_b.call(this), this._compInfoMap = {}
    }, r.prototype.parse = function(e) {
      var n = (e = e.trim()).length - 1;
      if ("]" != e[n]) return null;
      var r = e.indexOf("[");
      if (r < 0) return null;
      var i = e.substring(0, r),
        o = {};
      i && (o.name = i);
      var a = e.substring(r + 1, n),
        s = a.replace(/\\/gi, "/"),
        l = a.match(/^[a-z0-9_(,.) \-$]+\:/i);
      if (l) {
        var u = l[0],
          p = u.length;
        s = a.substring(p);
        var c = u.substring(0, p - 1),
          h = t.STR.getStrInKuohao(c, null, !0);
        o.type = t.STR.delKuohao(c, null, !0), h && (o.style = h)
      }
      return o.exp = s, o
    }, r.prototype.registerCompInfo = function(t, e, n, r) {
      this._compInfoMap[t] = {
        compName: e,
        propName: n,
        autoCreate: !!r
      }
    }, r.prototype.getCompInfo = function(t) {
      return this._compInfoMap[t]
    }, r.prototype.equalsName = function(t, e) {
      if (null == e) return !1;
      if ((t = t.trim()) == e) return !0;
      if (!t) return !1;
      if ("]" != (t = t.trim())[t.length - 1]) return !1;
      var n = t.indexOf("[");
      return !(n <= 0) && t.substring(0, n) == e
    }, r
  }(t.Emitter), r.NodeNameHelper = i, e(i.prototype, "mo.DD.NodeNameHelper"), r.nodeNameHelper = new i
}(s || (s = {})),
function(n) {
  var r, i;
  r = n.DD || (n.DD = {}), i = function() {
    function e() {}
    return e.prototype._equals = function(e, n, r) {
      return e && e.equals ? e.equals(n, r) : !(null != n && "object" == t(n) || null != r && "object" == t(r) || n !== r)
    }, e.prototype.set = function(e, i, o, a, s) {
      var l = this._value,
        u = i && i.origin,
        p = i && i.compName;
      if (u && p && o && (null != s || l !== s)) {
        var c = r.getPropDesc(p, o),
          h = a.expId,
          f = a.ani,
          d = this._ani,
          g = a.decimalPlaces,
          _ = a.type,
          y = null;
        if (!this._equals(c, l, s)) {
          this._aniExpId == h ? y = this._ani : this._aniExpId = this._ani = null, y || (y = f && r.aniMgr.get(f.name)), n.EDITOR && (y = null), d && d.stop(), this._value = s;
          var v = t(s),
            m = "number" == v,
            C = 1 == _ || 0 != _ && m;
          if (y) {
            this._aniExpId = h, this._ani = y;
            var b = f.durationExp && r.expHelper.getExpValue(e, f.durationExp);
            if (b && "number" == typeof b) {
              var I = f.beginValueExp,
                M = null;
              if (I && null != (M = r.expHelper.getExpValue(e, I)) && r.setProp(c, u, p, o, M), null == M && (M = c && c.getter ? c.getter(u) : u[o]), null != M) return void y.start(M, s, b, (function(t) {
                g >= 0 && "number" == typeof t && (t = t.toFixed(g), C && (t = n.STR.parseNumOrStr(t))), r.setProp(c, u, p, o, t)
              }))
            }
          }
          g >= 0 && (m || "string" == v && "number" == typeof(s = n.STR.parseNumOrStr(s))) && (s = s.toFixed(g), C && (s = n.STR.parseNumOrStr(s))), r.setProp(c, u, p, o, s)
        }
      }
    }, e.prototype.stopAni = function() {
      this._ani && this._ani.stop()
    }, e
  }(), r.PropSetter = i, e(i.prototype, "mo.DD.PropSetter")
}(s || (s = {})),
function(t) {
  var r, i;
  r = t.DD || (t.DD = {}), i = function(t) {
    function e() {
      return null !== t && t.apply(this, arguments) || this
    }
    return n(e, t), e.prototype.ctor_b = function() {
      t.prototype.ctor_b.call(this), this._handlerMap = {}
    }, e.prototype.register = function(t, e) {
      this._handlerMap[t] = e
    }, e.prototype.trans = function(t, e) {
      var n = this._handlerMap[t];
      return n ? n(e) : e
    }, e
  }(t.Class), r.PropTranser = i, e(i.prototype, "mo.DD.PropTranser"), r.propTranser = new i
}(s || (s = {})),
function(t) {
  var n, r;
  n = t.DD || (t.DD = {}), r = function() {
    function e() {
      this._map = {}
    }
    return Object.defineProperty(e.prototype, "emitter", {
      get: function() {
        return this._emitter || (this._emitter = new t.Emitter)
      },
      enumerable: !1,
      configurable: !0
    }), e.prototype.get = function(t) {
      return this._map[t || "default"] || "default"
    }, e.prototype.set = function(t, e) {
      1 == arguments.length && (e = t, t = null);
      var n = {};
      n[t || "default"] = e || "default", this.update(n)
    }, e.prototype.update = function(t) {
      if (!this.destroyed) {
        var e = this._map,
          n = [];
        for (var r in t)
          if (r) {
            var i = t[r];
            i != this.get(r) && (e[r] = i, n.push(r))
          } if (n.length) {
          this._onChange && this._onChange(n), this._emitter && this._emitter.emit("*ON_CHANGE*", n);
          for (var o = 0; o < n.length; o++) {
            var a = n[o];
            this._emitter && this._emitter.emit(a, this.get(a))
          }
        }
      }
    }, e.prototype.reset = function(t) {
      this._map = {}, t || (this._onReset && this._onReset(), this._emitter && this._emitter.emit("*ON_RESET*"))
    }, e
  }(), n.State = r, e(r.prototype, "mo.DD.State")
}(s || (s = {})),
function(t) {
  var n, r;
  n = t.DD || (t.DD = {}), r = function() {
    function e() {
      this._stateCtrlMap = {}, this._expIncreaseId = 0, this._propSetterMap = {}
    }
    return e.create = function(t, e) {
      if (!e.props || !e.props.length) return null;
      var n = new this;
      return n.nodeUk = t, n.handle(e), n
    }, Object.defineProperty(e.prototype, "hashCode", {
      get: function() {
        return this._hashCode || (this._hashCode = t.genHashCode()), this._hashCode
      },
      enumerable: !1,
      configurable: !0
    }), e.prototype.genExpId = function() {
      return ++this._expIncreaseId
    }, e.prototype.gocPropSetter = function(t, e) {
      var r = this._propSetterMap[t];
      r || (r = this._propSetterMap[t] = {});
      var i = r[e];
      return i || (i = r[e] = new n.PropSetter), i
    }, e.prototype.setProp = function(t, e, n, r) {
      var i = this.wgt;
      i && n.binder.gocPropSetter(t.compName, e).set(i, t, e, n, r)
    }, e.prototype.stopAni = function() {
      var t = this._propSetterMap;
      for (var e in t) {
        var n = t[e];
        if (n)
          for (var r in n) {
            var i = n[r];
            i ? i.stopAni() : delete n[r]
          }
      }
    }, e.prototype.handle = function(t) {
      for (var e = [], n = t.props, r = 0, i = n.length; r < i; r++) {
        var o = n[r],
          a = o.ownerName;
        this.setComp(a, o.owner);
        for (var s = o.exps, l = 0, u = s.length; l < u; l++) {
          var p = s[l];
          p.content && e.push({
            content: p.content,
            state: p.state,
            compName: a,
            type: o.type,
            stateCtrl: p.stateCtrl,
            propName: o.propName,
            ani: p.ani,
            decimalPlaces: p.decimalPlaces
          })
        }
      }
      this.setExpDataList(e)
    }, e.prototype.print = function() {
      var t = this._stateCtrlMap;
      for (var e in t) {
        var n = t[e];
        for (var r in n) n[r].print()
      }
    }, e.prototype.getState = function(t) {
      return this.wgt.state.get(t)
    }, e.prototype.getComp = function(t) {
      return this._compMap ? this._compMap[t] : null
    }, e.prototype.setComp = function(t, e) {
      this._compMap = this._compMap || {}, this._compMap[t] = e
    }, e.prototype.hasComp = function(t) {
      return this._compMap && !!this._compMap[t]
    }, e.prototype.setExpDataList = function(t) {
      this._expDataList = t
    }, e.prototype.parse = function() {
      var t = this._expDataList;
      if (t)
        for (var e = this._stateCtrlMap, r = 0, i = t.length; r < i; r++) {
          var o = t[r];
          if (o) {
            var a = o.stateCtrl || "default",
              s = o.state || "default",
              l = e[a] = e[a] || {},
              u = l[s];
            u || ((u = l[s] = new n.StateBinder).binder = this), u.parse(o)
          }
        }
    }, e.prototype.getStateCtrlList = function() {
      return Object.keys(this._stateCtrlMap)
    }, e.prototype.getStateBinder = function(t, e) {
      t = t || "default";
      var n = this._stateCtrlMap[t];
      return n ? n[e || "default"] : null
    }, e.prototype.$getCompInfoMap = function(t, e, n) {
      if (n = n || {}, !t) return n;
      for (var r = this.getStateCtrlList(), i = 0, o = r.length; i < o; i++) {
        var a = r[i],
          s = this.getState(a),
          l = this.getStateBinder(a, "default");
        l && l.$getCompInfoMap(t, e, n), "default" != s && (l = this.getStateBinder(a, s)) && l.$getCompInfoMap(t, e, n)
      }
      return n
    }, e.prototype.$getAllCompInfoMap = function(t, e) {
      for (var n = 0, r = (e = e || this.getStateCtrlList()).length; n < r; n++) {
        var i = e[n],
          o = this.getState(i),
          a = this.getStateBinder(i, "default");
        a && a.$getAllCompInfoMap(t), "default" != o && (a = this.getStateBinder(i, o)) && a.$getAllCompInfoMap(t)
      }
    }, e.prototype.$getCtrlNameMap = function() {
      var t = this._stateCtrlMap,
        e = {},
        n = {};
      for (var r in t) {
        var i = t[r];
        for (var o in i) {
          var a = i[o];
          a && a.$getCtrlNameMap(e, n)
        }
      }
      return e
    }, e
  }(), n.Binder = r, e(r.prototype, "mo.DD.Binder")
}(s || (s = {})),
function(t) {
  var r, i;
  r = t.DD || (t.DD = {}), i = function(t) {
    function e() {
      return null !== t && t.apply(this, arguments) || this
    }
    return n(e, t), e.prototype.ctor = function() {
      this._binderMap = {}
    }, Object.defineProperty(e.prototype, "hasBuild", {
      get: function() {
        return !!this._hasBuild
      },
      enumerable: !1,
      configurable: !0
    }), e.prototype.set = function(t) {
      if (t && !this.destroyed) {
        var e = this.wgt,
          n = r.Binder.create(t.nodeUk, t);
        n && (this._binderMap[n.hashCode] = n, n.wgt = e)
      }
    }, e.prototype.each = function(t) {
      for (var e in this._binderMap) {
        var n = this._binderMap[e];
        if (n && t(n, e)) return
      }
    }, e.prototype.build = function(t) {
      var e = this;
      !t && this._hasBuild || (this.each((function(t) {
        t.parse();
        var n = t.hashCode,
          r = t.$getCtrlNameMap();
        for (var i in r) e.wgt.proxyMgr.bindHashCode(i, n, r[i]);
        return !1
      })), this._hasBuild = !0)
    }, e.prototype.print = function() {
      this.each((function(t) {
        return t.print(), !1
      }))
    }, e.prototype.reset = function(t) {
      var e = this._binderMap;
      for (var n in e) {
        var r = e[n];
        r && (t || (r.stopAni(), delete e[n]))
      }
    }, e.prototype.dtor = function() {
      this.reset()
    }, e.prototype._refreshCompMap = function(t) {
      var e = {};
      for (var n in t) {
        var r = t[n];
        if (r)
          for (var i in r) {
            var o = r[i];
            if (o)
              for (var a in o) {
                var s = o[a];
                s && this.wgt.refreshByExpParseResult(s, e)
              }
          }
      }
    }, e.prototype.refresh = function(t) {
      var e = {};
      this.each((function(n, r) {
        var i = e[r] = e[r] || {};
        return n.$getAllCompInfoMap(i, t), !1
      })), this._refreshCompMap(e)
    }, e.prototype.refreshByCtrlName = function(t, e) {
      var n = {};
      this.each((function(r, i) {
        var o = n[i] = n[i] || {};
        if (e)
          for (var a = 0, s = e.length; a < s; a++) {
            var l = e[a];
            r.$getCompInfoMap(t, l, o)
          } else r.$getCompInfoMap(t, null, o);
        return !1
      })), this._refreshCompMap(n)
    }, e
  }(t.Class), r.BinderMgr = i, e(i.prototype, "mo.DD.BinderMgr")
}(s || (s = {})),
function(t) {
  var n, r;
  n = t.DD || (t.DD = {}), r = function() {
    function e() {
      this._expResultMap = {}, this._ctrlMap = {}
    }
    return e.prototype.print = function() {
      var t = this._expResultMap,
        e = this._ctrlMap;
      for (var n in t) console.log("    expId[" + n + "]: ", JSON.stringify(t[n]));
      for (var r in e) console.log("    ctrlName[" + r + "]: ", JSON.stringify(e[r]))
    }, e.prototype.parse = function(e) {
      var r = e.type,
        i = e.compName,
        o = e.propName,
        a = e.content,
        s = this.binder;
      if (i && o) {
        if (null == r) {
          var l = n.getPropDesc(i, o);
          l && (r = l.type)
        }
        var u = s.genExpId(),
          p = {
            expId: u,
            binder: s,
            type: r,
            compName: i,
            propName: o,
            exp: a,
            ctrlMap: {},
            ani: e.ani,
            decimalPlaces: e.decimalPlaces
          };
        p.comp = s.getComp(i), n.expHelper.parse(s.wgt, p), this._expResultMap[u] = p;
        var c = p.ctrlMap,
          h = this._ctrlMap;
        for (var f in c)
          for (var d = c[f], g = h[f] = h[f] || {}, _ = 0, y = d.length; _ < y; _++) {
            var v = d[_];
            (g[v] = g[v] || []).push(u)
          }
      } else t.warn("compName和propName值不能为空！")
    }, e.prototype._getCompInfoMapByExpIds = function(t, e) {
      for (var n = 0, r = t.length; n < r; n++) {
        var i = this._expResultMap[t[n]];
        if (i) {
          var o = i.compName,
            a = i.propName;
          (e[o] = e[o] || {})[a] = i
        }
      }
    }, e.prototype.$getCompInfoMap = function(t, e, n) {
      var r = this._ctrlMap[t];
      if (!r) return n;
      if (e) {
        var i = r[e];
        i && this._getCompInfoMapByExpIds(i, n)
      } else
        for (var o in r) {
          var a = r[o];
          a && this._getCompInfoMapByExpIds(a, n)
        }
      return n
    }, e.prototype.$getAllCompInfoMap = function(t) {
      var e = this._expResultMap;
      for (var n in e) {
        var r = e[n];
        if (r) {
          var i = r.compName,
            o = r.propName;
          (t[i] = t[i] || {})[o] = r
        }
      }
    }, e.prototype.$getCtrlNameMap = function(t, e) {
      var n = this._ctrlMap;
      for (var r in n) {
        var i = n[r];
        if (i) {
          var o = e[r] = e[r] || {},
            a = t[r] = t[r] || [];
          for (var s in i) o[s] || (o[s] = !0, a.push(s))
        }
      }
    }, e
  }(), n.StateBinder = r, e(r.prototype, "mo.DD.StateBinder")
}(s || (s = {})),
function(t) {
  var r, i;
  r = t.DD || (t.DD = {}), i = function(e) {
    function i() {
      return null !== e && e.apply(this, arguments) || this
    }
    return n(i, e), i.prototype.ctor_b = function() {
      e.prototype.ctor_b.call(this), this._proxyInfoMap = {}
    }, i.prototype.dtor_b = function() {
      e.prototype.dtor_b.call(this);
      var n = this._proxyInfoMap;
      if (!t.OBJ.isEmpty(n)) {
        var r = n;
        for (var i in r) r[i].proxy.destroy()
      }
      this._proxyInfoMap = {}
    }, i.prototype.reset = function() {
      var t = this._proxyInfoMap;
      if (t)
        for (var e in t) {
          var n = t[e];
          delete t[e], n.proxy.destroy()
        }
    }, i.prototype.getInfo = function(t) {
      return this._proxyInfoMap[t]
    }, i.prototype.gocInfo = function(e, n) {
      var r = this._proxyInfoMap,
        i = r[e];
      return i || (i = r[e] = {
        proxy: new t.EmitterProxy,
        propMap: {}
      }, this._bindEvent_OnData(e, i)), n && this.setTarget(e), i
    }, i.prototype._bindEvent_OnData = function(e, n) {
      var r = this;
      n.proxy.on(t.Emitter.ON_DATA, function(t) {
        if (r.wgt.entered) {
          var e = Object.keys(t);
          if (e.length) {
            var n = this.ctrlName,
              i = r.wgt;
            i.binderMgr.refreshByCtrlName(n, e), i.refreshByDataBridgeMap(n, t)
          }
        }
      }.bind({
        ctrlName: e
      }))
    }, i.prototype.each = function(t, e) {
      var n = this._proxyInfoMap;
      for (var r in n)
        if (t.call(e, r, n[r])) break
    }, i.prototype.bindHashCode = function(t, e, n) {
      for (var r = this.gocInfo(t).propMap, i = 0, o = n.length; i < o; i++) {
        var a = n[i];
        (r[a] = r[a] || []).push(e)
      }
    }, i.prototype.setTarget = function(e) {
      var n = this.getInfo(e);
      if (n) {
        var i = null,
          o = this.wgt;
        "*" == e ? i = o.target : "$ctrl" == e ? i = o.target.getValue("$ctrl") : 0 != e.indexOf("G.") && 0 != e.indexOf("mo.") || (i = r.getGlobalDataCtrl(e)), i instanceof t.Emitter || (i = null), n.proxy.setTarget(i, t.EDITOR)
      }
    }, i.prototype.initTargets = function() {
      var t = this._proxyInfoMap;
      for (var e in t) this.setTarget(e)
    }, i
  }(t.Class), r.CtrlProxyMgr = i, e(i.prototype, "mo.DD.CtrlProxyMgr")
}(s || (s = {})),
function(t) {
  var r, i;
  r = t.DD || (t.DD = {}), i = function(e) {
    function i() {
      return null !== e && e.apply(this, arguments) || this
    }
    return n(i, e), i.prototype.ctor = function() {
      this._dataBridgeMap = {}
    }, i.prototype.reset = function() {
      this._dataBridgeMap = {}
    }, i.prototype.init = function(e, n, i) {
      var o = n.nodeUk,
        a = i ? i.items : null,
        s = this._dataBridgeMap;
      if (a)
        for (var l = s[o] = {
            wgt: n,
            map: {}
          }, u = 0; u < a.length; u++) {
          var p = a[0];
          if (p) {
            var c = p.key,
              h = p.value,
              f = h;
            if (c.match(/\([_$a-z0-9]*\)[_$a-z0-9]+$/i)) t.warn("dataBridge表达式key【" + c + ":" + h + "】有误！");
            else {
              var d = r.getExpType(p.type),
                g = {
                  type: d,
                  ctrlMap: {}
                };
              if ("`" == f[0] && f[f.length - 1] && f.trim().length >= 2) f = f.trim(), g.value = f.substring(1, f.length - 1);
              else if (f.search(r.CTRL_EXP) >= 0) {
                g.content = f;
                var _ = {
                  type: g.type,
                  exp: g.content,
                  ctrlMap: {}
                };
                r.expHelper.parse(e, _);
                var y = _.ctrlMap;
                for (var v in y) {
                  var m = y[v];
                  if (m && m.length)
                    for (var C = g.ctrlMap[v] = {}, b = 0, I = m.length; b < I; b++) C[m[b]] = !0
                }
              } else r.checkExpType(d, 2) || r.checkExpType(d, 1) && (t.STR.isNum(f) ? t.STR.parseNumOrStr(f) : t.error("===表达式【" + c + ":" + h + "】的结果【" + f + "】不是数字类型，请检查！")), g.value = t.STR.parseNumOrStr(f);
              var M = p.stateCtrl || "default",
                O = p.state || "default";
              (l.map[c] = l.map[c] || {
                stateCtrl: M,
                map: {}
              }).map[O] = g
            }
          }
        } else delete s[o]
    }, i.prototype._refreshTargets4DataBridge = function() {
      if (!this.destroyed) {
        var t = this.wgt;
        if (t) {
          var e = this._dataBridgeMap,
            n = {};
          for (var r in e) {
            var i = e[r].map;
            if (i)
              for (var o in i) {
                var a = i[o].map;
                if (a)
                  for (var s in a) {
                    var l = a[s].ctrlMap;
                    if (l)
                      for (var u in l) n[u] = !0
                  }
              }
          }
          for (var p in n) t.proxyMgr.gocInfo(p)
        }
      }
    }, i.prototype._getMap4DataBridge = function(t, e) {
      var n = t.map,
        r = {};
      for (var i in n) {
        var o = n[i],
          a = o.map;
        if (a) {
          var s = a[this.wgt.state.get(o.stateCtrl)] || a.default;
          s && (e && !s.ctrlMap[e] || (r[i] = s))
        }
      }
      return r
    }, i.prototype.refreshByDataBridgeMap = function(e, n) {
      if (!this.destroyed) {
        var i = this._dataBridgeMap;
        for (var o in i) {
          var a = i[o],
            s = a.wgt;
          if (s) {
            var l = this._getMap4DataBridge(a, e);
            if (!n || !t.OBJ.isEmpty(n)) {
              var u = {};
              for (var p in l) {
                var c = l[p];
                if (e) {
                  var h = !1;
                  if (n) {
                    var f = (c.ctrlMap || {})[e];
                    if (f)
                      for (var d in f)
                        if (n[d]) {
                          h = !0;
                          break
                        }
                  } else h = !0;
                  if (!h) continue
                }
                var g = r.expHelper.getValue(s, c.content, c.value, c.type);
                "false" == g ? g = !1 : "true" == g && (g = !0), u[p] = g
              }
              s.setData(u)
            }
          }
        }
      }
    }, i
  }(t.Class), r.DataBridgeMgr = i, e(i.prototype, "mo.DD.DataBridgeMgr")
}(s || (s = {})),
function(t) {
  ! function(r) {
    var i = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return n(e, t), e.prototype.start = function(t, e, n, r) {
        var i = this._start(t, e, n, r);
        return i || r(e), i
      }, e
    }(t.Emitter);
    r.Ani = i, e(i.prototype, "mo.DD.Ani");
    var o = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return n(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._getterMap = {}
      }, e.prototype.register = function(t, e) {
        this._getterMap[t] = e
      }, e.prototype.get = function(t) {
        var e = this._getterMap[t];
        return e ? e() : null
      }, e
    }(t.Emitter);
    r.AniMgr = o, e(o.prototype, "mo.DD.AniMgr"), r.aniMgr = new o;
    var a = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return n(i, e), Object.defineProperty(i.prototype, "hasBuild", {
        get: function() {
          return !!this._hasBuild
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "entered", {
        get: function() {
          return !!this._entered
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "state", {
        get: function() {
          return this._state
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "binderMgr", {
        get: function() {
          return this._binderMgr
        },
        enumerable: !1,
        configurable: !0
      }), i.prototype.reset = function(t) {
        this._hasBuild = !1, this._dataBridgeMgr.reset(), this.proxyMgr.reset(), this.binderMgr.reset(), t || (this.state.reset(), this._entered = !1)
      }, i.prototype._onInitDefaultData_b = function(t) {}, i.prototype._onInitDefaultData_a = function(t) {}, i.prototype.ctor_b = function() {
        var n = this;
        e.prototype.ctor_b.call(this);
        var i = new t.Emitter,
          o = {
            interactive: !0
          };
        this.setTarget(i, !1), t.__doPhase(this, "_onInitDefaultData", [o]), i.setData(o), this._state = new r.State, this._binderMgr = new r.BinderMgr, this._binderMgr.wgt = this, this.proxyMgr = new r.CtrlProxyMgr, this.proxyMgr.wgt = this, this._dataBridgeMgr = new r.DataBridgeMgr, this._dataBridgeMgr.wgt = this, this.reset(), this._state._onChange = function(t) {
          n.binderMgr.refresh(t)
        }, this._state._onReset = function() {
          n.binderMgr.refresh()
        }, this.on("ON_DATA", this._onDataChanged, this)
      }, i.prototype.dtor_a = function() {
        e.prototype.dtor_a.call(this), this._binderMgr.destroy(), this._dataBridgeMgr.destroy()
      }, i.prototype._onDataChanged = function(t) {
        t.$ctrl && this.proxyMgr.setTarget("$ctrl");
        var e = this.entered;
        this.refreshByDataBridgeMap(), e && t && (t.$ctrl && this.binderMgr.refreshByCtrlName("$ctrl"), t.$$dataOnly || this.emit("ON_DATA_WITHOUT_ONLY"))
      }, i.prototype.refreshByExpParseResult = function(e, n) {
        if (this && !this.destroyed) {
          var i = e.comp,
            o = e.compName,
            a = e.propName,
            s = e.value,
            l = e.type,
            u = e.exp;
          if (i) {
            var p = o + "." + a,
              c = r.getPropDesc(o, a);
            s = r.expHelper.getValue(this, u, s, l, c ? c.valueWhenOneIsNull : void 0), s = r.propTranser.trans(p, s);
            try {
              if ("__state__" == a) {
                s = s || "default";
                var h = (s += "").trim().split(":"),
                  f = (h[0] || "").trim() || "default",
                  d = (h[1] || "").trim() || "default";
                1 == h.length && (d = f, f = "default"), this.state.set(f, d)
              } else e.binder.setProp(i, a, e, s)
            } catch (e) {
              t.error(e)
            }
          }
        }
      }, i.prototype.initDataBridge = function(t, e) {
        this._dataBridgeMgr.init(this, t, e)
      }, i.prototype.refreshByDataBridgeMap = function(t, e) {
        return this._dataBridgeMgr.refreshByDataBridgeMap(t, e)
      }, i.prototype.build = function(t) {
        if (t || !this._hasBuild) {
          var e = this.proxyMgr;
          this.binderMgr.build(t), e.initTargets(), this._hasBuild = !0
        }
      }, i.prototype.enter = function() {
        this._entered || (this._entered = !0, this.refresh())
      }, i.prototype.refresh = function() {
        this.binderMgr.refresh(), this.refreshByDataBridgeMap()
      }, i.prototype.mount = function(e, n) {
        if (e = e || new t.Emitter, !n && this.target == e) return !1;
        this.setTarget(e, !1), this.proxyMgr.setTarget("*"), this.proxyMgr.setTarget("$ctrl"), this.emit("ON_MOUNTED");
        var r = this._onPipeData;
        return e.onPipeData(r, r ? this._onPipeDataCtx : null), e.rePipeData(!0), this._entered && this.refresh(), !0
      }, i.prototype.onPipeData = function(t, e) {
        this._onPipeData = t, this._onPipeDataCtx = e
      }, i.prototype.exit = function() {
        this._entered && (this._entered = !1)
      }, i.prototype.$redoSetData = function() {
        this.setData({
          ___ms: t.DATE.now()
        })
      }, i.prototype.setDataOnly = function(e) {
        var n = this.target,
          r = n.$$setData(e, !0);
        return r && r.changedMap && (r.changedMap.$$dataOnly = [], t.Emitter.$$emitSetDataResult(n, r)), r && r.changed
      }, i.prototype.print = function() {
        this.binderMgr.print()
      }, i.prototype.dtor_b = function() {
        e.prototype.dtor_b.call(this), this.proxyMgr.destroy(), this.binderMgr.destroy()
      }, i
    }(t.EmitterProxy);
    r.Wgt = a, e(a.prototype, "mo.DD.Wgt")
  }(t.DD || (t.DD = {}))
}(s || (s = {})),
function(t) {
  ! function(r) {
    var i = function() {
      function e() {
        this._map = {}, this._grpMap = {}
      }
      return e.prototype.set = function(t, e) {
        this._map[t] = e
      }, e.prototype.get = function(t) {
        return this._map[t]
      }, e.prototype.setGrp = function(t, e) {
        this._grpMap[t] = e
      }, e.prototype.getGrp = function(t) {
        return this._grpMap[t]
      }, e.prototype.rm = function(t) {
        delete this._map[t], delete this._grpMap[t]
      }, e.prototype.update = function(e, n) {
        this._map[e] = t.OBJ.merge(this._map[e] || {}, n)
      }, e.prototype.setByMap = function(e) {
        t.OBJ.merge(this._map, e)
      }, e.prototype.updateByMap = function(t) {
        if (t)
          for (var e in t) this.update(e, t[e])
      }, e.prototype.setGrpByMap = function(e) {
        t.OBJ.merge(this._grpMap, e)
      }, e
    }();
    r.StyleStore = i, e(i.prototype, "mo.DD.StyleStore");
    var o = function(e) {
      function o() {
        return null !== e && e.apply(this, arguments) || this
      }
      return n(o, e), o.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._storeMap = {}, this._refsMap = {}, this._descriptionMap = {}, this._tmpNames = []
      }, o.prototype.dtor_b = function() {
        e.prototype.dtor_b.call(this), this._storeMap = {}, this._refsMap = {}, this._descriptionMap = {}
      }, o.prototype.gocStore = function(t) {
        return this._storeMap[t] = this._storeMap[t] || new i
      }, o.prototype.getStore = function(t) {
        var e = this._storeMap,
          n = e[t];
        if (!n) {
          var r = this._refsMap[t];
          if (r)
            for (var i = 0; i < r.length; i++) {
              var o = e[r[i]];
              if (o) return o
            }
        }
        return n
      }, o.prototype.getStyle = function(t, e) {
        var n = this._tmpNames;
        n.length = 0;
        var r = this._getStyle(t, e, n);
        return n.length = 0, r
      }, o.prototype._getStyle = function(e, n, r) {
        if (r.indexOf(n) >= 0) return null;
        r.push(n);
        var i = this.getStore(e);
        if (!i) return null;
        var o = i.getGrp(n),
          a = null;
        if (o && o.length > 0) {
          a = {};
          for (var s = 0; s < o.length; s++) t.OBJ.merge(a, this._getStyle(e, o[s], r))
        }
        var l = i.get(n);
        return a ? t.OBJ.merge(a, l) : l
      }, o.prototype.register = function(e, n, r) {
        var i = this._descriptionMap;
        if (r) return i[e] = n;
        if (n) {
          var o = i[e] = i[e] || {};
          for (var a in n) "propMap" != a && (o[a] = "priorityMap" == a ? t.OBJ.merge(o[a] || {}, n[a]) : n[a])
        }
      }, o.prototype.setRefs = function(t, e) {
        this._refsMap[t] = e
      }, o.prototype.addRefs = function(t, e) {
        if (e)
          for (var n = this._refsMap[t] = this._refsMap[t] || [], r = 0; r < e.length; r++) {
            var i = e[r];
            n.indexOf(i) < 0 && n.push(i)
          }
      }, o.prototype.exec = function(e, n, i, o) {
        if (e && n)
          if (0 != n.indexOf("$ref.")) {
            if (e) {
              var a = null;
              if (this.getStore(n)) {
                var s = this.getStyle(n, "*");
                s && (a = t.OBJ.merge(a || {}, s));
                for (var l = i.split(","), u = 0; u < l.length; u++) {
                  var p = l[u].trim();
                  if (p) {
                    var c = this.getStyle(n, p);
                    c ? a = t.OBJ.merge(a || {}, c) : "default" != p && t.warn("can not find style [" + p + "] of " + n)
                  }
                }
              }
              if (o)
                for (var h = 0; h < o.length; h++) {
                  var f = o[h];
                  f && ((a = a || {})[f.name] = f.value)
                }
              if (a) {
                var d = this._descriptionMap[n];
                d && d.onBefore && d.onBefore(e), e._styleReady = !1;
                var g = Object.keys(a),
                  _ = d && d.priorityMap;
                _ && g.sort((function(t, e) {
                  var n = _[t] || 0,
                    r = _[e] || 0;
                  return n == r ? e > t ? -1 : 1 : r > n ? 1 : -1
                }));
                for (var y = 0, v = g.length; y < v; y++) {
                  var m = g[y];
                  if ("__style__" != m) {
                    var C = r.getPropDesc(n, m);
                    r.setProp(C, e, null, m, a[m])
                  }
                }
                e._styleReady = !0, d && d.onAfter && d.onAfter(e), e._refreshByStyle && e._refreshByStyle()
              }
            }
          } else t.warn("comp of ref type [" + n + "] can not exec!")
      }, o.prototype.unbindStyleComp = function(e) {
        this.offCtx(e), t.EDITOR && t.emitter.emit("EDITOR_ON_UNBIND_STYLE_COMP", e)
      }, o
    }(t.Emitter);
    o.ON_CHANGE = "ON_CHANGE", r.StyleMgr = o, e(o.prototype, "mo.DD.StyleMgr"), r.styleMgr = new o, r.styleMgr.addRefs("cc.Label", ["$ref.Label"]), r.styleMgr.addRefs("RText", ["$ref.Label"]), r.styleMgr.addRefs("cc.Sprite", ["$ref.Sprite"]), r.styleMgr.addRefs("Sprite", ["$ref.Sprite"]), r.styleMgr.register("UIRect", {
      onBefore: function(t) {
        t.autoRefresh = !1
      },
      onAfter: function(t) {
        t.autoRefresh = !0, t.refresh && t.refresh()
      }
    })
  }(t.DD || (t.DD = {}))
}(s || (s = {})), "undefined" == typeof globalThis && ("undefined" != typeof window ? window.globalThis = window : "undefined" != typeof global && (global.globalThis = global)), "undefined" == typeof global && (globalThis.global = globalThis);
for (r = 0, i = (f = ["mo", "moe", "CONST", "modosdk", "G", "egret", "moegret", "mocs"]).length; r < i; r++) {
  o = f[r];
  globalThis[o] = globalThis[o] || {}
}
s = globalThis.mo, globalThis.moe, l = globalThis.CONST, u = globalThis.modosdk, p = globalThis.G, globalThis.moegret, globalThis.mocs, globalThis.env, globalThis.egret, globalThis.eui, c = globalThis.cc, globalThis.jsb;
! function(t) {
  ! function(t) {
    ! function(e, n, r) {
      var i = t[e] = t[e] || {};
      if (n)
        for (var o = 0, a = (n = n.sort()).length; o < a; ++o) {
          var s = l = n[o];
          i[l] = s
        }
      if (r)
        for (var l in r) i[l] = r[l]
    }("TYPE", [], {
      linear: 0,
      inBack: 1,
      outBack: 2,
      inOutBack: 3,
      inBounce: 4,
      outBounce: 5,
      inOutBounce: 6,
      inCirc: 7,
      outCirc: 8,
      inOutCirc: 9,
      inCubic: 10,
      outCubic: 11,
      inOutCubic: 12,
      inElastic: 13,
      outElastic: 14,
      inOutElastic: 15,
      inExpo: 16,
      outExpo: 17,
      inOutExpo: 18,
      inQuad: 19,
      outQuad: 20,
      inOutQuad: 21,
      inQuart: 22,
      outQuart: 23,
      inOutQuart: 24,
      inQuint: 25,
      outQuint: 26,
      inOutQuint: 27,
      inSine: 28,
      outSine: 29,
      inOutSine: 30
    })
  }(t.EASE = t.EASE || {})
}(s || (s = {})),
function(t) {
  ! function(t) {
    function e(t) {
      return t
    }

    function n(t) {
      return t * t - t * Math.sin(t * Math.PI)
    }

    function r(t) {
      return 1 - n(1 - t)
    }

    function i(t) {
      return t < .5 ? .5 * n(2 * t) : .5 * r(2 * t - 1) + .5
    }

    function o(t) {
      return 1 - a(1 - t)
    }

    function a(t) {
      return t < 4 / 11 ? 121 * t * t / 16 : t < 8 / 11 ? 9.075 * t * t - 9.9 * t + 3.4 : t < .9 ? 4356 / 361 * t * t - 35442 / 1805 * t + 16061 / 1805 : 10.8 * t * t - 20.52 * t + 10.72
    }

    function s(t) {
      return t < .5 ? .5 * o(2 * t) : .5 * a(2 * t - 1) + .5
    }

    function l(t) {
      return 1 - Math.sqrt(1 - t * t)
    }

    function u(t) {
      return Math.sqrt((2 - t) * t)
    }

    function p(t) {
      return t < .5 ? .5 * (1 - Math.sqrt(1 - t * t * 4)) : .5 * (Math.sqrt(-(2 * t - 3) * (2 * t - 1)) + 1)
    }

    function c(t) {
      return t * t * t
    }

    function h(t) {
      return c(t - 1) + 1
    }

    function f(t) {
      return t < .5 ? 4 * t * t * t : .5 * c(2 * t - 2) + 1
    }

    function d(t) {
      return Math.sin(.5 * Math.PI * 13 * t) * Math.pow(2, 10 * (t - 1))
    }

    function g(t) {
      return Math.sin(.5 * Math.PI * -13 * (t + 1)) * Math.pow(2, -10 * t) + 1
    }

    function _(t) {
      return t < .5 ? .5 * Math.sin(.5 * Math.PI * 13 * (2 * t)) * Math.pow(2, 10 * (2 * t - 1)) : .5 * (Math.sin(.5 * Math.PI * -13 * (2 * t - 1 + 1)) * Math.pow(2, -10 * (2 * t - 1)) + 2)
    }

    function y(t) {
      return D(0, t) ? t : Math.pow(2, 10 * (t - 1))
    }

    function v(t) {
      return D(1, t) ? t : 1 - Math.pow(2, -10 * t)
    }

    function m(t) {
      return D(0, t) || D(1, t) ? t : t < .5 ? .5 * Math.pow(2, 20 * t - 10) : -.5 * Math.pow(2, -20 * t + 10) + 1
    }

    function C(t) {
      return t * t
    }

    function b(t) {
      return -t * (t - 2)
    }

    function I(t) {
      return t < .5 ? t * t * 2 : -t * (t - 2) * 2
    }

    function M(t) {
      return t * t * t * t
    }

    function O(t) {
      var e = t - 1;
      return e * e * e * (1 - t) + 1
    }

    function S(t) {
      return t < .5 ? 8 * M(t) : -8 * M(t - 1) + 1
    }

    function x(t) {
      return t * t * t * t * t
    }

    function P(t) {
      return x(t - 1) + 1
    }

    function R(t) {
      return t < .5 ? 16 * x(t) : .5 * x(2 * t - 2) + 1
    }

    function T(t) {
      return Math.sin((t - 1) * (.5 * Math.PI)) + 1
    }

    function E(t) {
      return Math.sin(t * (.5 * Math.PI))
    }

    function w(t) {
      return .5 * (1 - Math.cos(t * Math.PI))
    }

    function D(t, e) {
      return Math.abs(e - t) < Math.max(1e-6 * Math.max(Math.abs(t), Math.abs(e), 8 * Number.EPSILON))
    }
    t.linear = e, t.inBack = n, t.outBack = r, t.inOutBack = i, t.inBounce = o, t.outBounce = a, t.inOutBounce = s, t.inCirc = l, t.outCirc = u, t.inOutCirc = p, t.inCubic = c, t.outCubic = h, t.inOutCubic = f, t.inElastic = d, t.outElastic = g, t.inOutElastic = _, t.inExpo = y, t.outExpo = v, t.inOutExpo = m, t.inQuad = C, t.outQuad = b, t.inOutQuad = I, t.inQuart = M, t.outQuart = O, t.inOutQuart = S, t.inQuint = x, t.outQuint = P, t.inOutQuint = R, t.inSine = T, t.outSine = E, t.inOutSine = w, t.approximately = D;
    var N = {
      0: e,
      1: n,
      2: r,
      3: i,
      4: o,
      5: a,
      6: s,
      7: l,
      8: u,
      9: p,
      10: c,
      11: h,
      12: f,
      13: d,
      14: g,
      15: _,
      16: y,
      17: v,
      18: m,
      19: C,
      20: b,
      21: I,
      22: M,
      23: O,
      24: S,
      25: x,
      26: P,
      27: R,
      28: T,
      29: E,
      30: w
    };
    t.calc = function(t, e) {
      var n = e && e.duration;
      if (!n) return 1;
      var r = Math.min(Math.max(t / n, 0), 1),
        i = N[e.type];
      return i ? i(r) : r
    }
  }(t.EASE || (t.EASE = {}))
}(s || (s = {})),
function(t) {
  ! function(e, n, r) {
    var i, o = t[e] = t[e] || {};
    if (n)
      for (var a = 0, s = (n = n.sort()).length; a < s; ++a) {
        var l = i = n[a];
        o[i] = l
      }
  }("RES_FETCH_MODE", ["DOC", "CACHE"])
}(s || (s = {})),
function(t) {
  ! function(t) {
    t.genVGs("manifestUrl"), t.genVGs("manifestZipUrl"), t.genBGs("soundDisabled"), t.genBGs("resMGTempFileEnabledWhenFull"), t.genBGs("resReqLogEnabled"), t.genVGs("resTimeout4UIModule", 1e4)
  }(t.PROJ || (t.PROJ = {}))
}(s || (s = {})),
function(t) {
  t.tagRes = function(e, n, r, i) {
    (n = n || e) == e && (n = "");
    var o = t.PROJ.tagRes;
    if (i || o && o[e]) {
      0 == e.indexOf("manifest/") && (e = "manifest/manifest.json");
      var a = ["modo-game[tagRes " + (null == r ? "begin" : r ? "success" : "fail") + ":]", e, n];
      (0 == r ? console.error : console.log).apply(console, a);
      try {
        t.emitter.emit("TAG_RES", a)
      } catch (t) {
        console.error(t)
      }
    }
  }
}(s || (s = {})),
function(t) {
  var r = function(e) {
    function r() {
      return null !== e && e.apply(this, arguments) || this
    }
    return n(r, e), Object.defineProperty(r.prototype, "isRemote", {
      get: function() {
        return this._isRemote
      },
      enumerable: !1,
      configurable: !0
    }), r.prototype.ctor_b = function() {
      e.prototype.ctor_b.call(this), this.manifest = {}, this.dir_resource = "mo/zh/", this._retryCountMap = {}, this._s9gMap = {}, this._cdnList = [], this._resName2ExtName = {}, this._resItemMap = {}, this.dontSaveRemoteItem = !0, this._parentResNameMap = {}, this._resPreMap2Cache = {}, this._resPreMap2IgnoreCache = {}, this._config = {}
    }, r.prototype.loadSrc = function(t) {
      this._loadSrc({}, t)
    }, r.prototype._loadSrc = function(e, n) {
      if (this._src) return n(null, this._src);
      for (var r = this, i = r.name, o = t.R._bundleDepsMap, a = [], s = ["*", i], l = 0, u = s.length; l < u; l++) {
        var p = o[s[l]];
        if (p)
          for (var c = 0, h = p.length; c < h; c++) {
            var f = p[c];
            f && !e[f] && (e[f] = !0, a.indexOf(f) < 0 && a.push(f))
          }
      }
      t.CHAIN.begin(a).limit(5, (function(n, r, i) {
        var o = t.R.getBundle(n);
        o ? o._loadSrc(e, i) : (t.warn("Can not find bundle [" + n + "]!"), i())
      })).then((function(e, n) {
        t.loadSrcBundle(r.name, {}, (function(e, o) {
          if (!e && (r._src = o, r._oldResRemoved)) {
            var a = window.CCB,
              s = a && a.ASSET;
            if (s && s.rmOldBundle && "main" != i && "internal" != i && "resources" != i) {
              r._oldResRemoved = !0;
              var l = null,
                u = !1,
                p = function() {
                  u || (l && t.clearTimeout(l), u = !0, l = null, n(null, r._src))
                };
              return l = t.setTimeout((function() {
                p()
              }), 1e3), void s.rmOldBundle(i, null, !0, p)
            }
          }
          n(e, o)
        }))
      })).end(n)
    }, r.prototype.$hitTest = function(t, e) {
      var n = this._config;
      if (!n) return !1;
      var r = n.list,
        i = n.ignores,
        o = n.exps,
        a = n.ignoreExps;
      if (i && i.indexOf(t) >= 0) return !1;
      if (a)
        for (var s = 0, l = a.length; s < l; s++) {
          var u = a[s];
          if (u && u.test(t)) return !1
        }
      if (r && r.indexOf(t) >= 0) return !0;
      if (o)
        for (var p = 0, c = o.length; p < c; p++) {
          var h = o[p];
          if (h && h.test(t)) return !0
        }
      return !1
    }, r.prototype.setCdnList = function(t) {
      if (this._cdnList.length = 0, t)
        for (var e = 0, n = t.length; e < n; e++) {
          var r = t[e];
          "/" != r[r.length - 1] && (r += "/")
        }
    }, r.prototype.getCrc32Url = function(e, n) {
      if (e.crc32Url) return e.crc32Url;
      var r = e.url;
      if (e.isRemote) return r;
      var i = this.manifest,
        o = t.PATH.dirname(r);
      if (0 == o.indexOf("/resource/") && (o = o.substring(10)), 0 == o.indexOf("/")) return r;
      "/" == o[o.length - 1] && (o = o.substring(0, o.length - 1));
      var a = o ? i[o] : i,
        s = e.extName,
        l = ".png" == s ? t.PATH.basename(r, s) : t.PATH.basename(r);
      if (a) {
        var u = a[l],
          p = u;
        u instanceof Array && (p = u[0], e.width = u[1], e.height = u[2]), p && (r = o ? o + "/" + p + s : p + s, e.crc32Url = r, e.isInManifest = !0), n && delete a[l]
      }
      return r
    }, r.prototype.addS9gCfg = function(e) {
      t.OBJ.isEmpty(this._s9gMap) ? this._s9gMap = e : t.OBJ.merge(this._s9gMap, e)
    }, r.prototype.getS9g = function(t) {
      var e = this._s9gMap;
      return e ? e[t] : null
    }, r.prototype.setData4ExtName = function(e, n) {
      if (n)
        if (".s9g" != e)
          if (".ui" != e) {
            var r = t.R.$handlerMap_data4ExtName[e];
            r && r(this, n)
          } else {
            var i = this._resName2ExtName;
            for (var o in n)
              for (var a = n[o], s = 0, l = a.length; s < l; s++) i[a[s]] = o
          }
      else this.addS9gCfg(n)
    }, r.prototype.getUIExtName = function(t) {
      return this._resName2ExtName[t] || ".png"
    }, r.prototype.eachItem = function(t) {
      var e = this._resItemMap;
      for (var n in e)
        if (t(e[n], n)) break
    }, r.prototype.$getCachedItem = function(t, e) {
      var n = t;
      return this.useLowerCase && (n = e || t.toLowerCase()), this._resItemMap[n]
    }, r.prototype.rmItem = function(t, e) {
      !e && this.useLowerCase && (t = t.toLowerCase()), delete this._resItemMap[t]
    }, r.prototype.has = function(t, e) {
      var n = t;
      return this.useLowerCase && (n = e || t.toLowerCase()), null != this._resItemMap[n]
    }, r.prototype.getResItem = function(e, n) {
      var r = this,
        i = r.isRemote,
        o = r.useLowerCase,
        a = r._resItemMap,
        s = o ? e.toLowerCase() : e,
        l = a[s];
      if (l) return l;
      var u = t.PATH.extname(s),
        p = !i && t.R.$getMainType(s, u);
      if (0 == p) {
        var c = r._parentResNameMap;
        if (!c[s])
          for (var h in c) {
            var f = a[h];
            if (f) {
              var d = f.resItemMap_sub;
              if (d && d[s]) return d[s]
            }
          }
      }(l = {
        key: s,
        isRaw: 10 == p || 11 == p
      }).bundleName = r.name;
      var g = i || l.isRaw ? e : s;
      if (!i) {
        var _ = g.indexOf("://");
        _ >= 0 && (g = g.substring(_ + 3)), u || (g = "ui/" + g, g += u = r.getUIExtName(s)), this.checkNeedCache(g) && (l.needCache = !0)
      }
      if (l.url = g, l.extName = u, i && (l.isRemote = !0), !i) {
        var y = t.R.$resItemRuleMap_link[u];
        if (y) {
          var v = l.resItemMap_link = {};
          for (var m in y) {
            var C = t.PATH.basename(l.url, l.extName),
              b = t.PATH.dirname(l.url),
              I = r.getResItem(t.PATH.join(b, C + ".png"), !0);
            I && (I.parentResItem = l, l.needCache && (I.needCache = !0), v[m] = I)
          }
        }
      }
      return n || (a[s] = l), l
    }, r.prototype.get = function(e, n) {
      if (!e || "string" != typeof e) return e;
      this.useLowerCase && (e = e.toLowerCase());
      var r = this._resItemMap[e];
      if (r || (r = this._getSubResItem(e)), !r) return null;
      var i = r;
      if (r.dependency && (i = this._resItemMap[r.dependency]), !i) return null;
      if (!i.loaded) return null;
      var o = t.R.getLoader(i.extName);
      return o ? (null == n && ".bmf" == r.extName && (n = "bmf"), o.get(r, i, n)) : null
    }, r.prototype.checkNeedCache = function(t) {
      var e = this._needCacheChecker;
      return !(!e || !e(this, t))
    }, r.prototype.onCheckNeedCache = function(t) {
      this._needCacheChecker = t
    }, r.prototype.addSubResItem = function(e, n, r) {
      this._parentResNameMap[e] = !0;
      var i = this.getResItem(e);
      if (i) {
        var o = i.resItemMap_sub = i.resItemMap_sub || {};
        r.dependency = e, r.key = n, r.url = n, r.extName = t.PATH.extname(n), r.bundleName = i.bundleName, r.isRaw = !1, o[n] = r
      }
    }, r.prototype._getSubResItem = function(t) {
      var e = this._parentResNameMap;
      if (!e[t]) {
        var n = this._resItemMap;
        for (var r in e) {
          var i = n[r];
          if (r) {
            var o = i.resItemMap_sub;
            if (o && o[t]) return o[t]
          }
        }
      }
      return null
    }, r.prototype.registerManifest = function(e) {
      e && (t.OBJ.isEmpty(this.manifest) ? this.manifest = e : t.OBJ.merge(this.manifest, e))
    }, r.prototype.loadManifest = function(e) {
      var n = this;
      if (n.isRemote) return e();
      "main" == n.name && t.PROJ.manifestUrl && (n.manifestUrl = t.PROJ.manifestUrl), "main" == n.name && t.PROJ.manifestZipUrl && (n.manifestZipUrl = t.PROJ.manifestZipUrl), t.emitter.emit("tagProcess", "$$loading", "loadManifest", null), t.CHAIN.then((function(e, r) {
        var i = n.manifestZipUrl;
        if (t.PROJ.manifestZipDisabled || !i) return r();
        n.setRetryCount(i, t.PROJ.importantResRetryCount), t.emitter.emit("tagProcess", "$$loading", "loadManifestZip", {
          manifestZipUrl: i
        }), t.R.loadTo("global", i, (function() {
          if (t.R.get(i)) {
            var e = n._resItemMap,
              o = null;
            for (var a in e) {
              var s = e[a];
              if (s) {
                var l = s.url;
                if (l && 0 == l.indexOf("manifest/") && ".json" == t.PATH.extname(l)) {
                  o = s;
                  break
                }
              }
            }
            o && (n.manifestUrl = o.url)
          }
          r()
        }))
      })).then((function(e, r) {
        var i = n.manifestUrl;
        if (!i) return n.isAfterManifest = !0, r();
        n.setRetryCount(i, t.PROJ.importantResRetryCount), (t.PROJ.tagRes = t.PROJ.tagRes || {})[i] = 1, t.emitter.emit("tagProcess", "$$loading", "loadManifestUrl", {
          manifestUrl: i
        }), t.R.loadTo("global", i, (function() {
          n.isAfterManifest = !0;
          var e = n.get(i);
          t.emitter.emit("tagProcess", "$$loading", "loadManifest_result", {
            result: !!e
          }), t.R.unload("global", [i]), n.registerManifest(e || {}), n.emit("AFTER_MANIFEST"), r(e ? null : "manifest failed!")
        }))
      })).end(e)
    }, r.prototype.rmAllCachedRes = function(e) {
      t.R.$allCachedRemover ? t.R.$allCachedRemover(this, e) : e()
    }, r.prototype.addResPre2Cache = function(t) {
      for (var e = 0, n = t.length; e < n; e++) {
        var r = t[e];
        r && (this._resPreMap2Cache[r] = !0)
      }
    }, r.prototype.addResPre2IgnoreCache = function(t) {
      for (var e = 0, n = t.length; e < n; e++) {
        var r = t[e];
        r && (this._resPreMap2IgnoreCache[r] = !0)
      }
    }, r.prototype.rmOldRes = function(e) {
      t.R.$oldResRemover ? t.R.$oldResRemover(this, e) : e()
    }, r.prototype.setRetryCount = function(t, e) {
      this._retryCountMap[t] = e
    }, r.prototype.loopCdn = function(e, n, r, i, o, a) {
      var s, l = this,
        u = r;
      if (!o.isRemote) {
        var p = "",
          c = l._cdnList,
          h = c.length;
        h && (p = c[Math.floor((o.cdnIndex || 0) / 2) % h]), "/" == u[0] ? u = u.substring(1) : (u = r, o.isRaw || (u = t.R.dir_base + r)), p ? u = p + u : s = !0
      }
      o.cdnIndex = (o.cdnIndex || 0) + 1, e.call(n, u, i, o, s, (function(s) {
        var u = o.isRemote,
          p = o.cdnIndex,
          c = l._cdnList,
          h = l._retryCountMap[o.url] || t.R.retryCount,
          f = (u ? 1 : c.length || 1) * h;
        if (!s || t.R.paused || !f || p && p >= f || "_full_" == s || "_full2_" == s) return "_full_" == s && console.error("缓存已满！"), delete o.cdnIndex, a.apply(null, arguments);
        var d = t.PROJ.resRetryDuration;
        d && d > 0 ? t.setTimeout((function() {
          l.loopCdn(e, n, r, i, o, a)
        }), d) : l.loopCdn(e, n, r, i, o, a)
      }))
    }, r.prototype.loadAllInManifest = function(e) {
      var n = [],
        r = 0;
      t.TIME_COST.tag(n, "loadAllInManifest"), t.CHAIN.begin(this.manifest || {}).limit(1, (function(e, n, i) {
        if ("string" == typeof e) {
          var o = t.PATH.extname(n);
          if (!t.R.getLoader(o)) return i();
          var a = n;
          return o || (a += ".png"), r++, t.R.loadTo("global", a, i)
        }
        t.CHAIN.begin(e || {}).each((function(e, i, o) {
          var a = t.PATH.extname(i);
          if (!t.R.getLoader(a)) return o();
          var s = n + "/" + i;
          a || (s += ".png"), "ui" == n && (s = t.PATH.basename(i, a)), r++, t.R.loadTo("global", s, o)
        })).end(i)
      })).end((function() {
        n[0][1] += r + "个资源", t.TIME_COST.print(n, !0), e()
      }))
    }, r.prototype.prepare = function(t) {
      t = t || {};
      for (var e = ["ui", "dy", "spine"], n = 0, r = e.length; n < r; n++) {
        var i = t[e[n]] || {};
        for (var o in i) "." == o[0] && this.setData4ExtName(o, i[o])
      }
    }, r.prototype.loadResJson = function(e) {
      if (this.resJsonDisabled) e();
      else {
        var n = this,
          r = n.resJsonUrl || "res.bin",
          i = t.PATH.extname(r);
        t.R.loadTo("global", r, (function() {
          var o = t.R.get(r, "content");
          o && (".bin" == i && (o = t.STR.from(o)), ".json" != i && (o = JSON.parse(o))), n.prepare(o), t.R.unload("global", [r]), e()
        }))
      }
    }, r
  }(t.Emitter);
  t.Bundle = r, e(r.prototype, "mo.Bundle")
}(s || (s = {})),
function(r) {
  var i;
  ! function(t) {
    t.genBGs("rmAllCachedRes"), t.waitRmOldCachedRes = !0, t.genBGs("waitRmOldCachedRes", !0), t.resRetryDuration = 100, t.genVGs("resRetryDuration", 100), t.genBGs("manifestZipDisabled"), t.genBGs("cacheFetchResult"), t.genBGs("fetchStaticResOnly", !0)
  }(i = r.PROJ || (r.PROJ = {}));
  var o = function(e) {
    function o() {
      return null !== e && e.apply(this, arguments) || this
    }
    return n(o, e), o.prototype.ctor_b = function() {
      e.prototype.ctor_b.call(this), this.matcher = new r.StrMatcher, this._globalMap = {}, this.moduleInfoMap = {}, this._loaderMap = {}, this.delModuleMap = {}, this._waitingMap = {}, this._loadingMap = {}, this.maxLimit = 4, this._currentDoingCount = 0, this.$handlerMap_data4ExtName = {}, this.$resItemRuleMap_link = {}, this._linkMap = {}, this.retryCount = 2, this._resumeList = [], this._priorModuleMap = {}, this._base64Map = {}, this._typeMap = {}, this.dir_base = "mo/zh/", this.defaultBundleName = "resources", this.defaultRawBundleName = "resources", this.defaultWgtBundleName = "resources", this.defaultSpineBundleName = "spine", this._bundleDepsMap = {};
      for (var t = ["resources", "base", "raw", "spine", "main", "remote"], n = ["resources", "spine"], i = this._bundleMap = {}, o = 0, a = t.length; o < a; o++) {
        var s = t[o],
          l = this[s] = i[s] = new r.Bundle;
        l.name = s, n.indexOf(s) >= 0 && (l.useLowerCase = !0)
      }
      this.remote._isRemote = !0
    }, o.prototype.setBundleDeps = function(t, e, n) {
      if (e) {
        var r = this._bundleDepsMap,
          i = r[t] = r[t] || [];
        n && (i.length = 0);
        for (var o = 0, a = e.length; o < a; o++) {
          var s = e[o];
          s && i.indexOf(s) < 0 && i.push(s)
        }
      }
    }, o.prototype.loadBundle = function(t, e) {
      if (!t || r.EDITOR) return e();
      var n = this,
        i = t instanceof Array ? t : [t];
      r.CHAIN.begin(i).limit(5, (function(t, e, i) {
        var o = n.getBundle(t);
        if (!o) return r.R.error("Can not found bundle for " + t), i();
        o.loadSrc(i)
      })).end(e)
    }, o.prototype.presetBundles = function(t) {
      for (var e = this._bundleMap, n = 0, i = t.length; n < i; n++) {
        var o = t[n],
          a = o && o.name;
        if (a) {
          this.setBundleDeps(a, o.deps);
          var s = e[a];
          s || ((s = new r.Bundle).name = a, e[a] = s), r.OBJ.merge(s._config, o)
        }
      }
    }, o.prototype.debug = function() {
      for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e]
    }, o.prototype.log = function() {
      for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e]
    }, o.prototype.info = function() {
      for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e]
    }, o.prototype.warn = function() {
      for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e]
    }, o.prototype.error = function() {
      for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e]
    }, o.prototype.setGlobal = function() {
      for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
      for (var n = this._globalMap, r = 0, i = t.length; r < i; ++r) {
        var o = t[r];
        o && (n[o] = !0)
      }
    }, o.prototype.setPreCfgUrl = function(t, e) {
      r.resPreCfgMgr.setPreCfgUrl(t, e)
    }, o.prototype.loadPreCfg = function(t, e) {
      var n = this;
      r.resPreCfgMgr.loadPreCfg(t, (function(t) {
        t || n.emit("AFTER_MANIFEST"), e(t)
      }))
    }, o.prototype.setType = function(t, e) {
      this._typeMap[t] = e
    }, o.prototype.getType = function(t) {
      return this._typeMap[t]
    }, o.prototype.registerBundle = function(t, e) {
      if (t) {
        var n = this._bundleMap,
          i = new r.Bundle;
        i.name = t, i.protocol = t + "://", i.setCdnList(e), n[t] = i
      }
    }, o.prototype.getBundle = function(t) {
      return this._bundleMap[t || this.defaultBundleName]
    }, o.prototype.getBundleByResName = function(t, e) {
      if (!t) return null;
      e = e || t.toLowerCase();
      var n = this._bundleMap,
        i = t.indexOf("://"),
        o = i >= 0,
        a = r.PATH.extname(e),
        s = o ? e.substring(0, i) : null;
      if (!o) {
        var l = null,
          u = this.$getMainType(t, a);
        if (0 == u) return this.resources;
        for (var p in n) {
          var c = n[p];
          if (c.$hitTest(t, u)) {
            l = c;
            break
          }
        }
        var h = null;
        return l || (1 == u ? h = this.defaultSpineBundleName : 11 == u ? h = this.defaultWgtBundleName : 10 == u && (h = this.defaultRawBundleName)), l || this.getBundle(h)
      }
      var f = this.getBundle(s);
      return !f && o ? this.remote : f
    }, o.prototype.$getMainType = function(t, e) {
      return ".prefab" == e ? 0 == t.indexOf("wgts/") ? 11 : 10 : e && 0 != t.indexOf("dy/") && 0 != t.indexOf("sp/") ? 0 == t.indexOf("spine/") ? 1 : 0 == t.indexOf("data/") || 0 == t.indexOf("ui/") || "res.bin" == t || "res.json" == t ? 0 : 10 : 0
    }, o.prototype.$getCachedItem = function(t, e) {
      var n = this.getBundleByResName(t, e);
      return n && n.$getCachedItem(t, e)
    }, o.prototype.getResItem = function(t, e) {
      if (!t) return null;
      var n = this.getBundleByResName(t);
      return n ? n.getResItem(t, e) : (r.R.error("Can not found bundle for res [" + t + "]!"), null)
    }, o.prototype.load = function(t, e, n) {
      this.loadToWithItor(this.moduleName, t, null, e, n)
    }, o.prototype.loadTo = function(t, e, n, r) {
      this.loadToWithItor(t, e, null, n, r)
    }, o.prototype.loadWithItor = function(t, e, n, r) {
      this.loadToWithItor(this.moduleName, t, e, n, r)
    }, o.prototype.loadToWithItor = function(t, e, n, i, o) {
      if (t = t || this.moduleName || "default", e instanceof Array || (e = [e]), 0 != e.length) try {
        var a = 0,
          s = this.moduleInfoMap;
        s[t] = s[t] || {};
        for (var l = 0, u = e.length; l < u; l++) {
          var p = e[l];
          this._handleSingleRes(t, p, function(t) {
            a++, n && n.call(o, this.curResName), a == e.length && i && i.call(o)
          }.bind({
            curResName: p
          }))
        }
      } catch (t) {
        r.R.error(t)
      } else i && i.call(o)
    }, o.prototype.unloadModule = function(t, e) {
      var n = this;
      t = t || n.moduleName || "default";
      var i = n.moduleInfoMap,
        o = i[t];
      if (o) {
        r.R.debug("模块【%s】开始进行释放...", t), delete i[t], n._waitingMap[t] && ((n.delModuleMap = n.delModuleMap || {})[t] = !0);
        var a = {},
          s = {};
        for (var l in o) {
          var u = n.getBundleByResName(l);
          if (u) {
            var p = n.$getCachedItem(l);
            if (p && (p.count > 0 && p.count--, !(p.count > 0))) {
              a[l] = 1;
              var c = u.hashCode;
              (s[c] = s[c] || {
                bundle: u,
                resList: []
              }).resList.push(l)
            }
          }
        }
        this._unload(t, a, s, e)
      }
    }, o.prototype.unload = function(t, e, n) {
      var r = this;
      t = t || r.moduleName || "default";
      var i = r.moduleInfoMap[t];
      if (i) {
        for (var o = {}, a = {}, s = 0, l = e.length; s < l; ++s) {
          var u = e[s];
          if (u && "string" == typeof u) {
            var p = r.getBundleByResName(u);
            if (p && (p.useLowerCase && (u = u.toLowerCase()), 1 == i[u])) {
              delete i[u];
              var c = p.$getCachedItem(u, u);
              if (c && (c.count > 0 && c.count--, !(c.count > 0))) {
                o[u] = 1;
                var h = p.hashCode;
                (a[h] = a[h] || {
                  bundle: p,
                  resList: []
                }).resList.push(u)
              }
            }
          }
        }
        this._unload(t, o, a, n)
      }
    }, o.prototype._unload = function(t, e, n, i) {
      if (!r.OBJ.isEmpty(e)) {
        var o = this,
          a = o.moduleInfoMap,
          s = a[t];
        for (var l in r.OBJ.isEmpty(s) && (delete a[t], o._waitingMap[t]) && ((o.delModuleMap = o.delModuleMap || {})[t] = !0), r.R.debug("模块【%s】正在释放部分资源---\x3e", t, e), n)
          for (var u = n[l], p = u.bundle, c = u.resList, h = 0, f = c.length; h < f; h++) o._destroyRes(p, t, c[h], i);
        for (var d in e) o.emit("UNLOADED", d);
        this.checkLoadRes()
      }
    }, o.prototype.get = function(t, e) {
      return t ? "string" != typeof t ? t : this.getBundleByResName(t).get(t, e) : null
    }, o.prototype.checkLoadRes = function() {
      var t = this;
      if (!t.paused) {
        var e, n, i = t._waitingMap,
          o = t._loadingMap;
        if (r.OBJ.isEmpty(i)) r.OBJ.isEmpty(o) && (t._currentDoingCount = 0, t.delModuleMap = {});
        else if (!(t._currentDoingCount >= t.maxLimit)) {
          for (;;) {
            if (n = null, !(e = t._getWaitingResName()) && r.OBJ.isEmpty(i)) return void(r.OBJ.isEmpty(o) && (t._currentDoingCount = 0, t.delModuleMap = {}));
            var a = this.getBundleByResName(e);
            if (a && (n = a.$getCachedItem(e)) && !n.loading && !n.toDestroy)
              if (n.loaded || n.cached) t._loadSingle(e, n);
              else if (n.waiting) break
          }
          n && (n.toHandleDoingCount = !0, t._currentDoingCount++, o[e] = !0, t._loadSingle(e, n), t.checkLoadRes())
        }
      }
    }, o.prototype.linkModules = function(t, e) {
      for (var n = this._linkMap = this._linkMap || {}, r = n[t] = n[t] || {}, i = 0, o = e.length; i < o; i++) {
        var a = e[i];
        a && (r[a] = 1)
      }
    }, o.prototype.getCrc32Url = function(t, e, n) {
      if (!e) return null;
      if (e.crc32Url) return e.crc32Url;
      var r = this.getBundle(e.bundleName);
      return r ? r.getCrc32Url(e, n) : e.url
    }, o.prototype.registerData4ExtNameHandler = function(t, e) {
      this.$handlerMap_data4ExtName[t] = e
    }, o.prototype.addResItemRule_link = function(t, e) {
      for (var n = this.$resItemRuleMap_link, r = n[t] = n[t] || {}, i = 0, o = e.length; i < o; i++) r[e[i]] = 1
    }, o.prototype.registerLoader = function(t, e) {
      if (t) {
        "string" == typeof t && (t = [t]);
        for (var n = 0, r = t.length; n < r; n++) {
          var i = t[n];
          this._loaderMap[i] = e
        }
      }
    }, o.prototype.getLoader = function(t) {
      var e = this._loaderMap;
      return e[t = t || "image"] || ("." == t[0] && (t = this.getType(t)), e[t] || e["*"])
    }, o.prototype.loopCdn = function(t, e, n, r, i, o) {
      var a = this.getBundle(i.bundleName);
      if (a) return a.loopCdn(t, e, n, r, i, o);
      o("Can not found bundle for " + i.key)
    }, o.prototype.onRmOldRes = function(t) {
      this.$oldResRemover = t
    }, o.prototype.onRmAllCachedRes = function(t) {
      this.$allCachedRemover = t
    }, o.prototype.profile = function() {
      var e = {
          loaded: {},
          loading: {},
          waiting: {},
          currentDoingCount: this._currentDoingCount,
          maxLimit: this.maxLimit
        },
        n = r.SYS.isMiniGame,
        i = this._bundleMap,
        o = [this.main, this.remote];
      for (var a in i) {
        var s = i[a];
        s && o.push(s)
      }
      for (var l = function(r, i) {
          var a = o[r],
            s = a.name;
          a.eachItem((function(r, i) {
            if (!r) return !1;
            var o = r;
            if (n)
              for (var a in o = {}, r) {
                var l = r[a],
                  u = t(l);
                "string" != u && "number" != u && "boolean" != u || (o[a] = l)
              }
            var p = s + "|" + i;
            return r.loaded ? e.loaded[p] = o : r.loading ? e.loading[p] = o : r.waiting && (e.waiting[p] = o), !1
          }))
        }, u = 0, p = o.length; u < p; u++) l(u);
      this.record && (e.record = this.record), console.log(e)
    }, o.prototype.onJudgeGlobal = function(t) {
      this._onJudgeGlobalHandler = t
    }, o.prototype.pause = function() {
      this.paused = !0
    }, o.prototype.resume = function() {
      delete this.paused;
      for (var t = this._resumeList; t.length;) {
        var e = t.shift();
        e && e()
      }
      r.R.checkLoadRes()
    }, o.prototype.onceResume = function(t) {
      this._resumeList.push(t)
    }, o.prototype.addPriorModule = function(t) {
      t && (this._priorModuleMap[t] = !0)
    }, o.prototype.rmPriorModule = function(t) {
      delete this._priorModuleMap[t]
    }, o.prototype.getResPreCfgCount = function() {
      return r.resPreCfgMgr.getLoadCount()
    }, o.prototype.addB64 = function(t, e) {
      this._base64Map[t] = e
    }, o.prototype.delB64 = function(t) {
      delete this._base64Map[t]
    }, o.prototype.clearB64 = function() {
      this._base64Map = {}
    }, o.prototype.$appendFailedInfo = function(t, e) {
      t && !t.loaded && (t.failedInfoList = t.failedInfoList || []).push(e)
    }, o.prototype.getFiledInfoList = function(t) {
      var e = this.getResItem(t, !0);
      return e ? e.failedInfoList : null
    }, o.prototype.$fillMirror4Texture = function(t, e) {
      t && this.matcher.match("mirrorTexture", e) && (t.mirror = !0)
    }, o.prototype._handleSingleRes = function(t, e, n) {
      if (!e || "string" != typeof e) return n();
      var r = this,
        i = r.getResItem(e);
      if (!i) return n();
      if (i.dependency) return r._handleSingleRes(t, i.dependency, n);
      r.getLoader(i.extName) || r.warn("未注册【%s】类型的ResLoader", i.extName);
      var o = r.moduleInfoMap,
        a = o[t];
      if (!a) return n();
      if ("global" != t) {
        var s = o.global = o.global || {},
          l = r._onJudgeGlobalHandler;
        (r._globalMap[e] || s[e] || l && l(e, i)) && (t = "global", a = s)
      }
      if (null == i.count && (i.count = 0), a[e] || (i.count++, a[e] = !0), delete i.toDestroy, i.loaded) return n(null, e), void r.emit("LOADED", e);
      if ((i.cbList = i.cbList || []).push(n), !i.waiting && !i.loading) {
        i.waiting = !0;
        var u = r._waitingMap[t] = r._waitingMap[t] || [],
          p = 1;
        i.needCache && (p = 0);
        var c = u[p] = u[p] || [];
        c.indexOf(e) < 0 && c.push(e), r.checkLoadRes()
      }
    }, o.prototype._getResName2Load = function(t, e, n) {
      var r, i = t[e];
      if (!i) return delete t[e], null;
      for (var o = 0, a = i.length; o < a; o++)
        if (null == n || n == o) {
          var s = i[o];
          if (s && s.length) {
            for (; s.length;) {
              var l = s.shift();
              if (this.$getCachedItem(l)) {
                r = l;
                break
              }
            }
            if (r) break
          }
        } for (var u = !0, p = 0, c = i.length; p < c; p++) {
        var h = i[p];
        if (h && h.length) {
          u = !1;
          break
        }
      }
      return u && delete t[e], r
    }, o.prototype._loadSingle = function(t, e) {
      var n = this;
      if (delete e.waiting, e.loading = !0, e.loaded) return n._onSingleLoaded(t, e);
      var o = e.extName;
      if (i.soundDisabled && ".mp3" == o) return n._onSingleLoaded(t, e);
      n.record && (n.record[t] = !0), r.R.debug("开始加载资源【%s】", e.url), delete e.failedInfoList;
      var a = n.getLoader(o);
      if (!a) return n.warn("未注册【%s】类型的ResLoader", o), void n._onSingleLoaded(t, e);
      a.load(t, e, n._onSingleLoaded, n)
    }, o.prototype._onSingleLoaded = function(t, e) {
      var n = e.toHandleDoingCount;
      n && this._currentDoingCount > 0 && this._currentDoingCount--;
      var r = e.cbList;
      for (e.toDestroy ? delete e.loaded : e.content ? e.loaded = !0 : delete e.loaded, e.loaded && delete e.failedInfoList, delete e.waiting, delete e.loading, delete e.toHandleDoingCount, delete this._loadingMap[t]; r && r.length;) r.shift()(null, t);
      delete e.cbList, this.emit("LOADED", t), n && this.checkLoadRes()
    }, o.prototype._getWaitingResName = function() {
      var t, e = this,
        n = e._waitingMap,
        r = e.moduleName,
        i = {},
        o = e._linkMap,
        a = e.delModuleMap,
        s = ["$skin"],
        l = e._priorModuleMap;
      for (var u in l) s.push(u);
      s.push(r), s.push("global");
      for (var p = [0, 1], c = 0, h = p.length; c < h; c++)
        for (var f = p[c], d = 0, g = s.length; d < g; d++) {
          var _ = s[d];
          if (i[_] = 1, t = e._getResName2Load(n, _, f)) return t;
          var y = o[_];
          if (y)
            for (var v in y)
              if (i[v] = 1, t = e._getResName2Load(n, v, f)) return t
        }
      for (var m = 0, C = p.length; m < C; m++) {
        var b = p[m];
        for (var I in n)
          if (!(i[I] || a && a[I])) {
            if (o) {
              var M = !1;
              for (var O in o) {
                var S = o[O];
                if (S && S[I]) {
                  M = !0;
                  break
                }
              }
              if (M) continue
            }
            if (t = e._getResName2Load(n, I, b)) return t
          }
      }
      if (a)
        for (var x in a)
          if (!i[x] && (t = e._getResName2Load(n, x), n[x] || delete a[x], t)) return t;
      return null
    }, o.prototype._destroyRes = function(t, e, n, i) {
      if (t) {
        var o = this,
          a = t.$getCachedItem(n);
        if (a) {
          r.R.debug("模块【%s】开始释放资源----\x3e", e, a.url);
          var s = a.loaded;
          if (a.toHandleDoingCount && o._currentDoingCount > 0 && o._currentDoingCount--, delete a.toHandleDoingCount, delete a.loaded, delete a.loading, delete a.waiting, delete o._loadingMap[n], a.count = 0, s) {
            var l = a;
            a.dependency && (l = o.getResItem(a.dependency)), l = l || a, r.R.getLoader(l.extName).destroyRes(n, a)
          } else a.toDestroy = !0;
          for (var u = a.cbList; u && u.length;) u.shift()(null, n);
          delete a.cbList, i && t.rmItem(n, !0)
        }
      }
    }, o.prototype.clearCache = function(t) {
      var e = window.CCB;
      e && e.clearCache && e.clearCache(!0), t()
    }, o
  }(r.Emitter);
  r.Res = o, e(o.prototype, "mo.Res"), r.R = new o, r.R.setType(".txt", "text"), r.R.setType(".text", "text"), r.R.setType(".json", "json"), r.R.setType(".png", "image"), r.R.setType(".jpg", "image"), r.R.setType(".prefab", "prefab"), r.R.setType(".sht", "sht"), r.R.setType(".ttf", "ttf"), r.R.setType(".fnt", "fnt"), r.R.setType(".mtl", "mtl"), r.R.setType(".bin", "bin"), r.R.setType(".binary", "bin"), r.R.setType(".skel", "skel"), r.R.setType(".mp3", "audio"), r.R.main.onCheckNeedCache((function(t, e) {
    if (!e) return !1;
    for (var n in t._resPreMap2IgnoreCache)
      if (0 == e.indexOf(n)) return !1;
    for (var r in t._resPreMap2Cache)
      if (0 == e.indexOf(r)) return !0;
    return !1
  })), r.LOG.initLogger(r.R, "mo.R"), r.LOG.setLvl("mo.R", 3), r.R.registerData4ExtNameHandler(".sht", (function(t, e) {
    if (e)
      for (var n in e) {
        var r = e[n];
        if (r) {
          var i = r.s || [],
            o = r.fs,
            a = r.fmt || 0,
            s = r.jis,
            l = r.bmf;
          if (i) {
            var u = t.getResItem(n);
            u.width = i[0] || 0, u.height = i[1] || 0
          }
          if (o) {
            for (var p = r.fnt, c = 0, h = o.length; c < h; c++) {
              var f = o[c],
                d = f.shift(),
                g = {};
              if (g.textureRect = f, p && p[d]) {
                var _ = p[d],
                  y = {
                    frames: {}
                  },
                  v = y.frames;
                for (var m in _) {
                  var C = _[m];
                  v[m] = {
                    x: C[0],
                    y: C[1],
                    w: C[2],
                    h: C[3],
                    offX: C[4],
                    offY: C[5],
                    sourceW: C[6],
                    sourceH: C[7]
                  }
                }
                g.dataCfg = y
              }
              if (a) {
                var b = ".png";
                s && s.indexOf(c) >= 0 && (b = ".jpg"), d = n.replace(/.sht$/, "/") + d + b
              }
              t.addSubResItem(n, d, g)
            }
            if (l) {
              var I = n.match(/^ui\//);
              for (var M in l) {
                var O = {},
                  S = M + ".bmf",
                  x = l[M],
                  P = x.m,
                  R = {
                    size: x.s,
                    letterMap: {}
                  };
                for (var T in S = I ? "ui/" + S : n.replace(/.sht$/, "/") + S, P) {
                  var E = o[P[T]];
                  R.letterMap[T] = {
                    x: E[0],
                    y: E[1],
                    w: E[2],
                    h: E[3],
                    offX: E[4],
                    offY: E[5],
                    sourceW: E[6],
                    sourceH: E[7]
                  }
                }
                O.dataCfg = R, t.addSubResItem(n, S, O)
              }
            }
          }
        }
      }
  }))
}(s || (s = {})),
function(t) {
  var r = function(e) {
    function r() {
      return null !== e && e.apply(this, arguments) || this
    }
    return n(r, e), r.prototype.ctor_b = function() {
      e.prototype.ctor_b.call(this), this._deriveMap = {}, this._deriveCreateMap = {}
    }, r.prototype._setDeriveCreator = function(t, e) {
      this._deriveCreateMap[t] = e
    }, r.prototype._getBase = function(t, e) {
      return e.content
    }, r.prototype.get = function(e, n, r) {
      var i = this._getBase(e, n),
        o = this._targetKey4Content;
      if (!i) return null;
      if (!r) return i;
      if ("content" == r) {
        if (!o) return i;
        var a = i[o];
        return "function" == typeof a && (a = a.call(i)), a
      }
      var s = this._deriveMap,
        l = s[r] = s[r] || {},
        u = e.url,
        p = l[u];
      if (void 0 !== p) return p;
      var c = this._deriveCreateMap[r];
      return c ? l[u] = c(e, n, i) : (t.error("Can not find derive creator for type【" + r + "】!"), null)
    }, r.prototype.handleContent = function(e, n, r) {
      n.toDestroy || n.parentResItem && n.parentResItem.toDestroy ? delete n.content : (this._handleContent(e, n, r), t.debug("资源【%s】加载完毕！", n.url))
    }, r.prototype.destroyRes = function(e, n) {
      var r = this._deriveMap,
        i = n.resItemMap_sub;
      if (i)
        for (var o in i) {
          var a = i[o];
          for (var s in r) {
            var l = r[s];
            if (l) {
              var u = l[a.url];
              delete l[a.url], u && u.destroy && u.destroy()
            }
          }
        }
      var p = n.resItemMap_link;
      if (p)
        for (var c in p) {
          var h = p[c];
          t.R.getLoader(h.extName).destroyRes(h.url, h)
        }
      var f = n.content;
      for (var d in f && (f.decRef ? f.decRef(!0) : f.dispose && f.dispose()), delete n.content, r) {
        var g = r[d];
        if (g) {
          var _ = g[n.url];
          delete g[n.url], _ && _.destroy && _.destroy()
        }
      }
    }, r.prototype._handleLoad = function(e, n, r, i) {
      var o = this;
      o._load(e, n, (function(a, s) {
        if (a) {
          if (t.R.paused) return void t.R.onceResume((function() {
            o._handleLoad(e, n, r, i)
          }));
          t.R.error(a), s = null, t.R.emit("ON_RES_FAILED", n.url, n.crc32Url, n), t.tagRes(n.url, n.crc32Url, 0)
        }
        o.handleContent(e, n, s), t.tagRes(n.url, n.crc32Url, 1), r.call(i, e, n)
      }))
    }, r.prototype.load = function(e, n, r, i) {
      t.tagRes(n.url, n.crc32Url, null), this._handleLoad(e, n, r, i)
    }, r.prototype._load = function(t, e, n) {
      n(t, e)
    }, r.prototype._handleContent = function(t, e, n) {
      e.content = n
    }, r
  }(t.Class);
  t.ResLoader = r, e(r.prototype, "mo.ResLoader")
}(s || (s = {})),
function(t) {
  var r = function(e) {
    function r() {
      return null !== e && e.apply(this, arguments) || this
    }
    return n(r, e), r.prototype.ctor_b = function() {
      e.prototype.ctor_b.call(this), this._urlMap = {}, this._loaderClassMap = {}
    }, r.prototype.getLoadCount = function() {
      return Object.keys(this._urlMap).length
    }, r.prototype.setPreCfgUrl = function(t, e) {
      this._urlMap[t] = e
    }, r.prototype.register = function(t, e) {
      this._loaderClassMap[t] = e
    }, r.prototype.loadPreCfg = function(e, n) {
      var r = this;
      t.CHAIN.begin(r._urlMap).each((function(n, i, o) {
        if (!n) return o();
        var a = r._loaderClassMap[i];
        if (!a) return t.error("未设置ResPreCfgLoader【%s】", i), e && e(n), o();
        var s = new a;
        (t.PROJ.tagRes = t.PROJ.tagRes || {})[n] = 1, s.load(n, (function(t, r) {
          e && e(n), o(t, r)
        }))
      })).end(n)
    }, r
  }(t.Emitter);
  t.ResPreCfgMgr = r, e(r.prototype, "mo.ResPreCfgMgr"), t.resPreCfgMgr = new r
}(s || (s = {})),
function(t) {
  var r = function(e) {
    function r() {
      return null !== e && e.apply(this, arguments) || this
    }
    return n(r, e), r.prototype.load = function(e, n) {
      var r = this,
        i = t.R.getBundleByResName(e);
      i && i.setRetryCount(e, t.PROJ.importantResRetryCount), t.R.loadTo("global", e, (function() {
        var o = t.R.get(e, "content");
        if (t.R.unload("global", [e]), null != o) return r.onData(i, o), n();
        n("resPreCfg【" + e + "】 failed!")
      }))
    }, r.prototype.onData = function(t, e) {}, r
  }(t.Emitter);
  t.ResPreCfgLoader = r, e(r.prototype, "mo.ResPreCfgLoader")
}(s || (s = {})),
function(t) {
  var r = function(e) {
    function r() {
      return null !== e && e.apply(this, arguments) || this
    }
    return n(r, e), Object.defineProperty(r.prototype, "phase", {
      get: function() {
        var t = this._phase = this._phase || {
          totalList: ["langText", "data", "res"],
          loadingList: [],
          loadedList: []
        };
        if (this.isPreMode)
          for (var e = t.totalList, n = ["ab", "doJsReady", "resPreCfg", "resJson", "testGw", "project", "bundle", "initSdk"], r = 0, i = n.length; r < i; r++) {
            var o = n[r];
            e.indexOf(o) < 0 && e.push(o)
          }
        return t
      },
      enumerable: !1,
      configurable: !0
    }), r.prototype.ctor_b = function() {
      e.prototype.ctor_b.call(this), this.resInfoMap = {}, this._resLoadedMap = {}, this._resToLoadMap = {}, this.dataUrlList = [], this._phaseHandlerList = []
    }, r.prototype.setResInfo = function(e, n) {
      if (n && n.length) {
        "global" == e && t.R.setGlobal.apply(t.R, n);
        for (var r = this.resInfoMap, i = r[e] = r[e] || [], o = 0, a = n.length; o < a; o++) {
          var s = n[o];
          i.indexOf(s) < 0 && i.push(s)
        }
      }
    }, r.prototype._changePhase = function(e, n, r, i) {
      if (e) return i ? i(e) : t.error(e);
      var o = this.phase;
      if (t.ARR.has(o.totalList, n, 2)) {
        var a = o.loadingList,
          s = o.loadedList;
        if (r) {
          for (var l = a.length - 1; l >= 0; --l)
            if (a[l] == n) {
              a.splice(l, 1);
              break
            } t.ARR.has(s, n, 2) || s.push(n)
        } else t.ARR.has(a, n, 2) || a.push(n);
        this.emit("ON_PHASE", n, o), i && i()
      }
    }, r.prototype.onInitSdk = function(t) {
      this.isPreMode && (this._handler_initSdk = t)
    }, r.prototype.onTestGw = function(t) {
      this.isPreMode && (this._onTestGw = t)
    }, r.prototype.initSdk = function(t) {
      var e = this._handler_initSdk;
      if (e) return e(t);
      t()
    }, r.prototype.setProgressTip = function(t) {
      this._progressTip = t
    }, r.prototype.onProgress = function(t) {
      this._onProgress = t
    }, r.prototype.getTotal = function() {
      var e = +this.dataUrlList.length + this._getResCount();
      return this.isPreMode && (e += 6 + t.R.getResPreCfgCount() + 1), e + this._phaseHandlerList.length
    }, r.prototype._doProgress = function(e) {
      e.count = (e.count || 0) + 1;
      var n = e.count,
        r = this.getTotal(),
        i = null,
        o = this._onProgress;
      o && (i = o(this, n, r));
      try {
        var a = window.LD;
        a && !a.runProgress && a.appendProgress && a.appendProgress(n, r)
      } catch (e) {
        t.error(e)
      }
      if (this.emit("ON_PROGRESS", n, r), this.isPreMode) {
        var s = {
          tipText: this._progressTip || "资源加载中，请耐心等待...",
          proText: i,
          total: r,
          cur: Math.min(n, r)
        };
        t.SYS.api.run("runProgress", s)
      }
    }, r.prototype._getResCount = function() {
      var t = this.resInfoMap,
        e = 0;
      for (var n in t) {
        var r = t[n];
        r && (e += r.length)
      }
      return e
    }, r.prototype._doHandler = function(t, e, n, r, i, o) {
      var a = this;
      if (n && !a.isPreMode) return o();
      a._changePhase(null, e, !1), i((function(n) {
        r && !n && a._doProgress(t), n && a.emit("ON_PHASE_FAILED", e, n), a._changePhase(n, e, !0, o)
      }))
    }, r.prototype.load = function(e) {
      var n = this;
      if (n.isReady) return e();
      n.emit("ON_START_LOAD"), n.emit("ON_PHASE", null, n.phase);
      var r = {
        count: 0
      };
      t.CHAIN.then((function(e, i) {
        n._doHandler(r, "ab", !0, !0, (function(e) {
          if (!t.AB) return e();
          t.AB.mgr.boot(e)
        }), i)
      })).then((function(e, i) {
        n._doHandler(r, "doJsReady", !0, !0, (function(e) {
          t.SYS.api.run("doJsReady", {}, e)
        }), i)
      })).then((function(e, i) {
        n._doHandler(r, "project", !0, !0, (function(e) {
          t.PROJ.load(e)
        }), i)
      })).parallel((function(e, i) {
        n._doHandler(r, "bundle", !0, !0, (function(e) {
          t.CHAIN.begin(n.preloadBundles).limit(5, (function(e, n, r) {
            t.R.loadBundle(e, r)
          })).end(e)
        }), i)
      })).parallel((function(e, i) {
        n._doHandler(r, "resJson", !0, !0, (function(e) {
          t.R.resources.loadResJson(e)
        }), i)
      })).parallel((function(t, e) {
        n._doHandler(r, "initSdk", !0, !0, (function(t) {
          n.initSdk(t)
        }), e)
      })).then((function(e, i) {
        n._doHandler(r, "resPreCfg", !0, !1, (function(e) {
          t.R.loadPreCfg((function() {
            n._doProgress(r)
          }), e)
        }), i)
      })).parallel((function(e, i) {
        n._doHandler(r, "langText", !0, !0, (function(e) {
          var r = n.langTextUrl;
          if (!r) return e();
          t.R.loadTo("global", r, (function() {
            var n = t.PATH.extname(r),
              i = t.R.get(r, "content");
            i && (".bin" == n && (i = t.STR.from(i)), ".json" != n && (i = JSON.parse(i))), t.setLangTextMap(i || {}), e()
          }))
        }), i)
      })).parallel((function(e, i) {
        n._doHandler(r, "data", !1, !1, (function(e) {
          t.D.load(n.dataUrlList, (function() {
            n._doProgress(r)
          }), e)
        }), i)
      })).parallel((function(t, e) {
        n._doHandler(r, "testGw", !0, !0, (function(t) {
          if (!n._onTestGw) return t();
          n._onTestGw(t)
        }), e)
      })).parallel((function(t, e) {
        n._doHandler(r, "res", !1, !1, (function(t) {
          n._loadRes((function() {
            n._doProgress(r)
          }), t)
        }), e)
      })).then((function(e, r) {
        if (t.D.hasCfgFailed()) return r("dataCfg failed!");
        r(null, n._phaseHandlerList)
      })).limit(1, (function(t, e, i) {
        n._doHandler(r, t.name, !1, !0, (function(e) {
          t.handler(e)
        }), i)
      })).end((function(r) {
        if (n._phaseHandlerList.length = 0, n.isPreMode && t.emitter.unCtx(n), r) return t.error(r), e(r);
        try {
          var i = window.LD;
          i && i.closeMsgDlg && i.closeMsgDlg()
        } catch (e) {
          t.error(e)
        }
        n.isReady = !0, n.emit("ON_READY"), e()
      }))
    }, r.prototype.registerPhase = function(e, n) {
      var r = this.phase.totalList;
      t.ARR.has(r, e, 2) || (r.push(e), this._phaseHandlerList.push({
        name: e,
        handler: n
      }))
    }, r.prototype._loadRes = function(e, n) {
      var r = this.resInfoMap;
      t.CHAIN.begin(r).limit(5, (function(n, r, i) {
        if (!n) return i();
        t.R.loadToWithItor(r, n, e, (function() {
          i()
        }))
      })).end(n)
    }, r.prototype.registerAdapterHandler = function(t) {
      this.isPreMode && (this._adapterHandler = t)
    }, r.prototype.onceReady = function(t, e) {
      if (this.isReady) return t.call(e);
      this.once("ON_READY", t, e)
    }, r
  }(t.Emitter);
  t.LazyLoader = r, e(r.prototype, "mo.LazyLoader"), t.preLoader = new r, t.preLoader.isPreMode = !0
}(s || (s = {})), c.CCObject = c.Object, c.UITransform = c.UITransformComponent, c.EditBox = c.EditBoxComponent,
  function(t) {
    ! function(e) {
      function n(e, n, r, i) {
        t.$setEnumValues(t.CC, e, n, r, i)
      }
      n("SCROLL_DIRECTION", ["horizontal", "vertical"], [0, 1]), n("LINEAR_ALIGN", ["start", "center", "end"], [0, 1, 2])
    }(t.CC || (t.CC = {}))
  }(s || (s = {})),
  function(t) {
    ! function(t) {
      t.genVGs("dyCdn"), t.genVGs("uiCdn"), t.genVGs("clearCompTimerWhenExit"), t.genVGs("clearTwWhenExit")
    }(t.PROJ || (t.PROJ = {}))
  }(s || (s = {})),
  function(t) {
    ! function(e) {
      t.LOG.initLogger(t.CC, "mo.CC"), t.LOG.setLvl("mo.CC", 3), e.valid = function(t) {
        return !!t && c.isValid(t, !0)
      }, t.CC.Color = c.math.Color, t.DD.toColor = function(t) {
        return c.color(t)
      }, t.SYS.native.setNoTimeout("doJsReady"), t.SYS.api.register("reloadGame", {
        native: function(n, r, i) {
          c.game.restart();
          var o = t.AB.mgr;
          if (o && o.isEnabled("basic", "restartApp")) {
            var a = o.getPlugin("basic");
            "iOS" == t.SYS.os ? t.nextTick((function() {
              a.run(null, "restartApp", {}, (function(t) {
                t && e.error(t), i()
              }))
            })) : a.run(null, "restartApp", {}, (function(t) {
              t && e.error(t), i()
            }))
          } else i()
        }
      });
      var n = t.DD.nodeNameHelper;
      n.registerCompInfo("lbl", "cc.Label", "string", !0), n.registerCompInfo("img", "Sprite", "source", !0), n.registerCompInfo("rt", "RText", "string", !0), n.registerCompInfo("sp", "SpAni", "source", !0);
      var r = function(t, e) {
          var n = c.builtinResMgr.get(e);
          !n || n instanceof c.Material || (n = null), t.customMaterial = n
        },
        i = {
          active: {
            type: 2
          },
          x: {
            type: 1,
            cannotBeNull: !0,
            setter: function(t, n) {
              e.helper.setX(t, n)
            },
            getter: function(t) {
              return e.helper.getX(t)
            }
          },
          y: {
            type: 1,
            cannotBeNull: !0,
            setter: function(t, n) {
              e.helper.setY(t, n)
            },
            getter: function(t) {
              return e.helper.getY(t)
            }
          },
          width: {
            type: 1,
            cannotBeNull: !0,
            setter: function(t, n) {
              e.helper.setWidth(t, n)
            },
            getter: function(t) {
              return e.helper.getWidth(t)
            }
          },
          height: {
            type: 1,
            cannotBeNull: !0,
            setter: function(t, n) {
              e.helper.setHeight(t, n)
            },
            getter: function(t) {
              return e.helper.getHeight(t)
            }
          },
          scaleX: {
            type: 1,
            cannotBeNull: !0,
            setter: function(t, n) {
              e.helper.setScaleX(t, n)
            },
            getter: function(t) {
              return e.helper.getScaleX(t)
            }
          },
          scaleY: {
            type: 1,
            cannotBeNull: !0,
            setter: function(t, n) {
              e.helper.setScaleY(t, n)
            },
            getter: function(t) {
              return e.helper.getScaleY(t)
            }
          },
          alpha: {
            type: 1,
            cannotBeNull: !0,
            setter: function(t, n) {
              e.helper.setAlpha(t, n)
            },
            getter: function(t) {
              return e.helper.getAlpha(t)
            }
          },
          opacity: {
            type: 1,
            cannotBeNull: !0,
            setter: function(t, n) {
              e.helper.setOpacity(t, n)
            },
            getter: function(t) {
              return e.helper.getOpacity(t)
            }
          },
          angle: {
            type: 1,
            cannotBeNull: !0
          },
          angleX: {
            type: 1,
            cannotBeNull: !0,
            setter: function(t, n) {
              e.helper.setAngleX(t, n)
            },
            getter: function(t) {
              return e.helper.getAngleX(t)
            }
          },
          angleY: {
            type: 1,
            cannotBeNull: !0,
            setter: function(t, n) {
              e.helper.setAngleY(t, n)
            },
            getter: function(t) {
              return e.helper.getAngleY(t)
            }
          },
          angleZ: {
            type: 1,
            cannotBeNull: !0,
            setter: function(t, n) {
              e.helper.setAngleZ(t, n)
            },
            getter: function(t) {
              return e.helper.getAngleZ(t)
            }
          },
          anchorX: {
            type: 1,
            cannotBeNull: !0,
            setter: function(t, n) {
              e.helper.setAnchorX(t, n)
            },
            getter: function(t) {
              return e.helper.getAnchorX(t)
            }
          },
          anchorY: {
            type: 1,
            cannotBeNull: !0,
            setter: function(t, n) {
              e.helper.setAnchorY(t, n)
            },
            getter: function(t) {
              return e.helper.getAnchorY(t)
            }
          }
        },
        o = {
          source: {
            type: 0,
            valueWhenOneIsNull: null
          },
          grayscale: {
            type: 2
          },
          color: {
            type: 3
          },
          customerMaterial: {
            type: 0,
            valueWhenOneIsNull: null,
            setter: r
          }
        };
      t.DD.setPropDescMap("cc.Node", i), t.DD.setPropDescMap("*", i), t.DD.setPropDescMap("cc.Sprite", o), t.DD.setPropDescMap("Sprite", o), t.DD.setPropDescMap("cc.Sprite", {
        source: {
          type: 0,
          valueWhenOneIsNull: null,
          setter: function(t, n) {
            e.helper.setSpriteSource(t, n)
          }
        }
      });
      var a = {
        color: {
          type: 3
        },
        string: {
          type: 0,
          valueWhenOneIsNull: null
        },
        fontSize: {
          type: 1
        },
        fontFamily: {
          type: 0
        },
        lineHeight: {
          type: 1
        },
        enableWrapText: {
          type: 2
        },
        useSystemFont: {
          type: 2
        },
        isBold: {
          type: 2
        },
        isItalic: {
          type: 2
        },
        isUnderline: {
          type: 2
        },
        enableOutline: {
          type: 2
        },
        outlineWidth: {
          type: 1,
          linker: function(t) {
            return {
              enableOutline: t > 0
            }
          }
        },
        outlineColor: {
          type: 3
        },
        enableShadow: {
          type: 2
        },
        shadowColor: {
          type: 3
        },
        shadowBlue: {
          type: 1
        },
        customerMaterial: {
          type: 0,
          valueWhenOneIsNull: null,
          setter: r
        },
        source: {
          type: 0,
          valueWhenOneIsNull: null,
          setter: function(t, n) {
            e.helper.setFont(t, n)
          }
        }
      };
      t.DD.setPropDescMap("cc.Label", a), t.DD.setPropDescMap("RText", a), t.DD.setPropDescMap("Wgt", {
        "*": {
          valueWhenOneIsNull: null,
          setter: function(t, e, n) {
            var r;
            t.setData(((r = {})[n] = e, r))
          }
        }
      }), t.DD.setPropDescMap("UIRect", {
        lineWidth: {
          type: 1
        },
        strokeColor: {
          type: 3
        },
        fillColor: {
          type: 3
        },
        cornerRadius: {
          type: 1
        }
      }), e.setCompEditorCfg = function(t, e, n, r) {}, e.setCompEditorVisible = function(t, e, n) {}, e.setCompEditorReadonly = function(t, e, n) {};
      var s = {};
      e.getSpriteFrameCfg = function(t) {
        return s[t]
      }, e.setSpriteFrameCfgMap = function(e, n) {
        n ? s = e || {} : t.OBJ.merge(s, e)
      };
      var l = {};
      e.getTextureAttrCfg = function(t) {
        return l[t]
      }, e.setTextureAttrCfgMap = function(e, n) {
        n ? l = e || {} : t.OBJ.merge(l, e)
      }
    }(t.CC || (t.CC = {}))
  }(s || (s = {})),
  function(t) {
    var n = c._decorator,
      r = n.property,
      i = n.type,
      o = c.Enum,
      a = function() {
        this.type = 0, this.duration = 0, this.stepDelay = 0
      };
    __decorate([i(o(t.EASE.TYPE))], a.prototype, "type", void 0), __decorate([r], a.prototype, "duration", void 0), __decorate([r], a.prototype, "stepDelay", void 0), t.EaseData = a, e(a.prototype, "mo.EaseData")
  }(s || (s = {})),
  function(t) {
    ! function(n) {
      n.__fix_spriteSizeWithWidget = !1;
      var r = c.Texture2D.WrapMode.CLAMP_TO_EDGE,
        i = {
          s: r,
          t: r
        },
        o = function() {
          function e() {
            this.handlerMgr = new t.HandlerMgr, this._resCfg = {}, this._cbList4ResCfg = [], this._res2Ext = {}, this._supVec3 = new c.Vec3
          }
          return e.prototype.setSpriteFrameCfg = function(t, e) {
            if (e) {
              var n = e.s9g;
              n && t.reset({
                borderTop: n[0],
                borderBottom: n[1],
                borderLeft: n[2],
                borderRight: n[3]
              }), null != e.packable && (t.packable = !!e.packable)
            }
          }, e.prototype.setTextureAttr = function(t, e) {
            var n = (e ? e.wrap : null) || i,
              o = null != n.s ? n.s : r,
              a = null != n.t ? n.s : r;
            t.setWrapMode(o, a)
          }, e.prototype.setSpriteSource = function(e, r, i) {
            if (!e) return !1;
            var o = e instanceof n.Sprite,
              a = o ? e.source : t.getExt(e, "source");
            if (!i && r == a) return !1;
            var s = e.node;
            if (!n.valid(e) || !n.valid(s)) return !1;
            o ? e._source = r : t.setExt(e, "source", r);
            var l = e.spriteFrame;
            if (!r) return e.spriteFrame = null, t.EDITOR && l && n._refreshView(), !0;
            t.EDITOR || (e.spriteFrame = null);
            var u = this.getResModule(s);
            return t.R.loadTo(u, r, (function() {
              var i = o ? e.source : t.getExt(e, "source");
              if (r == i && n.valid(e) && n.valid(e.node)) {
                var a = t.R.get(r, "sf");
                if (!a) return n.error("Sprite::setSource: 无法获取到资源", r), e.spriteFrame = null, void(t.EDITOR && l && n._refreshView());
                if (e.sfCloneMode) {
                  var s = a.clone();
                  s.packable = a.packable, a = s
                }
                var u = n.getSpriteFrameCfg(r);
                (null == u ? void 0 : u.s9g) && (e.type = n.Sprite.Type.SLICED, e.sizeMode = n.Sprite.SizeMode.CUSTOM);
                var p = e.getComponent(c.Widget);
                n.__fix_spriteSizeWithWidget ? p && (p.isAlignLeft && p.isAlignRight || p.isAlignTop && p.isAlignBottom) && (e.sizeMode = n.Sprite.SizeMode.CUSTOM) : p && (p.isAbsoluteLeft && p.isAbsoluteRight || p.isAbsoluteTop && p.isAbsoluteBottom) && (e.sizeMode = n.Sprite.SizeMode.CUSTOM), e.spriteFrame = a;
                var h = e._emitter;
                h && h.emit("ON_LOAD_SF", a), t.EDITOR && n._refreshView()
              }
            })), !0
          }, e.prototype.addChild = function(t, e) {
            if (t && e) {
              if (t == e) throw new Error("Node can not add self as child!");
              e.parent || t.addChild(e)
            }
          }, e.prototype.setPos = function(t, e, n) {
            !t || null == e && null == n || t.setPosition(e, n)
          }, e.prototype.getPos = function(t) {
            return t ? t.getPosition() : null
          }, e.prototype.setSize = function(t, e, n) {
            if (t && (null != e || null != n)) {
              var r = t.getComponent("cc.UITransform");
              r || (r = t.addComponent("cc.UITransform")), null != e && (r.width = e), null != n && (r.height = n)
            }
          }, e.prototype.getSize = function(t) {
            return t ? t.getComponent("cc.UITransform") : null
          }, e.prototype.setX = function(t, e) {
            if (t && null != e) {
              var n = t.getPosition();
              t.setPosition(e, n.y)
            }
          }, e.prototype.getX = function(t) {
            return t ? t.getPosition().x : null
          }, e.prototype.setY = function(t, e) {
            if (t && null != e) {
              var n = t.getPosition();
              t.setPosition(n.x, e)
            }
          }, e.prototype.getY = function(t) {
            return t ? t.getPosition().y : null
          }, e.prototype.setWidth = function(t, e) {
            if (t && null != e) {
              var n = t.getComponent("cc.UITransform");
              n || (n = t.addComponent("cc.UITransform")), n.width = e
            }
          }, e.prototype.getWidth = function(t) {
            if (!t) return null;
            var e = t.getComponent("cc.UITransform");
            return e ? e.width : null
          }, e.prototype.setHeight = function(t, e) {
            if (t && null != e) {
              var n = t.getComponent("cc.UITransform");
              n || (n = t.addComponent("cc.UITransform")), n.height = e
            }
          }, e.prototype.getHeight = function(t) {
            if (!t) return null;
            var e = t.getComponent("cc.UITransform");
            return e ? e.height : null
          }, e.prototype.setScaleX = function(t, e) {
            if (t && null != e) {
              var n = t.getScale(this._supVec3);
              n.x = e, t.setScale(n)
            }
          }, e.prototype.getScaleX = function(t) {
            return t ? t.getScale(this._supVec3).x : null
          }, e.prototype.setScaleY = function(t, e) {
            if (t && null != e) {
              var n = t.getScale(this._supVec3);
              n.y = e, t.setScale(n)
            }
          }, e.prototype.getScaleY = function(t) {
            return t ? t.getScale(this._supVec3).y : null
          }, e.prototype.setOpacity = function(t, e) {
            if (t && null != e) {
              var n = t.getComponent("cc.UIOpacity");
              n || ((n = t.addComponent("cc.UIOpacity")).hideFlags = c.CCObject.Flags.AllHideMasks), n.opacity = e
            }
          }, e.prototype.getOpacity = function(t) {
            var e = t && t.getComponent("cc.UIOpacity");
            return e ? e.opacity : null
          }, e.prototype.setAlpha = function(t, e) {
            t && null != e && this.setOpacity(t, 255 * e)
          }, e.prototype.getAlpha = function(t) {
            var e = this.getOpacity(t);
            return null == e ? e : e / 255
          }, e.prototype.getAngleX = function(t) {
            var e = t && t.eulerAngles;
            return e ? e.x : null
          }, e.prototype.setAngleX = function(t, e) {
            var n = t && t.eulerAngles;
            n && null != e && t.setRotationFromEuler(e, n.y, n.z)
          }, e.prototype.getAngleY = function(t) {
            var e = t && t.eulerAngles;
            return e ? e.y : null
          }, e.prototype.setAngleY = function(t, e) {
            var n = t && t.eulerAngles;
            n && null != e && t.setRotationFromEuler(n.x, e, n.z)
          }, e.prototype.getAngleZ = function(t) {
            var e = t && t.eulerAngles;
            return e ? e.z : null
          }, e.prototype.setAngleZ = function(t, e) {
            var n = t && t.eulerAngles;
            n && null != e && t.setRotationFromEuler(n.x, n.y, e)
          }, e.prototype.setAnchorX = function(t, e) {
            var n = t.getComponent(c.UITransform);
            n && null != e && (n.anchorX = e)
          }, e.prototype.getAnchorX = function(t) {
            var e = t.getComponent(c.UITransform);
            return e ? e.anchorX : 0
          }, e.prototype.setAnchorY = function(t, e) {
            var n = t.getComponent(c.UITransform);
            n && null != e && (n.anchorY = e)
          }, e.prototype.getAnchorY = function(t) {
            var e = t.getComponent(c.UITransform);
            return e ? e.anchorY : 0
          }, e.prototype.stopPropagation = function(t) {
            t && (t.propagationStopped = !0)
          }, e.prototype.getComp = function(t, e) {
            return t ? t.getComponent(e) : null
          }, e.prototype.setFont = function(e, r, i) {
            if (!e || !r) return !1;
            if (!i && e._source == r) return !1;
            var o = e.node;
            if (!n.valid(e) || !n.valid(o)) return !1;
            e.useSystemFont = !r, t.EDITOR && t.emitter.emit("EDITOR_ON_PROP", e, "useSystemFont", !r);
            var a = e.font;
            if (e._source = r, !r) return e.font = null, t.EDITOR && (a && n._refreshView(), t.emitter.emit("EDITOR_ON_PROP", e, "font", null)), !0;
            var s = t.PATH.extname(r) ? r : r + ".ttf",
              l = this.getResModule(o);
            return t.R.loadTo(l, s, (function() {
              if (e._source == r && n.valid(e) && n.valid(e.node)) {
                r && (e.useSystemFont = !0);
                var i = t.R.get(s);
                i || n.error("Label::setSource: 无法获取到资源", s), e.font = i, t.EDITOR && ((i || a) && n._refreshView(), t.emitter.emit("EDITOR_ON_PROP", e, "font", i))
              }
            })), !0
          }, e.prototype.getResModule = function(t) {
            for (;;) {
              if (!n.valid(t)) return null;
              var e = t.$resModule || t.$uiId;
              if (e) return e;
              t = t.parent
            }
            return null
          }, e.prototype.isIn = function(t, e, n) {
            var r = t && t._uiProps,
              i = r && r.uiTransformComp;
            if (!i) return !1;
            a.x = e, a.y = n, i.convertToNodeSpaceAR(a, s);
            var o = i.anchorX,
              p = i.anchorY,
              c = i.width,
              h = i.height;
            return u.x = -o * c, u.y = -p * h, u.width = c, u.height = h, l.x = s.x, l.y = s.y, u.contains(l)
          }, e.prototype.posTo = function(t, e, n) {
            if (!t || !e) return null;
            var r = t._uiProps.uiTransformComp,
              i = e._uiProps.uiTransformComp;
            if (!r || !i) return null;
            var o = r.anchorX,
              l = r.anchorY;
            return s.x = r.width * (.5 - o), s.y = r.height * (.5 - l), r.convertToWorldSpaceAR(s, a), i.convertToNodeSpaceAR(a, s), (n = n || c.math.v2()).x = s.x, n.y = s.y, n
          }, e.prototype.loadResInEditor = function(t, e, n) {
            var r = t;
            "resources" != t && (r = "bundles/" + r), globalThis.Editor.Message.request("asset-db", "query-uuid", "db://assets/" + r + "/" + e).then((function(t) {
              if (!t) return console.error("未能找到资源：" + e), n();
              c.assetManager.loadAny(t, n)
            })).catch(n)
          }, e
        }();
      n.Helper = o, e(o.prototype, "mo.CC.Helper");
      var a = c.math.v3(),
        s = c.math.v3(),
        l = c.math.v2(),
        u = c.math.rect();
      n.helper = new o
    }(t.CC || (t.CC = {}))
  }(s || (s = {})),
  function(t) {
    ! function(r) {
      t.loadSrcBundle = function(t, e, n) {
        "resources" == t ? n(null, c.resources) : c.assetManager.loadBundle(t, e, n)
      };
      var i = function(e) {
        function i(t, n) {
          var r = this;
          return r = e.call(this) || this, t && (r._assetClass = t), n && (r._targetKey4Content = n), r
        }
        return n(i, e), i.prototype._loadRemote = function(t, e) {
          c.assetManager.loadRemote(t.url, e)
        }, i.prototype._loadLocal = function(e, n) {
          var i = this._assetClass,
            o = t.R.getCrc32Url(e.url, e, !0),
            a = t.R.getBundle(e.bundleName),
            s = o;
          e.isRaw || (s = t.R.dir_base + o);
          var l = e.extName;
          if (l && (s = s.substring(0, s.length - l.length)), t.EDITOR) {
            var u = ".sht" == l ? ".png" : l;
            u && (s += u), r.helper.loadResInEditor(a.name, s, n)
          } else a.loadSrc((function(t, e) {
            if (t) return n(t);
            e.load(s, i, n)
          }))
        }, i.prototype._load = function(t, e, n) {
          var r = function(t, r) {
            if (t) return n(t);
            e.toDestroy && (r.decRef && r.decRef(!0), r = null), r && r.addRef && 0 == r.refCount && r.addRef(), n(null, r)
          };
          if (e.isRemote) return this._loadRemote(e, r);
          this._loadLocal(e, r)
        }, i.prototype._getBase = function(t, e, n) {
          return e.content
        }, i
      }(t.ResLoader);
      r.ResLoader = i, e(i.prototype, "mo.CC.ResLoader");
      var o = function(t) {
        function e() {
          return null !== t && t.apply(this, arguments) || this
        }
        return n(e, t), e.prototype.ctor_b = function() {
          t.prototype.ctor_b.call(this);
          var e = this;
          e._assetClass = c.ImageAsset, this._setDeriveCreator("tx2d", (function(t, e, n) {
            var i = new c.Texture2D;
            return i.image = n, r.helper.setTextureAttr(i, r.getTextureAttrCfg(t.key)), i
          })), this._setDeriveCreator("sf", (function(t, n, i) {
            var o = t.key,
              a = c.math,
              s = new c.SpriteFrame,
              l = e.get(n, n, "tx2d"),
              u = {
                texture: l
              };
            if (s.packable = !1, t != n) {
              var p = t.textureRect;
              if (!p) return null;
              var h = p[0],
                f = p[1],
                d = p[2],
                g = p[3],
                _ = p[4] || d,
                y = p[5] || g,
                v = p[6] || 0,
                m = p[7] || 0;
              u.originalSize = a.size(_, y), u.rect = a.rect(h, f, d, g), u.offset = a.v2(v, m), u.isRotate = !!p[8]
            }
            return r.helper.setTextureAttr(l, r.getTextureAttrCfg(o)), s.reset(u, !0), r.helper.setSpriteFrameCfg(s, r.getSpriteFrameCfg(o)), s
          })), this._setDeriveCreator("bmf", (function(t, n, i) {
            var o = new c.SpriteFrame,
              a = e.get(n, n, "tx2d"),
              s = {
                texture: a
              };
            o.packable = !1, r.helper.setTextureAttr(a, {}), o.reset(s, !0);
            var l = t.dataCfg,
              u = l.letterMap,
              p = {},
              h = {
                fontSize: l.size || -1,
                fontDefDictionary: p
              },
              f = new c.BitmapFont;
            for (var d in f.spriteFrame = o, f.fontSize = l.size || -1, u) {
              var g = u[d];
              p[d] = {
                xOffset: g.offX || 0,
                yOffset: g.offY || 0,
                xAdvance: g.sourceW || g.w,
                rect: {
                  x: g.x,
                  y: g.y,
                  width: g.w,
                  height: g.h
                }
              }
            }
            return f.fntConfig = h, f.onLoaded(), f
          }))
        }, e
      }(i);
      r.ResLoader_Img = o, e(o.prototype, "mo.CC.ResLoader_Img"), t.R.registerLoader(["*"], new i(null)), t.R.registerLoader(["image", "sht"], new o), t.R.registerLoader(["text"], new i(c.TextAsset, "text")), t.R.registerLoader(["json"], new i(c.JsonAsset, "json")), t.R.registerLoader(["prefab"], new i(c.Prefab)), t.R.registerLoader(["ttf"], new i(null)), t.R.registerLoader(["fnt"], new i(null)), t.R.registerLoader(["mtl"], new i(c.Material)), t.R.registerLoader(["audio"], new i(c.AudioClip)), t.R.registerLoader(["bin"], new i(c.BufferAsset, "buffer")), t.R.registerLoader(["skel"], new i(c.internal.SpineSkeletonData))
    }(t.CC || (t.CC = {}))
  }(s || (s = {})),
  function(t) {
    var n, r, i, o, a;
    n = t.CC || (t.CC = {}), i = (r = c._decorator).property, o = r.type, a = function() {
      this.type = "", this.prefab = null
    }, __decorate([i], a.prototype, "type", void 0), __decorate([o(c.Prefab)], a.prototype, "prefab", void 0), a = __decorate([t.ccclass("CellCfg")], a), n.CellCfg = a, e(a.prototype, "mo.CC.CellCfg")
  }(s || (s = {})),
  function(t) {
    var n, r, i;
    n = t.CC || (t.CC = {}), r = c._decorator.property, i = function() {
      this.name = "", this.value = ""
    }, __decorate([r], i.prototype, "name", void 0), __decorate([r], i.prototype, "value", void 0), i = __decorate([t.ccclass("PropInfo")], i), n.PropInfo = i, e(i.prototype, "mo.CC.PropInfo")
  }(s || (s = {})),
  function(t) {
    ! function(n) {
      var r = c._decorator,
        i = (r.type, r.property),
        o = function() {
          this.name = "", this.durationExp = "", this.beginValueExp = ""
        };
      __decorate([i], o.prototype, "name", void 0), __decorate([i], o.prototype, "durationExp", void 0), __decorate([i], o.prototype, "beginValueExp", void 0), n.DDAni = o, e(o.prototype, "mo.CC.DDAni");
      var a = function(t, e) {
        void 0 === t && (t = ""), void 0 === e && (e = ""), this.state = "", this.exp = "", this.decimalPlaces = "", this.state = t, this.exp = e
      };
      __decorate([i], a.prototype, "state", void 0), __decorate([i], a.prototype, "exp", void 0), __decorate([i], a.prototype, "decimalPlaces", void 0), n.DDExpItem = a, e(a.prototype, "mo.CC.DDExpItem");
      var s = function() {
        this.owner = "*", this.name = "", this.stateCtrl = "", this.exps = []
      };
      __decorate([i], s.prototype, "owner", void 0), __decorate([i], s.prototype, "name", void 0), __decorate([i], s.prototype, "stateCtrl", void 0), n.DDProp = s, e(s.prototype, "mo.CC.DDProp");
      var l = function() {
        this.owner = "*", this.name = "", this.exp = ""
      };
      __decorate([i], l.prototype, "owner", void 0), __decorate([i], l.prototype, "name", void 0), __decorate([i], l.prototype, "exp", void 0), n.DDEasyProp = l, e(l.prototype, "mo.CC.DDEasyProp");
      var u = function() {
        this.stateCtrl = "", this.state = "", this.type = "", this.key = "", this.value = ""
      };
      __decorate([i], u.prototype, "stateCtrl", void 0), __decorate([i], u.prototype, "state", void 0), __decorate([i], u.prototype, "type", void 0), __decorate([i], u.prototype, "key", void 0), __decorate([i], u.prototype, "value", void 0), u = __decorate([t.ccclass("DDDataBridgeItem")], u), n.DDDataBridgeItem = u, e(u.prototype, "mo.CC.DDDataBridgeItem")
    }(t.CC || (t.CC = {}))
  }(s || (s = {})),
  function(t) {
    var r, i;
    r = t.CC || (t.CC = {}), i = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return n(e, t), Object.defineProperty(e.prototype, "disabled", {
        get: function() {
          return this._disabled
        },
        set: function(t) {
          this._disabled != t && (this._disabled = t, this.refresh())
        },
        enumerable: !1,
        configurable: !0
      }), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._listenersMap = {}
      }, e.prototype.dtor_b = function() {
        t.prototype.dtor_b.call(this);
        var e = this.node,
          n = this._listenersMap;
        if (this._listenersMap = {}, e)
          for (var r in n) {
            var i = n[r];
            if (i)
              for (var o = 0; o < i.length; o++) {
                var a = i[o];
                e.off(r, a.handler, a.target)
              }
          }
      }, e.prototype.on = function(t, e, n) {
        if (!this.destroyed) {
          for (var r = this._listenersMap, i = r[t] = r[t] || [], o = !1, a = 0; a < i.length; a++) {
            var s = i[a];
            if (s.handler == e && s.target == n) {
              o = !0;
              break
            }
          }
          o || i.push({
            handler: e,
            target: n
          });
          var l = this.node;
          l && l.on(t, e, n)
        }
      }, e.prototype.off = function(t, e, n) {
        if (!this.destroyed) {
          var r = this._listenersMap,
            i = r[t];
          if (i) {
            for (var o = 0; o < i.length; o++) {
              var a = i[o];
              if (a.handler == e && a.target == n) {
                i.splice(o, 1);
                break
              }
            }
            0 == i.length && delete r[t];
            var s = this.node;
            s && s.off(t, e, n)
          }
        }
      }, e.prototype.refresh = function() {
        if (!this.destroyed) {
          var t = this.node;
          if (t) {
            var e = this._listenersMap;
            for (var n in e)
              for (var r = e[n], i = 0; i < r.length; i++) {
                var o = r[i];
                this._disabled ? (o.registed && t.off(n, o.handler, o.target), o.registed = !1) : (o.registed || t.on(n, o.handler, o.target), o.registed = !0)
              }
          }
        }
      }, e
    }(t.Class), r.Touchable = i, e(i.prototype, "mo.CC.Touchable")
  }(s || (s = {})),
  function(t) {
    ! function(r) {
      c._decorator.property;
      var i = function(e) {
        function i() {
          var t = this;
          return (t = e.apply(this, arguments) || this)._props = [], t._easyProps = [], t
        }
        return n(i, e), i._gocExps = function(t, e, n, r, i) {
          var o = i[e];
          if (!o) {
            var a = "*" == e || "cc.Node" == e ? t : t.getComponent(e);
            o = i[e] = {
              comp: {
                compName: e,
                origin: a
              },
              propMap: {}
            }
          }
          var s = o.comp,
            l = o.propMap;
          if (!s.origin) return console.warn("node [" + t.name + "] can not get component [" + e + "]"), null;
          var u = l[n];
          return u || (u = l[n] = [], r.push({
            ownerName: e,
            propName: n,
            owner: s,
            exps: u
          })), u
        }, i.trans = function(e, n, r) {
          var o = [],
            a = e.name + "|" + e.uuid,
            s = {};
          if (n)
            for (var l = 0; l < n.length; l++) {
              var u = n[l],
                p = u.owner,
                c = u.name,
                h = u.exps;
              if (h && h.length) {
                var f = i._gocExps(e, p, c, o, s);
                if (f) {
                  for (var d = 0; d < h.length; d++) {
                    var g = h[d],
                      _ = g.ani,
                      y = g.decimalPlaces,
                      v = {
                        content: g.exp,
                        state: g.state,
                        stateCtrl: u.stateCtrl
                      };
                    _ && (v.ani = {
                      name: _.name,
                      durationExp: _.durationExp,
                      beginValueExp: _.beginValueExp
                    }), y && "string" == typeof y && t.STR.isNum(y) && (v.decimalPlaces = parseInt(y)), f.push(v)
                  }
                  t.EDITOR
                }
              }
            }
          if (r)
            for (var m = 0, C = r.length; m < C; m++) {
              var b = r[m],
                I = b.owner;
              p = b.name, (c = i._gocExps(e, I, p, o, s)) && c.push({
                content: b.exp,
                state: null,
                stateCtrl: null
              })
            }
          return {
            origin: null,
            nodeUk: a,
            props: o
          }
        }, Object.defineProperty(i.prototype, "props", {
          get: function() {
            return this._props
          },
          set: function(t) {
            this._props = t
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(i.prototype, "easyProps", {
          get: function() {
            return this._easyProps
          },
          set: function(t) {
            this._easyProps = t
          },
          enumerable: !1,
          configurable: !0
        }), i.prototype.trans = function() {
          return i.trans(this.node, this._props, this._easyProps)
        }, i.prototype.goaProp = function(t) {
          var e = this.props.find((function(e) {
            return e.name === t
          }));
          return e || (e = new r.DDProp, this.props.push(e)), e
        }, i.prototype.goaExp = function(t, e, n) {
          var i = this.props.find((function(e) {
            return e.name === t
          }));
          if (!i) return null;
          var o = i.exps.find((function(t) {
            return t.state == e
          }));
          return o || (o = new r.DDExpItem(e), i.exps.push(o)), o.exp = n, o
        }, i
      }(c.Component);
      r.DDBinder = i, e(i.prototype, "mo.CC.DDBinder")
    }(t.CC || (t.CC = {}))
  }(s || (s = {})),
  function(t) {
    ! function(t) {
      var r = c._decorator.type,
        i = function(t) {
          function e() {
            var e = this;
            return (e = t.apply(this, arguments) || this).items = [], e
          }
          return n(e, t), e
        }(c.Component);
      __decorate([r([t.DDDataBridgeItem])], i.prototype, "items", void 0), t.DDDataBridge = i, e(i.prototype, "mo.CC.DDDataBridge")
    }(t.CC || (t.CC = {}))
  }(s || (s = {})),
  function(r) {
    ! function(i) {
      var o = function(e) {
        function i() {
          return null !== e && e.apply(this, arguments) || this
        }
        return n(i, e), i.prototype._wash = function(e) {
          var n = t(e);
          if (null == e) return {
            type: 0
          };
          if ("number" == n) return {
            type: 1,
            value: e
          };
          if ("string" == n) {
            if (r.STR.isNum(e)) return {
              type: 1,
              value: r.STR.parseNumOrStr(e)
            }
          } else if ("object" == n) return {
            type: 2,
            value: e
          };
          return {
            type: 0
          }
        }, i.prototype._start = function(t, e, n, r) {
          var i = this._tween;
          i && i.stop();
          var o = this._wash(t),
            a = this._wash(e),
            s = {},
            l = {};
          if (0 == o.type || 0 == a.type || o.type != a.type) return !1;
          if (1 == o.type) s.value = o.value, l.value = a.value;
          else {
            if (2 != o.type) return !1;
            s = o.value, l = a.value
          }
          return (this._tween = c.tween(s).to(n, l, {
            easing: this.ease,
            onUpdate: function(t) {
              2 == o.type ? r(t) : r(t.value)
            },
            onComplete: function() {
              r(e)
            }
          })).start(), !0
        }, i.prototype.stop = function() {
          var t = this._tween;
          t && (t.stop(), this._tween = null)
        }, i
      }(r.DD.Ani);
      i.EaseAni = o, e(o.prototype, "mo.CC.EaseAni");
      for (var a = ["linear", "smooth", "fade", "constant", "quadIn", "quadOut", "quadInOut", "quadOutIn", "cubicIn", "cubicOut", "cubicInOut", "cubicOutIn", "quartIn", "quartOut", "quartInOut", "quartOutIn", "quintIn", "quintOut", "quintInOut", "quintOutIn", "sineIn", "sineOut", "sineInOut", "sineOutIn", "expoIn", "expoOut", "expoInOut", "expoOutIn", "circIn", "circOut", "circInOut", "circOutIn", "elasticIn", "elasticOut", "elasticInOut", "elasticOutIn", "backIn", "backOut", "backInOut", "backOutIn", "bounceIn", "bounceOut", "bounceInOut", "bounceOutIn"], s = 0; s < a.length; s++) {
        var l = a[s];
        r.DD.aniMgr.register(l, function() {
          var t = new o;
          return t.ease = this.ease, t
        }.bind({
          ease: l
        }))
      }
    }(r.CC || (r.CC = {}))
  }(s || (s = {})),
  function(t) {
    ! function(r) {
      (r.EventType || (r.EventType = {})).CLICK = "click";
      var i = function(e) {
        function r() {
          var t = this;
          return (t = e.apply(this, arguments) || this)._pressed = !1, t._interactive = !0, t
        }
        return n(r, e), Object.defineProperty(r.prototype, "emitter", {
          get: function() {
            return this._emitter = this._emitter || new t.FastEmitter
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "pressed", {
          get: function() {
            return this._pressed
          },
          enumerable: !1,
          configurable: !0
        }), r.prototype.start = function() {}, r.prototype.onPress = function(t, e) {
          this._onPressed = t, this._ctx_onPressed = e
        }, r.prototype._setPressed = function(t) {
          this._pressed = t, this._onPressed && this._onPressed.call(this._ctx_onPressed, this), this._emitter && this._emitter.emit("PRESSED_CHANGED")
        }, r.prototype.onEnable = function() {
          this._registerNodeEvent()
        }, r.prototype.onDisable = function() {
          this._unregisterNodeEvent()
        }, r.prototype.onDestroy = function() {
          this._unregisterNodeEvent()
        }, r.prototype._registerNodeEvent = function() {
          var t = this.node,
            e = c.Node.EventType;
          t.on(e.TOUCH_START, this._onTouchBegan, this), t.on(e.TOUCH_MOVE, this._onTouchMove, this), t.on(e.TOUCH_END, this._onTouchEnded, this), t.on(e.TOUCH_CANCEL, this._onTouchCancel, this), t.on(e.MOUSE_ENTER, this._onMouseMoveIn, this), t.on(e.MOUSE_LEAVE, this._onMouseMoveOut, this)
        }, r.prototype._unregisterNodeEvent = function() {
          var t = this.node,
            e = c.Node.EventType;
          t.off(e.TOUCH_START, this._onTouchBegan, this), t.off(e.TOUCH_MOVE, this._onTouchMove, this), t.off(e.TOUCH_END, this._onTouchEnded, this), t.off(e.TOUCH_CANCEL, this._onTouchCancel, this), t.off(e.MOUSE_ENTER, this._onMouseMoveIn, this), t.off(e.MOUSE_LEAVE, this._onMouseMoveOut, this)
        }, Object.defineProperty(r.prototype, "interactive", {
          get: function() {
            return this._interactive
          },
          set: function(t) {
            this._interactive = t
          },
          enumerable: !1,
          configurable: !0
        }), r.prototype._onTouchBegan = function(t) {
          this._interactive && this.enabledInHierarchy && (t && (t.propagationStopped = !0), this._setPressed(!0))
        }, r.prototype._onTouchMove = function(t) {
          this._interactive && this.enabledInHierarchy && this._pressed && t && t.touch && t && (t.propagationStopped = !0)
        }, r.prototype._onTouchEnded = function(t) {
          this._interactive && this.enabledInHierarchy && (this._pressed && (this.listener && this.listener.call(this.ctx, t), this._emitter && this._emitter.emit("ON_TAP", t)), t && (t.propagationStopped = !0), this._setPressed(!1))
        }, r.prototype._onTouchCancel = function(t) {
          this._interactive && this.enabledInHierarchy && this._setPressed(!1)
        }, r.prototype._onMouseMoveIn = function(t) {}, r.prototype._onMouseMoveOut = function(t) {}, r
      }(c.Component);
      r.ClickListener = i, e(i.prototype, "mo.CC.ClickListener")
    }(t.CC || (t.CC = {}))
  }(s || (s = {})),
  function(t) {
    var r, i, o, a;
    r = t.CC || (t.CC = {}), o = (i = c._decorator).property, a = function(e) {
      function i() {
        var n = this;
        return (n = e.apply(this, arguments) || this)._refreshCtrl = new t.RefreshCtrl, n.targetComp = "", n._styleName = "", n._overrides = [], n
      }
      return n(i, e), Object.defineProperty(i.prototype, "autoRefresh", {
        get: function() {
          return this._refreshCtrl.autoRefresh
        },
        set: function(t) {
          this._refreshCtrl.autoRefresh = t
        },
        enumerable: !1,
        configurable: !0
      }), i.prototype.batch = function(t) {
        this._refreshCtrl.batch(t)
      }, i.prototype.refresh = function() {
        this._refreshCtrl.refresh()
      }, i.prototype._refreshInner = function() {
        this._refreshCtrl.refreshInner()
      }, Object.defineProperty(i.prototype, "styleName", {
        get: function() {
          return this._styleName
        },
        set: function(t) {
          var e = this._styleName != t;
          this._styleName = t, e && this._refreshInner()
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "overrides", {
        get: function() {
          return this._overrides
        },
        set: function(t) {
          this._overrides = t, this._refreshInner()
        },
        enumerable: !1,
        configurable: !0
      }), i.prototype._onRefresh = function(e) {
        var n = this.targetComp,
          i = this._styleName || "default";
        n && t.DD.styleMgr.exec(r.helper.getComp(this.node, n), n, i, this._overrides)
      }, i.prototype.onLoad = function() {
        var e = this._refreshCtrl;
        e.owner = this, e.onRefresh = this._onRefresh, t.DD.styleMgr.on(t.DD.StyleMgr.ON_CHANGE, this.refresh, this), this.refresh()
      }, i.prototype.onDestroy = function() {
        t.DD.styleMgr.unbindStyleComp(this)
      }, i
    }(c.Component), __decorate([o], a.prototype, "targetComp", void 0), __decorate([o], a.prototype, "_styleName", void 0), __decorate([o({
      visible: !0
    })], a.prototype, "styleName", null), __decorate([o(r.PropInfo)], a.prototype, "_overrides", void 0), __decorate([o({
      type: r.PropInfo,
      visible: !0
    })], a.prototype, "overrides", null), a = __decorate([i.executeInEditMode], a), r.Style = a, e(a.prototype, "mo.CC.Style")
  }(s || (s = {})),
  function(t) {
    var r, i;
    r = t.CC || (t.CC = {}), i = function(e) {
      function i() {
        var t = this;
        return (t = e.apply(this, arguments) || this)._firstNodeMap = {}, t
      }
      return n(i, e), Object.defineProperty(i.prototype, "ready", {
        get: function() {
          return !!this._ready
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "loaded", {
        get: function() {
          return !!this._loaded
        },
        enumerable: !1,
        configurable: !0
      }), i.prototype._onLoad_b = function() {}, i.prototype._onLoad_a = function() {}, i.prototype._start_b = function() {}, i.prototype._start_a = function() {}, i.prototype._onEnable_b = function() {}, i.prototype._onEnable_a = function() {}, i.prototype._onEnter_b = function() {}, i.prototype._onEnter_a = function() {}, i.prototype._onExit_b = function() {}, i.prototype._onExit_a = function() {}, i.prototype._onReady_b = function() {}, i.prototype._onReady_a = function() {}, i.prototype._onDisable_b = function() {}, i.prototype._onDisable_a = function() {}, i.prototype._onDestroy_b = function() {}, i.prototype._onDestroy_a = function() {}, i.prototype.valid = function() {
        return c.isValid(this, !0)
      }, i.prototype.addComp = function(t) {
        return this.addComponent(t)
      }, i.prototype.getComp = function(t) {
        return this.getComponent(t)
      }, i.prototype.getComps = function(t) {
        return this.getComponents(t)
      }, i.prototype.getCompInChildren = function(t) {
        return this.getComponentInChildren(t)
      }, i.prototype.getCompsInChildren = function(t) {
        return this.getComponentsInChildren(t)
      }, i.prototype.clearFirstNodeCache = function(t) {
        delete this._firstNodeMap[t]
      }, i.prototype.findFirst = function(e, n) {
        var i = this._getRootNode4Find();
        if (!i) return null;
        var o = this._firstNodeMap,
          a = o[e];
        return n || void 0 === a ? (a = null, t.TREE.walk(i, (function(n, o, s, l) {
          return n != i && (t.DD.nodeNameHelper.equalsName(n.name, e) ? (a = n, l(), !0) : !!n.getComponent(r.Wgt))
        })), o[e] = a, a) : a
      }, i.prototype._getRootNode4Find = function() {
        return this.node
      }, i.prototype._getProxyClassByPrefab = function() {
        return null
      }, i.prototype._setProxyClassPath = function(e) {
        if (this._proxyClassPath != e)
          if (e) {
            var n = e;
            0 != n.indexOf("mo.") && (n = "G." + n);
            var i = t.OBJ.getValue(globalThis, n);
            "function" != typeof i || i.prototype.constructor ? r.error("Can not find CompProxy class [" + e + "]!") : (this._proxyClassPath = e, t.EDITOR && this._loaded && this._createProxy())
          } else this._proxyClassPath = e
      }, i.prototype._createProxy = function() {
        var e = this.proxyClass || this._proxyClassPath || this._getProxyClassByPrefab() || this.$proxyClassByCode || this._defaultProxyClass,
          n = null,
          i = e;
        if (i)
          if ("string" == typeof i && (0 != i.indexOf("mo.") && (i = "G." + i), i = t.OBJ.getValue(globalThis, i)), "function" == typeof i && i.prototype.constructor) {
            var o = this._proxy;
            if (o && o.__class == i) return;
            o && (console.log("destroy proxy:", o.__className), o.destroy()), (n = this._proxy = new i).touchable && (n.touchable.node = this.node), n._master = this, this.ddWgt && this.ddWgt.onPipeData(n._onPipeData, n), this._innerLoaded && t.__doPhase(n, "_onLoad");
            var a = n.touchable;
            a && (a.node = this.node, a.refresh())
          } else r.warn("Can not find CompProxy class [" + e + "]!")
      }, i.prototype.onLoad = function() {
        this._createProxy(), t.__doPhase(this, "_onLoad"), this._innerLoaded = !0;
        var e = this.proxy;
        if (e) {
          !t.EDITOR && e._update && (this.update = function(t) {
            e._update(t)
          }), t.__doPhase(e, "_onLoad");
          var n = e.touchable;
          n && (n.node = this.node, n.refresh()), this.$needToCallOnShow && (delete this.$needToCallOnShow, t.__doPhase(e, "_onShow"))
        }
        this._loaded = !0
      }, i.prototype.start = function() {
        var e = this._proxy;
        t.__doPhase(this, "_start"), e && t.__doPhase(e, "_start"), this._doReady()
      }, i.prototype.onEnable = function() {
        var e = this._proxy;
        t.__doPhase(this, "_onEnable"), e && t.__doPhase(e, "_onEnable"), this._doReady(), this._enter()
      }, Object.defineProperty(i.prototype, "entered", {
        get: function() {
          return !!this._entered
        },
        enumerable: !1,
        configurable: !0
      }), i.prototype._enter = function() {
        if (!this._entered) {
          this._entered = !0;
          var e = this._proxy;
          t.__doPhase(this, "_onEnter"), e && t.__doPhase(e, "_onEnter"), t.__doPhase(this, "_onFinishEnter")
        }
      }, i.prototype._exit = function() {
        if (this._entered) {
          this._entered = !1;
          var e = this._proxy;
          t.__doPhase(this, "_onExit"), e && (t.PROJ.clearTimerWhenExit && e.$clearAllTimer(), t.__doPhase(e, "_onExit"), t.EmitterWrapper.destroyWrapper(e))
        }
      }, i.prototype._doReady = function() {
        if (!this._ready) {
          this._ready = !0, t.__doPhase(this, "_onReady");
          var e = this._proxy;
          e && t.__doPhase(e, "_onReady")
        }
      }, i.prototype.onDisable = function() {
        var e = this._proxy;
        t.__doPhase(this, "_onDisable"), e && t.__doPhase(e, "_onDisable"), this._exit()
      }, i.prototype.onDestroy = function() {
        t.emitter.offCtx(this), t.__doPhase(this, "_onDestroy");
        var e = this._proxy;
        if (e) {
          var n = e.destroyed;
          e.destroy(), !n && e._onDestroy && e._onDestroy()
        }
        r.uiMgr.$rmUiId(this.uiId || this.$uiId)
      }, i.prototype.setActive = function(t) {
        this.node.active = t
      }, i
    }(c.Component), r.Comp = i, e(i.prototype, "mo.CC.Comp"), t.defineClassProp(i.prototype, "proxy", (function() {
      return this._proxy
    }))
  }(s || (s = {})),
  function(t) {
    var r, i;
    r = t.CC || (t.CC = {}), i = function(e) {
      function r() {
        return null !== e && e.apply(this, arguments) || this
      }
      return n(r, e), Object.defineProperty(r.prototype, "ready", {
        get: function() {
          return this.master && this.master.ready
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(r.prototype, "entered", {
        get: function() {
          return this.master && this.master.entered
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(r.prototype, "isValid", {
        get: function() {
          return this.master && this.master.isValid
        },
        enumerable: !1,
        configurable: !0
      }), r.prototype.valid = function() {
        return c.isValid(this.master, !0)
      }, r.prototype._onLoad_b = function() {}, r.prototype._onLoad_a = function() {}, r.prototype._start_b = function() {}, r.prototype._start_a = function() {}, r.prototype._onEnable_b = function() {}, r.prototype._onEnable_a = function() {}, r.prototype._onEnter_b = function() {}, r.prototype._onEnter_a = function() {}, r.prototype._onExit_b = function() {}, r.prototype._onExit_a = function() {}, r.prototype._onReady_b = function() {}, r.prototype._onReady_a = function() {}, r.prototype._onDisable_b = function() {}, r.prototype._onDisable_a = function() {}, r.prototype.addComp = function(t) {
        return this.master ? this.master.addComponent(t) : null
      }, r.prototype.getComp = function(t) {
        return this.master ? this.master.getComponent(t) : null
      }, r.prototype.getComps = function(t) {
        return this.master ? this.master.getComponents(t) : null
      }, r.prototype.getCompInChildren = function(t) {
        return this.master ? this.master.getComponentInChildren(t) : null
      }, r.prototype.getCompsInChildren = function(t) {
        return this.master ? this.master.getComponentsInChildren(t) : null
      }, Object.defineProperty(r.prototype, "node", {
        get: function() {
          return this.master ? this.master.node : null
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(r.prototype, "name", {
        get: function() {
          return this.master ? this.master.name : null
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(r.prototype, "enabledInHierarchy", {
        get: function() {
          return this.master ? this.master.enabledInHierarchy : null
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(r.prototype, "enabled", {
        get: function() {
          return !!this.master && this.master.enabled
        },
        set: function(t) {
          this.master && (this.master.enabled = t)
        },
        enumerable: !1,
        configurable: !0
      }), r.prototype.findFirst = function(t, e) {
        return this.master ? this.master.findFirst(t, e) : null
      }, r.prototype.setInterval = function(e, n, r) {
        var i = t.setInterval.apply(t, arguments);
        return (this._timeoutIdList || (this._timeoutIdList = [])).push(i), i
      }, r.prototype.clearInterval = function(e) {
        var n = this._timeoutIdList;
        if (n) {
          var r = n.indexOf(e);
          if (r >= 0) return n.splice(r, 1), t.clearInterval(e), !0
        }
        return !1
      }, r.prototype.setTimeout = function(e, n, r) {
        var i = t.setTimeout.apply(t, arguments);
        return (this._timeoutIdList || (this._timeoutIdList = [])).push(i), i
      }, r.prototype.clearTimeout = function(e) {
        var n = this._timeoutIdList;
        if (n) {
          var r = n.indexOf(e);
          if (r >= 0) return n.splice(r, 1), t.clearTimeout(e), !0
        }
        return !1
      }, r.prototype.$clearAllTimer = function() {
        var e = this._timeoutIdList;
        if (e) {
          for (var n = 0, r = e.length; n < r; n++) e[n] && t.clearTimeout(e[n]);
          e.length = 0
        }
      }, r.prototype.dtor_a = function() {
        e.prototype.dtor_a.call(this), this.$clearAllTimer(), this.touchable && (this.touchable.destroy(), this.touchable = null)
      }, r
    }(t.Class), r.PComp = i, e(i.prototype, "mo.CC.PComp"), t.defineClassProp(i.prototype, "master", (function() {
      return this._master
    }))
  }(s || (s = {})),
  function(r) {
    ! function(i) {
      var o = c._decorator,
        a = o.property,
        s = (o.executeInEditMode, function() {});
      s = __decorate([r.ccclass("DataKeyBinder")], s), i.DataKeyBinder = s, e(s.prototype, "mo.CC.DataKeyBinder");
      var l = function() {
        this.name = "", this.listener = "", this.dataKey = "", this.binders = []
      };
      __decorate([a], l.prototype, "name", void 0), __decorate([a], l.prototype, "listener", void 0), __decorate([a], l.prototype, "dataKey", void 0), __decorate([a([s])], l.prototype, "binders", void 0), l = __decorate([r.ccclass("WgtTriggerInfo")], l), i.WgtTriggerInfo = l, e(l.prototype, "mo.CC.WgtTriggerInfo");
      var u = function() {
        this.name = "", this.exp = null
      };
      __decorate([a], u.prototype, "name", void 0), __decorate([a], u.prototype, "exp", void 0), i.WgtOutputInfo = u, e(u.prototype, "mo.CC.WgtOutputInfo"), i._wgtInViewMap = {}, i._activeMap = {};
      var p = function(e) {
        function o() {
          var t = this;
          return (t = e.apply(this, arguments) || this)._skins2Ridvs = [], t._idvs = [], t._triggers = [], t._defaultProxyClass = "mo.CC.PWgt", t.ddWgt = new r.DD.Wgt, t
        }
        return n(o, e), o.tagInView = function(t) {
          var e = t && t._tray;
          if (e && !e.dontTagView && !t.dontTagView) {
            var n = t.moduleName;
            if (n) {
              var o = t.uiId;
              (i._wgtInViewMap[n] || (i._wgtInViewMap[n] = {}))[o] = {
                wgt: t
              }, r.emitter.emit("ON_WGT_IN_VIEW", t)
            }
          }
        }, o.rmTagInView = function(t) {
          var e = t && t._tray;
          if (e && !e.dontTagView && !t.dontTagView) {
            var n = t.moduleName,
              o = n && i._wgtInViewMap[n];
            o && (delete o[t.uiId], r.OBJ.isEmpty(o) && delete i._wgtInViewMap[n]), r.emitter.emit("ON_WGT_OUT_VIEW", t)
          }
        }, o.getInView = function(t, e) {
          if (!t) return null;
          var n = i._wgtInViewMap[t];
          if (!n) return null;
          if (e) return n[e] ? n[e].wgt : null;
          for (var r in n) return n[r].wgt;
          return null
        }, o.isActiveInView = function(t) {
          var e = t && t._tray;
          if (!e || e.dontTagView || !t.node || t.dontTagView) return !1;
          var n = t.moduleName,
            a = n && i._wgtInViewMap[n];
          if (!a) return !1;
          var s = a[t.uiId];
          if (!s) return !1;
          var l = s.topTray,
            u = s.topTrayChild;
          if (void 0 === l && (l = null, r.TREE.walkUp(t.node, (function(t) {
              if (t.$hasWgt) {
                var e = t.getComponent(o),
                  n = e && e._tray;
                if (n && n.scene) return l = n, u = t, !0
              }
              if (t.$hasTray) {
                var r = t.getComponent(i.Tray);
                if (r && r.scene) return l = r, u = t, !0
              }
              return !1
            })), s.topTray = l, s.topTrayChild = u), !l) return !1;
          var p = !1,
            c = l.node.children;
          if (c)
            for (var h = 0, f = c.length; h < f; h++) {
              var d = c[h];
              if (p) {
                if (!d.$hasWgt) return !1;
                var g = d.getComponent(o);
                if (g && !g.activeUnderEscaped) return !1
              } else d == u && (p = !0)
            }
          var _ = l.scene,
            y = !1,
            v = !1,
            m = [_],
            C = i.uiMgr.infoScene;
          C && _ != C && m.push(C);
          for (var b = 0, I = m.length; b < I; b++)
            if (m[b].eachTray((function(t) {
                if (!v) return t == l && (v = !0), !1;
                var e = t.trayName;
                if ("menu" == e || "guide" == e) return !1;
                for (var n = t.node.children, r = 0, i = n.length; r < i; r++) {
                  var a = n[r];
                  if (!a.$hasWgt) return y = !0, !0;
                  var s = a.getComponent(o);
                  if (s && !s.activeUnderEscaped) return y = !0, !0
                }
              })), y) return !1;
          return !0
        }, o.upFirst = function(t, e) {
          var n = null;
          return r.TREE.walkUp(t, (function(r) {
            return !!(n = e && r == t ? null : r.getComponent(o))
          })), n
        }, o.refreshSize = function(t) {
          var e = t && t.children[0],
            n = e && e.name;
          if (n && 0 == n.indexOf("$skin-")) {
            var r = e && e.getComponent(c.UITransform);
            r && (t.getComponent(c.UITransform) || t.addComponent(c.UITransform)).setContentSize(r.width, r.height)
          }
        }, Object.defineProperty(o.prototype, "dontTagView", {
          get: function() {
            return this.proxy && this.proxy.dontTagView
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(o.prototype, "activeUnderEscaped", {
          get: function() {
            return this.proxy && this.proxy.activeUnderEscaped
          },
          enumerable: !1,
          configurable: !0
        }), o.prototype._setPrefab = function(t, e) {
          if (i.valid(this))
            if (this._prefab != t) {
              this._prefab = t;
              var n = this.proxy;
              if (n) {
                this._createProxy();
                var o = this.proxy;
                if (o && n != o) {
                  var a = this._skin;
                  this._skinReady = this._skinEntered = !1, a && (a.removeFromParent(), a.destroy(), this.ddWgt.reset(!0), this._firstNodeMap = {}, this._skin = null), this._ready && (this._entered ? (r.__doPhase(o, "_onEnable"), r.__doPhase(o, "_onReady")) : (r.__doPhase(o, "_onReady"), r.__doPhase(o, "_onDisable"))), this._entered ? (r.__doPhase(o, "_onEnter"), r.__doPhase(this, "_onFinishEnter"), this.$enterCell()) : (r.__doPhase(o, "_onExit"), this.$exitCell(), r.EmitterWrapper.destroyWrapper(o))
                } else n && o == n && this._exitSkin()
              }
              this._firstNodeMap = {}, this._refreshSkin(e)
            } else e && this.setData(e)
        }, o.prototype.setPrefab = function(t, e, n) {
          this._setPrefab(t, e), n && o.refreshSize(this.node)
        }, Object.defineProperty(o.prototype, "uiId", {
          get: function() {
            return this.$uiId
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(o.prototype, "moduleName", {
          get: function() {
            return this.$moduleName
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(o.prototype, "cellEntered", {
          get: function() {
            return !!this._cellEntered
          },
          enumerable: !1,
          configurable: !0
        }), o.prototype.getResModule = function() {
          if (!i.valid(this)) return null;
          var t = this.node,
            e = t.$resModule || t.$uiId;
          return e || (e = i.helper.getResModule(t), t.$resModule = e, e)
        }, Object.defineProperty(o.prototype, "idvs", {
          get: function() {
            return this._idvs
          },
          set: function(t) {
            this._setIdvs(t)
          },
          enumerable: !1,
          configurable: !0
        }), o.prototype._setIdvs = function(t) {
          var e = this._idvs;
          this._idvs = t, this._refreshByIdvs(e)
        }, Object.defineProperty(o.prototype, "triggers", {
          get: function() {
            return this._triggers
          },
          set: function(t) {
            this._triggers = t
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(o.prototype, "tray", {
          get: function() {
            return this._tray
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(o.prototype, "tw", {
          get: function() {
            var t = this._tw;
            return t || (this._tw = t = new i.Tw, t.enabled = !!this._skinEntered), t
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(o.prototype, "data", {
          get: function() {
            return this.ddWgt.data
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(o.prototype, "d", {
          get: function() {
            return this.data
          },
          enumerable: !1,
          configurable: !0
        }), o.prototype.setData = function(t) {
          return !!i.valid(this) && this.ddWgt.setData(t)
        }, o.prototype.setDataOnly = function(t) {
          return !!i.valid(this) && this.ddWgt.setDataOnly(t)
        }, o.prototype._onSkin_b = function() {}, o.prototype._onSkin_a = function() {}, o.prototype._onMounted_b = function() {}, o.prototype._onMounted_a = function() {}, Object.defineProperty(o.prototype, "skin", {
          get: function() {
            return this._skin
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(o.prototype, "skinReady", {
          get: function() {
            return !!this._skinReady
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(o.prototype, "skinEntered", {
          get: function() {
            return !!this._skinEntered
          },
          enumerable: !1,
          configurable: !0
        }), o.prototype._getRootNode4Find = function() {
          return this._skin
        }, o.prototype._getProxyClassByPrefab = function() {
          var t = this._prefab;
          return t ? d.getPWgtClass(t.name) : null
        }, o.prototype._bind2DDWgt = function(t) {
          var e = t.node,
            n = t.ddWgt;
          n.originOwnerNode = e, n.nodeUk = e.name + "|" + e.uuid
        }, o.prototype._onLoad_b = function() {
          e.prototype._onLoad_b.call(this), this.node.$hasWgt = !0, this._bind2DDWgt(this);
          var t = this.ddWgt;
          t.on("ON_MOUNTED", this._mount, this), t.mount(t.target, !0), t.on("ON_DATA_WITHOUT_ONLY", this._doOnData, this), t.on("ON_PIPE", this._doPipeData, this), this._initDD()
        }, o.prototype._mount = function() {
          this.proxy && r.__doPhase(this.proxy, "_onMounted")
        }, o.prototype._setSkin = function(t, e) {
          var n = this._skin,
            o = this.ddWgt;
          if ((r.EDITOR || n !== t) && (this._skinReady = this._skinEntered = !1), r.EDITOR) n && n != t && (n.removeFromParent(), n.destroy(), o.reset(!0));
          else {
            if (n === t) return;
            n && (n.removeFromParent(), n.destroy(), o.reset(!0))
          }
          if (this._firstNodeMap = {}, this._skin = t, e && this.setData(e), t) {
            this._skins2Ridvs.length = 0, this._walkSkin(t), this.node.addChild(t), this._skinReady = !0, o.build(!0), o.refresh(), r.__doPhase(this, "_onSkin");
            var a = this.proxy;
            a && r.__doPhase(a, "_onSkin"), this._enterSkin()
          } else i.warn("skinNode is null, " + this.node.name)
        }, o.prototype._onSkinEnter_b = function() {}, o.prototype._onSkinEnter_a = function() {}, o.prototype._onSkinExit_b = function() {}, o.prototype._onSkinExit_a = function() {}, o.prototype._enterSkin = function() {
          if (this._entered && this._skinReady && !this._skinEntered) {
            this._skinEntered = !0, this._tw && (this._tw.enabled = !0), r.__doPhase(this, "_onSkinEnter");
            var t = this.proxy;
            t && r.__doPhase(t, "_onSkinEnter")
          }
        }, o.prototype._exitSkin = function() {
          if (this._entered && this._skinReady && this._skinEntered) {
            this._skinEntered = !1;
            var t = this._tw;
            t && (t.enabled = !1, t.rmAll()), r.__doPhase(this, "_onSkinExit");
            var e = this.proxy;
            e && r.__doPhase(e, "_onSkinExit")
          }
        }, o.prototype.$enterCell = function() {
          if (this.$canEnterCell && !this._cellEntered) {
            var t = this._proxy;
            this._cellEntered = !0, t && r.__doPhase(t, "_onCellEnter")
          }
        }, o.prototype.$exitCell = function() {
          if (this._cellEntered) {
            var t = this._proxy;
            this._cellEntered = !1, t && r.__doPhase(t, "_onCellExit")
          }
        }, o.prototype._enter = function() {
          this._entered || (e.prototype._enter.call(this), this._enterSkin(), this.$enterCell(), o.tagInView(this))
        }, o.prototype._exit = function() {
          this._entered && (e.prototype._exit.call(this), this.$exitCell(), o.rmTagInView(this))
        }, o.prototype._walkSkin = function(t) {
          var e = this,
            n = this,
            a = this.ddWgt;
          r.TREE.walk(t, (function(t, s, l) {
            var u = 0 === l;
            r.EDITOR && (t.$operatorComp = e);
            var p = t.name,
              c = p,
              h = !u && t.getComponent(o),
              f = t.getComponent(i.DDBinder),
              d = r.DD.nodeNameHelper,
              g = !u && d.parse(p);
            if (g && (c = g.name), h && (h.owner = e), t.$resModule = n.getResModule(), g && g.exp && e._handleNodeNameInfo(a, t, p, g), f && a.binderMgr.set(f.trans()), u) return !1;
            if (delete n._firstNodeMap[c], u || n._onChild(c, t), h) {
              e._bind2DDWgt(h);
              var _ = h.getComponent(i.DDDataBridge);
              _ && a.initDataBridge(h.ddWgt, _)
            }
            return h && h._idvs && h._refreshByIdvs && n._skins2Ridvs.push(h), h && r.EDITOR && h.refreshByEditor && h.loaded && h.refreshByEditor(), !!h
          }))
        }, o.prototype._doOnData = function() {
          var t = this.proxy;
          t && r.__doPhase(t, "_onData")
        }, o.prototype._doPipeData = function(t) {
          var e = this.proxy;
          e && r.__doPhase(e, "_onPipeData", [t])
        }, o.prototype._onChild = function(t, e) {
          if (!r.EDITOR) {
            var n = "_tap_" + t,
              a = this._proxy;
            if (!a) return;
            var s = a[n];
            if ("function" == typeof s) {
              var l = e.getComponent(i.ClickListener);
              l || (l = e.addComponent(i.ClickListener)), l.listener = function() {
                var t = e.getComponent(o);
                t && !t.data.interactive || s.apply(a, arguments)
              }
            }
          }
        }, o.prototype._handleNodeNameInfo = function(t, e, n, o) {
          var a = o.exp,
            s = null,
            l = null,
            u = o.type,
            p = o.style,
            h = null,
            f = r.DD.nodeNameHelper;
          if (u) {
            var d = f.getCompInfo(u);
            d ? (!(h = e.getComponent(d.compName)) && d.autoCreate && (h = e.addComponent(d.compName), "lbl" != u && "rt" != u || (h.string = "")), h ? (h.hideFlags = c.CCObject.Flags.DontSave | c.CCObject.Flags.HideInHierarchy, s = d.compName, l = d.propName) : console.warn(n + ": 未能在节点中找到目标组件！")) : console.warn(n + ": 未注册类型[" + u + "]的信息")
          } else
            for (var g = [
                [null, "cc.Label", "string"],
                [null, "cc.Sprite", "source"],
                [null, "RText", "string"]
              ], _ = 0, y = g.length; _ < y; ++_) {
              var v = g[_];
              if (h = e.getComponent(v[0] || v[1])) {
                s = v[1], l = v[2];
                break
              }
            }
          if (h && s) {
            if (p || (p = "default"), p && r.DD.styleMgr.exec(h, s, p), r.EDITOR)
              for (var m = e.getComponents("Style"), C = 0; C < m.length; C++) m[C].refresh();
            if (l) {
              var b = new i.DDEasyProp;
              b.owner = s, b.name = l, b.exp = a, t.binderMgr.set(i.DDBinder.trans(e, null, [b]))
            }
          }
        }, o.prototype.getApi = function(t) {
          var e = this;
          return function() {
            var n = e.proxy;
            if (n && i.valid(e)) {
              var r = n[t];
              if (r) return r.apply(n, arguments);
              console.error("Method [" + t + "] not found in wgt proxy [" + n.__className + "]")
            }
          }
        }, o.prototype.hasApi = function(t) {
          var e = this.proxy;
          return !!e && !!e[t]
        }, o.prototype._onEnter_b = function() {
          e.prototype._onEnter_b.call(this), this.ddWgt.enter()
        }, o.prototype._onExit_b = function() {
          e.prototype._onExit_b.call(this), this.ddWgt.exit();
          var t = this._tw;
          t && r.PROJ.clearTwWhenExit && t.rmAll()
        }, o.prototype._onDestroy_b = function() {
          e.prototype._onDestroy_b.call(this), this.ddWgt.destroy(), this._tw && this._tw.destroy(), delete this.owner
        }, o.prototype._refreshSkin = function(t) {
          var e = this;
          if (i.valid(e)) {
            var n = e._prefab;
            if (!n || !n.data || "(Missing Node)" == n.data.name) return this._setSkin(null, t);
            try {
              var o = c.CCObject.Flags,
                a = c.instantiate(n);
              if (r.EDITOR) {
                var s = new c.Prefab._utils.PrefabInstance;
                s.fileId = null === EditorExtends || void 0 === EditorExtends ? void 0 : EditorExtends.UuidUtils.uuid(), a._prefab.instance = s
              }
              var l = a.getChildByPath("$skin");
              l.name = "$skin-" + a.name, l ? (a.removeChild(l), r.EDITOR && (l.hideFlags = o.DontSave | o.HideInHierarchy, i.lockInEditor && i.lockInEditor(l))) : i.warn("skin is null, " + e.node.name), e._setSkin(l, t)
            } catch (t) {
              console.error(t)
            }
          }
        }, o.prototype._initDD = function() {
          this._refreshSkin()
        }, o.prototype._onFinishEnter_b = function() {
          for (var t = this._skins2Ridvs, e = 0; e < t.length; e++) {
            var n = t[e];
            n && n._refreshByIdvs()
          }
        }, o.prototype._onFinishEnter_a = function() {}, o.prototype.close = function(t) {
          var e = this._tray,
            n = this.node;
          if (!e) return n && n.parent && n.parent.removeChild(n), void(t && t.cb && t.cb());
          e.close(this.uiId, t)
        }, o.prototype.popOrClose = function(t) {
          var e = this._tray,
            n = this.node;
          if (!e) return n.parent && n.parent.removeChild(n), void(t && t.cb && t.cb());
          e.popOrClose(this.uiId, t)
        }, o.prototype.mount = function(t, e) {
          return !!i.valid(this) && this.ddWgt.mount(t, e)
        }, o.prototype.runTrigger = function(e, n) {
          var r = this.owner,
            o = this._triggers;
          if (r && o && i.valid(this)) {
            var a = r.proxy;
            if (a) {
              for (var s = null, l = null, u = null, p = a && a.master, c = 0; c < o.length; c++) {
                var h = o[c];
                if (h && h.name == e) {
                  var f = h.listener,
                    d = h.dataKey ? h.dataKey.trim() : null,
                    g = h.binders;
                  if (f)
                    if ("function" == typeof f)(s = s || []).push(f);
                    else {
                      var _ = a[f];
                      if (!_) {
                        console.warn("Method [" + f + "] not found in ownerProxy [" + a.__className + "]");
                        continue
                      }(s = s || []).push(_)
                    } if (p)
                    if (d) n && "object" == t(n) ? (u = u || {})[d] = n : (l = l || {})[d] = n;
                    else if (g && "object" == t(n))
                    for (var y = 0; y < g.length; y++) {
                      var v = g[y],
                        m = v.key ? v.key.trim() : null,
                        C = v.target ? v.target.trim() : null;
                      m && C ? (l = l || {})[m] = n[C] : i.warn("Invalid binder config [" + JSON.stringify(v) + "] of [" + f + "] in ownerProxy [" + a.__className + "]")
                    }
                }
              }
              if (u && p && p.setDataOnly(u), l && p && p.setData(l), s)
                for (var b = this.proxy, I = 0; I < s.length; I++) s[I].apply(a, [n, b])
            }
          }
        }, o.prototype._refreshByIdvs = function(t) {
          var e = this.owner;
          if (this._entered && i.valid(this)) {
            var n = {},
              o = this._idvs;
            if (t)
              for (var a = 0; a < t.length; a++) {
                var s = t[a],
                  l = s ? s.name : null;
                l && (n[l] = null)
              }
            for (var u = 0; u < o.length; u++) {
              var p = o[u],
                c = p ? p.name : null;
              if (c) {
                var h = p.value;
                n[c] = r.DD.expHelper.getValue(e.ddWgt, h, null, null)
              }
            }
            this.setData(n)
          }
        }, o.prototype.refreshByEditor = function() {
          r.EDITOR && r.CC.refreshByEditor && r.CC.refreshByEditor(this)
        }, o
      }(i.Comp);
      i.Wgt = p, e(p.prototype, "mo.CC.Wgt");
      var h = {},
        f = [],
        d = function(t) {
          function e() {
            return null !== t && t.apply(this, arguments) || this
          }
          return n(e, t), e.join = function(t) {
            t && ("string" == typeof t ? h[r.PATH.basename(t)] = this : t instanceof RegExp && f.push({
              reg: t,
              clazz: this
            }))
          }, e.getPWgtClass = function(t) {
            if (!t) return null;
            var e = r.PATH.basename(t),
              n = h[e];
            if (void 0 !== n) return n;
            if (n = r.OBJ.getValue(globalThis, "G.P" + e)) return n;
            var i = e.lastIndexOf("-");
            if (i > 0) {
              var o = e.substring(0, i);
              if (void 0 !== (n = h[o])) return n;
              if (n = r.OBJ.getValue(globalThis, "G.P" + o)) return n
            }
            for (var a = f.length - 1; a >= 0; a--) {
              var s = f[a],
                l = s.reg;
              if (l && l.test(t)) return r.EDITOR || (h[e] = s.clazz), s.clazz
            }
          }, Object.defineProperty(e.prototype, "skinEntered", {
            get: function() {
              return this.master && this.master.skinEntered
            },
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(e.prototype, "ddWgt", {
            get: function() {
              return this.master ? this.master.ddWgt : null
            },
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(e.prototype, "state", {
            get: function() {
              var t = this.ddWgt;
              return t ? t.state : null
            },
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(e.prototype, "data", {
            get: function() {
              return this.master ? this.master.data : null
            },
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(e.prototype, "d", {
            get: function() {
              return this.data
            },
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(e.prototype, "isValid", {
            get: function() {
              return !!(this.master && this.master.isValid && this.node && this.node.isValid)
            },
            enumerable: !1,
            configurable: !0
          }), e.prototype.valid = function() {
            return c.isValid(this.master, !0) && c.isValid(this.node, !0)
          }, e.prototype.setDataOnly = function(t) {
            return this.master ? this.master.setDataOnly(t) : null
          }, e.prototype._onData_b = function() {}, e.prototype._onData_a = function() {}, e.prototype._onPipeData_b = function(t) {}, e.prototype._onPipeData_a = function(t) {}, e.prototype._onSkin_b = function() {}, e.prototype._onSkin_a = function() {}, e.prototype._onSkinEnter_b = function() {}, e.prototype._onSkinEnter_a = function() {}, e.prototype._onSkinExit_b = function() {}, e.prototype._onSkinExit_a = function() {}, e.prototype._onMounted_b = function() {}, e.prototype._onMounted_a = function() {}, Object.defineProperty(e.prototype, "skin", {
            get: function() {
              return this.master ? this.master.skin : null
            },
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(e.prototype, "tw", {
            get: function() {
              return this.master && this.master.tw
            },
            enumerable: !1,
            configurable: !0
          }), e.prototype._onLoad_a = function() {
            t.prototype._onLoad_a.call(this), this.ddWgt.on("interactive", (function(t) {
              this.state.set(t ? "default" : "disabled")
            }), this)
          }, e.prototype._runTrigger = function(t, e) {
            this.master && this.master.runTrigger(t, e)
          }, e.prototype.close = function(t) {
            this.master && this.master.close(t)
          }, e.prototype._tap_btn_close = function() {
            var t = null,
              e = null,
              n = null,
              i = null;
            r.TREE.walkUp(this.node, (function(r) {
              var o = r.$hasWgt,
                a = r.$uiId;
              if (a && o) {
                var s = r.getComponent(p),
                  l = s && s._tray;
                if (l && (t || (t = l, e = a), l.scene)) return n = l, i = a, !0
              }
              return !1
            })), n ? n.popOrClose(i) : t && t.popOrClose(e)
          }, e.prototype._tap_btn_back = function() {
            i.uiMgr.pop({
              subFirst: !0
            })
          }, e.prototype._tap_btn_popScene = function() {
            i.uiMgr.pop({})
          }, e.prototype._onShow_b = function() {}, e.prototype._onShow_a = function() {}, e.prototype._onClose_b = function() {}, e.prototype._onClose_a = function() {}, e.prototype._onShowAni_b = function() {}, e.prototype._onShowAni_a = function() {}, e.prototype._onCloseAni_b = function() {}, e.prototype._onCloseAni_a = function() {}, e.prototype._onCellEnter_b = function() {}, e.prototype._onCellEnter_a = function() {}, e.prototype._onCellExit_b = function() {}, e.prototype._onCellExit_a = function() {}, e.prototype._onRecycle_b = function() {}, e.prototype._onRecycle_a = function() {}, e
        }(i.PComp);
      i.PWgt = d, e(d.prototype, "mo.CC.PWgt");
      var g = function(t) {
        function e() {
          var e = this;
          return (e = t.call(this) || this).hideFlags = c.CCObject.Flags.EditorOnly, e
        }
        return n(e, t), e.prototype._getProxyClassByPrefab = function() {
          return d.getPWgtClass(this.node.name)
        }, e.prototype._start_b = function() {
          t.prototype._start_b.call(this), this._start4Editor(), this.onEnable(), window.__wgtPreview = this, globalThis.cce.Node.emit("change", this.node)
        }, e.prototype._initDD = function() {
          this._setSkin(this.node.getChildByPath("$skin"))
        }, e.prototype._start4Editor = function() {}, e.prototype._useSchema = function() {}, e.prototype._useState = function() {}, e.prototype._useGlobalSchema = function(t) {}, e.prototype._onDisable = function() {
          window.__wgtPreview == this && delete window.__wgtPreview
        }, e
      }(p);
      i.WgtPreview = g, e(g.prototype, "mo.CC.WgtPreview")
    }(r.CC || (r.CC = {}))
  }(s || (s = {})),
  function(t) {
    var r, i;
    r = t.CC || (t.CC = {}), i = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return n(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this.enabled = !0, this._list = []
      }, e.prototype.dtor_a = function() {
        t.prototype.dtor_a.call(this), this.rmAll()
      }, e.prototype.run = function(t, e, n) {
        if (t && this.enabled && !this.destroyed) {
          var r = c.tween(t);
          this._list.push(r), e.call(n, r), r.start()
        }
      }, e.prototype.rm = function(t) {
        var e = t && this._list.indexOf(t);
        e >= 0 && (this._list.splice(e, 1), t.stop())
      }, e.prototype.rmAll = function() {
        for (var t = this._list, e = t.length - 1; e >= 0; e--) {
          var n = t[e];
          t.splice(e, 1), n.stop()
        }
        t.length = 0
      }, e.prototype.rmByTarget = function(t) {
        for (var e = this._list, n = e.length - 1; n >= 0; n--) {
          var r = e[n];
          r && r._target == t && (e.splice(n, 1), r.stop())
        }
      }, e
    }(t.Class), r.Tw = i, e(i.prototype, "mo.CC.Tw")
  }(s || (s = {})),
  function(t) {
    ! function(r) {
      var i = function(e) {
        function i() {
          return null !== e && e.apply(this, arguments) || this
        }
        return n(i, e), Object.defineProperty(i.prototype, "ctrl", {
          get: function() {
            return this._ctrl
          },
          set: function(t) {
            this._ctrl = t, this._refresh()
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(i.prototype, "key", {
          get: function() {
            return this._key
          },
          set: function(t) {
            this._key = t, this._refresh()
          },
          enumerable: !1,
          configurable: !0
        }), i.prototype._refresh = function() {
          var e = this._oldCtrl,
            n = this._oldKey,
            r = this.ctrl,
            i = this.key;
          this._oldCtrl = r, this._oldKey = i, e && n && t.RED.mgr.offWatch(e, n, this._onRedChg, this), r && i && t.RED.mgr.watch(r, i, this._onRedChg, this), this._entered && this._onRedChg()
        }, i.prototype._onRedChg = function() {
          this._entered && this._refreshRedStatus()
        }, i.prototype._refreshRedStatus = function() {
          var e = this.node,
            n = this.ctrl,
            i = this.key;
          if (r.valid(e) && r.valid(this)) {
            var a = this.getComps(o),
              s = t.RED.mgr.isRed(n, i),
              l = this.target,
              u = l || e;
            if (a.length)
              for (var p = 0, c = a.length; p < c; p++) {
                var h = a[p];
                t.__doPhase(h, "_onTrigger", [s, u])
              } else l || !0 !== u.visible && !1 !== u.visible ? u.active = s : u.visible = s
          }
        }, i.prototype._onEnter_b = function() {
          e.prototype._onEnter_b.call(this), this._refresh()
        }, i.prototype._onDestroy_b = function() {
          e.prototype._onDestroy_b.call(this), this._offWatch()
        }, i.prototype._offWatch = function() {
          t.RED.mgr.offWatch(this._oldCtrl, this._oldKey, this._onRedChg, this), this._oldCtrl = this._oldKey = null
        }, i
      }(r.Comp);
      r.RedCtrl = i, e(i.prototype, "mo.CC.RedCtrl");
      var o = function(t) {
        function e() {
          return null !== t && t.apply(this, arguments) || this
        }
        return n(e, t), e.prototype._onTrigger_a = function(t) {}, e.prototype._onTrigger_b = function(t) {}, e
      }(r.Comp);
      r.RedTrigger = o, e(o.prototype, "mo.CC.RedTrigger")
    }(t.CC || (t.CC = {}))
  }(s || (s = {})),
  function(t) {
    var r, i;
    r = t.CC || (t.CC = {}), i = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return n(e, t), e.prototype.init = function(t) {
        if (!this._inited) {
          this._inited = !0;
          var e = c.Node.EventType;
          t.on(e.TOUCH_START, this._onStart_0, this, !0), t.on(e.TOUCH_MOVE, this._onMove_0, this, !0), t.on(e.TOUCH_END, this._onEnd_0, this, !0), t.on(e.TOUCH_CANCEL, this._onCancel_0, this, !0), t.on(e.TOUCH_START, this._onStart_1, this, !1), t.on(e.TOUCH_MOVE, this._onMove_1, this, !1), t.on(e.TOUCH_END, this._onEnd_1, this, !1), t.on(e.TOUCH_CANCEL, this._onCancel_1, this, !1)
        }
      }, e.prototype._onStart_0 = function(t) {
        this.paused ? t.propagationStopped = !0 : this.emit("BEGIN_0", t)
      }, e.prototype._onMove_0 = function(t) {
        this.emit("MOVE_0", t)
      }, e.prototype._onEnd_0 = function(t) {
        this.emit("END_0", t)
      }, e.prototype._onCancel_0 = function(t) {
        this.emit("CANCEL_0", t)
      }, e.prototype._onStart_1 = function(t) {
        this.emit("BEGIN_1", t)
      }, e.prototype._onMove_1 = function(t) {
        this.emit("MOVE_1", t)
      }, e.prototype._onEnd_1 = function(t) {
        this.emit("END_1", t)
      }, e.prototype._onCancel_1 = function(t) {
        this.emit("CANCEL_1", t)
      }, e
    }(t.Emitter), r.Touch = i, e(i.prototype, "mo.CC.Touch"), r.touch = new i, t.__define(r.touch, "paused", (function() {
      return t.JH.hasJHActive
    }))
  }(s || (s = {})),
  function(t) {
    var n = function() {
      function t() {
        this.started = !1, this.isIng = !1, this.willStart = !1, this.paused = !1, this.owner = void 0
      }
      return t.prototype.reset = function() {
        this.willStart = !1, this.started = !1, this.isIng = !1, this.onReset && this.onReset(this)
      }, t.prototype.start = function(t) {
        if (this.willStart = !1, this.paused) return null;
        this.started = !0, this.onStart && this.onStart(t, this)
      }, t.prototype.end = function(t) {
        return this.willStart = !1, this.paused ? null : this.started ? (this.started = !1, this.isIng = !1, void(this.onEnd && this.onEnd(t, this))) : null
      }, t.prototype.ing = function(t) {
        return this.willStart = !1, this.paused ? null : this.started ? (this.isIng = !0, void(this.onIng && this.onIng(t, this))) : null
      }, t.prototype.cancel = function(t) {
        if (this.paused) return null;
        this.onCancel && this.onCancel(t, this)
      }, t
    }();
    t.EvtStater = n, e(n.prototype, "mo.EvtStater")
  }(s || (s = {})),
  function(t) {
    var r, i;
    r = t.CC || (t.CC = {}), i = function(t) {
      function e() {
        var e = this;
        return (e = t.apply(this, arguments) || this)._drawerMap = {}, e
      }
      return n(e, t), e.prototype.register = function(t, e) {
        this._drawerMap[t] = e
      }, e.prototype.draw = function(t, e, n) {
        if (t) {
          var r = this._drawerMap[e];
          r ? r(t, n) : console.warn("can not find drawer of type [" + e + "]!")
        }
      }, e
    }(t.Class), r.ShapeMgr = i, e(i.prototype, "mo.CC.ShapeMgr"), r.shapeMgr = new i, r.shapeMgr.register("rect", (function(t, e) {
      var n = t._lineWidth,
        r = n / 2;
      t.roundRect(-e.apox + r, -e.apoy + r, e.w - n, e.h - n, e.cornerRadius || 0)
    }))
  }(s || (s = {})),
  function(t) {
    ! function(n) {
      var r = function() {
        function t(t, e) {
          this.path = t, this.type = e, this._resDir = t.replace(/.spine$/, ""), this.textureNames = [], this.texturePaths = [], this.textureCnt = 1, this.atlasPath = this._resDir + "/main.atlas"
        }
        return Object.defineProperty(t.prototype, "skelPath", {
          get: function() {
            return this._resDir + "/main.skel"
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(t.prototype, "textureCnt", {
          get: function() {
            return this._textureCnt
          },
          set: function(t) {
            var e = this;
            e._textureCnt = t;
            var n = e.textureNames,
              r = e.texturePaths;
            n.length = 0, r.length = 0;
            for (var i = 0; i < t; ++i) n.push("main" + (0 == i ? "" : i + 1) + ".png"), r.push(e._resDir + "/main" + (0 == i ? "" : i + 1) + ".png")
          },
          enumerable: !1,
          configurable: !0
        }), t
      }();
      n.SpineResCfg = r, e(r.prototype, "mo.CC.SpineResCfg");
      var i = function() {
        function e() {
          this._resCfgMap = {}, this._defaultType = "skel"
        }
        return e.prototype.setTextureCnt = function(t, e) {
          this._getResCfg(t).textureCnt = e
        }, e.prototype.setType = function(t, e) {
          this._getResCfg(t).type = e
        }, e.prototype.setDefaultType = function(t) {
          this._defaultType = t
        }, e.prototype.loadSkeletonData = function(e, n, r, i) {
          var o = this._getResCfg(n);
          t.R.loadTo(e, o.skelPath, (function() {
            var e = t.R.get(o.skelPath);
            r.call(i, null, n, e)
          }))
        }, e.prototype._getResCfg = function(t) {
          var e = this._resCfgMap;
          return e[t] ? e[t] : e[t] = new r(t, this._defaultType)
        }, e
      }();
      n.SpineHelper = i, e(i.prototype, "mo.CC.SpineHelper"), n.spineHelper = new i
    }(t.CC || (t.CC = {}))
  }(s || (s = {})),
  function(t) {
    ! function(r) {
      var i = function(t) {
        function e() {
          return null !== t && t.apply(this, arguments) || this
        }
        return n(e, t), e.prototype.getMaskImg = function(t) {
          var e = "l" == t || "r" == t ? this.lrMaskWidth : this.tbMaskHeight;
          return this._maskImgGetter ? this._maskImgGetter.call(null, t, e) : null
        }, e.prototype.setMaskImgGetter = function(t) {
          this._maskImgGetter = t
        }, e.prototype.getMaskSize = function(t) {
          var e = this.lrMaskWidth,
            n = this.lrMaskHeight;
          return "t" != t && "b" != t || (e = this.tbMaskWidth, n = this.tbMaskHeight), {
            width: e,
            height: n
          }
        }, e.prototype.ctor_b = function() {
          t.prototype.ctor_b.call(this), this.designWidth = 640, this.designHeight = 1030, this.maxLength = 1280, this.lrMaskWidth = 0, this.lrMaskHeight = 0, this.tbMaskWidth = 0, this.tbMaskHeight = 0, this.width = 640, this.height = 1030, this.scaleX = 1, this.scaleY = 1, this.winFrameWidth = 640, this.winFrameHeight = 1030
        }, e.prototype.reset = function(t, e) {
          var n = this,
            r = n.designWidth,
            i = n.designHeight,
            o = i < r,
            a = o ? t : e,
            s = o ? e : t,
            l = o ? i : r,
            u = o ? r : i,
            p = n.maxLength,
            c = a * l / s,
            h = a,
            f = s;
          n.winWidth = t, n.winHeight = e, n.frameMode = null, c < u ? (f = a * l / u, n.frameMode = o ? "tb" : "lr") : c > p && (h = s * p / l, n.frameMode = o ? "lr" : "tb");
          var d = l,
            g = d * h / f,
            _ = h / g,
            y = f / d,
            v = Math.max(0, a - h),
            m = Math.max(0, s - f);
          o ? (this.height = d, this.width = g, this.scaleX = _, this.scaleY = y, this.winFrameWidth = h, this.winFrameHeight = f, this.lrMaskWidth = v, this.lrMaskHeight = e, this.tbMaskWidth = t, this.tbMaskHeight = m) : (this.width = d, this.height = g, this.scaleX = y, this.scaleY = _, this.winFrameWidth = f, this.winFrameHeight = h, this.lrMaskWidth = m, this.lrMaskHeight = e, this.tbMaskWidth = t, this.tbMaskHeight = v)
        }, e
      }(t.Class);
      r.ScaleMode = i, e(i.prototype, "mo.CC.ScaleMode"), r.setScaleMode = function(t) {
        r.$$scaleMode = t
      };
      var o = function(e) {
        function i() {
          var n = this;
          return (n = e.apply(this, arguments) || this)._moduleName2UiIds = {}, n._list2Rm = [], n.trayMatcher = new t.StrMatcher, n
        }
        return n(i, e), Object.defineProperty(i.prototype, "uiStage", {
          get: function() {
            return this._uiStage
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(i.prototype, "infoScene", {
          get: function() {
            return this._infoScene
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(i.prototype, "curModule", {
          get: function() {
            return this._itemMap[this._stack[this._stack.length - 1]]
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(i.prototype, "curScene", {
          get: function() {
            var t = this.curModule,
              e = t && t.node;
            return e && e.getComponent("UIScene")
          },
          enumerable: !1,
          configurable: !0
        }), i.prototype.ctor_b = function() {
          e.prototype.ctor_b.call(this), this._traysOfContentScene = ["background", "display", "menu", "dlg"], this._traysOfInfoScene = ["msg", "guide", "top"], this._cfgMap = {}, this._itemMap = {}, this._stack = [], this._aniMap = {}, this._cmdList = [], this._moduleName2UiIds = {}, this._maskMap = {}
        }, i.prototype.checkScene = function(t) {
          return t && !!t.match(/Scene$/)
        }, i.prototype.bindUiId = function(t, e) {
          var n = this.getModuleName(t);
          if (n) {
            var r = this._moduleName2UiIds,
              i = r[n] = r[n] || [];
            i.indexOf(e) < 0 && i.push(e)
          }
        }, i.prototype.unbindUiId = function(t) {
          var e = this._moduleName2UiIds;
          for (var n in e) {
            var r = e[n],
              i = r ? r.indexOf(t) : -1,
              o = i >= 0;
            if (o && r.splice(i, 1), r && r.length || delete e[n], o) return n
          }
          return null
        }, i.prototype.unloadResByUiId = function(e) {
          if (e) {
            t.R.unloadModule(e);
            var n = this.unbindUiId(e),
              r = this._moduleName2UiIds,
              i = n && r[n];
            !n || i && i.length || t.R.unloadModule(n)
          }
        }, i.prototype.$rmUiId = function(t) {
          if (t) {
            this.unloadResByUiId(t);
            var e = this._itemMap,
              n = this._stack;
            if (e[t]) {
              delete e[t];
              for (var r = n.length - 1; r >= 0; r--) n[r] == t && n.splice(r, 1)
            } else 0 != t.indexOf("SCENE:") && this.emit("ON_RM_UIID_IN_TRAY", t)
          }
        }, i.prototype.register = function(t, e) {
          this._cfgMap[this.getModuleName(t)] = e
        }, i.prototype.getModuleCfg = function(t) {
          return this._cfgMap[this.getModuleName(t)]
        }, i.prototype.getModuleName = function(e) {
          return e ? (e.match(/Scene$/) ? e.replace(/^G./, "") : e = t.PATH.basename(e, t.PATH.extname(e)), e) : e
        }, i.prototype.registerAni = function(t, e) {
          this._aniMap[t] = e
        }, i.prototype.pre = function(e, n, r, i, o, a) {
          var s = r.jhDisabled ? null : t.JH.getCtrl(n.jhType) || t.JH.getCtrl(this.defaultJhType) || t.JH.getCtrl("default_timeoutDisabled"),
            l = s && s.show();
          t.CHAIN.then((function(t, e) {
            o ? o(e) : e()
          })).then((function(r, o) {
            if (t.OBJ.isEmpty(n)) return o();
            t.CHAIN.parallel((function(t, r) {
              if (n.onPre) {
                var o = {
                  uiId: e
                };
                return n.onPre(i, r, o)
              }
              r()
            })).parallel((function(r, i) {
              var o = n.resList;
              if (!o || !o.length) return i();
              var a = !1,
                s = function() {
                  a || (a = !0, i())
                };
              t.setTimeout((function() {
                s()
              }), t.PROJ.resTimeout4UIModule), t.R.loadTo(e, o, s)
            })).end(o)
          })).end((function(t) {
            s && s.close(l), a(t)
          }))
        }, i.prototype.createNode = function(t, e, n) {
          var r = new c.Node(t);
          if (r.layer = c.Layers.Enum.UI_2D, r.hideFlags = c.CCObject.Flags.DontSave, n) {
            var i = c.UITransform;
            (r.getComponent(i) || r.addComponent(i)).setContentSize(n)
          }
          return e && e.addChild(r), r
        }, i.prototype._initTrays = function(t, e, n, i) {
          for (var o = {}, a = 0; a < n.length; a++) {
            var s = n[a],
              l = "tray_" + s,
              u = t.getChildByName(l) || this.createNode(l, t, i),
              p = u.getComponent(r.Tray) || u.addComponent(r.Tray);
            p.trayName = s, p.singleMode = "display" == s, p.scene = e, o[s] = p
          }
          return o
        }, i.prototype.buildMasks = function() {
          var e = this._frameStage;
          if (e && t.OBJ.isEmpty(this._maskMap))
            for (var n = ["l", "r", "t", "b"], r = 0, i = n.length; r < i; r++) {
              var o = n[r],
                a = "mask_" + o,
                s = this.createNode(a, e, c.math.size(0, 0)),
                l = s.addComponent(c.Sprite);
              s.addComponent(c.Widget), s.addComponent("ClickListener"), l.sizeMode = c.Sprite.SizeMode.CUSTOM, this._maskMap[o] = s, this._refreshMask(s, o), this.onAfterCreateMask && this.onAfterCreateMask(s)
            }
        }, i.prototype._refreshMask = function(e, n) {
          var i = this,
            o = r.$$scaleMode,
            a = null;
          o && (a = o.getMaskImg(n)), i._resetMaskSize(e, n, null), a && t.R.loadTo("global", a, (function() {
            var r = t.R.get(a, "sf");
            i._resetMaskSize(e, n, r)
          }))
        }, i.prototype._resetMaskSize = function(t, e, n) {
          var i = t.getComponent(c.UITransform),
            o = t.getComponent(c.Sprite),
            a = r.$$scaleMode,
            s = t.getComponent(c.Widget),
            l = 0,
            u = 0;
          if (a) {
            var p = a.getMaskSize(e);
            n ? (n.width, l = n.width, u = n.height) : (l = p.width, u = p.height)
          }
          i.setContentSize(l, u), "l" == e ? (s.isAlignLeft = !0, s.left = -1 * l) : "r" == e ? (s.isAlignRight = !0, s.right = -1 * l) : "t" == e ? (s.isAlignTop = !0, s.top = -1 * u) : "b" == e && (s.isAlignBottom = !0, s.bottom = -1 * u), o.spriteFrame = n
        }, i.prototype.initUIStage = function() {
          if (t.EDITOR || !this._uiStage) {
            var e = c.director.getScene();
            if (!e) throw "can not find scene!";
            var n = e.getChildByName("Canvas"),
              i = this.stageName || "uiStage",
              o = this.stageSiblingIndex;
            if (!n) throw "can not find Canvas";
            var a = c.UITransform,
              s = n.getComponent(a),
              l = s ? s.contentSize : c.math.size(640, 1336),
              u = n.getChildByName("root");
            u || (u = this.createNode("root", n, l));
            var p = u.getChildByName(i) || this.createNode(i, u, l),
              h = u.getChildByName("frameStage") || this.createNode("frameStage", u, l);
            r.touch.init(p), p.setSiblingIndex(o || 0), this._uiStage = p, this._frameStage = h, p.hideFlags = h.hideFlags = c.CCObject.Flags.DontSave;
            var f = p.getChildByName("contentSceneShell");
            f || (f = this.createNode("contentSceneShell", p, l)), this._contentSceneShell = f;
            var d = p.getChildByName("infoScene");
            d || (d = this._createUIScene(null, l), p.addChild(d)), this._infoScene = d.getComponent(r.UIScene), this.buildMasks(), this.resetSize()
          }
        }, i.prototype.resetSize = function(e) {
          var n = c.director.getScene(),
            i = n && n.getChildByName("Canvas"),
            o = i && i.getChildByName("root"),
            a = this.stageName || "uiStage",
            s = o && o.getChildByName(a),
            l = o && o.getChildByName("frameStage");
          if (s && l) {
            var u = s.getChildByName("contentSceneShell"),
              p = c.UITransform,
              h = i.getComponent(p),
              f = h ? h.contentSize : c.math.size(640, 1336),
              d = o.getComponent(p),
              g = l.getComponent(p),
              _ = f.width,
              y = f.height,
              v = r.$$scaleMode;
            v && v.reset(_, y);
            var m = v ? v.winFrameWidth : f.width,
              C = v ? v.winFrameHeight : f.height,
              b = v ? v.width : f.width,
              I = v ? v.height : f.height,
              M = [s, u],
              O = [];
            d.setContentSize(f), s.setScale(v ? v.scaleX : 1, v ? v.scaleY : 1), this.curScene && O.push(this.curScene), O.push(this._infoScene);
            for (var S = 0, x = O.length; S < x; S++) {
              var P = O[S];
              M.push(P.node), P.eachTray((function(t) {
                M.push(t.node);
                for (var e = t.node.children, n = 0, i = e.length; n < i; n++) {
                  var o = e[n];
                  o.getComponent(r.Wgt) && M.push(o)
                }
                return !1
              }))
            }
            for (var R = 0, T = M.length; R < T; R++) {
              var E = M[R].getComponent(p);
              E && E.setContentSize(b, I)
            }
            g.setContentSize(m, C);
            var w = this._maskMap;
            for (var D in w) {
              var N = w[D];
              this._refreshMask(N, D)
            }
            e && t.TREE.walk(s, (function(t) {
              var e = t.getComponent(c.Widget);
              return e && e.setDirty(), !1
            }))
          }
        }, i.prototype._createUIScene = function(t, e) {
          var n = !!t,
            r = n ? "contentScene" : "infoScene",
            i = this.createNode(r, null, e),
            o = n ? this._traysOfContentScene : this._traysOfInfoScene,
            a = i.addComponent("UIScene"),
            s = this._initTrays(i, a, o, e);
          return a.$proxyClassByCode = t, a._trayMap = s, a._trayNames = [].concat(o), i
        }, i.prototype._checkCmd = function() {
          var t = this,
            e = this._cmdList;
          if (e.length && !this._checking) {
            var n = e.shift();
            if (!n) return this._checkCmd();
            var i = function(e) {
              t._checking = !1, e && r.error(e), t._checkCmd()
            };
            n.toShow ? this._doCmd_show(n, i) : this._doCmd_close(n, i)
          }
        }, i.prototype._rmList = function() {
          var t = this._itemMap,
            e = this._stack,
            n = this._list2Rm,
            r = [].concat(n);
          n.length = 0;
          for (var i = 0, o = r.length; i < o; i++) {
            var a = r[i],
              s = t[a];
            if (s) {
              var l = s.node;
              l.parent && (l.parent.removeChild(l), s.onClose && s.onClose()), s.cfg.cacheable || e.indexOf(a) < 0 && (delete t[a], this._destroyScene(l))
            }
          }
        }, i.prototype._destroyScene = function(t) {
          var e = t.getComponent(r.UIScene);
          e && e.eachTray((function(t) {
            return t.clear(), !1
          })), t.destroy()
        }, i.prototype._doCmd_show = function(e, n) {
          var i = this,
            o = this;
          this.initUIStage();
          var a = this._itemMap,
            s = this._stack,
            l = this._list2Rm,
            u = e.name,
            p = e.opt || {},
            h = p.newIfExists ? null : this.findUiId(u),
            f = this.curModule,
            d = "SCENE:" + t.STR.genUk(u),
            g = function(a, s) {
              e.jhCtrl && e.jhId && e.jhCtrl.close(e.jhId), a && (i.unloadResByUiId(d), t.R.moduleName = o.curModule && o.curModule.name);
              var l = p.cb;
              l ? l(a, s) : a && r.error(a), n()
            };
          if (t.R.moduleName = u, h) {
            var _ = s.indexOf(h);
            _ < 0 && (_ = s.length, s.push(h));
            var y = a[h],
              v = y.node,
              m = s.splice(_ + 1, s.length);
            return p.clearBefore && (m = s.splice(0, _).concat(m)), l.push.apply(l, m), y.onUIReUse && y.onUIReUse(), y.onUIReUse = p.onUIReUse, v.parent || this._contentSceneShell.addChild(v), o._rmList(), g()
          }
          r.uiMgr.bindUiId(u, d);
          var C = this._cfgMap[u] || {};
          this.pre(d, C, p, p.data, null, (function(n) {
            if (n) return g(n);
            if (p.onCheckPre && !p.onCheckPre()) return g("onCheckPre failed");
            var h = {
                name: u,
                uiId: d,
                cfg: C,
                onClose: p.onClose,
                onUIReUse: p.onUIReUse
              },
              _ = i._contentSceneShell;
            if (!r.valid(_)) return g("contentSceneShell is invalid!");
            var y = _.getComponent(c.UITransform),
              v = i._createUIScene(e.name, y.contentSize),
              m = v.getComponent(r.UIScene),
              b = f && f.uiId;
            if (h.node = v, t.EDITOR && (t.OBJ.empty(a), s.length = 0), m.node.$uiId = d, a[d] = h, s.push(d), p.clearBefore) {
              var I = s.splice(0, s.length - 1);
              l.push.apply(l, I)
            } else if (b && (l.indexOf(b) < 0 && l.push(b), p.toReplace)) {
              var M = s.indexOf(b);
              M >= 0 && s.splice(M, 1)
            }
            o.emit("ON_BEFORE_CHG", u, d), m.setData(p.data), i._contentSceneShell.addChild(v);
            var O = m.proxy;
            O && t.__doPhase(O, "_onShow"), o._rmList(), i._playAni(p.aniType || C.aniType4Show, (function() {
              O && t.__doPhase(O, "_onShowAni"), o.emit("ON_CHG", u, d), g(null, {
                uiId: d,
                node: v
              })
            }))
          }))
        }, i.prototype._doCmd_close = function(e, n) {
          var i = this._stack,
            o = this._itemMap,
            a = e.uiId,
            s = e.opt || {},
            l = function(t, e) {
              var i = s.cb;
              i ? i(t, e) : t && r.error(t), n()
            },
            u = i.lastIndexOf(a),
            p = o[a];
          if (u < 0 || !p) return l();
          if (i.length <= 1) return n();
          for (var c = null, h = i.length - 1; h >= 0; h--) {
            var f = i[h];
            if (f != a) {
              c = f;
              break
            }
          }
          var d = c && c != i[i.length - 1];
          i.splice(u, 1);
          var g = i.indexOf(a) < 0 && !p.cfg.cacheable;
          g && delete o[a], t.R.moduleName = this.curModule && this.curModule.name;
          var _ = p.node;
          if (_.parent) {
            _.parent.removeChild(_);
            var y = _.getComponent(r.UIScene);
            y && y.proxy && t.__doPhase(y.proxy, "_onClose"), p.onClose && p.onClose()
          }
          if (g && this._destroyScene(_), d) {
            var v = o[c];
            this.emit("ON_BEFORE_CHG", v.name, c), this._contentSceneShell.addChild(v.node), this.emit("ON_CHG", v.name, c)
          }
          l()
        }, i.prototype._playAni = function(t, e) {
          e()
        }, i.prototype.findUiId = function(e) {
          if (t.EDITOR) return null;
          e = this.getModuleName(e);
          var n = this._itemMap,
            r = [],
            i = this._stack;
          for (var o in n)
            if (n[o].name == e) {
              if (i.indexOf(o) >= 0) return o;
              r.push(o)
            } if (!r.length) return null;
          if (1 == r.length) return r[0];
          for (var a = i.length - 1; a >= 0; a--) {
            var s = i[a];
            if (r.indexOf(s) >= 0) return s
          }
          return null
        }, i.prototype._getTrayByUiId = function(t) {
          var e = this._uiStage.getChildByName("infoScene").getComponent(r.UIScene).getTrayByUiId(t);
          if (e) return e;
          for (var n = this._stack, i = 0; i < n.length; i++) {
            var o = n[i],
              a = this._itemMap[o].node.getComponent(r.UIScene).getTrayByUiId(t);
            if (a) return a
          }
          return null
        }, i.prototype.show = function(e, n) {
          n = n || {};
          var i = this.getModuleName(e),
            o = this.curModule,
            a = n.cb,
            s = function(t, e) {
              a ? a(t, e) : t && r.error(t)
            };
          if (e.match(/Scene$/)) {
            var l = 0 == i.indexOf("mo.") ? i : "G." + i,
              u = t.OBJ.getValue(globalThis, l);
            if ("function" != typeof u || !u.prototype.constructor) return s("Can not find UIScene [" + l + "]!");
            this._cmdList.push({
              name: i,
              opt: n,
              toShow: !0
            }), this._checkCmd()
          } else {
            if (!o) return s("Please set a scene module first!");
            var p = null,
              h = n.tray;
            if (h instanceof c.Node) p = h.getComponent(r.Tray) || h.addComponent(r.Tray);
            else {
              var f = h || this.getTrayName(e),
                d = null;
              this._traysOfInfoScene.indexOf(f) >= 0 ? d = this.infoScene : (this._traysOfContentScene.indexOf(f) < 0 && (f = "display"), this._contentSceneShell, d = this.curScene), p = d.getTray(f)
            }
            p && p.show(e, n)
          }
        }, i.prototype.close = function(e, n) {
          if (e) {
            var r = this,
              i = (n = n || {}).cb,
              o = [];
            if (e.indexOf("|") < 0)
              if (e.match(/Scene$/)) {
                var a = r.findUiId(e);
                a && o.push(a)
              } else {
                var s = r.infoScene.findUiId(e);
                s || (s = r.curScene.findUiId(e)), s && o.push(s)
              }
            else o.push(e);
            t.CHAIN.begin(o).limit(1, (function(e, i, o) {
              r._close(e, t.OBJ.merge({}, n, {
                cb: o
              }))
            })).end(i)
          }
        }, i.prototype._close = function(t, e) {
          var n = (e = e || {}).cb,
            i = function(t, e) {
              n ? n(t) : t && r.error(t)
            };
          if (!t) return i("uiId can not be empty!");
          if (0 != t.indexOf("SCENE:")) {
            var o = this._getTrayByUiId(t);
            return o ? o.close(t) : (r.warn("Can not found tray for [" + t + "]!"), i())
          }
          if (this._stack.lastIndexOf(t) < 0) return r.warn("Scene [" + t + "] does not exist!"), i();
          this._cmdList.push({
            uiId: t,
            opt: e
          }), this._checkCmd()
        }, i.prototype.pop = function(t) {
          t = t || {};
          var e = this._stack,
            n = e.length,
            r = t.subFirst;
          if (!(n < 1 || !r && 1 == n)) {
            var i = r && this.curScene.getTray("display");
            !i || i.count <= 1 ? n > 1 && this.close(e[n - 1], t) : i.pop(t)
          }
        }, i.prototype.clear = function() {
          for (var t = this._stack.concat([]), e = 0; e < t.length; e++) {
            var n = t[e];
            this.close(n)
          }
        }, i.prototype.destroyStage = function() {
          var t = c.director.getScene();
          if (t) {
            var e = t.getChildByName("Canvas");
            if (e) {
              var n = e.getChildByName("uiStage");
              n && n.destroy()
            }
          }
        }, i.prototype.getTrayName = function(t) {
          var e = this.getModuleName(t),
            n = this._cfgMap[e];
          return n && n.trayName ? n.trayName : this.trayMatcher.getType(e) || (e.match(/^Dlg-/) || e.match(/^Dlg_/) || e.match(/Dlg$/) ? "dlg" : e.match(/^Msg-/) || e.match(/^Msg_/) || e.match(/Msg$/) ? "msg" : e.match(/^Menu-/) || e.match(/^Menu_/) || e.match(/Menu$/) ? "menu" : e.match(/^Guide-/) || e.match(/^Guide_/) || e.match(/Guide$/) ? "guide" : "display")
        }, i
      }(t.Emitter);
      r.UIMgr = o, e(o.prototype, "mo.CC.UIMgr"), r.uiMgr = new o, c.view.setResizeCallback((function() {
        t.EDITOR || t.nextTick((function() {
          r.uiMgr.resetSize(!0)
        }))
      }))
    }(t.CC || (t.CC = {}))
  }(s || (s = {})),
  function(t) {
    var r, i;
    r = t.CC || (t.CC = {}), i = function(e) {
      function r() {
        var n = this;
        return (n = e.apply(this, arguments) || this)._refreshCtrl = new t.RefreshCtrl, n._args = [], n
      }
      return n(r, e), Object.defineProperty(r.prototype, "autoRefresh", {
        get: function() {
          return this._refreshCtrl.autoRefresh
        },
        set: function(t) {
          this._refreshCtrl.autoRefresh = t
        },
        enumerable: !1,
        configurable: !0
      }), r.prototype.batch = function(t) {
        this._refreshCtrl.batch(t)
      }, r.prototype.refresh = function() {
        this._refreshCtrl.refresh()
      }, r.prototype._refreshInner = function() {
        this._refreshCtrl.refreshInner()
      }, Object.defineProperty(r.prototype, "args", {
        get: function() {
          return this._args
        },
        set: function(t) {
          this._args = t || [], this._refreshInner()
        },
        enumerable: !1,
        configurable: !0
      }), r.prototype.onLoad = function() {
        e.prototype.onLoad.call(this);
        var t = this._refreshCtrl;
        t.owner = this, t.onBefore = this._onBeforeRefresh, t.onRefresh = this._onRefresh, t.onAfter = this._onAfterRefresh, this._lineCap = 1, this.node.on(c.Node.EventType.SIZE_CHANGED, this._refreshInner, this), this.node.on(c.UITransform.EventType.ANCHOR_CHANGED, this._refreshInner, this), this._refreshInner()
      }, r.prototype._onBeforeRefresh = function(t) {
        if (this.clear(), !this._fillColor.a) return !0;
        var e = this.node._uiProps.uiTransformComp,
          n = e.width,
          r = e.height;
        if (!n || !r) return !0;
        var i = e.anchorX * n,
          o = e.anchorY * r;
        return t.w = n, t.h = r, t.apox = i, t.apoy = o, !1
      }, r.prototype._onRefresh = function(e) {
        for (var n = this._args, r = 0; r < n.length; r++) {
          var i = n[r];
          t.CC.shapeMgr.draw(this, i.type, t.OBJ.merge({}, e, i.opt))
        }
      }, r.prototype._onAfterRefresh = function(t) {
        this._lineWidth && this.stroke(), this.fill()
      }, r
    }(c.Graphics), r.Shape = i, e(i.prototype, "mo.CC.Shape")
  }(s || (s = {})),
  function(t) {
    ! function(r) {
      var i = c._decorator,
        o = i.executeInEditMode,
        a = i.property,
        s = !1;
      r._refreshView = function() {
        s || (s = !0, t.setTimeout((function() {
          s = !1, c.director.tick(16)
        }), 1))
      };
      var l = function(e) {
        function i() {
          var t = this;
          return (t = e.apply(this, arguments) || this)._source = "", t.sfCloneMode = !1, t
        }
        return n(i, e), Object.defineProperty(i.prototype, "emitter", {
          get: function() {
            return this._emitter || (this._emitter = new t.Emitter), this._emitter
          },
          enumerable: !1,
          configurable: !0
        }), i.prototype._setSource = function(t, e) {
          return r.helper.setSpriteSource(this, t, e)
        }, Object.defineProperty(i.prototype, "source", {
          get: function() {
            return this._source
          },
          set: function(t) {
            this._setSource(t)
          },
          enumerable: !1,
          configurable: !0
        }), i.prototype.onLoad = function() {
          e.prototype.onLoad.call(this), this._source && this._setSource(this._source, !0)
        }, i
      }(c.Sprite);
      __decorate([a], l.prototype, "_source", void 0), __decorate([a({
        visible: !0
      })], l.prototype, "source", null), __decorate([a({
        visible: !0
      })], l.prototype, "sfCloneMode", void 0), l = __decorate([o], l), r.Sprite = l, e(l.prototype, "mo.CC.Sprite");
      for (var u = ["spriteFrame", "spriteAtlas"], p = 0; p < u.length; p++) t.DECORATOR.redecorateClassProp(l, u[p], [a({
        visible: !1,
        override: !0
      })]);
      c.Sprite._sealed = !1
    }(t.CC || (t.CC = {}))
  }(s || (s = {})),
  function(t) {
    ! function(r) {
      var i = c._decorator.property,
        o = function(e) {
          function i() {
            var t = this;
            return (t = e.apply(this, arguments) || this)._string = "", t._verticalAlign = 2, t._tmpResList2Load = [], t._needToRefresh = !1, t._refreshPhase = 0, t
          }
          return n(i, e), i.prototype.onLoad = function() {
            e.prototype.onLoad.call(this), this._styleReady = !0, this._updateRichText()
          }, i.prototype._refreshByStyle = function() {
            this._dirty && this._updateRichText()
          }, i.prototype._updateRichText = function() {
            if (this._dirty = !0, this._styleReady && this.enabledInHierarchy) {
              this._dirty = !1;
              var e = {},
                n = this.color,
                r = this.outlineWidth,
                i = this.outlineColor;
              n && (e.color = n.toHEX()), null != r && (e.outlineWidth = r), i && (e.outlineColor = i.toHEX());
              var o = s.parse(this._string, e);
              if (!this._needsUpdateTextLayout(o)) return this._textArray = o.slice(), void this._updateLabelSegmentTextAttributes();
              this._textArray = o.slice();
              var a = this._tmpResList2Load;
              a.length = 0, this._needToRefresh = !1, this._refreshPhase = 0, this._updateDisplay();
              var l = a.length ? [].concat(a) : null;
              if (a.length = 0, l) {
                var u = t.CC.helper.getResModule(this.node);
                t.R.loadTo(u, l, this._onResLoaded, this)
              }
            }
          }, i.prototype._onResLoaded = function() {
            this._needToRefresh && (this._refreshPhase = 1, this._updateDisplay())
          }, i.prototype._updateDisplay = function() {
            var t = this.node;
            if (r.valid(t) && this.enabledInHierarchy) {
              this._resetState();
              for (var e, n = !1, i = 0; i < this._textArray.length; ++i) {
                var o = this._textArray[i],
                  a = o.text;
                if (void 0 !== a) {
                  if ("" === a) {
                    if (o.style && o.style.isNewLine) {
                      this._updateLineInfo();
                      continue
                    }
                    if (o.style && o.style.isImage) {
                      this._addRichTextImageElement(o);
                      continue
                    }
                  }
                  for (var s = (a = this.splitLongStringApproximatelyIn2048(a, i).join("\n")).split("\n"), l = 0; l < s.length; ++l) {
                    var u = s[l];
                    if ("" !== u)
                      if (n = !1, this._maxWidth > 0) {
                        var p = this._measureText(i, u);
                        this._updateRichTextWithMaxWidth(u, p, i), s.length > 1 && l < s.length - 1 && this._updateLineInfo()
                      } else e = this._addLabelSegment(u, i), this._lineOffsetX += e.node._uiProps.uiTransformComp.width, this._lineOffsetX > this._labelWidth && (this._labelWidth = this._lineOffsetX), s.length > 1 && l < s.length - 1 && this._updateLineInfo();
                    else {
                      if (this._isLastComponentCR(a) && l === s.length - 1) continue;
                      this._updateLineInfo(), n = !0
                    }
                  }
                }
              }
              n || this._linesWidth.push(this._lineOffsetX), this._maxWidth > 0 && (this._labelWidth = this._maxWidth), this._labelHeight = (this._lineCount + .26) * this._lineHeight, this.node._uiProps.uiTransformComp.setContentSize(this._labelWidth, this._labelHeight), this._updateRichTextPosition(), this._layoutDirty = !1
            }
          }, i.prototype._addRichTextImageElement = function(e) {
            var n = e.style,
              r = n ? n.src : null,
              i = this._tmpResList2Load,
              o = this._refreshPhase;
            if (r) {
              !o && i.indexOf(r) <= 0 && i.push(r);
              var a = t.R.get(r, "sf");
              if (a) {
                var s = this._createImage(a);
                switch (s.comp, n.imageAlign) {
                  case "top":
                    s.node._uiProps.uiTransformComp.setAnchorPoint(0, 1);
                    break;
                  case "center":
                    s.node._uiProps.uiTransformComp.setAnchorPoint(0, .5);
                    break;
                  default:
                    s.node._uiProps.uiTransformComp.setAnchorPoint(0, 0)
                }
                n.imageOffset && (s.imageOffset = n.imageOffset), s.node.layer = this.node.layer, this.node.insertChild(s.node, this._labelChildrenNum++), this._segments.push(s);
                var l = a.rect.clone(),
                  u = 1,
                  p = l.width,
                  c = l.height,
                  h = n.imageWidth || 0,
                  f = n.imageHeight || 0;
                f > 0 ? (p *= u = f / c, c *= u) : (p *= u = this._lineHeight / c, c *= u), h > 0 && (p = h), this._maxWidth > 0 ? (this._lineOffsetX + p > this._maxWidth && this._updateLineInfo(), this._lineOffsetX += p) : (this._lineOffsetX += p, this._lineOffsetX > this._labelWidth && (this._labelWidth = this._lineOffsetX)), s.node._uiProps.uiTransformComp.setContentSize(p, c), s.lineCount = this._lineCount, s.clickHandler = "", s.clickParam = "";
                var d = n.event;
                d && (s.clickHandler = d.click, s.clickParam = d.param)
              } else this._needToRefresh = !0, o && console.warn("No sprite frame of name", r)
            }
          }, i.prototype._onTouchEnded = function(e) {
            for (var n = this, i = n.node, o = null; i;) {
              var a = i.name;
              if (i = i.parent, /^\$skin-/.test(a) && (o = i.getComponent(t.CC.Wgt))) break
            }
            var s = o && o.proxy,
              l = n._segments;
            if (!s) return r.warn("Can not find wgt proxy for RText [" + n.node.name + "].");
            for (var u = l.length - 1; u >= 0; u--) {
              var p = l[u],
                c = p.clickHandler;
              if (c && n._containsTouchLocation(p, e.touch.getUILocation())) {
                var h = "_onRTClick_" + c,
                  f = o.proxy[h];
                f ? f.call(s, p.clickParam, n) : r.warn("Can not find func [" + h + "] for RText in WgtProxy [" + s.__className + "]."), e.propagationStopped = !0;
                break
              }
            }
          }, i
        }(c.RichText);
      r.RText = o, e(o.prototype, "mo.CC.RText"), t.DECORATOR.redecorateClassProp(o, "imageAtlas", [i({
        visible: !1,
        override: !0
      })]);
      var a = function() {
        function e() {
          this._boolMap = {
            u: "isUnderline",
            underline: "isUnderline",
            isUnderline: "isUnderline",
            i: "isItalic",
            italic: "isItalic",
            isItalic: "isItalic",
            b: "isBold",
            bold: "isBold",
            isBold: "isBold"
          }, this._valueMap = {
            c: "color",
            color: "color",
            s: "fontSize",
            size: "fontSize",
            f: "fontFamily",
            family: "fontFamily",
            fontFamily: "fontFamily",
            ow: "outlineWidth",
            outlineWidth: "outlineWidth",
            oc: "outlineColor",
            outlineColor: "outlineColor",
            click: "click",
            align: "imageAlign",
            offset: "imageOffset",
            width: "imageWidth",
            height: "imageHeight",
            src: "src"
          }, this._transMap = {
            isUnderline: {
              name: "underline"
            },
            isItalic: {
              name: "italic"
            },
            isBold: {
              name: "bold"
            },
            color: {
              name: "color"
            },
            fontSize: {
              name: "size"
            },
            click: {
              name: "event",
              handle: function(t) {
                if (null == t) return null;
                var e = (t = t.trim()).indexOf(":");
                return e < 0 ? {
                  click: t,
                  param: ""
                } : {
                  click: t.substring(0, e).trim(),
                  param: t.substring(e + 1).trim()
                }
              }
            }
          }
        }
        return e.prototype.parse = function(e, n) {
          if (!e) return [];
          var r = [],
            i = t.TAG.parse(e, {
              newMode: !0,
              easyAttr: !0
            });
          return this._parseNodes(i, r, n), r
        }, e.prototype._trans2CCStyle = function(t) {
          var e = {};
          if (t) {
            var n = this._transMap;
            for (var r in t) {
              var i = t[r];
              if ("outlineColor" != r && "outlineWidth" != r) {
                var o = n[r];
                if (o) {
                  var a = o.handle;
                  e[o.name || r] = a ? a(i) : i
                } else e[r] = i;
                "imageOffset" == r && null != e[r] && (e[r] += "")
              } else e.outline = {
                color: t.outlineColor,
                width: t.outlineWidth
              }
            }
          }
          return e
        }, e.prototype._parseNodes = function(e, n, r) {
          if (e)
            for (var i = this, o = this._boolMap, a = this._valueMap, s = 0, l = e.length; s < l; s++) {
              var u = e[s];
              if ("string" == typeof u) n.push({
                text: u,
                style: i._trans2CCStyle(r)
              });
              else {
                var p = t.OBJ.merge({}, r),
                  c = u.tagName,
                  h = u.attr,
                  f = h.style,
                  d = u.innerText;
                if (f)
                  for (var g = f.split(","), _ = 0, y = g.length; _ < y; _++) {
                    var v = g[_].trim();
                    t.OBJ.merge(p, t.DD.styleMgr.getStyle("RText", v))
                  }
                for (var m in h)
                  if ("style" != m) {
                    var C = h[m],
                      b = o[m],
                      I = a[m];
                    b ? p[b] = !!C : I && (p[I] = C)
                  } if ("img" == c) {
                  var M = i._trans2CCStyle(p);
                  M.isImage = !0, n.push({
                    style: M,
                    text: ""
                  })
                } else if ("br" == c || d) {
                  var O = i._trans2CCStyle(p),
                    S = {
                      style: O,
                      text: ""
                    };
                  "br" == c ? O.isNewLine = !0 : S.text = d, n.push(S)
                } else i._parseNodes(u.children, n, p)
              }
            }
        }, e
      }();
      r.RTextParser = a, e(a.prototype, "mo.CC.RTextParser");
      var s = new a
    }(t.CC || (t.CC = {}))
  }(s || (s = {})),
  function(t) {
    var r, i;
    r = t.CC || (t.CC = {}), i = function(e) {
      function i() {
        var t = this;
        return (t = e.apply(this, arguments) || this).singleMode = !1, t._stack = [], t._itemMap = {}, t
      }
      return n(i, e), Object.defineProperty(i.prototype, "count", {
        get: function() {
          return this._stack.length
        },
        enumerable: !1,
        configurable: !0
      }), i.prototype.onLoad = function() {
        this.node.$hasTray = !0
      }, i.prototype.start = function() {
        r.uiMgr.on("ON_RM_UIID_IN_TRAY", this._onRmUiId, this)
      }, i.prototype.onDestroy = function() {
        r.uiMgr.off("ON_RM_UIID_IN_TRAY", this._onRmUiId, this)
      }, i.prototype._onRmUiId = function(t) {
        var e = this._itemMap,
          n = this._stack;
        if (e[t]) {
          delete e[t];
          for (var r = n.length - 1; r >= 0; r--) n[r] == t && n.splice(r, 1)
        }
      }, i.prototype.isIn = function(t) {
        return !!this._itemMap[t]
      }, i.prototype.clear = function() {
        for (var t = this._stack, e = t.length - 1; e >= 0; e--) {
          var n = t[e];
          this._rmOld(n, !0)
        }
      }, i.prototype._findItem = function(t) {
        for (var e = this._itemMap, n = this._stack, r = n.length - 1; r >= 0; r--) {
          var i = e[n[r]];
          if (i && i.name == t) return i
        }
        return null
      }, i.prototype._rmOld = function(e, n) {
        if (e) {
          var i = this._stack,
            o = this._itemMap,
            a = o[e];
          if (a) {
            if (n) {
              var s = i.lastIndexOf(e);
              s >= 0 && i.splice(s, 1)
            }
            var l = a.node;
            if (l && l.parent) {
              l.parent.removeChild(l);
              var u = l.getComponent(r.Wgt);
              u && u.proxy && t.__doPhase(u.proxy, "_onClose"), a.onClose && a.onClose()
            }
            i.indexOf(e) < 0 && (delete o[e], l && l.destroy())
          }
        }
      }, i.prototype._rmOldList = function(t, e) {
        if (t && t.length)
          for (var n = 0, r = t.length; n < r; n++) {
            var i = t[n];
            this._rmOld(i, e)
          }
      }, i.prototype.show = function(e, n) {
        var i = this,
          o = this;
        n = n || {}, 0 != e.indexOf("wgts/") && (e = "wgts/" + e);
        var a = r.uiMgr.getModuleName(e),
          s = n.cb,
          l = n.rmOldBeforeAdd,
          u = n.clearBefore,
          p = n.toReplace,
          h = this.singleMode,
          f = this._stack,
          d = f[f.length - 1],
          g = r.uiMgr.getModuleCfg(a) || {},
          _ = this.node,
          y = n.data || {},
          v = n.newIfExists ? null : this._findItem(a),
          m = t.STR.genUk(a),
          C = function(t, e) {
            t ? r.uiMgr.unloadResByUiId(m) : r.uiMgr.emit("ON_UI_SHOW", a, e.node, e.wgt), s ? s(t, e) : t && r.error(t)
          };
        if (v) {
          v.onUIReUse && v.onUIReUse(), v.onUIReUse = n.onUIReUse;
          var b = v.uiId,
            I = f.indexOf(b),
            M = v.node,
            O = M.getComponent(r.Wgt),
            S = h ? f.splice(I + 1, f.length) : [];
          h && u && (S = f.splice(0, I).concat(S)), O.setData(y);
          var x = M.parent;
          return x != _ && (x && x.removeChild(M), _.addChild(M)), this._rmOldList(S, !1), C(null, {
            node: M,
            uiId: v.uiId,
            wgt: O
          })
        }
        r.uiMgr.bindUiId(a, m);
        var P = null;
        r.uiMgr.pre(m, g, n, y, (function(n) {
          var r = e + ".prefab";
          t.R.loadTo(m, r, (function() {
            if (!(P = t.R.get(r))) return n("can not find prefab: " + r);
            n()
          }))
        }), (function(t) {
          if (t) return C(t);
          if (n.onCheckPre && !n.onCheckPre()) return C("onCheckPre failed");
          var s = [],
            g = !1;
          if (h && u ? s = f.splice(0, f.length) : d && (p || h) && (s.push(d), g = p), l && o._rmOldList(s, g), !r.valid(_)) return C("container is invalid!");
          var v = _.getComponent(c.UITransform),
            b = r.uiMgr.createNode("module_" + a, null, v && v.contentSize);
          b.$uiId = m, b.$moduleName = a;
          var I = b.addComponent("Wgt"),
            M = c.CCObject.Flags;
          b.hideFlags = M.DontSave, I.proxyClass = r.PWgt.getPWgtClass(e), I._prefab = P, I.$uiId = m, I.$moduleName = a;
          var O = {
            name: a,
            uiId: m,
            node: b,
            onClose: n.onClose,
            onUIReUse: n.onUIReUse
          };
          i._itemMap[m] = O, f.push(m), r.uiMgr.emit("ON_BEFORE_CHG", a, m), I._tray = i, I.setData(y), I.$needToCallOnShow = !0, _.addChild(b), l || o._rmOldList(s, g), r.uiMgr.emit("ON_CHG", a, m), C(null, {
            node: b,
            uiId: m,
            wgt: I
          })
        }))
      }, i.prototype.close = function(t, e) {
        var n = (e = e || {}).cb,
          i = function(t, e) {
            n ? n(t) : t && r.error(t)
          };
        if (!t || t.length <= 0) return i("uiId can not be empty!");
        var o = this._stack,
          a = o.indexOf(t);
        if (this.singleMode && e.popMode && a == o.length - 1) return this.pop(e);
        this._rmOld(t, !0), i()
      }, i.prototype.pop = function(t) {
        var e = (t = t || {}).cb,
          n = function(t) {
            e ? e(t) : t && r.error(t)
          },
          i = this._stack,
          o = i.length,
          a = this.scene;
        if (this.singleMode && o <= 1 && a) return r.uiMgr.close(a.uiId, {
          cb: t.cb
        });
        var s = i[i.length - 1];
        if (!s) return n("Stack of tray [" + this.node.name + "] is empty!");
        this._rmOld(s, !0);
        var l = i[i.length - 1],
          u = this._itemMap[l];
        if (u) {
          var p = u.node,
            c = p.parent;
          c != this.node && (r.uiMgr.emit("ON_BEFORE_CHG", u.name, l), c && c.removeChild(p), this.node.addChild(p), r.uiMgr.emit("ON_CHG", u.name, l))
        }
        n()
      }, i.prototype.popOrClose = function(t, e) {
        e = e || {};
        var n = this.scene,
          i = this._stack,
          o = n && n.canPopByTray(this),
          a = i.indexOf(t) >= 0,
          s = i[i.length - 1] == t,
          l = i.length;
        return o && (!l || a && l <= 1) ? r.uiMgr.close(n.uiId, e) : this.singleMode && s ? this.pop(e) : void this.close(t, e)
      }, i.prototype.findUiId = function(e) {
        if (t.EDITOR) return null;
        e = r.uiMgr.getModuleName(e);
        var n = this._itemMap;
        for (var i in n)
          if (n[i].name == e) return i;
        return null
      }, i
    }(c.Component), i = __decorate([t.ccclass("Tray"), c._decorator.executeInEditMode], i), r.Tray = i, e(i.prototype, "mo.CC.Tray")
  }(s || (s = {})),
  function(t) {
    ! function(r) {
      var i = function(e) {
        function r() {
          var n = this;
          return (n = e.apply(this, arguments) || this)._trayNames = [], n._trayMap = {}, n.$dataCtrl = new t.Emitter, n
        }
        return n(r, e), Object.defineProperty(r.prototype, "uiId", {
          get: function() {
            return this.node.$uiId
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "data", {
          get: function() {
            return this.$dataCtrl.data
          },
          enumerable: !1,
          configurable: !0
        }), r.prototype.setData = function(t) {
          this.$dataCtrl.setData(t)
        }, r.prototype.canPopByTray = function(t) {
          return this.getTray("display") == t
        }, r.prototype.getTray = function(t) {
          return this._trayMap ? this._trayMap[t] : null
        }, r.prototype.getTrayByUiId = function(t) {
          var e = this._trayMap;
          if (!e) return null;
          for (var n in e) {
            var r = e[n];
            if (r && r.isIn(t)) return r
          }
          return null
        }, r.prototype.eachTray = function(t) {
          var e = this._trayMap,
            n = this._trayNames;
          if (e)
            for (var r = 0, i = n.length; r < i; r++) {
              var o = e[n[r]];
              if (o && t(o)) return
            }
        }, r.prototype.findUiId = function(t) {
          var e = this._trayMap;
          if (!e) return null;
          for (var n in e) {
            var r = e[n].findUiId(t);
            if (r) return r
          }
          return null
        }, r
      }(r.Comp);
      r.UIScene = i, e(i.prototype, "mo.CC.UIScene");
      var o = function(t) {
        function e() {
          return null !== t && t.apply(this, arguments) || this
        }
        return n(e, t), Object.defineProperty(e.prototype, "data", {
          get: function() {
            return this.master ? this.master.data : {}
          },
          enumerable: !1,
          configurable: !0
        }), e.prototype._onShow_b = function() {}, e.prototype._onShow_a = function() {}, e.prototype._onClose_b = function() {}, e.prototype._onClose_a = function() {}, e.prototype._onShowAni_b = function() {}, e.prototype._onShowAni_a = function() {}, e.prototype._onCloseAni_b = function() {}, e.prototype._onCloseAni_a = function() {}, e
      }(r.PComp);
      r.PUIScene = o, e(o.prototype, "mo.CC.PUIScene");
      var a = function(t) {
        function e() {
          return null !== t && t.apply(this, arguments) || this
        }
        return n(e, t), e.prototype._onShow = function() {
          var t = this.data.modules;
          if (t)
            for (var e = 0; e < t.length; e++) {
              var n = t[e];
              r.uiMgr.show(n.name, n.opt)
            }
        }, e.show = function(t) {
          r.uiMgr.clear(), r.uiMgr.show("mo.CC.PPreviewScene", {
            data: {
              modules: t
            }
          })
        }, e
      }(o);
      r.PPreviewScene = a, e(a.prototype, "mo.CC.PPreviewScene")
    }(t.CC || (t.CC = {}))
  }(s || (s = {})),
  function(t) {
    ! function(t) {
      var r = function(e) {
        function r() {
          return null !== e && e.apply(this, arguments) || this
        }
        return n(r, e), r.prototype.ctor_b = function() {
          e.prototype.ctor_b.call(this), this.touchable = new t.Touchable
        }, r.prototype._runAni = function(t) {
          var e = this.master.skin;
          e && (t ? e.setScale(.9, .9) : e.setScale(1, 1))
        }, r.prototype._onLoad_a = function() {
          e.prototype._onLoad_a.call(this);
          var t = this.touchable;
          t.on("touch-start", this._onTouchBegan, this), t.on("touch-end", this._onTouchEnded, this), t.on("touch-cancel", this._onTouchCancel, this), this.state.emitter.on("default", this._onStateChange, this)
        }, r.prototype._onStateChange = function() {
          this.data.aniDisabled || this._runAni("pressed" == this.state.get())
        }, r.prototype._onTouchBegan = function(t) {
          this.data.interactive && "disabled" != this.state.get() && this.state.set("pressed")
        }, r.prototype._doTouchFinished = function() {
          "pressed" == this.state.get() && this.state.set("default")
        }, r.prototype._onTouchEnded = function(t) {
          this._doTouchFinished(), this.data.interactive && this._onTouchEndedAction()
        }, r.prototype._onTouchEndedAction = function() {
          this._runTrigger("onTap")
        }, r.prototype._onTouchCancel = function(t) {
          this._doTouchFinished()
        }, r.prototype.dtor_b = function() {
          e.prototype.dtor_b.call(this), this.touchable.destroy()
        }, r
      }(t.PWgt);
      t.PBtn = r, e(r.prototype, "mo.CC.PBtn"), r.join(/^Btn_/)
    }(t.CC || (t.CC = {}))
  }(s || (s = {})),
  function(t) {
    ! function(t) {
      var r = function(t) {
        function e() {
          return null !== t && t.apply(this, arguments) || this
        }
        return n(e, t), e.prototype._runAni = function(t) {}, e.prototype._onTouchEndedAction = function(t) {
          var e = this.data,
            n = !e.checked,
            r = !!e.uncheckable,
            i = {
              intercept: function() {
                r = !0
              }
            };
          r || this._runTrigger("onBeforeCheck", i), r || (this.setDataOnly({
            checked: n
          }), this._runTrigger("onChange", n)), this._runTrigger("onTap")
        }, e
      }(t.PBtn);
      t.PCheckBox = r, e(r.prototype, "mo.CC.PCheckBox"), r.join(/^CheckBox_/)
    }(t.CC || (t.CC = {}))
  }(s || (s = {})),
  function(t) {
    var r, i;
    i = function(e) {
      function r() {
        return null !== e && e.apply(this, arguments) || this
      }
      return n(r, e), r.prototype._onPipeData = function(e, n, r) {
        var i = this.data;
        if (r || n.value || n.max || n.decimalPlaces) {
          var o = i.value || 0,
            a = i.max || 100,
            s = Math.max(0, Math.min(a, o)),
            l = i.decimalPlaces,
            u = Math.floor(1e4 * s / a) / 100;
          l >= 0 && (u = t.STR.parseNumOrStr(u.toFixed(l))), e.$$value = s, e.$$percent = u, null == i.value && (e.value = 0), i.max || (e.max = 100), !n.isReset && i.isReset && n.value && (e.isReset = !1)
        }
      }, r
    }((r = t.CC || (t.CC = {})).PWgt), r.PProgressBar = i, e(i.prototype, "mo.CC.PProgressBar"), i.join(/^ProgressBar_/)
  }(s || (s = {})),
  function(t) {
    var r, i, o, a, s, l, u;
    r = t.CC || (t.CC = {}), o = (i = c._decorator).executeInEditMode, a = i.property, s = c.CCString, l = c.Node, u = function(e) {
      function i() {
        var t = this;
        return (t = e.apply(this, arguments) || this)._value = 0, t._compName = "", t._propName = "", t._targetNode = null, t._targetCompName = "", t.targetPropName = "", t.isPercent = !0, t
      }
      return n(i, e), Object.defineProperty(i.prototype, "value", {
        get: function() {
          return this._value
        },
        set: function(t) {
          this._value = t, this._update()
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "compName", {
        get: function() {
          return this._compName
        },
        set: function(t) {
          this._compName = t, this._update()
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "propName", {
        get: function() {
          return this._propName
        },
        set: function(t) {
          this._propName = t, this._update()
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "targetNode", {
        get: function() {
          return this._targetNode
        },
        set: function(t) {
          this._targetNode = t, this._update()
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "targetCompName", {
        get: function() {
          return this._targetCompName
        },
        set: function(t) {
          this._targetCompName = t, this._update()
        },
        enumerable: !1,
        configurable: !0
      }), i.prototype.onLoad = function() {
        this._update()
      }, i.prototype._update = function() {
        var e = this.compName,
          n = this.propName,
          i = this.targetNode,
          o = this.targetCompName,
          a = this.targetPropName;
        if (e && n && i && o && a) {
          var s = "*" == e || "cc.Node" == e ? this.node : this.getComponent(e);
          if (s) {
            var l = i.getComponent(o);
            if (l) {
              var u = l[a];
              if ("number" == typeof u && !isNaN(u)) {
                var p = u * (this.value || 0);
                this.isPercent && (p /= 100), t.DD.setProp(null, s, e, n, p), t.EDITOR && s instanceof c.Component && r.setCompEditorReadonly(s, n, !0)
              }
            }
          }
        }
      }, i
    }(c.Component), __decorate([a], u.prototype, "_value", void 0), __decorate([a], u.prototype, "value", null), __decorate([a(s)], u.prototype, "_compName", void 0), __decorate([a(s)], u.prototype, "compName", null), __decorate([a(s)], u.prototype, "_propName", void 0), __decorate([a(s)], u.prototype, "propName", null), __decorate([a(l)], u.prototype, "_targetNode", void 0), __decorate([a(l)], u.prototype, "targetNode", null), __decorate([a(s)], u.prototype, "_targetCompName", void 0), __decorate([a(s)], u.prototype, "targetCompName", null), __decorate([a(s)], u.prototype, "targetPropName", void 0), __decorate([a], u.prototype, "isPercent", void 0), u = __decorate([o], u), r.RelativePercent = u, e(u.prototype, "mo.CC.RelativePercent")
  }(s || (s = {})),
  function(t) {
    ! function(r) {
      var i = function(e) {
        function r() {
          return null !== e && e.apply(this, arguments) || this
        }
        return n(r, e), r.prototype.ctor_b = function() {
          e.prototype.ctor_b.call(this), this.activeUnderEscaped = !0
        }, r.prototype._update = function() {
          var t = this._rotationSpeed || r.rotationSpeed,
            e = (this.d.angle || 0) - t;
          this.setDataOnly({
            angle: e % 360
          })
        }, r.prototype._onEnter_b = function() {
          e.prototype._onEnter_b.call(this);
          var n = this;
          t.EDITOR || (t.clearTimeout(n._timeoutId), n.setDataOnly({
            visible: !1
          }), n._timeoutId = t.setTimeout((function() {
            n.setDataOnly({
              visible: !0,
              angle: 0
            })
          }), 1e3))
        }, r.prototype._onExit_b = function() {
          e.prototype._onExit_b.call(this), t.clearTimeout(this._timeoutId)
        }, r
      }(r.PWgt);
      i.rotationSpeed = 1, r.PJuHua = i, e(i.prototype, "mo.CC.PJuHua"), i.join("JuHua");
      var o = function(e) {
        function i() {
          return null !== e && e.apply(this, arguments) || this
        }
        return n(i, e), i.prototype.setJHCtrl = function(t) {
          this._ctrl = t
        }, i.prototype.show = function() {
          if (!(t.EDITOR || this._shown || this._uiShowing)) {
            var e = this,
              n = t.CC.uiMgr;
            n.curModule && n.curScene && (e._shown = !0, e._uiShowing = !0, n.show(this.modulePath || "jh/JuHua", {
              tray: "top",
              jhDisabled: !0,
              data: {
                uiObj: this
              },
              cb: function(t, r) {
                if (e._uiShowing = !1, t) return console.error(t);
                var i = r.uiId;
                if (!e._shown) return n.close(i);
                e._uiId = i
              }
            }))
          }
        }, i.prototype.close = function() {
          if (!t.EDITOR) {
            var e = this._uiId;
            this._uiId = null, this._shown = !1, e && r.uiMgr.close(e)
          }
        }, i
      }(t.Emitter);
      r.JuHua = o, e(o.prototype, "mo.CC.JuHua");
      var a = t.JH.getCtrl("default"),
        s = t.JH.getCtrl("default_timeoutDisabled");
      a.register(new t.JH.JuHuaProxy(o)), s.register(new t.JH.JuHuaProxy(o))
    }(t.CC || (t.CC = {}))
  }(s || (s = {})),
  function(t) {
    ! function(r) {
      var i = c._decorator,
        o = i.property,
        a = i.executeInEditMode,
        s = {};

      function l(t) {
        var e = s["@sp"],
          n = e && e.list;
        if (!n) return null;
        for (var r = 0, i = n.length; r < i; r++) {
          var o = n[r],
            a = o && o.v,
            l = a && a[t];
          if (l) return l
        }
        return null
      }
      r.setSpAniCfg = function(t) {
        s = t
      }, r.getSpAniCfg = l;
      var u = function(e) {
        function i() {
          var n = this;
          return (n = e.apply(this, arguments) || this).playOnLoad = !0, n.finalIdx = -1, n.loop = -1, n._source = "", n._targetIdx = 0, n._clips = null, n._playing = !1, n._paused = !1, n._emitter = new t.Emitter, n._ready = !1, n
        }
        return n(i, e), Object.defineProperty(i.prototype, "source", {
          get: function() {
            return this._source
          },
          set: function(t) {
            this._setSource(t)
          },
          enumerable: !1,
          configurable: !0
        }), i.prototype._setSource = function(t) {
          this._source != t && (this._reset(), this._source = t, this._animation && this._runSource(t))
        }, Object.defineProperty(i.prototype, "paused", {
          get: function() {
            return this._paused
          },
          set: function(t) {
            this._paused != t && (t ? this._pause() : this._resume())
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(i.prototype, "ready", {
          get: function() {
            return this._ready
          },
          enumerable: !1,
          configurable: !0
        }), i.prototype.play = function(t, e) {
          void 0 === t && (t = -1), void 0 === e && (e = -1), this.finalIdx = e, this.loop = t, this.paused = !1, this._playing = !0, this._clips = null, this.ready && this._play(t)
        }, i.prototype.playClips = function(t, e) {
          void 0 === e && (e = -1), this._clips = t, this.finalIdx = e, this.paused = !1, this._playing = !0, this.ready && this._playClip()
        }, i.prototype.playAni = function(t, e) {
          if (void 0 === e && (e = -1), t) {
            var n = this._source,
              r = l(n),
              i = r && r.aniMap,
              o = i && i[t];
            if (o) {
              var a = o[0],
                s = {
                  sIdx: a,
                  eIdx: a + o[1] - 1,
                  loop: e
                };
              this.playClips([s])
            } else console.log("sp[" + n + "]不存在[" + t + "]动画配置")
          }
        }, i.prototype.stop = function() {
          this.ready && this.pauseTo(this.finalIdx), this._playing = !1, this._paused = !1, this._clips = null
        }, i.prototype.pauseTo = function(t) {
          this._targetIdx = t, this.ready && (this._set2Idx(t), this._pause())
        }, i.prototype.once = function(t, e, n) {
          this._emitter.once(t, e, n)
        }, i.prototype.on = function(t, e, n) {
          this._emitter.on(t, e, n)
        }, i.prototype.off = function(t, e, n) {
          this._emitter.off(t, e, n)
        }, i.prototype.onLoad = function() {
          var t = this.getComponent(c.UITransform) || this.addComponent(c.UITransform),
            e = this.getComponent(c.Sprite) || this.addComponent(c.Sprite),
            n = this._animation = this.getComponent(c.Animation) || this.addComponent(c.Animation);
          t.hideFlags = c.CCObject.Flags.DontSave, e.hideFlags |= c.CCObject.Flags.DontSave | c.CCObject.Flags.HideInHierarchy, n.hideFlags = c.CCObject.Flags.DontSave | c.CCObject.Flags.HideInHierarchy, e.trim = !1, n.on(c.Animation.EventType.FINISHED, this._onFinished, this), n.on(c.Animation.EventType.FINISHED, this._onLastFrame, this), this._source && this._runSource(this._source), this.playOnLoad && this.play(this.loop, this.finalIdx)
        }, i.prototype._parserCfg = function(t) {
          var e = this;
          e._ready = !0;
          var n = l(t);
          if (n) {
            for (var o = e._sfList = [], a = 0; a < n.res.length; a++) {
              var s = n.res[a],
                u = new c.SpriteFrame;
              u.texture = r.emptyTexture, u.rect = new c.math.Rect(s.x, s.y, s.w, s.h), u.originalSize = new c.math.Size(s.w, s.h), u.packable = !1, o.push(u)
            }
            var p = n.cost || i.DEFAULT_COST;
            e._clip = c.AnimationClip.createWithSpriteFrames(o, Math.floor(1e3 / p)), e._animation.addClip(e._clip, "sp"), e._playing && (e._paused ? e._targetIdx && e._set2Idx(e._targetIdx) : e._play(e.loop))
          } else console.log("sp动画配置不存在", t)
        }, i.prototype._runSource = function(e) {
          if (e) {
            var n = this,
              i = "sp/" + e + ".png",
              o = t.CC.helper.getResModule(n.node);
            n._parserCfg(i), t.R.loadTo(o, i, (function() {
              if (n._source == e && r.valid(n)) {
                var o = t.R.get(i, "sf");
                n._asset = o;
                var a = l(i),
                  s = n._sfList;
                if (a) {
                  for (var u = 0, p = s.length; u < p; u++) {
                    var h = s[u],
                      f = a.res[u],
                      d = a.frames[u];
                    h.texture = o ? o.texture : r.emptyTexture, h.rect = new c.math.Rect(f.x, f.y, f.w, f.h), h.originalSize = new c.math.Size(f.w, f.h), h.offset = new c.math.Vec2(.5 * f.w - d.ax, d.ay - .5 * f.h)
                  }
                  var g = n.getComponent(c.Sprite),
                    _ = g ? g.renderData : null;
                  _ && (_.textureDirty = !0)
                } else console.log("sp动画配置不存在", i)
              }
            }))
          }
        }, i.prototype._play = function(t, e, n) {
          void 0 === t && (t = -1), void 0 === e && (e = 0), void 0 === n && (n = -1);
          var r = this._animation,
            i = r.getState("sp"),
            o = this._clip;
          if (i) {
            if (t <= -1 ? i.wrapMode = c.AnimationClip.WrapMode.Loop : (i.wrapMode = c.AnimationClip.WrapMode.Default, i.repeatCount = t || 1), e) {
              var a = o.getTrack(0).channels()[0].curve.times();
              e = e < 0 ? 0 : e, n = n > a.length || n < 0 ? a.length - 1 : n, i.playbackRange = {
                min: a[e],
                max: a[n]
              }
            } else i.playbackRange = {
              min: 0,
              max: o.duration
            };
            r.play("sp");
            var s = r.getState("sp");
            s && s._process()
          } else console.error("获取animationState异常")
        }, i.prototype._playClip = function() {
          var t = this._clips.shift();
          t && this._play(t.loop, t.sIdx, t.eIdx)
        }, i.prototype._set2Idx = function(t) {
          var e = this._animation.getState("sp"),
            n = this._clip;
          if (!e || !n) return r.error("Animation state or clip not found");
          var i = n.getTrack(0).channels()[0].curve.times();
          t = (t = t < 0 ? 0 : t) > i.length - 1 ? i.length - 1 : t, e.time = 0, e.update(i[t])
        }, i.prototype._pause = function() {
          this._playing && this._animation.pause(), this._paused = !0
        }, i.prototype._resume = function() {
          this._playing && this._animation.resume(), this._paused = !1
        }, i.prototype._onFinished = function() {
          var t = this;
          t._clips && t._clips.length ? t._playClip() : (t._emitter.emit("finished"), -1 != t.finalIdx && t._set2Idx(t.finalIdx))
        }, i.prototype._onLastFrame = function() {
          this._emitter.emit("lastframe")
        }, i.prototype._reset = function() {
          var t = this;
          t.loop = -1, t._clips = null, t.finalIdx = -1, t._asset && (t._asset = null);
          var e = t.getComponent(c.Sprite);
          e && (e.spriteFrame = null), t._clip && (t._animation.removeClip(t._clip, !0), t._clip.destroy(), t._clip = null), t._sfList && (t._sfList = null), t._ready = !1
        }, i
      }(c.Component);
      u.DEFAULT_COST = 83, __decorate([o({
        tooltip: "是否自动播放",
        serializable: !0
      })], u.prototype, "playOnLoad", void 0), __decorate([o({
        tooltip: "播放结束停止帧,-1为停留在播放结束的那一帧",
        serializable: !0,
        type: c.CCInteger
      })], u.prototype, "finalIdx", void 0), __decorate([o({
        tooltip: "循环次数,-1为无限循环",
        serializable: !0
      })], u.prototype, "loop", void 0), __decorate([o({
        tooltip: "设置资源",
        serializable: !0
      })], u.prototype, "source", null), __decorate([o({
        serializable: !0
      })], u.prototype, "_source", void 0), u = __decorate([a], u), r.SpAni = u, e(u.prototype, "mo.CC.SpAni")
    }(t.CC || (t.CC = {}))
  }(s || (s = {})),
  function(t) {
    var r, i, o, a, s;
    r = t.CC || (t.CC = {}), o = (i = c._decorator).property, a = i.executeInEditMode, s = function(e) {
      function i() {
        var t = this;
        return (t = e.apply(this, arguments) || this).ani = "", t.loop = !0, t._source = "", t._color = "ffffff", t._waitToAddSockets = [], t._anims = [], t._socketDatas = [], t
      }
      return n(i, e), Object.defineProperty(i.prototype, "source", {
        get: function() {
          return this._source
        },
        set: function(t) {
          this._setSource(t)
        },
        enumerable: !1,
        configurable: !0
      }), i.prototype._setSource = function(t) {
        t && this._source != t && (this._source = t, this._anims.length = this._waitToAddSockets.length = 0, this._runSource(t))
      }, Object.defineProperty(i.prototype, "color", {
        get: function() {
          return this._color
        },
        set: function(t) {
          var e = this.skeleton;
          if (t && t != this._color && e) {
            this._color = t;
            var n = c.math.Color.fromHEX(new c.math.Color, t);
            n.a = e.color.a, e.color = n
          }
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "opacity", {
        get: function() {
          return this.skeleton && this.skeleton.color.a
        },
        set: function(t) {
          var e = this.skeleton;
          if (e) {
            var n = e.color;
            if (t != n.a) {
              var r = c.math.color(n.r, n.g, n.b, t);
              e.color = r
            }
          }
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "skeleton", {
        get: function() {
          var t = this._skeleton;
          if (!t) {
            var e = this.node;
            (t = this._skeleton = e.addComponent("sp.Skeleton")).hideFlags |= c.CCObject.Flags.AllHideMasks, t.premultipliedAlpha = !1
          }
          return t
        },
        enumerable: !1,
        configurable: !0
      }), i.prototype.onLoad = function() {
        this._runSource(this._source)
      }, i.prototype._runSource = function(e) {
        this._clearSkelData(), e && (this._ready = !1, t.CC.spineHelper.loadSkeletonData(r.helper.getResModule(this.node), e, this._onResLoaded, this))
      }, i.prototype._onResLoaded = function(t, e, n) {
        var i = this;
        if (!t && null != n && n.textures && r.valid(n.textures[0])) {
          if (e == i._source && r.valid(i)) {
            i._ready = !0, i.skeleton.skeletonData = n, i._skelData = n, i.ani && i.setAnimation(i.ani, i.loop), i._completeListener && (i.setCompleteListener(i._completeListener), i._completeListener = null);
            for (var o = i._anims, a = i._waitToAddSockets; o.length;) {
              var s = o.shift();
              "set" == s.type ? i.setAnimation(s.name, s.loop, s.trackIndex) : i.addAnimation(s.name, s.loop, s.trackIndex)
            }
            for (var l = 0; l < a.length; l++) {
              var u = a[l];
              i.addSocket(u.boneName, u.node, u.useSlot)
            }
            a.length = 0, i.onReady && i.onReady()
          }
        } else r.error(t)
      }, i.prototype.addSocket = function(e, n, i) {
        if (void 0 === i && (i = !1), !t.EDITOR) {
          var o = this;
          if (!o._ready) return o._waitToAddSockets.push({
            boneName: e,
            node: n,
            useSlot: i
          }), void(n.active = !1);
          if (o.skelValid && r.valid(n)) {
            var a = o.skeleton,
              s = a.findSlot(e + "[slot]"),
              l = s.bone,
              u = {
                bone: l,
                slot: s
              };
            n.active = !0;
            var p = [];
            for (i && p.push(e + "[slot]"); l;) p.push(l.data.name), l = l.parent;
            p.reverse();
            var h = p.join("/"),
              f = new c.Node;
            f.addChild(n), n.setPosition(0, 0), o.node.addChild(f), u.node = f, o._socketDatas.push(u);
            var d = new c.sp.SpineSocket(h, f);
            a.sockets.push(d), a.sockets = a.sockets
          }
        }
      }, i.prototype.update = function() {
        if (this._ready)
          for (var t = this._socketDatas, e = 0; e < t.length; e++) {
            var n = t[e],
              r = n.node,
              i = n.slot;
            (r.getComponent(c.UIOpacity) || r.addComponent(c.UIOpacity)).opacity = 255 * (i ? i.color.a : 1)
          }
      }, i.prototype.setAnimation = function(t, e, n) {
        void 0 === n && (n = 0);
        var r = this;
        t != r.skeleton.animation && (r._ready ? r.skelValid && r.skeleton.setAnimation(n, t, e) : r._anims.push({
          type: "set",
          name: t,
          loop: e,
          trackIndex: n
        }))
      }, i.prototype.addAnimation = function(t, e, n) {
        void 0 === n && (n = 0);
        var r = this;
        r._ready ? r.skelValid && r.skeleton.addAnimation(n, t, e) : r._anims.push({
          type: "add",
          name: t,
          loop: e,
          trackIndex: n
        })
      }, i.prototype.setCompleteListener = function(t) {
        var e = this;
        e._ready ? e.skelValid && e.skeleton.setCompleteListener(t) : e._completeListener = t
      }, Object.defineProperty(i.prototype, "skelValid", {
        get: function() {
          return r.valid(this) && r.valid(this.skeleton) && !!this.skeleton._skeleton
        },
        enumerable: !1,
        configurable: !0
      }), i.prototype._clearSkelData = function() {
        this._skelData = null
      }, i.prototype.onDestroy = function() {
        this._clearSkelData()
      }, i
    }(c.Component), __decorate([o({
      tooltip: "要播放的动画名称",
      serializable: !0
    })], s.prototype, "ani", void 0), __decorate([o({
      tooltip: "是否循环播放",
      serializable: !0
    })], s.prototype, "loop", void 0), __decorate([o({
      serializable: !0
    })], s.prototype, "_source", void 0), __decorate([o({
      tooltip: "设置资源",
      serializable: !0
    })], s.prototype, "source", null), s = __decorate([a], s), r.Skel = s, e(s.prototype, "mo.CC.Skel")
  }(s || (s = {})),
  function(t) {
    var r, i;
    r = t.UI || (t.UI = {}), i = function(e) {
      function r() {
        return null !== e && e.apply(this, arguments) || this
      }
      return n(r, e), Object.defineProperty(r.prototype, "spacing", {
        get: function() {
          return this._spacing
        },
        set: function(t) {
          this._setSpacing(t)
        },
        enumerable: !1,
        configurable: !0
      }), r.prototype._setSpacing = function(t) {
        return this._spacing != t && (this._spacing = t, this._contentLength = null, this._dirty = !0, !0)
      }, Object.defineProperty(r.prototype, "startIdx", {
        get: function() {
          return this._startIdx
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(r.prototype, "endIdx", {
        get: function() {
          return this._endIdx
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(r.prototype, "standardIdx", {
        get: function() {
          return this._standardIdx
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(r.prototype, "viewportSize", {
        get: function() {
          return this._viewportSize
        },
        set: function(t) {
          this._setLength(t)
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(r.prototype, "pinPosScalar", {
        get: function() {
          return this._pinPosScalar
        },
        set: function(e) {
          this._pinPosScalar = t.NUM.clamp(e || 0, 0, 1)
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(r.prototype, "pinPos", {
        get: function() {
          return this._pinPosScalar * this._viewportSize
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(r.prototype, "rl4pdScalar", {
        get: function() {
          return this._rl4pdScalar
        },
        set: function(e) {
          this._rl4pdScalar = t.NUM.clamp(e || 0, 0, 1)
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(r.prototype, "attractionEnabled", {
        get: function() {
          return this._attractionEnabled
        },
        set: function(t) {
          this._attractionEnabled = !!t
        },
        enumerable: !1,
        configurable: !0
      }), r.prototype._setLength = function(t) {
        return this._viewportSize != t && (this._viewportSize = t, this._dirty = !0, !0)
      }, Object.defineProperty(r.prototype, "startPadding", {
        get: function() {
          return this._startPadding
        },
        set: function(t) {
          this._setStartPadding(t)
        },
        enumerable: !1,
        configurable: !0
      }), r.prototype._setStartPadding = function(t) {
        return this._startPadding != t && (this._startPadding = t, this._dirty = !0, !0)
      }, Object.defineProperty(r.prototype, "endPadding", {
        get: function() {
          return this._endPadding
        },
        set: function(t) {
          this._setEndPadding(t)
        },
        enumerable: !1,
        configurable: !0
      }), r.prototype._setEndPadding = function(t) {
        return this._endPadding != t && (this._endPadding = t, this._dirty = !0, !0)
      }, Object.defineProperty(r.prototype, "contentLength", {
        get: function() {
          var t = this._contentLength;
          if (null == t) {
            var e = this._startIdx,
              n = this._endIdx,
              r = this.spacing || 0;
            if (t = 0, e <= n) {
              for (var i = e; i <= n; i++) t += this.getItemLength(i);
              t += (n - e) * r
            }
            this._contentLength = t
          }
          return t
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(r.prototype, "visibleIdxList", {
        get: function() {
          return this._visibleIdxList
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(r.prototype, "visiblePosList", {
        get: function() {
          return this._visiblePosList
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(r.prototype, "pinDistanceList", {
        get: function() {
          return this._pinDistanceList
        },
        enumerable: !1,
        configurable: !0
      }), r.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this.autoChangeStandard = !0, this._visibleIdxList = [], this._visiblePosList = [], this._pinDistanceList = [], this._rl4pdScalar = 0, this.reset()
      }, r.prototype.clear = function() {
        this._visibleIdxList.length = 0, this._visiblePosList.length = 0
      }, r.prototype.reset = function() {
        this._startPadding = this._endPadding = 0, this._offset = this._viewportSize = 0, this._visibleIdxList.length = 0, this._visiblePosList.length = 0, this._contentLength = this._standardIdx = this._standardPos = this._startIdx = this._endIdx = null, this._dirty = !0
      }, r.prototype.setDirty = function() {
        this._dirty = !0
      }, r.prototype.setContentLengthDirty = function() {
        this._contentLength = null
      }, r.prototype.setOffset = function(t) {
        return this._offset != t && (this._offset = t, this._dirty = !0, !0)
      }, r.prototype.bakeOffset = function() {
        this._standardPos = this._standardPos + this._offset, this._offset = 0
      }, r.prototype.setRange = function(t, e) {
        var n = this._startIdx,
          r = this._endIdx;
        return this._startIdx = t, this._endIdx = e, (n != t || r != e) && (this._contentLength = null, this._dirty = !0, !0)
      }, r.prototype.isInViewport = function(t) {
        var e = this._visibleIdxList,
          n = e.length,
          r = e[0],
          i = e[n - 1];
        return n && r <= t && i >= t
      }, r.prototype.move = function(t, e) {
        this._standardIdx = t, this._standardPos = e, this._offset = 0, this._dirty = !0
      }, r.prototype.getItemLength = function(e, n) {
        var r = this._itemLengthGetter;
        return r ? r.call(this._itemLengthGetterCtx, e) || 0 : (t.warn("请先设置itemLengthCalculator！"), 10)
      }, r.prototype.setItemLengthGetter = function(t, e) {
        this._itemLengthGetter = t, this._itemLengthGetterCtx = e
      }, r.prototype.update = function() {
        this._dirty && (this._dirty = !1, this._update())
      }, r.prototype.calc = function(t, e, n, r, i, o, a, s, l) {
        var u = this._startIdx,
          p = this._endIdx,
          c = -i,
          h = r + o;
        if (a.length = 0, s.length = 0, l && (l.length = 0), c >= h || !r || r < 0 || null == t || null == u || null == p || u > p || t < u || t > p) return !1;
        var f = this.getItemLength(t),
          d = e + n,
          g = d + f,
          _ = this.spacing || 0,
          y = this._rl4pdScalar,
          v = this.pinPos,
          m = !(d >= h || g <= c),
          C = null,
          b = null;
        if (t >= u && d - _ > c && (C = this._calc_up(a, s, l, c, h, u, t - 1, d, _, m, !1)), m && (a.push(t), s.push(d), l && y)) {
          var I = d + f / 2 - v;
          l.push(I)
        }
        return t <= p && g + _ < h && (b = this._calc_down(a, s, l, c, h, p, t + 1, g, _, m, !1)), null != C && this._calc_up(a, s, l, c, h, t + 1, p, C, _, this._isPreVisible_up, !0), null != b && this._calc_down(a, s, l, c, h, t - 1, u, b, _, this._isPreVisible_down, !0), !0
      }, r.prototype._calc_up = function(t, e, n, r, i, o, a, s, l, u, p) {
        for (var c = this.circular, h = this._rl4pdScalar, f = this.pinPos, d = s, g = !1, _ = a; _ >= o && !(p && t.indexOf(_) >= 0); --_) {
          d -= l;
          var y = this.getItemLength(_),
            v = d - y,
            m = !(v >= i || d <= r);
          if (d = v, m) {
            if (u = m, t.splice(0, 0, _), e.splice(0, 0, v), n && h) {
              var C = v + y / 2 - f;
              n.splice(0, 0, C)
            }
          } else if (u) {
            g = !0;
            break
          }
        }
        return this._isPreVisible_up = u, !g && c ? d : null
      }, r.prototype._calc_down = function(t, e, n, r, i, o, a, s, l, u, p) {
        for (var c = this.circular, h = this._rl4pdScalar, f = this.pinPos, d = s, g = !1, _ = a; _ <= o && !(p && t.indexOf(_) >= 0); ++_) {
          d += l;
          var y = this.getItemLength(_),
            v = d,
            m = d + y,
            C = !(v >= i || m <= r);
          if (d = m, C) {
            if (u = C, t.push(_), e.push(v), n && h) {
              var b = v + y / 2 - f;
              n.push(b)
            }
          } else if (u) {
            g = !0;
            break
          }
        }
        return this._isPreVisible_down = u, !g && c ? d : null
      }, r.prototype.setStandard2MiddleVisible = function() {
        var t = this._visibleIdxList,
          e = t.length;
        if (e) {
          var n = Math.min(Math.floor(e / 2), e - 1),
            r = this._standardIdx = t[n];
          this._standardPos = null == r ? null : this._visiblePosList[n] - this._offset
        }
      }, r.prototype._update = function() {
        var t = this._standardIdx,
          e = this._standardPos,
          n = this._visibleIdxList,
          r = this._visiblePosList,
          i = this._pinDistanceList;
        if (this.calc(t, e, this._offset, this._viewportSize, this.startPadding, this.endPadding, n, r, i)) {
          var o = n[0];
          this.autoChangeStandard && null != o && o != t && (this._standardIdx = n[0], this._standardPos = r[0] - this._offset)
        }
      }, r.prototype.calcBeyonds = function(t, e) {
        this.$calcBeyonds(t, e, this._standardIdx, this._standardPos, this._offset)
      }, r.prototype.$calcBeyonds = function(t, e, n, r, i) {
        t.length = 0;
        var o = this._startIdx,
          a = this._endIdx,
          s = this.startPadding,
          l = this.endPadding,
          u = this._viewportSize,
          p = this._viewportSize - s - l;
        if (!(!p || p < 0 || null == o || null == a || o > a)) {
          var c = Math.abs(e),
            h = this._pinPosScalar,
            f = this._attractionEnabled,
            d = u * h,
            g = this._spacing || 0,
            _ = [],
            y = [],
            v = r + i,
            m = null,
            C = !1,
            b = null,
            I = null;
          if (this.calc(n, r, i, p, 0, 0, _, y), _.length) {
            var M = _[0],
              O = y[0],
              S = _[_.length - 1],
              x = y[y.length - 1],
              P = [],
              R = [],
              T = [],
              E = Math.max(u, c || 0),
              w = this.getItemLength(S);
            this.calc(M, E, 0, E, 0, 0, [], P), this.calc(S, -w, 0, E, 0, 0, R, T);
            var D = 0,
              N = 0;
            if (P.length && (D = E - P[0]), T.length) {
              var L = R[R.length - 1],
                k = this.getItemLength(L);
              N = T[T.length - 1] + k
            }
            if (t[0] = D - O, t[1] = N + w - (p - x), f) {
              var A = _[0],
                B = _[_.length - 1],
                G = -y[0],
                U = y[y.length - 1] + this.getItemLength(B) - u;
              if (!e || e > 0 && G - c > 0 || e < 0 && U - c > 0) C = !1, b = _[0], I = y[0];
              else {
                var $ = e > 0,
                  j = $ ? G : U,
                  H = $ ? A : B,
                  W = this._getBeginEdgeInfEdo($, o, a, g, H, c, j);
                C = !$, b = W[0], I = W[1]
              }
            }
          } else {
            var V = u;
            v >= p ? this.calc(o, 0, 0, V, 0, 0, _, y) : this.calc(a, V - this.getItemLength(a), 0, V, 0, 0, _, y);
            var J = _[_.length - 1],
              F = this.getItemLength(J),
              z = y[y.length - 1] - y[0] + F,
              q = 0,
              X = _[0],
              Y = 1,
              K = n,
              Q = X;
            n > X && (Y = -1, K = X, Q = n);
            for (var Z = K; Z < Q; Z++) q += this.getItemLength(Z) + this.spacing;
            if (D = (w = v + q * Y) + z, t[0] = -w, t[1] = D - p, f) {
              for (var tt = n, et = 0, nt = 0, rt = 0, it = v + ((C = v >= p) ? 0 : this.getItemLength(n));;) {
                var ot = C ? tt - 1 : tt + 1;
                if (ot < o || ot > a) break;
                rt++;
                var at = tt = ot,
                  st = this.getItemLength(at);
                nt = (et += st) + g * rt;
                var lt = it + (C ? -nt : nt);
                if (C) {
                  if (lt <= p) {
                    b = at, I = u - (lt + st);
                    break
                  }
                } else if (lt >= 0) {
                  b = at, I = lt - st;
                  break
                }
              }
              null == b && (b = C ? o : a, I = C ? u : 0)
            }
          }
          if (f)
            if (m = this._findClosestIdx(o, a, g, d, b, I, C), t[2] = m, null == m) t[3] = null;
            else {
              var ut = this.getItemLength(m),
                pt = this.calcDistance(n, m),
                ct = o > a ? v - pt : v + pt,
                ht = d - ut / 2;
              t[3] = ht - ct
            }
        }
      }, r.prototype._getBeginEdgeInfEdo = function(t, e, n, r, i, o, a) {
        for (var s = i, l = null, u = null, p = 0, c = 0, h = 0;;) {
          var f = t ? s - 1 : s + 1;
          if (f < e || f > n) break;
          var d = s = f,
            g = o - (h = (p += this.getItemLength(d)) + ++c * r + a);
          if (g <= 0) {
            l = d, u = g;
            break
          }
        }
        return null == l && (null == (l = s) && (l = i), u = o - h), [l, u]
      }, r.prototype._findClosestIdx = function(t, e, n, r, i, o, a) {
        for (var s = null, l = 0, u = null, p = i, c = 0;;) {
          var h = p,
            f = this.getItemLength(h),
            d = o + (l + c * n),
            g = d - r,
            _ = d + f - r;
          if (l += f, c++, !(_ < 0)) {
            if (g <= 0 && _ >= 0) {
              s = h;
              break
            }
            s = null != u && -u < g ? a ? p + 1 : p - 1 : h;
            break
          }
          u = _;
          var y = a ? p - 1 : p + 1;
          if (y < t || y > e) break;
          p = y
        }
        return null == s && null == (s = p) && (s = i), s
      }, r.prototype.calcDistance = function(t, e) {
        if ((t = t || 0) == (e = e || 0)) return 0;
        for (var n = t > e ? -1 : 1, r = this.spacing || 0, i = 0, o = t; 1 == n ? o <= e : o >= e; o += n) {
          var a = this.getItemLength(o);
          (1 == n && o != e || -1 == n && o != t) && (i += a), o != e && (i += r)
        }
        return i * n
      }, r.prototype.calcContentLength = function(t, e) {
        var n = t,
          r = e;
        t > e && (n = e, r = t);
        for (var i = this.spacing || 0, o = 0, a = n; a <= r; a++) o += this.getItemLength(a);
        return o + (r - n) * i
      }, r.prototype.isOverflow = function() {
        return this.contentLength > this._viewportSize - this.startPadding - this.endPadding
      }, r.prototype.checkStandard = function() {
        var t = this._standardIdx,
          e = this._startIdx,
          n = this._endIdx;
        null == t ? (this._standardIdx = e, this._standardPos = this.startPadding, this._offset = 0) : t > n ? (this._standardIdx = n, this._standardPos = this._viewportSize - this.getItemLength(n) - this.endPadding, this._offset = 0) : t < e && (this._standardIdx = e, this._standardPos = this.startPadding, this._offset = 0)
      }, r
    }(t.Class), r.LinearLayout = i, e(i.prototype, "mo.UI.LinearLayout")
  }(s || (s = {})),
  function(t) {
    var r, i;
    r = t.UI || (t.UI = {}), i = function(e) {
      function i() {
        var t = this;
        return (t = e.apply(this, arguments) || this)._contentThickness = 0, t._leftCellIdxList = [], t._leftCellIdList = [], t._leftCellIdxList_preset = [], t._leftCellIdList_preset = [], t
      }
      return n(i, e), Object.defineProperty(i.prototype, "linearLayout", {
        get: function() {
          return this._linearLayout
        },
        enumerable: !1,
        configurable: !0
      }), i.prototype.setOffset = function(t) {
        return this._rowReverse && (t = -t), this._linearLayout.setOffset(t)
      }, i.prototype.bakeOffset = function() {
        return this._linearLayout.bakeOffset()
      }, Object.defineProperty(i.prototype, "contentLength", {
        get: function() {
          return this._linearLayout.contentLength
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "circular", {
        get: function() {
          return this._linearLayout.circular
        },
        set: function(t) {
          this._linearLayout.circular = t
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "pinPosScalar", {
        get: function() {
          return this._linearLayout.pinPosScalar
        },
        set: function(t) {
          this._linearLayout.pinPosScalar = t
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "pinPos", {
        get: function() {
          return this._linearLayout.pinPos
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "rl4pdScalar", {
        get: function() {
          return this._linearLayout.rl4pdScalar
        },
        set: function(t) {
          this._linearLayout.rl4pdScalar = t
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "attractionEnabled", {
        get: function() {
          return this._linearLayout.attractionEnabled
        },
        set: function(t) {
          this._linearLayout.attractionEnabled = t
        },
        enumerable: !1,
        configurable: !0
      }), i.prototype.isOverflow = function() {
        return this._linearLayout.isOverflow()
      }, Object.defineProperty(i.prototype, "viewportThickness", {
        get: function() {
          return this._viewport[0] || 0
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "viewportLength", {
        get: function() {
          return this._viewport[1] || 0
        },
        enumerable: !1,
        configurable: !0
      }), i.prototype.setViewport = function(t, e) {
        var n = this._viewport;
        return (n[0] != t || n[1] != e) && (n[0] = t, n[1] = e, this._linearLayout.viewportSize = e, !0)
      }, Object.defineProperty(i.prototype, "thickness", {
        get: function() {
          return this.viewportThickness - this.thicknessStartPadding - this.thicknessEndPadding
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "length", {
        get: function() {
          return this.viewportLength - this.lengthStartPadding - this.lengthEndPadding
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "contentThickness", {
        get: function() {
          return this._contentThickness
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "rowSpacing", {
        get: function() {
          return this._linearLayout.spacing
        },
        set: function(t) {
          this._linearLayout.spacing = t || 0
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "colSpacing", {
        get: function() {
          return this._colSpacing || 0
        },
        set: function(t) {
          this._colSpacing = t || 0
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "rowReverse", {
        get: function() {
          return !!this._rowReverse
        },
        set: function(t) {
          this._rowReverse = !!t
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "colReverse", {
        get: function() {
          return !!this._colReverse
        },
        set: function(t) {
          this._colReverse = !!t
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "align", {
        get: function() {
          return this._align || 0
        },
        set: function(t) {
          this._align = t
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "rowAlign", {
        get: function() {
          return this._rowAlign || 0
        },
        set: function(t) {
          this._rowAlign = t
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "cellAlign", {
        get: function() {
          return this._cellAlign || 0
        },
        set: function(t) {
          this._cellAlign = t
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "lengthStartPadding", {
        get: function() {
          return this._linearLayout.startPadding
        },
        set: function(t) {
          this._linearLayout.startPadding = t || 0
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "lengthEndPadding", {
        get: function() {
          return this._linearLayout.endPadding
        },
        set: function(t) {
          this._linearLayout.endPadding = t || 0
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "thicknessStartPadding", {
        get: function() {
          return this._thicknessStartPadding || 0
        },
        set: function(t) {
          this._thicknessStartPadding = t || 0
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "thicknessEndPadding", {
        get: function() {
          return this._thicknessEndPadding || 0
        },
        set: function(t) {
          this._thicknessEndPadding = t || 0
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "cellSiblingIdxDirty", {
        get: function() {
          return this._cellSiblingIdxDirty
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "cellSiblingIdx", {
        get: function() {
          return this._cellSiblingIdx
        },
        enumerable: !1,
        configurable: !0
      }), i.prototype.increaseCellSiblingIdx = function() {
        this._cellSiblingIdx += 1
      }, i.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this);
        var t = this._linearLayout = new r.LinearLayout;
        this._cellInfoMap = {}, this._rowInfoMap = {}, this._visibleRowIdxList = [], this._presetRowIdxList = [], this._tmpPresetRowIdxList = [], this._viewport = [0, 0], this._repeatUpdateCount = 0, this._tmpList_visibleCellIdx = [], this._tmpList0 = [], this._tmpList1 = [], this._cellIdxList_mount = [], this._cellIdList_mount = [], this._cellIdxList_mount_preset = [], this._cellIdList_mount_preset = [], this._cellIdList_unmount = [], this.presetCount = 0, this._cellSiblingIdxDirty = !1, this._cellSiblingIdx = 0, t.setItemLengthGetter(this._getRowLength, this)
      }, i.prototype.setEachCellThickness = function(t, e) {
        this._eachCellThickness = t, this._eachCellThicknessCtx = e
      }, i.prototype.setRange = function(t, e) {
        this._isFromSetRange = !0;
        var n = this._visibleRowIdxList;
        this._tmpCellIdMap0 = this._getVisibleCellIdMap(this._visibleRowIdxList), this._tmpCellIdMap1 = this._getVisibleCellIdMap(this._presetRowIdxList);
        var r = this._linearLayout,
          i = this._rowInfoMap = {},
          o = this._cellInfoMap = {};
        n.length = 0, r.clear();
        var a = [],
          s = this.thickness,
          l = this.colSpacing,
          u = 0,
          p = 0;
        null == t && (t = this._startCellIdx), null == e && (e = this._endCellIdx), this._startCellIdx = t, this._endCellIdx = e;
        var c = this._eachCellThickness,
          h = 0;
        c && c.call(this._eachCellThicknessCtx, (function(t) {
          if (t) {
            var e = Math.max(1, Math.floor((s + l) / (t + l))),
              n = e * t + (e - 1) * l;
            n > h && (h = n)
          }
        })), this._contentThickness = h;
        for (var f = this._cellIdGetter, d = this._cellIdGetter_ctx, g = t; g <= e && (a.length = 0, 1 != this._cellSizeGetter.call(this._cellSizeGetterCtx, g, a)); g++)
          if (2 == a.length) {
            var _ = i[u] = i[u] || {
                cellIdxList: [],
                cellIdList: []
              },
              y = _.cellIdxList,
              v = f.call(d, g),
              m = o[g] = o[g] || {},
              C = m.thickness = a[0];
            m.id = v, m.length = a[1], 0 == g && (y.length = 0), p + ((y.length ? l : 0) + C) > s && (y.length && ((y = (_ = i[++u] = i[u] || {
              cellIdxList: [],
              cellIdList: []
            }).cellIdxList).length = 0), p = 0), y.length && (p += l), m.lx = p, p += C, y.push(g), _.cellIdList.push(v), m.rowIdx = u
          } r.setRange(0, u), r.setContentLengthDirty(), this.setDirty()
      }, i.prototype.refresh = function() {
        this.setRange(this._startCellIdx, this._endCellIdx), this.update()
      }, i.prototype.moveTo = function(t, e, n) {
        var r = this._cellInfoMap[t];
        if (r) {
          var i = r.rowIdx;
          e = this.calcPos(t, e, n), this._linearLayout.move(i, e)
        }
      }, i.prototype.calcPos = function(t, e, n) {
        null == n && (n = 0);
        var r = this.getRowLengthByCellIdx(t);
        return 1 == n ? e = (this.length - r) / 2 + e : 2 == n ? e = this.length - r - e : 3 == n && (e = this._linearLayout.pinPos - r / 2 + e), e
      }, i.prototype.calcBeyonds = function(t, e) {
        var n = this._rowReverse;
        if (n && (e = -e), this._linearLayout.calcBeyonds(t, e), n) {
          var r = t[0];
          t[0] = t[1], t[1] = r
        }
        t.unshift(n ? 1 : 0)
      }, i.prototype.rePos = function() {
        var t = this._linearLayout,
          e = t.visibleIdxList;
        if (e.length) {
          var n = e[0],
            r = e[e.length - 1];
          if (!(n > r)) {
            var i = t.calcContentLength(n, r),
              o = t.viewportSize,
              a = t.startIdx;
            if (i >= o) return null;
            if (n != a) {
              for (var s = i, l = n - 1, u = n - 1; u >= 0 && (l = u, !((s += t.getItemLength(u) + t.spacing) >= o)); --u);
              s >= o ? this._moveRowTo(r, 0, 2) : this._moveRowTo(l, 0), t.setStandard2MiddleVisible()
            } else this._moveRowTo(n, 0)
          }
        }
      }, i.prototype._moveRowTo = function(t, e, n) {
        null == n && (n = 0);
        var r = this._rowInfoMap[t],
          i = r ? r.cellIdxList[0] : null;
        null != i && (this.moveTo(i, e, n), this.setOffset(0), this.update())
      }, i.prototype.reset = function() {
        this._linearLayout.reset()
      }, i.prototype._getUnmountList = function(t, e, n, r) {
        for (var i = this._rowInfoMap, o = 0, a = t.length; o < a; o++) {
          var s = t[o];
          if (!(e && e.indexOf(s) >= 0 || n && n.indexOf(s) >= 0)) {
            var l = i[s],
              u = l && l.cellIdList;
            if (u)
              for (var p = 0, c = u.length; p < c; p++) r.indexOf(u[p]) < 0 && r.push(u[p])
          }
        }
      }, i.prototype._getMountList = function(t, e, n, r, i, o) {
        for (var a = this._rowInfoMap, s = 0, l = e.length; s < l; s++) {
          var u = e[s],
            p = r || t.indexOf(u) < 0,
            c = a[u],
            h = c && c.cellIdxList,
            f = c && c.cellIdList;
          if (h && f)
            for (var d = 0, g = h.length; d < g; d++) {
              var _ = h[d],
                y = f[d];
              n.indexOf(y) < 0 && n.push(y), p && o.indexOf(y) < 0 && (o.push(y), i.push(_))
            }
        }
      }, i.prototype._mountList = function(t, e, n, r, i, o) {
        i && (i.length = 0), o && (o.length = 0);
        for (var a = this._onMountCell, s = this._onMountCell_ctx, l = 0, u = t.length; l < u; l++) {
          var p = t[l],
            c = e[l];
          a.call(s, p, c, n, r) || (i && i.push(p), o && o.push(c))
        }
      }, i.prototype._getVisibleCellIdMap = function(t) {
        for (var e = {}, n = this._rowInfoMap, r = 0, i = t.length; r < i; r++) {
          var o = n[t[r]],
            a = o && o.cellIdList;
          if (a)
            for (var s = 0, l = a.length; s < l; s++) {
              var u = a[s];
              null != u && (e[u] = u)
            }
        }
        return e
      }, i.prototype._update = function() {
        this._updating = !0;
        var e = this._linearLayout;
        e.update();
        var n = this._visibleRowIdxList,
          r = e.visibleIdxList,
          i = e.visiblePosList,
          o = e.pinDistanceList,
          a = e.rl4pdScalar * e.viewportSize,
          s = this._rowInfoMap,
          l = n[0],
          u = n[n.length - 1],
          p = r[0],
          c = r[r.length - 1],
          h = l != p || u != c;
        if (this._isFromSetRange && (this._isFromSetRange = !1, this._onReset.call(this._onReset_ctx, this._tmpCellIdMap0, this._tmpCellIdMap1)), h) {
          var f = this._tmpList0,
            d = this._tmpList1,
            g = this._cellIdxList_mount,
            _ = this._cellIdList_mount,
            y = this._cellIdxList_mount_preset,
            v = this._cellIdList_mount_preset,
            m = this._cellIdList_unmount,
            C = this._leftCellIdxList,
            b = this._leftCellIdList,
            I = this._leftCellIdxList_preset,
            M = this._leftCellIdList_preset,
            O = this.presetCount || 0,
            S = this._presetRowIdxList,
            x = this._tmpPresetRowIdxList;
          x.length = f.length = d.length = 0;
          for (var P = 0, R = S.length; P < R; P++) x.push(S[P]);
          if (S.length = 0, g.length = 0, _.length = 0, m.length = 0, O)
            for (var T = 0; T < O; T++) {
              var E = p - T - 1,
                w = c + T + 1;
              s[E] && S.indexOf(E) < 0 && r.indexOf(E) < 0 && S.push(E), s[w] && S.indexOf(w) < 0 && r.indexOf(w) < 0 && S.push(w)
            }
          s[p - 1] && S.indexOf(p - 1) < 0 && r.indexOf(p - 1) < 0 && S.push(p - 1), s[c + 1] && S.indexOf(c + 1) < 0 && r.indexOf(c + 1) < 0 && S.push(c + 1), this._getUnmountList(n, r, S, m), this._getUnmountList(x, r, S, m), this._getMountList(n, r, f, !1, g, _), this._getMountList(n, S, d, !0, y, v);
          var D = this.oldVisibleCellIdList;
          if (D) {
            for (var N = 0, L = D.length; N < L; N++) {
              var k = D[N];
              f.indexOf(k) < 0 && d.indexOf(k) < 0 && m.indexOf(k) < 0 && m.push(k)
            }
            this.oldVisibleCellIdList = null
          }
          for (var A = this._onUnmountCell, B = this._onUnmountCell_ctx, G = 0, U = m.length; G < U; G++) A.call(B, m[G]);
          this._mountList(g, _, !0, !1, C, b), this._mountList(y, v, !0, !0, I, M), this._mountList(C, b, !1, !1), this._mountList(I, M, !1, !0), x.length = f.length = d.length = 0, g.length = 0, y.length = 0, _.length = 0, v.length = 0, m.length = 0, C.length = 0, b.length = 0, I.length = 0, M.length = 0, this._cellSiblingIdxDirty = !0
        }
        n.length = 0;
        var $ = this.colSpacing,
          j = this.cellAlign,
          H = this.rowAlign,
          W = this.thickness,
          V = this.lengthStartPadding,
          J = this.thicknessStartPadding,
          F = this.align,
          z = this._contentThickness,
          q = this._tmpList_visibleCellIdx,
          X = 0;
        1 == F ? X = (W - z) / 2 : 2 == F && (X = W - z), q.length = 0;
        var Y = this._onCellPos,
          K = this._onCellPos_ctx,
          Q = this._colReverse,
          Z = this._rowReverse,
          tt = this.viewportThickness,
          et = this.viewportLength;
        this._cellSiblingIdx = 0;
        for (var nt = 0, rt = r.length; nt < rt; nt++) {
          var it = r[nt],
            ot = i[nt],
            at = o[nt],
            st = s[it],
            lt = st && st.cellIdxList;
          if (n.push(it), lt) {
            var ut = $ != st.spacing,
              pt = j != st.align,
              ct = null == at ? null : t.NUM.clamp(at / a, -1, 1);
            (ut || pt || null == st.length || st.dirty) && this._calcRow(it, st, $, j);
            for (var ht = st.thickness, ft = 0, dt = lt.length; ft < dt; ft++) {
              var gt = lt[ft],
                _t = this._cellInfoMap[gt];
              if (q.push(gt), _t) {
                var yt = _t.y = ot + _t.ly + V,
                  vt = _t.lx + J;
                1 == H ? vt += (W - ht) / 2 : 2 == H && (vt += W - ht);
                var mt = vt + X,
                  Ct = yt,
                  bt = _t.thickness,
                  It = _t.length;
                Q && (mt = tt - mt - bt), Z && (Ct = et - Ct - It), Y.call(K, _t.id, mt, Ct, bt, It, ct)
              }
            }
          }
        }
        if (this._cellSiblingIdxDirty = !1, this._updating = !1, this._dirtyWhenUpdate) {
          if (this._dirtyWhenUpdate = !1, this._repeatUpdateCount >= 3) return void(this._repeatUpdateCount = 0);
          this._repeatUpdateCount++, this._update()
        }
        var Mt = this._listener_onVisibleRangeChanged;
        h && Mt && Mt.call(this._listenerCtx_onVisibleRangeChanged, q)
      }, i.prototype.onVisibleRangeChanged = function(t, e) {
        this._listener_onVisibleRangeChanged = t, this._listenerCtx_onVisibleRangeChanged = e
      }, i.prototype.eachVisibleCell = function(t, e) {
        for (var n = this._linearLayout.visibleIdxList, r = this._rowInfoMap, i = 0, o = n.length; i < o; i++) {
          var a = r[n[i]],
            s = a && a.cellIdxList;
          if (s)
            for (var l = 0, u = s.length; l < u; l++) {
              var p = s[l],
                c = this._cellInfoMap[p];
              t.call(e, c.id, p)
            }
        }
      }, i.prototype.setDirty = function() {
        this.linearLayout.setDirty()
      }, i.prototype.update = function() {
        this._update()
      }, i.prototype._calcRow = function(t, e, n, r) {
        for (var i = e.cellIdxList, o = 0, a = this._getRowLength(t), s = 0, l = i.length; s < l; s++) {
          var u = i[s],
            p = this._cellInfoMap[u];
          p && (s > 0 && (o += n), p.lx = o, o += p.thickness, p.ly = 0, 1 == r ? p.ly = (a - p.length) / 2 : 2 == r && (p.ly = a - p.length))
        }
        e.thickness = o, e.spacing = n, e.align = r, delete e.dirty
      }, i.prototype._getRowLength = function(t) {
        var e = this._rowInfoMap[t];
        if (!e) return 0;
        if (null != e.length) return e.length;
        var n = 0,
          r = e.cellIdxList;
        if (r)
          for (var i = 0, o = r.length; i < o; i++) {
            var a = r[i],
              s = this._cellInfoMap[a];
            s && s.length > n && (n = s.length)
          }
        return e.length = n, n
      }, i.prototype.changeCellLength = function(t, e) {
        var n = this._cellInfoMap[t];
        if (n) {
          n.length = e;
          var r = n.rowIdx,
            i = this._rowInfoMap[r];
          if (i) {
            var o = i.cellIdxList;
            if (o) {
              for (var a = 0, s = 0, l = o.length; s < l; s++) {
                var u = o[s],
                  p = this._cellInfoMap[u];
                p && p.length > a && (a = p.length)
              }
              var c = i.length;
              i.length = a, a != c && (this.setDirty(), this._updating ? this._dirtyWhenUpdate = !0 : this._update())
            }
          }
        }
      }, i.prototype.getRowLengthByCellIdx = function(t) {
        var e = this._cellInfoMap[t];
        return e ? this._getRowLength(e.rowIdx) : 0
      }, i.prototype.getRowIdx = function(t) {
        var e = this._cellInfoMap[t];
        return e ? e.rowIdx : -1
      }, i.prototype.onUnmountCell = function(t, e) {
        this._onUnmountCell = t, this._onUnmountCell_ctx = e
      }, i.prototype.onMountCell = function(t, e) {
        this._onMountCell = t, this._onMountCell_ctx = e
      }, i.prototype.onCellPos = function(t, e) {
        this._onCellPos = t, this._onCellPos_ctx = e
      }, i.prototype.setCellSizeGetter = function(t, e) {
        this._cellSizeGetter = t, this._cellSizeGetterCtx = e
      }, i.prototype.setCellIdGetter = function(t, e) {
        this._cellIdGetter = t, this._cellIdGetter_ctx = e
      }, i.prototype.setCanRetainChecker = function(t, e) {
        this._canRetainChecker = t, this._canRetainChecker_ctx = e
      }, i.prototype.onReset = function(t, e) {
        this._onReset = t, this._onReset_ctx = e
      }, i.prototype.getDistance2FirstVisible = function(t) {
        var e = this._cellInfoMap[t];
        return e ? this.linearLayout.calcDistance(this._visibleRowIdxList[0], e.rowIdx) : null
      }, i
    }(t.Class), r.GridLayout = i, e(i.prototype, "mo.UI.GridLayout")
  }(s || (s = {})),
  function(t) {
    var r, i;
    r = t.UI || (t.UI = {}), i = function(e) {
      function r() {
        return null !== e && e.apply(this, arguments) || this
      }
      return n(r, e), Object.defineProperty(r.prototype, "offset", {
        get: function() {
          return this._innerOffset * this.sensitivity
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(r.prototype, "duration", {
        get: function() {
          return this.getterMgr.num("duration") || 100
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(r.prototype, "elastic", {
        get: function() {
          return this.getterMgr.is("elastic")
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(r.prototype, "deceleration", {
        get: function() {
          return this.getterMgr.num("deceleration") || .001
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(r.prototype, "sensitivity", {
        get: function() {
          return this.getterMgr.num("sensitivity") || 1
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(r.prototype, "deviation", {
        get: function() {
          return this.getterMgr.num("deviation") || 1
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(r.prototype, "clamped", {
        get: function() {
          return this.getterMgr.is("clamped")
        },
        enumerable: !1,
        configurable: !0
      }), r.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this.getterMgr = new t.GetterMgr, this._innerOffset = 0, this._paths = [], this._beyondOffsets = []
      }, r.prototype._isEnabled = function() {
        return !(!this.dragging && !this._autoAniDuration)
      }, r.prototype.doLoop = function() {
        if (this._isEnabled()) {
          var e = this._pointCurPos,
            n = this._pointEndPos;
          if (e != n) {
            var r, i = this._pointStartPos,
              o = this.duration,
              a = Date.now(),
              s = this._curMs,
              l = 0,
              u = this.ease || t.EASE.outCubic,
              p = e,
              c = a - s;
            if (this.dragging) l = n - e;
            else {
              if (p = this._autoStartPos, o = this._autoAniDuration, c = a - this._autoStartMs, null == p || !o || c >= o) return this._autoAniDuration = 0, void this._updateInnerOffset(n - i);
              u = this._autoEase, l = n - p
            }
            r = this._calcDistance(l, o, c, p, i, n, u), this._curMs = a, this._pointCurPos = this._pointStartPos + r, this._updateInnerOffset(r)
          }
        }
      }, r.prototype.move = function(t, e) {
        return !this.dragging && (this._autoStartPos = 0, this._pointStartPos = 0, this._pointEndPos = t, this._autoStartMs = Date.now(), this._autoAniDuration = e, !0)
      }, r.prototype._updateInnerOffset = function(t) {
        t != this._innerOffset && (this._innerOffset = t, this._onMove && this._onMove.call(this._onMoveCtx, t * this.sensitivity))
      }, r.prototype._calculate = function(e, n, r, i, o, a, s) {
        var l = i - n;
        if (Math.abs(l) <= this.deviation) return i - r;
        var u = t.NUM.clamp((e - o) / a, 0, 1);
        return s = s || t.EASE.outCubic, (n += t.NUM.lerp(0, l, s(u))) - r
      }, r.prototype._calcDistance = function(e, n, r, i, o, a, s) {
        if (r >= n || Math.abs(e) <= this.deviation) return a - o;
        s = s || t.EASE.outCubic;
        var l = t.NUM.clamp(r / n, 0, 1);
        return i + t.NUM.lerp(0, e, s(l)) - o
      }, r.prototype.stop = function() {
        var t = Date.now();
        this._curMs = t, this.dragging = !1, this._autoStartMs = 0, this._autoAniDuration = 0
      }, r.prototype.dragFrom = function(t) {
        var e = Date.now();
        this._curMs = e, this.dragging = !1, this._autoStartMs = 0, this._autoAniDuration = 0, this._pointStartPos = this._pointCurPos = this._pointEndPos = t || 0, this._paths.push(this._pointStartPos, e)
      }, r.prototype.dragEnd = function() {
        var t = Date.now(),
          e = this._pointCurPos;
        this._curMs = t, this.dragging = !1, this._pushPath(this._pointEndPos, t);
        var n = this._calculateSpeed(),
          r = 0,
          i = this.deceleration,
          o = this._beyondOffsets;
        o.length = 0;
        var a = 0;
        n && (a = n * (r = Math.abs(n / i)) / 2);
        var s = t,
          l = this.sensitivity,
          u = this._beyondOffsetsGetter;
        u && u(o, a * l), this._autoStartPos = e;
        var p = o.shift(),
          c = (o[0] || 0) / l,
          h = (o[1] || 0) / l;
        if (4 == o.length) {
          var f = o[3];
          return r = Math.min(1e3, Math.sqrt(Math.abs(2 * f / i))), this._pointEndPos = e + f, this._autoStartMs = s, this._autoAniDuration = r, void(this._paths.length = 0)
        }
        if (o.length && (c <= 0 || h <= 0)) {
          var d = 0,
            g = e + c,
            _ = e - h;
          p ? (d = _, h > 0 && h > -c && (d = g)) : (d = g, c > 0 && c > -h && (d = _)), this._pointEndPos = d;
          var y = d - e;
          y > 0 || (y = -y), r = Math.min(1e3, Math.sqrt(Math.abs(2 * y / i)))
        } else if (a) {
          var v = a > 0 ? Math.min(a, c) : -Math.min(-a, h);
          v != a && (r = Math.min(1e3, Math.sqrt(Math.abs(2 * v / i)))), this._pointEndPos = a > 0 ? e + Math.min(a, c) : e - Math.min(-a, h)
        } else s = 0;
        this._autoStartMs = s, this._autoAniDuration = r, this._paths.length = 0
      }, r.prototype.dragTo = function(t) {
        this._autoAniDuration = 0, this._pointEndPos = t, this.dragging = !0, this._pushPath(t, Date.now())
      }, r.prototype._pushPath = function(t, e) {
        var n = this._paths,
          r = n.length - 40;
        r > 0 && n.splice(0, r);
        for (var i = -1, o = n.length - 1; o >= 0; o--) {
          if (e - n[o] >= 100) {
            i = o;
            break
          }
          o--
        }
        i > 0 && n.splice(0, i + 1), n.push(t, e)
      }, r.prototype._calculateSpeed = function() {
        var e = this._paths,
          n = e.length;
        if (n < 2) return 0;
        var r = e[0],
          i = e[1],
          o = e[n - 2],
          a = e[n - 1] - i;
        return t.NUM.epsilon(a) ? 0 : (o - r) / a
      }, r.prototype.setBeyondOffsetsGetter = function(t) {
        this._beyondOffsetsGetter = t
      }, r.prototype.onMove = function(t, e) {
        this._onMove = t, this._onMoveCtx = e
      }, r
    }(t.Emitter), r.ScrollLogic = i, e(i.prototype, "mo.UI.ScrollLogic")
  }(s || (s = {})),
  function(t) {
    ! function(r) {
      function i(t) {
        t && (t.propagationStopped = !0)
      }
      r.isYUp = !0, r.setPos = function(t, e, n) {
        t && t.setPosition && t.setPosition(e, n)
      }, r.rm = function(t) {
        if (t) {
          var e = t.parent;
          e && e.removeChild(t)
        }
      }, r.stopPropagation = i;
      var o = function(t) {
        function e() {
          return null !== t && t.apply(this, arguments) || this
        }
        return n(e, t), e.prototype.ctor_b = function() {
          t.prototype.ctor_b.call(this), this._type2RecycledList = {}
        }, e.prototype.setCreator = function(t, e) {
          this._creator = t, this._creatorCtx = e
        }, e.prototype.onMount = function(t, e) {
          this._onMount = t, this._onMountCtx = e
        }, e.prototype.onUnmount = function(t, e) {
          this._onUnmount = t, this._onUnmountCtx = e
        }, e.prototype.onTransform = function(t, e) {
          this._onTransform = t, this._onTransformCtx = e
        }, e.prototype.onDestroyUi = function(t, e) {
          this._onDestroyUi = t, this._onDestroyUiCtx = e
        }, e.prototype.mount = function(t, e, n) {
          var r = t.type || "default",
            i = this._type2RecycledList,
            o = i[r] = i[r] || [],
            a = t.id,
            s = t.ui;
          if (s && s.$$cellType != r && (this._cellUIPool.unmount(t), t.ui = s = null), !s)
            for (var l = o.length - 1; l >= 0; l--) {
              var u = o[l];
              if (u.$$id == a || !e) {
                s = u, o.splice(l, 1), u.$$isFromRecycle = !0;
                break
              }
            }
          return s || e || ((s = this._creator.call(this._creatorCtx, r)).$$cellType = r), !!s && (t.ui = s, s.$$id = a, s.$$idx = t.idx, this._onMount.call(this._onMountCtx, t, this.container, n), !0)
        }, e.prototype.unmount = function(t) {
          var e = t.type || "default",
            n = t.ui;
          if (n) {
            var r = this._type2RecycledList,
              i = r[e] = r[e] || [];
            this._onUnmount.call(this._onUnmountCtx, t, this.container), t.ui = null, n && i.push(n)
          }
        }, e.prototype.transform = function(t, e, n, r, i) {
          t.ui && this._onTransform.call(this._onTransformCtx, t, this.container, e, n, r, i)
        }, e.prototype.dtor_b = function() {
          t.prototype.dtor_b.call(this);
          var e = this._type2RecycledList;
          for (var n in e) {
            var r = e[n];
            if (delete e[n], r)
              for (var i = 0, o = r.length; i < o; i++) {
                var a = r[i];
                a && this._onDestroyUi && this._onDestroyUi.call(this._onDestroyUiCtx, a)
              }
          }
        }, e
      }(t.Class);
      r.CellUIPool = o, e(o.prototype, "mo.UI.CellUIPool");
      var a = function(e) {
        function a() {
          return null !== e && e.apply(this, arguments) || this
        }
        return n(a, e), Object.defineProperty(a.prototype, "scrollLogic", {
          get: function() {
            return this._scrollLogic
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(a.prototype, "touchStater", {
          get: function() {
            return this._touchStater
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(a.prototype, "layout", {
          get: function() {
            return this._layout
          },
          enumerable: !1,
          configurable: !0
        }), a.prototype.setViewport = function(t, e) {
          this._layout.setViewport(t || 0, e || 0)
        }, Object.defineProperty(a.prototype, "draggable", {
          get: function() {
            return !!this._draggable
          },
          set: function(t) {
            this._draggable = !!t
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(a.prototype, "direction", {
          get: function() {
            return this._direction
          },
          set: function(t) {
            this._direction = t
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(a.prototype, "rowReverse", {
          get: function() {
            return this._layout.rowReverse
          },
          set: function(t) {
            this._layout.rowReverse = t
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(a.prototype, "colReverse", {
          get: function() {
            return this._layout.colReverse
          },
          set: function(t) {
            this._layout.colReverse = t
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(a.prototype, "rowSpacing", {
          get: function() {
            return this._layout.rowSpacing
          },
          set: function(t) {
            this._layout.rowSpacing = t
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(a.prototype, "colSpacing", {
          get: function() {
            return this._layout.colSpacing
          },
          set: function(t) {
            this._layout.colSpacing = t
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(a.prototype, "rowAlign", {
          get: function() {
            return this._layout.rowAlign
          },
          set: function(t) {
            this._layout.rowAlign = t
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(a.prototype, "cellAlign", {
          get: function() {
            return this._layout.cellAlign
          },
          set: function(t) {
            this._layout.cellAlign = t
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(a.prototype, "align", {
          get: function() {
            return this._layout.align
          },
          set: function(t) {
            this._layout.align = t
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(a.prototype, "lengthStartPadding", {
          get: function() {
            return this._layout.lengthStartPadding
          },
          set: function(t) {
            this._layout.lengthStartPadding = t
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(a.prototype, "lengthEndPadding", {
          get: function() {
            return this._layout.lengthEndPadding
          },
          set: function(t) {
            this._layout.lengthEndPadding = t
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(a.prototype, "thicknessStartPadding", {
          get: function() {
            return this._layout.thicknessStartPadding
          },
          set: function(t) {
            this._layout.thicknessStartPadding = t
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(a.prototype, "thicknessEndPadding", {
          get: function() {
            return this._layout.thicknessEndPadding
          },
          set: function(t) {
            this._layout.thicknessEndPadding = t
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(a.prototype, "contentThickness", {
          get: function() {
            return this._layout.contentThickness
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(a.prototype, "presetCount", {
          get: function() {
            return this._layout.presetCount
          },
          set: function(t) {
            this._layout.presetCount = t
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(a.prototype, "circular", {
          get: function() {
            return this._layout.circular
          },
          set: function(t) {
            this._layout.circular = t
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(a.prototype, "pinPosScalar", {
          get: function() {
            return this._layout.pinPosScalar
          },
          set: function(t) {
            this._layout.pinPosScalar = t
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(a.prototype, "rl4pdScalar", {
          get: function() {
            return this._layout.rl4pdScalar
          },
          set: function(t) {
            this._layout.rl4pdScalar = t
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(a.prototype, "attractionEnabled", {
          get: function() {
            return this._layout.attractionEnabled
          },
          set: function(t) {
            this._layout.attractionEnabled = t
          },
          enumerable: !1,
          configurable: !0
        }), a.prototype.setCellTypesGetter = function(t, e) {
          this._cellTypesGetter = t, this._cellTypesGetterCtx = e
        }, Object.defineProperty(a.prototype, "cellUIPool", {
          get: function() {
            return this._cellUIPool
          },
          enumerable: !1,
          configurable: !0
        }), a.prototype.ctor_b = function() {
          var n = this;
          e.prototype.ctor_b.call(this);
          var i = this;
          this._selectedList = [];
          var a = this._layout = new r.GridLayout,
            s = this._scrollLogic = new r.ScrollLogic,
            l = this._touchStater = new t.EvtStater,
            u = this._dragStater = new t.EvtStater;
          this._cellUIPool = new o, this._cellUIPool._gridLogic = this, this._padding = [0, 0, 0, 0], this._list = [], this._cellIdx2Id = {}, this._cellObjMap = {}, this._cellPosListenableIdxList = [], this._fadeInInfoMap = {}, this._fadeRowCount = 0, this.fadeInModes = 3, a.onUnmountCell(this._onUnmountCell, this), a.onMountCell(this._onMountCell, this), a.onCellPos(this._setCellPos, this), a.setCellSizeGetter(this._getCellSize, this), a.setEachCellThickness(this._eachCellThickness, this), a.onVisibleRangeChanged(this._onVisibleRangeChanged, this), a.setCellIdGetter(this._getCellId, this), a.onReset(this._onLayoutReset, this), s.onMove(this._onMove, this), l.onStart = function(t) {
            if (n.draggable) {
              a.linearLayout.autoChangeStandard = !1, a.linearLayout.setStandard2MiddleVisible(), n._checkLastTouched();
              var e = n._touchedIdxGetter;
              if (e) {
                var r = e.call(n._touchedIdxGetterCtx, t);
                if (null != r) {
                  n._lastTouchedIdx = r;
                  var o = i._getCellId(r);
                  if (null == o) n._lastTouchedIdx = null;
                  else {
                    var l = n._cellObjMap[o];
                    l && l.emitter.once("$$width", n._onCellWidth, n)
                  }
                }
              }
              n._stoppedByGridUpon = !1, a.bakeOffset(), u.reset(), s.stop(), n._checkPropagation(t), t.$$preGirdLogic = n
            }
          }, l.onEnd = function(t) {
            if (a.linearLayout.autoChangeStandard = !0, u.started) {
              if (!n.draggable || n._stoppedByGridUpon) return u.reset();
              u.end(t), t.type = "touch-cancel"
            } else {
              if (!n.draggable || n._stoppedByGridUpon) return;
              n._checkPropagation(t)
            }
            n._checkLastTouched()
          }, l.onIng = function(t) {
            if (n.draggable && !n._stoppedByGridUpon) {
              if (!u.isIng) {
                var e = t.$$preGirdLogic,
                  r = e && e._dragStater,
                  i = !r || !r.isIng;
                if (u.willStart) i ? (e && e._stopByGridUpon && e._stopByGridUpon(t), u.start(t)) : u.willStart = !1;
                else if (i) {
                  var o = t.getUILocation(),
                    a = t.getUIStartLocation();
                  Math.abs(0 == n.direction ? o.x - a.x : o.y - a.y) > 7 && (u.willStart = !0, e && e.direction == n.direction && (r.willStart = !1))
                }
              }
              u.started && u.ing(t), n._checkPropagation(t), t.$$preGirdLogic = n
            }
          }, l.onCancel = function(t) {
            if (a.linearLayout.autoChangeStandard = !0, u.started) {
              if (!n.draggable) return u.reset();
              u.cancel(t)
            } else n._checkPropagation(t);
            n._checkLastTouched()
          }, l.onReset = function() {
            u.reset(), n._checkLastTouched()
          }, u.onStart = function(t) {
            var e = t.getUILocation(),
              i = 0 == n.direction ? e.x : r.isYUp ? -e.y : e.y;
            s.dragFrom(i)
          }, u.onIng = function(t) {
            var e = t.getUILocation(),
              i = 0 == n.direction ? e.x : r.isYUp ? -e.y : e.y;
            s.dragTo(i)
          }, u.onEnd = function() {
            s.dragEnd()
          }, u.onCancel = function() {
            s.dragEnd()
          }, s.setBeyondOffsetsGetter((function(t, e) {
            a.calcBeyonds(t, e)
          }))
        }, a.prototype.setCellPosListenable = function(t) {
          t = t || [];
          var e = this._list,
            n = e && e.length,
            r = this._cellPosListenableIdxList;
          if (this._srcCellPosListenableIdxList = t, r.length = 0, n)
            for (var i = 0, o = t.length; i < o; i++) {
              var a = t[i];
              if (null != a) {
                var s = a;
                if ("string" == typeof a) {
                  if (!a.match(/^e:[\d]+$/)) continue;
                  s = n - 1 - parseInt(a.substring(2))
                }
                r.indexOf(s) < 0 && r.push(s)
              }
            }
        }, a.prototype.checkCellPosListener = function() {
          for (var t = this._cellPosListenableIdxList, e = this.layout, n = e.viewportLength, r = e.viewportThickness, i = 0, o = t.length; i < o; i++) {
            var a = t[i],
              s = this._gocCellObj(a);
            s && this.emit("ON_CELL_POS", s, this._list.length, n, r)
          }
        }, a.prototype._resetFadeIn = function() {
          this._fadeInInfoMap = {}, this._isFadeInWhenRefresh = !1
        }, a.prototype._addFadeIn = function(e, n, r, i) {
          var o = e.idx,
            a = this._layout.getRowIdx(o);
          if (!(a < 0)) {
            var s = this._fadeInInfoMap,
              l = s[a];
            l || (l = s[a] = {
              cellIdxList: [],
              effMs: 0
            }, this._fadeRowCount++);
            var u = l.cellIdxList;
            if (u.indexOf(o) < 0 && u.push(o), !l.effMs) {
              var p = i ? this._fadeRowCount - 1 : 0;
              l.effMs = Date.now() + r * p
            }
            this._fadeInStarted || (this._fadeInStarted = !0, t.tick(this._tickFadeIn, this))
          }
        }, a.prototype._rmFadeIn = function(t) {
          var e = t.idx,
            n = this._layout.getRowIdx(e);
          if (!(n < 0)) {
            var r = this._fadeInInfoMap,
              i = r[n];
            if (i) {
              var o = i.cellIdxList,
                a = o.indexOf(e);
              a >= 0 && o.splice(a, 1), o.length || delete r[n], t.emitter.setData({
                $fadeInScalar: 1,
                $fadeInState: 0
              })
            }
          }
        }, a.prototype._tickFadeIn = function() {
          var e = this._fadeInInfoMap,
            n = Date.now(),
            r = this._isFadeInWhenRefresh ? this.fadeIn4Refresh : this.fadeIn,
            i = r ? r.duration : 0,
            o = 0;
          for (var a in e) {
            o++;
            var s = e[a],
              l = s.cellIdxList,
              u = n - s.effMs,
              p = t.EASE.calc(u, r);
            u >= i && delete e[a];
            for (var c = 0, h = l.length; c < h; c++) {
              var f = l[c],
                d = this._cellObjMap[this._getCellId(f)];
              d && d.emitter.setData({
                $fadeInScalar: p
              })
            }
          }
          if (!o) {
            var g = this;
            this._fadeInStarted = !1, this._isFadeInWhenRefresh = !1, t.clearTick(this._tickFadeIn, this), this._layout.eachVisibleCell((function(t) {
              var e = g._cellObjMap[t];
              e && e.emitter.setData({
                $fadeInScalar: 1,
                $fadeInState: 0
              })
            }))
          }
        }, a.prototype._onUnmountCell = function(t) {
          var e = this,
            n = this._cellObjMap[t],
            r = this.layout;
          if (!n) return !1;
          n.visible = !1, n.virtualX = -1e4, n.virtualY = -1e4;
          var i = n.idx;
          return this._rmFadeIn(n), e._lastTouchedIdx != i ? (e._cellUIPool.unmount(n), this._cellPosListenableIdxList.indexOf(i) >= 0 && e.emit("ON_CELL_POS", n, this._list.length, r.viewportLength, r.viewportThickness)) : e._setCellPos(t, -1e4, -1e4, 0, 0), !0
        }, a.prototype._onMountCell = function(t, e, n, r) {
          var i = this,
            o = i._gocCellObj(t);
          if (o) {
            o.visible = !0, o.isPreset = !!r, o.mountDone = !1, r && (o.visible = !1, this._rmFadeIn(o));
            var a = i._cellUIPool.mount(o, n, r);
            if (a && r) {
              i._setCellPos(o.id, -1e4, -1e4, 0, 0, null, !0);
              var s = o.ui;
              s && !0 === s.visible && (s.visible = !1)
            }
            return !!a
          }
          return !1
        }, a.prototype._setCellPos = function(t, e, n, r, i, o, a) {
          var s = this.layout,
            l = this._cellObjMap[t];
          if (l) {
            var u = l.ui,
              p = l.isPreset,
              c = this.fadeInModes,
              h = this.fadeIn,
              f = this.fadeIn4Refresh,
              d = this._isRefreshing || this._isFadeInWhenRefresh,
              g = !d && h && 1 & c && h.duration,
              _ = d && f && 2 & c && f.duration,
              y = g || _,
              v = null;
            if (s.cellSiblingIdxDirty && (u && u.setSiblingIndex(s.cellSiblingIdx), s.increaseCellSiblingIdx()), a || p || !u || !1 !== u.visible || (u.visible = !0), !l.mountDone && !p)
              if (l.mountDone = !0, v = v || {}, !y || p) v.$fadeInScalar = 1, v.$fadeInState = 0;
              else {
                var m = d ? f.duration : h.duration,
                  C = d ? f.stepDelay : h.stepDelay;
                this._isFadeInWhenRefresh = d, v.$fadeInScalar = 0, v.$fadeInState = d ? 2 : 1, this._addFadeIn(l, m, C, d)
              } l.virtualX = e, l.virtualY = n, l.thickness = r, l.length = i;
            var b = e,
              I = n,
              M = r,
              O = i;
            0 == this.direction && (b = n, I = e, M = i, O = r), null != o && ((v = v || {}).$pinDistanceScalar = Math.abs(o), v.$pinDistanceSide = o > 0 ? 1 : -1), v && l.emitter.setData(v), this._cellUIPool.transform(l, b, I, M, O), this._cellPosListenableIdxList.indexOf(l.idx) >= 0 && this.emit("ON_CELL_POS", l, this._list.length, s.viewportLength, s.viewportThickness)
          }
        }, a.prototype._eachCellThickness = function(t) {
          for (var e = this._cellTypesGetter && this._cellTypesGetter.call(this._cellTypesGetterCtx) || [], n = {}, r = [], i = [], o = 0, a = e.length; o < a; o++) {
            var s = e[o];
            this._cellOriginSizeGetter.call(this._cellOriginSizeGetterCtx, s, r);
            var l = 0 != this.direction ? r[0] : r[1];
            l && (n[s] = l, i.indexOf(l) < 0 && i.push(l))
          }
          if (i.length > 1) {
            for (var u = this._list, p = [], c = 0, h = u.length; c < h; c++) {
              var f = u[c].$$cellType || "default";
              p.indexOf(f) < 0 && p.push(f)
            }
            for (var d = {}, g = 0, _ = p.length; g < _; g++) {
              var y = p[g];
              (a = n[y]) && (d[y] = a)
            }
            for (var v in n = d, i.length = 0, n) {
              var m = n[v];
              i.indexOf(m) < 0 && i.push(m)
            }
          }
          for (var C = 0, b = i.length; C < b; C++) t(i[C])
        }, a.prototype._onVisibleRangeChanged = function(t) {
          var e = this._list.length,
            n = e - 1;
          this.setData({
            isStartVisible: e && t.indexOf(0) >= 0,
            isEndVisible: e && t.indexOf(n) >= 0
          })
        }, a.prototype._onLayoutReset = function(t, e) {
          var n = this._cellObjMap,
            r = !!this.idName;
          for (var i in n) {
            var o = n[i];
            if (o) {
              if (t[i] || e[i]) {
                var a = !0;
                if (o.idMode != r) a = !1;
                else if (!r) {
                  var s = o.idx,
                    l = this._list[s];
                  l && l.$$cellType == o.type || (a = !1)
                }
                if (a) continue
              }
              delete n[i], this._cellUIPool.unmount(o)
            }
          }
        }, a.prototype._getCellId = function(t) {
          var e = this._list[t],
            n = this.idName,
            r = this._cellIdx2Id,
            i = r[t];
          return void 0 !== i || (null != (i = e ? n ? e[n] : t : null) && (i = (e.$$cellType || "default") + ":" + i), r[t] = i), i
        }, a.prototype._stopByGridUpon = function(t) {
          this._stoppedByGridUpon = !0
        }, a.prototype.setTouchedIdxGetter = function(t, e) {
          this._touchedIdxGetter = t, this._touchedIdxGetterCtx = e
        }, a.prototype._checkLastTouched = function() {
          var t = this._getCellId(this._lastTouchedIdx),
            e = this._cellObjMap[t];
          e && !e.visible && this._cellUIPool.mount(e, !1, !0), this._lastTouchedIdx = null
        }, a.prototype._getCellSize = function(t, e) {
          var n = this,
            r = n._gocCellObj(t);
          if (r) {
            var i = r.emitter.d,
              o = r.originSize,
              a = r.fullThick,
              s = i.$$width,
              l = i.$$height;
            return null == s && (s = o[0]), null == l && (l = o[1]), 0 != n.direction ? (e[0] = s, e[1] = l) : (e[0] = l, e[1] = s), a && (e[0] = n._layout.thickness), !1
          }
        }, a.prototype._gocCellObj = function(e) {
          var n = this,
            r = n._cellObjMap,
            i = n._list[e];
          if (!i) return null;
          var o = this._getCellId(e);
          if (null == o) return null;
          var a = r[o],
            s = !!n.idName;
          if (!a || a.id == o && a.type == i.$$cellType || (n._cellUIPool.unmount(a), a.emitter.destroy(), delete r[o], a = null), a) a.idx != e && (a.dataDirty = !0), a.idx = e, a.idMode = s;
          else {
            a = r[o] = {
              id: o,
              idx: e,
              idMode: s,
              ui: null,
              type: i.$$cellType,
              originSize: [],
              emitter: new t.Emitter,
              fullThick: !!i.$$fullThick,
              visible: !1,
              virtualX: 0,
              virtualY: 0,
              thickness: 0,
              length: 0
            };
            var l = i.$$cellType || "default",
              u = a.originSize;
            this._cellOriginSizeGetter.call(this._cellOriginSizeGetterCtx, l, u), i.$$idx = e, i.interactive = !0, i.$$originWidth = u[0], i.$$originHeight = u[1], i.$$pressed = !1, a.emitter.setData(i), delete i.$$idx, delete i.interactive, delete i.$$originWidth, delete i.$$originHeight, delete i.$$pressed, a.emitter.on("$$width", this._onCellWidth, this), a.emitter.on("$$height", this._onCellHeight, this)
          }
          return a.dataDirty && (i.$$idx = e, i.$$pressed = !1, a.emitter.setData(i), delete i.$$pressed, a.emitter.setData({
            $$selected: !1
          }), a.dataDirty = !1), a
        }, a.prototype._onCellWidth = function() {
          var t = arguments[arguments.length - 1];
          t && 1 != this.direction && this._refreshCellLength(t.data.$$idx)
        }, a.prototype._onCellHeight = function() {
          var t = arguments[arguments.length - 1];
          t && 1 == this.direction && this._refreshCellLength(t.data.$$idx)
        }, a.prototype._refreshCellLength = function(t) {
          if (!(t < 0 || t >= this._list.length)) {
            var e = [];
            this._getCellSize(t, e), e[1] && this.layout.changeCellLength(t, e[1])
          }
        }, a.prototype._clearCellObjMap = function() {
          var t = this._cellObjMap;
          for (var e in t) {
            var n = t[e];
            delete t[e], n && (this._cellUIPool.unmount(n), n.emitter.offAll())
          }
        }, a.prototype._onMove = function(t) {
          var e = this._layout;
          e.setOffset(t) && e.update()
        }, a.prototype.setList = function(t, e) {
          this.scrollLogic.stop();
          var n = "boolean" == typeof e ? {
              dontResetPos: e
            } : e || {},
            r = this.fadeIn4Refresh,
            i = this.fadeInModes;
          this._isRefreshing = !0, this._resetFadeIn(), this._isFadeInWhenRefresh = !!(r && r.duration && 2 & i), this._selectedList.length = 0, t = this._list = t || [];
          var o = this._layout;
          this.setCellPosListenable(this._srcCellPosListenableIdxList);
          var a = this._cellObjMap,
            s = {};
          this._cellIdx2Id = {};
          for (var l = 0, u = t.length; l < u; l++) {
            var p = this._getCellId(l);
            null != p && (s[p] = l)
          }
          var c = [];
          for (var h in a) {
            var f = a[h];
            if (f) {
              var d = s[h];
              null == d ? (this._cellUIPool.unmount(f), f.emitter.destroy(), delete a[h]) : (f.idx = d, f.dataDirty = !0, f.visible && c.push(h))
            }
          }
          if (o.oldVisibleCellIdList = c, o.setRange(0, t.length - 1), n.dontResetPos) o.linearLayout.checkStandard(), o.setDirty(), o.update(), o.rePos();
          else {
            var g = n.initCellIdx,
              _ = n.initCellPos,
              y = n.initRelativeType;
            _ = _ || 0, t[g = g || 0] || (g = 0, _ = 0, y = 0), this.moveTo(g, _, y)
          }
          return this.defaultSelectedIdx >= 0 && this.clickIdx(this.defaultSelectedIdx), this.checkCellPosListener(), this._isRefreshing = !1, !0
        }, Object.defineProperty(a.prototype, "size", {
          get: function() {
            return this._list.length
          },
          enumerable: !1,
          configurable: !0
        }), a.prototype.getCellData = function(t) {
          return this._list[t]
        }, a.prototype.move = function(t, e, n) {
          return this.moveTo(t, e, n)
        }, a.prototype.moveTo = function(t, e, n, r) {
          null == n && (n = this.relativeType);
          var i = this._layout;
          if (r > 0) {
            var o = i.linearLayout;
            i.bakeOffset();
            var a = i.getDistance2FirstVisible(t),
              s = o.visiblePosList[0],
              l = i.calcPos(o.visibleIdxList[0], e, n) - s - a;
            this.scrollLogic.move(l, r)
          } else i.moveTo(t, e, n), i.setOffset(0), this.update()
        }, a.prototype.scrollTo = function(t, e, n, r) {
          this.moveTo(e, n, r, t)
        }, a.prototype.setCellOriginSizeGetter = function(t, e) {
          this._cellOriginSizeGetter = t, this._cellOriginSizeGetterCtx = e
        }, a.prototype.update = function() {
          this.ready && this._layout.update()
        }, a.prototype.$setPressedByIdx = function(t, e) {
          var n = this._gocCellObj(t);
          n && n.emitter.setData({
            $$pressed: !!e
          })
        }, a.prototype.clickIdx = function(t) {
          this.selectIdx(t, !0)
        }, a.prototype.selectIdx = function(e, n) {
          if (!(null == e || e < 0 || e >= this._list.length)) {
            var r = this._gocCellObj(e);
            if (r) {
              var i = this._selectedList,
                o = !0;
              if (!r.emitter.data.$$unselectable) {
                if (this.multiSelect) {
                  var a = i.indexOf(e);
                  a >= 0 ? (i.splice(a, 1), o = !1) : i.push(e)
                } else {
                  for (var s = 0; s < i.length; s++) {
                    var l = i[s];
                    if (l != e) {
                      var u = this._gocCellObj(l);
                      u && u.emitter.setData({
                        $$selected: !1
                      })
                    }
                  }
                  i.length = 0, i.push(e)
                }
                r.emitter.setData({
                  $$selected: o
                }), n && !t.EDITOR && this._onCellClick && this._onCellClick(e, r.emitter, r.ui)
              }
            }
          }
        }, a.prototype.unselectIdx = function(t) {
          if (!(null == t || t < 0 || t >= this._list.length)) {
            var e = this._gocCellObj(t);
            if (e) {
              var n = this._selectedList,
                r = n.indexOf(t);
              r >= 0 && n.splice(r, 1), e.emitter.setData({
                $$selected: !1
              })
            }
          }
        }, a.prototype.onCheckStopPropagation = function(t) {
          this._stopPropagationChecker = t
        }, a.prototype._checkPropagation = function(t) {
          this._stopPropagationChecker(t) && i(t)
        }, a.prototype.onCellClick = function(t) {
          this._onCellClick = t
        }, a.prototype.dtor_a = function() {
          e.prototype.dtor_a.call(this), this._cellUIPool.destroy()
        }, a.prototype.changeCellSize = function(t, e, n) {
          var r = this._gocCellObj(t);
          r && r.emitter.setData({
            $$width: e,
            $$height: n
          })
        }, a
      }(t.Emitter);
      r.GridLogic = a, e(a.prototype, "mo.UI.GridLogic")
    }(t.UI || (t.UI = {}))
  }(s || (s = {})),
  function(t) {
    var r, i;
    i = function(e) {
      function i() {
        var n = this;
        (n = e.call(this) || this).cellCfgList = [new r.CellCfg];
        var i = n,
          o = n._logic = new t.UI.GridLogic,
          a = o.cellUIPool;
        return o.setCellOriginSizeGetter(n._onGetCellOriginSize, n), o.onCheckStopPropagation((function(t) {
          return t && t.eventPhase === c.Event.AT_TARGET && t.target === n.node
        })), o.onCellClick((function(t, e, n) {
          if (r.valid(i) && i.onCellClick) {
            var o = i.owner.proxy,
              a = o[i.onCellClick];
            a ? a.call(o, t, e, n, i) : r.warn("[" + i.onCellClick + "] is not a function in " + o.__className)
          }
        })), o.setCellTypesGetter((function() {
          for (var t = [], e = i.cellCfgList, n = 0, r = e.length; n < r; n++) {
            var o = e[n].type,
              a = o ? o.split(":")[0] : o;
            t.push(a || "default")
          }
          return t
        })), o.setTouchedIdxGetter((function(e) {
          var n = e.target,
            r = null;
          return t.TREE.walkUp(n, (function(t) {
            return "CellRoot" == t.name && t.$gridLogicHashCode == o.hashCode && (r = t.$$idx, !0)
          })), r
        })), t.__define(a, "container", (function() {
          return i.skin
        }), (function() {})), a.setCreator(n._createCell, n), a.onMount(n._onMountCell, n), a.onUnmount(n._onUnmountCell, n), a.onTransform(n._onTransformCell, n), a.onDestroyUi(n._onDestroyUi, n), n
      }
      return n(i, e), Object.defineProperty(i.prototype, "logic", {
        get: function() {
          return this._logic
        },
        enumerable: !1,
        configurable: !0
      }), i.prototype._initDD = function() {
        var t = r.uiMgr.createNode("container"),
          e = t.addComponent("cc.Widget"),
          n = this;
        this._setSkin(t), e.alignMode = c.Widget.AlignMode.ALWAYS, e.isAlignLeft = e.isAlignRight = e.isAlignTop = e.isAlignBottom = !0, e.left = e.right = e.top = e.bottom = 0, this.node.on(c.Node.EventType.SIZE_CHANGED, (function() {
          var t = r.valid(n) && n.logic;
          n._sizeDirty = !0, n._updateViewport(), t && t.layout.refresh()
        }))
      }, i.prototype._onGetCellOriginSize = function(t, e) {
        var n = this.cellCfgList;
        if (e[0] = e[1] = 0, !n || !n.length) return !1;
        for (var r = 0, i = n.length; r < i; r++) {
          var o = n[r],
            a = o.type,
            s = a ? a.split(":")[0] : a;
          if (s == t || !s && "default" == t) {
            var l = o.prefab,
              u = 0,
              p = 0;
            if (l) {
              var c = l.data,
                h = c && c.getComponent("cc.UITransform");
              h && (u || (u = h.width), p || (p = h.height))
            }
            return e[0] = u, e[1] = p, !1
          }
        }
        return !1
      }, i.prototype._createCell = function(t) {
        var e = this,
          n = r.uiMgr.createNode("CellRoot"),
          i = this.cellCfgList,
          o = i ? i.length : 0,
          a = n.addComponent("cc.Widget");
        n.$gridLogicHashCode = this.logic.hashCode, a.isAlignLeft = a.isAlignTop = !0, a.left = a.top = 0;
        for (var s = 0; s < o; s++) {
          var l = i[s],
            u = l.type,
            p = u ? u.split(":") : u,
            h = p ? p[0] : u;
          if (h == t || !h && "default" == t) {
            var f = l.prefab;
            if (!f) break;
            var d = p && p[1],
              g = n.addComponent("Wgt");
            n.hideFlags = c.CCObject.Flags.AllHideMasks, d && (g.proxyClass = d), g.owner = e, g._prefab = f;
            break
          }
        }
        var _ = n.getComponent(r.ClickListener);
        return _ || (_ = n.addComponent(r.ClickListener)), _.onPress((function() {
          e.logic.$setPressedByIdx(n.$$idx, _.pressed)
        })), _.listener = function() {
          e.logic.clickIdx(n.$$idx)
        }, n
      }, i.prototype._onMountCell = function(t, e, n) {
        if (r.valid(this) && r.valid(e)) {
          var i = t.ui,
            o = r.valid(i) ? i.getComponent(r.Wgt) : null;
          if (o && (o.$canEnterCell = !n, o.mount(t.emitter, !0)), !1 === i.visible && (i.visible = !0), i.parent || e.addChild(i), o) {
            o.proxy;
            var a = o.entered;
            n ? o.$exitCell() : a && o.$enterCell()
          }
        }
      }, i.prototype._onUnmountCell = function(e, n) {
        if (r.valid(this)) {
          var i = e.ui,
            o = r.valid(i) ? i.getComponent(r.Wgt) : null;
          if (o && o.proxy && t.__doPhase(o.proxy, "_onRecycle"), n && i) {
            !0 === i.visible && (i.visible = !1);
            var a = i.parent;
            a && a.removeChild(i)
          }
        }
      }, i.prototype._onTransformCell = function(e, n, i, o, a, s) {
        if (r.valid(this) && r.valid(n)) {
          var l = e.ui;
          if (r.valid(l)) {
            r.helper.setSize(l, a, s);
            var u = l.getComponent("cc.Widget");
            u && (u.left = i, u.top = o, t.EDITOR || u.updateAlignment())
          }
        }
      }, i.prototype._onDestroyUi = function(t) {
        t.destroy()
      }, i.prototype._onList = function(t) {
        if (r.valid(this)) {
          this.refreshCfg();
          var e = (t = t || [])[0],
            n = this.data,
            i = {
              dontResetPos: !(!e || !e.$$dontResetGridContentPos),
              initCellIdx: n.initCellIdx,
              initCellPos: n.initCellPos,
              initRelativeType: n.initRelativeType
            };
          this.logic.setList(t, i)
        }
      }, Object.defineProperty(i.prototype, "list", {
        get: function() {
          return this.data.list || []
        },
        set: function(t) {
          this.setData({
            list: t
          })
        },
        enumerable: !1,
        configurable: !0
      }), i.prototype._updateViewport = function() {
        var t = this.node._uiProps.uiTransformComp,
          e = 0,
          n = 0;
        t && (e = t.width, n = t.height, 0 == this.direction && (e = t.height, n = t.width)), this._logic.setViewport(e, n)
      }, i.prototype.refreshCfg = function() {
        if (r.valid(this)) {
          var t = this.logic,
            e = this.padding || [];
          t.idName = this.idName, t.presetCount = this.presetCount || 0, t.multiSelect = this.multiSelect, t.defaultSelectedIdx = this.defaultSelectedIdx, t.direction = this.direction, t.draggable = !!this.draggable, t.rowReverse = !!this.rowReverse, t.colReverse = !!this.colReverse, t.rowSpacing = this.rowSpacing, t.colSpacing = this.colSpacing, t.align = this.align, t.rowAlign = this.rowAlign, t.cellAlign = this.cellAlign, t.lengthStartPadding = e[0] || 0, t.lengthEndPadding = e[1] || 0, t.thicknessStartPadding = e[2] || 0, t.thicknessEndPadding = e[3] || 0, t.circular = !!this.circular, t.pinPosScalar = this.pinPosScalar || 0, t.rl4pdScalar = this.rl4pdScalar || 0, t.attractionEnabled = !!this.attractionEnabled, t.fadeIn = this.fadeIn, t.fadeIn4Refresh = this.fadeIn4Refresh, this._updateViewport()
        }
      }, i.prototype._onLoad_b = function() {
        e.prototype._onLoad_b.call(this);
        var t = this.node,
          n = c.Node.EventType,
          r = this.logic,
          i = r.touchStater;
        this.refreshCfg(), r.setList(this.data.list), r.ready = !0, r.update(), this.ddWgt.on("list", this._onList, this), t.on(n.TOUCH_START, i.start, i, !0), t.on(n.TOUCH_END, i.end, i, !0), t.on(n.TOUCH_MOVE, i.ing, i, !0), t.on(n.TOUCH_CANCEL, i.cancel, i, !0)
      }, i.prototype._unregisterTouchEvents = function() {
        var t = this.node,
          e = c.Node.EventType,
          n = this.logic.touchStater;
        t.off(e.TOUCH_START, n.start, n, !0), t.off(e.TOUCH_END, n.end, n, !0), t.off(e.TOUCH_MOVE, n.ing, n, !0), t.off(e.TOUCH_CANCEL, n.cancel, n, !0)
      }, i.prototype.update = function(t) {
        if (this.logic.scrollLogic.doLoop(), this._sizeDirty) {
          var e = this.logic.layout;
          this._sizeDirty = !1, this._updateViewport(), e.refresh()
        }
      }, i.prototype._onDestroy_b = function() {
        e.prototype._onDestroy_b.call(this), this._unregisterTouchEvents(), this.logic.destroy()
      }, i
    }((r = t.CC || (t.CC = {})).Wgt), r.Grid = i, e(i.prototype, "mo.CC.Grid")
  }(s || (s = {})), "undefined" == typeof globalThis && ("undefined" != typeof window ? window.globalThis = window : "undefined" != typeof global && (global.globalThis = global)), "undefined" == typeof global && (globalThis.global = globalThis);
for (r = 0, i = (f = ["mo", "moe", "CONST", "modosdk", "G", "egret", "moegret", "mocs"]).length; r < i; r++) {
  o = f[r];
  globalThis[o] = globalThis[o] || {}
}
var h;
s = globalThis.mo, globalThis.moe, l = globalThis.CONST, u = globalThis.modosdk, p = globalThis.G, globalThis.moegret, globalThis.mocs, globalThis.env, globalThis.egret, globalThis.eui, c = globalThis.cc, globalThis.jsb;
! function(r) {
  var i, o;
  i = r.GUIDE || (r.GUIDE = {}), o = function(e) {
    function o() {
      return null !== e && e.apply(this, arguments) || this
    }
    return n(o, e), Object.defineProperty(o.prototype, "id", {
      get: function() {
        return this.cfg.id
      },
      enumerable: !1,
      configurable: !0
    }), Object.defineProperty(o.prototype, "grpId", {
      get: function() {
        var t = this.id.split("_");
        return parseInt(t[0])
      },
      enumerable: !1,
      configurable: !0
    }), Object.defineProperty(o.prototype, "cmdIndex", {
      get: function() {
        var t = this.id.split("_");
        return parseInt(t[1])
      },
      enumerable: !1,
      configurable: !0
    }), o.prototype._doBaseCondition = function() {
      return !0
    }, o.prototype.canExec = function(t) {
      var e = this;
      return !(e.mgr.paused || !t || !e.mgr.isLayerActive(t) || !e.mgr.doBaseCondition(e) || (e.layer = t, (!i.booleanHandler.$handle(e.cfg.condition, e, !0) || !e._handleActions() || e.mgr.hasHighPriorityExecing(e.id)) && (e.layer = null, 1)))
    }, o.prototype._onAction = function() {
      this.actionState = 2, this.exec(this.mgr.getLayer(this.cfg.layer))
    }, o.prototype._handleActions = function() {
      var t = this;
      if (2 == t.actionState) return !0;
      if (1 == t.actionState) return !1;
      var e = i.actionHandler.$handle(t.cfg.actions, t, null);
      return !0 === e || null == e || (t.actionState = 1, t._actionListened || (t._actionListened = e, r.emitter.on(e, t._onAction, t)), !1)
    }, Object.defineProperty(o.prototype, "execing", {
      get: function() {
        return this._execing
      },
      enumerable: !1,
      configurable: !0
    }), o.prototype._handleEndType = function() {
      var t = this,
        e = t.cfg.endType,
        n = t.cfg.id;
      4 == e || null == e ? r.nextTick((function() {
        r.nextTick((function() {
          t.destroyed || (t.close(), t.mgr.initCmd(n, !1))
        }))
      })) : 2 == e ? t.doNext() : 1 == e && t.close()
    }, o.prototype._show = function() {
      var e = this;
      if (!e._execing) {
        e._doingStopTouch || (e.mgr.stopTouch(), e._doingStopTouch = !0);
        var n = e.cfg;
        i.beforeHandler.$handleAsync(n.beforeShow, e, (function(o) {
          var a = e.mgr;
          if (o) {
            if ("string" != typeof o && "number" != typeof o || (o = [o + ""]), e.close(), o instanceof Array)
              for (var s = 0; s < o.length; ++s) {
                var l = e.mgr.getCmdId(o[s], e.grpId);
                a.initCmd(l, !1)
              }
          } else if (!e._handlePause()) {
            var u = e._execing;
            if (e._execing = !0, !a.checkPriority(e.id)) {
              var p = e.id;
              return e.toSleep = !0, e.close(), void r.nextTick((function() {
                a.initCmd(p, !1)
              }))
            }
            if (!u) {
              r.emitter.on("exit:" + n.layer, e._handleEndType, e);
              var c = e.mgr.getUIClass(n.type),
                h = e.mgr.getUIClassConfig(n.type),
                f = {
                  cmd: e
                },
                d = i.trayHandler.$handle(n.tray, e, null);
              d && ("string" == typeof d ? f.tray = e.layer[d] : "object" == t(d) && (f.tray = d));
              var g = c.show(f, h || {});
              if (a && a.emit("ON_CMD_SHOWN", f), e.destroyed) g.close && g.close();
              else {
                e.ui = g, g.cmd = e;
                var _ = n.layer,
                  y = e._onInactivated;
                i.inactivatedEmitter.off(_, y, e), i.inactivatedEmitter.on(_, y, e), e._doingStopTouch && (e.mgr.resumeTouch(), e._doingStopTouch = !1), i.afterHandler.$handle(n.afterShow, e, !1)
              }
            }
          }
        }))
      }
    }, o.prototype._handlePause = function() {
      var t = this,
        e = t.mgr,
        n = t.id;
      if (e.paused) {
        t.toSleep = !0, t.close();
        var r = e._recovers;
        return r && r.indexOf(n) < 0 && r.push(n), !0
      }
      return !1
    }, o.prototype.exec = function(t) {
      this.canExec(t) && this._show()
    }, Object.defineProperty(o.prototype, "doNextExeced", {
      get: function() {
        return this._doNextExeced
      },
      enumerable: !1,
      configurable: !0
    }), o.prototype.doNext = function() {
      var t = this;
      if (t._execing) {
        var e = t.cfg,
          n = t.mgr;
        i.beforeHandler.$handleAsync(e.beforeNext, t, (function() {
          if (!t._handlePause() && t._execing) {
            t._execing = !1, t._doNextExeced = !0;
            var r = t.ui;
            r && r.close(), n.gotoNext(t), i.afterHandler.$handle(e.afterNext, t, !1)
          }
        }))
      }
    }, o.prototype.close = function() {
      var t = this,
        e = t.ui;
      delete t.mgr.cmdMap[t.id], e && e.close(), t._doingStopTouch && (t.mgr.resumeTouch(), t._doingStopTouch = !1), t.toSleep || t.mgr.refreshPriorityNextTick(), t.destroy()
    }, o.prototype._onActivated = function() {
      this.destroyed || this.exec(this.mgr.getLayer(this.cfg.layer))
    }, o.prototype._onInactivated = function() {
      var t = this,
        e = t.id;
      t.destroyed || t._doNextExeced || (t.close(), r.nextTick((function() {
        t._doNextExeced || t.mgr.setCmd(r.D.get("c_guide", e))
      })))
    }, o.prototype._onRefreshEvent = function() {
      var t = this,
        e = t.mgr,
        n = t.cfg,
        r = n.id,
        o = r.split("_")[0],
        a = i.guideIdHandler.$handle(n.judge, t, null);
      if (null == a || a == r || o + "_" + a == r) t.exec(e.getLayer(n.layer));
      else if ("e" == a) t.close();
      else {
        t.close();
        for (var s = (a += "").split(","), l = 0; l < s.length; ++l) {
          var u = e.getCmdId(s[l], o);
          u != r && e.initCmd(u, !1)
        }
      }
    }, o.prototype.initEvents = function() {
      var t = this,
        e = t.cfg.layer,
        n = t.cfg.refreshEvent;
      t._eventsInited || (t._eventsInited = !0, i.activatedEmitter.on(e, t._onActivated, t), !t._refreshEventListened && n && (t._refreshEventListened = !0, r.emitter.on(n, t._onRefreshEvent, t)))
    }, o.prototype.rmEvents = function() {
      var t = this,
        e = t.cfg.layer,
        n = t.cfg.refreshEvent;
      t._eventsInited = !1, t._actionListened && r.emitter.off(t._actionListened, t._onAction, t), i.activatedEmitter.off(e, t._onActivated, t), i.inactivatedEmitter.off(e, t._onInactivated, t), n && (r.emitter.off(n, t._onRefreshEvent, t), t._refreshEventListened = !1), r.emitter.off("exit:" + e, t._handleEndType, t)
    }, o.prototype._onBeforeLayerVisible = function() {}, o.prototype.dtor_a = function() {
      e.prototype.dtor_a.call(this);
      var t = this,
        n = t.mgr,
        r = n.cmdMap;
      delete r[t.id], t.rmEvents(), t._doingStopTouch && (t.mgr.resumeTouch(), t._doingStopTouch = !1);
      var i = t.ui;
      delete t.layer, delete t.ui, i && i.destroy && i.destroy();
      var o = t.cfg.linkedGuides;
      if (o)
        for (var a = 0, s = o.length; a < s; ++a) {
          var l = n.getCmdId(o[a], t.grpId),
            u = r[l];
          delete r[l], u && u.close()
        }
    }, o.prototype.getNode = function() {
      var e = this,
        n = e.cfg;
      if (!e.layer) return null;
      var r = i.nodeHandler.$handle(n.node, e, null);
      return r ? "object" == t(r) ? r : e.mgr.getChildOfLayer(e.layer, r) : null
    }, o.prototype.getRectNode = function() {
      var e = this,
        n = e.cfg;
      if (!e.layer) return null;
      var r = i.nodeHandler.$handle(n.rectNode, e, null);
      return r ? "object" == t(r) ? r : e.mgr.getChildOfLayer(e.layer, r) : e.getNode()
    }, o
  }(r.Emitter), i.Cmd = o, e(o.prototype, "mo.GUIDE.Cmd")
}(s || (s = {})),
function(t) {
  var r, i;
  r = t.GUIDE || (t.GUIDE = {}), i = function(e) {
    function r() {
      return null !== e && e.apply(this, arguments) || this
    }
    return n(r, e), r.prototype.ctor_b = function() {
      e.prototype.ctor_b.call(this), this._map = {}
    }, r.prototype.set = function(t, e, n) {
      this._map[t] = {
        func: e,
        ctx: n
      }
    }, r.prototype._parse = function(e) {
      if (!e) return null;
      var n = e.split(":"),
        r = [],
        i = n[1];
      if (null != i)
        for (var o = i.split(","), a = 0, s = o.length; a < s; a++) r.push(t.STR.parseNumOrStr(o[a]));
      return {
        name: n[0],
        params: r
      }
    }, r.prototype.$handle = function(t, e, n) {
      var r = this._parse(t);
      if (r) {
        var i = r.name,
          o = this._map[i];
        return o ? o.func.call(o.ctx, r.params, e) : i
      }
      return n
    }, r.prototype.$handleAsync = function(t, e, n) {
      var r = this._parse(t);
      if (r) {
        var i = this._map[r.name];
        if (i) return i.func.call(i.ctx, r.params, e, n), !0
      }
      return n(), !1
    }, r
  }(t.Emitter), r.CfgHandler = i, e(i.prototype, "mo.GUIDE.CfgHandler"), r.booleanHandler = new i, r.actionHandler = new i, r.beforeHandler = new i, r.afterHandler = new i, r.nodeHandler = new i, r.guideIdHandler = new i, r.trayHandler = new i
}(s || (s = {})),
function(t) {
  t.genBGs("guideEnabled", !0), t.genBGs("guidePriorityEnabled", !1)
}((h = s || (s = {})).PROJ || (h.PROJ = {})),
function(t) {
  ! function(r) {
    r.activatedEmitter = new t.Emitter, r.inactivatedEmitter = new t.Emitter;
    var i = function(e) {
      function i() {
        var t = this;
        return (t = e.apply(this, arguments) || this)._toRefreshPriorityNextTick = !1, t
      }
      return n(i, e), i.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this);
        var n = t.emitter;
        this._uiClassMap = {}, this.cmdMap = {}, this._recovers = [], this._pauseCount = 0, this._resumeEvents = [], this.route = "gs.usr.updateGuide", this.route_arg_key = "guideId", this._cmdIdsToSaveList = [], this._tmpIds0 = [], this._tmpIds1 = [], n.on("pauseGuide", this._onPause, this), n.on("resumeGuide", this._onResume, this), n.on("checkGuide", this.check, this)
      }, i.prototype.registerUI = function(t, e, n) {
        this._uiClassMap[t] = {
          clazz: e,
          config: n
        }
      }, i.prototype.getUIClass = function(t) {
        var e = this._uiClassMap[t];
        return e && e.clazz
      }, i.prototype.getUIClassConfig = function(t) {
        var e = this._uiClassMap[t];
        return e && e.config
      }, i.prototype.getCmdId = function(t, e) {
        return null == t ? null : 1 == (t += "").split("_").length ? e + "_" + t : t
      }, i.prototype.initCmd = function(e, n, i) {
        void 0 === n && (n = !0);
        var o = this;
        if (!o.finished && !o.cmdMap[e]) {
          var a = t.D.get("c_guide", e);
          if (a) {
            var s = null,
              l = a.revert,
              u = !1,
              p = e.split("_")[0];
            if (n)
              if (l) {
                if ("n" != l && "e" != l) {
                  var c = new r.Cmd;
                  c.mgr = o, c.cfg = a, null != (s = r.guideIdHandler.$handle(l, c, null)) && e != (s = o.getCmdId(s, p)) && (u = !0, delete o.cmdMap[e], o.initCmd(s, !1))
                }
              } else {
                var h = e.split("_")[0] + "_0";
                e != h && (u = !0, delete o.cmdMap[e], o.initCmd(h, n))
              } u || o.setCmd(a, i)
          }
        }
      }, i.prototype.setCmd = function(t, e) {
        var n = this,
          i = t.id,
          o = i.split("_")[0];
        if (!n.cmdMap[i]) {
          var a = new r.Cmd;
          a.mgr = n, a.cfg = t;
          var s = r.guideIdHandler.$handle(t.judge, a, null);
          if (null == s || s == i || o + "_" + s == i) {
            n.cmdMap[i] = a;
            var l = n.getLayer(t.layer);
            if (a.initEvents(), a.exec(l), a.destroyed) return;
            var u = t.linkedGuides || [];
            (e = e || []).push(i);
            for (var p = 0; p < u.length; ++p) {
              var c = n.getCmdId(u[p], o);
              i != c && (e.indexOf(c) >= 0 || n.initCmd(c, !1, e))
            }
            return a
          }
          if ("e" == s);
          else
            for (var h = (s += "").split(","), f = 0; f < h.length; ++f) {
              var d = n.getCmdId(h[f], o);
              d != i && n.initCmd(d, !1)
            }
        }
      }, i.prototype.gotoNext = function(e) {
        var n, i = this,
          o = e.cfg,
          a = e.grpId,
          s = e.cmdIndex,
          l = i._cmdIdsToSaveList,
          u = [],
          p = r.guideIdHandler.$handle(o.next, e, null);
        p && "e" != p && (n = (p + "").split(",")), n || (p = a + "_" + (s + 1), t.D.get("c_guide", p) || (p = a + 1 + "_0"), n = [p]), e.destroy();
        for (var c = [], h = 0, f = n.length; h < f; ++h) {
          var d = i.getCmdId(n[h], a),
            g = t.D.get("c_guide", d);
          u.push(d), g && c.push(g)
        }
        u.length > 0 && l.push(u);
        for (var _ = 0, y = c.length; _ < y; _++) i.setCmd(c[_]);
        if (l.length > 0) {
          if (u = l[l.length - 1], i._onSaveCmdIds_func) i._onSaveCmdIds_func.call(i._onSaveCmdIds_ctx, u);
          else {
            var v = {};
            v[i.route_arg_key] = u[0], (i.netMgr || t.NET.gsMgr).request(i.route, v, (function() {}))
          }
          l.length = 0
        }
      }, i.prototype.onSaveCmdIds = function(t, e) {
        this._onSaveCmdIds_func = t, this._onSaveCmdIds_ctx = e
      }, i.prototype.getLayer = function(e) {
        return t.handlerMgr.run("mo.GUIDE.getLayer", [e])
      }, i.prototype.isLayerActive = function(e) {
        return t.handlerMgr.run("mo.GUIDE.isLayerActive", [e])
      }, i.prototype.getChildOfLayer = function(e, n) {
        return t.handlerMgr.run("mo.GUIDE.getChildOfLayer", [e, n])
      }, i.prototype.onBaseCondition = function(t) {
        this._onBaseCondition = t
      }, i.prototype.doBaseCondition = function(t) {
        return !this._onBaseCondition || this._onBaseCondition(t)
      }, i.prototype._onPause = function() {
        var t = this;
        if (t._pauseCount++, 1 == t._pauseCount) {
          t.paused = !0;
          var e = t.cmdMap,
            n = Object.keys(e),
            r = t._recovers;
          r.length = 0;
          for (var i = t._resumeEvents, o = 0, a = n.length; o < a; ++o) {
            var s = n[o],
              l = e[s],
              u = l.cfg.actions;
            u && 2 == l.actionState && i.indexOf(u) < 0 && i.push(u), l ? l.execing && (l.toSleep = !0, l.close(), r.push(s)) : delete e[s]
          }
        }
      }, i.prototype._onResume = function() {
        var e = this;
        if (e._pauseCount--, 0 == e._pauseCount) {
          e._pauseCount = 0;
          var n = e._recovers;
          e.paused = !1;
          for (var r = 0, i = n.length; r < i; ++r) e.initCmd(n[r], !1);
          e.refresh(), n.length = 0
        }
        for (var o = e._resumeEvents; o.length > 0;) t.emitter.emit(o.shift())
      }, i.prototype.refresh = function() {
        var t = this,
          e = t.cmdMap,
          n = t._recovers;
        for (var r in e)
          if (n.indexOf(r) < 0) {
            var i = e[r];
            i.exec(t.getLayer(i.cfg.layer))
          }
      }, i.prototype.reset = function() {
        var t = this.cmdMap;
        for (var e in this._recovers.length = 0, t) {
          var n = t[e];
          n && (n.toSleep = !0, n.close())
        }
        this.paused = !1, this._pauseCount = 0, this.finished = !1
      }, i.prototype.dtor_a = function() {
        e.prototype.dtor_a.call(this);
        var n = t.emitter;
        n.off("pauseGuide", this._onPause, this), n.off("resumeGuide", this._onResume, this), n.off("checkGuide", this.check, this)
      }, i.prototype.check = function() {
        var e = this,
          n = e.cmdMap;
        for (var r in n) {
          var i = n[r];
          if (!i || i.destroyed || i.doNextExeced) delete n[r];
          else {
            var o = i.layer || e.getLayer(i.cfg.layer),
              a = e.isLayerActive(o);
            i.layer ? a || (i.close(), t.nextTick(function() {
              var e = this.cmd;
              e.doNextExeced || e.mgr.setCmd(t.D.get("c_guide", this.guideId))
            }.bind({
              cmd: i,
              guideId: i.cfg.id
            }))) : a && i.exec(o)
          }
        }
      }, i.prototype.stopTouch = function() {}, i.prototype.resumeTouch = function() {}, i.prototype.hasCmdExecing = function() {
        var t = this.cmdMap;
        for (var e in t) {
          var n = t[e];
          if (n && !n.destroyed && n.execing) return !0
        }
        return !1
      }, i.prototype._sortByPriority = function(t) {
        var e = this.cmdMap;
        t.sort((function(t, n) {
          var r = e[t],
            i = e[n];
          return (r.cfg.priority || 0) >= (i.cfg.priority || 0) ? 1 : 0
        }))
      }, i.prototype.checkPriority = function(e) {
        if (!t.PROJ.guidePriorityEnabled) return !0;
        var n = this.cmdMap,
          r = n[e];
        if (!r || r.destroyed) return !1;
        var i = this._tmpIds0,
          o = this._tmpIds1,
          a = r.cfg.priority || 0;
        for (var s in i.length = o.length = 0, n)
          if (e != s) {
            var l = n[s],
              u = l.cfg.priority || 0;
            l.execing && (u > a ? i.push(s) : o.push(s))
          } var p = !o.length;
        if (i.length) {
          var c = [].concat(i);
          this._sortByPriority(c);
          for (var h = 0, f = c.length; h < f; h++) {
            var d = n[c[h]],
              g = d.cfg.id;
            d.toSleep = !0, d.close(), this.initCmd(g, !1)
          }
        }
        return p
      }, i.prototype.hasHighPriorityExecing = function(e) {
        if (!t.PROJ.guidePriorityEnabled) return !1;
        var n = this.cmdMap,
          r = n[e];
        if (!r || r.destroyed) return !1;
        var i = r.cfg.priority || 0;
        for (var o in n)
          if (e != o) {
            var a = n[o];
            if (a && !a.destroyed && a.execing && (a.cfg.priority || 0) <= i) return !0
          } return !1
      }, i.prototype.refreshPriorityNextTick = function() {
        if (t.PROJ.guidePriorityEnabled) {
          var e = this;
          e._toRefreshPriorityNextTick || (e._toRefreshPriorityNextTick = !0, console.log("+++refreshPriorityNextTick+++"), t.nextTick((function() {
            e._toRefreshPriorityNextTick = !1, e.refreshPriority()
          })))
        }
      }, i.prototype.refreshPriority = function() {
        if (t.PROJ.guidePriorityEnabled && !this.paused) {
          console.log("+++refreshPriority+++");
          var e = this.cmdMap,
            n = [];
          for (var r in e)(o = e[r]) && !o.execing && n.push(r);
          this._sortByPriority(n);
          for (var i = 0, o = n.length; i < o; i++) {
            var a = e[n[i]];
            a && a.exec(this.getLayer(a.cfg.layer))
          }
        }
      }, i
    }(t.Emitter);
    r.Mgr = i, e(i.prototype, "mo.GUIDE.Mgr")
  }(t.GUIDE || (t.GUIDE = {}))
}(s || (s = {})),
function(t) {
  ! function(r) {
    t.handlerMgr.register("mo.GUIDE.getLayer", (function(e) {
      return t.CC.Wgt.getInView(e)
    })), t.handlerMgr.register("mo.GUIDE.isLayerActive", (function(e) {
      return t.CC.Wgt.isActiveInView(e)
    })), t.handlerMgr.register("mo.GUIDE.getChildOfLayer", (function(e, n) {
      if (!n || !e) return null;
      for (var r = n.split("."), i = 0, o = r.length; i < o; i++) {
        var a = r[i],
          s = e.findFirst(a);
        if (!s) return e.clearFirstNodeCache(a), null;
        if (i == o - 1) return s;
        if (!(e = s.getComponent(t.CC.Wgt))) return null
      }
      return null
    })), t.emitter.on("ON_WGT_IN_VIEW", (function(e) {
      t.emitter.emit("checkGuide")
    })), t.emitter.on("ON_WGT_OUT_VIEW", (function(e) {
      t.emitter.emit("checkGuide")
    }));
    var i = function(e) {
      function r() {
        return null !== e && e.apply(this, arguments) || this
      }
      return n(r, e), r.show = function(t, e) {
        e = e || {};
        var n = new this;
        return e.prefab && (n.prefab = e.prefab), n.cmd = t.cmd, t.tray && (n.tray = t.tray), n.show(), n
      }, r.prototype.show = function() {
        if (!this._shown) {
          this._shown = !0;
          var e = this,
            n = this.prefab,
            r = t.CC.touch,
            i = this.wrapEmitter(r),
            o = this.cmd;
          i.on("BEGIN_0", this._onBegin_0), i.on("MOVE_0", this._onMove_0), i.on("END_0", this._onEnd_0), i.on("CANCEL_0", this._onCancel_0), n ? t.CC.uiMgr.show(this.prefab, {
            data: {
              cmd: o
            },
            tray: this.tray || "guide",
            cb: function(n, r) {
              r && (e._uiId = r.uiId, o.destroyed && t.CC.uiMgr.close(r.uiId))
            }
          }) : t.warn("引导类型【%s】没有指定prefab", o.cfg.type)
        }
      }, r.prototype._isEvtIn = function(e, n) {
        if (!n) return !1;
        var r = e.getUILocation();
        return t.CC.helper.isIn(n, r.x, r.y)
      }, r.prototype.close = function() {
        this._shown && (this._shown = !1, this.unwrapEmitter(t.CC.touch), t.CC.uiMgr.close(this._uiId))
      }, r.prototype._isEvtFromGuideView = function(e) {
        var n = e.target,
          r = !1,
          i = t.CC.uiMgr.infoScene;
        if (!i) return r;
        var o = i.getTray("guide"),
          a = o && o.node,
          s = this._uiId;
        return t.TREE.walkUp(n, (function(t) {
          if (t == a || t.$uiId == s) return r = !0, !0
        })), r
      }, r.prototype._onBegin_0 = function(e) {
        var n = this,
          r = n.cmd,
          i = n._target;
        if (i) {
          n._target = null;
          var o = i.getComponent(t.CC.ClickListener);
          o && o.emitter.offCtx(n)
        }
        if (n._canStart = !1, !this._isEvtFromGuideView(e)) {
          var a = r.getRectNode();
          if (a)
            if (i = r.getNode(), n._canStart = this._isEvtIn(e, i || a)) {
              if (i) {
                var s = i.getComponent(t.CC.ClickListener);
                s ? (s.emitter.on("ON_TAP", n._onTargetTap, n), n._target = i) : (n._canStart = !1, t.warn("引导【" + r.id + "】的目标节点没有绑定ClickListener！"), r.cfg.penetrable || (e.propagationStopped = !0))
              }
            } else r.cfg.penetrable || (e.propagationStopped = !0);
          else t.warn("引导【%s】为能找到rectNode", r.id)
        }
      }, r.prototype._onMove_0 = function(t) {
        this._canMove || this.cmd.cfg.penetrable || (t.propagationStopped = !0)
      }, r.prototype._onEnd_0 = function(t) {
        if (!this._isEvtFromGuideView(t)) {
          var e = this.cmd;
          if (this._canStart) {
            if (!this._target) {
              var n = e.getRectNode();
              this._isEvtIn(t, n) && e.doNext()
            }
          } else e.cfg.penetrable || (t.propagationStopped = !0)
        }
      }, r.prototype._onCancel_0 = function(t) {}, r.prototype._onTargetTap = function() {
        this.cmd.doNext()
      }, r
    }(t.Class);
    r.UIProxy = i, e(i.prototype, "mo.GUIDE.UIProxy");
    var o = function(e) {
      function r() {
        return null !== e && e.apply(this, arguments) || this
      }
      return n(r, e), r.prototype._onLoad_b = function() {
        e.prototype._onLoad_b.call(this);
        var n = this;
        this.master.update = function(e) {
          var r = n.node,
            i = n.skin;
          if (r && i) {
            var o = n.d.cmd,
              a = o && o.getRectNode();
            if (a) {
              var s = t.CC.helper.posTo(a, i);
              n.setDataOnly({
                targetVisible: !!s,
                targetX: s ? s.x : 0,
                targetY: s ? s.y : 0
              })
            }
          }
        }
      }, r.prototype._tap_btn_next = function() {
        this.data.cmd.doNext()
      }, r
    }(t.CC.PWgt);
    r.PGuide_base = o, e(o.prototype, "mo.GUIDE.PGuide_base")
  }(t.GUIDE || (t.GUIDE = {}))
}(s || (s = {})),
function(t) {
  ! function(t) {
    t.genBGs("takeOver"), t.genVGs("loginRetryCount"), t.genVGs("sdk_env")
  }(t.PROJ || (t.PROJ = {}))
}(s || (s = {})),
function(t) {
  ! function(e) {
    t.LOG.initLogger(t.SDK, "mo.SDK"), t.LOG.setLvl("mo.SDK", 3);
    var n = {};
    e.register = function(t, e) {
      n[t] = e
    }, e.sdkId = 1e4, e.isDev = function() {
      return 1e4 != e.sdkId
    }, e.create = function() {
      var r = n[e.sdkId];
      if (!r) throw t.STR.format("请先注册sdkId为【%s】的Sdk类！", e.sdkId);
      var i = new r;
      return i.sdkId = e.sdkId, t.emitter.emit("ON_CREATE_SDK", i), i
    }, e.initConfig = function(t) {
      u && u.initConfig && u.initConfig(t)
    }
  }(t.SDK || (t.SDK = {}))
}(s || (s = {})),
function(t) {
  var r, i;
  r = t.SDK || (t.SDK = {}), i = function(e) {
    function i() {
      return null !== e && e.apply(this, arguments) || this
    }
    return n(i, e), i.prototype._getMD = function() {
      return window.modosdk
    }, i.prototype._wrapOpt = function(t) {
      var e = {
        apiOpt: t = t || {}
      };
      return t.$jhType ? e.jhType = t.$jhType : t.$jh && (e.jhType = "default"), delete t.$jhType, delete t.$jh, e
    }, i.prototype._doApi = function(e, n, i, o, a) {
      var s = this._wrapOpt(i),
        l = null,
        u = null;
      s.jhType && (l = t.JH.getCtrl(s.jhType)) && (u = s.jhId = l.show()), e.run(n, s, (function(t, e) {
        if (l && u && l.close(u), o) return o.apply(a, arguments);
        t && (r.error(t), e && r.error(e))
      }))
    }, i.prototype.run = function(t, e, n, r) {
      this._doApi(this._api_run, t, e, n, r)
    }, i.prototype.query = function(t, e, n, r) {
      this._doApi(this._api_run, "query_" + t, e, n, r)
    }, i.prototype.has = function(t) {
      return this._api_has.has(t)
    }, i.prototype.isOpened = function(t) {
      return this._api_isOpened.has(t)
    }, i.prototype.isEnabled = function(t) {
      return this.has(t) && this.isOpened(t)
    }, i.prototype.checkHas = function(t, e) {
      this._api_has.registerHas(t, {
        check: e
      })
    }, i.prototype.checkOpened = function(t, e) {
      this._api_has.registerHas(t, {
        check: e
      })
    }, i.prototype._initCurrency = function() {
      this._area2Currency = {
        EUR: "EUR",
        UK: "GBP",
        CN: "CNY",
        HK: "HKD",
        TW: "TWD",
        DE: "EUR",
        LU: "EUR",
        CY: "EUR",
        AT: "EUR",
        GR: "EUR",
        IT: "EUR",
        LV: "EUR",
        SK: "EUR",
        SI: "EUR",
        BE: "EUR",
        FR: "EUR",
        IE: "EUR",
        EE: "EUR",
        LT: "EUR",
        FI: "EUR",
        NL: "EUR",
        PT: "EUR",
        ES: "EUR",
        JP: "JPY",
        KR: "KRW",
        TH: "THB",
        RU: "RUB",
        VN: "VND",
        PH: "PHP",
        IN: "INR",
        MY: "MYR",
        ID: "IDR",
        KZ: "KZT",
        SG: "SGD",
        AU: "AUD",
        GB: "GBP",
        CA: "CAD",
        PL: "PLN",
        ZA: "ZAR",
        BR: "BRL",
        SA: "SAR",
        AE: "AED",
        EG: "EGP",
        QA: "QAR",
        TR: "TRY",
        IL: "ILS",
        PS: "ILS"
      }
    }, i.prototype.ctor_b = function() {
      var n = this;
      e.prototype.ctor_b.call(this);
      var i = this;
      i._initCurrency(), i.gwStorage = new t.Storage, i.gsStorage = new t.Storage, i.storage = new t.Storage, i._onl = [], i._onm = {}, i.roleInfo = {}, i.canPay = i.canShowPayAct = !t.SYS.isIOS;
      var o = i._getMD();
      o.registerUi("jh", {
        show: function() {
          return {
            _jhId: t.JH.show(),
            close: function() {
              t.JH.close(this._jhId)
            }
          }
        }
      }), o.emitter.on("ON_EVENT", (function(e, n) {
        "netChanged" == e && t.chgNetStatus(n.isConnected, n.networkType), i.emit(e, n)
      }));
      var a = {
          exitApp: "exit"
        },
        s = this._api_run = new t.Api,
        l = this._api_has = new t.Api,
        u = this._api_isOpened = new t.Api;
      s.registerHas("*", (function(t) {
        return n.isEnabled(t)
      })), l.registerHas("*", (function(t) {
        var e = 0 == t.indexOf("query_") ? t.substring("query_".length) : t;
        return o.has(a[e] || e)
      })), u.registerHas("*", (function(t) {
        var e = 0 == t.indexOf("query_") ? t.substring("query_".length) : t;
        return o.isOpened(a[e] || e)
      })), s.register("*", (function(t, e, n) {
        if (0 == t.indexOf("query_") && o.query) return o.query(t.substring("query_".length), e.apiOpt, n);
        o.run(t, e.apiOpt, n)
      })), s.register("init", {
        before: function(e, n, r) {
          i.emit("ON_INITING"), i.inited = !1, t.emitter.emit("tagPhase", "initSdk", null);
          var o = n.apiOpt;
          t.PROJ.modoGameId && (o.gameId = t.PROJ.modoGameId), o.gameName = t.PROJ.sdkGameName, o.gameVersion = t.PROJ.version, r()
        }
      }), s.registerFilter("init", (function(e, n, r, a, s) {
        o.emitter.on("onHasReady", (function() {
          i.emit("ON_HAS_READY")
        }));
        var l = i.getInitData(),
          u = l.env;
        l.gameArea && t.PROJ.handleAreaEnvCfg(l.gameArea, u) || t.PROJ.handleEnvCfg(u), r ? i.emit("ON_INIT_FAIL", a) : (i.inited = !0, i.emit("ON_INITED")), t.emitter.emit("tagPhase", "initSdk", r ? 0 : 1), s(r, a), r || t.timer.tick((function(t) {
          try {
            this.isEnabled("frameCount") && this.run("timeInterval", {
              dt: t
            })
          } catch (t) {}
        }))
      })), s.register("login", {
        before: function(e, n, r) {
          i.token = null;
          var o = i.getInitData(),
            a = n.msBeforeLogin = t.DATE.now();
          i.emit("ON_BEFORE_SDK_LOGIN", {
            sdkId: i.sdkId,
            chnId: o.chnId,
            msBeforeLogin: a
          }), t.emitter.emit("tagPhase", "loginSdk", null), r()
        }
      }), s.registerFilter("login", (function(e, n, o, a, s) {
        if (t.emitter.emit("tagPhase", "loginSdk", o ? 0 : 1), o) return i.emit("ON_CLIENT_LOGIN_FAIL", a), i.emit("ON_LOGIN_FAIL"), s(90041);
        (a = a || {}).$ms = t.DATE.now();
        var l = i.getInitData(),
          u = i.getAppInfo().equipmentInfo,
          p = {
            sdkId: i.sdkId,
            chnId: l.chnId,
            params: a,
            msBeforeLogin: n.msBeforeLogin,
            msAfterLogin: t.DATE.now(),
            osType: t.SYS.osType
          };
        u.deviceId && (p.deviceId = u.deviceId), null != u.isSimulator && (p.isSimulator = u.isSimulator ? 1 : 0), i.emit("ON_AFTER_SDK_LOGIN", p), t.JH.reset();
        var c = t.JH.show();
        t.emitter.emit("tagPhase", "loginGw", null), i._loginServer(t.PROJ.loginRetryCount || 5, p, (function(e, n) {
          t.JH.close(c);
          var o = (n = n || {}).acc,
            a = n.accTot || {};
          a.data && (o = a.data);
          var l = n.$other || {};
          if (l.ms_sto && (t.DATE.__standardTimezoneOffsetMs = l.ms_sto), l.ms && t.DATE.setStandard(l.ms), e || t.OBJ.isEmpty(o)) return i.emit("ON_LOGIN_FAIL"), t.emitter.emit("tagPhase", "loginGw", 0), s(90042);
          var u = l.token || n.token,
            p = a.isNew || l.isNewAcc || n.isNewAcc;
          i.token = u, i.emit("ON_LOGIN_RESULT", n);
          var h = o.id;
          try {
            var f = o.createTime || o.cTime;
            if (f && (f = f instanceof Date ? new Date(t.DATE.getTime(f)) : new Date(f)), p) {
              var d = {};
              d.accountid = h, d.createTime = f, i.run("accountCreate", d)
            }
            var g = {};
            g.accountid = h, g.createTime = f, i.run("accountLogin", g)
          } catch (t) {
            r.error(t)
          }
          i.emit("ON_LOGIN_SUCCESS", n), t.emitter.emit("tagPhase", "loginGw", 1), s()
        }))
      })), s.registerFilter("roleLogin", (function(t, e, r, i, o) {
        o(), n._refreshCanPay(e.apiOpt.lvl)
      }))
    }, i.prototype._refreshCanPay = function(e) {
      var n = this;
      if (t.SYS.isIOS) {
        var r = {
          level: e || 0
        };
        n.query("showPayPage", r, (function(t) {
          n.canPay = !t
        })), n.query("showVipPage", r, (function(t) {
          n.canShowPayAct = !t
        }))
      }
    }, i.prototype.getAppInfo = function() {
      try {
        var t = this._getMD().getAppInfo(),
          e = t.equipmentInfo = t.equipmentInfo || {},
          n = window.CCB,
          i = n && n.appInfo;
        if (i)
          for (var o = [
              [e, {
                equipmentModel: "equipmentModel",
                equipmentBrand: "equipmentBrand",
                deviceId: "deviceId",
                os: "os",
                osVersion: "osVersion",
                cpuType: "cpuType",
                ram: "ram",
                screenWidth: "screenWidth",
                screenHeight: "screenHeight",
                netWorkType: "netWorkType",
                isSimulator: "isSimulator"
              }],
              [t, {
                packageName: "packageName",
                appVersion: "packageVersion",
                appVersionCode: "appVersionCode",
                appVersionNum: "appVersionNum",
                sysLanguage: "language",
                sysLang: "language",
                userLanguage: "userLang",
                networkCountryCode: "networkCountryCode"
              }]
            ], a = 0; a < o.length; a++) {
            var s = o[a],
              l = s[0],
              u = s[1];
            for (var p in u) {
              var c = u[p];
              null == l[p] && null != i[c] && (l[p] = i[c])
            }
          }
        return t
      } catch (t) {
        return r.error(t), {}
      }
    }, i.prototype.getInitData = function() {
      var e = this._getMD().getInitData(),
        n = t.OBJ.merge({
          gameId: e.gameid,
          sdkId: this.sdkId,
          chnId: parseInt(e.channelid)
        }, e);
      return t.PROJ.takeOver && t.PROJ.sdk_env && (n.env = t.PROJ.sdk_env), n
    }, i.prototype.getLoginData = function() {
      var e = this._getMD().getAccountInfo() || {},
        n = t.OBJ.merge({
          sdkToken: e.token
        }, e);
      return n.inviter = n.inviter || {}, n
    }, i.prototype._loginServer = function(e, n, r) {
      var i = this;
      if (!i._lss) return e <= 0 ? (i.emit("ON_SERVER_LOGIN_FAIL"), r("登录GW服务器失败！", null)) : ((i.gwNetMgr || t.NET.gwMgr).request("gw.index.login", n, (function(t) {
        i._lss || (i._lss = !0, r(null, t))
      })), void t.setTimeout((function() {
        i._loginServer(e - 1, n, r)
      }), 5e3))
    }, i.prototype.checkLogin = function(e) {
      if (t.PROJ.takeOver) return t.SYS.api.run("closeLoading", {}), void t.emitter.emit("SdkTakeOverScene", this, e);
      this.run("login", {}, e)
    }, i.prototype.report_roleCreate = function(t) {
      var e = {
        accountid: t.aid,
        roleid: t.uid,
        rolename: t.nick,
        serverid: t.gsId,
        serverindex: t.gsIdx,
        servername: t.gsName,
        createTime: t.createTime
      };
      t.did && (e.roledid = t.did), this.run("roleCreate", e)
    }, i.prototype.report_roleLogin = function(t) {
      this.roleInfo = t;
      var e = {
        accountid: t.aid,
        roleid: t.uid,
        rolename: t.nick,
        serverid: t.gsId,
        serverindex: t.gsIdx,
        servername: t.gsName,
        rolelevel: t.lvl,
        vip: t.vip,
        createTime: t.createTime
      };
      t.did && (e.roledid = t.did), this.run("roleLogin", e)
    }, i.prototype._checkPayByMoney = function(t, e) {
      this._payByMoneyChecker ? this._payByMoneyChecker.call(this._payByMoneyChecker_ctx, t, e) : e(null, {})
    }, i.prototype.setPayByMoneyChecker = function(t, e) {
      this._payByMoneyChecker = t, this._payByMoneyChecker_ctx = e
    }, i.prototype._jumpToRchgMoney = function(e) {
      this._rchgMoneyJumper ? this._rchgMoneyJumper.call(this._rchgMoneyJumper_ctx, e) : t.MSG.show("Set jumper please!")
    }, i.prototype.setRchgMoneyJumper = function(t, e) {
      this._rchgMoneyJumper = t, this._rchgMoneyJumper_ctx = e
    }, i.prototype.pay = function(e, n) {
      var i = this;
      if (!i.canPay) return n && n("当前平台不能充值！"), t.MSG.show("当前平台不能充值！");
      var o = e.rchgId,
        a = e.type,
        s = e.value,
        l = e.ext,
        u = e.useBalance;
      if (!t.D.has("c_recharge", o) && !t.D.has("c_rchg", o)) return t.MSG.show("缺少充值表配置！");
      var p = null,
        c = !1,
        h = !1,
        f = !1,
        d = 0,
        g = e.method;
      t.CHAIN.then((function(n, r) {
        i._checkPayByMoney(e, (function(e, n) {
          e && t.MSG.show(e), r(e, n)
        }))
      })).then((function(e, n) {
        return h = (e = e || {}).useMoney, f = e.moneyEnough, c = e.cancel, d = e.count, c || !h || f ? n() : (h = !1, void i.run("canPay", {
          rechargeId: o
        }, (function(e, r) {
          if (e) return t.MSG.show(e), n(e);
          (r = r || {}).can || (c = !0, i._jumpToRchgMoney(o)), n()
        })))
      })).then((function(t, n) {
        if (c) return n();
        var r = {
          rchgId: o,
          type: a,
          value: s,
          ext: l
        };
        h && (r.useMoney = !0, d >= 1 && (r.useMoneyCount = d)), e.requestFriendPayment && (r.requestFriendPayment = !0), i.gsNetMgr.waitWithErr("gs.sdk.checkRchg", r, (function(t) {
          n(null, t)
        }), n)
      })).then((function(n, l) {
        if (c) return l();
        var f = t.JH.show(),
          d = !1,
          _ = function() {
            d || t.JH.close(f), d = !0
          };
        t.setTimeout((function() {
          _()
        }), 5e3);
        var y = i.roleInfo,
          v = null;
        null != s && (v = s + "");
        var m = {
          id: o,
          orderno: n.orderNo,
          sign: n.sign,
          rechargeType: a,
          rechargeTypeValue: v,
          subjectName: e.subjectName,
          displayName: e.displayName,
          ext: n.ext
        };
        if (y && (m.serverid = y.gsId, m.serverindex = y.gsIdx, m.servername = y.gsName, m.rolename = y.nick, m.roleid = y.uid, m.accountid = y.aid, y.did && (m.roledid = y.did)), n.subjectName && (m.subjectName = n.subjectName), n.maybeFirst && (m.maybeFirst = 1), n.biOpt && (m.biOpt = n.biOpt), h) return r.log(m), void i.gsNetMgr.requestWithErr("gs.sdk.payByMoney", m, (function() {
          _(), p = n.orderNo, l()
        }), (function(t) {
          _(), l(t)
        }));
        m.useBalance = u, e.requestFriendPayment && (m.requestFriendPayment = !0), m.method = g, m.onPayDlgShown = function() {
          _()
        }, r.log(m), i._pay(m, (function(e) {
          _(), e ? t.MSG.show(e) : p = n.orderNo, l(e)
        }))
      })).end((function(t) {
        p && (!i._onm[p] && i._onl.indexOf(p) < 0 && i._onl.push(p), i.startPolling(h)), t && r.error(t), n && n(t)
      }))
    }, i.prototype._pay = function(t, e) {
      var n = this;
      n._doApi(this._api_run, "pay", t, (function(t, r) {
        e(t, r), n.emit("ON_SDK_PAY_RSP", r)
      }))
    }, i.prototype._sendGoods = function(e) {
      var n = this;
      (n.gsNetMgr || t.NET.gsMgr).requestWithErr("gs.sdk.sendGoods", {}, (function(t) {
        var r = !1,
          i = (t = t || {}).orderNoList;
        if (!i && t.rchgTot) {
          var o = t.rchgTot.rchgList;
          if (o && o.length) {
            i = [];
            for (var a = 0, s = o.length; a < s; a++) {
              var l = o[a];
              l && l.orderNo && i.push(l.orderNo)
            }
          }
        }
        if (i && i.length) {
          for (var u = n._onl, p = 0, c = i.length; p < c; p++) {
            var h = i[p],
              f = u.indexOf(h);
            n._onm[h] = !0, f >= 0 && u.splice(f, 1)
          }
          0 == u.length && (r = !0), n.emit("ON_SEND_GOODS", t)
        }
        e(null, r)
      }), e)
    }, i.prototype.startPolling = function(e, n, i) {
      var o = this;
      o._pIdx = 0;
      var a = [2, 2, 2, 2, 2, 4, 4, 4, 4, 4, 5, 10, 20, 30, 60, 600, 1800, 3610],
        s = o._onl;
      if (t.clearInterval(o._pInvId), o._pInvId = null, n)
        for (var l = 0, u = n.length; l < u; l++) {
          var p = n[l];
          !o._onm[p] && s.indexOf(p) < 0 && s.push(p)
        }
      if (i || s.length) {
        ! function n() {
          if (t.clearInterval(o._pInvId), o._pInvId = null, !i && !a[o._pIdx]) return o._pIdx = 0, void r.log("stop interval");
          o._pInvId = t.setInterval((function() {
            o._sendGoods((function(n, i) {
              if ((e || i) && (t.clearInterval(o._pInvId), o._pInvId = null), n) return r.error(n)
            })), o._pIdx++, e || n()
          }), 1e3 * a[o._pIdx])
        }()
      }
    }, i.prototype.setLvl = function(t) {
      this.run("setRoleLevel", {
        level: t
      }), this._refreshCanPay(t)
    }, i.prototype.setVip = function(t) {
      this.run("setRoleVip", {
        vip: t
      })
    }, i.prototype.tagEvent = function(t) {
      this.run("tagEvent", {
        eventName: t
      })
    }, i.prototype.getTodayMin = function() {
      return this._getMD().getTodayMin()
    }, i.prototype.takeOver = function(e, n, r) {
      var i = this,
        o = {
          sdkId: i.sdkId,
          adminName: e,
          adminPwd: n
        };
      (i.gwNetMgr || t.NET.gwMgr).waitWithErr("gw.index.takeOver", o, (function(e) {
        var n = (e = e || {}).acc,
          o = e.$other || {};
        if (o.ms_sto && (t.DATE.__standardTimezoneOffsetMs = o.ms_sto), o.ms && t.DATE.setStandard(o.ms), t.OBJ.isEmpty(n)) return t.MSG.show("请返回acc数据！");
        var a = o.token || e.token;
        i.token = a, i.emit("ON_LOGIN_RESULT", e), i.emit("ON_LOGIN_SUCCESS", e), r && r()
      }), r)
    }, i.prototype.registerUi = function(t, e) {
      this._getMD().registerUi(t, e)
    }, i.prototype.dtor_b = function() {
      e.prototype.dtor_b.call(this), t.clearInterval(this._pInvId)
    }, i.prototype.getCurrency = function() {
      if (!t.PROJ.isHaiWai) return "BYTEDANCE_MINI_GAME" == t.SYS.mgPlatform && t.SYS.isIOS ? "P_DOUBI" : "CNY";
      var e = "USD";
      if (this.inited) {
        var n = this._tmp_area;
        n || ((n = this.getInitData().area) && (n = n.toUpperCase()), this._tmp_area = n), e = this._area2Currency[n]
      }
      return e || "USD"
    }, i.prototype.getCost = function(e) {
      var n = this.getCurrency(),
        i = t.D.get("c_rchg", e);
      if (!i) return r.error("Can not find rchgId:" + e), null;
      var o = n,
        a = "cost_" + o.toLowerCase(),
        s = i[a];
      return null == s && null == (s = i[a = "cost_" + (o = t.PROJ.isHaiWai ? "USD" : "CNY").toLowerCase()]) ? (r.error("Get cost failed: rchgId:" + e + ", currency:" + n), null) : {
        value: s,
        currency: o
      }
    }, i
  }(t.Emitter), r.Sdk = i, e(i.prototype, "mo.SDK.Sdk"), r.register(1e4, i)
}(s || (s = {})),
function(t) {
  ! function(t) {
    t.genVGs("sdk_has", {}), t.genVGs("sdk_opened", {}), t.genBGs("moniPay"), t.genVGs("autoacc")
  }(t.PROJ || (t.PROJ = {}))
}(s || (s = {})),
function(t) {
  t.DEV_SDK_TXT = {
    msg_accCntEmpty: "账号不能为空！",
    msg_pwdErr: "两次密码输入不一致！",
    msg_loginFailed: "账号登录失败！",
    msg_notEnough: "信息不完整！",
    msg_moniPayDisabled: "未开启模拟充值！",
    lbl_acc: "账号：",
    lbl_pwd: "密码：",
    lbl_pwd2: "密码确认：",
    btn_register: "注册",
    btn_login: "登陆",
    btn_cancel: "取消"
  }, s.OBJ.merge(t.DEV_SDK_TXT, window.__DEV_SDK_TXT)
}(l || (l = {})),
function(t) {
  ! function(r) {
    var i = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return n(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._rspListMap = {}, this.registerHas("*", (function() {
          return !0
        }))
      }, e.prototype.addRsp = function(t, e) {
        var n = this._rspListMap;
        (n[t] = n[t] || []).push(e)
      }, e.prototype.getRspList = function(t) {
        for (var e = this._rspListMap[t] || [], n = !1, r = !1, i = 0; i < e.length; i++) e[i].err ? n = !0 : r = !0;
        return n || e.push({
          err: -99999,
          label: "默认失败",
          desc: "代码自动添加的模拟结果，请根据接口情况进行添加！"
        }), r || e.push({
          result: {},
          label: "默认成功",
          desc: "代码自动添加的模拟结果，请根据接口情况进行添加！"
        }), e
      }, e
    }(t.Api);
    r.DevSimulator = i, e(i.prototype, "mo.SDK.DevSimulator"), r.runSimulator = new i, r.devViewMgr = new t.ViewMgr, r.runSimulator.title = "RUN";
    var o = function() {
      function t(t, e) {
        this._target = t, this._cb = e
      }
      return t.prototype._doCb = function(t, e) {
        this._curView && this._curView.close(), this._curView = null, this._cb(t, e)
      }, t.prototype.login = function(t, e) {
        var n = this;
        this._target.doLogin(t, e, (function(t, e) {
          if (t) return r.devViewMgr.show("msg", {
            msg: "Login Failed"
          });
          n._doCb(t, e)
        }))
      }, t.prototype.register = function(t, e, n) {
        var i = this;
        this._target.doRegister(t, e, n, (function(t, e) {
          if (t) return r.devViewMgr.show("msg", {
            msg: "Register Failed"
          });
          i._doCb(t, e)
        }))
      }, t.prototype.showLogin = function() {
        this._curView && this._curView.close(), this._curView = r.devViewMgr.show("login", this)
      }, t.prototype.showRegister = function() {
        this._curView && this._curView.close(), this._curView = r.devViewMgr.show("register", this)
      }, t
    }();
    e(o.prototype, "_SimulatorOpt");
    var a = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return n(i, e), Object.defineProperty(i.prototype, "sdkId", {
        get: function() {
          return this.sdk.sdkId
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "storage", {
        get: function() {
          return this.sdk.storage
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "gsStorage", {
        get: function() {
          return this.sdk.gsStorage
        },
        enumerable: !1,
        configurable: !0
      }), i.prototype.ctor_b = function() {
        var n = this;
        e.prototype.ctor_b.call(this);
        var i = this;
        this.emitter = new t.Emitter;
        var a = this._api_run = new t.Api,
          s = this._api_has = new t.Api,
          u = this._api_isOpened = new t.Api,
          p = this._defaultEnabledMap = {};
        p.init = !0, p.login = !0, s.registerHas("*", (function(e) {
          if (p[e]) return !0;
          var n = t.PROJ.sdk_has[e];
          return null == n || !!n
        })), u.registerHas("*", (function(e) {
          if (p[e]) return !0;
          var n = t.PROJ.sdk_opened[e];
          return null == n || !!n
        })), a.registerHas("*", (function(t) {
          return n.isEnabled(t)
        })), a.register("*", {
          default: function(t, e, n) {
            r.runSimulator.run(t, e, n)
          }
        });
        for (var c = ["accountCreate", "accountLogin", "roleCreate", "roleLogin", "setRoleLevel", "setRoleVip", "tag", "tagEvent"], h = 0; h < c.length; h++) {
          var f = c[h];
          a.register(f, (function(t, e, n) {
            r.log("modosdk-dev run [" + t + "]:"), r.log(e)
          }))
        }
        a.register("init", (function(t, e, n) {
          n()
        })), a.register("login", (function(e, a, s) {
          if (t.PROJ.autoacc && !n._autoaccDone) return n._doAotoacc(t.PROJ.autoacc, a, s);
          var l = i.storage,
            u = i.sdkId,
            p = i._accName,
            c = i._pwd;
          p && c || (p = l.get(u + "_accName"), c = l.get(u + "_pwd")), p && c ? i.doLogin(p, c, (function(t, e) {
            if (!t) return s(t, e);
            r.devViewMgr.show("login", new o(i, s), (function(t, e) {
              e._curView = t
            }))
          })) : r.devViewMgr.show("login", new o(n, s), (function(t, e) {
            e._curView = t
          }))
        })), a.register("logout", (function(e, n, r) {
          i.storage.set(i.sdkId + "_accName", null), i.storage.set(i.sdkId + "_pwd", null), t.SYS.api.run("reloadGame", {}, r)
        })), a.register("pay", (function(e, n, r) {
          if (!t.PROJ.moniPay) return r({
            status: 0,
            msg: l.DEV_SDK_TXT.msg_moniPayDisabled
          });
          var o = i.sdk,
            a = o.gsNetMgr || t.NET.gsMgr,
            s = t.OBJ.merge({}, n, {
              openId: o.storage.get(o.sdkId + "_accName")
            });
          a.requestWithErr("gs.sdk.moniPay", s, (function(t) {
            r(null, {
              status: 1
            })
          }), (function(t) {
            r(t)
          }))
        }))
      }, i.prototype.$doSdkEvent = function(t, e) {
        var n = this.emitter;
        n.emit(t, e || {}), n.emit("ON_EVENT", t, e || {})
      }, i.prototype.has = function(t) {
        return this._api_has.has(t)
      }, i.prototype.isOpened = function(t) {
        return this._api_isOpened.has(t)
      }, i.prototype.isEnabled = function(t) {
        return this.has(t) && this.isOpened(t)
      }, i.prototype.run = function(t, e, n) {
        return this._api_run.run(t, e, n)
      }, i.prototype.frameCount = function(t) {}, i.prototype.setRoleLevel = function(t) {
        console.log("setRoleLevel===>>>" + t.level)
      }, i.prototype.setRoleVip = function(t) {
        console.log("setRoleVip===>>>" + t.vip)
      }, i.prototype.getTodayMin = function() {
        return Date.now()
      }, i.prototype.tagEvent = function(t) {
        console.log("tagEvent===>>>" + t)
      }, i.prototype.tagCustEvent = function(t) {
        console.log("tagCustEvent===>>>" + t)
      }, i.prototype.accountCreate = function(t) {
        console.log("accountCreate===>>>" + JSON.stringify(t))
      }, i.prototype.accountLogin = function(t) {
        console.log("accountLogin===>>>" + JSON.stringify(t))
      }, i.prototype.roleCreate = function(t) {
        console.log("roleLogin===>>>" + JSON.stringify(t))
      }, i.prototype.roleLogin = function(t) {
        console.log("roleLogin===>>>" + JSON.stringify(t))
      }, i.prototype.getInitData = function() {
        var e = {
            gameid: "modogame",
            channelid: "99999",
            currency: "CNY",
            env: t.PROJ.sdk_env,
            gameArea: t.PROJ.sdk_gameArea
          },
          n = t.PROJ.srcUrlParam;
        return n && n.sdk_area && (e.area = n.sdk_area), e
      }, i.prototype.getAppInfo = function() {
        return t.OBJ.merge({}, t.PROJ.sdk_appInfo || {
          appVersion: "1.1.1",
          appVersionCode: 1001001,
          appVersionNum: 1001001,
          sysLang: "zh"
        })
      }, i.prototype.getLoginData = function() {
        return {
          token: "sdkToken:123"
        }
      }, i.prototype.getAccountInfo = function() {
        return this.getLoginData()
      }, i.prototype.doLogin = function(e, n, r) {
        var i = this,
          o = i.sdkId,
          a = i.sdk.gwNetMgr || t.NET.gwMgr,
          s = {
            name: e,
            pwd: n
          };
        a.waitWithErr("gw.sdk.login", s, (function(a) {
          if (t.OBJ.isEmpty(a) || !a.token) return r(l.DEV_SDK_TXT.msg_loginFailed);
          i.storage.set(o + "_accName", e), i.storage.set(o + "_pwd", n);
          var s = t.PROJ.srcUrlParam.inviter;
          s && (a.inviter = t.OBJ.merge(a.inviter || {}, s)), r(null, a)
        }), r)
      }, i.prototype.doRegister = function(e, n, i, o) {
        var a = this;
        if (!e || !e.trim()) return r.devViewMgr.show("msg", {
          msg: "acc is empty"
        });
        if (!(n && n.trim() && i && i.trim() && n == i)) return r.devViewMgr.show("msg", {
          msg: "password is invalid"
        });
        var s = {
          sdkId: a.sdkId,
          name: e,
          pwd: n
        };
        (a.sdk.gwNetMgr || t.NET.gwMgr).waitWithErr("gw.sdk.register", s, (function(t) {
          a._accName = e, a._pwd = n, a.doLogin(e, n, o)
        }), o)
      }, i.prototype._doAotoacc = function(e, n, r) {
        var i = this;
        i._autoaccDone = !0;
        var o = i.sdk.gwNetMgr || t.NET.gwMgr,
          a = {
            name: e
          };
        o.waitWithErr("gw.sdk.autoacc", a, (function(t) {
          i._accName = t.name, i._pwd = t.pwd, i.gsStorage.$inner_pre = i.storage.$inner_pre = "autoacc=" + e, i.run("login", n, r)
        }), (function() {
          i.run("login", n, r)
        }))
      }, i.prototype.registerUi = function(t, e) {}, i
    }(t.Class);
    r.Modosdk_dev = a, e(a.prototype, "mo.SDK.Modosdk_dev")
  }(t.SDK || (t.SDK = {}))
}(s || (s = {})),
function(t) {
  ! function(t) {
    var r = function(e) {
      function r() {
        return null !== e && e.apply(this, arguments) || this
      }
      return n(r, e), r.prototype._getMD = function() {
        var e = this._modosdk_dev;
        return e || ((e = this._modosdk_dev = new t.Modosdk_dev).sdk = this), e
      }, r.prototype.dtor_b = function() {
        e.prototype.dtor_b.call(this), this._modosdk_dev && this._modosdk_dev.destroy()
      }, r
    }(t.Sdk);
    t.Sdk_dev = r, e(r.prototype, "mo.SDK.Sdk_dev"), t.register(99999, r)
  }(t.SDK || (t.SDK = {}))
}(s || (s = {})), "undefined" == typeof globalThis && ("undefined" != typeof window ? window.globalThis = window : "undefined" != typeof global && (global.globalThis = global)), "undefined" == typeof global && (globalThis.global = globalThis);
var f;
for (r = 0, i = (f = ["mo", "moe", "CONST", "modosdk", "G", "egret", "moegret", "mocs"]).length; r < i; r++) {
  o = f[r];
  globalThis[o] = globalThis[o] || {}
}
var d;
s = globalThis.mo, globalThis.moe, l = globalThis.CONST, u = globalThis.modosdk, p = globalThis.G, globalThis.moegret, globalThis.mocs, globalThis.env, globalThis.egret, globalThis.eui, c = globalThis.cc, globalThis.jsb;
(function(t) {
  var r = function(t) {
    function e() {
      return null !== t && t.apply(this, arguments) || this
    }
    return n(e, t), e.show = function() {}, e.prototype._onShow_a = function() {
      t.prototype._onShow_a.call(this), d.SYS.api.run("closeLoading", {});
      var e = this.data;
      d.CC.uiMgr.show("sdk/SdkTakeOverPanel", {
        data: {
          sdk: e.sdk,
          cb: e.cb
        }
      })
    }, e
  }(d.CC.PUIScene);
  r.shown = !1, t.PSdkTakeOverScene = r, e(r.prototype, "mo.SDK.PSdkTakeOverScene");
  var i = function(t) {
    function e() {
      return null !== t && t.apply(this, arguments) || this
    }
    return n(e, t), e.prototype._tap_btn_login = function() {
      var t = this,
        e = t.d.sdk,
        n = t.d.cb,
        r = this.findFirst("ipt_acc"),
        i = this.findFirst("ipt_pwd"),
        o = r.getComponent(c.EditBox),
        a = i.getComponent(c.EditBox);
      e.takeOver(o.string, a.string, (function(e) {
        e || (t.close(), n && n())
      }))
    }, e
  }(d.CC.PWgt);
  t.PSdkTakeOverPanel = i, e(i.prototype, "mo.SDK.PSdkTakeOverPanel"), i.join("SdkTakeOverPanel"), d.emitter.on("SdkTakeOverScene", (function(t, e) {
    d.CC.uiMgr.show("mo.SDK.PSdkTakeOverScene", {
      data: {
        sdk: t,
        cb: e
      }
    })
  }))
})((d = s || (s = {})).SDK || (d.SDK = {})),
function(t) {
  ! function(t) {
    t.genVGs("hostDirectPre"), t.genVGs("socketLimit"), t.genVGs("gsDyHostList"), t.genVGs("dyHostList"), t.genVGs("gwJudgeMs", 2e3), t.genVGs("gsTestDuration", 150), t.genVGs("gsSingleTestTimeout", 1e4), t.genVGs("gsMinTestTimeout", 1e4), t.genBGs("newGsConnectMode"), t.genVGs("gwTestTimeout", 1e4), t.genVGs("wsCountLimit", 20)
  }(t.PROJ || (t.PROJ = {}))
}(s || (s = {})),
function(t) {
  var r, i;
  r = t.NET || (t.NET = {}), (i = function(e) {
    function i() {
      return null !== e && e.apply(this, arguments) || this
    }
    return n(i, e), i.prototype._canDirect = function(e) {
      var n = t.PROJ.hostDirectPre;
      return !!n && !!e && 0 != e.indexOf(n) && !t.STR.isIp(e)
    }, i.prototype._tryGw = function(e, n) {
      var i = !1,
        o = function(t) {
          i || (i = !0, t && r.error(e, t), n(t))
        };
      t.NET.get(t.PATH.join(e, "__try__"), {}, o), t.setTimeout((function() {
        o("timeout")
      }), t.PROJ.gwTestTimeout)
    }, i.prototype._getGwProxyUrl = function(e, n, i) {
      if (t.STR.isIp(e)) return r.error("ip模式无法使用dyHost匹配"), null;
      var o = (n = (n = n.trim()).replace(/^[\w]+:\/\//i, "")).split("/");
      "" == o[o.length - 1] && o.pop();
      var a = o[o.length - 1],
        s = e.split(".")[0];
      return t.STR.isNum(a) && o.pop(), o.push("gw"), o.push(s), i && o.push(i), "https://" + o.join("/")
    }, i.prototype._getGwTotalInfo = function() {
      var e = [],
        n = t.PROJ.host,
        r = this._getGwUrl(n),
        i = t.PROJ.dyHostList || [],
        o = null;
      if (e.push(r), this._canDirect(t.PROJ.host) && (o = this._getGwUrl(t.PROJ.hostDirectPre + n), e.push(o)), t.PROJ.isHttps && i)
        for (var a = 0; a < i.length; a++) {
          var s = i[a],
            l = this._getGwProxyUrl(n, s, t.PROJ.port_ssl);
          e.push(l)
        }
      return {
        srcUrl: r,
        directUrl: o,
        urlList: e
      }
    }, i.prototype._initGwUrlGetter = function() {
      var e = this,
        n = e.gwNetMgr;
      if (n) {
        var i = n.net = n.net || new r.HttpNet;
        t.__define(i, "url", (function() {
          return e.getGwUrl()
        }))
      }
    }, i.prototype.tryGw = function(e) {
      var n = this,
        r = this._getGwTotalInfo(),
        i = r.srcUrl,
        o = r.directUrl,
        a = r.urlList,
        s = {
          intervalId: null
        };
      n._initGwUrlGetter();
      var l = function(r, i) {
        n._finalGwUrl = i, s.intervalId && t.clearInterval(s.intervalId), n._initGwUrlGetter(), e(r)
      };
      if (1 == a.length) return this._finalGwUrl = a[0], l();
      for (var u = {}, p = 0; p < a.length; p++) {
        var c = a[p];
        u[c] = {
          startMs: Date.now(),
          url: c
        }, this._tryGw(c, function(t) {
          var e = this.url,
            n = u[e];
          t ? n.failed = !0 : (n.endMs = Date.now(), n.delay = n.endMs - n.startMs)
        }.bind({
          url: c
        }))
      }
      var h = Date.now();
      s.intervalId = t.setInterval((function() {
        var e = Date.now() - h,
          n = u[i],
          r = u[o];
        if (n.delay && n.delay <= t.PROJ.gwJudgeMs) return l(null, i);
        if (r && r.delay && r.delay <= t.PROJ.gwJudgeMs) return l(null, o);
        if (e > t.PROJ.gwTestTimeout) l(null, null);
        else if (e > t.PROJ.gwJudgeMs) {
          for (var s = null, p = a.length, c = 0, f = 0; f < p; f++) {
            var d = a[f],
              g = u[d];
            g && (g.failed ? c++ : g.delay && (!s || s.delay > g.delay) && (s = g))
          }
          c == p ? l(null, null) : s && l(null, s.url)
        }
      }), 100)
    }, i.prototype.getGwUrl = function() {
      return this._finalGwUrl ? this._finalGwUrl : this._getGwUrl(t.PROJ.host)
    }, i.prototype._getGwUrl = function(e) {
      var n = "http://",
        r = t.PROJ.port;
      return t.PROJ.isHttps && (n = "https://", r = t.PROJ.port_ssl), n + e + (r ? ":" + r : "")
    }, i.prototype.transGsInfo2Src = function(e) {
      if (!e) return e;
      var n = t.OBJ.clone(e);
      return n.host_src && (n.host = n.host_src), n.host_src = n.host, delete n.dyHost, delete n.url, delete n.startMs, delete n.delay, n
    }, i.prototype._getGsTotalInfo = function(e) {
      e = e || [], t.ARR.sort(e, "count:asc");
      for (var n = [], r = [], i = [], o = null, a = 0, s = e.length; a < s; a++) {
        var l = this.transGsInfo2Src(e[a]);
        l.host_src = l.host;
        var u = l.host;
        if (!(l.status <= 0 || t.PROJ.socketLimit && t.PROJ.socketLimit <= n.length)) {
          if (this._canDirect(u)) {
            var p = t.OBJ.clone(l);
            p.host = t.PROJ.hostDirectPre + u, r.push(p)
          }
          n.push(l), o || (o = l)
        }
      }
      var c = t.PROJ.dyHostList || t.PROJ.gsDyHostList;
      if (c && c.length && o)
        for (var h = 0; h < c.length; h++) {
          var f = c[h];
          if (f) {
            var d = t.OBJ.clone(o);
            d.dyHost = f, i.push(d)
          }
        }
      return {
        gsInfoList: n,
        gsInfoList_direct: r,
        gsInfoList_dy: i
      }
    }, i.prototype.connectGs = function(e) {
      var n = this,
        r = e.netMgr.net,
        i = e.cb;
      this.isGsConnecting || (this.failedWsUrls = []);
      var o = this._getGsTotalInfo(e.gsInfoList),
        a = o.gsInfoList,
        s = o.gsInfoList_direct,
        l = o.gsInfoList_dy;
      if (0 == a.length) return i(this.__class.MSG_MAINTENANCE);
      if (r) {
        for (var u = null, p = [a, s, l], c = 0; c < p.length; c++) {
          for (var h = p[c], f = 0; f < h.length; f++) {
            var d = h[f];
            if (this._getGsUrl(d) == r.url) {
              u = d;
              break
            }
          }
          if (u) break
        }
        if (u) return i(null, {
          net: r,
          gsInfo: u
        })
      }
      if (this.isGsConnecting) return i(this.__class.MSG_GS_IS_CONNECTING);
      this.isGsConnecting = !0, e.onBeforeConnect && e.onBeforeConnect(a.length + s.length + l.length);
      var g = t.JH.show(),
        _ = null,
        y = [],
        v = [];
      t.CHAIN.then((function(t, r) {
        n._connectGsList(e, a, v, (function(t, e) {
          t && y.push(t), !t && e && (_ = e), r()
        }))
      })).then((function(t, r) {
        if (!s.length || _) return r();
        n._connectGsList(e, s, v, (function(t, e) {
          t && y.push(t), !t && e && (_ = e), r()
        }))
      })).then((function(t, r) {
        if (!l.length || _) return r();
        n._connectGsList(e, l, v, (function(t, e) {
          t && y.push(t), !t && e && (_ = e), r()
        }))
      })).end((function() {
        if (t.JH.close(g), n.isGsConnecting = !1, _) return i(null, _);
        var r = {
          list: []
        };
        e.aid && (r.aid = e.aid);
        for (var o = 0; o < v.length; o++) {
          var a = v[o],
            s = t.OBJ.merge({}, a);
          delete s.intervalId4Gs, delete s.map, r.list.push(s)
        }
        n.emit(n.__class.ON_CONNECT_GS_FAILED, r), i(y[0])
      }))
    }, i.prototype._isBeyondWsCountLimit = function(e) {
      return t.PROJ.wsCountLimit > 0 && t.PROJ.wsCountLimit <= e
    }, i.prototype._connectGsList = function(e, n, r, i) {
      var o = this,
        a = this,
        s = t.DATE.now(),
        l = {
          startMs: s,
          lastMs: null,
          isOver: !1,
          intervalId4Gs: null,
          map: {},
          infoMap: {},
          failedCount: 0,
          count: 0,
          doingCount: 0
        },
        u = [];
      r.push(l);
      for (var p = function t() {
          a._isBeyondWsCountLimit(l.doingCount) || 0 == u.length && n.length && o._connectGs(e, l, u, n.shift(), t)
        }, c = [], h = 0, f = n.length; h < f; h++) {
        var d = n[h],
          g = this._getGsUrl(d);
        c.push(g)
      }
      this._connectGs(e, l, u, n.shift(), p);
      var _ = t.PROJ.gsMinTestTimeout || 5e3,
        y = t.PROJ.gsSingleTestTimeout || 5e3,
        v = t.PROJ.gsTestDuration || 150;
      l.intervalId4Gs = t.setInterval((function() {
        var r = t.DATE.now();
        if (r - s >= 6e4 || 0 == u.length && l.count <= l.failedCount || l.lastMs && r - s >= _ && r - l.lastMs >= y) {
          t.clearInterval(l.intervalId4Gs), l.isOver = !0;
          var h = o.failedWsUrls;
          if (h)
            for (var f = 0, d = c.length; f < d; f++) {
              var g = c[f],
                m = l.infoMap[g];
              m && !m.err && (m.endMs = t.DATE.now(), m.err = "timeout"), h.indexOf(g) < 0 && h.push(g)
            }
          return i(o.__class.MSG_CONNECT_SERVER_FAILED)
        }
        if (0 != u.length) {
          if (t.clearInterval(l.intervalId4Gs), t.ARR.sort(u, "count:asc", "delay:asc"), !l.isOver) {
            l.isOver = !0;
            var C = u[0],
              b = l.map,
              I = b[C.url];
            for (var M in b) {
              var O = b[M];
              M != C.url && O.close()
            }
            i(null, {
              net: I,
              gsInfo: C
            })
          }
        } else {
          if (a._isBeyondWsCountLimit(l.doingCount)) return;
          n.length && r - l.lastMs >= v && o._connectGs(e, l, u, n.shift(), p)
        }
      }), 25)
    }, i.prototype._getGsUrl = function(e) {
      var n = e.dyHost;
      if (n) {
        var i = e.host;
        if (t.STR.isIp(i)) return r.error("ip模式无法使用dyHost匹配"), null;
        var o = (n = (n = n.trim()).replace(/^[\w]+:\/\//i, "")).split("/");
        "" == o[o.length - 1] && o.pop();
        var a = o[o.length - 1],
          s = i.split(".")[0];
        if (t.STR.isNum(a) || o.push("gs"), o.push(s), t.STR.isNum(a))
          if ("0" == a) o.push(e.port);
          else {
            if ("1" != a) return r.error("dyHost类型【" + a + "】不正确！"), null;
            o.push(e.port_ssl)
          }
        else o.push(e.port_ssl);
        var l = "wss://" + o.join("/");
        return l.match(/\/$/) || (l += "/"), l
      }
      var u = t.PROJ.isHttps ? t.STR.fmt("wss://%s:%s", e.host, e.port_ssl) : t.STR.fmt("ws://%s:%s", e.host, e.port);
      return u.match(/\/$/) || (u += "/"), u
    }, i.prototype._connectGs = function(e, n, r, i, o) {
      if (i) {
        var a = this,
          s = new t.NET.WebSocketNet,
          l = a._getGsUrl(i);
        if (l && !n.map[l]) {
          var u = i.idx;
          s.cnnParams = {
            sgid: u,
            aid: e.aid
          };
          var p = n.infoMap[l] = n.infoMap[l] || {};
          i.url = s.url = l, n.map[l] = s, p.startMs = n.lastMs = i.startMs = t.DATE.now(), n.count++, n.doingCount++, t.emitter.emit("tagProcess", "connect", "_connectGs", {
            url: l
          });
          var c = function() {
              if (n.doingCount--, p.endMs = t.DATE.now(), p.err = "error", !n.isOver) {
                var r = a.failedWsUrls;
                r && r.indexOf(l) < 0 && r.push(l), n.failedCount++, t.emitter.emit("tagProcess", "connect", "_connectGs error", {
                  url: l
                }), e.onSingleConnectResult && e.onSingleConnectResult(l, !1), a.emit("ON_SINGLE_GS_CONNECT_RESULT", l, !1), o && o()
              }
            },
            h = function() {
              if (p.endMs = t.DATE.now(), s.unOnce("error", c), n.isOver) return delete n.map[s.url], void s.close();
              i.delay = t.DATE.now() - i.startMs, r.push(i), e.onSingleConnectResult && e.onSingleConnectResult(l, !0), a.emit("ON_SINGLE_GS_CONNECT_RESULT", l, !0)
            }.bind(i),
            f = this.useConnectionEnabledMode ? "connectionEnabled" : "connect";
          console.log("connect gs url:", l, n.doingCount), s.once(f, h), s.once("error", c), s.connect()
        }
      }
    }, i.prototype.print = function(t) {
      var e = this._getGwTotalInfo(),
        n = this._getGsTotalInfo(t);
      console.log("gw链路信息："), console.log(e), console.log("gs链路信息："), console.log(n);
      for (var r = [
          ["gsInfoList", n.gsInfoList],
          ["gsInfoList_direct", n.gsInfoList_direct],
          ["gsInfoList_dy", n.gsInfoList_dy]
        ], i = 0; i < r.length; i++) {
        var o = r[i],
          a = o[0],
          s = o[1];
        console.log(a + ":");
        for (var l = 0; l < s.length; l++) {
          var u = s[l];
          console.log(this._getGsUrl(u))
        }
      }
    }, i
  }(t.Emitter)).MSG_MAINTENANCE = "MAINTENANCE", i.MSG_CONNECT_SERVER_FAILED = "CONNECT_SERVER_FAILED", i.MSG_GS_IS_CONNECTING = "MSG_GS_IS_CONNECTING", i.ON_CONNECT_GS_FAILED = "ON_CONNECT_GS_FAILED", r.Helper = i, e(i.prototype, "mo.NET.Helper"), r.helper = new i
}(s || (s = {})),
function(t) {
  var n = function() {
    function t() {
      this._disabledMap = {}
    }
    return t.prototype.set = function(t, e) {
      if (t)
        for (var n = this._disabledMap, r = Array.isArray(t) ? t : [t], i = 0, o = r.length; i < o; i++) e ? delete n[r[i]] : n[r[i]] = !0
    }, t.prototype.get = function(t) {
      return !this._disabledMap[t]
    }, t
  }();
  t.IfaceJHMgr = n, e(n.prototype, "mo.IfaceJHMgr"), t.ifaceJHMgr = new n
}(s || (s = {})), p || (p = {}),
  function(t) {
    ! function(t) {
      t.projName = "game"
    }(t.PROJ || (t.PROJ = {}))
  }(s || (s = {})),
  function(t) {
    function e(n, r, i) {
      var o = "__doingPhase_" + r,
        a = "_on" + r,
        s = "_on" + r + "_b",
        l = "_on" + r + "_a";
      if (n && !n.destroyed && !n._hasDtored && !n[o]) {
        var u = n.gMgr;
        if (n instanceof t.GMgr) u = n;
        else if (!u) return void t.warn("[" + n.__className + "]还没有设置gMgr!");
        n[o] = !0, n[s] && n[s](u), n[a] && n[a](u), i && i(n), t.__eachOperKey(n, (function(t) {
          e(t, r, i)
        })), n[l] && n[l](u)
      }
    }
    t.__doGMgrBound = function e(n, r) {
      if (n && !n.destroyed && !n._hasDtored && !n.__bindingGMgr) {
        if (n instanceof t.GMgr) r = n, n.__bindingGMgr = !0;
        else {
          if (!r) return;
          if (!n._onGMgrBound_b) return;
          n.gMgr = r, n.__bindingGMgr = !0, n._onGMgrBound_b(r)
        }
        n._onGMgrBound && n._onGMgrBound(r), t.__eachOperKey(n, (function(t) {
          e(t, r)
        })), n._onGMgrBound_a && n._onGMgrBound_a(r), n._onSyncData && r.setSyncDataListener(n, n._onSyncDataOrder, n._onSyncData, n)
      }
    }, t.__doGMgrPhase = e, t.__doGMgrReady = function(t) {
      e(t, "GMgrReady", (function(t) {
        t.hasGMgrReady = !0
      }))
    }, t.__enterGame = function(t) {
      e(t, "EnterGame")
    }, t.__initBeforeEnterGame = function(t) {
      e(t, "InitBeforeEnterGame")
    }, t.__xlsxReadyMap = {}, t.__doXlsxReady = function(t, n) {
      e(t, "XlsxReady_" + n)
    }, t.__doAccReady = function(t) {
      e(t, "AccReady")
    }
  }(s || (s = {})),
  function(t) {
    var r = function(e) {
      function r() {
        var n = e.call(this) || this;
        return t.__eachOperKey(n, (function(t, e) {
          e && s(e)
        })), t.__doGMgrReady(n), t.__xlsxReadyMap[1] && t.__doXlsxReady(n, 1), n.aid && t.__doAccReady(n), t.__xlsxReadyMap[2] && t.__doXlsxReady(n, 2), n._bindEvents(), n
      }
      return n(r, e), Object.defineProperty(r.prototype, "gwStorage", {
        get: function() {
          return this.sdk ? this.sdk.gwStorage : null
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(r.prototype, "gsStorage", {
        get: function() {
          return this.sdk ? this.sdk.gsStorage : null
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(r.prototype, "sdkStorage", {
        get: function() {
          return this.sdk ? this.sdk.storage : null
        },
        enumerable: !1,
        configurable: !0
      }), r.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this);
        var n = this.sdk = t.SDK.create();
        t.NET.gwMgr = this.gwMgr = n.gwNetMgr = new t.NET.NetMgr, t.NET.gsMgr = this.gsMgr = n.gsNetMgr = new t.NET.NetMgr, n.canPay = n.canShowPayAct = !t.SYS.isIOS, this._syncDataListenerInfoList = [], this._gwRouteMap = {
          gw: !0
        }, this._eventMapAfterSync = {}, this.sdkStorage.pre = this.gwStorage.pre = this.gsStorage.pre = (t.PROJ.modoGameId || t.PROJ.projName) + "|" + n.sdkId, t.__doGMgrBound(this, this), this.emit("ON_AFTER_BOUND")
      }, r.prototype._bindEvents = function() {
        var e = this,
          n = e.sdk,
          r = e.wrapEmitter(t.emitter);
        e.wrapEmitter(e.gsMgr).on("G.ISyncData", e.handleSyncData), e.wrapEmitter(e.gwMgr).on("G.ISyncData", e.handleSyncData), e.wrapEmitter(n).on("ON_INITED", e.initGwMgrUrl), t.__xlsxReadyMap[1] || r.once("$xlsxReady_1", (function() {
          t.__xlsxReadyMap[1] = !0, t.__doXlsxReady(e, 1)
        })), t.__xlsxReadyMap[2] || r.once("$xlsxReady_2", (function() {
          t.__xlsxReadyMap[2] = !0, t.__doXlsxReady(e, 2)
        })), e.aid && r.once("$accReady", (function() {
          t.__doAccReady(e)
        })), e.onEmitter(e.notifyCtrl, "syncDataToClient", (function(t) {
          e.handleSyncData("", {}, t)
        })), t.__doPhase(e, "_onBindEvents")
      }, r.prototype._getNetMgr = function(t) {
        var e = t.indexOf(".");
        return e >= 0 && this._gwRouteMap[t.substring(0, e)] ? this.gwMgr : this.gsMgr
      }, r.prototype.request2 = function(e, n, r, i, o) {
        var a = "function" == typeof i,
          s = a ? i : null;
        4 == arguments.length && (o = a ? null : i);
        var l = t.ifaceJHMgr.get(e) ? "waitWithErr" : "requestWithErr";
        this._getNetMgr(e)[l](e, n, r, s, o)
      }, r.prototype.request = function(t, e, n, r) {
        this._getNetMgr(t).request(t, e, n, r)
      }, r.prototype.requestWithErr = function(t, e, n, r, i) {
        this._getNetMgr(t).requestWithErr(t, e, n, r, i)
      }, r.prototype.wait = function(t, e, n, r) {
        this._getNetMgr(t).wait(t, e, n, r)
      }, r.prototype.waitWithErr = function(t, e, n, r, i) {
        this._getNetMgr(t).waitWithErr(t, e, n, r, i)
      }, r.prototype.setSyncDataListener = function(e, n, r, i) {
        var o = this._syncDataListenerInfoList;
        o.push({
          ctrl: e,
          index: o.length,
          order: null == n ? 9999999 : n,
          listener: r,
          ctx: i
        }), t.ARR.sort(o, "order", "index")
      }, r.prototype._onGMgrReady_b = function(t) {}, r.prototype._onGMgrReady_a = function(t) {}, r.prototype._onInitBeforeEnterGame_b = function(t) {}, r.prototype._onInitBeforeEnterGame_a = function(t) {}, r.prototype._onEnterGame_b = function(t) {}, r.prototype._onEnterGame_a = function(t) {}, r.prototype._onBindEvents_b = function() {}, r.prototype._onBindEvents_a = function() {}, r.prototype.initGwMgrUrl = function() {
        var e = new t.NET.HttpNet,
          n = t.PROJ.host,
          r = "http://",
          i = t.PROJ.port;
        t.PROJ.isHttps && (r = "https://", i = t.PROJ.port_ssl), e.url = r + n + (i ? ":" + i : ""), this.gwMgr.net = e
      }, r.prototype._initBeforeEnterGame = function() {
        t.__initBeforeEnterGame(this), this.emit("ON_INIT_BEFORE_ENTER_GAME")
      }, r.prototype._doEnterGame = function() {
        this.tagEnterGame(), t.__enterGame(this);
        var e = this.sdk,
          n = e.wrapEmitter(this.usrCtrl);
        n && (n.on("lvl", (function(t) {
          e.setLvl(t)
        })), n.on("vip", (function(t) {
          e.setVip(t)
        }))), this.emit("ON_ENTER_GAME")
      }, r.prototype.registerEventAfterSync = function(t, e, n) {
        var r = this;
        r.onEmitter(t, e, (function(t, e) {
          r._eventMapAfterSync[n] = [t, e]
        }))
      }, r.prototype.handleSyncData = function(e, n, r) {
        var i = this._syncDataListenerInfoList;
        if (!t.OBJ.isEmpty(r)) {
          for (var o = 0; o < i.length; o++) {
            var a = i[o],
              s = a.ctrl,
              l = a.listener;
            s && l && l.call(a.ctx, r, e, n)
          }
          var u = this._eventMapAfterSync;
          for (var p in this._eventMapAfterSync = {}, u) {
            var c = u[p];
            t.emitter.emit(p, c)
          }
        }
      }, r.prototype.tagEnterGame = function() {
        this._enterGameTaged || (this._enterGameTaged = !0, this.sdk.tagEvent("enterGame"))
      }, r.prototype.dtor_b = function() {
        e.prototype.dtor_b.call(this), t.emitter.offCtx(this), this.sdk.destroy(), this.gwMgr.destroy(), this.gsMgr.destroy();
        var n = this.gsMgr.net;
        n && n.close()
      }, r
    }(t.DyPropCtrl);
    t.GMgr = r, e(r.prototype, "mo.GMgr");
    var i = r.prototype;

    function o(e) {
      t.__gMgr = e
    }
    t.__define(i, "aid", (function() {
      var t = this.accCtrl;
      return t ? t.id || t.data.id : null
    })), t.__define(i, "uid", (function() {
      var t = this.usrCtrl;
      return t ? t.id || t.data.id : null
    })), t.onGMgrBound = o, t.getGMgr = function() {
      return t.__gMgr
    }, t.__GMgrClass = r, t.initGMgr = function() {
      var e = new t.__GMgrClass;
      return o(e), t.emitter.emit("initGMgr", e), e
    }, t.destroyGMgr = function() {
      t.__gMgr && (t.__gMgr.destroy(), t.__gMgr = null)
    };
    var a = {};

    function s(e) {
      if (e) {
        var n = e.split(":"),
          r = e;
        2 == n.length && (e = n[0], r = n[1]), a[e] || (a[e] = !0, t.__define(p, e, (function() {
          return t.__gMgr ? t.OBJ.getV(t.__gMgr, r) : null
        }), (function(t) {})))
      }
    }

    function l(t) {
      for (var e = 0, n = t.length; e < n; e++) s(t[e])
    }
    t.initCtrlInstGetter = l, l(["sdk", "soundCtrl", "gwStorage", "gsStorage"])
  }(s || (s = {})),
  function(t) {
    var r = function(e) {
      function r() {
        return null !== e && e.apply(this, arguments) || this
      }
      return n(r, e), r.INIT_GETTER_BY_GMGR = function(e) {
        var n = e,
          r = e.split(":");
        r.length > 1 && (e = r[0], n = r[1]), t.__define(this.prototype, e, (function() {
          return t.OBJ.getValue(this.gMgr, n)
        }))
      }, r.INIT_GETTER_LIST_BY_GMGR = function(t) {
        for (var e = 0, n = t.length; e < n; e++) this.INIT_GETTER_BY_GMGR(t[e])
      }, Object.defineProperty(r.prototype, "notifyExtId", {
        get: function() {
          return null
        },
        enumerable: !1,
        configurable: !0
      }), r.prototype.dtor_a = function() {
        e.prototype.dtor_a.call(this);
        var n = this._timeoutIdList;
        if (n) {
          for (var r = 0, i = n.length; r < i; r++) n[r] && t.clearTimeout(n[r]);
          n.length = 0
        }
      }, r.prototype._onGMgrBound_b = function(t) {}, r.prototype._onGMgrBound_a = function(t) {
        var e = this,
          n = e.gMgr.notifyCtrl,
          r = e._notifyModule;
        n && r && e.onEmitter(n, r, (function(t, n, r) {
          var i = e._notifyExtIdKey;
          t && i && e[i] != t || e.emit(n, r)
        }))
      }, r.prototype._onGMgrReady_b = function(t) {}, r.prototype._onGMgrReady_a = function(t) {
        this._notifyModule && t.notifyCtrl.setModule(this._notifyModule, this)
      }, r.prototype._onInitBeforeEnterGame_b = function(t) {}, r.prototype._onInitBeforeEnterGame_a = function(t) {}, r.prototype._onEnterGame_b = function(t) {}, r.prototype._onEnterGame_a = function(t) {}, Object.defineProperty(r.prototype, "netMgr", {
        get: function() {
          return this.gMgr ? this.gMgr.gsMgr : null
        },
        enumerable: !1,
        configurable: !0
      }), r.prototype.request2 = function(t, e, n, r, i) {
        this.gMgr.request2.apply(this.gMgr, arguments)
      }, r.prototype.request = function(t, e, n, r) {
        this.gMgr.request(t, e, n, r)
      }, r.prototype.requestWithErr = function(t, e, n, r, i) {
        this.gMgr.requestWithErr(t, e, n, r, i)
      }, r.prototype.wait = function(t, e, n, r) {
        this.gMgr.wait(t, e, n, r)
      }, r.prototype.waitWithErr = function(t, e, n, r, i) {
        this.gMgr.waitWithErr(t, e, n, r, i)
      }, r.prototype.onN = function(t, e, n) {
        this.gMgr.notifyCtrl.on(t, e, n)
      }, r.prototype.doNotify = function(t, e) {
        this.judgeNotify && !this.judgeNotify(t, e) || (this._onNotify_b(t, e), this._onNotify && this._onNotify(t, e), this.emit(t, e), this._onNotify_a(t, e))
      }, r.prototype._onNotify_b = function(t, e) {}, r.prototype._onNotify_a = function(t, e) {}, r.prototype.setInterval = function(e, n, r) {
        var i = t.setInterval.apply(t, arguments);
        return (this._timeoutIdList || (this._timeoutIdList = [])).push(i), i
      }, r.prototype.clearInterval = function(e) {
        var n = this._timeoutIdList;
        if (n) {
          var r = n.indexOf(e);
          if (r >= 0) return n.splice(r, 1), t.clearInterval(e), !0
        }
        return !1
      }, r.prototype.setTimeout = function(e, n, r) {
        var i = t.setTimeout.apply(t, arguments);
        return (this._timeoutIdList || (this._timeoutIdList = [])).push(i), i
      }, r.prototype.clearTimeout = function(e) {
        var n = this._timeoutIdList;
        if (n) {
          var r = n.indexOf(e);
          if (r >= 0) return n.splice(r, 1), t.clearTimeout(e), !0
        }
        return !1
      }, r
    }(t.DyPropCtrl);
    t.BaseCtrl = r, e(r.prototype, "mo.BaseCtrl");
    var i = r.prototype;
    t.__define(i, "accCtrl", (function() {
      return this.gMgr && this.gMgr.accCtrl
    })), t.__define(i, "usrCtrl", (function() {
      return this.gMgr && this.gMgr.usrCtrl
    }))
  }(s || (s = {})),
  function(t) {
    var r = [],
      i = function(e) {
        function i(t) {
          return e.call(this, t) || this
        }
        return n(i, e), Object.defineProperty(i.prototype, "mode", {
          get: function() {
            return this._mbClass ? "ctrl" : this._mode
          },
          enumerable: !1,
          configurable: !0
        }), i.prototype._onNew = function() {
          e.prototype._onNew.call(this);
          var t = this._ctorOpt;
          t.mbIdKeys && (this.mbIdKeys = t.mbIdKeys), t.mode && (this._mode = t.mode), t.mbClass && (this._mbClass = t.mbClass)
        }, i.prototype.ctor_b = function() {
          e.prototype.ctor_b.call(this), this.mbMap = {}
        }, i.prototype.ctor_a = function() {
          e.prototype.ctor_a.call(this), "ctrl" == this.mode && this._addOperKey("mbMap", !0)
        }, i.prototype.setMbClassGetter = function(t) {
          this._mbClassGetter = t
        }, i.prototype._getMbClass = function(t, e) {
          return this._mbClassGetter ? this._mbClassGetter(t, e) : this._mbClass
        }, i.prototype._addOperMb = function(e, n, r) {
          if ("ctrl" == this.mode) {
            var i = new n;
            return this[e] = i, this._addOperKey(e), r && r(i), t.__doGMgrBound(i, this.gMgr), this.hasGMgrReady && t.__doGMgrReady(i), i
          }
        }, i.prototype._updateMb = function(e, n, r) {
          var i = this.mbMap,
            o = !!i[e];
          return "ctrl" == this.mode ? (r = r || this._getMbClass(e, n), this._handleCtrl(e, (function(t) {
            t.setData(n)
          }), r)) : i[e] = t.OBJ.merge(i[e] || {}, n), o || this.emit("ON_ADD_MB", e, i[e]), i[e]
        }, i.prototype._handleCtrl = function(e, n, r) {
          var i = this,
            o = i.mbMap,
            a = o[e];
          if (!a) {
            var s = r;
            if (!s) return t.error("请为" + i.__className + "设置MbClass！"), null;
            (a = new s)._mgr = i, t.__doGMgrBound(a, i.gMgr), i.hasGMgrReady && t.__doGMgrReady(a), o[e] = a
          }
          return n(a), a
        }, i.prototype._onWashMbData_b = function(t) {}, i.prototype._onWashMbData_a = function(t) {}, i.prototype._onMb_b = function(t, e) {}, i.prototype._onMb_a = function(t, e) {}, i.prototype.getMbKey = function(e) {
          if (!e) return null;
          var n = this.mbIdKeys;
          if (!n || !n.length) return t.error("请先设置" + this.__className + "的mbIdKeys！"), null;
          r.length = 0;
          for (var i = !0, o = 0, a = n.length; o < a; o++) {
            var s = n[o];
            if (null == s) {
              i = !1;
              break
            }
            var l = t.OBJ.getValue(e, s);
            if (null == l) {
              i = !1;
              break
            }
            r.push(l)
          }
          var u = i ? r.join("|") : null;
          return r.length = 0, u
        }, i.prototype.updateMbs = function(e, n) {
          var r = this,
            i = r.mbIdKeys;
          if (!i || !i.length) return t.error("请先设置" + r.__className + "的mbIdKeys！"), !1;
          if (!e || !e.length) return !1;
          for (var o = {}, a = r.mbMap, s = [], l = 0, u = e.length; l < u; l++) {
            var p = e[l];
            if (p) {
              t.__doPhase(r, "_onWashMbData", [p]);
              var c = r.getMbKey(p);
              if (c) {
                var h = !!a[c],
                  f = r._updateMb(c, p);
                f && (o[c] = 1, t.__doPhase(r, "_onMb", [f, c]), n && n(f, c, p), h || s.push(c))
              }
            }
          }
          return r.emit("UPDATE_MB_MAP", Object.keys(o), s, []), !0
        }, i.prototype.updateMbMap = function(e, n) {
          var r = this;
          if (t.OBJ.isEmpty(e)) return !1;
          var i = r.mbMap,
            o = [],
            a = [];
          for (var s in e) {
            var l = e[s];
            if (l) {
              var u = !!i[s];
              t.__doPhase(r, "_onWashMbData", [l]);
              var p = r._updateMb(s, l);
              p && (t.__doPhase(r, "_onMb", [p, s]), n && n(p, s, l), u || o.push(s))
            } else a.push(s), r._rmMb(s)
          }
          return r.emit("UPDATE_MB_MAP", Object.keys(e), o, a), !0
        }, i.prototype.getMb = function(t) {
          return this.mbMap[t]
        }, i.prototype.hasMb = function(t) {
          return !!this.mbMap[t]
        }, i.prototype.getMbs = function(t, e) {
          var n = [],
            r = this.mbMap;
          if (r)
            if (t)
              for (var i = 0; i < t.length; i++) {
                var o = r[t[i]];
                !o || e && !e(o) || n.push(o)
              } else
                for (var a in r) !(i = r[a]) || e && !e(i) || n.push(i);
          return n
        }, i.prototype.rmAllMbs = function() {
          var t = this.mbMap;
          for (var e in t) this._rmMb(e);
          this.emit("ON_CLEAR_MB_MAP")
        }, i.prototype.rmMbs = function(t) {
          if (t)
            for (var e = 0; e < t.length; e++) this._rmMb(t[e])
        }, i.prototype._rmMb = function(t) {
          var e = this.mbMap[t];
          delete this.mbMap[t], e && (this.emit("ON_RM_MB", e), e.doDtor && e.doDtor())
        }, i.prototype.updateTot = function(e) {
          e && (this._initedByTot || (t.__doPhase(this, "_onInitByTot", [e]), this._initedByTot = !0), this._updateTot(e), t.__doPhase(this, "_onTot", [e]))
        }, i.prototype._updateTot = function(t) {
          t.list && this.updateMbs(t.list), t.map && this.updateMbMap(t.map), t.data && this.setData(t.data)
        }, i.prototype._onInitByTot_b = function(t) {}, i.prototype._onInitByTot_a = function(t) {}, i.prototype._onTot_b = function(t) {}, i.prototype._onTot_a = function(t) {}, i.prototype.eachMb = function(t) {
          if (!this.destroyed) {
            var e = this.mbMap;
            for (var n in e) {
              var r = e[n];
              if (r && 1 == t(r)) break
            }
          }
        }, i
      }(t.BaseCtrl);
    i.ON_RM_MB = "ON_RM_MB", i.ON_ADD_MB = "ON_ADD_MB", i.ON_CLEAR_MB_MAP = "ON_CLEAR_MB_MAP", i.ON_UPDATE_MB_MAP = "UPDATE_MB_MAP", t.BaseMgr = i, e(i.prototype, "mo.BaseMgr")
  }(s || (s = {})),
  function(t) {
    var r = function(e) {
      function r() {
        return null !== e && e.apply(this, arguments) || this
      }
      return n(r, e), r.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._moduleMap = {}
      }, r.prototype.setModule = function(t, e) {
        this._moduleMap[t] = e
      }, r.prototype._onGMgrReady_b = function(n) {
        e.prototype._onGMgrReady_b.call(this, n);
        var r = this,
          i = r.netMgr;
        i && i.onNotify("common", (function(e) {
          if (e) {
            var n = e.$evt;
            if (n) {
              var i = n.name,
                o = i.split("."),
                a = null,
                s = t.DS.deCode(n.data || {}, "G.ISyncData");
              o.length > 1 && (a = o.shift());
              var l = r._moduleMap[a];
              !l || n.extId && n.extId != l.notifyExtId || l.doNotify(i, s), r.emit(i, s)
            }
          }
        }))
      }, r
    }(t.BaseCtrl);
    t.NotifyCtrl = r, e(r.prototype, "mo.NotifyCtrl"), t.GMgr.register(r)
  }(s || (s = {})),
  function(t) {
    var r = function(e) {
      function r() {
        return null !== e && e.apply(this, arguments) || this
      }
      return n(r, e), r.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._map = {}
      }, r.prototype.register = function(t, e) {
        this._map[t] = e
      }, r.prototype.has = function(t) {
        if (!t || !t.length) return !1;
        var e = "string" == typeof t ? t : t[0];
        return !!this._map[e]
      }, r.prototype.run = function(e, n) {
        var r = e[0],
          i = this._map[r];
        if (i) {
          for (var o = [], a = 1; a < e.length; a++) o.push(t.STR.parseNumOrStr(e[a]));
          return i(o, n)
        }
        var s = "未注册的公式：" + r;
        if (this.throwIfNotRegister) throw s;
        t.error(s)
      }, r
    }(t.Class);
    t.CfgHandlerMgr = r, e(r.prototype, "mo.CfgHandlerMgr")
  }(s || (s = {}));