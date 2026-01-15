globalThis.__wxRequire = globalThis.__require = require, require("./web-adapter"), require("./main-ccb.js"), require("./splash-game-boat.min.js"), wx.getStorage({
  key: "firstLaunchOptions",
  success: function(e) {
    e.data || wx.setStorage({
      key: "firstLaunchOptions",
      data: wx.getLaunchOptionsSync()
    })
  },
  fail: function(e) {
    wx.setStorage({
      key: "firstLaunchOptions",
      data: wx.getLaunchOptionsSync()
    })
  }
});
var e = mome.splash;
e.start({
  progressBar: {
    length: 450,
    trackImg: "image/bar0.png",
    progressImg: "image/bar1.png",
    thumbImg: "image/bar3.png",
    offsetY: -3
  },
  tip: "首次加载时间稍长,请耐心等待...",
  tipBottom: 220,
  tipStyle: {
    fontSize: 20,
    color: "#ffffff"
  },
  subTips: ["正在给花园除草中。。。", "顾客订单正在派送中。。。", "正在采集珍珠中。。。", "小猫正在玩耍中。。。", "欢迎来到花园世界", "玩花园世界赢真实花束", "花园的鲜花已经盛开"],
  subTipBottom: 150,
  subTipStyle: {
    fontSize: 18,
    color: "#f9f2ac"
  }
}), e.start(mome.engine), (new mome.SplashGameBoat).start(e.node);
var a = CCB.MG = wx;
window.__fsAdapter = CCB.fsAdapter, CCB.subPackages = ["common"];
CCB.platformOpenIdCodeMode = !0;
var n = null;

function t() {
  var e = wx.getSystemInfoSync().devicePixelRatio;
  if (canvas) {
    var a = canvas.width,
      n = canvas.height;
    screen.width < screen.height ? canvas.width > canvas.height && (a = canvas.height, n = canvas.width) : canvas.width < canvas.height && (a = canvas.height, n = canvas.width), canvas.width = a, canvas.height = n
  }
  canvas && window.devicePixelRatio >= 2 && (canvas.width *= e, canvas.height *= e), CCB.boot((function(e) {
    mo.PROJ.sdkGameName = "wdhysj", mo.PROJ.patchCdn = "https://sdk.babigame.cn/", mo.PROJ.patchGameId = 160, mo.PROJ.isMiniGame = !0;
    var a = require("./gravityengine.mg.wx.min.js");
    global.GravityEngineAPI = a, require("./modosdk-adapter-wxxyx.min.js"), e ? CCB.handleErr(e) : (console.warn("++++++++++++++++++++"), console.log("boot success"))
  }))
}
CCB.setEntryGetter((function(e) {
  var a = ["https://apiwxfastrp.babigame.cn/"];
  var t = {
    path: "index-1.9.252.js",
    cdnList: n || ["https://hygncdn.babigame.cn/"],
    appInfo: {
      gameId: 160,
      channelPackName: "wx",
      env: "prod",
      servers: a
    },
    isDev: !1
  };
  CCB.checkReportEnabled && (t.reportEnabled = CCB.checkReportEnabled(.5)), e(null, t)
})), CCB.setIndexJsonGetter((function(e, n) {
  var t = CCB.entryInfo,
    o = require("./" + e);
  o.platformMap && o.platformMap["*"] && o.platformMap["*"].config && (o.platformMap["*"].config.modosdkConfig = {
      gameId: 160,
      host_sdk_api: "apiwxfast.babigame.cn",
      host_sdk_js: "sdk.babigame.cn",
      host_customer_ws: "chat.babigame.cn",
      host_customer_resource: "customsrevicesource.babigame.cn",
      host_customer_api: "customserver.babigame.cn",
      host_sdk_api_direct: "apiwx.babigame.cn"
    }),
    function e(n, t, o, s, i, r) {
      r || ((r = {}).cb = function() {
        r.done || (r.done = !0, i.apply(null, arguments))
      });
      var c = "index/index-gn-mix-" + t + "-ext-mg.json",
        d = s % n.length,
        l = n[d] + c;
      a.request({
        url: l,
        success: function(e) {
          200 === e.statusCode ? r.cb(null, e.data) : (console.error("Failed to load ext json: " + l), r.cb(null, {}))
        },
        fail: function() {
          console.error("Failed to load ext json: " + l), r.cb(null, {})
        }
      }), setTimeout((function() {
        if (!r.done) {
          if (s++, --o <= 0) return console.error("Failed to load ext json: " + l), r.cb(null, {});
          e(n, t, o, s, i, r)
        }
      }), 3e3)
    }(t.cdnList, o.version, 3, 0, (function(e, a) {
      if (a.bundleConfigVers) {
        var t = o.platformMap;
        (t["*"] || (t["*"] = {})).bundleConfigVers = a.bundleConfigVers
      }
      n(null, o)
    }))
})), "android" === wx.getSystemInfoSync().platform.toLowerCase() ? GameGlobal.requestAnimationFrame(t) : t();