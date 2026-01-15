var e = require("../../@babel/runtime/helpers/typeof");
System.register([], (function(r, t) {
  return {
    execute: function() {
      System.register("chunks:///_virtual/rollupPluginModLoBabelHelpers.js", [], (function(r) {
        return {
          execute: function() {
            function t(e, r) {
              for (var t = 0; t < r.length; t++) {
                var i = r[t];
                i.enumerable = i.enumerable || !1, i.configurable = !0, "value" in i && (i.writable = !0), Object.defineProperty(e, o(i.key), i)
              }
            }

            function i(e, t) {
              return (i = r("setPrototypeOf", Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, r) {
                return e.__proto__ = r, e
              }))(e, t)
            }

            function n(r, t) {
              if ("object" != e(r) || null === r) return r;
              var i = r[Symbol.toPrimitive];
              if (void 0 !== i) {
                var n = i.call(r, t || "default");
                if ("object" != e(n)) return n;
                throw new TypeError("@@toPrimitive must return a primitive value.")
              }
              return ("string" === t ? String : Number)(r)
            }

            function o(r) {
              var t = n(r, "string");
              return "symbol" == e(t) ? t : String(t)
            }
            r({
              applyDecoratedDescriptor: function(e, r, t, i, n) {
                var o = {};
                return Object.keys(i).forEach((function(e) {
                  o[e] = i[e]
                })), o.enumerable = !!o.enumerable, o.configurable = !!o.configurable, ("value" in o || o.initializer) && (o.writable = !0), o = t.slice().reverse().reduce((function(t, i) {
                  return i(e, r, t) || t
                }), o), n && void 0 !== o.initializer && (o.value = o.initializer ? o.initializer.call(n) : void 0, o.initializer = void 0), void 0 === o.initializer && (Object.defineProperty(e, r, o), o = null), o
              },
              assertThisInitialized: function(e) {
                if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                return e
              },
              createClass: function(e, r, i) {
                return r && t(e.prototype, r), i && t(e, i), Object.defineProperty(e, "prototype", {
                  writable: !1
                }), e
              },
              inheritsLoose: function(e, r) {
                e.prototype = Object.create(r.prototype), e.prototype.constructor = e, i(e, r)
              },
              initializerDefineProperty: function(e, r, t, i) {
                t && Object.defineProperty(e, r, {
                  enumerable: t.enumerable,
                  configurable: t.configurable,
                  writable: t.writable,
                  value: t.initializer ? t.initializer.call(i) : void 0
                })
              },
              setPrototypeOf: i,
              toPrimitive: n,
              toPropertyKey: o
            })
          }
        }
      }))
    }
  }
}));