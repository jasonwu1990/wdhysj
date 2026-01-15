var t, e = require("../../../../../../@babel/runtime/helpers/typeof"),
  i = window.__reflect,
  o = window.__extends;
if (a = window.mo = window.mo || {}, window.CONST = window.CONST || {}, t = window.modosdk = window.modosdk || {}, u = window.G = window.G || {}, window.gc = window.gc || {}, function(t) {
    t.GMgr.register(a.GUIDE.Mgr, "guideMgr"), t.uiMgr = a.CC.uiMgr;
    var e, i, o = new cc.math.Vec3,
      n = [];
    a.emitter.on("TOUCH_SCREEN_START", (function(t) {
      var r = function() {
          if (null == i && ((i = new cc.Node).addComponent(cc.UITransform).setContentSize(1, 1), i.name = "clickNode", cc.director.getScene().getChildByName("Canvas").addChild(i)), n.length >= 6) {
            var t = n.shift();
            return n.push(t), n[5]
          }
          var e = new cc.Node;
          e.addComponent(cc.UITransform), i.addChild(e);
          var o = e.addComponent(a.CC.SpAni),
            r = a.CC.$$scaleMode;
          return e.setScale(r.scaleX, r.scaleY), o.source = "eff_click", o.playOnLoad = !1, o.on("finished", (function() {
            ! function(t) {
              t.node.active = !1
            }(o)
          })), n.push(o), o
        }(),
        s = t.getUILocation(),
        c = (e || (e = cc.director.getScene().getChildByName("Canvas").getComponent(cc.UITransform)), e);
      o.x = s.x, o.y = s.y, r.node.setPosition(c.convertToNodeSpaceAR(o)), r.node.active = !0;
      var u = r.node.eulerAngles;
      r.node.setRotationFromEuler(u.x, u.y, 360 * Math.random()), r.play(1)
    })), t.checkQuickEnter = function() {
      var e = t.gMgr.accCtrl.hasUser();
      return (t.UT.isWx() || t.UT.isTt() || t.UT.isZfb()) && !a.PROJ.isAud && !e
    }, t._onScreenAdapt = function() {
      var e = a.CC.$$scaleMode;
      e.winHeight / e.winWidth > 2.25 && a.R.loadTo("global", ["bg_mask_t", "bg_mask_b"], (function() {
        a.nextTick((function() {
          var e = t.uiMgr._frameStage;
          if (e) {
            var i = e.getChildByName("mask_t");
            a.CC.helper.setY(i, 800);
            var o = e.getChildByName("mask_b");
            a.CC.helper.setY(o, -800)
          }
        }))
      }))
    }, t._onPreloaderProgress = function(t, e, i) {
      window.__onPreloaderProgress && window.__onPreloaderProgress(t, e, i)
    }
  }(u || (u = {})), function(t) {
    function e(t, e, i) {
      void 0 === i && (i = ""), a.converter.set(t, (function(t, o) {
        var n = o[0];
        return null == n || "" == n ? i : e(o)
      }))
    }
    t.tmpParser = function(t) {
      return a.EXP.templateParser.getValue(null, t)
    }, t.tmpParserWithId = function(t) {
      for (var e = [], i = 1; i < arguments.length; i++) e[i - 1] = arguments[i];
      return a.converter.run(t, e)
    }, e("R_btn_rchg", (function(e) {
      var i = e[0] || 0;
      return t.UT.isTt() && cc.sys.os == cc.sys.OS_IOS ? "btn_" + i + "_4_tt" : "btn_" + i + "_4"
    })), e("price", (function(e) {
      var i = e[0] || 0;
      return cc.sys.os == cc.sys.OS_IOS && t.UT.isTt() && (i *= 10), i
    })), e("CostText", (function(e) {
      var i = e[0] || 0,
        o = e[1],
        n = e[2],
        r = e[3],
        s = t.sdk.getCost(i),
        c = s.value,
        u = r || t.showMdy(c);
      return n && (c = t.UT.getOldPrice(c, n)), t.isTtIos ? u ? c : 10 * c : u || o ? c : a.PROJ.isHaiWai ? a.D.get("c_currency", s.currency.toLocaleLowerCase()).txt + c : c + a.getLangText("public_yuan")
    })), e("R_ico_item", (function(t) {
      var e = t[0];
      if (!e || "0" === e) return "";
      var i = a.D.get("c_item", e);
      if (!i) return console.error("找不到item配置id: " + e), "";
      var o = t[1],
        n = o ? "_" + o : "";
      return "dy/item/" + i.icon + n + ".png"
    })), e("R_ico_item_big", (function(t) {
      var e = t[0];
      if (!e || "0" === e) return "";
      var i = a.D.get("c_item", e);
      if (!i) return console.error("找不到item配置id: " + e), "";
      var o = t[1],
        n = o ? "_" + o : "";
      return "dy/item_big/" + i.icon + n + ".png"
    })), e("R_ico_clothes", (function(t) {
      var e = t[0];
      if (!e || "0" === e) return "";
      var i = a.D.get("c_item", e);
      return i ? "dy/clothes/" + i.icon + ".png" : (console.error("找不到item配置id: " + e), "")
    })), e("item_num", (function(t) {
      var e = t[0],
        i = a.D.get("c_item", Number(e));
      if (!i) return console.error("找不到item配置id: " + e), "";
      var o = i.name,
        n = t[1],
        r = t[2];
      return r || (r = {
        1: 51,
        2: 52,
        3: 53,
        4: 54,
        5: 55
      } [i.color || 1]), "<rt style=txt_color_" + r + " b>" + (t.length < 2 ? "" + o : o + "x" + n) + "</rt>"
    })), e("R_item_name", (function(t) {
      var e = t[0],
        i = a.D.get("c_item", Number(e));
      return i ? i.name : (console.error("找不到item配置id: " + e), "")
    })), e("icolor", (function(e) {
      var i = e[0];
      return t.UT.STR.trans("cfg", "c_item", "color", i)
    }), "1"), e("R_ico_shop", (function(t) {
      var e = t[0],
        i = a.D.get("c_shop_giftbag", e);
      return i ? "dy/shop/" + i.icon + ".png" : (console.error("找不到item配置id: " + e), "")
    })), e("R_ico_cultivate", (function(t) {
      var e = t[0],
        i = t[1];
      if (i) return "dy/flower/" + e + "_" + i + ".png";
      if (e) {
        var o = a.D.get("c_item", e);
        return o ? "dy/flower/" + o.icon + ".png" : (console.error("找不到item配置: " + e), "")
      }
      return ""
    })), e("R_ico_vase", (function(t) {
      var e = t[0],
        i = a.D.get("c_item", e);
      return i ? "dy/vase/" + i.icon + ".png" : (console.error("找不到item配置id: " + e), "")
    })), e("R_usr_title", (function(t) {
      var e = t[0],
        i = a.D.get("c_item", e);
      return i ? "dy/title/" + i.icon + ".png" : (console.error("找不到item配置id: " + e), "")
    })), e("fmt_num", (function(e) {
      var i = Number(e[0]),
        o = e[1],
        n = e[2];
      return t.UT.formatLongNum(i, o, n)
    })), e("R_flowerelves", (function(e) {
      var i = e[0];
      if (!i || "0" === i) return "";
      var o = t.D.c_flowerElvesBook(i);
      if (!o) return console.error("找不到c_flowerElvesBook表配置id: " + i), "";
      var n = o.picture || i,
        r = e[1];
      return "dy/flowerelves/" + n + (r ? "_" + r : "") + ".png"
    })), e("R_story_bg", (function(t) {
      return "dy/plot_bg/" + t[0] + ".png"
    })), e("R_usr_edit", (function(t) {
      return "dy/usredit/usredit_" + (t[0] || 1) + ".png"
    }))
  }(u || (u = {})), function(t) {
    function e() {
      return t.UT.isZfb() ? t.zfbMdyPriceMap : t.norMdyPriceMap
    }
    t.mapScale = 1, t.mapTouchEnabled = !0, t.showItemGet = !1, t.useLowMode = !1, t.drawSkipChecked = !1, t.isOpenVibrate = !0, t.isShowQuickAddition = !1, t.funcDlgRecord = {}, t.fmlRaceMapTouchEnabled = !0, t.isShowFashionNew = !0, t.authBtnId = null, t.subscribePay_vip = !0, t.subscribePay_adCard = !0, t.norMdyPriceMap = [2, 28, 48, 10, 20, 38], t.zfbMdyPriceMap = [48, 80], t.usrMoney = 0, t.getMdyPriceMap = e, t.mdyRchgPanelOpen = function() {
      return !a.PROJ.isHaiWai && t.sysOpenCtrl.isOpen("mdy_rchg_wxAos")
    }, t.mdyPriceOpen = function() {
      var e = cc.sys.os == cc.sys.OS.IOS,
        i = cc.sys.platform == cc.sys.Platform.MACOS;
      return (t.UT.isTt() || t.UT.isZfb() || t.UT.isWx() && !e && !i) && t.sysOpenCtrl.isOpen("mdy_rchg_wxAos")
    }, t.showMdy = function(i) {
      var o = e();
      return t.mdyPriceOpen() && -1 != o.indexOf(i)
    }, t.isTTSubscribe = !1, t.checkVersion = function(e) {
      if (cc.sys.isNative && !a.PROJ.isAud && t.uiMgr.curScene && ("PIndexScene" != t.uiMgr.curScene.proxy.__className || e))
        if (t.clientNeedReload) t.clientReloadReady && c();
        else {
          var i = 1e3,
            o = s(a.PROJ.version || "0.0.1"),
            n = s(t.helperCtrl.version || "0.0.1");
          if (Math.floor(o / i) < Math.floor(n / i)) c();
          else if (t.commonCfgMgr) {
            var r = t.commonCfgMgr.getCommonCfg(3);
            if (r && !a.OBJ.isEmpty(r) && o < s(r.version || "0.0.1")) return void c()
          }
        }
      function s(t) {
        var e = 0,
          o = t.split(".");
        if (3 == o.length)
          for (var n = 0; n < 3; n++) e = e * i + Number(o[n]);
        return e
      }

      function c() {
        if (t.clientNeedReload = !0, t.clientReloadReady || e) a.MSG.show(91101, (function() {
          t.clientNeedReload = !1, t.clientReloadReady = !1, a.SYS.api.run("reloadGame", {})
        }));
        else {
          var i = a.NUM.rand(1, 300);
          a.setTimeout((function() {
            t.clientReloadReady = !0, console.warn("客户端强制更新延迟结束，回到主界面即将强制更新")
          }), 1e3 * i), console.warn("客户端延迟" + i + "秒后强制更新")
        }
      }
    }
  }(u || (u = {})), a.CC.Grid.prototype.moveToView = function(t, e) {
    if (this.colReverse || this.rowReverse) console.warn("gridMoveToView not support colReverse or rowReverse");
    else {
      var i = this.cellCfgList,
        o = this.list;
      t > o.length - 1 && (console.warn("cellIdx is out of range"), t = o.length - 1), t < 0 && (console.warn("cellIdx is out of range"), t = 0);
      for (var n = {}, r = 0; r < i.length; r++) n[i[r].type || "default"] = i[r].prefab;
      var s = this.node.getComponent(cc.UITransform),
        a = "height",
        c = this.rowSpacing;
      0 == this.direction && (a = "width");
      var u = s[a],
        h = this.padding;
      for (r = 0; r < h.length; r++) u -= h[r];
      var p = n[o[t].$$cellType || "default"].data.getComponent(cc.UITransform),
        l = u / 2,
        d = l - p[a] / 2;
      for (r = t - 1; r >= 0 && !((d -= n[o[r].$$cellType || "default"].data.getComponent(cc.UITransform)[a]) < 0); r--);
      var f = l - p[a] / 2;
      for (r = t + 1; r < o.length; r++) f -= n[o[r].$$cellType || "default"].data.getComponent(cc.UITransform)[a];
      if (d < 0 && f < 0) this.logic.moveTo(t, l - p[a] / 2, null, e);
      else {
        var g = p[a];
        for (r = t + 1; r < o.length && (g += n[o[r].$$cellType || "default"].data.getComponent(cc.UITransform)[a], !((g += c) > u)); r++);
        if (g > u) this.logic.moveTo(t, 0, null, e);
        else {
          var _ = g;
          for (r = t - 1; r > 0 && (_ += n[o[r].$$cellType || "default"].data.getComponent(cc.UITransform)[a], !((_ += c) > u)); r--);
          if (_ > u) {
            var m = u - g;
            this.logic.moveTo(t, m, null, e)
          }
        }
      }
    }
  }, !CC_EDITOR) {
  var n = cc.Node.prototype.setParent;
  cc.Node.prototype.setParent = function(t, e) {
    t && (this.layer = t.layer, this.oldLayer = t.oldLayer, u.walkNode(this, (function(e) {
      e.layer = t.layer, e.oldLayer = t.oldLayer
    })), null != t._gray && r(this, t._gray)), n.call(this, t, e)
  }
}
a.CC.helper.getGray = function(t) {
  return t._gray
};
var r = function t(e, i) {
  e._gray = i,
    function(t) {
      var e = t._gray,
        i = t.getComponent("cc.UIRenderer");
      if (i) {
        if (i.materials && i.materials[0] && "default-spine-material" == i.materials[0].name) return;
        i.customMaterial || (i.grayscale = e)
      }
    }(e);
  for (var o = 0; o < e.children.length; o++) t(e.children[o], i)
};
a.CC.helper.setGray = function(t, e) {
  t._gray != e && r(t, e)
}, a.CC.helper.setEulerX = function(t, e) {
  if (t && null != e) {
    var i = t.eulerAngles;
    t.setRotationFromEuler(e, i.y, i.z)
  }
}, a.CC.helper.getEulerX = function(t) {
  return t.eulerAngles.x
}, a.CC.helper.setEulerY = function(t, e) {
  if (t && null != e) {
    var i = t.eulerAngles;
    t.setRotationFromEuler(i.x, e, i.z)
  }
}, a.CC.helper.getEulerY = function(t) {
  return t.eulerAngles.y
}, a.CC.helper.setEulerZ = function(t, e) {
  if (t && null != e) {
    var i = t.eulerAngles;
    t.setRotationFromEuler(i.x, i.y, e)
  }
}, a.CC.helper.getEulerZ = function(t) {
  return t.eulerAngles.z
};
var s = {
  scaleXY: {
    type: 1,
    setter: function(t, e) {
      t && null != e && t.setScale(e, e)
    },
    getter: function(t) {
      return t && Math.max(t.scale.x, t.scale.y)
    }
  },
  acX: {
    type: 1,
    setter: function(t, e) {
      a.CC.helper.setAnchorX(t, e)
    },
    getter: function(t) {
      return a.CC.helper.getAnchorX(t)
    }
  },
  acY: {
    type: 1,
    setter: function(t, e) {
      a.CC.helper.setAnchorY(t, e)
    },
    getter: function(t) {
      return a.CC.helper.getAnchorY(t)
    }
  },
  eulerX: {
    type: 1,
    setter: function(t, e) {
      a.CC.helper.setEulerX(t, e)
    },
    getter: function(t) {
      return a.CC.helper.getEulerX(t)
    }
  },
  eulerY: {
    type: 1,
    setter: function(t, e) {
      a.CC.helper.setEulerY(t, e)
    },
    getter: function(t) {
      return a.CC.helper.getEulerY(t)
    }
  },
  eulerZ: {
    type: 1,
    setter: function(t, e) {
      a.CC.helper.setEulerZ(t, e)
    },
    getter: function(t) {
      return a.CC.helper.getEulerZ(t)
    }
  },
  gray: {
    type: 2,
    getter: function(t) {
      return a.CC.helper.getGray(t)
    },
    setter: function(t, e) {
      a.CC.helper.setGray(t, e)
    }
  }
};
a.DD.setPropDescMap("*", s), a.DD.setPropDescMap("cc.Node", s), a.CC.helper.setSpriteColor = function(t, e) {
  var i = t.getComponent(cc.Sprite) || t.getComponent(a.CC.Sprite);
  i ? i.color = cc.math.Color.fromHEX(new cc.math.Color, e) : console.warn("setSpriteColor failed, node has no sprite component")
};
var a, c, u, h = {
  color: {
    type: 0,
    setter: function(t, e) {
      e && a.CC.helper.setSpriteColor(t, e)
    },
    getter: function(t) {
      return t.color.toHEX()
    }
  },
  dstBlendFactor: {
    type: 1,
    setter: function(t, e) {
      if (e) {
        var i = t.getComponent(cc.Sprite) || t.getComponent(a.CC.Sprite);
        i ? (i._dstBlendFactor = e, i._updateBlendFunc()) : console.warn("setSpriteColor failed, node has no sprite component")
      }
    },
    getter: function(t) {
      var e = t.getComponent(cc.Sprite) || t.getComponent(a.CC.Sprite);
      if (e) return e._dstBlendFactor;
      console.warn("setSpriteColor failed, node has no sprite component")
    }
  }
};
a.DD.setPropDescMap("cc.Sprite", h), a.DD.setPropDescMap("Sprite", h),
  function(t) {
    function e(t, e, i) {
      if ("closeLoading" == t && c.UT.isMiniGame()) {
        var o = {
          status: 1
        };
        return a.SYS.api.run("closeLoading", {}), void(i && i(void 0, o))
      }
      99999 == c.sdkInitData.sdkId ? (o = {
        status: 1
      }, console.log(a.STR.fmt("%s-run-%s", t, o)), i && i(void 0, o)) : c.sdk.run(t, e, (function(e, o) {
        console.log(a.STR.fmt("%s-run-%s, err:%s", t, o, e)), i && i(e, o)
      }))
    }

    function i(t, e, i) {
      void 0 === i && (i = !1);
      var o = e ? cc.builtinResMgr.get("ui-sprite-gray-material") : i ? cc.builtinResMgr.get("ui-sprite-alpha-sep-material") : cc.builtinResMgr.get("ui-sprite-material");
      t.walk((function(t) {
        var e = t.getComponent("cc.Renderable2D");
        e && (e.material = o)
      }))
    }
    t.isMiniGame = function() {
        return c.UT.isWx() || c.UT.isZfb() || c.UT.isTt() || c.UT.isHuaWeiQuickGame() || c.UT.isOPPOMiniGame() || c.UT.isVivoMg()
      }, t.WXPostMessage = function(t) {
        window.wx && window.wx.postMessage({
          key: t
        })
      }, t.setUploadWXUserCloudData = function(t, e) {
        window.wx && (console.log("<setWXUserCloudData> 上传数据：,{ " + t + " , " + e + " }"), window.wx.setUserCloudStorage({
          KVDataList: [{
            key: t,
            value: e
          }],
          success: function(i) {
            console.log("<setWXUserCloudData> 上传玩家数据成功：,{ " + t + " , " + e + " }   , res: " + JSON.stringify(i))
          },
          fail: function(i) {
            console.log("<setWXUserCloudData> 上传玩家数据失败：,{ " + t + " , " + e + " } , err: " + JSON.stringify(i))
          }
        }))
      }, t.enableMultiTouch = function(t) {
        cc.macro && (cc.macro.ENABLE_MULTI_TOUCH = t)
      }, t.getFitY = function(t, e) {
        var i = a.CC.$$scaleMode,
          o = i.height,
          n = i.designHeight;
        return t + (e - t) * (o - n) / (i.maxLength - n)
      }, t.setBtnEnable = function(t, e, o) {
        if (void 0 === o && (o = !0), t) {
          var n = t.getComponent(a.CC.Wgt);
          n && (n.setDataOnly({
            interactive: e
          }), o && i(t, !e))
        }
      }, t.isEnterOpeningScene = function() {
        if (a.PROJ.isAud || a.PROJ.jumpActor) return !1;
        var t = c.usrCtrl.getExt("openingStep"),
          e = !1;
        if (a.PROJ.guideEnabled) {
          if (c.usrCtrl.d.lvl > 1) return !1;
          t ? t && t.sv && parseInt(t.sv.split("_")[0]) < 100 && (e = !0) : e = !0
        }
        return e
      }, t.isFinishOpening = function() {
        if (c.usrCtrl.d.lvl > 1) return !0;
        var t = c.usrCtrl.getExt("openingStep");
        return !a.PROJ.guideEnabled || t && "999_1" == t.sv
      }, t.setOpeningStep = function(e) {
        t.isFinishOpening() || c.usrCtrl.setExt("openingStep", {
          sv: e
        })
      }, t.sdkRun = e, t.sdkQuery = function(t, e, i) {
        if (99999 == c.sdkInitData.sdkId) {
          var o = {
            status: 1
          };
          console.log(a.STR.fmt("%s-query-%s", t, o)), i && i(null, o)
        } else c.sdk.query(t, e, (function(e, o) {
          console.log(a.STR.fmt("%s-query-%s", t, o)), i && i(e, o)
        }))
      }, t.showEvaluate = function() {
        console.log("准备打开好评弹窗"), c.sdk.isOpened("evaluate") && e("evaluate", {})
      }, t.showRecommend = function() {}, t.setShowRecommendFlag = function(t) {}, t.checkSvrOpen = function() {
        var t = c.gsInfoMgr.getOpenTimeLeft();
        return !(t && t > 0)
      }, t.disruptArr = function(t) {
        return t.sort((function() {
          return Math.random() - .5
        }))
      }, t.getRanDom = function(t) {
        return t[Math.floor(Math.random() * t.length)]
      }, t.randomNum = function(t, e) {
        return t + Math.random() * (e - t)
      }, t.getBezierPos2 = function(t, e, i, o) {
        return (1 - o) * (1 - o) * t + 2 * (1 - o) * o * e + o * o * i
      }, t.getBezierPos3 = function(t, e, i, o, n) {
        return (1 - n) * (1 - n) * (1 - n) * t + 3 * n * (1 - n) * (1 - n) * e + 3 * n * n * (1 - n) * i + n * n * n * o
      }, t.tagBIClick = function(t) {
        c.UT.isHwQj() && -1 != ["click_shop"].indexOf(t) && c.UT.tagBI("click_event", {
          click_position: t
        })
      }, t.tagBILookUI = function(t) {
        c.UT.isHwQj() && -1 != ["look_palace_flower_order", "look_pearl", "look_guild"].indexOf(t) && c.UT.tagBI("look_ui", {
          ui_name: t
        })
      }, t.addTestRedDot = function(t, e) {
        var i = new cc.Node;
        i.addComponent(cc.UITransform), i.setPosition(t), i.addComponent(a.CC.Sprite).source = "ico_com_redpoint", i.setParent(e)
      }, t.formatLongNum = function(t, e, i) {
        if (void 0 === e && (e = 5), void 0 === i && (i = 1), t < Math.pow(10, e - 1)) return t + "";
        for (var o = [4, 8, 12, 16, 20], n = o.length - 1; n >= 0; n--) {
          var r = o[n];
          if (t >= Math.pow(10, r)) {
            t /= Math.pow(10, r - i), t >>= 0;
            var s = (t /= Math.pow(10, i)).toFixed(i);
            if (i > 0) {
              for (var a = !0, u = s.length - i; u < s.length; u++)
                if ("0" != s[u]) {
                  a = !1;
                  break
                } a && (s = s.slice(0, -1 - i))
            }
            return s + c.tmpParserWithId("numUnit" + r)
          }
        }
      }, t.closeAllByTray = function(t, e) {
        void 0 === e && (e = []);
        var i = c.uiMgr.curScene,
          o = c.uiMgr.infoScene,
          n = i && i.getTray(t) || o && o.getTray(t);
        if (n) {
          var r = n.node.children,
            s = r.length;
          if (s > 0)
            for (var u = s - 1; u >= 0; u--) {
              var h = r[u],
                p = h && h.getComponent(a.CC.Wgt),
                l = p && p.proxy;
              l && !a.ARR.has(e, l.__className) && l.close()
            }
        }
      }, t.closeDlgByName = function(t, e) {
        if (void 0 === e && (e = "dlg"), t && t.length) {
          var i = c.uiMgr.curScene,
            o = c.uiMgr.infoScene,
            n = i && i.getTray(e) || o && o.getTray(e);
          if (n) {
            var r = n.node.children,
              s = r.length;
            if (s > 0)
              for (var u = s - 1; u >= 0; u--) {
                var h = r[u].getComponent(a.CC.Wgt),
                  p = h && h.proxy;
                p && -1 != t.indexOf(p.__className) && p.close()
              }
          }
        }
      }, t.hasDlg = function(t, e, i) {
        void 0 === t && (t = []), void 0 === i && (i = "dlg");
        var o = c.uiMgr.curScene,
          n = c.uiMgr.infoScene,
          r = o && o.getTray(i) || n && n.getTray(i);
        if (r) {
          var s = r.node.children,
            u = s.length;
          if (!(t.length || e && e.length)) return u > 0;
          var h = !1;
          if (u > 0)
            for (var p = 0; p < u; p++) {
              var l = s[p].getComponent(a.CC.Wgt),
                d = l && l.proxy;
              if (d) {
                var f = d.__className;
                if (!(e && e.indexOf(f) > -1) && -1 != (t.length ? t.indexOf(f) : 0)) {
                  h = !0;
                  break
                }
              }
            }
          return h
        }
      }, t.getPWgtInTray = function(t, e) {
        void 0 === e && (e = "dlg");
        var i = c.uiMgr.curScene,
          o = c.uiMgr.infoScene,
          n = i && i.getTray(e) || o && o.getTray(e);
        if (n) {
          var r, s = n.node.children,
            u = s.length;
          if (u > 0)
            for (var h = 0; h < u; h++) {
              var p = s[h].getComponent(a.CC.Wgt),
                l = p && p.proxy;
              if (l && t == l.__className) {
                r = l;
                break
              }
            }
          return r
        }
      }, t.hasEleInTrays = function(t, e) {
        for (var i = 0; i < t.length; i++) {
          var o = c.uiMgr.curScene,
            n = c.uiMgr.infoScene,
            r = o && o.getTray(t[i]) || n && n.getTray(t[i]);
          if (r) {
            var s = r.node.children,
              u = s.length;
            if (u > 0) {
              if (!e || !e.length) return !0;
              for (var h = 0; h < u; h++) {
                var p = s[h].getComponent(a.CC.Wgt),
                  l = p && p.proxy;
                if (l && !(e.indexOf(l.__className) > -1)) return !0
              }
            }
          }
        }
        return !1
      }, t.deleteUbb = function(t, e) {
        return void 0 === e && (e = ""), t.replace(/\[ubb.*?\]|\[\/ubb\]/g, e)
      }, t.deleteSymbol = function(t, e) {
        return void 0 === e && (e = ""), t.replace(/\[ubb.*?\]|\[\/ubb\]|\[\/br\]|\n/g, e)
      }, t.showUsrInfo = function(t, e) {
        !t || e && t == c.usrCtrl.d.id || c.uiMgr.show("common/usrInfo/UsrInfoDlg", {
          data: {
            uid: t
          }
        })
      }, t.setGray = i, t.checkActOpen = function(t) {
        var e = c.actMgr.getShowActByTmpType(t);
        if (!e) return !1;
        var i = e.getPhase(0);
        return 2 == i || 3 == i
      }, t.copyTextToClipboard = function(t, e) {
        if (a.SDK.isDev()) {
          var i = document.createElement("textarea");
          i.value = t, document.body.appendChild(i), i.select();
          try {
            document.execCommand("copy") && a.MSG.show(e || 2005)
          } catch (t) {
            console.error("Oops, unable to copy", t)
          }
          document.body.removeChild(i)
        } else {
          var o = {};
          o.data = t, c.sdk.run("setClipboardData", o, (function(t, i) {
            !t && a.MSG.show(e || 2005)
          }))
        }
      }, t.getOldPrice = function(t, e) {
        var i = t / (e / 10);
        if (-1 != String(i).indexOf(".")) {
          var o = -1 != String(t).indexOf(".") ? String(t).split(".")[1].length : 0;
          i = Number(i.toFixed(o))
        }
        return i
      }, t.getShowDiscount = function(t, e, i) {
        if (!e || !i) return t;
        var o = i / e * 10;
        return o > t ? Math.ceil(10 * o) / 10 : t
      }, t.convertToDesignWorldPos = function(t, e) {
        var i = a.CC.$$scaleMode,
          o = i.scaleX,
          n = i.scaleY,
          r = i.lrMaskWidth;
        if (e || (e = new cc.math.Vec3), 1 == o && 1 == n) e.set(t);
        else {
          var s = (t.x - r / 2) / o,
            c = t.y / n;
          e.set(s, c)
        }
        return e
      }, t.convertToRealWorldPos = function(t, e) {
        var i = a.CC.$$scaleMode,
          o = i.scaleX,
          n = i.scaleY,
          r = i.lrMaskWidth;
        if (e || (e = new cc.math.Vec3), 1 == o && 1 == n) e.set(t);
        else {
          var s = t.x * o + r / 2,
            c = t.y * n;
          e.set(s, c)
        }
        return e
      },
      function(t) {
        function e(t, e) {
          for (var i = 0, o = "", n = 0, r = t; n < r.length; n++) {
            var s = r[n];
            if ((i += a.STR.getLength(s)) > e) break;
            o += s
          }
          return o
        }
        t.trans = function(t) {
          for (var e = [], i = 1; i < arguments.length; i++) e[i - 1] = arguments[i];
          return e.length ? c.tmpParser("$@{" + t + "|" + e.join(",") + "}") : c.tmpParser("$@{" + t + "}")
        }, t.placeholderTrans = function(t, e) {
          return c.tmpParser(a.STR.placeholder(c.tmpParser("$@{" + t + "}"), e))
        }, t.placeLang = function(t, e) {
          return c.tmpParser(a.STR.placeholder(a.getLangText(t), e))
        }, t.truncateText = function(t, e, i, o, n) {
          void 0 === o && (o = "...");
          var r = (new cc.Node).addComponent(cc.Label);
          r.node.addComponent(cc.UITransform), r.fontSize = e, r.lineHeight = n || e, r.isBold = !0;
          var s = "";
          r.string = t, r.updateRenderData(!0);
          var a = r.node.getComponent(cc.UITransform).width;
          if (a > i) {
            var c = t.length,
              u = Math.floor(i / a * c);
            s = t.slice(0, u - 1) + o
          } else s = t;
          return r.node.destroy(), r = null, s
        }, t.truncateTextMult = function(t, e, i, o) {
          if (void 0 === o && (o = "..."), e) {
            e.string = t, e.updateRenderData(!0);
            var n = e.textLayoutData;
            if (n && n.parsedString && n.parsedString.length > i) {
              t = "";
              for (var r = 0, s = i - 1; r < s; r++) t += n.parsedString[r];
              var a = n.parsedString[i - 1];
              t += a.slice(0, a.length - 1) + o
            }
            return t
          }
        }, t.filterCtrl = function(t, e) {
          return void 0 === e && (e = ""), t.replace(/[\x00-\x1F\x7F\n\r\t\b\0]/g, e).trim()
        }, t.sub = e, t.extractFilename = function(t) {
          var e = t.match(/\/?([^\/]+?)(\.[^\/]+)?$/);
          return e && e[1]
        }, t.fmtRtArr = function(t) {
          return t && t.match(/<[^>]*>|[^<>]+/g) || []
        }, t.addRtBold = function(t) {
          if (!t || "string" != typeof t) return t;
          var e = "",
            i = t.match(/<rt.*?>(.*?)<\/rt>/g);
          if (i) {
            for (var o = /<rt.*?>/g, n = 0; n < i.length; n++) {
              var r = (u = i[n]).match(o);
              r && -1 == r[0].indexOf(" b") && (u = "<rt b" + u.split("<rt")[1], t = t.replace(i[n], u), i[n] = u), t = t.replace(u, "|")
            }
            for (var s = t.split("|"), a = "", c = (n = 0, s.length); n < c; n++) {
              var u;
              a += (u = s[n]) ? "<rt b>" + u + "</rt>" + (i[n] || "") : "" + (i[n] || "")
            }
            e = a
          } else e = "<rt b>" + t + "</rt>";
          return e
        }, t.sortStr = function(t, i) {
          for (var o = t.match(/<[^>]*>|[^<>]+/g), n = 0, r = void 0, s = void 0; n < o.length; n++) 0 != (r = o[n]).indexOf("<") && (s = a.STR.getLength(r), i ? s > i ? (o[n] = e(r, i), i = 0) : i -= s : o[n] = "");
          return o.join("")
        }, t.sortStr2 = function(t, e) {
          void 0 === t && (t = "");
          for (var i = t.match(/<[^>]*>|[^<>]+/g), o = 0, n = void 0, r = void 0; o < i.length; o++) 0 != (n = i[o]).indexOf("<") && (r = n.length, e ? r > e ? (i[o] = n.substring(0, e), e = 0) : e -= r : i[o] = "");
          return i.join("")
        }, t.removeRt = function(t) {
          return void 0 === t && (t = ""), t.replace(/<rt\b[^>]*?>|<\/rt>/g, "")
        }
      }(t.STR || (t.STR = {})), t.checkTdyReportCnt = function() {
        var t = !1;
        return (c.gMgr.usrExtraCtrl.d.tdyReportCnt || 0) >= a.D.getMCfg("c_report").$count && (t = !0), t
      }, t.showTipPop = function(t, e, i) {
        if (void 0 === i && (i = 0), t) {
          var o = {
            tray: "dlg",
            worldPos: (t.getComponent(cc.UITransform) || t.addComponent(cc.UITransform)).convertToWorldSpaceAR(new cc.math.Vec3(0, i, 0)),
            data: e
          };
          c.PPopTip.show(o)
        }
      }
  }((c = u || (u = {})).UT || (c.UT = {})),
  function(t) {
    var e;
    (e = t.ResUT || (t.ResUT = {})).getSpineRes = function(t) {
      return "spine/" + t
    }, e.getSpine3Res = function(t) {
      var e = "spine/" + t + "/";
      return [e + "main.skel", e + "main.png"]
    }, e.getBackgroudSmall = function(e) {
      return e || (e = 23e3), t.tmpParserWithId("R_background_s", e)
    }, e.getFlowerBackgroud = function(e) {
      return e || (e = 23e3), t.tmpParserWithId("R_background_b", e)
    }, e.getFlowerBackgroudLand = function(e) {
      return e || (e = 23e3), t.tmpParserWithId("R_background_l", e)
    }, e.getMidBackgroud = function(e) {
      return e || (e = 23e3), t.tmpParserWithId("R_background_m", e)
    }, e.getShareBg = function(t) {
      return t || (t = 0), "dy/share/img_wx_share_" + t + ".jpg"
    }, e.getFmlTitle = function(t, e) {
      return t ? t + a.STR.fill(e, "00") : ""
    }, e.getFlowerAdvanceSkillIco = function(t) {
      return t ? "dy/floweradv/" + t + ".png" : ""
    }, e.getCardCollectIco = function(t, e) {
      return e ? "dy/act_ip_cardcollect_" + t + "/" + e + ".png" : ""
    }
  }(u || (u = {})),
  function(t) {
    ! function(e) {
      var i = ["PCultivateScene", "PFmlRaceScene"],
        o = {
          checkHotSaleBuy: function(e) {
            var i = e && e.ext && e.ext.id;
            if (!i) return !1;
            var o = t.actMgr.getActByTmpType(4301);
            if (!o) return !1;
            var n = t.actTmpMgr.getMb(o.d.tmpId);
            if (!n) return !1;
            for (var r = n.d.gift || [], s = a.DATE.getTime(a.DATE.date()), c = !1, u = function(e, o) {
                var n = r[e],
                  u = n.showParam || {},
                  h = a.STR.toNumsList(n.items),
                  p = [];
                if (h.forEach((function(t) {
                    p.push(t[0])
                  })), i == u.res || -1 !== p.indexOf(i)) {
                  var l = Number(n.ext[0]);
                  if (s < l) return "break";
                  var d = Number(n.ext[1]);
                  if (s > d) return "break";
                  var f = String(u.openId || "");
                  if (f && !t.sysOpenCtrl.isOpen(f)) return "break";
                  c = !0
                }
              }, h = 0, p = r.length; h < p; h++) {
              if ("break" === u(h)) break
            }
            return c || a.MSG.show(2017), c
          },
          checkActOpen: function(e) {
            var i = e && e.drawId;
            if (!i) return !0;
            var o = e && e.ext && e.ext.flowerId;
            if (!o) return !0;
            var n = a.D.get("c_actDrawIcon", i);
            if (!n) return !1;
            if (!n.termId) return !0;
            for (var r = !1, s = function(e) {
                if (5001 == e.d.tmpType) {
                  var i = e.getPhase(0);
                  if (4 == i || 0 == i) return "continue";
                  var s = t.actTmpMgr.getMb(e.d.tmpId),
                    c = s.d.ext.termId;
                  if (c == n.termId) {
                    for (var u = a.D.get("c_actDrawTerm", c), h = [u.bigPool], p = 0; p < u.drawWgt.length; p++) {
                      var l = u.drawWgt[p];
                      h.push(l[0])
                    }
                    return a.D.each("c_actDrawPool", (function(t) {
                      if (-1 != h.indexOf(t.type)) return t.items[0] == o ? (r = !0, !0) : void 0
                    })), "break"
                  }
                }
              }, c = 0, u = t.actMgr.getMbs(); c < u.length; c++) {
              if ("break" === s(u[c])) break
            }
            return r || a.MSG.show(2176), r
          },
          checkPassOpen: function(e) {
            var i = e && e.ext && e.ext.passTerm;
            if (!i) return !1;
            var o = t.flowerPassMgr,
              n = o.getCurBid() === i && !o.isEnd();
            return n || a.MSG.show(2176), n
          },
          checkNational2025: function(e) {
            var i = t.mainIconVsbMgr.menuVsbFuncMap[1006].isShow();
            return i || a.MSG.show(256), i
          }
        };

      function n(e, i) {
        if (!e) return !0;
        var n = a.D.get("c_jumpCnd", e);
        if (!n) return !1;
        if (! function(t, e) {
            return !t || !o[t] || o[t](e)
          }(n.jumpFunc, i)) return !1;
        var r = n.openId;
        if (r) {
          for (var s = 0, c = r.length; s < c; s++) {
            var u = r[s];
            if (!t.sysOpenCtrl.isOpen(u, !0)) return !1
          }
          if (n.actId) {
            for (var h = null, p = null, l = t.actMgr.getMbs(), d = n.actId, f = 0, g = l; f < g.length; f++) {
              var _ = g[f];
              if (_.d.tmpType == d) {
                var m = _.getPhase(0);
                if (4 !== m) {
                  h = _, p = m;
                  break
                }
              }
            }
            if (!h) return a.MSG.show(256), !1;
            if (0 === p) return a.MSG.show(2017), !1
          }
        }
        return !0
      }

      function r(t, e) {
        var i = a.STR.toObj(t.param || ""),
          o = {};
        for (var n in t.layerName && (o.layer = t.layerName), t.dlgName && (o.dlg = t.dlgName), i) o[n] = i[n];
        if (e)
          for (var n in e) o[n] = e[n];
        return o
      }
      e.jump = function(e, o, s, c) {
        var u = a.D.get("c_jump", e);
        if (u && n(u.jumpCnd, o)) return function(e, o, n, s) {
          var c = r({
              layerName: e.layerName,
              dlgName: e.dlgName,
              param: e.param
            }, o),
            u = e.sceneName;
          if (e.jumpStepParam) {
            var h = o ? a.STR.placeholder(e.jumpStepParam, o) : e.jumpStepParam;
            c.jumpStepParam = h.split("|")
          }
          var p = {
              dlgName: c.dlg
            },
            l = t.uiMgr.curScene.proxy.__className;
          u != l ? "PFmlScene" != u || t.gMgr.fmlMbCtrl.hasFml() ? !u && e.dlgName ? t.uiMgr.show(e.dlgName, {
            data: c,
            cb: function(t, e) {
              !t && n && n.call(s, p)
            }
          }) : "PHomeScene" != u && i.indexOf(l) > -1 ? t.uiStack.push(u, {
            data: c,
            cb: function(t, e) {
              !t && n && n.call(s, p)
            }
          }) : ("PHomeScene" == l ? t.uiStack.push(u, {
            data: c,
            cb: function(t, e) {
              !t && n && n.call(s, p)
            }
          }) : t.uiStack.open(u, {
            data: c,
            cb: function(t, e) {
              !t && n && n.call(s, p)
            }
          }), "PHomeScene" == u && a.emitter.emit("JumpToLayer", c)) : t.uiMgr.show("sys/fml/FmlJoinDlg") : !c.layer && c.dlg ? t.uiMgr.show(e.dlgName, {
            data: c,
            cb: function(t, e) {
              !t && n && n.call(s, p)
            }
          }) : (a.emitter.emit("JumpToLayer", c), n && n.call(s, p))
        }(u, o, s, c), !0
      }, e.judgeJump = n, e.getJumpData = r, e.jumpGetItem = function(e, i, o, n) {
        var r = t.D.c_itemJump(e);
        if (r) {
          var s = !1;
          if (i && i.iid && (s = t.UT.haveItem(i.iid)), !s && i.drawId) {
            var c = i.drawId,
              u = t.D.c_actDrawIcon(c);
            if (u.termId) {
              for (var h = !1, p = 0, l = t.actMgr.getMbs(); p < l.length; p++) {
                var d = l[p];
                if (5001 == d.d.tmpType && t.actTmpMgr.getMb(d.d.tmpId).d.ext.termId == u.termId) {
                  var f = d.getPhase(0);
                  if (4 == f || 0 == f) break;
                  h = !0;
                  break
                }
              }
              if (!h) return void a.MSG.show(2017)
            }
          }
          return r.jumpQuick && t.taskCtrl_main.d.curTaskId >= r.jumpQuick[0] ? t.jumpStepMgr.jumpQuick(r.jumpQuick[1], i, !0, o, n) : function() {
            var e = r.jumpStep;
            if (e) {
              for (var s = [], a = 0, c = e.length; a < c; a++) s.push(i);
              t.jumpStepMgr.jumpSteps(e, s, o, n)
            } else t.JumpUT.jump(r.jumpTo, i, o, n)
          }(), !0
        }
      }
    }(t.JumpUT || (t.JumpUT = {}))
  }(u || (u = {})),
  function(t) {
    var e;
    (e = t.TimeUT || (t.TimeUT = {})).fmtTime01 = function(t, e) {
      var i, o;
      t < 0 && (t = 0), e ? (i = t / 864e5 << 0, o = t % 864e5 / 36e5 << 0) : o = t / 36e5 << 0;
      var n = t % 36e5 / 6e4 << 0,
        r = t % 6e4 / 1e3 << 0,
        s = a.STR.fill(o, "00") + ":" + a.STR.fill(n, "00") + ":" + a.STR.fill(r, "00");
      return (e ? i + a.getLangText("public_day") : "") + s
    }, e.fmtTime02 = function(t) {
      var e = a.DATE.date(t);
      return a.STR.fill(e.getMonth() + 1, "00") + "." + a.STR.fill(e.getDate(), "00") + " " + a.STR.fill(e.getHours(), "00") + ":" + a.STR.fill(e.getMinutes(), "00")
    }, e.fmtTime03 = function(t, e, i, o) {
      void 0 === o && (o = !0);
      var n = a.DATE.date(t);
      if (i) {
        var r = n.getHours(),
          s = n.getMinutes(),
          c = n.getSeconds();
        if (0 == r && 0 == s && 0 == c) {
          var u = a.DATE.getTime(n) - 1e3;
          n = a.DATE.date(u)
        }
      }
      var h = n.getFullYear(),
        p = o ? "00" : "",
        l = a.STR.fill(n.getMonth() + 1, p),
        d = a.STR.fill(n.getDate(), p),
        f = a.STR.fill(n.getHours(), p),
        g = a.STR.fill(n.getMinutes(), p),
        _ = a.STR.fill(n.getSeconds(), p);
      return e ? 1 == e ? h + "-" + l + "-" + d : 2 == e ? l + a.getLangText("public_month") + d + a.getLangText("public_oneday") : 3 == e ? h + "-" + l + "-" + d : 4 == e ? l + a.getLangText("public_month") + d + a.getLangText("public_oneday") + "  " + f + ":" + g + ":" + _ : 5 == e ? l + "/" + d + "  " + f + ":" + g : 6 == e ? h + "-" + l + "-" + d + "  " + f + ":" + g : 7 == e ? f + ":" + g : 8 == e ? l + "." + d : void 0 : h + "-" + l + "-" + d + " " + f + ":" + g + ":" + _
    }, e.fmtTime04 = function(t) {
      var e, i, o;
      if (t < 0 && (t = 0), e = t / 864e5 << 0) o = e + a.getLangText("public_day");
      else {
        i = t % 864e5 / 36e5 << 0;
        var n = t % 36e5 / 6e4 << 0,
          r = t % 6e4 / 1e3 << 0;
        o = a.STR.fill(i, "00") + ":" + a.STR.fill(n, "00") + ":" + a.STR.fill(r, "00")
      }
      return o
    }, e.fmtTime05 = function(t, e) {
      void 0 === e && (e = !0), t < 0 && (t = 0);
      var i = t % 864e5 / 36e5 << 0;
      if (t >= 864e5) return (t / 864e5 << 0) + a.getLangText("public_day") + a.STR.fill(i, "00") + a.getLangText("public_hour");
      var o = t % 36e5 / 6e4 << 0,
        n = a.STR.fill(i, "00") + ":" + a.STR.fill(o, "00"),
        r = t % 6e4 / 1e3 << 0;
      return e ? n += ":" + a.STR.fill(r, "00") : i || o || (n = a.STR.fill(o, "00") + ":" + a.STR.fill(r, "00")), n
    }, e.getTimeDesc = function(t) {
      var e = t % 60 + a.getLangText("public_second");
      return t >= 60 && (e = Math.floor(t / 60) + a.getLangText("public_minute") + e), e
    }, e.getTimeDescBySec = function(t) {
      var e = a.STR;
      return e.fill(Math.floor(t / 60), "00") + ":" + e.fill(t % 60, "00")
    }, e.fmtMaxTimeByHMS = function(t, e, i, o, n) {
      void 0 === o && (o = !0), void 0 === n && (n = !1);
      var r = "",
        s = Math.floor(t / 24);
      if (s > 0) r = s + 1 + a.getLangText("public_day");
      else {
        var c = t % 24;
        if (c > 0) r = c + 1 + a.getLangText("public_hour");
        else if (o) {
          var u = e % 60;
          r = u > 0 ? u + 1 + a.getLangText("public_minute") : n ? i % 60 + a.getLangText("public_second") : 1 + a.getLangText("public_minute")
        } else r = 1 + a.getLangText("public_hour")
      }
      return r
    }, e.fmtMaxTimeByDate = function(e, i, o, n) {
      void 0 === o && (o = !0), void 0 === n && (n = !1);
      var r = a.DATE.minus(e, i, "ms", "floor") / 1e3,
        s = r / 60,
        c = s / 60;
      return t.TimeUT.fmtMaxTimeByHMS(Math.floor(c), Math.floor(s) % 60, Math.floor(r) % 60, o, n)
    }, e.getTimeDescByDate = function(t) {
      var e = a.DATE.minus(a.DATE.date(), t),
        i = e / 864e5 << 0,
        o = e % 864e5 / 36e5 << 0,
        n = e % 36e5 / 6e4 << 0,
        r = e % 6e4 / 1e3 << 0;
      return i > 0 ? a.STR.fmt(a.getLangText("public_beforeDay"), i) : o > 0 ? a.STR.fmt(a.getLangText("public_befoteHour"), o) : n > 0 ? a.STR.fmt(a.getLangText("public_beforeMinute"), n) : a.STR.fmt("%s秒前", Math.max(1, r))
    }, e.fmtTime06 = function(t, e) {
      void 0 === e && (e = !0);
      var i = a.DATE.date(t),
        o = i.getFullYear(),
        n = e ? "00" : "",
        r = a.STR.fill(i.getMonth() + 1, n),
        s = a.STR.fill(i.getDate(), n);
      return o + a.getLangText("public_year") + r + a.getLangText("public_month") + s + a.getLangText("public_oneday")
    }, e.fmtTime07 = function(t, e) {
      void 0 === e && (e = !0);
      var i = e ? "00" : "",
        o = "";
      if (t > 60) {
        var n = a.STR.fill(Math.floor(t / 60), i),
          r = a.STR.fill(t % 60, i);
        o = n + a.getLangText("public_hour") + r + a.getLangText("public_minute")
      } else {
        r = a.STR.fill(t % 60, i);
        var s = a.STR.fill(0, i);
        o = r + a.getLangText("public_minute") + s + a.getLangText("public_second")
      }
      return o
    }, e.fmtTime08 = function(t) {
      t < 0 && (t = 0);
      var e = t % 864e5 / 36e5 << 0;
      if (t >= 864e5) return (t / 864e5 << 0) + a.getLangText("public_day") + a.STR.fill(e, "00") + a.getLangText("public_hour1");
      var i = t % 36e5 / 6e4 << 0,
        o = t % 6e4 / 1e3 << 0;
      return e > 0 ? e + a.getLangText("public_hour1") + (i ? i + a.getLangText("public_minute1") : "") : i + a.getLangText("public_minute1") + (o ? o + a.getLangText("public_second") : "")
    }
  }(u || (u = {})),
  function(t) {
    ! function(e) {
      function i() {
        var t = o(),
          e = t && t.cfg.option;
        return a.OBJ.isEmpty(t) || !(!e || !e.isEnd)
      }

      function o() {
        if (!a.PROJ.guideEnabled) return null;
        var e = t.guideMgr.cmdMap,
          i = Object.keys(e || {});
        return a.OBJ.isEmpty(e) ? null : e[i[i.length - 1]]
      }
      e.isFirstMoveMap = !0, e.hasDlg = function(e) {
        var i = !1;
        return t.popUpMgr.hasLength() && (i = !0), i || (e || (e = []), e = e.concat(["PStoryUI"]), i = t.UT.hasDlg(e)), i
      }, e.isInGuide = function() {
        return !!a.PROJ.guideEnabled && !i()
      }, e.updateGuide = function(e) {
        a.PROJ.guideEnabled && (t.guideMgr.cmdMap = {}, t.guideMgr.initCmd(e), t.usrCtrl.updateGuide(e))
      }, e.forceDoNextGuide = function() {
        if (a.PROJ.guideEnabled) {
          var t = o();
          t && t.doNext()
        }
      }, e.isGuideOnSecFirst = function() {
        if (!a.PROJ.guideEnabled) return !1;
        var t = o(),
          e = t && t.id;
        return "0" == (e && e.split("_")[1])
      }, e.isGuideOnSecEnd = i, e.isGuideOnSec = function(t) {
        if (!a.PROJ.guideEnabled) return !1;
        var e = o(),
          i = e && e.id,
          n = i && i.split("_")[0];
        return t.indexOf(n) > -1
      }, e.isGuideOn = function(t, e) {
        if (!a.PROJ.guideEnabled) return !1;
        var i = o(),
          n = i && i.id;
        return e && console.log("-----------当前引导id", n), t.indexOf(n) > -1
      }, e.getCurGuideSec = function() {
        if (!a.PROJ.guideEnabled) return 0;
        var t = o(),
          e = t && t.id,
          i = e && e.split("_")[0];
        return i ? Number(i) : 0
      }, e.getCurCmd = o, e.showUnTouchDlg = function() {
        t.uiMgr.show("common/UnTouchDlg")
      }, e.closeUnTouchDlg = function() {
        t.UT.closeDlgByName(["PUnTouchDlg"])
      }
    }(t.GuideUT || (t.GuideUT = {}))
  }(u || (u = {})),
  function(t) {
    ! function(e) {
      function i(e) {
        var i = t.msgPushSettingMgr.getEnabledSubscribeTypes() || [],
          o = a.ARR.has(i, e);
        return o || console.warn("GM未配置推送id:" + e + ", GM已配置的推送id列表：" + JSON.stringify(i)), o
      }

      function o(e) {
        var i = t.D.c_msgPush(e),
          o = !0;
        return i && i.mainTask && t.taskCtrl_main && t.taskCtrl_main.d && (o = (t.taskCtrl_main.d.curTaskId || 0) > i.mainTask), o
      }

      function n(e) {
        var i = t.msgPushSettingMgr.isSubscribeOpenByType(e);
        return i || console.warn("玩家主动关闭设置中的推送开关，推送id：" + e), i
      }

      function r() {
        return t.sdk.isEnabled("subscribeMsg")
      }

      function s() {
        return !cc.sys.isNative
      }

      function c(t, e) {
        if (void 0 === e && (e = !0), !s()) return !1;
        if (!r()) return !1;
        if (!o(t)) return !1;
        if (!u(t, e).length) return !1;
        if (e) {
          var i = (l(t)[t] || {}).d;
          if (i || (i = a.DATE.addHours(a.DATE.date(), -1)), a.DATE.isAfter(a.DATE.date(i), a.DATE.date())) return console.warn("SUT：not time"), !1
        }
        return !0
      }

      function u(e, o) {
        void 0 === o && (o = !0);
        var r = [],
          s = t.D.c_msgPush(e);
        if (!s) return [];
        var a = [e];
        s.reservemsgID && (a = s.reservemsgID.concat(a));
        for (var c = 0, u = a.length; c < u; c++) {
          var h = a[c],
            p = t.D.c_msgPush(h);
          p && (!p.sdkPush && t.msgPushSettingMgr.getSubscribeNum(h) ? console.warn("已订阅推送，id: " + h) : (o && !p.sdkPush ? i(h) && n(h) : i(h)) && r.push(h))
        }
        return r
      }

      function h(i, o) {
        if (i && i.length && !e.IN_RUN_SDK) {
          e.IN_RUN_SDK = !0, console.log("---sdk，开始请求sdk订阅, id列表：" + JSON.stringify(i));
          for (var n = [], r = 0, s = i.length; r < s; r++) {
            var a = i[r] + "";
            n.push(a)
          }
          t.UT.sdkRun("subscribeMsg", {
            tmpIds: n
          }, (function(n, r) {
            e.IN_RUN_SDK = !1, console.log("---sdk，请求sdk订阅返回," + JSON.stringify(r));
            var s = !n;
            if (s && (console.log("请求订阅成功增加订阅次数,id列表：" + JSON.stringify(i)), i.length)) {
              for (var a = [], c = 0, u = i.length; c < u; c++) {
                var h = i[c],
                  p = t.D.c_msgPush(h);
                p && !p.sdkPush && a.push(h)
              }
              a.length && (console.log("向后端请求订阅成功增加订阅次数,id列表：" + JSON.stringify(a)), t.msgPushSettingMgr.netAddSubscribeNum(a, null))
            }
            console.log(s ? "SUT：succ" : "SUT：fail"), o && o({
              succ: s
            })
          }))
        }
      }

      function p(t) {
        if (!t) return null;
        var e = t[0] || 0,
          i = t[1] || 0,
          o = a.DATE.addHours(a.DATE.date(), -1);
        switch (e) {
          case 1:
            o = a.DATE.addHours(a.DATE.date(), i);
            break;
          case 2:
            o = a.DATE.addDays(a.DATE.thatDay(a.DATE.date()), i);
            break;
          case 3:
            var n = a.DATE.thatDay(a.DATE.date()),
              r = n.getDay();
            0 == r && (r = 7), o = a.DATE.addDays(n, 7 - (r - 1)), i > 1 && (o = a.DATE.addDays(o, 7 * (i - 1)));
            break;
          case 4:
            o = a.DATE.addMinutes(a.DATE.date(), i)
        }
        return o
      }

      function l(e) {
        return f(e) ? t.gwStorage.get("subfrmGw") || {} : t.gsStorage.get("subfrmGs") || {}
      }

      function d(e, i) {
        if (f(e)) return t.gwStorage.set("subfrmGw", i);
        t.gsStorage.set("subfrmGs", i)
      }

      function f(t) {
        return a.ARR.has([0], t)
      }
      e.IN_RUN_SDK = !1, e.isOpenByGM = i, e.isOpenByCfg = o, e.isOpenByPlayer = n, e.isOpenSubscribeMsg = r, e.isSubscribe = s, e.nodeCanHike = c, e.getNodeOpenType = u, e.hikeSubNode = function(t, e, i) {
        if (void 0 === e && (e = !0), c(t, e)) {
          var o = u(t, e);
          o.length ? h(o, (function(o) {
            if (e) {
              var n, r = a.D.get("c_msgPush", t),
                s = r.cancelTimes || 0,
                c = r.cancelCD || 0,
                u = r.intervalTimes || [],
                h = l(t),
                f = h[t] || {},
                g = f.c || 0;
              o.succ ? (f.c = 0, n = p(u)) : (g++, f.c = g, n = s && g >= s ? a.DATE.addMinutes(a.DATE.date(), c) : p(u)), f.d = a.DATE.getTime(n), h[t] = f, d(t, h), console.log("SUT：nxtDate--", a.DATE.fmt(a.DATE.date(n))), i && i()
            }
          })) : i && i()
        } else i && i()
      }, e.sdkRunHike = h, e.hikeSubByType = function(t) {
        h([t])
      }, e.getDistNxtDate = p, e.getStorgMap = l, e.setStorgMap = d, e.isGwNode = f
    }(t.SubscribeUT || (t.SubscribeUT = {}))
  }(u || (u = {})),
  function(t) {
    function e(e) {
      var i = {
          btnMask: t.NS.PConfirmDlg.BtnType.CONFIRM,
          hideClose: !0,
          msg: e,
          $$autoCloseOutside: !1,
          $$blur: !1
        },
        o = e.param && e.param.tray && e.param.tray + "" || "top";
      t.uiMgr.show("common/dlg/ConfirmDlg_txt", {
        data: i,
        tray: o,
        newIfExists: !0
      })
    }
    a.MSG.setDefaultType(1), a.MSG.register(1, (function(e) {
      var i = {
        content: t.UT.STR.addRtBold(t.tmpParser(e.getDisplayMsg()))
      };
      t.flyTipsMgr.show("common/fly/FlyMsg", {
        data: i,
        tray: "msg"
      })
    })), a.MSG.register(2, (function(e) {
      var i = {
          btnMask: t.NS.PConfirmDlg.BtnType.CONFIRM,
          msg: e
        },
        o = e.param && e.param.tray && e.param.tray + "" || "dlg";
      t.uiMgr.show("common/dlg/ConfirmDlg_txt", {
        data: i,
        tray: o
      })
    })), a.MSG.register(3, (function(e) {
      var i = a.D.get("c_msgCode", e.code);
      if (i.closeNotice && t.timeStorage.getGs(e.code + "msgNoAgainTips")) e.emit(a.MSG.Msg.ON_OK);
      else {
        var o = {
          btnMask: t.NS.PConfirmDlg.BtnType.CONFIRM | t.NS.PConfirmDlg.BtnType.CANCEL,
          msg: e
        };
        i.closeNotice && (o.btnMask |= t.NS.PConfirmDlg.BtnType.NOAGAIN);
        var n = e.param && e.param.tray && e.param.tray + "" || "dlg";
        t.uiMgr.show("common/dlg/ConfirmDlg_txt", {
          data: o,
          tray: n
        })
      }
    })), a.MSG.register(4, (function(e) {
      var i = a.D.get("c_msgCode", e.code);
      if (i.closeNotice && t.timeStorage.getGs(e.code + "msgNoAgainTips")) e.emit(a.MSG.Msg.ON_OK);
      else {
        var o = e.param,
          n = o.itemId,
          r = o.itemCnt,
          s = {
            btnMask: t.NS.PConfirmDlg.BtnType.CONFIRM | t.NS.PConfirmDlg.BtnType.CANCEL,
            msg: e,
            itemId: n,
            itemCnt: r
          };
        i.closeNotice && (s.btnMask |= t.NS.PConfirmDlg.BtnType.NOAGAIN);
        var c = e.param && e.param.tray && e.param.tray + "" || "dlg";
        t.uiMgr.show("common/dlg/ConfirmDlg_itemIco", {
          data: s,
          tray: c
        })
      }
    })), a.MSG.register(5, (function(e) {
      var i = a.D.get("c_msgCode", e.code);
      if (i.closeNotice && t.timeStorage.getGs(e.code + "msgNoAgainTips")) e.emit(a.MSG.Msg.ON_OK);
      else {
        var o = {
          btnMask: t.NS.PConfirmDlg.BtnType.CANCEL | t.NS.PConfirmDlg.BtnType.CONFIRM,
          msg: e,
          txtCancel: t.tmpParserWithId("rchg_goTo"),
          cb: function(e) {
            0 == e && t.JumpUT.jump(1)
          }
        };
        i.closeNotice && (o.btnMask |= t.NS.PConfirmDlg.BtnType.NOAGAIN);
        var n = e.param && e.param.tray && e.param.tray + "" || "dlg";
        t.uiMgr.show("common/dlg/ConfirmDlg_txt", {
          data: o,
          tray: n
        })
      }
    })), a.MSG.register(6, (function(e) {
      var i = a.D.get("c_msgCode", e.code);
      if (i.closeNotice && t.timeStorage.getGs(e.code + "msgNoAgainTips")) e.emit(a.MSG.Msg.ON_OK);
      else {
        var o = {
          btnMask: t.NS.PConfirmDlg.BtnType.CANCEL | t.NS.PConfirmDlg.BtnType.CONFIRM,
          msg: e,
          txtConfirm: t.tmpParserWithId("rchg_goTo"),
          cb: function(e) {
            e && t.JumpUT.jump(1)
          }
        };
        i.closeNotice && (o.btnMask |= t.NS.PConfirmDlg.BtnType.NOAGAIN);
        var n = e.param && e.param.tray && e.param.tray + "" || "dlg";
        t.uiMgr.show("common/dlg/ConfirmDlg_txt", {
          data: o,
          tray: n
        })
      }
    })), a.MSG.register(7, (function(e) {
      var i = a.D.get("c_msgCode", e.code);
      if (i.closeNotice && t.timeStorage.getGs(e.code + "msgNoAgainTips")) e.emit(a.MSG.Msg.ON_OK);
      else {
        var o = {
          btnMask: t.NS.PConfirmDlg.BtnType.CONFIRM | t.NS.PConfirmDlg.BtnType.CANCEL,
          msg: e,
          cd: i.cd
        };
        i.closeNotice && (o.btnMask |= t.NS.PConfirmDlg.BtnType.NOAGAIN);
        var n = e.param && e.param.tray && e.param.tray + "" || "dlg";
        t.uiMgr.show("common/dlg/ConfirmDlg_cd", {
          data: o,
          tray: n
        })
      }
    })), a.MSG.register(8, (function(e) {
      var i = a.D.get("c_msgCode", e.code);
      if (i.closeNotice && t.timeStorage.getGs(e.code + "msgNoAgainTips")) e.emit(a.MSG.Msg.ON_OK);
      else {
        var o = {
          btnMask: t.NS.PConfirmDlg.BtnType.CONFIRM | t.NS.PConfirmDlg.BtnType.CANCEL,
          msg: e
        };
        i.closeNotice && (o.btnMask |= t.NS.PConfirmDlg.BtnType.NOAGAIN);
        var n = e.param && e.param.tray && e.param.tray + "" || "dlg";
        t.uiMgr.show("common/dlg/ConfirmDlg_items", {
          data: o,
          tray: n
        })
      }
    })), a.MSG.registerByCode(105, (function(t) {
      var e, i = t.param,
        o = i.expiredTime || 0,
        n = String(i.reason || ""),
        r = a.DATE.fmtLocal(a.DATE.date(o), "YYYY-MM-DD HH:MM:SS");
      e = n.indexOf("reputation") > -1 ? 3800 : 3801, a.MSG.show(e, {
        time: r
      })
    })), a.emitter.on("initGMgr", (function(t) {
      var i = t.loginMgr.cnnMgr;
      i.onMsgDlg_90000((function(t) {
        return e(t)
      })), i.onMsgDlg_90001((function(t) {
        return e(t)
      })), i.onMsgDlg_90002((function(t) {
        return e(t)
      })), i.onMsgDlg_90003((function(t) {
        return e(t)
      })), i.onMsgDlg_90004((function(t) {
        return e(t)
      })), i.onMsgDlg_90005((function(t) {
        return e(t)
      })), i.onMsgDlg_91000((function(t) {
        return e(t)
      })), i.onMsgDlg_91002((function(t) {
        return e(t)
      })), i.onMsgDlg_92000((function(t) {
        return e(t)
      })), i.onMsgDlg_90040((function(t) {
        return e(t)
      })), i.onMsgDlg_90041((function(t) {
        return e(t)
      })), i.onMsgDlg_90042((function(t) {
        return e(t)
      }))
    }))
  }(u || (u = {})),
  function(t) {
    var e = function() {
      function t() {
        this._pausedMap = {}
      }
      return t.prototype.isPaused = function(t) {
        var e = this._pausedMap[t];
        return e && Object.keys(e).length > 0
      }, t.prototype.setPaused = function(t, e, i) {
        this._pausedMap[t] || (this._pausedMap[t] = {}), i ? this._pausedMap[t][e] = !0 : delete this._pausedMap[t][e], a.emitter.emit("FuncPauseMgr_onUpdate", t, this.isPaused(t))
      }, t.prototype.clearPaused = function(t) {
        this._pausedMap[t] = {}, a.emitter.emit("FuncPauseMgr_onUpdate", t, this.isPaused(t))
      }, t.prototype.clearAllPaused = function() {
        for (var t in this._pausedMap) this.clearPaused(t)
      }, t
    }();
    t.FuncPauseMgr = e, i(e.prototype, "G.FuncPauseMgr"), t.funcPauseMgr = new e
  }(u || (u = {})),
  function(t) {
    var e = function() {
      function e(t, e) {
        this._timer = 0, this._showQueue = [], this._map = {}, this._showTypesMap = {}, this._pausedMap = {}, this._reUseNodeMap = {}, this._reUseCloseTimer = 0, this._reUseCloseCountTime = 1, this._startPos = t, this._endPos = e, cc.game.on(cc.Game.EVENT_HIDE, this._onGameHide, this), cc.game.on(cc.Game.EVENT_SHOW, this._onGameResume, this)
      }
      return e.prototype.register = function(t, e) {
        this._map[t] = e
      }, e.prototype.setShowTypes = function() {
        for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
        this.setShowTypesByKey.apply(this, __spreadArrays(["__default__"], t))
      }, e.prototype.setShowTypesByKey = function(t) {
        for (var e = [], i = 1; i < arguments.length; i++) e[i - 1] = arguments[i];
        e && e.indexOf(0) >= 0 ? delete this._showTypesMap[t] : this._showTypesMap[t] = e || []
      }, e.prototype.setPaused = function(t, e) {
        e ? (this._pausedMap[t] = !0, this.pause()) : (delete this._pausedMap[t], Object.keys(this._pausedMap).length || this.resume())
      }, e.prototype.pause = function() {
        this._paused = !0
      }, e.prototype.resume = function() {
        if (this._paused && (this._paused = !1, this._showQueue.length)) {
          var t = this._showQueue[0],
            e = t.uiPath,
            i = t.opt,
            o = t.delayClose;
          this.show(e, i, !1, !1, o)
        }
      }, e.prototype.show = function(t, e, i, o, n) {
        void 0 === i && (i = !1), void 0 === o && (o = !1), void 0 === n && (n = 0);
        var r = this._map[t];
        if (this._symmetry = o, r) {
          for (var s in this._showTypesMap)
            if (-1 == this._showTypesMap[s].indexOf(r)) return;
          0 != this._showQueue.length || this._paused || this._show(t, e, i, n), this._showQueue.push({
            uiPath: t,
            opt: e,
            reUse: i,
            delayClose: n
          }), this._timer || (this._timer = a.setInterval(this._onTimer, this, i ? 200 : 400))
        } else console.error(t, "未注册漂浮提示类型")
      }, e.prototype._onGameHide = function() {
        this.pause(), this._delayResume && (a.clearTimeout(this._delayResume), this._delayResume = null), this._reUseTw && this._reUseTw.stop()
      }, e.prototype._onGameResume = function() {
        var t = this;
        t._reUseTw && t._reUseTw.start(), t._delayResume && (a.clearTimeout(t._delayResume), t._delayResume = null), t._delayResume = a.setTimeout((function() {
          t.resume()
        }), t, 1e3)
      }, e.prototype._onTimer = function() {
        if (!this._paused) {
          if (this._showQueue.shift(), 0 == this._showQueue.length) return a.clearInterval(this._timer), void(this._timer = 0);
          var t = this._showQueue[0],
            e = t.uiPath,
            i = t.opt,
            o = t.reUse,
            n = t.delayClose;
          this._show(e, i, o, n)
        }
      }, e.prototype._onCloseReUseTimer = function(t, e) {
        var i = this;
        if (i._reUseCloseCountTime -= .6, i._reUseCloseCountTime <= 0) {
          a.clearInterval(i._reUseCloseTimer), i._reUseCloseTimer = 0;
          var o = i._reUseNodeMap[t];
          if (o) {
            var n = o.getComponent("cc.UIOpacity");
            cc.Tween.stopAllByTarget(n), cc.Tween.stopAllByTarget(o.position), i._reUseTw = cc.tween(n).delay(e || 0).to(.3, {
              opacity: 0
            }, {
              easing: cc.easing.linear
            }).call((function() {
              if (i._reUseCloseCountTime <= 0) {
                var e = o.getComponent(a.CC.Wgt);
                e && e.close(), delete i._reUseNodeMap[t]
              }
            })).start()
          }
        }
      }, e.prototype._show = function(e, i, o, n) {
        var r = i.cb,
          s = this;
        if (i.cb = function(t, i) {
            t || (o && !s._reUseNodeMap[e] ? (s._reUseNodeMap[e] = i.node, s._flyOne(i.node, i.uiId, o, n)) : s._flyOne(i.node, i.uiId, !1, n)), r && r(t, i)
          }, i.newIfExists = !0, i.jhDisabled = !0, o) {
          s._reUseCloseCountTime = 1.5;
          var c = s._reUseNodeMap[e];
          c ? (c.getComponent(a.CC.Wgt).close(), delete s._reUseNodeMap[e], s._reUseTw && s._reUseTw.stop(), t.uiMgr.show(e, i)) : t.uiMgr.show(e, i), s._reUseCloseTimer || (s._reUseCloseTimer = a.setInterval((function() {
            return s._onCloseReUseTimer(e, n)
          }), s, 600))
        } else t.uiMgr.show(e, i)
      }, e.prototype._flyOne = function(t, e, i, o) {
        var n = t.getComponent("cc.UIOpacity") || t.addComponent("cc.UIOpacity");
        this._symmetry ? t.setPosition(this._startPos.x, 2 * this._endPos.y - this._startPos.y) : t.setPosition(this._startPos.x, this._startPos.y);
        var r = {
          x: t.position.x,
          y: t.position.y
        };
        cc.tween(r).to(1.5, {
          x: this._endPos.x,
          y: this._endPos.y
        }, {
          easing: cc.easing.cubicOut,
          onUpdate: function() {
            t.isValid && t.setPosition(r.x, r.y)
          }
        }).delay(1.1 + o).call((function() {
          if (!i) {
            cc.Tween.stopAllByTarget(t.position), cc.Tween.stopAllByTarget(n);
            var e = t.getComponent(a.CC.Wgt);
            e && e.close()
          }
        })).start(), n.opacity = 0;
        var s = cc.tween(n).to(.6, {
          opacity: 255
        }, {
          easing: cc.easing.linear
        });
        i || (s = s.delay(.5 + o).to(.4, {
          opacity: 0
        }, {
          easing: cc.easing.linear
        })), s.start()
      }, e
    }();
    t.FlyTipsMgr = e, i(e.prototype, "G.FlyTipsMgr"), t.flyTipsMgr = new e({
      x: 0,
      y: 250
    }, {
      x: 0,
      y: 350
    }), t.midFlyTipsMgr = new e({
      x: 0,
      y: 0
    }, {
      x: 0,
      y: 100
    });
    var n = function(t) {
      function e(e, i) {
        return t.call(this, e, i) || this
      }
      return o(e, t), e.prototype._flyOne = function(t, e, i, o) {
        t.setPosition(this._startPos.x, this._startPos.y), t.setScale(0, 1, 1), cc.tween(t).to(.4, {
          scale: cc.math.v3(1, 1, 1)
        }).delay(1.1 + o).call((function() {
          if (!i) {
            cc.Tween.stopAllByTarget(t);
            var e = t.getComponent(a.CC.Wgt);
            e && e.close()
          }
        })).start()
      }, e
    }(e);
    t.SkillTipsMgr = n, i(n.prototype, "G.SkillTipsMgr"), t.skillTipsMgr = new n({
      x: 0,
      y: 450
    }, {
      x: 0,
      y: 450
    }), t.flyTipsMgr.register("common/fly/FlyMsg", 1), t.flyTipsMgr.register("common/fly/FlyCharmMsg", 3), t.flyTipsMgr.register("common/fly/FlyProsperityMsg", 5), t.skillTipsMgr.register("common/fly/FlyFashionSkillMsg", 4)
  }(u || (u = {})),
  function(t) {
    var e, o = function() {
      function i() {
        this._cbList = [], this._dyAudioSourceMap = {}
      }
      return Object.defineProperty(i.prototype, "curBgm", {
        get: function() {
          return this._bgMusic
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "curBgSoundId", {
        get: function() {
          return this._bgSoundId
        },
        enumerable: !1,
        configurable: !0
      }), i.prototype.init = function() {
        if (!a.EDITOR) {
          var t = new cc.Node;
          t.addComponent(cc.UITransform), t.name = "__audioMgr__", cc.director.getScene().addChild(t), this._audioSource = t.addComponent("cc.AudioSource"), this._sloganAudioSource = t.addComponent("cc.AudioSource"), this._sloganAudioSource.loop = !1, this._singleEffectAudioSource = t.addComponent("cc.AudioSource"), this._singleEffectAudioSource.loop = !1, this._bgAudioSource = t.addComponent("cc.AudioSource"), this._bgAudioSource.loop = !0, this._bgEnvAudioSource = t.addComponent("cc.AudioSource"), this._bgEnvAudioSource.loop = !0, this._isOpenAudio = this.getOpenAudio(), this._isOpenEffect = this.getOpenEffect(), this._audioMgr = t, t.on("ended", this._onAudioEnded, this)
        }
      }, i.prototype.getSoundUrl = function(t) {
        var e = a.D.get("c_sound", t),
          i = e && e.music;
        return i && "dy/audio/" + i + ".mp3"
      }, i.prototype.playAudio = function(i, o, n, r) {
        var s = this.getSoundUrl(o);
        if (s) {
          n || (n = a.D.get("c_sound", o).volume || 1);
          var c, u = r && r.cb,
            h = r && r.ctx,
            p = r && r.fade,
            l = r && r.clearOld,
            d = r && r.moduleName;
          switch (i) {
            case e.bg:
              c = this._bgAudioSource, this._bgMusicVolume = n, this._bgSoundId = o, this._playBg(s, n, p);
              break;
            case e.bgEnv:
              c = this._bgEnvAudioSource, this._playBgEnv(s, n);
              break;
            case e.effect:
              c = this._audioSource, this._playOneShot(s, n, l, d);
              break;
            case e.slogan:
              c = this._sloganAudioSource, this._playSlogan(s, n, d);
              break;
            case e.singleEffect:
              c = this._singleEffectAudioSource, this._playSingleEffect(s, n, d)
          }
          if (u) {
            var f = t.UT.STR.extractFilename(s),
              g = this._cbList.findIndex((function(t) {
                return u.audioSource == c && t.name == f
              }));
            g >= 0 ? (this._cbList[g].cb = u, this._cbList[g].ctx = h) : this._cbList.push({
              audioSource: c,
              name: f,
              cb: u,
              ctx: h
            })
          }
        } else console.error("音效id: " + o + "，未配置")
      }, i.prototype.playEffectInst = function(t, e, i, o) {
        var n = this.getSoundUrl(t);
        if (n) {
          if (this._isOpenEffect) {
            if (!e) {
              var r = a.D.get("c_sound", t);
              e = r.volume || 1
            }
            var s = this._audioMgr.addComponent("cc.AudioSource");
            s.loop = i, this._dyAudioSourceMap[t] = s, this._loadClip(n, o, (function(t) {
              s.isValid && t && (s.clip = t, s.volume = e, s.play())
            }))
          }
        } else console.error("音效id: " + t + "，未配置")
      }, i.prototype.stopEffectInst = function(t) {
        var e = this._dyAudioSourceMap[t];
        e && (e.destroy(), this._stopAudio(e), delete this._dyAudioSourceMap[t])
      }, i.prototype._stopAudio = function(t) {
        if (t && t.clip) {
          var e = this._cbList.findIndex((function(e) {
            return e.audioSource == t && e.name == t.clip.name
          }));
          e >= 0 && this._cbList.splice(e, 1), t.stop()
        }
      }, i.prototype._playSingleEffect = function(t, e, i) {
        void 0 === e && (e = 1);
        var o = this;
        if (o._isOpenEffect) {
          var n = o._singleEffectAudioSource;
          o._stopAudio(n), t instanceof cc.AudioClip ? (n.clip = t, n.play(), n.volume = e) : o._loadClip(t, i, (function(t) {
            o._stopAudio(n), n.clip = t, n.play(), n.volume = e
          }))
        }
      }, i.prototype._playSlogan = function(t, e, i) {
        void 0 === e && (e = 1);
        var o = this,
          n = o._sloganAudioSource;
        !o._isOpenEffect || o._slogan == t && n && n.playing || (o._slogan = t, o._stopAudio(n), t instanceof cc.AudioClip ? (n.clip = t, n.play(), n.volume = e) : o._loadClip(t, i, (function(i) {
          o._slogan == t && (o._stopAudio(n), n.clip = i, n.play(), n.volume = e)
        })))
      }, i.prototype._onAudioEnded = function(t) {
        var e = this._cbList.findIndex((function(e) {
          return e.audioSource == t && e.name == t.clip.name
        }));
        if (e >= 0) {
          var i = this._cbList[e],
            o = i.cb,
            n = i.ctx;
          this._cbList.splice(e, 1), o && o.call(n)
        }
      }, i.prototype._playOneShot = function(t, e, i, o) {
        void 0 === e && (e = 1);
        var n = this._audioSource;
        this._isOpenEffect && (i && this._shot == t && n && n.playing && n.stop(), this._shot = t, t instanceof cc.AudioClip ? n.playOneShot(t, e) : this._loadClip(t, o, (function(t) {
          n.isValid && t && n.playOneShot(t, e)
        })))
      }, i.prototype._playBg = function(e, i, o) {
        void 0 === i && (i = .3), void 0 === o && (o = !1);
        var n = this,
          r = n._bgAudioSource;
        if (n._bgMusic == e && r) {
          if (r.playing) return void(r.volume = i);
          if (t.UT.isZfb()) return r.play(), void(r.volume = i)
        }
        n._bgMusic = e, n._isOpenAudio && (o ? n._loadClip(e, null, (function(t) {
          n._bgMusic == e && (n._clearBgmTween(), n._bgmTween = cc.tween(r).to(.5, {
            volume: 0
          }).call((function() {
            n._stopAudio(r), n._clearBgmTween(), r.clip = t, r.play(), n._bgmTween = cc.tween(r).to(.5, {
              volume: i
            }).start()
          })).start())
        })) : (n._clearBgmTween(), n._stopAudio(r), n._loadClip(e, null, (function(t) {
          n._bgMusic == e && (n._stopAudio(r), r.clip = t, r.play(), r.volume = i)
        }))))
      }, i.prototype._clearBgmTween = function() {
        this._bgmTween && (this._bgmTween.stop(), this._bgmTween = null)
      }, i.prototype._playBgEnv = function(t, e) {
        void 0 === e && (e = .2);
        var i = this,
          o = i._bgEnvAudioSource;
        i._bgEnvMusic == t && o && o.playing || (i._bgEnvMusic = t, i._isOpenAudio && (i._stopAudio(o), i._loadClip(t, null, (function(n) {
          i._bgEnvMusic == t && (i._stopAudio(o), o.clip = n, o.play(), o.volume = e)
        }))))
      }, i.prototype._loadClip = function(t, e, i) {
        t && (e ? a.R.loadTo(e, t, (function() {
          var e = a.R.get(t);
          i(e)
        })) : a.R.load(t, (function() {
          var e = a.R.get(t);
          i(e)
        })))
      }, i.prototype._preLoad = function(t) {
        for (var e = 0, i = t; e < i.length; e++) {
          var o = i[e];
          cc.resources.preload(o, cc.AudioClip)
        }
      }, i.prototype.audioStop = function(t, i) {
        void 0 === i && (i = !1);
        var o = this;
        switch (t) {
          case e.bg:
            var n = o._bgAudioSource;
            o._clearBgmTween(), o._bgMusic = null, i ? o._bgmTween = cc.tween(n).to(.5, {
              volume: 0
            }).call((function() {
              o._clearBgmTween(), o._stopAudio(n)
            })).start() : o._stopAudio(n);
            break;
          case e.effect:
            o._stopAudio(o._audioSource);
            break;
          case e.singleEffect:
            o._stopAudio(o._singleEffectAudioSource);
            break;
          case e.slogan:
            o._slogan = null, o._stopAudio(o._sloganAudioSource);
            break;
          case e.bgEnv:
            o._bgEnvMusic = null, o._stopAudio(o._bgEnvAudioSource)
        }
      }, i.prototype.stopAll = function() {}, i.prototype.audioPause = function(t) {
        switch (t) {
          case e.effect:
            this._audioSource.pause();
            break;
          case e.singleEffect:
            this._stopAudio(this._singleEffectAudioSource);
            break;
          case e.slogan:
            this._sloganAudioSource.pause();
            break;
          case e.bgEnv:
            this._bgEnvAudioSource.pause()
        }
      }, i.prototype.getAudioSource = function(t) {
        switch (t) {
          case e.bg:
            return this._bgAudioSource;
          case e.effect:
            return this._audioSource;
          case e.singleEffect:
            return this._singleEffectAudioSource;
          case e.slogan:
            return this._sloganAudioSource;
          case e.bgEnv:
            return this._bgEnvAudioSource
        }
        return null
      }, i.prototype.getOpenAudio = function() {
        return this._isOpenAudio = t.gwStorage.get("aduioMusic"), null == this._isOpenAudio ? (this.setOpenAudio(!0), !0) : this._isOpenAudio
      }, i.prototype.getOpenEffect = function() {
        return this._isOpenEffect = t.gwStorage.get("aduioEffect"), null == this._isOpenEffect && this.setOpenEffect(!0), this._isOpenEffect
      }, i.prototype.setOpenAudio = function(e) {
        t.gwStorage.set("aduioMusic", e), this._isOpenAudio = e, 0 == e ? this._bgAudioSource.pause() : this._playBg(this._bgMusic, this._bgMusicVolume)
      }, i.prototype.setOpenEffect = function(e) {
        t.gwStorage.set("aduioEffect", e), this._isOpenEffect = e
      }, i
    }();
    t.AudioMgr = o, i(o.prototype, "G.AudioMgr"),
      function(t) {
        t[t.bg = 0] = "bg", t[t.bgEnv = 1] = "bgEnv", t[t.effect = 2] = "effect", t[t.slogan = 3] = "slogan", t[t.singleEffect = 4] = "singleEffect"
      }(e = t.AUDIO_TYPE || (t.AUDIO_TYPE = {})), t.audioMgr = new o
  }(u || (u = {})),
  function(t) {
    var e = function(e) {
      function i() {
        var i = e.call(this) || this,
          o = i;
        return o._registerMap = {}, o._tempDataArr = [], o._tempSceneData = {}, o._tempOnlyNoneDlgData = [], o._autoPopUp = !0, o._insertQueueMap = {}, o._insertQueueMap.ItemGetDlg = ["SignDailyDlg", "SignSevenDlg", "FirstRchgDlg", "ActHotSalePopDlg", "ActIPCardSupplyDlg", "ActIPGiftDlg"], t.uiMgr.on("ON_CHG", o._onModuleChg, o), a.emitter.on("DlgClose", o._onDlgClose, o), i
      }
      return o(i, e), Object.defineProperty(i.prototype, "isShowing", {
        get: function() {
          return !!this._showData
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "showData", {
        get: function() {
          return this._showData
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "ignoreLater", {
        set: function(t) {
          this._ignoreLater = t
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "autoPopUp", {
        set: function(t) {
          this._autoPopUp = t, t && !this.isShowing && this._checkShowNextDlg()
        },
        enumerable: !1,
        configurable: !0
      }), i.prototype.registerDlg = function(t) {
        this._registerMap[t.type] = t
      }, i.prototype.pushDlg = function(t) {
        if (!this._ignoreLater) {
          var e = this._registerMap[t.type];
          if (e) {
            if (!e.singleMode || !this.checkInQueue(t.type, e.showScene)) {
              var i = a.OBJ.merge(a.OBJ.clone2(e), t),
                o = this._tempDataArr;
              if (o.push(i), this._queueLength = o.length, o.length > 1 && a.ARR.sort(o, "order:asc"), this.isShowing) {
                var n = this._insertQueueMap[i.type];
                if (n && n.indexOf(this._showData.type) > -1) {
                  var r = o.indexOf(i); - 1 != r && o.splice(r, 1), this._showDlgImmediately(i)
                }
              } else this._checkShowNextDlg()
            }
          } else console.log("请先注册" + t.type + "类型的弹窗！")
        }
      }, i.prototype._checkShowNextDlg = function() {
        if (this._autoPopUp) {
          var e = this._tempDataArr.shift();
          if (e) {
            var i = t.uiMgr.curModule,
              o = i && i.name;
            if (!o) return;
            var n = e.showScene;
            if (n && n != o) {
              var r = this._tempSceneData,
                s = r[n];
              s || (s = [], r[n] = s), s.push(e), this._checkShowNextDlg()
            } else e.showOnlyNoneDlg && t.UT.hasDlg([]) ? (this._tempOnlyNoneDlgData.push(e), this._checkShowNextDlg()) : (this._showData = e, this._showDlg(e))
          } else a.emitter.emit("PopUpDlg_End"), a.emitter.emit("refreshGuide")
        }
      }, i.prototype._showDlg = function(e) {
        var i = this;
        if ("EvaluateDlg" != e.type && "RecommendDlg" != e.type) {
          var o, n = e.prefabPath;
          o = n ? "/" == n.charAt(n.length - 1) ? e.prefabPath + e.type : e.prefabPath + "/" + e.type : "common/dlg/" + e.type, t.uiMgr.show(o, {
            data: e.dlgData,
            tray: "dlg",
            cb: function(t, e) {
              i._queueLength = i._tempDataArr.length, e && e.uiId && i._showData && (i._showData.uiId = e.uiId)
            },
            onClose: function() {
              i._showData = null, i._checkShowNextDlg()
            }
          }), !i.isShowing && a.emitter.emit("PopUpDlg_Start")
        } else switch (i._queueLength = i._tempDataArr.length, i._showData = null, e.type) {
          case "EvaluateDlg":
            t.UT.showEvaluate();
            break;
          case "RecommendDlg":
            t.UT.showRecommend()
        }
      }, i.prototype._showDlgImmediately = function(e) {
        var i, o = e.prefabPath;
        i = o ? "/" == o.charAt(o.length - 1) ? e.prefabPath + e.type : e.prefabPath + "/" + e.type : "common/dlg/" + e.type, t.uiMgr.show(i, {
          data: e.dlgData
        })
      }, i.prototype._onModuleChg = function(e) {
        var i = this,
          o = t.uiMgr.curModule && t.uiMgr.curModule.name;
        o && e == o && a.setTimeout((function() {
          if (t.uiMgr.curModule && t.uiMgr.curModule.name == o) {
            var e = i._tempSceneData[o];
            e && e.length && (i._tempDataArr = e.concat(i._tempDataArr), a.ARR.sort(i._tempDataArr, "order:asc"), i._queueLength = i._tempDataArr.length, e.length = 0, i.isShowing || i._checkShowNextDlg())
          }
        }), 500)
      }, i.prototype._onDlgClose = function(e) {
        var i = this._tempOnlyNoneDlgData;
        i.length && !t.UT.hasDlg([]) && (this._tempDataArr = i.concat(this._tempDataArr), a.ARR.sort(this._tempDataArr, "order:asc"), this._queueLength = this._tempDataArr.length, i.length = 0, this.isShowing || this._checkShowNextDlg())
      }, i.prototype.hasLength = function() {
        return this._queueLength > 0
      }, i.prototype.checkInQueue = function(t, e) {
        for (var i = !1, o = 0, n = this._tempDataArr; o < n.length; o++)
          if (n[o].type == t) {
            i = !0;
            break
          } if (!i && e && this._tempSceneData[e])
          for (var r = 0, s = this._tempSceneData[e]; r < s.length; r++)
            if (s[r].type == t) {
              i = !0;
              break
            } return i
      }, i.prototype.rmInQueue = function(t) {
        var e = !1;
        if (this._tempDataArr && this._tempDataArr.length)
          for (var i = this._tempDataArr.length - 1; i >= 0; i--) this._tempDataArr[i].type == t && (e = !0, this._tempDataArr.splice(i, 1));
        if (this._tempSceneData)
          for (var o in this._tempSceneData) {
            var n = this._tempSceneData[o];
            if (n && n.length)
              for (i = n.length - 1; i >= 0; i--) n[i].type == t && (e = !0, n.splice(i, 1))
          }
        return e
      }, i
    }(a.Emitter);
    t.PopUpMgr = e, i(e.prototype, "G.PopUpMgr"), t.popUpMgr = new e
  }(u || (u = {})),
  function(t) {
    var e = function() {
      function t() {
        this._resMap = {}, this._maxCount = 3
      }
      return t.prototype.addRef = function(t, e) {
        var i = this._getRefInfo(t, e);
        i.refCount++, i.refCount = Math.min(i.refCount, this._maxCount)
      }, t.prototype.descRefOne = function(t, e) {
        var i = this._getRefInfo(t, e);
        i.refCount--, i.refCount = Math.max(i.refCount, 0)
      }, t.prototype.descRefAll = function(t) {
        for (var e in this._resMap) {
          var i = this._resMap[e][t];
          i && (i.refCount--, i.refCount = Math.max(i.refCount, 0))
        }
      }, t.prototype.clearRef = function(t) {
        for (var e in this._resMap) {
          var i = this._resMap[e];
          for (var o in i) o == t && delete i[o]
        }
      }, t.prototype.checkRelease = function() {
        var t = [];
        for (var e in this._resMap) {
          var i = this._resMap[e];
          for (var o in i) i[o].refCount <= 0 && delete this._resMap[e][o];
          0 === Object.keys(i).length && (t.push(e), delete this._resMap[e])
        }
        t.length && a.R.unload("SpineFashion", t)
      }, t.prototype._getRefInfo = function(t, e) {
        if (this._resMap[e] || (this._resMap[e] = {}), this._resMap[e] && this._resMap[e][t]) return this._resMap[e][t];
        var i = {
          refCount: 3
        };
        return this._resMap[e][t] = i, i
      }, t
    }();
    t.FashionResMgr = e, i(e.prototype, "G.FashionResMgr"), t.fashionResMgr = new e
  }(u || (u = {})),
  function(t) {
    var e = function() {
      function e() {
        this._cmdList = [], this._ignoreWgtList = {
          PJuHua: !0,
          PSoftGuide: !0,
          PFlyMsg: !0
        }, a.emitter.on("ON_WGT_IN_VIEW", this._onWgtIn, this), a.emitter.on("ON_WGT_OUT_VIEW", this._onWgtOut, this), a.emitter.on("ON_CC_UPDATE", this._onUpdate, this), a.emitter.on("FuncPauseMgr_onUpdate", this._onPausedUpdate, this)
      }
      return Object.defineProperty(e.prototype, "curCmd", {
        get: function() {
          return this._curCmd
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(e.prototype, "cmdMap", {
        get: function() {
          for (var t = {}, e = 0, i = this._cmdList; e < i.length; e++) {
            var o = i[e];
            t[o.key || o.cfg.id] = o
          }
          return t
        },
        enumerable: !1,
        configurable: !0
      }), e.prototype.setPaused = function(e, i) {
        t.funcPauseMgr.setPaused("SoftGuide", e, i)
      }, e.prototype.clearPaused = function() {
        t.funcPauseMgr.clearPaused("SoftGuide")
      }, e.prototype.has = function(t) {
        var e = this._cmdList.findIndex((function(e) {
          return e.key == t
        }));
        return e < 0 && (e = this._cmdList.findIndex((function(e) {
          return e.cfg.id == t
        }))), e >= 0
      }, e.prototype.add = function(t, e, i) {
        var o = a.D.get("c_guide_soft", t);
        o ? this._cmdList.findIndex((function(i) {
          return e ? i.key == e : i.cfg.id == t
        })) >= 0 || (this._cmdList.push({
          cfg: o,
          key: e,
          param: i
        }), this._needUpdate = !0) : console.error("引导配置不存在", t)
      }, e.prototype.addOnNode = function(t, e, i) {
        var o = a.D.get("c_guide_soft", t);
        o ? this._cmdList.findIndex((function(i) {
          return e ? i.key == e : i.cfg.id == t
        })) >= 0 || (this._cmdList.push({
          cfg: o,
          key: e,
          node: i
        }), this._needUpdate = !0) : console.error("引导配置不存在", t)
      }, e.prototype.rm = function(t) {
        var e = this._cmdList.findIndex((function(e) {
          return e.key == t
        }));
        if (e < 0 && (e = this._cmdList.findIndex((function(e) {
            return !e.key && e.cfg.id == t
          }))), e >= 0) {
          var i = this._cmdList.splice(e, 1);
          this._curCmd == i[0] && (this._curCmd = null), this._needUpdate = !0
        }
      }, e.prototype.rmPrefix = function(t) {
        for (var e, i = this._cmdList.length - 1; i >= 0; i--)(e = this._cmdList[i].key) && e.startsWith(t) && this._cmdList.splice(i, 1);
        this._needUpdate = !0
      }, e.prototype.rmAll = function() {
        this._cmdList.length && (this._cmdList.length = 0, this._curCmd = null, this._needUpdate = !0)
      }, e.prototype._onWgtIn = function(t) {
        var e = t.proxy.__className;
        this._ignoreWgtList[e] || (this._needUpdate = !0)
      }, e.prototype._onWgtOut = function(t) {
        var e = t.proxy.__className;
        this._ignoreWgtList[e] || (this._needUpdate = !0)
      }, e.prototype._onUpdate = function(t) {
        (this._needUpdate || this._cmdList.find((function(t) {
          return t.cfg.fastUpd
        }))) && (this._update(), this._needUpdate = !1)
      }, e.prototype._onPausedUpdate = function(t, e) {
        "SoftGuide" == t && (this._needUpdate = !0)
      }, e.prototype._update = function() {
        var e, i, o, n, r, s;
        if (!t.funcPauseMgr.isPaused("SoftGuide") && !t.guideMgr.hasCmdExecing())
          for (var c = 0, u = this._cmdList; c < u.length; c++) {
            var h = u[c];
            if (i = a.CC.Wgt.getInView(h.cfg.layer)) {
              if ("dlg" == i.tray.trayName) {
                var p = i.tray.node.children;
                if (p[p.length - 1] != i.node) continue
              } else if (!a.CC.Wgt.isActiveInView(i)) continue;
              if (!(s = h.node)) {
                if (!(o = h.cfg.node) || !o.length) {
                  console.error("引导未配置node", h.cfg.id);
                  continue
                }
                h.param && (o = a.STR.placeholder(o, h.param)), n = (e = o.split(":"))[0], r = e[1];
                var l = a.GUIDE.nodeHandler._map[n];
                l ? "string" == typeof(s = l.func(r && r.split(","), {
                  cfg: {
                    layer: h.cfg.layer,
                    option: h.param
                  }
                })) && (s = t.guideMgr.getChildOfLayer(i, s)) : s = t.guideMgr.getChildOfLayer(i, o)
              }
              if (this._isNodeVisible(s)) {
                if (this._curCmd == h) return;
                this._curCmd = h;
                break
              }
            }
          }
        if (this._isNodeVisible(s)) {
          var d = {
            cmd: this._curCmd,
            node: s
          };
          t.uiMgr.show("wgts/comm/guide/SoftGuide", {
            data: d,
            tray: "guide"
          })
        } else t.uiMgr.curScene && t.uiMgr.close("wgts/comm/guide/SoftGuide"), this._curCmd = null
      }, e.prototype._isNodeVisible = function(t) {
        if (t && t.activeInHierarchy) {
          var e = t.getComponent("cc.UIOpacity");
          if (!e || e.opacity) return !0
        }
      }, e.prototype.isDoneGuide = function(e) {
        var i = t.usrCtrl.getExt("softGuide");
        return !!i && (i.sl || []).indexOf(e) >= 0
      }, e
    }();
    t.SoftGuideMgr = e, i(e.prototype, "G.SoftGuideMgr"), t.softGuideMgr = new e
  }(u || (u = {})),
  function(t) {
    var e = function() {
      function e() {
        this._cmdList = [], this._judgeHandlerMap = {}, a.emitter.on("ON_WGT_IN_VIEW", this._onWgtIn, this), a.emitter.on("TOUCH_SCREEN_START", this._onTouchStart, this), a.emitter.on("ScrollMapEnd", this._onScrollMapEnd, this), a.emitter.on("DoNextJumpStep", this._onDoNextJumpStep, this), this.initJudgeHandlerMap()
      }
      return e.prototype.initJudgeHandlerMap = function() {
        this._judgeHandlerMap.judge_emptyLand = function(e, i) {
          var o, n = t.usrLandCtrl.getLandMap();
          for (var r in n)
            if (!n[r].state) {
              o = Number(r);
              break
            } return o ? (a.emitter.emit("DoTouchLand", o, {
            flowerId: i && i.iid
          }), null) : e[0]
        }
      }, e.prototype._onTouchStart = function(t) {
        this.rmCur()
      }, e.prototype._onWgtIn = function(t) {
        var e = this,
          i = t.proxy.__className;
        if ("PJuHua" !== i && "PSoftGuide" !== i && e._cmdList.length) {
          var o = e._cmdList[0],
            n = a.D.get("c_jump_step", o);
          "P" + a.D.get("c_guide_soft", n.softGuideId).layer === i ? (e._hasDoJumpOnWgtIn = !0, e._doJump()) : e._hasDoJumpOnWgtIn || (e._timeoutId = a.setTimeout((function() {
            e.rmAll()
          }), e, 2e3))
        }
      }, e.prototype._onScrollMapEnd = function() {
        this._curCmd && this._curCmd.isMap && this._showSoftGuide()
      }, e.prototype._onDoNextJumpStep = function() {
        var t = this;
        a.nextTick((function() {
          t._doJump()
        }))
      }, e.prototype.getCmdList = function() {
        return this._cmdList
      }, e.prototype.rmCur = function() {
        this._curCmd && (t.softGuideMgr.rm(this._curCmd.softGuideId), this._curCmdParamMap && delete this._curCmdParamMap[this._curCmd.stepId], this._curCmd = null, this.curJumpStepData = null, this._hasDoJumpOnWgtIn = !1)
      }, e.prototype.rmAll = function() {
        (this._curCmd || this._cmdList.length) && (this._cmdList.length = 0, this._curCmd = null, this._hasDoJumpOnWgtIn = !1, this._curCmdParamMap = null, this.curJumpStepData = null, t.softGuideMgr.rmAll())
      }, e.prototype.jumpSteps = function(e, i, o, n) {
        var r = this;
        if (e && e.length) {
          r._curCmdParamMap = {};
          for (var s = 0, c = e.length; s < c; s++) {
            var u = i && i[s];
            if (!r._checkStepsCanJump([e[s]], u)) return;
            u && (r._curCmdParamMap[e[s]] = u)
          }
          var h = e[0],
            p = a.D.get("c_jump_step", h),
            l = p.param && a.STR.toObj(p.param);
          if (l && l.jumpId) {
            var d = l.jumpId;
            delete l.jumpId, t.JumpUT.jump(d, l, (function() {
              f()
            }))
          } else f()
        }

        function f() {
          t.softGuideMgr.rmAll(), r._cmdList = a.OBJ.clone2(e), r._doJump(), o && o.call(n)
        }
      }, e.prototype.jumpStepsByParams = function(e, i) {
        if (e) {
          this._curCmdParamMap = {};
          for (var o = [], n = 0, r = e.length; n < r; n++) {
            var s = e[n].split(","),
              c = Number(s[0]);
            if (!this._checkStepsCanJump([c], i)) return;
            if (o.push(c), s.length > 1) {
              for (var u = {}, h = 1, p = s.length; h < p; h++) a.OBJ.merge(u, a.STR.toObj(s[h]));
              this._curCmdParamMap[c] = u
            }
          }
          t.softGuideMgr.rmAll(), this._cmdList = o, this._doJump()
        }
      }, e.prototype._checkStepsCanJump = function(e, i) {
        for (var o = 0, n = e.length; o < n; o++) {
          var r = a.D.get("c_jump_step", e[o]);
          if (r.jumpCnd && !t.JumpUT.judgeJump(r.jumpCnd, i)) return !1
        }
        return !0
      }, e.prototype.jumpQuick = function(e, i, o, n, r) {
        void 0 === o && (o = !0);
        var s = this,
          c = a.D.get("c_jump_step_quick", e);
        if (c && (!c.jumpCnd || t.JumpUT.judgeJump(c.jumpCnd, i))) {
          o && t.UT.closeAllByTray("dlg");
          var u = c.nodePosParam,
            h = c.jumpTo,
            p = c.jumpStep;
          return t.JumpUT.jump(h, i, (function(t) {
            var e = t.dlgName;
            (function(t) {
              var e = function() {
                var t, e = c.judge;
                if (e) {
                  var o = e.split(":"),
                    n = o[0],
                    r = o[1] ? o[1].split(",") : [],
                    u = c.param,
                    h = a.STR.placeholder(u, i);
                  h && (h = a.STR.toObj(h));
                  var p = s._judgeHandlerMap[n];
                  p && (t = p(r, h))
                }
                return t
              }();
              if (e) s.jumpQuick(e, i);
              else {
                s._delayScrollMapTid && a.clearTimeout(s._delayScrollMapTid);
                var o = t ? 400 : 0;
                if (s._delayScrollMapTid = a.setTimeout((function() {
                    ! function() {
                      var t;
                      if (u) {
                        var e = u.pos;
                        if (e && (t = e.split("|").map(Number)), !t) {
                          var i = u.softGuide,
                            o = a.D.get("c_guide_soft", i),
                            n = s._getGuideNode(o.layer, o.node),
                            r = n && n.position;
                          r && (t = [r.x, r.y])
                        }
                      }
                      t && a.emitter.emit("ScrollMapToPos", {
                        x: t[0],
                        y: t[1]
                      })
                    }()
                  }), s, o), p) {
                  var n = c.param && a.STR.toObj(c.param);
                  i && (n || (n = {}), a.OBJ.merge(n, i));
                  var r = void 0;
                  if (n) {
                    r = [];
                    for (var h = 0, l = p.length; h < l; h++) r.push(n)
                  }
                  s.jumpSteps(p, r)
                }
              }
            })(!!e), n && n.call(r, {
              dlgName: e
            })
          }))
        }
      }, e.prototype._doJump = function() {
        if (this._cmdList && this._cmdList.length) {
          a.clearTimeout(this._timeoutId);
          var t = this._cmdList.shift(),
            e = a.D.get("c_jump_step", t),
            i = e.param && a.STR.toObj(e.param);
          this._curCmdParamMap && this._curCmdParamMap[t] && (i || (i = {}), a.OBJ.merge(i, this._curCmdParamMap[t]));
          var o = e.softGuideId,
            n = a.D.get("c_guide_soft", o),
            r = n && n.layer,
            s = "FarmMap" === r;
          if (this._curCmd = {
              isMap: s,
              param: i,
              softGuideId: o,
              stepId: t
            }, s) {
            var c = e.pos;
            if (!c) {
              var u = this._getGuideNode(r, n.node, i),
                h = u && u.position;
              h && (c = [h.x, h.y])
            }
            c ? a.emitter.emit("ScrollMapToPos", {
              x: c[0],
              y: c[1]
            }) : this._curCmd = null
          } else this._showSoftGuide()
        }
      }, e.prototype._showSoftGuide = function() {
        var e = this._curCmd;
        if (e) {
          var i = e.param,
            o = e.softGuideId;
          if (t.softGuideMgr.rmAll(), o) {
            var n = a.D.get("c_guide_soft", o);
            this.curJumpStepData = {
              layer: "P" + n.layer,
              param: i
            }, a.emitter.emit("OnDoJumpStep", this.curJumpStepData), t.softGuideMgr.add(o, null, i)
          }
        }
      }, e.prototype._getGuideNode = function(e, i, o) {
        var n, r, s, c, u = a.CC.Wgt.getInView(e);
        if (!u) return null;
        if (!i || !i.length) return null;
        o && (i = a.STR.placeholder(i, o)), r = (n = i.split(":"))[0], s = n[1];
        var h = a.GUIDE.nodeHandler._map[r];
        return h ? "string" == typeof(c = h.func(s && s.split(","), {
          cfg: {
            layer: e
          }
        })) && (c = t.guideMgr.getChildOfLayer(u, c)) : c = t.guideMgr.getChildOfLayer(u, i), c
      }, e
    }();
    t.JumpStepMgr = e, i(e.prototype, "G.JumpStepMgr"), t.jumpStepMgr = new e
  }(u || (u = {})),
  function(t) {
    var e = function(e) {
      function i() {
        var t = e.apply(this, arguments) || this;
        return t._marqueeMap = {}, t._msgQueueMap = {}, t
      }
      return o(i, e), i.prototype.init = function() {
        t.notifyCtrl.on("sysMsg", this.receiveMarquee, this)
      }, i.prototype.receiveMarquee = function(e) {
        var i = e.data.param;
        if (i) {
          var o = a.D.get("c_sysMsg", i.cfgId);
          if (o && o.content) {
            var n = o.content.replace(/\$\{([^}]+)\}/g, (function(e, o) {
              var n = i[o] || "";
              if ("cardDeck" == o && i.cardSetId && i.termId) {
                var r = t.D.c_deckBook(i.cardSetId);
                r && r.name && (n = r.name[i.termId - 1])
              }
              return t.tmpParser(n) || e
            }));
            this.addMarquee(1, n)
          } else console.warn("c_sysMsg缺少对应配置：" + i.cfgId)
        }
      }, i.prototype.addMarquee = function(t, e) {
        var i = this._msgQueueMap;
        i[t] || (i[t] = []), i[t].push(e), a.emitter.emit("MarqueeAdd", {
          type: t,
          msg: e
        })
      }, i.prototype.getMarquee = function(t) {
        void 0 === t && (t = 1);
        var e = this._msgQueueMap;
        return e[t] ? e[t][0] : null
      }, i.prototype.shiftMarquee = function(t) {
        void 0 === t && (t = 1);
        var e = this._msgQueueMap;
        e[t] && e[t].shift()
      }, i.prototype.clearMarquee = function(t) {
        void 0 === t && (t = 1);
        var e = this._msgQueueMap;
        e[t] && delete e[t]
      }, i.prototype.openMarquee = function(t) {
        void 0 === t && (t = []);
        for (var e = this._marqueeMap, i = 0, o = t; i < o.length; i++) {
          var n = o[i];
          e[n] ? (e[n].stopPush = !1, e[n].stopPlay = !1) : this.createMarquee(n)
        }
      }, i.prototype.openAllMarquee = function() {
        for (var t = this._marqueeMap, e = 0, i = [1]; e < i.length; e++) {
          var o = i[e];
          t[o] ? (t[o].stopPush = !1, t[o].stopPlay = !1) : this.createMarquee(o)
        }
      }, i.prototype.createMarquee = function(e) {
        var i = this._marqueeMap;
        1 == e && t.uiMgr.show("common/comp/MarqueeNormal", {
          tray: "top",
          cb: function(t, o) {
            t || (i[e] = o.node.getComponent(a.CC.Wgt).proxy)
          }
        })
      }, i.prototype.closeMarquee = function(t) {
        void 0 === t && (t = []);
        for (var e = this._marqueeMap, i = 0, o = t; i < o.length; i++) {
          var n = o[i];
          e[n] && (e[n].stopPush = !0, e[n].stopPlay = !0)
        }
      }, i.prototype.startMarquee = function(t) {
        void 0 === t && (t = []);
        for (var e = this._marqueeMap, i = 0, o = t; i < o.length; i++) {
          var n = o[i];
          e[n] && (e[n].stopPlay = !1)
        }
      }, i.prototype.stopMarquee = function(t) {
        void 0 === t && (t = []);
        for (var e = this._marqueeMap, i = 0, o = t; i < o.length; i++) {
          var n = o[i];
          e[n] && (e[n].stopPlay = !0)
        }
      }, i
    }(a.Emitter);
    t.MarqueeMgr = e, i(e.prototype, "G.MarqueeMgr"), t.marqueeMgr = new e
  }(u || (u = {})),
  function(t) {
    var e = function(e) {
      function i() {
        var t = e.call(this) || this;
        t._prefabUrl = "wgts/common/fly/FlyItem.prefab";
        var i = t;
        return i._isAuto = !0, i._enable = !0, i._nodePool = new cc.NodePool, i._nodeIconUseCnt = {}, i._flyEffectMax = 10, i._flyTargetPosMap = {}, i._normalCountData = {
          count: 0,
          time: 0,
          random: 1
        }, i._farmLandCountDataArr = [], i._farmLandPosArr = [], i._count2DeltaPosMap = {
          0: new cc.math.Vec3(0, 0, 0),
          1: new cc.math.Vec3(100, 60, 0),
          2: new cc.math.Vec3(-100, 60, 0),
          3: new cc.math.Vec3(200, 0, 0),
          4: new cc.math.Vec3(-200, 0, 0)
        }, a.emitter.on("ItemFly_Exit", i._onFlyItemClose, i), t
      }
      return o(i, e), Object.defineProperty(i.prototype, "isAuto", {
        get: function() {
          return this._isAuto
        },
        set: function(t) {
          this._isAuto = t
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "enable", {
        get: function() {
          return this._enable
        },
        set: function(t) {
          this._enable = t
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "flyItemConUiId", {
        get: function() {
          return this._flyItemConUiId
        },
        enumerable: !1,
        configurable: !0
      }), i.prototype.init = function() {
        var e = this,
          i = t.uiMgr.curScene;
        if (i) {
          a.R.loadTo("global", e._prefabUrl, (function() {
            e._inited = !0
          })), t.uiMgr.show("common/FlyItemCon", {
            tray: "top",
            cb: function(t, i) {
              t || (e._flyItemConUiId = i.uiId, e._normalCon = i.node.getComponent(a.CC.Wgt).proxy.findFirst("con"))
            }
          });
          var o = i.getTray("display").node.getChildByName("module_HomeUI"),
            n = e._getProxy(o);
          if (n) {
            var r = n.findFirst("topMenu"),
              s = e._getProxy(r);
            if (s) {
              e._mainIcoMenuProxy = e._getProxy(s.findFirst("mainIcoMenu"));
              var c = cc.math.Vec3.ZERO,
                u = s.findFirst("item_water").getComponent(cc.UITransform).convertToWorldSpaceAR(c),
                h = s.findFirst("item_gld").getComponent(cc.UITransform).convertToWorldSpaceAR(c),
                p = s.findFirst("item_dmd").getComponent(cc.UITransform).convertToWorldSpaceAR(c),
                l = s.findFirst("usrIco").getComponent(cc.UITransform).convertToWorldSpaceAR(c),
                d = s.findFirst("lvl").getComponent(cc.UITransform).convertToWorldSpaceAR(c),
                f = n.findFirst("bottomMenu"),
                g = e._bottomMenuProxy = e._getProxy(f),
                _ = g.findFirst("ico_bag").getComponent(cc.UITransform).convertToWorldSpaceAR(c),
                m = g.findFirst("btn_album").getComponent(cc.UITransform).convertToWorldSpaceAR(c),
                y = g.findFirst("btn_actIP").getComponent(cc.UITransform).convertToWorldSpaceAR(c),
                v = e._flyTargetPosMap;
              v[4] = u, v[3] = p, v[2] = h, v[5] = d, v[6] = l, v[1] = _, v[8] = m, v[9] = y;
              for (var T = i.getTray("background").node.getChildByName("module_FarmMap"), C = e._getProxy(T), S = e._farmLandCon = C && C.findFirst("grp_land"), M = 0; M < 64; M++) {
                var b = S && S.getChildByName("land" + M);
                b && (e._farmLandCountDataArr.push({
                  count: 0,
                  time: 0,
                  random: 1
                }), e._farmLandPosArr.push(b.getPosition()))
              }
            }
          }
        }
      }, i.prototype.refRightBottomFlyPos = function() {
        var t = this;
        a.nextTick((function() {
          if (t._bottomMenuProxy) {
            var e = cc.math.Vec3.ZERO,
              i = t._bottomMenuProxy,
              o = i.findFirst("ico_bag").getComponent(cc.UITransform).convertToWorldSpaceAR(e),
              n = i.findFirst("btn_actIP").getComponent(cc.UITransform).convertToWorldSpaceAR(e);
            t._flyTargetPosMap[1] = o, t._flyTargetPosMap[9] = n
          }
        }))
      }, i.prototype._getProxy = function(t) {
        var e = t && t.getComponent(a.CC.Wgt);
        return e ? e.proxy : null
      }, i.prototype.pushItemFly = function(e) {
        var i = this;
        if (i._enable && i._inited && !a.OBJ.isEmpty(e)) {
          var o = e.way;
          if (1 == o || 2 == o) {
            for (var n = [], r = [], s = [], c = [], u = 0, h = e.itemAddRcdList.length; u < h; u++) {
              var p = e.itemAddRcdList[u],
                l = p.itemMap;
              for (var d in l) {
                var f = Number(d),
                  g = t.D.c_item(f),
                  _ = g && g.flyRegionType,
                  m = void 0;
                if (2 == f) m = r;
                else if (f >= 23001) m = n;
                else if (f >= 22001) m = s;
                else {
                  if (7 != _ && 9 != _) continue;
                  m = c
                }
                var y = {};
                y[f] = l[d], m.push({
                  landId: p.param - 1001,
                  itemObj: y
                })
              }
            }
            T(n);
            var v = 1;
            r.length && (a.setTimeout((function() {
              T(r)
            }), 300 * v), ++v), s.length && (a.setTimeout((function() {
              T(s)
            }), 300 * v), ++v), c.length && a.setTimeout((function() {
              T(c)
            }), 300 * v)
          }
        }

        function T(t) {
          if (1 == o)
            for (var e = 0, n = t.length; e < n; e++) {
              var r = i._initRegionType(t[e].itemObj, e < i._flyEffectMax);
              i._itemFlyBatch(r, "Land", {
                landId: t[e].landId
              })
            } else if (2 == o)
              for (e = 0, n = t.length; e < n; e++) r = i._initRegionType(t[e].itemObj), i._itemFlyBatch(r, "Auto")
        }
      }, i.prototype.flyItemManual = function(t, e, i) {
        if (this._enable && this._inited && !a.OBJ.isEmpty(t)) {
          var o = this._initRegionType(t),
            n = {
              toPos: e
            };
          i && (n.startPos = i), this._itemFlyBatch(o, "Custom", n)
        }
      }, i.prototype.flyItemAuto = function(t) {
        if (this._enable && this._inited && this._isAuto) {
          var e = this._initRegionType(t);
          this._itemFlyBatch(e, "Auto")
        }
      }, i.prototype.setItemFlyEndPosMap = function(t) {
        this._itemFlyEndPosMap = t
      }, i.prototype._initRegionType = function(t, e) {
        void 0 === e && (e = !0);
        var i = {};
        for (var o in t) {
          var n = this._getRegionType(Number(o));
          n && (i[o] = {
            num: t[o],
            regionType: n,
            needShowEff: e
          })
        }
        return i
      }, i.prototype._itemFlyBatch = function(t, e, i) {
        var o = this._normalCon;
        if (o) {
          var n = cc.math.Vec3.ZERO;
          if ("Land" == e) {
            var r = null == i ? void 0 : i.landId;
            if (this._farmLandPosArr[r]) {
              var s = (p = this._farmLandCon && this._farmLandCon.getComponent(cc.UITransform)) && p.convertToWorldSpaceAR(this._farmLandPosArr[r]);
              s && (n = o.getComponent(cc.UITransform).convertToNodeSpaceAR(s))
            }
          }
          for (var c in t) {
            var u = t[c],
              h = this._itemFlyEndPosMap && this._itemFlyEndPosMap[c] || this._flyTargetPosMap[u.regionType];
            if ("Custom" == e && (h = null == i ? void 0 : i.toPos), 7 == u.regionType) {
              var p, l = this._mainIcoMenuProxy && this._mainIcoMenuProxy.findFirst("Entrance_1001");
              if (!(p = l && l.getComponent(cc.UITransform))) continue;
              h = p.convertToWorldSpaceAR(cc.math.Vec3.ZERO)
            }
            if (h) {
              var d = a.OBJ.merge({
                  iid: Number(c),
                  flyPos: h
                }, u),
                f = this._getNode(d.iid);
              f.getComponent(a.CC.Wgt).setDataOnly(d);
              var g = i && i.startPos ? i.startPos : this._getPositon(e, i).add(n);
              f.setPosition(g), o.addChild(f)
            } else console.error("物品id:" + c + "的飞行目标位置为空，请检查物品表的flyRegionType字段")
          }
        } else console.error("物品飞行找不到normalCon")
      }, i.prototype._getPositon = function(t, e) {
        var i = this._normalCountData;
        if ("Land" == t) {
          var o = null == e ? void 0 : e.landId;
          i = this._farmLandCountDataArr[o]
        }
        var n, r = a.DATE.now();
        if (r - i.time > 1e3 ? (i.count = 0, i.random = Math.pow(-1, a.NUM.rand(1, 2))) : i.count++, i.time = r, n = "Land" == t ? new cc.math.Vec3(10, 100, 0) : new cc.math.Vec3(0, 0, 0), i.count > 0) {
          var s = this._count2DeltaPosMap[i.count % 5].clone();
          s && (s.x *= i.random, n.add(s));
          var c = (Math.ceil((i.count + 1) / 5) - 1) % 3;
          2 == c && (c = -1);
          var u = new cc.math.Vec3(0, 80 * c, 0);
          n.add(u)
        }
        return n
      }, i.prototype._getRegionType = function(t) {
        var e = a.D.get("c_item", t);
        return e && e.flyRegionType ? e.flyRegionType : 0
      }, i.prototype._getNode = function(t) {
        var e = this._nodePool.get();
        if (!e || !cc.isValid(e)) {
          (e = new cc.Node).name = "FlyItem", e.addComponent(cc.UITransform);
          var i = e.addComponent(a.CC.Wgt),
            o = a.R.get(this._prefabUrl);
          i.setPrefab(o)
        }
        return this._nodeIconUseCnt[t] = (this._nodeIconUseCnt[t] || 0) + 1, e
      }, i.prototype._onFlyItemClose = function(e, i) {
        if (this._nodePool.put(e), this._nodeIconUseCnt[i] > 0 && (this._nodeIconUseCnt[i]--, this._nodeIconUseCnt[i] <= 0)) {
          var o = t.tmpParserWithId("R_ico_item", i);
          a.R.unload(t.flyItemMgr.flyItemConUiId, [o])
        }
      }, i
    }(a.Emitter);
    t.FlyItemMgr = e, i(e.prototype, "G.FlyItemMgr"), t.flyItemMgr = new e
  }(u || (u = {})),
  function(t) {
    var e = function() {
      function e() {
        this._storyQueue = []
      }
      return e.prototype._addToStoryQueue = function(t, e, i, o, n) {
        var r = {
          dialogId: t,
          cb: e,
          ctx: i,
          data: o,
          tray: n
        };
        this._storyQueue.push(r)
      }, e.prototype.clearStoryQueue = function() {
        this._storyQueue = []
      }, e.prototype.showStory = function(t, e, i, o, n) {
        if (this._storyQueue.length) return this._storyQueue.find((function(e) {
          return e.dialogId == t
        })) ? void console.warn("Dialog已在队列中", t) : void this._addToStoryQueue(t, e, i, o, n);
        this._addToStoryQueue(t, e, i, o, n), this._showStory(t, e, i, o, n)
      }, e.prototype._showStory = function(e, i, o, n, r) {
        var s = this;
        if (a.D.get("c_dialog", e)) {
          var c = {
            fstDialogId: e,
            cb: function(t) {
              if (i && i.call(o, t), s._storyQueue.shift(), s._storyQueue.length) {
                var e = s._storyQueue[0];
                s._showStory(e.dialogId, e.cb, e.ctx, e.data, e.tray)
              }
            },
            ctx: o
          };
          n = a.OBJ.merge(n || {}, c), t.uiMgr.show(n.uiPrefab || "wgts/fast/story/StoryUI", {
            data: n,
            tray: r || "dlg"
          })
        } else if (console.error("找不到剧情ID", e), i && i.call(o, n), s._storyQueue.shift(), s._storyQueue.length) {
          var u = s._storyQueue[0];
          s._showStory(u.dialogId, u.cb, u.ctx, u.data, u.tray)
        }
      }, e
    }();
    t.StoryMgr = e, i(e.prototype, "G.StoryMgr"), t.storyMgr = new e
  }(u || (u = {})),
  function(t) {
    var e = function() {
      function e() {}
      return e.prototype.init = function() {
        var t = this,
          e = {};
        t.menuVsbFuncMap = e, t.regionMenuIdMap = {}, a.D.each("c_mainIcon", (function(i, o) {
          var n = i.region;
          n && (i.logicFunc && t[i.logicFunc] && (e[o] = {
            isShow: t[i.logicFunc].bind(t, o)
          }), i.actType && e[o] && (e[o].actType = i.actType), (t.regionMenuIdMap[n] = t.regionMenuIdMap[n] || []).push(o))
        }), null, {
          id: 1,
          logicFunc: 1,
          region: 1,
          actType: 1
        })
      }, e.prototype.checkSysOpen = function(e) {
        var i = a.D.get("c_mainIcon", e).openId;
        if (i)
          for (var o = 0, n = i.length; o < n; o++) {
            var r = i[o];
            if (!t.sysOpenCtrl.isOpen(r)) return !1
          }
        return !0
      }, e.prototype.logic_test = function() {
        return !0
      }, e.prototype.logic_sysOpen = function(t) {
        return this.checkSysOpen(t)
      }, e.prototype.logic_roadGrow = function(t) {
        return !!this.checkSysOpen(t) && !a.RED.mgr.get("roadGrow").isGetAllRwd()
      }, e.prototype.logic_videoDouble = function(e) {
        return t.videoDoubleCtrl.isSysOpen()
      }, e.prototype.logic_questionnaire = function(e) {
        var i = this.checkSysOpen(e);
        if (!t.sdk.isOpened("questionnaireRed") || !i || a.PROJ.isAud) return !1;
        var o = a.RED.mgr.get("questionnaire");
        return o && o.hasQuestionnaire
      }, e.prototype.logic_gotoFB = function(e) {
        return cc.sys.isNative && !a.PROJ.isAud && t.UT.isHwQj() && t.sysOpenCtrl.isOpen("jump_fb")
      }, e.prototype.logic_FBGroup = function(e) {
        return cc.sys.isNative && !a.PROJ.isAud && t.UT.isHwQj() && t.sysOpenCtrl.isOpen("jump_fbGroup")
      }, e.prototype.logic_gotoDiscord = function(e) {
        return cc.sys.isNative && !a.PROJ.isAud && t.UT.isHwQj() && t.sysOpenCtrl.isOpen("jump_discord")
      }, e.prototype.logic_gotoTap = function(e) {
        return cc.sys.isNative && !a.PROJ.isAud && 459 == t.sdkInitData.chnId && t.sysOpenCtrl.isOpen("jump_taptap") && 454 == t.sdkInitData.packageId
      }, e.prototype.logic_gotoHykb = function(e) {
        return cc.sys.isNative && !a.PROJ.isAud && 459 == t.sdkInitData.chnId && t.sysOpenCtrl.isOpen("jump_hykb") && 453 == t.sdkInitData.packageId
      }, e.prototype.logic_gotoSocial = function(t) {
        return cc.sys.isNative && !a.PROJ.isAud && this.checkSysOpen(t) && !a.PROJ.isHaiWai
      }, e.prototype.logic_gotoQQ = function(t) {
        return this.logic_gotoSocial(t)
      }, e.prototype.logic_gotoXhs = function(t) {
        return this.logic_gotoSocial(t)
      }, e.prototype.logic_gotoWb = function(t) {
        return this.logic_gotoSocial(t)
      }, e.prototype.logic_gotoBz = function(t) {
        return this.logic_gotoSocial(t)
      }, e.prototype.logic_gotoDy = function(t) {
        return this.logic_gotoSocial(t)
      }, e.prototype.logic_gotoCt = function(e) {
        return t.UT.isWx() && !a.PROJ.isAud && this.checkSysOpen(e)
      }, e.prototype.logic_gotoYxq = function(e) {
        return t.UT.isZfb() ? !("Browser" == (window.CCB && window.CCB.MG).getSystemInfoSync().platform) && this.checkSysOpen(e) && t.sdk.isEnabled("gameClub") : !!t.UT.isWx() && this.checkSysOpen(e) && t.sdk.isEnabled("gameClub")
      }, e.prototype.logic_signSeven = function(e) {
        if (!this.checkSysOpen(e)) return !1;
        var i = t.signCtrl.d.recordIdxOfSeven;
        return (i = i || 0) < 7
      }, e.prototype.logic_kefu = function(e) {
        return this.checkSysOpen(e) && t.sdk.isEnabled("custService")
      }, e.prototype.logic_actOpen = function(e) {
        if (!this.checkSysOpen(e)) return !1;
        var i = a.D.get("c_mainIcon", e).actType;
        return t.UT.checkActOpen(i)
      }, e.prototype.logic_hotSale = function(e) {
        var i, o = this.checkSysOpen(e);
        if (i = 6005 == e || o) {
          var n = a.D.get("c_mainIcon", e),
            r = a.STR.toObj(n.param).type,
            s = [],
            c = t.lvlGiftCtrl.getLvlGiftList();
          if (s = s.concat(c), o) {
            var u = t.actMgr.getActByTmpType(4301);
            if (u) {
              var h = u.getPhase(0);
              if (2 == h || 3 == h) {
                var p = t.actTmpMgr.getMb(u.d.tmpId);
                p && (s = s.concat(p.d.gift))
              }
            }
          }
          for (var l = a.DATE.getTime(a.DATE.date()), d = {}, f = 0, g = s.length; f < g; f++) {
            var _ = s[f];
            if (!(l < Number(_.ext[0]) || l > Number(_.ext[1]))) {
              var m = _.showParam || {},
                y = String(m.openId || "");
              if (!y || t.sysOpenCtrl.isOpen(y)) {
                var v = m.lvl ? 2 : Math.floor(_.id / 1e3);
                (d[v] = d[v] || []).push(_)
              }
            }
          }
          d[r] || (i = !1)
        }
        return i
      }, e.prototype.logic_act = function(t) {
        for (var e = !1, i = 0, o = this.regionMenuIdMap[6]; i < o.length; i++) {
          var n = o[i];
          if (this.menuVsbFuncMap[n] && this.menuVsbFuncMap[n].isShow()) {
            e = !0;
            break
          }
        }
        return e
      }, e.prototype.logic_sq = function(t) {
        for (var e = [], i = 0, o = this.regionMenuIdMap[2]; i < o.length; i++) {
          var n = o[i];
          this.menuVsbFuncMap[n] && this.menuVsbFuncMap[n].isShow() && e.push(n)
        }
        var r = e.length;
        return r > 0 && !(1 == r && 2009 == e[0])
      }, e.prototype.logic_welfare = function(t) {
        for (var e = !1, i = 0, o = this.regionMenuIdMap[3]; i < o.length; i++) {
          var n = o[i];
          if (this.menuVsbFuncMap[n] && this.menuVsbFuncMap[n].isShow()) {
            e = !0;
            break
          }
        }
        return e
      }, e.prototype.logic_recharge = function(t) {
        for (var e = !1, i = 0, o = this.regionMenuIdMap[5]; i < o.length; i++) {
          var n = o[i];
          if (this.menuVsbFuncMap[n] && this.menuVsbFuncMap[n].isShow()) {
            e = !0;
            break
          }
        }
        return e
      }, e.prototype.logic_firstRchg = function(e) {
        return !!this.checkSysOpen(e) && t.rchgMgr.getFstRchgRwdStatus() < 3
      }, e.prototype.logic_cultivateGift = function(e) {
        if (!this.checkSysOpen(e)) return !1;
        var i = a.RED.mgr.get("actCultivateGift"),
          o = i && i.rchgRwdRecvMap;
        if (!o) return !1;
        for (var n = t.D.m_c_task_inv().$rchgIds, r = 0, s = n.length; r < s; r++)
          if (!o[n[r]]) return !0;
        return !1
      }, e.prototype.logic_flowerPass = function(e) {
        if (!this.checkSysOpen(e)) return !1;
        var i = t.flowerPassMgr,
          o = i.getCurBid();
        return !!i.mbMap[o] && !i.isEnd()
      }, e.prototype.logic_sidebar = function() {
        return t.UT.isTt() && t.sdk.isEnabled("sidebar") && (this.checkSysOpen(7007) || a.PROJ.isAud), t.gMgr.rwdMgr.getStatus(111), !1
      }, e.prototype.logic_addDesktop = function() {
        return t.UT.isTt() && t.sdk.isEnabled("collectToDesktop") && (this.checkSysOpen(7006) || a.PROJ.isAud), t.gMgr.rwdMgr.getStatus(101), !1
      }, e.prototype.logic_addDesktop_wx = function() {
        var e = t.UT.isWx() && t.sdk.isEnabled("collectToDesktop") && this.checkSysOpen(7008);
        return e && (e = 2 !== t.gMgr.rwdMgr.getStatus(5)), e
      }, e.prototype.logic_collect_wx = function() {
        var e = t.UT.isWx() && t.sdk.isEnabled("collectMiniProgram") && this.checkSysOpen(7009);
        return e && (e = 2 !== t.gMgr.rwdMgr.getStatus(6)), e
      }, e.prototype.logic_callFriend = function(e) {
        if (!t.sdk.isEnabled("invite") || !this.checkSysOpen(e)) return !1;
        var i = t.callFriendCtrl.getTaskList(1),
          o = t.callFriendCtrl.d.recvRcd;
        o = o && o.concat();
        for (var n = 0; n < o.length; n++) a.D.get("c_callFriend", o[n]) || o.splice(n--, 1);
        var r = o && o.length || 0;
        return i && i.length > r
      }, e.prototype.logic_groupShare = function(e) {
        return !!(t.UT.isWx() && t.sdk.isEnabled("share") && this.checkSysOpen(e)) && 2 !== t.gMgr.rwdMgr.getStatus(7)
      }, e.prototype.logic_unionGroup = function(e) {
        return !!(t.UT.isTt() && t.sdk.isEnabled("unionGroup") && this.checkSysOpen(e)) && 2 !== t.gMgr.rwdMgr.getStatus(7)
      }, e.prototype.logic_vipService = function(e) {
        return !t.UT.isWx() && !t.UT.isTt() && t.vipServiceCtrl.isOpen()
      }, e.prototype.logic_vipService_tt = function(e) {
        return t.UT.isTt() && t.vipServiceCtrl.isOpen()
      }, e.prototype.logic_national2025 = function(e) {
        return !!this.checkSysOpen(e) && (t.UT.checkActOpen(5201) || t.UT.checkActOpen(4901) || t.UT.checkActOpen(5101))
      }, e.prototype.logic_actFeast = function(e) {
        return !!this.checkSysOpen(e) && (t.UT.checkActOpen(5302) || t.UT.checkActOpen(5202))
      }, e.prototype.logic_sys_frdAst = function(e) {
        if (!cc.sys.isNative || a.PROJ.isAud || !t.sdk.isOpened("boostToWinFlower")) return !1;
        var i = t.boostCtrl;
        if (!i) return !1;
        var o = i.getOpenCfg(1);
        if (!o) return !1;
        var n = o.beginTime,
          r = o.endTime,
          s = a.DATE.date();
        return !(n && a.DATE.isAfter(n, s) || r && a.DATE.isBefore(r, s))
      }, e.prototype.logic_gameClub = function(t) {
        return !this.logic_sq(7005) && this.logic_gotoYxq(2009)
      }, e.prototype.logic_wxRank = function(e) {
        return t.UT.isWx() && t.sysOpenCtrl.isOpen("sys_wxRank")
      }, e.prototype.logic_actIPDlyGift = function(e) {
        if (!t.sysOpenCtrl.isOpen("sys_cardCollect")) return !1;
        var i = t.actMgr.getActByTmpType(5501);
        return i && 2 == i.getPhase(0)
      }, e.prototype.logic_actIPOpen = function(e) {
        if (!t.sysOpenCtrl.isOpen("sys_cardCollect")) return !1;
        var i = t.actMgr.getShowActByTmpType(5501);
        if (!i) return !1;
        var o = i.getPhase(0);
        return 0 != o && 4 != o && this.judgeIPActOpen(e)
      }, e.prototype.logic_actIPCardWelfare = function(t) {
        return !1
      }, e.prototype.judgeIPActOpen = function(e) {
        if (!this.checkSysOpen(e)) return !1;
        var i = a.D.get("c_mainIcon", e).actType,
          o = t.actMgr.getShowActByTmpType(i);
        if (!o) return !1;
        var n = o.getPhase(0);
        return 2 == n || 3 == n
      }, e.prototype.logic_fans = function(e) {
        if (!t.sysOpenCtrl.isOpen("act_ttFansReward")) return !1;
        var i = t.gMgr.gameCfgMgr.getContent(8) || {};
        if (!i || !i.ttFansData) return !1;
        var o = i.ttFansData.timeList,
          n = o[0],
          r = o[1],
          s = a.DATE.getTime(a.DATE.date());
        return !(!r || !n || s < n || s > r)
      }, e.prototype.logic_liveRecruit = function(e) {
        return cc.sys.isNative && !a.PROJ.isAud && t.sysOpenCtrl.isOpen("sys_liveRecruit")
      }, e
    }();
    t.MainIconVsbMgr = e, i(e.prototype, "G.MainIconVsbMgr"), t.mainIconVsbMgr = new e
  }(u || (u = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return o(i, e), i.prototype.init = function() {
        var e = t.taskCtrl_main,
          i = e.d.curTaskId,
          o = a.D.getMCfg("c_task_main").$endId;
        !i || i > o || (this._storgeKey = "taskMainAni_" + t.usrCtrl.d.id, this.onEmitter(e, "curValue", this._onTaskValueChange))
      }, i.prototype._onTaskValueChange = function() {
        var e = t.taskCtrl_main.d,
          i = e.curTaskId,
          o = t.gsStorage.get(this._storgeKey) || {};
        if (!o[i] && !a.CC.Wgt.isActiveInView(a.CC.Wgt.getInView("FarmMap"))) {
          var n = a.D.get("c_task_main", i);
          e.curValue < n.value || (o[i] = 1, t.gsStorage.set(this._storgeKey, o), t.uiMgr.show("wgts/common/MainTaskFinishTip", {
            data: {
              desc: n.desc
            },
            newIfExists: !0,
            tray: "top"
          }))
        }
      }, i
    }(a.Emitter);
    t.MainTaskDoneAniMgr = e, i(e.prototype, "G.MainTaskDoneAniMgr"), t.mainTaskDoneAniMgr = new e
  }(u || (u = {})),
  function(t) {
    var n = console.log,
      r = console.error,
      s = console.warn,
      c = window.onerror,
      u = function(i) {
        function u() {
          var t = i.call(this) || this,
            e = t;
          return e._msgList = [], e._lastMsg = "", e._num = 0, e._id = 0, a.emitter.on("ConsoleType", e.consoleEvent, e), a.SYS.isBrowser || e.setCatch(!0), t
        }
        return o(u, i), Object.defineProperty(u.prototype, "msgList", {
          get: function() {
            return this._msgList
          },
          enumerable: !1,
          configurable: !0
        }), u.prototype.clearMsgList = function() {
          this._msgList = []
        }, u.prototype.removeCatch = function() {
          this.clearMsgList(), this.setCatch(!1)
        }, u.prototype.consoleEvent = function(e) {
          var i = t.uiMgr.uiStage,
            o = a.CC.$$scaleMode,
            n = i.getChildByName("ConsoleScene");
          if (e && e.flag) {
            if (!n) {
              var r = (n = new cc.Node).addComponent(cc.UITransform);
              r.width = o.width, r.height = o.height, n.name = "ConsoleScene", i.addChild(n)
            }
            n.active = !0, n.getChildByName("ConsoleDlg") || t.uiMgr.show("common/dlg/ConsoleDlg", {
              tray: n,
              cb: function(t, e) {}
            }), this.setCatch(!0)
          } else n && (n.active = !1, this.setCatch())
        }, u.prototype.setCatch = function(t) {
          void 0 === t && (t = !1);
          var e = this;
          e._state !== t && (e._state = t, t ? (console.log = function() {
            e.sendMsg(1, arguments), n.apply(console, arguments)
          }, console.error = function() {
            e.sendMsg(2, arguments), r.apply(console, arguments)
          }, console.warn = function() {
            e.sendMsg(3, arguments), s.apply(console, arguments)
          }, window.onerror = function(t, i, o, n, r) {
            e.sendMsg(4, t + " source:" + i + " lineno:" + o + " colno:" + n), c(t, i, o, n, r)
          }) : (console.log = n, console.error = r, console.warn = s, window.onerror = c))
        }, u.prototype.sendMsg = function(t, i) {
          var o = "";
          if ("string" == typeof i) o = i;
          else
            for (var n = i.length, r = 0; r < n; r++) switch (e(i[r])) {
              case "object":
                var s = "";
                try {
                  s = JSON.stringify(i[r])
                } catch (t) {
                  s = "json.stringify error!!"
                }
                s.length > 2e3 && (s = s.slice(0, 2e3)), o += s;
                break;
              default:
                o += i[r] + " "
            }
          if (o != this._lastMsg) this._lastMsg = o, this._num = 0;
          else if (this._num++, this._num > 5) return;
          this._id++, this._id > 1e7 && (this._id = 0), this._msgList.push({
            id: this._id,
            flag: t,
            text: o
          }), this._msgList.length > 300 && this._msgList.shift(), a.emitter.emit("ConsoleMsg")
        }, u
      }(a.Emitter);
    t.ConsoleManager = u, i(u.prototype, "G.ConsoleManager"), t.consoleMgr = new u
  }(u || (u = {})),
  function(t) {
    var e = function(e) {
      function i() {
        var t = e.call(this) || this,
          i = t;
        return a.emitter.on("PopUpDlg_End", i._checkShow, i), a.emitter.on("ON_WGT_OUT_VIEW", i._onWgtOut, i), a.emitter.on("FmlRaceShowEnd", i._checkShow, i), i._showMax = 0, i._showNum = 0, i._canTips = 0, i._state = 0, i._uiTips = !1, t
      }
      return o(i, e), i.prototype.init = function() {
        this.onEmitter(t.gMgr.fmlRaceUsrRcdMgr, t.FmlRaceUsrRcdMgr.ON_UPDATE_MB_MAP, this._taskRefresh), this._initData()
      }, Object.defineProperty(i.prototype, "showNum", {
        get: function() {
          return this._showNum
        },
        set: function(t) {
          this._showNum = t || 0
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "showMax", {
        get: function() {
          return this._showMax
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "state", {
        get: function() {
          return this._state
        },
        set: function(t) {
          this._state = t || 0, this._saveData()
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "uiTips", {
        get: function() {
          return this._uiTips
        },
        set: function(t) {
          this._uiTips = t, a.MSG.show(2534), this._saveData()
        },
        enumerable: !1,
        configurable: !0
      }), i.prototype._getTask = function() {
        var e = t.fmlRaceMgr.getFmlRaceStage();
        if (e && e.batchId) {
          var i = e.batchId,
            o = t.gMgr.fmlRaceUsrRcdMgr.getMb(i);
          if (o) return o.getTaskData(!1)
        }
      }, i.prototype._initData = function() {
        var e = this._getTask();
        if (e) {
          var i = t.gsStorage.get("fmlRaceTaskData") || {};
          i.taskMsId == e.taskMsId && i.taskId == e.taskId && i.taskNum == e.targetCnt ? (this._taskMsId = i.taskMsId, this._taskId = i.taskId, this._taskNum = i.taskNum, this._state = i.state, this._uiTips = i.uiTips, this._showNum = this._showMax = e.finishCnt || 0, this._updateTask(e)) : this._resetTask(e)
        }
      }, i.prototype._taskRefresh = function() {
        var t = this._getTask();
        t && (this._resetTask(t), this._showMax = t.finishCnt || 0, this._checkShow())
      }, i.prototype._resetTask = function(e) {
        if (!e || !e.taskMsId) return this._showNum = 0, this._taskMsId = 0, this._taskId = 0, this._taskNum = 0, this._state = 0, this._uiTips = !1, this._cdEnd(), void t.gsStorage.rm("fmlRaceTaskData");
        this._taskMsId == e.taskMsId && this._taskId == e.taskId && this._taskNum == e.targetCnt || (this._showNum = 0, this._taskMsId = e.taskMsId || 0, this._taskId = e.taskId || 0, this._taskNum = e.targetCnt || 0, this._state = 0, this._uiTips = !1, this._updateTask(e), this._saveData())
      }, i.prototype._updateTask = function(e) {
        if (e && e.taskMsId) {
          this._taskEndTime = e.expireTime;
          var i = t.D.c_fmlRaceTask(e.taskId);
          this._taskTipsTime = a.DATE.addMinutes(a.DATE.date(e.expireTime), -i.timeAlarm), this._refreshTime()
        }
      }, i.prototype._onWgtOut = function(t) {
        "PJuHua" !== t.proxy.__className && this.checkShow()
      }, i.prototype.checkShow = function() {
        this._canTips ? this._checkTaskShow() : this._checkShow()
      }, i.prototype._checkShow = function() {
        if (this._showMax && !(this._showNum >= this._showMax) && "PHomeScene" === t.uiMgr.curModule.name && !t.UT.hasEleInTrays(["dlg"])) {
          var e = a.CC.Wgt.getInView("HomeUI");
          if (!e || !e.entered) return;
          a.emitter.emit("FmlRaceShowBegin")
        }
      }, i.prototype._saveData = function() {
        t.gsStorage.set("fmlRaceTaskData", {
          taskMsId: this._taskMsId,
          taskId: this._taskId,
          taskNum: this._taskNum,
          state: this._state,
          uiTips: this._uiTips
        })
      }, i.prototype._refreshTime = function() {
        a.clearInterval(this._eTimer), this._eTimer = a.setInterval(this._checkTaskTime, this, 1e3), this._checkTaskTime()
      }, i.prototype._checkTaskTime = function() {
        if (this._taskEndTime)
          if (2 != this._state) {
            var t = a.DATE.date(this._taskEndTime),
              e = a.DATE.date();
            this._state < 2 && a.DATE.isAfter(e, t) ? (this._canTips = 2, this._checkTaskShow()) : this._state < 1 && a.DATE.isAfter(e, a.DATE.date(this._taskTipsTime)) && (this._canTips = 1, this._checkTaskShow())
          } else this._cdEnd()
      }, i.prototype._checkTaskShow = function() {
        if (this._canTips && 2 != this._state && "PHomeScene" === t.uiMgr.curModule.name && !t.UT.hasEleInTrays(["dlg"])) {
          var e = a.CC.Wgt.getInView("HomeUI");
          if (!e || !e.entered) return;
          if (t.popUpMgr.hasLength()) return;
          var i = this._canTips;
          this.state = i, this._canTips = 0, a.emitter.emit("FmlRaceShowBegin", {
            state: i
          })
        }
      }, i.prototype._cdEnd = function() {
        a.clearInterval(this._eTimer), this._eTimer = null
      }, i.prototype.setEndTime = function(t) {
        var e = a.DATE.minus(t, a.DATE.date());
        a.clearTimeout(this._endTimer), this._endTimer = a.setTimeout((function() {
          a.emitter.emit("FmlRaceGameOver")
        }), this, e)
      }, i
    }(a.Emitter);
    t.FmlRaceDataMgr = e, i(e.prototype, "G.FmlRaceDataMgr"), t.fmlRaceDataMgr = new e
  }(u || (u = {})),
  function(t) {
    var e = function(e) {
      function i() {
        var t = e.call(this) || this,
          i = t;
        return i._shortMax = 10, i._longMax = 1, i._shortCount = 0, i._longCount = 0, i._shortInterval = 1e3, i._longInterval = 1e3, t
      }
      return o(i, e), i.prototype.vibrate = function(e, i) {
        if (t.isOpenVibrate && e && i) {
          var o = this;
          if (1 == i) r();
          else
            for (var n = 0; n < i; n++) r()
        }

        function r() {
          "short" == e ? (0 == o._shortCount && a.setTimeout((function() {
            o._shortCount = 0
          }), o._shortInterval), ++o._shortCount <= o._shortMax && t.UT.sdkRun("vibrateShort", {})) : "long" == e && (0 == o._longCount && a.setTimeout((function() {
            o._longCount = 0
          }), o._longInterval), ++o._longCount <= o._longMax && t.UT.sdkRun("vibrateLong", {}))
        }
      }, i
    }(a.Emitter);
    t.VibrateMgr = e, i(e.prototype, "G.VibrateMgr"), t.vibrateMgr = new e
  }(u || (u = {})),
  function(t) {
    var e = function() {
      function t(t, e, i) {
        this._renderBorders = [], this.size = i, this.startX = e * i, this.startY = t * i, this.endX = this.startX + i, this.endY = this.startY + i
      }
      return Object.defineProperty(t.prototype, "isInView", {
        get: function() {
          return this._isInView
        },
        set: function(t) {
          this._isInView = t
        },
        enumerable: !1,
        configurable: !0
      }), t.prototype.addRenderBorder = function(t) {
        -1 == this._renderBorders.indexOf(t) && this._renderBorders.push(t)
      }, t.prototype.removeRenderBorder = function(t) {
        var e = this._renderBorders.indexOf(t); - 1 != e && this._renderBorders.splice(e, 1)
      }, t.prototype.updateBorderInRegion = function() {
        for (var t = 0, e = this._renderBorders.length; t < e; t++) this._renderBorders[t].updateNodeVisble(this._isInView)
      }, t.prototype.isInRegion = function(t, e) {
        return t >= this.startX && t < this.endX && e >= this.startY && e < this.endY
      }, t
    }();
    t.LogicRegion = e, i(e.prototype, "G.LogicRegion");
    var n = function(i) {
      function n() {
        var t = i.call(this) || this;
        return t._testMode = !1, t._enable = !0, t
      }
      return o(n, i), Object.defineProperty(n.prototype, "enable", {
        get: function() {
          return this._enable
        },
        set: function(t) {
          this._enable = t
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(n.prototype, "regionSize", {
        get: function() {
          return this._regionSize
        },
        enumerable: !1,
        configurable: !0
      }), n.prototype.init = function(i) {
        var o = this;
        if (!o._inited && i) {
          if (o._testMode) {
            var n = i.getChildByName("grp_ele").getChildByName("grp_effectDynamic"),
              r = "wgts/home/builds/comp/TestRect.prefab";
            a.R.loadTo("global", r, (function() {
              for (var t = o._totalRow, e = o._totalRank, i = 0; i < t; i++)
                for (var s = 0; s < e; s++) {
                  var c = new cc.Node,
                    u = c.addComponent(cc.UITransform);
                  u.anchorX = 0, u.anchorY = 0, c.setPosition(100 * s, 100 * i), c.setParent(n);
                  var h = c.addComponent(a.CC.Wgt),
                    p = a.R.get(r);
                  h.setPrefab(p), h.proxy.findFirst("Node").getChildByName("Label").getComponent(cc.Label).string = i + "," + s + "\n " + (i * e + s)
                }
            }))
          }
          o._mapContentNode = i, o._regionSize = 100, o._screenWidth = a.CC.$$scaleMode.winWidth;
          var s = t.uiMgr.uiStage.getComponent(cc.UITransform).height;
          o._screenHeight = Math.max(a.CC.$$scaleMode.winHeight, s), console.log("地图显隐管理器初始化，screenWidth:" + o._screenWidth + ", screenHeight:" + o._screenHeight);
          var c = i.getComponent(cc.UITransform),
            u = Number(i.scale.x.toFixed(3));
          o._mapWidth = c.width / u, o._mapHeight = c.height / u, o._logicRegionList = [];
          var h = o._totalRow = Math.ceil(o._mapHeight / o._regionSize),
            p = o._totalRank = Math.ceil(o._mapWidth / o._regionSize);
          console.log("地图显隐管理器初始化，totalRow:" + h + ", totalRank:" + p);
          for (var l = o._mapContentNode.position, d = o._regionSize * u, f = -l.x, g = -l.y, _ = f + o._screenWidth, m = g + o._screenHeight, y = Math.floor(g / d), v = Math.floor(f / d), T = Math.floor(m / d), C = Math.floor(_ / d), S = [], M = 0; M < h; M++) {
            for (var b = [], w = 0; w < p; w++) {
              var I = new e(M, w, o._regionSize);
              I.idx = M * p + w, b.push(I), M >= y && M <= T && w >= v && w <= C ? (I.isInView = !0, S.push(I)) : I.isInView = !1
            }
            o._logicRegionList.push(b)
          }
          o._curRegions = S, o._oldStartIdx = S[0].idx, o._oldEndIdx = S[S.length - 1].idx, o._inited = !0;
          var P = i.parent;
          P && (P.on("scrolling", o._onMapViewChanged, o), P.on("scroll-ended", o._onMapViewChanged, o)), a.emitter.on("OnTouchMapBegin", o._onMapViewChanged, o), a.emitter.on("OnMapScale", o._onMapViewChanged, o), a.emitter.on("OnTouchMapMove", o._onMapViewChanged, o), a.emitter.on("OnTouchMapEnd", o._onMapViewChanged, o), a.emitter.on("ON_CC_UPDATE", o._onFrameUpdate, o), a.emitter.on("OnMapAutoMove", o._onMapViewChanged, o), a.emitter.on("OnMapAutoMoveEnd", o._onMapViewChanged, o), o.emit("OnInit")
        }
      }, n.prototype._onFrameUpdate = function(t) {
        if (this._inited && this._enable && this._curLogicRegionChanged && !this._curFrameRefresh) {
          this._curFrameRefresh = !0, this._curLogicRegionChanged = !1;
          var e = this._calculateRegionInView(),
            i = this._curRegions,
            o = this._calculateRegionChange(e, i),
            n = o.add,
            r = o.remove;
          n.length && (n.forEach((function(t) {
            t.isInView = !0
          })), n.forEach((function(t) {
            t.updateBorderInRegion()
          }))), r.length && (r.forEach((function(t) {
            t.isInView = !1
          })), r.forEach((function(t) {
            t.updateBorderInRegion()
          }))), this._curRegions = e
        }
      }, n.prototype._calculateRegionChange = function(t, e) {
        var i = this;
        if (!i._inited) return {
          add: [],
          remove: []
        };
        if (!e || 0 == e.length) return {
          add: t,
          remove: []
        };
        if (0 == t.length) return {
          add: [],
          remove: e
        };
        for (var o = new Set, n = new Set, r = 0, s = t.length; r < s; r++) o.add(t[r].idx);
        for (r = 0, s = e.length; r < s; r++) n.add(e[r].idx);
        var a = [],
          c = [],
          u = [],
          h = [];
        return o.forEach((function(t) {
          n.has(t) || u.push(t)
        })), (u.length || t.length != e.length) && (n.forEach((function(t) {
          o.has(t) || h.push(t)
        })), u.forEach((function(t) {
          var e = i.getRegionByIdx(t);
          a.push(e)
        })), h.forEach((function(t) {
          var e = i.getRegionByIdx(t);
          c.push(e)
        }))), {
          add: a,
          remove: c
        }
      }, n.prototype._calculateRegionInView = function() {
        var t = [];
        if (!this._inited) return t;
        for (var e = this._mapContentNode.position, i = Number(this._mapContentNode.scale.x.toFixed(3)), o = this._regionSize * i, n = Math.max(0, -e.x), r = Math.max(0, -e.y), s = n + this._screenWidth, a = r + this._screenHeight, c = Math.floor(r / o), u = Math.floor(n / o), h = Math.min(this._totalRow - 1, Math.floor(a / o)), p = Math.min(this._totalRank - 1, Math.floor(s / o)), l = c; l <= h; l++)
          for (var d = u; d <= p; d++) {
            var f = this._logicRegionList[l][d];
            f && t.push(f)
          }
        return t
      }, n.prototype.calculateNodeRegionRange = function(t) {
        if (!this._inited) return null;
        var e = t.startX,
          i = t.startY,
          o = t.getNode().parent;
        if (!o || !o.isValid) return null;
        for (; o != this._mapContentNode;)
          if (e += o.position.x, i += o.position.y, !(o = o.parent) || !o.isValid) return null;
        var n = e + t.width,
          r = i + t.height;
        return n > this._mapWidth && (n = this._mapWidth), r > this._mapHeight && (r = this._mapHeight), {
          startRow: Math.floor(i / this._regionSize),
          startRank: Math.floor(e / this._regionSize),
          endRow: Math.floor(r / this._regionSize),
          endRank: Math.floor(n / this._regionSize)
        }
      }, n.prototype.calculateNodeRegion = function(t, e) {
        if (!this._inited) return null;
        var i = [];
        e || (e = this.calculateNodeRegionRange(t));
        var o = e.startRow,
          n = e.startRank,
          r = e.endRow,
          s = e.endRank;
        if (o > this._totalRow || n > this._totalRank || r > this._totalRow || s > this._totalRank) return console.log("节点逻辑区域超出地图区域，startRow:" + o + ", startRank:" + n + ", endRow:" + r + ", endRank:" + s), i;
        for (var a = o; a <= r; a++)
          for (var c = n; c <= s; c++) {
            var u = this._logicRegionList[a][c];
            u && i.push(u)
          }
        return i
      }, n.prototype.getRegionByIdx = function(t) {
        var e = Math.floor(t / this._totalRank),
          i = t % this._totalRank;
        return this._logicRegionList[e][i]
      }, n.prototype._onMapViewChanged = function() {
        if (this._inited && this._enable && this._logicRegionList && 0 != this._logicRegionList.length) {
          var t = this._mapContentNode.position,
            e = Number(this._mapContentNode.scale.x.toFixed(3)),
            i = this._regionSize * e,
            o = -t.x,
            n = -t.y,
            r = Math.floor(n / i),
            s = Math.floor(o / i),
            a = r * this._totalRank + s,
            c = Math.floor((n + this._screenHeight) / i),
            u = Math.floor((o + this._screenWidth) / i),
            h = c * this._totalRank + u;
          a == this._oldStartIdx && h == this._oldEndIdx || (this._oldStartIdx = a, this._oldEndIdx = h, this._curLogicRegionChanged = !0, this._curFrameRefresh = !1, this._onFrameUpdate())
        }
      }, n
    }(a.Emitter);
    t.MapEleVisibleMgr = n, i(n.prototype, "G.MapEleVisibleMgr"), t.mapEleVisibleMgr = new n
  }(u || (u = {})),
  function(t) {
    var e = function(t) {
      function e() {
        var e = t.apply(this, arguments) || this;
        return e.min = 0, e.max = 0, e.fixHeight = !1, e
      }
      return o(e, t), e.prototype._onReady_a = function() {
        t.prototype._onReady_a.call(this);
        var e = this.min,
          i = this.max,
          o = this.node,
          n = a.CC.$$scaleMode,
          r = a.EDITOR ? 1280 : n.height,
          s = n.designHeight,
          c = e + (i - e) * (r - s) / (n.maxLength - s);
        if (this.fixHeight) {
          var u = this.getComponent(cc.UITransform);
          u && (u.height = c)
        } else {
          var h = o.getPosition();
          o.setPosition(h.x, c, h.z)
        }
      }, e
    }(a.CC.Comp);
    t.FixHeight = e, i(e.prototype, "G.FixHeight")
  }(u || (u = {})),
  function(t) {
    var e = function(t) {
      function e() {
        var e = t.apply(this, arguments) || this;
        return e.min = 1, e.max = 1, e
      }
      return o(e, t), e.prototype._onReady_a = function() {
        if (t.prototype._onReady_a.call(this), !a.EDITOR) {
          var e = this.min,
            i = this.max,
            o = this.node,
            n = a.CC.$$scaleMode,
            r = n.height,
            s = n.designHeight,
            c = e + (i - e) * (r - s) / (n.maxLength - s);
          o.setScale(c, c)
        }
      }, e
    }(a.CC.Comp);
    t.FixScale = e, i(e.prototype, "G.FixScale")
  }(u || (u = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return o(i, e), i.prototype.start = function() {
        var e = this.node.getComponent(cc.UITransform);
        if (e && !this.node.name.match(/^land\d+$/) && (this.width || (this.width = Number(e.width.toFixed(1))), this.height || (this.height = Number(e.height.toFixed(1))), !a.EDITOR)) {
          if (null == this.width || null == this.height) {
            var i = this.node.getComponent(cc.Sprite);
            if (!i || !i.spriteFrame) return;
            this.width = i.spriteFrame.width, this.height = i.spriteFrame.height
          }
          null != this.width && null != this.height && (this._onUpdateBorder(), this.needUpdateBorder && this.node.on("OnPosChanged_UpdateBorder", this._onPosChanged, this), this._regions || t.mapEleVisibleMgr.once("OnInit", this._onUpdateBorder, this))
        }
      }, i.prototype._onPosChanged = function() {
        this._regions && this._regions.length > 0 && this._onUpdateBorder()
      }, i.prototype._onUpdateBorder = function() {
        var e = this,
          i = e.node;
        if (i.getComponent(cc.UITransform), e.startX = i.position.x - e.width * e.anchorX, e.startY = i.position.y - e.height * e.anchorY, e.startX < 0 && (e.startX = 0), e.startY < 0 && (e.startY = 0), !(e.startX >= t.mapSize.width || e.startY >= t.mapSize.height)) {
          var o = t.mapEleVisibleMgr.calculateNodeRegionRange(e);
          if (o) {
            var n = e._regionRange;
            if (!n || n.startRow != o.startRow || n.startRank != o.startRank || n.endRow != o.endRow || n.endRank != o.endRank) {
              e._regionRange = o;
              var r = t.mapEleVisibleMgr.calculateNodeRegion(e, o),
                s = e._regions;
              if (s && s.length > 0) {
                var a = new Set,
                  c = new Set;
                r.forEach((function(t) {
                  a.add(t.idx)
                })), s.forEach((function(t) {
                  c.add(t.idx)
                }));
                var u = [],
                  h = [];
                a.forEach((function(t) {
                  c.has(t) || u.push(t)
                })), c.forEach((function(t) {
                  a.has(t) || h.push(t)
                })), u.forEach((function(i) {
                  t.mapEleVisibleMgr.getRegionByIdx(i).addRenderBorder(e)
                })), h.forEach((function(i) {
                  t.mapEleVisibleMgr.getRegionByIdx(i).removeRenderBorder(e)
                }))
              } else r.forEach((function(t) {
                t.addRenderBorder(e)
              }));
              e._regions = r, e.updateNodeVisble(void 0)
            }
          }
        }
      }, i.prototype.getNode = function() {
        return this.node
      }, i.prototype.updateNodeVisble = function(t) {
        if (this.node.visible != t) {
          for (var e = !1, i = 0; i < this._regions.length; i++)
            if (this._regions[i].isInView) {
              e = !0;
              break
            } this.node.visible = e
        }
      }, i.prototype._onDestroy = function() {
        var e = this;
        e.needUpdateBorder && e.node.off("OnPosChanged_UpdateBorder", e._onPosChanged, e), t.mapEleVisibleMgr.offOnce("OnInit", e._onUpdateBorder, e), e._regions && (e._regions.forEach((function(t) {
          t.removeRenderBorder(e)
        })), e._regions.length = 0), e._regions = null
      }, i
    }(a.CC.Comp);
    t.RenderBorder = e, i(e.prototype, "G.RenderBorder")
  }(u || (u = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return o(e, t), e
    }(cc.Component);
    t.Swiper = e, i(e.prototype, "G.Swiper")
  }(u || (u = {})),
  function(t) {
    var e = function(t) {
      function e() {
        var e = t.apply(this, arguments) || this;
        return e._x = 0, e._y = 0, e._width = 0, e._height = 0, e._tilingOffset = cc.math.v4(1, 1, 0, 0), e
      }
      return o(e, t), Object.defineProperty(e.prototype, "x", {
        get: function() {
          return this._x || 0
        },
        set: function(t) {
          this._x = t || 0, this._needUpdate = !0
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(e.prototype, "y", {
        get: function() {
          return this._y || 0
        },
        set: function(t) {
          this._y = -t || 0, this._needUpdate = !0
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(e.prototype, "width", {
        get: function() {
          return this._width || 1
        },
        set: function(t) {
          this._width = t || 1, this._needUpdate = !0
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(e.prototype, "height", {
        get: function() {
          return this._height || 1
        },
        set: function(t) {
          this._height = t || 1, this._needUpdate = !0
        },
        enumerable: !1,
        configurable: !0
      }), e.prototype.onLoad = function() {
        this._uit = this.node.getComponent(cc.UITransform);
        var t = this.node.getComponent(cc.Sprite);
        if (t) {
          var e = a.R.get("materials/TilingSpriteMat.mtl");
          t.customMaterial = e, this._mat = t.material
        }
      }, e.prototype.update = function(t) {
        this._needUpdate && this._updateProp(), this._needUpdate = !1
      }, e.prototype._updateProp = function() {
        if (this._mat) {
          var t = this._uit.width / this._width,
            e = this._uit.height / this._height;
          this._tilingOffset.x = t, this._tilingOffset.y = e;
          var i = (this._x / this._uit.width + .5) * t - .5,
            o = (this._y / this._uit.height + .5) * e - .5;
          this._tilingOffset.z = -i, this._tilingOffset.w = -o, this._mat.setProperty("tilingOffset", this._tilingOffset)
        }
      }, e
    }(cc.Component);
    t.GuideMask = e, i(e.prototype, "G.GuideMask")
  }(u || (u = {})),
  function(t) {
    var e = function(t) {
      function e() {
        var e = t.call(this) || this,
          i = e;
        return i._maxWidth = 0, i._oldStrig = "", i._refLblOnSizeChanged = !0, e
      }
      return o(e, t), Object.defineProperty(e.prototype, "maxWidth", {
        get: function() {
          return this._maxWidth
        },
        set: function(t) {
          t && this._maxWidth !== t && (this._maxWidth = t, this._oldStrig = "", this._updateLabel())
        },
        enumerable: !1,
        configurable: !0
      }), e.prototype.onLoad = function() {
        var t = this._label = this.getComponent(cc.Label);
        this._uiTransform = this.getComponent(cc.UITransform), this._uiTransform.width = 0;
        var e = this._maxWidth;
        e || (e = Math.floor(t.fontSize / 18 * 100)), this._maxWidth = e
      }, e.prototype.onEnable = function() {
        this.node.on("size-changed", this._onSizeChanged, this)
      }, e.prototype.onDisable = function() {
        this.node.off("size-changed", this._onSizeChanged, this)
      }, e.prototype._onSizeChanged = function() {
        var t = this._label;
        this._refLblOnSizeChanged && (this._originalText = t.string, this._originalWidth = this._uiTransform.width, this._oldStrig = ""), this._updateLabel()
      }, e.prototype._updateLabel = function() {
        var t = this._label;
        if (t && this._originalText && this._oldStrig !== t.string) {
          var e = this._originalText,
            i = this._originalWidth;
          if (i > this._maxWidth) {
            var o = e.length,
              n = Math.floor(this._maxWidth / i * o),
              r = e.slice(0, n) + "...";
            this._oldStrig = t.string = r
          } else this._oldStrig = t.string = e;
          this._refLblOnSizeChanged = !1, t.updateRenderData(!0), this._refLblOnSizeChanged = !0
        }
      }, e
    }(cc.Component);
    __decorate([cc._decorator.property({
      type: cc.CCInteger,
      serializable: !0
    })], e.prototype, "_maxWidth", void 0), __decorate([cc._decorator.property({
      type: cc.CCInteger,
      serializable: !0
    })], e.prototype, "maxWidth", null), t.LabelEllipsis = e, i(e.prototype, "G.LabelEllipsis")
  }(u || (u = {})),
  function(t) {
    var e = function(t) {
      function e() {
        var e = t.apply(this, arguments) || this;
        return e.cd = 1, e.loopTimes = 0, e.emitter = new a.Emitter, e._time = 0, e._loopCnt = 0, e._streamWidth = 50, e._playing = !1, e._duration = 1, e._strange = .3, e.speed = 1, e
      }
      return o(e, t), Object.defineProperty(e.prototype, "_totTime", {
        get: function() {
          return this.cd + this._duration
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(e.prototype, "strange", {
        set: function(t) {
          this._strange = t, this._mat && this._mat.setProperty("strange", this._strange)
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(e.prototype, "streamWidth", {
        set: function(t) {
          if (this._streamWidth = t, this._mat) {
            this._mat.setProperty("width", .5 * this._streamWidth / this._uiTrans.width);
            var e = this._streamWidth / this._uiTrans.width * 2 + 1,
              i = e - 1 * e + -this._streamWidth / this._uiTrans.width;
            this._mat.setProperty("center", i)
          }
        },
        enumerable: !1,
        configurable: !0
      }), e.prototype.play = function() {
        this._loopCnt = 0, this._duration = 1 / this.speed, this._time = this._totTime, this._playing = !0
      }, e.prototype.onLoad = function() {
        var t = this;
        t._uiTrans = t.getComponent(cc.UITransform) || t.addComponent(cc.UITransform);
        var e = t.node.getComponent(cc.Sprite);
        if (e) {
          var i = "materials/ScanLight.mtl";
          a.R.load(i, (function() {
            var o = a.R.get(i);
            e.customMaterial = o, t._mat = e.getMaterialInstance(0), t._updateRenderInfo(), t.play()
          }))
        }
      }, e.prototype._updateRenderInfo = function() {
        if (this._mat) {
          this._mat.setProperty("width", .5 * this._streamWidth / this._uiTrans.width);
          var t = this._streamWidth / this._uiTrans.width * 2 + 1,
            e = t - 1 * t + -this._streamWidth / this._uiTrans.width;
          this._mat.setProperty("center", e), this._mat.setProperty("strange", this._strange), this._mat.setProperty("sinR", Math.sin(.15 * -Math.PI)), this._mat.setProperty("cosR", Math.cos(.15 * -Math.PI))
        }
      }, e.prototype.update = function() {
        if (this._playing && this._mat) {
          if (this.loopTimes > 0 && this._loopCnt >= this.loopTimes) return this.emitter.emit(e.EVT_END), void(this._playing = !1);
          var t = cc.game.deltaTime;
          if (this._time -= t, this._time <= 0 && (this._time += this._totTime, this._loopCnt++), this._time < this._duration) {
            var i = this._time / this._duration,
              o = this._streamWidth / this._uiTrans.width * 2 + 1,
              n = o - o * i + -this._streamWidth / this._uiTrans.width;
            this._mat.setProperty("center", n)
          }
        }
      }, e
    }(cc.Component);
    e.EVT_END = "EVT_END", __decorate([cc._decorator.property({
      type: Number,
      serializable: !0
    })], e.prototype, "speed", void 0), t.ScanLightEffect = e, i(e.prototype, "G.ScanLightEffect")
  }(u || (u = {})),
  function(t) {
    var e = cc._decorator.property,
      n = function(t) {
        function e() {
          var e = t.apply(this, arguments) || this;
          return e.source = "", e._slots = [], e._pointMap = {}, e._slotNodes = [], e._isReady = !1, e._updateCmdCache = [], e._srcSocketMap = {}, e._isInited = !1, e
        }
        return o(e, t), e.prototype.start = function() {
          this.init()
        }, e.prototype.init = function() {
          !this._isInited && this.source && (this._isInited = !0, a.R.loadTo("SpineFashion", [this.source + "/main/main.skel", this.source + "/skel_info.json"], this._createMainSkel, this))
        }, e.prototype._createMainSkel = function(t, e) {
          if (t) console.error(t);
          else if (this.isValid) {
            var i = a.R.get(this.source + "/main/main.skel"),
              o = a.R.get(this.source + "/skel_info.json");
            if (o) {
              this._skelInfo = o.json;
              var n = this.addComponent(cc.sp.Skeleton);
              n.hideFlags |= cc.CCObject.Flags.DontSave, n.skeletonData = i, this._mainSkelAniTrack = n.setAnimation(0, "idle", !0), this._createSlot(), this._createSrcPart()
            }
          }
        }, e.prototype._createSlot = function() {
          for (var t = this._slots = this._skelInfo.slots || [], e = 0; e < t.length; e++) {
            var i = new cc.Node;
            i.hideFlags |= cc.CCObject.Flags.DontSave, i.addComponent(cc.UITransform), i.name = t[e].slot;
            var o = this.node.getComponent(cc.sp.Skeleton);
            o.sockets.push(new cc.sp.SpineSocket(t[e].path, i)), o.sockets = o.sockets, this._slotNodes.push(i)
          }
        }, e.prototype._createSrcPart = function() {
          var t = this,
            e = t._skelInfo.srcPartMap,
            i = Object.keys(e).length,
            o = 0,
            n = function(n) {
              var r = e[n],
                s = n;
              a.R.loadTo("SpineFashion", t.source + "/parts/" + r + "/main.skel", (function() {
                if (t.isValid) {
                  var e = a.R.get(t.source + "/parts/" + r + "/main.skel"),
                    n = new cc.Node;
                  n.hideFlags |= cc.CCObject.Flags.DontSave, n.name = r;
                  var c = n.addComponent(cc.sp.Skeleton);
                  c.skeletonData = e, c.premultipliedAlpha = !1, t._slotNodes.push(n), t._srcSocketMap[s] = n, ++o == i && t.addSocketNodes()
                }
              }))
            };
          for (var r in e) n(r)
        }, e.prototype.addSocketNodes = function() {
          for (var t = this._slots, e = this.node.getComponent(cc.sp.Skeleton), i = 0; i < t.length; i++)
            for (var o = t[i], n = o.bone, r = 0; r < this._slotNodes.length; r++) {
              var s = this._slotNodes[r];
              if (s.name === n) {
                this._pointMap[n] = s, s.setParent(this.node);
                var a = this._srcSocketMap[o.path];
                a && (e.sockets.push(new cc.sp.SpineSocket(o.path, a)), e.sockets = e.sockets)
              }
            }
          this.syncAnimation(), this.onReady()
        }, e.prototype.syncAnimation = function() {
          var t = this.node.getComponent(cc.sp.Skeleton).sockets,
            e = this._mainSkelAniTrack;
          if (e)
            for (var i = 0; i < t.length; i++) {
              var o = t[i].target.getComponent(cc.sp.Skeleton);
              o && (o.setAnimation(0, "idle", !0), o.updateAnimation(e.trackTime), o._nativeSkeleton && o._nativeSkeleton.update(e.trackTime))
            }
        }, e.prototype.onReady = function() {
          this._isReady = !0;
          for (var t = 0; t < this._updateCmdCache.length; t++) {
            var e = this._updateCmdCache[t];
            this.updatePoint(e.pointName, e.node, e.animName, e.destroyOld)
          }
          this._updateCmdCache = []
        }, e.prototype.updatePoint = function(t, e, i, o) {
          if (void 0 === i && (i = "idle"), void 0 === o && (o = !0), this._pointMap)
            if (this._isReady) {
              var n = this._pointMap[t];
              if (n) {
                var r = o ? n.children : [];
                o ? n.destroyAllChildren() : n.removeAllChildren(), n.addChild(e);
                var s = e.getComponent(cc.sp.Skeleton),
                  a = this._mainSkelAniTrack;
                return s && a && (s.setAnimation(0, i, !0), s.updateAnimation(a.trackTime), s._nativeSkeleton && s._nativeSkeleton.update(a.trackTime)), r
              }
              console.error(t + " not found")
            } else this._updateCmdCache.push({
              pointName: t,
              node: e,
              animName: i,
              destroyOld: o
            })
        }, e.prototype.clearPoint = function(t) {
          var e = this._pointMap[t];
          if (e)
            for (var i = e.children, o = 0; o < i.length; ++o) {
              var n = i[o],
                r = n.getComponent(cc.sp.Skeleton);
              r && r.destroyRenderData(), n.destroy()
            } else console.error(t + " not found")
        }, e
      }(cc.Component);
    __decorate([e({
      serializable: !0
    })], n.prototype, "source", void 0), t.SpineAssembler = n, i(n.prototype, "G.SpineAssembler")
  }(u || (u = {})),
  function(t) {
    var e = function() {
      function t(t) {
        this.splitTag = !1, this.started = !1, this.auto = !1, this.queue = [], this.completeCallback = t
      }
      return t.prototype.addAnim = function(t, e, i, n, r, s) {
        void 0 === r && (r = !1), void 0 === s && (s = null), s = s || t;
        var a = this.queue[this.queue.length - 1];
        (this.splitTag || r || !a || a.key != s) && (this.splitTag = !1, a = new o(s, this), this.queue.push(a)), a.addAnim(t, e, i, n)
      }, t.prototype.start = function() {
        this.started || (this.started = !0, this.next())
      }, t.prototype.next = function() {
        if (this.started)
          if (this.queue.length)
            for (var t = this.queue.shift(), e = 0; e < t.anims.length; e++) {
              var i = t.anims[e];
              i.func.call(i.ctx, i.data, t)
            } else this.completeCallback && this.completeCallback()
      }, t.prototype.reset = function() {
        this.queue.length = 0, this.started = !1
      }, t
    }();
    t.AnimHelper = e, i(e.prototype, "G.AnimHelper");
    var o = function() {
      function t(t, e) {
        this.finished = !1, this.key = t, this.anims = [], this._helper = e
      }
      return t.prototype.addAnim = function(t, e, i, o) {
        var n = this.anims.find((function(e) {
          return e.flag == t
        }));
        n || ((n = new r).func = i, n.flag = t, n.ctx = o, this.anims.push(n)), n.data.push(e)
      }, t.prototype.finishTask = function(t) {
        var e = this.anims.find((function(e) {
          return e.flag == t
        }));
        if (e && e.state != n.COMPLETE) {
          if (e.state = n.COMPLETE, this.anims.find((function(t) {
              return t.state != n.COMPLETE
            }))) return;
          this.finished = !0, this._helper.auto && this._helper.next()
        }
      }, t
    }();
    t.AnimGroup = o, i(o.prototype, "G.AnimGroup");
    var n, r = function() {
      this.state = n.STANDBY, this.data = []
    };
    t.AnimTask = r, i(r.prototype, "G.AnimTask"),
      function(t) {
        t[t.STANDBY = 0] = "STANDBY", t[t.RUNNING = 1] = "RUNNING", t[t.COMPLETE = 2] = "COMPLETE"
      }(n = t.AnimState || (t.AnimState = {}))
  }(u || (u = {})),
  function(t) {
    var e = function() {
      this.touchId = null, this.uiPos = new cc.math.Vec2, this.sPos = new cc.math.Vec2, this.diffSPos = new cc.math.Vec2, this.delta = new cc.math.Vec2, this.uiPosV3 = new cc.math.Vec3, this.nodePosV3 = new cc.math.Vec3, this.evt = null
    };
    i(e.prototype, "TouchInfo");
    var n = function(t) {
      function i() {
        var e = t.apply(this, arguments) || this;
        return e._diffDragTime = 300, e._sensitive = 25, e._initDst = 0, e._draging = !1, e._touchInfoStack = [], e.emitter = new a.Emitter, e
      }
      return o(i, t), Object.defineProperty(i.prototype, "sensitive", {
        set: function(t) {
          this._sensitive = t
        },
        enumerable: !1,
        configurable: !0
      }), i.prototype.start = function() {
        this._touchInfoPool = [new e, new e], this._transForm = this.getComponent(cc.UITransform), this.node.on("touch-start", this.onTouchStart, this), this.node.on("touch-move", this.onTouchMove, this), this.node.on("touch-end", this.onTouchEnd, this), this.node.on("touch-cancel", this.onTouchEnd, this), this.node.on("mouse-wheel", this.onMouseWheel, this), a.emitter.on("TOUCH_SCREEN_END", this.onTouchEnd, this), a.emitter.on("TOUCH_SCREEN_CANCEL", this.onTouchCancel, this)
      }, i.prototype._onPreDestroy = function() {
        this.node.off("touch-start", this.onTouchStart, this), this.node.off("touch-move", this.onTouchMove, this), this.node.off("touch-end", this.onTouchEnd, this), this.node.off("touch-cancel", this.onTouchEnd, this), this.node.off("mouse-wheel", this.onMouseWheel, this), a.emitter.off("TOUCH_SCREEN_END", this.onTouchEnd, this), a.emitter.off("TOUCH_SCREEN_CANCEL", this.onTouchCancel, this)
      }, i.prototype.getTouchInfo = function(t) {
        for (var e = 0; e < this._touchInfoStack.length; e++)
          if (this._touchInfoStack[e].touchId == t) return this._touchInfoStack[e];
        return null
      }, i.prototype.removeTouchInfo = function(t) {
        for (var e = 0; e < this._touchInfoStack.length; e++)
          if (this._touchInfoStack[e].touchId == t) {
            var i = this._touchInfoStack.splice(e, 1)[0];
            return this._touchInfoPool.push(i), i
          } return null
      }, i.prototype.clearTouchInfo = function() {
        for (var t = 0; t < this._touchInfoStack.length; t++) {
          var e = this._touchInfoStack[t];
          this._touchInfoPool.push(e)
        }
        this._touchInfoStack.length = 0
      }, i.prototype.onMouseWheel = function(t) {
        var e = t.getScrollY();
        this.emitter.emit(i.ON_SCALE, 4e-5 * e)
      }, i.prototype.onTouchStart = function(t) {
        if (this._touchInfoPool.length) {
          var e = this._touchInfoPool.pop();
          this._touchInfoStack.push(e), e.touchId = t.getID(), e.evt = t, this._sTime = cc.game.totalTime, this._draging = !1, this.ui2NodeSpace(t, e), t.getUILocation(e.sPos), 1 == this._touchInfoStack.length && this.emitter.emit(i.ON_TOUCH_START, e.nodePosV3, t)
        }
      }, i.prototype.onTouchMove = function(t) {
        var e = this.getTouchInfo(t.getID());
        if (e) {
          if (this._touchInfoStack.length > 1) {
            t.getUILocation(e.uiPos);
            var o = .001 * cc.math.Vec2.distance(this._touchInfoStack[0].uiPos, this._touchInfoStack[1].uiPos);
            return this._initDst ? (this.emitter.emit(i.ON_SCALE, o - this._initDst), void(this._initDst = o)) : void(this._initDst = o)
          }
          t.getDelta(e.delta), this.ui2NodeSpace(t, e), e.diffSPos.x = e.uiPos.x - e.sPos.x, e.diffSPos.y = e.uiPos.y - e.sPos.y, (this._draging || cc.game.totalTime - this._sTime > this._diffDragTime || e.diffSPos.lengthSqr() >= this._sensitive) && (this._draging = !0, this.emitter.emit(i.ON_DRAG, e.delta, e.nodePosV3, t))
        }
      }, i.prototype.onTouchEnd = function(t) {
        this._initDst = 0;
        var e = this.removeTouchInfo(t.getID());
        e && !this._touchInfoStack.length && (this.ui2NodeSpace(t, e), this._draging ? this.emitter.emit(i.ON_DRAG_END, e.delta, e.nodePosV3, t) : this.emitter.emit(i.ON_TAP, e.nodePosV3, t))
      }, i.prototype.onTouchCancel = function(t) {
        var o = new e;
        this.ui2NodeSpace(t, o);
        var n = o.nodePosV3;
        this.clearTouchInfo(), this.emitter.emit(i.ON_TOUCH_CANCEL, n, t)
      }, i.prototype.ui2NodeSpace = function(t, e) {
        t.getUILocation(e.uiPos), e.uiPosV3.x = e.uiPos.x, e.uiPosV3.y = e.uiPos.y, this._transForm.convertToNodeSpaceAR(e.uiPosV3, e.nodePosV3)
      }, i
    }(cc.Component);
    n.ON_DEBUG = "ON_DEBUG", n.ON_DRAG = "ON_DRAG", n.ON_TAP = "ON_TAP", n.ON_SCALE = "ON_SCALE", n.ON_TOUCH_START = "ON_TOUCH_START", n.ON_DRAG_END = "ON_DRAG_END", n.ON_TOUCH_CANCEL = "ON_TOUCH_CANCEL", t.TouchAgent = n, i(n.prototype, "G.TouchAgent")
  }(u || (u = {})),
  function(t) {
    var e = cc._decorator.property,
      n = function(t) {
        function e() {
          var e = t.apply(this, arguments) || this;
          return e._visibleValues = [], e._uiOpacityComps = [], e
        }
        return o(e, t), e.prototype.onLoad = function() {
          for (var t, e, i = [this.arrLeft, this.arrRight, this.arrTop, this.arrBottom], o = 0; o < i.length; o++)(t = i[o]) && (t.active = !0, (e = t.getComponent("cc.UIOpacity") || t.addComponent("cc.UIOpacity")).opacity = 0, this._uiOpacityComps[o] = e);
          this.node.on("scrolling", this.updateArrows, this), this.content.on(cc.Node.EventType.SIZE_CHANGED, this.updateArrows, this)
        }, e.prototype.onEnable = function() {
          t.prototype.onEnable.call(this), this.updateArrows()
        }, e.prototype.updateArrows = function() {
          var t = this.getScrollOffset(),
            e = this.getMaxScrollOffset();
          this.arrLeft && (this._visibleValues[0] = -t.x >> 0 > 0), this.arrRight && (this._visibleValues[1] = -t.x >> 0 < e.x >> 0), this.arrTop && (this._visibleValues[2] = t.y >> 0 > 0), this.arrBottom && (this._visibleValues[3] = t.y >> 0 < e.y >> 0)
        }, e.prototype.update = function(e) {
          if (t.prototype.update.call(this, e), !a.EDITOR)
            for (var i, o, n = 0; n < this._uiOpacityComps.length; n++) i = this._uiOpacityComps[n], o = this._visibleValues[n], i && (0 != i.opacity || o) && (255 == i.opacity && o || (i.opacity += 1275 * (o ? e : -e), i.opacity < 0 ? i.opacity = 0 : i.opacity > 255 && (i.opacity = 255)))
        }, e.prototype._onPreDestroy = function() {
          this.node.off("scrolling", this.updateArrows, this), this.content && this.content.isValid && this.content.off(cc.Node.EventType.SIZE_CHANGED, this.updateArrows, this)
        }, e
      }(cc.ScrollView);
    __decorate([e({
      tooltip: "顶部箭头",
      serializable: !0
    })], n.prototype, "arrTop", void 0), __decorate([e({
      tooltip: "底部箭头",
      serializable: !0
    })], n.prototype, "arrBottom", void 0), __decorate([e({
      tooltip: "左侧箭头",
      serializable: !0
    })], n.prototype, "arrLeft", void 0), __decorate([e({
      tooltip: "右侧箭头",
      serializable: !0
    })], n.prototype, "arrRight", void 0), t.GScrollView = n, i(n.prototype, "G.GScrollView")
  }(u || (u = {})),
  function(t) {
    var e = [],
      n = function(i) {
        function n() {
          var t = i.apply(this, arguments) || this;
          return t.srcBlendFactor = cc.gfx.BlendFactor.ONE, t
        }
        return o(n, i), Object.defineProperty(n.prototype, "showAll", {
          get: function() {
            return this._showAll
          },
          set: function(t) {
            if (this._showAll != t && (this._showAll = t, !a.EDITOR && this._maskReady && this._maskMaterial)) switch (this._maskType) {
              case 0:
                this._rtNode.getComponent(a.CC.Sprite).material.setProperty("showAll", t ? 1 : 0);
                break;
              case 1:
                if (!this._spriteReady) return;
                this.getComponent(a.CC.Sprite).material.setProperty("showAll", t ? 1 : 0)
            }
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(n.prototype, "mask", {
          get: function() {
            return this._mask
          },
          set: function(t) {
            this._mask != t && (this._mask = t, a.EDITOR || (this._updateMaskType(), this._onMaskChg()))
          },
          enumerable: !1,
          configurable: !0
        }), n.prototype.onLoad = function() {
          var t = this,
            e = "materials/SoftMask-Gray.mtl";
          a.R.load("materials/SoftMask.mtl", (function() {
            var e = a.R.get("materials/SoftMask.mtl");
            t._maskMaterial = e, t.onMatLoaded()
          })), a.R.load(e, (function() {
            var i = a.R.get(e);
            t._maskMaterialGray = i, t.onMatLoaded()
          }))
        }, n.prototype.onEnable = function() {
          var t = this;
          a.EDITOR || setTimeout((function() {
            if (t.isValid && t.enabled && t.node.activeInHierarchy) {
              t._mask && !t._renderingMask && (t._mask.active = !1);
              var i = e.indexOf(t); - 1 == i || e.splice(i, 1), e.push(t), t._updateMaskType(), t._onMaskChg()
            }
          }), 0)
        }, n.prototype.onMatLoaded = function() {
          this._maskMaterial && this._maskMaterialGray && this._mask && this._renderMask()
        }, n.prototype._updateMaskType = function() {
          var e = this.node.getComponent(a.CC.Sprite);
          e ? (this._maskType = 1, e.spriteFrame && !e._loadingSf ? this._onSfLoad(e.spriteFrame) : e.emitter.on("ON_LOAD_SF", this._onSfLoad, this)) : (this._maskType = 0, cc.sys.os == cc.sys.OS_IOS && cc.sys.isNative || t.walkNode(this.node, (function(t) {
            t.oldLayer = t.layer, t.layer = cc.Layers.Enum.POST_PASS
          })))
        }, n.prototype._onSfLoad = function(t) {
          t.packable = !1, this._spriteReady = !0, this._renderMask()
        }, n.prototype._onMaskSfLoad = function() {
          this._maskReady = !0, this._renderMask()
        }, n.prototype._onMaskChg = function() {
          var t = this._mask;
          if (t) {
            this._maskReady = !1, t.layer = cc.Layers.Enum.MASK;
            var e = t.getComponent(a.CC.Sprite);
            e.spriteFrame ? this._onMaskSfLoad() : e.emitter.once("ON_LOAD_SF", this._onMaskSfLoad, this)
          } else this._clearMask()
        }, n.prototype._renderMask = function() {
          if (!a.EDITOR && this.isValid && (cc.sys.os == cc.sys.OS_IOS && cc.sys.isNative || (t.getCam("CameraPostPass").enabled = !0), this._maskReady && this._maskMaterial && this._maskMaterialGray)) switch (this._clearRT(), this._maskType) {
            case 0:
              this._mask4Node();
              break;
            case 1:
              var e = this.getComponent(a.CC.Sprite);
              if (!this._spriteReady || !this._renderingMask && !e.enabled) return;
              this._mask4Sprite()
          }
        }, n.prototype._mask4Sprite = function() {
          var t = this,
            e = t.getComponent(a.CC.Sprite),
            i = t.getComponent(cc.UITransform),
            o = t.node.scale;
          e.enabled = !1, t._captureMask({
            width: i.width * o.x,
            height: i.height * o.y
          }, t.node, (function(i) {
            e.enabled = !0, e.setMaterial(e.grayscale ? t._maskMaterialGray : t._maskMaterial, 0);
            var o = e.materials[0];
            t.isValid && o.isValid ? (o.setProperty("flipY", 0), o.setProperty("mask", i.texture), t._maskSf = i) : i.texture && i.texture.isValid && i.texture.destroy()
          }))
        }, n.prototype._mask4Node = function() {
          var e = this;
          if (cc.sys.os == cc.sys.OS_IOS && cc.sys.isNative) return e._mask.active = !1, void(e.getComponent("cc.Mask") || e.addComponent("cc.Mask"));
          var i = e.getComponent(cc.UITransform),
            o = t.getCam("CameraPostPass"),
            n = new cc.RenderTexture;
          n.setWrapMode(cc.Texture2D.WrapMode.CLAMP_TO_EDGE, cc.Texture2D.WrapMode.CLAMP_TO_EDGE, cc.Texture2D.WrapMode.CLAMP_TO_EDGE);
          var r = {
            width: i.width,
            height: i.height
          };
          n.reset(r), o.targetTexture = n, o.orthoHeight = i.height * a.CC.$$scaleMode.scaleY * .5;
          var s = e.node.worldPosition;
          o.node.setWorldPosition(s.x, s.y, 1e3);
          var c = new cc.SpriteFrame;
          c.texture = n, c.packable = !1, e._rtSf = c;
          var u = e._rtNode = new cc.Node,
            h = u.addComponent(cc.Sprite);
          h.spriteFrame = c, h.customMaterial = e._maskMaterial, h.srcBlendFactor = e.srcBlendFactor, h._updateBlendFunc();
          var p = e.node.parent.children.indexOf(e.node);
          e.container ? (e.container.addChild(u), e.container.active = !1) : e.node.parent.insertChild(u, p + 1), u.setPosition(e.node.position.x, e.node.position.y, 0), cc.sys.os == cc.sys.OS_IOS && cc.sys.isNative || h.material.setProperty("flipY", 1), e._captureMask(r, e.node, (function(t) {
            e.isValid && h.isValid && h.material.isValid ? (h.material.setProperty("mask", t.texture), e._maskSf = t, e.container && (e.container.active = !0)) : t.texture && t.texture.isValid && t.texture.destroy()
          }))
        }, n.prototype._captureMask = function(e, i, o) {
          var r = this,
            s = {
              size: e,
              camFollowNode: i
            },
            a = {
              target: r._mask,
              layerName: "MASK"
            };
          r._mask.active = !0, r._hash = n.ID++;
          var c = r._hash;
          r._renderingMask = !0, t.getScreenShot(a, s, (function(t) {
            r.isValid && c == r._hash ? (r._renderingMask = !1, r._mask.active = !1, t && o(t)) : t && (t.texture && t.texture.isValid && t.texture.destroy(), t.destroy())
          }))
        }, n.prototype._clearMask = function() {
          switch (this._maskType) {
            case 0:
              t.walkNode(this.node, (function(t) {
                t.layer = t.oldLayer
              })), this._rtNode && this._rtNode.removeFromParent();
              break;
            case 1:
              var e = this.getComponent(a.CC.Sprite);
              if (!e) return;
              e.customMaterial = null
          }
          this._clearRT()
        }, n.prototype._clearRT = function() {
          this._maskSf && (this._maskSf.texture && this._maskSf.texture.isValid && this._maskSf.texture.destroy(), this._maskSf.destroy(), this._maskSf = null), this._rtSf && (this._rtSf.texture && this._rtSf.texture.isValid && this._rtSf.texture.destroy(), this._rtSf.destroy(), this._rtSf = null, t.getCam("CameraPostPass").targetTexture = null), this._rtNode && (this._rtNode.destroy(), this._rtNode = null)
        }, n.prototype.onDisable = function() {
          if (!a.EDITOR) {
            this._clearRT(), this._maskReady = !1, this._spriteReady = !1;
            var t = this.getComponent(a.CC.Sprite);
            if (t && t.emitter.off("ON_LOAD_SF", this._onSfLoad, this), e[e.length - 1] == this && (e.pop(), e.length)) {
              var i = e[e.length - 1];
              i.enabled = !1, i.enabled = !0
            }
          }
        }, n
      }(cc.Component);
    n.ID = 1, __decorate([cc._decorator.property({
      type: cc.gfx.BlendFactor,
      serializable: !0
    })], n.prototype, "srcBlendFactor", void 0), __decorate([cc._decorator.property({
      type: cc.Node,
      serializable: !0
    })], n.prototype, "_mask", void 0), __decorate([cc._decorator.property({
      type: cc.Node,
      serializable: !0
    })], n.prototype, "container", void 0), t.SoftMask = n, i(n.prototype, "G.SoftMask")
  }(u || (u = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return o(e, t), e.prototype.update = function(t) {
        if (!a.EDITOR && this.speed) {
          var e = this.node.eulerAngles,
            i = e.x,
            o = e.y,
            n = e.z;
          this.node.setRotationFromEuler(i, o, n + this.speed * t)
        }
      }, e
    }(a.CC.Comp);
    t.RotateAni = e, i(e.prototype, "G.RotateAni")
  }(u || (u = {})),
  function(t) {
    var e = function(t) {
      function e() {
        var e = t.apply(this, arguments) || this;
        return e.speed = 10, e.stayTime = .5, e
      }
      return o(e, t), e.prototype.onLoad = function() {
        a.EDITOR || (this._originalPosition = this.node.getPosition(), this._originalAnchorX = this.node.getComponent(cc.UITransform).anchorX)
      }, e.prototype.onEnable = function() {
        a.EDITOR || this.node.on("size-changed", this._doScroll, this)
      }, e.prototype.onDisable = function() {
        a.EDITOR || this.node.off("size-changed", this._doScroll, this)
      }, e.prototype._doScroll = function() {
        var t = this.node,
          e = t.parent;
        if (t && e) {
          e.getComponent("cc.Mask") || e.addComponent("cc.Mask");
          var i = e.getComponent(cc.UITransform),
            o = t.getComponent(cc.UITransform);
          if (i && o) {
            var n = i.width,
              r = o.width,
              s = this._originalPosition;
            if (this._clearTween(), r > n) {
              o.anchorX = .5;
              var a = this.stayTime,
                c = this.speed,
                u = (n - r) / 2,
                h = Math.abs(u) / c,
                p = s.y,
                l = s.z,
                d = {
                  x: -u,
                  y: p,
                  z: l
                },
                f = function() {
                  t.isValid && t.setPosition(d.x, d.y, d.z)
                };
              f(), this._tween = cc.tween(d).to(h, {
                x: u,
                y: p,
                z: l
              }, {
                onUpdate: f
              }).delay(a).to(h, {
                x: -u,
                y: p,
                z: l
              }, {
                onUpdate: f
              }).delay(a).union().repeatForever().start()
            } else {
              var g = 0,
                _ = this._originalAnchorX;
              o.anchorX = _, 0 === _ ? g = -n / 2 : 1 === _ && (g = n / 2), t.setPosition(g, s.y, s.z)
            }
          }
        }
      }, e.prototype._clearTween = function() {
        this._tween && (this._tween.stop(), this._tween = null)
      }, e.prototype.onDestroy = function() {
        this._clearTween()
      }, e
    }(a.CC.Comp);
    __decorate([cc._decorator.property({
      type: cc.CCInteger,
      tooltip: "滚动速度（像素/秒）",
      serializable: !0
    })], e.prototype, "speed", void 0), __decorate([cc._decorator.property({
      type: cc.CCFloat,
      tooltip: "滚动到两端时的停留时间（秒）",
      serializable: !0
    })], e.prototype, "stayTime", void 0), t.NodeScroll = e, i(e.prototype, "G.NodeScroll")
  }(u || (u = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return o(i, e), i.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._stopPush = !1, this._stopPlay = !1, this._tid = -1
      }, i.prototype._onSkin = function() {
        this.skin.active = !1
      }, Object.defineProperty(i.prototype, "stopPush", {
        get: function() {
          return this._stopPush
        },
        set: function(t) {
          this._stopPush !== t && (this._stopPush = t, t && this.clearMarqueeData())
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "stopPlay", {
        get: function() {
          return this._stopPlay
        },
        set: function(t) {
          this._stopPlay !== t && (this._stopPlay = t, t ? (this.onEnd(), this._clearTid()) : this.playMarquee())
        },
        enumerable: !1,
        configurable: !0
      }), i.prototype._onEnter_b = function() {
        e.prototype._onEnter_b.call(this), this.onEmitter(a.emitter, "MarqueeAdd", this.checkMarquee), this._checkPlayMarquee()
      }, i.prototype.checkMarquee = function(t) {
        t && t.type == this._type && this._checkPlayMarquee()
      }, i.prototype._checkPlayMarquee = function() {
        -1 != this._tid || this.stopPlay || this.playMarquee()
      }, i.prototype.playMarquee = function() {}, i.prototype.getMarqueeData = function() {
        return t.marqueeMgr.getMarquee(this._type)
      }, i.prototype.onEnd = function() {
        this.skin && (this.skin.active = !1), t.marqueeMgr.shiftMarquee(this._type)
      }, i.prototype.clearMarqueeData = function() {
        t.marqueeMgr.clearMarquee(this._type)
      }, i.prototype._clearTid = function() {
        -1 != this._tid && (this.clearTimeout(this._tid), this._tid = -1)
      }, i.prototype.checkNextMarquee = function() {
        var t = this;
        t._clearTid(), t._tid = t.setTimeout((function() {
          t._tid = -1, t._checkPlayMarquee()
        }), 3e3)
      }, i
    }(a.CC.PWgt);
    t.PMarqueeBase = e, i(e.prototype, "G.PMarqueeBase")
  }(u || (u = {})),
  function(t) {
    var e = function(t) {
      function e() {
        var e = t.apply(this, arguments) || this;
        return e.activeUnderEscaped = !0, e
      }
      return o(e, t), e.prototype.ctor = function() {
        this._type = 1
      }, e.prototype.playMarquee = function() {
        var t = this,
          e = t.skin;
        if (t.tw.enabled) {
          if (!e.active) {
            var i = t.getMarqueeData();
            if (i) {
              t.setDataOnly({
                content: i
              }), e.active = !0;
              var o = t.findFirst("bg"),
                n = o.getComponent(cc.Layout),
                r = n.paddingLeft + n.paddingRight,
                s = t.findFirst("rt").getComponent(cc.UITransform).width,
                c = a.CC.$$scaleMode.width + s + r,
                u = {
                  x: c / 2
                },
                h = function() {
                  if (o.isValid) {
                    var t = o.getPosition();
                    o.setPosition(u.x, t.y)
                  }
                };
              t.tw.run(u, (function(e) {
                e.to(c / 100, {
                  x: -c / 2
                }, {
                  onUpdate: h
                }).call((function() {
                  t.onEnd(), t.checkNextMarquee()
                }))
              }))
            }
          }
        } else t.onEnd()
      }, e
    }(t.PMarqueeBase);
    t.PMarqueeNormal = e, i(e.prototype, "G.PMarqueeNormal")
  }(u || (u = {})),
  function(t) {
    var e = {},
      n = function(i) {
        function n() {
          var t = i.apply(this, arguments) || this;
          return t._pressedColor = cc.math.color(230, 230, 230, 255), t._enterAnimTw = null, t
        }
        return o(n, i), n.prototype._onSkin_b = function() {
          i.prototype._onSkin_b.call(this), this._skinScale = this.skin.scale.x, !this.isTouchDown && this._runIdleAni(), this._updateScanLightEffect(), this.ddWgt.on("scanLight", this._updateScanLightEffect, this)
        }, n.prototype._updateScanLightEffect = function() {
          if (!a.EDITOR) {
            if (this._scanLightEffect && this.d.scanLight) return this._scanLightEffect.node.removeComponent(t.ScanLightEffect), void(this._scanLightEffect = null);
            if (this.d.scanLight && !this._scanLightEffect)
              for (var e = 0; e < this.skin.children.length; e++) {
                var i = this.skin.children[e];
                if (i.name.indexOf("img:btn") > -1) {
                  this._scanLightEffect = i.addComponent(t.ScanLightEffect), this._scanLightEffect.speed = .1;
                  break
                }
              }
          }
        }, n.prototype.getIndexName = function() {
          return this.__className
        }, n.prototype.getTwTime = function() {
          var t = this.getIndexName(),
            i = e[t] || 0;
          return this.getBaseTime() + this.getIdxTime() * i
        }, n.prototype.getBaseTime = function() {
          return .25
        }, n.prototype.getIdxTime = function() {
          return .07
        }, n.prototype._enterAnim = function(t, i, o) {
          if (!a.EDITOR) {
            var n = this,
              r = t || {},
              s = t;
            t && !Array.isArray(t) && (s = r.opacity, i = r.x, o = r.y, r.scale && !r.scaleX && (r.scaleX = r.scale), r.scale && !r.scaleY && (r.scaleY = r.scale));
            var c = r.scaleX,
              u = r.scaleY,
              h = r.easing;
            n._rmTween();
            var p = n.getTwGrp();
            if (p) {
              var l = p.getComponent("cc.UIOpacity") || p.addComponent(cc.UIOpacity),
                d = {
                  opacity: s ? s[0] : l.opacity,
                  x: i ? i[0] : p.position.x,
                  y: o ? o[0] : p.position.y,
                  scaleX: c ? c[0] : p.scale.x,
                  scaleY: u ? u[0] : p.scale.y
                },
                f = {
                  opacity: s ? s[1] : l.opacity,
                  x: i ? i[1] || 0 : p.position.x,
                  y: o ? o[1] || 0 : p.position.y,
                  scaleX: c ? c[1] || 1 : p.scale.x,
                  scaleY: u ? u[1] || 1 : p.scale.y
                },
                g = function() {
                  p.isValid && (s && (l.opacity = d.opacity), (i || o) && p.setPosition(d.x, d.y), (c || u) && p.setScale(d.scaleX, d.scaleY))
                };
              g();
              var _ = n.getTwTime();
              n._enterAnimTw = cc.tween(d).to(_, f, {
                easing: h || cc.easing.cubicInOut,
                onUpdate: g
              }).call((function() {
                n._rmEnterTween()
              })).start();
              var m = n.getIndexName(),
                y = e[m] || 0;
              e[m] = y + 1
            }
          }
        }, n.prototype._rmTween = function() {
          if (this._enterAnimTw) {
            var t = this.getIndexName();
            if (e[t] = (e[t] || 1) - 1, this._enterAnimTw.stop(), this._enterAnimTw = null, !this.valid()) return;
            var i = this.getTwGrp();
            (i.getComponent("cc.UIOpacity") || i.addComponent(cc.UIOpacity)).opacity = 255
          }
        }, n.prototype.getTwGrp = function() {
          return this.findFirst("grp") || this.skin
        }, n.prototype._rmEnterTween = function() {
          if (this._enterAnimTw) {
            var t = this.getIndexName();
            e[t] = (e[t] || 1) - 1, this._enterAnimTw.stop(), this._enterAnimTw = null
          }
        }, Object.defineProperty(n.prototype, "isTouchDown", {
          get: function() {
            return this._isTouchDown
          },
          set: function(t) {
            this._isTouchDown = t
          },
          enumerable: !1,
          configurable: !0
        }), n.prototype._onPipeData = function(t, e, i) {
          a.EDITOR || (e.idleFx || i) && !this.isTouchDown && this._runIdleAni()
        }, n.prototype._onExit_b = function() {
          i.prototype._onExit_b.call(this), this._rmTween(), this._clearIdleAni()
        }, n.prototype._onCellExit_b = function() {
          i.prototype._onCellExit_b.call(this), this._rmTween(), this._clearIdleAni()
        }, n.prototype._runIdleAni = function() {
          var t = this,
            e = t.d.idleFx;
          if (e && t.skin && "none" != e) {
            var i = {
                y: 0,
                scale: t._skinScale
              },
              o = function() {
                t.skin.setScale(i.scale, i.scale), t.skin.setPosition(0, i.y)
              };
            switch (e) {
              case "float":
                t._clearTween(), t._tween = cc.tween(i).to(1, {
                  y: 4
                }, {
                  onUpdate: o,
                  easing: cc.easing.quadInOut
                }).to(1, {
                  y: -4
                }, {
                  onUpdate: o,
                  easing: cc.easing.quadInOut
                }).union().repeatForever().start();
                break;
              case "scale":
                t._clearTween(), t._tween = cc.tween(i).to(1, {
                  scale: 1.05 * t._skinScale
                }, {
                  onUpdate: o,
                  easing: cc.easing.quadInOut
                }).to(1, {
                  scale: .95 * t._skinScale
                }, {
                  onUpdate: o,
                  easing: cc.easing.quadInOut
                }).union().repeatForever().start()
            }
          }
        }, n.prototype._doTouchFinished = function() {
          i.prototype._doTouchFinished.call(this), this.d.mute || t.audioMgr.playAudio(t.AUDIO_TYPE.effect, 2)
        }, n.prototype._clearTween = function() {
          this._tween && (this._tween.stop(), this._tween = null)
        }, n.prototype._clearIdleAni = function() {
          this._clearTween(), !this.isTouchDown && this.skin && this.skin.isValid && (this.skin.setPosition(0, 0), this.skin.setScale(this._skinScale, this._skinScale))
        }, n.prototype._runAni = function(t) {
          switch (t && this._clearIdleAni(), this.d.clickFx) {
            case "none":
              break;
            case "dark":
              this._colorAni(t);
              break;
            case "scale":
            default:
              this._scaleAni(t)
          }
          this.isTouchDown = t, !t && this._runIdleAni()
        }, n.prototype._scaleAni = function(t) {
          i.prototype._runAni.call(this, t)
        }, n.prototype._colorAni = function(t) {
          var e = this;
          e.node.walk((function(i) {
            var o = i._uiProps && i._uiProps._uiComp;
            o && (o.color = e._getColor(t))
          }))
        }, n.prototype._getColor = function(t) {
          return t ? this._pressedColor : cc.math.Color.WHITE
        }, n
      }(a.CC.PBtn);
    t.PBtnExt = n, i(n.prototype, "G.PBtnExt"), n.join(/^Btn_/)
  }(u || (u = {})),
  function(t) {
    var e = [
        ["_lt", -120, 120],
        ["_t", 0, 120],
        ["_rt", 120, 120],
        ["_l", -120, 0],
        ["", 0, 0],
        ["_r", 120, 0],
        ["_lb", -120, -120],
        ["_b", 0, -120],
        ["_rb", 120, -120]
      ],
      n = function(t) {
        function i() {
          return null !== t && t.apply(this, arguments) || this
        }
        return o(i, t), i.prototype._onEnter_b = function() {
          t.prototype._onEnter_b.call(this), this._skinEntered && this._enterAnim_pre()
        }, i.prototype._onSkinEnter_b = function() {
          t.prototype._onSkinEnter_b.call(this), this._skinEntered = !0, this._enterAnim_pre()
        }, i.prototype._enterAnim_pre = function() {
          var t = a.CC.Wgt.isActiveInView(this.master);
          this._skinEntered && (t || !this._animPlayed) && this._enterAnim()
        }, i.prototype._enterAnim = function(t, i) {
          if (!a.EDITOR) {
            var o = this;
            o._animPlayed = !0;
            var n = [];
            if (o.node.walk((function(t) {
                t.name.startsWith("$ani") && n.push(t)
              })), n.length)
              for (var r = 0, s = 0, c = function() {
                  ++s == r && t && t()
                }, u = 0, h = [0, 1]; u < h.length; u++)
                for (var p = h[u], l = 0, d = e; l < d.length; l++)
                  for (var f = d[l], g = f[0], _ = f[1], m = f[2], y = "$ani" + (p ? "_op" : "") + g, v = function(t) {
                      if (t.name != y) return "continue";
                      var e = t.getComponent(cc.UIOpacity) || t.addComponent(cc.UIOpacity),
                        n = {},
                        s = {};
                      r++, p && (n.opacity = i ? 255 : 0, s.opacity = i ? 0 : 255), _ && (n.x = i ? 0 : _, s.x = i ? _ : 0), m && (n.y = i ? 0 : m, s.y = i ? m : 0);
                      var a = function() {
                        null != n.opacity && (e.opacity = n.opacity), t.setPosition(null != n.x ? n.x : t.position.x, null != n.y ? n.y : t.position.y)
                      };
                      o.tw.run(n, (function(t) {
                        t.to(.25, s, {
                          easing: cc.easing.quadOut,
                          onUpdate: a
                        }).call(c)
                      }))
                    }, T = 0, C = n; T < C.length; T++) v(C[T])
          }
        }, i
      }(a.CC.PWgt);
    t.PBaseUI = n, i(n.prototype, "G.PBaseUI")
  }(u || (u = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return o(e, t), e.prototype._onLoad_b = function() {
        t.prototype._onLoad_b.call(this), this.setDataOnly({
          clickFx: "none",
          mute: !0
        })
      }, e.prototype._onPipeData = function(e, i, o) {
        t.prototype._onPipeData.call(this, e, i, o), e.clickFx = "none"
      }, e.prototype._doTouchFinished = function() {}, e.prototype._onTouchEnded = function(t) {}, e.prototype._onTouchEndedAction = function() {}, e.prototype._onTouchCancel = function(t) {}, e
    }(t.PBtnExt);
    t.PBaseCell = e, i(e.prototype, "G.PBaseCell")
  }(u || (u = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return o(e, t), e.prototype._onSkin_a = function() {
        var e;
        t.prototype._onSkin_a.call(this), this._grid = null === (e = this.findFirst("lst")) || void 0 === e ? void 0 : e.getComponent(a.CC.Grid)
      }, e.prototype._onEnter_a = function() {
        t.prototype._onEnter_a.call(this), a.EDITOR || (this._onDefaultIdxChg(), this.ddWgt.once("defaultIdx", this._onDefaultIdxChg, this))
      }, e.prototype._onDefaultIdxChg = function() {
        var t = this,
          e = t.d;
        e.draggable && a.nextTick((function() {
          t.entered && t.valid() && t.gridMoveTo(e.defaultIdx || 0, 0)
        }))
      }, e.prototype._onPipeData = function(t, e, i) {
        var o = this.d,
          n = this._grid;
        e.defaultIdx && n && (n.defaultSelectedIdx = o.defaultIdx, n.refreshCfg()), e.draggable && n && (n.draggable = o.draggable, n.refreshCfg())
      }, e.prototype.setSelectedIdx = function(t, e) {
        this._grid ? e ? (this._grid.logic.unselectIdx(t), this._setDefaultIdx(-1)) : this._grid.logic.clickIdx(t) : this._setDefaultIdx(t)
      }, e.prototype.gridMoveTo = function(t, e) {
        var i;
        void 0 === e && (e = 200);
        var o = this._grid;
        if (o) {
          var n = 0 == o.direction,
            r = o.cellCfgList[0].prefab.data,
            s = r && r.getComponent(cc.UITransform);
          if (s) {
            var a = n ? s.width : s.height,
              c = (null === (i = this.data.list) || void 0 === i ? void 0 : i.length) || 0,
              u = a * c + o.rowSpacing * Math.max(c - 1, 0),
              h = o.node.getComponent(cc.UITransform),
              p = n ? h.width : h.height,
              l = Math.max(u - p, 0),
              d = Math.max(Math.min((a + o.rowSpacing) * t || 0, l), 0);
            o.logic.moveTo(0, -d, null, e)
          }
        }
      }, e.prototype._onTabClick = function(t, e) {
        this._runTrigger("onTabClick", {
          index: t,
          item: e,
          grid: this._grid
        }), this._setDefaultIdx(t)
      }, e.prototype._setDefaultIdx = function(t) {
        this.setDataOnly({
          defaultIdx: t
        })
      }, e
    }(a.CC.PWgt);
    t.PTabMenu = e, i(e.prototype, "G.PTabMenu"), e.join(/^TabMenu_/)
  }(u || (u = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return o(i, e), i.prototype.skipTween = function(t) {
        this._skipTween = t
      }, i.prototype._onEnter = function() {
        if (!a.EDITOR) {
          var e = this,
            i = e.d,
            o = i.data,
            n = i.isOpen,
            r = i.isGray;
          if (void 0 === n) {
            var s = !0;
            o && o.openId && (s = t.sysOpenCtrl.isOpen(o.openId)), e.setDataOnly({
              isOpen: s
            })
          }
          var c = e.findFirst("selected");
          if (c) {
            var u = c.getComponent("cc.UIOpacity") || c.addComponent(cc.UIOpacity);
            u.opacity = 0, a.nextTick((function() {
              e.entered && e.valid() && (e.d.$$selected && (u.opacity = 255), e.ddWgt.on("$$selected", e._doSelect, e))
            }))
          }
          void 0 !== r && (e.ddWgt.on("isGray", e._onSetGray, e), e._onSetGray())
        }
      }, i.prototype._onSetGray = function() {
        var e = this.d.isGray;
        t.UT.setGray(this.skin, e)
      }, i.prototype.doCellTween = function(e) {
        if (e) {
          t.audioMgr.playAudio(t.AUDIO_TYPE.effect, 73);
          var i = this.findFirst("grp_scale");
          i && (this.tw.rmByTarget(i), i.setScale(1, .8), this.tw.run(i, (function(t) {
            t.to(.3, {
              scale: cc.math.Vec3.ONE
            }, {
              easing: cc.easing.quadOut
            })
          }))), this._doOpacityTween(!0)
        } else this._doOpacityTween(!1)
      }, i.prototype._doOpacityTween = function(t, e) {
        void 0 === e && (e = .2);
        var i = this.findFirst("selected");
        if (i) {
          var o = i.getComponent(cc.UIOpacity) || i.addComponent(cc.UIOpacity);
          o.opacity = t ? 0 : 255, this.tw.rmByTarget(o), this.tw.run(o, (function(i) {
            i.to(e, {
              opacity: t ? 255 : 0
            }, {
              easing: cc.easing.quadIn
            })
          }))
        }
      }, i.prototype._doSelect = function() {
        var t = this.d,
          e = t.isGray,
          i = t.isOpen;
        !e && i && (this._skipTween ? this._skipTween = !1 : this.doCellTween(this.d.$$selected))
      }, i
    }(a.CC.PWgt);
    t.PTabCell = e, i(e.prototype, "G.PTabCell"), e.join("TabMenuCell"), e.join(/^TabMenuCell_/)
  }(u || (u = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return o(i, e), Object.defineProperty(i.prototype, "mask", {
        set: function(t) {
          t && !this._maskNode && this._addMaskNode(), t ? this._showMask() : this._rmMask()
        },
        enumerable: !1,
        configurable: !0
      }), i.prototype._onLoad = function() {
        var t = this.d,
          e = t.$$mask,
          i = t.$$autoCloseOutside,
          o = t.$$blur,
          n = t.$$anim,
          r = {};
        null == e && (r.$$mask = !0), null == i && (r.$$autoCloseOutside = !0), null == o && (r.$$blur = !0), null == n && (r.$$anim = !0), this.setDataOnly(r), this._anim = !!this.d.$$anim
      }, i.prototype._onSkin_b = function() {
        e.prototype._onSkin_b.call(this), this._wgt = this.getComp(a.CC.Wgt), this.playOpenAudio()
      }, i.prototype._onEnter_b = function() {
        e.prototype._onEnter_b.call(this), a.EDITOR || a.emitter.emit("HomeUIVsb", {
          isShow: !1
        })
      }, i.prototype._onSkinEnter_b = function() {
        if (e.prototype._onSkinEnter_b.call(this), !a.EDITOR) {
          var t = this.d;
          this.mask = t.$$mask, this._skinUIOpacity = this.skin.getComponent("cc.UIOpacity") || this.skin.addComponent("cc.UIOpacity"), this._adaptScreen(), this._anim ? this._openAnim() : this._onAnimEnd(), (this.findFirst("$block") || this.skin).addComponent(a.CC.ClickListener).listener = function() {}, this._enterTime = cc.game.totalTime
        }
      }, i.prototype._adaptScreen = function() {
        var t = this.skin.getComponent("cc.Widget");
        if (t) {
          var e = this.skin.getComponent("cc.UITransform") || this.skin.addComponent("cc.UITransform"),
            i = a.CC.$$scaleMode;
          e.height = i.height / i.maxLength * e.height, t.enabled = !1
        }
      }, i.prototype._openAnim = function() {
        var t = this;
        t._animState = 1, t._skinUIOpacity.opacity = 0;
        var e = {
          scale: .8,
          alpha: 0
        };
        (t._tweenSkin = cc.tween(e)).to(.25, {
          scale: 1,
          alpha: 255
        }, {
          easing: cc.easing.backOut,
          onUpdate: function() {
            t.skin.setScale(e.scale, e.scale), t._skinUIOpacity.opacity = e.alpha
          },
          onComplete: function() {
            t._animState = 2, t._onAnimEnd()
          }
        }).start()
      }, i.prototype._closeAnim = function(t) {
        var e = this;
        if (e.skin && e.skin.isValid) {
          e._animState = 3;
          var i = {
            scale: e.skin.scale.x,
            alpha: e._skinUIOpacity.opacity
          };
          e._tweenSkin && e._tweenSkin.stop(), (e._tweenSkin = cc.tween(i)).to(.1, {
            scale: .8,
            alpha: 0
          }, {
            easing: cc.easing.quadIn,
            onUpdate: function() {
              e.skin.setScale(i.scale, i.scale), e._skinUIOpacity.opacity = i.alpha
            },
            onComplete: function() {
              e._animState = 4, e._doClose(t)
            }
          }).start()
        } else e._doClose(t)
      }, i.prototype._onAnimEnd = function() {}, i.prototype._onPipeData = function(t, e, i) {}, i.prototype._addBlur = function() {
        var e = this;
        if (!e._blurNode) {
          var i = e._wgt.tray.scene.node,
            o = cc.view.getVisibleSize(),
            n = o.width < 640 ? o.width : 640,
            r = o.height < 1440 ? o.height : 1440;
          r = r < 1030 ? 1030 : r, r += 8, t.blurUtil.blur(i, e.node, (function(t) {
            e.valid() && (e._blurNode = t)
          }), n, r)
        }
      }, i.prototype._hideBlur = function() {
        var t = this;
        if (t._blurNode) {
          var e = t._blurNode.getComponent("cc.UIOpacity"),
            i = {
              alpha: e.opacity
            };
          t.tw.rm(t._tweenBlur), t.tw.run(i, (function(o) {
            t._tweenBlur = o, o.to(.1, {
              alpha: 0
            }, {
              onUpdate: function() {
                return e.opacity = i.alpha
              }
            })
          }))
        }
      }, i.prototype._addMaskNode = function() {
        if (!a.EDITOR) {
          this._maskNode = this.findFirst("maskNode") || new cc.Node, this._maskNode.name = "maskNode", this.node.insertChild(this._maskNode, 0);
          var t = this._maskNode.addComponent(a.CC.ClickListener);
          t.listener = this._tap_maskNode, t.ctx = this;
          var e = this._maskNode.getComponent(cc.UITransform) || this._maskNode.addComponent(cc.UITransform),
            i = cc.view.getVisibleSize(),
            o = Math.max(i.height, 1030);
          e.setContentSize(i.width, o)
        }
      }, i.prototype._showMask = function() {
        if (!a.EDITOR) {
          var t = this;
          t._maskNode.active = !0;
          var e = t._maskNode.addComponent(a.CC.Sprite);
          e.source = "img_splash", e.color = cc.math.color(0, 0, 0, 150);
          var i = t._maskNode.getComponent("cc.UIOpacity") || t._maskNode.addComponent("cc.UIOpacity");
          i.opacity = 0, t.tw.run(i, (function(e) {
            t._tweenMask = e, e.to(.15, {
              opacity: 255
            })
          }))
        }
      }, i.prototype._hideMask = function(t, e) {
        var i = this;
        if (i._maskNode && i._maskNode.isValid && i._maskNode.getComponent(a.CC.Sprite)) {
          var o = i._maskNode.getComponent("cc.UIOpacity") || i._maskNode.addComponent("cc.UIOpacity");
          i.tw.rm(i._tweenMask), i.tw.run(o, (function(o) {
            i._tweenMask = o, o.to(.1, {
              opacity: 0
            }, {
              onComplete: function() {
                return t && t.call(e)
              }
            })
          }))
        }
      }, i.prototype._rmMask = function() {
        var t = this._maskNode && this._maskNode.getComponent(cc.Sprite);
        t && t.destroy()
      }, i.prototype._tap_maskNode = function() {
        this.d.$$autoCloseOutside && this.close()
      }, i.prototype._tap_btn_close = function() {
        this.close()
      }, i.prototype.close = function(t) {
        if (this._anim && this._animState < 4) {
          if (3 == this._animState) return;
          this._hideMask(), this._closeAnim(t)
        } else this._doClose(t)
      }, i.prototype._doClose = function(i) {
        e.prototype.close.call(this, i), this.playCloseAudio(), a.emitter.emit("DlgClose", this.master.uiId), t.uiMgr.curScene && "PHomeScene" == t.uiMgr.curScene.proxy.__className && !t.UT.hasDlg([], ["PStoryUI"]) && a.emitter.emit("HomeUIVsb", {
          isShow: !0
        })
      }, i.prototype._onClose = function() {
        if (this._blurNode) {
          var t = this._blurNode.getComponent(cc.Sprite);
          t.spriteFrame && t.spriteFrame.texture && (t.spriteFrame.texture.destroy(), this._blurNode.destroy()), this._blurNode = null
        }
        this.d.closeCb && this.d.closeCb.call(this.d.ctx)
      }, i.prototype.playOpenAudio = function() {
        t.audioMgr.playAudio(t.AUDIO_TYPE.effect, 69, null, {
          moduleName: this.master.uiId
        })
      }, i.prototype.playCloseAudio = function() {
        t.audioMgr.playAudio(t.AUDIO_TYPE.effect, 70, null, {
          moduleName: this.master.uiId
        })
      }, i.prototype.dtor_b = function() {
        e.prototype.dtor_b.call(this), this._tweenSkin && (this._tweenSkin.stop(), this._tweenSkin = null)
      }, i
    }(a.CC.PWgt);
    t.PBaseDlg = e, i(e.prototype, "G.PBaseDlg")
  }(u || (u = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return o(e, t), e.prototype._onSkinEnter_b = function() {
        if (t.prototype._onSkinEnter_b.call(this), !a.EDITOR) {
          for (var e = this, i = e._initCount, o = function(t) {
              var i = e.findFirst("img_step" + t);
              if (!i) return "continue";
              a.CC.helper.setOpacity(i, 0);
              var o = i.position,
                n = o.y;
              i.setPosition(o.x, n + 100, 0);
              var r = {
                  y: n + 100,
                  opacity: 0
                },
                s = function() {
                  var i = e.findFirst("img_step" + t);
                  a.CC.helper.setOpacity(i, r.opacity), i.setPosition(o.x, r.y, 0)
                };
              e.tw.run(r, (function(i) {
                i.delay(.2 * t * 2).to(.3, {
                  y: n,
                  opacity: 255
                }, {
                  onUpdate: s,
                  onComplete: function() {
                    e.valid() && e._onStepAniEnd(t)
                  }
                })
              }))
            }, n = 0; n < i; n++) o(n);
          var r = function(t) {
            var i = e.findFirst("img_arrow" + t);
            if (!i) return "continue";
            a.CC.helper.setOpacity(i, 0);
            var o = i.position,
              n = {
                x: o.x,
                y: o.y,
                opacity: 255
              },
              r = {
                x: o.x + (t % 2 == 0 ? -50 : 50),
                y: o.y + 50,
                opacity: 0
              };
            e.tw.run(r, (function(e) {
              e.delay(.2 * (2 * t + 1)).to(.3, n, {
                onUpdate: function() {
                  i.isValid && (a.CC.helper.setOpacity(i, r.opacity), i.setPosition(r.x, r.y))
                }
              })
            }))
          };
          for (n = 0; n < i - 1; n++) r(n)
        }
      }, e.prototype._onStepAniEnd = function(t) {}, e
    }(t.PBaseDlg);
    t.PStepBaseDlg = e, i(e.prototype, "G.PStepBaseDlg")
  }(u || (u = {})),
  function(e) {
    var n = function(i) {
      function n() {
        var t = i.apply(this, arguments) || this;
        return t._photoNodeName = "photo_node", t._tCaptureNodeName = "content_node", t._saveSuccessTip = 2709, t
      }
      return o(n, i), n.prototype._onEnter_a = function() {
        i.prototype._onEnter_a.call(this);
        var t = this.findFirst(this._photoNodeName);
        t ? (t.getComponent(cc.Sprite) || t.addComponent(cc.Sprite)).spriteFrame = this.d.sp : console.warn("PPhotoBaseDlg节点" + this._photoNodeName + "不存在")
      }, n.prototype._saveImage = function() {
        var i = this;
        e.UT.isWx() ? e.UT.sdkRun("showAuthBtn", {
          type: "saveImageToLocal",
          left: 0,
          top: 0,
          width: 0,
          height: 0,
          onAuth: function(e) {
            t.rmAuthBtn(e.btnId), i._saveImageToLocal()
          }
        }, (function(t, e) {
          !t && i._saveImageToLocal()
        })) : i._saveImageToLocal()
      }, n.prototype._saveImageToLocal = function() {
        this._screenShot((function(t) {
          if (t) {
            var i = {
              param: {
                base64: t
              }
            };
            e.UT.sdkRun("saveImageToLocal", i)
          }
        }))
      }, n.prototype._screenShot = function(t) {
        var i = this;
        if (i._base64) t(i._base64);
        else {
          var o = i.findFirst(i._tCaptureNodeName);
          if (o) {
            var n = o.getComponent(cc.UITransform),
              r = o.scale.x,
              s = {
                size: {
                  width: n.width * r,
                  height: n.height * r
                }
              },
              c = {
                target: o
              };
            e.getScreenShot(c, s, (function(o) {
              var n = o.texture,
                r = e.texture2Base64(n);
              t(r), i._base64 = r, o.texture && o.texture.isValid && o.texture.destroy(), o && o.destroy(), a.MSG.show(i._saveSuccessTip), i.close()
            }))
          } else console.warn("PPhotoBaseDlg目标截图节点" + i._tCaptureNodeName + "不存在")
        }
      }, n.prototype._tap_btn_save = function() {
        this._onPhoto || (this._onPhoto = !0, this._saveImage())
      }, n.prototype._tap_btn_share = function() {
        a.MSG.show("TODO 分享图片"), this.close()
      }, n
    }(e.PBaseDlg);
    e.PPhotoBaseDlg = n, i(n.prototype, "G.PPhotoBaseDlg")
  }(u || (u = {})),
  function(t) {
    ! function(t) {
      ! function(t) {
        ! function(t) {
          t[t.left = 1] = "left", t[t.right = 0] = "right"
        }(t.ClosePosType || (t.ClosePosType = {}))
      }(t.PDlgBg || (t.PDlgBg = {}))
    }(t.NS || (t.NS = {}));
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return o(e, t), e.prototype._onShow_b = function() {
        t.prototype._onShow_b.call(this)
      }, e.prototype._onCustomHelp = function() {
        this._runTrigger("onCustomHelp")
      }, e.prototype._tap_btn_close = function() {
        this.master.owner.proxy.close()
      }, e
    }(a.CC.PWgt);
    t.PDlgBg = e, i(e.prototype, "G.PDlgBg"), e.join("DlgBg_0"), e.join("DlgBg_1")
  }(u || (u = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return o(i, e), i.prototype._onEnter = function() {
        this.ddWgt.on("icoFrm", this._refreshIcoFrm, this), this.ddWgt.on("ico", this._refreshIco, this), this._refreshIcoFrm()
      }, i.prototype._refreshIco = function() {
        "0" == this.d.ico && this.setDataOnly({
          ico: t.D.m_c_head().$def
        })
      }, i.prototype._refreshIcoFrm = function() {
        var t = this.d.icoFrm,
          e = t && Number(t) || a.D.getMCfg("c_chatHeadRim").initialHeadRim,
          i = a.D.get("c_chatHeadRim", e);
        if (i) {
          var o = i.spId;
          o && this.setDataOnly({
            $$icoFrmSp: "eff_" + o
          }), this.setDataOnly({
            $$isShowSp: !!o
          })
        }
      }, i.prototype._tap_touchArea = function() {
        var e = this.d.uid;
        e && e != t.usrCtrl.d.id && t.UT.showUsrInfo(e)
      }, i
    }(a.CC.PWgt);
    t.PUsrIco = e, i(e.prototype, "G.PUsrIco")
  }(u || (u = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return o(i, e), i.prototype._onShow_b = function() {
        t.UiStack.createSceneBranch(this.__className), this.node.name = this.__className
      }, i
    }(a.CC.PUIScene);
    t.PBaseScene = e, i(e.prototype, "G.PBaseScene")
  }(u || (u = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return o(e, t), e.prototype._onEnter_b = function() {
        t.prototype._onEnter_b.call(this), a.EDITOR
      }, e.prototype._onClose_a = function() {
        t.prototype._onClose_a.call(this), a.EDITOR
      }, e
    }(t.PBaseDlg);
    t.PopUpDlg = e, i(e.prototype, "G.PopUpDlg")
  }(u || (u = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return o(i, e), i.prototype._onEnter_b = function() {
        var e;
        if (!a.EDITOR) {
          var i = this.node.getComponent(t.Swiper);
          this._itemRenderPrefab = i.prefabSwiperItem, this._itemDotPrefab = i.prefabSwiperDotItem, this._needAutoMove = i.needAutoMove, this._loop = i.loop, this._dotSource = i.dotSource, this._lbl_page = null === (e = null == i ? void 0 : i.lbl_page) || void 0 === e ? void 0 : e.getComponent(cc.Label);
          var o, n = i.touchable,
            r = this._btn_left = i.btn_left,
            s = this._btn_right = i.btn_right;
          r && ((o = r.addComponent(a.CC.ClickListener)).listener = this._tap_btn_left, o.ctx = this), s && ((o = s.addComponent(a.CC.ClickListener)).listener = this._tap_btn_right, o.ctx = this), this.onEmitter(a.emitter, "SwiperDotClick", this.onClickDot), this.grp_container = this.findFirst("grp_container"), this.grp_dot = i.dotContainer, this.grp_unTouch = this.findFirst("grp_unTouch"), this.grp_unTouch.active = !1;
          var c = this.scroll = this.findFirst("scroll");
          n && (c.on(cc.Node.EventType.TOUCH_START, this.onTouchBegin, this, !0), c.on(cc.Node.EventType.TOUCH_MOVE, this.onTouchMove, this, !0), c.on(cc.Node.EventType.TOUCH_CANCEL, this.onTouchEnd, this, !0), c.on(cc.Node.EventType.TOUCH_END, this.onTouchEnd, this, !0)), c.getComponent("cc.Mask").alphaThreshold = 0;
          var u = this.node.getComponent(cc.UITransform);
          this._pageWidth = u.width;
          var h = this.grp_container.getComponent(cc.UITransform);
          h.width = u.width, h.height = u.height, this._tempMoveVec2 = new cc.math.Vec2, this.isScrolling = !1, this._hasMove = !1, this._touchId = void 0, this.ddWgt.on("dataList", this.refreshList, this), this.refreshList()
        }
      }, i.prototype.refreshList = function() {
        var t = this.data.dataList;
        if (t) {
          for (var e = this.checkReset(), i = 0, o = t.length; i < o; i++) t[i].__id__ = i;
          this._dataList = t || [], e ? this.reset() : this.resetItemsPos()
        }
      }, i.prototype.startAutoMove = function() {
        this._needAutoMove && (this.stopAutoMove(), this._dataList && this._dataList.length > 1 && (this._tid = this.setInterval(this.onInterval, this, 5e3)))
      }, i.prototype.stopAutoMove = function() {
        this.clearInterval(this._tid), this._tid = null
      }, i.prototype.onInterval = function() {
        var t = this.selIdx + 1 >= this._dataList.length ? 0 : this.selIdx + 1;
        this._touchEndTime = a.DATE.date(), this.scrollToIdx(t), a.emitter.emit("SwiperPosChg", {
          index: t,
          hashCode: this.hashCode
        })
      }, i.prototype.getItemData = function(t) {
        return this._dataList[t]
      }, i.prototype.reset = function() {
        var t = this;
        t._items || (t._items = []);
        var e = t.grp_dot;
        e && e.removeAllChildren();
        for (var i = t._dataList.length, o = 0; o < i; o++) {
          if (o < 2) {
            if (!t._items[o]) {
              var n = new cc.Node("swiperItem" + o),
                r = t._itemRenderPrefab.data.getComponent(cc.UITransform);
              (c = n.addComponent(cc.UITransform)).width = r.width, c.height = r.height, (u = n.addComponent(a.CC.Wgt)).setPrefab(t._itemRenderPrefab), t._items[o] = n
            }
            var s = t._items[o];
            s.setPosition(t._pageWidth * o, 0), s.parent ? s.setSiblingIndex(o) : t.grp_container.addChild(s)
          }
          var c, u;
          if (e && t._itemDotPrefab && i > 1) n = new cc.Node("dot" + o), r = t._itemDotPrefab.data.getComponent(cc.UITransform), (c = n.addComponent(cc.UITransform)).width = r.width, c.height = r.height, (u = n.addComponent(a.CC.Wgt)).setPrefab(t._itemDotPrefab), u.setDataOnly({
            index: o,
            initSelIdx: 0,
            dotSource: t._dotSource,
            hashCode: t.hashCode
          }), e.addChild(n)
        }
        var h = 0,
          p = t.data.pageIdx;
        null != p && (h = p >= t._dataList.length ? 0 : p, delete t.data.pageIdx), t.scrollToPos(h, 0, 0, (function() {
          t.resetItemsPos()
        }))
      }, i.prototype.checkReset = function() {
        if (null != this.d.pageIdx && this.d.pageIdx != this.selIdx) return !0;
        var t = this.d.dataList || [],
          e = this._dataList;
        return !e || e.length != t.length
      }, i.prototype.checkBtnPageVsb = function() {
        var t = this._btn_left,
          e = this._btn_right;
        if (t && e) {
          var i = this._dataList;
          if (!i || i.length <= 1) return t.active = !1, void(e.active = !1);
          this._loop || (t.active = this.selIdx > 0, e.active = this.selIdx < i.length - 1)
        }
      }, i.prototype.refPage = function() {
        this._lbl_page && (this._lbl_page.string = this.selIdx + 1 + "/" + this._dataList.length)
      }, i.prototype.getSelData = function() {
        return this._dataList[this.selIdx]
      }, i.prototype.scrollToIdx = function(t, e, i, o) {
        if (void 0 === e && (e = .3), this.selIdx == t || !this._items) return i && i.call(o), void(this.d.scrollEndCb && this.d.scrollEndCb.call(this.d.scrollEndCtx, this.getSelData(), this.selIdx));
        if (this.isScrolling) console.log("滚动中");
        else {
          this._touchEndTime = a.DATE.date();
          var n = this._pageWidth,
            r = t > this.selIdx ? 1 : -1;
          t >= this._dataList.length && (t = 0), t < 0 && (t = this._dataList.length - 1);
          for (var s = this._curItemIdx, c = 0; c < this._items.length; c++) {
            var u = this._items[c],
              h = s == c ? 0 : n * r;
            if (u.setPosition(h, 0), s != c) {
              var p = u.getComponent(a.CC.Wgt),
                l = this.getItemData(t);
              p.data.__id__ != l.__id__ && p.setDataOnly(l)
            }
          }
          this.grp_container.setPosition(0, 0), this._curItemIdx = 0 == s ? 1 : 0, this.scrollToPos(t, n * r * -1, e, i, o)
        }
      }, i.prototype.scrollToPos = function(t, e, i, o, n) {
        void 0 === i && (i = .3);
        var r = this;
        r.selIdx = t, r.grp_unTouch.active = !0, r.isScrolling = !0;
        for (var s = r._items, c = 0; c < s.length; c++) s[c].visible = !0;

        function u() {
          r.grp_unTouch.active = !1, r.isScrolling = !1;
          var t = r._curItemIdx,
            e = s[0 == t ? 1 : 0];
          e && (e.visible = !1), o && o.call(n), r.d.scrollEndCb && r.d.scrollEndCb.call(r.d.scrollEndCtx, r.getSelData(), r.selIdx)
        }
        r.checkBtnPageVsb(), r.refPage(), a.emitter.emit("SwiperPosChg", {
          index: r.selIdx,
          hashCode: r.hashCode
        }), cc.Tween.stopAllByTarget(r.grp_container), 0 == i ? (r.grp_container.setPosition(e, 0), u()) : cc.tween(r.grp_container).to(i, {
          position: new cc.math.Vec3(e, 0, 0)
        }).call((function() {
          u()
        })).start()
      }, i.prototype.resetItemsPos = function() {
        this.startAutoMove();
        for (var t = this.selIdx || 0, e = this._items, i = 0; i < e.length; i++) {
          var o = e[i];
          o.setPosition(this._pageWidth * i - 0, 0);
          var n = 0 == i ? t : t + 1 >= this._dataList.length ? 0 : t + 1;
          o.getComponent(a.CC.Wgt).setDataOnly(this.getItemData(n)), e[i].visible = 0 == i
        }
        this._curItemIdx = 0, this.grp_container.setPosition(0, 0)
      }, i.prototype.onClickDot = function(t) {
        if (t.hashCode == this.hashCode) {
          var e = null == this.d.tweenTimeOnClickBtn ? .3 : this.d.tweenTimeOnClickBtn;
          this.scrollToIdx(t.index, e)
        }
      }, i.prototype.onTouchBegin = function(t) {
        var e = t.getID();
        if (void 0 === this._touchId || this._touchId == e) {
          if (!this._isTouchLocked() && (this._touchId = e, this._dataList && !(this._dataList.length <= 1) && (this.stopAutoMove(), !(this._touchEndTime && a.DATE.minus(a.DATE.date(), this._touchEndTime) < 300)))) {
            cc.Tween.stopAllByTarget(this.grp_container);
            var i = t.getUILocation();
            this._touchBeginX = i.x, this._touchBeginY = i.y, this._touchMoveX = null, this._touchStartTime = a.DATE.date()
          }
        } else console.warn("轮播图不允许多指操作")
      }, i.prototype.onTouchMove = function(t) {
        var e = t.getID();
        if ((void 0 === this._touchId || this._touchId == e) && !this._isTouchLocked()) {
          var i = this._dataList;
          if (i && !(i.length <= 1) && this._touchStartTime) {
            var o = t.getUILocation(this._tempMoveVec2).x;
            if (this._touchMoveX || (this._touchMoveX = this._touchBeginX), this._loop || !(0 == this.selIdx && this._touchBeginX < o || this.selIdx == i.length - 1 && this._touchBeginX > o)) {
              var n;
              Math.abs(o - this._touchBeginX) > 10 && (this._hasMove = !0), this.grp_container.setPosition(this.grp_container.position.x + (o - this._touchMoveX), 0);
              var r = this._curItemIdx,
                s = 0 == r ? 1 : 0,
                c = this._items,
                u = c[r],
                h = c[s];
              o > this._touchBeginX ? (n = this.selIdx - 1, h.setPosition(u.position.x - this._pageWidth, 0)) : (n = this.selIdx + 1, h.setPosition(u.position.x + this._pageWidth, 0)), n >= i.length && (n = 0), n < 0 && (n = i.length - 1);
              var p = h.getComponent(a.CC.Wgt),
                l = this.getItemData(n);
              p.data.__id__ != l.__id__ && p.setDataOnly(l), h.visible = !0, this._touchMoveX = o, this.isScrolling = !0
            }
          }
        }
      }, i.prototype.onTouchEnd = function(t) {
        var e = t.getID();
        if ((void 0 === this._touchId || this._touchId == e) && !this._isTouchLocked()) {
          this._hasMove && (t.propagationStopped = !0), this._hasMove = !1;
          var i = this._dataList;
          if (!i || i.length <= 1 || !this._touchStartTime) this.isScrolling = !1;
          else {
            this.startAutoMove();
            var o = t.getUILocation(),
              n = o.x,
              r = o.y;
            if (!this._loop && (0 == this.selIdx && this._touchBeginX < n || this.selIdx == i.length - 1 && this._touchBeginX > n)) return this._touchStartTime = null, void(this.isScrolling = !1);
            this._touchEndTime = a.DATE.date();
            var s = this.selIdx,
              c = Math.abs(n - this._touchBeginX);
            if (this._touchBeginX != n && (c > .1 * this._pageWidth && a.DATE.minus(this._touchEndTime, this._touchStartTime) < 500 || c > .5 * this._pageWidth) && (s = this._touchBeginX < n ? this.selIdx - 1 : this.selIdx + 1), s < 0 && (s = i.length - 1), s > i.length - 1 && (s = 0), this._touchBeginX != n || this._touchBeginY != r) {
              s != this.selIdx && (this._curItemIdx = 0 == this._curItemIdx ? 1 : 0);
              var u = this._items[this._curItemIdx].position.x;
              this.scrollToPos(s, -u)
            } else this.isScrolling = !1;
            this._touchStartTime = null, this._touchId = void 0
          }
        }
      }, i.prototype._tap_btn_left = function() {
        if (!this.d.onPreClickBtnLeft || this.d.onPreClickBtnLeft(this.selIdx)) {
          var t = null == this.d.tweenTimeOnClickBtn ? .3 : this.d.tweenTimeOnClickBtn;
          this.scrollToIdx(this.selIdx - 1, t)
        }
      }, i.prototype._tap_btn_right = function() {
        if (!this.d.onPreClickBtnRight || this.d.onPreClickBtnRight(this.selIdx)) {
          var t = null == this.d.tweenTimeOnClickBtn ? .3 : this.d.tweenTimeOnClickBtn;
          this.scrollToIdx(this.selIdx + 1, t)
        }
      }, Object.defineProperty(i.prototype, "curItemNode", {
        get: function() {
          return this._items ? this._items[this._curItemIdx] : null
        },
        enumerable: !1,
        configurable: !0
      }), i.prototype.getItemNodes = function() {
        return this._items
      }, i.prototype._onExit = function() {
        if (!a.EDITOR) {
          cc.Tween.stopAllByTarget(this.grp_container);
          var t = this.scroll;
          t.off(cc.Node.EventType.TOUCH_START, this.onTouchBegin, this, !0), t.off(cc.Node.EventType.TOUCH_MOVE, this.onTouchMove, this, !0), t.off(cc.Node.EventType.TOUCH_CANCEL, this.onTouchEnd, this, !0), t.off(cc.Node.EventType.TOUCH_END, this.onTouchEnd, this, !0), this._btn_left = null, this._btn_right = null, this._lbl_page = null, this._tempMoveVec2 = null, this._touchLocked = !1
        }
      }, i.prototype._onDestroy = function() {
        this._dataList = null
      }, i.prototype._isTouchLocked = function() {
        return !!this._touchLocked
      }, i.prototype.setTouchLocked = function(t) {
        this._touchLocked = t
      }, i
    }(a.CC.PWgt);
    t.PSwiper = e, i(e.prototype, "G.PSwiper")
  }(u || (u = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return o(e, t), e
    }(a.CC.PWgt);
    t.PSwiperItemBase = e, i(e.prototype, "G.PSwiperItemBase")
  }(u || (u = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return o(e, t), e.prototype._onEnter_b = function() {
        t.prototype._onEnter_b.call(this), this.ico_dot = this.findFirst("ico_dot"), this.ico_bg = this.findFirst("ico_bg"), this.ddWgt.on("index", this.refUI, this), this.refUI(), this.onEmitter(a.emitter, "SwiperPosChg", this.onClickDot)
      }, e.prototype.refUI = function() {
        var t = this.data;
        void 0 !== t.index && (this.ico_dot.active = t.index == t.initSelIdx)
      }, e.prototype.onClickDot = function(t) {
        var e = this.data;
        e.hashCode == t.hashCode && (this.ico_dot.active = e.index == t.index)
      }, e.prototype._tap_grp_dot = function() {
        a.emitter.emit("SwiperDotClick", {
          index: this.data.index,
          hashCode: this.data.hashCode
        })
      }, e
    }(a.CC.PWgt);
    t.PSwiperDot = e, i(e.prototype, "G.PSwiperDot"), e.join(/^SwiperDot_/)
  }(u || (u = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return o(i, e), i.create = function(t, e) {
        var i = this.RES_PATH;
        if (!i) throw new Error("RES_PATH is not defined");
        var o = new cc.Node;
        o.addComponent(cc.UITransform);
        var n = o.addComponent(a.CC.Wgt),
          r = i + ".prefab";
        return a.R.load(r, (function() {
          var t = a.R.get(r);
          n._setPrefab(t), e && e(n.proxy)
        })), t && t.addChild(o), n
      }, i.show = function(e) {
        var i = this.RES_PATH;
        if (!i) throw new Error("RES_PATH is not defined");
        e || (e = {}), e.tray || (e.tray = "msg");
        var o = e.cb,
          n = e.pos,
          r = e.worldPos,
          s = (e.tray, e.ext);
        e.cb = function(t, e) {
          if (o && o(t, e), !t && e.node.isValid) {
            if (r) {
              var i = e.node.parent.getComponent(cc.UITransform),
                s = e.wgt.skin.getComponent(cc.UITransform);
              n = i.convertToNodeSpaceAR(r, n);
              var a = cc.view.getVisibleSize();
              n.x = Math.min(n.x, .5 * a.width - s.width * (1 - s.anchorX))
            }
            if (n && e) {
              var c = e && e.wgt && e.wgt.skin;
              if (!c) return;
              c.setPosition(n)
            }
          }
        }, s && (e.data || (e.data = {}), e.data.ext = s), t.uiMgr.show(i, e)
      }, i.prototype._onSkin_a = function() {
        e.prototype._onSkin_a.call(this), a.EDITOR || (this._skinUITrans = this.skin.getComponent(cc.UITransform), this.onEmitter(a.emitter, "TOUCH_SCREEN_START", this._onTouchStart), this.skin.addComponent(a.CC.ClickListener).listener = function() {})
      }, i.prototype._onTouchStart = function(t) {
        var e = t.getLocation();
        this._skinUITrans.hitTest(e, t.windowId) || this._onTouchOutside()
      }, i.prototype._onTouchOutside = function() {
        this.close()
      }, i
    }(a.CC.PWgt);
    t.PBasePopupMenu = e, i(e.prototype, "G.PBasePopupMenu")
  }(u || (u = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return o(i, e), i.prototype._onLoad_b = function() {
        e.prototype._onLoad_b.call(this), this.setDataOnly({
          $$blur: !1
        })
      }, i.prototype._onEnter = function() {
        var e;
        if (!a.EDITOR) {
          var i = this.d,
            o = i.helpId,
            n = i.extData,
            r = t.D.c_help(o),
            s = r.help;
          n && n.length > 0 && (s = (e = a.STR).fmt.apply(e, __spreadArrays([r.help], n))), this.setDataOnly({
            $$title: r.system,
            $$content: s
          })
        }
      }, i
    }(t.PBaseDlg);
    t.PHelpDlg = e, i(e.prototype, "G.PHelpDlg")
  }(u || (u = {})),
  function(t) {
    var e;
    ! function(t) {
      ! function(t) {
        ! function(t) {
          t[t.NOAGAIN = 1] = "NOAGAIN", t[t.CANCEL = 2] = "CANCEL", t[t.CONFIRM = 4] = "CONFIRM"
        }(t.BtnType || (t.BtnType = {}))
      }(t.PConfirmDlg || (t.PConfirmDlg = {}))
    }(e = t.NS || (t.NS = {}));
    var n = function(i) {
      function n() {
        return null !== i && i.apply(this, arguments) || this
      }
      return o(n, i), n.prototype._onLoad_b = function() {
        i.prototype._onLoad_b.call(this), this.setDataOnly({
          $$blur: !1,
          $$autoCloseOutside: !1
        })
      }, n.prototype._onEnter = function() {
        var i = this.d,
          o = i.msg,
          n = i.btnMask,
          r = (i.hideClose, {
            $$vsbNoAgain: n & e.PConfirmDlg.BtnType.NOAGAIN,
            $$vsbCancel: n & e.PConfirmDlg.BtnType.CANCEL,
            $$vsbConfirm: n & e.PConfirmDlg.BtnType.CONFIRM
          });
        if (o) {
          var s = a.D.get("c_msgCode", o.code);
          r.title = s.title ? a.STR.placeholder(s.title, o.param) : a.getLangText("warm_tip");
          var c = t.tmpParser(o.getDisplayMsg());
          r.content = t.UT.STR.addRtBold(c), r.hideClose = !!s.hideClose, r.txtCancel = s.txtCancel || a.getLangText("cancel"), r.txtConfirm = s.txtConfirm || a.getLangText("ok")
        }
        this.setDataOnly(r)
      }, n.prototype._tap_btn_close = function() {
        this.close()
      }, n.prototype._tap_btn_cancel = function() {
        var t = this.d.msg;
        t && t.emit(a.MSG.Msg.ON_CANCEL), this._isConfirm = !1, this.close()
      }, n.prototype._tap_btn_confirm = function() {
        var e = this.d.msg;
        this.d.$$vsbNoAgain && t.timeStorage.setGs(this.d.msg.code + "msgNoAgainTips", this.d.$$noAgain), e && e.emit(a.MSG.Msg.ON_OK), this._isConfirm = !0, this.close()
      }, n.prototype._onExit = function() {
        var t = this.d.cb;
        t && t(this._isConfirm)
      }, n
    }(t.PBaseDlg);
    t.PConfirmDlg = n, i(n.prototype, "G.PConfirmDlg"), n.join("ConfirmDlg_txt"), n.join("ConfirmDlg_itemIco")
  }(u || (u = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return o(e, t), e.prototype._onSkinEnter = function() {
        var t = this.d.cd;
        this._cd = t, this._refreshTime()
      }, e.prototype._refreshTime = function() {
        this.clearInterval(this._timerId), this._timerId = this.setInterval(this._timeUpdated, this, 1e3), this._timeUpdated()
      }, e.prototype._timeUpdated = function() {
        if (this._cd) {
          var t = this.d.txtConfirm,
            e = a.STR.fmt(t + "(%ss)", this._cd);
          this.setDataOnly({
            _cdDesc: e
          }), this._cd -= 1
        } else this._cdEnd()
      }, e.prototype._cdEnd = function() {
        this.clearInterval(this._timerId), this.setDataOnly({
          _cdDesc: ""
        })
      }, e
    }(t.PConfirmDlg);
    t.PConfirmDlg_cd = e, i(e.prototype, "G.PConfirmDlg_cd")
  }(u || (u = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return o(i, e), i.prototype._onSkinEnter = function() {
        var e = this.d.msg;
        if (e) {
          var i = e.param && e.param;
          if (i) {
            var o = {},
              n = [];
            i.iid1 && n.push([i.iid1, i.num1]), i.iid2 && n.push([i.iid2, i.num2]), i.iid3 && n.push([i.iid3, i.num3]);
            for (var r = 0, s = n.length; r < s; r++) {
              var a = n[r],
                c = t.D.c_item(a[0]),
                u = r + 1;
              c && (o["iid" + u] = a[0], o["num" + u] = a[1], o["color" + u] = 50 + c.color)
            }
            this.setDataOnly(o)
          }
        }
      }, i
    }(t.PConfirmDlg);
    t.PConfirmDlg_items = e, i(e.prototype, "G.PConfirmDlg_items")
  }(u || (u = {})),
  function(t) {
    var e = function(t) {
      function e() {
        var e = t.apply(this, arguments) || this;
        return e.activeUnderEscaped = !0, e
      }
      return o(e, t), e.prototype._onSkin = function() {
        this.findFirst("richText").getComponent(a.CC.RText).handleTouchEvent = !1
      }, e.prototype._onEnter = function() {
        a.EDITOR
      }, e
    }(a.CC.PWgt);
    t.PFlyMsg = e, i(e.prototype, "G.PFlyMsg")
  }(u || (u = {})),
  function(t) {
    var e, n = function(i) {
      function n() {
        var t = i.apply(this, arguments) || this;
        return t._list = [], t._endPos = 0, t._scrollView = null, t
      }
      return o(n, i), n.prototype._onSkinEnter = function() {
        if (!a.EDITOR) {
          this._init(e || []);
          var t = this.findFirst("ScrollView");
          this._scrollView = t.getComponent(cc.ScrollView), this._endPos = t.getComponent(cc.UITransform).height / 2, t.on(cc.ScrollView.EventType.SCROLLING, this._checkEnd, this);
          var i = this.findFirst("arrow");
          this.tw.run(i, (function(t) {
            t.by(1, {
              position: {
                x: 0,
                y: 10,
                z: 0
              }
            }).by(1, {
              position: {
                x: 0,
                y: -10,
                z: 0
              }
            }).union().repeatForever()
          }))
        }
      }, n.prototype._checkEnd = function() {
        var t = this._scrollView.content,
          e = t.position,
          i = t._uiProps.uiTransformComp.height - e.y - this._endPos > 0;
        this.setDataOnly({
          $$showArrow: i
        })
      }, n.prototype._init = function(e) {
        var i = [],
          o = (new cc.Node).addComponent(cc.Label);
        o.fontSize = 26;
        for (var n = o.node.getComponent(cc.UITransform), r = this._list = t.gwStorage.get("noticeList") || [], s = -1, c = !1, u = 0; u < e.length; ++u) {
          var h = e[u];
          (c = -1 == r.indexOf(h.id)) && -1 == s && (s = u), o.string = h.ttl, o.updateRenderData(!0), i.push({
            title: h.ttl,
            data: h,
            isRed: c,
            $$width: n.width + 50
          })
        }
        this.setDataOnly({
          $$tabList: i
        }), this.findFirst("tab").getComponent(a.CC.Wgt).proxy.setSelectedIdx(Math.max(s, 0)), o.node.destroy()
      }, n.prototype._onClickTab = function(e) {
        var i = this,
          o = e.item,
          n = o.d.data;
        if (n) {
          var r = i._list; - 1 == r.indexOf(n.id) && (r.push(n.id), t.gwStorage.set("noticeList", r));
          var s = {
            $$desc: n.content
          };
          o.setData({
            isRed: !1
          }), i.setDataOnly(s), a.nextTick((function() {
            i.entered && i.valid() && i._checkEnd()
          }))
        }
      }, n.prototype._onRTClick_url = function(e) {
        e ? t.sdk.isEnabled("openUrl") ? t.UT.sdkRun("openUrl", {
          url: e,
          external: !0
        }) : console.log("跳转链接功能不可用") : console.log("跳转链接为空")
      }, n.prototype._onExit = function() {
        e = null
      }, n
    }(t.PBaseDlg);
    t.PNoticeDlg = n, i(n.prototype, "G.PNoticeDlg"), t.uiMgr.register("common/dlg/NoticeDlg", {
      resList: ["wgts/common/dlg/NoticeDlg.prefab"],
      onPre: function(i, o) {
        t.gMgr.noticeMgr.getList4Index((function(t) {
          t && t.length > 0 && (a.ARR.sort(t, "sort: asc"), e = t), o()
        }))
      }
    })
  }(u || (u = {})),
  function(t) {
    var e = function(t) {
      function e() {
        var e = t.apply(this, arguments) || this;
        return e.activeUnderEscaped = !0, e
      }
      return o(e, t), e.prototype._onEnter = function() {
        a.EDITOR || this.onEmitter(a.emitter, "ON_GUIDE_SHOW", this._onGuideShow)
      }, e.prototype._onGuideShow = function() {
        this.close()
      }, e
    }(a.CC.PWgt);
    t.PUnTouchDlg = e, i(e.prototype, "G.PUnTouchDlg")
  }(u || (u = {})),
  function(t) {
    var e = function(t) {
      function e() {
        var e = t.apply(this, arguments) || this;
        return e.activeUnderEscaped = !0, e
      }
      return o(e, t), e.prototype._onEnter = function() {
        a.EDITOR
      }, e.prototype._onSkinEnter = function() {
        var t = this,
          e = t.skin.getComponent(cc.UIOpacity),
          i = t.skin.getComponent(cc.Widget),
          o = i.top,
          n = {
            opacity: 0,
            top: 50
          },
          r = function() {
            e.opacity = n.opacity, i.top = n.top
          };
        t.tw.run(n, (function(e) {
          e.to(.3, {
            opacity: 255,
            top: o
          }, {
            onUpdate: r
          }).delay(1.5).to(.15, {
            opacity: 0
          }, {
            onUpdate: r
          }).call((function() {
            t.close()
          }))
        }))
      }, e
    }(a.CC.PWgt);
    t.PMainTaskFinishTip = e, i(e.prototype, "G.PMainTaskFinishTip")
  }(u || (u = {})),
  function(t) {
    var e = function(e) {
      function i() {
        var t = e.apply(this, arguments) || this;
        return t._clickCount = 0, t._lastClickTime = 0, t._tipShow = !1, t
      }
      return o(i, e), i.prototype._onTouchBegan = function(i) {
        e.prototype._onTouchBegan.call(this, i);
        var o = this;
        if (!o.node._gray) {
          var n = t.gsStorage.get("longBtnTipShown_" + t.usrCtrl.d.id) || 0;
          if (n < 10 && !o._tipShow) {
            var r = a.DATE.now(),
              s = r - o._lastClickTime < 1e3;
            o._clickCount = s ? o._clickCount + 1 : 1, o._lastClickTime = r, o._clickCount >= 3 && (o._tipShow = !0, a.MSG.show(2177), t.gsStorage.set("longBtnTipShown_" + t.usrCtrl.d.id, n + 1), o._clickCount = 0)
          }
          o._timeId = o.setTimeout((function() {
            o.entered && o.valid() && (o._intervalId = o.setInterval(o._onOneTouch.bind(o), 100))
          }), 1e3)
        }
      }, i.prototype._onTouchCancel = function(t) {
        e.prototype._onTouchEnded.call(this, t), this.clearTimeout(this._timeId), this.clearInterval(this._intervalId)
      }, i.prototype._onTouchEnded = function(t) {
        e.prototype._onTouchEnded.call(this, t), this.clearTimeout(this._timeId), this.clearInterval(this._intervalId)
      }, i.prototype._onOneTouch = function() {
        this.node && this.node.isValid && this.node.emit("longPress")
      }, i
    }(t.PBtnExt);
    t.PLongBtn = e, i(e.prototype, "G.PLongBtn"), e.join(/^LongBtn_/)
  }(u || (u = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return o(e, t), e.prototype._onEnter = function() {
        if (!a.EDITOR) {
          var t = this.d,
            e = t.flag,
            i = t.text,
            o = cc.math.Color.WHITE,
            n = "";
          switch (e) {
            case 1:
              n = "LOG:";
              break;
            case 2:
              n = "Error:", o = cc.math.Color.RED;
              break;
            case 3:
              n = "Warn:", o = cc.math.Color.YELLOW;
              break;
            case 4:
              n = "JsError: ", o = cc.math.Color.RED
          }
          var r = this.findFirst("lbl"),
            s = r.getComponent(cc.Label);
          s.string = n + i, s.updateRenderData(!0), s.color = o;
          var c = r.getComponent(cc.UITransform).height;
          this.setDataOnly({
            $$height: c
          })
        }
      }, e
    }(a.CC.PWgt);
    t.PConsoleCell = e, i(e.prototype, "G.PConsoleCell")
  }(u || (u = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return o(i, e), i.prototype._onLoad_b = function() {
        e.prototype._onLoad_b.call(this), this.setDataOnly({
          $$anim: !1,
          $$autoCloseOutside: !1
        })
      }, i.prototype._onEnter_a = function() {
        e.prototype._onEnter_a.call(this), a.EDITOR || this._screenShot()
      }, i.prototype._screenShot = function() {
        var e = this,
          i = e.findFirst("content") || e.skin;
        if (i) {
          var o = i.getComponent(cc.UITransform),
            n = i.scale,
            r = {
              size: {
                width: o.width * n.x,
                height: o.height * n.y
              }
            },
            s = {
              target: i
            };
          i.setPosition(1e4, 1e4), t.getScreenShot(s, r, (function(i) {
            var o = i.texture,
              n = t.texture2Base64(o);
            a.emitter.emit("ShareGetImgSuc", {
              base64: n
            }), i.texture && i.texture.isValid && i.texture.destroy(), i && i.destroy(), e.close()
          }))
        }
      }, i
    }(t.PBaseDlg);
    t.PShareImgDlg = e, i(e.prototype, "G.PShareImgDlg")
  }(u || (u = {})),
  function(t) {
    var e = function() {
      function e() {}
      return e.createSceneBranch = function(t) {
        this._branchMap[t] || (this._branchMap[t] = {
          cacheData: {}
        }, this._curBranch = t)
      }, e.rmSceneBranch = function(t) {
        delete this._branchMap[t]
      }, e.prototype.registerMainUi = function(t, i, o) {
        void 0 === o && (o = !0), e._branchMap[e._curBranch].mainUi = t, o && ((i = i || {}).toReplace = !0, i.clearBefore = !0, this._show(t, i))
      }, e.prototype.cacheState = function(t, i) {
        e._branchMap[e._curBranch][t] = i
      }, e.prototype.push = function(t, e) {
        (e = e || {}).toReplace = !1, this._show(t, e)
      }, e.prototype.open = function(t, e) {
        (e = e || {}).toReplace = !!t.match(/Scene$/), this._show(t, e)
      }, e.prototype.backToMain = function(t) {
        var i = e._branchMap[e._curBranch].mainUi;
        i && ((t = t || {}).toReplace = !0, t.clearBefore = !0, this._show(i, t))
      }, e.prototype._show = function(i, o) {
        o = o || {};
        var n = e._branchMap[e._curBranch][i];
        if (n) {
          var r = o.data;
          o.data = a.OBJ.merge(n, r)
        }
        t.uiMgr.show(i, o)
      }, e.prototype.pop = function(e) {
        (e = e || {}).subFirst = !0, t.uiMgr.pop(e)
      }, e.prototype.show = function(e, i) {
        t.uiMgr.show(e, i)
      }, e
    }();
    e._curBranch = "global", e._branchMap = {
      global: {
        cacheData: {}
      }
    }, t.UiStack = e, i(e.prototype, "G.UiStack"), t.uiStack = new e
  }(u || (u = {})),
  function(t) {
    var e = function() {
      function e() {
        this._fliterRegExps = [/tray_menu/]
      }
      return e.prototype.blur = function(e, i, o, n, r, s) {
        var c = this,
          u = new cc.Node("blurNode");
        u.addComponent(cc.UITransform), u.layer = cc.Layers.Enum.OFF_SCREEN;
        var h = u.addComponent(cc.Sprite),
          p = e.getComponent(cc.UITransform);
        n = n || p.width, r = r || p.height;
        var l = new cc.math.Vec2(n, r),
          d = {
            size: {
              width: n,
              height: r
            }
          },
          f = {
            target: e,
            fliterRegExps: s || c._fliterRegExps.concat(new RegExp(i.$moduleName))
          };
        a.CHAIN.then((function(t, e) {
          a.R.load(["materials/Blur-X.mtl", "materials/Blur-Y.mtl"], (function() {
            var t = a.R.get("materials/Blur-X.mtl"),
              i = a.R.get("materials/Blur-Y.mtl");
            c._matBlurX = t, c._matBlurY = i, e()
          }))
        })).then((function(e, o) {
          t.getScreenShot(f, d, (function(t) {
            if (t) {
              if (!i.isValid) return t.texture.destroy(), void t.destroy();
              h.spriteFrame = t, i.insertChild(u, 0), o()
            }
          }))
        })).then((function(e, o) {
          h.customMaterial = c._matBlurX, h.customMaterial.setProperty("size", l), f.target = u, f.layerName = "OFF_SCREEN", t.getScreenShot(f, d, (function(t) {
            if (t) {
              if (!i.isValid) return t.texture.destroy(), void t.destroy();
              h.spriteFrame.texture.destroy(), h.spriteFrame.destroy(), h.spriteFrame = t, o()
            }
          }))
        })).then((function(e, o) {
          h.customMaterial = c._matBlurY, h.customMaterial.setProperty("size", l), t.getScreenShot(f, d, (function(t) {
            if (t) {
              if (!i.isValid) return t.texture.destroy(), void t.destroy();
              h.spriteFrame.texture.destroy(), h.spriteFrame.destroy(), h.spriteFrame = t, h.customMaterial = null, o()
            }
          }))
        })).end((function(t) {
          u.layer = cc.Layers.Enum.UI_2D, o && o(u)
        }))
      }, e
    }();
    t.BlurUtil = e, i(e.prototype, "G.BlurUtil"), t.blurUtil = new e
  }(u || (u = {})),
  function(t) {
    var e;
    t.getCam = function(t) {
      return cc.director.getScene().getChildByName("Canvas").getChildByName(t).getComponent(cc.Camera)
    }, t.walkNode = function t(e, i, o) {
      if (void 0 === o && (o = []), function(t, e) {
          var i = t.name;
          if (!e) return !0;
          for (var o = 0; o < e.length; o++)
            if (e[o].test(i)) return !1;
          return !0
        }(e, o)) {
        i(e);
        for (var n = 0; n < e.children.length; n++) t(e.children[n], i, o)
      }
    }, t.texture2Base64 = function(t) {
      var i = t.readPixels(),
        o = t.width,
        n = t.height;
      if (a.SYS.isNative) return null;
      e || (e = document.createElement("canvas"));
      var r = e;
      r.width = o, r.height = n;
      for (var s = r.getContext("2d"), c = 4 * o, u = 0; u < n; u++) {
        for (var h = n - 1 - u, p = s.createImageData(o, 1), l = h * o * 4, d = 0; d < c; d++) p.data[d] = i[l + d];
        s.putImageData(p, 0, u)
      }
      return r.toDataURL("image/jpeg")
    }
  }(u || (u = {})),
  function(t) {
    var e;
    (e = t.RptUT || (t.RptUT = {})).showUsrReputationInfo = function(e) {
      e && e == t.usrCtrl.d.id && t.RptUT.checkUsrReputationOpen() && t.uiMgr.show("common/usrReputaion/UsrReputaionDlg", {
        data: {
          uid: e
        }
      })
    }, e.checkUsrReputationOpen = function() {
      return t.sysOpenCtrl.isOpen("reputationSys", !1)
    }, e.getReputationScore = function(t) {
      var e = t,
        i = a.D.getMCfg("c_reputationPenalty");
      return null !== t && -1 !== t || (e = i.$initScore), e
    }, e.getReputationLimitInfo = function(e) {
      var i = !1;
      if (!e) return {
        ruleType: null,
        limit: !1,
        limitCnt: 0
      };
      for (var o = t.UT.getReputationPenaltyByRule(e), n = 0, r = t.RptUT.getReputationScore(t.reputationMgr.d.score), s = 0; s < o.length; s++) {
        var a = o[s];
        if (r < a.score) {
          i = !0, a.param && a.param[0] && (n = a.param[0]);
          break
        }
      }
      return {
        ruleType: e,
        limit: i,
        limitCnt: n
      }
    }, e.checkReputationLimit = function(e, i) {
      void 0 === i && (i = 1);
      var o = t.RptUT.getReputationLimitInfo(e),
        n = !1,
        r = o.limit,
        s = o.limitCnt;
      if (!r || !t.RptUT.checkUsrReputationOpen()) return n;
      switch (e) {
        case "forbidReport":
          var c = t.gMgr.usrExtraCtrl.d.tdyReportCnt || 0,
            u = s;
          null != u || (u = a.D.getMCfg("c_report").$reportMax), c + i > u && (n = !0, t.RptUT.showLimitMsg(3803));
          break;
        case "forbidFrdAdd":
          var h = t.usrCtrl.getTdyCount(114) || 0;
          0 === s ? (n = !0, t.RptUT.showLimitMsg(3804)) : h + i > s && (n = !0, t.RptUT.showLimitMsg(3802));
          break;
        case "forbidChgSign":
          n = !0, t.RptUT.showLimitMsg(3805);
          break;
        case "forbidChgName":
          n = !0, t.RptUT.showLimitMsg(3806);
          break;
        case "forbidFrdChat":
          n = !0, t.RptUT.showLimitMsg(3807);
          break;
        case "forbidWorldChat":
        case "forbidFmlChat":
          n = !0, t.RptUT.showLimitMsg(3808);
          break;
        case "forbidCreateFml":
          n = !0, t.RptUT.showLimitMsg(3809);
          break;
        case "forbidFmlJoin":
          n = !0, t.RptUT.showLimitMsg(3810)
      }
      return n
    }, e.showLimitMsg = function(e) {
      e && a.MSG.show(e, null, (function() {
        t.RptUT.showUsrReputationInfo(t.usrCtrl.d.id)
      }))
    }
  }(u || (u = {})),
  function(t) {
    var e = function(t) {
      function e() {
        var e = t.apply(this, arguments) || this;
        return e.activeUnderEscaped = !0, e
      }
      return o(e, t), e
    }(a.CC.PWgt);
    t.PBaseFly = e, i(e.prototype, "G.PBaseFly"), e.join(/^Fly_/)
  }(u || (u = {})),
  function(t) {
    ! function(t) {
      ! function(t) {
        t.startAudioEnabled = !0, t.endAudioEnabled = !0
      }(t.PFlyItem || (t.PFlyItem = {}))
    }(t.NS || (t.NS = {}));
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return o(i, e), i.prototype._onSkin = function() {
        var t = this.findFirst("particle");
        this._particleOpacity = t.getComponent(cc.UIOpacity), this._particle = t.getComponent("cc.ParticleSystem2D")
      }, i.prototype._onEnter = function() {
        if (!a.EDITOR) {
          var e = this;
          e._iid = e.d.iid;
          var i = t.tmpParserWithId("R_ico_item", e._iid);
          a.R.loadTo(t.flyItemMgr.flyItemConUiId, i), a.nextTick((function() {
            e.entered && e.valid() && e._startTween()
          }), e)
        }
      }, i.prototype._startTween = function() {
        var e = this;
        if (e.tw.enabled) {
          var i = e.node;
          i.setScale(1.45, 1.45, 1);
          var o = i.position.clone().add(new cc.math.Vec3(0, 60, 0)),
            n = i.parent.getComponent(cc.UITransform).convertToNodeSpaceAR(e.d.flyPos),
            r = e.calculateControlPoint(o, n),
            s = r[0],
            c = r[1],
            u = e.tw;
          if (u.run(i, (function(r) {
              r.to(.5, {
                position: {
                  x: i.position.x,
                  y: i.position.y + 60,
                  z: 0
                },
                scale: {
                  x: 1.1,
                  y: 1.1,
                  z: 1
                }
              }, {
                easing: cc.easing.quadOut
              }).call((function() {
                a.emitter.emit("ItemFly_Start", e.d.regionType, e.d.iid)
              })).to(1.1, {
                scale: {
                  x: .5,
                  y: .5,
                  z: 1
                }
              }, {
                easing: cc.easing.quadIn,
                onUpdate: function(e, r) {
                  var a = cc.easing.quadIn(r),
                    u = t.UT.getBezierPos3(o.x, s.x, c.x, n.x, a),
                    h = t.UT.getBezierPos3(o.y, s.y, c.y, n.y, a);
                  i.setPosition(u, h, 0)
                },
                onComplete: function() {
                  a.emitter.emit("ItemFly_End", e.d.regionType, e.d.iid), e.setDataOnly({
                    iid: null,
                    num: 0,
                    showEff: !1
                  }), e.close(), e.d.cb && e.d.cb.call(e.d.ctx)
                }
              })
            })), e.d.needShowEff) {
            e.setDataOnly({
              showEff: !0
            }), e._particleOpacity.opacity = 0;
            var h = {
              alpha: 0
            };
            u.run(h, (function(t) {
              t.delay(.7).to(.6, {
                alpha: 100
              }, {
                easing: cc.easing.quadIn,
                onUpdate: function() {
                  e._particleOpacity.opacity = h.alpha
                }
              })
            }))
          }
        }
      }, i.prototype.calculateControlPoint = function(t, e) {
        var i, o = new cc.math.Vec3,
          n = cc.math.Vec2.distance(t, e),
          r = Math.min(.5 * n, 180);
        return e.x > t.x && e.y > t.y ? (o.set(t.x + .2 * (e.x - t.x) - 120, t.y - 120, 0), i = this._convertToOriginalCoord(t, e, new cc.math.Vec3(-r, .5 * n, 0))) : e.x < t.x && e.y > t.y ? (o.set(t.x + .2 * (e.x - t.x) + 120, t.y - 120, 0), i = this._convertToOriginalCoord(t, e, new cc.math.Vec3(r, .5 * n, 0))) : e.x < t.x && e.y < t.y ? (o.set(t.x + .2 * (e.x - t.x) + 120, t.y + 120, 0), i = this._convertToOriginalCoord(t, e, new cc.math.Vec3(-r, .5 * n, 0))) : e.x > t.x && e.y < t.y && (o.set(t.x + .2 * (e.x - t.x) - 120, t.y + 120, 0), i = this._convertToOriginalCoord(t, e, new cc.math.Vec3(r, .5 * n, 0))), [o, i || new cc.math.Vec3]
      }, i.prototype._onExit = function() {
        var t = this;
        a.clearTimeout(t._tId), t.tw.rmAll(), t._particleOpacity.opacity = 0, t._particle.stopSystem(), a.nextTick((function() {
          a.emitter.emit("ItemFly_Exit", t.node, t._iid)
        }))
      }, i.prototype._convertToOriginalCoord = function(t, e, i) {
        var o = {
            x: e.x - t.x,
            y: e.y - t.y
          },
          n = Math.sqrt(Math.pow(o.x, 2) + Math.pow(o.y, 2));
        if (0 === n) throw new Error("p1和p2不能重合");
        var r = {
            x: o.x / n,
            y: o.y / n
          },
          s = r.y,
          a = -r.x;
        return new cc.math.Vec3(t.x + i.x * s + i.y * r.x, t.y + i.x * a + i.y * r.y, 1)
      }, i
    }(t.PBaseFly);
    t.PFlyItem = e, i(e.prototype, "G.PFlyItem")
  }(u || (u = {})),
  function(t) {
    var e = function(e) {
      function i() {
        var t = e.call(this) || this,
          i = t;
        return i._isMove = !1, i._tempVec3 = new cc.math.Vec3, t
      }
      return o(i, e), i.prototype._onEnter = function() {
        if (!a.EDITOR) {
          a.emitter.on("ConsoleMsg", this.consoleMsg, this), this._gridLogic = this.findFirst("list_log").getComponent(a.CC.Grid).logic;
          var t = this.findFirst("console");
          t.on(cc.Node.EventType.TOUCH_START, this._onBtnTouchBegin, this), t.on(cc.Node.EventType.TOUCH_MOVE, this._onBtnTouchMove, this), t.on(cc.Node.EventType.TOUCH_END, this._onBtnTouchEnd, this), this.setDataOnly({
            _isShow: !0
          }), this.consoleMsg()
        }
      }, i.prototype.consoleMsg = function() {
        var e = t.consoleMgr.msgList;
        this.setDataOnly({
          _list: e
        }), this._gridLogic && this._gridLogic.layout && this._gridLogic.layout.isOverflow() && this._gridLogic.moveTo(e.length - 1, 0, 2, 200)
      }, i.prototype._onBtnTouchBegin = function(t) {
        this._isMove = !1
      }, i.prototype._onBtnTouchMove = function(t) {
        var e = t.getUIStartLocation(),
          i = t.getUILocation();
        if (!(cc.math.Vec2.distance(e, i) < 10)) {
          this._isMove = !0;
          var o = this.findFirst("console"),
            n = o.parent.getComponent(cc.UITransform);
          this._tempVec3.set(i.x, i.y, 0);
          var r = n.convertToNodeSpaceAR(this._tempVec3);
          o.setPosition(r.x, r.y)
        }
      }, i.prototype._onBtnTouchEnd = function(t) {
        if (!this._isMove) {
          var e = this.d._isShow;
          this.setDataOnly({
            _isShow: !e
          })
        }
      }, i.prototype._tap_btn_copy = function() {
        var e = "",
          i = this.d._list;
        if (i)
          for (var o = 0; o < i.length; o++) {
            var n = i[o];
            n.text && (e += n.text + "\n")
          }
        e && t.UT.copyTextToClipboard(e)
      }, i.prototype.onExit = function() {
        var t = this.findFirst("console");
        t.off(cc.Node.EventType.TOUCH_START, this._onBtnTouchBegin, this), t.off(cc.Node.EventType.TOUCH_MOVE, this._onBtnTouchMove, this), t.off(cc.Node.EventType.TOUCH_END, this._onBtnTouchEnd, this)
      }, i.prototype._tap_btn_clear = function() {
        t.consoleMgr.clearMsgList(), this.consoleMsg()
      }, i
    }(a.CC.PWgt);
    t.PConsoleDlg = e, i(e.prototype, "G.PConsoleDlg")
  }(u || (u = {})),
  function(t) {
    var e = [];

    function i(i, o, n, r) {
      void 0 === r && (r = -1), e.length > 0 ? r >= 0 ? e.splice(r, 0, {
        targetCfg: i,
        camCfg: o,
        cb: n
      }) : e.push({
        targetCfg: i,
        camCfg: o,
        cb: n
      }) : (e.push({
        targetCfg: i,
        camCfg: o,
        cb: n
      }), function i() {
        if (e.length > 0) {
          var o = e[0];
          ! function(e, i, o) {
            var n = e.target;
            if (n.isValid) {
              var r = i && i.size,
                s = cc.Layers.Enum[e.layerName] || cc.Layers.Enum.SCREEN_SHOT,
                c = e.fliterRegExps,
                u = cc.Layers.Enum.POST_PASS;
              t.walkNode(n, (function(t) {
                t.layer != u && (t.oldLayer = t.layer, t.layer = s)
              }), c), cc.director.once(cc.Director.EVENT_BEFORE_RENDER, (function() {
                if (n.isValid) {
                  var e = n.getComponent(cc.UITransform),
                    h = new cc.RenderTexture;
                  h.setWrapMode(cc.Texture2D.WrapMode.CLAMP_TO_EDGE, cc.Texture2D.WrapMode.CLAMP_TO_EDGE, cc.Texture2D.WrapMode.CLAMP_TO_EDGE), r = r || {
                    width: e.width,
                    height: e.height
                  }, h.reset(r);
                  var p = function(e, i) {
                      var o = function(e) {
                        var i = t.getCam("CameraScreenShot");
                        return i.node.setWorldPosition(e.worldPos.x, e.worldPos.y, 1e3), i.orthoHeight = e.orthoHeight, i
                      }(i);
                      o.visibility = cc.Layers.Enum.SCREEN_SHOT | i.visibility, o.targetTexture = e, o.enabled = !0, o.camera.update(!0), cc.director.root.pipeline.render([o.camera]);
                      var n = new cc.SpriteFrame;
                      return n.texture = e, n.packable = !1, o.targetTexture = null, o.enabled = !1, n
                    }(h, {
                      worldPos: i && i.camFollowNode && i.camFollowNode.worldPosition || n.getWorldPosition(),
                      orthoHeight: r.height * a.CC.$$scaleMode.scaleY * .5,
                      visibility: s
                    }),
                    l = [];
                  t.walkNode(n, (function(t) {
                    if (t.layer != u) {
                      t.layer = t.oldLayer, t.oldLayer = null;
                      var e = t.getComponent(a.CC.RText);
                      e && e.enabled && l.push(e)
                    }
                  }), c), l.length > 0 && (l.forEach((function(t) {
                    t._applyLayer()
                  })), l = null), o(p)
                } else o(null)
              }))
            } else o(null)
          }(o.targetCfg, o.camCfg, (function(t) {
            o.cb(t), e.shift(), i()
          }))
        }
      }())
    }
    t.takePhoto = function(e, o, n) {
      var r = e.getComponent(cc.UIOpacity) || e.addComponent(cc.UIOpacity);
      r.opacity = 0, e.active = !1, t.audioMgr.playAudio(t.AUDIO_TYPE.effect, 124);
      var s = {
        opacity: 0
      };
      return cc.tween(s).to(.2, {
        opacity: 255
      }, {
        easing: cc.easing.quadOut,
        onUpdate: function() {
          e.isValid && (r.opacity = s.opacity, r.opacity > 10 && (e.active = !0))
        }
      }).delay(.15).call((function() {
        e.isValid && (r.opacity = 0, function(e, o) {
          var n = e.getComponent(cc.UITransform),
            r = e.scale.x,
            s = {
              size: {
                width: n.width * r,
                height: n.height * r
              }
            };
          i({
            target: e
          }, s, (function(i) {
            e.isValid && t.uiMgr.show(o, {
              data: {
                sp: i
              }
            })
          }))
        }(o, n))
      })).start()
    }, t.getScreenShot = i
  }(u || (u = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return o(i, e), i.prototype._onEnter_b = function() {
        if (e.prototype._onEnter_b.call(this), !a.EDITOR) {
          var i = this.d;
          null == i.formatNum && this.setDataOnly({
            formatNum: !0
          }), null == i.showAdd && this.setDataOnly({
            showAdd: !0
          }), this._onIdChg(), this.ddWgt.on("iid", this._onIdChg, this), this.ddWgt.on("num", this._updateNum, this), this.ddWgt.on("formatNum", this._updateNum, this), this.onEmitter(t.usrCtrl, "ON_ITEM_CHG", this._onItemChg)
        }
      }, i.prototype._onIdChg = function() {
        this._updateNum(), this._checkCd()
      }, i.prototype._updateNum = function() {
        var e = this.d.iid;
        if (e) {
          var i = t.usrCtrl.getItemDisplayLimit(e),
            o = this.dealDispNum();
          this.setDataOnly({
            $$max: i,
            $$dispNum: o
          })
        }
      }, i.prototype.dealDispNum = function() {
        var e = this.d,
          i = e.num || t.usrCtrl.getItemNum(e.iid) || 0;
        return e.formatNum ? t.UT.formatLongNum(i, 5, i > Math.pow(10, 7) ? 0 : 1) : i + ""
      }, i.prototype._checkCd = function() {}, i.prototype._onItemChg = function(t) {
        t[this.d.iid] && (this._updateNum(), this._checkCd())
      }, i.prototype._tap_grp_add = function() {
        if (a.PROJ.isOpenRchg) {
          var e = this.d.iid;
          if (1002 == e) {
            var i = a.D.get("c_item", e);
            if (!i) return;
            for (var o = {}, n = i.getWays || [], r = i.getWayPram ? i.getWayPram.split("|") : [], s = 0; s < n.length; s++)
              if (32 == n[s] && r[s]) {
                a.OBJ.merge(o, a.STR.toObj(r[s]));
                break
              } t.JumpUT.jump(15, o)
          } else t.JumpUT.jump(1, {
            ext: {
              iid: e
            }
          })
        }
      }, i.prototype._tap_grp_container = function() {
        this.d.showAdd && this._tap_grp_add()
      }, i
    }(a.CC.PWgt);
    t.PResBarBase = e, i(e.prototype, "G.PResBarBase"), e.join("ResBarBase_home"), e.join("ResBarBase_rchg"), e.join("ResBar_fmlShop")
  }(u || (u = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return o(i, e), i.prototype._onEnter_b = function() {
        e.prototype._onEnter_b.call(this), a.EDITOR || (this.ddWgt.on("iid", this._iidUpdated, this), this.ddWgt.on("actType", this._ctrlUpdated, this), this._ctrlUpdated(), this._iidUpdated())
      }, i.prototype._ctrlUpdated = function() {
        var e = this.d.actType,
          i = t.actMgr.getActByTmpType(e);
        this.setDataOnly({
          $ctrl: i
        }), i && (this.offEmitter(i), this.onEmitter(i, "bag", this._updateNum), this._updateNum())
      }, i.prototype._iidUpdated = function() {
        this._updateNum()
      }, i.prototype._updateNum = function() {
        if (this.d.iid) {
          var t = this.dealDispNum();
          this.setDataOnly({
            $$dispNum: t
          })
        }
      }, i.prototype.dealDispNum = function() {
        var e = this.d,
          i = e.$ctrl,
          o = e.iid,
          n = 0;
        return i && (n = i.d.bag ? i.d.bag[o] : 0), t.UT.formatLongNum(n)
      }, i
    }(a.CC.PWgt);
    t.PActResBarBase = e, i(e.prototype, "G.PActResBarBase"), e.join(/^ActResBar_/)
  }(u || (u = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return o(i, e), i.prototype._onEnter = function() {
        a.EDITOR || (this.onEmitter(t.rchgCardMgr, t.RchgCardMgr.ON_UPDATE_MB_MAP, this._onIdChg), a.lifecycle.on("ON_FOREGROUND", this._checkCd, this))
      }, i.prototype._checkCd = function() {
        var e = this.d,
          i = e.iid,
          o = e.$$cd;
        if (i) {
          var n = a.D.get("c_item", i),
            r = t.usrCtrl.d.itemExtMap[i];
          if (n && n.restore && n.reset && r) {
            var s = r.cd || n.restore[0][1],
              c = t.usrCtrl.getItemDisplayLimit(i),
              u = t.usrCtrl.getItemNum(i);
            if (this.setDataOnly({
                num: u
              }), u >= c) this._clearCdTimer();
            else {
              for (o = r.lems - a.DATE.now() + s; o < 0;) o += s;
              this._cdTimer || (this._cdTimer = this.setInterval(this._onCdTimer, this, 1e3)), this.setDataOnly({
                $$cd: o
              }), this.refTimeStr()
            }
          } else this._clearCdTimer()
        }
      }, i.prototype._onCdTimer = function() {
        var t = this.d.$$cd;
        (t -= 1e3) <= 0 ? this._checkCd() : (this.setDataOnly({
          $$cd: t
        }), this.refTimeStr())
      }, i.prototype.refTimeStr = function() {
        var e = this.d.$$cd / 1e3 << 0,
          i = t.TimeUT.getTimeDescBySec(e);
        this.setDataOnly({
          $$timeStr: i
        })
      }, i.prototype._clearCdTimer = function() {
        this._cdTimer && (this.clearInterval(this._cdTimer), this._cdTimer = null), this.setDataOnly({
          $$cd: null,
          $$timeStr: null
        })
      }, i.prototype.dealDispNum = function() {
        var e = this.d,
          i = e.iid,
          o = e.num || t.usrCtrl.getItemNum(i) || 0,
          n = t.usrCtrl.getItemDisplayLimit(i);
        return t.UT.formatLongNum(o) + "/" + n
      }, i.prototype._tap_grp_add = function() {
        a.PROJ.isOpenRchg && t.JumpUT.jump(15)
      }, i.prototype._onExit = function() {
        a.EDITOR || (this._clearCdTimer(), a.lifecycle.off("ON_FOREGROUND", this._checkCd, this))
      }, i
    }(t.PResBarBase);
    t.PResBar_water = e, i(e.prototype, "G.PResBar_water"), e.join("ResBar_water_home")
  }(u || (u = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return o(e, t), e
    }(a.CC.PWgt);
    t.PResIco = e, i(e.prototype, "G.PResIco")
  }(u || (u = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return o(e, t), e.prototype._onLoad_a = function() {
        var t = this.d,
          e = t.num,
          i = t.min,
          o = t.max;
        null == e && (e = 1), null == i && (i = 1), null == o && (o = 9999), this.setDataOnly({
          num: e,
          min: i,
          max: o
        })
      }, e.prototype._onEnter_b = function() {
        if (t.prototype._onEnter_b.call(this), !a.EDITOR) {
          this._editNum = this.findFirst("edit_num").getComponent(cc.EditBox), this._editNum && (this._editNum.node.on("text-changed", this._onEditChange, this), this._editNum.node.on("editing-did-ended", this._onEditEnd, this));
          var e = this.findFirst("btn_sub"),
            i = this.findFirst("btn_add");
          e && e.on("longPress", this._onLongPressSub, this), i && i.on("longPress", this._onLongPressAdd, this), this._runTrigger("onChange", this.d.num)
        }
      }, e.prototype._onExit_b = function() {
        if (t.prototype._onExit_b.call(this), !a.EDITOR) {
          this._editNum && (this._editNum.node.off("text-changed", this._onEditChange, this), this._editNum.node.off("editing-did-ended", this._onEditEnd, this));
          var e = this.findFirst("btn_sub"),
            i = this.findFirst("btn_add");
          e && e.off("longPress", this._onLongPressSub, this), i && i.off("longPress", this._onLongPressAdd, this)
        }
      }, e.prototype._onEditChange = function(t) {
        this._onEdit(t)
      }, e.prototype._onEditEnd = function(t) {
        this._onEdit(t)
      }, e.prototype._onEdit = function(t) {
        var e = Number(t.string + "".replace(/[^\d]/g, "")) || 0;
        this._setNum(e)
      }, e.prototype._onPipeData = function(t, e, i) {
        if (e.num && (this._runTrigger("onChange", this.d.num), t.num = this.d.num || this.d.min || 0), e.max) {
          if (0 === e.max[0]) return t.max = 0, t.num = 0, void(t.min = 0);
          t.max = this.d.max || 9999, t.num = Math.min(this.d.num, t.max), this._runTrigger("onChange", t.num)
        }
        e.min && (t.min = null == this.d.min ? 1 : this.d.min)
      }, e.prototype._changeNum = function(t) {
        this._setNum(this.d.num + t)
      }, e.prototype._setNum = function(t) {
        var e = this.d,
          i = e.min,
          o = e.max;
        t > o && this._runTrigger("onOverMax"), t = Math.max(i, Math.min(t, o)), this.setDataOnly({
          num: t
        }), this._editNum && this._editNum.string != t + "" && (this._editNum.string = t + "")
      }, e.prototype._tap_btn_sub = function() {
        this._changeNum(-1)
      }, e.prototype._tap_btn_add = function() {
        this._changeNum(1)
      }, e.prototype._onLongPressSub = function() {
        this._changeNum(-1)
      }, e.prototype._onLongPressAdd = function() {
        this._changeNum(1)
      }, e.prototype._tap_btn_add5 = function() {
        this._changeNum(5)
      }, e.prototype._tap_btn_sub5 = function() {
        this._changeNum(-5)
      }, e.prototype._tap_btn_add10 = function() {
        this._changeNum(10)
      }, e.prototype._tap_btn_sub10 = function() {
        this._changeNum(-10)
      }, e.prototype._tap_btn_add1000 = function() {
        this._changeNum(1e3)
      }, e.prototype._tap_btn_sub1000 = function() {
        this._changeNum(-1e3)
      }, e.prototype._tap_btn_max = function() {
        var t = this.d,
          e = t.max,
          i = t.num;
        this._changeNum(e - i)
      }, e
    }(a.CC.PWgt);
    t.PNumberSelector = e, i(e.prototype, "G.PNumberSelector"), e.join(/^NumberSelector/)
  }(u || (u = {})),
  function(t) {
    var e = "spine/fashion/",
      n = function(i) {
        function n() {
          var t = i.apply(this, arguments) || this;
          return t._destroyed = !1, t._timer = 0, t._loadingPartMap = {}, t._curPartMap = {}, t._isInited = !1, t
        }
        return o(n, i), n.prototype._onSkinEnter_b = function() {
          i.prototype._onSkinEnter_b.call(this), this._spAssembler = this.findFirst("skel").getComponent(t.SpineAssembler), this._spAssembler.init(), this._spAssembler.node.active = !1
        }, n.prototype._onEnter_b = function() {
          i.prototype._onEnter_b.call(this), this.ddWgt.on("ON_DATA", this._updatePart, this)
        }, n.prototype._updatePart = function(t) {
          var e = this,
            i = function() {
              0 == Object.keys(e._loadingPartMap).length && (e._isInited || (e._isInited = !0, e._spAssembler.node.active = !0), e._chgParts())
            };
          for (var o in t)(n = t[o][0]) && (e._loadingPartMap[o] = "" + n);
          for (var o in t) {
            var n = t[o][0],
              r = t[o][1];
            n ? e._loadPart(n, o, i) : (e._clearOldPart(r, o), delete e._loadingPartMap[o])
          }
          e._dealyShowLoadingAnim(), i()
        }, n.prototype._chgParts = function() {
          for (var e in this._curPartMap) this._clearOldPart(this._curPartMap[e], e), delete this._curPartMap[e];
          for (var e in t.fashionResMgr.descRefAll(this.node.uuid), this.d) "interactive" != e && null != this.d[e] && (this._curPartMap[e] = this.d[e], this._setPart(this.d[e], e));
          t.fashionResMgr.checkRelease(), this._stopLoadingAnim()
        }, n.prototype._clearOldPart = function(t, i) {
          var o = this;
          if (t) {
            var n = o._resId2Dir(t),
              r = "" + e + n + "/part_point.json";
            a.R.loadTo("SpineFashion", r, (function(t, e) {
              if (t) console.error(t);
              else {
                var n = a.R.get(r);
                if (n) {
                  var s = n.json[i];
                  if (s)
                    for (var c = 0; c < s.length; c++) o._spAssembler.clearPoint(s[c])
                } else console.error("---- 没找到资源 ： " + r)
              }
            }))
          }
        }, n.prototype._loadPart = function(i, o, n) {
          var r = this;
          i += "";
          var s, c = r._resId2Dir(i);
          a.CHAIN.then((function(n, u) {
            var h = "" + e + c + "/part_point.json";
            a.R.loadTo("SpineFashion", h, (function(e, n) {
              if (r.valid()) {
                var c = a.R.get(h);
                !e && c && (s = c.json, t.fashionResMgr.addRef(r.node.uuid, h), r.d[o] != i && t.fashionResMgr.descRefOne(r.node.uuid, h), u())
              }
            }))
          })).then((function(n, u) {
            if (!r._destroyed)
              for (var h = s[o], p = 0, l = h.length, d = function(n) {
                  var s = h[n],
                    d = "" + e + c + "/" + o + "/" + s + "/main.skel";
                  a.R.loadTo("SpineFashion", d, (function(e, n) {
                    !r.valid() || e || r._destroyed || (p++, t.fashionResMgr.addRef(r.node.uuid, d), r.d[o] != i && t.fashionResMgr.descRefOne(r.node.uuid, d), p == l && u())
                  }))
                }, f = 0; f < l; f++) d(f)
          })).end((function(t, e) {
            r._loadingPartMap[o] == i && delete r._loadingPartMap[o], n()
          }))
        }, n.prototype._setPart = function(i, o) {
          i += "";
          var n = this._resId2Dir(i),
            r = "" + e + n + "/part_point.json",
            s = a.R.get(r),
            c = s && s.json;
          if (c) {
            t.fashionResMgr.addRef(this.node.uuid, r);
            var u = c[o];
            if (u)
              for (var h = u.length, p = 0; p < h; p++) {
                var l = u[p],
                  d = "" + e + n + "/" + o + "/" + l + "/main.skel",
                  f = a.R.get(d);
                if (f) {
                  var g = new cc.Node;
                  g.addComponent(cc.UITransform), g.name = i;
                  var _ = g.addComponent(cc.sp.Skeleton);
                  _.skeletonData = f, _.premultipliedAlpha = !1, this._spAssembler.updatePoint(l, g), t.fashionResMgr.addRef(this.node.uuid, d)
                } else console.error("---- 没找到资源 ： " + d)
              }
          } else console.error("---- 没找到资源 ： " + r)
        }, n.prototype._resId2Dir = function(t) {
          return "1" == (t += "")[0] ? "1" + t.substring(t.length - 4) : t
        }, n.prototype._dealyShowLoadingAnim = function() {
          var t = this;
          t._timer || (t._timer = t.setTimeout((function() {
            t._playLoadingAnim()
          }), 1e3))
        }, n.prototype._playLoadingAnim = function() {
          var t = this;
          if (!t._tween) {
            var e = t.findFirst("progress");
            e.angle = 0, e.active = !0;
            var i = {
                angle: 0
              },
              o = function() {
                e.angle = i.angle
              };
            t.tw.run(i, (function(e) {
              t._tween = e.to(5, {
                angle: 360
              }, {
                onUpdate: o
              }).set({
                angle: 0
              }).union().repeatForever().start()
            }))
          }
        }, n.prototype._stopLoadingAnim = function() {
          this._tween && (this.tw.rm(this._tween), this._tween = null), this._timer && (this.clearTimeout(this._timer), this._timer = null), this.findFirst("progress").active = !1
        }, n.prototype._onDestroy = function() {
          this._destroyed = !0, t.fashionResMgr.clearRef(this.node.uuid), t.fashionResMgr.checkRelease()
        }, n
      }(a.CC.PWgt);
    t.PFashionUnitSkel = n, i(n.prototype, "G.PFashionUnitSkel")
  }(u || (u = {})),
  function(t) {
    ! function(t) {
      t.genVGs("modosdkConfig", {})
    }(t.PROJ || (t.PROJ = {}))
  }(a || (a = {})),
  function(t) {
    (t.UT || (t.UT = {})).limitSocketLines = function() {
      t.UT.isTt() && (a.PROJ.wsCountLimit = 5)
    }
  }(u || (u = {})),
  function(t) {
    var e = window.CCB,
      i = e && e.indexInfo,
      o = i && i.lang;
    o && (t.lang = o), t.SYS.api.register("reloadGame", {
      native: function(e, i, o) {
        var n = t.AB.mgr,
          r = n && n.isEnabled("basic", "restartApp");
        if ("iOS" == t.SYS.os) return r ? void n.getPlugin("basic").run(null, "restartApp", {}, (function(e) {
          e && t.error(e)
        })) : (cc.game.restart(), void o());
        cc.game.restart(), r ? n.getPlugin("basic").run(null, "restartApp", {}, (function(e) {
          e && t.error(e), o()
        })) : o()
      }
    })
  }(a || (a = {})),
  function(e) {
    a.DD.newExpMode = !0, a.CC.__fix_spriteSizeWithWidget = !0, a.PROJ.clearTimerWhenExit = !0, a.PROJ.clearTwWhenExit = !0, a.R.main.resJsonUrl = "res.bin", a.EDITOR && (a.R.main.resJsonDisabled = !0), e.isTtIos = !1, e.isHWKYX = !1, e.isZfb = !1;
    var i = new a.CC.ScaleMode;
    i.designWidth = 640, i.designHeight = 1030, i.setMaskImgGetter((function(t, e) {
      return "t" == t && e > 160 ? "bg_mask_t" : "b" == t && e > 160 ? "bg_mask_b" : "l" == t && e ? "bg_mask_l" : "r" == t && e ? "bg_mask_r" : null
    }));
    var o = {},
      n = {};

    function r(t, i, r, s) {
      var u = e.gMgr && e.gMgr.accCtrl,
        h = u && u.d.id,
        p = window.CCB;
      if (void 0 === n[t] && p && p.reportBegin) {
        var l = null,
          d = !1;
        if ("res" == t) {
          var f = a.preLoader.resInfoMap;
          for (var g in l = [], d = !0, f)
            for (var _ = f[g] || [], m = 0, y = _.length; m < y; m++) {
              var v = _[m];
              l.indexOf(v) < 0 && l.push(v)
            }
        } else "data" == t && (l = [].concat(a.preLoader.dataUrlList));
        var T = {
          isBeforeAcc: !h
        };
        l && (T.resList = l, T.toCheckRes = d, i.total = T.total = l.length, i.cur = T.cur = 0, a.R.on("LOADED", (function(e) {
          var i = l.indexOf(e);
          i < 0 || (l.splice(i, 1), d && !a.R.get(e) || (T.cur++, c(t, T)))
        }), o)), T.report = p.reportBegin("preLoader-" + t, i, r, (function(t) {
          s ? s(t) : null != T.cur && (t.cur = T.cur)
        })), n[t] = T
      }
    }

    function s(t, e, i) {
      var o = n[t],
        r = o && o.report;
      if (r) {
        var s = o.resList,
          c = o.toCheckRes;
        if (s && s.length) {
          for (var u = 0, h = 0, p = s.length; h < p; h++) {
            var l = s[h];
            c && !a.R.get(l) || u++
          }
          s.length = 0, e.cur = o.cur = (o.cur || 0) + u
        }
        n[t] = null, r(e, i)
      }
    }

    function c(t, e) {
      var i = n[t],
        o = i && i.report;
      o && o.ing && o.ing(e)
    }
    e._reportBegin = r, e._reportEnd = s, e._reportIng = c, a.CC.setScaleMode(i), a.R.main.dir_resource = "mo/zh/", a.PROJ.emitter.on(a.PROJ.AFTER_CFG, (function() {
      1e4 == a.SDK.sdkId && (console.log(a.PROJ.modosdkConfig), a.SDK.initConfig(a.PROJ.modosdkConfig))
    })), a.preLoader.onTestGw((function(t) {
      a.NET.helper.tryGw((function(i) {
        i && e.error(i), t()
      }))
    })), a.R.defaultRawBundleName = "raw", a.R.defaultWgtBundleName = "base", a.R.presetBundles([{
      name: "comm",
      exps: [/^wgts\/comm\//, /^wgts\/jh\//]
    }, {
      name: "index",
      exps: [/^wgts\/index\//]
    }, {
      name: "sys",
      exps: [/^wgts\/sys\//]
    }, {
      name: "sdk",
      exps: [/^wgts\/sdk\//]
    }, {
      name: "fast",
      exps: [/^wgts\/fast\//]
    }, {
      name: "debug",
      exps: [/^wgts\/debug\//]
    }]), a.preLoader.on("ON_PROGRESS", (function(t, i) {
      e._onPreloaderProgress(t / i * .4 + .5, t, i)
    })), a.SYS.abNative.offAll("restart"), a.SYS.abNative.on("restart", (function() {
      if ("iOS" == a.SYS.os) {
        var i = t.$appInfo,
          o = i ? i.appVersion : null,
          n = o ? a.STR.getVerNum(o) : 0,
          r = a.STR.getVerNum("1.0.5");
        return console.error("===============>>>>>", n, r, n <= r), void cc.game.restart()
      }
      console.error("这里会调用 reloadGame"), a.SYS.api.run("reloadGame", {}, (function(t) {
        t && e.error(t)
      }))
    })), e.boot = function(t) {
      cc.debug.setDisplayStats(!1);
      var i = window.CCB,
        o = i && i.entryInfo;
      a.SDK.sdkId = !o || o.isDev ? 99999 : 1e4, a.initGMgr(), e.timeStorage.initGw(),
        function(t, i, o, n) {
          var c;
          e.sdk.on("ON_INITED", (function() {
            e.sdkInitData = e.sdk.getInitData(), console.warn("sdkInitData: ", JSON.stringify(e.sdkInitData));
            var t = e.sdkInitData.env || "prod";
            a.PROJ.isAud_ios = "aud" == t, a.PROJ.isAud = 0 == t.indexOf("aud"), e.sdk.on("btnBack", (function(t) {
              console.log("收到安卓返回键事件：btnBack")
            })), e.sdk.on("logout", (function() {
              "iOS" != a.SYS.os && cc.game.restart()
            }));
            var n = e.sdk.getInitData().launchOptions;
            c = n && "directPlay" == n.scene ? new e.PreloaderPhaseHandlerTT(i, o) : n && "directPlayCustomer" == n.scene ? new e.PreloaderPhaseHandlerTTCustomer(i, o) : new e.PreloaderPhaseHandlerBase(i, o);
            var r = e.UT.isHuaWeiQuickGame() ? "common/qd/appAgreementRT/AppAgreementRTDlg" : "common/qd/appAgreement/AppAgreementDlg";
            e.sdk.registerUi("privacyAgreementDlg", {
              show: function(t) {
                return e.uiMgr.show(r, {
                  data: {
                    $$lstTab: [{
                      title: t.protocol.title
                    }, {
                      title: t.privacy.title
                    }],
                    privContent: t.privacy,
                    protoContent: t.protocol,
                    closeCb: t.close,
                    agree: t.agree,
                    disagree: t.disagree,
                    showAgreeBtn: t.showAgreeBtn
                  }
                }), {
                  close: function() {
                    e.uiMgr.close(r)
                  }
                }
              }
            })
          }));
          var u = a.preLoader;
          u.setResInfo("global", ["sp/sp.bin", "img_transparent"]), u.setResInfo("global", ["ui/ui_comm.sht", "ui/ui_bar.sht", "ui/ui_btn.sht", "ui/ui_s9g.sht", "ico_juhua", "wgts/jh/JuHua.prefab", "wgts/comm/guide/comp/GuideCircAnim.prefab", "wgts/comm/guide/comp/GuideFingerAnim.prefab", "wgts/comm/guide/GuideDlg.prefab", "wgts/comm/guide/SoftGuide.prefab", "ui/ui_guide.sht", "sp/eff_click.png", "img_splash", "materials/TilingSpriteMat.mtl", "wgts/common/fly/FlyItem.prefab", "wgts/common/comp/PopTip.prefab"]), u.preloadBundles = ["comm"], u.on("ON_PHASE", (function(t, i) {
            var o = i.loadingList,
              n = i.loadedList;
            if ("res" == t && i.loadedList.indexOf("res") >= 0) {
              var c = a.R.get("sp/sp.bin", "content");
              c && (c = a.STR.from(c), c = JSON.parse(c), a.CC.setSpAniCfg(c));
              var u = a.R.get("img_transparent", "sf");
              u && (a.CC.emptyTexture = u)
            }
            try {
              if (o.indexOf(t) >= 0) {
                if ("loadResAfterLoginAcc" == t) return;
                r(t, {}, !0)
              } else n.indexOf(t) >= 0 && s(t, {})
            } catch (t) {
              e.error(t)
            }
          })), a.EDITOR || (u.langTextUrl = "data/g-lang-text.bin", u.dataUrlList = ["data/g-data.bin", "data/g-data-dlg-main.bin", "data/g-data-dlg-evt.bin"]), u.onInitSdk((function(t) {
            e.sdk.run("init", {}, t), "Android" == a.SYS.os && cc.sys.isNative && e.sdk.on("btnBack", (function() {
              a.MSG.show(3504, (function() {
                cc.game.end()
              })), console.log("收到安卓返回键事件：btnBack")
            })), e.sdk.on("can_not_pay", (function() {
              e.mdyRchgPanelOpen() && a.MSG.show(3419, (function() {
                e.JumpUT.jump(100)
              }))
            }))
          })), u.registerPhase("loadCommonSubPackage", (function(t) {
            c.onLoadCommonSubPackage(t)
          })), u.registerPhase("loginAcc", (function(t) {
            c.onLoginAcc(t)
          })), u.registerPhase("loadResAfterLoginAcc", (function(t) {
            c.onLoadResAfterLoginAcc(t)
          })), u.registerPhase("loadResAfterLoginAcc", (function(t) {
            c.loadResAfterLoginAcc(t)
          })), u.registerPhase("loadFastBundle", (function(t) {
            c.onLoadFastBundle(t)
          })), u.load((function(t) {
            if (t) return n(t);
            c.onLoaded(), n()
          }))
        }(0, ["loading", "btn_index_gg", "btn_index_kf", "img_index_logo", "wgts/index/IndexBg.prefab", "wgts/index/IndexEnter.prefab"], ["bg_story_bj1", "spine/4002/main.skel", "spine/4002/main.png", "spine/2012/main.skel", "spine/2012/main.png", "spine/5030/main.skel", "spine/5030/main.png", "wgts/fast/opening/FirstActUI.prefab", "wgts/fast/opening/SecondActUI.prefab", "wgts/fast/opening/ThirdActUI.prefab"], (function(e) {
          if (e) return t(e);
          t()
        }))
    }
  }(u || (u = {})),
  function(t) {
    var e = function(t) {
      function e() {
        var e = t.apply(this, arguments) || this;
        return e.dstOpacity = 204, e.duration = .8, e
      }
      return o(e, t), e.prototype.onLoad = function() {
        this._uiOpacity = this.getComponent("cc.UIOpacity") || this.addComponent("cc.UIOpacity"), this._play()
      }, e.prototype._play = function() {
        var t = this,
          e = {
            v: t._uiOpacity.opacity
          },
          i = function() {
            t.isValid && t.enabled && (t._uiOpacity.opacity = e.v)
          };
        t._tw = cc.tween(e).to(t.duration, {
          v: 255
        }, {
          easing: "quadInOut",
          onUpdate: i
        }).to(t.duration, {
          v: t.dstOpacity
        }, {
          easing: "quadInOut",
          onUpdate: i
        }).union().repeatForever().start()
      }, e.prototype.onDestroy = function() {
        this._tw && (this._tw.stop(), this._tw = null)
      }, e
    }(a.CC.Comp);
    t.BreatheOpacityAni = e, i(e.prototype, "G.BreatheOpacityAni")
  }(u || (u = {})),
  function(t) {
    var e = function(t) {
      function e() {
        var e = t.apply(this, arguments) || this;
        return e.gap = 0, e.sacleNum = 1, e.distance = .9, e.totDuration = .8, e
      }
      return o(e, t), e.prototype.onLoad = function() {
        this._play()
      }, e.prototype._play = function() {
        var t = this,
          e = {
            v: t.distance
          },
          i = function() {
            if (t.isValid && t.enabled) {
              var i = t.node.scale.x > 0 ? 1 : -1,
                o = t.node.scale.y > 0 ? 1 : -1;
              t.node.setScale(e.v * i, e.v * o)
            }
          };
        t._tw = cc.tween(e).to(t.totDuration, {
          v: 1
        }, {
          easing: "quadInOut",
          onUpdate: i
        }).to(t.totDuration, {
          v: t.distance
        }, {
          easing: "quadInOut",
          onUpdate: i
        }).union().repeat(t.sacleNum).call((function() {
          a.setTimeout((function() {
            t.isValid && (t._tw && t._tw.stop(), t._play())
          }), 1e3 * t.gap)
        })).start()
      }, e.prototype.onDestroy = function() {
        this._tw && (this._tw.stop(), this._tw = null)
      }, e
    }(a.CC.Comp);
    t.BreatheAni = e, i(e.prototype, "G.BreatheAni")
  }(u || (u = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return o(e, t), e.prototype.onEnable = function() {
        this._play()
      }, e.prototype.onDisable = function() {
        this._stop()
      }, e.prototype._play = function() {
        var t = this,
          e = t.startScale,
          i = t.endScale,
          o = {
            scaleX: e.x,
            scaleY: e.y
          },
          n = function() {
            t.node.isValid && t.node.setScale(o.scaleX, o.scaleY)
          };
        t._tw = cc.tween(o), t._tw.to(1.5, {
          scaleX: i.x,
          scaleY: i.y
        }, {
          onUpdate: n
        }).to(1.5, {
          scaleX: e.x,
          scaleY: e.y
        }, {
          onUpdate: n
        }).union().repeatForever().start()
      }, e.prototype._stop = function() {
        this._tw && (this._tw.stop(), this._tw = null)
      }, e
    }(a.CC.Comp);
    t.StretchAni = e, i(e.prototype, "G.StretchAni")
  }(u || (u = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return o(e, t), e.prototype.onEnable = function() {
        this._play()
      }, e.prototype.onDisable = function() {
        this._stop()
      }, e.prototype._play = function() {
        this._tw || (this._tw = cc.tween(this.node), this._tw.to(.1, {
          angle: 10
        }).to(.1, {
          angle: 0
        }).to(.1, {
          angle: -10
        }).to(.1, {
          angle: 0
        }).delay(.5).union().repeatForever().start())
      }, e.prototype._stop = function() {
        this._tw && (this._tw.stop(), this._tw = null)
      }, e
    }(cc.Component);
    t.ShakeAni = e, i(e.prototype, "G.ShakeAni")
  }(u || (u = {})),
  function(t) {
    var e = function(t) {
      function e() {
        var e = t.apply(this, arguments) || this;
        return e._duration = 0, e
      }
      return o(e, t), e.prototype._onSkinEnter_b = function() {
        this.setDataOnly({
          _curNum: this.d.num
        }), this.ddWgt.on("num", this._onNumChg, this), this._duration = this.d.duration || .3
      }, e.prototype._onNumChg = function(t) {
        var e = this;
        e.tw.rmAll();
        var i = {
            num: e.d._curNum || 0
          },
          o = function() {
            e.setDataOnly({
              _curNum: Number(Math.floor(i.num))
            })
          };
        e.tw.run(i, (function(t) {
          t.to(e._duration, {
            num: e.d.num
          }, {
            onUpdate: o
          }).start()
        }))
      }, e
    }(a.CC.PWgt);
    t.PRollNum = e, i(e.prototype, "G.PRollNum"), e.join("ZooGamePopRollNum"), e.join("ZooGamePopSettleRollNum"), e.join("ZooGamePopSettleRollCoin"), e.join("ZooPopRollNum"), e.join(/^RollNum_/)
  }(u || (u = {})),
  function(t) {
    ! function(t) {
      ! function(t) {
        var e = function(t) {
          function e() {
            return null !== t && t.apply(this, arguments) || this
          }
          return o(e, t), e.prototype._onEnter = function() {
            a.EDITOR || this._refreshRch()
          }, e.prototype._refreshRch = function() {
            if (this.d.$ctrl) {
              var t = a.D.getMCfg("c_rchg");
              this.setDataOnly({
                _rchg: this.d.$ctrl.d.cfg.cny * t.$exchRate
              })
            }
          }, e.prototype._onPipeData = function(t, e, i) {
            e.$ctrl && this._refreshRch()
          }, e
        }(a.CC.PWgt);
        t.PRchgAdd = e, i(e.prototype, "G.NS.PRchgAdd.PRchgAdd"), e.join("RchgAdd"), e.join("ActHotSaleRchgAdd")
      }(t.PRchgAdd || (t.PRchgAdd = {}))
    }(t.NS || (t.NS = {}))
  }(u || (u = {})),
  function(t) {
    var e = function() {
      function e(t, e) {
        this._phase_loadResAfterLoginAcc = "loadResAfterLoginAcc", this._phase_loginRole = "loginRole", this._tmpCtx = {}, this._resList = [], this._resListQuickEnter = [], this._resList = t, this._resListQuickEnter = e
      }
      return e.prototype.onLoadCommonSubPackage = function(t) {
        var e = window.CCB;
        if (!e || !e.loadSubPackage) return t();
        e.loadSubPackage("common", (function() {
          a.INTERPRETER.patchMgr.checkAll(), t()
        }))
      }, e.prototype.onLoginAcc = function(e) {
        if (a.EDITOR) return e();
        var i = this._phase_loginRole;
        t.UT.limitSocketLines(), a.emitter.emit("$xlsxReady_1"), t._reportBegin(i, {}, !0), t.loginMgr.login((function(o) {
          t._reportEnd(i, {}, o), o || a.emitter.emit("$accReady"), e(o)
        }))
      }, e.prototype.onLoadResAfterLoginAcc = function(e) {
        if (a.EDITOR) return e();
        t.audioMgr.init();
        var i = {};
        i.PIndexScene = this._resList;
        var o = this._tmpCtx,
          n = this._phase_loadResAfterLoginAcc,
          r = [];
        for (var s in i)
          for (var c = i[s] || [], u = 0, h = c.length; u < h; u++) {
            var p = c[u];
            r.indexOf(p) < 0 && r.push(p)
          }
        var l = {
          cur: 0,
          total: r.length
        };
        t._reportBegin(n, {
          cur: 0,
          total: l.total
        }, !0, (function(t) {
          t.cur = l.cur
        }));
        var d = function() {
            for (var t = !1, e = r.length - 1; e >= 0; e--) {
              var i = r[e];
              a.R.get(i) && (r.splice(e, 1), l.cur++, t = !0)
            }
            return t
          },
          f = function() {
            r.length && d() && t._reportIng(n, l)
          };
        a.R.on("LOADED", f, o), a.CHAIN.begin(i).limit(1, (function(t, e, i) {
          a.R.loadTo(e, t, i)
        })).end((function(i) {
          a.R.off("LOADED", f, o), d(), t._reportEnd(n, {
            cur: l.cur
          }, i), e(i)
        }))
      }, e.prototype.loadResAfterLoginAcc = function(e) {
        if (a.EDITOR) return e();
        this._quickEnter = t.checkQuickEnter();
        var i = {};
        this._quickEnter ? i.POpeningScene = this._resListQuickEnter : i.PIndexScene = this._resList, a.CHAIN.begin(i).limit(1, (function(t, e, i) {
          a.R.loadTo(e, t, i)
        })).end(e)
      }, e.prototype.onLoadFastBundle = function(t) {
        if (a.EDITOR) return t();
        var e = this._quickEnter ? "fast" : "index";
        a.R.loadBundle(e, (function() {
          a.R.loadBundle("base", (function() {})), t()
        }))
      }, e.prototype.onLoaded = function() {
        t.sdkInitData && 99999 == t.sdkInitData.sdkId && t.UT.sdkRun("closeLoading", {}), t._reportBegin("showIndexScene", {}, !0);
        var e = t.checkQuickEnter(),
          i = "PIndexScene";

        function o() {
          e ? (i = t.UT.isEnterOpeningScene() ? "POpeningScene" : "PHomeScene", t.loginMgr.enter((function(t, e) {
            t || (a.emitter.emit("EnterGameScene"), n())
          }))) : n()
        }

        function n() {
          t.uiMgr.show(i, {
            cb: function() {
              "PHomeScene" == i && t.UT.sdkRun("closeLoading", {}), t._reportEnd("showIndexScene", {})
            },
            data: {}
          })
        }
        t.UT.isMiniGame() ? setTimeout((function() {
          o()
        }), 200) : o(), t._onScreenAdapt(), t.isTtIos = t.UT.isTt() && cc.sys.os == cc.sys.OS_IOS, t.isHWKYX = t.UT.isHuaWeiQuickGame(), t.isZfb = t.UT.isZfb()
      }, e
    }();
    t.PreloaderPhaseHandlerBase = e, i(e.prototype, "G.PreloaderPhaseHandlerBase")
  }(u || (u = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return o(i, e), i.prototype.onLoaded = function() {
        t._onScreenAdapt(), t.isTtIos = t.UT.isTt() && cc.sys.os == cc.sys.OS_IOS;
        var e = t.gsInfoMgr.getMb(t.gsInfoMgr.data.selectedIdx);
        return e ? t.gsInfoMgr.isWhite() || 1 != e.isClose ? void this.loginRole() : (a.MSG.show(103), void t.uiMgr.show("PIndexScene", {
          cb: function() {
            t.UT.sdkRun("closeLoading", {})
          },
          data: {}
        })) : a.MSG.show(102)
      }, i.prototype.loginRole = function() {
        t.loginMgr.enter((function(e, i) {
          if (!e) {
            a.emitter.emit("EnterGameScene");
            var o = cc.game.totalTime;
            t.uiMgr.show("PHomeScene", {
              toReplace: !0,
              cb: function() {
                t.UT.sdkRun("closeLoading", {}), t.UT.sdkRun("sendBI", {
                  event: "direct_play_ready",
                  cost_time: cc.game.totalTime - o
                }, (function(t, e) {}))
              }
            })
          }
        }))
      }, i
    }(t.PreloaderPhaseHandlerBase);
    t.PreloaderPhaseHandlerTT = e, i(e.prototype, "G.PreloaderPhaseHandlerTT")
  }(u || (u = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return o(i, e), i.prototype.onLoaded = function() {
        t._onScreenAdapt(), t.isTtIos = t.UT.isTt() && cc.sys.os == cc.sys.OS_IOS;
        var e = t.gsInfoMgr.getMb(t.gsInfoMgr.data.selectedIdx);
        return e ? t.gsInfoMgr.isWhite() || 1 != e.isClose ? void this.enterGame() : (a.MSG.show(103), void t.uiMgr.show("PIndexScene", {
          cb: function() {
            t.UT.sdkRun("closeLoading", {})
          },
          data: {}
        })) : a.MSG.show(102)
      }, i.prototype.enterGame = function() {
        var e = cc.game.totalTime;
        t.uiMgr.show("POpeningScene", {
          toReplace: !0,
          cb: function() {
            t.UT.sdkRun("closeLoading", {}), t.UT.sdkRun("sendBI", {
              event: "direct_play_ready",
              cost_time: cc.game.totalTime - e
            }, (function(t, e) {}))
          },
          data: {}
        })
      }, i
    }(t.PreloaderPhaseHandlerBase);
    t.PreloaderPhaseHandlerTTCustomer = e, i(e.prototype, "G.PreloaderPhaseHandlerTTCustomer")
  }(u || (u = {})),
  function(t) {
    var e = function(t) {
      function e() {
        var e = t.apply(this, arguments) || this;
        return e._isSkinEnter = !1, e
      }
      return o(e, t), e.prototype._onEnter = function() {
        this.ddWgt.on("isRun", this._refreshRun, this), this._textNode.on(cc.Node.EventType.SIZE_CHANGED, this._refreshRun, this), this.setDataOnly({
          _contentWidth: this.skin.getComponent(cc.UITransform).width
        }), this._doAni()
      }, e.prototype._onSkin_a = function() {
        t.prototype._onSkin_a.call(this), this._textNode = this.findFirst("grp_text")
      }, e.prototype._onSkinEnter_a = function() {
        t.prototype._onSkinEnter_a.call(this), this._isSkinEnter = !0, this._doAni()
      }, e.prototype._refreshRun = function() {
        this._textNode.getComponent(cc.UITransform).width <= this.skin.getComponent(cc.UITransform).width ? this._textNode.setPosition(0, 0) : this.d.isRun ? this._doAni() : (this.tw.rmByTarget(this._textNode), this._textNode.setPosition(0, 0))
      }, e.prototype._doAni = function() {
        if (this._isSkinEnter) {
          var t = this.skin.getComponent(cc.UITransform).width,
            e = this._textNode.getComponent(cc.UITransform).width;
          if (this.tw.rmByTarget(this._textNode), t > e) this._textNode.setPosition(0, 0);
          else {
            this.d.speed || this.setDataOnly({
              speed: 13
            }), this.d.stayTime || this.setDataOnly({
              stayTime: .5
            });
            var i = this.d.stayTime,
              o = (t - e) / 2,
              n = Math.abs(o) / this.d.speed;
            this._textNode.setPosition(-o, 0), this.tw.run(this._textNode, (function(t) {
              t.to(n, {
                position: {
                  x: o
                }
              }).delay(i).to(n, {
                position: {
                  x: -o
                }
              }).delay(i).union().repeatForever()
            }), this)
          }
        }
      }, e.prototype._onExit_b = function() {
        t.prototype._onExit_b.call(this), this.ddWgt.off("isRun", this._refreshRun, this), this._textNode && this._textNode.off(cc.Node.EventType.SIZE_CHANGED, this._refreshRun, this)
      }, e
    }(a.CC.PWgt);
    t.PSlideText = e, i(e.prototype, "G.PSlideText"), e.join("SlideText")
  }(u || (u = {})),
  function(t) {
    var e;
    ! function(t) {
      ! function(t) {
        ! function(t) {
          t.s9g_66 = "s9g_66", t.s9g_129 = "s9g_129"
        }(t.THEME_TYPE || (t.THEME_TYPE = {})),
        function(t) {
          t.left = "left", t.center = "center", t.right = "right"
        }(t.DIR_TYPE || (t.DIR_TYPE = {})),
        function(t) {
          t.HAL = "HAL", t.HAC = "HAC"
        }(t.ALIGN_TYPE || (t.ALIGN_TYPE = {}))
      }(t.PPopTip || (t.PPopTip = {}))
    }(e = t.NS || (t.NS = {}));
    var n = function(t) {
      function i() {
        var e = t.apply(this, arguments) || this;
        return e._timer = null, e
      }
      return o(i, t), i.prototype._onEnter = function() {
        var t = this.findFirst("content").getComponent(cc.UITransform),
          i = this.findFirst("arrow").getComponent(cc.Widget);
        switch (this.d.dir) {
          case e.PPopTip.DIR_TYPE.left:
            t.setAnchorPoint(.1, 0), i.isAlignLeft = !0, i.left = 20;
            break;
          case e.PPopTip.DIR_TYPE.center:
            t.setAnchorPoint(.5, 0), i.isAlignHorizontalCenter = !0, i.horizontalCenter = 0;
            break;
          case e.PPopTip.DIR_TYPE.right:
            t.setAnchorPoint(.9, 0), i.isAlignRight = !0, i.right = 20
        }
        switch (this.d.theme) {
          case e.PPopTip.THEME_TYPE.s9g_129:
            i.bottom = -9.5
        }
        i.updateAlignment()
      }, i.prototype._onSkinEnter = function() {
        this._playEnterAnim()
      }, i.prototype._playEnterAnim = function() {
        var t = this,
          e = t.findFirst("grp"),
          i = e.getPosition().x || 0,
          o = e.getPosition().y || 0,
          n = {
            opacity: 0,
            y: o - 20,
            scale: .8
          },
          r = e.getComponent(cc.UIOpacity) || e.addComponent(cc.UIOpacity);
        t._timer && t.clearTimeout(t._timer);
        var s = function() {
          t.valid() && (e.setPosition(i, n.y), r.opacity = n.opacity)
        };
        t.tw.run(n, (function(e) {
          e.to(.25, {
            opacity: 255,
            y: o,
            scale: 1
          }, {
            easing: cc.easing.quadOut,
            onUpdate: s
          }).start(), t._timer && t.clearTimeout(t._timer), t.d.unAutoClose || (t._timer = t.setTimeout((function() {
            t._playExitAnim()
          }), 1e3))
        }))
      }, i.prototype._playExitAnim = function() {
        var t = this;
        if (t.valid()) {
          var e = t.findFirst("grp"),
            i = e.getPosition().x || 0,
            o = e.getPosition().y || 0,
            n = e.scale.x,
            r = {
              opacity: 255,
              y: o,
              scale: n
            },
            s = e.getComponent(cc.UIOpacity) || e.addComponent(cc.UIOpacity),
            a = function() {
              t.valid() && (e.setPosition(i, r.y), s.opacity = r.opacity)
            };
          t.tw.run(r, (function(t) {
            t.to(.25, {
              opacity: 0,
              y: o - 30,
              scale: .8
            }, {
              easing: cc.easing.quadOut,
              onUpdate: a
            }).start()
          }))
        }
      }, i.prototype._onTouchOutside = function() {
        this.close()
      }, i
    }(t.PBasePopupMenu);
    n.RES_PATH = "wgts/common/comp/PopTip", t.PPopTip = n, i(n.prototype, "G.PPopTip")
  }(u || (u = {})),
  function(t) {
    var e = function() {
      this.touchId = null, this.uiPos = new cc.math.Vec2, this.evt = null
    };
    i(e.prototype, "TouchInfo");
    var n = function(i) {
      function n() {
        var t = i.apply(this, arguments) || this;
        return t._touchInfoStack = [], t._initDst = 0, t._tempVec2 = new cc.math.Vec2, t._tempVec2_1 = new cc.math.Vec2, t
      }
      return o(n, i), n.prototype.onLoad = function() {
        this.init()
      }, n.prototype.onEnable = function() {
        i.prototype.onEnable.call(this), a.SYS.isBrowser || cc.game.on(cc.Game.EVENT_SHOW, this._onForeGround, this)
      }, n.prototype.onDisable = function() {
        i.prototype.onDisable.call(this), this.recyleTouchInfo(), a.SYS.isBrowser || cc.game.off(cc.Game.EVENT_SHOW, this._onForeGround, this)
      }, n.prototype._onForeGround = function() {
        var t = this;
        a.nextTick((function() {
          if (t._visibleSize) {
            var e = cc.view.getVisibleSize();
            e.width == t._visibleSize.width && e.height == t._visibleSize.height || t.init()
          }
        }))
      }, n.prototype.init = function() {
        this._touchInfoPool = [new e, new e];
        var i = a.CC.$$scaleMode,
          o = this._visibleSize = cc.view.getVisibleSize(),
          n = this._viewSize = new cc.math.Size(i.width, Math.max(o.height, i.height)),
          r = n.width,
          s = n.height,
          c = this.content,
          u = this._contentUITrans = c.getComponent(cc.UITransform),
          h = t.mapSize,
          p = h.width,
          l = h.height;
        u.setContentSize(p, l);
        var d = this._initMapSize = new cc.math.Size(p, l),
          f = this.node.getComponent(cc.UITransform);
        f.setContentSize(r, s), this.node.setPosition(cc.math.v3(-r / 2, -s / 2)), this._screenCenter = f.convertToWorldSpaceAR(new cc.math.Vec3(r / 2, s / 2, 0)), this._bounceMaxScale = 1.6, this._maxScale = 1.3;
        var g = Math.max(d.width, r),
          _ = Math.max(d.height, s);
        this._minScale = Math.max(r / g, s / _), this._bounceMinScale = this._minScale + .03;
        var m = this._initScale = t.mapScale = Math.max(this._bounceMinScale, .9);
        this.setMapScale(m, null, !0), this._twObj = {
          scale: c.scale.x
        }
      }, n.prototype._onTouchBegan = function(e, o) {
        if (this._touchInfoPool.length && t.mapTouchEnabled) {
          a.emitter.emit("OnTouchMapBegin", e), cc.Tween.stopAllByTarget(this._twObj);
          var n = this._touchInfoPool.pop(),
            r = this._touchInfoStack,
            s = e.getAllTouches();
          if (r.length >= s.length && this.recyleTouchInfo(), t.UT.isZfb() && cc.sys.os == cc.sys.OS.ANDROID)
            for (var c = 0; c < s.length; c++) {
              for (var u = s[c], h = !1, p = 0; p < r.length; p++)
                if (r[p].touchId == u.getID()) {
                  h = !0;
                  break
                } if (!h) {
                e.touch = u;
                break
              }
            }
          r.push(n), n.touchId = e.getID(), n.evt = e, e.getUILocation(n.uiPos), 1 == r.length ? i.prototype._onTouchBegan.call(this, e, o) : this._isDoubleTouch = !0
        }
      }, n.prototype._onTouchMoved = function(e, i) {
        if (t.mapTouchEnabled) {
          var o = this.getTouchInfo(e.getID());
          if (o)
            if (this._touchInfoStack.length > 1) {
              e.getUILocation(o.uiPos);
              var n = .002 * cc.math.Vec2.distance(this._touchInfoStack[0].uiPos, this._touchInfoStack[1].uiPos);
              if (!this._initDst) return void(this._initDst = n);
              var r = n - this._initDst;
              this.scaleMap(r, this._screenCenter), this._initDst = n, this._touchMoved = !0, a.emitter.emit("OnMapScale", e)
            } else {
              if (!this.enabledInHierarchy || !this._content) return;
              if (this._hasNestedViewGroup(e, i)) return;
              var s = e.touch;
              if (this._handleMoveLogic(s), !this.cancelInnerEvents) return;
              if (a.emitter.emit("OnTouchMapMove", e), !this._touchMoved) {
                var c = s.getUILocation(this._tempVec2);
                c.subtract(s.getUIStartLocation(this._tempVec2_1)), c.length() > 7 && (this._touchMoved = !0, a.emitter.emit("onCancelMapInner", e))
              }
              this._stopPropagationIfTargetIsMe(e)
            }
        }
      }, n.prototype._onTouchEnded = function(t, e) {
        this.onTouchRelease(t) && (this._touchInfoStack.length ? this._touchMoved && (t.propagationStopped = !0) : (a.emitter.emit("OnTouchMapEnd", t), i.prototype._onTouchEnded.call(this, t, e), this._isDoubleTouch && (this._isDoubleTouch = !1, this.stopAutoScroll())))
      }, n.prototype._onTouchCancelled = function(t, e) {
        this.onTouchRelease(t) && (this._touchInfoStack.length || (a.emitter.emit("OnTouchMapEnd", t), i.prototype._onTouchCancelled.call(this, t, e), this._isDoubleTouch && (this._isDoubleTouch = !1, this.stopAutoScroll())))
      }, n.prototype.onTouchRelease = function(t) {
        return !!this.removeTouchInfo(t.getID()) && (this._initDst = 0, this.tweenMapScaleBorder(), !0)
      }, n.prototype._onMouseWheel = function(e, i) {
        if (t.mapTouchEnabled) {
          this._handlePressLogic();
          var o = e.getScrollY() > 0 ? .1 : -.1;
          this.scaleMap(o, this._screenCenter), this.unschedule(this.tweenMapScaleBorder), this.scheduleOnce(this.tweenMapScaleBorder, .1)
        }
      }, n.prototype.getTouchInfo = function(t) {
        for (var e = 0; e < this._touchInfoStack.length; e++)
          if (this._touchInfoStack[e].touchId == t) return this._touchInfoStack[e];
        return null
      }, n.prototype.removeTouchInfo = function(t) {
        for (var e = 0; e < this._touchInfoStack.length; e++)
          if (this._touchInfoStack[e].touchId == t) {
            var i = this._touchInfoStack.splice(e, 1)[0];
            return this._touchInfoPool.push(i), i
          } return null
      }, n.prototype.recyleTouchInfo = function() {
        for (; this._touchInfoStack.length;) {
          var t = this._touchInfoStack.pop();
          this._touchInfoPool.push(t)
        }
      }, n.prototype.scaleMap = function(e, i, o) {
        void 0 === o && (o = !1);
        var n = this._content,
          r = n.scale.x + e,
          s = this._minScale;
        if (r > this._bounceMaxScale && (r = this._bounceMaxScale), r < s && (r = s), this.mapScale != r || o) {
          t.mapScale = r;
          var c = this._contentUITrans.convertToNodeSpaceAR(i);
          n.setScale(r, r, r), this._contentUITrans.setContentSize(this.curMapWidth, this.curMapHeight);
          var u = this._contentUITrans.convertToWorldSpaceAR(c);
          t.UT.convertToDesignWorldPos(u, u), t.UT.convertToDesignWorldPos(i, i);
          var h = n.position.x + (i.x - u.x),
            p = n.position.y + (i.y - u.y);
          n.setPosition(h, p), t.UT.convertToRealWorldPos(u, u), t.UT.convertToRealWorldPos(i, i), this.checkLimitPos(), a.emitter.emit("OnMapScale")
        }
      }, n.prototype.setMapScale = function(t, e, i) {
        void 0 === e && (e = null), void 0 === i && (i = !1), this.scaleMap(t - this.mapScale, e || this._screenCenter, i)
      }, n.prototype.checkLimitPos = function() {
        var t = this.curMapWidth - this._viewSize.width,
          e = this.curMapHeight - this._viewSize.height,
          i = this._content;
        i.position.x > 0 && i.setPosition(0, i.position.y), i.position.x < -t && i.setPosition(-t, i.position.y), i.position.y > 0 && i.setPosition(i.position.x, 0), i.position.y < -e && i.setPosition(i.position.x, -e)
      }, n.prototype.tweenMapScaleBorder = function() {
        var t, e = this,
          i = e.mapScale;
        if (i > e._maxScale ? t = e._maxScale : i < e._bounceMinScale && (t = e._bounceMinScale), t && t != e.mapScale) {
          cc.Tween.stopAllByTarget(e._twObj), e._twObj.scale = e.mapScale;
          var o = e._twObj;
          cc.tween(o).to(.2, {
            scale: t
          }, {
            onUpdate: function() {
              e.setMapScale(o.scale)
            }
          }).start()
        }
      }, Object.defineProperty(n.prototype, "mapScale", {
        get: function() {
          return this._content.scale.x
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(n.prototype, "viewSize", {
        get: function() {
          return this._viewSize
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(n.prototype, "initMapSize", {
        get: function() {
          return this._initMapSize
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(n.prototype, "mapSize", {
        get: function() {
          return new cc.math.Size(this.curMapWidth, this.curMapHeight)
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(n.prototype, "curMapWidth", {
        get: function() {
          return Math.max(this._initMapSize.width, this._viewSize.width) * this.mapScale
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(n.prototype, "curMapHeight", {
        get: function() {
          return Math.max(this._initMapSize.height, this._viewSize.height) * this.mapScale
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(n.prototype, "initScale", {
        get: function() {
          return this._initScale
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(n.prototype, "bounceMinScale", {
        get: function() {
          return this._bounceMinScale
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(n.prototype, "maxScale", {
        get: function() {
          return this._maxScale
        },
        enumerable: !1,
        configurable: !0
      }), n
    }(cc.ScrollView);
    t.FarmMapTouch = n, i(n.prototype, "G.FarmMapTouch")
  }(u || (u = {})),
  function(t) {
    var e = function(e) {
      function i() {
        var t = e.apply(this, arguments) || this;
        return t._tempVec2 = new cc.math.Vec2, t._tempVec2_1 = new cc.math.Vec2, t._isMove = !1, t._isVertical = void 0, t
      }
      return o(i, e), i.prototype.onLoad = function() {
        this.init()
      }, i.prototype.init = function() {}, i.prototype._onTouchBegan = function(i, o) {
        if (t.fmlRaceMapTouchEnabled && i.currentTarget == i.target) {
          var n = i.getID();
          void 0 !== this._touchId && this._touchId != n || (e.prototype._onTouchBegan.call(this, i, o), this._isMove = !1, this._isVertical = void 0)
        }
      }, i.prototype._onTouchMoved = function(i, o) {
        if (t.fmlRaceMapTouchEnabled && i.currentTarget == i.target) {
          var n = i.getID();
          if (void 0 === this._touchId || this._touchId == n) {
            var r = i.touch,
              s = r.getUILocation(this._tempVec2);
            s.subtract(r.getUIStartLocation(this._tempVec2_1)), s.length() > 7 && (this._isMove = !0, void 0 === this._isVertical && (this._isVertical = Math.abs(s.y) > 4), e.prototype._onTouchMoved.call(this, i, o))
          }
        }
      }, i.prototype._getLocalAxisAlignDelta = function(t, i) {
        e.prototype._getLocalAxisAlignDelta.call(this, t, i), this._isVertical ? t.x = 0 : t.y = 0;
        var o = this._content;
        if (o) {
          var n = o.position,
            r = o._uiProps.uiTransformComp.contentSize,
            s = this.view.contentSize;
          if (this._isVertical) {
            var a = s.height - r.height - 30;
            (n.y >= 30 || n.y <= a) && (t.y = 0)
          } else {
            var c = s.width - r.width - 30;
            (n.x >= 30 || n.x <= c) && (t.x = 0)
          }
        }
      }, i.prototype._onTouchEnded = function(i, o) {
        var n = i.touch.getUIStartLocation(this._tempVec2_1);
        if (n.y < 200 && "box" == i.target.name && (i.propagationStopped = !0), t.fmlRaceMapTouchEnabled && i.currentTarget == i.target) {
          var r = i.getID();
          if (void 0 === this._touchId || this._touchId == r) {
            if (!this._isMove) {
              var s = i.target.getComponent(cc.UITransform).convertToNodeSpaceAR(new cc.math.Vec3(n.x, n.y, 1));
              s.x -= this.content.position.x, a.emitter.emit("FmlRaceShowClick", s)
            }
            e.prototype._onTouchEnded.call(this, i, o), this._isMove = !1, this._touchId = void 0
          }
        }
      }, i.prototype._onTouchCancelled = function(i, o) {
        if (t.fmlRaceMapTouchEnabled && i.currentTarget == i.target) {
          var n = i.getID();
          void 0 !== this._touchId && this._touchId != n || (e.prototype._onTouchCancelled.call(this, i, o), this._isMove = !1, this._touchId = void 0)
        }
      }, i
    }(cc.ScrollView);
    t.FmlRaceScrollView = e, i(e.prototype, "G.FmlRaceScrollView")
  }(u || (u = {}));