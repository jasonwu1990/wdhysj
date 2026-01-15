var e, t;
System.register("chunks:///_virtual/$GlobalNodeBinder.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, r, i, n, o, s, l;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, r = e.inheritsLoose, i = e.initializerDefineProperty, n = e.assertThisInitialized
    }, function(e) {
      o = e.cclegacy, s = e._decorator, l = e.Component
    }],
    execute: function() {
      var a, c, u;
      o._RF.push({}, "48940G169RDk5TuC+mzMDOd", "$GlobalNodeBinder", void 0);
      var g = s.ccclass,
        p = s.property;
      e("$GlobalNodeBinder", g("$GlobalNodeBinder")((u = t((c = function(e) {
        function t() {
          for (var t, r = arguments.length, o = new Array(r), s = 0; s < r; s++) o[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(o)) || this, i(t, "objName", u, n(t)), t
        }
        return r(t, e), t.prototype.onLoad = function() {
          this.objName && (globalThis["__node__" + this.objName] = this.node)
        }, t
      }(l)).prototype, "objName", [p], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), a = c)) || a), o._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/base-struct.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, r, i;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      r = e.cclegacy, i = e._decorator
    }],
    execute: function() {
      var n;
      r._RF.push({}, "fd1ad/mzqdCa5GzTI4HR5Of", "base-struct", void 0);
      var o = i.ccclass;
      e("EaseData", o("EaseData")(n = function(e) {
        function r() {
          return e.apply(this, arguments) || this
        }
        return t(r, e), r
      }(mo.EaseData)) || n), r._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/BreatheAni.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, r, i, n, o, s;
  return {
    setters: [function(e) {
      t = e.inheritsLoose, r = e.applyDecoratedDescriptor, i = e.initializerDefineProperty, n = e.assertThisInitialized
    }, function(e) {
      o = e.cclegacy, s = e._decorator
    }],
    execute: function() {
      var l, a, c, u, g, p, _, f, h, d, y, b;
      o._RF.push({}, "3fd3enNgr1Hro37fKCSvcJ3", "BreatheAni", void 0);
      var m = s.property,
        v = s.menu,
        S = s.executeInEditMode;
      e("BreatheAni", (l = mo.ccclass("BreatheAni"), a = v("UI/BreatheAni"), c = m({
        tooltip: "每次间隔时间(s)"
      }), u = m({
        tooltip: "每次缩放次数"
      }), g = m({
        tooltip: "缩放比例"
      }), p = m({
        tooltip: "缩放时间(s)"
      }), l(_ = a(_ = S((f = function(e) {
        function r() {
          for (var t, r = arguments.length, o = new Array(r), s = 0; s < r; s++) o[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(o)) || this, i(t, "gap", h, n(t)), i(t, "sacleNum", d, n(t)), i(t, "distance", y, n(t)), i(t, "totDuration", b, n(t)), t
        }
        return t(r, e), r
      }(G.BreatheAni), h = r(f.prototype, "gap", [c], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), d = r(f.prototype, "sacleNum", [u], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), y = r(f.prototype, "distance", [g], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return .9
        }
      }), b = r(f.prototype, "totDuration", [p], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return .8
        }
      }), _ = f)) || _) || _) || _)), o._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/BreatheOpacityAni.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, r, i, n, o, s;
  return {
    setters: [function(e) {
      t = e.inheritsLoose, r = e.applyDecoratedDescriptor, i = e.initializerDefineProperty, n = e.assertThisInitialized
    }, function(e) {
      o = e.cclegacy, s = e._decorator
    }],
    execute: function() {
      var l, a, c, u, g, p, _, f;
      o._RF.push({}, "3c45dmP4vJKTozmpcCzQLKY", "BreatheOpacityAni", void 0);
      var h = s.property,
        d = s.menu,
        y = s.executeInEditMode;
      e("BreatheOpacityAni", (l = mo.ccclass("BreatheOpacityAni"), a = d("UI/BreatheOpacityAni"), c = h({
        tooltip: "目标透明度"
      }), u = h({
        tooltip: "动画时间(s)"
      }), l(g = a(g = y((p = function(e) {
        function r() {
          for (var t, r = arguments.length, o = new Array(r), s = 0; s < r; s++) o[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(o)) || this, i(t, "dstOpacity", _, n(t)), i(t, "duration", f, n(t)), t
        }
        return t(r, e), r
      }(G.BreatheOpacityAni), _ = r(p.prototype, "dstOpacity", [c], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return .9
        }
      }), f = r(p.prototype, "duration", [u], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return .8
        }
      }), g = p)) || g) || g) || g)), o._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/CameraExt.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, r, i, n, o, s, l, a, c;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, r = e.inheritsLoose, i = e.initializerDefineProperty, n = e.assertThisInitialized, o = e.createClass
    }, function(e) {
      s = e.cclegacy, l = e._decorator, a = e.Layers, c = e.Camera
    }],
    execute: function() {
      var u, g, p, _, f, h;
      s._RF.push({}, "c8c317YNttCKZpndh1X0akR", "CameraExt", void 0);
      var d = l.ccclass,
        y = l.property;
      e("CameraExt", (u = d("CameraExt"), g = y({
        serializable: !0
      }), p = y({
        type: a.BitMask,
        displayOrder: 1,
        tooltip: "渲染掩码，声明在当前相机中可渲染的节点层级集合。"
      }), u((h = t((f = function(e) {
        function t() {
          for (var t, r = arguments.length, o = new Array(r), s = 0; s < r; s++) o[s] = arguments[s];
          return (t = e.call.apply(e, [this].concat(o)) || this).visibilityBak = 0, i(t, "_renderAbility", h, n(t)), t
        }
        return r(t, e), t.prototype.onLoad = function() {
          e.prototype.onLoad.call(this), this._camera.renderAblility = this._renderAbility
        }, o(t, [{
          key: "renderAbility",
          get: function() {
            return this._renderAbility
          },
          set: function(e) {
            this._renderAbility = e, this._camera && (this._camera.renderAblility = e)
          }
        }]), t
      }(c)).prototype, "_renderAbility", [g], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), t(f.prototype, "renderAbility", [p], Object.getOwnPropertyDescriptor(f.prototype, "renderAbility"), f.prototype), _ = f)) || _)), s._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/ClickListener.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, r, i;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      r = e.cclegacy, i = e._decorator
    }],
    execute: function() {
      var n;
      r._RF.push({}, "e4567c5w91AIYsXvvGWETNo", "ClickListener", void 0);
      var o = i.ccclass;
      e("ClickListener", o("ClickListener")(n = function(e) {
        function r() {
          return e.apply(this, arguments) || this
        }
        return t(r, e), r
      }(mo.CC.ClickListener)) || n), r._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/DDBinder.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, r, i, n, o, s, l;
  return {
    setters: [function(e) {
      t = e.inheritsLoose, r = e.applyDecoratedDescriptor, i = e.createClass, n = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      s = e.cclegacy, l = e._decorator
    }],
    execute: function() {
      var a, c, u, g, p, _, f, h, d, y, b, m, v, S, x, C, w, z, k, R, P;
      s._RF.push({}, "1d9dfUjvTpLM63XAHQK60Dd", "DDBinder", void 0);
      var D = l.ccclass,
        H = l.property,
        L = e("DDAni", D("DDAni")(a = function(e) {
          function r() {
            return e.apply(this, arguments) || this
          }
          return t(r, e), r
        }(mo.CC.DDAni)) || a),
        M = e("DDExpItem", (c = D("DDExpItem"), u = H(L), c((p = function(e) {
          function r() {
            for (var t, r = arguments.length, i = new Array(r), s = 0; s < r; s++) i[s] = arguments[s];
            return t = e.call.apply(e, [this].concat(i)) || this, n(t, "ani", _, o(t)), t
          }
          return t(r, e), r
        }(mo.CC.DDExpItem), _ = r(p.prototype, "ani", [u], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: null
        }), g = p)) || g)),
        A = e("DDProp", (f = D("DDProp"), h = H([M]), f((y = function(e) {
          function r() {
            for (var t, r = arguments.length, i = new Array(r), s = 0; s < r; s++) i[s] = arguments[s];
            return t = e.call.apply(e, [this].concat(i)) || this, n(t, "exps", b, o(t)), t
          }
          return t(r, e), r
        }(mo.CC.DDProp), b = r(y.prototype, "exps", [h], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function() {
            return []
          }
        }), d = y)) || d)),
        E = e("DDEasyProp", D("DDEasyProp")(m = function(e) {
          function r() {
            return e.apply(this, arguments) || this
          }
          return t(r, e), r
        }(mo.CC.DDEasyProp)) || m);
      e("DDBinder", (v = mo.ccclass("DDBinder"), S = H({
        type: [A]
      }), x = H({
        type: [A]
      }), C = H({
        type: [E]
      }), w = H({
        type: [E]
      }), v((k = function(e) {
        function r() {
          for (var t, r = arguments.length, i = new Array(r), s = 0; s < r; s++) i[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(i)) || this, n(t, "_props", R, o(t)), n(t, "_easyProps", P, o(t)), t
        }
        return t(r, e), i(r, [{
          key: "props",
          get: function() {
            return this._props
          },
          set: function(e) {
            this._props = e
          }
        }, {
          key: "easyProps",
          get: function() {
            return this._easyProps
          },
          set: function(e) {
            this._easyProps = e
          }
        }]), r
      }(mo.CC.DDBinder), R = r(k.prototype, "_props", [S], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return []
        }
      }), r(k.prototype, "props", [x], Object.getOwnPropertyDescriptor(k.prototype, "props"), k.prototype), P = r(k.prototype, "_easyProps", [C], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return []
        }
      }), r(k.prototype, "easyProps", [w], Object.getOwnPropertyDescriptor(k.prototype, "easyProps"), k.prototype), z = k)) || z)), s._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/DDDataBridge.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, r;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      r = e.cclegacy
    }],
    execute: function() {
      var i;
      r._RF.push({}, "cf813HUDYJAx7ghwyjt5R8Y", "DDDataBridge", void 0), e("DDDataBridge", mo.ccclass("DDDataBridge")(i = function(e) {
        function r() {
          return e.apply(this, arguments) || this
        }
        return t(r, e), r
      }(mo.CC.DDDataBridge)) || i), r._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/EntranceBase.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./index2.ts", "./index3.ts", "./index.ts", "./CameraExt.ts"], (function(e) {
  var t, r, i, n, o, s, l, a, c;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      r = e.cclegacy, i = e.director, n = e.Director, o = e.Input, s = e.NodeEventType, l = e.Component
    }, null, function(e) {
      a = e.init
    }, null, function(e) {
      c = e.CameraExt
    }],
    execute: function() {
      r._RF.push({}, "c382aIBrsNPJ5TzWm+dAILo", "EntranceBase", void 0), a(), e("EntranceBase", function(e) {
        function r() {
          return e.apply(this, arguments) || this
        }
        t(r, e);
        var l = r.prototype;
        return l.start = function() {
          var e = this;
          i.on(n.EVENT_BEFORE_RENDER, e._beforeRender, e), i.on(n.EVENT_AFTER_RENDER, e._afterRender, e), e.node.on(o.EventType.TOUCH_START, e.onTouchStart, e, !0), e.node.on(o.EventType.TOUCH_MOVE, e.onTouchMove, e, !0), e.node.on(o.EventType.TOUCH_END, e.onTouchEnd, e, !0), e.node.on(o.EventType.TOUCH_CANCEL, e.onTouchCancel, e, !0), e.node.on(s.SIZE_CHANGED, e.onSizeChanged, e), G.boot((function(t) {
            if (t) return console.error(t);
            e._onBoot(), e.onSizeChanged()
          }))
        }, l._beforeRender = function() {
          var e = i.getScene().getChildByName("Canvas").getChildByName("Camera").getComponent(c);
          e.visibilityBak = e.visibility, e.visibility = e.renderAbility
        }, l._afterRender = function() {
          var e = i.getScene().getChildByName("Canvas").getChildByName("Camera").getComponent(c);
          e.visibility = e.visibilityBak, e.visibilityBak = 0
        }, l._onBoot = function() {}, l.onTouchStart = function(e) {
          mo.emitter.emit("TOUCH_SCREEN_START", e)
        }, l.onTouchMove = function(e) {
          mo.emitter.emit("TOUCH_SCREEN_MOVE", e)
        }, l.onTouchEnd = function(e) {
          mo.emitter.emit("TOUCH_SCREEN_END", e)
        }, l.onTouchCancel = function(e) {
          mo.emitter.emit("TOUCH_SCREEN_CANCEL", e)
        }, l.onSizeChanged = function() {
          mo.setTimeout((function() {
            var e = mo.CC.$$scaleMode;
            G.isNarrow = e.winHeight / e.width < CONST.WIDE_SCREEN
          }), 0)
        }, l.update = function(e) {
          mo.emitter.emit("ON_CC_UPDATE", 1e3 * e)
        }, l.lateUpdate = function(e) {
          mo.emitter.emit("ON_LATE_CC_UPDATE", 1e3 * e)
        }, r
      }(l)), r._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/EventStater.ts", ["cc"], (function(e) {
  var t;
  return {
    setters: [function(e) {
      t = e.cclegacy
    }],
    execute: function() {
      t._RF.push({}, "619f3MD93NIKrFgXEneo2Mu", "EventStater", void 0), e("EventStater", function() {
        function e() {
          this.started = !1, this.isIng = !1, this.paused = !1, this.owner = void 0, this.onReset = void 0, this.onStart = void 0, this.onEnd = void 0, this.onIng = void 0, this.onCancel = void 0
        }
        var t = e.prototype;
        return t.reset = function() {
          this.started = !1, this.isIng = !1, this.onReset && this.onReset(this)
        }, t.start = function(e) {
          if (this.paused) return null;
          this.started = !0, this.onStart && this.onStart(e, this)
        }, t.end = function(e) {
          return this.paused ? null : this.started ? (this.started = !1, this.isIng = !1, void(this.onEnd && this.onEnd(e, this))) : null
        }, t.ing = function(e) {
          return this.paused ? null : this.started ? (this.isIng = !0, void(this.onIng && this.onIng(e, this))) : null
        }, t.cancel = function(e) {
          if (this.paused) return null;
          this.onCancel && this.onCancel(e, this)
        }, e
      }()), t._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/FarmMapTouch.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, r, i;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      r = e.cclegacy, i = e._decorator
    }],
    execute: function() {
      var n;
      r._RF.push({}, "dfaa8TI9o1Eh6LRNTJjTi2C", "FarmMapTouch", void 0);
      var o = i.ccclass,
        s = i.menu;
      i.executeInEditMode, e("FarmMapTouch", o("FarmMapTouch")(n = s("input/FarmMapTouch")(n = function(e) {
        function r() {
          return e.apply(this, arguments) || this
        }
        return t(r, e), r
      }(G.FarmMapTouch)) || n) || n), r._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/FixHeight.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, r, i, n, o, s;
  return {
    setters: [function(e) {
      t = e.inheritsLoose, r = e.applyDecoratedDescriptor, i = e.initializerDefineProperty, n = e.assertThisInitialized
    }, function(e) {
      o = e.cclegacy, s = e._decorator
    }],
    execute: function() {
      var l, a, c, u, g, p, _, f, h;
      o._RF.push({}, "f68b3NkvGBLya6U5UJBbspn", "FixHeight", void 0);
      var d = s.property;
      s.executeInEditMode, e("FixHeight", (l = mo.ccclass("FixHeight"), a = d({
        tooltip: "矮屏坐标"
      }), c = d({
        tooltip: "长屏坐标"
      }), u = d({
        tooltip: "默认适配的是Y坐标的位置，开启后适配的是组件的高度"
      }), l((p = function(e) {
        function r() {
          for (var t, r = arguments.length, o = new Array(r), s = 0; s < r; s++) o[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(o)) || this, i(t, "min", _, n(t)), i(t, "max", f, n(t)), i(t, "fixHeight", h, n(t)), t
        }
        return t(r, e), r
      }(G.FixHeight), _ = r(p.prototype, "min", [a], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), f = r(p.prototype, "max", [c], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), h = r(p.prototype, "fixHeight", [u], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), g = p)) || g)), o._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/FixScale.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, r, i, n, o, s;
  return {
    setters: [function(e) {
      t = e.inheritsLoose, r = e.applyDecoratedDescriptor, i = e.initializerDefineProperty, n = e.assertThisInitialized
    }, function(e) {
      o = e.cclegacy, s = e._decorator
    }],
    execute: function() {
      var l, a, c, u, g, p, _;
      o._RF.push({}, "435ae2tGyxO6LGsec7fwG1W", "FixScale", void 0);
      var f = s.property;
      s.executeInEditMode, e("FixScale", (l = mo.ccclass("FixScale"), a = f({
        tooltip: "矮屏缩放"
      }), c = f({
        tooltip: "长屏缩放"
      }), l((g = function(e) {
        function r() {
          for (var t, r = arguments.length, o = new Array(r), s = 0; s < r; s++) o[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(o)) || this, i(t, "min", p, n(t)), i(t, "max", _, n(t)), t
        }
        return t(r, e), r
      }(G.FixScale), p = r(g.prototype, "min", [a], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), _ = r(g.prototype, "max", [c], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), u = g)) || u)), o._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/FmlRaceScrollView.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, r, i;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      r = e.cclegacy, i = e._decorator
    }],
    execute: function() {
      var n;
      r._RF.push({}, "891c4jq+T9KVaqxERp1+tH3", "FmlRaceScrollView", void 0);
      var o = i.ccclass,
        s = i.menu;
      e("FmlRaceScrollView", o("FmlRaceScrollView")(n = s("input/FmlRaceScrollView")(n = function(e) {
        function r() {
          return e.apply(this, arguments) || this
        }
        return t(r, e), r
      }(G.FmlRaceScrollView)) || n) || n), r._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/Grid.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./base-struct.ts"], (function(e) {
  var t, r, i, n, o, s, l, a, c, u;
  return {
    setters: [function(e) {
      t = e.inheritsLoose, r = e.applyDecoratedDescriptor, i = e.initializerDefineProperty, n = e.assertThisInitialized
    }, function(e) {
      o = e.cclegacy, s = e._decorator, l = e.UITransform, a = e.Enum, c = e.CCInteger
    }, function(e) {
      u = e.EaseData
    }],
    execute: function() {
      var g, p, _, f, h, d, y, b, m, v, S, x, C, w, z, k, R, P, D, H, L, M, A, E, F, I, B, T, j, O, N, G, U, W;
      o._RF.push({}, "e9e49UfAapCCqlHM1Q+gsxV", "Grid", void 0);
      var V = s.ccclass,
        q = s.executeInEditMode,
        K = s.property,
        Y = s.type,
        J = s.requireComponent;
      e("Grid", (g = V("Grid"), p = J(l), _ = Y(a(mo.CC.SCROLL_DIRECTION)), f = Y(mo.CC.CellCfg), h = Y(c), d = Y(a(mo.CC.LINEAR_ALIGN)), y = Y(a(mo.CC.LINEAR_ALIGN)), b = Y(a(mo.CC.LINEAR_ALIGN)), m = K({
        type: u
      }), v = K({
        type: u
      }), g(S = p(S = q((x = function(e) {
        function r() {
          for (var t, r = arguments.length, o = new Array(r), s = 0; s < r; s++) o[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(o)) || this, i(t, "direction", C, n(t)), i(t, "cellCfgList", w, n(t)), i(t, "onCellClick", z, n(t)), i(t, "defaultSelectedIdx", k, n(t)), i(t, "rowSpacing", R, n(t)), i(t, "colSpacing", P, n(t)), i(t, "padding", D, n(t)), i(t, "align", H, n(t)), i(t, "rowAlign", L, n(t)), i(t, "cellAlign", M, n(t)), i(t, "draggable", A, n(t)), i(t, "rowReverse", E, n(t)), i(t, "colReverse", F, n(t)), i(t, "multiSelect", I, n(t)), i(t, "idName", B, n(t)), i(t, "presetCount", T, n(t)), i(t, "circular", j, n(t)), i(t, "pinPosScalar", O, n(t)), i(t, "rl4pdScalar", N, n(t)), i(t, "attractionEnabled", G, n(t)), i(t, "fadeIn", U, n(t)), i(t, "fadeIn4Refresh", W, n(t)), t
        }
        return t(r, e), r
      }(mo.CC.Grid), C = r(x.prototype, "direction", [_], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), w = r(x.prototype, "cellCfgList", [f], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return [new mo.CC.CellCfg]
        }
      }), z = r(x.prototype, "onCellClick", [K], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), k = r(x.prototype, "defaultSelectedIdx", [K], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return -1
        }
      }), R = r(x.prototype, "rowSpacing", [K], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 5
        }
      }), P = r(x.prototype, "colSpacing", [K], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 5
        }
      }), D = r(x.prototype, "padding", [h], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return [0, 0, 0, 0]
        }
      }), H = r(x.prototype, "align", [d], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), L = r(x.prototype, "rowAlign", [y], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), M = r(x.prototype, "cellAlign", [b], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), A = r(x.prototype, "draggable", [K], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !0
        }
      }), E = r(x.prototype, "rowReverse", [K], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), F = r(x.prototype, "colReverse", [K], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), I = r(x.prototype, "multiSelect", [K], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), B = r(x.prototype, "idName", [K], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), T = r(x.prototype, "presetCount", [K], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), j = r(x.prototype, "circular", [K], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), O = r(x.prototype, "pinPosScalar", [K], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), N = r(x.prototype, "rl4pdScalar", [K], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), G = r(x.prototype, "attractionEnabled", [K], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), U = r(x.prototype, "fadeIn", [m], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), W = r(x.prototype, "fadeIn4Refresh", [v], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), S = x)) || S) || S) || S)), o._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/GridArrCtrl.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, r, i, n, o, s, l, a, c;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, r = e.inheritsLoose, i = e.initializerDefineProperty, n = e.assertThisInitialized
    }, function(e) {
      o = e.cclegacy, s = e._decorator, l = e.Node, a = e.UIOpacity, c = e.Component
    }],
    execute: function() {
      var u, g, p, _, f, h, d;
      o._RF.push({}, "0f45aYWwPlNmJsgY2KKHPxk", "GridArrCtrl", void 0);
      var y = s.ccclass,
        b = s.property,
        m = s.executeInEditMode;
      e("GridArrCtrl", (u = y("GridArrCtrl"), g = b({
        type: l,
        tooltip: "列表起始箭头",
        serializable: !0
      }), p = b({
        type: l,
        tooltip: "列表末尾箭头",
        serializable: !0
      }), u(_ = m((h = t((f = function(e) {
        function t() {
          for (var t, r = arguments.length, o = new Array(r), s = 0; s < r; s++) o[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(o)) || this, i(t, "arrB", h, n(t)), i(t, "arrE", d, n(t)), t._visibleValues = [], t._uiOpacityComps = [], t
        }
        r(t, e);
        var o = t.prototype;
        return o.onLoad = function() {
          if (!mo.EDITOR) {
            var e = this,
              t = [e.arrB, e.arrE],
              r = e.node.getComponent("Grid");
            if (r) {
              for (var i, n, o = 0; o < t.length; o++)(i = t[o]) && (i.active = !0, (n = i.getComponent(a) || i.addComponent(a)).opacity = 0, e._uiOpacityComps[o] = n);
              var s = r.logic;
              s.setCellPosListenable([0, "e:0"]), s.on("ON_CELL_POS", e._onCellPos, e), s.checkCellPosListener(), r.ddWgt.on("list", (function() {
                e._visibleValues[0] = !1, e._visibleValues[1] = !1, s.checkCellPosListener()
              }))
            }
          }
        }, o.update = function(e) {
          if (!mo.EDITOR)
            for (var t, r, i = 0; i < 2; i++) t = this._uiOpacityComps[i], r = this._visibleValues[i], t && (0 != t.opacity || r) && (255 == t.opacity && r || (t.opacity += 1275 * (r ? e : -e), t.opacity < 0 ? t.opacity = 0 : t.opacity > 255 && (t.opacity = 255)))
        }, o._onCellPos = function(e, t, r, i) {
          var n = 0 == e.idx || e.idx != t - 1 && null;
          if (null != n) {
            var o, s = n ? 0 : 1,
              l = e.virtualY,
              a = e.length;
            o = !e.visible || (n ? l < -1 : l + a >= r + 1), this._visibleValues[s] = o
          }
        }, t
      }(c)).prototype, "arrB", [g], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), d = t(f.prototype, "arrE", [p], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), _ = f)) || _) || _)), o._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/GScrollView.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, r, i, n, o, s, l;
  return {
    setters: [function(e) {
      t = e.inheritsLoose, r = e.applyDecoratedDescriptor, i = e.initializerDefineProperty, n = e.assertThisInitialized
    }, function(e) {
      o = e.cclegacy, s = e._decorator, l = e.Node
    }],
    execute: function() {
      var a, c, u, g, p, _, f, h, d, y, b, m;
      o._RF.push({}, "543adau0hZMSqVmFiWILFHe", "GScrollView", void 0);
      var v = s.menu,
        S = s.executeInEditMode,
        x = s.property;
      s.type, e("GScrollView", (a = mo.ccclass("GScrollView"), c = v("UI/GScrollView"), u = x({
        type: l,
        tooltip: "顶部箭头",
        serializable: !0
      }), g = x({
        type: l,
        tooltip: "底部箭头",
        serializable: !0
      }), p = x({
        type: l,
        tooltip: "左侧箭头",
        serializable: !0
      }), _ = x({
        type: l,
        tooltip: "右侧箭头",
        serializable: !0
      }), a(f = c(f = S((h = function(e) {
        function r() {
          for (var t, r = arguments.length, o = new Array(r), s = 0; s < r; s++) o[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(o)) || this, i(t, "arrTop", d, n(t)), i(t, "arrBottom", y, n(t)), i(t, "arrLeft", b, n(t)), i(t, "arrRight", m, n(t)), t
        }
        return t(r, e), r
      }(G.GScrollView), d = r(h.prototype, "arrTop", [u], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), y = r(h.prototype, "arrBottom", [g], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), b = r(h.prototype, "arrLeft", [p], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), m = r(h.prototype, "arrRight", [_], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), f = h)) || f) || f) || f)), o._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/GuideMask.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, r, i;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      r = e.cclegacy, i = e._decorator
    }],
    execute: function() {
      var n;
      r._RF.push({}, "0214c0wuo9Pf4jkND2xxi6P", "GuideMask", void 0), i.property;
      var o = i.menu;
      i.executeInEditMode, e("GuideMask", mo.ccclass("GuideMask")(n = o("GuideMask")(n = function(e) {
        function r() {
          return e.apply(this, arguments) || this
        }
        return t(r, e), r
      }(G.GuideMask)) || n) || n), r._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/index.ts", ["cc", "./ClickListener.ts", "./Grid.ts"], (function(e) {
  var t, r, i, n, o, s;
  return {
    setters: [function(e) {
      t = e.cclegacy, r = e.Sorting, i = e.SortingLayers, n = e.sp, o = e.UIOpacity, s = e.native
    }, function(t) {
      e("ClickListener", t.ClickListener)
    }, function(t) {
      e("Grid", t.Grid)
    }],
    execute: function() {
      t._RF.push({}, "3e99ePd6VlI8qmyh3AvqND8", "index", void 0);
      var e = window.cc;
      e.Sorting = r, e.SortingLayers = i, e.sp = n, e.UIOpacity = o, e.native = s, t._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/index2.ts", ["cc"], (function(e) {
  var t;
  return {
    setters: [function(e) {
      t = e.cclegacy
    }],
    execute: function() {
      e("init", (function() {})), t._RF.push({}, "71b7eD/1CVFGIf0t48WSH8K", "index", void 0), t._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/index3.ts", ["cc"], (function(e) {
  var t, r;
  return {
    setters: [function(e) {
      t = e.cclegacy, r = e.Texture2D
    }],
    execute: function() {
      e("init", (function() {
        var e = mo.DD.styleMgr;
        e.register("cc.Label", {
          priorityMap: {
            overflow: 1
          }
        }), e.addRefs("RText", ["$ref.RText"]);
        var t = e.gocStore("$ref.Label"),
          i = e.gocStore("$ref.RText"),
          n = e.gocStore("Rect"),
          o = {
            "*": {
              fontSize: 22,
              lineHeight: 22,
              fontFamily: "Arial"
            },
            default: {
              color: "#ffffff",
              fontFamily: "Arial"
            },
            ul: {
              isUnderline: !0
            },
            bd: {
              isBold: !0
            },
            8: {
              fontSize: 8,
              lineHeight: 8
            },
            9: {
              fontSize: 9,
              lineHeight: 9
            },
            10: {
              fontSize: 10,
              lineHeight: 10
            },
            11: {
              fontSize: 11,
              lineHeight: 11
            },
            12: {
              fontSize: 12,
              lineHeight: 12
            },
            13: {
              fontSize: 13,
              lineHeight: 13
            },
            14: {
              fontSize: 14,
              lineHeight: 14
            },
            15: {
              fontSize: 15,
              lineHeight: 15
            },
            16: {
              fontSize: 16,
              lineHeight: 16
            },
            17: {
              fontSize: 17,
              lineHeight: 17
            },
            18: {
              fontSize: 18,
              lineHeight: 18
            },
            19: {
              fontSize: 19,
              lineHeight: 19
            },
            20: {
              fontSize: 20,
              lineHeight: 20
            },
            21: {
              fontSize: 21,
              lineHeight: 21
            },
            22: {
              fontSize: 22,
              lineHeight: 22
            },
            23: {
              fontSize: 23,
              lineHeight: 23
            },
            24: {
              fontSize: 24,
              lineHeight: 24
            },
            25: {
              fontSize: 25,
              lineHeight: 25
            },
            26: {
              fontSize: 26,
              lineHeight: 26
            },
            27: {
              fontSize: 27,
              lineHeight: 27
            },
            28: {
              fontSize: 28,
              lineHeight: 28
            },
            29: {
              fontSize: 29,
              lineHeight: 29
            },
            30: {
              fontSize: 30,
              lineHeight: 30
            },
            31: {
              fontSize: 31,
              lineHeight: 31
            },
            32: {
              fontSize: 32,
              lineHeight: 32
            },
            33: {
              fontSize: 33,
              lineHeight: 33
            },
            34: {
              fontSize: 34,
              lineHeight: 34
            },
            35: {
              fontSize: 35,
              lineHeight: 35
            },
            36: {
              fontSize: 36,
              lineHeight: 36
            },
            37: {
              fontSize: 37,
              lineHeight: 37
            },
            38: {
              fontSize: 38,
              lineHeight: 38
            },
            39: {
              fontSize: 39,
              lineHeight: 39
            },
            40: {
              fontSize: 40,
              lineHeight: 40
            },
            41: {
              fontSize: 41,
              lineHeight: 41
            },
            42: {
              fontSize: 42,
              lineHeight: 42
            },
            43: {
              fontSize: 43,
              lineHeight: 43
            },
            44: {
              fontSize: 44,
              lineHeight: 44
            },
            45: {
              fontSize: 45,
              lineHeight: 45
            },
            46: {
              fontSize: 46,
              lineHeight: 46
            },
            47: {
              fontSize: 47,
              lineHeight: 47
            },
            48: {
              fontSize: 48,
              lineHeight: 48
            },
            49: {
              fontSize: 49,
              lineHeight: 49
            },
            50: {
              fontSize: 50,
              lineHeight: 50
            },
            51: {
              fontSize: 51,
              lineHeight: 51
            },
            52: {
              fontSize: 52,
              lineHeight: 52
            },
            53: {
              fontSize: 53,
              lineHeight: 53
            },
            54: {
              fontSize: 54,
              lineHeight: 54
            },
            55: {
              fontSize: 55,
              lineHeight: 55
            },
            56: {
              fontSize: 56,
              lineHeight: 56
            },
            57: {
              fontSize: 57,
              lineHeight: 57
            },
            58: {
              fontSize: 58,
              lineHeight: 58
            },
            59: {
              fontSize: 59,
              lineHeight: 59
            },
            60: {
              fontSize: 60,
              lineHeight: 60
            },
            61: {
              fontSize: 61,
              lineHeight: 61
            },
            62: {
              fontSize: 62,
              lineHeight: 62
            },
            63: {
              fontSize: 63,
              lineHeight: 63
            },
            64: {
              fontSize: 64,
              lineHeight: 64
            },
            90: {
              fontSize: 90,
              lineHeight: 90
            },
            lh8: {
              lineHeight: 8
            },
            lh9: {
              lineHeight: 9
            },
            lh10: {
              lineHeight: 10
            },
            lh11: {
              lineHeight: 11
            },
            lh12: {
              lineHeight: 12
            },
            lh13: {
              lineHeight: 13
            },
            lh14: {
              lineHeight: 14
            },
            lh15: {
              lineHeight: 15
            },
            lh16: {
              lineHeight: 16
            },
            lh17: {
              lineHeight: 17
            },
            lh18: {
              lineHeight: 18
            },
            lh19: {
              lineHeight: 19
            },
            lh20: {
              lineHeight: 20
            },
            lh21: {
              lineHeight: 21
            },
            lh22: {
              lineHeight: 22
            },
            lh23: {
              lineHeight: 23
            },
            lh24: {
              lineHeight: 24
            },
            lh25: {
              lineHeight: 25
            },
            lh26: {
              lineHeight: 26
            },
            lh27: {
              lineHeight: 27
            },
            lh28: {
              lineHeight: 28
            },
            lh29: {
              lineHeight: 29
            },
            lh30: {
              lineHeight: 30
            },
            lh31: {
              lineHeight: 31
            },
            lh32: {
              lineHeight: 32
            },
            lh33: {
              lineHeight: 33
            },
            lh34: {
              lineHeight: 34
            },
            lh35: {
              lineHeight: 35
            },
            lh36: {
              lineHeight: 36
            },
            lh37: {
              lineHeight: 37
            },
            lh38: {
              lineHeight: 38
            },
            lh39: {
              lineHeight: 39
            },
            lh40: {
              lineHeight: 40
            },
            lh41: {
              lineHeight: 41
            },
            lh42: {
              lineHeight: 42
            },
            lh43: {
              lineHeight: 43
            },
            lh44: {
              lineHeight: 44
            },
            lh45: {
              lineHeight: 45
            },
            lh46: {
              lineHeight: 46
            },
            lh47: {
              lineHeight: 47
            },
            lh48: {
              lineHeight: 48
            },
            lh49: {
              lineHeight: 49
            },
            lh50: {
              lineHeight: 50
            },
            clamp: {
              overflow: 1
            },
            fixH: {
              overflow: 3
            },
            HAL: {
              horizontalAlign: 0
            },
            HAC: {
              horizontalAlign: 1
            },
            HAR: {
              horizontalAlign: 2
            },
            VAL: {
              verticalAlign: 0
            },
            VAC: {
              verticalAlign: 1
            },
            VAR: {
              verticalAlign: 2
            },
            ft1: {
              source: "fonts/font_1.fnt"
            },
            ft2: {
              source: "fonts/font_2.fnt"
            },
            ft3: {
              source: "fonts/font_3.fnt"
            },
            ft4: {
              source: "fonts/font_4.fnt"
            },
            ft5: {
              source: "fonts/font_5.fnt"
            },
            ft6: {
              source: "fonts/font_6.fnt"
            },
            ft7: {
              source: "fonts/font_7.fnt"
            },
            ft8: {
              source: "fonts/font_8.fnt"
            },
            ft9: {
              source: "fonts/font_9.fnt"
            },
            ft10: {
              source: "fonts/font_10.fnt"
            },
            ft11: {
              source: "fonts/font_11.fnt"
            },
            ft12: {
              source: "fonts/font_12.fnt"
            },
            ft13: {
              source: "fonts/font_13.fnt"
            },
            ft14: {
              source: "fonts/font_14.fnt"
            },
            ft15: {
              source: "fonts/font_15.fnt"
            },
            ft16: {
              source: "fonts/font_16.fnt"
            },
            ft17: {
              source: "fonts/font_17.fnt"
            },
            ft18: {
              source: "fonts/font_18.fnt"
            },
            ft19: {
              source: "fonts/font_19.fnt"
            },
            ft20: {
              source: "fonts/font_20.fnt"
            },
            ft21: {
              source: "fonts/font_21.fnt"
            },
            ft22: {
              source: "fonts/font_22.fnt"
            },
            ft23: {
              source: "fonts/font_23.fnt"
            },
            ft24: {
              source: "fonts/font_24.fnt"
            },
            ft25: {
              source: "fonts/font_25.fnt"
            },
            ft26: {
              source: "fonts/font_26.fnt"
            },
            ft27: {
              source: "fonts/font_27.fnt"
            },
            ft28: {
              source: "fonts/font_28.fnt"
            },
            ft29: {
              source: "fonts/font_29.fnt"
            },
            ft30: {
              source: "fonts/font_30.fnt"
            },
            ft32: {
              source: "fonts/font_32.fnt"
            },
            ft33: {
              source: "fonts/font_33.fnt"
            },
            ft34: {
              source: "fonts/font_34.fnt"
            },
            sx1: {
              spacingX: -1
            },
            sx2: {
              spacingX: -2
            },
            sx_1: {
              spacingX: 1
            },
            sx_2: {
              spacingX: 2
            }
          };
        t.setGrpByMap({
          ftsx1: ["ft1", "sx1"],
          ftsx2: ["ft2", "sx1"],
          ftsx_2: ["ft2", "sx_1"],
          ftsx3: ["ft3", "sx1"],
          ftsx4: ["ft4", "sx1"],
          ftsx5: ["ft5", "sx1"],
          ftsx6: ["ft6", "sx1"],
          ftsx7: ["ft7", "sx1"],
          ftsx8: ["ft8", "sx1"],
          ftsx9: ["ft9", "sx1"],
          ftsx10: ["ft10", "sx1"],
          ftsx11: ["ft11", "sx1"],
          ftsx12: ["ft12", "sx1"],
          ftsx13: ["ft13", "sx1"],
          ftsx14: ["ft14", "sx1"],
          ftsx15: ["ft15", "sx1"],
          ftsx16: ["ft16", "sx1"],
          ftsx17: ["ft17", "sx1"],
          ftsx18: ["ft18", "sx1"],
          ftsx19: ["ft19", "sx1"],
          ftsx20: ["ft20", "sx1"],
          ftsx21: ["ft21", "sx1"],
          ftsx22: ["ft22", "sx1"],
          ftsx23: ["ft23", "sx1"],
          ftsx24: ["ft24", "sx1"],
          ftsx25: ["ft25", "sx1"],
          ftsx26: ["ft26", "sx1"],
          ftsx27: ["ft27", "sx1"],
          ftsx28: ["ft28", "sx1"],
          ftsx29: ["ft29", "sx1"],
          ftsx30: ["ft30", "sx1"],
          ftsx32: ["ft32", "sx1"],
          ftsx33: ["ft33", "sx1"],
          ftsx34: ["ft34", "sx1"]
        }), t.setByMap(o), i.setByMap(o), n.setByMap({
          default: {
            lineWidth: 0,
            fillColor: "#FF0000",
            cornerRadius: 10
          },
          usr_bg: {
            lineWidth: 0,
            fillColor: "#CAF4FF",
            cornerRadius: 25
          }
        }), mo.CC.setSpriteFrameCfgMap({
          img_splash: {
            s9g: [1, 1, 1, 1]
          },
          s9g_1: {
            s9g: [15, 15, 15, 15]
          },
          s9g_2: {
            s9g: [16, 16, 15, 15]
          },
          s9g_3: {
            s9g: [15, 15, 15, 15]
          },
          s9g_4: {
            s9g: [0, 0, 16, 16]
          },
          s9g_5: {
            s9g: [0, 0, 10, 10]
          },
          s9g_6: {
            s9g: [18, 15, 15, 15]
          },
          s9g_7: {
            s9g: [15, 15, 15, 15]
          },
          s9g_8: {
            s9g: [12, 12, 15, 15]
          },
          s9g_9: {
            s9g: [7, 7, 16, 16]
          },
          s9g_9_1: {
            s9g: [16, 16, 7, 7]
          },
          s9g_10: {
            s9g: [8, 8, 8, 8]
          },
          s9g_11: {
            s9g: [15, 15, 24, 24]
          },
          s9g_12: {
            s9g: [11, 11, 11, 11]
          },
          s9g_13: {
            s9g: [12, 12, 12, 12]
          },
          s9g_14: {
            s9g: [8, 8, 8, 8]
          },
          s9g_15: {
            s9g: [5, 5, 5, 5]
          },
          s9g_16: {
            s9g: [14, 14, 14, 14]
          },
          s9g_17: {
            s9g: [16, 34, 41, 20]
          },
          s9g_18: {
            s9g: [10, 10, 10, 10]
          },
          s9g_19: {
            s9g: [30, 30, 30, 30]
          },
          s9g_20: {
            s9g: [18, 18, 18, 18]
          },
          s9g_21: {
            s9g: [0, 0, 20, 20]
          },
          s9g_22: {
            s9g: [10, 10, 10, 10]
          },
          s9g_23: {
            s9g: [8, 8, 8, 8]
          },
          s9g_24: {
            s9g: [8, 8, 8, 8]
          },
          s9g_25: {
            s9g: [20, 20, 20, 20]
          },
          s9g_26: {
            s9g: [18, 18, 18, 18]
          },
          s9g_27: {
            s9g: [34, 34, 34, 34]
          },
          s9g_28: {
            s9g: [8, 8, 8, 8]
          },
          s9g_29: {
            s9g: [10, 10, 10, 10]
          },
          s9g_30: {
            s9g: [8, 8, 8, 8]
          },
          s9g_31: {
            s9g: [20, 20, 20, 20]
          },
          s9g_32: {
            s9g: [30, 30, 30, 30]
          },
          s9g_33: {
            s9g: [25, 25, 25, 25]
          },
          s9g_34: {
            s9g: [0, 0, 19, 19]
          },
          s9g_35: {
            s9g: [0, 0, 19, 19]
          },
          s9g_36: {
            s9g: [10, 10, 10, 10]
          },
          s9g_37: {
            s9g: [10, 10, 10, 10]
          },
          s9g_38: {
            s9g: [20, 20, 30, 15]
          },
          s9g_39: {
            s9g: [14, 14, 14, 14]
          },
          s9g_42: {
            s9g: [0, 0, 22, 22]
          },
          s9g_43: {
            s9g: [17, 26, 0, 0]
          },
          s9g_44: {
            s9g: [0, 0, 0, 0]
          },
          s9g_45: {
            s9g: [33, 33, 33, 33]
          },
          s9g_46: {
            s9g: [15, 15, 15, 15]
          },
          s9g_47: {
            s9g: [10, 10, 10, 10]
          },
          s9g_48: {
            s9g: [20, 10, 20, 20]
          },
          s9g_49: {
            s9g: [0, 0, 3, 3]
          },
          s9g_51: {
            s9g: [13, 13, 13, 13]
          },
          s9g_52: {
            s9g: [23, 23, 23, 23]
          },
          s9g_53: {
            s9g: [20, 20, 20, 20]
          },
          s9g_54: {
            s9g: [32, 32, 32, 32]
          },
          s9g_55: {
            s9g: [13, 20, 17, 20]
          },
          s9g_56: {
            s9g: [20, 20, 20, 20]
          },
          s9g_57: {
            s9g: [14, 30, 46, 18]
          },
          s9g_58: {
            s9g: [20, 20, 90, 20]
          },
          s9g_59: {
            s9g: [20, 20, 90, 20]
          },
          s9g_60: {
            s9g: [20, 20, 90, 20]
          },
          s9g_61: {
            s9g: [20, 20, 90, 20]
          },
          s9g_62: {
            s9g: [10, 10, 10, 10]
          },
          s9g_63: {
            s9g: [10, 10, 15, 15]
          },
          s9g_64: {
            s9g: [10, 10, 15, 15]
          },
          s9g_65: {
            s9g: [10, 10, 15, 15]
          },
          s9g_66: {
            s9g: [10, 10, 10, 10]
          },
          s9g_67: {
            s9g: [24, 17, 22, 22]
          },
          s9g_68: {
            s9g: [20, 20, 0, 0]
          },
          s9g_69: {
            s9g: [25, 25, 25, 25]
          },
          s9g_70: {
            s9g: [22, 22, 22, 22]
          },
          s9g_71: {
            s9g: [68, 61, 66, 59]
          },
          s9g_72: {
            s9g: [0, 0, 25, 26]
          },
          s9g_73: {
            s9g: [6, 6, 24, 27]
          },
          s9g_74: {
            s9g: [7, 7, 7, 23]
          },
          s9g_75: {
            s9g: [0, 0, 20, 20]
          },
          s9g_76: {
            s9g: [0, 0, 20, 20]
          },
          s9g_77: {
            s9g: [58, 58, 58, 58]
          },
          s9g_78: {
            s9g: [15, 16, 15, 15]
          },
          s9g_79: {
            s9g: [0, 0, 18, 21]
          },
          s9g_80: {
            s9g: [14, 14, 14, 14]
          },
          s9g_81: {
            s9g: [12, 12, 12, 12]
          },
          s9g_82: {
            s9g: [12, 12, 12, 12]
          },
          s9g_83: {
            s9g: [6, 6, 6, 6]
          },
          s9g_84: {
            s9g: [6, 6, 6, 6]
          },
          s9g_85: {
            s9g: [13, 13, 13, 13]
          },
          s9g_86: {
            s9g: [13, 13, 13, 13]
          },
          s9g_87: {
            s9g: [38, 15, 13, 13]
          },
          s9g_90: {
            s9g: [18, 24, 19, 19]
          },
          s9g_91: {
            s9g: [10, 10, 10, 10]
          },
          s9g_92: {
            s9g: [10, 10, 10, 10]
          },
          s9g_93: {
            s9g: [30, 30, 30, 30]
          },
          s9g_94: {
            s9g: [15, 15, 15, 15]
          },
          s9g_96: {
            s9g: [10, 10, 10, 10]
          },
          s9g_97: {
            s9g: [20, 20, 20, 20]
          },
          s9g_98: {
            s9g: [20, 20, 30, 30]
          },
          s9g_99: {
            s9g: [13, 20, 17, 20]
          },
          s9g_100: {
            s9g: [0, 0, 14, 14]
          },
          s9g_101: {
            s9g: [0, 0, 18, 18]
          },
          s9g_102: {
            s9g: [13, 15, 13, 14]
          },
          s9g_103: {
            s9g: [3, 4, 5, 5]
          },
          s9g_104: {
            s9g: [17, 19, 18, 18]
          },
          s9g_105: {
            s9g: [0, 0, 17, 19]
          },
          s9g_106: {
            s9g: [0, 0, 20, 20]
          },
          s9g_107: {
            s9g: [20, 20, 20, 20]
          },
          s9g_108: {
            s9g: [10, 10, 10, 10]
          },
          s9g_109: {
            s9g: [13, 13, 13, 13]
          },
          s9g_110: {
            s9g: [13, 13, 13, 13]
          },
          s9g_111: {
            s9g: [13, 13, 13, 13]
          },
          s9g_112: {
            s9g: [13, 13, 13, 13]
          },
          s9g_113: {
            s9g: [0, 0, 12, 12]
          },
          s9g_114: {
            s9g: [0, 0, 12, 12]
          },
          s9g_115: {
            s9g: [20, 45, 20, 45]
          },
          s9g_116: {
            s9g: [6, 6, 14, 14]
          },
          s9g_119: {
            s9g: [10, 10, 10, 10]
          },
          s9g_129: {
            s9g: [10, 10, 10, 10]
          },
          s9g_hotsale_rmyqk: {
            s9g: [0, 0, 40, 40]
          },
          s9g_hotsale_djk: {
            s9g: [39, 39, 39, 39]
          },
          img_hotsale_zz: {
            s9g: [100, 16, 0, 0]
          },
          blk_com_mask: {
            s9g: [5, 5, 5, 5]
          },
          s9g_com_sld: {
            s9g: [10, 10, 10, 10]
          },
          blk_index_1: {
            s9g: [12, 12, 12, 12]
          },
          s9g_comm_dtc: {
            s9g: [23, 66, 655, 114]
          },
          s9g_comm_hb: {
            s9g: [8, 10, 8, 9]
          },
          s9g_comm_lbxbt: {
            s9g: [0, 0, 28, 28]
          },
          s9g_comm_xtc: {
            s9g: [19, 54, 151, 154]
          },
          s9g_comm_xxk: {
            s9g: [9, 13, 11, 12]
          },
          s9g_comm_xz: {
            s9g: [4, 4, 4, 4]
          },
          s9g_comm_xzk: {
            s9g: [15, 18, 40, 39]
          },
          s9g_comm_ztc: {
            s9g: [23, 63, 205, 209]
          },
          bar_1_0: {
            s9g: [0, 0, 42, 42]
          },
          bar_1_1: {
            s9g: [0, 0, 42, 42]
          },
          bar_1_4: {
            s9g: [0, 0, 8, 8]
          },
          bar_4_0: {
            s9g: [0, 0, 18, 18]
          },
          bar_4_1: {
            s9g: [0, 0, 18, 18]
          },
          bar_5_0: {
            s9g: [5, 5, 0, 0]
          },
          bar_5_1: {
            s9g: [5, 5, 0, 0]
          },
          bar_6_0: {
            s9g: [0, 0, 5, 5]
          },
          bar_6_1: {
            s9g: [0, 0, 5, 5]
          },
          bar_7_0: {
            s9g: [0, 0, 22, 22]
          },
          bar_7_1: {
            s9g: [0, 0, 22, 22]
          },
          bar_7_2: {
            s9g: [0, 0, 22, 22]
          },
          bar_7_0_1: {
            s9g: [0, 0, 22, 22]
          },
          bar_8_0: {
            s9g: [0, 0, 22, 22]
          },
          bar_8_1: {
            s9g: [0, 0, 22, 22]
          },
          bar_8_2: {
            s9g: [0, 0, 22, 22]
          },
          bar_11_0: {
            s9g: [19, 19, 9, 9]
          },
          bar_11_1: {
            s9g: [19, 19, 9, 9]
          },
          bar_pass_1: {
            s9g: [10, 10, 0, 0]
          },
          bar_pass_2: {
            s9g: [10, 10, 0, 0]
          },
          img_clothes_jd: {
            s9g: [0, 0, 42, 42]
          },
          img_clothes_jd1: {
            s9g: [0, 0, 42, 42]
          },
          s9g_flowerelvesbook_mhyq: {
            s9g: [0, 0, 42, 42]
          },
          s9g_com_djts_1: {
            s9g: [180, 180, 0, 0]
          },
          s9g_usrlvl_dk: {
            s9g: [244, 161, 0, 0]
          },
          s9g_bag_djdk: {
            s9g: [120, 30, 213, 213]
          },
          s9g_com_tcn1: {
            s9g: [130, 130, 0, 0]
          },
          s9g_com_tcn2: {
            s9g: [100, 100, 100, 100]
          },
          s9g_cultivate_xxk: {
            s9g: [58, 18, 88, 0]
          },
          s9g_album_tjdk_1: {
            s9g: [33, 33, 33, 33]
          },
          s9g_album_tjdk_2: {
            s9g: [33, 33, 60, 60]
          },
          s9g_album_hpyqk2: {
            s9g: [40, 10, 40, 40]
          },
          s9g_album_hp_2: {
            s9g: [0, 0, 40, 40]
          },
          s9g_album_xxd: {
            s9g: [94, 60, 78, 0]
          },
          s9g_flowerrack_xxd1: {
            s9g: [220, 120, 0, 0]
          },
          s9g_flowerrack_xxd: {
            s9g: [70, 40, 0, 0]
          },
          s9g_orderflower_dk: {
            s9g: [235, 146, 186, 182]
          },
          s9g_orderflower_dk_2: {
            s9g: [57, 55, 156, 148]
          },
          s9g_friend_lbd: {
            s9g: [62, 62, 123, 123]
          },
          s9g_orderpalace_dk: {
            s9g: [490, 75, 0, 0]
          },
          s9g_cultivate_fgx: {
            s9g: [0, 0, 40, 40]
          },
          s9g_shop_dk1: {
            s9g: [45, 15, 15, 15]
          },
          s9g_shop_dk2: {
            s9g: [25, 25, 25, 25]
          },
          s9g_friend_ltd: {
            s9g: [80, 80, 0, 0]
          },
          s9g_fml_ltd: {
            s9g: [80, 80, 0, 0]
          },
          s9g_noble_gzk: {
            s9g: [20, 135, 54, 68]
          },
          s9g_pearl_dk4: {
            s9g: [15, 15, 15, 15]
          },
          s9g_pearl_dk2: {
            s9g: [130, 10, 0, 0]
          },
          s9g_pearl_dk: {
            s9g: [220, 50, 0, 0]
          },
          s9g_sign_dk: {
            s9g: [340, 190, 0, 0]
          },
          img_roadgrow_dk: {
            s9g: [381, 128, 0, 0]
          },
          s9g_roadgrow_dk2: {
            s9g: [21, 21, 21, 21]
          },
          s9g_videodouble_tsk: {
            s9g: [0, 0, 40, 40]
          },
          s9g_rank_hb: {
            s9g: [167, 78, 0, 0]
          },
          img_rank_nck: {
            s9g: [0, 0, 30, 30]
          },
          s9g_braw_dk1: {
            s9g: [30, 30, 50, 50]
          },
          s9g_draw_dk1: {
            s9g: [30, 30, 50, 50]
          },
          s9g_draw_dk2: {
            s9g: [130, 260, 0, 0]
          },
          s9g_draw_yqk: {
            s9g: [50, 25, 60, 60]
          },
          s9g_95: {
            s9g: [24, 24, 24, 24]
          },
          img_fmlplant_cdd1: {
            s9g: [10, 10, 27, 27]
          },
          s9g_fml_jrghk: {
            s9g: [40, 40, 40, 40]
          },
          s9g_act_honey_hd: {
            s9g: [230, 100, 0, 0]
          },
          s9g_fml_ghtc: {
            s9g: [200, 110, 0, 0]
          },
          s9g_signseven_xzk: {
            s9g: [20, 20, 20, 20]
          },
          s9g_notice_1: {
            s9g: [10, 18, 28, 28]
          },
          s9g_notice_2: {
            s9g: [10, 18, 28, 28]
          },
          s9g_act_realflower_zj: {
            s9g: [10, 10, 10, 10]
          },
          s9g_act_realflower_zt: {
            s9g: [35, 10, 10, 10]
          },
          s9g_usr_wx: {
            s9g: [0, 0, 25, 25]
          },
          s9g_usr_xz: {
            s9g: [0, 0, 25, 25]
          },
          s9g_bizstats_bgdk: {
            s9g: [20, 25, 20, 20]
          },
          s9g_bizstats_bgxx: {
            s9g: [10, 10, 10, 10]
          },
          s9g_fml_bq: {
            s9g: [50, 25, 0, 0]
          },
          s9g_antifraud_fgx1: {
            s9g: [0, 0, 38, 38]
          },
          s9g_fmlrace_tc: {
            s9g: [330, 80, 0, 0]
          },
          s9g_fmlrace_sxrw1: {
            s9g: [30, 30, 30, 30]
          },
          s9g_fmlrace_sxrw2: {
            s9g: [30, 30, 30, 30]
          },
          s9g_fmlrace_sxrw3: {
            s9g: [30, 30, 30, 30]
          },
          s9g_fmlrace_bj: {
            s9g: [10, 10, 10, 10]
          },
          s9g_fmlrace_sd: {
            s9g: [10, 10, 10, 10]
          },
          s9g_fmlrace_sxrw: {
            s9g: [25, 25, 25, 25]
          },
          img_sign_xz: {
            s9g: [35, 35, 35, 35]
          },
          s9g_callfriend_yqk: {
            s9g: [380, 187, 0, 0]
          },
          s9g_firstrchg_djk: {
            s9g: [15, 15, 15, 15]
          },
          s9g_fmlrace_bj2: {
            s9g: [0, 0, 0, 0]
          },
          img_com_pmd: {
            s9g: [10, 10, 153, 153]
          },
          s9g_41: {
            s9g: [10, 10, 26, 26]
          },
          img_fashionshop_bg3: {
            s9g: [335, 387, 321, 315]
          },
          bg_clothes_db1: {
            s9g: [224, 0, 222, 222]
          },
          bg_clothes_tj: {
            s9g: [268, 0, 222, 222]
          },
          s9g_plot_pangbai: {
            s9g: [72, 77, 71, 71]
          },
          s9g_flowerelves_dk: {
            s9g: [89, 164, 0, 0]
          },
          img_flowerelves_cdd1: {
            s9g: [10, 10, 20, 20]
          },
          s9g_flowerelves_hljc: {
            s9g: [225, 269, 325, 271]
          },
          s9g_flowerelvesshop_hlsdk: {
            s9g: [160, 160, 160, 160]
          },
          s9g_flowerelvesshop_xz: {
            s9g: [30, 30, 30, 30]
          },
          s9g_flowerelvesshop_xxk: {
            s9g: [90, 100, 140, 100]
          },
          s9g_flowerpass_s: {
            s9g: [100, 100, 0, 0]
          },
          s9g_flowerpass_s1: {
            s9g: [40, 40, 40, 40]
          },
          s9g_flowerpass_s_1: {
            s9g: [100, 100, 0, 0]
          },
          s9g_flowerpass_s_2: {
            s9g: [40, 40, 40, 40]
          },
          s9g_flowerelves_ml2: {
            s9g: [100, 100, 0, 0]
          },
          s9g_flowerelves_ml2_1: {
            s9g: [40, 40, 40, 40]
          },
          s9g_flowerelves_ml: {
            s9g: [100, 100, 0, 0]
          },
          s9g_flowerelves_ml1: {
            s9g: [40, 40, 40, 40]
          },
          s9g_flowerelves_ml3: {
            s9g: [100, 100, 0, 0]
          },
          s9g_flowerelves_ml3_1: {
            s9g: [40, 40, 40, 40]
          },
          s9g_flowerelves_ml4: {
            s9g: [100, 100, 0, 0]
          },
          s9g_flowerelves_ml4_1: {
            s9g: [40, 40, 40, 40]
          },
          s9g_flowerelvesbook_lbk: {
            s9g: [46, 24, 292, 44]
          },
          s9g_flowerelvesbook_btk: {
            s9g: [0, 0, 73, 73]
          },
          s9g_flowerelvesbook_xxk: {
            s9g: [44, 44, 44, 44]
          },
          s9g_flowerelvesbook_xxk1: {
            s9g: [45, 45, 45, 45]
          },
          s9g_flowerelvesbook_dk: {
            s9g: [102, 158, 0, 0]
          },
          s9g_flowerelvesbook_xz: {
            s9g: [44, 44, 44, 44]
          },
          s9g_flowerelvesbook_xz1: {
            s9g: [30, 30, 30, 30]
          },
          s9g_flowerelves_xhx: {
            s9g: [0, 0, 8, 8]
          },
          img_plot_jqhgdk: {
            s9g: [140, 222, 0, 0]
          },
          s9g_89: {
            s9g: [17, 20, 0, 0]
          },
          s9g_zz_h_32: {
            s9g: [1, 1, 32, 32]
          },
          s9g_zz_v_32: {
            s9g: [32, 32, 1, 1]
          },
          s9g_draw_qmth2: {
            s9g: [49, 1, 203, 171]
          },
          img_clothes_mc: {
            s9g: [40, 40, 14, 14]
          },
          s9g_cultivategift_1: {
            s9g: [30, 0, 40, 40]
          },
          s9g_cultivategift_2: {
            s9g: [30, 0, 40, 40]
          },
          s9g_vipservice_dk: {
            s9g: [120, 240, 260, 275]
          },
          s9g_vipservice_zskf_2: {
            s9g: [150, 180, 0, 0]
          },
          img_friend_ztd: {
            s9g: [14, 14, 14, 14]
          },
          img_aed_dk_1: {
            s9g: [40, 40, 40, 40]
          },
          img_aed_dk_2: {
            s9g: [40, 40, 40, 40]
          },
          img_aed_dk_3: {
            s9g: [40, 40, 40, 40]
          },
          s9g_zoo_fgx: {
            s9g: [0, 0, 1, 3]
          },
          s9g_zoo_zbdk: {
            s9g: [288, 152, 0, 0]
          },
          s9g_zoo_game_gxhddk: {
            s9g: [280, 50, 0, 0]
          },
          s9g_zoo_game_game_wzdk: {
            s9g: [0, 0, 152, 151]
          },
          s9g_zoo_game_hyfap: {
            s9g: [13, 342, 0, 0]
          },
          s9g_zoo_sjdk: {
            s9g: [112, 130, 0, 0]
          },
          s9g_zoo_lbmz_di: {
            s9g: [36, 36, 0, 0]
          },
          s9g_zoo_zzdk: {
            s9g: [150, 150, 0, 0]
          },
          s9g_zoo_game_hyf: {
            s9g: [29, 438, 0, 0]
          },
          s9g_zoo_xxk: {
            s9g: [55, 52, 49, 48]
          },
          s9g_zoo_jnp: {
            s9g: [0, 208, 160, 160]
          },
          s9g_zoo_game2_bczl: {
            s9g: [100, 60, 130, 130]
          },
          s9g_zoo_xqd: {
            s9g: [13, 13, 13, 13]
          },
          s9g_evaluate_b2: {
            s9g: [20, 20, 20, 20]
          },
          s9g_evaluate_hx: {
            s9g: [0, 0, 0, 0]
          },
          "dy/bubble/9001.png": {
            s9g: [34, 34, 34, 49]
          },
          "dy/bubble/9002.png": {
            s9g: [34, 46, 34, 58]
          },
          "dy/bubble/9003.png": {
            s9g: [44, 44, 59, 72]
          },
          "dy/bubble/9004.png": {
            s9g: [45, 46, 66, 70]
          },
          "dy/bubble/9005.png": {
            s9g: [49, 44, 64, 59]
          },
          "dy/bubble/9006.png": {
            s9g: [44, 40, 54, 54]
          },
          "dy/bubble/9007.png": {
            s9g: [44, 44, 59, 59]
          },
          "dy/bubble/9008.png": {
            s9g: [50, 45, 52, 60]
          },
          "dy/bubble/9009.png": {
            s9g: [43, 49, 65, 71]
          },
          "dy/bubble/9010.png": {
            s9g: [41, 45, 74, 54]
          },
          s9g_act_paper_lbd: {
            s9g: [265, 161, 270, 315]
          },
          s9g_act_paper_lbk_x: {
            s9g: [0, 0, 19, 19]
          },
          ico_act_paper_x: {
            s9g: [19, 19, 0, 0]
          },
          s9g_fmltitle_rypm: {
            s9g: [0, 0, 90, 30]
          },
          s9g_fmltitle_ghchk: {
            s9g: [35, 25, 25, 25]
          },
          img_act_national2025_rkd: {
            s9g: [80, 80, 0, 0]
          },
          img_actdragon_baoxiang: {
            s9g: [200, 300, 0, 0]
          },
          s9g_fmltitle_ghdk: {
            s9g: [100, 60, 0, 0]
          },
          s9g_fmltitle_chtc: {
            s9g: [90, 60, 0, 0]
          },
          "s9g_123:": {
            s9g: [0, 0, 10, 10]
          },
          s9g_fmlflag_blk: {
            s9g: [65, 65, 80, 80]
          },
          blk_task_xxd: {
            s9g: [60, 60, 220, 220]
          },
          blk_task_gjd: {
            s9g: [60, 60, 220, 220]
          },
          s9g_zoo_mb: {
            s9g: [4, 7, 4, 6]
          },
          s9g_zoo_tjtd_ssd_dt: {
            s9g: [16, 16, 60, 60]
          },
          img_usr_card1_9502: {
            s9g: [130, 130, 0, 0]
          },
          s9g_decorate_mk: {
            s9g: [269, 4, 0, 0]
          },
          s9g_decorate_tjd: {
            s9g: [25, 25, 25, 25]
          },
          s9g_decorate_zzcg: {
            s9g: [190, 175, 0, 0]
          },
          s9g_decorate_jsxjj: {
            s9g: [190, 175, 0, 0]
          },
          s9g_coin_tt_dk: {
            s9g: [7, 120, 153, 153]
          },
          s9g_album_jj_0: {
            s9g: [0, 0, 0, 0]
          },
          s9g_album_jj_1: {
            s9g: [0, 0, 0, 0]
          },
          s9g_album_jj_2: {
            s9g: [0, 0, 0, 0]
          },
          s9g_album_jj_3: {
            s9g: [0, 0, 0, 0]
          },
          s9g_album_jj_4: {
            s9g: [0, 0, 0, 0]
          },
          s9g_album_jj_5: {
            s9g: [0, 0, 0, 0]
          },
          s9g_album_sx: {
            s9g: [0, 0, 0, 0]
          },
          s9g_act_ip_dlygift_tc_1: {
            s9g: [380, 130, 310, 310]
          },
          s9g_act_ip_cardcollect_1_sj: {
            s9g: [5, 5, 20, 20]
          },
          s9g_act_ip_jdk: {
            s9g: [21, 21, 21, 21]
          },
          bar_12_0: {
            s9g: [0, 0, 24, 24]
          },
          bar_12_1: {
            s9g: [0, 0, 24, 24]
          },
          bar_12_2: {
            s9g: [0, 0, 24, 24]
          },
          s9g_120: {
            s9g: [28, 28, 28, 28]
          },
          s9g_121: {
            s9g: [0, 0, 23, 23]
          },
          img_coin_tt_db_3: {
            s9g: [5, 5, 19, 19]
          },
          img_coin_tt_db_1: {
            s9g: [10, 10, 5, 15]
          },
          s9g_act_feast_game_lbk_x: {
            s9g: [0, 0, 19, 19]
          },
          s9g_act_ip_flowerfall_tc1: {
            s9g: [174, 174, 0, 0]
          },
          s9g_act_ip_flowerfall_d1: {
            s9g: [59, 18, 0, 0]
          },
          s9g_act_ip_flowerfall_d2m: {
            s9g: [59, 18, 0, 0]
          },
          s9g_act_ip_flowerfall_tc: {
            s9g: [198, 179, 0, 0]
          },
          s9g_act_ip_deckshop_3: {
            s9g: [620, 102, 0, 0]
          },
          s9g_act_ip_deckshop_kbdk2: {
            s9g: [60, 80, 75, 75]
          },
          bar_deckshop_0: {
            s9g: [0, 0, 10, 10]
          },
          bar_deckshop_1: {
            s9g: [0, 0, 10, 10]
          },
          s9g_act_ip_cardcollect_1_zxk: {
            s9g: [276, 176, 0, 0]
          },
          s9g_act_ip_cardcollect_1_jl: {
            s9g: [0, 0, 50, 50]
          },
          img_act_ip_flowerguard_pz: {
            s9g: [0, 0, 71, 71]
          },
          s9g_act_ip_cardcollect_1_yq2: {
            s9g: [0, 0, 50, 50]
          },
          s9g_act_ip_cardcollect_1: {
            s9g: [510, 220, 0, 0]
          },
          s9g_act_ip_xhx: {
            s9g: [2.5, 2.5, 5, 5]
          },
          s9g_125: {
            s9g: [24, 25, 24, 24]
          },
          s9g_act_ip_cardwelfare_jg: {
            s9g: [26.5, 26.5, 26.5, 26.5]
          },
          s9g_act_ip_flowerfall_lb: {
            s9g: [30, 30, 30, 30]
          },
          s9g_act_ip_flowerfall_lb_2: {
            s9g: [30, 30, 30, 30]
          },
          s9g_act_ip_flowerfall_lb1: {
            s9g: [30, 30, 30, 30]
          },
          s9g_reputation_bk_ds2: {
            s9g: [6, 6, 6, 6]
          },
          s9g_reputation_bk_sx: {
            s9g: [2, 2, 0, 0]
          },
          s9g_reputation_bk: {
            s9g: [6, 6, 6, 6]
          },
          s9g_reputation_bk_hx: {
            s9g: [0, 0, 2, 2]
          },
          s9g_reputation_bk_ds: {
            s9g: [8, 8, 6, 6]
          },
          s9g_act_ip_cardcollect_shtc: {
            s9g: [360, 225, 0, 0]
          },
          s9g_128: {
            s9g: [16, 16, 16, 16]
          },
          s9g_act_ip_cardcollect_1_zx: {
            s9g: [0, 0, 30, 140]
          }
        }), mo.CC.setTextureAttrCfgMap({
          img_manor_9: {
            wrap: {
              s: r.WrapMode.REPEAT,
              t: r.WrapMode.REPEAT
            }
          },
          img_manor_10: {
            wrap: {
              s: r.WrapMode.REPEAT,
              t: r.WrapMode.REPEAT
            }
          }
        }), e.emit(mo.DD.StyleMgr.ON_CHANGE)
      })), t._RF.push({}, "a0b7eIosMZJQojCpKePiPcj", "index", void 0), t._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/InputKeyCtrl.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, r, i, n, o, s;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      r = e.cclegacy, i = e._decorator, n = e.input, o = e.Input, s = e.Component
    }],
    execute: function() {
      var l;
      r._RF.push({}, "9e3bcrdsuJDCa5IO0LueqYj", "InputKeyCtrl", void 0);
      var a = i.ccclass,
        c = (i.property, i.executeInEditMode);
      e("InputKeyCtrl", a("InputKeyCtrl")(l = c(l = function(e) {
        function r() {
          return e.apply(this, arguments) || this
        }
        t(r, e);
        var i = r.prototype;
        return i.start = function() {
          var e = this;
          n.on(o.EventType.KEY_DOWN, e._onKeyDown, e), n.on(o.EventType.KEY_PRESSING, e._onKeyDown, e)
        }, i._onKeyDown = function(e) {
          mo.emitter.emit("onKeyDown", e)
        }, i._onKeyPressing = function(e) {
          mo.emitter.emit("onKeyPressing", e)
        }, r
      }(s)) || l) || l), r._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/LabelEllipsis.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, r, i;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      r = e.cclegacy, i = e._decorator
    }],
    execute: function() {
      var n;
      r._RF.push({}, "2ab249DEUBLIbIBr+1YPTRH", "LabelEllipsis", void 0), i.property;
      var o = i.ccclass,
        s = i.executeInEditMode;
      e("LabelEllipsis", o("LabelEllipsis")(n = s(n = function(e) {
        function r() {
          return e.apply(this, arguments) || this
        }
        return t(r, e), r
      }(G.LabelEllipsis)) || n) || n), r._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/main", ["./EntranceBase.ts", "./Main.ts", "./Preview.ts", "./BreatheAni.ts", "./BreatheOpacityAni.ts", "./CameraExt.ts", "./FixHeight.ts", "./FixScale.ts", "./GScrollView.ts", "./GridArrCtrl.ts", "./GuideMask.ts", "./InputKeyCtrl.ts", "./LabelEllipsis.ts", "./NodeProgressPrefabSetter.ts", "./NodeScroll.ts", "./OutlinePostProcess.ts", "./Particle2dBlend.ts", "./ParticleSystem2DCustom.ts", "./RenderBorder.ts", "./RotateAni.ts", "./ShakeAni.ts", "./SoftMask.ts", "./SpineAssembler.ts", "./StretchAni.ts", "./Swiper.ts", "./TouchAgent.ts", "./index2.ts", "./FmlRaceScrollView.ts", "./FarmMapTouch.ts", "./index3.ts", "./index.ts", "./$GlobalNodeBinder.ts", "./EventStater.ts", "./Wgt.ts", "./WgtPreview.ts", "./base-struct.ts", "./RedCtrl.ts", "./RelativePercent.ts", "./DDBinder.ts", "./DDDataBridge.ts", "./ClickListener.ts", "./Style.ts", "./Grid.ts", "./RText.ts", "./Shape.ts", "./Skel.ts", "./SpAni.ts", "./Sprite.ts", "./UIRect.ts", "./UIScene.ts"], (function() {
  return {
    setters: [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
    execute: function() {}
  }
})), System.register("chunks:///_virtual/Main.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./EntranceBase.ts"], (function(e) {
  var t, r, i, n, o;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      r = e.cclegacy, i = e._decorator, n = e.DynamicAtlasManager
    }, function(e) {
      o = e.EntranceBase
    }],
    execute: function() {
      var s;
      r._RF.push({}, "ddbcePXeGdBpY2Qh+RXJALm", "Main", void 0);
      var l = i.ccclass,
        a = i.executeInEditMode;
      n.instance.enabled = !1, e("Main", l("Main")(s = a(s = function(e) {
        function r() {
          return e.apply(this, arguments) || this
        }
        return t(r, e), r
      }(o)) || s) || s), r._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/NodeProgressPrefabSetter.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, r, i, n, o, s, l, a;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, r = e.inheritsLoose, i = e.initializerDefineProperty, n = e.assertThisInitialized
    }, function(e) {
      o = e.cclegacy, s = e._decorator, l = e.Prefab, a = e.Component
    }],
    execute: function() {
      var c, u, g, p, _, f, h;
      o._RF.push({}, "b9ae5y4GnpPZZXu5uq1f2LE", "NodeProgressPrefabSetter", void 0);
      var d = s.ccclass,
        y = (s.property, s.type),
        b = (s.requireComponent, s.executeInEditMode);
      e("NodeProgressPrefabSetter", (c = d("NodeProgressPrefabSetter"), u = y(l), g = y(l), c(p = b((f = t((_ = function(e) {
        function t() {
          for (var t, r = arguments.length, o = new Array(r), s = 0; s < r; s++) o[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(o)) || this, i(t, "nodePrefab", f, n(t)), i(t, "splitPrefab", h, n(t)), t
        }
        return r(t, e), t
      }(a)).prototype, "nodePrefab", [u], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), h = t(_.prototype, "splitPrefab", [g], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), p = _)) || p) || p)), o._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/NodeScroll.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, r, i;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      r = e.cclegacy, i = e._decorator
    }],
    execute: function() {
      var n;
      r._RF.push({}, "6c976lnDyVMB6bxqAzwZITu", "NodeScroll", void 0), i.property;
      var o = i.ccclass,
        s = i.executeInEditMode;
      e("NodeScroll", o("NodeScroll")(n = s(n = function(e) {
        function r() {
          return e.apply(this, arguments) || this
        }
        return t(r, e), r
      }(G.NodeScroll)) || n) || n), r._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/OutlinePostProcess.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./CameraExt.ts"], (function(e) {
  var t, r, i, n, o, s, l, a, c, u, g;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      r = e.cclegacy, i = e._decorator, n = e.RenderTexture, o = e.director, s = e.Sprite, l = e.SpriteFrame, a = e.UITransform, c = e.Texture2D, u = e.Component
    }, function(e) {
      g = e.CameraExt
    }],
    execute: function() {
      var p;
      r._RF.push({}, "80744FZh0BInLv2EsG8PT4t", "OutlinePostProcess", void 0);
      var _ = i.ccclass;
      i.property, e("OutlinePostProcess", _("OutlinePostProcess")(p = function(e) {
        function r() {
          for (var t, r = arguments.length, i = new Array(r), n = 0; n < r; n++) i[n] = arguments[n];
          return (t = e.call.apply(e, [this].concat(i)) || this).rt1 = void 0, t.rt2 = void 0, t
        }
        return t(r, e), r.prototype.onLoad = function() {
          var e = this;
          e.rt1 = new n, e.rt2 = new n;
          var t = o.getScene().getChildByName("Canvas").getChildByName("Camera").getComponent(g),
            r = this.node.getChildByName("CameraProcess1").getComponent(g),
            i = this.node.getChildByName("CameraProcess2").getComponent(g),
            u = this.node.getChildByName("RT1"),
            p = u.getComponent(s);
          p.spriteFrame = new l, p.spriteFrame.texture = e.rt1, u.getComponent(a).setContentSize(320, t.orthoHeight), r.orthoHeight = t.orthoHeight, i.orthoHeight = t.orthoHeight / 2, r.targetTexture = e.rt1, i.targetTexture = e.rt2, e.rt1.setWrapMode(c.WrapMode.CLAMP_TO_EDGE, c.WrapMode.CLAMP_TO_EDGE, c.WrapMode.CLAMP_TO_EDGE), e.rt1.reset({
            width: 320,
            height: t.orthoHeight
          }), e.rt2.setWrapMode(c.WrapMode.CLAMP_TO_EDGE, c.WrapMode.CLAMP_TO_EDGE, c.WrapMode.CLAMP_TO_EDGE), e.rt2.reset({
            width: 160,
            height: t.orthoHeight / 2
          }), G.RT2 = e.rt2
        }, r
      }(u)) || p), r._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/Particle2dBlend.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, r, i, n, o, s, l, a, c, u;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, r = e.inheritsLoose, i = e.initializerDefineProperty, n = e.assertThisInitialized, o = e.createClass
    }, function(e) {
      s = e.cclegacy, l = e._decorator, a = e.Enum, c = e.gfx, u = e.Component
    }],
    execute: function() {
      var g, p, _, f, h, d, y;
      s._RF.push({}, "96e35Bt0vFFQJP33otUco1u", "Particle2dBlend", void 0);
      var b = l.ccclass,
        m = l.property,
        v = l.executeInEditMode,
        S = e("BlendMode", function(e) {
          return e[e.NORMAL = 0] = "NORMAL", e[e.ADD = 1] = "ADD", e
        }({}));
      e("Particle2dBlend", (g = b("Particle2dBlend"), p = v(), _ = m({
        serializable: !0
      }), f = m({
        type: a(S)
      }), g(h = p((y = t((d = function(e) {
        function t() {
          for (var t, r = arguments.length, o = new Array(r), s = 0; s < r; s++) o[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(o)) || this, i(t, "_blendMode", y, n(t)), t
        }
        r(t, e);
        var s = t.prototype;
        return s.start = function() {
          this._updateBlendMode()
        }, s._updateBlendMode = function() {
          var e = this.getComponent("cc.ParticleSystem2D");
          e._dstBlendFactor = this._blendMode === S.NORMAL ? c.BlendFactor.ONE_MINUS_SRC_ALPHA : c.BlendFactor.ONE, e._updateBlendFunc()
        }, o(t, [{
          key: "blendMode",
          get: function() {
            return this._blendMode
          },
          set: function(e) {
            this._blendMode = e, this._updateBlendMode()
          }
        }]), t
      }(u)).prototype, "_blendMode", [_], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return S.NORMAL
        }
      }), t(d.prototype, "blendMode", [f], Object.getOwnPropertyDescriptor(d.prototype, "blendMode"), d.prototype), h = d)) || h) || h)), s._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/ParticleSystem2DCustom.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, r, i, n;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      r = e.cclegacy, i = e._decorator, n = e.ParticleSystem2D
    }],
    execute: function() {
      var o;
      r._RF.push({}, "a8783HPKhBMLZOAShS7gmlP", "ParticleSystem2DCustom", void 0);
      var s = i.ccclass,
        l = (i.property, i.executeInEditMode);
      e("ParticleSystem2DCustom", s("ParticleSystem2DCustom")(o = l()(o = function(e) {
        function r() {
          return e.apply(this, arguments) || this
        }
        return t(r, e), r.prototype._updateMaterial = function() {
          if (this._customMaterial) {
            this.setSharedMaterial(this._customMaterial, 0);
            var e = this.getRenderMaterial(0).passes[0].blendState.targets[0];
            this._dstBlendFactor = e.blendDst, this._srcBlendFactor = e.blendSrc
          }
          var t = this.getMaterialInstance(0);
          t && t.recompileShaders({
            USE_LOCAL: !0
          }), t && t.passes.length > 0 && this._updateBlendFunc()
        }, r
      }(n)) || o) || o), r._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/Preview.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./EntranceBase.ts"], (function(e) {
  var t, r, i, n;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      r = e.cclegacy, i = e._decorator
    }, function(e) {
      n = e.EntranceBase
    }],
    execute: function() {
      var o;
      r._RF.push({}, "c4441kYdSBAJpD1zLucCwSq", "Preview", void 0);
      var s = i.ccclass,
        l = i.executeInEditMode;
      e("Preview", s("Preview")(o = l(o = function(e) {
        function r() {
          return e.apply(this, arguments) || this
        }
        return t(r, e), r.prototype._onBoot = function() {
          mo.CC.PPreviewScene.show([{
            name: "PIndexScene"
          }])
        }, r
      }(n)) || o) || o), r._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/RedCtrl.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, r, i, n, o, s, l, a;
  return {
    setters: [function(e) {
      t = e.inheritsLoose, r = e.createClass, i = e.applyDecoratedDescriptor, n = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      s = e.cclegacy, l = e._decorator, a = e.Node
    }],
    execute: function() {
      var c, u, g, p, _, f, h;
      s._RF.push({}, "c1161DD7+1C77ZNa90KXuBZ", "RedCtrl", void 0);
      var d = l.ccclass,
        y = l.executeInEditMode,
        b = l.property,
        m = l.type;
      e("RedCtrl", (c = d("RedCtrl"), u = m(a), c(g = y((p = function(e) {
        function i() {
          for (var t, r = arguments.length, i = new Array(r), s = 0; s < r; s++) i[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(i)) || this, n(t, "target", _, o(t)), n(t, "_ctrl", f, o(t)), n(t, "_key", h, o(t)), t
        }
        return t(i, e), r(i, [{
          key: "ctrl",
          get: function() {
            return this._ctrl
          },
          set: function(e) {
            this._ctrl = e, this._refresh()
          }
        }, {
          key: "key",
          get: function() {
            return this._key
          },
          set: function(e) {
            this._key = e, this._refresh()
          }
        }]), i
      }(mo.CC.RedCtrl), _ = i(p.prototype, "target", [u], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), f = i(p.prototype, "_ctrl", [b], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), i(p.prototype, "ctrl", [b], Object.getOwnPropertyDescriptor(p.prototype, "ctrl"), p.prototype), h = i(p.prototype, "_key", [b], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), i(p.prototype, "key", [b], Object.getOwnPropertyDescriptor(p.prototype, "key"), p.prototype), g = p)) || g) || g)), s._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/RelativePercent.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, r;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      r = e.cclegacy
    }],
    execute: function() {
      var i;
      r._RF.push({}, "16933Pv4eJCEqIejr7nysHl", "RelativePercent", void 0), e("RelativePercent", mo.ccclass("RelativePercent")(i = function(e) {
        function r() {
          return e.apply(this, arguments) || this
        }
        return t(r, e), r
      }(mo.CC.RelativePercent)) || i), r._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/RenderBorder.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, r, i, n, o, s;
  return {
    setters: [function(e) {
      t = e.inheritsLoose, r = e.applyDecoratedDescriptor, i = e.initializerDefineProperty, n = e.assertThisInitialized
    }, function(e) {
      o = e.cclegacy, s = e._decorator
    }],
    execute: function() {
      var l, a, c, u, g, p, _, f, h, d, y, b, m;
      o._RF.push({}, "7089bW8oaVJZo37U62wF9B6", "RenderBorder", void 0);
      var v = s.property,
        S = s.executeInEditMode;
      e("RenderBorder", (l = mo.ccclass("RenderBorder"), a = v({
        tooltip: "显示宽度-设置后替代uiTrans.width"
      }), c = v({
        tooltip: "显示高度-设置后替代uiTrans.height"
      }), u = v({
        tooltip: "X轴锚点位置-0.5表示居中"
      }), g = v({
        tooltip: "Y轴锚点位置-0.5表示居中"
      }), p = v({
        tooltip: "是否需要更新显示边框，默认false，表示不更新"
      }), l(_ = S((f = function(e) {
        function r() {
          for (var t, r = arguments.length, o = new Array(r), s = 0; s < r; s++) o[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(o)) || this, i(t, "width", h, n(t)), i(t, "height", d, n(t)), i(t, "anchorX", y, n(t)), i(t, "anchorY", b, n(t)), i(t, "needUpdateBorder", m, n(t)), t
        }
        return t(r, e), r
      }(G.RenderBorder), h = r(f.prototype, "width", [a], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), d = r(f.prototype, "height", [c], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), y = r(f.prototype, "anchorX", [u], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return .5
        }
      }), b = r(f.prototype, "anchorY", [g], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return .5
        }
      }), m = r(f.prototype, "needUpdateBorder", [p], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), _ = f)) || _) || _)), o._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/RotateAni.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, r, i, n, o, s;
  return {
    setters: [function(e) {
      t = e.inheritsLoose, r = e.applyDecoratedDescriptor, i = e.initializerDefineProperty, n = e.assertThisInitialized
    }, function(e) {
      o = e.cclegacy, s = e._decorator
    }],
    execute: function() {
      var l, a, c, u, g, p;
      o._RF.push({}, "662adF8JQFMhKOjrqnGvWDD", "RotateAni", void 0);
      var _ = s.property,
        f = s.menu,
        h = s.executeInEditMode;
      e("RotateAni", (l = mo.ccclass("RotateAni"), a = f("UI/RotateAni"), c = _({
        tooltip: "每秒旋转角度，正值为逆时针"
      }), l(u = a(u = h((g = function(e) {
        function r() {
          for (var t, r = arguments.length, o = new Array(r), s = 0; s < r; s++) o[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(o)) || this, i(t, "speed", p, n(t)), t
        }
        return t(r, e), r
      }(G.RotateAni), p = r(g.prototype, "speed", [c], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), u = g)) || u) || u) || u)), o._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/RText.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, r, i;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      r = e.cclegacy, i = e._decorator
    }],
    execute: function() {
      var n;
      r._RF.push({}, "67eafPxYMtI/qimYKMBknVU", "RText", void 0);
      var o = i.menu;
      e("RText", mo.ccclass("RText")(n = o("moui/RText")(n = function(e) {
        function r() {
          return e.apply(this, arguments) || this
        }
        return t(r, e), r
      }(mo.CC.RText)) || n) || n), r._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/ShakeAni.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, r, i;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      r = e.cclegacy, i = e._decorator
    }],
    execute: function() {
      var n;
      r._RF.push({}, "a77ddC2dV9D/4XhUqqnDraL", "ShakeAni", void 0), i.property;
      var o = i.menu,
        s = i.executeInEditMode;
      e("ShakeAni", mo.ccclass("ShakeAni")(n = o("UI/ShakeAni")(n = s(n = function(e) {
        function r() {
          return e.apply(this, arguments) || this
        }
        return t(r, e), r
      }(G.ShakeAni)) || n) || n) || n), r._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/Shape.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, r, i, n, o;
  return {
    setters: [function(e) {
      t = e.inheritsLoose, r = e.applyDecoratedDescriptor, i = e.createClass
    }, function(e) {
      n = e.cclegacy, o = e._decorator
    }],
    execute: function() {
      var s, l, a, c, u, g, p, _;
      n._RF.push({}, "2441fmHbwtE7rsrchoodFMx", "Shape", void 0);
      var f = o.ccclass,
        h = o.property,
        d = o.executeInEditMode,
        y = function(e) {
          function r() {
            return e.apply(this, arguments) || this
          }
          return t(r, e), r
        }(mo.CC.Shape);
      e("Shape", (s = f("Shape"), l = h({
        override: !0,
        visible: !1
      }), a = h({
        override: !0,
        visible: !1
      }), c = h({
        override: !0
      }), u = h({
        override: !0
      }), g = h({
        override: !0
      }), s(p = d((r((_ = function(e) {
        function r() {
          return e.apply(this, arguments) || this
        }
        return t(r, e), i(r, [{
          key: "miterLimit",
          get: function() {
            return e.prototype.miterLimit
          },
          set: function(e) {
            this.miterLimit = e, this._refreshInner()
          }
        }, {
          key: "lineCap",
          get: function() {
            return e.prototype.lineCap
          },
          set: function(e) {
            this.lineCap = e, this._refreshInner()
          }
        }, {
          key: "lineWidth",
          get: function() {
            return e.prototype.lineWidth
          },
          set: function(e) {
            this.lineWidth = e, this._refreshInner()
          }
        }, {
          key: "strokeColor",
          get: function() {
            return e.prototype.strokeColor
          },
          set: function(e) {
            this.strokeColor = e, this._refreshInner()
          }
        }, {
          key: "fillColor",
          get: function() {
            return this._fillColor
          },
          set: function(e) {
            this.fillColor = e, this._refreshInner()
          }
        }]), r
      }(y)).prototype, "miterLimit", [l], Object.getOwnPropertyDescriptor(_.prototype, "miterLimit"), _.prototype), r(_.prototype, "lineCap", [a], Object.getOwnPropertyDescriptor(_.prototype, "lineCap"), _.prototype), r(_.prototype, "lineWidth", [c], Object.getOwnPropertyDescriptor(_.prototype, "lineWidth"), _.prototype), r(_.prototype, "strokeColor", [u], Object.getOwnPropertyDescriptor(_.prototype, "strokeColor"), _.prototype), r(_.prototype, "fillColor", [g], Object.getOwnPropertyDescriptor(_.prototype, "fillColor"), _.prototype), p = _)) || p) || p)), n._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/Skel.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, r, i;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      r = e.cclegacy, i = e._decorator
    }],
    execute: function() {
      var n;
      r._RF.push({}, "e3a4b92GlRCIKxFWl1EFx3f", "Skel", void 0);
      var o = i.executeInEditMode;
      i.ccclass, i.property, i.type, e("Skel", mo.ccclass("Skel")(n = o(n = function(e) {
        function r() {
          return e.apply(this, arguments) || this
        }
        return t(r, e), r
      }(mo.CC.Skel)) || n) || n), r._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/SoftMask.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, r, i, n, o, s;
  return {
    setters: [function(e) {
      t = e.inheritsLoose, r = e.createClass, i = e.applyDecoratedDescriptor
    }, function(e) {
      n = e.cclegacy, o = e._decorator, s = e.Node
    }],
    execute: function() {
      var l, a, c, u, g;
      n._RF.push({}, "33c9e3fWhJAhKXPoOJsMiw9", "SoftMask", void 0);
      var p = o.menu,
        _ = o.executeInEditMode,
        f = o.property,
        h = (o.type, o.ccclass);
      e("SoftMask", (l = h("SoftMask"), a = p("UI/SoftMask"), c = f({
        type: s
      }), l(u = a(u = _((g = function(e) {
        function i() {
          return e.apply(this, arguments) || this
        }
        return t(i, e), r(i, [{
          key: "mask",
          get: function() {
            return e.prototype.mask
          },
          set: function(e) {
            this.mask = e
          }
        }]), i
      }(G.SoftMask), i(g.prototype, "mask", [c], Object.getOwnPropertyDescriptor(g.prototype, "mask"), g.prototype), u = g)) || u) || u) || u)), n._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/SpAni.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, r, i;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      r = e.cclegacy, i = e._decorator
    }],
    execute: function() {
      var n;
      r._RF.push({}, "7344as3e3pGnYFQV8A3725k", "SpAni", void 0);
      var o = i.menu,
        s = i.executeInEditMode;
      i.property, e("SpAni", mo.ccclass("SpAni")(n = o("UI/SpAni")(n = s(n = function(e) {
        function r() {
          return e.apply(this, arguments) || this
        }
        return t(r, e), r
      }(mo.CC.SpAni)) || n) || n) || n), r._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/SpineAssembler.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, r, i;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      r = e.cclegacy, i = e._decorator
    }],
    execute: function() {
      var n;
      r._RF.push({}, "b8e62eK1ddA3bc2Tt/aX0Fe", "SpineAssembler", void 0);
      var o = i.menu,
        s = i.executeInEditMode,
        l = (i.property, i.type, i.ccclass);
      e("SpineAssembler", l("SpineAssembler")(n = o("UI/SpineAssembler")(n = s(n = function(e) {
        function r() {
          return e.apply(this, arguments) || this
        }
        return t(r, e), r
      }(G.SpineAssembler)) || n) || n) || n), r._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/Sprite.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, r, i;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      r = e.cclegacy, i = e._decorator
    }],
    execute: function() {
      var n;
      r._RF.push({}, "3be84pHSE9H2quKv9ylQtlx", "Sprite", void 0);
      var o = i.menu;
      e("Sprite", mo.ccclass("Sprite")(n = o("moui/Sprite")(n = function(e) {
        function r() {
          return e.apply(this, arguments) || this
        }
        return t(r, e), r.prototype._updateUVs = function() {
          this.spriteFrame && e.prototype._updateUVs.call(this)
        }, r
      }(mo.CC.Sprite)) || n) || n), r._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/StretchAni.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, r, i, n, o, s, l;
  return {
    setters: [function(e) {
      t = e.inheritsLoose, r = e.applyDecoratedDescriptor, i = e.initializerDefineProperty, n = e.assertThisInitialized
    }, function(e) {
      o = e.cclegacy, s = e._decorator, l = e.Vec2
    }],
    execute: function() {
      var a, c, u, g, p, _, f, h;
      o._RF.push({}, "20c5fhmmG9D1ZKFiRdE/IyU", "StretchAni", void 0);
      var d = s.property,
        y = s.menu,
        b = s.executeInEditMode;
      e("StretchAni", (a = mo.ccclass("StretchAni"), c = y("UI/StretchAni"), u = d({
        tooltip: "起始缩放",
        serializable: !0
      }), g = d({
        tooltip: "结束缩放",
        serializable: !0
      }), a(p = c(p = b((_ = function(e) {
        function r() {
          for (var t, r = arguments.length, o = new Array(r), s = 0; s < r; s++) o[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(o)) || this, i(t, "startScale", f, n(t)), i(t, "endScale", h, n(t)), t
        }
        return t(r, e), r
      }(G.StretchAni), f = r(_.prototype, "startScale", [u], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new l(1, 1)
        }
      }), h = r(_.prototype, "endScale", [g], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new l(1, 1.05)
        }
      }), p = _)) || p) || p) || p)), o._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/Style.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, r;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      r = e.cclegacy
    }],
    execute: function() {
      var i;
      r._RF.push({}, "47b7d2pq8xJ45pNKqcasIje", "Style", void 0), e("Style", mo.ccclass("Style")(i = function(e) {
        function r() {
          return e.apply(this, arguments) || this
        }
        return t(r, e), r
      }(mo.CC.Style)) || i), r._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/Swiper.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, r, i, n, o, s, l, a, c;
  return {
    setters: [function(e) {
      t = e.inheritsLoose, r = e.applyDecoratedDescriptor, i = e.initializerDefineProperty, n = e.assertThisInitialized
    }, function(e) {
      o = e.cclegacy, s = e._decorator, l = e.Prefab, a = e.Node, c = e.CCString
    }],
    execute: function() {
      var u, g, p, _, f, h, d, y, b, m, v, S, x, C, w, z, k, R, P, D, H, L, M;
      o._RF.push({}, "18dc35SPE5HH7UhWrjSapyS", "Swiper", void 0);
      var A = s.property,
        E = s.ccclass,
        F = s.executeInEditMode;
      e("Swiper", (u = E("Swiper"), g = A({
        type: l,
        tooltip: "轮播图子项预制体"
      }), p = A({
        type: l,
        tooltip: "轮播图底部页签小圆点预制体"
      }), _ = A({
        type: a,
        tooltip: "页数小点的父节点"
      }), f = A({
        type: a,
        tooltip: "控制左边翻页的按钮（只有在没开启循环翻页才会去控制显隐）"
      }), h = A({
        type: a,
        tooltip: "控制右边翻页的按钮（只有在没开启循环翻页才会去控制显隐）"
      }), d = A({
        type: a,
        tooltip: "显示页数的文本组件"
      }), y = A({
        tooltip: "是否可触摸滑动翻页"
      }), b = A({
        tooltip: "是否开启循环翻页"
      }), m = A({
        tooltip: "是否需要自动定时滑动"
      }), v = A({
        type: c,
        tooltip: "自定义底部小点资源[小点底图，小点圆圈资源]"
      }), u(S = F((x = function(e) {
        function r() {
          for (var t, r = arguments.length, o = new Array(r), s = 0; s < r; s++) o[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(o)) || this, i(t, "prefabSwiperItem", C, n(t)), i(t, "prefabSwiperDotItem", w, n(t)), i(t, "dotContainer", z, n(t)), i(t, "btn_left", k, n(t)), i(t, "btn_right", R, n(t)), i(t, "lbl_page", P, n(t)), i(t, "touchable", D, n(t)), i(t, "loop", H, n(t)), i(t, "needAutoMove", L, n(t)), i(t, "dotSource", M, n(t)), t
        }
        return t(r, e), r
      }(G.Swiper), C = r(x.prototype, "prefabSwiperItem", [g], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), w = r(x.prototype, "prefabSwiperDotItem", [p], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), z = r(x.prototype, "dotContainer", [_], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), k = r(x.prototype, "btn_left", [f], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), R = r(x.prototype, "btn_right", [h], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), P = r(x.prototype, "lbl_page", [d], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), D = r(x.prototype, "touchable", [y], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !0
        }
      }), H = r(x.prototype, "loop", [b], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), L = r(x.prototype, "needAutoMove", [m], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), M = r(x.prototype, "dotSource", [v], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return []
        }
      }), S = x)) || S) || S)), o._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/TouchAgent.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, r, i;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      r = e.cclegacy, i = e._decorator
    }],
    execute: function() {
      var n;
      r._RF.push({}, "42bc77tqwhCl5z4tdUx6Mqb", "TouchAgent", void 0);
      var o = i.menu,
        s = i.executeInEditMode;
      e("TouchAgent", mo.ccclass("TouchAgent")(n = o("input/TouchAgent")(n = s(n = function(e) {
        function r() {
          return e.apply(this, arguments) || this
        }
        return t(r, e), r
      }(G.TouchAgent)) || n) || n) || n), r._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/UIRect.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./Shape.ts"], (function(e) {
  var t, r, i, n, o, s, l, a;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, r = e.inheritsLoose, i = e.initializerDefineProperty, n = e.assertThisInitialized, o = e.createClass
    }, function(e) {
      s = e.cclegacy, l = e._decorator
    }, function(e) {
      a = e.Shape
    }],
    execute: function() {
      var c, u, g, p, _, f;
      s._RF.push({}, "a494aS+HIJMI6wpRYTvLOkf", "UIRect", void 0);
      var h = l.ccclass,
        d = l.property,
        y = l.menu;
      e("UIRect", (c = h("UIRect"), u = y("moui/UIRect"), g = d({
        visible: !0
      }), c(p = u((f = t((_ = function(e) {
        function t() {
          for (var t, r = arguments.length, o = new Array(r), s = 0; s < r; s++) o[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(o)) || this, i(t, "_cornerRadius", f, n(t)), t
        }
        return r(t, e), t.prototype._onRefresh = function(e) {
          e.cornerRadius = this._cornerRadius, mo.CC.shapeMgr.draw(this, "rect", e)
        }, o(t, [{
          key: "cornerRadius",
          get: function() {
            return this._cornerRadius
          },
          set: function(e) {
            this._cornerRadius = e, this._refreshInner()
          }
        }]), t
      }(a)).prototype, "_cornerRadius", [d], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), t(_.prototype, "cornerRadius", [g], Object.getOwnPropertyDescriptor(_.prototype, "cornerRadius"), _.prototype), p = _)) || p) || p)), s._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/UIScene.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, r, i;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      r = e.cclegacy, i = e._decorator
    }],
    execute: function() {
      var n;
      r._RF.push({}, "664960mzRNPyKFZQl94+KO0", "UIScene", void 0);
      var o = i.ccclass,
        s = (i.property, i.executeInEditMode);
      e("UIScene", o("UIScene")(n = s(n = function(e) {
        function r() {
          return e.apply(this, arguments) || this
        }
        return t(r, e), r
      }(mo.CC.UIScene)) || n) || n), r._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/Wgt.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, r, i, n, o, s, l, a, c;
  return {
    setters: [function(e) {
      t = e.inheritsLoose, r = e.createClass, i = e.applyDecoratedDescriptor, n = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      s = e.cclegacy, l = e._decorator, a = e.UITransform, c = e.Prefab
    }],
    execute: function() {
      var u, g, p, _, f, h, d, y, b, m, v, S, x;
      s._RF.push({}, "06336Ljl8dHEqu8DqsgbsbA", "Wgt", void 0);
      var C = l.ccclass,
        w = l.executeInEditMode,
        z = l.requireComponent,
        k = l.property,
        R = l.type;
      e("Wgt", (u = C("Wgt"), g = z(a), p = R(c), _ = k({
        type: c,
        visible: !0
      }), f = k(mo.CC.PropInfo), h = k({
        type: mo.CC.PropInfo,
        visible: !0
      }), d = k(mo.CC.WgtTriggerInfo), y = k({
        type: mo.CC.WgtTriggerInfo,
        visible: !0
      }), u(b = g(b = w((m = function(e) {
        function i() {
          for (var t, r = arguments.length, i = new Array(r), s = 0; s < r; s++) i[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(i)) || this, n(t, "_prefab", v, o(t)), n(t, "_idvs", S, o(t)), n(t, "_triggers", x, o(t)), t
        }
        return t(i, e), r(i, [{
          key: "prefab",
          get: function() {
            return this._prefab
          },
          set: function(e) {
            this._setPrefab(e), mo.CC.Wgt.refreshSize(this.node)
          }
        }, {
          key: "idvs",
          get: function() {
            return this._idvs
          },
          set: function(e) {
            this._setIdvs(e)
          }
        }, {
          key: "triggers",
          get: function() {
            return this._triggers
          },
          set: function(e) {
            this._triggers = e
          }
        }]), i
      }(mo.CC.Wgt), v = i(m.prototype, "_prefab", [p], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), i(m.prototype, "prefab", [_], Object.getOwnPropertyDescriptor(m.prototype, "prefab"), m.prototype), S = i(m.prototype, "_idvs", [f], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return []
        }
      }), i(m.prototype, "idvs", [h], Object.getOwnPropertyDescriptor(m.prototype, "idvs"), m.prototype), x = i(m.prototype, "_triggers", [d], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return []
        }
      }), i(m.prototype, "triggers", [y], Object.getOwnPropertyDescriptor(m.prototype, "triggers"), m.prototype), b = m)) || b) || b) || b)), s._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/WgtPreview.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, r, i, n, o, s, l, a;
  return {
    setters: [function(e) {
      t = e.inheritsLoose, r = e.createClass, i = e.applyDecoratedDescriptor, n = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      s = e.cclegacy, l = e._decorator, a = e.UITransform
    }],
    execute: function() {
      var c, u, g, p, _, f, h, d, y;
      s._RF.push({}, "2d9c0DL0bxEmLDCi7aSZ779", "WgtPreview", void 0);
      var b = l.ccclass,
        m = l.executeInEditMode,
        v = l.requireComponent,
        S = l.property;
      e("WgtPreview", (c = b("WgtPreview"), u = v(a), g = S({
        type: [mo.CC.PropInfo]
      }), p = S({
        type: [mo.CC.PropInfo]
      }), c(_ = u(_ = m((f = function(e) {
        function i() {
          for (var t, r = arguments.length, i = new Array(r), s = 0; s < r; s++) i[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(i)) || this, n(t, "_dataPath", h, o(t)), n(t, "_schema", d, o(t)), n(t, "_stateCfgList", y, o(t)), t
        }
        return t(i, e), r(i, [{
          key: "globalSchema",
          get: function() {
            var e = mo.DD.dataSchemaMgr.globalSchemaName;
            return "default" == e ? "" : e
          },
          set: function(e) {
            this._useGlobalSchema(e)
          }
        }, {
          key: "dataPath",
          get: function() {
            return this._dataPath
          },
          set: function(e) {
            e != this._dataPath && (this._dataPath = e, this._useSchema())
          }
        }, {
          key: "schema",
          get: function() {
            return this._schema
          },
          set: function(e) {
            e != this._schema && (this._schema = e, this._useSchema())
          }
        }, {
          key: "stateCfgList",
          get: function() {
            return this._stateCfgList
          },
          set: function(e) {
            this._stateCfgList = e || [], this._useState()
          }
        }]), i
      }(mo.CC.WgtPreview), i(f.prototype, "globalSchema", [S], Object.getOwnPropertyDescriptor(f.prototype, "globalSchema"), f.prototype), h = i(f.prototype, "_dataPath", [S], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), i(f.prototype, "dataPath", [S], Object.getOwnPropertyDescriptor(f.prototype, "dataPath"), f.prototype), d = i(f.prototype, "_schema", [S], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), i(f.prototype, "schema", [S], Object.getOwnPropertyDescriptor(f.prototype, "schema"), f.prototype), y = i(f.prototype, "_stateCfgList", [g], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return []
        }
      }), i(f.prototype, "stateCfgList", [p], Object.getOwnPropertyDescriptor(f.prototype, "stateCfgList"), f.prototype), _ = f)) || _) || _) || _)), s._RF.pop()
    }
  }
})), e = "virtual:///prerequisite-imports/main", t = "chunks:///_virtual/main", System.register(e, [t], (function(e, t) {
  return {
    setters: [function(t) {
      var r = {};
      for (var i in t) "default" !== i && "__esModule" !== i && (r[i] = t[i]);
      e(r)
    }],
    execute: function() {}
  }
}));