var o = window.__reflect,
  t = window.__extends;
l = window.mo = window.mo || {}, window.CONST = window.CONST || {}, window.modosdk = window.modosdk || {}, window.G = window.G || {}, "undefined" == typeof globalThis && ("undefined" != typeof window ? window.globalThis = window : "undefined" != typeof global && (global.globalThis = global)), "undefined" == typeof global && (globalThis.global = globalThis);
for (var i = ["mo", "moe", "CONST", "modosdk", "G", "egret", "moegret", "mocs"], n = 0, e = i.length; n < e; n++) {
  var s = i[n];
  globalThis[s] = globalThis[s] || {}
}
var r, l = globalThis.mo,
  a = (globalThis.moe, globalThis.CONST, globalThis.modosdk, globalThis.G, globalThis.moegret, globalThis.mocs, globalThis.env, globalThis.egret, globalThis.eui, globalThis.cc);
globalThis.jsb;
(function(i) {
  var n = function(o) {
    function i() {
      return null !== o && o.apply(this, arguments) || this
    }
    return t(i, o), i.show = function() {}, i.prototype._onShow_a = function() {
      o.prototype._onShow_a.call(this), r.SYS.api.run("closeLoading", {})
    }, i
  }(r.CC.PUIScene);
  n.shown = !1, i.PSdkScene = n, o(n.prototype, "mo.SDK.PSdkScene");
  var e = function(o) {
    function i() {
      return null !== o && o.apply(this, arguments) || this
    }
    return t(i, o), i.prototype._tap_btn_login = function() {
      var o = this.findFirst("ipt_acc"),
        t = this.findFirst("ipt_pwd"),
        i = o.getComponent(a.EditBox),
        n = t.getComponent(a.EditBox);
      this.data.simulatorOpt.login(i.string, n.string, n.string)
    }, i.prototype._tap_btn_register = function() {
      this.data.simulatorOpt.showRegister()
    }, i
  }(r.CC.PWgt);
  i.PSdkLoginPanel = e, o(e.prototype, "mo.SDK.PSdkLoginPanel"), e.join("SdkLoginPanel");
  var s = function(o) {
    function i() {
      return null !== o && o.apply(this, arguments) || this
    }
    return t(i, o), i.prototype._tap_btn_register = function() {
      var o = this.findFirst("ipt_acc"),
        t = this.findFirst("ipt_pwd"),
        i = o.getComponent(a.EditBox),
        n = t.getComponent(a.EditBox);
      this.data.simulatorOpt.register(i.string, n.string, n.string)
    }, i.prototype._tap_btn_cancel = function() {
      this.data.simulatorOpt.showLogin()
    }, i
  }(r.CC.PWgt);

  function l(o, t) {
    return {
      show: function(n) {
        var e = this;
        r.CC.uiMgr.show("mo.SDK.PSdkScene", {
          cb: function() {
            r.CC.uiMgr.show(o, {
              data: t ? t(n) : {
                simulatorOpt: n
              },
              cb: function(o, t) {
                o ? i.error(o) : t && (e._uiId = t.uiId)
              }
            })
          }
        })
      },
      close: function() {
        this._uiId && r.CC.uiMgr.close(this._uiId)
      }
    }
  }
  i.PSdkRegisterPanel = s, o(s.prototype, "mo.SDK.PSdkRegisterPanel"), s.join("SdkRegisterPanel"), i.devViewMgr && (i.devViewMgr.register("login", l("sdk/SdkLoginPanel")), i.devViewMgr.register("register", l("sdk/SdkRegisterPanel")), i.devViewMgr.register("msg", l("sdk/SdkMsg", (function(o) {
    return o
  }))))
})((r = l || (l = {})).SDK || (r.SDK = {}));