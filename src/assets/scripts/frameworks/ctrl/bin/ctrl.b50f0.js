var t, e, r, i, n, o, a = require("../../../../../../@babel/runtime/helpers/typeof"),
  s = window.__reflect,
  c = window.__extends;
r = window.mo = window.mo || {}, i = window.CONST = window.CONST || {}, window.modosdk = window.modosdk || {}, n = window.G = window.G || {}, window.gc = window.gc || {},
  function(t) {
    var e = function(t, e) {
        return Math.max.apply(Math, arguments)
      },
      r = function(t, e) {
        return Math.min.apply(Math, arguments)
      },
      i = function(t, e) {
        return 0 | Math.random() * (e - t + 1) + t
      },
      n = function(t) {
        return parseInt(t)
      };
    t.sign_calPatchConsume = function(t) {
      return r(5 * t, 20)
    }, t.calClearCulCdCost = function(t) {
      return e(Math.ceil(t / 360), 1)
    }, t.calFlowerOrderGld = function(t, e, r) {
      return Math.round(t * e * (1 + r))
    }, t.calFlowerOrderExp = function(t, e, r) {
      return Math.round(t * e * (1 + r))
    }, t.calFlowerArtSellGld = function(t, e, r) {
      return Math.round(t * e * (1 + r))
    }, t.calClearjadePoolCdCost = function(t) {
      return e(n(t / 360 + 1), 1)
    }, t.calFlowerUpgradeItemCost = function(t, r) {
      return e(Math.round(t * r / 100), 1)
    }, t.calFlowerUpgradeGldCost = function(t, r) {
      return e(Math.round(t * r / 100), 1)
    }, t.calCulShopPrice = function(t) {
      return Math.round(t * (.8 + .4 * Math.random()))
    }, t.calCulShopRefreshCost = function(t) {
      return t < 3 ? 0 : t < 7 ? Math.pow(2, t - 3) : Math.min(4 * t - 16, 20)
    }, t.calOrderRefreshCost = function(t) {
      return Math.min(2 * t, 10)
    }, t.calPearlBigRate = function(t) {
      return .08 + .01 * t
    }, t.calOrderTeamGld = function(t, e, r) {
      return Math.round((t + r) * (1 + e))
    }, t.calOrderTeamExp = function(t, e, r, i) {
      return Math.round((t + i) * (1 + e) * (1 + r))
    }, t.calDrawBigWgt = function(t) {
      return t < 251 ? 0 : .001 * n(t / 10 - 24.1)
    }, t.calGuildFlowerShareNum = function(t) {
      return Math.min(12 * t, 180)
    }, t.calGuildShopUnlock = function(t) {
      return Math.max(10 * t, 10)
    }, t.calGuildCdDmd = function(t) {
      return Math.max(n(t / 216), 1)
    }, t.calFlowerBattleRwdPool = function(t, e) {
      return Math.max(Math.round(t * e * .5 / 1e4), 1)
    }, t.calFlowerBattleWinRwd = function(t, e) {
      return Math.max(Math.round(t * e * .5 / 1e4), 1)
    }, t.calFlowerBattleEqualRwd = function(t, e) {
      return Math.max(Math.round(t * e * .25 / 1e4), 1)
    }, t.calActGiftBagCdCost = function(t) {
      return Math.max(Math.ceil(t / 60), 1)
    }, t.calFlowerGift = function(t) {
      return i(0, 3e5) <= t
    }, t.calFlowerMarket = function(t) {
      return Math.min(Math.pow(2, Math.floor(t / 5)), 128)
    }, t.rechargeGroupHope = function(t, e, r) {
      return Math.max(Math.min(Math.floor(.05 * t), e), r)
    }, t.calFmlRaceMultiple = function(t) {
      return Math.min(Math.max(Math.floor(t / 60), 1), 4) + Math.max(Math.floor(t / 200) - 1, 0)
    }, t.calFmlRaceNum = function(t, e, r, i) {
      return t * (e + r + i)
    }, t.calFmlRaceGroupNum = function(t, e) {
      return Math.ceil(t / e, 0)
    }, t.calFmlRaceHeadPond1 = function(t, e, r) {
      return 1 + 10 * e * (t - 1) * (r / 10)
    }, t.calFmlRaceTailPond1 = function(t, e, r) {
      return 10 * e * (r / 10) * t
    }, t.calFmlRaceHeadPond2 = function(t, e, r, i, n) {
      return 1 + r * (10 * e) * (i / 10) + 10 * e * (t - 1) * (n / 10)
    }, t.calFmlRaceTailPond2 = function(t, e, r, i, n) {
      return r * (10 * e) * (i / 10) + 10 * e * (n / 10) + 10 * e * (t - 1) * (n / 10)
    }, t.calFmlRaceHeadPond3 = function(t, e, r, i, n, o) {
      return 1 + r * (10 * e) * (i + n) / 10 + 10 * e * (t - 1) * (o / 10)
    }, t.calFmlRaceTailPond3 = function(t, e, r, i, n, o) {
      return r * (10 * e) * (i + n) / 10 + 10 * e * (o / 10) + 10 * e * (t - 1) * (o / 10)
    }, t.calFmlRaceRobot = function(t, e, r) {
      return t * e - r
    }, t.calFmlRaceRobotAdd = function(t, e, r, i, n, o, a, s) {
      return Math.floor(Math.min(t * (o + a + s) * e, r) + (t * e * (o + a + s) - Math.min(t * (o + a + s) * e, r)) / i * n)
    }, t.calFmlUpgradeCost = function(t, e) {
      return 3 * Math.floor(Math.max(e - t, 1))
    }, t.calConversion = function(t) {
      return 2 * t
    }, t.calFlowerElvesCost = function(t) {
      return Math.max(Math.floor(t / 300), 1)
    }, t.calFlowerElvesRate = function(t, e, r, i, n) {
      return t / 10 * Math.min(e, 8) + r + i + n
    }, t.calCurrencies = function(t) {
      return 0 * t + 3
    }, t.calOrderSatins = function(t) {
      return i(1, 4e3) + 7e3 + 500 * (t - 9) > 1e4 ? 1 : 0
    }, t.calActDrawBigWgt = function(t, e, r) {
      return t + e * r
    }, t.calCyclicStory = function(t) {
      return e(Math.ceil(t / 300), 1)
    }, t.calDrawQixi = function(t) {
      return t < 179 ? 0 : 10 * (t / 10 - 3)
    }, t.calDrawQixi4 = function(t) {
      return t < 89 ? 0 : 1e4 * (.025 * t - 2.23)
    }, t.calDrawQixi3 = function(t) {
      return t < 44 ? 0 : 1e4 * (.05 * t - 2.23)
    }, t.calBestieLift = function(t) {
      return Math.max(Math.floor(t / 450), 1)
    }, t.calZooGamePopToScore = function(t) {
      return n(t / 10)
    }, t.calDraw3 = function(t, e) {
      return Math.floor(t / 200) - e
    }, t.calDraw2 = function(t, e) {
      return Math.floor(t / 150) - e
    }, t.calZooBadEventReward2 = function(t, e) {
      return 10 * t * e
    }, t.calZooGame2048ToScore = function(t, e) {
      return n(t / 10 * e)
    }, t.calEliminate = function(t) {
      return Math.max(t / 10, 1)
    }, t.calHalloween = function(t) {
      return t < 179 ? 0 : 10 * (t / 10 - 3)
    }, t.calHalloween4 = function(t) {
      return t < 89 ? 0 : 1e4 * (.025 * t - 2.23)
    }, t.calHalloween3 = function(t) {
      return t < 44 ? 0 : 1e4 * (.05 * t - 2.23)
    }, t.calBoostClick = function(t, e) {
      return Math.min(t * e, 3e4)
    }, t.calBoostNUsr = function(t, e, r, i) {
      return Math.min(i < 7 ? t * i : i < 8 ? 6 * t + e : 6 * t + e + (1 - Math.pow(.1, i - 7)) * r, 49900)
    }, t.calBoostNRchg = function(t, e) {
      return t * e / 10
    }, t.calClearBuildCdCost = function(t) {
      return e(Math.ceil(t / 360), 1)
    }, t.calCPrice1 = function(t) {
      return Math.round(1.68 * t)
    }, t.calCPrice2 = function(t) {
      return Math.round(2 * t)
    }, t.calSPrice = function(t) {
      return Math.round(2.3 * t)
    }, t.calFlowerAdvance1 = function(t, e) {
      return Math.max(Math.round(32 * t * e / 1e4, 0), 1)
    }, t.calFlowerAdvance2 = function(t, e) {
      return Math.max(Math.round(88 * t * e / 1e4, 0), 1)
    }, t.calFlowerLvlGold = function(t, e, r) {
      return Math.round(t * (e / r))
    }, t.calFlowerLvlTime = function(t, e, r) {
      return Math.round(t * (e / r))
    }, t.calAct2048 = function(t) {
      return Math.max(2 * t, 1)
    }, t.calFlowerWashNum = function(t) {
      return Math.max(Math.round(1.5 * t, 0), 1)
    }, t.calFlowerAdvanceWgt = function(t, e, r) {
      return Math.round((t + e * r) / 10, 0)
    }, t.calOrderGold = function(t, e, r) {
      return Math.max(Math.round(t * e * 2 / (1 + r)), 1)
    }, t.calOrderExp = function(t, e, r) {
      return Math.max(Math.round(t * e * 1.68 / (1 + r)), 1)
    }, t.calOrderFlowerGold = function(t, e, r) {
      return Math.max(Math.round(t * e / (1 + r)), 1)
    }, t.calOrderFlowerExp = function(t, e, r) {
      return Math.max(Math.round(t * e / (1 + r)), 1)
    }, t.calOrderFlowerRackGold = function(t, e, r) {
      return Math.max(Math.round(t * e * 2.3 / (1 + r)), 1)
    }, t.calCostDmd = function(t) {
      return Math.max(Math.round(t / 10), 6)
    }, t.calFeast = function(t) {
      return t < 201 ? 0 : t < 230 ? 150 * (t - 200) : 1e4
    }, t.calFeast4 = function(t) {
      return t < 30 ? 0 : t < 99 ? 1 * t : t < 150 ? 4 * t : 1e4
    }, t.calFeast3 = function(t) {
      return t < 8 ? 1 : t < 50 ? 1 * t : 125 * t
    }, t.calDecorate = function(t) {
      return 0 * t + 2
    }, t.calOrderDecorate = function(t) {
      return i(1, 4e3) + 7e3 + 500 * (t - 9) > 1e4 ? 1 : 0
    }, t.calActDrawBigWgtIp = function(t, e, r) {
      return t + e * r
    }, t.callCopyFindScore1 = function(t) {
      return n(1e3 * t)
    }, t.callCopyFindScore2 = function(t) {
      return 2e3 * t
    }, t.callCopyFindScore3 = function(t) {
      return e(0, 2e4 - 5e3 * t)
    }, t.callCopyFindScore4 = function(t, r, i) {
      return Math.floor(e(0, t - r * i))
    }, t.callCopyFindReward = function(t, e) {
      return 50 * n(t / 2e4) + e
    }, t.callStaminaBuy = function(t) {
      return r(50 * Math.ceil(.5 * t), 250)
    }, t.callSalaryReward = function(t) {
      return n(5 * t + 15)
    }, t.callSoldierLoss = function(t, i) {
      return r(e(.31, (1 + i / 1e3) / (1 + t / 1e3)), 1.1)
    }, t.callStudyConcentrationGet = function(t) {
      return n(t)
    }, t.callStudyConcentrationMax = function(t) {
      return 2 * n(t)
    }, t.callDebateDamageMax = function(t, e, r) {
      return n((800 + 400 * t + 20 * e) * (1 + r / 100) * 1.1)
    }, t.callDebateDamageMin = function(t, e, r) {
      return n((800 + 400 * t + 20 * e) * (1 + r / 100) * .9)
    }, t.callDebateCritDamage = function(t, e, r) {
      return n(t * (1 + e / 1e4 + r / 100))
    }, t.callBuildPropertyOutput = function(t, e) {
      return n(t / 50 + e / 100)
    }, t.callBuildOutput = function(t, e, r, i) {
      return n((t + e) * (1 + (r + i) / 1e4))
    }, t.callDailyTimeLimit = function(t) {
      return Math.ceil(.5 * t + 4)
    }, t.callDailyExpReward = function(t) {
      return 2 * n(t / 3.1) + 2
    }, t.callBuildTimeLimit = function(t) {
      return 1800 * n(.5 * t + 4)
    }, t.callBaseProperty = function(t, e) {
      return n((e - 1) * (e + 2) * t * .1 + 100 * t + 10 * e + 10)
    }, t.callProperty = function(t, e, r, i) {
      return n((t + e) * (1 + r / 1e4) + i)
    }, t.callPartnerAttack = function(t, e, r, i) {
      return n((5 * t + 30 * e) * r + .1 * i + 100)
    }, t.callPartnerAptitudeLimit = function(t) {
      return n(5 * t)
    }, t.callLibraryExpansionCost = function(t) {
      return t < 2 ? 200 : t < 3 ? 500 : t < 4 ? 800 : t < 5 ? 1500 : r(1e3 * (t - 3), 5e3)
    }, t.callLibrarySpeedUpCost = function(t) {
      return Math.ceil(t / 60)
    }, t.callTurnCardReward = function(t) {
      return n(1 * t + 5)
    }, t.callCrushReward = function(t) {
      return e(10 * (t - 200), 0) + r(15 * t, 3e3)
    }, t.callIConfidantExp = function(t) {
      return 10 * Math.round(20 * Math.pow(t, .5) / 10)
    }, t.callCrushCost = function(t) {
      return r(n(5 * t), 1e3)
    }, t.callConfidantSkillCost = function(t, e) {
      return e < 2 ? Math.round(.2 * Math.pow(t, 1.5) + .3 * t + .7 * Math.pow(t, .5) + 5) : Math.round(.2 * Math.pow(t, 2) + 6 * t + 24)
    }, t.callPrinceTeachAdd = function(t) {
      return n(.8 * t + 18)
    }, t.callPrinceExAptitude = function(t) {
      return Math.round(Math.pow(t, .63) + 2)
    }, t.callConfidantAttrTurnCardReward = function(t) {
      return Math.round(Math.log(t / 1e3 + 1) / Math.log(1.0025) / 15)
    }, t.callConfidantAttrCrushReward = function(t) {
      return Math.round(Math.log(t / 1e3 + 1) / Math.log(1.0025) / 15)
    }, t.callPrinceBaseProperty = function(t, e) {
      return n((e - 1) * (e + 2) * t * .1 + 2 * t + 10)
    }, t.calPrinceProperty = function(t, e, r) {
      return n(t + e + r)
    }, t.callPrinseExtensionCost = function(t) {
      return t < 3 ? 200 : t < 4 ? 500 : t < 5 ? 800 : t < 6 ? 1500 : r(1e3 * (t - 4), 5e3)
    }, t.callConfidantAttrTeachAdd = function(t) {
      return Math.round(25 * (Math.log(t / 1e4 + 1) / Math.log(1.15) + .05))
    }, t.callpostShedExtensionCost = function(t) {
      return t < 2 ? 200 : t < 3 ? 500 : t < 4 ? 800 : t < 5 ? 1500 : r(1e3 * (t - 3), 5e3)
    }, t.callpostCdResetCost = function(t) {
      return Math.ceil(t / 60)
    }, t.calPrinceSingleProperty = function(t, e) {
      return n(t * (1 + e / 1e4))
    }, t.callHoldFeastRate = function(t) {
      return r(n(t / 4) / 100 + 1, 2)
    }, t.callAttendFeastRate = function(t) {
      return r(n(t / 4) / 100 + 1, 2)
    }, t.callAttendFeastRecoveryCost = function(t) {
      return e(50, t)
    }, t.callFeastCost = function(t) {
      return t < 10 ? 10 : t < 20 ? 20 : 50
    }, t.callConfidantAttrHoldFeastRate = function(t) {
      return r(n(t / 500) / 100, .5)
    }, t.callConfidantAttrAttendFeastRate = function(t) {
      return r(n(t / 500) / 100, .5)
    }, t.callFmlBossContribution = function(t, e, i) {
      return r(Math.ceil(5e-5 * Math.pow(t, e)), i)
    }, t.callCaseRoomHpShow = function(t, e) {
      return n(t / (e - 1))
    }, t.callShopCost = function(t, e) {
      return n(t * Math.pow(1.2, e))
    }
  }((t = n || (n = {})).c_formula || (t.c_formula = {})),
  function(t) {
    for (var e = t.D = t.D || {}, i = "c_currency,c_trans,c_help,c_act,c_common,c_fml,c_fmlBld,c_fmlCopy,c_fmlPos,c_fmlLand,c_fmlLandLvl,c_fmlShopSkill,c_fmlFlowerShare,c_frd,c_chat,c_head,c_item,c_itemJump,c_itemCls,c_jump,c_jump_step,c_jump_step_quick,c_jumpCnd,c_lvl,c_mail,c_msgCode,c_msgPush,c_rchg,c_rchgDays,c_rwd,c_shop,c_shop_fml,c_shop_item,c_shop_item_1,c_shop_item_4,c_shop_item_5,c_shop_item_6,c_shop_item_8,c_shop_item_9,c_shop_item_16,c_shop_item_17,c_shop_item_18,c_sign,c_subscribe,c_sysMsg,c_task_ach,c_task_dly,c_task_week,c_task_inv,c_task_main,c_task_type,c_title,c_usr,c_usrName,c_vip,c_farmLand,c_flower,c_mainIcon,c_flowerLvl,c_flowerLvlCfg,c_share,c_chatBubble,c_chatHeadRim,c_gameCfg,c_open,c_openCnd,c_flowerCollect,c_flowerVase,c_flowerArt,c_flowerRack,c_orderFlower,c_orderFlowerNpc,c_orderRwd,c_orderTeam,c_orderCustomerNpc,c_orderCustomerNpcPath,c_shop_giftbag,c_shop_cultivate,c_waterwheel,c_emoji,c_pearl,c_guide_soft,c_guide,c_pearlEvent,c_pearlDraw,c_pearlBag,c_monthCard,c_sound,c_benefitBox,c_actDrawIcon,c_draw,c_rank,c_task_roadGrow,c_actHoney,c_dialog,c_actFlowerBattle,c_task_sys,c_task_sys_gift,c_task_sys_lvl,c_rechargeGroup,c_actOfficials,c_actOfficialsItem,c_drop,c_actSlot,c_giftBag,c_battlePass,c_battlePassTask,c_battlePassTerm,c_fmlRace,c_fmlRaceName,c_fmlRaceTask,c_callFriend,c_rchgSum,c_flowerMarket,c_fashionSuit,c_fashionUnit,c_attribute,c_storyMainChapter,c_storyMainSection,c_randomEvent,c_actCyclicNote,c_actCyclicStory,c_actDrawPool,c_actDrawTerm,c_flowerElves,c_flowerElvesBook,c_flowerElvesBookDraw,c_flowerElvesPass,c_flowerElvesPassTask,c_flowerElvesPassTerm,c_flowerElvesTime,c_flowerElvesBookLvl,c_flowerPass,c_flowerPassTask,c_flowerPassTerm,c_flowerGift,c_flowerGiftTarget,c_sidebar,c_lvlGift,c_actRealFlower,c_itemTime,c_reserve,c_actElim,c_sensitiveWord,c_bestie,c_bestieLvl,c_fashionShop,c_drawQixi,c_actHalloween,c_report,c_signReward,c_signType,c_actPaper,c_actDrawDragon,c_actAutumn25,c_card,c_task_gameClub,c_act2048,c_actTreasure,c_deck,c_deckBook,c_deckDraw,c_deckTerm,c_actFeastGame,c_actFeastDraw,c_ttMoneyTask,c_zoo,c_zooBubble,c_zooDecorate,c_zooDecorateSuit,c_zooHome,c_zooEvent,c_zooFood,c_zooGamePop,c_zooGame2048,c_zooPet,c_zooState,c_fmlTitle,c_fmlTitleLvl,c_fmlFlag,c_zooSouvenir,c_zooSouvenirCollect,c_actRealFlowerTemplate,c_decorate,c_decorateSuit,c_decorateProsperityLv,c_decorateType,c_decorateBuildLv,c_flowerAdvance,c_flowerAdvanceSkill,c_actFlowerGuard,c_actFlowerFall,c_actDmdDrawPool,c_actDmdDrawTerm,c_actDmdDrawIcon,c_miniGame,c_miniGameRwds,c_miniGameSynthesis,c_reputationPenalty,c_reputationLog".split(","), n = 0; n < i.length; ++n) {
      var o = i[n];
      e[o] = function(t, e) {
        return r.D.get(this.name, t, e)
      }.bind({
        name: o
      }), e["m_" + o] = function(t) {
        return r.D.get(this.name, -1, t)
      }.bind({
        name: o
      })
    }
  }(n || (n = {})),
  function(t) {
    var e = (n || (n = {})).dd ? 1 : "222";
    console.log("2" + e)
  }(), (i || (i = {})).specialtyTypeKey = {
    1: [{
      specialty: 1
    }],
    2: [{
      specialty: 2
    }],
    3: [{
      specialty: 3
    }],
    4: [{
      specialty: 4
    }],
    5: [{
      specialty: 5
    }],
    6: [{
      specialty: 1
    }, {
      specialty: 2
    }],
    7: [{
      specialty: 1
    }, {
      specialty: 3
    }],
    8: [{
      specialty: 1
    }, {
      specialty: 4
    }],
    9: [{
      specialty: 2
    }, {
      specialty: 3
    }],
    10: [{
      specialty: 2
    }, {
      specialty: 4
    }],
    11: [{
      specialty: 3
    }, {
      specialty: 4
    }]
  },
  function(t) {
    t.attrDisplayKey = {
      base: "base",
      break: "break",
      potential: "potential",
      item: "item",
      home: "home",
      homeDecorSuit: "homeDecorSuit",
      manorBuild: "manorBuild",
      manorDecorSuit: "manorDecorSuit"
    }, t.cmtDisplayKey = {
      item: "item",
      break: "break",
      talent: "talent",
      confidant: "confidant",
      yoke: "yoke",
      home: "home",
      homeDecorSuit: "homeDecorSuit",
      manorBuild: "manorBuild",
      manorDecorSuit: "manorDecorSuit",
      settleManor: "settleManor",
      settleHome: "settleHome"
    }, t.cmtPreDisplayKey = {
      confidant: "confidant",
      yoke: "yoke",
      talent: "talent"
    }
  }((e = i || (i = {})).PARTNER || (e.PARTNER = {})),
  function(t) {
    ! function(t) {
      t[t.base = 1] = "base"
    }(t.ActRankType || (t.ActRankType = {})),
    function(t) {
      t[t.rchg = 1] = "rchg", t[t.dmd = 2] = "dmd", t[t.video = 3] = "video"
    }(t.ActGiftPayType || (t.ActGiftPayType = {}))
  }(i || (i = {})),
  function(t) {
    ! function(t) {
      t[t.ditan = 1] = "ditan", t[t.maowo = 2] = "maowo", t[t.maopajia = 3] = "maopajia", t[t.maozhuaban = 4] = "maozhuaban", t[t.maoshapen = 5] = "maoshapen", t[t.maowan = 6] = "maowan", t[t.maoyuan = 7] = "maoyuan"
    }(t.ZooDecorateType || (t.ZooDecorateType = {})),
    function(t) {
      t[t.maoyuanYard = 71] = "maoyuanYard", t[t.maoyuanBox = 72] = "maoyuanBox", t[t.maoyuanVisit = 73] = "maoyuanVisit"
    }(t.ZooDecorateSubType || (t.ZooDecorateSubType = {}))
  }(i || (i = {})),
  function(t) {
    var e, r;
    ! function(t) {
      t[t.outdoor = 0] = "outdoor", t[t.flowerElf = 1] = "flowerElf", t[t.flowerCultivate = 2] = "flowerCultivate", t[t.flowerWorkshop = 3] = "flowerWorkshop", t[t.fml = 4] = "fml", t[t.clothingStore = 5] = "clothingStore", t[t.workshop = 6] = "workshop", t[t.flowerMarket = 7] = "flowerMarket", t[t.specialWharf = 8] = "specialWharf", t[t.dragonBoat = 9] = "dragonBoat", t[t.pearlCollect = 10] = "pearlCollect", t[t.flowerElfLottery = 11] = "flowerElfLottery", t[t.waterWheel = 12] = "waterWheel", t[t.woodenBridge = 13] = "woodenBridge", t[t.streetLamp = 14] = "streetLamp", t[t.wharf = 15] = "wharf", t[t.railing = 16] = "railing", t[t.waterSurfaceDecor = 17] = "waterSurfaceDecor", t[t.stoneLantern = 18] = "stoneLantern", t[t.tree = 19] = "tree", t[t.indoor = 100] = "indoor", t[t.floor = 101] = "floor", t[t.leftWall = 102] = "leftWall", t[t.rightWall = 103] = "rightWall", t[t.leftFence = 104] = "leftFence", t[t.rightFence = 105] = "rightFence", t[t.counter = 106] = "counter", t[t.workbench = 107] = "workbench", t[t.carpet = 108] = "carpet", t[t.shelf = 109] = "shelf", t[t.flowerBetweenShelf = 110] = "flowerBetweenShelf", t[t.ornament = 111] = "ornament", t[t.scarecrow = 112] = "scarecrow", t[t.orderBoard = 113] = "orderBoard"
    }(t.DecorateType || (t.DecorateType = {})), t.nodeNameMap = ((e = {})[t.DecorateType.flowerElf] = "BuildFlowerElves", e[t.DecorateType.flowerCultivate] = "BuildCultivate", e[t.DecorateType.flowerWorkshop] = "BuildFlorist", e[t.DecorateType.fml] = "BuildFml", e[t.DecorateType.clothingStore] = "BuildFashionShop", e[t.DecorateType.workshop] = "BuildDecorate", e[t.DecorateType.flowerMarket] = "BuildFlowerMarket", e[t.DecorateType.specialWharf] = "BuildSpecialWharf", e[t.DecorateType.dragonBoat] = "BuildOrderPalace", e[t.DecorateType.pearlCollect] = "BuildPearlCollect", e[t.DecorateType.flowerElfLottery] = "BuildDraw", e[t.DecorateType.waterWheel] = "BuildWaterWheel", e[t.DecorateType.woodenBridge] = "BuildBridge", e[t.DecorateType.streetLamp] = "BuildStreetLamp", e[t.DecorateType.wharf] = "BuildWharf", e[t.DecorateType.railing] = "BuildRailing", e[t.DecorateType.waterSurfaceDecor] = "BuildWaterDecor", e[t.DecorateType.stoneLantern] = "BuildStoneLamp", e[t.DecorateType.tree] = "树木", e[t.DecorateType.floor] = "BuildFloor", e[t.DecorateType.leftWall] = "BuildWallLeft", e[t.DecorateType.rightWall] = "BuildWallRight", e[t.DecorateType.leftFence] = "BuildFenceLeft", e[t.DecorateType.rightFence] = "BuildFenceRight", e[t.DecorateType.counter] = "BuildMySelf", e[t.DecorateType.workbench] = "BuildFlowerArt", e[t.DecorateType.carpet] = "BuildCarpet", e[t.DecorateType.shelf] = "stand", e[t.DecorateType.flowerBetweenShelf] = "BuildFlowerByShelf", e[t.DecorateType.ornament] = "BuildOrnament", e[t.DecorateType.scarecrow] = "BuildFrdStealRcd", e[t.DecorateType.orderBoard] = "BuildOrderFlower", e), t.DecoratePlaceIdMap = ((r = {})[t.DecorateType.streetLamp] = 2, r[t.DecorateType.waterSurfaceDecor] = 1, r[t.DecorateType.shelf] = 2, r[t.DecorateType.flowerBetweenShelf] = 1, r)
  }(i || (i = {})),
  function(t) {
    ! function(t) {
      ! function(t) {
        t.fashion1 = "fashion1", t.fashion2 = "fashion2", t.decorate = "decorate"
      }(t.usrAttrKeyName || (t.usrAttrKeyName = {}))
    }(t.ATTR || (t.ATTR = {}))
  }(i || (i = {})), r.DS.setSingle("G.IThirdpartyAccessToken", {
    type: 0,
    token: 1,
    dstId: 2,
    param: "3:{[key:string]:INumOrStr}",
    tokenInfo: "4:{[key:string]:INumOrStr}",
    expireTime: "5:Date",
    cTime: "6:Date",
    uTime: "7:Date"
  }), r.DS.setSingle("G.IFml", {
    id: 0,
    grpId: 1,
    cuid: 2,
    gsIdx: 3,
    name: 4,
    pwd: 5,
    lvl: 6,
    expc: 7,
    wealth: 8,
    score: 9,
    ico: 10,
    ceoId: 11,
    joinCnd: 12,
    autoJoin: 13,
    canSearch: 14,
    status: 15,
    iNotice: 16,
    oNotice: 17,
    lastKickTime: "18:Date",
    todayBuildNum: 19,
    lastBuildTime: "20:Date",
    uTime: "21:Date",
    cTime: "22:Date",
    dTime: "23:Date",
    ctb: 24,
    cmt: 25,
    cmtTime: "26:Date",
    mbCnt: 27,
    active: 28,
    bldTime: "29:Date",
    bldCountMap: "30:{[bId:number]:number}",
    chgCeoTime: "31:Date",
    needChgCeo: 32,
    isBan: 33,
    ext: "34:IExtFml",
    weekWealth: 100,
    preIcoTime: "101:Date",
    flowerTakeCnt: 102,
    raceLvl: 103,
    raceBestRank: 104,
    raceBestScore: 105,
    raceMissCnt: 106,
    tdyBuiltMbs: 107,
    addWealth: 108,
    titleId: 109,
    titleLvl: 110,
    raceFlag: 111,
    raceFlagTime: "112:Date"
  }), r.DS.setSingle("G.IFmlChgHist", {
    fid: 0,
    operUid: 1,
    msId: 2,
    operUname: 3,
    dstUid: 4,
    dstUname: 5,
    type: 6,
    data: "7:{[key:string]:INumOrStr}",
    cTime: "8:Date"
  }), r.DS.setSingle("G.IFmlApply", {
    uid: 0,
    msId: 1,
    fid: 2,
    status: 3,
    reason: 4,
    operUid: 5,
    operTime: "6:Date"
  }), r.DS.setSingle("G.IFmlInv", {
    uid: 0,
    msId: 1,
    fid: 2,
    status: 3,
    reason: 4,
    invUid: 5,
    invTime: "6:Date"
  }), r.DS.setSingle("G.IFmlMb", {
    uid: 0,
    fid: 1,
    pos: 2,
    curCtb: 3,
    tdyCtb: 4,
    jTime: "5:Date",
    qType: 6,
    qTime: "7:Date",
    bldTime: "8:Date",
    bldCountMap: "9:{[bid:number]:number}",
    active: 10,
    actLastTime: 11,
    boxes: 12,
    uBoxTime: "13:Date",
    hurt: 14,
    labTime: "15:Date",
    uTime: "16:Date",
    cTime: "17:Date",
    rTime: "18:Date",
    raceBoxNum: 100
  }), r.DS.setSingle("G.IFmlCopy", {
    fid: 0,
    tmpId: 1,
    initHp: 2,
    hp: 3,
    record: "4:{[uid: number]:number}",
    lastRecord: "5:{[uid: number]:number}",
    status: 6,
    openNum: 7,
    kill: 8,
    isKill: 9,
    openTime: "10:Date"
  }), r.DS.setSingle("G.IFrd", {
    uid: 0,
    gsIdx: 1,
    list: 2,
    lCount: 3,
    tlCount: 4,
    frdList: 5,
    lrfTime: "6:Date",
    rfTimes: 7,
    isRjtFrd: 8,
    rTime: "9:Date",
    uTime: "10:Date",
    cTime: "11:Date",
    hasEntered: 12,
    srfTime: "100:Date",
    tdyFrdCoin: 101,
    lastFrdCoinTime: "102:Date",
    frdCoin: 103,
    stealCntBuyMap: "104:{[frdUid: number]: number}"
  }), r.DS.setSingle("G.IFrdRelation", {
    uid0: 0,
    uid1: 1,
    friendShip: 2,
    uTime: "3:Date",
    cTime: "4:Date"
  }), r.DS.setSingle("G.IFrdApply", {
    uid: 0,
    dUid: 1,
    uTime: "2:Date",
    cTime: "3:Date"
  }), r.DS.setSingle("G.IFrdBlack", {
    uid: 0,
    dUid: 1,
    uTime: "2:Date",
    cTime: "3:Date"
  }), r.DS.setSingle("G.IVueCombo", {
    yes_no: 0,
    appName: 1,
    dbName: 2,
    chatType: 3,
    lang: 4,
    imRoomType: 5
  }), r.DS.setSingle("G.IDidPool", {
    gsIdx: 0,
    suffix: 1,
    count: 2,
    lockExpiredMs: 3,
    finishedRangeCount: 4,
    nums: 5
  }), r.DS.setSingle("G.IUsr", {
    id: 0,
    did: 1,
    sdkId: 2,
    chnId: 3,
    accName: 4,
    name: 5,
    ico: 6,
    icoFrm: 7,
    titleId: 8,
    bubbleId: 9,
    fashionId: 10,
    signature: 11,
    sex: 12,
    cLang: 13,
    cIp: 14,
    cOsType: 15,
    cRtType: 16,
    cTime: "17:Date",
    lLang: 18,
    lIp: 19,
    lOsType: 20,
    lRtType: 21,
    lTime: "22:Date",
    refundTime: "23:Date",
    rchgResetTime: "24:Date",
    thirdPf: 25,
    thirdOpenId: 26,
    thirdName: 27,
    thirdIco: 28,
    authTime: "29:Date",
    isDel: 30,
    tzOffset: 31,
    bag: "32:{[id:number]:number}",
    itemExtMap: "33:{[iid:number]:IItemExt}",
    lvl: 34,
    lvlExp: 35,
    vip: 36,
    vipExp: 37,
    cmt: 38,
    cmtMap: "39:{[attrType:string]:{[pre_or_con:string]:{[keyName:string]:number}}}",
    cmt_hist: 40,
    dmd: 41,
    dmd_hist: 42,
    dmd_hist_c: 43,
    gld: 44,
    gld_hist: 45,
    aScore: 46,
    isSalary: 47,
    lgsTime: "48:Date",
    worshipMap: "49:{[type: number]:number}",
    lwTime: "50:Date",
    loginChnId: 51,
    sLvlRwd: 100,
    fashionUnits: 101,
    attrMap: "102:{[attrType:string]:{[keyName:string]:IAttrData}}",
    reserveRwd: 103,
    cardId: 104,
    titleLv: 105,
    cardLv: 106,
    titleShow: 107
  }), r.DS.setSingle("G.IUsrDevice", {
    uid: 0,
    deviceId: 1,
    isSimulator: 2,
    cTime: "3:Date",
    uTime: "4:Date"
  }), r.DS.setSingle("G.IUsrOl", {
    uid: 0,
    isOl: 1,
    hTime: "2:Date",
    lTime: "3:Date",
    oTime: "4:Date",
    lLTime: "5:Date",
    lOTime: "6:Date",
    tdyH6Ms: 7,
    tdyMs: 8,
    tdyCount: 9,
    histCount: 10,
    histSec: 11,
    histDays: 12,
    contDays: 13,
    histContDays: 14
  }), r.DS.setSingle("G.IUsrExt", {
    v: "2:IWrapperType"
  }), r.DS.setSingle("G.IUsrCount", {
    uid: 0,
    type: 1,
    tdyCnt: 2,
    totCnt: 3,
    rTime: "4:Date",
    uTime: "5:Date",
    cTime: "6:Date"
  }), r.DS.setSingle("G.IUsrRcd", {
    uid: 0,
    type: 1,
    tdyValue: 2,
    weekValue: 3,
    monthValue: 4,
    histValue: 5,
    valueMap: "6:{[key:string]:number}",
    rTime: "7:Date",
    uTime: "8:Date",
    cTime: "9:Date"
  }), r.DS.setSingle("G.IUsrSet", {
    uid: 0,
    type: 1,
    value: "2:IWrapperType",
    isOpen: 3,
    uTime: "4:Date",
    cTime: "5:Date"
  }), r.DS.setSingle("G.IRwd", {
    uid: 0,
    type: 1,
    status: 2,
    uTime: "3:Date",
    cTime: "4:Date"
  }), r.DS.setSingle("G.IVipRwd", {
    uid: 0,
    vip: 1,
    day: 2,
    gain: 3,
    cTime: "4:Date"
  }), r.DS.setSingle("G.IUsrDayOlHist", {
    uid: 0,
    day: 1,
    h6Sec: 2,
    sec: 3,
    cTime: "4:Date"
  }), r.DS.setSingle("G.IUsrSs", {
    uid: 0,
    bindBonbon: 1,
    redeemCodes: 2,
    rTime: "3:Date",
    uTime: "4:Date",
    cTime: "5:Date"
  }), r.DS.setSingle("G.IRchg", {
    orderNo: 0,
    uid: 1,
    rid: 2,
    rid_pay: 3,
    cny: 4,
    value: 5,
    gain: "6:{[id:number]:number}",
    critType: 7,
    reqTime: "8:Date",
    sdkTime: "9:Date",
    sendTime: "10:Date",
    sendYMD: 11
  }), r.DS.setSingle("G.IRchgCard", {
    uid: 0,
    type: 1,
    isMain: 2,
    receiveList: "3:IRchgCardRecv[]",
    receiveTime: "4:Date",
    invalidTime: "5:Date",
    cTime: "6:Date",
    expire: 7,
    refundDeductMs: 101
  }), r.DS.setSingle("G.IRchgDay", {
    uid: 0,
    totDays: 1,
    progress: "2:{[index:number]:IActReachRec}",
    sTime: "3:Date",
    eTime: "4:Date",
    rchgLog: 5,
    uTime: "6:Date",
    cTime: "7:Date"
  }), r.DS.setSingle("G.IRchgDayHist", {
    uid: 0,
    msId: 1,
    totDays: 2,
    progress: "3:{[index:number]:IActReachRec}",
    sTime: "4:Date",
    eTime: "5:Date",
    rchgLog: 6,
    isMail: 7,
    uTime: "8:Date",
    cTime: "9:Date"
  }), r.DS.setSingle("G.IRchgExt", {
    uid: 0,
    type: 1,
    progress: "2:{[rid: number]: INoviceRchgItem}",
    recvIds: 3,
    ext: "4:IExtRchgExt",
    uTime: "5:Date",
    cTime: "6:Date"
  }), r.DS.setSingle("G.IMail", {
    uid: 0,
    msId: 1,
    allId: 2,
    mode: 3,
    tmpId: 4,
    tmpName: 5,
    chnId: 6,
    lvl: 7,
    vip: 8,
    osType: 9,
    rtType: 10,
    readDelHours: 11,
    param: "12:{[key:string]:string}",
    items: 13,
    tTitle: 14,
    cTime: "15:Date",
    eTime: "16:Date",
    isDel: 17,
    isRead: 18,
    isOper: 19,
    isPick: 20,
    dTime: "21:Date",
    rTime: "22:Date",
    oTime: "23:Date",
    pTime: "24:Date",
    read_st: 25,
    oper_st: 26,
    ext: "27:IExtMail"
  }), r.DS.setSingle("G.ISign", {
    uid: 0,
    totSign: 1,
    cycle: 2,
    bTime_cycle: "3:Date",
    doneCount: 4,
    patches: 5,
    lTime: "6:Date",
    recordIdxOfSeven: 7,
    lTime_seven: "8:Date",
    uTime: "9:Date",
    cTime: "10:Date",
    pTime: "11:Date",
    pTdyCnt: 12,
    gradeRecord: 13
  }), r.DS.setSingle("G.IShare", {
    uid: 0,
    tmpId: 1,
    shareCnt: 2,
    recvCnt: 3,
    recvTime: "4:Date",
    totCnt: 5,
    uTime: "6:Date",
    cTime: "7:Date"
  }), r.DS.setSingle("G.IRedeemUsr", {
    uid: 0,
    useCode: 1,
    useTime: "2:Date",
    useCnt: 3
  }), r.DS.setSingle("G.IShop", {
    uid: 0,
    tempId: 1,
    list: 2,
    lResetTime: "3:Date",
    larTime: "4:Date",
    frCount: 5,
    lfrTime: "6:Date",
    nrCount: 7,
    lnrTime: "8:Date",
    srCount: 9,
    lsrTime: "10:Date",
    bRecord: "11:{[id:number]:number}",
    dRecord: "12:{[id:number]:number}",
    wRecord: "13:{[id:number]:number}",
    mRecord: "14:{[id:number]:number}",
    tRecord: "15:{[id:number]:number}",
    tmpResMap: "16:{[id:number]:number}",
    uTime: "17:Date",
    cTime: "18:Date"
  }), r.DS.setSingle("G.IIcoFrame", {
    uid: 0,
    frameId: 1,
    uTime: "2:Date",
    cTime: "3:Date",
    lvl: 4,
    endTime: 5,
    expire: 6
  }), r.DS.setSingle("G.ITitle", {
    uid: 0,
    titleId: 1,
    uTime: "2:Date",
    cTime: "3:Date",
    lvl: 4,
    endTime: 5,
    expire: 6
  }), r.DS.setSingle("G.IBubble", {
    uid: 0,
    bubbleId: 1,
    lvl: 2,
    cmtConMap: "3:{[key:string]:number}",
    cmtPreMap: "4:{[key:string]:number}",
    uTime: "5:Date",
    cTime: "6:Date",
    endTime: 7,
    expire: 8
  }), r.DS.setSingle("G.IFashion", {
    uid: 0,
    fashionId: 1,
    endTime: 2,
    uTime: "3:Date",
    cTime: "4:Date",
    actCount: 100,
    lvl: 101,
    triggerRcd: "102:{[buffId:number]: IFashionTriggerData}",
    isRead: 103
  }), r.DS.setSingle("G.ITaskMain", {
    uid: 0,
    curTaskId: 1,
    curValue: 2,
    curRecord: "3:ITaskRecord",
    recvMap: "4:{[taskId:number]:number}",
    uTime: "5:Date",
    cTime: "6:Date"
  }), r.DS.setSingle("G.ITaskDly", {
    uid: 0,
    progress: "1:{[type:number]:number}",
    recordMap: "2:{[type:number]:ITaskRecord}",
    recvMap: "3:{[type:number]:number}",
    score: 4,
    boxes: "5:{[idx:number]:number}",
    uTime: "6:Date",
    cTime: "7:Date",
    taskMap: "100:{[taskId:number]:ITaskItem}"
  }), r.DS.setSingle("G.ITaskAch", {
    uid: 0,
    progress: "1:{[type:number]:number}",
    recordMap: "2:{[type:number]:ITaskRecord}",
    recvMap: "3:{[type:number]:number}",
    ach_hist: 4,
    uTime: "5:Date",
    cTime: "6:Date"
  }), r.DS.setSingle("G.ITaskInv", {
    uid: 0,
    progress: "1:{[type:number]:number}",
    recordMap: "2:{[type:number]:ITaskRecord}",
    recvMap: "3:{[type:number]:number[]}",
    recvMap_pro: "4:{[type:number]:number[]}",
    uTime: "5:Date",
    cTime: "6:Date",
    recvTimeMap: "7:{[type:number]:number}"
  }), r.DS.setSingle("G.IActRcd", {
    uid: 0,
    batchId: 1,
    score: 2,
    bag: "3:{[itemId:number]:number}",
    boxes: 4,
    giftRcd: "5:{[giftId:number]:number[]}",
    ext: "6:IExtActRcd",
    refreshMs: 7,
    orderScore: 8,
    orders: 9,
    orderRcd: "10:{[orderId:number]:number}"
  }), r.DS.setSingle("G.IActTaskRcd", {
    uid: 0,
    batchId: 1,
    idx: 2,
    progress: "3:{[taskId:number]:number}",
    recordMap: "4:{[taskId:number]:ITaskRecord}",
    recvMap: "5:{[taskId:number]:number}",
    refreshMs: 6,
    uTime: "7:Date",
    cTime: "8:Date"
  }), r.DS.setSingle("G.IActShopRcd", {
    uid: 0,
    batchId: 1,
    idx: 2,
    buyMap: "3:{ [shopItemId:number]:number }",
    refreshMs: 4
  }), r.DS.setSingle("G.IActRank", {
    batchId: 0,
    type: 1,
    uid: 2,
    fid: 3,
    rank: 4,
    fmlRank: 5,
    recvStatus: 6,
    score: 7,
    scoreMs: 8,
    ext: "9:IExtActRank"
  }), r.DS.setSingle("G.IUsrAttribute", {
    uid: 0,
    ext: "1:{[attrType:string]:{[pre_or_con:string]:{[keyName:string]:number}}}",
    uTime: "2:Date",
    cTime: "3:Date"
  }), r.DS.setSingle("G.IUsrFmlCopy", {
    uid: 0,
    pMap: "1:{[id: number]:IFmlAttackPartner}",
    atkTime: "2:Date",
    uTime: "3:Date",
    cTime: "4:Date"
  }), r.DS.setSingle("G.IUsrRed", {
    uid: 0,
    redMap: "1:{[key_subKey:string]:number[]}",
    uTime: "2:Date",
    cTime: "3:Date"
  }), r.DS.setSingle("G.IUsrExtra", {
    uid: 0,
    uTime: "1:Date",
    cTime: "2:Date",
    ttSubscribe: 100,
    ttFansRwd: "101:{[termId:number]: number[]}",
    tdyReportCnt: 102,
    lastReportTime: "103:Date"
  }), r.DS.setSingle("G.IRchgWheel", {
    uid: 0,
    type: 1,
    isInitWgt: 2,
    missedMap: "3:{[cfgId:number]:number[]}",
    uTime: "4:Date",
    cTime: "5:Date"
  }), r.DS.setSingle("G.IRchgWheelLog", {
    uid: 0,
    batchId: 1,
    itemId: 2,
    num: 3,
    isTop: 4,
    msId: 5
  }), r.DS.setSingle("G.IMsgPushSetting", {
    uid: 0,
    type: 1,
    isOpen: 2,
    isSubscribeOpen: 3,
    subscribeNum: 4,
    pushNum: 5,
    uTime: "6:Date",
    lastMsgPushTick: 7,
    lastSubPushTick: 8
  }), r.DS.setSingle("G.IMessagePushTask", {
    id: 0,
    uid: 1,
    type: 2,
    subType: 3,
    tempName: 4,
    status: 5,
    ext: 6,
    pushTimeMs: 7,
    uTime: "8:Date",
    cTime: "9:Date"
  }), r.DS.setSingle("G.ISubscribePushTask", {
    id: 0,
    uid: 1,
    type: 2,
    subType: 3,
    status: 4,
    ext: 5,
    pushTimeMs: 6,
    uTime: "7:Date",
    cTime: "8:Date"
  }), r.DS.setSingle("G.ITaskSys", {
    uid: 0,
    classify: 1,
    progress: "2:{[grpId:number]:number}",
    recvMap: "3:{[taskId:number]:number}",
    giftRcd: "4:{[giftId:number]:number[]}",
    recordMap: "5:{[type:number]:ITaskRecord}",
    expc: 6,
    lvl: 7,
    lvlRwds: 8,
    uTime: "9:Date",
    cTime: "10:Date"
  }), r.DS.setSingle("G.IHead", {
    uid: 0,
    headId: 1,
    lvl: 2,
    uTime: "3:Date",
    cTime: "4:Date",
    endTime: 5,
    expire: 6
  }), r.DS.setSingle("G.IActRchgGroup", {
    batchId: 0,
    usrNum: 1,
    rchgUids: 2,
    uTime: "3:Date",
    cTime: "4:Date"
  }), r.DS.setSingle("G.IBattlePass", {
    uid: 0,
    bid: 1,
    lvl: 2,
    exp: 3,
    orderId: 4,
    reward: "5:{[key:string]:number[]}",
    ext: "6:IExtBattlePass",
    uTime: "7:Date",
    cTime: "8:Date"
  }), r.DS.setSingle("G.IBattlePassTask", {
    uid: 0,
    bid: 1,
    week: 2,
    progress: "3:{[type_param:number]:number}",
    recordMap: "4:{[type_param:number]:ITaskRecord}",
    rcd: "5:{[taskId:number]:number}",
    uTime: "6:Date",
    cTime: "7:Date"
  }), r.DS.setSingle("G.IBoostRcd", {
    uid: 0,
    type: 1,
    idx: 2,
    assistTimes: 3,
    rchgCount4Uid: "4:{[idx:number]:number}",
    rwdStatus: "5:{[idx:number]:number}",
    status: 6,
    totalProgress: 7,
    uTime: "8:Date",
    cTime: "9:Date"
  }), r.DS.setSingle("G.IBoostUsr", {
    uid: 0,
    bindType: 1,
    bindUid: 2,
    bindIdx: 3,
    bindFinish: 4,
    uTime: "5:Date",
    cTime: "6:Date"
  }), r.DS.setSingle("G.IReputationLog", {
    uid: 0,
    msId: 1,
    taskId: 2,
    status: 3,
    creditChange: 4,
    currentCredit: 5,
    ruleCode: 6,
    changeReason: 7,
    actionTags: "8:IReputationActionTag[]",
    uTime: "9:Date",
    cTime: "10:Date"
  }), r.DS.setSingle("G.IReputationUsr", {
    uid: 0,
    score: 1,
    tagList: 2,
    lastSyncTime: "3:Date",
    lastViewTime: "4:Date",
    uTime: "5:Date",
    cTime: "6:Date"
  }), r.DS.setSingle("G.IPlatGoldOrder", {
    orderNo: 0,
    uid: 1,
    bType: 2,
    bId: 3,
    status: 4,
    rechargeId: 5,
    ext: "6:IExtPlatGoldOrder",
    err: 7,
    reqTime: "8:Date",
    checkTime: "9:Date",
    sdkTime: "10:Date",
    uTime: "11:Date",
    cTime: "12:Date"
  }), r.DS.setSingle("G.IMiniGame", {
    uid: 0,
    type: 1,
    rcdMap: "2:{[copyId:number]:IMiniGameData}",
    uTime: "3:Date",
    cTime: "4:Date"
  }), r.DS.setSingle("G.IGsGrp", {
    grpId: 0,
    compGrpId: 1,
    logLvl: 2,
    status: 3,
    isClose: 4,
    visible: 5,
    mergerTime: "6:Date",
    ext: 7,
    maxEcologyCount: 8
  }), r.DS.setSingle("G.IGsGrpIdx", {
    idx: 0,
    grpId: 1,
    name: 2,
    weight: 3,
    isNew: 4,
    openTime: "5:Date"
  }), r.DS.setSingle("G.IServerNameLang", {
    idx: 0,
    lang: 1,
    name: 2,
    mergeName: 3
  }), r.DS.setSingle("G.IGsRegion", {
    rangeIdx: 0,
    name: 1,
    region: 2,
    usrPreName: 3,
    sort: 4,
    langMap: "5:{[lang:string]:IGsRegionLang}"
  }), r.DS.setSingle("G.IChnRegion", {
    chnId: 0,
    idxList: 1,
    blackMap: 2
  }), r.DS.setSingle("G.IAcc", {
    id: 0,
    name: 1,
    status: 2,
    sdkId: 3,
    chnId: 4,
    sdkData: 5,
    sdkArea: 6,
    cTime: "7:Date",
    cIp: 8,
    lTime: "9:Date",
    lIp: 10,
    lCount: 11,
    lastGsIdx: 12,
    gsIdxList: 13,
    authInfo: 14,
    bindBonbon: 15,
    packageId: 16,
    appVersion: 17,
    zoneCode: 18,
    money: 19,
    lastUpMoneyTick: 20,
    loginChnId: 21,
    boostBind: "22:IBoostBindInfo"
  }), r.DS.setSingle("G.IAccDevice", {
    id: 0,
    deviceId: 1,
    isSimulator: 2,
    cTime: "3:Date",
    uTime: "4:Date"
  }), r.DS.setSingle("G.IGsItemRcdMongoCfg", {
    idx: 0,
    url: 1,
    dbName: 2,
    clientOptions: 3
  }), r.DS.setSingle("G.IIMMsg", {
    id: 0,
    roomId: 1,
    sid: 2,
    rid: 3,
    sGsIdx: 4,
    rGsIdx: 5,
    roomType: 6,
    type: 7,
    content: 8,
    ext: "10:{[key:string]:string}",
    idx: 11,
    cms: 12,
    sms: 13,
    rms: 14,
    del: 15,
    delMs: 16,
    hasSensitive: 17,
    senderName: 18
  }), r.DS.setSingle("G.IIMRoom", {
    id: 0,
    type: 1,
    uid0: 2,
    uid1: 3,
    gsIdx0: 4,
    gsIdx1: 5,
    maxIdx: 6
  }), r.DS.setSingle("G.IIMRoomUsr", {
    roomId: 0,
    uid: 1,
    gsIdx: 2,
    readIdx: 3,
    channelId: 4
  }), r.DS.setSingle("G.IImUsr", {
    uid: 0,
    strangerRefuse: 1,
    priList: 2,
    priRedList: 3,
    roomMsMap: "4:{[roomType:string]:number}",
    channelChangeMs: 5,
    uTime: "6:Date",
    cTime: "7:Date",
    priReportInfo: "100:IPriReportInfo"
  }), r.DS.setSingle("G.IGsAutoId", {
    type: 0,
    idx: 1,
    value: 2
  }), r.DS.setSingle("G.IBwMenu", {
    type: 0,
    func: 1,
    target: 2,
    banReason: 3,
    v: 4,
    invalidTime: "5:Date",
    uTime: "6:Date"
  }), r.DS.setSingle("G.IAccSet", {
    aid: 0,
    type: 1,
    uid: 2,
    value: "3:IWrapperType",
    isOpen: 4,
    recvTime: "5:Date",
    uTime: "6:Date",
    cTime: "7:Date"
  }), r.DS.setSingle("G.IRchgReq", {
    orderNo: 0,
    transId: 1,
    uid: 2,
    rid: 3,
    rid_pay: 4,
    cny: 5,
    status: 6,
    sdkId: 7,
    buyType: 8,
    dstUid: 9,
    type: 10,
    value: 11,
    ip: 12,
    snapshot: 13,
    cbInfo: 14,
    err: 15,
    ext: "16:IExtRchgReq",
    reqTime: "17:Date",
    sdkTime: "18:Date",
    sendTime: "19:Date",
    isRefund: 20,
    useMoney: 21
  }), r.DS.setSingle("G.IOnlyName", {
    type: 0,
    typeId: 1,
    name: 2,
    status: 3
  }), r.DS.setSingle("G.IMailTmp", {
    id: 0,
    hours: 1,
    status: 2,
    ttl: 3,
    content: 4,
    ext: "5:IExtMailTmp"
  }), r.DS.setSingle("G.IMailTmpLang", {
    tmpId: 0,
    lang: 1,
    ttl: 2,
    content: 3
  }), r.DS.setSingle("G.IMailAll", {
    id: 0,
    gsIdList_white: "1:INumOrStr[]",
    gsIdList_black: "2:INumOrStr[]",
    status: 3,
    mode: 4,
    tmpId: 5,
    chnId: 6,
    lvl: 7,
    vip: 8,
    osType: 9,
    rtType: 10,
    packageId: 11,
    appVersion: 12,
    param: "13:{[key:string]:string}",
    items: 14,
    ext: "15:IExtMail",
    read_st: 16,
    oper_st: 17,
    sTime: "18:Date",
    eTime: "19:Date",
    cTime: "20:Date"
  }), r.DS.setSingle("G.INotice", {
    id: 0,
    type: 1,
    chnIdList: 2,
    gsList: 3,
    status: 4,
    ttl: 5,
    content: 6,
    img: 7,
    ext: "8:IExtNotice",
    bTime: "9:Date",
    eTime: "10:Date",
    sort: 11,
    uTime: "12:Date",
    cTime: "13:Date"
  }), r.DS.setSingle("G.INoticeLang", {
    tmpId: 0,
    lang: 1,
    ttl: 2,
    content: 3,
    img: 4,
    ext: "5:IExtNotice",
    uTime: "6:Date",
    cTime: "7:Date"
  }), r.DS.setSingle("G.ISysMsg", {
    id: 0,
    tmpId: 1,
    type: 2,
    contentMap: "3:{[lang: string]: string}",
    param: 4,
    status: 5,
    grpIds: 6,
    count: 7,
    curCount: 8,
    minutes: 9,
    isEnd: 10,
    sendTime: "11:Date",
    endTime: "12:Date",
    cTime: "13:Date"
  }), r.DS.setSingle("G.ISysMsgTmp", {
    id: 0,
    type: 1,
    name: 2,
    content: 3,
    paramDesc: 4,
    cTime: "5:Date",
    uTime: "6:Date"
  }), r.DS.setSingle("G.ISysMsgTmpLang", {
    tmpId: 0,
    lang: 1,
    content: 2,
    cTime: "3:Date",
    uTime: "4:Date"
  }), r.DS.setSingle("G.ISubscribePushTmp", {
    type: 0,
    tmpId: 1,
    name: 2,
    desc: 3,
    dataList: "4:IKeySVal[]",
    limitNum: 5,
    ext: "6:IExtSubscribePushTmp[]",
    gmPushEnabled: 7,
    uTime: "8:Date",
    cTime: "9:Date"
  }), r.DS.setSingle("G.ISubscribePushLog", {
    id: 0,
    name: 1,
    tmpId: 2,
    chnIdList: 3,
    gsNameList: 4,
    dataList: "5:IKeySVal[]",
    cnd: "6:{[key:string]:number[]}",
    limitNum: 7,
    cTime: "8:Date",
    uTime: "9:Date"
  }), r.DS.setSingle("G.IRedeemAcc", {
    aid: 0,
    useCode: 1,
    useTime: "2:Date"
  }), r.DS.setSingle("G.IRedeemBatch", {
    code: 0,
    name: 1,
    status: 2,
    type: 3,
    sdkBatch: 4,
    sdkBatchKey: 5,
    lvl: 6,
    vip: 7,
    gsIdList: "8:INumOrStr[]",
    chnIdList: 9,
    chnIdList_black: 10,
    dailyLimit: 11,
    items: 12,
    content: 13,
    mailId: 14,
    startTime: "15:Date",
    endTime: "16:Date",
    cTime: "17:Date",
    limitCount: 18
  }), r.DS.setSingle("G.IRedeemCode", {
    id: 0,
    batchCode: 1,
    code: 2,
    aid: 3,
    uid: 4,
    gsId: 5,
    uTime: "6:Date",
    cTime: "7:Date"
  }), r.DS.setSingle("G.IActTmp", {
    id: 0,
    name: 1,
    desc: 2,
    type: 3,
    cnd: 4,
    resId: 5,
    tasks: "6:IActTaskCfg[]",
    ranks: "7:IActRankCfg[]",
    shops: "8:IActShopCfg[]",
    boxes: "9:INumOrStr[][]",
    gift: "10:IActGiftCfg[]",
    content: 11,
    ext: "12:IExtActTmp",
    uTime: "13:Date",
    cTime: "14:Date",
    orders: "15:IActOrderCfg[]",
    dailyGift: "101:IActDailyGiftCfg"
  }), r.DS.setSingle("G.IActTmpLang", {
    tmpId: 0,
    lang: 1,
    content: 2,
    uTime: "3:Date",
    cTime: "4:Date"
  }), r.DS.setSingle("G.IActBatch", {
    id: 0,
    name: 1,
    desc: 2,
    tmpId: 3,
    tmpType: 4,
    status: 5,
    effType: 6,
    beginTime: "7:Date",
    beginDay: 8,
    duration: 9,
    duration_before: 10,
    duration_after: 11,
    sort: 12,
    noticeId: 13,
    gsIdList_white: "14:INumOrStr[]",
    gsIdList_black: "15:INumOrStr[]",
    uTime: "16:Date",
    cTime: "17:Date"
  }), r.DS.setSingle("G.IActNotice", {
    id: 0,
    name: 1,
    mainType: 2,
    ttl: 3,
    content: 4,
    img: 5,
    img_frm: 6,
    isHot: 7,
    isTurns: 8,
    sort: 9,
    cd: 10,
    isNew: 11,
    param: "12:{[key:string]:string}",
    uTime: "13:Date",
    cTime: "14:Date"
  }), r.DS.setSingle("G.IActNoticeLang", {
    tmpId: 0,
    lang: 1,
    ttl: 2,
    content: 3,
    img: 4,
    img_frm: 5,
    uTime: "6:Date",
    cTime: "7:Date"
  }), r.DS.setSingle("G.IGsOpen", {
    name: 0,
    idx: 1,
    lvl: 2,
    vip: 3,
    isOr: 4,
    isCndOr: 5,
    cnd: 6,
    ranges: 7,
    ignores: 8,
    closed: 9,
    ext: "10:{[key:string]:INumOrStr[]}",
    uTime: "11:Date",
    cTime: "12:Date"
  }), r.DS.setSingle("G.IRankDirty", {
    key: 0,
    uTime: "1:Date"
  }), r.DS.setSingle("G.IScriptCfg", {
    ver: 0,
    subVer: 1,
    func: 2,
    areaId: 3,
    gsIdxList: 4,
    params: 5,
    desc: 6,
    status: 7,
    addTime: "8:Date"
  }), r.DS.setSingle("G.IScriptVersion", {
    ver: 0,
    subVer: 1,
    func: 2,
    db: 3,
    areaId: 4,
    grpId: 5,
    status: 6,
    progress: 7,
    opTime: "8:Date",
    spendTime: 9
  }), r.DS.setSingle("G.IScriptProgress", {
    uid: 0,
    ver: 1,
    subVer: 2,
    func: 3,
    db: 4,
    areaId: 5,
    grpId: 6,
    content: 7,
    opTime: "8:Date"
  }), r.DS.setSingle("G.IUsrAsyncEvent", {
    uid: 0,
    msId: 1,
    type: 2,
    status: 3,
    param: "4:IWrapperType",
    msg: 5,
    cTime: "6:Date",
    uTime: "7:Date"
  }), r.DS.setSingle("G.IVipService", {
    uid: 0,
    accountId: 1,
    status: 2,
    cellPhoneNumber: 3,
    qqNumber: 4,
    wxNumber: 5,
    uTime: "6:Date",
    cTime: "7:Date"
  }), r.DS.setSingle("G.IPatchCfg", {
    key: 0,
    clientVersion: 1,
    version: 2,
    md5: 3,
    scriptMd5: 4,
    status: 5,
    aidList: 6,
    uTime: "12:Date",
    cTime: "13:Date"
  }), r.DS.setSingle("G.ICommonCfg", {
    type: 0,
    cfgScope: 1,
    content: "2:ICommonCfgContent",
    uTime: "3:Date",
    cTime: "4:Date"
  }), r.DS.setSingle("G.IGlobalData", {
    type: 0,
    subId: 1,
    value: 2,
    content: 3,
    uTime: "4:Date",
    cTime: "5:Date"
  }), r.DS.setSingle("G.IServerPatchCfg", {
    key: 0,
    version: 1,
    subVersion: 2,
    status: 3,
    compMap: "4:{[appName:string]:number[]}",
    desc: 5,
    md5: 6,
    uTime: "7:Date",
    cTime: "8:Date"
  }), r.DS.setSingle("G.IServerPatchLog", {
    appName: 0,
    grpId: 1,
    compId: 2,
    version: 3,
    content: "4:{[key:string]:ISrvPatchData}",
    uTime: "5:Date",
    cTime: "6:Date"
  }), r.DS.setSingle("G.IServerPatch", {
    version: 0,
    patchName: 1,
    subVersion: 2,
    md5: 3,
    desc: 4,
    content: 5,
    uTime: "6:Date",
    cTime: "7:Date"
  }), r.DS.setSingle("G.IWrapperType", {
    iv: 0,
    sv: 1,
    il: 2,
    sl: 3,
    im: "4:{[key:string]:number}",
    sm: "5:{[key:string]:string}",
    ilm: "6:{[key:string]:number[]}"
  }), r.DS.setSingle("G.IKeySVal", {
    key: 0,
    value: 1
  }), r.DS.setSingle("G.IItemExt", {
    limit: 0,
    resetNum: 1,
    lrms: 2,
    restoreNum: 3,
    cd: 4,
    lems: 5
  }), r.DS.setSingle("G.IEvt", {
    name: 0,
    content: 1,
    dsName: 2,
    from: 3,
    dstMap: 4,
    extId: 5,
    gsMap: 6
  }), r.DS.setSingle("G.IOther", {
    ver: 0,
    token: 1,
    isNewAcc: 2,
    ms: 3,
    ms_sto: 4,
    dataEnv: 5,
    dst: "6:mo.DATE.IDSTInfo",
    utc: 7,
    midnight: 8,
    errCode: 9,
    $patchList: "10:IPatchCfg[]"
  }), r.DS.setSingle("G.IOutIn", {
    bi: "0:{[id:number]:number}",
    bo: "1:{[id:number]:number}",
    bd: "2:{[id:number]:number}",
    actBi: "3:{[id:number]:number}",
    actBo: "4:{[id:number]:number}",
    proxyBi: "5:{[id:number]:number}",
    proxyBo: "6:{[id:number]:number}"
  }), r.DS.setSingle("G.IKickData", {
    uid: 0,
    token: 1,
    ms: 2,
    device: 3,
    isGM: 4,
    isClose: 5
  }), r.DS.setSingle("G.IGsIdxInfo", {
    grpId: 0,
    idx: 1,
    name: 2,
    status: 3,
    isClose: 4,
    dispStatus: 5,
    isNew: 6,
    openTime: "7:Date",
    mergerTime: "8:Date",
    maintenance: 9,
    weight: 10,
    visible: 11,
    rchgNextRestTime: "12:Date"
  }), r.DS.setSingle("G.IGsInfo", {
    host: 0,
    port: 1,
    port_ssl: 2,
    url: 3,
    status: 4,
    count: 5,
    startMs: 6,
    delay: 7,
    idx: 8
  }), r.DS.setSingle("G.IGsTot", {
    data: "0:IGsTotData",
    list: "1:IGsIdxInfo[]",
    gsInfoList: "2:IGsInfo[]",
    gsRegionList: "3:IGsRegion[]",
    recomGsIdxList: 4,
    commonCfgs: "5:ICommonCfg[]"
  }), r.DS.setSingle("G.IUserInfo_wx", {
    avatarUrl: 0,
    nickName: 1
  }), r.DS.setSingle("G.ISdkRedeemInfo", {
    sdkBatch: 0,
    sdkBatchKey: 1,
    codeBatch: 2,
    code: 3,
    items: 4,
    bindStatus: 5,
    bindNum: 6,
    errCode: 7
  }), r.DS.setSingle("G.IVerifyCode", {
    type: 0,
    requestId: 1,
    imageBase64: 2,
    receiptImage: 3,
    lostImage: 4,
    position: 5,
    lostType: 6,
    receiptType: 7,
    backgroundImage: 8,
    bgImageWidth: 9,
    bgImageHeight: 10,
    rotateImageWidth: 11,
    rotateImageHeight: 12,
    ms: 13
  }), r.DS.setSingle("G.IMailTot", {
    red: 0,
    list: "1:IMail[]",
    tmpMap: "2:{[tmpId:number]:IMailTmp}",
    mailAll: "3:IMailAll"
  }), r.DS.setSingle("G.IRchgTot", {
    rids: 0,
    histRids: 1,
    rchgList: "2:IRchg[]",
    reset: 3,
    orderNo: 4,
    cardMap: "5:{[type:string]:IRchgCard}",
    extMap: "6:{[type:number]:IRchgExt}",
    days: "7:IRchgDay",
    vipRwds: 8,
    frTime: "9:Date",
    frRwd: 10,
    lrTime: "11:Date"
  }), r.DS.setSingle("G.IOpptTot", {
    usr: "0:IUsr",
    fml: "1:IFml",
    fmlMb: "2:IFmlMb",
    usrOl: "3:IUsrOl",
    rank: 4,
    oppt: "5:IOppt[]",
    fmlList: "6:IFml[]",
    skipUpdate: 7
  }), r.DS.setSingle("G.IOppt", {
    uid: 0,
    name: 1,
    ico: 2,
    sex: 3,
    lvl: 4,
    vip: 5,
    cmt: 6,
    hms: 7,
    titleId: 8,
    icoFrm: 9,
    pCount: 10,
    cCount: 11,
    fml: "12:IFml",
    frd: "13:IFrd",
    fashionId: 14,
    fashionCount: 15,
    cmtMap: "16:{[attrType:string]:{[pre_or_con:string]:{[keyName:string]:number}}}",
    reputationScore: 17,
    lvlExp: 100,
    signature: 101,
    fashionUnits: 102,
    attrMap: "103:{[attrType:string]:{[keyName:string]:IAttrData}}",
    collectMap: "104:{[type:number]: number}",
    monthInvalidTime: "105:Date",
    collectLvlMap: "106:{[type:number]: number}",
    cardId: 107,
    titleLv: 108,
    cardLv: 109,
    titleShow: 110
  }), r.DS.setSingle("G.IUsrTot", {
    data: "0:IUsr",
    ol: "1:IUsrOl",
    oi: "2:IOutIn",
    extMap: "3:{[extKey:string]:IUsrExt}",
    cntMap: "4:{[type:number]:IUsrCount}",
    rcdMap: "5:{[type:number]:IUsrRcd}",
    setMap: "6:{[type:number]:IUsrSet}",
    rwdMap: "7:{[type:number]:IRwd}",
    sign: "8:ISign",
    openMap: "9:{[type:number]:IGsOpen}",
    gsIdxList: 10,
    usrSs: "11:IUsrSs",
    isCreate: 12,
    usrExtTot: "13:IUsrExtTot",
    usrRedTot: "14:IUsrRedTot",
    msgPushSettingMap: "15:{[type:number]:IMsgPushSetting}",
    vipService: "16:IVipService",
    reputationTot: "17:IReputationTot",
    itemAddChg: "100:IItemAddChg",
    storyMain: "101:IStoryMain"
  }), r.DS.setSingle("G.ITaskTot", {
    main: "0:ITaskMain",
    dly: "1:ITaskDly",
    ach: "2:ITaskAch",
    inv: "3:ITaskInv",
    sysMap: "4:{[classify:number]:ITaskSys}",
    week: "100:ITaskWeek"
  }), r.DS.setSingle("G.IFrdTot", {
    base: "0:IFrd",
    frd: "1:IFrdRelation[]",
    black: "2:IFrdBlack[]",
    apply: "3:IFrdApply[]"
  }), r.DS.setSingle("G.IFmlMbInfo", {
    usr: "0:IUsr",
    usrOl: "1:IUsrOl",
    fml: "2:IFml",
    mb: "3:IFmlMb",
    apply: "4:IFmlApply"
  }), r.DS.setSingle("G.IFmlTot", {
    fml: "0:IFml",
    mb: "1:IFmlMb",
    mbL: "2:IFmlMb[]",
    apply: "3:IFmlApply[]",
    myApply: "4:IFmlApply[]",
    uInv: 5,
    fInv: "6:IFmlInv[]",
    usrCopy: "7:IUsrFmlCopy",
    copy: "8:{[copy:number]:IFmlCopy}",
    opptFml: "9:IFml",
    opptFmlMbs: "10:IFmlMb[]",
    fmlLog: "11:IFmlChgHist[]",
    fmlShop: "100:IFmlShop",
    shopFmlUsr: "101:IShopFmlUsr",
    fmlLand: "102:IFmlLand",
    fmlList: "103:IFml[]",
    fmlFlowerShow: "104:IFmlFlowerShow",
    otherFlowerShow: "105:IFmlFlowerShow",
    recFmlList: "106:IFml[]",
    fmlShare: "107:IFmlFlowerShare",
    otherMbFmlShare: "108:IFmlFlowerShare[]",
    fmlShareLogList: "109:IFmlFlowerShareLog[]",
    fmlRaceUsrRcdMap: "110:{[batchId:number]:IFmlRaceUsrRcd}",
    curFmlRaceBatch: "111:IFmlRaceBatch",
    groupFmlRaceRcdList: "112:IFmlRaceRcd[]",
    histFmlRaceRcdList: "113:IFmlRaceRcd[]",
    fmlRaceTaskList: "114:IFmlRaceTask[]",
    shopFmlRace: "115:IShopFmlRace",
    fmlRaceUsrRankList: "116:IFmlRaceUsrRcd[]",
    curFmlRaceRcd: "117:IFmlRaceRcd",
    fmlRaceTaskLogList: "118:IFmlRaceTaskLog[]",
    fmlTotalRecMap: "119:IFmlTotalRecMap",
    titleList: "120:IFmlTitle[]",
    honor: "121:IFmlHonor",
    titleLogList: "122:IFmlTitleLog[]"
  }), r.DS.setSingle("G.IRedTot", {
    map: "0:{ [type:number]: number }"
  }), r.DS.setSingle("G.IFmlAttackPartner", {
    id: 0,
    r: 1,
    a: 2
  }), r.DS.setSingle("G.INoviceRchgItem", {
    rid: 0,
    status: 1
  }), r.DS.setSingle("G.IActReachRec", {
    rvct: 0,
    time: "1:Date"
  }), r.DS.setSingle("G.IAccTot", {
    data: "0:IAcc",
    noticeList: "1:INotice[]",
    setList: "2:IAccSet[]"
  }), r.DS.setSingle("G.IGsTotData", {
    selectedIdx: 0,
    defIdxList: 1
  }), r.DS.setSingle("G.IShopTot", {
    map: "0:{[tempId:number]:IShop}"
  }), r.DS.setSingle("G.IMiniGameTot", {
    map: "0:{[type:string]:IMiniGame}"
  }), r.DS.setSingle("G.IRank", {
    idType: 0,
    my: "1:IRankItem",
    list: "2:IRankItem[]",
    invalidMs: 3
  }), r.DS.setSingle("G.IRankItem", {
    id: 0,
    rank: 1,
    score: 2,
    usr: "3:IOppt",
    fml: "4:IFml"
  }), r.DS.setSingle("G.IRankTot", {
    map: "0:{[type: string]: IRank}"
  }), r.DS.setSingle("G.IActInfo", {
    batchId: 0,
    tmpId: 1,
    tmpType: 2,
    status: 3,
    effType: 4,
    bms: 5,
    bdms: 6,
    ems: 7,
    duration_before: 8,
    duration_after: 9,
    sort: 10,
    score: 11,
    bag: "12:{[itemId:number]:number}",
    boxes: 13,
    ext: "14:IExtActRcd",
    giftRcd: "15:{[giftId:number]:number[]}",
    refreshMs: 16,
    orders: 17,
    orderRcd: "18:{[orderId:number]:number}",
    orderScore: 19,
    noticeId: 20
  }), r.DS.setSingle("G.IActBatchInfo", {
    batchId: 0,
    tmpId: 1,
    tmpType: 2,
    status: 3,
    effType: 4,
    bms: 5,
    bdms: 6,
    ems: 7,
    beginDay: 8,
    duration: 9,
    duration_before: 10,
    duration_after: 11,
    sort: 12,
    noticeId: 13
  }), r.DS.setSingle("G.IActTaskCfg", {
    begin: 0,
    duration: 1,
    duration_before: 2,
    duration_after: 3,
    ext: "4:IExtActTask",
    items: "5:INumOrStr[][]",
    refreshable: 6
  }), r.DS.setSingle("G.IActRankCfg", {
    begin: 0,
    duration: 1,
    duration_before: 2,
    duration_after: 3,
    items: "4:INumOrStr[][]",
    type: 5,
    idType: 6,
    topSize: 7,
    realSize: 8,
    scoreLimit: 9,
    lvlLimit: 10,
    ext: "11:IExtActRankCfg"
  }), r.DS.setSingle("G.IActShopCfg", {
    begin: 0,
    duration: 1,
    duration_before: 2,
    duration_after: 3,
    ext: "4:IExtActShop",
    items: "5:INumOrStr[][]",
    refreshable: 6
  }), r.DS.setSingle("G.IActGiftCfg", {
    id: 0,
    name: 1,
    price: 2,
    discountPrice: 3,
    discount: 4,
    vip: 5,
    limit: 6,
    items: 7,
    payType: 8,
    moneyId: 9,
    limitType: 10,
    cd: 11,
    ext: "12:INumOrStr[]",
    showParam: "100:{[key:string]:INumOrStr}"
  }), r.DS.setSingle("G.IActTot", {
    map: "0:{[batchId:number]:IActInfo}",
    tmpMap: "1:{[tmpId:number]:IActTmp}",
    tmpContentMap: "2:{[tmpId:number]:string}",
    taskRcdMap: "3:{[key:number]:IActTaskRcd}",
    shopRcdMap: "4:{[key:number]:IActShopRcd}",
    rankMap: "5:{[key:number]:IActRank}",
    rchgGroupUsrNum: 6,
    officialsGrpScoreMap: "7:{[batchId:number]:number}",
    rchgWheel: "8:IRchgWheelInfo",
    noticeMap: "9:{[noticeId:number]:IActNotice}",
    actBigRwdLogList: "100:IActBigRwdLog[]",
    actFlowerBattleTotal: "101:IActFlowerBattleTotal",
    actFlowerBattleBuyRcdList: "102:IActFlowerBattleBuyRcd[]",
    actTotalStatList: "103:IActTotalStat[]",
    ext: "104:IActExt"
  }), r.DS.setSingle("G.IUsrExtTot", {
    data: "0:IUsrAttribute",
    extra: "1:IUsrExtra",
    icoFrameMap: "2:{[frameId: number]: IIcoFrame}",
    titleMap: "3:{[titleId: number]: ITitle}",
    bubbleMap: "4:{[bubbleId: number]: IBubble}",
    fashionMap: "5:{[fashionId: number]: IFashion}",
    headMap: "6:{[headId: number]: IHead}",
    cardMap: "100:{[cardId: number]: ICard}"
  }), r.DS.setSingle("G.IIMTot", {
    imUsr: "0:IImUsr",
    msgMap: "1:{[msgId:string]: IIMMsg}",
    msgList: "2:IIMMsg[]",
    roomRedMap: "3:{[roomTypeOrRoomId:string]:number}",
    roomType2Rid: "4:{[roomType:string]:number}",
    rmMap: "5:{[roomTypeOrRoomId:string]:string}"
  }), r.DS.setSingle("G.IUsrRedTot", {
    data: "0:IUsrRed"
  }), r.DS.setSingle("G.ITestMultiSet", {
    list: 0,
    map: "1:{[key: string]: number}",
    multiList: 2,
    multiMap: "3:{[key: string]: {[key: string]: {[key: string]: number}}}"
  }), r.DS.setSingle("G.IXTeamTot", {
    batchId: 0,
    myTeam: "1:IXTeam",
    myMem: "2:IXTeamMember",
    myApplyIds: 3,
    memberL: "4:IXTeamMember[]",
    applyL: "5:IXTeamMember[]",
    inviteL: "6:IXTeamMember[]",
    msgL: "7:G.IXTeamMsg[]",
    teamL: "8:G.IXTeam[]",
    hasApply: 9,
    isFirstCreate: 10,
    errCode: 11
  }), r.DS.setSingle("G.IXTeamExt", {}), r.DS.setSingle("G.IXTeamMemExt", {}), r.DS.setSingle("G.IRchgCardRecv", {
    t: 0,
    c: 1,
    n: 2
  }), r.DS.setSingle("G.ITaskRecord", {
    beginValue: 0,
    endValue: 1,
    ms: 2,
    yyyymmdd: 3
  }), r.DS.setSingle("G.IExtRchgExt", {}), r.DS.setSingle("G.IExtMail", {
    unCheckUsrCTime: 0,
    actBatchId: 1,
    actTmpId: 2,
    actTmpType: 3
  }), r.DS.setSingle("G.IExtActRank", {
    beginValue: 0
  }), r.DS.setSingle("G.IExtRchgReq", {
    ridFinal: 0,
    dstUid: 1,
    batchId: 2,
    giftId: 3,
    sysName: 4,
    sysClassify: 5,
    sysSubCls: 6,
    isRenew: 7
  }), r.DS.setSingle("G.IExtMailTmp", {
    isVipService: 100,
    jumpUrl: 101,
    copy: "102:INumOrStr[]",
    openLive: 103
  }), r.DS.setSingle("G.IExtNotice", {}), r.DS.setSingle("G.IExtActShop", {}), r.DS.setSingle("G.IExtActRankCfg", {}), r.DS.setSingle("G.IExtActTask", {}), r.DS.setSingle("G.IExtActRcd", {
    shopVideo: "0:{[itemId:number]:number[]}",
    officials: "1:IActOfficialExt",
    rchgWheel: "2:IActRchgWheelExt",
    itemGetHist: "3:{[itemId:number]:number}",
    bgMs: "100:{[giftId:number]: number}",
    isBigRwd: 101,
    flowerArtId: 102,
    drawData: "103:IActDrawExt",
    flowerBattle: "104:IActFlowerBattleExt",
    cyclicNote: "105:IActCyclicNoteExt",
    cyclicStory: "106:IActCyclicStoryExt",
    qixiData: "107:IActQixiExt",
    elimData: "108:IExtActRcdElim",
    gameData: "109:IExtActRcdGame",
    cardCollectData: "110:IExtActRcdCardCollect",
    orderExtRwdMap: "111:{[orderId:number]:number}",
    orderRwdMap: "112:{[orderId:number]:number[]}",
    cardPreferredList: 113,
    bagConvertBak: "114:{[itemId:number]:number}",
    taskRwdBak: "115:{[itemId:number]:number}",
    landGetHist: "116:{[itemId:number]:number}"
  }), r.DS.setSingle("G.IExtActTmp", {
    subType: 0,
    dayMap: "100:{[dayId:number]:number[][]}",
    uids: 101,
    flowerArtIds: 102,
    randomFillLikes: 103,
    commonCfg: "104:IWrapperType",
    exchangeNum: 105,
    termId: 106,
    type: 107,
    cdRange: 108,
    actRealFlowerId: 109,
    dayCntMap: "110:{[dayId:number]:number}",
    allTaskRwd: 111,
    cardCollectRefreshDay: 112,
    actTermId: 113
  }), r.DS.setSingle("G.IExtFml", {
    lockMap: "0:{[key:string]:number}",
    titleList: "100:IFmlTitle[]",
    honor: "101:IFmlHonor"
  }), r.DS.setSingle("G.ITaskArg", {
    count: 0,
    gainExclude: "1:INumMap",
    consumeExclude: "2:INumMap",
    addCharm: 100,
    actDrawType: 101
  }), r.DS.setSingle("G.IShareExt", {
    opType: 0,
    id: 100,
    batchId: 101
  }), r.DS.setSingle("G.IShareTot", {
    map: "0:{ [key:number]: IShare }"
  }), r.DS.setSingle("G.IActOfficialExt", {
    buyRecord: "0:{[itemId:number]:number}"
  }), r.DS.setSingle("G.IItemInfo", {
    id: 0,
    num: 1,
    index: 2,
    src: 3
  }), r.DS.setSingle("G.IActRchgWheelExt", {
    freeCount: 0,
    payCount: 1,
    payNum: 2,
    randList: 3
  }), r.DS.setSingle("G.ITopLog", {
    uid: 0,
    name: 1,
    itemId: 2,
    num: 3,
    msId: 4
  }), r.DS.setSingle("G.IRchgWheelInfo", {
    wheelItemList: "0:IItemInfo[]",
    topLog: "1:ITopLog[]",
    myLog: "2:IRchgWheelLog[]"
  }), r.DS.setSingle("G.IActReachRwdItem", {
    index: 0,
    name: 1,
    gain: "2:mo.ITEM.IItemInfo[]",
    curValue: 3,
    tarValue: 4,
    worth: 5,
    isTop: 6,
    isHide: 7,
    status: 8
  }), r.DS.setSingle("G.IBattlePassTot", {
    map: "0:{[bid: number]: IBattlePass}",
    taskMap: "1:{[key:number]:IBattlePassTask}"
  }), r.DS.setSingle("G.IBattlePassRewardsData", {
    id: 0,
    time: 1,
    lvl: 2,
    isBig: 3,
    freeReward: 4,
    payReward: 5
  }), r.DS.setSingle("G.IBattlePassTaskData", {
    id: 0,
    time: 1,
    label: 2,
    type: 3,
    param: 4,
    isLimit: 5,
    value: 6,
    rewardExp: 7
  }), r.DS.setSingle("G.IBattlePassActData", {
    bid: 0,
    rewardMap: "1:{[lvl: number]: IBattlePassRewardsData}",
    taskMap: "2:{[id: number]: IBattlePassTaskData}",
    total: 3,
    taskTypeMap: "4:{[week: number]: {[type: number]: number[]}}"
  }), r.DS.setSingle("G.IExtBattlePass", {
    buyLvl: 0,
    isSend: 1
  }), r.DS.setSingle("G.IActOrderCfg", {
    id: 0,
    rid: 1,
    name: 2,
    items: "3:INumOrStr[][]",
    mailId: 4,
    extRwd: 100,
    extNum: 101
  }), r.DS.setSingle("G.IExtSdkShared", {
    culFlowerId: 100,
    culUid: 101
  }), r.DS.setSingle("G.IExtSubscribePushTmp", {}), r.DS.setSingle("G.ICommonCfgContentPro", {
    imgUrl: 0,
    version: 1
  }), r.DS.setSingle("G.ICommonCfgContent", {
    proCfg: "0:ICommonCfgContentPro",
    quickMs: 1,
    slowMs: 2,
    slowCols: 3,
    ifaceLimit: "4:{[ifaceName:string]:IIfaceLimitCfg}"
  }), r.DS.setSingle("G.IThirdPartyTot", {
    token: 0,
    boostUsr: "1:IBoostUsr",
    boostRcdMap: "2:{[type:number]:IBoostRcd}"
  }), r.DS.setSingle("G.IBoostBatchInfo", {
    batchId: 0,
    roundId: 1
  }), r.DS.setSingle("G.IBoostBindInfo", {
    uid: 0,
    type: 1,
    idx: 2,
    hasBinded: 3
  }), r.DS.setSingle("G.IIfaceLimitCfg", {
    limit: 0,
    time: 1,
    ignoreParams: 2,
    dataKeys: 3,
    errCode: 4,
    errCbData: "5:ISyncData"
  }), r.DS.setSingle("G.IReputationTot", {
    data: "0:IReputationUsr",
    list: "1:IReputationLog[]"
  }), r.DS.setSingle("G.ISrvPatchInfo", {
    status: 0,
    msg: 1,
    subVersion: 2,
    md5: 3,
    path: 4
  }), r.DS.setSingle("G.ISrvPatchData", {
    status: 0,
    module: "1:ISrvPatchInfo",
    oldModule: "2:ISrvPatchInfo",
    uTime: "3:Date"
  }), r.DS.setSingle("G.IExtPlatGoldOrder", {}), r.DS.setSingle("G.IMiniGameData", {
    isRwd: 0,
    startTime: "1:Date"
  }), r.DS.setSingle("G.IReputationActionTag", {
    name: 0,
    value: 1,
    option: "2:{[key:string]:string}"
  }), r.DS.setSingle("G.IRchgRstTot", {
    first: 0,
    cntMap: "1:{[rid: number]:number}",
    liveCard: 2,
    boxInv: 3,
    usrInv: 4,
    kingOrders: "5:{[batchId:number]:boolean}",
    noviceList: "6:IRchgReq[]",
    batchRchgMap: "7:{[batchId:number]:IRchgReq[]}",
    isOpenRb: 8
  }), r.DS.setSingle("G.INotifySyncData", {
    data: "0:ISyncData",
    uids: 1,
    toAll: 2
  }), r.DS.setSingle("G.IGmOperRcd", {
    iface: 0,
    uid: 1,
    uName: 2,
    time: "3:Date",
    param: 4
  }), r.DS.setSingle("G.IServerLog", {
    appName: 0,
    grpId: 1,
    compId: 2,
    module: 3,
    lvl: 4,
    pid: 5,
    time: 6,
    content: 7
  }), r.DS.setSingle("G.IGsRegionLang", {
    name: 0,
    usrPreName: 1
  }), r.DS.setSingle("G.IEnvExt", {
    ifaceDelayMode: 0,
    ifaceDelayMs: 1,
    gswEnabled: 2,
    maxHistGsIdxCount: 3,
    newMode4GetGsIdxList: 4,
    maxNewGsIdxCount: 5,
    bstFullDs: 6
  }), r.DS.setSingle("G.IChannelQuota", {
    channelId: 0,
    gsIdxCountMap: "1:{[gsIdx: number]: number}",
    count: 2,
    uids: 3
  }), r.DS.setSingle("G.IChatTot", {
    map: "0:{[channelId:number]:IChannelQuota}"
  }), r.DS.setSingle("G.ISyncData", {
    $bst: "0:IEvt",
    $evt: "1:IEvt",
    $other: "2:IOther",
    $ext: "3:IWrapperType",
    $bws: "4:IBwMenu[]",
    $accTot: "5:IAccTot",
    $gsTot: "6:IGsTot",
    $usrTot: "7:IUsrTot",
    $kick: "8:IKickData",
    $taskCount: 9,
    $flag: 11,
    $ranking: 12,
    $rankTot: "13:IRankTot",
    $redTot: "14:IRedTot",
    $chatTot: "15:IChatTot",
    acc: "16:IAcc",
    accSetList: "17:IAccSet[]",
    oi: "18:IOutIn",
    mailTot: "19:IMailTot",
    shopTot: "20:IShopTot",
    rchgTot: "21:IRchgTot",
    taskTot: "22:ITaskTot",
    actTot: "23:IActTot",
    frdTot: "24:IFrdTot",
    fmlTot: "25:IFmlTot",
    fmlCopy: "26:{[tmpId: number]:IFmlCopy}",
    imTot: "27:IIMTot",
    opptTot: "28:IOpptTot",
    sdkRedeemList: "29:ISdkRedeemInfo[]",
    xTeamTot: "30:IXTeamTot",
    shareTot: "31:IShareTot",
    battlePassTot: "32:IBattlePassTot",
    zooTot: "33:IZooTot",
    thirdPartyTot: "34:IThirdPartyTot",
    miniGameTot: "35:IMiniGameTot",
    usrLandTot: "100:IUsrLandTot",
    cultivateTot: "101:ICultivateTot",
    vaseTot: "102:IVaseTot",
    collectRwdTot: "103:ICollectRwdTot",
    flowerRackTot: "104:IFlowerRackTot",
    orderFlowerTot: "105:IOrderFlowerTot",
    flowerArtTot: "106:IFlowerArtTot",
    orderTeamTot: "107:IOrderTeamTot",
    orderPalaceTot: "108:IOrderPalaceTot",
    orderCustomerTot: "109:IOrderCustomerTot",
    frdExtTot: "110:IFrdExtTot",
    frdStealTot: "111:IFrdStealTot",
    shopGiftBag: "112:IShopGiftbag",
    shopCultivate: "113:IShopCultivate",
    waterwheel: "114:IWaterwheel",
    pearlTot: "115:IPearlTot",
    benefitBoxTot: "116:IBenefitBoxTot",
    freeWater: "117:IFreeWater",
    videoDouble: "118:IVideoDouble",
    roadGrow: "119:IRoadGrow",
    drawTot: "120:IDrawTot",
    gainItemList: 121,
    gameCfgList: "122:IGameCfg[]",
    monthFlower: "123:IMonthFlower",
    statisticsTot: "124:IStatisticsTot",
    rchgSum: "125:IRchgSum",
    callFriendTot: "126:ICallFriendTot",
    flowerMarketTot: "127:IFlowerMarketTot",
    fashionTot: "128:IFashionTot",
    randomEventTot: "129:IRandomEventTot",
    usrStatsTot: "130:IUsrStatsTot",
    flowerPassTot: "131:IFlowerPassTot",
    flowerElvesTot: "132:IFlowerElvesTot",
    frdHomeTot: "133:IFrdHomeTot",
    flowerGift: "134:IFlowerGift",
    channelRwd: "135:IChannelRwd",
    lvlGift: "136:ILvlGift",
    timeItemTot: "137:ITimeItemTot",
    actElimTot: "138:IActElimTot",
    bestieTot: "139:IBestieTot",
    signTypeTot: "140:ISignTypeTot",
    gameClubTot: "141:IGameClubTot",
    actGame2048Tot: "142:IActGame2048Tot",
    actDailyGiftTot: "143:IActDailyGiftTot",
    decorateTot: "144:IDecorateTot",
    buffTot: "145:IBuffTot",
    actCardCollectTot: "146:IActCardCollectTot",
    ttMoneyTaskTot: "147:ITtMoneyTaskTot",
    testTag: 148
  }), r.DS.setSingle("G.IBagRecord", {
    uid: 0,
    gsIdx: 1,
    wayType: 2,
    batchId: 3,
    consume: 4,
    gain: 5,
    surplus: 6,
    ms: 7
  }), r.DS.setSingle("G.IDmdRecord", {
    uid: 0,
    gsIdx: 1,
    wayType: 2,
    difValue: 3,
    sec: 4
  }), r.DS.setSingle("G.IGldRecord", {
    uid: 0,
    wayType: 1,
    originalGld: 2,
    consume: 3,
    sec: 4
  }), r.DS.setSingle("G.IFmlPosRecord", {
    uid: 0,
    fid: 1,
    bPos: 2,
    aPos: 3,
    operatorUid: 4,
    iTime: "5:Date"
  }), r.DS.setSingle("G.IShopRecord", {
    uid: 0,
    grpId: 1,
    shopType: 2,
    batchId: 3,
    cost: 4,
    itemId: 5,
    cnt: 6,
    sec: 7
  }), r.DS.setSingle("G.ILoginErrRecord", {
    id: 0,
    aid: 1,
    errType: 2,
    ip: 3,
    errInfo: 4,
    errUrlList: 5,
    curTime: 6,
    iTime: "7:Date"
  }), r.DS.setSingle("G.IXTeam", {
    id: 0,
    batchId: 1,
    crossId: 2,
    name: 3,
    grpId: 4,
    captainUid: 5,
    state: 6,
    count: 7,
    isAutoIn: 8,
    score: 9,
    createTime: "10:Date",
    updateTime: "11:Date",
    rank: 12,
    need: 13,
    ext: "14:IXTeamExt"
  }), r.DS.setSingle("G.IXTeamMember", {
    batchId: 0,
    uid: 1,
    crossId: 2,
    teamId: 3,
    lockTime: "4:Date",
    createN: 5,
    createTime: "6:Date",
    updateTime: "7:Date",
    joinTime: "8:Date",
    ext: "9:IXTeamMemExt"
  }), r.DS.setSingle("G.IXTeamApply", {
    id: 0,
    batchId: 1,
    uid: 2,
    teamId: 3,
    s: 4,
    createTime: "5:Date",
    updateTime: "6:Date"
  }), r.DS.setSingle("G.IXTeamMsg", {
    id: 0,
    batchId: 1,
    uid: 2,
    updateTime: "3:Date",
    createTime: "4:Date",
    type: 5,
    msgCode: 6,
    isRead: 7,
    ext: 8
  }), r.DS.setSingle("G.IZooTot", {
    data: "0:IZoo",
    petMap: "1:{[pid:number]:IZooPet}",
    logMap: "2:{[key:number]:IZooLog}",
    petEatArr: 3,
    souvenirMap: "4:{[tempId:number]:IZooSouvenir}",
    zooDecorateMap: "5:{[tempId:number]:IZooDecorate}",
    zooDecorateSuitMap: "6:{[tempId:number]:IZooDecorateSuit}",
    zooGameRecordMap: "7:{[gameType:number]:IZooGameRecord}",
    zooGameRankMap: "8:IZooGameRank",
    zooInfo4Visit: "9:IZooVisitInfo"
  }), r.DS.setSingle("G.IZooEventLine", {
    foodstuffArr: 0
  }, "IZoo"), r.DS.setSingle("G.IExtZoo", {}), r.DS.setSingle("G.IExtZooLog", {
    usrName: 0,
    petName: 1,
    pid: 2,
    consume: "3:{[id:number]:number}",
    consume2: "4:{[id:number]:number}"
  }), r.DS.setSingle("G.IExtZooGame", {
    gamePop: "0:IZooGamePop",
    game2048: "1:IZooGame2048"
  }), r.DS.setSingle("G.IZooGame2048", {
    cell: 0,
    typeMap: "1:{[type:number]:number}"
  }), r.DS.setSingle("G.IZooGamePop", {
    cell: 0,
    ballCache: 1,
    pre: 2,
    rowCnd: 3
  }), r.DS.setSingle("G.IZooGameRank", {
    list: "0:IRankItem[]",
    oppt: "1:IOppt[]",
    oldRank: 2,
    newRank: 3
  }), r.DS.setSingle("G.IZooVisitInfo", {
    zoo: "0:IZoo",
    petList: "1:IZooPet[]"
  }), r.DS.setSingle("G.IEventCnd", {
    gameScoreMap: "0:{[gameType:number]:number}",
    eGrpTriggerTimeMap: "1:{[eGrp:number]:number}",
    souveniorList: 2,
    statusTimeMap: "3:{[status:number]:number}",
    decorateList: 4
  }), r.DS.setSingle("G.IZoo", {
    uid: 0,
    zooDecorateMap: "1:{[pid:number]:number[]}",
    readLogTime: "2:Date",
    petIdList: 3,
    asleepBeginTime: 4,
    lastSetSleepTime: "5:Date",
    comfort: 6,
    cTime: "7:Date",
    uTime: "8:Date",
    guideIds: 9,
    hasChgSleep: 10,
    souvenirRwdList: 13
  }), r.DS.setSingle("G.IZooPet", {
    uid: 0,
    pid: 1,
    moodValue: 2,
    satietyValue: 3,
    foodstuffArr: 4,
    status: 5,
    name: 6,
    conDozeCount: 7,
    strokeCd: 8,
    goOutEventId: 9,
    spcEventIds: 10,
    lastStrokeTime: "11:Date",
    strokeCdTime: "12:Date",
    getHomeTime: "13:Date",
    statusCdTime: "14:Date",
    goOutCdTime: "15:Date",
    calTime: "16:Date",
    hungerTime: "17:Date",
    ext: "18:IExtZoo",
    readLogTime: "19:Date",
    uTime: "23:Date",
    cTime: "24:Date",
    eventTriggerTimes: 25
  }), r.DS.setSingle("G.IZooGameRecord", {
    uid: 0,
    gsIdx: 1,
    type: 2,
    subType: 3,
    status: 4,
    useMap: "5:{[type: number]: number}",
    score: 6,
    weekScore: 7,
    weekScoreDate: "8:Date",
    hisMaxScore: 9,
    shareReviveNum: 10,
    coins: 11,
    ext: "12:IExtZooGame",
    nextResetTime: "13:Date",
    startTime: "14:Date",
    uTime: "15:Date",
    cTime: "16:Date"
  }), r.DS.setSingle("G.IZooLog", {
    uid: 0,
    pid: 1,
    idx: 2,
    moodChangeValue: 3,
    satietyChangeValue: 4,
    goOutEventId: 5,
    eventType: 6,
    proType: 7,
    gain: "8:{[id:number]:number}",
    consume: "9:{[id:number]:number}",
    souvenir: "10:{[id:number]:number}",
    ext: "11:IExtZooLog",
    uTime: "12:Date",
    cTime: "13:Date",
    iTime: "14:Date"
  }), r.DS.setSingle("G.IZooDecorate", {
    uid: 0,
    tempId: 1,
    isRead: 2,
    comfort: 3,
    uTime: "4:Date",
    cTime: "5:Date"
  }), r.DS.setSingle("G.IZooDecorateSuit", {
    uid: 0,
    tempId: 1,
    actCount: 2,
    uTime: "3:Date",
    cTime: "4:Date"
  }), r.DS.setSingle("G.IZooSouvenir", {
    uid: 0,
    tempId: 1,
    isRead: 2,
    uTime: "3:Date",
    cTime: "4:Date"
  }), r.DS.setSingle("G.IZooRecord", {
    uid: 0,
    recordType: 1,
    recordValue: 2,
    uTime: "3:Date",
    cTime: "4:Date"
  }), r.DS.setSingle("mo.mo_sdk_acc", {
    name: 0,
    pwd: 1,
    token: 2
  }), r.DS.setSingle("mo.mo_sdk_take_over", {
    name: 0,
    pwd: 1,
    createTime: "2:Date",
    updateTime: "3:Date",
    aid: 4
  }), r.DS.setSingle("G.GS.FmlIface.IArg_create", {
    name: 0,
    iNotice: 1,
    oNotice: 2,
    ico: 3,
    autoJoin: 4,
    joinCnd: 5,
    pwd: 6
  }), r.DS.setSingle("G.GS.FmlIface.IArg_recvBox", {
    idx: 0
  }), r.DS.setSingle("G.GS.FmlIface.IArg_chgPos", {
    uid: 0,
    pos: 1
  }), r.DS.setSingle("G.GS.FmlIface.IArg_build", {
    id: 0
  }), r.DS.setSingle("G.GS.FmlIface.IArg_join", {
    fid: 0,
    reason: 1
  }), r.DS.setSingle("G.GS.FmlIface.IArg_handleApply", {
    uid: 0,
    agree: 1,
    reason: 2
  }), r.DS.setSingle("G.GS.FmlIface.IArg_inv", {
    uid: 0,
    reason: 1
  }), r.DS.setSingle("G.GS.FmlIface.IArg_handleInv", {
    fid: 0,
    agree: 1,
    reason: 2
  }), r.DS.setSingle("G.GS.FmlIface.IArg_kick", {
    uid: 0
  }), r.DS.setSingle("G.GS.FmlIface.IArg_enter", {
    apply: 0,
    mb: 1,
    mbL: 2,
    fml: 3,
    inv: 4
  }), r.DS.setSingle("G.GS.FmlIface.IArg_setting", {
    iNotice: 0,
    oNotice: 1,
    ico: 2,
    name: 3,
    pwd: 4,
    autoJoin: 5,
    joinCnd: 6
  }), r.DS.setSingle("G.GS.FmlIface.IArg_search", {
    fid: 0,
    withMb: 1
  }), r.DS.setSingle("G.GS.FmlIface.IArg_getLog", {
    fid: 0
  }), r.DS.setSingle("G.GS.FmlIface.IArg_dissolve", {
    pwd: 0
  }), r.DS.setSingle("G.GS.FmlIface.IArg_handleApplyAll", {}), r.DS.setSingle("G.GS.TaskAchIface.IArg_recv", {
    id: 0
  }), r.DS.setSingle("G.GS.TaskDlyIface.IArg_recv", {
    id: 0
  }), r.DS.setSingle("G.GS.TaskDlyIface.IArg_recvBox", {
    idx: 0
  }), r.DS.setSingle("G.GS.TaskInvIface.IArg_recv", {
    id: 0,
    isPro: 1
  }), r.DS.setSingle("G.GS.TaskInvIface.IArg_OneKey", {
    id: 0
  }), r.DS.setSingle("G.GS.TaskMainIface.IArg_recv", {}), r.DS.setSingle("G.GS.TaskSysIface.IArg_Recv", {
    taskId: 0
  }), r.DS.setSingle("G.GS.TaskSysIface.IArg_OneKey", {
    classify: 0,
    grpId: 1
  }), r.DS.setSingle("G.GS.TaskSysIface.IArg_RecvLvlRwd", {
    classify: 0,
    lvl: 1
  }), r.DS.setSingle("G.GS.TaskSysIface.IArg_GiftBuy", {
    giftId: 0
  }), r.DS.setSingle("G.GS.battlePassIface.IArg_taskDone", {
    bid: 0,
    taskId: 1
  }), r.DS.setSingle("G.GS.battlePassIface.IArg_recv", {
    bid: 0,
    rwdType: 1,
    lvl: 2
  }), r.DS.setSingle("G.GS.battlePassIface.IArg_recvAll", {
    bid: 0
  }), r.DS.setSingle("G.GS.battlePassIface.IArg_buyLvl", {
    bid: 0,
    count: 1
  }), r.DS.setSingle("G.GS.boostIface.IArg_recvRwd", {
    type: 0,
    idx: 1,
    boxId: 2
  }), r.DS.setSingle("G.GS.boostIface.IArg_refresh", {
    type: 0
  }), r.DS.setSingle("G.GS.friendIface.IArg_like", {
    uid: 0
  }), r.DS.setSingle("G.GS.friendIface.IArg_del", {
    uid: 0
  }), r.DS.setSingle("G.GS.friendIface.IArg_apply", {
    uid: 0
  }), r.DS.setSingle("G.GS.friendIface.IArg_applyBatch", {
    uids: 0
  }), r.DS.setSingle("G.GS.friendIface.IArg_handleApply", {
    uid: 0,
    agree: 1
  }), r.DS.setSingle("G.GS.friendIface.IArg_handleApplyBatch", {
    uids: 0,
    agree: 1
  }), r.DS.setSingle("G.GS.friendIface.IArg_addBlack", {
    uid: 0
  }), r.DS.setSingle("G.GS.friendIface.IArg_delBlack", {
    uid: 0
  }), r.DS.setSingle("G.GS.friendIface.IArg_refreshRecList", {
    isFree: 0
  }), r.DS.setSingle("G.GS.friendIface.IArg_setFrdRjt", {
    isRjtFrd: 0
  }), r.DS.setSingle("G.GS.friendIface.IArg_enter", {
    needBlackList: 0,
    needApplyList: 1,
    needFriendList: 2
  }), r.DS.setSingle("G.GS.imIface.IArg_enter", {
    roomId: 0,
    lastIdx: 1,
    lastEnterIdx: 2,
    missingRanges: 3
  }), r.DS.setSingle("G.GS.imIface.IArg_send", {
    roomId: 0,
    type: 1,
    content: 2,
    cms: 3,
    ext: "4:{[p: string]: string}"
  }), r.DS.setSingle("G.GS.imIface.IArg_read", {
    msgId: 0
  }), r.DS.setSingle("G.GS.imIface.IArg_refuseStranger", {
    isRefuse: 0
  }), r.DS.setSingle("G.GS.imIface.IArg_delChatPri", {
    toUid: 0
  }), r.DS.setSingle("G.GS.imIface.IArg_delChatPriRed", {
    toUid: 0
  }), r.DS.setSingle("G.GS.imIface.IArg_getChannelId", {}), r.DS.setSingle("G.GS.imIface.IArg_changeChannel", {}), r.DS.setSingle("G.GS.mailIface.IArg_read", {
    msId: 0,
    allId: 1
  }), r.DS.setSingle("G.GS.mailIface.IArg_oper", {
    msId: 0,
    allId: 1
  }), r.DS.setSingle("G.GS.mailIface.IArg_pick", {
    msId: 0,
    allId: 1
  }), r.DS.setSingle("G.GS.mailIface.IArg_del", {
    msId: 0,
    allId: 1
  }), r.DS.setSingle("G.GS.mailIface.IArg_getList", {}), r.DS.setSingle("G.GS.mailIface.IArg_pickOneKey", {}), r.DS.setSingle("G.GS.mailIface.IArg_delOneKey", {
    mode: "0:DS_V.IMail.mode"
  }), r.DS.setSingle("G.GS.miniGameIface.IArg_enterMiniGame", {
    type: 0
  }), r.DS.setSingle("G.GS.miniGameIface.IArg_startMiniGame", {
    copyId: 0,
    type: 1
  }), r.DS.setSingle("G.GS.miniGameIface.IArg_endMiniGame", {
    copyId: 0,
    type: 1
  }), r.DS.setSingle("G.GS.opptIface.IArg_getOppt", {
    uid: 0
  }), r.DS.setSingle("G.GS.opptIface.IArg_getOppts", {
    uids: 0,
    force: 1
  }), r.DS.setSingle("G.GS.opptIface.IArg_getDetailOppts", {
    uids: 0,
    extKeys: "1:CONST.OPPT.EXT_KEY[]"
  }), r.DS.setSingle("G.GS.rankIface.IArg_getRanks", {
    list: "0:IMapLike<number>[]",
    masks: 1
  }), r.DS.setSingle("G.GS.rwdIface.IArg_recv", {
    type: 0
  }), r.DS.setSingle("G.GS.rwdIface.IArg_setCanRecv", {
    type: 0
  }), r.DS.setSingle("G.GS.shopIface.IArg_enter", {
    tempId: 0
  }), r.DS.setSingle("G.GS.shopIface.IArg_buy", {
    tempId: 0,
    itemId: 1,
    count: 2
  }), r.DS.setSingle("G.GS.shopIface.IArg_refresh", {
    tempId: 0,
    type: "1:CONST.SHOP.REFRESH_TYPE"
  }), r.DS.setSingle("G.GS.shopIface.IArg_sync", {
    tempIds: 0
  }), r.DS.setSingle("G.GS.signIface.IArg_sign", {
    patchDay: 0
  }), r.DS.setSingle("G.GS.signIface.IArg_sign_seven", {
    day: 0
  }), r.DS.setSingle("G.GS.signIface.IArg_recvGradeRwd", {
    gradeIdx: 0
  }), r.DS.setSingle("G.GS.xTeamIface.IArgTeam", {
    batchId: 0,
    teamId: 1,
    crossId: 2,
    applyId: 3,
    msgId: 4,
    answer: 5,
    dstUid: 6,
    name: 7,
    autoIn: 8,
    need: 9,
    isSame: 10
  }), r.DS.setSingle("G.thirdPartyIface.IArg_getTokenInfo", {
    type: "0:DS_V.IThirdpartyAccessToken.type",
    uid: 1,
    aid: 2
  }), r.DS.setSingle("G.GS.usrIface.IArg_updateUsrSet", {
    type: 0,
    value: "1:IWrapperType"
  }), r.DS.setSingle("G.GS.usrIface.IArg_chgName", {
    name: 0,
    isFree: 1
  }), r.DS.setSingle("G.GS.usrIface.IArg_chgSex", {
    sexId: 0
  }), r.DS.setSingle("G.GS.usrIface.IArg_chgSign", {
    sign: 0
  }), r.DS.setSingle("G.GS.usrIface.IArg_chgIco", {
    ico: 0
  }), r.DS.setSingle("G.GS.usrIface.IArg_saveAuthInfo", {
    authInfo: "0:IUserInfo_wx"
  }), r.DS.setSingle("G.GS.usrIface.IArg_saveCustIco", {
    icoMD5: 0,
    ico64: 1
  }), r.DS.setSingle("G.GS.usrIface.IArg_chgIcoFrame", {
    frameId: 0
  }), r.DS.setSingle("G.GS.usrIface.IArg_activeIcoFrame", {
    frameId: 0
  }), r.DS.setSingle("G.GS.usrIface.IArg_chgTitle", {
    titleId: 0
  }), r.DS.setSingle("G.GS.usrIface.IArg_activeTitle", {
    titleId: 0
  }), r.DS.setSingle("G.GS.usrIface.IArg_chgBubble", {
    bubbleId: 0
  }), r.DS.setSingle("G.GS.usrIface.IArg_activeBubble", {
    bubbleId: 0
  }), r.DS.setSingle("G.GS.usrIface.IArg_chgFace", {
    faceId: 0
  }), r.DS.setSingle("G.GS.usrIface.IArg_use", {
    iid: 0,
    num: 1,
    useDstValue: 2
  }), r.DS.setSingle("G.GS.usrIface.IArg_combine", {
    iid: 0,
    num: 1
  }), r.DS.setSingle("G.GS.usrIface.IArg_sell", {
    iidMap: "0:{[iid: number]: number}"
  }), r.DS.setSingle("G.GS.usrIface.IArg_updateGuide", {
    guideId: 0
  }), r.DS.setSingle("G.GS.usrIface.IArg_worship", {
    type: 0
  }), r.DS.setSingle("G.GS.usrIface.IArg_updateUsrExt", {
    k: "0:CONST.usrExtKey",
    v: "1:IWrapperType"
  }), r.DS.setSingle("G.GS.usrIface.IArg_triggerEvent", {
    key: "0:CONST.USERTIMER.KEY",
    subKey: 1,
    param: 2
  }), r.DS.setSingle("G.GS.usrIface.IArg_share", {
    shareId: 0,
    ext: "1:IShareExt"
  }), r.DS.setSingle("G.GS.usrIface.IArg_addSubscribeNum", {
    typeList: 0
  }), r.DS.setSingle("G.GS.usrIface.IArg_msgPushSettingGlobal", {
    isOpen: 0,
    isSubscribeOpen: 1
  }), r.DS.setSingle("G.GS.usrIface.IArg_msgPushSetting", {
    settingMap: "0:{[type: number]: IArg_msgPushSettingGlobal}"
  }), r.DS.setSingle("G.GS.usrIface.IArg_activeHead", {
    headId: 0
  }), r.DS.setSingle("G.GS.usrIface.IArg_heartTick", {}), r.DS.setSingle("G.GS.usrIface.IArg_lazySync", {}), r.DS.setSingle("G.GS.usrIface.IArg_updateVipService", {
    cellPhoneNumber: 0,
    qqNumber: 1,
    wxNumber: 2
  }), r.DS.setSingle("G.GS.usrIface.IArg_clearVipService", {}), r.DS.setSingle("G.GS.ZooIface.IArg_base", {}), r.DS.setSingle("G.GS.ZooIface.IArg_petBase", {
    petId: 0
  }, "IArg_base"), r.DS.setSingle("G.GS.ZooIface.IArg_petsBase", {
    petIdList: 0
  }, "IArg_base"), r.DS.setSingle("G.GS.ZooIface.IArg_setUpSleepTime", {
    hours: 0
  }), r.DS.setSingle("G.GS.ZooIface.IArg_initZoo", {}), r.DS.setSingle("G.GS.ZooIface.IArg_enterZoo", {}, "IArg_base"), r.DS.setSingle("G.GS.ZooIface.IArg_strokePet", {}, "IArg_petBase"), r.DS.setSingle("G.GS.ZooIface.IArg_changePetName", {
    name: 0
  }, "IArg_petBase"), r.DS.setSingle("G.GS.ZooIface.IArg_feedPets", {}, "IArg_petsBase"), r.DS.setSingle("G.GS.ZooIface.IArg_getPetLog", {}, "IArg_petBase"), r.DS.setSingle("G.GS.ZooIface.IArg_getPetSpecialLog", {}, "IArg_petBase"), r.DS.setSingle("G.GS.ZooIface.IArg_getPetVisitLog", {}, "IArg_petBase"), r.DS.setSingle("G.GS.ZooIface.IArg_readLog", {}, "IArg_petBase"), r.DS.setSingle("G.GS.ZooIface.IArg_addFoodstuff", {
    foodstuffIds: 0
  }, "IArg_petBase"), r.DS.setSingle("G.GS.ZooIface.IArg_usePetItem", {
    itemId: 0
  }, "IArg_petBase"), r.DS.setSingle("G.GS.ZooIface.IArg_calNaturalAtt", {}, "IArg_petsBase"), r.DS.setSingle("G.GS.ZooIface.IArg_refreshPetStatus", {}, "IArg_petsBase"), r.DS.setSingle("G.GS.ZooIface.IArg_getGuideEventRwd", {}, "IArg_petBase"), r.DS.setSingle("G.GS.ZooIface.IArg_findPet", {
    isShareVideo: 0
  }, "IArg_petBase"), r.DS.setSingle("G.GS.ZooIface.IArg_handBeOverdueEvent", {}, "IArg_petsBase"), r.DS.setSingle("G.GS.ZooIface.IArg_handleEvent", {
    tableId: 0,
    agree: 1,
    isShareVideo: 2
  }, "IArg_petBase"), r.DS.setSingle("G.GS.ZooIface.IArg_visitZoo", {
    dstUid: 0
  }), r.DS.setSingle("G.GS.ZooIface.IArg_feedOtherPet", {
    dstUid: 0,
    foodstuffIds: 1
  }, "IArg_petBase"), r.DS.setSingle("G.GS.ZooIface.IArg_readSouvenir", {
    souvenirIds: 0
  }), r.DS.setSingle("G.GS.ZooIface.IArg_recvSouvenirRwd", {
    idxList: 0
  }), r.DS.setSingle("G.GS.zooDecorateIface.IArg_read", {
    tempIds: 0
  }), r.DS.setSingle("G.GS.zooDecorateIface.IArg_equip", {
    pid: 0,
    tempIds: 1
  }), r.DS.setSingle("G.GS.zooGameIface.IArg_enter", {
    type: 0
  }), r.DS.setSingle("G.GS.zooGameIface.IArg_play", {
    type: 0,
    GameData: "1:IZooGameData"
  }), r.DS.setSingle("G.GS.zooGameIface.IArg_useItem", {
    type: 0,
    itemId: 1,
    cell: 2
  }), r.DS.setSingle("G.GS.zooGameIface.IArg_reStart", {
    type: 0
  }), r.DS.setSingle("G.GS.zooGameIface.IArg_result", {
    type: 0
  }), r.DS.setSingle("G.GS.zooGameIface.IZooGameData", {
    popData: "0:IZooPopGameData",
    game2048Data: "1:IZooGame2048Data"
  }), r.DS.setSingle("G.GS.zooGameIface.IZooPopGameData", {
    cell: 0,
    ballCache: 1,
    pre: 2,
    rowCnd: 3,
    clearList: 4,
    itemId: 5
  }), r.DS.setSingle("G.GS.zooGameIface.IZooGame2048Data", {
    cell: 0,
    mergeList: 1,
    appearList: 2
  }), r.DS.setSingle("G.IRchgItem", {
    rid: 0,
    cfg: "1:I_c_rchg",
    canGf: 2,
    canSf: 3,
    name: 4,
    dmd: 5,
    sendDmd: 6,
    totDmd: 7,
    desc: 8,
    discountRid: 9,
    cny: 10,
    cost: 11,
    srcCost: 12
  }), r.DS.setSingle("G.IRchgMgrData", {
    canGf: 0,
    hasNextVip: 1,
    nextVip: 2,
    cnyToNext: 3,
    vipExpBarValues: 4,
    currency: 5,
    useYuan: 6,
    histRids: 7,
    vipRwds: 8
  }), r.DS.setSingle("G.IBestie", {
    uid: 0,
    slotCnt: 1,
    uTime: "2:Date",
    cTime: "3:Date"
  }), r.DS.setSingle("G.IBestieRelation", {
    uid0: 0,
    uid1: 1,
    lvl: 2,
    exp: 3,
    todayExpMap: "4:{[uid: number]: number}",
    historyExpMap: "5:{[uid: number]: number}",
    lastExpTime: "6:Date",
    uTime: "7:Date",
    cTime: "8:Date"
  }), r.DS.setSingle("G.IBestieApply", {
    applyUid: 0,
    msId: 1,
    targetUid: 2,
    status: 3,
    type: 4,
    consume: 5,
    expireTime: "6:Date",
    uTime: "7:Date",
    cTime: "8:Date"
  }), r.DS.setSingle("G.IActFlowerBattleTotal", {
    batchId: 0,
    groupId: 1,
    ratio: 2,
    likeCountMap: "3:{[flowerArtId:number]:number}",
    autoLikeTime: "4:Date",
    uTime: "5:Date",
    cTime: "6:Date",
    lastGiftBuyTime: "7:Date"
  }), r.DS.setSingle("G.IActFlowerBattleBuyRcd", {
    msId: 0,
    batchId: 1,
    uid: 2,
    giftId: 3,
    addedRatio: 4,
    isAnonymous: 5,
    buyTime: "6:Date",
    uTime: "7:Date",
    cTime: "8:Date"
  }), r.DS.setSingle("G.IFlowerElvesAid", {
    uid: 0,
    aidMap: "1:{[frdUid:number]:Date}",
    preReqAidTime: "2:Date",
    effEndTime: "3:Date",
    reqAid: 4,
    uTime: "5:Date",
    cTime: "6:Date"
  }), r.DS.setSingle("G.ICultivateHelpLog", {
    uid: 0,
    msId: 1,
    flowerId: 2,
    helpUid: 3,
    status: 4,
    uTime: "5:Date",
    cTime: "6:Date"
  }), r.DS.setSingle("G.ITokenInfo", {
    uid: 0,
    msId: 1,
    type: 2,
    sdkType: 3,
    token: 4,
    content: "5:{[key:string]:INumOrStr}",
    expireTime: "6:Date",
    uTime: "7:Date",
    cTime: "8:Date"
  }), r.DS.setSingle("G.IActTotalStat", {
    batchId: 0,
    totalCount: 1,
    uTime: "2:Date",
    cTime: "3:Date"
  }), r.DS.setSingle("G.IDecorateUsrWear", {
    uid: 0,
    decorateMap: "1:{[type:number]:{[seatId:number]:number}}",
    uTime: "2:Date",
    cTime: "3:Date"
  }), r.DS.setSingle("G.IFmlLand", {
    uid: 0,
    landMap: "1:{[landId:number]:IOneFmlLand}",
    uTime: "2:Date",
    cTime: "3:Date"
  }), r.DS.setSingle("G.IFmlFlowerShare", {
    uid: 0,
    slotMap: "1:{[slotId:number]:IFmlFlowerShareSlot}",
    tdyTakeCnt: 2,
    lastTakeTime: "3:Date",
    uTime: "4:Date",
    cTime: "5:Date"
  }), r.DS.setSingle("G.IFmlFlowerShareLog", {
    msId: 0,
    uid: 1,
    operUid: 2,
    slotId: 3,
    type: 4,
    shareData: 5,
    itemMap: "6:INumMap",
    cTime: "7:Date"
  }), r.DS.setSingle("G.IFmlShop", {
    fmlId: 0,
    builtSkills: 1,
    uTime: "2:Date",
    cTime: "3:Date"
  }), r.DS.setSingle("G.IFmlFlowerShow", {
    uid: 0,
    unlockedSlot: 1,
    showFlowers: "2:{[slotId:number]:number}",
    uTime: "3:Date",
    cTime: "4:Date",
    fid: 5
  }), r.DS.setSingle("G.IFmlTitle", {
    fid: 0,
    titleId: 1,
    lvl: 2,
    exp: 3,
    upgradeTimeMap: "4:{[lvl:number]: Date}",
    uTime: "5:Date",
    cTime: "6:Date"
  }), r.DS.setSingle("G.IFmlHonor", {
    fid: 0,
    raceRankMap: "1:{[raceLvl:number]: {[rankId: number]: number}}",
    uTime: "2:Date",
    cTime: "3:Date"
  }), r.DS.setSingle("G.IFmlTitleLog", {
    msId: 0,
    fid: 1,
    titleId: 2,
    lvl: 3,
    cTime: "4:Date"
  }), r.DS.setSingle("G.IFmlRaceBatch", {
    batchId: 0,
    status: 1,
    startTime: "2:Date",
    endTime: "3:Date",
    nextRobotRefreshTime: "4:Date",
    uTime: "5:Date",
    cTime: "6:Date"
  }), r.DS.setSingle("G.IFmlRaceRcd", {
    batchId: 0,
    fid: 1,
    fmlName: 2,
    fmlIco: 3,
    groupId: 4,
    raceLvl: 5,
    rank: 6,
    score: 7,
    scoreTime: "8:Date",
    preScore: 9,
    preScoreTime: "10:Date",
    matchRank: 11,
    isInit: 12,
    settleStatus: 13,
    isRobot: 14,
    robotGrade: 15,
    settleTime: "16:Date",
    sendBoxMap: "17:{[score:number]: Date}",
    uTime: "18:Date",
    cTime: "19:Date"
  }), r.DS.setSingle("G.IFmlRaceMatchInfo", {
    batchId: 0,
    groupId: 1,
    raceLvl: 2,
    fidList: 3,
    isSettle: 4,
    uTime: "5:Date",
    cTime: "6:Date"
  }), r.DS.setSingle("G.IFmlRaceUsrRcd", {
    uid: 0,
    batchId: 1,
    fid: 2,
    fTaskNum: 3,
    score: 4,
    scoreTime: "5:Date",
    buyTaskNum: 6,
    takeTaskData: "7:IFmlRaceTakeTask",
    giveUpTime: "8:Date",
    uTime: "9:Date",
    cTime: "10:Date"
  }), r.DS.setSingle("G.IFmlRaceTask", {
    msId: 0,
    gridId: 1,
    batchId: 2,
    fid: 3,
    taskId: 4,
    appearTime: "5:Date",
    param: 6,
    targetCnt: 7,
    finishCnt: 8,
    takeLimitMin: 9,
    score: 10,
    gain: 11,
    uid: 12,
    takeExpireTime: "13:Date",
    isUpgrade: 14,
    upgradeUid: 15,
    uTime: "16:Date",
    cTime: "17:Date"
  }), r.DS.setSingle("G.IFmlRaceTaskLog", {
    msId: 0,
    uid: 1,
    batchId: 2,
    fid: 3,
    type: 4,
    data: "5:IFmlRaceTask",
    cTime: "6:Date"
  }), r.DS.setSingle("G.IFrdRelationExt", {
    uid0: 0,
    uid1: 1,
    followList: 2,
    uTime: "3:Date",
    cTime: "4:Date"
  }), r.DS.setSingle("G.ICultivate", {
    uid: 0,
    flowerId: 1,
    lvl: 2,
    culTime: "3:Date",
    status: 4,
    uTime: "5:Date",
    cTime: "6:Date",
    isRecvShareRwd: 7,
    isReduce: 8,
    reduceByHelpCnt: 9,
    advanceSlotMap: "10:{[slotId:number]:IFlowerAdvanceSlot}"
  }), r.DS.setSingle("G.ICollectRwd", {
    uid: 0,
    type: 1,
    lvl: 2,
    exp: 3,
    recvIds: 4,
    uTime: "5:Date",
    cTime: "6:Date",
    artCreateRwdList: 7
  }), r.DS.setSingle("G.IVase", {
    uid: 0,
    vaseId: 1,
    uTime: "2:Date",
    cTime: "3:Date"
  }), r.DS.setSingle("G.IFlowerRack", {
    uid: 0,
    rackId: 1,
    iid: 2,
    num: 3,
    sellStartTime: "4:Date",
    uTime: "5:Date",
    cTime: "6:Date"
  }), r.DS.setSingle("G.IFlowerArt", {
    uid: 0,
    exp: 1,
    makeList: 2,
    sRecvList: 3,
    uTime: "4:Date",
    cTime: "5:Date"
  }), r.DS.setSingle("G.IOrderFlower", {
    uid: 0,
    orderMap: "1:{[boxId:number]:IFlowerOrder}",
    recvIds: 2,
    recvTime: "3:Date",
    uTime: "4:Date",
    cTime: "5:Date",
    orderSatin: "6:ISatinOrder",
    orderDecorate: "7:ICommonOrder"
  }), r.DS.setSingle("G.IOrderTeam", {
    uid: 0,
    status: 1,
    startTime: "2:Date",
    orderNum: 3,
    flowerId: 4,
    rwd: "5:INumMap",
    remainingNum: 6,
    refreshNotCnt: 7,
    uTime: "8:Date",
    cTime: "9:Date",
    activeTime: "10:Date",
    activeCnt: 11,
    activeFlowerOrderNum: 12,
    rTime: "13:Date",
    npcId: 14,
    storedOrders: "15:IOrderTeamStored[]"
  }), r.DS.setSingle("G.IOrderPalace", {
    uid: 0,
    flowerId: 1,
    num: 2,
    isFinish: 3,
    lTime: "4:Date",
    uTime: "5:Date",
    cTime: "6:Date"
  }), r.DS.setSingle("G.IOrderPalaceRcd", {
    uid: 0,
    msId: 1,
    flowerId: 2,
    num: 3,
    rwd: "4:INumMap",
    cTime: "5:Date"
  }), r.DS.setSingle("G.IOrderCustomer", {
    uid: 0,
    orderMap: "1:{[npcId:number]:ICustomerOrder}",
    nextGenTime: "2:Date",
    uTime: "3:Date",
    cTime: "4:Date",
    createCount: 5
  }), r.DS.setSingle("G.IFrdSteal", {
    uid: 0,
    stealMap: "1:{[frdUid:number]:number}",
    stealDateMap: "2:{[frdUid:number]:Date}",
    rTime: "3:Date",
    uTime: "4:Date",
    cTime: "5:Date",
    hasUnReadRcd: 6,
    stealElvesCnt: 7
  }), r.DS.setSingle("G.IShopGiftbag", {
    uid: 0,
    dRecord: "1:{[id:number]:number}",
    wRecord: "2:{[id:number]:number}",
    mRecord: "3:{[id:number]:number}",
    tRecord: "4:{[id:number]:number}",
    buyTimeRecord: "5:{[id:number]:Date}",
    rTime: "6:Date",
    uTime: "7:Date",
    cTime: "8:Date"
  }), r.DS.setSingle("G.IShopCultivate", {
    uid: 0,
    infoMap: "1:{[id:number]:number[]}",
    lResetTime: "2:Date",
    larTime: "3:Date",
    mrCount: 4,
    lmrTime: "5:Date",
    bRecord: "6:{[id:number]:number}",
    uTime: "7:Date",
    cTime: "8:Date"
  }), r.DS.setSingle("G.IWaterwheel", {
    uid: 0,
    count: 1,
    advList: 2,
    rTime: "3:Date",
    uTime: "4:Date",
    cTime: "5:Date"
  }), r.DS.setSingle("G.IPearlPlace", {
    uid: 0,
    placeId: 1,
    laborUid: 2,
    laborEndTime: "3:Date",
    hireFailCnt: 4,
    eventId: 5,
    everyMakeNum: 6,
    recvCnt: 7,
    surplusRecvNum: 8,
    uTime: "9:Date",
    cTime: "10:Date"
  }), r.DS.setSingle("G.ITaskWeek", {
    uid: 0,
    progress: "1:{[type:number]:number}",
    recordMap: "2:{[type:number]:ITaskRecord}",
    recvMap: "3:{[type:number]:number}",
    uTime: "4:Date",
    cTime: "5:Date"
  }), r.DS.setSingle("G.IBenefitBox", {
    uid: 0,
    drawCnt: 1,
    resetCntTime: "2:Date",
    uTime: "3:Date",
    cTime: "4:Date"
  }), r.DS.setSingle("G.IFreeWater", {
    uid: 0,
    recvIdx: 1,
    rTime: "2:Date",
    uTime: "3:Date",
    cTime: "4:Date"
  }), r.DS.setSingle("G.IVideoDouble", {
    uid: 0,
    videoCnt: 1,
    eTime: "2:Date",
    uTime: "3:Date",
    cTime: "4:Date"
  }), r.DS.setSingle("G.IRoadGrow", {
    uid: 0,
    progress: "1:{[type:number]:number}",
    recordMap: "2:{[type:number]:ITaskRecord}",
    recvMap: "3:{[taskId:number]:number}",
    score: 4,
    gradeRecord: 5,
    uTime: "6:Date",
    cTime: "7:Date"
  }), r.DS.setSingle("G.IDraw", {
    uid: 0,
    luckyValue: 1,
    drawCnt: 2,
    uTime: "3:Date",
    cTime: "4:Date",
    round: 5,
    lastBdStar: 6,
    bdDrawCnt: 7
  }), r.DS.setSingle("G.IShopFmlUsr", {
    uid: 0,
    unlockedSlots: 1,
    shopItems: "2:{[slotId:number]:IFmlShopItem}",
    freeRefreshCount: 3,
    paidRefreshCount: 4,
    lastRefreshTime: "5:Date",
    uTime: "6:Date",
    cTime: "7:Date",
    fmlId: 8
  }), r.DS.setSingle("G.IMonthFlower", {
    uid: 0,
    flowerId: 1,
    buyCount: 2,
    uTime: "3:Date",
    cTime: "4:Date"
  }), r.DS.setSingle("G.IStatistics", {
    uid: 0,
    dayId: 1,
    gld: 2,
    exp: 3,
    dmd: 4,
    speedUpCard: 5,
    flowerShopCoin: 6,
    flowerHarvestNum: 7,
    flowerArtSellNum: 8,
    orderFlowerFinishNum: 9,
    orderPalaceFinishNum: 10,
    orderCustomerFinishNum: 11,
    uTime: "12:Date",
    cTime: "13:Date",
    orderSatinFinishNum: 14,
    satin: 15,
    orderDecorateFinishNum: 16,
    wood: 17
  }), r.DS.setSingle("G.IShopFmlRace", {
    uid: 0,
    batchId: 1,
    buyRecord: "2:{[raceLvl:number]:number[]}",
    uTime: "3:Date",
    cTime: "4:Date"
  }), r.DS.setSingle("G.IRchgSum", {
    uid: 0,
    rchgValue: 1,
    recvIds: 2,
    uTime: "3:Date",
    cTime: "4:Date"
  }), r.DS.setSingle("G.ICallFriend", {
    uid: 0,
    cpFrdMap: "1:{[uid:number]:ICpCallFrds}",
    recvRcd: 2,
    code: 3,
    cpFrdInfoList: "4:ICpCallFrds[]",
    uTime: "5:Date",
    cTime: "6:Date"
  }), r.DS.setSingle("G.IFashionUnit", {
    uid: 0,
    tempId: 1,
    isRead: 2,
    uTime: "3:Date",
    cTime: "4:Date"
  }), r.DS.setSingle("G.IStoryMain", {
    uid: 0,
    chapter: 1,
    sectionIdx: 2,
    uTime: "3:Date",
    cTime: "4:Date"
  }), r.DS.setSingle("G.IRandomEvent", {
    uid: 0,
    eventMap: "1:{[eventId:number]:IRandomEventInfo}",
    lraTime: "2:Date",
    uTime: "3:Date",
    cTime: "4:Date"
  }), r.DS.setSingle("G.IFlowerPass", {
    uid: 0,
    bid: 1,
    lvl: 2,
    exp: 3,
    type: 4,
    buyLvl: 5,
    rwdMap: "6:{[key:string]:number[]}",
    isSend: 7,
    uTime: "8:Date",
    cTime: "9:Date"
  }), r.DS.setSingle("G.IFlowerPassTask", {
    uid: 0,
    bid: 1,
    progress_challenge: "2:{[type:number]:number}",
    recordMap_challenge: "3:{[type:number]:ITaskRecord}",
    recvMap_challenge: "4:{[taskId:number]:number}",
    dailyTaskIds: 5,
    progress_daily: "6:{[type:number]:number}",
    recordMap_daily: "7:{[type:number]:ITaskRecord}",
    recvMap_daily: "8:{[taskId:number]:number}",
    dailyRefreshTime: "9:Date",
    uTime: "10:Date",
    cTime: "11:Date"
  }), r.DS.setSingle("G.IFlowerElvesBook", {
    uid: 0,
    bookId: 1,
    lvl: 2,
    uTime: "3:Date",
    cTime: "4:Date"
  }), r.DS.setSingle("G.IFlowerElvesBookDraw", {
    uid: 0,
    periodId: 1,
    drawMap: "2:{[gridPos:number]: number}",
    drawCnt: 3,
    totDrawCnt: 4,
    uTime: "5:Date",
    cTime: "6:Date"
  }), r.DS.setSingle("G.IFlowerElvesPlace", {
    uid: 0,
    placeId: 1,
    elvesId: 2,
    elvesNum: 3,
    dispEndTime: "4:Date",
    uTime: "5:Date",
    cTime: "6:Date",
    gainMulti: 7
  }), r.DS.setSingle("G.IFlowerElvesPass", {
    uid: 0,
    bid: 1,
    lvl: 2,
    exp: 3,
    type: 4,
    buyLvl: 5,
    rwdMap: "6:{[key:string]:number[]}",
    isSend: 7,
    uTime: "8:Date",
    cTime: "9:Date"
  }), r.DS.setSingle("G.IFlowerElvesPassTask", {
    uid: 0,
    bid: 1,
    progress_challenge: "2:{[type:number]:number}",
    recordMap_challenge: "3:{[type:number]:ITaskRecord}",
    recvMap_challenge: "4:{[taskId:number]:number}",
    dailyTaskIds: 5,
    progress_daily: "6:{[type:number]:number}",
    recordMap_daily: "7:{[type:number]:ITaskRecord}",
    recvMap_daily: "8:{[taskId:number]:number}",
    dailyRefreshTime: "9:Date",
    uTime: "10:Date",
    cTime: "11:Date"
  }), r.DS.setSingle("G.IShopFlowerElves", {
    uid: 0,
    buyRecord: "1:{[id:number]:number}",
    rTime: "2:Date",
    uTime: "3:Date",
    cTime: "4:Date"
  }), r.DS.setSingle("G.IFlowerGift", {
    uid: 0,
    giftRcd: "1:{[giftId:number]:number[]}",
    gradeRcd: "2:{[pageId:number]:number[]}",
    rTime: "3:Date",
    uTime: "4:Date",
    cTime: "5:Date",
    gradeChgRcd: "6:{[pageId:number]:number[]}"
  }), r.DS.setSingle("G.ILvlGift", {
    uid: 0,
    activeMap: "1:{[giftId:number]:Date}",
    giftRcd: "2:{[giftId:number]:number[]}",
    rTime: "3:Date",
    uTime: "4:Date",
    cTime: "5:Date"
  }), r.DS.setSingle("G.IChannelRwd", {
    uid: 0,
    fstSidebarRwd: 1,
    fstDesktopRwd: 2,
    dailyDesktopRwd: 3,
    loginDays: 4,
    loginRcd: 5,
    rTime: "6:Date",
    uTime: "7:Date",
    cTime: "8:Date"
  }), r.DS.setSingle("G.ITimeItem", {
    msId: 0,
    uid: 1,
    iid: 2,
    expireTime: "3:Date",
    param: "4:{[key:string]:INumOrStr}",
    uTime: "5:Date",
    cTime: "6:Date"
  }), r.DS.setSingle("G.IActElim", {
    uid: 0,
    batchId: 1,
    map: "2:{[type:number]: IActElimMap}",
    score: 3,
    uTime: "4:Date",
    cTime: "5:Date"
  }), r.DS.setSingle("G.ISignType", {
    uid: 0,
    type: 1,
    lTime: "2:Date",
    signId: 3,
    status: 4,
    uTime: "5:Date",
    cTime: "6:Date"
  }), r.DS.setSingle("G.ICard", {
    uid: 0,
    cardId: 1,
    lvl: 2,
    endTime: 3,
    expire: 4,
    uTime: "5:Date",
    cTime: "6:Date"
  }), r.DS.setSingle("G.IGameClub", {
    uid: 0,
    type: 1,
    taskRcd: "2:{[bizType:number]:IGameClubTaskDone}",
    rTime: "3:Date",
    uTime: "4:Date",
    cTime: "5:Date"
  }), r.DS.setSingle("G.IActGame2048", {
    uid: 0,
    batchId: 1,
    map: "2:{[type:number]: IActGame2048Map}",
    singleScore: 3,
    totScore: 4,
    uTime: "5:Date",
    cTime: "6:Date"
  }), r.DS.setSingle("G.IActDailyGift", {
    uid: 0,
    batchId: 1,
    tdyAppearRcd: "2:[giftId:number, appearMs:number][]",
    tdyBuyRcd: "3:{[giftId:number]:number[]}",
    ydyRetainRcd: 4,
    ydyBuyRcd: "5:{[giftId:number]:number[]}",
    refreshMs: 6,
    uTime: "7:Date",
    cTime: "8:Date"
  }), r.DS.setSingle("G.IDecorateUsr", {
    uid: 0,
    prosperity: 1,
    lvl: 2,
    rcvLvlList: 3,
    triggerRcd: "4:{[buffId:number]: IDecorateTriggerData}",
    buildLvl: 5,
    rcvBuildLvlList: 6,
    readLvlList: 7,
    uTime: "8:Date",
    cTime: "9:Date"
  }), r.DS.setSingle("G.IDecorate", {
    uid: 0,
    tempId: 1,
    lvl: 2,
    makeTime: "3:Date",
    status: 4,
    isReduce: 5,
    uTime: "6:Date",
    cTime: "7:Date"
  }), r.DS.setSingle("G.IDecorateSuit", {
    uid: 0,
    tempId: 1,
    actCount: 2,
    lvl: 3,
    triggerRcd: "4:{[buffId:number]: IDecorateTriggerData}",
    uTime: "5:Date",
    cTime: "6:Date"
  }), r.DS.setSingle("G.ITtMoneyTask", {
    uid: 0,
    progress_growth: "1:{[type:number]:number}",
    recordMap_growth: "2:{[type:number]:ITaskRecord}",
    recvMap_growth: "3:{[taskId:number]:number}",
    progress_daily: "4:{[type:number]:number}",
    recordMap_daily: "5:{[type:number]:ITaskRecord}",
    recvMap_daily: "6:{[taskId:number]:number}",
    dlyrTime: "7:Date",
    uTime: "8:Date",
    cTime: "9:Date"
  }), r.DS.setSingle("G.IGameCfg", {
    id: 0,
    type: 1,
    content: "2:IGameCfgContent",
    uTime: "3:Date",
    cTime: "4:Date"
  }), r.DS.setSingle("G.IUsrStats", {
    uid: 0,
    gsIdx: 1,
    cultivateNum: 2,
    artTypeNum: 3,
    charm: 4,
    fashionUnitNum: 5,
    fashionCharm: 6,
    prosperity: 7,
    uTime: "8:Date",
    cTime: "9:Date",
    cultivateDate: "10:Date",
    artTypeDate: "11:Date",
    charmDate: "12:Date",
    fashionCharmDate: "13:Date",
    prosperityDate: "14:Date"
  }), r.DS.setSingle("G.IUsrRankRwd", {
    uid: 0,
    rankType: 1,
    batchId: 2,
    grpId: 3,
    gsIdx: 4,
    rank: 5,
    isSend: 6,
    uTime: "7:Date",
    cTime: "8:Date"
  }), r.DS.setSingle("G.IRankRwdLog", {
    grpId: 0,
    rankType: 1,
    batchId: 2,
    gsIdxList: 3,
    cTime: "4:Date"
  }), r.DS.setSingle("G.IActBigRwdLog", {
    msId: 0,
    uid: 1,
    batchId: 2,
    usrName: 3,
    uTime: "4:Date",
    cTime: "5:Date"
  }), r.DS.setSingle("G.IActDailyRecord", {
    batchId: 0,
    date: 1,
    bigNum: 2,
    bigRwdMap: "3:{[uid:number]:Date}",
    uTime: "4:Date",
    cTime: "5:Date",
    rwdDist: 6
  }), r.DS.setSingle("G.ICpCallFrds", {
    uid: 0,
    accId: 1,
    iUid: 2,
    iAccId: 3,
    name: 4,
    lvl: 5,
    cny: 6,
    cultivateNum: 7,
    vip: 8,
    ico: 9,
    thirdIco: 10,
    icoFrm: 11,
    way: 12,
    uTime: "13:Date",
    cTime: "14:Date"
  }), r.DS.setSingle("G.IUsrFlowerMarket", {
    uid: 0,
    shelves: "1:{[shelfId:number]:IMarketShelf}",
    pendingIncome: 2,
    histIncome: 3,
    tdyFrPutCnt: 4,
    tdyBuyPutCnt: 5,
    tdyCostPutCnt: 6,
    lastPutTime: "7:Date",
    rTime: "8:Date",
    uTime: "9:Date",
    cTime: "10:Date"
  }), r.DS.setSingle("G.IMarketTradeRcd", {
    msId: 0,
    uid: 1,
    buyerUid: 2,
    shelfId: 3,
    flowerMap: "4:{[flowerId:number]:{count:number,price:number}}",
    totalPrice: 5,
    tradeTime: "6:Date",
    uTime: "7:Date",
    cTime: "8:Date"
  }), r.DS.setSingle("G.IPearl", {
    uid: 0,
    protectState: 1,
    protectNum: 2,
    ownerUid: 3,
    laborEndTime: "4:Date",
    enemyMap: "5:{[uid:number]:Date}",
    recvDailyDate: "6:Date",
    hireState: 7,
    smallDrawCnt: 8,
    uTime: "9:Date",
    cTime: "10:Date"
  }), r.DS.setSingle("G.IPearlHireLog", {
    uid: 0,
    msId: 1,
    dstUid: 2,
    operState: 3,
    placeId: 4,
    eventId: 5,
    everyMakeNum: 6,
    uTime: "7:Date",
    cTime: "8:Date"
  }), r.DS.setSingle("G.IUsrLand", {
    uid: 0,
    landMap: "1:{[landId:number]:ILand}",
    uTime: "2:Date",
    cTime: "3:Date"
  }), r.DS.setSingle("G.IFrdStealRcd", {
    msId: 0,
    uid: 1,
    frdUid: 2,
    stealMap: "3:{[flowerId:number]:number}",
    uTime: "4:Date",
    cTime: "5:Date"
  }), r.DS.setSingle("G.ILand", {
    flowerId: 0,
    state: 1,
    lvl: 2,
    harvestCnt: 3,
    stealUids: 4,
    nextTime: "5:Date",
    elvesId: 6,
    plantTime: "7:Date",
    elvesStealUids: 8,
    skills: 9
  }), r.DS.setSingle("G.IShelf", {
    flowerId: 0,
    sellTime: "1:Date"
  }), r.DS.setSingle("G.IUsrLandTot", {
    usrLand: "0:IUsrLand",
    chgLandMap: "1:{[landId:number]:ILand}",
    harvestMap: "2:{[landId:number]:INumMap}"
  }), r.DS.setSingle("G.ICultivateTot", {
    cultivateMap: "0:{[flowerId:number]:ICultivate}",
    helpLogList: "1:ICultivateHelpLog[]"
  }), r.DS.setSingle("G.IVaseTot", {
    vaseMap: "0:{[vaseId:number]:IVase}"
  }), r.DS.setSingle("G.ICollectRwdTot", {
    rwdMap: "0:{[rwdId:number]:ICollectRwd}"
  }), r.DS.setSingle("G.IFlowerRackTot", {
    flowerRackMap: "0:{[rackId:number]:IFlowerRack}"
  }), r.DS.setSingle("G.IFlowerArtTot", {
    flowerArt: "0:IFlowerArt"
  }), r.DS.setSingle("G.IFlowerOrder", {
    npcId: 0,
    dialogId: 1,
    flowers: 2,
    isVideo: 3,
    cdTime: "4:Date",
    cTime: "5:Date",
    placeIdx: 6,
    videoRwd: "7:INumMap"
  }), r.DS.setSingle("G.IOrderFlowerTot", {
    orderFlower: "0:IOrderFlower"
  }), r.DS.setSingle("G.IOrderTeamTot", {
    orderTeam: "0:IOrderTeam"
  }), r.DS.setSingle("G.IOrderPalaceTot", {
    orderPalace: "0:IOrderPalace",
    rcdList: "1:IOrderPalaceRcd[]"
  }), r.DS.setSingle("G.ICustomerOrder", {
    dialogId: 0,
    artId: 1,
    num: 2,
    pathId: 3
  }), r.DS.setSingle("G.IOrderCustomerTot", {
    orderCustomer: "0:IOrderCustomer"
  }), r.DS.setSingle("G.IFrdStealTot", {
    frdSteal: "0:IFrdSteal",
    frdUsrLand: "1:IUsrLand",
    frdChgLandMap: "2:{[landId:number]:ILand}",
    frdStealRcdList: "3:IFrdStealRcd[]",
    stealStateMap: "4:{[uid:number]:number}"
  }), r.DS.setSingle("G.IItemAddChg", {
    way: 0,
    itemAddRcdList: "1:IItemAddRcd[]"
  }), r.DS.setSingle("G.IItemAddRcd", {
    itemMap: "0:INumMap",
    param: 1
  }), r.DS.setSingle("G.IFrdExtTot", {
    frdExt: "0:IFrdRelationExt[]",
    frdOtherInfoMap: "1:{[uid:number]:IFrdOtherInfo}",
    searchUids: 2
  }), r.DS.setSingle("G.IShopItem", {
    shopId: 0,
    shopTmp: 1,
    gain: "2:mo.ITEM.IItemInfo",
    consume: "3:mo.ITEM.IItemInfo",
    hasBuy: 4,
    buyLimit: 5,
    limitType: 6,
    status: 7,
    step: 8,
    ext: 9
  }), r.DS.setSingle("G.IPearlTot", {
    placeMap: "0:{[placeId:number]:IPearlPlace}",
    pearl: "1:IPearl",
    drawList: 2,
    mHireLogList: "3:IPearlHireLog[]",
    dHireLogList: "4:IPearlHireLog[]",
    otherHireMap: "5:{[uid:number]:Date}",
    recommendList: 6
  }), r.DS.setSingle("G.ITaskItem", {
    taskId: 0,
    targetCnt: 1,
    finishCnt: 2,
    rwd: 3,
    status: 4
  }), r.DS.setSingle("G.IBenefitBoxTot", {
    benefitBox: "0:IBenefitBox"
  }), r.DS.setSingle("G.IDrawTot", {
    draw: "0:IDraw"
  }), r.DS.setSingle("G.IFmlShopItem", {
    id: 0,
    items: 1,
    moneyId: 2,
    originalPrice: 3,
    discount: 4,
    buyNum: 5,
    limit: 6
  }), r.DS.setSingle("G.IOneFmlLand", {
    lvl: 0,
    flwId: 1,
    startTime: "2:Date",
    matureFlwCnt: 3,
    harvestedFlwCnt: 4,
    lastCalcTime: "5:Date"
  }), r.DS.setSingle("G.IFmlFlowerShareSlot", {
    flowerId: 0,
    shareNum: 1,
    takeNum: 2,
    shareStartTime: "3:Date"
  }), r.DS.setSingle("G.IStatisticsTot", {
    statisticsMap: "0:{[dayId:number]:IStatistics}"
  }), r.DS.setSingle("G.IActFlowerBattleExt", {
    flowerArtId: 0,
    isAnonymous: "1:0|1",
    curGiftId: 2,
    lastGiftRcdReadTime: "3:Date"
  }), r.DS.setSingle("G.IGameCfgContent", {
    isOpen: 0,
    crossGrp: "1:INumOrStr[][]",
    weightMap: "2:{[id:number]:number}",
    isNotice: 3,
    gainMulti: 4,
    shopCfg: "5:{[key:string]:INumOrStr[]}",
    taskParmMap: "6:{[id:number]:number[][]}",
    endTime: 7,
    version: 8,
    raceTime: 9,
    autoReportCfg: "10:IAutoReportCfg",
    gsIdxList: 11,
    ttFansData: "12:ITtFansData",
    landBatchInterval: 13
  }), r.DS.setSingle("G.IFmlRaceTakeTask", {
    taskMsId: 0,
    taskId: 1,
    targetCnt: 2,
    finishCnt: 3,
    param: 4,
    expireTime: "5:Date",
    taskRecord: "6:ITaskRecord"
  }), r.DS.setSingle("G.ICallFriendTot", {
    callFriend: "0:ICallFriend",
    inviterUid: 1
  }), r.DS.setSingle("G.IFlowerMarketTot", {
    tradeNotfiy: 0,
    usrFlowerMarket: "1:IUsrFlowerMarket",
    frdFlowerMarketList: "2:IUsrFlowerMarket[]",
    marketTradeRcdList: "3:IMarketTradeRcd[]"
  }), r.DS.setSingle("G.IMarketShelf", {
    flower: "0:IMarketFlowerItem",
    password: 1,
    putTime: "2:Date"
  }), r.DS.setSingle("G.IMarketFlowerItem", {
    flowerId: 0,
    count: 1,
    price: 2
  }), r.DS.setSingle("G.IFashionTot", {
    fashionMap: "0:{[fashionId: number]: IFashion}",
    fashionUnitMap: "1:{[tempId: number]: IFashionUnit}",
    fashionSkillMap: "2:{[skillId: number]: IFashionTriggerData}"
  }), r.DS.setSingle("G.IFashionTriggerData", {
    count: 0,
    ltTime: "1:Date",
    addNum: 2,
    ext: 3
  }), r.DS.setSingle("G.IAttrAddData", {
    keyName: 0
  }), r.DS.setSingle("G.IAttrData", {
    con: 0,
    pre: 1
  }), r.DS.setSingle("G.IRandomEventTot", {
    randomEvent: "0:IRandomEvent"
  }), r.DS.setSingle("G.IRandomEventInfo", {
    eventId: 0,
    posIdx: 1,
    dialogId: 2
  }), r.DS.setSingle("G.IUsrStatsTot", {
    data: "0:IUsrStats"
  }), r.DS.setSingle("G.IActDrawExt", {
    luckyValue: 0,
    drawCnt: 1,
    bigCnt: 2,
    drawIds: 3,
    round: 4,
    boxIds: 5,
    drawMap: "6:{[id: number]: number}"
  }), r.DS.setSingle("G.IFlowerPassTot", {
    map: "0:{[bid: number]: IFlowerPass}",
    taskMap: "1:{[bid:number]:IFlowerPassTask}"
  }), r.DS.setSingle("G.IFlowerPassRewardsData", {
    id: 0,
    time: 1,
    lvl: 2,
    freeReward: 3,
    payReward: 4,
    addPayReward: 5
  }), r.DS.setSingle("G.IFlowerPassTaskData", {
    id: 0,
    taskType: 1,
    type: 2,
    param: 3,
    value: 4,
    rewardExp: 5
  }), r.DS.setSingle("G.IFlowerPassActData", {
    bid: 0,
    rewardMap: "1:{[lvl: number]: IFlowerPassRewardsData}"
  }), r.DS.setSingle("G.IFlowerElvesTot", {
    bookMap: "0:{[bookId:number]:IFlowerElvesBook}",
    bookDrawMap: "1:{[periodId:number]:IFlowerElvesBookDraw}",
    placeMap: "2:{[placeId:number]:IFlowerElvesPlace}",
    passMap: "3:{[bid:number]:IFlowerElvesPass}",
    passTaskMap: "4:{[bid:number]:IFlowerElvesPassTask}",
    flowerElvesAid: "5:IFlowerElvesAid",
    shopFlowerElves: "6:IShopFlowerElves"
  }), r.DS.setSingle("G.IFrdHomeTot", {
    frdUsrLand: "0:IUsrLand",
    frdElvesAid: "1:IFlowerElvesAid",
    frdDecorateUsrWear: "2:IDecorateUsrWear"
  }), r.DS.setSingle("G.IActCyclicNoteExt", {
    taskList: 0,
    finishCnt: 1,
    lrTime: "2:Date"
  }), r.DS.setSingle("G.IActCyclicStoryExt", {
    orderInfo: "0:{[orderIdx:number]:IActCyclicStoryOrderInfo}",
    finishCnt: 1,
    lrTime: "2:Date",
    expOrderNum: 3
  }), r.DS.setSingle("G.IActCyclicStoryOrderInfo", {
    orderId: 0,
    flowerId: 1,
    orderTime: 2,
    validTime: 3
  }), r.DS.setSingle("G.IFrdOtherInfo", {
    isSteal: 0,
    isAid: 1,
    isZoo: 2
  }), r.DS.setSingle("G.ISatinOrder", {
    flowers: 0,
    npcId: 1,
    dialogId: 2,
    finishCnt: 3,
    isVideo: 4,
    videoRwd: "5:INumMap",
    cdTime: "6:Date",
    cTime: "7:Date"
  }), r.DS.setSingle("G.ITimeItemTot", {
    timeItemMap: "0:{[msId: number]: ITimeItem}",
    isNew: 1
  }), r.DS.setSingle("G.IFmlTotalRecMap", {
    noFullFmlList: "0:IFml[][]",
    newFmlList: "1:IFml[][]",
    fullFmlList: "2:IFml[][]"
  }), r.DS.setSingle("G.IBlockBaseServer", {
    id: 0,
    propId: 1
  }), r.DS.setSingle("G.IActElimTot", {
    map: "0:{[batchId: number]: IActElim}",
    ext: "1:IActElimExt"
  }), r.DS.setSingle("G.IActElimExt", {
    awardList: 0,
    isTaskDone: 1,
    idx: 2
  }), r.DS.setSingle("G.IActElimMap", {
    cell: "0:IBlockBaseServer[][]",
    score: 1,
    use1: 2,
    use2: 3,
    taskInfo: "4:IActElimTaskMap",
    seed: 5,
    lastTaskEndInfo: "6:IActElimTaskMap"
  }), r.DS.setSingle("G.IActElimTaskMap", {
    pa: 0,
    maxPa: 1,
    taskId: 2,
    taskMap: "3:{[colorId: number]: number[]}",
    taskNum: 4,
    isSpecial: 5,
    isSpecialFail: 6,
    colorId: 7,
    isTaskDone: 8,
    idx: 9
  }), r.DS.setSingle("G.IBestieTot", {
    bestie: "0:IBestie",
    bestieList: "1:IBestieRelation[]",
    applyList: "2:IBestieApply[]",
    delBestieUids: 3
  }), r.DS.setSingle("G.IActQixiExt", {
    luckyValue: 0,
    drawCnt: 1
  }), r.DS.setSingle("G.ISignTypeTot", {
    signTypeMap: "0:{[type: number]: ISignType}"
  }), r.DS.setSingle("G.IOrderTeamStored", {
    npcId: 0,
    expireTime: "1:Date"
  }), r.DS.setSingle("G.IExtActRcdElim", {
    isSendInitVit: 0
  }), r.DS.setSingle("G.IGameClubTaskDone", {
    finish: 0,
    receive: 1,
    time: 2,
    finishTime: "3:Date"
  }), r.DS.setSingle("G.IGameClubTot", {
    gameClubMap: "0:{[type:number]:IGameClub}"
  }), r.DS.setSingle("G.IActGame2048Tot", {
    map: "0:{[batchId: number]: IActGame2048}",
    ext: "1:IActGame2048Ext"
  }), r.DS.setSingle("G.IActGame2048Ext", {
    awardList: 0
  }), r.DS.setSingle("G.IActGame2048Map", {
    cell: 0,
    score: 1,
    firstMergeList: 2,
    awardList: 3,
    seed: 4
  }), r.DS.setSingle("G.IExtActRcdGame", {
    isSendInitVit: 0
  }), r.DS.setSingle("G.IFlowerAdvanceSlot", {
    slotId: 0,
    skillId: 1,
    pendingSkillId: 2,
    bdCnt: 3,
    bdSkillIds: 4
  }), r.DS.setSingle("G.IActDailyGiftCfg", {
    buyCd: 0,
    refreshCd: 1,
    giftCfg: "2:IActGiftCfg[]"
  }), r.DS.setSingle("G.IActDailyGiftTot", {
    map: "0:{[batchId: number]: IActDailyGift}"
  }), r.DS.setSingle("G.IExtActRcdCardCollect", {
    roundId: 0,
    cardSetRcd: "1:{[roundId: number]: {[cardSetId: number]: number[]}}",
    albumRcd: "2:{[roundId: number]: number[]}",
    boxesRcd: "3:{score:number, boxes:number[]}",
    refreshMs: 4,
    protectMap: "5:{[star:number]:number}",
    randonRcd: "6:{[setId: number]: {[starId: number]: number}}",
    collectRcd: "7:{[idx: number]: number[]}",
    luckyMap: "8:INumMap",
    luckyMapRcd: "9:{[roundId: number]: INumMap}",
    luckyCardRcd: "10:{[starId: number]: number[]}"
  }), r.DS.setSingle("G.IActCardCollectTot", {
    showData: "0:IActCardCollectShowData"
  }), r.DS.setSingle("G.IActCardCollectShowData", {
    packOpen: "0:IActCardCollectPackOpen[]",
    cardSetReach: "1:{[cardSetId: number]: number[][]}",
    luckyCardMap: "2:{[star: number]: number[]}"
  }), r.DS.setSingle("G.IActCardCollectPackOpen", {
    packId: 0,
    cardList: 1
  }), r.DS.setSingle("G.IAutoReportCfg", {
    rchgNum: 0,
    itemList: 1,
    itemNum: 2,
    chatNum: 3
  }), r.DS.setSingle("G.IPriReportInfo", {
    uidList: 0,
    lastMs: 1,
    isReport: 2
  }), r.DS.setSingle("G.ITtFansData", {
    items: 0,
    fansList: 1,
    openIndexList: 2,
    termId: 3,
    timeList: 4
  }), r.DS.setSingle("G.ICommonOrder", {
    flowers: 0,
    npcId: 1,
    dialogId: 2,
    finishCnt: 3,
    isVideo: 4,
    videoRwd: "5:INumMap",
    cdTime: "6:Date",
    cTime: "7:Date"
  }), r.DS.setSingle("G.IActExt", {
    awardList: 0
  }), r.DS.setSingle("G.IDecorateTot", {
    decorateUsr: "0:IDecorateUsr",
    decorateUsrWear: "1:IDecorateUsrWear",
    decorateMap: "2:{[tempId: number]: IDecorate}",
    decorateSuitMap: "3:{[tempId: number]: IDecorateSuit}"
  }), r.DS.setSingle("G.IDecorateTriggerData", {
    count: 0,
    ltTime: "1:Date",
    addNum: 2,
    ext: 3
  }), r.DS.setSingle("G.IBuffTot", {
    buffMap: "0:{[buffId: number]: IBuffTriggerData}",
    triggerbuffList: "1:IBuffTriggerData[]"
  }), r.DS.setSingle("G.IBuffTriggerData", {
    buffId: 0,
    count: 1,
    ltTime: "2:Date",
    addNum: 3,
    ext: 4
  }), r.DS.setSingle("G.ITtMoneyTaskTot", {
    data: "0:ITtMoneyTask",
    orderInfo: "1:IPlatGoldOrder"
  }), r.DS.setSingle("G.GS.actIface.IArg_getStat", {
    batchId: 0
  }), r.DS.setSingle("G.GS.actIface.IArg_refreshDailyGift", {
    batchId: 0
  }), r.DS.setSingle("G.GS.actIface.IArg_getOneOrderAward", {
    batchId: 0,
    id: 1,
    lvl: 2
  }), r.DS.setSingle("G.GS.actIface.IArg_enter", {
    batchId: 0
  }), r.DS.setSingle("G.GS.actAutumnIface.IArg_enter", {
    batchId: 0
  }), r.DS.setSingle("G.GS.actAutumnIface.IArg_draw", {
    batchId: 0
  }), r.DS.setSingle("G.GS.actAutumnIface.IArg_recv", {
    batchId: 0,
    idx: 1
  }), r.DS.setSingle("G.GS.actCardCollectIface.IArg_refreshTaskData", {
    batchId: 0
  }), r.DS.setSingle("G.GS.actCardCollectIface.IArg_openCardPack", {
    cardPackId: 0,
    num: 1
  }), r.DS.setSingle("G.GS.actCardCollectIface.IArg_recvCardAlbumReward", {
    batchId: 0
  }), r.DS.setSingle("G.GS.actCardCollectIface.IArg_nextRound", {
    batchId: 0
  }), r.DS.setSingle("G.GS.actCardCollectIface.IArg_deckShopExchange", {
    batchId: 0,
    costStar: 1
  }), r.DS.setSingle("G.GS.actCardCollectIface.IArg_recvTaskReward", {
    batchId: 0,
    taskIdx: 1,
    taskId: 2
  }), r.DS.setSingle("G.GS.actCardCollectIface.IArg_recvBoxReward", {
    batchId: 0,
    boxId: 1
  }), r.DS.setSingle("G.GS.actCardCollectIface.IArg_recvCollectReward", {
    batchId: 0,
    idx: 1
  }), r.DS.setSingle("G.GS.actCardCollectIface.IArg_useSelectedCard", {
    cardId: 0
  }), r.DS.setSingle("G.GS.actCardCollectIface.IArg_checkLuckyCardSend", {
    batchId: 0
  }), r.DS.setSingle("G.GS.actCyclicNoteIface.IArg_enter", {
    batchId: 0
  }), r.DS.setSingle("G.GS.actCyclicNoteIface.IArg_giftBuy", {
    batchId: 0,
    giftId: 1,
    count: 2
  }), r.DS.setSingle("G.GS.actCyclicNoteIface.IArg_recv", {
    batchId: 0,
    idx: 1
  }), r.DS.setSingle("G.GS.actCyclicNoteIface.IArg_resetGiftCd", {
    batchId: 0,
    giftId: 1
  }), r.DS.setSingle("G.GS.actCyclicNoteIface.IArg_reRandomTask", {
    batchId: 0,
    taskId: 1
  }), r.DS.setSingle("G.GS.actCyclicNoteIface.IArg_recvTaskRwd", {
    batchId: 0,
    taskId: 1
  }), r.DS.setSingle("G.GS.actCyclicNoteIface.IArg_directRecvTaskRwd", {
    batchId: 0,
    taskId: 1
  }), r.DS.setSingle("G.GS.actCyclicNoteIface.IArg_unlockTaskSlot", {
    batchId: 0,
    slotId: 1
  }), r.DS.setSingle("G.GS.actCyclicStoryIface.IArg_enter", {
    batchId: 0
  }), r.DS.setSingle("G.GS.actCyclicStoryIface.IArg_giftBuy", {
    batchId: 0,
    giftId: 1,
    count: 2
  }), r.DS.setSingle("G.GS.actCyclicStoryIface.IArg_recv", {
    batchId: 0,
    idx: 1
  }), r.DS.setSingle("G.GS.actCyclicStoryIface.IArg_resetGiftCd", {
    batchId: 0,
    giftId: 1
  }), r.DS.setSingle("G.GS.actCyclicStoryIface.IArg_reRandomOrder", {
    batchId: 0,
    orderIdx: 1
  }), r.DS.setSingle("G.GS.actCyclicStoryIface.IArg_recvOrderRwd", {
    batchId: 0,
    orderIdx: 1
  }), r.DS.setSingle("G.GS.actCyclicStoryIface.IArg_removeOrderCd", {
    batchId: 0,
    orderIdx: 1
  }), r.DS.setSingle("G.GS.actCyclicVaseIface.IArg_enter", {
    batchId: 0
  }), r.DS.setSingle("G.GS.actCyclicVaseIface.IArg_giftBuy", {
    batchId: 0,
    giftId: 1,
    count: 2
  }), r.DS.setSingle("G.GS.actCyclicVaseIface.IArg_recv", {
    batchId: 0,
    idx: 1
  }), r.DS.setSingle("G.GS.actCyclicVaseIface.IArg_resetGiftCd", {
    batchId: 0,
    giftId: 1
  }), r.DS.setSingle("G.GS.actDrawIface.IArg_draw", {
    batchId: 0,
    count: 1
  }), r.DS.setSingle("G.GS.actDrawDragonIface.IArg_enter", {
    batchId: 0
  }), r.DS.setSingle("G.GS.actDrawDragonIface.IArg_draw", {
    batchId: 0,
    count: "1:1 | 10"
  }), r.DS.setSingle("G.GS.actDrawDragonIface.IArg_giftBuy", {
    batchId: 0,
    giftId: 1,
    count: 2
  }), r.DS.setSingle("G.GS.actDrawDragonIface.IArg_recv", {
    batchId: 0,
    idx: 1
  }), r.DS.setSingle("G.GS.actDrawGiftIface.IArg_giftBuy", {
    batchId: 0,
    giftId: 1,
    count: 2
  }), r.DS.setSingle("G.GS.actElimIface.IArg_enter", {
    batchId: 0
  }), r.DS.setSingle("G.GS.actElimIface.IArg_move", {
    batchId: 0,
    model: 1,
    rowBefore: 2,
    colBefore: 3,
    rowAfter: 4,
    colAfter: 5
  }), r.DS.setSingle("G.GS.actElimIface.IArg_useItem1", {
    batchId: 0,
    model: 1
  }), r.DS.setSingle("G.GS.actElimIface.IArg_useItem2", {
    batchId: 0,
    model: 1,
    row: 2,
    col: 3
  }), r.DS.setSingle("G.GS.actElimIface.IArg_giftBuy", {
    batchId: 0,
    giftId: 1,
    count: 2
  }), r.DS.setSingle("G.GS.actElimIface.IArg_refreshMap", {
    batchId: 0,
    model: 1
  }), r.DS.setSingle("G.GS.actElimIface.IArg_recv", {
    batchId: 0,
    idx: 1
  }), r.DS.setSingle("G.GS.actElimIface.IArg_openBox", {
    batchId: 0,
    num: 1
  }), r.DS.setSingle("G.GS.actFlowerBattleIface.IArg_enter", {
    batchId: 0,
    isRefresh: 1,
    isCrossDay: 2
  }), r.DS.setSingle("G.GS.actFlowerBattleIface.IArg_chooseFlowerArt", {
    batchId: 0,
    flowerArtId: 1
  }), r.DS.setSingle("G.GS.actFlowerBattleIface.IArg_like", {
    batchId: 0,
    count: 1
  }), r.DS.setSingle("G.GS.actFlowerBattleIface.IArg_recvBoxesPrize", {
    batchId: 0,
    boxId: 1
  }), r.DS.setSingle("G.GS.actFlowerBattleIface.IArg_giftBuy", {
    batchId: 0,
    giftId: 1
  }), r.DS.setSingle("G.GS.actFlowerBattleIface.IArg_getGiftBuyRecords", {
    batchId: 0
  }), r.DS.setSingle("G.GS.actFlowerBattleIface.IArg_setIsAnonymous", {
    batchId: 0,
    isAnonymous: "1:0|1"
  }), r.DS.setSingle("G.GS.actGame2048Iface.IArg_enter", {
    batchId: 0
  }), r.DS.setSingle("G.GS.actGame2048Iface.IArg_move", {
    batchId: 0,
    map: 1,
    model: 2,
    dir: 3
  }), r.DS.setSingle("G.GS.actGame2048Iface.IArg_useEliminate", {
    batchId: 0,
    map: 1,
    cells: "2:{row?: number, col?: number}[]"
  }), r.DS.setSingle("G.GS.actGame2048Iface.IArg_useChange", {
    batchId: 0,
    map: 1,
    cells: "2:{row?: number, col?: number}[]"
  }), r.DS.setSingle("G.GS.actGame2048Iface.IArg_restart", {
    batchId: 0,
    map: 1
  }), r.DS.setSingle("G.GS.actGame2048Iface.IArg_giftBuy", {
    batchId: 0,
    giftId: 1,
    count: 2
  }), r.DS.setSingle("G.GS.actGame2048Iface.IArg_openBox", {
    batchId: 0,
    num: 1
  }), r.DS.setSingle("G.GS.actHalloweenIface.IArg_draw", {
    batchId: 0,
    count: "1:1 | 10"
  }), r.DS.setSingle("G.GS.actHoneyIface.IArg_recv", {
    batchId: 0,
    idx: 1
  }), r.DS.setSingle("G.GS.actHoneyIface.IArg_giftBuy", {
    batchId: 0,
    giftId: 1,
    count: 2
  }), r.DS.setSingle("G.GS.actHoneyIface.IArg_enter", {
    batchId: 0
  }), r.DS.setSingle("G.GS.actHoneyIface.IArg_resetGiftCd", {
    batchId: 0,
    giftId: 1
  }), r.DS.setSingle("G.GS.actIPCardPreferredIface.IArg_enter", {
    batchId: 0
  }), r.DS.setSingle("G.GS.actIPFlowWaterIface.IArg_enter", {
    batchId: 0
  }), r.DS.setSingle("G.GS.actIPFlowWaterIface.IArg_getOrderExtRwd", {
    batchId: 0,
    id: 1
  }), r.DS.setSingle("G.GS.actIPFlowerFallIface.IArg_enter", {
    batchId: 0
  }), r.DS.setSingle("G.GS.actIPFlowerFallIface.IArg_draw", {
    batchId: 0,
    count: 1
  }), r.DS.setSingle("G.GS.actIPFlowerFallIface.IArg_getOrderExtRwd", {
    batchId: 0,
    id: 1
  }), r.DS.setSingle("G.GS.actIPFlowerGuardIface.IArg_enter", {
    batchId: 0
  }), r.DS.setSingle("G.GS.actIPFlowerGuardIface.IArg_draw", {
    batchId: 0,
    count: 1
  }), r.DS.setSingle("G.GS.actIPFlowerGuardIface.IArg_openBox", {
    batchId: 0,
    boxId: 1
  }), r.DS.setSingle("G.GS.actIPFlowerGuardIface.IArg_getOrderExtRwd", {
    batchId: 0,
    id: 1
  }), r.DS.setSingle("G.GS.actIPTreasureIface.IArg_enter", {
    batchId: 0
  }), r.DS.setSingle("G.GS.actIPTreasureIface.IArg_draw", {
    batchId: 0
  }), r.DS.setSingle("G.GS.actLittleGameIface.IArg_enter", {
    batchId: 0
  }), r.DS.setSingle("G.GS.actLittleGameIface.IArg_recvTaskPrize", {
    batchId: 0
  }), r.DS.setSingle("G.GS.actLittleGameIface.IArg_recvGamePrize", {
    batchId: 0,
    count: 1
  }), r.DS.setSingle("G.GS.actLittleGameIface.IArg_recv", {
    batchId: 0,
    idx: 1
  }), r.DS.setSingle("G.GS.actPaperIface.IArg_enter", {
    batchId: 0
  }), r.DS.setSingle("G.GS.actPaperIface.IArg_recvTaskPrize", {
    batchId: 0
  }), r.DS.setSingle("G.GS.actPaperIface.IArg_recvGamePrize", {
    batchId: 0,
    count: 1
  }), r.DS.setSingle("G.GS.actQixiIface.IArg_draw", {
    batchId: 0,
    count: "1:1 | 10"
  }), r.DS.setSingle("G.GS.actRealFlowerIface.IArg_getBigLogList", {
    batchId: 0
  }), r.DS.setSingle("G.GS.benefitBoxIface.IArg_draw", {}), r.DS.setSingle("G.GS.bestieIface.IArg_apply", {
    targetUid: 0
  }), r.DS.setSingle("G.GS.bestieIface.IArg_handleApply", {
    applyUid: 0,
    accept: 1
  }), r.DS.setSingle("G.GS.bestieIface.IArg_dissolve", {
    bestieUid: 0
  }), r.DS.setSingle("G.GS.bestieIface.IArg_immediateDissolve", {
    bestieUid: 0
  }), r.DS.setSingle("G.GS.bestieIface.IArg_cancelDissolve", {
    bestieUid: 0
  }), r.DS.setSingle("G.GS.bestieIface.IArg_unlockSlot", {}), r.DS.setSingle("G.GS.bestieIface.IArg_enter", {}), r.DS.setSingle("G.GS.bestieIface.IArg_checkApply", {
    targetUid: 0
  }), r.DS.setSingle("G.GS.callFriendIface.IArg_enter", {}), r.DS.setSingle("G.GS.callFriendIface.IArg_recv", {
    id: 0
  }), r.DS.setSingle("G.GS.callFriendIface.IArg_useCode", {
    code: 0
  }), r.DS.setSingle("G.GS.channelRwdIface.IArg_recvFstSidebarRwd", {}), r.DS.setSingle("G.GS.channelRwdIface.IArg_recvFstDesktopRwd", {}), r.DS.setSingle("G.GS.channelRwdIface.IArg_recvDailyDesktopRwd", {}), r.DS.setSingle("G.GS.channelRwdIface.IArg_recvLoginRwd", {
    day: 0
  }), r.DS.setSingle("G.GS.collectRwdIface.IArg_recv", {
    type: 0
  }), r.DS.setSingle("G.GS.collectRwdIface.IArg_recvArtCreateRwd", {
    flowerArtId: 0
  }), r.DS.setSingle("G.GS.cultivateIface.IArg_cultivate", {
    flowerId: 0
  }), r.DS.setSingle("G.GS.cultivateIface.IArg_recv", {
    flowerId: 0
  }), r.DS.setSingle("G.GS.cultivateIface.IArg_upgrade", {
    flowerId: 0
  }), r.DS.setSingle("G.GS.cultivateIface.IArg_clearCulCd", {
    flowerId: 0
  }), r.DS.setSingle("G.GS.cultivateIface.IArg_reduceByHelp", {
    flowerId: 0,
    helpUid: 1
  }), r.DS.setSingle("G.GS.cultivateIface.IArg_getHelpLog", {}), r.DS.setSingle("G.GS.cultivateIface.IArg_unlockSlot", {
    flowerId: 0,
    slotId: 1
  }), r.DS.setSingle("G.GS.cultivateIface.IArg_randomSkill", {
    flowerId: 0,
    slotId: 1
  }), r.DS.setSingle("G.GS.cultivateIface.IArg_chooseSkill", {
    flowerId: 0,
    slotId: 1,
    chooseType: "2:CONST.AdvanceSkillChooseType"
  }), r.DS.setSingle("G.GS.decorateIface.IArg_build", {
    tempId: 0
  }), r.DS.setSingle("G.GS.decorateIface.IArg_buildSuccess", {
    tempId: 0
  }), r.DS.setSingle("G.GS.decorateIface.IArg_clearBuildCd", {
    tempId: 0
  }), r.DS.setSingle("G.GS.decorateIface.IArg_equip", {
    tempMap: "0:{[type:number]:{[seatId:number]:number}}"
  }), r.DS.setSingle("G.GS.decorateIface.IArg_recv", {
    lvl: 0
  }), r.DS.setSingle("G.GS.decorateIface.IArg_updateReadLvlList", {
    readLvlList: 0
  }), r.DS.setSingle("G.GS.drawIface.IArg_draw", {
    num: 0
  }), r.DS.setSingle("G.GS.fashionIface.IArg_equip", {
    tempIds: 0
  }), r.DS.setSingle("G.GS.fashionIface.IArg_read", {
    tempIds: 0
  }), r.DS.setSingle("G.GS.flowerArtIface.IArg_makeFlowerArt", {
    vaseId: 0,
    flowersIds: 1,
    num: 2
  }), r.DS.setSingle("G.GS.flowerElvesAidIface.IArg_reqAid", {}), r.DS.setSingle("G.GS.flowerElvesAidIface.IArg_helpFrd", {
    dstUid: 0
  }), r.DS.setSingle("G.GS.flowerElvesAidIface.IArg_recvAidEff", {}), r.DS.setSingle("G.GS.flowerElvesBookIface.IArg_upgrade", {
    bookId: 0
  }), r.DS.setSingle("G.GS.flowerElvesBookDrawIface.IArg_draw", {
    periodId: 0,
    gridPos: 1
  }), r.DS.setSingle("G.GS.flowerElvesBookDrawIface.IArg_refresh", {
    periodId: 0
  }), r.DS.setSingle("G.GS.flowerElvesPassIface.IArg_enter", {}), r.DS.setSingle("G.GS.flowerElvesPassIface.IArg_recv", {
    bid: 0,
    rwdType: "1:CONST.FLOWER_PASS.RWD_TYPE",
    lvl: 2
  }), r.DS.setSingle("G.GS.flowerElvesPassIface.IArg_recvOneKey", {
    bid: 0
  }), r.DS.setSingle("G.GS.flowerElvesPassIface.IArg_taskDone", {
    bid: 0,
    taskId: 1
  }), r.DS.setSingle("G.GS.flowerElvesPassIface.IArg_refreshTask", {
    bid: 0
  }), r.DS.setSingle("G.GS.flowerElvesPlaceIface.IArg_unlock", {
    placeId: 0
  }), r.DS.setSingle("G.GS.flowerElvesPlaceIface.IArg_dispatch", {
    placeId: 0,
    elvesId: 1,
    elvesNum: 2
  }), r.DS.setSingle("G.GS.flowerElvesPlaceIface.IArg_recv", {
    placeId: 0
  }), r.DS.setSingle("G.GS.flowerElvesPlaceIface.IArg_recvAllReward", {}), r.DS.setSingle("G.GS.flowerElvesPlaceIface.IArg_speedUp", {
    placeId: 0
  }), r.DS.setSingle("G.GS.flowerGiftIface.IArg_recvBox", {
    pageId: 0,
    idx: 1
  }), r.DS.setSingle("G.GS.flowerMarketIface.IArg_unlockShelf", {
    shelfId: 0
  }), r.DS.setSingle("G.GS.flowerMarketIface.IArg_putFlower", {
    shelfId: 0,
    flowerId: 1,
    count: 2,
    priceIdx: 3,
    password: 4
  }), r.DS.setSingle("G.GS.flowerMarketIface.IArg_takeDownFlower", {
    shelfId: 0
  }), r.DS.setSingle("G.GS.flowerMarketIface.IArg_buyFlower", {
    sellerUid: 0,
    shelfId: 1,
    flower: "2:IMarketFlowerItem",
    password: 3
  }), r.DS.setSingle("G.GS.flowerMarketIface.IArg_getFriendList", {
    specificFriendIds: 0
  }), r.DS.setSingle("G.GS.flowerMarketIface.IArg_buyPutCount", {
    count: 0
  }), r.DS.setSingle("G.GS.flowerPassIface.IArg_enter", {}), r.DS.setSingle("G.GS.flowerPassIface.IArg_recv", {
    bid: 0,
    rwdType: "1:CONST.FLOWER_PASS.RWD_TYPE",
    lvl: 2
  }), r.DS.setSingle("G.GS.flowerPassIface.IArg_recvOneKey", {
    bid: 0
  }), r.DS.setSingle("G.GS.flowerPassIface.IArg_taskDone", {
    bid: 0,
    taskId: 1
  }), r.DS.setSingle("G.GS.flowerPassIface.IArg_refreshTask", {
    bid: 0
  }), r.DS.setSingle("G.GS.flowerRackIface.IArg_unlockStand", {
    standId: 0
  }), r.DS.setSingle("G.GS.flowerRackIface.IArg_sell", {
    rackId: 0,
    iid: 1,
    num: 2
  }), r.DS.setSingle("G.GS.flowerRackIface.IArg_cancelSell", {
    rackId: 0
  }), r.DS.setSingle("G.GS.flowerRackIface.IArg_recvSellMoney", {
    rackId: 0
  }), r.DS.setSingle("G.GS.flowerRackIface.IArg_recvOneKey", {
    standId: 0
  }), r.DS.setSingle("G.GS.fmlIface.IArg_clearQuitTime", {}), r.DS.setSingle("G.GS.fmlIface.IArg_upgradeFml", {}), r.DS.setSingle("G.GS.fmlIface.IArg_getRecFmlList", {}), r.DS.setSingle("G.GS.fmlIface.IArg_openFmlRaceBox", {
    isAll: 0
  }), r.DS.setSingle("G.GS.fmlIface.IArg_getHonor", {}), r.DS.setSingle("G.GS.fmlIface.IArg_chgTitle", {
    titleId: 0
  }), r.DS.setSingle("G.GS.fmlIface.IArg_refreshTitle", {}), r.DS.setSingle("G.GS.fmlIface.IArg_getTitleLogList", {
    titleId: 0
  }), r.DS.setSingle("G.GS.fmlIface.IArg_unbindUnionGroup", {
    fmlId: 0
  }), r.DS.setSingle("G.GS.fmlFlowerShareIface.IArg_unlock", {
    slotId: 0
  }), r.DS.setSingle("G.GS.fmlFlowerShareIface.IArg_share", {
    slotId: 0,
    flowerId: 1
  }), r.DS.setSingle("G.GS.fmlFlowerShareIface.IArg_getFmlOtherShareList", {}), r.DS.setSingle("G.GS.fmlFlowerShareIface.IArg_take", {
    dstUid: 0,
    slotId: 1
  }), r.DS.setSingle("G.GS.fmlFlowerShareIface.IArg_addTakeCnt", {}), r.DS.setSingle("G.GS.fmlFlowerShareIface.IArg_recvRwd", {
    slotIds: 0
  }), r.DS.setSingle("G.GS.fmlFlowerShareIface.IArg_refresh", {}), r.DS.setSingle("G.GS.fmlFlowerShareIface.IArg_getShareLogList", {}), r.DS.setSingle("G.GS.fmlFlowerShowIface.IArg_getShowInfo", {
    targetUid: 0
  }), r.DS.setSingle("G.GS.fmlFlowerShowIface.IArg_unlockSlot", {}), r.DS.setSingle("G.GS.fmlFlowerShowIface.IArg_saveShow", {
    showFlowers: "0:{[slotId:number]:number}"
  }), r.DS.setSingle("G.GS.fmlLandIface.IArg_unlock", {
    landId: 0
  }), r.DS.setSingle("G.GS.fmlLandIface.IArg_upgrade", {
    landId: 0
  }), r.DS.setSingle("G.GS.fmlLandIface.IArg_plant", {
    landIds: 0,
    flwId: 1
  }), r.DS.setSingle("G.GS.fmlLandIface.IArg_harvest", {
    landIds: 0
  }), r.DS.setSingle("G.GS.fmlLandIface.IArg_harvestAll", {}), r.DS.setSingle("G.GS.fmlRaceIface.IArg_enter", {}), r.DS.setSingle("G.GS.fmlRaceIface.IArg_getFmlRaceHistRcdList", {}), r.DS.setSingle("G.GS.fmlRaceIface.IArg_getTaskList", {}), r.DS.setSingle("G.GS.fmlRaceIface.IArg_takeTask", {
    taskMsId: 0
  }), r.DS.setSingle("G.GS.fmlRaceIface.IArg_finishTask", {
    taskMsId: 0
  }), r.DS.setSingle("G.GS.fmlRaceIface.IArg_delTask", {
    taskMsId: 0
  }), r.DS.setSingle("G.GS.fmlRaceIface.IArg_giveUpTask", {}), r.DS.setSingle("G.GS.fmlRaceIface.IArg_refreshTask", {
    idx: 0
  }), r.DS.setSingle("G.GS.fmlRaceIface.IArg_getFmlRaceUsrRankList", {
    batchId: 0
  }), r.DS.setSingle("G.GS.fmlRaceIface.IArg_upgradeTask", {}), r.DS.setSingle("G.GS.fmlRaceIface.IArg_buyTaskNum", {
    num: 0
  }), r.DS.setSingle("G.GS.fmlRaceIface.IArg_getTaskLogList", {
    batchId: 0
  }), r.DS.setSingle("G.GS.fmlRaceIface.IArg_getGroupFmlRaceRcdList", {
    batchId: 0,
    groupId: 1,
    isRefresh: 2
  }), r.DS.setSingle("G.GS.fmlRaceIface.IArg_refreshFmlRaceBox", {}), r.DS.setSingle("G.GS.fmlRaceIface.IArg_refreshFmlRaceBatch", {}), r.DS.setSingle("G.GS.frdExtIface.IArg_follow", {
    frdUid: 0
  }), r.DS.setSingle("G.GS.frdExtIface.IArg_cancelFollow", {
    frdUid: 0
  }), r.DS.setSingle("G.GS.frdExtIface.IArg_getFrdOtherInfoByUids", {
    uids: 0,
    steal: 1,
    aid: 2,
    zoo: 3
  }), r.DS.setSingle("G.GS.frdExtIface.IArg_searchUser", {
    keyword: 0
  }), r.DS.setSingle("G.GS.frdExtIface.IArg_buyStealCnt", {
    frdUid: 0,
    buyCnt: 1
  }), r.DS.setSingle("G.GS.frdHomeIface.IArg_getFrdHomeInfo", {
    frdUid: 0
  }), r.DS.setSingle("G.GS.frdStealIface.IArg_steal", {
    frdUid: 0,
    landId: 1,
    stealElves: 2
  }), r.DS.setSingle("G.GS.frdStealIface.IArg_getFrdStealRcdList", {}), r.DS.setSingle("G.GS.frdStealIface.IArg_getStealStateByUids", {
    uids: 0
  }), r.DS.setSingle("G.GS.frdStealIface.IArg_stealOneKey", {
    frdUid: 0
  }), r.DS.setSingle("G.GS.freeWaterIface.IArg_recv", {
    idx: 0
  }), r.DS.setSingle("G.GS.gameClubIface.IArg_enterClub", {}), r.DS.setSingle("G.GS.gameClubIface.IArg_recvTaskRwd", {
    taskId: 0
  }), r.DS.setSingle("G.GS.miscIface.IArg_buyMonthCard", {
    num: 0
  }), r.DS.setSingle("G.GS.miscIface.IArg_sellFlower", {
    flowerId: 0,
    num: 1
  }), r.DS.setSingle("G.GS.miscIface.IArg_recvMsgPushRwd", {}), r.DS.setSingle("G.GS.miscIface.IArg_getAdvanceWashItem", {
    itemId: 0,
    num: 1
  }), r.DS.setSingle("G.GS.miscIface.IArg_reportCheckBw", {
    dstUid: 0
  }), r.DS.setSingle("G.GS.monthFlowerIface.IArg_enter", {}), r.DS.setSingle("G.GS.monthFlowerIface.IArg_buy", {}), r.DS.setSingle("G.GS.orderCustomerIface.IArg_genOrder", {
    guestNpcIdList: 0
  }), r.DS.setSingle("G.GS.orderCustomerIface.IArg_finishOrder", {
    npcId: 0
  }), r.DS.setSingle("G.GS.orderCustomerIface.IArg_rejectOrder", {
    npcId: 0
  }), r.DS.setSingle("G.GS.orderFlowerIface.IArg_finishOrder", {
    boxId: 0
  }), r.DS.setSingle("G.GS.orderFlowerIface.IArg_recvOrderRwd", {
    target: 0
  }), r.DS.setSingle("G.GS.orderFlowerIface.IArg_ressuieOrderRwd", {}), r.DS.setSingle("G.GS.orderFlowerIface.IArg_enter", {}), r.DS.setSingle("G.GS.orderFlowerIface.IArg_finishCommonOrder", {}), r.DS.setSingle("G.GS.orderPalaceIface.IArg_enter", {}), r.DS.setSingle("G.GS.orderPalaceIface.IArg_finishOrder", {}), r.DS.setSingle("G.GS.orderPalaceIface.IArg_refreshOrder", {}), r.DS.setSingle("G.GS.orderPalaceIface.IArg_getRcdList", {}), r.DS.setSingle("G.GS.orderTeamIface.IArg_takeOrder", {
    isAgree: 0,
    isCost: 1
  }), r.DS.setSingle("G.GS.orderTeamIface.IArg_submitOrder", {}), r.DS.setSingle("G.GS.orderTeamIface.IArg_refreshOrder", {}), r.DS.setSingle("G.GS.orderTeamIface.IArg_recvRwd", {}), r.DS.setSingle("G.GS.orderTeamIface.IArg_storeOrder", {});
r.DS.setSingle("G.GS.orderTeamIface.IArg_takeStoredOrder", {
    npcId: 0
  }), r.DS.setSingle("G.GS.pearlIface.IArg_setProtectState", {
    protectState: 0
  }), r.DS.setSingle("G.GS.pearlIface.IArg_draw", {
    count: 0
  }), r.DS.setSingle("G.GS.pearlIface.IArg_refresh", {}), r.DS.setSingle("G.GS.pearlIface.IArg_getMyHireLog", {}), r.DS.setSingle("G.GS.pearlIface.IArg_getHireMyLog", {}), r.DS.setSingle("G.GS.pearlIface.IArg_recvDailyFree", {}), r.DS.setSingle("G.GS.pearlIface.IArg_getHireStateByUids", {
    uids: 0
  }), r.DS.setSingle("G.GS.pearlIface.IArg_getRecommendList", {}), r.DS.setSingle("G.GS.pearlPlaceIface.IArg_unlockPlace", {
    placeId: 0
  }), r.DS.setSingle("G.GS.pearlPlaceIface.IArg_hire", {
    placeId: 0,
    dstUid: 1
  }), r.DS.setSingle("G.GS.pearlPlaceIface.IArg_recv", {
    placeId: 0
  }), r.DS.setSingle("G.GS.pearlPlaceIface.IArg_recvOneKey", {}), r.DS.setSingle("G.GS.randomEventIface.IArg_enter", {}), r.DS.setSingle("G.GS.randomEventIface.IArg_doAffair", {
    eventId: 0
  }), r.DS.setSingle("G.GS.rchgSumIface.IArg_recv", {
    id: 0
  }), r.DS.setSingle("G.GS.reserveIface.IArg_checkRwd", {}), r.DS.setSingle("G.GS.roadGrowIface.IArg_recv", {
    id: 0
  }), r.DS.setSingle("G.GS.roadGrowIface.IArg_recvBox", {
    idx: 0
  }), r.DS.setSingle("G.GS.shopCultivateIface.IArg_enter", {}), r.DS.setSingle("G.GS.shopCultivateIface.IArg_refresh", {}), r.DS.setSingle("G.GS.shopCultivateIface.IArg_buy", {
    shopId: 0
  }), r.DS.setSingle("G.GS.shopFlowerElvesIface.IArg_enter", {}), r.DS.setSingle("G.GS.shopFlowerElvesIface.IArg_buy", {
    shopId: 0,
    num: 1
  }), r.DS.setSingle("G.GS.shopFmlRaceIface.IArg_buy", {
    isAll: 0
  }), r.DS.setSingle("G.GS.shopFmlUsrIface.IArg_unlockSlot", {
    slotId: 0
  }), r.DS.setSingle("G.GS.shopFmlUsrIface.IArg_refresh", {}), r.DS.setSingle("G.GS.shopFmlUsrIface.IArg_buy", {
    slotId: 0,
    count: 1
  }), r.DS.setSingle("G.GS.shopFmlUsrIface.IArg_buildShop", {
    skillId: 0
  }), r.DS.setSingle("G.GS.shopFmlUsrIface.IArg_enter", {}), r.DS.setSingle("G.GS.shopGiftbagIface.IArg_enter", {}), r.DS.setSingle("G.GS.shopGiftbagIface.IArg_buy", {
    shopId: 0,
    num: 1
  }), r.DS.setSingle("G.GS.signTypeIface.IArg_enter", {
    type: 0
  }), r.DS.setSingle("G.GS.signTypeIface.IArg_sign", {
    type: 0
  }), r.DS.setSingle("G.GS.signTypeIface.IArg_recv", {
    type: 0
  }), r.DS.setSingle("G.GS.storyMainIface.IArg_enter", {}), r.DS.setSingle("G.GS.storyMainIface.IArg_unlock", {}), r.DS.setSingle("G.GS.taskWeekIface.IArg_recv", {
    id: 0
  }), r.DS.setSingle("G.GS.ttMoneyTaskIface.IArg_refresh", {}), r.DS.setSingle("G.GS.ttMoneyTaskIface.IArg_recv", {
    taskId: 0
  }), r.DS.setSingle("G.GS.usrIface.IArg_activeCard", {
    cardId: 0
  }), r.DS.setSingle("G.GS.usrIface.IArg_chgCard", {
    cardId: 0
  }), r.DS.setSingle("G.GS.usrIface.IArg_setTitleShow", {
    titleIds: 0
  }), r.DS.setSingle("G.GS.usrIface.IArg_updateSoftGuide", {
    guideId: 0
  }), r.DS.setSingle("G.GS.usrExtraIface.IArg_updateTtSubscribe", {
    status: "0:0 | 1"
  }), r.DS.setSingle("G.GS.usrExtraIface.IArg_recvTtFansRwd", {
    termId: 0,
    rewardId: 1
  }), r.DS.setSingle("G.GS.usrExtraIface.IArg_reportUsr", {
    dstUid: 0
  }), r.DS.setSingle("G.GS.usrLandIface.IArg_unlockLand", {
    landId: 0
  }), r.DS.setSingle("G.GS.usrLandIface.IArg_plant", {
    landId: 0,
    flowerId: 1
  }), r.DS.setSingle("G.GS.usrLandIface.IArg_plantOneKey", {
    flowerId: 0
  }), r.DS.setSingle("G.GS.usrLandIface.IArg_water", {
    landId: 0
  }), r.DS.setSingle("G.GS.usrLandIface.IArg_waterOneKey", {}), r.DS.setSingle("G.GS.usrLandIface.IArg_harvest", {
    landId: 0
  }), r.DS.setSingle("G.GS.usrLandIface.IArg_harvestOneKey", {}), r.DS.setSingle("G.GS.usrLandIface.IArg_clear", {
    landId: 0
  }), r.DS.setSingle("G.GS.usrLandIface.IArg_clearOneKey", {}), r.DS.setSingle("G.GS.usrLandIface.IArg_speedUp", {
    landId: 0
  }), r.DS.setSingle("G.GS.usrLandIface.IArg_speedUpOneKey", {}), r.DS.setSingle("G.GS.usrLandIface.IArg_speedUpFree", {}), r.DS.setSingle("G.GS.usrLandIface.IArg_plantBatch", {
    landIds: 0,
    flowerId: 1
  }), r.DS.setSingle("G.GS.usrLandIface.IArg_waterBatch", {
    landIds: 0
  }), r.DS.setSingle("G.GS.usrLandIface.IArg_speedUpBatch", {
    landIds: 0
  }), r.DS.setSingle("G.GS.usrLandIface.IArg_clearBatch", {
    landIds: 0
  }), r.DS.setSingle("G.GS.waterwheelIface.IArg_enter", {}), r.DS.setSingle("G.GS.waterwheelIface.IArg_recv", {}), r.DS.setSingle("G.GS.waterwheelIface.IArg_skip", {}), r.VERSION.set("g-ds", "1.9.252"),
  function(t) {
    ! function(t) {
      t.genBGs("isAud"), t.genVGs("gsConnectDuration"), t.genBGs("currencyUseYuan", !0), t.genVGs("cp_inviteaid"), t.genVGs("cp_inviteuid"), t.genBGs("isDev", !0), t.genBGs("isHW")
    }(t.PROJ || (t.PROJ = {}))
  }(r || (r = {})),
  function(t) {
    function e(t) {
      for (var e = [], r = 1; r < arguments.length; r++) e[r - 1] = arguments[r];
      null != t.id && (t = t.id);
      var i = {};
      i.code = t;
      var n = e[0];
      return 1 == e.length && "object" == a(n) ? i.param = n : i.args = e, i
    }
    r.LOG.initLogger(t, "G"), r.LOG.setLvl("G", 3), r.OBJ.jsonReviverEnabled = !0, r.OBJ.newModeEnabled_getItems = !0, r.DS.parseDateEnabled = !0, r.PROJ.projName = "ymxz", r.PROJ.code = 4, r.NET.helper.useConnectionEnabledMode = !0, r.MSG.onTranslate((function(t) {
      var e = r.D.get("c_msgCode", t),
        i = new r.MSG.Msg;
      return e ? (i.msg = e.text, i.code = t, i.type = e.type) : i.msg = t, i
    })), t.throwMsg = function(t) {
      for (var r = [], i = 1; i < arguments.length; i++) r[i - 1] = arguments[i];
      throw e.apply(null, arguments)
    }, t.genMsg = e
  }(n || (n = {})),
  function(t) {
    ! function(t) {
      t.__itemId2PropName = {};
      var e = t.__itemId2PropName;
      e[1] = "dmd", e[2] = "lvlExp", e[3] = "vipExp", e[11] = "gld", t.setResProp = function(e, r) {
        t.__itemId2PropName[e] = r
      }
    }(t.ITEM || (t.ITEM = {}))
  }(n || (n = {})),
  function(t) {
    ! function(e) {
      function i(t, e, i) {
        if (!t) return null;
        var n = t.needToReset,
          o = t.needToIncrease,
          a = t.effMs;
        if (!i && !n && !o) return null;
        e = e || {};
        var s = r.OBJ.clone2(e);
        return n && (s.lrms = r.DATE.now()), a > 0 && (s.lems = a), s
      }

      function n(t, e) {
        var r = e.id,
          i = t.itemExtMap,
          n = i ? i[r] : null,
          o = e.limit;
        return n && n.limit || o
      }

      function o(i, o, a) {
        var s = r.D.get("c_item", o),
          c = i.bag || {};
        s || t.throwMsg("找不到物品配置[" + o + "]");
        var l = e.__itemId2PropName[o],
          u = (l ? i[l] : c[o]) || 0;
        if (a && a.srcMode) return u;
        var d = function(t, e) {
            var i = e.id,
              o = e.reset,
              a = e.restore,
              s = o ? o[0][0] : 0,
              c = a && a[0] ? a[0][0] : 0,
              l = a && a[0] ? a[0][1] : 0,
              u = t.itemExtMap,
              d = t.bag,
              p = !u[i] || !d[i] && !u[i].lems && !u[i].lrms,
              g = u ? u[i] : null,
              f = (g = g || {}).resetNum;
            null == f && (f = s);
            var h = n(t, e);
            h > 0 && f > h && (f = h);
            var m = g.restoreNum || c;
            if (!(s || c > 0 && (l > 0 || !(a.length < 2)))) return null;
            var y = t.cTime,
              _ = {
                limit: h,
                resetNum: f
              },
              v = !1,
              I = !1,
              S = 0,
              T = 0,
              M = g.cd || 0;
            M = l > 0 ? M > 0 ? M : l : 0;
            var D = g.lrms,
              C = r.DATE.now();
            if (s >= 0 && f >= 0 && o && o.length >= 2 && (v = !(D > 0 && !r.DATE.check(C, D, o, 0, 1)[0])), p && (v = !0), c > 0 && m > 0 && y)
              if (_.hasRestoreMode = !0, v)(M > 0 || a.length > 1) && (I = !0);
              else {
                var b = g.lems || 0,
                  R = r.DATE.getTime(y);
                if (b ? b < D && (b = D) : b = D > 0 ? D : R, b < R && (b = R), b > 0 && C > b)
                  if (a.length > 1) {
                    var G = 0,
                      w = Math.floor((C - b) / 864e5);
                    G += w * (a.length - 1);
                    var E = b + 864e5 * w,
                      k = r.DATE.getTime(r.DATE.today());
                    if (E >= k) {
                      var A = r.DATE.check(C, E, a, 0, 1);
                      if (A[0]) {
                        var x = A[3],
                          B = r.DATE.check(E, k, a, 0, 1);
                        G += x, B[0] && (G -= B[3])
                      }
                    } else {
                      var O = k - 864e5,
                        L = r.DATE.check(E, O, a, 0, 1),
                        P = r.DATE.check(C, k, a, 0, 1);
                      if (L[0]) {
                        var F = L[3];
                        G += a.length - 1 - F
                      }
                      P[0] && (G += P[3])
                    }
                    G > 0 && (S = G, T = C, I = !0)
                  } else {
                    var N = C - b,
                      U = Math.floor(N / M);
                    U > 0 && (S = U, T = C - N % M, I = !0)
                  }
              } return _.needToReset = v, _.needToIncrease = I, S && (_.restoreCount = S), T && (_.effMs = T), _
          }(i, s),
          p = i.itemExtMap,
          g = p ? p[o] : null,
          f = n(i, s);
        if (d) {
          a && (a.extResult = d);
          var h = s.reset,
            m = s.restore,
            y = h ? h[0][0] : 0,
            _ = g ? g.resetNum : null;
          if (null == _ && (_ = y), d.needToReset) {
            var v = h ? h[0][1] : 0;
            _ >= 0 && (u < _ || v) && (u = _)
          } else if (d.restoreCount > 0) {
            var I = m && m[0] ? m[0][0] : 0,
              S = g ? g.restoreNum : null;
            S || (S = I);
            var T = d.restoreCount * S;
            if (T > 0) {
              var M = _ > 0 ? u + T - _ : 0;
              M > 0 && (T -= M)
            }
            T > 0 && (u += T)
          }
        }
        return f > 0 && (u = Math.min(u, f)), u
      }

      function a(t, n, a, s, c, l) {
        if (!a || a < 0) return null;
        var u = l && l.finalItemExtMap,
          d = u ? {} : null,
          p = o(t, n, d),
          g = p - a;
        if (g < 0 && !(null == l ? void 0 : l.allowNegative)) return 301;
        g < 0 && 2 == (null == l ? void 0 : l.allowNegative) && (g = 0);
        var f = d && d.extResult;
        if (f && u) {
          var h = t.itemExtMap,
            m = h ? h[n] : null,
            y = !1,
            _ = f.resetNum,
            v = f.limit;
          f.hasRestoreMode && (_ > 0 && p >= _ && g < _ || v > 0 && p >= v && g < v) && (y = !0);
          var I = i(f, m, y);
          I && (y && (I.lems = r.DATE.now()), l.finalItemExtMap[n] = I)
        }
        var S = e.__itemId2PropName[n];
        S ? s[S] = g : (c[n] = g, 0 == g && l && l.zeroItemList && l.zeroItemList.push(n))
      }
      e.judgeConsume = function(e, i) {
        if (i) {
          var n, o = e.itemExtMap;
          for (var s in n = i instanceof Array ? r.ITEM.toObj(r.ITEM.cal(i)) : i) {
            var c = parseInt(s);
            r.D.get("c_item", c) || t.throwMsg(91099);
            var l = a(e, c, n[c], {}, {}, o ? o[c] : null);
            l && t.throwMsg(l, {
              iid: c
            })
          }
        }
      }, e.$genItemExt = i, e.getLimit = n, e.getNum = o, e.judgeConsumeItem = a
    }(t.ITEM || (t.ITEM = {}))
  }(n || (n = {})), (n || (n = {})).shuffleArray = function(t, e) {
    if (void 0 === e && (e = 1), !e) return t;
    for (var r = 0, i = e; r < i; r++)
      for (var n = t.length - 1; n >= 0; n--) {
        var o = Math.floor(Math.random() * (n + 1)),
          a = t[o];
        t[o] = t[n], t[n] = a
      }
    return t
  },
  function(t) {
    ! function(e) {
      e.getAid = function(t) {
        return Math.floor(t / 1e6)
      }, e.getAreaId = function(t) {
        return Math.floor(t % 1e6 / 1e5)
      }, e.getGsIdx = function(t) {
        return t % 1e5
      }, e.genUid = function(t, e) {
        return 1e6 * t + 1e5 + e
      };
      var i = "q1we3rt5yu7io9pasdfghj8kl6zx4cv2bn0m";
      i += i, e.uid2Did = function(t, e) {
        if (!t) return null;
        var r = t.toString(36),
          n = 9 - r.length - 1,
          o = n > 0 ? n : 0,
          a = o + r;
        if (o) {
          var s = t % 36;
          a += i.substring(s, s + o)
        }
        return e && (a = e + a), a
      }, e.did2Uid = function(t) {
        if (!t || t.length < 9) return null;
        var e = t[0],
          i = t[2],
          n = -1;
        if (r.STR.isNum(e) ? n = 0 : r.STR.isNum(i) && (n = 2), n < 0) return null;
        if (2 == n && t.length < 11) return null;
        var o = t.length,
          a = parseInt(t[n]);
        return parseInt(t.substring(n + 1, o - a), 36)
      };
      var n = {
        zh: "zh",
        en: "en",
        yue: "yue",
        wyw: "wyw",
        jp: "jp",
        kor: "kor",
        fra: "fra",
        spa: "spa",
        th: "th",
        ara: "ara",
        ru: "ru",
        pt: "pt",
        de: "de",
        it: "it",
        el: "el",
        nl: "nl",
        pl: "pl",
        bul: "bul",
        est: "est",
        dan: "dan",
        fin: "fin",
        cs: "cs",
        rom: "rom",
        slo: "slo",
        swe: "swe",
        hu: "hu",
        cht: "cht",
        ft: "cht",
        vie: "vie",
        ww: "en",
        idn: "idn",
        ms: "ms",
        tr: "tr"
      };

      function o(t, e, i, n, o, a) {
        if (void 0 === a && (a = !1), null == t || null == e || t < 0 || e < 0) return null;
        var s = r.D.get(i, -1),
          c = o || s.$max;
        if (null == c || c < 0) return {
          lvl: t,
          leftExp: e
        };
        var l = {
          lvl: t = Math.min(t, c),
          leftExp: e
        };
        if (!r.D.has(i, 0) && 0 == t && 0 == e) return l.lvl = 1, l;
        if (!e || c == t) return l;
        for (; t != c && 0 != e;) {
          var u = r.D.get(i, t);
          if (!u) break;
          var d = u[n];
          if (!d) break;
          var p = e - d;
          if (p < 0) break;
          if (e = p, t++, !a) break
        }
        return l.lvl = t, l.leftExp = e, l
      }

      function a(t, i) {
        var n, o = r.DATE.date(),
          a = o.getHours(),
          s = o.getMinutes(),
          c = t || e.__resetHour || 0,
          l = i || e.__resetMinute || 0;
        return n = 60 * a + s < 60 * c + l ? r.DATE.thatDay(r.DATE.addDays(o, -1)) : r.DATE.thatDay(o), r.DATE.addMinutes(r.DATE.addHours(n, c), l)
      }
      e.getTranslateLang = function(t) {
        return n[t] || "zh"
      }, e.isPrivCard = function(t) {
        return 1 == Math.floor((t || 0) / 10)
      }, e.isInvCard = function(t) {
        return 2 == Math.floor((t || 0) / 10)
      }, e.calLvl = function(t, e, r, i, n) {
        return void 0 === n && (n = !1), o(t, e, r, "exp", i, n)
      }, e.calLvl2 = o, e.calUsrVip = function(t) {
        for (var e = r.D.getMCfg("c_vip").$max, i = 0, n = 1; n <= e; ++n) {
          var o = r.D.get("c_vip", n);
          if (!o) break;
          if (t < o.expRqd) break;
          i = n
        }
        return i
      }, e.__resetHour = 0, e.__resetMinute = 0, e.getCurLastRefreshTime = a, e.calIsRefresh = function(t, e, i) {
        var n = null,
          o = null;
        if (e && i) {
          var s = r.D.getMCfg(e);
          if (s && s[i]) {
            var c = s[i].split(":");
            c[0] && (n = parseInt(c[0])), c[1] && (o = parseInt(c[1]))
          }
        }
        var l = a(n, o);
        return !(t && !r.DATE.isAfter(l, r.DATE.date(t)))
      }, e.FYShuffle = function(t) {
        for (var e = t.length, r = e; r--;) {
          var i = Math.floor(Math.random() * e);
          if (r != i) {
            var n = t[r];
            t[r] = t[i], t[i] = n
          }
        }
        return t
      }, e.calScoreIdx = function(t, e) {
        t = t || 0;
        for (var r = 0, i = e.length - 1; i >= 0; i--)
          if (e[i] <= t) {
            r = i + 1;
            break
          } return r
      }, e.recover = function(t, e, i, n) {
        if (t < e) {
          var o = Math.floor((r.DATE.now() - i) / n);
          return o < 0 ? {
            cur: t,
            recoverTimeInt: i
          } : {
            cur: Math.min(t + o, e),
            recoverTimeInt: i + o * n
          }
        }
        return {
          cur: t,
          recoverTimeInt: i
        }
      }, e.rankKey = function(t, e, r, i) {
        return t || (t = 0), e || (e = 0), r || (r = 0), i || (i = 0), [t, e, r, i].join("|")
      }, e.rankKey2 = function(t, e, r, i, n) {
        t || (t = 0), e || (e = 0), r || (r = 0), i || (i = 0);
        var o = [t, e, r, i];
        return n && (o = [t, e, r, i].concat(n)), o.join("|")
      }, e.getTaskKey = function(t, e, r, i) {
        return t || (t = 0), e || (e = 0), r || (r = 0), i || (i = 0), [t, e, r, i].join("|")
      }, e.getIdType = function(t, e) {
        return 0
      }, e.calRewards = function(e, i) {
        for (var n = [], o = 0; o < e.length; o++) {
          var a = r.OBJ.clone2(e[o]),
            s = a[0],
            c = a[1],
            l = i.cmtMap || {};
          if (13 == s || 12 == s || 18 == s)
            if (a[1] < 0) {
              var u = 0;
              13 == s ? u = t.UT.getAttrFinal(l, 2) : 12 == s ? u = t.UT.getAttrFinal(l, 3) : 18 == s && (u = t.UT.getAttrFinal(l, 1)), c = -a[1] * u
            } else c = a[1];
          a[1] = Math.max(Math.floor(c), 0), n.push(a)
        }
        return n
      }, e.getAttrFinal = function(t, e) {
        return ((t[e] || {}).final || {}).total || 0
      }, e.getRandomStr = function(t) {
        t = t || 10;
        var e = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z", "A", "B", "B", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"];
        e = r.ARR.shuffle(e);
        for (var i = "", n = 0; n < t; n++) i += e[0 | Math.random() * e.length];
        return i
      }
    }(t.UT || (t.UT = {}))
  }(n || (n = {})),
  function(t) {
    ! function(t) {
      var e = [864e5, 36e5, 6e4];

      function i(t) {
        if (!t) return 0;
        for (var i = 0, n = t.split(","), o = 0, a = e.length; o < a; o++) {
          var s = e[o],
            c = n[o];
          if (!r.STR.isNum(c)) break;
          i += s * parseInt(c)
        }
        return i
      }
      t.addDay = function(t, e, r) {
        if (!t || !e) return t;
        var n = "number" == typeof e ? e : i(e);
        return r ? t - n : t + n
      }, t.getMsByDayStr = i, t.judgeActIsOpen = function(t) {
        if (!t) return !1;
        if (!t.status) return !1;
        var e = r.DATE.date().getTime();
        return !(t.bms > e || t.ems < e)
      }, t.judgeActIsShow = function(t) {
        if (!t) return !1;
        if (!t.status) return !1;
        var e = r.DATE.date().getTime(),
          i = t.ems + (t.duration_after || 0);
        return !(t.bms > e || i < e)
      }
    }(t.UT || (t.UT = {}))
  }(n || (n = {})),
  function(t) {
    (t.UT || (t.UT = {})).str2List = function(e) {
      if (!e) return 0;
      var r = e.split(",");
      if (!r || !r.length) return 0;
      for (var i = !1, n = !1, o = [], a = {}, s = 0, c = r.length; s < c; s++) {
        var l = r[s] || "";
        if (l.length)
          if (l.indexOf("-") < 0) {
            var u = parseInt(l);
            if (isNaN(u)) {
              i = !0;
              continue
            }
            a[u] ? n = !0 : (a[u] = 1, o.push(u))
          } else {
            var d = l.split("-");
            if (!d.length) {
              n = !0;
              continue
            }
            var p = parseInt(d[0]),
              g = parseInt(d[1]);
            if (isNaN(p) || isNaN(g)) {
              i = !0;
              continue
            }
            for (var f = p; f <= g; f++) a[f] ? n = !0 : (a[f] = 1, o.push(f))
          }
      }
      return (n || i) && t.error(e + "配置错误！！"), o
    }
  }(n || (n = {})),
  function(t) {
    ! function(e) {
      var i = t.UT.getGsIdx,
        n = t.UT.getAid,
        o = function() {
          function t(t) {
            this._seed = t, this._inc = 0, this._mul = 1664525, this._mod = 2147483647
          }
          return t.prototype._next = function() {
            return this._seed = (this._mul * this._seed + this._inc) % this._mod, this._seed
          }, t.prototype.randFloat = function() {
            return this._next() / this._mod
          }, t.prototype.rand = function(t, e) {
            return this._next() % (e - t + 1) + t
          }, t.prototype.shuffle = function(t) {
            for (var e = t.length, r = e; r--;) {
              var i = this.rand(0, e - 1);
              if (r != i) {
                var n = t[r];
                t[r] = t[i], t[i] = n
              }
            }
            return t
          }, t
        }();
      e.RandomLCG = o, s(o.prototype, "G.UT_NUM.RandomLCG");
      var a = {};

      function c(t, e, r, i) {
        void 0 === i && (i = 0);
        for (var n = a[t], o = n.seqs, s = n.index, c = n.dec, l = n.orderMap, u = n.step || 1, d = 0, p = [], g = o[i], f = 0; r-- > 0 || e;) {
          if (f++ > 20) throw "encodeNum bit overflow";
          var h = e % c,
            m = g[h],
            y = l[s[l[m]]];
          p.push(m), e = (e - h) / c, g = o[(y + d) % c], d += u
        }
        return "".concat.apply("", p.reverse())
      }

      function l(t, e, r, i) {
        void 0 === i && (i = 0);
        for (var n = a[t], o = n.seqs, s = n.index, c = n.dec, l = n.orderMap, u = n.step || 1, d = 0, p = 0, g = o[i], f = 1, h = (e = "" + e).length - 1, m = 0; r-- > 0 || h >= 0;) {
          if (m++ > 20) throw "decodeNum bit overflow";
          var y = h < 0 ? "0" : e[h];
          p += g.indexOf(y) * f, g = o[(l[s[l[y]]] + d) % c], d += u, h--, f *= c
        }
        return p
      }

      function u(t, e) {
        if (a[t]) throw "registerEncoder err:type{" + t + "} already exists";
        var r = e.dec;
        if (e.seqStart.length !== r) throw "registerEncoder err:seqStart.length{" + e.seqStart.length + "}!==dec{" + r + "}";
        if (e.index.length !== r) throw "registerEncoder err:index.length{" + e.index.length + "}!==dec{" + r + "}";
        if (e.seqs.length !== r) throw "registerEncoder err:seqs.length{" + e.seqs.length + "}!==dec{" + r + "}";
        if (e.seqs.some((function(t) {
            return t.length !== r
          }))) throw "registerEncoder err:seqs.some((v)=>{return v.length!==dec})";
        for (var i = e.seqStart, n = e.orderMap = {}, o = 0; o < i.length; o++) n[i[o]] = o;
        a[t] = e
      }

      function d(t) {
        return a[t]
      }

      function p(t, e, i, n) {
        void 0 === n && (n = 1);
        for (var a = e.length, s = [], c = 0; c < a; c++) s.push(e[c]);
        for (var l = new o(i), d = [], p = 0; p < a; p++) d.push(l.shuffle(r.OBJ.clone2(s)).join(""));
        u(t, {
          dec: a,
          seqStart: e,
          index: l.shuffle(r.OBJ.clone2(s)).join(""),
          seqs: d,
          step: n
        })
      }
      e.encodeNum = c, e.decodeNum = l, e.doTest = function(t, e, r, i) {
        void 0 === i && (i = 6);
        for (var n = {}, o = e; o < r; o++) {
          var a = c(t, o, i);
          if (null != n[a]) throw console.log("repeat:, " + o + ", " + n[a]), "repeat";
          n[a] = o;
          var s = l(t, a, i);
          s !== o && console.log("ori:" + o + ", encode:" + a + ", decode:" + s), a || console.log(o)
        }
        console.log("testFinish")
      }, e.registerEncoder = u, e.getEncoderDict = d, e.easyRegister = p, u(0, {
        dec: 10,
        seqStart: "4875093261",
        index: "3024195786",
        seqs: ["2963854701", "8546231097", "3475610928", "6294701538", "0546738129", "1847963520", "5097421368", "7845903126", "9671203548", "4380276519"],
        step: 1
      }), u(1, {
        dec: 16,
        seqStart: "D51C783EF4BA9260",
        index: "594D31C2F0786EAB",
        seqs: ["317D5F8C6B9240EA", "2BE8D579F634C0A1", "0216CDE4FB85A937", "9B8241CE370D65AF", "D1209B7A6E8F543C", "7D1C035FAB462E89", "3D6502FC8E4A91B7", "164598E2D3CBF0A7", "8DC9B5F1634702EA", "D30679CB48EA1F25", "162479C83FEDA05B", "F23C04BE7A91658D", "A51F7026349CB8DE", "6540A7CD8B9F2E13", "429FADB80CE65173", "0457BD61C2F3EA89"],
        step: 1
      }), u(2, {
        dec: 36,
        seqStart: "F2O69HK0XPENTGJYL3VBSQ8U1W4DZRIM5AC7",
        index: "EO7F5SAHCQ036YNX1LBVK4JGI2MRTZW8U9DP",
        seqs: ["D6LZJ0PCEI93XSTUVYWM1KHQ78AR42G5NOFB", "7QJ58CRVPEZTKLB42M01SUXOGFY6DWA3HNI9", "J0PQDUMO2B87WAKYXN4SIH9LRG1563FCEVZT", "E67YFPJCQG91UO5HVKWZR0ML3XI2NA4S8TBD", "Z8M4JPS5KHDNYIWAFCB7E032V1U9ORQXGL6T", "VH08YGC1QZ7S53ATLB9WUNKFX642EIOJRDMP", "5VYFJP48GW3DZR26BTISQMU9OK7ECN1ALXH0", "MZ0CW2QKN8YF7JVB19HLA5SOP4R6IG3TXEDU", "DI7M6RLAXJPSUN9YKZV1QWHGOCB45E083FT2", "56OAEY7BTG89RIL1SW2CVZ03JNUDP4QXKMFH", "JC8I9405YPQFLDN2VGRA3T6HUM1XZBKW7SOE", "LVZ0DYRKTOI61W8MG4Q5H2P7UANBFSJ3ECX9", "OHA6WC9Y04BTQL5ID3RUKFJGXPV2E8SZ7N1M", "9OLAX3MGY5VJWKH67UZ1TEBPRD0ISNF82Q4C", "16JAVCHWUFKS7BR5XN2OP3M0IEZDG98YLQT4", "QN80V47XKPOWI1US63RTC5GY2BEDJHMAZLF9", "5ZCV8ILMHKST69YQX17G4URO0DFWAJENP2B3", "31UOEH2ZM854I9RPBD7TV6FQLNWAJCSKX0GY", "Y5GXB1E8WT2HQF3RDS0C4PK9UO6L7ZNMJIVA", "EQOB2XCWLT9KF6G8MV7PYZUSND5ARIH13J04", "3YAZBEO0VUSXWTC92NHQ1IP6DRM5J8G4KL7F", "RT2GNQEZHD873YP9V0M6UKS1OWLJFBA4CI5X", "Q7ACHMD8YEPKUJRIFN912VX45WLG0T3SZO6B", "D5BJ1PZXIW0R6FTV2AG89K3C4QYEMSHL7UNO", "W1D87KU0ZMOE6V9QHI5T3FBPX4RCLNAJ2SYG", "YDM2K36FT08PN4X7QIVJZ91LSAEUB5CGRHWO", "XCAE2Z7T1VF8R0PHD6G3MQBWI4SUN9L5YKJO", "HUEOVY4275MDWRGS1B8LZX3I6N9FKCTQA0JP", "J6A7Z5IMGSH2438WNXUCKBDVFLPTE9QR1OY0", "SY1TIJMF39H8EWQ2K756V4XGUDCZ0PNRLOBA", "BL5VX2ZDA3CETQGWYOJ0HN46R9S1I8PUMK7F", "XP7RN0GLOYT54DHQBZVFIJ8SWCKEUM91263A", "VJ0FXNL13IA465Q7KMUC2DSOHRBGPWT8ZE9Y", "1YC0NWZPMX2DRH6TOGKSAV87QUJ9FB34EIL5", "HN6TAX37UO8RDWV5PCLZS19MK04JFI2BGQEY", "XBPC3UQOZ251FIY9SK6L0HVJEAWGNDMR4T87"],
        step: 1
      }), p(100, "ABCDEF", 100, 1), p(101, "0123456789GHIJKLNMOPQRSTUVWXYZ", 101, 1), e.encodeUid = function(t) {
        var e = d(0),
          r = d(0),
          o = i(t),
          a = n(t),
          s = a % e.index.length;
        return e.index[s] + c(0, o, 3, s) + c(0, a, 5, o % r.index.length)
      }, e.decodeUid = function(e) {
        var r = d(0),
          i = d(0),
          n = 0,
          o = {
            A: 1,
            B: 1,
            C: 1,
            D: 1,
            E: 1,
            F: 1
          },
          a = e[0];
        e = e.substring(1);
        for (var s = 3; s < e.length; s++)
          if (!o[e[s]]) {
            n = s;
            break
          } var c = l(0, e.substring(0, n), 3, r.index.indexOf(a)),
          u = l(0, e.substring(n), 5, c % i.index.length);
        return t.UT.genUid(u, c)
      }
    }(t.UT_NUM || (t.UT_NUM = {}))
  }(n || (n = {})),
  function(t) {
    var e;
    (e = t.UT || (t.UT = {})).fixEndTime = function(e, i) {
      if (i.days && 2 == i.days.length) {
        var n = r.DATE.now();
        if (1 == i.days[0])(e.endTime || 0) < n && (e.endTime = n), e.endTime = e.endTime + 24 * i.days[1] * 60 * 60 * 1e3;
        else {
          var o = i.days[2];
          1 == o ? n = t.UT_TIME.getZero4Monday() : 2 == o && (n = t.UT_TIME.getZero4Month()), e.endTime = n + 24 * i.days[1] * 60 * 60 * 1e3
        }
        e.expire = 0
      } else e.endTime = 0, e.expire = 0
    }, e.getLatestEndTime = function(t) {
      var e = 0;
      if (t && t.length)
        for (var r = 0; r < t.length; r++) {
          var i = t[r];
          !i.expire && i.endTime && (!e || i.endTime < e) && (e = i.endTime)
        } else e = 0;
      return e
    }
  }(n || (n = {})),
  function(t) {
    ! function(t) {
      t.getZero4Monday = function(t) {
        t || (t = r.DATE.date());
        var e = t.getDay();
        return 0 == e && (e = 7), r.DATE.getMidnightMs(t.getTime()) - 24 * (e - 1) * 60 * 60 * 1e3
      }, t.getZero4Month = function(t) {
        return t || (t = r.DATE.date()), (t = r.DATE.thatDay(t)).setDate(1), r.DATE.getTime(t)
      }, t.getRealHMSDate = function(t, e, i, n, o) {
        void 0 === e && (e = 0), void 0 === i && (i = 0), void 0 === n && (n = 0), void 0 === o && (o = null), o || (o = r.DATE.today());
        var a = r.DATE.addDays(r.DATE.thatDay(o), n);
        r.DATE.addHours(a, 12), t = t || 0;
        var s = r.DATE.fmt(a, "YYYY/MM/DD") + " " + r.STR.fill(t, "00") + ":" + r.STR.fill(e, "00") + ":" + r.STR.fill(i, "00");
        return r.DATE.date(s)
      }, t.isHourBetween = function(t, e, i) {
        i || (i = r.DATE.date());
        var n = i.getHours();
        return (t = t > 24 ? t % 24 : t) <= (e = e > 24 ? e % 24 : e) ? n >= t && n < e : n >= t || n < e
      }, t.getBeginTime = function(t, e, i) {
        i || (i = r.DATE.date());
        var n = i.getHours();
        if (!((t = t > 24 ? t % 24 : t) <= (e = e > 24 ? e % 24 : e) ? n >= t && n < e : n >= t || n < e)) return null;
        var o = r.DATE.thatDay(i);
        return r.DATE.addHours(o, n >= t ? t : t - 24)
      }
    }(t.UT_TIME || (t.UT_TIME = {}))
  }(n || (n = {})),
  function(t) {
    ! function(t) {
      function e(e, r) {
        t.refreshFuncMap[e] = r
      }
      t.refreshFuncMap = {}, t.registerRefreshFunc = e, e(1, (function(t, e, i, n) {
        n < r.DATE.today().getTime() && (i.shareCnt = i.recvCnt = 0, i.recvTime = null)
      }))
    }(t.UT_SHARE || (t.UT_SHARE = {}))
  }(n || (n = {})),
  function(t) {
    ! function(t) {
      t.getBoostCfg = function(t, e) {
        if (!t) return null;
        var i = Math.floor(e / 1e4),
          n = t.batchList;
        if (!n) return null;
        if (-1 == n.indexOf(i)) return null;
        var o = t["time_" + i];
        if (!o || !o.length) return null;
        var a = t["progress_" + i] || t.progress;
        if (!a || !a.length) return null;
        var s = t["rwd_" + i] || t.rwd;
        if (!s || s.length != a.length) return null;
        var c = t["formula_" + i] || t.formula;
        if (!c) return null;
        for (var l = {}, u = 0; u < s.length; u++) {
          var d = s[u];
          l[u + 1] = {
            progress: a[u],
            rewards: r.STR.toObj(d)
          }
        }
        for (var p = {}, g = 0; g < c.length; g++) {
          var f = c[g],
            h = f.split(",");
          if (h.length < 2) return console.error("formula error: " + f), null;
          var m = h[0];
          h.splice(0, 1), p[m] = h
        }
        return {
          batchId: i,
          roundId: e % 1e4,
          rewards: l,
          beginTime: r.DATE.date(o[0]),
          endTime: o[1] ? r.DATE.date(o[1]) : null,
          formulaMap: p
        }
      }, t.getActiveBatchId = function(t) {
        if (!t) return null;
        var e = r.DATE.now(),
          i = t.batchList;
        if (!i) return null;
        for (var n = 0; n < i.length; n++) {
          var o = i[n],
            a = t["time_" + o];
          if (a && a.length) {
            var s = r.DATE.date(a[0]),
              c = a[1] ? r.DATE.date(a[1]) : null;
            if (r.DATE.getTime(s) <= e && (!c || r.DATE.getTime(c) > e)) return o
          }
        }
        return null
      }
    }(t.UT_BOOST || (t.UT_BOOST = {}))
  }(n || (n = {})),
  function(t) {
    ! function(e) {
      function r(t, e) {
        var r = i(t),
          n = i(e);
        return r[0] - n[0] || r[1] - n[1] || r[2] - n[2] || r[3] - n[3]
      }

      function i(t) {
        if (t.__cValue) return t.__cValue;
        var e = t.status,
          r = 3 == e ? 5 : 1 == e ? 1 : 3,
          i = [r, t.type, t.prame, 5 == r ? -t.value : t.value];
        return i.push(t.value), t.__cValue = i, i
      }
      e.formatTaskItem = function(e) {
        var r = e.taskId,
          i = e.bizType,
          n = e.pram,
          o = e.target,
          a = e.finish || 0,
          s = t.D.c_task_type(i, {
            name: !0,
            desc: !0,
            jumpTo: !0
          });
        if (!s) return console.error("任务类型配置不存在: " + i), null;
        var c = 2;
        e.recvTimes ? c = 3 : a >= o && (c = 1);
        var l = {
          taskId: r,
          type: i,
          prame: n,
          name: s.name,
          desc: s.desc,
          items: e.rewards,
          finish: a,
          value: o,
          jumpTo: s.jumpTo
        };
        return l.status = c, l
      }, e.filterTaskList = function(t, e) {
        if (!e) return t;
        e.filterFunc && (t = t.filter(e.filterFunc));
        var i = e.grpMaxCount || 1,
          n = e.sortFunc || r;
        if ((i || e.sortFunc) && t.sort(n), !i) return t;
        for (var o = [], a = {}, s = 0; s < t.length; s++) {
          var c = t[s].type + "_" + t[s].prame,
            l = a[c] || 0;
          l >= i || (a[c] = l + 1, o.push(t[s]))
        }
        return o
      }
    }(t.TASK || (t.TASK = {}))
  }(n || (n = {})),
  function(t) {
    ! function(t) {
      t.getCfg = function(t) {
        var e = t.content;
        return e ? e.proCfg || e : null
      }
    }(t.COMMON_CFG || (t.COMMON_CFG = {}))
  }(n || (n = {})),
  function(t) {
    function e(t, e, r) {
      return null == r.type && r.id > 0 && (r.type = Math.floor(r.id / 1e4)), r
    }
    r.D.registerTranser("c_task_ach", e), r.D.registerTranser("c_task_dly", e), r.D.registerTranser("c_task_inv", e)
  }(n || (n = {})),
  function(t) {
    ! function(e) {
      var i = {};
      e.setCostCalculator = function(t, e) {
        i[t] = e
      }, e.getItemCfg = function(t, e) {
        var i = "c_shop_item_" + t;
        return r.D.get(i, e)
      };
      var n = {};
      e.getStaticItems = function(t) {
        var e = r.D.get("c_shop", t);
        if (!e || !e.isStatic) return [];
        var i = n[t];
        return i || (i = n[t] = [], r.D.each("c_shop_item_" + t, (function(t) {
          i.push(t.id)
        })), Object.freeze(i), i)
      }, e.getBaseResetData = function(e, i) {
        if ((i = i || {}).lResetTime = r.DATE.date(), i.frCount = 0, i.nrCount = 0, i.srCount = 0, i.bRecord = {}, i.dRecord = {}, e) {
          var n = r.DATE.date(),
            o = parseInt(r.DATE.fmt(e, "YYYYMMDD")),
            a = parseInt(r.DATE.fmt(n, "YYYYMMDD")),
            s = t.UT_TIME.getZero4Monday();
          r.DATE.getTime(e) < s && (i.wRecord = {}), Math.floor(a / 100) > Math.floor(o / 100) && (i.mRecord = {})
        }
        return i
      }, e.check = function(t) {
        var e = r.DATE.now(),
          i = r.DATE.today(),
          n = r.DATE.getTime(i),
          o = t.tempId,
          a = r.D.get("c_shop", o),
          s = a.resetTime,
          c = a.arTimes,
          l = t.lResetTime,
          u = t.larTime,
          d = 864e5,
          p = !1;
        if (l && s) {
          var g = s[0] || 0,
            f = s[1] || 0,
            h = r.DATE.getTime(l),
            m = n + 36e5 * g + 6e4 * f,
            y = m - e;
          y > 0 ? d > y && (d = y) : h < m && (p = !0)
        }
        if (p) return {
          needToReset: !0,
          needToAutoRefresh: !a.isStatic
        };
        if (!a.isStatic && c) {
          if (!u) return {
            needToAutoRefresh: !0
          };
          for (var _ = r.DATE.getTime(u), v = 0; v < c.length; v++) {
            var I = c[v],
              S = n + 36e5 * (I[0] || 0) + 6e4 * (I[1] || 0),
              T = S - e;
            if (T > 0) d > T && (d = T);
            else if (_ < S) return {
              needToAutoRefresh: !0
            }
          }
        }
        return {
          leftMs: d
        }
      }, e.getCount4CalCost = function(t, e) {
        return 5 == e.calCostCntType ? t.tRecord[e.id] || 0 : 4 == e.calCostCntType ? t.mRecord[e.id] || 0 : 3 == e.calCostCntType ? t.wRecord[e.id] || 0 : 2 == e.calCostCntType ? t.dRecord[e.id] || 0 : 1 == e.calCostCntType ? t.bRecord[e.id] || 0 : r.OBJ.isEmpty(e.tLimit) ? r.OBJ.isEmpty(e.mLimit) ? r.OBJ.isEmpty(e.wLimit) ? r.OBJ.isEmpty(e.dLimit) ? r.OBJ.isEmpty(e.bLimit) ? 0 : t.bRecord && t.bRecord[e.id] || 0 : t.dRecord && t.dRecord[e.id] || 0 : t.wRecord && t.wRecord[e.id] || 0 : t.mRecord && t.mRecord[e.id] || 0 : t.tRecord && t.tRecord[e.id] || 0
      }
    }(t.SHOP || (t.SHOP = {}))
  }(n || (n = {})),
  function(t) {
    ! function(t) {
      function e(e) {
        if (!e.length) return "";
        var i = e[0];
        return 0 == i.indexOf("#") && t.fMsgMgr.has(i) ? t.fMsgMgr.run(e, {}) : function(e) {
          var i = r.D.get("c_msgCode", e[0]);
          if (i) return r.STR.fmt.apply(null, [i.text].concat(e.slice(1)));
          var n = r.D.get("c_msgCode", t.defaultFailedMsg);
          return n ? "{" + r.STR.fmt.apply(null, [n.text].concat(e)) + "}" : "{" + e.join(",") + "}"
        }(e)
      }
      t.fMsgMgr = new r.CfgHandlerMgr, t.fMsgMgr.register("#vip_hhh", (function(t, e) {
        return "vip_" + t[0] + "_hhh"
      })), t.and = "And", t.or = "Or", t.failedAnd = "&&", t.failedOr = "&&", t.scopeCharLeft = "(", t.scopeCharRight = ")", t.outAllFailedMsg = !0, t.defaultFailedMsg = 109..toString(), t.serializeFailedMsg = function r(i, n) {
        if (void 0 === n && (n = !0), !i || !i.length) return "";
        var o = n ? "" : t.scopeCharLeft,
          a = i[0];
        if (a != t.or && a != t.and) return e(i);
        a = a == t.and ? t.failedAnd : t.failedOr;
        for (var s = 1, c = i.length; s < c; s++) {
          var l = i[s];
          s > 1 && (o += " " + a + " "), o += l instanceof Array ? r(l, n && i.length <= 2) : e(i) + a
        }
        return n || (o += t.scopeCharRight), o
      }, t.getFailedMsg = function(e, r) {
        var i = e.msgCode || t.defaultFailedMsg,
          n = [i];
        return i !== t.defaultFailedMsg && e.mcParams && e.mcParams.length && e.mcParams.forEach((function(t, e) {
          n.push(r[t + 1])
        })), n
      }, t.checkConfigs = function(e) {
        var i = [],
          n = [],
          o = {},
          a = [],
          s = [],
          c = {};
        r.D.each("c_openCnd", (function(t) {
          c[t.id] = t
        }));
        var l = function(r) {
          var l = c[r];
          if (l.msgCode && 0 == l.msgCode.indexOf("#") && !t.fMsgMgr.has(l.msgCode) && s.push(l.msgCode), 0 == l.id.indexOf("$")) e.has(l.id) || i.push(l.id), l.mcParams && l.mcParams.length && l.mcParams.some((function(t) {
            return t >= l.argsNum || t < 0
          })) && a.push(l.id);
          else if (l.multi && l.multi.length)
            for (var u = 0, d = l.multi.length; u < d; u++) {
              var p = l.multi[u],
                g = p[0],
                f = c[g];
              if (f) {
                if (p.length - 1 !== f.argsNum || f.argsNum && p.some((function(t, e) {
                    return e && (parseInt(t) >= l.argsNum || parseInt(t) < 0)
                  })) || l.mcParams && l.mcParams.length && l.mcParams.some((function(t) {
                    return t >= l.argsNum || t < 0
                  }))) {
                  a.push(l.id);
                  break
                }
              } else o[g] || (o[g] = []), o[g].push(l.id)
            } else n.push(l.id)
        };
        for (var u in c) l(u);
        i.length && console.error("未注册的原子条件：", i), n.length && console.error("未配置的子条件的复合条件：", n), r.OBJ.isEmpty(o) || console.error("被复合条件非法引用的条件：", JSON.stringify(o)), a.length && console.error("参数配置有误的条件：", a), s.length && console.error("未注册的失败消息获取器：", s)
      }, t.cndTests = function(t, e) {
        return [
          [1, [
            ["$vip", e + 1]
          ], !1],
          [1, [
            ["vip_hhh", e + 1]
          ], !1],
          [1, [
            ["$lvl", t],
            ["$vip", e + 2]
          ], !0],
          [1, [
            ["$lvl", t + 1],
            ["$vip", e + 2]
          ], !1],
          [1, [
            ["$lvl", t + 1],
            ["$vip", e + 0]
          ], !0],
          [0, [
            ["$lvl", t + 1],
            ["$vip", e + 1]
          ], !1],
          [0, [
            ["$lvl", t],
            ["$vip", e + 0]
          ], !0],
          [1, [
            ["lvl_and_vip", t, e + 1],
            ["lvl_and_vip2", t + 1, e]
          ], !1],
          [1, [
            ["lvl_and_vip", t, e + 1],
            ["lvl_and_vip", t, e]
          ], !0],
          [1, [
            ["$vip", e + 5],
            ["lvl_and_vip", t + 5, e + 2],
            ["lvl_and_vip", t, e + 1]
          ], !1],
          [1, [
            ["$vip", e + 5],
            ["lvl_and_vip", t + 5, e + 2],
            ["lvl_and_vip", t, e + 0]
          ], !0],
          [1, [
            ["vip_or_lvlandvip", e + 1, t + 5, e + 5],
            ["vip_or_lvlandvip", 0, t, e + 5]
          ], !0],
          [1, [
            ["vip_or_lvlandvip", e + 1, t + 5, e + 5],
            ["vip_or_lvlandvip", e + 1, t, e + 5]
          ], !1],
          [0, [
            ["vip_or_lvlandvip", e + 1, t + 5, e + 5],
            ["vip_or_lvlandvip", 0, t, e + 5]
          ], !1],
          [1, [
            ["vip_or_lvlandvip2", e + 1, t + 5, e + 5],
            ["vip_or_lvlandvip2", 0, t, e + 5]
          ], !0],
          [1, [
            ["vip_or_lvlandvip2", e + 1, t + 5, e + 5],
            ["vip_or_lvlandvip2", e + 1, t, e + 5]
          ], !1],
          [0, [
            ["vip_or_lvlandvip2", e + 1, t + 5, e + 5],
            ["vip_or_lvlandvip2", 0, t, e + 5]
          ], !1]
        ]
      }
    }(t.CND || (t.CND = {}))
  }(n || (n = {})),
  function(t) {
    ! function(t) {
      var e = function() {
        function t(t, e) {
          void 0 === t && (t = !0), void 0 === e && (e = 1), this.props = {}, this.throwErr = !0, this.hasCheck = !1, this.maxC = e, this.throwErr = t
        }
        return t.prototype.register = function(t) {
          if (this.hasCheck) throw console.warn("已经检查过了，不能再注册属性， 调整注册顺序，确保注册在check之前"), 1004;
          this.props[t.name] = t
        }, t.prototype.getProp = function(t, e) {
          var r = this;
          t.__refMap = t.__refMap || {}, t.__refMapH = t.__refMapH || {};
          var i = t.__c = t.__c || 0;
          t.__stack = t.__stack || [];
          try {
            if (i >= r.maxC) throw console.error("getProp调用次数过多：" + i), 1003;
            return r._getProp(t, e)
          } catch (t) {
            if (r.throwErr) throw t;
            return null
          }
        }, t.prototype.check = function() {
          if (!this.hasCheck) {
            this.hasCheck = !0;
            for (var t = this.props, e = Object.keys(t), r = e.length, i = [], n = 0; n < r; n++)
              for (var o = t[e[n]].deps, a = 0, s = o.length; a < s; a++) {
                var c = o[a];
                t[c] || i.push(c)
              }
            if (i.length) throw console.error("属性依赖不存在：" + i.join(",")), 1001;
            for (var l = {}, u = function e(r) {
                if (l[r]) throw console.error("存在循环依赖：" + r), 1002;
                l[r] = !0;
                for (var i = t[r].deps, n = 0, o = i.length; n < o; n++) {
                  e(i[n])
                }
                delete l[r]
              }, d = 0; d < r; d++) u(e[d])
          }
        }, t
      }();
      t.Context = e, s(e.prototype, "G.CONTEXT.Context"), t.registerUsrCtxProps = function(t) {
        t.register({
          name: "lvl",
          deps: ["usr"],
          getter: function(t) {
            return t.usr.lvl
          }
        }), t.register({
          name: "vip",
          deps: ["usr"],
          getter: function(t) {
            return t.usr.vip
          }
        }), t.register({
          name: "ach_hist",
          deps: ["taskAch"],
          getter: function(t) {
            return t.taskAch.ach_hist
          }
        })
      }
    }(t.CONTEXT || (t.CONTEXT = {}))
  }(n || (n = {})),
  function(t) {
    ! function(t) {
      function e(t, e, r) {
        var i = ["" + e, "" + r];
        return "1" == t ? (i.sort(), t + ":" + i.join(",")) : t + ":" + r
      }
      t.getRoomType = function(t) {
        if (!t) return null;
        var e = t.split(":")[0];
        return e && "null" != e ? e : null
      }, t.genRoomId = e, t.getRoomId = function(t) {
        if (!t) return null;
        var r = t.split(":"),
          i = r[0],
          n = r[1];
        if (!i || "null" == i) return null;
        if (!n || "null" == n) return null;
        var o = n.split(",");
        return e(i, o[0], o[1])
      }, t.getSenderId = function(t) {
        if (!t) return null;
        var e = t.split(":")[1];
        if (!e) return null;
        var r = e.split(",");
        return r[2] || r[0]
      }, t.getReceiverId = function(t) {
        if (!t) return null;
        var e = t.split(":")[1];
        return e ? e.split(",")[1] : null
      }, t.getRoomChannelId = function(t) {
        if (!t) return null;
        var e = t.split(":");
        if (e.length < 2) return null;
        var r = e[1];
        return r && "null" != r ? r : null
      }, t.getRidByRoomId = function(t, e) {
        if (!t) return null;
        var r = t.split(":")[1];
        if (!r) return null;
        var i = r.split(",");
        return 1 == i.length ? r : e == i[0] ? i[1] : i[0]
      }, t.getReceiverIdFromRoomId = function(t, e) {
        if (!t) return null;
        var r = t.split(":")[1];
        if (!r) return null;
        var i = r.split(","),
          n = i[0] == e,
          o = i[1] == e;
        return n || o ? n ? i[1] : i[0] : null
      }, t.getIdx = function(t) {
        if (!t) return null;
        var e = t.split(":");
        return e[2] ? parseInt(e[2]) : null
      };
      var r = 0;
      t.genMsgId = function(t, e, i, n, o) {
        return ++r > 1e4 && (r = 1), t + ":" + e + "," + i + ":" + n + ":" + o + "|" + r
      }
    }(t.IM || (t.IM = {}))
  }(n || (n = {})),
  function(t) {
    ! function(t) {
      var e, i;
      t.hasSf = function(t) {
        var e = t.sfItems;
        return !(!e || !e.length)
      }, t.hasGf = function(t) {
        var e = t.gfItems;
        return !(!e || !e.length)
      }, t.getFirstRchgIds = function() {
        if (!e) {
          var i = [],
            n = [],
            o = [];
          r.D.each("c_rchg", (function(e) {
            t.hasGf(e) && i.push(e.id), t.hasSf(e) && n.push(e.id), e.firstRchg && o.push(e.id)
          })), e = {
            gf: i,
            sf: n,
            hasFirst: o
          }
        }
        return e
      }, t.getPrivRchgCardsByType = function(t) {
        return i || (i = {}, r.D.each("c_rchg", (function(t) {
          if (2 == t.type && t.subType) {
            var e = i[t.subType] = i[t.subType] || [];
            t.dailyItems ? e.splice(0, 0, t) : t.days || e[0] && e[0].dailyItems ? e.push(t) : e.splice(0, 0, t)
          }
        }))), i[t] || []
      }
    }(t.RCHG || (t.RCHG = {}))
  }(n || (n = {})),
  function(t) {
    ! function(t) {
      t.maskAll = [1, 2], t.maskRank = [1], t.maskTop = [2];
      var e = {};
      t.createIdentity = function(t) {
        var r = t.clsType,
          i = e[r];
        if (!i) throw new Error("not found IDENTITY_TYPE:" + r);
        return new i(t)
      };
      var i = function() {
        function t(t) {
          for (var e = this._keys(), r = Object.keys(t), i = 0; i < r.length; i++) - 1 == e.indexOf(r[i]) && (console.error("not support key:" + r[i]), delete t[r[i]]);
          this._opt = t
        }
        return t.prototype.setGrpId = function(t) {
          this._grpId = t
        }, Object.defineProperty(t.prototype, "type", {
          get: function() {
            return this._opt.type
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(t.prototype, "subType", {
          get: function() {
            return this._opt.subType
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(t.prototype, "idType", {
          get: function() {
            return this._opt.idType
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(t.prototype, "grpId", {
          get: function() {
            return this._grpId
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(t.prototype, "key", {
          get: function() {
            var t = this;
            if (!t._key) {
              for (var e = t._keys(), r = "", i = 0; i < e.length; i++) {
                var n = e[i];
                1 == i ? r += "|" : i && (r += "_"), r += t._opt[n] || 0
              }
              t._key = r
            }
            return t._key
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(t.prototype, "fullKey", {
          get: function() {
            if (null == this._grpId) throw new Error("grpId is undefined");
            return this._grpId + "|" + this.key
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(t.prototype, "params", {
          get: function() {
            return this._opt
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(t.prototype, "clsType", {
          get: function() {
            return this._opt.clsType
          },
          enumerable: !1,
          configurable: !0
        }), t.prototype._keys = function() {
          return this._keyCols || (this._keyCols = r.ARR.rmSame(this._commonKeys().concat(this._extKeys()))), this._keyCols
        }, t.prototype._commonKeys = function() {
          return ["clsType", "type", "subType", "idType"]
        }, t
      }();
      t.RankIdentity = i, s(i.prototype, "G.RANK.RankIdentity"), t.registerRankIdentityType = function(t, r) {
        e[t] = r
      };
      var n = function(t) {
        function e() {
          return null !== t && t.apply(this, arguments) || this
        }
        return c(e, t), e.prototype._extKeys = function() {
          return []
        }, e
      }(i);
      t.SysRankIdentity = n, s(n.prototype, "G.RANK.SysRankIdentity"), t.registerRankIdentityType("SYS", n);
      var o = function(t) {
        function e() {
          return null !== t && t.apply(this, arguments) || this
        }
        return c(e, t), Object.defineProperty(e.prototype, "batchId", {
          get: function() {
            return this._opt.batchId
          },
          enumerable: !1,
          configurable: !0
        }), e.prototype._extKeys = function() {
          return ["batchId"]
        }, e
      }(i);
      t.ActRankIdentity = o, s(o.prototype, "G.RANK.ActRankIdentity"), t.registerRankIdentityType("ACT", o)
    }(t.RANK || (t.RANK = {}))
  }(n || (n = {})),
  function(t) {
    ! function(e) {
      var i, n;

      function o() {
        i = {}, n = {}, r.D.each("c_act", (function(t) {
          for (var e = t.classify || [0], r = 0, o = e.length; r < o; r++) {
            var a = e[r];
            i[a] = i[a] || [], i[a].push(t.id)
          }
          n[t.id] = e
        }))
      }

      function a(t) {
        return (i || (o(), i))[t] || []
      }

      function s(t, e) {
        var r = a(e);
        return -1 != r.indexOf(t) ? r[0] : 0
      }
      e.getActTypeClassify = a, e.isUp = function(t) {
          return s(t, 1)
        }, e.isTimeLimit = function(t) {
          return s(t, 2)
        }, e.isPrayLight = function(t) {
          return s(t, 3)
        }, e.isRchgWheel = function(t) {
          return s(t, 4)
        }, e.isClassify = s, e.getClassifyType = function(t) {
          return (n || (o(), n))[t] || [0]
        },
        function(t) {
          function e(t) {
            var e = t[0],
              i = t[1],
              n = t[2];
            return {
              index: e,
              tarValue: i,
              gain: r.ITEM.cal(n)
            }
          }
          t.getReachItemList = function(t) {
            for (var i = [], n = 0, o = t.rwdList.length; n < o; n++) {
              var a = e(t.rwdList[n]);
              a.curValue = t.score, a.name = t.name;
              var s = 2;
              r.ARR.has(t.boxes, a.index) ? s = 3 : a.curValue >= a.tarValue && (s = 1), a.status = s, i.push(a)
            }
            return i
          }, t.getReachItem = function(t, r) {
            for (var i = 0, n = t.length; i < n; i++) {
              var o = t[i];
              if (o[0] == r) return e(o)
            }
            return null
          }, t.transBoxes = e, t.getReachItemListByTaskRcd = function(t) {
            var e = [],
              i = t.taskRcd || {},
              n = i.recvMap || {};
            null == t.score && (t.score = (i.progress || {})[0] || 0);
            for (var o = 0, a = t.rwdList.length; o < a; o++) {
              var s = t.rwdList[o],
                c = {
                  index: s[0],
                  name: t.name,
                  gain: r.ITEM.cal(s[2]),
                  curValue: t.score,
                  tarValue: s[1]
                },
                l = 2;
              n[c.index] ? l = 3 : c.curValue >= c.tarValue && (l = 1), c.status = l, e.push(c)
            }
            return e
          }
        }(e.BOXES || (e.BOXES = {})),
        function(e) {
          e.getGiftItemList = function(e) {
            for (var i = e.giftRcdMap || {}, n = e.giftItemList || [], o = 0, a = n; o < a.length; o++) {
              var s = a[o];
              s.itemList = r.STR.toNumsList(s.items), s.rchgValue = e.batchId + "_" + s.id, s.rchgExt = {
                batchId: e.batchId,
                giftId: s.id
              };
              var c = i[s.id] || [0, 0],
                l = c[0],
                u = c[1];
              (1 == s.limitType && u < r.DATE.getMidnightMs() || 3 == s.limitType && u < t.UT_TIME.getZero4Monday() || 4 == s.limitType && u < t.UT_TIME.getZero4Month()) && (l = 0), s.buyCount = l, s.status = l >= s.limit ? 3 : 1
            }
            return n
          }
        }(e.GIFT || (e.GIFT = {})),
        function(e) {
          e.getTaskItemList = function(e) {
            for (var i = {
                progresses: e.progresses || {},
                recvMap: e.recvMap || {},
                cfgTaskList: e.items || [],
                filter: e.filter || null,
                isMerge: e.isMerge || !1
              }, n = i.progresses, o = i.recvMap, a = i.filter, s = i.isMerge, c = [], l = {}, u = 0, d = i.cfgTaskList; u < d.length; u++) {
              var p = d[u];
              if (!a || a(p)) {
                var g = p[0],
                  f = p[1],
                  h = p[2],
                  m = p[3],
                  y = p[4],
                  _ = t.D.c_task_type(f);
                if (_) {
                  var v = n[g] || 0;
                  o[g] && (v = h), v = Math.min(v, h);
                  var I = {};
                  I.taskId = g, I.type = f, I.prame = m, I.name = _.name, I.desc = _.desc, I.items = r.STR.toNumsList(y), I.finish = v, I.value = h, I.progress = Math.min(v, h) + "/" + h;
                  var S = 2;
                  o[g] ? S = 3 : v >= h && (S = 1), I.status = S, I.jumpTo = _.jumpTo, c.push(I), l[f + "_" + m] && 3 != l[f + "_" + m].status ? 1 != l[f + "_" + m].status && 1 == I.status && (l[f + "_" + m] = I) : l[f + "_" + m] = I
                }
              }
            }
            return s && (c = Object.keys(l).map((function(t) {
              return l[t]
            }))), c
          }
        }(e.TASK || (e.TASK = {})),
        function(t) {
          function e(t, e, r) {
            return r.filter((function(r) {
              return r.type == t && r.idType == e
            }))[0] || null
          }

          function i(t) {
            var e = t.items || [];
            return (e = r.OBJ.clone2(e)).sort((function(t, e) {
              return t[0] - e[0]
            })), e[0][0] < 0 && (e.push(e[0]), e.splice(0, 1)), e
          }

          function n(t, e) {
            var i = e[0];
            return {
              items: e[1] ? r.STR.toNumsList(e[1]) : null,
              items_ceo: e[2] ? r.STR.toNumsList(e[2]) : null,
              items_mvp: e[3] ? r.STR.toNumsList(e[3]) : null,
              rankRange: [0, i]
            }
          }
          t.getRankCfg = e, t.hasRankCfg = function(t, r, i) {
            var n = e(t, r, i);
            return n && n.items && n.items.length > 0
          }, t.getRankRwdList = function(t, r, o) {
            var a = e(t, r, o);
            if (!a) return [];
            for (var s = i(a), c = [], l = 1, u = 0, d = s.length; u < d; u++) {
              var p = n(0, s[u]),
                g = p.rankRange[1];
              g < 0 ? (p.rankRange[0] = l, p.rankRange.splice(1, 1)) : l = g + 1, c.push(p)
            }
            return c
          }, t.getCfg4Rank = function(t, r, o, a) {
            var s = e(t, r, o);
            if (!s) return null;
            for (var c = i(s), l = 1, u = 0; u < c.length; u++) {
              var d = c[u],
                p = d[0];
              if (p >= a) {
                var g = n(0, d);
                return g.rankRange[0] = l, g
              }
              l = p + 1
            }
            if (c[c.length - 1][0] < 0) {
              var f = n(0, c[c.length - 1]);
              return f.rankRange = [l], f
            }
            return null
          }, t.sortRankCfg = i, t.transRankCfg = n
        }(e.RANK || (e.RANK = {}))
    }(t.ACT || (t.ACT = {}))
  }(n || (n = {})),
  function(t) {
    ! function(t) {
      var e, i = function() {
        function t() {
          this._wordsMap = {}, this._maxSkipBit = 0, this._prefixTree = {}, this._funnyReplacements = ["*"], this._autoIgnoreSpace = !0
        }
        return t.prototype.setAutoIgnoreSpace = function(t) {
          this._autoIgnoreSpace = t
        }, t.prototype.getAutoIgnoreSpace = function() {
          return this._autoIgnoreSpace
        }, t.prototype.setDefaultMaxSkipBit = function(t) {
          this._maxSkipBit = t
        }, t.prototype._preprocessString = function(t) {
          return this._autoIgnoreSpace ? t.replace(/\s+/g, "") : t
        }, t.prototype.registerWords = function(t) {
          for (var e = 0, r = t.length; e < r; ++e) {
            var i = t[e];
            if (i && 0 !== i.length) {
              var n = i.toLowerCase();
              this._wordsMap[n] || (this._wordsMap[n] = i, this._buildPrefixTree(n))
            }
          }
        }, t.prototype._buildPrefixTree = function(t) {
          for (var e = this._prefixTree, r = 0, i = t.length; r < i; ++r) {
            var n = t[r];
            e[n] || (e[n] = {}), e = e[n], r === t.length - 1 && (e.__end__ = !0, e.__word__ = t)
          }
        }, t.prototype.checkWords = function(t, e) {
          void 0 === e && (e = this._maxSkipBit);
          for (var r = 0, i = t.length; r < i; ++r) {
            var n = t[r];
            if (this.check(n, e)) return !0
          }
          return !1
        }, t.prototype.check = function(t, e) {
          if (void 0 === e && (e = this._maxSkipBit), !t || 0 === t.length) return !1;
          var r = this._preprocessString(t);
          if (!r || 0 === r.length) return !1;
          for (var i = r.toLowerCase(), n = i.length, o = 0; o < n; ++o)
            if (this._checkFromPositionWithTree(i, o, e)) return !0;
          return !1
        }, t.prototype._checkFromPositionWithTree = function(t, e, r) {
          for (var i = t.length, n = e; n < i; ++n)
            if (this._matchWithTree(t, n, r)) return !0;
          return !1
        }, t.prototype._matchWithTree = function(t, e, r) {
          for (var i = t.length, n = this._prefixTree, o = e, a = 0; o < i;) {
            var s = t[o];
            if (n[s]) {
              if (++o, a = 0, (n = n[s]).__end__) return !0
            } else {
              if (!(a < r)) return !1;
              ++a, ++o
            }
          }
          return !1
        }, t.prototype.replace = function(t, e, r) {
          if (void 0 === e && (e = this._maxSkipBit), void 0 === r && (r = "*"), !t || 0 === t.length) return t;
          var i = this._preprocessString(t);
          if (!i || 0 === i.length) return t;
          for (var n = i.toLowerCase(), o = n.length, a = [], s = 0; s < o;) {
            var c = this._findMatchWithTree(n, s, e);
            if (c) {
              for (var l = s; l < c.startPos; ++l) a.push(i[l]);
              if ("*" === r) {
                var u = this._funnyReplacements[Math.floor(Math.random() * this._funnyReplacements.length)];
                a.push(u)
              } else a.push(r);
              s = c.endPos
            } else a.push(i[s]), ++s
          }
          return a.join("")
        }, t.prototype._findMatchWithTree = function(t, e, r) {
          for (var i = t.length, n = null, o = e; o < i; ++o) {
            var a = this._findMatchFromPositionWithTree(t, o, r);
            a && (!n || a.endPos - a.startPos > n.endPos - n.startPos) && (n = a)
          }
          return n
        }, t.prototype._findMatchFromPositionWithTree = function(t, e, r) {
          for (var i = t.length, n = this._prefixTree, o = e, a = 0, s = e; o < i;) {
            var c = t[o];
            if (n[c]) {
              if (n === this._prefixTree && (s = o), ++o, a = 0, (n = n[c]).__end__) return {
                word: n.__word__,
                startPos: s,
                endPos: o
              }
            } else {
              if (!(a < r)) return null;
              ++a, ++o
            }
          }
          return null
        }, t.prototype.clearWords = function() {
          for (var t in this._wordsMap) delete this._wordsMap[t];
          for (var e in this._prefixTree) delete this._prefixTree[e]
        }, t.prototype.getWordCount = function() {
          var t = 0;
          for (var e in this._wordsMap) ++t;
          return t
        }, t.prototype.addFunnyReplacement = function(t) {
          this._funnyReplacements.push(t)
        }, t.prototype.hasWord = function(t) {
          return !!this._wordsMap[t.toLowerCase()]
        }, t.prototype.removeWord = function(t) {
          var e = t.toLowerCase();
          this._wordsMap[e] && (delete this._wordsMap[e], this._rebuildPrefixTree())
        }, t.prototype._rebuildPrefixTree = function() {
          for (var t in this._prefixTree) delete this._prefixTree[t];
          for (var e in this._wordsMap) this._buildPrefixTree(e)
        }, t.prototype.debugPrefixTree = function() {
          console.log("前缀树结构:", JSON.stringify(this._prefixTree, null, 2))
        }, t
      }();

      function n(t) {
        var e = new i;
        return t && e.registerWords(t()), e
      }

      function o() {
        var t = n((function() {
          var t = [];
          return r.D.each("c_sensitiveWord", (function(e) {
            e.isAdTrick && t.push(e.word)
          })), t
        }));
        return t.setDefaultMaxSkipBit(3), t
      }
      t.EasySensitive = i, s(i.prototype, "G.UT_STR.EasySensitive"), t.createEasySensitive = n, t.createAdTrickChecker = o, t.hasAdTrickWords = function(t, r) {
        return e || (e = o()), e.checkWords(t, r)
      }, t.testSenssitiveWords = function() {
        e || (e = o()), e.debugPrefixTree(), console.log("=== 测试自动忽略空格功能（默认开启）===");
        for (var t = 0; t < 5; t++) console.log("check: " + t), console.log(e.replace("代充", t)), console.log(e.replace("代 充", t)), console.log(e.replace("代  充", t)), console.log(e.replace("我有代*充", t)), console.log(e.replace("我有代 * 充", t)), console.log(e.replace("我有代*充dsf", t)), console.log(e.replace("我有代什充dsf", t)), console.log(e.replace("我有加1我22扣333扣dsf", t)), console.log(e.replace("我有加1我22扣333扣dsf我有代什充dsf我有代*充", t));
        for (var i = r.DATE.now(), n = 0; n < 1e4; n++)
          for (var a = 0; a < 5; a++) e.check("代充", a), e.replace("我有代*充", a), e.replace("我有代*充dsf", a), e.replace("我有代什充dsf", a), e.replace("我有加1我22扣333扣dsf", a);
        console.log("cost time: " + (r.DATE.now() - i) + "ms")
      }
    }(t.UT_STR || (t.UT_STR = {}))
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function r() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(r, e), r.prototype.request2 = function() {
        for (var r = [], i = 0; i < arguments.length; i++) r[i] = arguments[i];
        var n = r[0],
          o = r[1],
          a = r[2],
          s = r[3],
          c = r[4];
        if (!t.IFACELIMIT.ifaceLimitMgr.hasCfg(n)) return e.prototype.request2.apply(this, r);
        var l = "function" == typeof s,
          u = l ? s : null;
        l || (c = s);
        var d = t.IFACELIMIT.ifaceLimitMgr.packRequest(n, o, a, u, c);
        d && e.prototype.request2.call(this, n, o, d.onSuccess, d.onError, d.ctx)
      }, r
    }(r.BaseCtrl);
    t.BaseCtrl = e, s(e.prototype, "G.BaseCtrl")
  }(n || (n = {})),
  function(t) {
    var e, i;
    e = t.IFACELIMIT || (t.IFACELIMIT = {}), i = function(e) {
      function i() {
        var t = this;
        return (t = e.apply(this, arguments) || this)._cfgMap = {}, t._staticsMap = {}, t
      }
      return c(i, e), i.prototype.init = function(t) {
        this._cfgMap = t || {}, this._staticsMap = {}
      }, i.prototype.hasCfg = function(t) {
        return !!this.getCfg(t)
      }, i.prototype.getCfg = function(t) {
        var e = this._cfgMap[t];
        return void 0 !== e ? e : this._cfgMap["*"]
      }, i.prototype.packRequest = function(t, e, i, n, o) {
        var a = this,
          s = a.getCfg(t),
          c = a._getStatics(t, e);
        if (c.reqHist.length >= s.limit) return a._procCbErr(t, c, s, i, n, o), null;
        var l = r.DATE.now();
        return c.reqHist.push(l), {
          onSuccess: function() {
            for (var r = [], n = 0; n < arguments.length; n++) r[n] = arguments[n];
            return a._procCbSuccess(t, e, r, l, i, o)
          },
          onError: n,
          ctx: o
        }
      }, i.prototype._getStatics = function(t, e, r) {
        if (!(r = r || this.getCfg(t))) return null;
        var i = r.ignoreParams ? "*" : JSON.stringify(e),
          n = this._staticsMap[t] = this._staticsMap[t] || {},
          o = n[i] = n[i] || {
            reqHist: []
          };
        return o.reqHist = this._filterReqHist(o.reqHist, r), o.reqHist.length || delete o.cacheCbData, o
      }, i.prototype._filterReqHist = function(t, e) {
        var i = r.DATE.now() - e.time;
        return t.filter((function(t) {
          return t >= i
        }))
      }, i.prototype._procCbErr = function(e, i, n, o, a, s) {
        if (n.errCbData) o && o.call(s, n.errCbData, e);
        else if (n.dataKeys && i.cacheCbData) o && o.call(s, i.cacheCbData, e);
        else {
          var c = n.errCode || 263;
          r.MSG.show(c), a && a.call(s, t.genMsg(c), e)
        }
        i.skipTimes = (i.skipTimes || 0) + 1
      }, i.prototype._procCbSuccess = function(t, e, r, i, n, o) {
        var a = this,
          s = a.getCfg(t);
        if (s) {
          var c = a._getStatics(t, e, s);
          c && c.reqHist.indexOf(i) >= 0 && s.dataKeys && s.dataKeys.length && (c.cacheCbData = a._calcCacheData(r[0], s.dataKeys))
        }
        return n && n.call.apply(n, __spreadArrays([o], r))
      }, i.prototype._calcCacheData = function(t, e) {
        var r = {};
        if (!t) return r;
        for (var i = 0, n = e.length; i < n; ++i)
          for (var o = e[i].split("."), a = t, s = r, c = 0, l = o.length; c < l && void 0 !== a; ++c) c && (s = s[o[c - 1]] = s[o[c - 1]] || {}), a = a[o[c]], c === l - 1 && (s[o[c]] = a);
        return r
      }, i
    }(r.Emitter), e.IfaceLimitMgr = i, s(i.prototype, "G.IFACELIMIT.IfaceLimitMgr"), e.ifaceLimitMgr = new i
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e
    }(r.BaseMgr);
    t.BaseMgr = e, s(e.prototype, "G.BaseMgr")
  }(n || (n = {})),
  function(t) {
    ! function(t) {
      t.onV("default_fontFamily")
    }(t.PROJ || (t.PROJ = {}))
  }(r || (r = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype._onBindEvents_b = function() {
        e.prototype._onBindEvents_b.call(this);
        var t = this,
          i = t.loginMgr.cnnMgr;
        t.onEmitter(t.sdk, "ON_LOGIN_SUCCESS", (function(e) {
          e.$accTot && e.acc && (e.data = e.acc);
          var i = r.DS.deCode(e, "G.ISyncData", !0);
          console.log(i), t.handleSyncData("", {}, i)
        })), t.onEmitter(i, "ON_BEFORE_LOGIN", t._initBeforeEnterGame), t.onEmitter(i, "ON_LOGIN", t._doEnterGame)
      }, i.prototype.createRedCtrl = function(e, i) {
        var n = new t.RedCtrl;
        return n.name = e, n.gMgr = this, i || r.RED.mgr.register(n), n
      }, i.prototype.createRedCtrlList = function(t, e) {
        for (var r = 0, i = t.length; r < i; r++) {
          var n = t[r];
          this.createRedCtrl(n, e)
        }
      }, i.prototype.dtor_b = function() {
        e.prototype.dtor_b.call(this), r.RED.mgr.reset(!0)
      }, i
    }(r.GMgr);
    t.GMgr = e, s(e.prototype, "G.GMgr"), r.__GMgrClass = e, t.getGMgr = function() {
      return r.getGMgr()
    }
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype._onGMgrBound = function(t) {
        var e = this.netMgr;
        this.onEmitter(e, "error", this._onNetErr), this.onEmitter(e, "close", this._onNetErr), this.onEmitter(r.lifecycle, "ON_FOREGROUND", this._onForeground)
      }, e.prototype.setUserKicked = function(t, e) {
        var i, n = this.__class;
        1 === e ? (i = n.MSG_MAINTENANCE, r.MSG.show({
          type: 91002,
          msg: i,
          cntChg: !0
        })) : (i = t ? n.MSG_KICK_BY_SERVER : n.MSG_KICK_BY_SELF, r.MSG.show({
          type: 90001,
          msg: i,
          cntChg: !0
        })), this.stop()
      }, e.prototype._onForeground = function() {
        var t = this;
        !t.hasLogon || t.connected || t.reLoginMsgDlg || t._connect1()
      }, e.prototype._onNetErr = function() {
        var t = this,
          e = r.DATE.now();
        if (!(t._lastReconnectMs && e - t._lastReconnectMs < 10)) {
          if (t.connected) {
            if (t.connected = !1, t.emit("ON_DISCONNECTED"), t._offHeartTick(), r.isBackground) return;
            t._connect1()
          } else t.netMgr.net = null;
          t._flag = !1
        }
      }, e.prototype._connect1 = function() {
        r.JH.show(), this.reLogin(0, (function(t) {
          1 == t && r.MSG.show(91e3), r.JH.reset()
        }))
      }, e.prototype._connect = function(t, e) {
        for (var i = this, n = [], o = 0, a = t.length; o < a; o++) {
          var s = t[o];
          n.push({
            host: s.host,
            port: s.port,
            port_ssl: s.port_ssl,
            count: s.count,
            status: s.status,
            idx: s.idx
          })
        }
        var c = {
          aid: this.accCtrl.id,
          netMgr: this.gMgr.gsMgr,
          gsInfoList: n,
          cb: function(t, n) {
            return (n = n || {}).gsInfo && (i.lastGsInfo = r.NET.helper.transGsInfo2Src(n.gsInfo)), e(t, n.net)
          },
          onBeforeConnect: function(t) {
            console.log("onBeforeConnect---\x3e>>", t)
          },
          onSingleConnectResult: function(t, e) {
            console.log("onSingleConnectResult---\x3e>>", t, e)
          }
        };
        r.NET.helper.connectGs(c)
      }, e.prototype.onGetSelectedGsIdxInfo = function(t) {
        this._getSelectedGsIdxInfo = t
      }, e.prototype.onCheckBwMenu = function(t) {
        this._checkBwMenu = t
      }, e.prototype.onGetGsInfoList = function(t) {
        this._onGetGsInfoList = t
      }, e.prototype._getGsInfoList = function(t, e, r) {
        var i = this,
          n = i.lastGsInfo,
          o = i.gMgr.gsInfoMgr;
        if (n) {
          if (o.data.selectedIdx == n.idx) return e([n]);
          i.lastGsInfo = null
        }
        if (!this._onGetGsInfoList) return r("未注册onGetGsInfoList");
        this._onGetGsInfoList(t, e, r)
      }, e.prototype.connect = function(t) {
        var e = this,
          i = e.__class,
          n = i.MSG_CONNECT_FAILED,
          o = null == e._getSelectedGsIdxInfo ? null : e._getSelectedGsIdxInfo();
        if (!o) return t(n);
        var a = e.netMgr.net;
        if (a) {
          if (a.__gsIdx == o.idx) return e.netMgr.net = a, t();
          e.netMgr.net = null
        }
        if ((o.status <= 0 || o.isClose || !o.visible) && (!e._checkBwMenu || !e._checkBwMenu())) return r.MSG.show(o.maintenance || i.MSG_MAINTENANCE), t(n);
        e._getGsInfoList(o, (function(r) {
          e._connect(r, (function(r, i) {
            if (r) return t(r);
            i && (i.__gsIdx = o.idx), e.netMgr.net = i, t()
          }))
        }), t)
      }, e.prototype._clearInterval = function(t) {
        this.clearInterval(t)
      }, e.prototype._setInterval = function(t, e) {
        return this.setInterval(t, this, e)
      }, e.prototype._getUrl = function(t) {
        return r.PROJ.isHttps ? r.STR.fmt("wss://%s:%s", t.host, t.port_ssl) : r.STR.fmt("ws://%s:%s", t.host, t.port)
      }, e.prototype._connectGs = function(t, e, i, n) {
        if (i) {
          var o = this,
            a = new r.NET.WebSocketNet,
            s = o._getUrl(i);
          i.url = a.url = s, t[a.url] = a, i.startMs = r.DATE.now(), a.on("connect", function() {
            if (a.un("error", n), o._flag) return delete t[a.url], void a.socket.close();
            i.delay = r.DATE.now() - i.startMs, e.push(i)
          }.bind(i)), a.on("error", n), a.connect()
        }
      }, e.prototype.onDoReLogin = function(t) {
        this._doReLogin = t
      }, e.prototype._reLogin = function(t) {
        var e = this;
        e._doReLogin((function(r, i) {
          r || (e.connected = !0, e.netMgr.resume(), e._startHeartTick(), e.reLoginMsgDlg && (e.reLoginMsgDlg.close(), e.reLoginMsgDlg = null), e.emit("ON_RECONNECTED")), t(r, i)
        }))
      }, e.prototype.reLogin = function(t, e) {
        var r = this;
        r.netMgr.pause(), r.netMgr.net = null, t < 2 ? r.connect((function(i) {
          i ? r.reLogin(t + 1, e) : r._reLogin((function(t, i) {
            t || r.emit("ON_RE_LOGIN", i), e(t)
          }))
        })) : e(1)
      }, e.prototype.onDoLogin = function(t) {
        this._doLogin = t
      }, e.prototype.doConnect = function(t) {
        var e = this,
          i = e.__class,
          n = null == e._getSelectedGsIdxInfo ? null : e._getSelectedGsIdxInfo();
        if (n)
          if (!(n.status <= 0 || n.isClose) && n.visible || e._checkBwMenu && e._checkBwMenu()) e.connect(t);
          else {
            var o = n.maintenance || i.MSG_MAINTENANCE;
            t ? t(o) : r.MSG.show(o)
          }
        else t ? t(i.MSG_SELECT_GS_PLAESE) : r.MSG.show(i.MSG_SELECT_GS_PLAESE)
      }, e.prototype.login = function(t) {
        var e = this;
        e.emit("ON_BEFORE_LOGIN"), e.doConnect((function(r) {
          if (r) return t(r);
          e._doLogin((function(r, i) {
            e._doAfterEnter(r, i, !1, t)
          }))
        }))
      }, e.prototype.onDoCreateUsr = function(t) {
        this._doCreateUsr = t
      }, e.prototype.createUsr = function(t) {
        var e = this;
        e.emit("ON_BEFORE_LOGIN"), e.doConnect((function(r) {
          if (r) return t(r);
          e._doCreateUsr((function(r, i) {
            e._doAfterEnter(r, i, !0, t)
          }))
        }))
      }, e.prototype._doAfterEnter = function(t, e, i, n) {
        var o = this;
        t || !e.$usrTot || r.OBJ.isEmpty(e.$usrTot.data) || (o.connected = !0, o.hasLogon = !0, i && o.emit("ON_CREATE_USR"), o.emit("ON_LOGIN"), o._startHeartTick()), n && n(t, e)
      }, e.prototype._startHeartTick = function() {
        this.clearInterval(this._intervalId_heartTick), this._intervalId_heartTick = this.setInterval(this._onHeartTick, this, 6e4)
      }, e.prototype._offHeartTick = function() {
        this.clearInterval(this._intervalId_heartTick), this.clearInterval(this._intervalId_heartTick_1), this.clearInterval(this._intervalId_heartTick_3)
      }, e.prototype._onHeartTick = function() {
        this.emit("ON_HEART_TICK")
      }, e.prototype.stop = function() {
        this._stopped = !0, this._offHeartTick(), this.netMgr.pause()
      }, e.prototype.onMsgDlg_90000 = function(t) {
        var e = this;
        r.MSG.register(9e4, (function(i) {
          return e._stopped ? null : (e.stop(), i.msg = r.D.get("c_msgCode", 9e4).text, i.code = 9e4, i.on(r.MSG.Msg.ON_OK, (function() {
            r.SYS.api.run("reloadGame", {})
          })), t(i))
        }))
      }, e.prototype.onMsgDlg_90001 = function(t) {
        var e = this;
        r.MSG.register(90001, (function(i) {
          return e._stopped ? null : (e.stop(), i.msg = r.D.get("c_msgCode", i.msg).text, i.code = 90001, i.on(r.MSG.Msg.ON_OK, (function() {
            r.SYS.api.run("reloadGame", {})
          })), t(i))
        }))
      }, e.prototype.onMsgDlg_90002 = function(t) {
        r.MSG.register(90002, (function(e) {
          return e.code = 90002, e.msg = r.D.get("c_msgCode", 90002).text, t(e)
        }))
      }, e.prototype.onMsgDlg_90003 = function(t) {
        r.MSG.register(90003, (function(e) {
          return e.code = 90003, e.msg = r.D.get("c_msgCode", 90003).text, t(e)
        }))
      }, e.prototype.onMsgDlg_90004 = function(t) {
        r.MSG.register(90004, (function(e) {
          return e.code = 90004, e.msg = r.D.get("c_msgCode", 90004).text, t(e)
        }))
      }, e.prototype.onMsgDlg_90005 = function(t) {
        r.MSG.register(90005, (function(e) {
          return e.code = 90005, e.msg = r.D.get("c_msgCode", 90005).text, t(e)
        }))
      }, e.prototype.onMsgDlg_91000 = function(t) {
        var e = this;
        r.MSG.register(91e3, (function(i) {
          if (e._stopped) return null;
          if (e._reLoginMsgDlg) return null;
          var n = r.DATE.now();
          return i.code = 91e3, i.msg = r.D.get("c_msgCode", 91e3).text, i.on(r.MSG.Msg.ON_OK, (function() {
            if (r.DATE.now() - n >= 3e5) return r.MSG.show(92e3);
            var t = r.JH.show();
            e.reLogin(1, (function(i) {
              e._reLoginMsgDlg = !1, r.JH.close(t), i && r.MSG.show(92e3)
            }))
          })), e._reLoginMsgDlg = !0, t(i)
        }))
      }, e.prototype.onMsgDlg_92000 = function(t) {
        var e = this;
        r.MSG.registerByCode(92e3, (function(i) {
          return e._stopped ? null : (e.stop(), i.code = 92e3, i.msg = r.D.get("c_msgCode", 92e3).text, i.on(r.MSG.Msg.ON_OK, (function() {
            r.SYS.api.run("reloadGame", {})
          })), t(i))
        }))
      }, e.prototype.onMsgDlg_91002 = function(t) {
        var e = this;
        r.MSG.register(91002, (function(i) {
          return e._stopped ? null : (e.stop(), i.msg = r.D.get("c_msgCode", 91002).text, i.code = 91002, i.on(r.MSG.Msg.ON_OK, (function() {
            r.SYS.api.run("reloadGame", {})
          })), t(i))
        }))
      }, e.prototype.onMsgDlg_90040 = function(t) {
        r.MSG.register(90040, (function(e) {
          return e.code = 90040, e.msg = r.D.get("c_msgCode", 90040).text, t(e)
        }))
      }, e.prototype.onMsgDlg_90041 = function(t) {
        r.MSG.register(90041, (function(e) {
          return e.code = 90041, e.msg = r.D.get("c_msgCode", 90041).text, t(e)
        }))
      }, e.prototype.onMsgDlg_90042 = function(t) {
        r.MSG.register(90042, (function(e) {
          return e.code = 90042, e.msg = r.D.get("c_msgCode", 90042).text, t(e)
        }))
      }, e.prototype.dtor = function() {
        this._clearInterval(this._intervalId4Gs), this._offHeartTick()
      }, e
    }(t.BaseCtrl);
    e.MSG_CONNECT_FAILED = 91001, e.MSG_MAINTENANCE = 91002, e.MSG_SELECT_GS_PLAESE = 91003, e.MSG_CONNECT_SERVER_FAILED = 91004, e.MSG_KICK_BY_SERVER = 91005, e.MSG_KICK_BY_SELF = 91006, t.CnnMgr = e, s(e.prototype, "G.CnnMgr"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        var e = this;
        return (e = t.apply(this, arguments) || this).version = "", e
      }
      return c(e, t), Object.defineProperty(e.prototype, "gsIdxInfo", {
        get: function() {
          var t = this.gMgr,
            e = t.cnnMgr.lastGsInfo;
          return e ? t.gsInfoMgr.getMb(e.idx) : null
        },
        enumerable: !1,
        configurable: !0
      }), e.prototype.ctor = function() {
        this._onSyncDataOrder = 100
      }, e.prototype._syncOther = function(t) {
        if (t) {
          var e = this.gMgr;
          t.ms_sto && (r.DATE.__standardTimezoneOffsetMs = t.ms_sto), t.dst && r.DATE.setStandardDST(t.dst), t.ms && r.DATE.setStandard(t.ms), t.ver && (this.version = t.ver), t.token && e.gsMgr.net && (e.gsMgr.net.token = t.token)
        }
      }, e.prototype._onSyncData = function(t) {
        this._syncOther(t.$other)
      }, e
    }(t.BaseCtrl);
    t.HelperCtrl = e, s(e.prototype, "G.HelperCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.update = function(t) {
        var e, i = this;
        if (i.d.l) {
          e = i.d.l.concat();
          for (var n = 0, o = t.length; n < o; n++) {
            var a = t[n],
              s = i.getData(a);
            s ? r.OBJ.merge(s, a) : e.push(a)
          }
        } else e = t;
        i.setData({
          l: e
        })
      }, e.prototype.del = function(t) {
        for (var e = this, r = (e.d.l || []).concat(), i = r.length - 1; i >= 0; i--) {
          var n = r[i],
            o = e.pKey;
          if (o && t[o]) {
            if (n[o] == t[o]) {
              r.splice(i, 1);
              break
            }
          } else {
            for (var a = e.keys.length - 1; a >= 0; a--) {
              var s = e.keys[a];
              if (t[s] != n[s]) {
                n = null;
                break
              }
            }
            if (n) {
              r.splice(i, 1);
              break
            }
          }
        }
        e.setData({
          l: r
        })
      }, e.prototype.getData = function(t) {
        for (var e = this, r = e.d.l.length - 1; r >= 0; r--) {
          var i = e.d.l[r],
            n = e.pKey;
          if (n && t[n]) {
            if (i[n] == t[n]) return i
          } else {
            for (var o = e.keys.length - 1; o >= 0; o--) {
              var a = e.keys[o];
              if (t[a] != i[a]) {
                i = null;
                break
              }
            }
            if (i) return i
          }
        }
        return null
      }, e
    }(r.Emitter);
    t.MutiKeyMgr = e, s(e.prototype, "G.MutiKeyMgr")
  }(n || (n = {})),
  function(t) {
    r.RED.setItemCountGetter((function(t, e) {
      var r = e.usrCtrl;
      return r ? r.getItemNum(t) : 0
    }));
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e
    }(r.RED.RedCtrl);
    t.RedCtrl = e, s(e.prototype, "G.RedCtrl"), r.__define(e.prototype, "usrCtrl", (function() {
      var t = this.gMgr;
      return t && t.usrCtrl
    }), (function() {}))
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor = function() {
        this._onSyncDataOrder = 6
      }, e.prototype._onSyncData = function(t) {
        var e = t.$accTot;
        t.acc && ((e = e || {}).data = t.acc), e && e.data && this.setData(e.data)
      }, e.prototype.hasUser = function() {
        var t = this.data.gsIdxList;
        return t && t.length > 0
      }, e
    }(t.BaseCtrl);
    t.AccCtrl = e, s(e.prototype, "G.AccCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function n() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(n, e), n.prototype.ctor_b = function() {
        this._onSyncDataOrder = 7
      }, n.prototype._onSyncData = function(t, e) {
        o(), this.jsPatchLoad(t)
      }, n.prototype._onGMgrReady_a = function(t) {
        if (t) {
          var e = this;
          t.notifyCtrl.on("jsPatchLoad", (function(t) {
            var r = t.data;
            o(), e.jsPatchLoad(r)
          })), t.notifyCtrl.on("jsPatchUnload", (function(t) {
            var e = t.data;
            e && e.$other && e.$other.$patchList && e.$other.$patchList.length && (i() ? r.INTERPRETER.patchMgr.unloadPatch(e.$other.$patchList[0].key) : console.warn("没有patchMgr，不进行补丁卸载"))
          })), t.notifyCtrl.on("jsPatchUnloadAll", (function(t) {
            i() ? r.INTERPRETER.patchMgr.unloadAllPatch() : console.warn("没有patchMgr，不进行补丁全部卸载")
          }));
          var n = t.sdk;
          n && n.on("ON_AFTER_SDK_LOGIN", (function(t) {
            t.clientVersion = r.PROJ.version
          }))
        }
      }, n.prototype.jsPatchLoad = function(e) {
        if (i() && e.$other && e.$other.$patchList && e.$other.$patchList.length > 0)
          for (var n = e.$other.$patchList || [], o = this.gMgr && this.gMgr.accCtrl && this.gMgr.accCtrl.data ? this.gMgr.accCtrl.data.id : 0, a = 0, s = n; a < s.length; a++) {
            var c = s[a];
            r.PROJ.version == c.clientVersion && (c.aidList && c.aidList.length > 0 && -1 == c.aidList.indexOf(o) || r.INTERPRETER.patchMgr.loadPatch(c, (function(e, r) {
              e && t.error("加载补丁失败:" + e), r && r.done && t.log("加载补丁成功")
            })))
          }
      }, n
    }(t.BaseCtrl);

    function i() {
      return !!(r && r.INTERPRETER && r.INTERPRETER.patchMgr)
    }
    t.PatchCtrl = e, s(e.prototype, "G.PatchCtrl"), t.GMgr.register(e);
    var n = !1;

    function o() {
      n || (n = !0)
    }
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor = function() {
        this._map = {}, this._onSyncDataOrder = 5
      }, e.prototype._onSyncData = function(t) {
        t.$bws && this.updateList(t.$bws)
      }, e.prototype.updateList = function(t) {
        for (var e = this._map, r = 0, i = t.length; r < i; r++) {
          var n = t[r],
            o = e[n.type] = e[n.type] || {},
            a = o[n.func] = o[n.func] || {};
          (a[n.type] = a[n.type] || {})[n.v] = n
        }
      }, e.prototype._check = function(t, e, i, n) {
        var o = this._map[t];
        if (!o) return !1;
        var a = o[e];
        if (!a) return !1;
        var s = a[i];
        if (!s) return !1;
        var c = s[n];
        return !(!c || c.invalidTime && r.DATE.getTime(r.DATE.date(c.invalidTime)) < r.DATE.now() && (delete s[n], 1))
      }, e.prototype.pass = function(t, e, r) {
        return !!this._check(1, t, e, r) || !this._check(0, t, e, r)
      }, e.prototype.isWhite = function(t, e, r) {
        return this._check(1, t, e, r)
      }, e
    }(t.BaseCtrl);
    t.BwMenuMgr = e, s(e.prototype, "G.BwMenuMgr"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this.mbIdKeys = ["rangeIdx"], this._onSyncDataOrder = 7
      }, e.prototype._onSyncData = function(t) {
        var e = t.$gsTot && t.$gsTot.gsRegionList;
        e && this.updateMbs(e)
      }, e
    }(t.BaseMgr);
    t.GsRegionMgr = e, s(e.prototype, "G.GsRegionMgr"), t.GMgr.register(e);
    var i = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 7, this.mbIdKeys = ["idx"]
      }, e.prototype._onSyncData = function(t) {
        var e = this,
          r = t.$gsTot;
        if (r) {
          var i = r.data;
          if (this.d.selectedIdx) i && delete i.selectedIdx;
          else if (r.data = i = r.data || {}, !i.selectedIdx) {
            var n = this.gMgr.accCtrl.d.lastGsIdx,
              o = r.list;
            if (n) i.selectedIdx = n;
            else if (o && o.length) {
              var a = e._randomDefaultGsInfo(o);
              i.selectedIdx = a && a.idx
            }
          }
          if (r.list)
            for (var s = 0, c = r.list; s < c.length; s++) {
              var l = c[s];
              l.dispStatus = l.isClose ? 0 : l.status
            }
          if (r.recomGsIdxList) {
            var u = e._recomGsIdxList = r.recomGsIdxList,
              d = r.list;
            if (o = e.gMgr.accCtrl.data, d && d.length && o && o.gsIdxList)
              for (var p = o.gsIdxList, g = 0, f = d; g < f.length; g++) {
                var h = f[g]; - 1 == u.indexOf(h.idx) && -1 == p.indexOf(h.idx) && p.push(h.idx)
              }
          }
          this.updateTot(r)
        }
      }, e.prototype._randomDefaultGsInfo = function(t) {
        for (var e = [], i = [], n = [], o = 0, a = t.length; o < a; o++) {
          var s = t[o];
          s && (s.weight ? (e.push(s.weight), i.push(s)) : n.push(s))
        }
        return i[r.NUM.calWeight(e)] || (n.length ? n[r.NUM.rand(n.length - 1)] : null)
      }, e.prototype.getGsInfoList = function(t, e) {
        this.success = !1, this._doGetGsInfoList(t, e)
      }, e.prototype._doGetGsInfoList = function(t, e) {
        var i = this,
          n = i.accCtrl.data,
          o = {
            aid: n.id,
            idx: i.data.selectedIdx,
            chnId: n.loginChnId || n.chnId
          };
        i.request2("gw.index.getGsInfoList", o, (function(e) {
          i.success = !0;
          var r = e.$gsTot;
          if (r) {
            var n = r.gsInfoList;
            if (n)
              for (var a = 0, s = n.length; a < s; a++) n[a].idx = o.idx
          }
          t.call(i, e)
        }), e);
        var a = i.setTimeout((function() {
          r.clearTimeout(a), i.success || r.isBackground || i._doGetGsInfoList(t, e)
        }), i, 5e3)
      }, e.prototype._getSortInfo = function() {
        for (var t = [], e = [], i = this.getMbs(), n = 0, o = i.length; n < o; n++) {
          var a = i[n];
          t.push(a), a.isNew && e.push(a)
        }
        return r.ARR.sort(t, "idx:desc"), r.ARR.sort(e, "idx:desc"), {
          maxIdx: t[0] ? t[0].idx : 0,
          list: t,
          newList: e
        }
      }, e.prototype.getGsIdxTabItemList = function() {
        var t = [],
          e = {
            page: 0,
            title: r.STR.trans("$@{com_lastLogin}")
          };
        t.push(e);
        var i = this._getSortInfo(),
          n = i.list;
        if (!n[0]) return t;
        var o = [];
        if (Math.floor(i.maxIdx / 1e4) >= 1)
          for (var a = Math.ceil(n.length / 20), s = 0; s < a; ++s) {
            var c = 20 * s + 1,
              l = {
                page: 1e4 * Math.floor(i.maxIdx / 1e4) + 20 * s,
                title: r.STR.fmt(r.STR.trans("$@{com_server}"), r.STR.fmt("%s-%s", c, c + 20 - 1))
              };
            o.push(l)
          } else {
            for (var u = 9999 === i.maxIdx, d = u ? n.length : i.maxIdx, p = Math.ceil(d / 20), g = 1; g <= p; ++g) {
              var f = 20 * (g - 1) + 1,
                h = {
                  page: g,
                  title: r.STR.fmt(r.STR.trans("$@{com_server}"), r.STR.fmt("%s-%s", f, f + 20 - 1))
                };
              o.push(h)
            }
            if (u) {
              var m = {
                page: -9999,
                title: r.STR.fmt("9999")
              };
              o.push(m)
            }
          }
        return r.ARR.sort(o, "page:desc"), o[0] && (o[0].isNew = !0), t.concat(o)
      }, e.prototype.getPageList = function(t) {
        var e = this,
          i = e.gMgr,
          n = e.getMbs(),
          o = 20 * (t - 1) + 1,
          a = o + 20; - 9999 == t && (a = 1 + (o = 9999)), Math.floor(t / 1e4) >= 1 && (a = (o = t + 1) + 20);
        var s = e.accCtrl.data,
          c = s.gsIdxList || [],
          l = [],
          u = i.bwMenuMgr.isWhite(3, 1, s.id);
        if (!t) {
          for (var d = 0; d < c.length; d++)
            for (var p = c[d], g = 0, f = n.length; g < f; g++) {
              var h = n[g],
                m = h.idx;
              if ((h.visible || u) && m == p && (l.push(h), 10 == l.length)) return l
            }
          return l
        }
        for (var y = 0, _ = n.length; y < _; y++) {
          var v = n[y],
            I = v.idx;
          (v.visible || u) && (e._recomGsIdxList && -1 == e._recomGsIdxList.indexOf(I) || (e._recomGsIdxList || I >= o && I < a) && l.push(v))
        }
        return r.ARR.sort(l, "idx:desc"), l
      }, e.prototype.getGsIdxInfoList = function(t) {
        var e = {
          aid: this.accCtrl.data.id,
          chnId: this.gMgr.sdk.getInitData().chnId
        };
        this._recomGsIdxList = null, this.request2("gw.index.getGsIdxInfoList", e, t)
      }, e.prototype.isWhite = function() {
        var t = this.gMgr.bwMenuMgr,
          e = this.gMgr.accCtrl.data,
          r = t.isWhite(3, 1, e.id);
        return r || (r = t.isWhite(3, 0, e.lIp)), r || (r = t.isWhite(3, 4, e.loginChnId || e.chnId)), r || (r = t.isWhite(4, 1, e.id)), r || (r = t.isWhite(4, 0, e.lIp)), r || (r = t.isWhite(4, 4, e.loginChnId || e.chnId)), r
      }, e.prototype.getOpenTimeLeft = function() {
        var t = this.data.selectedIdx;
        if (!t) return -1;
        var e = this.getMb(t);
        if (!e) return -1;
        var i = e.openTime;
        if (!i) return -1;
        var n = r.DATE.now(),
          o = Math.ceil((r.DATE.getTime(i) - n) / 1e3);
        return o > 0 ? o : 0
      }, e
    }(t.BaseMgr);
    t.GsInfoMgr = i, s(i.prototype, "G.GsInfoMgr"), t.GMgr.register(i)
  }(n || (n = {})),
  function(t) {
    var e;
    ! function(t) {
      ! function(t) {
        var e;
        t.registerAppendLoginArgs = function(t) {
          e = t
        }, t.appendLoginArgs = function(t) {
          e && e(t)
        }
      }(t.LoginMgr || (t.LoginMgr = {}))
    }(e = t.NS || (t.NS = {}));
    var i = function(i) {
      function n() {
        return null !== i && i.apply(this, arguments) || this
      }
      return c(n, i), Object.defineProperty(n.prototype, "cnnMgr", {
        get: function() {
          return this.gMgr.cnnMgr
        },
        enumerable: !1,
        configurable: !0
      }), n.prototype._onGMgrReady = function(e) {
        var i = this,
          n = e.gsInfoMgr,
          o = e.gsMgr,
          a = e.cnnMgr,
          s = {
            "gs.index.": ["createUsr", "login", "reLogin"]
          };
        for (var c in s)
          for (var l = s[c], u = 0, d = l.length; u < d; u++) o.setIgnorePaused(c + l[u]);
        a.onGetSelectedGsIdxInfo((function() {
          return n.getMb(n.d.selectedIdx)
        })), a.onGetGsInfoList((function(t, e, r) {
          n.getGsInfoList((function(t) {
            e(t.$gsTot.gsInfoList)
          }), r)
        })), a.onCheckBwMenu((function() {
          return e.bwMenuMgr.isWhite(3, 1, e.accCtrl.data.id)
        })), a.onDoReLogin((function(t) {
          i._enter(!0, i._initCacheMap, t)
        })), a.on("ON_HEART_TICK", (function() {
          i._heartTick()
        })), a.on("ON_RECONNECTED", (function() {
          r.emitter.emit("ReconnetctedGame")
        })), a.on("ON_CREATE_USR", (function() {})), o.onNotify("servicePaused", (function() {
          t.error("servicePaused")
        })), o.onNotify("serviceResumed", (function(e) {
          t.error("serviceResumed", e), e && e.toReLogin && i._enter(!0, {}, (function(e) {
            e && t.error(e)
          }))
        })), o.onNotify("serviceDisabled", (function() {
          t.error("serviceDisabled"), i._enter(!0, {}, (function(e) {
            e && t.error(e)
          }))
        }))
      }, Object.defineProperty(n.prototype, "sdkLoginData", {
        get: function() {
          var t = this.gMgr.sdk.getLoginData(),
            e = r.PROJ.cp_inviteaid,
            i = r.PROJ.cp_inviteuid;
          return e && i && (t.inviter || (t.inviter = {}), t.inviter.accountid = e, t.inviter.roleid = i), t
        },
        enumerable: !1,
        configurable: !0
      }), n.prototype.login = function(t) {
        var e = this.gMgr.sdk;
        if (e.token) return this._doLoginSuccess({});
        this._initSdkEvents(), e.checkLogin(t)
      }, n.prototype._initSdkEvents = function() {
        var t = this.gMgr.sdk;
        this.onEmitter(t, "ON_LOGIN_FAIL", this._doLoginFail), this.onEmitter(t, "ON_LOGIN_SUCCESS", this._doLoginSuccess)
      }, n.prototype._doLoginSuccess = function(t) {
        var e = this.gMgr.sdk;
        e.offAll("ON_LOGIN_FAIL"), e.offAll("ON_LOGIN_SUCCESS")
      }, n.prototype._doLoginFail = function() {
        var t = this.gMgr.sdk;
        t.offAll("ON_LOGIN_FAIL"), t.offAll("ON_LOGIN_SUCCESS")
      }, n.prototype.enter = function(t) {
        var e = this;
        e.cnnMgr.onDoLogin((function(t) {
          e._enter(!1, {}, t)
        })), e.cnnMgr.login(t)
      }, n.prototype._enter = function(t, i, n) {
        var o = this,
          a = o.gMgr,
          s = a.accCtrl,
          c = a.gsInfoMgr.d.selectedIdx,
          l = o._getEquipmentInfo() || {},
          u = o.gMgr.sdk.getAppInfo(),
          d = {
            aid: s.d.id,
            gsIdx: c,
            token: a.sdk.token,
            osType: "number" == typeof r.SYS.osType ? r.SYS.osType : 0,
            isNative: r.SYS.isNative,
            deviceId: l.deviceId,
            isSimulator: l.isSimulator ? 1 : 0,
            deviceInfo: {
              osType: r.SYS.os,
              deviceId: l.deviceId,
              isEmulator: l.isSimulator,
              osVersion: l.osVersion,
              brand: l.equipmentBrand,
              model: l.equipmentModel,
              networkType: l.netWorkType,
              sysLanguage: u.sysLanguage,
              screenWidthPx: l.screenWidth,
              screenHeightPx: l.screenHeight,
              deviceType: r.SYS.isMobile ? "Phone" : "PC",
              appVersion: u.appVersion
            }
          },
          p = o.sdkLoginData;
        p.inviter && (d.inviter = p.inviter), p.shareExt && (d.shareExt = p.shareExt), r.PROJ.version && (d.version = r.PROJ.version), e.LoginMgr.appendLoginArgs(d), o.request2(t ? "gs.index.reLogin" : "gs.index.login", d, (function(t) {
          var e = t.$usrTot,
            i = e ? e.data : null;
          e && e.isCreate && o._doSdkRoleCreate(t), o._doSdkRoleLogin(t), o.emit("ON_ENTER"), n(null, t), i && o.request2("gs.usr.lazySync", {}, (function() {
            r.emitter.emit("UsrLazyCb")
          }))
        }), n)
      }, n.prototype.createUsr = function(t, e, r, i, n, o) {
        var a = this;
        if (!e) return o(201);
        a.cnnMgr.onDoCreateUsr((function(o) {
          a._createUsr(t, e, r, i, n, o)
        })), a.cnnMgr.createUsr(o)
      }, n.prototype._createUsr = function(t, e, i, n, o, a) {
        var s = this,
          c = s.gMgr,
          l = c.accCtrl,
          u = c.gsInfoMgr.d.selectedIdx,
          d = {
            aid: l.d.id,
            gsIdx: u,
            token: c.sdk.token,
            isNative: r.SYS.isNative,
            nick: e,
            sex: i,
            ico: n,
            ext: o
          },
          p = s.sdkLoginData;
        p.inviter && (d.inviter = p.inviter), s.request2("gs.index.createUsr", d, (function(t) {
          s._doSdkRoleCreate(t), s._doSdkRoleLogin(t), a(null, t), s.request2("gs.usr.lazySync", {}, (function() {}))
        }), a)
      }, n.prototype._doSdkRoleCreate = function(e) {
        var r = {},
          i = e.$usrTot ? e.$usrTot.data : null;
        if (i) {
          var n = i.id,
            o = t.UT.getAid(n),
            a = t.UT.getGsIdx(n),
            s = this.gMgr.gsInfoMgr,
            c = s.getMb(s.d.selectedIdx);
          r.uid = n, r.did = i.did, r.aid = o, r.gsId = a, r.gsIdx = a, c && (r.gsName = c.name), r.nick = i.name, r.createTime = i.cTime, this.gMgr.sdk.report_roleCreate(r)
        }
      }, n.prototype._doSdkRoleLogin = function(e) {
        var r = {},
          i = e.$usrTot ? e.$usrTot.data : null;
        if (i) {
          var n = i.id,
            o = t.UT.getAid(n),
            a = t.UT.getGsIdx(n),
            s = this.gMgr.gsInfoMgr,
            c = s.getMb(s.d.selectedIdx);
          r.uid = n, r.did = i.did, r.aid = o, r.gsId = a, r.gsIdx = a, c && (r.gsName = c.name), r.nick = i.name, r.createTime = i.cTime, r.lvl = i.lvl, r.vip = i.vip, this.gMgr.sdk.report_roleLogin(r)
        }
      }, n.prototype._heartTick = function() {
        this.request2("gs.usr.heartTick", {}, (function() {}))
      }, n.prototype._getEquipmentInfo = function() {
        var t = this.gMgr && this.gMgr.sdk;
        if (!t) return null;
        var e = t.getAppInfo();
        return e && e.equipmentInfo
      }, n
    }(t.BaseCtrl);
    t.LoginMgr = i, s(i.prototype, "G.LoginMgr"), t.GMgr.register(i), r.ifaceJHMgr.set(["gs.usr.lazySync", "gs.usr.heartTick"], !1)
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function r() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(r, e), r.prototype.getList4Index = function(t, e) {
        var r = this.gMgr.gsInfoMgr.d.selectedIdx;
        r ? this.request2("gw.notice.getList4Index", {
          grpId: r || 0,
          types: [0],
          ids: [],
          chnId: this.gMgr.sdk.getInitData().chnId
        }, (function(e) {
          var r = e.$accTot;
          return t(r && r.noticeList)
        })) : t.call(e, null)
      }, r.prototype.getList4Gs = function(e, r, i) {
        var n = this.gMgr.usrCtrl.d.id;
        n ? this.request2("gw.notice.getList4Gs", {
          grpId: t.UT.getGsIdx(n) || 0,
          types: e,
          ids: [],
          chnId: this.gMgr.sdk.getInitData().chnId
        }, (function(t) {
          var e = t.$accTot;
          return r(e && e.noticeList)
        })) : r.call(i, null)
      }, r
    }(t.BaseCtrl);
    t.NoticeMgr = e, s(e.prototype, "G.NoticeMgr"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function() {
      function e(t) {
        this._src = t || {}, this._isBufferInfo = !!t.header
      }
      return Object.defineProperty(e.prototype, "isBufferInfo", {
        get: function() {
          return this._isBufferInfo
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(e.prototype, "data", {
        get: function() {
          var e = this._src;
          if (this._isBufferInfo) try {
            var i = e,
              n = i.header,
              o = i.body;
            return this._data = r.PKG.compiler.decodeBody(n, o)
          } catch (e) {
            return t.error("BstEvtWrapper#data error:", this._src), null
          }
          var a = e.content;
          if (!a) return null;
          if (this._data) return this._data;
          try {
            n = JSON.parse(a), o = e.dsName, this._data = o ? r.DS.deCode(n, o) : n
          } catch (e) {
            return t.error("BstEvtWrapper#data error:", a), null
          }
          return this._data
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(e.prototype, "name", {
        get: function() {
          return this._isBufferInfo ? this._src.header.i || this._src.header.t : this._src.name
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(e.prototype, "dsName", {
        get: function() {
          return this._isBufferInfo ? this._src.header.sn : this._src.dsName
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(e.prototype, "content", {
        get: function() {
          return this._isBufferInfo ? this._src : this._src.content
        },
        enumerable: !1,
        configurable: !0
      }), e
    }();
    t.BstEvtWrapper = e, s(e.prototype, "G.BstEvtWrapper");
    var i = function(t) {
      function i() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(i, t), i.prototype._onGMgrReady = function(t) {
        var i = this;
        t.gsMgr.onNotify("bst", (function(t) {
          if (t) {
            var r = new e(t);
            i._handleNotify(r)
          }
        })), t.gsMgr.on("package", (function(t, n) {
          if ("bst" == t.t) {
            var o = r.PKG.compiler.decodeHeader(n),
              a = new e(o);
            i._handleNotify(a)
          }
        }))
      }, i.prototype._handleNotify = function(t) {
        var e = this,
          r = t.name,
          i = t.dsName;
        if (r) {
          if ("syncClient" == r && "G.ISyncData" == i) e.gMgr.handleSyncData("notify." + r, {}, t.data);
          else if ("usr_kick" == r || "usr_kickAll" == r) {
            var n = e.gMgr.cnnMgr,
              o = !1,
              a = t.data,
              s = a && a.isClose || 0;
            a && a.isGM && (o = !0), "usr_kickAll" == r && (o = !0), n.setUserKicked(o, s)
          }
          e.emit(r, t)
        }
      }, i
    }(r.NotifyCtrl);
    t.NotifyCtrl = i, s(i.prototype, "G.NotifyCtrl"), t.GMgr.register(i)
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function r() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(r, e), r.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this.mbIdKeys = ["type"], this._onSyncDataOrder = 7
      }, r.prototype._onSyncData = function(e) {
        if (e && e.$gsTot && e.$gsTot.commonCfgs) {
          var r = e.$gsTot.commonCfgs;
          this.rmAllMbs(), this.updateMbs(r), t.IFACELIMIT.ifaceLimitMgr.init((this.getCommonCfg(4) || {}).ifaceLimit || {})
        }
      }, r.prototype.getCommonCfg = function(e) {
        var r = this.getMb(e);
        return r ? t.COMMON_CFG.getCfg(r) : null
      }, r
    }(t.BaseMgr);
    t.CommonCfgMgr = e, s(e.prototype, "G.CommonCfgMgr"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e;
    t.openCndMgr = new r.CfgHandlerMgr,
      function(e) {
        t.openCndMgr.register("$lvl", (function(e, r) {
          var i = e[0];
          return t.usrCtx.getProp(r.ctx, "lvl") >= i
        })), t.openCndMgr.register("$vip", (function(e, r) {
          var i = e[0];
          return t.usrCtx.getProp(r.ctx, "vip") >= i
        })), t.openCndMgr.register("$achPointHist", (function(e, r) {
          var i = e[0];
          return t.usrCtx.getProp(r.ctx, "ach_hist") >= i
        })), e.monitorInterval = 0
      }(e = t.CND || (t.CND = {}));
    var i = function(i) {
      function n() {
        var t = this;
        return (t = i.apply(this, arguments) || this)._syncDataMask = 0, t
      }
      return c(n, i), n.prototype.ctor_b = function() {
        i.prototype.ctor_b.call(this), this._map = {}
      }, n.prototype._onGMgrReady_b = function(t) {
        i.prototype._onGMgrReady_b.call(this, t), this.onEmitter(t.notifyCtrl, "open_refreshCfg4Client", this._onRefreshOpenCfg)
      }, n.prototype._onEnterGame_a = function(t) {
        this.startMonitor()
      }, n.prototype.getAllMods = function() {
        var t = [];
        for (var e in r.D.each("c_open", (function(e, r) {
            t.push(r)
          }), void 0, {}), this._map) t.push(e);
        return r.ARR.rmSame(t), t
      }, n.prototype._onRefreshOpenCfg = function(t) {
        var e = this,
          i = t.data,
          n = i && i.$usrTot && i.$usrTot.openMap;
        r.OBJ.isEmpty(n) || (e.update(n), e.emit("ON_CHANGED", Object.keys(n)), e.chgMods(Object.keys(n)))
      }, n.prototype.checkAndGetExt = function(t, e) {
        if (!e && !this.isOpened(t)) return null;
        var i = this._map[t];
        if (i) return i.ext || {};
        var n = r.D.get("c_open", t);
        if (!n) return null;
        if (!n.ext) return {};
        try {
          return JSON.parse(n.ext)
        } catch (t) {
          return console.error("解析ext失败：" + n.ext), {}
        }
      }, n.prototype.isOpened = function(t, i, n) {
        var o = this._map[t] || r.D.get("c_open", t);
        if (!o) return i && (i.failedMsg = [e.defaultFailedMsg]), !1;
        if (o.closed) return !1;
        if (!this._extCheck(o.ext)) return !1;
        var a = o.lvl,
          s = o.vip,
          c = o.isOr,
          l = o.isCndOr,
          u = o.cnd;
        return this.isOpened2(a, s, c, l, u, i, n)
      }, n.prototype._extCheck = function(t) {
        var e = this.gMgr && this.gMgr.usrCtrl && this.gMgr.usrCtrl.d && (this.gMgr.usrCtrl.d.loginChnId || this.gMgr.usrCtrl.d.chnId);
        if (!t) return !0;
        if ("string" == typeof t) try {
          t = JSON.parse(t)
        } catch (t) {
          return !0
        }
        return t.whiteChns ? t.whiteChns.indexOf(e) >= 0 : !t.blackChns || -1 == t.blackChns.indexOf(e)
      }, n.prototype.isOpened2 = function(t, r, i, n, o, a, s) {
        a = a || {};
        var c = [];
        if (null != t && c.push(["$lvl", t]), null != r && c.push(["$vip", r]), o) {
          var l = [n ? e.or : e.and].concat(o);
          c.push(l)
        }
        return this._checkCnds(!!i, c, {
          data: a,
          ctx: s
        })
      }, n.prototype.check = function(t, e, r, i) {
        return this._checkCnds(!!e, t, {
          data: r,
          ctx: i
        })
      }, n.prototype.checkIsOpen = function(t, r) {
        for (var i = 0, n = t.length; i < n; i++) t[i].splice(0, 0, e.and);
        return this.check(t, !0, r)
      }, n.prototype.update = function(t) {
        r.OBJ.merge(this._map, t)
      }, n.prototype._checkCnds = function(t, r, i) {
        var n = i.data = i.data || {
          failedMsg: []
        };
        i.ctx || (i.ctx = {}), n.failedMsg = [];
        var o = this._checkMultiCnd(t, r, i);
        return 0 == o.length || (o.splice(0, 0, t ? e.or : e.and), n.failedMsg = o, !1)
      }, n.prototype._check = function(i, n) {
        if (!i) return [];
        var o = [].concat(i),
          a = o[0];
        if (a == e.and || a == e.or) return this._checkCnds(a == e.or, o.slice(1), n) ? [] : n.data.failedMsg;
        var s = r.D.get("c_openCnd", a);
        if (!s) return console.error("unknown cnd:" + a), [e.defaultFailedMsg];
        if (0 == a.indexOf("$")) return t.openCndMgr.run(o, n) ? [] : e.getFailedMsg(s, o);
        for (var c = r.OBJ.clone(s.multi), l = 0, u = c.length; l < u; l++)
          for (var d = 1, p = c[l].length; d < p; d++) c[l][d] = o[parseInt(c[l][d]) + 1];
        var g = this._checkMultiCnd(s.isOr, c, n);
        return 0 == g.length ? [] : s.msgCode ? e.getFailedMsg(s, o) : (g.splice(0, 0, s.isOr ? e.or : e.and), g)
      }, n.prototype._checkMultiCnd = function(t, r, i) {
        if (!r || !r.length) return [];
        for (var n = [], o = 0, a = r.length; o < a; o++) {
          var s = r[o],
            c = this._check(s, i);
          if (t && !c.length) return [];
          if (t && n.push(c), !t && c.length && (n.push(c), !e.outAllFailedMsg)) break
        }
        return n
      }, n.prototype.testCnds = function(t, r) {
        void 0 === r && (r = !1);
        for (var i = this, n = e.cndTests(i.gMgr.usrCtrl.d.lvl, i.gMgr.usrCtrl.d.vip), o = {}, a = 0, s = n.length; a < s; a++) {
          var c = n[a],
            l = c[0],
            u = c[1],
            d = {
              ctx: r ? o : {},
              data: {}
            },
            p = i._checkCnds(l, u, d);
          if (p == c[2]) {
            if (t >= 3) continue;
            (t <= 1 || d.data.failedMsg && d.data.failedMsg.length) && console.log("====>测试条件passed", l ? "OR" : "AND", JSON.stringify(u))
          } else console.error("====>测试条件noPassed", l ? "OR" : "AND", JSON.stringify(u)), console.error("     测试结果：" + p + " 期望结果：" + c[2]);
          d.data.failedMsg && d.data.failedMsg.length && (console.error("     原始失败数据：", d.data.failedMsg), console.error("     序列化失败数据：", e.serializeFailedMsg(d.data.failedMsg)))
        }
      }, n.prototype._onSyncData = function(t) {
        r.OBJ.isEmpty(t) || this.chgData()
      }, n.prototype.startMonitor = function() {
        var t = this;
        if (e.monitorInterval) {
          t.setInterval((function() {
            t.tick()
          }), e.monitorInterval), t._monitor = {}, t._modInfo = {}, t._oldCtx = {};
          var r = t.getAllMods();
          t.chgMods(r, !1)
        }
      }, n.prototype.stop = function() {
        this._monitor = null
      }, n.prototype.tick = function() {
        var e = this;
        if (e._syncDataMask && !e.destroyed && (e._syncDataMask = 0, !r.OBJ.isEmpty(e._monitor))) try {
          var i = {},
            n = {};
          for (var o in e._monitor) {
            var a = t.usrCtx.getProp(i, o);
            if (e._oldCtx[o] != a) {
              e._oldCtx[o] = a;
              for (var s = 0, c = e._monitor[o].length; s < c; s++) n[e._monitor[o][s]] = !0
            }
          }
          e.chgMods(Object.keys(n))
        } catch (t) {
          console.error(t)
        }
      }, n.prototype.chgData = function() {
        this._monitor && (this._syncDataMask = 1)
      }, n.prototype.chgMods = function(t, e) {
        void 0 === e && (e = !0);
        var r = this;
        if (!e || r._monitor)
          for (var i = {}, n = 0, o = t.length; n < o; n++) {
            var a = t[n],
              s = !(!r._modInfo[a] || !r._modInfo[a].unlock);
            r._rmMod(a), i.__refMapH = {};
            var c = r.isOpened(a, void 0, i);
            if (c) r._modInfo[a] = {
              unlock: !0,
              keys: []
            };
            else {
              var l = [],
                u = i.__refMapH || {};
              for (var d in u) "number" == typeof i[d] && (l.push(d), r._monitor[d] = r._monitor[d] || [], r._monitor[d].push(a));
              r._modInfo[a] = {
                unlock: !1,
                keys: l
              }
            }
            e && s != c && (console.warn("模块解锁状态变化：" + a + " " + (s ? "开启" : "关闭") + "->" + (c ? "开启" : "关闭")), r.emit("ON_STATE_CHG", a, c, s))
          }
      }, n.prototype._rmMod = function(t) {
        var e = this;
        if (e._modInfo[t])
          for (var r = e._modInfo[t].keys || [], i = 0; i < r.length; i++) {
            var n = r[i],
              o = e._monitor[n].indexOf(t);
            o >= 0 && e._monitor[n].splice(o, 1), 0 == e._monitor[n].length && delete e._monitor[n]
          }
        delete e._modInfo[t]
      }, n
    }(t.BaseCtrl);
    t.OpenCtrl = i, s(i.prototype, "G.OpenCtrl"), t.GMgr.register(i)
  }(n || (n = {})),
  function(t) {
    var e;
    ! function(t) {
      ! function(t) {
        t.stateCalFunc = function(t) {
          var e = r.DATE.now() - r.DATE.date(t.d.hms).getTime();
          return t.d.online || e < 6e4 ? r.STR.trans("$@{com_online}") : e < 3e5 ? r.STR.fmt(r.STR.trans("$@{com_offline_m}"), 1) : e < 9e5 ? r.STR.fmt(r.STR.trans("$@{com_offline_m}"), 5) : e < 864e5 ? r.STR.fmt(r.STR.trans("$@{com_offline_m}"), 15) : e < 6048e5 ? r.STR.fmt(r.STR.trans("$@{com_offline_d}"), 1) : r.STR.fmt(r.STR.trans("$@{com_offline_d}"), 7)
        }
      }(t.OpptCtrl || (t.OpptCtrl = {}))
    }(e = t.NS || (t.NS = {})), t.opptExpireMs = 0;
    var i = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._mbClass = n, this.mbIdKeys = ["uid"], this._onSyncDataOrder = 61
      }, i.prototype._onSyncData = function(t) {
        t.opptTot && t.opptTot.oppt && !t.opptTot.skipUpdate && this.updateMbs(t.opptTot.oppt)
      }, i.prototype._onWashMbData_b = function(e) {
        e.expireTick || (e.expireTick = r.DATE.now() + Math.max(6e4, t.opptExpireMs || 6048e5))
      }, i.prototype.getMb = function(t) {
        var i = e.prototype.getMb.call(this, t);
        if (!i) return null;
        var n = i ? i.data : null;
        return n.expireTick && n.expireTick < r.DATE.now() ? (this.rmMbs([t]), null) : i
      }, i.prototype.getOppt = function(t, e) {
        var r = this,
          i = r.getMb(t);
        if (i) {
          var n = i ? i.data : null;
          if (!e) return n;
          e(n)
        } else if (e) {
          var o = {
            uid: t
          };
          r.request2("gs.oppt.getOppt", o, (function() {
            i = r.getMb(t), e(i && i.d)
          }))
        }
      }, i.prototype.getOppts = function(t, e) {
        for (var i = this, n = [], o = [], a = 0; a < t.length; a++) {
          var s = t[a],
            c = i.getMb(s);
          c ? n.indexOf(c) < 0 && n.push(c) : o.indexOf(s) < 0 && o.push(s)
        }
        if (e)
          if (o.length) {
            var l = {
              uids: o
            };
            i.request2("gs.oppt.getOppts", l, (function() {
              for (var t = 0; t < o.length; t++) {
                var a = o[t],
                  s = i.getMb(a);
                n.push(s), r.emitter.emit("opptUpdate", s)
              }
              e(n)
            }))
          } else e(n);
        return n
      }, i.prototype.refreshOppts = function(t, e) {
        var i = this;
        if (t.length) {
          var n = {
            uids: t,
            force: 1
          };
          i.request2("gs.oppt.getOppts", n, (function() {
            for (var n = [], o = 0; o < t.length; o++) {
              var a = t[o],
                s = i.getMb(a);
              n.push(s), r.emitter.emit("opptUpdate", s)
            }
            e && e(n)
          }))
        } else e && e([])
      }, i.prototype.getDetailOppts = function(t, e, i, n) {
        var o = this;
        if (t && t.length) {
          var a = {
            uids: t
          };
          n && (a.extKeys = n), o.request2("gs.oppt.getDetailOppts", a, (function(n) {
            for (var a = [], s = 0; s < t.length; s++) {
              var c = t[s],
                l = o.getMb(c);
              a.push(l), r.emitter.emit("opptUpdate", l)
            }
            e && e.call(i, a)
          }))
        }
      }, i
    }(t.BaseMgr);
    t.OpptMgr = i, s(i.prototype, "G.OpptMgr"), t.GMgr.register(i);
    var n = function(t) {
      function i() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(i, t), i.prototype.ctor_b = function() {
        var i = this;
        t.prototype.ctor_b.call(this), i._onSyncDataOrder = 61, i.derive("online", (function() {
          return r.DATE.now() - r.DATE.date(i.d.hms).getTime() < 6e4
        }), ["hms"], 0), i.derive("state", (function() {
          return e.OpptCtrl.stateCalFunc(i)
        }), ["hms"], 1), i.derive("offlineTime", (function() {
          return r.DATE.now() - r.DATE.date(i.d.hms).getTime()
        }), ["hms"], 1), i.onPipeData(i._pipe, i)
      }, i.prototype._pipe = function(t, e, r) {
        this.d.fashionId || (t.fashionId = this.gMgr.usrCtrl.defaultFashionId)
      }, i
    }(t.BaseCtrl);
    t.OpptCtrl = n, s(n.prototype, "G.OpptCtrl")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.getStatus = function(t) {
        var e = this.getMb(t);
        return e && e.status || 0
      }, e.prototype.recv = function(t, e, r) {
        this.request2("gs.rwd.recv", {
          type: t
        }, e, r)
      }, e.prototype.setCanRecv = function(t, e, r) {
        this.request2("gs.rwd.setCanRecv", {
          type: t
        }, e, r)
      }, e
    }(t.BaseMgr);
    t.RwdMgr = e, s(e.prototype, "G.RwdMgr"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype._onInitBeforeEnterGame = function(t) {
        this.gMgr.createRedCtrl("dailySign"), this.gMgr.createRedCtrl("welfare"), this.gMgr.createRedCtrl("sevenSign")
      }, e.prototype._onEnterGame = function(t) {
        this.updateSignRedCtrl(), this.updateSevenSignRedCtrl()
      }, e.prototype.updateSignRedCtrl = function() {
        var t = this,
          e = r.RED.mgr.get("dailySign"),
          i = r.RED.mgr.get("welfare"),
          n = r.RED.mgr.get("vip");
        null == n && (n = t.gMgr.createRedCtrl("vip")), i.register("all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [n.genCndItem("all"), e.genCndItem("all")])
        }), e.register("all", {
          type: 4,
          logicEmitter: t,
          logicEvent: "lTime",
          logicHandler: function(e) {
            if (null == t.d.lTime) return !0;
            var i = r.DATE.today(),
              n = r.DATE.getTime(i),
              o = r.DATE.date(t.d.lTime);
            return n > r.DATE.getTime(o)
          }
        }, !0)
      }, e.prototype.updateSevenSignRedCtrl = function() {
        var t = this,
          e = r.RED.mgr.get("sevenSign");
        e.register("all", {
          type: 4,
          logicEmitter: t,
          logicEvent: "lTime_seven",
          logicHandler: function(i) {
            if (null == t.d.lTime_seven) return e.setRed("sevenSign1", !0), !0;
            for (var n = 1; n <= 7; n++) e.setRed("sevenSign" + n, !1);
            var o = r.DATE.today(),
              a = r.DATE.getTime(o),
              s = r.DATE.date(t.d.lTime_seven);
            if (a > r.DATE.getTime(s)) {
              var c = t.d.recordIdxOfSeven || 0;
              if (c < 7) return e.setRed("sevenSign" + (c + 1), !0), !0
            }
            return !1
          }
        }, !0)
      }, e.prototype.sign = function(t, e, r) {
        this.request2("gs.sign.sign", {
          patchDay: t
        }, e, r)
      }, e.prototype.sign_seven = function(t, e, r) {
        this.request2("gs.sign.sign_seven", {
          day: t
        }, e, r)
      }, e.prototype.recvGradeRwd = function(t, e, r) {
        this.request2("gs.sign.recvGradeRwd", {
          gradeIdx: t
        }, e, r)
      }, e.prototype.getInfo = function() {
        var t = this.d,
          e = r.DATE.now(),
          i = t.bTime_cycle || r.DATE.thatDay(this.gMgr.usrCtrl.d.cTime),
          n = r.DATE.getTime(i);
        if (e < n) return null;
        var o = r.D.getMCfg("c_sign"),
          a = o.$newEndDay,
          s = o.$circleEndDay,
          c = o.$circleDays,
          l = Math.ceil((e - n) / 864e5),
          u = l,
          d = !1,
          p = t.patches || [],
          g = t.cycle || 0,
          f = Math.floor((l - 1) / c);
        if (f && (l > c * (g + 1) && (d = !0), g = f, (l %= c) || (l = c)), g) {
          var h = Math.floor((s - a) / c);
          (g %= h) || (g = h)
        }
        var m = t.doneCount || 0;
        d && (m = 0, p = []);
        var y = 0;
        g && (y = a + (g - 1) * c);
        var _, v = _ = m + p.length + 1;
        return g && (v = a + (g % Math.floor((s - a) / c) - 1) * c + _), {
          offset: y,
          totalDays: g ? c : a,
          doneCount: m,
          passedDays: l,
          signDay: _,
          patches: p,
          signCfgId: v,
          realPassedDays: u
        }
      }, e
    }(t.BaseCtrl);
    t.SignCtrl = e, s(e.prototype, "G.SignCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        var e = this;
        return (e = t.apply(this, arguments) || this)._nextTick = 0, e._timerRef = 0, e._modName = "Timer", e
      }
      return c(e, t), e.prototype.ctor = function() {
        this._nextTick = 0, this._timers = []
      }, e.prototype.addTimer = function(t, e) {
        var r = this;
        e = e || 4, t.retryTimes || (t.retryTimes = 3);
        for (var i = t.key, n = t.subKey, o = t.triggerTick, a = r._timers, s = null, c = 0; c < a.length; c++) {
          var l = a[c];
          if (l.key == i && l.subKey == n) {
            s = l;
            break
          }
        }
        if (s) {
          switch (e) {
            case 1:
              return;
            case 2:
              a.splice(a.indexOf(s), 1);
              break;
            case 3:
              if (s.triggerTick > o) return;
              break;
            case 4:
              if (s.triggerTick < o) return
          }
          r._nextTick = 0
        }
        for (var u = 0, d = 0; d < a.length; d++)
          if (o < a[d].triggerTick) {
            a.splice(d, 0, t), u = 1;
            break
          } u || a.push(t), r._updateNextTick()
      }, e.prototype.delTimer = function(t, e) {
        var r = this,
          i = 0,
          n = r._timers;
        if (n)
          for (var o = n.length - 1; o >= 0; o--) {
            var a = n[o];
            a.key != t || e && a.subKey != e || (n.splice(o, 1), r._nextTick == a.triggerTick && (r._nextTick = 0, i = 1))
          }
        i && r._updateNextTick()
      }, e.prototype._updateNextTick = function() {
        var t = this,
          e = 0,
          r = t._timers[0];
        r && r.triggerTick && (!e || r.triggerTick < e) && (e = r.triggerTick), (!t._nextTick || t._nextTick > e) && (t._nextTick = e, t._updateTimer())
      }, e.prototype._updateTimer = function() {
        var t = this;
        if (t._timerRef && (t.clearTimeout(t._timerRef), t._timerRef = 0), t._nextTick) {
          var e = r.DATE.now(),
            i = t._nextTick - e;
          i < 0 && (i = 0), t._timerRef = t.setTimeout((function() {
            t._timerRef = 0, t._nextTick = 0, t._trigger()
          }), i)
        }
      }, e.prototype._trigger = function() {
        var t = this,
          e = r.DATE.now(),
          i = t._timers,
          n = i[0];
        if (n && n.triggerTick && n.triggerTick <= e) {
          i.shift();
          try {
            console.log(t._modName + "定时器执行：key=" + n.key + ",subKey=" + n.subKey + ", param=" + n.param), "client" == n.hType ? t.emit(n.key, n.subKey, n.param) : "server" == n.hType ? t.sendToSrv(n) : "all" == n.hType ? (t.emit(n.key, n.subKey, n.param), t.sendToSrv(n)) : console.error("hTypeErr:" + n.hType + " " + t._modName + "定时器执行失败：key=" + n.key + ",subKey=" + n.subKey + ", param=" + n.param)
          } catch (e) {
            console.error(t._modName + "定时器执行失败：key=" + n.key + ",subKey=" + n.subKey + ", param=" + n.param, e)
          }
        }
        t._updateNextTick()
      }, e.prototype.sendToSrv = function(t) {
        var e = this,
          i = {
            key: t.key,
            subKey: t.subKey
          };
        t.param && (i.param = JSON.stringify(t.param)), e.request2("gs.usr.triggerEvent", i, (function(i) {
          i.$other && i.$other.errCode && (console.error(e._modName + "定时器发送失败：key=" + t.key + ",subKey=" + t.subKey + ", param=" + t.param), t.retryTimes--, t.retryTimes > 0 ? (t.triggerTick = r.DATE.now() + 10 * i.$other.errCode, e.addTimer(t, 4)) : console.error(e._modName + "定时器发送失败,超过次数：key=" + t.key + ",subKey=" + t.subKey + ", param=" + t.param))
        }), (function(i) {
          console.error(e._modName + "定时器发送失败：key=" + t.key + ",subKey=" + t.subKey + ", param=" + t.param), t.retryTimes--, t.retryTimes > 0 ? (t.triggerTick = r.DATE.now() + 1e4, e.addTimer(t, 4)) : console.error(e._modName + "定时器发送失败,超过次数：key=" + t.key + ",subKey=" + t.subKey + ", param=" + t.param)
        }))
      }, e.prototype._onEnterGame_a = function(t) {
        this.addTimer({
          key: "dayRefresh",
          triggerTick: r.DATE.today().getTime() + 864e5,
          hType: "all"
        }, 2)
      }, e.prototype.setModName = function(t) {
        this._modName = t
      }, e
    }(t.BaseCtrl);
    t.UsrTimerMgr = e, s(e.prototype, "G.UsrTimerMgr"), t.GMgr.register(e), r.ifaceJHMgr.set(["gs.usr.triggerEvent"], !1)
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.getItemChgEvtName = function(t) {
        return "ON_ITEM:" + t + "}"
      }, i.prototype.ctor = function() {
        this._onSyncDataOrder = 8, this._extMap = {}, this._usrCntMgr = new t.BaseMgr({
          mbIdKeys: ["uid"]
        }), this._usrRcdMgr = new t.BaseMgr({
          mbIdKeys: ["uid"]
        }), this._usrSetMgr = new t.BaseMgr({
          mbIdKeys: ["uid"]
        }), this._usrRcdMgr.on(t.BaseMgr.ON_UPDATE_MB_MAP, (function() {
          r.emitter.emit("UsrRcdChg")
        })), this.on("lvl", (function(t, e) {})), this.onPipeData(this._pipe, this), this.onEmitter(r.emitter, "ON_ENTER_HOME", this._reSetSalary)
      }, i.prototype._onInitBeforeEnterGame = function(t) {
        var e = this.gMgr;
        e.createRedCtrl("manorEnterui"), e.createRedCtrl("usr"), e.createRedCtrl("usrFashion"), e.createRedCtrl("usrDecoration"), e.createRedCtrl("usrDecorationTabFrame"), e.createRedCtrl("usrDecorationTabTitle"), e.createRedCtrl("usrDecorationTabBubble"), e.createRedCtrl("bag"), e.createRedCtrl("comm")
      }, i.prototype._onEnterGame = function(e) {
        var i = this,
          n = this,
          o = r.RED.mgr.get("usr"),
          a = r.RED.mgr.get("usrDecoration"),
          s = r.RED.mgr.get("usrFashion"),
          c = r.RED.mgr.get("usrDecorationTabFrame"),
          l = r.RED.mgr.get("usrDecorationTabTitle"),
          u = r.RED.mgr.get("usrDecorationTabBubble");
        r.RED.mgr.get("bag").register("all", {
          type: 0
        });
        var d = t.gsStorage.get("bagLocalCache") || {};
        for (var p in n.d.bag) {
          var g = r.D.get("c_item", p);
          if (g) {
            var f = g.buttonType;
            if ((1 == f || 2 == f || 4 == f) && n.d.bag[p] > (d[p] || 0)) {
              r.RED.mgr.get("bag").setRed("all", !0);
              break
            }
          } else console.warn("道具配置不存在", p)
        }
        o.register("all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [o.genCndItem("dayReward"), o.genCndItem("upgrade"), s.genCndItem("all"), a.genCndItem("all")])
        }, !0), a.register("all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [c.genCndItem("all"), l.genCndItem("all"), u.genCndItem("all")])
        }, !0), o.register("dayReward", {
          type: 4,
          logicEmitter: n.usrCtrl,
          logicEvent: "isSalary",
          logicHandler: function(t) {
            return 0 == n.d.isSalary
          }
        }, !0), o.register("upgrade", {
          type: 4,
          logicEmitter: n.usrCtrl,
          logicEvent: "lvlExp",
          logicHandler: function(t) {
            var e = r.D.get("c_lvl", n.d.lvl).exp;
            return n.d.lvlExp >= e
          }
        }, !0), n.gMgr.createRedCtrl("comm");
        var h = r.RED.mgr.get("comm"),
          m = r.RED.mgr.get("frd"),
          y = r.RED.mgr.get("mail");
        h.register("rightMenu", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [m.genCndItem("all"), y.genCndItem("all")])
        }), h.register("chatSetting", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [c.genCndItem("all"), u.genCndItem("all")])
        }), n.onEmitter(n.gMgr.notifyCtrl, "NewAsyncUsrEvent", (function() {
          i.request2("gs.usr.heartTick", {}, (function() {}))
        }))
      }, i.prototype._reSetSalary = function() {}, i.prototype._reset = function() {
        var t = this;
        t.d && t.d.id && t.setData({
          isSalary: 0
        }), t._reSetSalary()
      }, i.prototype._pipe = function(t, e, r) {
        this.d.fashionId || (t.fashionId = this.defaultFashionId || 0)
      }, i.prototype._onSyncData = function(t, e) {
        var r = this.gMgr;
        if ("gs.index.login" == e) {
          var i = t.$usrTot ? t.$usrTot.data : null;
          i && (r.gsStorage.pre = r.gwMgr.net.url + "|" + r.sdk.sdkId + "|" + i.id)
        }
        this.updateTot(t.$usrTot, e)
      }, i.prototype.getBagItemArr = function() {
        var t = this.d.bag,
          e = [];
        for (var r in t) e.push([parseInt(r), t[r]]);
        return e
      }, i.prototype._updateBag = function(e) {
        if (e) {
          var i = this.d.bag,
            n = {};
          for (var o in e) {
            var a = Math.max(e[o] || 0, 0),
              s = t.ITEM.__itemId2PropName[o];
            s ? n[s] = a : a ? i[o] = a : delete i[o]
          }
          r.OBJ.isEmpty(n) || this.setData(n)
        }
      }, i.prototype.updateTot = function(e, i) {
        var n = this;
        if (e) {
          var o = n.gMgr,
            a = e.data;
          e.openMap && o.openCtrl.update(e.openMap), a && n.setData(a), e.ol && (n._usrOl = e.ol), e.extMap && n._updateExtMap(e.extMap), e.cntMap && n._usrCntMgr.updateTot({
            map: e.cntMap
          }), e.rcdMap && n._usrRcdMgr.updateTot({
            map: e.rcdMap
          }), e.setMap && n._usrSetMgr.updateTot({
            map: e.setMap
          }), e.rwdMap && n.gMgr.rwdMgr.updateTot({
            map: e.rwdMap
          });
          var s = e.oi,
            c = null,
            l = null;
          if (s && "gs.index.login" != i) {
            if (s.bd && (n._updateBag(s.bd), n.emit("ON_ITEM_UPDATE_BAG", s.bd)), s.bi)
              for (var u in c = r.OBJ.merge(c || {}, s.bi), s.bi)
                if (Number(u)) {
                  var d = r.D.get("c_item", u).buttonType;
                  if (1 == d || 2 == d || 4 == d) {
                    r.RED.mgr.get("bag").setRed("all", !0);
                    break
                  }
                } s.bo && (c = r.OBJ.merge(c || {}, s.bo)), s.bi && (l = r.OBJ.merge({}, s.bi))
          }
          if (a && "gs.index.login" == i) {
            c = r.OBJ.merge({}, a.bag);
            var p = t.ITEM.__itemId2PropName;
            for (var g in p) {
              var f = a[p[g]];
              f && (c[g] = f)
            }
          }
          if (n._emitItemChgMap(c), l) {
            var h = r.OBJ.merge({}, s && s.actBi || {});
            n.emit("ON_ITEM_ADD", l, {
              iface: i,
              actAddMap: h
            })
          } else if (!r.OBJ.isEmpty(s && s.actBi)) {
            var m = r.OBJ.merge({}, s && s.actBi || {});
            n.emit("ON_ITEM_ADD", {}, {
              iface: i,
              actAddMap: m
            })
          }
          e.data && !r.OBJ.isEmpty(e.data.itemExtMap) && n._checkItemInterval(!0), e.sign && n.gMgr.signCtrl.setData(e.sign), e.usrSs && n.gMgr.usrSsCtrl.setData(e.usrSs)
        }
      }, i.prototype._emitItemChgMap = function(t) {
        var e = this;
        if (!r.OBJ.isEmpty(t)) {
          for (var n in t) {
            var o = i.getItemChgEvtName(n);
            e.emit(o, t[n])
          }
          e.emit("ON_ITEM_CHG", t), e.emit(r.RED.$ITEM_CHGD, t)
        }
      }, i.prototype.getItemRestoreDuration = function(t, e) {
        var i = this.d.itemExtMap;
        if (!i) return null;
        var n = i[t],
          o = r.D.get("c_item", t);
        if (!n || !o) return null;
        var a = o.reset,
          s = o.restore,
          c = r.DATE.now(),
          l = n.lrms,
          u = n.lems;
        if (e && a && a.length > 1 && l > 0) return r.DATE.check(c, l, a, 0, 1, !0)[2];
        if (!e && s && u > 0) {
          var d = s[0][1];
          if (s.length > 1) return r.DATE.check(c, u, s, 0, 1, !0)[2];
          if (d > 0 && c > u) return d - (c - u) % d
        }
        return null
      }, i.prototype._checkItemInterval = function(t) {
        var e = this,
          i = r.DATE.now(),
          n = e.d.itemExtMap;
        t && (e._dstCheckMs = 0);
        var o = e._dstCheckMs > 0 ? e._dstCheckMs - i : 0;
        if (!(o > 1e4) && (e.clearInterval(e._intervalId4Item), n)) {
          var a = e._preItemMap = e._preItemMap || {},
            s = {},
            c = 36e5;
          for (var l in o > 0 && o < 1e4 && (c = o), n) {
            var u = n[l],
              d = r.D.get("c_item", l);
            if (u && d) {
              var p = d.reset,
                g = d.restore,
                f = a[l] = a[l] || {},
                h = !1,
                m = u.lrms,
                y = u.lems;
              if (p && p.length > 1 && m > 0 && (h = !0, c > 160)) {
                var _ = r.DATE.check(i, m, p, 0, 1, !0);
                _[2] > 0 && _[2] < c && (c = _[2])
              }
              if (g && y > 0 && (h = !0, c > 160)) {
                var v = g[0][1];
                if (g.length > 1) {
                  var I = r.DATE.check(i, y, g, 0, 1, !0);
                  I[2] > 0 && I[2] < c && (c = I[2])
                } else if (v > 0 && i > y) {
                  var S = v - (i - u.lems) % v;
                  S < c && (c = S)
                }
              }
              if (h) {
                var T = e.getItemNum(d.id);
                f.count != T && (f.count = T, s[l] = T)
              }
            }
          }
          e._dstCheckMs = i + c, e._emitItemChgMap(s), e._intervalId4Item = e.setInterval((function() {
            e._checkItemInterval()
          }), Math.max(Math.floor(c / 10), 16))
        }
      }, i.prototype._updateExtMap = function(t) {
        if (t) {
          var e = this._extMap,
            r = {};
          for (var i in t) {
            var n = t[i],
              o = e[i];
            e[i] = n, r[i] = [n, o]
          }
          for (var a in r) {
            var s = r[a];
            this.emit("ext:" + a, s[0], s[1])
          }
        }
      }, i.prototype.getFashion = function() {
        return this.d.fashionId || this.defaultFashionId || 0
      }, i.prototype.getOl = function() {
        return this._usrOl
      }, i.prototype.isHasChgName = function() {
        return !!(this.getExt("chgName") || {
          sl: []
        }).sl.length
      }, i.prototype.getUsrCountInfo = function(t) {
        return this._usrCntMgr.getMb(t)
      }, i.prototype.getTdyCount = function(e) {
        var r = this._usrCntMgr.getMb(e);
        return r ? t.UT.calIsRefresh(r.rTime) ? 0 : r.tdyCnt || 0 : 0
      }, i.prototype.getTotCount = function(t) {
        var e = this._usrCntMgr.getMb(t);
        return e && e.totCnt || 0
      }, i.prototype.getTdyValue = function(e) {
        var i = this._usrRcdMgr.getMb(e);
        if (!i) return 0;
        var n = i.tdyValue;
        return t.UT.calIsRefresh(r.DATE.date(i.uTime)) && (n = 0), n
      }, i.prototype.getHistValue = function(t) {
        var e = this._usrRcdMgr.getMb(t);
        return e && e.histValue || 0
      }, i.prototype.getHistValueByPram = function(t, e) {
        var r = this._usrRcdMgr.getMb(t);
        return r ? void 0 === e ? r.histValue : r.valueMap && r.valueMap[e] || 0 : 0
      }, i.prototype.setExt = function(t, e, r, i) {
        this.updateUsrExt(t, e, r, i), this._extMap[t] = {
          v: e
        }
      }, i.prototype.getUsrExtTime = function(t) {
        var e = this.getExtFVal("usrTimeMap"),
          i = e && e[t];
        return i ? r.DATE.date(i) : null
      }, i.prototype.getCustomIco = function() {
        return this.getExtFVal("customIco") || ""
      }, i.prototype.getExt = function(t) {
        var e, i = this._extMap[t];
        return e = i && i.v, r.OBJ.clone2(e)
      }, i.prototype.getExtFVal = function(t) {
        var e = this.getExt(t);
        if (r.OBJ.isEmpty(e)) return null;
        for (var i in e) return e[i]
      }, i.prototype.getSet = function(t, e) {
        var i, n = this._usrSetMgr.getMb(t);
        return n && (i = n.value), null != i ? r.OBJ.clone2(i) : e
      }, i.prototype.getSetFVal = function(t) {
        var e = this.getSet(t);
        if (r.OBJ.isEmpty(e))
          for (var i in e) return e[i];
        return null
      }, i.prototype.getSetStrValue = function(t, e, r) {
        var i, n = this.getSet(t);
        return n && null != (i = n.sm[e]) ? i : r
      }, i.prototype.getSetNumValue = function(t, e, r) {
        var i, n = this.getSet(t);
        return n && null != (i = n.im[e]) ? i : r
      }, i.prototype.canSysGuide = function(t) {
        return -1 == this.getSet(4, {
          il: []
        }).il.indexOf(t)
      }, i.prototype.updateGuideSet = function(t, e, r) {
        var i = this.getSet(4, {
          il: []
        }).il; - 1 == i.indexOf(t) && (i.push(t), this.updateUsrSet(4, {
          il: i
        }, e, r))
      }, i.prototype.getMsgNotifySet = function() {
        var t = this._usrSetMgr.getMb(2);
        return t ? [!!t.isOpen, t.value] : [!1, {}]
      }, i.prototype.getItemDisplayLimit = function(t) {
        var e = this.d.itemExtMap[t],
          i = e && e.resetNum;
        if (i) return i;
        var n = r.D.get("c_item", t);
        return n && n.reset ? n.reset[0][0] || 0 : null
      }, i.prototype.getItemNum = function(e) {
        return r.D.has("c_item", e) ? t.ITEM.getNum(this.d, e) : (t.error("物品【" + e + "】不存在!"), 0)
      }, i.prototype.getItemNoEnough = function(t) {
        if (t = r.OBJ.getItems(t), r.OBJ.isEmpty(t)) return !0;
        for (var e in t) {
          var i = t[e];
          if (i) {
            var n = parseInt(e);
            if (this.getItemNum(n) < i) return !1
          }
        }
        return !0
      }, i.prototype.judgeConsumeIfNoEnoughThrow = function(t, e, i) {
        return this.getItemNum(t) < e && (i || r.MSG.show(301, {
          iid: t
        }), !0)
      }, i.prototype.chgName = function(t, e, r, i, n) {
        this.request2("gs.usr.chgName", {
          name: t,
          isFree: e
        }, r, i, n)
      }, i.prototype.chgSign = function(t, e, r, i) {
        this.request2("gs.usr.chgSign", {
          sign: t
        }, e, r, i)
      }, i.prototype.chgSex = function(t, e, r) {
        this.request2("gs.usr.chgSex", {
          sexId: t
        }, e, r)
      }, i.prototype.chgIco = function(t, e, r) {
        this.request2("gs.usr.chgIco", {
          ico: t
        }, e, r)
      }, i.prototype.chgFace = function(t, e, r) {
        this.request2("gs.usr.chgFace", {
          faceId: t
        }, e, r)
      }, i.prototype.saveAuthInfo = function(t, e, r) {
        this.request2("gs.usr.saveAuthInfo", {
          authInfo: t
        }, e, r)
      }, i.prototype.saveCustIco = function(t, e, r, i) {
        this.request2("gs.usr.saveCustIco", {
          icoMD5: t,
          ico64: e
        }, r, i)
      }, i.prototype.use = function(t, e, r, i, n, o) {
        this.request2("gs.bag.use", {
          iid: t,
          num: e,
          useDstValue: r
        }, i, o, n)
      }, i.prototype.combine = function(t, e, r, i) {
        this.request2("gs.bag.combine", {
          iid: t,
          num: e
        }, r, i)
      }, i.prototype.sell = function(t, e, r) {
        this.request2("gs.bag.sell", {
          iidMap: t
        }, e)
      }, i.prototype.updateGuide = function(t, e, r) {
        this.request2("gs.usr.updateGuide", {
          guideId: t
        }, e)
      }, i.prototype.updateUsrExt = function(t, e, r, i) {
        var n = {
          k: t,
          v: e
        };
        this.request2("gs.usr.updateUsrExt", n, r, i)
      }, i.prototype.updateUsrSet = function(t, e, r, i) {
        var n, o = {
          type: t,
          value: e
        };
        this.request2("gs.usr.updateUsrSet", o, r, i);
        var a = this._usrSetMgr.getMb(t) || {};
        a.value = e, this._usrSetMgr.updateMbMap(((n = {})[t] = a, n))
      }, i.prototype.upgrade = function(t, e, r) {
        this.request2("gs.usr.upgrade", {}, e)
      }, i.prototype.getSalary = function(t, e) {
        this.request2("gs.usr.getSalary", {}, t)
      }, i.prototype.worship = function(t, e, r) {
        this.request2("gs.usr.worship", {
          type: t
        }, e)
      }, i
    }(t.BaseCtrl);
    t.UsrCtrl = e, s(e.prototype, "G.UsrCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e
    }(t.BaseCtrl);
    t.UsrSsCtrl = e, s(e.prototype, "G.UsrSsCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 66, this._redProcMap = {}, this.registerRedProc("default", this._procDefault.bind(this))
      }, e.prototype._onEnterGame_b = function() {
        this._updateRedCtrl()
      }, e.prototype._updateRedCtrl = function() {
        var t = this,
          e = this.data.redMap;
        for (var r in e) {
          var i = r.split("|");
          r = i[0];
          var n = i[1];
          t._redProcMap[r] ? t._redProcMap[r](r, n, e[r]) : t._redProcMap.default(r, n, e[r])
        }
      }, e.prototype._procDefault = function(t, e, i) {
        var n = t.split("_"),
          o = r.RED.mgr.get(n[0]);
        o && o.setRed(n[1], i && i.length && 1 == i[0])
      }, e.prototype.registerRedProc = function(t, e) {
        this._redProcMap[t] = e
      }, e.prototype.clearRed = function(t) {
        var e = this;
        if (null != this.data.redMap[t]) {
          var i = t.split("_");
          r.RED.mgr.get(i[0]) && this.delRed({
            type: t
          }, (function() {
            delete e.data.redMap[t]
          }))
        }
      }, e.prototype.delRed = function(t, e, r) {
        this.request2("gs.usrRed.delRed", t, e, r)
      }, e.prototype._onSyncData = function(t) {
        var e, r;
        (null === (e = null == t ? void 0 : t.$usrTot) || void 0 === e ? void 0 : e.usrRedTot) && this.updateTot(null === (r = null == t ? void 0 : t.$usrTot) || void 0 === r ? void 0 : r.usrRedTot)
      }, e.prototype.updateTot = function(t) {
        t.data && (this.setData(t.data), this._updateRedCtrl())
      }, e
    }(t.BaseCtrl);
    t.UsrRedCtrl = e, s(e.prototype, "G.UsrRedCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this.mbIdKeys = ["tmpId"]
      }, i.prototype.getMb = function(i) {
        var n = r.D.get("c_share", i);
        if (!n) return null;
        var o = e.prototype.getMb.call(this, i);
        o || (o = {
          tmpId: i,
          shareCnt: 0,
          recvCnt: 0,
          recvTime: null,
          uTime: r.DATE.date()
        });
        var a = o.uTime.getTime();
        return t.UT_SHARE.refreshFuncMap[n.limitType] && t.UT_SHARE.refreshFuncMap[n.limitType](n, o, o, a), o
      }, i.prototype.netShare = function(t, e, r, i, n) {
        this.request2("gs.usr.share", {
          shareId: t,
          ext: e
        }, r, i, n)
      }, i.prototype.netAfterShare = function(t, e, r, i, n) {
        this.request2("gs.usr.afterShare", {
          shareId: t,
          ext: e
        }, r, i, n)
      }, i.prototype._onSyncData = function(t) {
        t.shareTot && this.updateTot(t.shareTot)
      }, i
    }(t.BaseMgr);
    t.ShareMgr = e, s(e.prototype, "G.ShareMgr"), t.GMgr.register(e), r.ifaceJHMgr.set(["gs.usr.share", "gs.usr.afterShare"], !1)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this.mbIdKeys = ["type"], this._onSyncDataOrder = 74
      }, e.prototype.netAddSubscribeNum = function(t, e, r, i) {
        var n = {
          typeList: t
        };
        this.request2("gs.usrSubscribePush.addSubscribeNum", n, e, r, i)
      }, e.prototype.netMsgPushSetting = function(t, e, r, i) {
        var n = {
          settingMap: t
        };
        this.request2("gs.usrSubscribePush.msgPushSetting", n, e, r, i)
      }, e.prototype.netMsgPushSettingGlobal = function(t, e, r, i, n) {
        var o = {
          isOpen: t,
          isSubscribeOpen: e
        };
        this.request2("gs.usrSubscribePush.msgPushSettingGlobal", o, r, i, n)
      }, Object.defineProperty(e.prototype, "isPushOpen", {
        get: function() {
          var t = this._getFirSetting();
          return t && !!(2 & t.isOpen)
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(e.prototype, "isSubscribeOpen", {
        get: function() {
          var t = this._getFirSetting();
          return t && !!(2 & t.isSubscribeOpen)
        },
        enumerable: !1,
        configurable: !0
      }), e.prototype.isPushOpenByType = function(t) {
        var e = this.getMb(t);
        return e && !!(1 & e.isOpen)
      }, e.prototype.isSubscribeOpenByType = function(t) {
        var e = this.getMb(t);
        return e && !!(1 & e.isSubscribeOpen)
      }, e.prototype.getSubscribeNum = function(t) {
        var e = this.getMb(t);
        return e && e.subscribeNum || 0
      }, e.prototype.getEnabledPushTypes = function() {
        var t = this.gMgr;
        if (!t) return [];
        var e = t.openCtrl,
          r = t.usrCtrl.d,
          i = "types" + (r && (r.loginChnId || r.chnId) || 0),
          n = e.checkAndGetExt("messagePush");
        return n && (n[i] || n.types) || []
      }, e.prototype.getEnabledSubscribeTypes = function() {
        var t = this.gMgr;
        if (!t) return [];
        var e = t.openCtrl,
          r = t.usrCtrl.d,
          i = "types" + (r && (r.loginChnId || r.chnId) || 0),
          n = e.checkAndGetExt("subscribePush");
        return n && (n[i] || n.types) || []
      }, e.prototype._onSyncData = function(t) {
        var e = t.$usrTot;
        if (e) {
          var r = e.msgPushSettingMap;
          r && this.updateMbMap(r)
        }
      }, e.prototype._getFirSetting = function() {
        var t = this.getMbs();
        return t && t.length > 0 ? t[0] : null
      }, e
    }(t.BaseMgr);
    t.MsgPushSettingMgr = e, s(e.prototype, "G.MsgPushSettingMgr"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.ctor_b = function() {
        var i = this;
        e.prototype.ctor_b.call(this);
        var n = r.D.get("c_chatHeadRim", -1).initialHeadRim;
        i._onSyncDataOrder = 54, i.derive("unlocked", (function() {
          return i.d.frameId == n || !!i.d.cTime && (!i.d.endTime || i.d.endTime > r.DATE.now())
        }), ["cTime", "endTime", "expire"], 2), i.derive("showRed", (function() {
          return i.d.frameId != n && !!i.d.cTime && 0 == i.d.lvl && (!i.d.endTime || i.d.endTime > r.DATE.now())
        }), ["cTime", "lvl"], 0), i.onPipeData(i._pipe, i), t.usrCtrl.on("icoFrm", i._updateUsingStatus, i)
      }, i.prototype._pipe = function(e, i, n) {
        var o = this.d.frameId;
        if (i.frameId || n) {
          var a = r.D.get("c_chatHeadRim", o),
            s = r.D.get("c_chatHeadRim", -1);
          e.name = a.name, e.addValue = a.addValue, e.source = a.source;
          var c = !1;
          o == s.initialHeadRim && (e.lvl = 1, e.isDefault = !0, c = !0), e.isUsing = r.STR.parseNumOrStr(t.usrCtrl.d.icoFrm) == this.d.frameId || !r.STR.parseNumOrStr(t.usrCtrl.d.icoFrm) && c
        }
      }, i.prototype._updateUsingStatus = function() {
        this.setData({
          isUsing: r.STR.parseNumOrStr(t.usrCtrl.d.icoFrm) == this.d.frameId || !r.STR.parseNumOrStr(t.usrCtrl.d.icoFrm) && this.d.isDefault
        })
      }, i.prototype.activeIcoFrame = function(t, e) {
        this.request2("gs.icoFrame.activeIcoFrame", {
          frameId: this.d.frameId
        }, t, e)
      }, i.prototype.changeIcoFrame = function(t, e) {
        var i = r.D.get("c_chatHeadRim", -1);
        this.request2("gs.icoFrame.chgIcoFrame", {
          frameId: (this.d.frameId == i.initialHeadRim ? 0 : this.d.frameId).toString()
        }, t, e)
      }, i
    }(t.BaseCtrl);
    t.IcoFrameCtrl = e, s(e.prototype, "G.IcoFrameCtrl");
    var i = function(i) {
      function n() {
        return null !== i && i.apply(this, arguments) || this
      }
      return c(n, i), n.prototype.ctor_b = function() {
        i.prototype.ctor_b.call(this), this._mbClass = e, this.mbIdKeys = ["frameId"], this._onSyncDataOrder = 54
      }, n.prototype._onInitBeforeEnterGame = function(t) {
        this.gMgr.createRedCtrl("usrDecorationTabFrame")
      }, n.prototype._updateRedCtrl = function() {
        for (var t = this.getMbs(), e = [], i = r.RED.mgr.get("usrDecorationTabFrame"), n = function(r) {
            var n = "noAct_" + t[r].d.frameId;
            i && i.register(n, {
              type: 4,
              logicEmitter: t[r],
              logicEvent: "showRed",
              logicHandler: function(e) {
                return t[r].d.showRed
              }
            }, !0), e.push(i.genCndItem(n))
          }, o = 0; o < t.length; o++) n(o);
        i.register("all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, e)
        })
      }, n.prototype._onSyncData = function(t) {
        var e, r, i = null === (r = null === (e = null == t ? void 0 : t.$usrTot) || void 0 === e ? void 0 : e.usrExtTot) || void 0 === r ? void 0 : r.icoFrameMap;
        i && (this.updateTot({
          map: i
        }), this._updateTimer())
      }, n.prototype._updateTimer = function() {
        var e = this.getMbs().map((function(t) {
            return t.d
          })),
          r = t.UT.getLatestEndTime(e),
          i = "icoFrameExpire",
          n = this.gMgr.usrTimerMgr;
        r ? n.addTimer({
          key: i,
          triggerTick: r,
          hType: "server"
        }, 2) : n.delTimer(i)
      }, n.prototype._onEnterGame = function(t) {
        var e = {};
        r.D.each("c_chatHeadRim", (function(t) {
          e[t.id] = {
            frameId: t.id
          }
        })), this.updateTot({
          map: e
        }), this._updateRedCtrl()
      }, n
    }(t.BaseMgr);
    t.IcoFrameMgr = i, s(i.prototype, "G.IcoFrameMgr"), t.GMgr.register(i)
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.ctor_b = function() {
        var i = this;
        e.prototype.ctor_b.call(this), i._onSyncDataOrder = 54, i.derive("unlocked", (function() {
          return !!i.d.cTime && (!i.d.endTime || i.d.endTime > r.DATE.now())
        }), ["cTime", "endTime", "expire"], 2), i.derive("showRed", (function() {
          return !!i.d.cTime && 0 == i.d.lvl && (!i.d.endTime || i.d.endTime > r.DATE.now())
        }), ["cTime", "lvl", "endTime"], 0), i.onPipeData(i._pipe, i), t.usrCtrl.on("titleId", i._updateUsingStatus, i)
      }, i.prototype._pipe = function(e, i, n) {
        var o = this.d.titleId;
        if (i.titleId || n) {
          var a = r.D.get("c_title", o);
          e.name = a.name, e.addValue = a.addValue, e.type = a.type, e.source = a.source, e.duration = a.duration, e.relationAct = a.relationAct, e.isUsing = t.usrCtrl.d.titleId == this.d.titleId
        }
      }, i.prototype._updateUsingStatus = function() {
        this.setData({
          isUsing: t.usrCtrl.d.titleId == this.d.titleId
        })
      }, i.prototype.activeTitle = function(t, e) {
        this.request2("gs.title.activeTitle", {
          titleId: this.d.titleId
        }, t, e)
      }, i.prototype.changeTitle = function(t, e) {
        this.request2("gs.title.chgTitle", {
          titleId: this.d.titleId
        }, t, e)
      }, i.prototype.unloadTitle = function(t, e) {
        this.request2("gs.title.chgTitle", {
          titleId: 0
        }, t, e)
      }, i
    }(t.BaseCtrl);
    t.TitleCtrl = e, s(e.prototype, "G.TitleCtrl");
    var i = function(i) {
      function n() {
        return null !== i && i.apply(this, arguments) || this
      }
      return c(n, i), n.prototype.ctor_b = function() {
        i.prototype.ctor_b.call(this), this._mbClass = e, this.mbIdKeys = ["titleId"], this._onSyncDataOrder = 54
      }, n.prototype._onInitBeforeEnterGame = function(t) {
        this.gMgr.createRedCtrl("usrDecorationTabTitle")
      }, n.prototype._updateTimer = function() {
        var e = this.getMbs().map((function(t) {
            return t.d
          })),
          r = t.UT.getLatestEndTime(e),
          i = "titleExpire",
          n = this.gMgr.usrTimerMgr;
        r ? n.addTimer({
          key: i,
          triggerTick: r,
          hType: "server"
        }, 2) : n.delTimer(i)
      }, n.prototype._updateRedCtrl = function() {
        for (var t = this.getMbs(), e = [], i = r.RED.mgr.get("usrDecorationTabTitle"), n = function(r) {
            var n = "noAct_" + t[r].d.titleId;
            i && i.register(n, {
              type: 4,
              logicEmitter: t[r],
              logicEvent: "showRed",
              logicHandler: function(e) {
                return t[r].d.showRed
              }
            }, !0), e.push(i.genCndItem(n))
          }, o = 0; o < t.length; o++) n(o);
        i.register("all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, e)
        })
      }, n.prototype._onSyncData = function(t) {
        var e, r, i = null === (r = null === (e = null == t ? void 0 : t.$usrTot) || void 0 === e ? void 0 : e.usrExtTot) || void 0 === r ? void 0 : r.titleMap;
        i && (this.updateTot({
          map: i
        }), this._updateTimer())
      }, n.prototype._onEnterGame = function(t) {
        var e = {};
        r.D.each("c_title", (function(t) {
          e[t.id] = {
            titleId: t.id
          }
        })), this.updateTot({
          map: e
        }), this._updateRedCtrl()
      }, n
    }(t.BaseMgr);
    t.TitleMgr = i, s(i.prototype, "G.TitleMgr"), t.GMgr.register(i)
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.ctor_b = function() {
        var i = this;
        e.prototype.ctor_b.call(this), i._onSyncDataOrder = 54, i.derive("unlocked", (function() {
          var t = r.D.get("c_chatBubble", -1);
          return i.d.bubbleId == t.initialBubble || !!i.d.cTime && (!i.d.endTime || i.d.endTime > r.DATE.now())
        }), ["cTime", "endTime", "expire"], 2), i.derive("showRed", (function() {
          var t = r.D.get("c_chatBubble", -1);
          return i.d.bubbleId != t.initialBubble && !!i.d.cTime && 0 == i.d.lvl && (!i.d.endTime || i.d.endTime > r.DATE.now())
        }), ["cTime", "lvl"], 0), i.onPipeData(i._pipe, i), t.usrCtrl.on("bubbleId", i._updateUsingStatus, i)
      }, i.prototype._pipe = function(e, i, n) {
        var o = this.d.bubbleId;
        if (i.bubbleId || n) {
          var a = r.D.getMCfg("c_chatBubble"),
            s = r.D.get("c_chatBubble", o);
          e.name = s.name, e.addValue = s.addValue, e.style = s.style;
          var c = !1;
          o == a.initialBubble && (e.lvl = 1, e.isDefault = !0, c = !0), e.isUsing = t.usrCtrl.d.bubbleId == this.d.bubbleId || 0 == t.usrCtrl.d.bubbleId && c
        }
      }, i.prototype._updateUsingStatus = function() {
        this.setData({
          isUsing: t.usrCtrl.d.bubbleId == this.d.bubbleId || 0 == t.usrCtrl.d.bubbleId && this.d.isDefault
        })
      }, i.prototype.activeBubble = function(t, e) {
        this.request2("gs.bubble.activeBubble", {
          bubbleId: this.d.bubbleId
        }, t, e)
      }, i.prototype.changeBubble = function(t, e) {
        var i = r.D.get("c_chatBubble", -1);
        this.request2("gs.bubble.chgBubble", {
          bubbleId: this.d.bubbleId == i.initialBubble ? 0 : this.d.bubbleId
        }, t, e)
      }, i
    }(t.BaseCtrl);
    t.BubbleCtrl = e, s(e.prototype, "G.BubbleCtrl");
    var i = function(i) {
      function n() {
        return null !== i && i.apply(this, arguments) || this
      }
      return c(n, i), n.prototype.ctor_b = function() {
        i.prototype.ctor_b.call(this), this._mbClass = e, this.mbIdKeys = ["bubbleId"], this._onSyncDataOrder = 54
      }, n.prototype._onInitBeforeEnterGame = function(t) {
        this.gMgr.createRedCtrl("usrDecorationTabBubble")
      }, n.prototype._updateRedCtrl = function() {
        for (var t = this.getMbs(), e = [], i = r.RED.mgr.get("usrDecorationTabBubble"), n = function(r) {
            var n = "noAct_" + t[r].d.bubbleId;
            i && i.register(n, {
              type: 4,
              logicEmitter: t[r],
              logicEvent: "showRed",
              logicHandler: function(e) {
                return t[r].d.showRed
              }
            }, !0), e.push(i.genCndItem(n))
          }, o = 0; o < t.length; o++) n(o);
        i.register("all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, e)
        })
      }, n.prototype._onSyncData = function(t) {
        var e, r, i = null === (r = null === (e = null == t ? void 0 : t.$usrTot) || void 0 === e ? void 0 : e.usrExtTot) || void 0 === r ? void 0 : r.bubbleMap;
        i && (this.updateTot({
          map: i
        }), this._updateTimer())
      }, n.prototype._updateTimer = function() {
        var e = this.getMbs().map((function(t) {
            return t.d
          })),
          r = t.UT.getLatestEndTime(e),
          i = "bubbleExpire",
          n = this.gMgr.usrTimerMgr;
        r ? n.addTimer({
          key: i,
          triggerTick: r,
          hType: "server"
        }, 2) : n.delTimer(i)
      }, n.prototype._onEnterGame = function(t) {
        var e = {};
        r.D.each("c_chatBubble", (function(t) {
          e[t.id] = {
            bubbleId: t.id
          }
        })), this.updateTot({
          map: e
        }), this._updateRedCtrl()
      }, n
    }(t.BaseMgr);
    t.BubbleMgr = i, s(i.prototype, "G.BubbleMgr"), t.GMgr.register(i)
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.ctor_b = function() {
        var i = this;
        e.prototype.ctor_b.call(this), i._onSyncDataOrder = 54, i.derive("unlocked", (function() {
          var t = r.D.get("c_head", -1);
          return i.d.headId == t.$def || !!i.d.cTime && (!i.d.endTime || i.d.endTime > r.DATE.now())
        }), ["cTime", "endTime", "expire"], 2), i.derive("showRed", (function() {
          var t = r.D.get("c_head", -1);
          return i.d.headId != t.$def && !!i.d.cTime && 0 == i.d.lvl && (!i.d.endTime || i.d.endTime > r.DATE.now())
        }), ["cTime", "lvl"], 0), i.onPipeData(i._pipe, i), t.usrCtrl.on("ico", i._updateUsingStatus, i)
      }, i.prototype._pipe = function(e, i, n) {
        var o = this.d.headId;
        if (i.headId || n) {
          var a = r.D.getMCfg("c_head"),
            s = (r.D.get("c_head", o), !1);
          o == a.$def && (e.lvl = 1, e.isDefault = !0, s = !0), e.isUsing = t.usrCtrl.d.ico == this.d.headId || 0 == t.usrCtrl.d.ico && s
        }
      }, i.prototype._updateUsingStatus = function() {
        this.setData({
          isUsing: t.usrCtrl.d.ico == this.d.headId || 0 == t.usrCtrl.d.headId && this.d.isDefault
        })
      }, i.prototype.activeHead = function(t, e) {
        this.request2("gs.usr.activeHead", {
          headId: this.d.headId
        }, t, e)
      }, i.prototype.changeHead = function(t, e) {
        var i = r.D.get("c_head", -1);
        this.request2("gs.usr.chgIco", {
          ico: this.d.headId == i.$def ? 0 : this.d.headId
        }, t, e)
      }, i
    }(t.BaseCtrl);
    t.HeadCtrl = e, s(e.prototype, "G.HeadCtrl");
    var i = function(i) {
      function n() {
        return null !== i && i.apply(this, arguments) || this
      }
      return c(n, i), n.prototype.ctor_b = function() {
        i.prototype.ctor_b.call(this), this._mbClass = e, this.mbIdKeys = ["headId"], this._onSyncDataOrder = 54
      }, n.prototype._onInitBeforeEnterGame = function(t) {
        this.gMgr.createRedCtrl("usrDecorationTabHead")
      }, n.prototype._updateRedCtrl = function() {
        for (var t = this.getMbs(), e = [], i = r.RED.mgr.get("usrDecorationTabHead"), n = function(r) {
            var n = "noAct_" + t[r].d.headId;
            i && i.register(n, {
              type: 4,
              logicEmitter: t[r],
              logicEvent: "showRed",
              logicHandler: function(e) {
                return t[r].d.showRed
              }
            }, !0), e.push(i.genCndItem(n))
          }, o = 0; o < t.length; o++) n(o);
        i.register("all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, e)
        })
      }, n.prototype._onSyncData = function(t) {
        var e, r, i = null === (r = null === (e = null == t ? void 0 : t.$usrTot) || void 0 === e ? void 0 : e.usrExtTot) || void 0 === r ? void 0 : r.headMap;
        i && (this.updateTot({
          map: i
        }), this._updateTimer())
      }, n.prototype._updateTimer = function() {
        var e = this.getMbs().map((function(t) {
            return t.d
          })),
          r = t.UT.getLatestEndTime(e),
          i = "headExpire",
          n = this.gMgr.usrTimerMgr;
        r ? n.addTimer({
          key: i,
          triggerTick: r,
          hType: "server"
        }, 2) : n.delTimer(i)
      }, n.prototype._onEnterGame = function(t) {
        var e = {};
        r.D.each("c_head", (function(t) {
          if (!t.needGain) return !1;
          e[t.id] = {
            headId: t.id
          }
        })), this.updateTot({
          map: e
        }), this._updateRedCtrl()
      }, n
    }(t.BaseMgr);
    t.HeadMgr = i, s(i.prototype, "G.HeadMgr"), t.GMgr.register(i)
  }(n || (n = {})),
  function(t) {
    ! function(t) {
      t.getTaskListByCtrl = function(e, r, i, n) {
        void 0 === r && (r = 0);
        var o = e.d.tmpId,
          a = e.gMgr.actTmpMgr.getMb(o),
          s = a && a.d && a.d.tasks,
          c = e.taskRcdMgr.getMb(r),
          l = c && c.d || {};
        return s && s[r] ? t.TASK.getTaskItemList({
          progresses: l.progress || {},
          recvMap: l.recvMap || {},
          items: s[r].items,
          filter: i,
          isMerge: n
        }) : []
      }, t.getRankRwdListByCtrl = function(e, r, i) {
        var n = e.d.tmpId,
          o = e.gMgr.actTmpMgr.getMb(n),
          a = o && o.d && o.d.ranks;
        return t.RANK.getRankRwdList(r, i, a)
      }, t.getGiftItemListByCtrl = function(e) {
        var r = e.d,
          i = r.tmpId,
          n = e.gMgr.actTmpMgr.getMb(i),
          o = n && n.d && n.d.gift;
        return t.GIFT.getGiftItemList({
          batchId: r.batchId,
          giftRcdMap: r.giftRcd,
          giftItemList: o
        })
      }, t.getReachItemListByCtrl = function(e) {
        var r = e.d,
          i = r.tmpId,
          n = e.gMgr.actTmpMgr.getMb(i),
          o = n && n.d && n.d.boxes;
        return t.BOXES.getReachItemList({
          score: r.score,
          boxes: r.boxes,
          rwdList: o
        })
      }, t.getReachItemList4TaskRcdByCtrl = function(e, r) {
        var i = e.d,
          n = i.tmpId,
          o = e.gMgr.actTmpMgr.getMb(n),
          a = o && o.d && o.d.boxes,
          s = (e.taskRcdMgr.getMb(r) || {}).d || {};
        return t.BOXES.getReachItemListByTaskRcd({
          boxes: i.boxes,
          rwdList: a,
          taskRcd: s
        })
      }
    }(t.ACT || (t.ACT = {}))
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function r() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(r, e), r.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._mbClass = t.BaseCtrl, this.mbIdKeys = ["id"]
      }, r
    }(t.BaseMgr);
    t.ActNoticeMgr = e, s(e.prototype, "G.ActNoticeMgr"), t.GMgr.register(e);
    var i = function(e) {
      function r() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(r, e), r.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._mbClass = t.BaseCtrl, this.mbIdKeys = ["id"]
      }, r
    }(t.BaseMgr);
    t.ActTmpMgr = i, s(i.prototype, "G.ActTmpMgr"), t.GMgr.register(i);
    var n = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.recv = function(t, e, r) {
        this.request2("gs.act.recv", {
          batchId: this.d.batchId,
          taskIdx: this.d.idx,
          taskId: t
        }, e, r)
      }, e
    }(t.BaseCtrl);
    t.ActTaskRcdCtrl = n, s(n.prototype, "G.ActTaskRcdCtrl");
    var o = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._mbClass = a, this.mbIdKeys = ["idx"]
      }, e.prototype.buy = function(t, e, r, i, n, o) {
        this.request2("gs.act.buy", {
          batchId: t,
          shopIdx: e,
          shopItemId: r,
          count: i
        }, n, o)
      }, e
    }(t.BaseMgr);
    t.ActShopRcdMgr = o, s(o.prototype, "G.ActShopRcdMgr");
    var a = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e
    }(t.BaseCtrl);
    t.ActShopRcdCtrl = a, s(a.prototype, "G.ActShopRcdCtrl");
    var l = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._mbClass = u, this.mbIdKeys = ["type"]
      }, e.prototype.getRankAward = function(t, e, r) {
        this.request2("gs.act.getRankAward", t, e, r)
      }, e
    }(t.BaseMgr);
    t.ActRankMgr = l, s(l.prototype, "G.ActRankMgr");
    var u = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e
    }(t.BaseCtrl);
    t.ActRankCtrl = u, s(u.prototype, "G.ActRankCtrl");
    var d = function(e) {
      function i() {
        var t = this;
        return (t = e.apply(this, arguments) || this).initedShop = !1, t
      }
      return c(i, e), Object.defineProperty(i.prototype, "taskRcdMgr", {
        get: function() {
          return this._taskRcdMgr
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "shopRcdMgr", {
        get: function() {
          return this._shopRcdMgr
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "rankMgr", {
        get: function() {
          return this._rankMgr
        },
        enumerable: !1,
        configurable: !0
      }), i.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._taskRcdMgr = new t.BaseMgr({
          mbIdKeys: ["idx"],
          mbClass: n
        }), this._shopRcdMgr = new o, this._rankMgr = new l, this._addOperKey("_taskRcdMgr"), this._addOperKey("_shopRcdMgr"), this._addOperKey("_rankMgr")
      }, i.prototype._onGMgrReady_b = function(t) {
        e.prototype._onGMgrReady_b.call(this, t), this.taskRcdMgr.on(p.ON_ADD_MB, this._initRedCtrl, this)
      }, i.prototype._onEnterGame_b = function(t) {
        e.prototype._onEnterGame_b.call(this, t)
      }, i.prototype._initRedCtrl = function() {
        -1 == t.ACT.getActTypeClassify(2).indexOf(this.d.tmpType) || this._initTimeLimitActRedCtrl()
      }, i.prototype._initTimeLimitActRedCtrl = function() {
        var t = this;
        if (null != t.taskRcdMgr.getMb(0)) {
          var e = r.RED.mgr.get("timeLimitAct");
          null == e && (e = this.gMgr.createRedCtrl("timeLimitAct")), e.register("timeLimitAct" + t.d.tmpId, {
            type: 4,
            logicEmitter: t.taskRcdMgr.getMb(0),
            logicEvents: ["progress", "recvMap"],
            logicHandler: function(e) {
              return !t.recvAll(t.d.tmpId)
            }
          }, !0)
        }
      }, i.prototype.recvAll = function(t) {
        for (var e = this.taskRcdMgr.getMb(0), i = this.gMgr.actTmpMgr.getMb(t).d.boxes, n = 0, o = e.d.progress[0], a = 0, s = i; a < s.length; a++) {
          var c = s[a];
          r.STR.parseNumOrStr(c[1]) <= o && n++
        }
        return !(n > Object.keys(e.d.recvMap || {}).length)
      }, i.prototype.getBagItem = function(t) {
        return this.d.bag && this.d.bag[t] || 0
      }, i.prototype._getTarget = function(t, e) {
        var r = this.gMgr.actTmpMgr.getMb(this.d.tmpId),
          i = null;
        return 1 == t ? i = r.d.tasks : 2 == t ? i = r.d.shops : 3 == t && (i = r.d.ranks), i && i[e || 0]
      }, i.prototype.getMs = function(t, e, r) {
        return this._getMs(this._getTarget(e, r), t, e)
      }, i.prototype._getMs = function(e, r, i) {
        var n = this.d,
          o = n.bms,
          a = n.ems,
          s = n.bdms;
        if (i = i || 0, !o || !a || !e && 0 != i) return null;
        var c = o - (n.duration_before || 0),
          l = a + (n.duration_after || 0);
        if (e) {
          var u = e.begin,
            d = e.duration,
            p = e.duration_before,
            g = e.duration_after,
            f = u ? t.UT.addDay(s, u.split(",")[0]) : s,
            h = Math.max(o, t.UT.addDay(s, u)),
            m = d ? Math.min(a, t.UT.addDay(f, d)) : a;
          if (0 == r) return Math.max(c, t.UT.addDay(h, p, !0));
          if (1 == r) return h;
          if (2 == r) return m;
          if (3 == r) return Math.min(m, t.UT.addDay(h, g))
        } else {
          if (0 == r) return c;
          if (1 == r) return o;
          if (2 == r) return a;
          if (3 == r) return l
        }
        return console.error("错误的msType", r), null
      }, i.prototype.getPhase = function(t, e) {
        var i = this._getTarget(t, e),
          n = r.DATE.now(),
          o = this._getMs(i, 0, t),
          a = this._getMs(i, 1, t),
          s = this._getMs(i, 2, t),
          c = this._getMs(i, 3, t);
        return null == o || null == a || null == s || null == c || n < o ? 0 : n < a ? 1 : n < s ? 2 : n < c ? 3 : 4
      }, i.prototype.getPhaseEndMs = function(t, e) {
        var i = this._getTarget(t, e),
          n = r.DATE.now(),
          o = this._getMs(i, 0, t),
          a = this._getMs(i, 1, t),
          s = this._getMs(i, 2, t),
          c = this._getMs(i, 3, t);
        return null == o || null == a || null == s || null == c ? 0 : n < o ? o : n < a ? a : n < s ? s : n < c ? c : 0
      }, i.prototype.getPhaseRemainMs = function(t, e) {
        return this.getPhaseEndMs(t, e) - r.DATE.now()
      }, i.prototype.recvTLAward = function(t, e, r) {
        this.request2("gs.act.recvTLAward", {
          batchId: this.d.batchId,
          taskId: t
        }, e, r)
      }, i.prototype.recvBoxes = function(t, e, r, i) {
        this.request2("gs.act.recvBoxes", {
          batchId: this.d.batchId,
          taskId: t,
          wayType: e
        }, r, i)
      }, i.prototype.refreshTask = function(t, e) {
        this.request2("gs.act.refreshTask", {
          batchId: this.d.batchId
        }, t, e)
      }, i.prototype.giftBuy = function(t, e, r, i) {
        this.request2("gs.act.giftBuy", {
          batchId: this.d.batchId,
          giftId: t,
          count: e
        }, r, i)
      }, i.prototype.giftRcdList = function() {
        var e = this.d,
          i = e.giftRcd,
          n = this.gMgr.actTmpMgr.getMb(e.tmpId);
        if (!n) return {};
        for (var o = n.d.gift, a = {}, s = 0; s < o.length; s++) {
          var c = o[s];
          a[c.id] = c
        }
        var l = {};
        for (var u in i) {
          var d = i[u],
            p = a[u];
          p && (1 == p.limitType ? d[1] < r.DATE.getMidnightMs() && (d[0] = 0, d[1] = r.DATE.getMidnightMs()) : 3 == p.limitType ? d[1] < t.UT_TIME.getZero4Monday() && (d[0] = 0, d[1] = t.UT_TIME.getZero4Monday()) : 4 == p.limitType && d[1] < t.UT_TIME.getZero4Month() && (d[0] = 0, d[1] = t.UT_TIME.getZero4Month()), l[u] = d)
        }
        return l
      }, i.prototype.getGiftVideoTimes = function() {
        var t = (this.d.ext || {}).shopVideo;
        if (!t) return {};
        var e = {};
        for (var r in t) {
          var i = t[r];
          e[r] = i[0]
        }
        return e
      }, i.prototype.getOrderAward = function(t, e) {
        this.request2("gs.act.getOrderAward", {
          batchId: this.d.batchId
        }, t, e)
      }, i
    }(t.BaseCtrl);
    t.ActCtrl = d, s(d.prototype, "G.ActCtrl");
    var p = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._mbClass = d, this.mbIdKeys = ["batchId"], this._onSyncDataOrder = 16
      }, i.prototype._onInitBeforeEnterGame = function(t) {
        this.gMgr.createRedCtrl("rank"), this.gMgr.createRedCtrl("timeLimitAct")
      }, i.prototype._onEnterGame = function(t) {
        var e = this;
        e._initRedCtrl(), e.onEmitter(e.gMgr.notifyCtrl, "act_refreshBatch", (function(t) {
          var r = t.data,
            i = r && r.refreshBatchIds ? r.refreshBatchIds : [];
          e.syncBatchInfo(i)
        }))
      }, i.prototype._initRedCtrl = function() {
        this._initTimeRewardRedCtrl(), this._initActRankCtrl()
      }, i.prototype._initActRankCtrl = function() {}, i.prototype._initTimeRewardRedCtrl = function() {
        for (var e = this.getMbs(), i = r.RED.mgr.get("timeLimitAct"), n = [], o = t.ACT.getActTypeClassify(2), a = 0; a < e.length; a++) - 1 != o.indexOf(e[a].d.tmpType) && n.push(i.genCndItem("timeLimitAct" + e[a].d.tmpId));
        i.register("all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, n)
        })
      }, i.prototype._rebuild = function(t, e, r) {
        if (e)
          for (var i in e) {
            var n = i.split("|"),
              o = n[0],
              a = n[1],
              s = t[o] = t[o] || {};
            (s[r] = s[r] || {})[a] = e[i]
          }
      }, i.prototype._onSyncData = function(t) {
        var e = t.actTot;
        if (e) {
          var r = e.tmpMap || {},
            i = e.tmpContentMap,
            n = e.taskRcdMap,
            o = e.shopRcdMap,
            a = e.rankMap,
            s = e.noticeMap,
            c = {};
          for (var l in i) null !== r[l] && ((r[l] = r[l] || {}).content = i[l]);
          for (var u in this.gMgr.actTmpMgr.updateTot({
              map: r
            }), this.gMgr.actNoticeMgr.updateTot({
              map: s
            }), this.updateTot(e), this._rebuild(c, n, "taskRcdMap"), this._rebuild(c, o, "shopRcdMap"), this._rebuild(c, a, "rankMap"), c) {
            var d = c[u],
              p = this.getMb(u);
            if (p) {
              if (d.taskRcdMap && p.taskRcdMgr.updateTot({
                  map: d.taskRcdMap
                }), !p.initedShop) {
                p.initedShop = !0;
                var g = this.gMgr.actTmpMgr.getMb(p.d.tmpId);
                if (!g) continue;
                var f = g.d.shops;
                if (f) {
                  for (var h = {
                      map: {}
                    }, m = 0; m < f.length; m++) h.map[m] = {
                    batchId: p.d.batchId,
                    buyMap: {},
                    idx: m
                  };
                  p.shopRcdMgr.updateTot(h)
                }
              }
              d.shopRcdMap && p.shopRcdMgr.updateTot({
                map: d.shopRcdMap
              }), d.rankMap && p.rankMgr.updateTot({
                map: d.rankMap
              })
            }
          }
        }
      }, i.prototype.getActByTmpType = function(t) {
        for (var e = 0, r = this.getMbs(); e < r.length; e++) {
          var i = r[e];
          if (i.d.tmpType == t) return i
        }
        return null
      }, i.prototype.getActiveActByTmpType = function(t) {
        for (var e = 0, r = this.getMbs(); e < r.length; e++) {
          var i = r[e];
          if (i.d.tmpType == t) {
            if (2 != i.getPhase(0)) continue;
            return i
          }
        }
        return null
      }, i.prototype.getShowActByTmpType = function(t) {
        for (var e = 0, r = this.getMbs(); e < r.length; e++) {
          var i = r[e];
          if (i.d.tmpType == t) {
            var n = i.getPhase(0);
            if (2 != n && 3 != n) continue;
            return i
          }
        }
        return null
      }, i.prototype.getActListByTmpType = function(t) {
        for (var e = [], r = 0, i = this.getMbs(); r < i.length; r++) {
          var n = i[r];
          n.d.tmpType == t && e.push(n)
        }
        return e
      }, i.prototype.getUpRankActList = function() {
        for (var e = [], r = t.ACT.getActTypeClassify(1), i = 0, n = this.getMbs(); i < n.length; i++) {
          var o = n[i],
            a = o.d.tmpType;
          if (-1 != r.indexOf(a)) {
            var s = o.getPhase(0);
            s < 2 || s > 3 || e.push(o)
          }
        }
        return e.sort((function(t, e) {
          var r, i, n = t.getPhase(0),
            o = e.getPhase(0);
          if (n != o) return n - o;
          switch (n) {
            case 2:
              r = t.d.ems, i = e.d.ems;
              break;
            case 3:
              r = t.getMs(3, 0), i = e.getMs(3, 0)
          }
          return r != i ? r - i : t.d.sort - e.d.sort
        })), e
      }, i.prototype.syncBatchInfo = function(t, e, r) {
        this.request2("gs.act.syncBatchInfo", {
          batchIdList: t
        }, e, r)
      }, i.prototype.getActNoticeList = function() {
        var t = this.mbMap,
          e = [];
        for (var i in t) {
          var n = t[i];
          if (n && n.d.noticeId && 2 == n.getPhase(0)) {
            var o = this.gMgr.actNoticeMgr.getMb(n.d.noticeId);
            if (o) {
              var a = o.d;
              a.batchId = n.d.batchId, a.cd = r.DATE.minus(r.DATE.date(n.d.ems), r.DATE.date(), "sec"), a.isNew = r.DATE.minus(r.DATE.date(), r.DATE.date(n.d.bms), "day") < 1 ? 1 : 0, e.push(a)
            }
          }
        }
        return r.ARR.sort(e, "sort:desc"), e
      }, i
    }(t.BaseMgr);
    t.ActMgr = p, s(p.prototype, "G.ActMgr"), t.GMgr.register(p)
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        var t = this;
        return (t = e.apply(this, arguments) || this)._rchgGroupUsrNum = 0, t
      }
      return c(i, e), i.prototype.ctor = function() {
        this._onSyncDataOrder = 17
      }, i.prototype._onEnterGame = function(e) {
        var r = this.gMgr.actMgr.getActByTmpType(54);
        r && (this._actCtrl = r, this._actCtrl.on(t.ActMgr.ON_ADD_MB, this._initRedCtrl, this))
      }, i.prototype._onSyncData = function(t) {
        var e = this,
          r = t && t.actTot || {};
        void 0 !== r.rchgGroupUsrNum && (e._rchgGroupUsrNum = r.rchgGroupUsrNum, e._actCtrl && e._updateRchgGroupRedCtrl())
      }, i.prototype.enter = function(t, e, r) {
        this.request2("gs.actRchgRwd.enter", t, e, r)
      }, i.prototype.recv = function(t, e, r) {
        this.request2("gs.actRchgRwd.recv", t, e, r)
      }, Object.defineProperty(i.prototype, "rchgGroupUsrNum", {
        get: function() {
          return this._rchgGroupUsrNum
        },
        enumerable: !1,
        configurable: !0
      }), i.prototype._updateRchgGroupRedCtrl = function() {
        var t = this,
          e = t._actCtrl;
        if (e)
          for (var i = r.RED.mgr.get("rchgRwd") || t.gMgr.createRedCtrl("rchgRwd"), n = 0, o = t.gMgr.actTmpMgr.getMb(e.d.tmpId).d.boxes; n < o.length; n++) {
            var a = o[n],
              s = a[0],
              c = (a[1], a[2], a[3], "act_54_grp_" + a[4] + "_t_" + s);
            i.setRed(c, t._isRchgGroupTaskCanRecv(s))
          }
      }, i.prototype._isRchgGroupTaskCanRecv = function(t) {
        var e = this,
          r = e._actCtrl;
        if (!r) return !1;
        for (var i = r.taskRcdMgr.getMb(0), n = i && i.d.progress[0] || 0, o = Object.keys(i && i.d.recvMap || {}).map(Number), a = 0, s = e.gMgr.actTmpMgr.getMb(r.d.tmpId).d.boxes; a < s.length; a++) {
          var c = s[a],
            l = c[0],
            u = c[1],
            d = (c[2], c[3], c[4]);
          if (l == t) {
            if (e.rchgGroupUsrNum < d) return !1;
            if (o.indexOf(t) >= 0) return !1;
            if (n >= u) return !0
          }
        }
      }, i.prototype._initRedCtrl = function() {
        this._initRchgGroupRedEvent(), this._updateRchgGroupRedCtrl()
      }, i.prototype._initRchgGroupRedEvent = function() {
        var t = this._actCtrl;
        if (t) {
          var e = t.taskRcdMgr.getMb(0);
          e.on("progress", this._updateRchgGroupRedCtrl, this), e.on("recvMap", this._updateRchgGroupRedCtrl, this)
        }
      }, i
    }(t.BaseCtrl);
    t.ActRchgRwdCtrl = e, s(e.prototype, "G.ActRchgRwdCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e, i = function(i) {
      function n() {
        return null !== i && i.apply(this, arguments) || this
      }
      return c(n, i), n.prototype.ctor_b = function() {
        i.prototype.ctor_b.call(this), this._onSyncDataOrder = 17, this._actCtrlMap = {}, this._scoreMap = {}, this._subTypeMap = {}
      }, n.prototype._onEnterGame = function(e) {
        for (var r = this, i = 0, n = t.ACT.getActTypeClassify(3); i < n.length; i++) {
          var o = n[i],
            a = t.D.c_act(+o),
            s = a.extParams && a.extParams[0];
          if (s) {
            var c = this.gMgr.actMgr.getActByTmpType(o);
            c && (r._actCtrlMap[o] = c, r._subTypeMap[o] = s, r.initRedCtrl(c))
          }
        }
      }, n.prototype.initRedCtrl = function(e) {
        var i = this,
          n = "act_" + e.d.tmpId,
          o = r.RED.mgr.get(n) || i.gMgr.createRedCtrl(n);
        o.register("all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [o.genCndItem("task"), o.genCndItem("rank"), o.genCndItem("buy"), o.genCndItem("shop")])
        });
        for (var a, s = t.D.m_c_actOfficials(), c = i.gMgr.actTmpMgr.getMb(e.d.tmpId), l = s.$total[i._subTypeMap[e.d.tmpType] - 1], u = [], d = 1; d <= l; d++) a = "task_" + d, o.register(a, {
          type: 0
        }), u.push(o.genCndItem(a));
        o.register("task", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [].concat(u))
        }), o.register("buy", {
          type: 4,
          logicEmitter: e,
          logicEvent: "ext",
          logicHandler: function(t) {
            var n = r.DATE.now();
            if (n < e.d.bms || n > e.d.ems) return !1;
            for (var o = 0, a = s.$useItems[i._subTypeMap[e.d.tmpType] - 1]; o < a.length; o++) {
              var c = a[o],
                l = r.D.get("c_actOfficialsItem", c);
              if (l.cost && 11 == l.cost[0]) {
                var u = (e.d.ext || {}).officials || {};
                if (!u || !u.buyRecord || !u.buyRecord[c] || u.buyRecord[c] < l.dayexChance) return !0
              }
            }
            return !1
          }
        }, !0), o.register("shop", {
          type: 4,
          logicEmitter: e,
          logicEvent: "bag",
          logicHandler: function(t) {
            for (var i, n, o = c.d.shops[0], a = e.shopRcdMgr.getMb(0), s = e.d.bag, l = 0; l < o.items.length; l++)
              if (i = o.items[l], n = r.STR.toNumsList(i[2])[0], !(null == s || null == s[n[0]] || s[n[0]] < n[1])) return i[3] <= 0 || (a && a.d.buyMap[i[0]] || 0) < i[3]
          }
        }, !0), i._updateRed(e), e.on("boxes", (function() {
          i._updateRed(e)
        }), i)
      }, n.prototype._updateRed = function(e) {
        var i = this.getCurTask(e.d.tmpType),
          n = e.d.boxes;
        if (n)
          for (var o = r.RED.mgr.get("act_" + e.d.tmpId), a = t.D.m_c_actOfficials().$total[this._subTypeMap[e.d.tmpType] - 1], s = 1; s <= a; s++) {
            var c = "task_" + s,
              l = n.indexOf(s) > -1;
            s < i.id ? o.setRed(c, !l) : s === i.id ? o.setRed(c, i.value >= i.max && !l) : o.setRed(c, !1)
          }
      }, n.prototype.getCurTask = function(i) {
        for (var n = this._subTypeMap[i], o = t.D.m_c_actOfficials().$total[n - 1], a = this._scoreMap[i], s = function(i) {
            if (!e) {
              e = {}, r.D.each("c_actOfficials", (function(t) {
                var r = t.type;
                (e[r] = e[r] || []).push({
                  id: t.id,
                  title: t.name,
                  value: 0,
                  max: t.stageScore
                })
              }));
              var n = t.D.m_c_actOfficials();
              for (var o in e) {
                e[o].sort((function(t, e) {
                  return t.max - e.max
                }));
                var a = n.$total[+o - 1] || 0;
                e[o].length = a
              }
            }
            return e[i]
          }(n), c = 0; c < s.length; c++) {
          var l = s[c];
          if (a < l.max || c == o - 1) {
            var u = c > 0 ? s[c - 1].max : 0;
            return {
              title: l.title,
              value: a - u,
              max: l.max - u,
              id: l.id
            }
          }
        }
      }, n.prototype.enter = function(t, e, r) {
        var i = this._actCtrlMap[t];
        if (!i) return e && e.call(r, null);
        var n = {
          batchId: i.d.batchId
        };
        this.request2("gs.actOfficials.enter", n, e, r)
      }, n.prototype.buyItem = function(t, e, r, i, n) {
        var o = this._actCtrlMap[t];
        if (!o) return i && i.call(n, null);
        var a = {
          batchId: o.d.batchId,
          itemId: e,
          buyNum: r
        };
        this.request2("gs.actOfficials.buyItem", a, i, n)
      }, n.prototype.useItem = function(t, e, r, i, n) {
        var o = this._actCtrlMap[t];
        if (!o) return i && i.call(n, null);
        var a = {
          batchId: o.d.batchId,
          itemId: e,
          useNum: r
        };
        this.request2("gs.actOfficials.useItem", a, i, n)
      }, n.prototype.recvGrpReachPrize = function(t, e, r, i) {
        var n = this._actCtrlMap[t];
        if (!n) return r && r.call(i, null);
        var o = {
          batchId: n.d.batchId,
          taskId: e
        };
        this.request2("gs.actOfficials.recvGrpReachPrize", o, r, i)
      }, n.prototype._onSyncData = function(t) {
        var e = this;
        if (t && t.actTot && t.actTot.officialsGrpScoreMap && t.actTot.officialsGrpScoreMap) {
          var r = t.actTot.officialsGrpScoreMap,
            i = e._actCtrlMap;
          for (var n in i) {
            var o = i[n];
            o && void 0 !== r[o.d.batchId] && (e._scoreMap[o.d.tmpType] = r[o.d.batchId], e._updateRed(o))
          }
        }
      }, n
    }(t.BaseCtrl);
    t.ActOfficialsCtrl = i, s(i.prototype, "G.ActOfficialsCtrl"), t.GMgr.register(i)
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype._onEnterGame = function(t) {
        var e = this.gMgr.actMgr.getActByTmpType(230);
        e && (this._actCtrl = e, this.gMgr.createRedCtrl("act_" + e.d.tmpId), this._updateRed(e))
      }, i.prototype.getRchgWheelTime = function() {
        var e = t.D.m_c_actSlot();
        if (!e) return 0;
        var i = r.DATE.date(),
          n = r.DATE.today(),
          o = r.DATE.minus(i, n, "sec");
        return Math.floor(o / e.$freeCd) + 1
      }, i.prototype.getFreeLeftTimes = function() {
        if (!this._actCtrl) return 0;
        var t = (this._actCtrl.d.ext || {}).rchgWheel || {},
          e = this._actCtrl.d.refreshMs || 0,
          i = t.freeCount || 0;
        e < r.DATE.today().getTime() && (i = 0);
        var n = this.getRchgWheelTime();
        return n - i >= 0 ? n - i : 0
      }, i.prototype.getPayLeftTimes = function() {
        if (!this._actCtrl) return 0;
        var t = (this._actCtrl.d.ext || {}).rchgWheel || {},
          e = r.D.getMCfg("c_actSlot"),
          i = t.payCount ? t.payCount : 0;
        return Math.floor(t.payNum / e.$rechargeNeed) - i
      }, i.prototype.enter = function(t, e) {
        this.request2("gs.actRchgWheel.enter", {
          batchId: this._actCtrl.d.batchId
        }, t, e)
      }, i.prototype.getMyLog = function(t, e, r, i) {
        this.request2("gs.actRchgWheel.getMyLog", {
          batchId: this._actCtrl.d.batchId,
          index: t,
          num: e
        }, r, i)
      }, i.prototype.startWheel = function(t, e, r, i) {
        this.request2("gs.actRchgWheel.startWheel", {
          batchId: this._actCtrl.d.batchId,
          drawNum: t
        }, e, r, i)
      }, i.prototype._updateRed = function(t) {
        var e = this,
          i = r.RED.mgr.get("act_" + t.d.tmpId),
          n = e.gMgr.actTmpMgr.getMb(t.d.tmpId);
        i.register("actSlot_3", {
          type: 4,
          logicEmitter: t,
          logicEvent: "ext",
          logicHandler: function(t) {
            return e.getFreeLeftTimes() > 0
          }
        }, !0), i.register("actSlot_4", {
          type: 4,
          logicEmitter: t,
          logicEvent: "ext",
          logicHandler: function(t) {
            return e.getPayLeftTimes() > 0
          }
        }, !0), i.register("actSlot_1", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [i.genCndItem("actSlot_3"), i.genCndItem("actSlot_4")])
        }), i.register("shop", {
          type: 4,
          logicEmitter: t,
          logicEvent: "bag",
          logicHandler: function(e) {
            for (var i, o = n.d.shops[0], a = t.shopRcdMgr.getMb(0), s = t.d.bag, c = 0; c < o.items.length; c++) {
              var l = o.items[c];
              if (i = r.STR.toNumsList(l[2])[0], !(null == s || null == s[i[0]] || s[i[0]] < i[1])) {
                var u = l[3];
                return u <= 0 || (a && a.d.buyMap[l[0]] || 0) < u
              }
            }
          }
        }, !0), i.register("all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [i.genCndItem("actSlot_1"), i.genCndItem("actSlot_2"), i.genCndItem("shop")])
        }), i.setRed("actSlot_2", !1), console.log("转盘redCtrl", i)
      }, i
    }(t.BaseCtrl);
    t.ActRchgWheel = e, s(e.prototype, "G.ActRchgWheel"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this);
        var e = this;
        e._onSyncDataOrder = 13, e.derive("exp", (function() {
          var t = r.D.length("c_fml") - 1;
          return e.d.lvl < t ? e.d.expc : r.D.get("c_fml", t - 1).exp
        }), ["lvl", "expc"], 1), e.derive("nextExp", (function() {
          var t = r.D.length("c_fml") - 1;
          return e.d.lvl < t ? r.D.get("c_fml", e.d.lvl).exp : r.D.get("c_fml", t - 1).exp
        }), ["lvl"]), e.derive("maxMbCnt", (function() {
          return r.D.get("c_fml", e.d.lvl).mbCountMap[0]
        }), ["lvl"]), e.derive("mbCountMap", (function() {
          return r.D.get("c_fml", e.d.lvl).mbCountMap
        }), ["lvl"]), e.derive("fullLvl", (function() {
          var t = r.D.length("c_fml") - 1;
          return e.d.lvl >= t
        }), ["lvl"])
      }, e.prototype._onInitBeforeEnterGame = function(t) {
        this.gMgr.createRedCtrl("fml"), this.gMgr.createRedCtrl("fmlHall")
      }, e.prototype._onEnterGame = function(t) {
        var e = this,
          i = r.RED.mgr.get("fml"),
          n = r.RED.mgr.get("fmlHall");
        i.register("all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [n.genCndItem("all"), i.genCndItem("dissolve"), i.genCndItem("joinFml"), i.genCndItem("build"), i.genCndItem("fmlBoss")])
        }), i.register("build", {
          type: 4,
          logicEmitter: e.gMgr.fmlMbCtrl,
          logicEvents: ["bldCountMap", "boxes"],
          logicHandler: function(i) {
            for (var n = r.D.getMCfg("c_fmlBld").$boxes || [], o = t.fmlMbCtrl.d.boxes, a = 0, s = n; a < s.length; a++)
              if (s[a][0] < e.d.score && !o[0]) return !0;
            return 0 == Object.keys(e.gMgr.fmlMbCtrl.d.bldCountMap || {}).length
          }
        }, !0), e.onEmitter(e.gMgr.notifyCtrl, "syncClient", (function(t) {
          var e = t.data,
            r = e && e.$redTot && e.$redTot.map;
          r && (r.fml_dissolve && i.setRed("dissolve", !0), r.fml_joinFml && i.setRed("joinFml", !0))
        }))
      }, Object.defineProperty(e.prototype, "fml", {
        get: function() {
          return this.data
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(e.prototype, "uInv", {
        get: function() {
          return this._uInv
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(e.prototype, "fInv", {
        get: function() {
          return this._fInv
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(e.prototype, "myApply", {
        get: function() {
          return this._myApply || []
        },
        enumerable: !1,
        configurable: !0
      }), e.prototype._onSyncData = function(t) {
        var e = t.fmlTot;
        e && (e.fml && this.setData(e.fml), e.apply && this.setData({
          applyL: e.apply
        }), e.uInv && (this._uInv ? this._uInv = this._uInv.concat(e.uInv) : this._uInv = e.uInv), e.fInv && (this._fInv ? this._fInv = this._fInv.concat(e.fInv) : this._fInv = e.fInv), e.myApply && (this._myApply = e.myApply))
      }, e.prototype.enter = function(t, e) {
        (r.OBJ.isEmpty(t) || t.mbL) && this.gMgr.fmlMbMgr.rmAllMbs(), this.request2("gs.fml.enter", t, (function() {
          e && e()
        }))
      }, e.prototype.create = function(t, e, r) {
        this.request2("gs.fml.create", t, (function(t) {
          e && e.call(r, t)
        }))
      }, e.prototype.join = function(t, e, r) {
        this.request2("gs.fml.join", t, (function() {
          e && e()
        }), r)
      }, e.prototype.handleApply = function(t, e) {
        this.request2("gs.fml.handleApply", t, (function() {
          e && e()
        }))
      }, e.prototype.inv = function(t, e) {
        this.request2("gs.fml.inv", t, (function() {
          e && e()
        }))
      }, e.prototype.handleInv = function(t, e) {
        this.request2("gs.fml.handleInv", t, (function() {
          e && e()
        }))
      }, e.prototype.chgPos = function(t, r, i) {
        var n = this;
        n.request2("gs.fml.chgPos", t, (function() {
          r && r(), n.emit(e.ON_UPDATE_POS)
        }), i)
      }, e.prototype.bld = function(t, e) {
        this.request2("gs.fml.bld", t, e)
      }, e.prototype.recvBox = function(t, e) {
        this.request2("gs.fml.recvBox", t, (function() {
          e && e()
        }))
      }, e.prototype.kick = function(t, e, r) {
        var i = this;
        i.request2("gs.fml.kick", t, (function() {
          i.gMgr.fmlMbMgr.rmMbs([t.uid]), e && e()
        }), r)
      }, e.prototype.quit = function(t) {
        var e = this;
        e.request2("gs.fml.quit", {}, (function() {
          e.gMgr.fmlMbMgr.rmMbs([e.gMgr.usrCtrl.data.id]), t && t()
        }))
      }, e.prototype.setting = function(t, e) {
        this.request2("gs.fml.setting", t, (function() {
          e && e()
        }))
      }, e.prototype.autoJoin = function(t) {
        this.request2("gs.fml.autoJoin", {}, (function() {
          t && t()
        }))
      }, e.prototype.search = function(t, e, r) {
        this.request2("gs.fml.search", {
          fid: t,
          withMb: r
        }, (function(t) {
          e(t && t.fmlTot ? t.fmlTot : null)
        }))
      }, e.prototype.getLog = function(t) {
        this.request2("gs.fml.getLog", {
          fid: this.d.id
        }, (function(e) {
          t(e && e.fmlTot && e.fmlTot.fmlLog ? e.fmlTot.fmlLog : null)
        }))
      }, e.prototype.dissolve = function(t, e) {
        this.request2("gs.fml.dissolve", t, (function() {
          e && e()
        }))
      }, e.prototype.handleApplyAll = function(t, e) {
        this.request2("gs.fml.handleApplyAll", t, (function() {
          e && e()
        }))
      }, e
    }(t.BaseCtrl);
    e.ON_UPDATE_POS = "onUpdatePos", t.FmlCtrl = e, s(e.prototype, "G.FmlCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._onSyncDataOrder = 13
      }, i.prototype._onGMgrBound_b = function(t) {
        e.prototype._onGMgrBound_b.call(this, t)
      }, i.prototype._onGMgrReady_b = function(t) {
        e.prototype._onGMgrReady_b.call(this, t)
      }, Object.defineProperty(i.prototype, "bldCountMap", {
        get: function() {
          var e = r.OBJ.clone2(this.d.bldCountMap || {});
          return t.UT.calIsRefresh(this.d.bldTime) && (e = {}), e
        },
        enumerable: !1,
        configurable: !0
      }), i.prototype.isApplyed = function(t) {
        for (var e = !1, r = this._myApply || [], i = 0; i < r.length; i++)
          if (r[i].fid == t) {
            e = !0;
            break
          } return e
      }, i.prototype.getLastApply = function() {
        var t = this._myApply;
        return t && t.length ? (r.ARR.sort(t, "msId:desc"), t[0]) : null
      }, i.prototype.hasFml = function() {
        var t = this.d;
        return t && t.fid
      }, i.prototype._onSyncData = function(t) {
        var e = t.fmlTot;
        e && (e.mb && this.setData(e.mb), e.myApply && (this._myApply = e.myApply, this.emit(i.ON_APPLY_CHANGED)))
      }, i
    }(t.BaseCtrl);
    e.ON_APPLY_CHANGED = "ON_APPLY_CHANGED", t.FmlMbCtrl = e, s(e.prototype, "G.FmlMbCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this.mbIdKeys = ["uid"], this._onSyncDataOrder = 13
      }, e.prototype._onEnterGame = function(t) {
        var e = this,
          i = r.RED.mgr.get("fmlHall");
        i.register("all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [i.genCndItem("mb"), i.genCndItem("newApply")])
        }), e.onEmitter(e.gMgr.notifyCtrl, "syncClient", (function(t) {
          var r = t.data,
            n = r && r.$redTot && r.$redTot.map;
          n && (n.fml_newApply && i.setRed("newApply", !0), (n.fml_mb_change || n.fml_pos_change) && i.setRed("mb", !0), n.fml_mb_change && e.gMgr.fmlCtrl.enter({
            fml: 1
          }))
        })), e.onEmitter(e.gMgr.notifyCtrl, "fml_chgMbs", (function(t) {
          var r = t.data,
            i = r.type,
            n = r.uid;
          5 != i && 4 != i || (e.rmMbs([n]), e.gMgr.fmlCtrl.enter({
            fml: 1
          }))
        }))
      }, e.prototype.hasMember = function(t) {
        for (var e in this.mbMap)
          if (this.mbMap[e].uid == t) return !0;
        return !1
      }, e.prototype.getMbByPos = function(t) {
        var e = [];
        for (var r in this.mbMap) {
          var i = this.mbMap[r];
          i.pos == t && e.push(i)
        }
        return e
      }, e.prototype._onSyncData = function(t) {
        var e = t.fmlTot;
        if (e) {
          var r = e.mbL;
          if (!r || !r.length) return;
          for (var i = r.length - 1; i >= 0; i--) {
            var n = r[i];
            n.uid && 0 == n.pos && (this.rmMbs([n.uid]), r.splice(i, 1))
          }
          this.updateMbs(r)
        }
      }, e
    }(t.BaseMgr);
    t.FmlMbMgr = e, s(e.prototype, "G.FmlMbMgr"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this.keys = ["uid", "dUid"]
      }, e
    }(t.MutiKeyMgr);
    t.FrdApplyMgr = e, s(e.prototype, "G.FrdApplyMgr");
    var i = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this.keys = ["dUid"]
      }, e
    }(t.MutiKeyMgr);
    t.FrdBlackMgr = i, s(i.prototype, "G.FrdBlackMgr");
    var n = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this.keys = ["uid0"]
      }, e
    }(t.MutiKeyMgr);
    t.FrdMgr = n, s(n.prototype, "G.FrdMgr");
    var o = function(t) {
      function o() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(o, t), o.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 12, this._applyMgr = new e, this._blackMgr = new i, this._frdMgr = new n
      }, o.prototype._onGMgrReady_b = function() {
        var t = this,
          e = t.gMgr.cnnMgr;
        e && e.on("ON_RECONNECTED", (function() {
          t._applyMgr.clearData(), t._blackMgr.clearData()
        }))
      }, o.prototype._onInitBeforeEnterGame = function(t) {
        this.gMgr.createRedCtrl("frd")
      }, o.prototype._onEnterGame = function(t) {
        var e = this,
          i = r.RED.mgr.get("frd");
        i.register("all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [i.genCndItem("listUpd"), i.genCndItem("newApply"), i.genCndItem("like")])
        }), i.register("like", {
          type: 4,
          logicEmitter: e,
          logicEvent: "list",
          logicHandler: function(t) {
            return null != e.frdMgr.d.l && e.likeL.length < e.frdMgr.d.l.length
          }
        }, !0), e.onEmitter(e.gMgr.notifyCtrl, "syncClient", (function(t) {
          var r = t.data,
            n = r && r.$redTot && r.$redTot.map;
          if (n) {
            if (n.frd_listUpd && (e._procListUpd(r), i.setRed("listUpd", !0)), n.frd_newApply) {
              e._procNewApply(r);
              var o = r && r.$ext && r.$ext.ilm || {};
              o.delApply && !o.addApply || i.setRed("newApply", !0)
            }
            n.frd_kick && e._procKick(r)
          }
        }))
      }, Object.defineProperty(o.prototype, "blackMgr", {
        get: function() {
          return this._blackMgr
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(o.prototype, "frdMgr", {
        get: function() {
          return this._frdMgr
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(o.prototype, "applyL", {
        get: function() {
          return this._applyMgr.d.l || []
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(o.prototype, "allBlackL", {
        get: function() {
          return this._blackMgr.d.l || []
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(o.prototype, "blackL", {
        get: function() {
          var t = this;
          return this.allBlackL.filter((function(e) {
            return e.uid == t.gMgr.usrCtrl.d.id
          }))
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(o.prototype, "beBlackL", {
        get: function() {
          var t = this;
          return this.allBlackL.filter((function(e) {
            return e.dUid == t.gMgr.usrCtrl.d.id
          }))
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(o.prototype, "frdL", {
        get: function() {
          return this._frdMgr.d.l || []
        },
        enumerable: !1,
        configurable: !0
      }), o.prototype._onSyncData = function(t) {
        var e = this,
          r = t.frdTot;
        r && (r.base && e.setData(r.base), r.apply && e._applyMgr.update(r.apply), r.black && e._blackMgr.update(r.black), r.frd && e._frdMgr.update(r.frd))
      }, Object.defineProperty(o.prototype, "likeL", {
        get: function() {
          var t = this.data;
          return t && r.DATE.isBefore(t.uTime, r.DATE.today()) && (t.list = []), t && t.list ? t.list : []
        },
        enumerable: !1,
        configurable: !0
      }), o.prototype.isFriend = function(t) {
        for (var e = 0, r = this.frdL; e < r.length; e++)
          if (r[e].uid0 == t) return !0
      }, o.prototype.isApplied = function(t) {
        for (var e = 0, r = this.applyL; e < r.length; e++)
          if (r[e].dUid == t) return !0
      }, o.prototype.isBlacked = function(t) {
        for (var e = 0, r = this.blackL; e < r.length; e++)
          if (r[e].dUid == t) return !0
      }, o.prototype.isBeBlacked = function(t) {
        for (var e = 0, r = this.beBlackL; e < r.length; e++)
          if (r[e].uid == t) return !0
      }, o.prototype.enter = function(t, e) {
        var r = this,
          i = {
            needBlackList: 1,
            needApplyList: 1,
            needFriendList: 1
          };
        r._frdMgr.clearData(), e ? (r._hasInit(r._blackMgr) && (i.needBlackList = 0), r._hasInit(r._applyMgr) && (i.needApplyList = 0)) : (r._applyMgr.clearData(), r._blackMgr.clearData()), this.request2("gs.frd.enter", i, t)
      }, o.prototype.netGetBlackList = function(t) {
        this._blackMgr.clearData(), this.request2("gs.frd.getBlackList", {}, t)
      }, o.prototype.netGetApplyList = function(t) {
        this._applyMgr.clearData(), this.request2("gs.frd.getApplyList", {}, t)
      }, o.prototype.netGetFriendList = function(t) {
        this._frdMgr.clearData(), this.request2("gs.frd.getFriendList", {}, t)
      }, o.prototype.getBlackList = function(t) {
        this._applyMgr.clearData(), this._blackMgr.clearData(), this._frdMgr.clearData(), this.request2("gs.frd.enter", {}, t)
      }, o.prototype.like = function(t, e) {
        this.request2("gs.frd.like", {
          uid: t
        }, e)
      }, o.prototype.del = function(t, e) {
        var r = this;
        r.request2("gs.frd.del", {
          uid: t
        }, (function() {
          r._frdMgr.del({
            uid0: t
          }), e && e()
        }))
      }, o.prototype.apply = function(t, e) {
        this.request2("gs.frd.applyFrd", {
          uid: t
        }, e)
      }, o.prototype.applyBatch = function(t, e) {
        this.request2("gs.frd.applyFrdBatch", {
          uids: t
        }, (function(t) {
          var r = (null == t ? void 0 : t.$ext) || {};
          e && e(r)
        }))
      }, o.prototype.handleApply = function(t, e, r) {
        var i = this;
        i.request2("gs.frd.handleApply", {
          uid: t,
          agree: e
        }, (function(n) {
          var o;
          (null === (o = n.$ext) || void 0 === o ? void 0 : o.iv) && (i._applyMgr.del({
            uid: t,
            dUid: i.gMgr.usrCtrl.d.id
          }), e && i._applyMgr.del({
            dUid: t,
            uid: i.gMgr.usrCtrl.d.id
          })), r && r()
        }))
      }, o.prototype.handleApplyBatch = function(t, e, r) {
        var i = this;
        i.request2("gs.frd.handleApplyBatch", {
          uids: t,
          agree: e
        }, (function(t) {
          for (var n, o, a = 0, s = (null === (n = null == t ? void 0 : t.$ext) || void 0 === n ? void 0 : n.il) || []; a < s.length; a++) {
            var c = s[a];
            i._applyMgr.del({
              uid: c,
              dUid: i.gMgr.usrCtrl.d.id
            }), e && i._applyMgr.del({
              dUid: c,
              uid: i.gMgr.usrCtrl.d.id
            })
          }
          r && r(null === (o = null == t ? void 0 : t.$ext) || void 0 === o ? void 0 : o.ilm)
        }))
      }, o.prototype.addBlack = function(t, e) {
        var r = this;
        r.request2("gs.frd.addBlack", {
          uid: t
        }, (function() {
          r._frdMgr.del({
            uid0: t
          }), r._applyMgr.del({
            uid: t,
            dUid: r.gMgr.usrCtrl.d.id
          }), r._applyMgr.del({
            uid: r.gMgr.usrCtrl.d.id,
            dUid: t
          }), e()
        }))
      }, o.prototype.delBlack = function(t, e) {
        var r = this;
        r.request2("gs.frd.delBlack", {
          uid: t
        }, (function() {
          r._blackMgr.del({
            dUid: t
          }), e()
        }))
      }, o.prototype.refreshRecList = function(t, e) {
        this.request2("gs.frd.refreshRecList", {
          isFree: t
        }, e)
      }, o.prototype.setFrd = function(t, e, r) {
        this.request2("gs.frd.setFrdRjt", {
          isRjtFrd: t
        }, e)
      }, o.prototype.getRecList = function() {
        var t = this,
          e = t.d.frdList,
          r = {};
        for (var i in t.applyL) r[t.applyL[i].dUid] = 3;
        for (var n in t.frdL) r[t.frdL[n].uid0] = r[t.frdL[n].uid1] = 2;
        var o = t.allBlackL;
        for (var a in o) r[o[a].uid] = r[o[a].dUid] = 1;
        for (var s = [], c = 0; c < e.length; c++) s.push({
          uid: e[c],
          state: r[e[c]] || 0
        });
        return s
      }, o.prototype._procListUpd = function(t) {
        var e = this;
        if (t && t.$ext && t.$ext.ilm && (t.$ext.ilm.add || t.$ext.ilm.del)) {
          var r = t.$ext.ilm.add || t.$ext.ilm.del;
          if (1 != r.length) return;
          e._applyMgr.del({
            uid: r[0],
            dUid: e.gMgr.usrCtrl.d.id
          }), e._applyMgr.del({
            uid: e.gMgr.usrCtrl.d.id,
            dUid: r[0]
          })
        }
      }, o.prototype._procNewApply = function(t) {
        var e = this;
        if (e._applyMgr && e._applyMgr.d && e._applyMgr.d.l) {
          if (t && t.$ext && t.$ext.ilm && t.$ext.ilm.addApply) {
            var i = t.$ext.ilm.addApply;
            if (2 != i.length) return;
            e._applyMgr.update([{
              uid: i[0],
              dUid: e.gMgr.usrCtrl.d.id,
              uTime: r.DATE.date(i[1])
            }])
          }
          if (t && t.$ext && t.$ext.ilm && t.$ext.ilm.delApply) {
            var n = t.$ext.ilm.delApply;
            if (1 != n.length) return;
            e._applyMgr.del({
              uid: e.gMgr.usrCtrl.d.id,
              dUid: n[0]
            })
          }
        }
      }, o.prototype._procKick = function(t) {
        if (t && t.$ext && t.$ext.ilm && t.$ext.ilm.del) {
          var e = t.$ext.ilm.del;
          if (1 != e.length) return;
          this._frdMgr.del({
            uid0: e[0]
          })
        }
      }, o.prototype._hasInit = function(t) {
        return !!(t && t.d && t.d.l)
      }, o
    }(t.BaseCtrl);
    t.FrdCtrl = o, s(o.prototype, "G.FrdCtrl"), t.GMgr.register(o)
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), Object.defineProperty(i.prototype, "type", {
        get: function() {
          return this._roomType
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "sid", {
        get: function() {
          return this.gMgr.usrCtrl.d.id + ""
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "rid", {
        get: function() {
          return this._rid
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "roomId", {
        get: function() {
          return this._roomId
        },
        enumerable: !1,
        configurable: !0
      }), i.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this.volume = 100, this._mbClass = r.BaseCtrl, this.mbIdKeys = ["id"], this._idx2MsgId = {}, this._idxRanges = []
      }, Object.defineProperty(i.prototype, "redKey", {
        get: function() {
          switch (this.type) {
            case "1":
              return "pri_" + this.rid;
            case "2":
              return "sys";
            case "3":
              return "gsWorld";
            case "4":
              return "crossWorld";
            case "5":
              return "fml";
            case "6":
              return "channelWorld"
          }
        },
        enumerable: !1,
        configurable: !0
      }), i.prototype.getFirstIdx = function() {
        var t = this._idxRanges;
        return t.length ? t[0][0] : 0
      }, i.prototype.getLastIdx = function() {
        var t = this._idxRanges;
        if (!t.length) return 0;
        var e = t[t.length - 1];
        return e[e.length - 1]
      }, i.prototype.count = function() {
        return r.ARR.countRanges(this._idxRanges)
      }, i.prototype.getMsgIdList = function(t, e) {
        for (var r = this._idx2MsgId, i = [], n = t; n <= e; ++n) {
          var o = r[n];
          o && (o instanceof Array ? i.concat(o) : i.push(o))
        }
        return i
      }, i.prototype.rmMbsBySid = function(t) {
        if (t) {
          var e = [];
          this.eachMb((function(r) {
            return r.d.sid == t && e.push(r.d.id), !1
          })), this.rmMbs(e)
        }
      }, i.prototype.enter = function(t, e, r) {
        for (var n = this, o = n._idxRanges, a = null, s = n.d.lastEnterIdx || 0, c = [], l = 0, u = o.length; l < u; l++) {
          var d = o[l],
            p = d[0],
            g = d[d.length - 1];
          g <= s || (null != a && c.push([a + 1, p - 1]), a = g)
        }
        var f = {
          roomId: n.roomId,
          lastIdx: n.getLastIdx()
        };
        s && (f.lastEnterIdx = s), c && (f.missingRanges = c), t && t.call(r, c), n.request2("gs.im.enter", f, (function(t) {
          n.setData({
            lastEnterIdx: n.getLastIdx(),
            entered: !0,
            red: !1,
            redCount: 0
          }), i.setRed(n.gMgr.roomMgr.redCtrl, n, !1), e && e.call(r, t)
        }), r)
      }, i.prototype.exit = function(t, e) {
        this.setData({
          entered: !1
        }), t && t.call(e)
      }, i.prototype.send = function(t, e, i, n, o) {
        var a = this,
          s = (a.rid, a.type),
          c = r.DATE.now(),
          l = a.roomId;
        if (!a.d.entered) return r.MSG.show("房间" + l + "还未进入，不能发送消息！");
        if ("3" == s) {
          var u = a._mgr.d.roomMsMap[s];
          if (u && c < u + 1e3 * r.D.getMCfg("c_chat").$chatCd) return void r.MSG.show(519)
        }
        a.request2("gs.im.send", {
          roomId: l,
          type: t,
          content: e,
          cms: c,
          ext: n
        }, i, o)
      }, i.prototype.updateTot = function(n) {
        if (n) {
          var o = n.map,
            a = [];
          if (o)
            for (var s in o) {
              var c = o[s];
              c && !c.del || a.push(s)
            }
          e.prototype.updateTot.call(this, n);
          var l = this;
          l.rmMbs(a);
          var u = l._idx2MsgId,
            d = [];
          for (var p in o) {
            var g = t.IM.getIdx(p);
            if (null != g) {
              var f = u[g];
              f != p && (f ? f instanceof Array ? f.indexOf(p) < 0 && f.push(p) : f != p && (u[g] = [f, p]) : u[g] = p, d.push(g))
            }
          }
          if (d.length) {
            var h = l._idxRanges,
              m = r.ARR.toRanges(d);
            l._idxRanges = r.ARR.mergeRanges(h, m);
            for (var y = l.count() - l.volume, _ = [], v = 0, I = h.length; v < I && !(y <= 0); v++) {
              for (var S = h[v], T = S[0], M = S[S.length - 1], D = M - T + 1 - y, C = T; C <= M && !(y <= 0); ++C) {
                y--;
                var b = u[C];
                if (delete u[C], b)
                  if (b instanceof Array)
                    for (var R = 0, G = b.length; R < G; R++) {
                      var w = b[R];
                      _.push(w)
                    } else _.push(b)
              }
              D <= 0 ? (h.splice(v, 1), v--) : S[0] = M - D + 1
            }
            if (_.length && l.rmMbs(_), l.d.entered) {
              var E = l.getLastIdx();
              if (E && "1" == l.type) {
                var k = l._idx2MsgId[E],
                  A = k instanceof Array ? k[k.length - 1] : k;
                A && l.request2("gs.im.read", {
                  msgId: A
                }, (function() {}))
              }
            } else l.setData({
              red: !0,
              redCount: Math.max(0, null == l.d.lastEnterIdx ? (l.d.redCount || 0) + 1 : l.getLastIdx() - l.d.lastEnterIdx)
            }), i.setRed(l.gMgr.roomMgr.redCtrl, l, !0);
            l.emit("ON_MSG_ID_LIST_CHANGED", m)
          }
        }
      }, i
    }(t.BaseMgr);
    t.RoomCtrl = e, s(e.prototype, "G.RoomCtrl"),
      function(t) {
        t.setRed = function(t, e, r) {
          t.setRed(e.redKey, r)
        }
      }(e = t.RoomCtrl || (t.RoomCtrl = {})), t.GMgr.register(e);
    var i = function(i) {
      function n() {
        return null !== i && i.apply(this, arguments) || this
      }
      return c(n, i), n.prototype.ctor_b = function() {
        i.prototype.ctor_b.call(this), this._mbClass = e, this._roomType2Rid = {}
      }, n.prototype.refuseStranger = function(t, e) {
        this.request2("gs.im.refuseStranger", {
          isRefuse: t
        }, e)
      }, n.prototype.delChatPri = function(t, e, r) {
        this.request2("gs.im.delChatPri", {
          toUid: t
        }, (function(t) {
          e && e.call(r, t)
        }))
      }, n.prototype.delChatPriRed = function(t, e, r) {
        this.request2("gs.im.delChatPriRed", {
          toUid: t
        }, (function(t) {
          e && e.call(r, t)
        }))
      }, n.prototype.getChannelId = function(t, e) {
        this.request2("gs.im.getChannelId", {}, (function(r) {
          t && t.call(e, r)
        }))
      }, n.prototype.changeChannel = function(t, e) {
        this.request2("gs.im.changeChannel", {}, (function(r) {
          t && t.call(e, r)
        }))
      }, n.prototype._onInitBeforeEnterGame = function(t) {
        this.redCtrl = this.gMgr.createRedCtrl("im")
      }, n.prototype._onEnterGame = function(i) {
        var n = this;
        if (n.onEmitter(i.notifyCtrl, "im_onMsg", n._onMsg), n.onEmitter(n, "ON_RM_MB", n._updateRedCtrl), n.onEmitter(n, "ON_ADD_MB", n._updateRedCtrl), n.d.priList)
          for (var o = 0, a = n.d.priList; o < a.length; o++) {
            var s = a[o],
              c = t.IM.genRoomId("1", n.gMgr.usrCtrl.d.id, s),
              l = n.gocMbByRoomId(c);
            n.d.priRedList && -1 != n.d.priRedList.indexOf(s) && (l.setData({
              red: !0,
              redCount: 1
            }), e.setRed(n.redCtrl, l, !0))
          }
        if (r.D.getMCfg("c_chat").$gsWorld) {
          var u = n.gocMb("3");
          u.enter(null, (function() {
            var t = u.getMbs();
            t.length && (t.sort((function(t, e) {
              return e.d.idx - t.d.idx
            })), n.setData({
              latestMsg: t[0].d
            }), u.exit(null))
          }))
        }
        n._updateRedCtrl()
      }, n.prototype._onMsg = function(t) {
        var e = t.data,
          r = e.msgList && e.msgList[0];
        r && "1" != r.roomType && this.setData({
          latestMsg: e.msgList[0]
        }), this._onSyncData({
          imTot: e
        })
      }, n.prototype._updateRedCtrl = function() {
        var t = this,
          e = [];
        t.eachMb((function(r) {
          if ("1" == r.type) return e.push(t.redCtrl.genCndItem(r.redKey)), !1
        })), t.redCtrl.register("pri", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, e)
        })
      }, n.prototype.gocMbByRoomId = function(e) {
        var r = this,
          i = r.getMb(e);
        if (!i) {
          var n = t.IM.getRidByRoomId(e, r.gMgr.usrCtrl.data.id.toString());
          r._updateMb(e, {
            red: !1,
            redCount: 0,
            entered: !1
          }), (i = r.getMb(e))._roomId = e, i._rid = n + "", i._roomType = t.IM.getRoomType(e), r._updateRedCtrl()
        }
        return i
      }, n.prototype.getLatestMsg = function() {
        return this.d.latestMsg
      }, n.prototype.gocMb = function(e, r) {
        var i = this._roomType2Rid[e];
        if (i && (r = i), null == r) return null;
        var n = t.IM.genRoomId(e, this.usrCtrl.d.id, r);
        return this.gocMbByRoomId(n)
      }, n.prototype._onSyncData = function(e) {
        var i = this,
          n = e.imTot;
        if (n) {
          n.imUsr && i.setData(n.imUsr), r.OBJ.merge(i._roomType2Rid, n.roomType2Rid);
          var o = n.msgMap,
            a = n.msgList,
            s = n.rmMap,
            c = {};
          if (o)
            for (var l in o) {
              var u = o[l],
                d = t.IM.getRoomId(l);
              (c[d] = c[d] || {})[l] = u
            }
          var p = [];
          if (a)
            for (var g = 0, f = a.length; g < f; g++) {
              var h = a[g];
              h.del || p.push(h.sid)
            }
          if (a)
            for (var m = 0, y = a.length; m < y; m++) {
              var _ = a[m];
              _.ext || (_.ext = {}), _.ext.bubbleId && "0" != _.ext.bubbleId || (_.ext.bubbleId = "" + (i.defaultBubbleId || 0));
              var v = _.id,
                I = t.IM.getRoomId(v);
              (c[I] = c[I] || {})[v] = _
            }
          for (var S in c) t.IM.getRoomType(S), i.gocMbByRoomId(S).updateTot({
            map: c[S]
          });
          r.OBJ.isEmpty(s) || i.eachMb((function(t) {
            var e = t.roomId,
              i = t.type,
              n = s[e];
            return n ? delete s[e] : "3" != i && "4" != i && "6" != i || (n = s[i]) && delete s[i], n && t.rmMbsBySid(n), r.OBJ.isEmpty(s)
          }))
        }
      }, n
    }(t.BaseMgr);
    t.RoomMgr = i, s(i.prototype, "G.RoomMgr"), t.GMgr.register(i), r.ifaceJHMgr.set(["gs.im.getChannelId", "gs.im.changeChannel"], !1)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.read = function(t, e) {
        var r = this.d,
          i = {
            msId: r.msId,
            allId: r.allId
          };
        if (r.isRead) return t ? t() : void 0;
        this.request2("gs.mail.read", i, t)
      }, e.prototype.oper = function(t, e) {
        var r = this.d,
          i = {
            msId: r.msId,
            allId: r.allId
          };
        if (r.isOper) return t ? t() : void 0;
        this.request2("gs.mail.oper", i, t)
      }, e.prototype.pick = function(t, e) {
        var r = this.d,
          i = {
            msId: r.msId,
            allId: r.allId
          };
        this.request2("gs.mail.pick", i, t)
      }, e.prototype.del = function(t, e) {
        var r = this.d,
          i = {
            msId: r.msId,
            allId: r.allId
          };
        this.request2("gs.mail.del", i, t)
      }, e.prototype.getView = function() {
        var t = this,
          e = t.d,
          i = {},
          n = e.mode,
          o = e.tmpId,
          a = e.param,
          s = "",
          c = "";
        if (0 == n) {
          var l = r.D.get("c_mail", o);
          l && (s = l.ttl, c = l.content)
        } else {
          var u = t._mgr.getTmp(o);
          u && (s = u.ttl, c = u.content)
        }
        return i.ttl = r.STR.trans(r.STR.placeholder(s, a)), i.content = r.STR.trans(r.STR.placeholder(c, a)), i.ext = e.ext, i.cms = r.DATE.getTime(e.cTime), i.cTimeStr_local = r.DATE.fmtLocal(e.cTime), i.eTimeStr_left = t.getLeftTime(r.DATE.minus(e.eTime, r.DATE.date(), "sec")), i.$ctrl = t, i
      }, e.prototype.getLeftTime = function(t) {
        var e = Math.round(t) / 60,
          r = e / 60,
          i = r / 24,
          n = Math.floor(i),
          o = r - 24 * n,
          a = e - 1440 * n - 60 * Math.floor(o);
        return Math.floor(a), ""
      }, e
    }(t.BaseCtrl);
    t.MailCtrl = e, s(e.prototype, "G.MailCtrl")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._mbClass = t.MailCtrl, this._tmpMap = {}, this.mbIdKeys = ["msId", "allId"], this._onSyncDataOrder = 15
      }, i.prototype._onInitBeforeEnterGame = function(t) {
        this.gMgr.createRedCtrl("mail")
      }, i.prototype._onEnterGame = function(t) {
        var e = r.RED.mgr.get("mail");
        e.register("all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [e.genCndItem("modeXlsx"), e.genCndItem("modeGm")])
        }), this.onEmitter(this.gMgr.notifyCtrl, "syncClient", (function(t) {
          var e = t.data;
          if (e && e.mailTot && e.mailTot.red) {
            var i = r.RED.mgr.get("mail");
            i && i.setRed("modeGm", !0)
          }
        }))
      }, i.prototype._updateRed = function() {
        for (var t = [], e = 0, i = this.getViewList(); e < i.length; e++) {
          var n = i[e];
          if (!n.$ctrl.d.isPick && (t[n.$ctrl.d.mode] = !0, t[0] && t[1])) break
        }
        var o = r.RED.mgr.get("mail");
        o.setRed("modeXlsx", t[0]), o.setRed("modeGm", t[1])
      }, i.prototype._onSyncData = function(t) {
        this.updateTot(t.mailTot)
      }, i.prototype._onWashMbData_b = function(t) {
        e.prototype._onWashMbData_b.call(this, t), t.allId ? t.msId = 0 : t.msId && (t.allId = 0)
      }, i.prototype.getTmp = function(t) {
        return this._tmpMap[t]
      }, i.prototype._onTot_b = function(t) {
        e.prototype._onTot_b.call(this, t);
        var i = this;
        if (r.OBJ.merge(i._tmpMap, t.tmpMap), t.red) {
          var n = !0,
            o = t.mailAll;
          o && (n = i._checkMailAll(o)), n && i.setData({
            isRed: !0
          })
        }
        i._updateRed()
      }, i.prototype._checkMailAll = function(t) {
        var e = this.gMgr.usrCtrl.data,
          i = t.osType || 0,
          n = t.rtType || 0;
        return !(i > 0 && i != e.cOsType || n > 0 && i != e.cRtType || t.lvl && e.lvl < t.lvl || t.vip && e.vip < t.vip || t.chnId && (e.loginChnId || e.chnId) != t.chnId || r.DATE.isAfter(e.cTime, t.cTime))
      }, i.prototype._isShowMail = function(t, e) {
        if (!(t = t || "").length || !e) return !0;
        var i = r.STR.toNums(t);
        if (!i || !i.length) return !0;
        var n = r.DATE.addMinutes(r.DATE.addHours(r.DATE.date(e), i[0]), i[1] || 0);
        return r.DATE.isAfter(n, r.DATE.date())
      }, i.prototype.getViewList = function() {
        for (var t = this, e = [], i = [], n = t.getMbs(), o = 0, a = n.length; o < a; o++) {
          var s = n[o],
            c = s.d,
            l = c.items || [];
          if (!c.isDel) {
            if (1 == c.mode)
              if (l && l.length) {
                if (c.isPick) {
                  if (!t._isShowMail(c.read_st, c.rTime)) continue;
                  if (!t._isShowMail(c.oper_st, c.pTime)) continue
                }
              } else {
                if (!t._isShowMail(c.read_st, c.rTime)) continue;
                if (!t._isShowMail(c.oper_st, c.oTime)) continue
              } var u = s.getView();
            !c.isRead || l.length && !c.isPick ? e.push(u) : i.push(u)
          }
        }
        r.ARR.sort(e, "cms:desc"), r.ARR.sort(i, "cms:desc");
        var d = e.concat(i);
        return t.setData({
          has: !!d.length
        }), d
      }, i.prototype.enter = function(t, e, r) {
        this.rmAllMbs(), this.setData({
          isRed: !1
        }), this.request2("gs.mail.getList", {}, t, e)
      }, i.prototype.pickOneKey = function(t, e) {
        this.request2("gs.mail.pickOneKey", {}, t)
      }, i.prototype.delOneKey = function(t, e, r) {
        var i = {
          mode: t
        };
        this.request2("gs.mail.delOneKey", i, e)
      }, i
    }(t.BaseMgr);
    t.MailMgr = e, s(e.prototype, "G.MailMgr"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.isValid = function() {
        var t = this.data.invalidTime;
        return !!this.data.isMain || t && r.DATE.isAfter(r.DATE.date(t), r.DATE.date())
      }, e.prototype.remainDays = function() {
        var t = this.data.invalidTime;
        return t && r.DATE.getSensoryDays(r.DATE.date(t), r.DATE.date())
      }, e.prototype.hasReceived = function() {
        var t = this.data.receiveTime;
        return t && r.DATE.equalsDay(r.DATE.date(t), r.DATE.date())
      }, e.prototype.recv = function(t, e) {
        this.request2("gs.rchgCard.recv", {
          type: this.data.type
        }, t, e)
      }, e
    }(t.BaseCtrl);
    t.RchgCardCtrl = e, s(e.prototype, "G.RchgCardCtrl")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function r() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(r, e), r.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this.mbIdKeys = ["type"], this._mbClass = t.RchgCardCtrl
      }, r.prototype.updateTot = function(t) {
        t && t.cardMap && (this.updateMbMap(t.cardMap), this._updateTimer())
      }, r.prototype._updateTimer = function() {
        var t = this.getMbs().map((function(t) {
            return t.d
          })),
          e = 0;
        if (t && t.length)
          for (var r = 0; r < t.length; r++) {
            var i = t[r],
              n = i.invalidTime && i.invalidTime.getTime() || 0;
            i.isMain || i.expire || !n || e && !(n < e) || (e = n)
          } else e = 0;
        var o = "rchgCardExpire",
          a = this.gMgr.usrTimerMgr;
        e ? a.addTimer({
          key: o,
          triggerTick: e,
          hType: "server"
        }, 2) : a.delTimer(o)
      }, r.prototype.isValid = function(t) {
        var e = this.getMb(t);
        return e && e.isValid()
      }, r
    }(t.BaseMgr);
    t.RchgCardMgr = e, s(e.prototype, "G.RchgCardMgr"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype._onEnterGame_b = function(e) {
        t.prototype._onEnterGame_b.call(this, e), this._initRedCtrl()
      }, e.prototype._initRedCtrl = function() {
        var t = this,
          e = r.RED.mgr.get("rchgRwd");
        e || (e = t.gMgr.createRedCtrl("rchgRwd")), e.register("all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [e.genCndItem("days"), e.genCndItem("act_51"), e.genCndItem("act_53"), e.genCndItem("act_52"), e.genCndItem("act_54")])
        }), e.register("days", {
          type: 4,
          logicEmitter: t,
          logicEvents: ["totDays", "progress"],
          logicHandler: function(e) {
            var i, n;
            return r.D.each("c_rchgDays", (function(e) {
              return t.d.totDays < e.id || ((n = t.d.progress ? t.d.progress[e.id] : null) && n.rvct ? void 0 : (i = !0, !0))
            })), i
          }
        }, !0)
      }, e.prototype.getReachRwdList = function() {
        var t = this.data,
          e = [];
        return r.D.each("c_rchgDays", (function(i) {
          var n = {},
            o = t.progress ? t.progress[i.id] : null;
          n.index = i.id, n.gain = r.ITEM.cal(i.rwd), n.curValue = t.totDays || 0, n.tarValue = i.id;
          var a = 2;
          o && o.rvct >= 1 ? a = 3 : n.curValue >= n.tarValue && (a = 1), n.status = a, e.push(n)
        })), e
      }, e.prototype.enter = function(t, e) {
        this.request2("gs.rchgDay.enter", {}, t, e)
      }, e.prototype.receive = function(t, e, r) {
        this.request2("gs.rchgDay.receive", {
          index: t
        }, e, r)
      }, e.prototype._onSyncData = function(t) {
        t.rchgTot && this.updateTot(t.rchgTot)
      }, e.prototype.updateTot = function(t) {
        t && t.days && this.setData(t.days)
      }, e
    }(t.BaseCtrl);
    t.RchgDayCtrl = e, s(e.prototype, "G.RchgDayCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype._onGMgrReady = function() {
        var t = this,
          e = t.data;
        t.onEmitter(t._mgr, "canGf", (function(i) {
          t.setData({
            canGf: !r.OBJ.isEmpty(e.cfg.gfItems) && i
          }), t.cal()
        })), t.onEmitter(t, "canSf", t.cal)
      }, i.prototype.pay = function(e, i, n, o, a) {
        var s = this.data,
          c = s.discountRid || s.rid,
          l = this.gMgr.sdk;
        o = r.OBJ.merge({}, {
          dstUid: i,
          rid: s.rid
        }, o || {}), t.log("拉起的充值id是: " + c), l.pay({
          rchgId: c,
          type: 0,
          value: e,
          useBalance: n,
          ext: o,
          displayName: this.data.cfg.sname
        }, (function(e, r) {
          if (e) return t.log("充值失败"), void(a && a(e));
          a && a.call(null, r)
        }))
      }, i.prototype.reset = function() {
        var t = this.data.cfg;
        this.setData({
          canSf: !r.OBJ.isEmpty(t.sfItems)
        }), this.cal()
      }, i.prototype.cal = function() {
        var t, e = this.d,
          i = this._getGainList(),
          n = e.cfg,
          o = {};
        this._mgr.d.currency, o.dmd = i[0][1] || 0, o.sendDmd = i[1][1] || 0, o.totDmd = i[2][1] || 0, o.name = r.STR.placeholder(n.name, {
          dmd: o.dmd
        }), e.canGf ? t = n.gfDesc : e.canSf && (t = n.sfDesc), t = t || n.desc, o.desc = t;
        var a = n.cny,
          s = a;
        o.discountRid = 0, o.srcCost = s, o.cost = s, o.cny = a, this.$$setData(o)
      }, i.prototype._getGainList = function() {
        var t = this.d,
          e = t.cfg,
          r = e.items || [],
          i = e.sfItems || [],
          n = e.gfItems || [],
          o = [],
          a = [],
          s = {},
          c = {},
          l = {};
        return o.push(r), t.canGf ? (a.push(i), a.push(n)) : t.canSf ? a.push(i) : a.push(r), this._calGain(o, s), s[1] = e.vipExp, this._calGain(a, l), c[1] = l[1] - s[1], [s, c, l]
      }, i.prototype._calGain = function(t, e) {
        for (var r = 0, i = t.length; r < i; r++)
          for (var n = t[r], o = 0, a = n.length; o < a; o++) {
            var s = n[o];
            2 == s.length && (e[s[0]] = (e[s[0]] || 0) + s[1])
          }
      }, i
    }(t.BaseCtrl);
    t.RchgItemCtrl = e, s(e.prototype, "G.RchgItemCtrl")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype._vipRwdRed = function() {
        for (var t = r.D.getMCfg("c_vip").$max, e = 0, i = r.RED.mgr.get("vip"), n = 1; n <= t; n++) 1 == this.getVipRwdStatus(n) ? (i.setRed("vipRwd" + n, !0), e++) : i.setRed("vipRwd" + n, !1);
        return e
      }, i.prototype.updateVipRedCtrl = function() {
        var t = this;
        r.RED.mgr.get("vip").register("all", {
          type: 4,
          logicEmitter: t,
          logicEvents: ["vipRwds", "nextVip"],
          logicHandler: function(e) {
            return t._vipRwdRed() > 0
          }
        }, !0)
      }, i.prototype._updateFstRechgRedCtrl = function() {
        for (var t = this, e = r.RED.mgr.get("fstRecharge"), i = [], n = r.D.getMCfg("c_rchg", {
            $firstRchgRewards: 1
          }).$firstRchgRewards, o = function(r) {
            var n = "tab_" + r;
            e.register(n, {
              type: 4,
              logicEmitter: t,
              logicEvent: "vipRwds",
              logicHandler: function(e) {
                return 1 == t.getVipRwdStatus(-1) && 1 === t.getFstRechgRwdStatus()[r]
              }
            }, !0), i.push(e.genCndItem(n))
          }, a = 0; a < n.length; a++) o(a);
        e.register("all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, i)
        }, !0)
      }, i.prototype.ctor = function() {
        this.mbIdKeys = ["rid"], this._mbClass = t.RchgItemCtrl, this._gfMap = {}, this._extMgr = new t.BaseMgr, this._onSyncDataOrder = 122
      }, i.prototype._onEnterGame = function() {
        this.setData({
          useYuan: r.PROJ.currencyUseYuan
        }), this.gMgr.sdk.startPolling(!0, null, !0), this.updateVipRedCtrl(), this._updateFstRechgRedCtrl()
      }, i.prototype._onGMgrReady = function() {
        var t = this,
          e = t.usrCtrl;
        t.onEmitter(e, "vipExp", (function() {
          t.$$setData(t._cal(e.d.vip + 1))
        })), t.onEmitter(t.gMgr.loginMgr.cnnMgr, "ON_RE_LOGIN", (function() {
          t.gMgr.sdk.startPolling(!0, null, !0)
        })), t.onEmitter(t.gMgr.notifyCtrl, "rchg_sendGoods", (function() {
          t.gMgr.sdk.startPolling(!0, null, !0)
        }))
      }, i.prototype._onInitBeforeEnterGame = function(e) {
        var i = this;
        i.setCurrency(), r.D.each("c_rchg", (function(e) {
          if (999 == e.type) return !1;
          var r = {},
            n = e.id;
          e.gfItems, e.sfItems, t.RCHG.hasGf(e) && (i._gfMap[n] = !0), r.rid = n, r.cfg = e, r.canSf = t.RCHG.hasSf(e);
          var o = i._updateMb(n, r, t.RchgItemCtrl);
          o && o.cal()
        })), i.setData({
          canGf: !r.OBJ.isEmpty(i._gfMap)
        }), i.gMgr.createRedCtrl("vip"), i.gMgr.createRedCtrl("fstRecharge")
      }, i.prototype._onSyncData = function(e, i) {
        var n = this;
        if (n.updateTot(e.rchgTot), "gs.sdk.sendGoods" == i && e.rchgTot && e.rchgTot.rchgList) {
          for (var o = e.rchgTot.rchgList, a = 0; a < o.length; a++) {
            var s = r.D.get("c_rchg", o[a].rid),
              c = {
                event: "paid_success",
                order_pay_amount: s.cny,
                subject_name: s.sname,
                subject_id: s.id,
                game_order_number: o[a].orderNo
              };
            t.sdk.run("sendBI", c, (function(t, e) {})), n.emit("sendGoods", o[a])
          }
          n._updateFstRechgRedCtrl()
        }
      }, i.prototype.setCurrency = function() {}, i.prototype.getCurrencyStr = function() {
        return this.d.currency ? this.d.currency.toString().toUpperCase() : ""
      }, i.prototype._cal = function(t) {
        var e = this.usrCtrl.d,
          i = e.vip || 0,
          n = e.vipExp || 0,
          o = {},
          a = r.D.getMCfg("c_vip");
        if (o.nextVip = t, o.hasNextVip = i < t && t <= a.$max, o.hasNextVip) {
          var s = r.D.get("c_vip", t).expRqd,
            c = s - n;
          o.vipExpBarValues = [n, s], o.cnyToNext = Math.ceil(c / 10)
        } else {
          var l = r.D.get("c_vip", i),
            u = l ? l.expRqd : n;
          o.vipExpBarValues = [n, u], o.cnyToNext = 0
        }
        return o
      }, i.prototype.updateTot = function(t) {
        if (t) {
          for (var e = this, i = (this.usrCtrl.d, t.rids), n = r.OBJ.clone2(e.d) || {}, o = t.vipRwds, a = [t.histRids, i], s = n.histRids = [].concat(e.d.histRids || []), c = 0, l = a.length; c < l; c++) {
            var u = a[c];
            if (u)
              for (var d = 0, p = u.length; d < p; d++) {
                var g = u[d];
                s.indexOf(g) < 0 && s.push(g)
              }
          }
          if (o && (n.vipRwds = r.ARR.mergeRanges(e.d.vipRwds, o)), t.reset) n.canGf = !r.OBJ.isEmpty(e._gfMap), e.eachMb((function(t) {
            return t.reset(), !1
          }));
          else if (i) {
            for (var f = 0, h = 0, m = i.length; h < m; h++) {
              var y = i[h],
                _ = e.getMb(y);
              _ && (e._gfMap[y] && (n.canGf = !1, f || (f = y)), _.setData({
                canSf: !1
              }))
            }
            e.gfRid = f
          }
          for (var v in e._gfMap) e.getMb(Number(v)).setData({
            canGf: n.canGf
          });
          t.frTime && (n.frTime = t.frTime), "number" == typeof t.frRwd && (!n.frRwd || n.frRwd < t.frRwd) && (n.frRwd = t.frRwd), t.lrTime && (n.lrTime = t.lrTime), e.setData(n), e.gMgr.rchgCardMgr.updateTot(t)
        }
      }, i.prototype.calCnyToNext = function(t) {
        return this._cal(t).cnyToNext
      }, i.prototype.recvVipRwd = function(t, e, r) {
        this.request2("gs.vip.recv", {
          vip: t
        }, e, r)
      }, i.prototype.getFstRchgRwdStatus = function() {
        return this.d.frRwd || 0
      }, i.prototype.getFstRechgRwdStatus = function() {
        for (var t = r.DATE.getSensoryDays(r.DATE.date(), this.d.frTime), e = this.getFstRchgRwdStatus(), i = [], n = r.D.getMCfg("c_rchg", {
            $firstRchgRewards: 1
          }).$firstRchgRewards.length, o = 0; o < n; o++) e - 1 >= o ? i[o] = 2 : t >= o && (i[o] = 1);
        return i
      }, i.prototype.getVipRwdStatus = function(t) {
        var e = this,
          i = e.d.vipRwds;
        if (i)
          for (var n = i[0].indexOf(-1) > -1 ? 1 : 0, o = i.length; n < o; n++) {
            var a = i[n],
              s = a[0],
              c = a[1] || s;
            if (t >= s && t <= c) return 2
          }
        if (-1 == t) {
          var l = [],
            u = e.d.histRids || [],
            d = 0;
          for (o = u.length; d < o; d++) {
            var p = u[d];
            r.D.get("c_rchg", p).firstRchg && l.push(u[d])
          }
          return l.length ? 1 : 0
        }
        return e.gMgr.usrCtrl.d.vip >= t ? 1 : 0
      }, i.prototype.getExtMap = function() {
        return this._extMgr.mbMap || {}
      }, i
    }(r.BaseMgr);
    t.RchgMgr = e, s(e.prototype, "G.RchgMgr"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e;
    ! function(e) {
      e.calLimit = function(e, r, i, n) {
        var o = {
          bLimit: 0,
          dLimit: 0,
          wLimit: 0,
          mLimit: 0,
          tLimit: 0
        };
        for (var a in o) {
          var s = i[a];
          if (null == s) delete o[a];
          else try {
            var c = t.calFormulaByCtx(s, n);
            o[a] = c
          } catch (t) {
            console.error("限购计算错误：" + t), o[a] = 0
          }
        }
        return o
      }, e.calCosts = function(e, i, n) {
        for (var o = {
            t: n - 1
          }, a = 0; a < i.length; a++) {
          var s = i[a];
          if (!r.STR.isNum(s[0])) throw "配置表数据有误";
          var c = parseInt(s[0]),
            l = s[1],
            u = 1;
          if (2 == s.length && r.STR.isNum(l)) u = parseInt(l);
          else if (2 != s.length || r.STR.isNum(l)) {
            for (var d = [l], p = 2; p < s.length; p++) d.push(r.STR.parseNumOrStr(s[p]));
            u = t.calFormulaByCtx(d, o)
          } else u = t.calFormulaByCtx([l], o);
          if ("number" != typeof u) throw "商城消耗配置有误" + s;
          if (u < 0) throw "商城消耗配置有误" + s;
          0 != u && e.push([c, u])
        }
        return e
      }
    }(e = t.SHOP || (t.SHOP = {}));
    var i = function(t) {
      function i() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(i, t), Object.defineProperty(i.prototype, "broken", {
        get: function() {
          return this._broken
        },
        enumerable: !1,
        configurable: !0
      }), i.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._msList4Ar = []
      }, i.prototype.$tagAr = function() {
        var t = this;
        if (!t.broken) {
          var e = t._msList4Ar,
            i = r.DATE.now(),
            n = e[e.length - 1];
          for (n && i - n < 36e5 && e.push(i); e.length > 10;) e.shift();
          10 == e.length && i - e[0] < 3e5 && (t._broken = !0)
        }
      }, i.prototype.getItemIdList = function() {
        var t = this.d.tempId,
          i = r.D.get("c_shop", t);
        return i ? r.OBJ.isEmpty(this.d.list) ? i.isStatic ? e.getStaticItems(t) : [] : this.d.list : []
      }, i.prototype.buy = function(t, e, r, i) {
        this.request2("gs.shop.buy", {
          tempId: this.data.tempId,
          itemId: t,
          count: e
        }, r, i)
      }, i.prototype.refresh = function(t, e, r) {
        this.request2("gs.shop.refresh", {
          tempId: this.data.tempId,
          type: t
        }, e, r)
      }, i.prototype.enter = function(t, i) {
        var n = this,
          o = n.d,
          a = o.tempId;
        if (!o.needToSync) {
          var s = e.check(o);
          if (!s.needToReset && !s.needToAutoRefresh) return n.setData({
            entered: !0
          }), t.call(i)
        }
        if (r.D.get("c_shop", a).isStatic) return n.setData(e.getBaseResetData(o.lResetTime, {
          entered: !0,
          needToSync: !1
        })), t.call(i);
        n.request2("gs.shop.enter", {
          tempId: a
        }, (function() {
          n.setData({
            entered: !0,
            needToSync: !1
          }), t.call(i)
        }))
      }, i.prototype.exit = function() {
        this.setData({
          entered: !1
        })
      }, i
    }(t.BaseCtrl);
    t.ShopCtrl = i, s(i.prototype, "G.ShopCtrl");
    var n = function(t) {
      function n() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(n, t), n.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._mbClass = i, this.mbIdKeys = ["tempId"], this._onSyncDataOrder = 10
      }, n.prototype.dtor_b = function() {
        t.prototype.dtor_b.call(this), this._stopCheckInterval()
      }, n.prototype._onGMgrReady_b = function(e) {
        t.prototype._onGMgrReady_b.call(this, e);
        var i = this;
        i.onEmitter(e.loginMgr, "ON_ENTER", (function() {
          i.onEmitter(i, "ON_ADD_MB", (function() {
            i._addUpdate()
          })), i.onEmitter(r.lifecycle, "ON_FOREGROUND", (function() {
            i._checkInterval(!0)
          })), i.onEmitter(r.lifecycle, "ON_BACKGROUND", (function() {
            i._stopCheckInterval()
          })), i._checkInterval(!0)
        }))
      }, n.prototype._onInitBeforeEnterGame = function(t) {
        this.gMgr.createRedCtrl("shop")
      }, n.prototype._onEnterGame = function(t) {
        this.updateRedCtrl()
      }, n.prototype._addUpdate = function() {
        this._checkInterval(!0), this.updateRedCtrl()
      }, n.prototype.updateRedCtrl = function() {
        this.emit("updateRedCtrl")
      }, n.prototype._onSyncData = function(t) {
        t.shopTot && this.updateTot(t.shopTot)
      }, n.prototype.isUnlock = function(t) {
        return !!r.D.get("c_shop", t) && this.gMgr.openCtrl.isOpened("shop_item_" + t)
      }, n.prototype.enter = function(t, i, n) {
        var o, a = this;
        if (!a.isUnlock(t)) return i.call(n, 308);
        var s = a.getMb(t);
        if (s) return s.enter(i);
        var c = r.D.get("c_shop", t);
        return c ? c.isStatic ? (a.updateTot({
          map: (o = {}, o[t] = e.getBaseResetData(null, {
            tempId: t
          }), o)
        }), a.getMb(t).enter(i, n)) : void a.request2("gs.shop.enter", {
          tempId: t
        }, (function() {
          a.getMb(t).enter(i, n)
        })) : i.call(n, 310)
      }, n.prototype._checkInterval = function(t) {
        var i = this,
          n = r.DATE.now(),
          o = i._arTempIds = i._arTempIds || [];
        if ((!i._arStartMs || n - i._arStartMs > 6e4) && (o.length = 0), t && (o.length = 0, i._arStartMs = 0, i._arCheckMs = 0), !(o.length || i._arCheckMs && i._arCheckMs - n > 1e4)) {
          r.clearInterval(i._intervalId);
          var a = 36e5,
            s = [];
          i.eachMb((function(t) {
            if (t.broken) return !1;
            var i = t.d,
              n = i.tempId;
            if (r.D.get("c_shop", n), i.needToSync) return !1;
            var o = e.check(i);
            return !o || o.needToReset || o.needToAutoRefresh ? (s.push(n), !1) : (o.leftMs && a > o.leftMs && (a = o.leftMs), !1)
          })), i._arCheckMs = n + a, s.length ? i._startAutoRefresh(s) : i._intervalId = i.setInterval((function() {
            i._checkInterval()
          }), Math.max(Math.floor(a / 10), 16))
        }
      }, n.prototype._stopCheckInterval = function() {
        this._arTempIds.length = 0, this._arStartMs = 0, this._arCheckMs = 0, this.clearInterval(this._intervalId)
      }, n.prototype._refreshStatic = function(t) {}, n.prototype._startAutoRefresh = function(t) {
        if (t && t.length) {
          for (var i = this, n = [], o = 0; o < t.length; o++) {
            var a = t[o],
              s = r.D.get("c_shop", a),
              c = i.getMb(a);
            s.isStatic ? c.setData(e.getBaseResetData(c.d.lResetTime)) : c.d.entered ? n.push(a) : c.setData({
              needToSync: !0
            })
          }
          n.length ? (i._arTempIds = [].concat(n), i._arStartMs = r.DATE.now(), i.request2("gs.shop.sync", {
            tempIds: n
          }, (function() {
            i._tagAr(n)
          }), (function() {
            i._tagAr(n)
          }))) : i._checkInterval(!0)
        }
      }, n.prototype._tagAr = function(t) {
        for (var e = this, r = 0; r < t.length; r++) {
          var i = t[r],
            n = e.getMb(i);
          n && n.$tagAr()
        }
        e.setTimeout((function() {
          e._checkInterval(!0)
        }), 1e3)
      }, n
    }(t.BaseMgr);
    t.ShopMgr = n, s(n.prototype, "G.ShopMgr"), t.GMgr.register(n)
  }(n || (n = {})),
  function(t) {
    var e;
    ! function(t) {
      ! function(t) {
        var e = {};
        t.getTasksByType = function(t) {
          return e[t] || (e[t] = [], r.D.each("c_task_ach", (function(r) {
            Math.floor(r.id / 1e4) === t && e[t].push(r.id)
          }))), e[t]
        }
      }(t.TaskCtrl_ach || (t.TaskCtrl_ach = {}))
    }(e = t.NS || (t.NS = {}));
    var i = function(t) {
      function i() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(i, t), i.prototype.getCurTasks = function(t) {
        var e = this.d,
          i = [];
        if (e)
          for (var n = e.progress || {}, o = e.recvMap || {}, a = r.D.getMCfg("c_task_ach").$classifications[t], s = 0; s < a.length; s++) {
            var c = a[s],
              l = 1e4 * c + (o[c] || 0) + 1,
              u = !1,
              d = r.D.get("c_task_ach", l);
            if (d || (d = r.D.get("c_task_ach", l - 1), u = !0), d) {
              var p = {
                cfg: d,
                progress: n[c] || 0,
                recv: u
              };
              i.push(p)
            }
          }
        return i
      }, i.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 11
      }, i.prototype._onInitBeforeEnterGame = function(t) {
        this.gMgr.createRedCtrl("daily")
      }, i.prototype._onEnterGame = function(t) {
        this._updateAchRedCtrl(this.d.progress), this.on(r.Emitter.ON_DATA, this._updateDataRedCtrl, this)
      }, i.prototype._updateDataRedCtrl = function(t) {
        if (t) {
          var e = t.progress && t.progress[0];
          if (!e) {
            var i = t.recvMap && t.recvMap[0],
              n = this.d.progress || {};
            if (!i) return;
            e = n
          }
          r.OBJ.isEmpty(e) || this._updateAchRedCtrl(e)
        }
      }, i.prototype._updateAchRedCtrl = function(t) {
        var i = r.RED.mgr.get("daily"),
          n = !1;
        for (var o in t) {
          var a = t[o],
            s = e.TaskCtrl_ach.getTasksByType(Number(o)),
            c = this.d.recvMap[o] || 0;
          c >= s.length ? i.setRed("ach" + o, !1) : a >= r.D.get("c_task_ach", s[c]).value ? (i.setRed("ach" + o, !0), n = !0) : i.setRed("ach" + o, !1)
        }
        i.setRed("ach", n)
      }, i.prototype._onSyncData = function(t) {
        var e = t.taskTot;
        e && e.ach && this.setData(e.ach)
      }, i.prototype.recv = function(t, e, r) {
        this.request2("gs.taskAch.recv", {
          id: t
        }, e, r)
      }, i.prototype.recvOneKey = function(t, e, r) {
        this.request2("gs.taskAch.recvOneKey", {
          id: t
        }, e, r)
      }, i
    }(t.BaseCtrl);
    t.TaskCtrl_ach = i, s(i.prototype, "G.TaskCtrl_ach"), t.GMgr.register(i);
    for (var n = ["c_task_main", "c_task_dly", "c_task_ach", "c_task_inv"], o = 0; o < n.length; o++) r.D.registerTranser(n[o], (function(t, e, r) {
      return -1 != r.id && (r.type || (r.type = Math.floor(r.id / 1e4)), "c_task_main" != t && (r.idx = r.id % 1e4)), r
    }))
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 11
      }, e.prototype._onInitBeforeEnterGame = function(t) {
        this.gMgr.createRedCtrl("daily")
      }, e.prototype._onEnterGame = function(t) {
        var e = this,
          i = r.RED.mgr.get("daily");
        i.register("all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [i.genCndItem("dly"), i.genCndItem("ach")])
        }), i.register("dly", {
          type: 4,
          logicEmitter: e,
          logicEvents: ["progress", "recvMap", "boxes"],
          logicHandler: function(t) {
            var i = 0;
            if (r.D.each("c_task_dly", (function(t) {
                e.d.progress && e.d.progress[t.type] >= t.value && !e.d.recvMap[t.type] && i++
              })), i > 0) return !0;
            var n = e.d.boxes || [],
              o = 0,
              a = r.D.getMCfg("c_task_dly");
            for (var s in a.$boxes) e.d.score >= a.$boxes[s][0] && o++;
            return o > Object.keys(n).length
          }
        }, !0)
      }, e.prototype._onSyncData = function(t) {
        var e = t.taskTot;
        e && e.dly && this.setData(e.dly)
      }, e.prototype.enter = function(t, e) {
        this.request2("gs.taskDly.enter", {}, t, e)
      }, e.prototype.recv = function(t, e, r) {
        this.request2("gs.taskDly.recv", {
          id: t
        }, e, r)
      }, e.prototype.recvBox = function(t, e, r) {
        this.request2("gs.taskDly.recvBox", {
          idx: t
        }, e, r)
      }, e
    }(t.BaseCtrl);
    t.TaskCtrl_dly = e, s(e.prototype, "G.TaskCtrl_dly"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 11
      }, e.prototype._onSyncData = function(t) {
        var e = t.taskTot;
        e && e.inv && this.setData(e.inv)
      }, e.prototype.recv = function(t, e, r, i) {
        this.request2("gs.taskInv.recv", {
          id: t,
          isPro: e ? 1 : 0
        }, r, i)
      }, e.prototype.recvOneKey = function(t, e, r) {
        this.request2("gs.taskInv.recvOneKey", {
          id: t
        }, e, r)
      }, e
    }(t.BaseCtrl);
    t.TaskCtrl_inv = e, s(e.prototype, "G.TaskCtrl_inv"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 11
      }, e.prototype._onSyncData = function(t) {
        var e = t.taskTot;
        e && e.main && this.setData(e.main)
      }, e.prototype.recv = function(t, e) {
        this.request2("gs.taskMain.recv", {}, t, e)
      }, e
    }(t.BaseCtrl);
    t.TaskCtrl_main = e, s(e.prototype, "G.TaskCtrl_main"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    t.getTaskSysGiftRchgIdx = function() {
      return 1
    };
    var e = function(e) {
      function n() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(n, e), n.prototype.ctor = function() {
        this._cfgTaskList = [], this._cfgGiftList = [], this._cfgTaskMap = {}
      }, Object.defineProperty(n.prototype, "endTime", {
        get: function() {
          var e = t.D.m_c_task_sys().$limitTimes,
            i = 15;
          return e[this.d.classify] && (i = e[this.d.classify]), r.DATE.addDays(r.DATE.thatDay(this.d.cTime), i)
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(n.prototype, "isShow", {
        get: function() {
          return !!this.d.cTime && r.DATE.isAfter(r.DATE.date(this.endTime), r.DATE.date())
        },
        enumerable: !1,
        configurable: !0
      }), n.prototype.getCfgTaskList = function() {
        var t = this;
        if (!t._cfgTaskList.length) {
          var e = [];
          r.D.each("c_task_sys", (function(r) {
            r.classify == t.d.classify && e.push(r)
          })), t._cfgTaskList = e
        }
        return t._cfgTaskList
      }, n.prototype.getTaskList = function(e, r) {
        var i = this.getCfgTaskList(),
          n = [],
          o = this.d.progress || {},
          a = this.d.recvMap || {};
        if (!i.length) return n;
        for (var s = 0, c = i; s < c.length; s++) {
          var l = c[s];
          if (!e || e(l)) {
            var u = {
                taskId: l.id,
                bizType: l.type,
                pram: l.pram,
                target: l.targetCount,
                finish: o[l.grpId] || 0,
                rewards: l.rewards,
                recvTimes: a[l.id] || 0
              },
              d = t.TASK.formatTaskItem(u);
            n.push(d)
          }
        }
        return t.TASK.filterTaskList(n, r)
      }, n.prototype.getBizTaskList = function(t, e) {
        return this.getTaskList((function(r) {
          return r.type == t && (!e || r.pram == e)
        }))
      }, n.prototype.getCfgGiftList = function() {
        var t = this;
        if (!t._cfgGiftList.length) {
          var e = [];
          r.D.each("c_task_sys_gift", (function(r) {
            r.classify == t.d.classify && e.push(r)
          })), t._cfgGiftList = e
        }
        return t._cfgGiftList
      }, n.prototype.getGiftList = function() {
        var e = this,
          n = e.getCfgGiftList(),
          o = [];
        if (!n.length) return o;
        for (var a = e.d.giftRcd || {}, s = 0, c = n; s < c.length; s++) {
          var l = c[s],
            u = l.id,
            d = a[u] || [0, 0],
            p = d[0],
            g = d[1],
            f = {};
          f.id = u, f.name = l.name, f.payType = l.type;
          var h = 1;
          if (f.minLvl = l.unlock || 0, f.limitType = l.maxtype, (1 == f.limitType && r.DATE.getMidnightMs() > g || 3 == f.limitType && t.UT_TIME.getZero4Monday() > g || 4 == f.limitType && t.UT_TIME.getZero4Month() > g) && (p = 0), f.buyCnt = p, f.lastTick = g, f.limit = l.max || 0, f.items = l["gain" + h], f.status = 0 != f.limitType && p >= f.limit ? 3 : 1, f.payType == i.ActGiftPayType.dmd) try {
            var m = t.calFormulaItems(l.cost, {
              t: 1 == f.status ? p + 1 : p
            })[0] || [];
            if (!m || 2 !== m.length) {
              console.error("礼包" + u + "的价格配置不对");
              continue
            }
            f.moneyId = m[0], f.price = m[1]
          } catch (t) {
            console.error("限时系统任务礼包购买消耗配置有问题", JSON.stringify(l.cost), t);
            continue
          } else {
            if (h = 1, f.price = l["rchg" + h], !f.price) {
              console.error("礼包" + u + "的充值项不存在");
              continue
            }
            f.rchgExt = {
              sysName: "limitSysTask",
              sysClassify: e.d.classify,
              giftId: f.id
            }
          }
          o.push(f)
        }
        return o
      }, n.prototype.getLvlRewardInfo = function() {
        var e = this,
          i = t.D.m_c_task_sys() || {},
          n = (i.$lvlRwdCol || {})[e.d.classify],
          o = (i.$maxLvl || {})[e.d.classify],
          a = (i.$lvlExpCol || {})[e.d.classify];
        if (!n || !a || !o) return null;
        var s = [];
        r.D.each("c_task_sys_lvl", (function(t) {
          if (t[n] && s.push({
              lvl: t.id,
              reward: t[n]
            }), t.id >= o) return !0
        }));
        for (var c = e.d.lvl, l = 1, u = [], d = !1, p = 0, g = s; p < g.length; p++) {
          var f = g[p];
          if (l = f.lvl, u = f.reward, !(d = r.ARR.has(e.d.lvlRwds || [], f.lvl))) break
        }
        return {
          cur: c,
          tar: l,
          reward: u,
          isRecv: d
        }
      }, n.prototype.recv = function(t, e, r, i) {
        this.request2("gs.taskSys.recv", {
          taskId: t
        }, e, i)
      }, n.prototype.recvOneKey = function(t, e, r, i) {
        this.request2("gs.taskSys.recvOneKey", {
          classify: this.d.classify,
          grpId: t
        }, e, i)
      }, n.prototype.recvLvlRwd = function(t, e, r, i) {
        this.request2("gs.taskSys.recvLvlRwd", {
          classify: this.d.classify,
          lvl: t
        }, e, r, i)
      }, n.prototype.giftBuy = function(t, e, r, i) {
        this.request2("gs.taskSys.giftBuy", {
          giftId: t
        }, e, r, i)
      }, n
    }(t.BaseCtrl);
    t.TaskCtrl_sys = e, s(e.prototype, "G.TaskCtrl_sys");
    var n = function(t) {
      function r() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(r, t), r.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._mbClass = e, this.mbIdKeys = ["classify"], this._onSyncDataOrder = 11
      }, r.prototype._onSyncData = function(t) {
        var e = t && t.taskTot && t.taskTot.sysMap;
        e && this.updateTot({
          map: e
        })
      }, r
    }(t.BaseMgr);
    t.TaskSysMgr = n, s(n.prototype, "G.TaskSysMgr"), t.GMgr.register(n)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._mbClass = i, this.mbIdKeys = ["bid"], this._onSyncDataOrder = 75
      }, e.prototype.recv = function(t, e, r) {
        this.request2("gs.battlePass.recv", t, e, r)
      }, e.prototype.recvAll = function(t, e, r) {
        this.request2("gs.battlePass.recvAll", {
          bid: t.bid
        }, e, r)
      }, e.prototype.buyLvl = function(t, e, r) {
        this.request2("gs.battlePass.buyLvl", {
          bid: t.bid,
          count: t.count
        }, e, r)
      }, e.prototype._onSyncData = function(t) {
        t.battlePassTot && this.updateTot(t.battlePassTot)
      }, e.prototype.updateTot = function(e) {
        t.prototype.updateTot.call(this, e)
      }, e
    }(t.BaseMgr);
    t.BattlePassMgr = e, s(e.prototype, "G.BattlePassMgr"), t.GMgr.register(e);
    var i = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._onSyncDataOrder = 75
      }, i.prototype._onInitBeforeEnterGame = function(t) {
        this.gMgr.createRedCtrl("battlePass")
      }, i.prototype._onEnterGame = function(t) {
        this._initRedCtrl()
      }, i.prototype._initRedCtrl = function() {
        var t = this,
          e = r.RED.mgr.get("battlePass");
        null == e && (e = this.gMgr.createRedCtrl("battlePass"));
        var i = r.RED.mgr.get("battlePassTask");
        null == i && (i = this.gMgr.createRedCtrl("battlePassTask"));
        var n = r.RED.mgr.get("battlePassOrder");
        null == n && (n = this.gMgr.createRedCtrl("battlePassOrder")), e.register("all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [n.genCndItem("all"), i.genCndItem("all"), i.genCndItem("battlePassTask_99")])
        }), n.register("all", {
          type: 4,
          logicEmitter: t,
          logicEvents: ["lvl", "reward"],
          logicHandler: function(e) {
            for (var r = t.d.lvl, i = t.d.reward && t.d.reward.free || [], n = t.d.reward && t.d.reward.pay || [], o = 0, a = t.getCfgs(); o < a.length; o++) {
              var s = a[o];
              if (!(r < s.lvl)) {
                if (s.freeReward && i && i.indexOf(s.lvl) < 0) return !0;
                if (t.d.orderId && s.payReward && n && n.indexOf(s.lvl) < 0) return !0
              }
            }
            return !1
          }
        }, !0)
      }, i.prototype.isEnd = function() {
        var e = r.DATE.thatDay(r.DATE.date(this.d.cTime)),
          i = t.D.m_c_battlePass(),
          n = t.UT_TIME.getRealHMSDate(23, 59, 59, i.$stay - 1, e);
        return r.DATE.now() > n.getTime()
      }, i.prototype.getCfgs = function() {
        var t = this;
        return null == t.d.cfgs && (t.d.cfgs = [], r.D.each("c_battlePass", (function(e) {
          t.d.bid == e.time && t.d.cfgs.push(e)
        }))), this.d.cfgs
      }, i
    }(t.BaseCtrl);
    t.BattlePassCtrl = i, s(i.prototype, "G.BattlePassCtrl")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function n() {
        var t = this;
        return (t = e.apply(this, arguments) || this)._taskCfgs = [], t
      }
      return c(n, e), n.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._mbClass = i, this.mbIdKeys = ["bid"], this._onSyncDataOrder = 75
      }, n.prototype._onEnterGame = function(e) {
        var i = t.D.m_c_battlePass(),
          n = Math.ceil(i.$stay / 7),
          o = [],
          a = r.RED.mgr.get("battlePassTask"),
          s = this.gMgr.battlePassMgr.mbMap,
          c = s[Object.keys(s)[0]],
          l = 0;
        c && (l = c.d.bid), null == a && (a = this.gMgr.createRedCtrl("battlePassTask"));
        for (var u = 1; u <= n; u++) o.push(a.genCndItem("battlePassTask_" + u));
        a.register("all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, o)
        }), this._initTaskCfgs(l), this._updateRedCtrl()
      }, n.prototype._initTaskCfgs = function(t) {
        var e = this;
        e._taskCfgs = [], r.D.each("c_battlePassTask", (function(r) {
          t == r.time && e._taskCfgs.push(r)
        }))
      }, n.prototype._updateRedCtrl = function() {
        var e = this,
          i = r.RED.mgr.get("battlePassTask");
        null == i && (i = this.gMgr.createRedCtrl("battlePassTask"));
        for (var n = t.D.m_c_battlePass(), o = Math.ceil(n.$stay / 7), a = 1; a <= o; a++) i.setRed("battlePassTask_" + a, !1);
        i.setRed("battlePassTask_99", !1);
        for (var s = 0, c = e._taskCfgs; s < c.length; s++) {
          var l = c[s];
          e.getTaskValue(l) >= l.value && !e.isReceive(l) && i.setRed("battlePassTask_" + l.label, !0)
        }
      }, n.prototype.isReceive = function(t) {
        var e, r = "";
        if (t.label >= 99) {
          if (r = t.time + "|99", (e = this.mbMap[r]) && e.d.rcd) return e.d.rcd[t.id]
        } else if (r = t.time + "|" + t.label, (e = this.getMb(r)) && e.d.rcd) return e.d.rcd[t.id];
        return 0
      }, n.prototype.getTaskValue = function(t) {
        var e, r = this,
          i = 0,
          n = "";
        if (t.isLimit) {
          n = t.time + "|" + t.label, e = r.getMb(n);
          var o = t.type + "_" + (t.param || 0);
          return e && e.d.progress && e.d.progress[o] && (i = e.d.progress[o]), i
        }
        for (var a in r.mbMap) e = r.mbMap[a], o = t.type + "_" + (t.param || 0), e && e.d.progress && e.d.progress[o] && (i += e.d.progress[o]);
        return i
      }, n.prototype.taskDone = function(t, e, r) {
        this.request2("gs.battlePass.taskDone", {
          bid: t.bid,
          taskId: t.taskId
        }, e, r)
      }, n.prototype._onSyncData = function(t) {
        t.battlePassTot && this.updateTot(t.battlePassTot)
      }, n.prototype.updateTot = function(t) {
        t.taskMap && (this.updateMbMap(t.taskMap), this._updateRedCtrl())
      }, n
    }(t.BaseMgr);
    t.BattlePassTaskMgr = e, s(e.prototype, "G.BattlePassTaskMgr"), t.GMgr.register(e);
    var i = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e
    }(t.BaseCtrl);
    t.BattlePassTaskCtrl = i, s(i.prototype, "G.BattlePassTaskCtrl")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 76, this._route = "zooGamePop"
      }, e.prototype.setRoute = function(t) {
        this._route = t
      }, e.prototype.setType = function(t) {
        this._type = t
      }, e.prototype.getRoute = function() {
        return this._route
      }, e.prototype.getType = function() {
        return this._type
      }, e.prototype.enter = function(t, e, r) {
        t.type = this.getType(), this.wait("gs." + this.getRoute() + ".enter", t, e, r)
      }, e.prototype.play = function(t, e, r) {
        t.type = this.getType(), this.wait("gs." + this.getRoute() + ".play", t, e, r)
      }, e.prototype.reStart = function(t, e, r) {
        t.type = this.getType(), this.wait("gs." + this.getRoute() + ".reStart", t, e, r)
      }, e
    }(t.BaseCtrl);
    t.ZooGameBaseCtrl = e, s(e.prototype, "G.ZooGameBaseCtrl");
    var r = function(t) {
      function r() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(r, t), r.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._mbClass = e, this.mbIdKeys = ["type"], this._onSyncDataOrder = 76
      }, r.prototype._onSyncData = function(t) {
        t.zooTot && this.updateTot(t.zooTot)
      }, r.prototype.updateTot = function(t) {
        t.zooGameRecordMap && this.updateMbMap(t.zooGameRecordMap)
      }, r
    }(t.BaseMgr);
    t.ZooGameBaseMgr = r, s(r.prototype, "G.ZooGameBaseMgr"), t.GMgr.register(r)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        var e = this;
        return (e = t.apply(this, arguments) || this)._readLogTime = {}, e
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this.mbIdKeys = ["pid", "idx"]
      }, e.prototype._onSyncData = function(t) {
        var e = this;
        if (t.zooTot && t.zooTot.logMap && e.updateMbMap(t.zooTot.logMap), t.zooTot && t.zooTot.petMap) {
          var r = t.zooTot.petMap;
          for (var i in r) r[i].readLogTime && (e._readLogTime[i] = r[i].readLogTime.getTime())
        }
        t.zooTot && t.zooTot.data && t.zooTot.data.readLogTime && (e._readLogTime[0] = t.zooTot.data.readLogTime.getTime())
      }, e.prototype._onGMgrReady_a = function() {
        this.gMgr.notifyCtrl.on("zoo_pet_beFeed", (function(t) {
          console.log("动物园宠物被喂食", t.data)
        }))
      }, e.prototype.getNormalLog = function(t) {
        var e = this._getListByPetId(t);
        return this._sortLog(e.filter((function(t) {
          return 9 != t.eventType
        })))
      }, e.prototype.getNeedHandleLog = function(t) {
        var e = this,
          r = e._getListByPetId(t);
        return e._sortLog(r.filter((function(r) {
          return 0 == r.proType || !!(r.cTime && r.cTime.getTime() > ((t ? e._readLogTime[t] : e._readLogTime[0]) || 0))
        })))
      }, e.prototype.getVisitLog = function() {
        var t = this._getListByPetId();
        return this._sortLog(t.filter((function(t) {
          return 9 == t.eventType
        })))
      }, e.prototype.readLog = function(t, e) {
        this.request2("gs.zoo.readLog", {
          petId: t
        }, e)
      }, e.prototype._getListByPetId = function(t) {
        var e = this.getMbs();
        return null == t ? e : e.filter((function(e) {
          return e.pid === t
        }))
      }, e.prototype._sortLog = function(t) {
        return t.sort((function(t, e) {
          return (e.cTime && e.cTime.getTime()) - (t.cTime && t.cTime.getTime())
        }))
      }, e
    }(t.BaseMgr);
    t.ZooLogMgr = e, s(e.prototype, "G.ZooLogMgr"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e;
    ! function(t) {
      t.idTypeCfg = {
        0: {
          path: "oppt",
          key: "usr",
          idKey: "uid"
        },
        1: {
          path: "fmlList",
          key: "fml",
          idKey: "id"
        }
      }
    }(e = t.RANK || (t.RANK = {}));
    var i = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this.onPipeData(this._pipe, this)
      }, e.prototype._pipe = function(t, e, r) {
        var i = this.d.list;
        if (e.list || r) {
          for (var n = i.concat(), o = 0; o < n.length; o++) {
            var a = n[o];
            a.rank || (a.rank = o + 1)
          }
          t.list = n
        }
      }, e
    }(t.BaseCtrl);
    t.RankCtrl = i, s(i.prototype, "G.RankCtrl");
    var n = function(t) {
      function n() {
        var e = this;
        return (e = t.apply(this, arguments) || this)._listInvalidMsMap = {}, e
      }
      return c(n, t), n.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._mbClass = i, this._onSyncDataOrder = 14
      }, n.prototype._onInitBeforeEnterGame = function(t) {
        this.gMgr.createRedCtrl("rankLike")
      }, n.prototype._onEnterGame = function(t) {
        for (var e = this, i = r.RED.mgr.get("rankLike"), n = [], o = [], a = function(t) {
            i.register("rankLike" + n[t], {
              type: 4,
              logicEmitter: e.usrCtrl,
              logicEvents: ["worshipMap", "lvl"],
              logicHandler: function(r) {
                return null == e.usrCtrl.d.worshipMap[n[t]]
              }
            }, !0), o.push(i.genCndItem("rankLike" + n[t]))
          }, s = 0; s < n.length; s++) a(s);
        i.register("all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, o)
        })
      }, n.prototype._onSyncData = function(t) {
        var r = this,
          i = t.$rankTot,
          n = r.getExtMap(t);
        if (i && i.map) {
          var o = i.map,
            a = function(t) {
              var i = o[t];
              i.invalidMs && i.list && (r._listInvalidMsMap[t] = i.invalidMs), i.my && !i.my.score && (i.my.score = 0, i.my.rank = 0);
              var a = n[i.idType] || {},
                s = e.idTypeCfg[i.idType],
                c = i.list;
              c && c.length && c.map((function(t) {
                var e = t.id,
                  r = a[e];
                t[s.key] = r
              }))
            };
          for (var s in o) a(s);
          r.updateMbMap(o)
        }
      }, n.prototype.getExtMap = function(t) {
        var r = t.opptTot,
          i = {};
        for (var n in e.idTypeCfg) {
          var o = e.idTypeCfg[n];
          if (r && r[o.path])
            for (var a = r[o.path], s = i[n] = {}, c = 0; c < a.length; c++) {
              var l = a[c];
              s[l[o.idKey]] = l
            }
        }
        return i
      }, n.prototype.listInvalidMs = function(t) {
        return this._listInvalidMsMap[t.key] || 0
      }, n.prototype.syncRanks = function(t, i, n, o, a) {
        var s = this;
        i && i.length || (i = e.maskRank);
        for (var c = 0, l = 0; l < i.length; l++) c |= i[l];
        for (var u = [], d = 0; d < t.length; d++) {
          var p = t[d],
            g = e.createIdentity(p);
          u.push(g)
        }
        if (!n) {
          for (var f = [], h = 0; h < u.length; h++) {
            var m = u[h],
              y = s.getRank(m);
            y && r.PROJ.isDev && (console.log("curRank", m.clsType, m.key), console.log("curRank.invalidMs < mo.DATE.now()", y.invalidMs - r.DATE.now()), console.log("mask", c), console.log("!curRank.list", !y.list), console.log("self.listInvalidMs(one) < mo.DATE.now()", s.listInvalidMs(m) - r.DATE.now())), (!y || y.invalidMs < r.DATE.now() || 3 & c && (!y.list || s.listInvalidMs(m) < r.DATE.now())) && (console.log(">>> _list.push(", m), f.push(m))
          }
          u = f
        }
        u.length ? s.request2("gs.rank.getRanks", {
          list: u.map((function(t) {
            return t.params
          })),
          masks: i
        }, (function(t) {
          o && o.call(a)
        }), a) : o && o.call(a)
      }, n.prototype.getRank = function(t) {
        var e = this.getMb(t.key);
        if (e) return e.d
      }, n.prototype.getRankByOpt = function(t) {
        var r = e.createIdentity(t);
        return this.getRank(r)
      }, n.prototype.getSysRank = function(t, r, i, n, o, a) {
        void 0 === n && (n = 0), void 0 === a && (a = 0);
        var s = this;
        o = o || e.maskAll;
        var c = {
          clsType: "SYS",
          type: i,
          subType: n,
          idType: a
        };
        s.syncRanks([c], o, 0, (function() {
          var e = s.getRankByOpt(c);
          t && t.call(r, e)
        }))
      }, n.prototype.getActRank = function(t, r, i, n, o, a, s) {
        var c = this;
        s = s || e.maskAll;
        var l = {
          clsType: "ACT",
          type: n,
          subType: a,
          idType: o,
          batchId: i
        };
        c.syncRanks([l], s, 0, (function() {
          var e = c.getRankByOpt(l);
          t && t.call(r, e)
        }))
      }, n
    }(t.BaseMgr);
    t.RankMgr = n, s(n.prototype, "G.RankMgr"), t.GMgr.register(n)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        var e = this;
        return (e = t.apply(this, arguments) || this).sdkRedeemList = null, e
      }
      return c(e, t), e.prototype.getSdkRedeemInfo = function(t) {
        t = t || "bonbon";
        for (var e = this.sdkRedeemList || [], r = 0, i = e.length; r < i; r++)
          if (e[r].sdkBatchKey == t) return e[r];
        return null
      }, e.prototype.getForumBindNum = function() {
        var t = this.getSdkRedeemInfo("bonbon");
        return t ? t.bindNum : 0
      }, e.prototype.isGetBonbon = function() {
        var t = this.getSdkRedeemInfo("bonbon"),
          e = !1;
        return t && t.bindStatus && (1 == t.bindStatus || 2 == t.bindStatus) && (e = !0), e
      }, e.prototype.getInfo = function(t, e) {
        this.request2("gs.redeem.getInfo", {}, t, e)
      }, e.prototype.useCode = function(t, e, r) {
        this.request2("gs.redeem.useCode", t, e, r)
      }, e.prototype._onSyncData = function(t) {
        t.sdkRedeemList && this.updateList(t.sdkRedeemList)
      }, e.prototype.updateList = function(t) {
        for (var e = this.sdkRedeemList = this.sdkRedeemList || [], i = 0, n = t.length; i < n; i++) {
          for (var o = t[i], a = !0, s = 0, c = e.length; s < c; s++) {
            var l = e[s];
            o.sdkBatch == l.sdkBatch && (r.OBJ.merge(l, o), a = !1)
          }
          a && e.push(o)
        }
      }, e
    }(t.BaseCtrl);
    t.RedeemCtrl = e, s(e.prototype, "G.RedeemCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctro_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, e.prototype._onSyncData = function(t, e, r) {
        t && t.$usrTot && (t.$usrTot.vipService || t.$usrTot.extMap) && (this.setData(t.$usrTot.vipService), this._refreshRedCtrl())
      }, e.prototype._onInitBeforeEnterGame = function(t) {
        this.gMgr.createRedCtrl("vipService")
      }, e.prototype._onGMgrReady_a = function(t) {
        var e = this,
          r = this.gMgr.usrCtrl,
          i = this.gMgr.usrTimerMgr;
        r && e.onEmitter(r, "vipExp", (function() {
          e._refreshRedCtrl()
        })), i && e.onEmitter(i, "dayRefresh", (function() {
          e._refreshRedCtrl()
        }))
      }, e.prototype.updateVipService = function(t, e, r) {
        this.request2("gs.usr.updateVipService", t, e, r)
      }, e.prototype.clearVipService = function(t, e, r) {
        this.request2("gs.usr.clearVipService", t, e, r)
      }, e.prototype.isOpen = function() {
        var t = this.getCfg();
        return t && t.minVipExp <= this.gMgr.usrCtrl.d.vipExp
      }, e.prototype.getCfg = function() {
        var t = this.gMgr.openCtrl.checkAndGetExt("VipCustomerService");
        return r.OBJ.isEmpty(t) ? null : {
          name: t.cfg[0],
          ico: t.cfg[1],
          minVipExp: t.cfg[2]
        }
      }, e.prototype.rmRed = function() {
        r.RED.mgr.get("vipService").setRed("noComplete", !1), this.gMgr.usrCtrl.updateUsrExt("vipServiceRed", {
          iv: r.DATE.getTime(r.DATE.today())
        })
      }, e.prototype._refreshRedCtrl = function() {
        var t = this,
          e = r.RED.mgr.get("vipService"),
          i = !1;
        if (t.isOpen() && !t._hasFillInfo()) {
          var n = t.usrCtrl.getExtFVal("vipServiceRed");
          (!n || r.DATE.getTime(r.DATE.today()) > n) && (i = !0)
        }
        e.setRed("noComplete", i)
      }, e.prototype._hasFillInfo = function() {
        return void 0 !== this.d.status && 3 !== this.d.status
      }, e
    }(t.BaseCtrl);
    t.VipServiceCtrl = e, s(e.prototype, "G.VipServiceCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 125
      }, e.prototype.applyTokenForGs = function(t, e, i, n, o) {
        var a = {
          type: t,
          uid: this.gMgr.usrCtrl.d.id
        };
        r.OBJ.merge(a, e), this.request2("gs.thirdparty.applyToken", a, i, n, o)
      }, e.prototype.applyTokenForGw = function(t, e, i, n, o) {
        var a = {
          type: t
        };
        r.OBJ.merge(a, e), this.request2("gw.thirdparty.applyToken", a, i, n, o)
      }, e
    }(t.BaseCtrl);
    t.ThirdPartyAccessTokenCtrl = e, s(e.prototype, "G.ThirdPartyAccessTokenCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        var t = this;
        return (t = e.apply(this, arguments) || this)._rcdMap = {}, t
      }
      return c(i, e), i.prototype._onInitBeforeEnterGame = function() {
        this.gMgr.createRedCtrl("boost")
      }, i.prototype._onSyncData = function(t) {
        var e = this;
        if (t.thirdPartyTot && t.thirdPartyTot.boostUsr && e.setData(t.thirdPartyTot.boostUsr), t.thirdPartyTot && t.thirdPartyTot.boostRcdMap) {
          var i = t.thirdPartyTot.boostRcdMap;
          for (var n in i) {
            var o = i[n],
              a = e._rcdMap[o.type];
            a && a.idx > o.idx || (a && a.idx == o.idx ? r.OBJ.merge(a, o) : e._rcdMap[o.type] = o)
          }
          e._refreshRedCtrl()
        }
      }, i.prototype.netRefresh = function(t, e) {
        this.request2("gs.boost.refresh", {
          type: t
        }, e)
      }, i.prototype.netRecvRwd = function(t, e, r, i) {
        this.request2("gs.boost.recvRwd", {
          type: t,
          idx: e,
          boxId: r
        }, i)
      }, i.prototype.getOpenCfg = function(e) {
        var r = this.gMgr.openCtrl.checkAndGetExt("boost_" + e);
        if (!r) return null;
        var i = t.UT_BOOST.getActiveBatchId(r);
        return i ? t.UT_BOOST.getBoostCfg(r, 1e4 * i) : null
      }, i.prototype.getRcd = function(t) {
        var e = this.getOpenCfg(t);
        return e && this._rcdMap[t] && Math.floor(this._rcdMap[t].idx / 1e4) == e.batchId ? this._rcdMap[t] : null
      }, i.prototype._refreshRedCtrl = function() {
        var t = this,
          e = r.RED.mgr.get("boost");
        for (var n in t._rcdMap) {
          var o = t._rcdMap[n],
            a = i.RED_KEY.rwdPrefix + n;
          if (o) {
            var s = t.getOpenCfg(Number(n));
            if (s && s.batchId == Math.floor(o.idx / 1e4)) {
              var c = void 0;
              for (var l in s.rewards)
                if (s.rewards[l].progress <= o.totalProgress && (!o.rwdStatus || !o.rwdStatus[l])) {
                  c = !0;
                  break
                } if (c) {
                e.setRed(a, !0);
                continue
              }
            }
          }
          e.setRed(a, !1)
        }
      }, i
    }(t.BaseCtrl);
    e.RED_KEY = {
      rwdPrefix: "boostRwd_"
    }, t.BoostCtrl = e, s(e.prototype, "G.BoostCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this.mbIdKeys = ["msId"], this._onSyncDataOrder = 77
      }, e.prototype.getLogs = function(t) {
        this.request2("gs.reputation.getLogs", {}, t)
      }, e.prototype.view = function(t) {
        this.request2("gs.reputation.view", {}, t)
      }, e.prototype.hasChg = function() {
        var t = this.data.lastSyncTime;
        return t && r.DATE.isAfter(r.DATE.date(t), r.DATE.date(this.data.lastViewTime))
      }, e.prototype._onSyncData = function(t) {
        t && t.$usrTot && t.$usrTot.reputationTot && this.updateTot(t.$usrTot.reputationTot)
      }, e
    }(t.BaseMgr);
    t.ReputationMgr = e, s(e.prototype, "G.ReputationMgr"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.addItem = function(t, e, r, i) {
        var n, o, a = {};
        if ((e = Math.floor(e)) > 0) a.gain = ((n = {})[t] = e, n);
        else {
          if (!(e < 0)) return void(i && i("道具数量不能为0"));
          a.consume = ((o = {})[t] = -e, o)
        }
        this.doCheat("chgItem", a, r, i)
      }, e.prototype.chgItems = function(t, e, r) {
        var i = {};
        for (var n in t) {
          var o = t[n];
          o > 0 ? (i.gain = i.gain || {}, i.gain[n] = o) : o < 0 && (i.consume = i.consume || {}, i.consume[n] = -o)
        }
        this.doCheat("chgItem", i, e, r)
      }, e.prototype.sendMail = function(t, e, r, i, n) {
        var o = {
          tmpId: t,
          rewards: e,
          extParams: r
        };
        this.doCheat("sendMail", o, i, n)
      }, e.prototype.sendMailAll = function(t, e, r, i, n) {
        var o = {
          tmpId: t,
          rewards: e,
          extParams: r
        };
        this.doCheat("sendMailAll", o, i, n)
      }, e.prototype.chgSrvTime = function(t, e, r) {
        var i = {
          newTime: t
        };
        this.doCheat("chgSrvTime", i, e, r)
      }, e.prototype.doCheat = function(t, e, r, i) {
        this.request2("gs.cheater.doCheat", {
          sl: [t, JSON.stringify(e)]
        }, r, i)
      }, e
    }(t.BaseCtrl);
    t.CheaterCtrl = e, s(e.prototype, "G.CheaterCtrl"), r.PROJ.isDev && t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = t.CONTEXT.registerUsrCtxProps,
      i = function(e) {
        function r() {
          return null !== e && e.apply(this, arguments) || this
        }
        return c(r, e), r.prototype.getProp = function(r, i) {
          var n, o;
          if (!r.gMgr) {
            var a = t.getGMgr();
            if (null === (o = null === (n = null == a ? void 0 : a.usrCtrl) || void 0 === n ? void 0 : n.d) || void 0 === o || !o.id) throw console.error("gMgr未初始化"), 1001;
            r.gMgr = a
          }
          return e.prototype.getProp.call(this, r, i)
        }, r.prototype._getProp = function(t, e) {
          var r = t.__refMap,
            i = t.__refMapH,
            n = t.__stack;
          if (t.hasOwnProperty(e)) return i[e] = (i[e] || 0) + 1, t[e];
          var o = this.props[e];
          if (!o) throw console.error("属性不存在：" + e), 1001;
          var a = o.deps;
          r[e] = 1, i[e] = (i[e] || 0) + 1, n.push(e);
          for (var s = 0, c = a.length; s < c; s++) {
            var l = a[s];
            if (r[l]) throw console.error("属性循环引用：" + n.concat(l).join("->")), 1002;
            this._getProp(t, l)
          }
          var u = (0, o.getter)(t);
          return delete r[e], n.pop(), t[e] = u, u
        }, r
      }(t.CONTEXT.Context);

    function n(e, i) {
      var n;
      if (1 == e.length && r.STR.isNum(e[0])) return Number(e[0]);
      var o = [].concat(e),
        a = o.shift();
      if (!t.c_formula[a]) throw console.error("公式计算器" + e + "：公式不存在：" + a), 91099;
      var s = o.map((function(n) {
        if (r.STR.isNum(n)) return Number(n);
        var o = t.usrCtx.getProp(i, n);
        if (null == o) throw console.error("公式计算器" + e + "：上下文属性不存在：" + n), 1001;
        if ("number" != typeof o) throw console.error("公式计算器" + e + "：上下文属性类型错误：" + n), 1005;
        return o
      }));
      return (n = t.c_formula)[a].apply(n, s)
    }
    t.UsrCtx = i, s(i.prototype, "G.UsrCtx"), t.usrCtx = new i(!1), t.usrCtx.register({
      name: "usr",
      deps: [],
      getter: function(t) {
        return t.gMgr.usrCtrl.d
      }
    }), t.usrCtx.register({
      name: "taskAch",
      deps: [],
      getter: function(t) {
        return t.gMgr.taskCtrl_ach.d
      }
    }), e(t.usrCtx), t.calFormulaByCtx = n, t.calFormulaItems = function(t, e) {
      for (var i = [], o = 0; o < t.length; o++) {
        var a = t[o];
        if (!r.STR.isNum(a[0])) throw "calFormulaItems数据有误:" + JSON.stringify(t);
        var s = parseInt(a[0]),
          c = a[1],
          l = 1;
        if (2 == a.length && r.STR.isNum(c)) l = parseInt(c);
        else if (2 != a.length || r.STR.isNum(c)) {
          for (var u = [c], d = 2; d < a.length; d++) u.push(r.STR.parseNumOrStr(a[d]));
          l = n(u, e)
        } else l = n([c], e);
        if ("number" != typeof l) throw "calFormulaItems单项配置有误,消耗不是数字" + a;
        if (l < 0) throw "calFormulaItems配置有误，数量<0" + a;
        0 != l && i.push([s, l])
      }
      return i
    }
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.startMiniGame = function(t, e, r) {
        var i = this.d;
        this.request2("gs.miniGame.startMiniGame", {
          copyId: t,
          type: i.type
        }, e, r)
      }, e.prototype.endMiniGame = function(t, e, r) {
        var i = this.d;
        this.request2("gs.miniGame.endMiniGame", {
          copyId: t,
          type: i.type
        }, e, r)
      }, e
    }(t.BaseCtrl);
    t.MiniGameCtrl = e, s(e.prototype, "G.MiniGameCtrl")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function r() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(r, e), r.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this.mbIdKeys = ["type"], this._mbClass = t.MiniGameCtrl, this._onSyncDataOrder = 78
      }, r.prototype._onSyncData = function(t) {
        var e = t.miniGameTot;
        e && this.updateTot(e)
      }, r.prototype.enterMiniGame = function(t, e, r) {
        this.request2("gs.miniGame.enterMiniGame", {
          type: t
        }, e, r)
      }, r
    }(t.BaseMgr);
    t.MiniGameMgr = e, s(e.prototype, "G.MiniGameMgr"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    ! function(t) {
      t.publishType = "gn", t.isShowVconsole = !1, t.isOpenRchg = !0, t.cusIconUrl = "/resource/cusicon/", t.isYaCe = !1, t.isShowChat = !0, t.spineTest = !1, t.jumpActor = !1, t.jumpPopOnEnter = !1, t.genBGs("guideEnabled", !0), t.onV("publishType"), t.onB("isAud_ios", "isShowVconsole", "isOpenRchg", "isYaCe", "isShowChat", "guideEnabled", "spineTest", "jumpActor", "jumpPopOnEnter")
    }(t.PROJ || (t.PROJ = {}))
  }(r || (r = {})),
  function(t) {
    ! function(e) {
      function i(e) {
        var i = r.D.get("c_share", e);
        if (!i) return !0;
        var n = t.getGMgr(),
          o = i.limit,
          a = n.shareMgr.getMb(e),
          s = a ? a.recvCnt : 0;
        return o && s >= o
      }

      function n(e, i) {
        var n = r.D.get("c_share", e);
        return !(!n || !n.openId) && t.getGMgr().sysOpenCtrl.isOpen(n.openId, i)
      }
      e.randName = function(e) {
        var i = r.D.getMCfg("c_usrName"),
          n = r.D.get("c_usrName", r.NUM.rand(1, i.$count_first)),
          o = r.D.get("c_usrName", r.NUM.rand(1, e ? i.$count_male : i.$count_female)),
          a = t.UT.isEn();
        return n.first + (a ? " " : "") + (e ? o.male : o.female)
      }, e.judgeChn = function(e, r) {
        var i, n, o = r || (null === (n = null === (i = t.getGMgr()) || void 0 === i ? void 0 : i.sdk.getInitData()) || void 0 === n ? void 0 : n.chnId);
        return !!o && e.indexOf(o) > -1
      }, e.isZfb = function(e) {
        return t.UT.judgeChn([538], e)
      }, e.isCt = function(e) {
        return t.UT.judgeChn([485], e)
      }, e.isWx = function(e) {
        return t.UT.judgeChn([537], e)
      }, e.isVivoMg = function(e) {
        return t.UT.judgeChn([471], e)
      }, e.isTt = function(e) {
        return t.UT.judgeChn([534], e)
      }, e.isHwQj = function(e) {
        return t.UT.judgeChn([100005], e)
      }, e.isSsjj = function(e) {
        return t.UT.judgeChn([373, 396], e)
      }, e.isSsjjH5 = function(e) {
        return t.UT.judgeChn([396], e)
      }, e.isHuaWeiQuickGame = function(e) {
        return t.UT.judgeChn([314], e)
      }, e.isOPPOMiniGame = function(e) {
        return t.UT.judgeChn([375], e) && r.PROJ.isMiniGame
      }, e.isChn57 = function(e) {
        return t.UT.judgeChn([323, 375, 321, 314, 496, 495, 470, 324, 314, 373, 21, 89, 396, 502, 468, 410], e)
      }, e.isHw = function() {
        return "hw" == r.PROJ.publishType
      }, e.isChn = function() {
        return "zh" == r.NET.lang || "ft" == r.NET.lang
      }, e.isZh = function() {
        return "zh" == r.NET.lang
      }, e.isEn = function() {
        return "en" == r.NET.lang
      }, e.isJp = function() {
        return "jp" == r.NET.lang
      }, e.isTh = function() {
        return "th" == r.NET.lang
      }, e.isIdn = function() {
        return "idn" == r.NET.lang
      }, e.isVie = function() {
        return "vie" == r.NET.lang
      }, e.isSpa = function() {
        return "spa" == r.NET.lang
      }, e.isDe = function() {
        return "de" == r.NET.lang
      }, e.isFra = function() {
        return "fra" == r.NET.lang
      }, e.isPt = function() {
        return "pt" == r.NET.lang
      }, e.isIt = function() {
        return "it" == r.NET.lang
      }, e.isCanShare = function(e) {
        return t.getGMgr().sdk.isEnabled("share") && n(e) && !i(e)
      }, e.isCanAd = function(e) {
        return t.getGMgr().sdk.isEnabled("playVideo") && n(e) && !i(e)
      }, e.isCanPlayAd = function(e) {
        return t.getGMgr().sdk.isEnabled("playVideo") && n(e)
      }, e.shareOverRwd = i, e.checkShareOpen = n, e.tagBI = function(e, i) {
        var n = r.OBJ.merge({
            event: e
          }, i),
          o = t.getGMgr();
        o && (o.sdk.run("sendBI", n), console.log("---------------客户端BI打点数据：", JSON.stringify(n)))
      }, e.isAdCard = function() {
        var e = t.getGMgr();
        return !!e && e.rchgCardMgr.isValid(6)
      }, e.isNoble = function() {
        var e = t.getGMgr();
        return !!e && e.rchgCardMgr.isValid(1)
      }, e.getGldAdd = function() {
        var e = 0,
          r = t.UT.isAdCard();
        if (!r) {
          var i = t.getGMgr();
          if (i) {
            var n = i.videoDoubleCtrl;
            r = n && n.isExist()
          }
        }
        return r && (e += t.D.m_c_gameCfg().$videoGldAdd / 1e4), e
      }, e.expAddByNoble = function() {
        var e = 0;
        return t.UT.isNoble() && (e = t.D.m_c_monthCard().$expAdd / 1e4), e
      }, e.getActIPCardCollectLocalData = function() {
        return t.getGMgr().gsStorage.get("actIPCardCollect") || {}
      }, e.saveActIPCardCollectLocalData = function(e) {
        var r = t.getGMgr(),
          i = r.gsStorage.get("actIPCardCollect") || {};
        i.termId = e.termId || i.termId, i.cardList = e.cardList || i.cardList, i.batchId = e.batchId || i.batchId, r.gsStorage.set("actIPCardCollect", i)
      }
    }(t.UT || (t.UT = {}))
  }(n || (n = {})),
  function(t) {
    ! function(e) {
      function i(t) {
        t = t || r.DATE.date();
        var e = r.DATE.thatDay(t);
        return r.DATE.addDays(e, 1 - (e.getDay() || 7)), e
      }

      function n(e) {
        var r = 0;
        for (var i in e) {
          var n = t.D.c_deck(i);
          if (n) {
            var o = e[i];
            !o || o <= 1 || (r += (o - 1) * n.star)
          }
        }
        return r
      }

      function o(t, e) {
        var i = [];
        if (!e || e.length <= 0) return i;
        for (var n = e.length, o = 0; o < n; o++) {
          var a = e[o],
            s = a[0][0],
            c = Math.floor(t / s);
          if (c > 0) {
            t -= c * s;
            for (var l = 0; l < c; l++) r.ITEM.inc(i, a.slice(1))
          }
        }
        return i
      }
      e.isWeekRefresh = function(t) {
        var e = r.DATE.today();
        return e = r.DATE.addDays(e, 1 - (e.getDay() || 7)), !(t && r.DATE.isAfter(r.DATE.date(t), e) && r.DATE.isBefore(r.DATE.date(t), r.DATE.addDays(e, 7)))
      }, e.isMonthRefresh = function(t) {
        var e = r.DATE.today().getMonth();
        return !t || r.DATE.date(t).getMonth() != e
      }, e.getMondayZeroMs = function() {
        var t = r.DATE.today(),
          e = r.DATE.addDays(t, 1 - (t.getDay() || 7));
        return r.DATE.getTime(e)
      }, e.getMonday4YMD = function(t) {
        var e = i(t);
        return parseInt(r.DATE.fmt(e, "YYYYMMDD"))
      }, e.getMonday = i, e.getSecondsToWeekEnd = function(t) {
        var e = t || r.DATE.date(),
          i = r.DATE.thatDay(e),
          n = r.DATE.addDays(i, 7 - (i.getDay() || 7));
        n.setHours(23, 59, 59, 999);
        var o = r.DATE.getTime(n) - r.DATE.getTime(e);
        return Math.max(0, Math.floor(o / 1e3))
      }, e.isNumRange = function(t, e) {
        if (!e || 0 == e.length) return !1;
        var r = e[0] || 1,
          i = e[1] || -1;
        return t >= r && (t <= i || -1 == i)
      }, e.calcFmlLandMature = function(t) {
        if (t && t.flwId) {
          var e = r.DATE.date(),
            i = r.OBJ.clone2(t.lastCalcTime || t.startTime);
          if (i) {
            var n = r.DATE.minus(e, i, "sec");
            if (!(n <= 0)) {
              var o = r.D.get("c_fmlLandLvl", t.lvl);
              if (o) {
                var a = o.time,
                  s = o.stock,
                  c = Math.floor(n / a),
                  l = s - (t.matureFlwCnt || 0);
                (c = Math.min(c, Math.max(0, l))) > 0 && (t.matureFlwCnt = (t.matureFlwCnt || 0) + c, t.lastCalcTime = r.DATE.addSeconds(i, c * a))
              }
            }
          }
        }
      }, e.calFlowerMarketFreeSaleMaxNum = function(t) {
        var e = 0;
        if (!t) return e;
        for (var i in t) {
          var n = r.D.get("c_flowerMarket", i);
          n && (e += n.saleMax)
        }
        return e
      }, e.getLeastActTotalStat = function(t, e) {
        var i = r.DATE.date(),
          n = Math.floor((r.DATE.getTime(i) - r.DATE.getTime(t)) / 864e5) + 1;
        if (n <= 0) return 0;
        var o = e[n],
          a = n;
        if (!o || 0 === o.length) {
          for (var s = n - 1; s >= 1; --s) {
            var c = e[s];
            if (c && c.length > 0) {
              o = c, a = s;
              break
            }
          }
          if (!o || 0 === o.length) return 0
        }
        if (a < n) return o[o.length - 1][2];
        for (var l = 60 * i.getHours() + i.getMinutes(), u = 0, d = !1, p = 0, g = o.length; p < g; ++p) {
          var f = o[p],
            h = f[0],
            m = f[1],
            y = f[2];
          if (!(l >= 60 * h + m)) {
            0 == p && (d = !0);
            break
          }
          u = y
        }
        return d && a > 1 ? e[a - 1][o.length - 1][2] : u
      }, e.calcOrderExtRwdCnt = function(t, e, r, i) {
        var n = e.orders;
        if (!n) return 0;
        for (var o = t.orders || [], a = null, s = 0, c = n.length; s < c; ++s) {
          var l = n[s];
          if (l) {
            var u = l.id,
              d = l.rid || 0;
            if (u == r) {
              if (0 != d && -1 == o.indexOf(u)) return 0;
              a = l;
              break
            }
          }
        }
        if (!a) return 0;
        var p = a.items;
        if (!p || 0 == p.length) return 0;
        var g = p[p.length - 1],
          f = Number(g[1]) || 0,
          h = t.orderScore || 0;
        if (h < f) return 0;
        var m = (t.bag || {})[i] || 0,
          y = a.extNum || 1,
          _ = t.ext || {},
          v = (_.orderExtRwdMap = _.orderExtRwdMap || {})[r] || 0;
        return Math.max(0, Math.floor((h + m - f) / y) - v)
      }, e.calcOrderExtRwdCnt2 = function(t, e, r, i) {
        var n = e.orders;
        if (!n) return 0;
        for (var o = t.orders || [], a = null, s = 0, c = n.length; s < c; ++s) {
          var l = n[s];
          if (l) {
            var u = l.id,
              d = l.rid || 0;
            if (u == r) {
              if (0 != d && -1 == o.indexOf(u)) return 0;
              a = l;
              break
            }
          }
        }
        if (!a) return 0;
        var p = a.items;
        if (!p || 0 == p.length) return 0;
        var g = p[p.length - 1],
          f = Number(g[1]) || 0;
        if ((t.orderScore || 0) < f) return 0;
        var h = t.ext || {},
          m = (h.itemGetHist || {})[i] || 0,
          y = a.extNum || 1,
          _ = (h.orderExtRwdMap = h.orderExtRwdMap || {})[r] || 0;
        return Math.max(0, Math.floor((m - f) / y) - _)
      }, e.elvesId2BookId = function(t) {
        return t - 1e4
      }, e.bookId2ElvesId = function(t) {
        return t + 1e4
      }, e.hasSpecialStr = function(t) {
        return /[^\u4e00-\u9fa5A-Za-z0-9\s\u3000，。！？：；、“”‘’《》【】（）——\-……·,.!?;:'"<>[\]{}、\/\\%_+=~`]/.test(t)
      }, e.getZooGameRankSubType = function(t, r) {
        return 1e9 * t + e.getMonday4YMD(r)
      }, e.calWeight = function(t, e, r) {
        if (!t || 0 === t.length) return -1;
        for (var i, n = 0, o = [], a = 0, s = t.length; a < s; a++) {
          var c = t[a];
          e && -1 !== e.indexOf(a) && (c = 0), c <= 0 ? o.push(-1) : (n += c, o.push(n))
        }
        if (0 === n) return -1;
        r ? (i = r.random(0, 1e4) / 1e4, r.next()) : i = Math.random();
        for (var l = 0, u = o.length; l < u; l++) {
          var d = o[l];
          if (d > 0 && d / n >= i) return l
        }
        return -1
      }, e.calIdByWeight = function(e, r) {
        for (var i = [], n = [], o = 0; o < e.length; o++) i.push(e[o][1]), n.push(e[o][0]);
        var a = t.UT.calWeight(i, null, r);
        return a < 0 ? 0 : n[a]
      }, e.getDeckStarCfg = function() {
        var t = {};
        return r.D.each("c_deck", (function(e) {
          if (e) {
            var r = e.star;
            t[r] || (t[r] = []), t[r].push(e.id)
          }
        })), t
      }, e.calCostStar = function(t, e, r) {
        for (var i = 0, n = {}, o = 0, a = Object.keys(r).map(Number).sort((function(t, e) {
            return t - e
          })); o < a.length; o++) {
          var s = a[o],
            c = r[s];
          if (c) {
            for (var l = 0, u = c; l < u.length; l++) {
              var d = u[l];
              if (i >= e) break;
              var p = t[d] ? t[d] - 1 : 0;
              if (!(p <= 0)) {
                var g = Math.ceil((e - i) / s),
                  f = Math.min(g, p);
                f > 0 && (n[d] || (n[d] = 0), n[d] += f, i += f * s)
              }
            }
            if (i >= e) break
          }
        }
        return {
          consume: n,
          star: i
        }
      }, e.calOwnCardMap = function(e) {
        var r = {};
        for (var i in e) t.D.c_deck(i) && e[i] && e[i] > 0 && (r[i] = e[i]);
        return r
      }, e.getFlowerLvlCfg = function(e, i) {
        void 0 === i && (i = 1);
        var n = r.STR.fill(i, "00"),
          o = t.D.c_flowerLvl(e + n);
        if (!o) {
          var a = t.D.c_flowerLvlCfg(i);
          if (a) {
            var s = t.D.c_flowerLvl(e);
            if (s) {
              o = {
                fLvl: i
              };
              var c = t.D.c_flowerLvlCfg(1);
              for (var l in a) {
                var u = a[l];
                o[l] = "gldCost" == l ? t.c_formula.calFlowerLvlGold(s.gldCost, u, c.gldCost) : "cd" == l ? t.c_formula.calFlowerLvlTime(s.cd, u, c.cd) : "lvlUpCost" == l ? [e - 1e3, u] : u
              }
            }
          }
        }
        return o
      }, e.transGrpCfgToNumList = function(t) {
        for (var e = {}, r = !1, i = !1, n = {}, o = [], a = [], s = 0, c = t.length; s < c; s++) {
          for (var l = t[s], u = [], d = 0, p = l.length; d < p; d++) {
            var g = l[d],
              f = s + 1 + "-" + (d + 1);
            if ("string" == typeof g) {
              if (!g.length) continue;
              if (g.indexOf("-") < 0) {
                var h = parseInt(g);
                if (isNaN(h)) {
                  r = !0, -1 === o.indexOf(f) && o.push(f);
                  continue
                }
                e[h] ? (void 0 === n[f] && (n[f] = []), -1 === n[f].indexOf(h) && n[f].push(h), i = !0) : (e[h] = 1, u.push(h))
              } else {
                var m = g.split("-");
                if (!m.length) {
                  r = !0, -1 === o.indexOf(f) && o.push(f);
                  continue
                }
                var y = parseInt(m[0]),
                  _ = parseInt(m[1]);
                if (isNaN(y) || isNaN(_)) {
                  r = !0, -1 === o.indexOf(f) && o.push(f);
                  continue
                }
                for (var v = y; v <= _; v++) e[v] ? (i = !0, void 0 === n[f] && (n[f] = []), -1 === n[f].indexOf(v) && n[f].push(v)) : (e[v] = 1, u.push(v))
              }
            } else "number" == typeof g && (e[g] ? (void 0 === n[f] && (n[f] = []), -1 === n[f].indexOf(g) && n[f].push(g), i = !0) : (e[g] = 1, u.push(g)))
          }
          a.push(u)
        }
        return r || i ? {
          grpGroupList: [],
          errMsg: "grpGroupCfg配置错误！！重复项：" + JSON.stringify(n) + ",错误项：" + JSON.stringify(o)
        } : {
          grpGroupList: a,
          errMsg: ""
        }
      }, e.calRepeatCardStarNum = n, e.calRepeatCardRewards = function(t, e) {
        var r = n(t);
        return t && t[1029] && (r += t[1029]), o(r, e)
      }, e.calActFlowerBattleGroupId = function(t) {
        return Math.floor((t - 1) / 50) + 1
      }, e.calCardSetFullNum = function(t) {
        var e = 0;
        for (var r in t) {
          var i = t[r] || {};
          for (var n in i)(i[n] || []).length > 0 && e++
        }
        return e
      }, e.calNextRoundRwd = o
    }(t.UT || (t.UT = {}))
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.cultivate = function(t, e) {
        this.request2("gs.cultivate.cultivate", {
          flowerId: this.d.flowerId
        }, t, e)
      }, e.prototype.recv = function(t, e) {
        this.request2("gs.cultivate.recv", {
          flowerId: this.d.flowerId
        }, t, e)
      }, e.prototype.upgrade = function(t, e) {
        this.request2("gs.cultivate.upgrade", {
          flowerId: this.d.flowerId
        }, t, e)
      }, e.prototype.clearCulCd = function(t, e) {
        this.request2("gs.cultivate.clearCulCd", {
          flowerId: this.d.flowerId
        }, t, e)
      }, e.prototype.reduceByHelp = function(t, e, r) {
        this.request2("gs.cultivate.reduceByHelp", {
          flowerId: this.d.flowerId,
          helpUid: t
        }, e, r)
      }, e.prototype.unlockSlot = function(t, e, r) {
        this.request2("gs.cultivate.unlockSlot", {
          flowerId: this.d.flowerId,
          slotId: t
        }, e, r)
      }, e.prototype.randomSkill = function(t, e, r) {
        this.request2("gs.cultivate.randomSkill", {
          flowerId: this.d.flowerId,
          slotId: t
        }, e, r)
      }, e.prototype.chooseSkill = function(t, e, r, i) {
        this.request2("gs.cultivate.chooseSkill", {
          flowerId: this.d.flowerId,
          slotId: t,
          chooseType: e
        }, r, i)
      }, e.prototype.getSlotMap = function() {
        var t;
        return r.OBJ.clone2((null === (t = this.data) || void 0 === t ? void 0 : t.advanceSlotMap) || {})
      }, e.prototype.getSlot = function(t) {
        var e = {};
        return this.data && this.data.advanceSlotMap && this.data.advanceSlotMap[t] && (e = r.OBJ.clone2(this.data.advanceSlotMap[t])), e
      }, e
    }(t.BaseCtrl);
    t.CultivateCtrl = e, s(e.prototype, "G.CultivateCtrl")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this.mbIdKeys = ["flowerId"], this._mbClass = t.CultivateCtrl, this._msg = [], this._tid = -1
      }, i.prototype._onEnterGame = function(t) {
        var e = this;
        e.onEmitter(t.notifyCtrl, "cultivate_reduceByHelp", (function(t) {
          var r = t.data;
          if (r && r.$ext && r.$ext.il && 2 == r.$ext.il.length) {
            var i = e.getCultivateCtrl(r.$ext.il[0]);
            i && i.reduceByHelp(r.$ext.il[1], (function() {
              e.sendHelpMsg(r.$ext.il[1], r.$ext.il[0])
            }))
          }
        }))
      }, i.prototype._onSyncData = function(t) {
        var e = t.cultivateTot;
        e && (e.cultivateMap && this.updateMbMap(e.cultivateMap), e.helpLogList && this.sendLoginHelpMsg(e.helpLogList))
      }, i.prototype.getList = function(t) {
        for (var e = this.getMbs(), r = [], i = 0; i < e.length; i++) e[i].d.status == t && r.push(e[i].d);
        return r
      }, i.prototype.getCultivateCtrl = function(t) {
        return this.getMb(t)
      }, i.prototype.sendLoginHelpMsg = function(t) {
        for (var e = 0, r = t; e < r.length; e++) {
          var i = r[e];
          this._msg.push({
            uid: i.helpUid,
            flowerId: i.flowerId
          })
        }
        this._checkShowMsg()
      }, i.prototype.sendHelpMsg = function(t, e) {
        this._msg.push({
          uid: t,
          flowerId: e
        }), this._checkShowMsg()
      }, i.prototype._checkShowMsg = function() {
        var e = this;
        if (-1 === e._tid && e._msg.length) {
          var i = e._msg.shift().uid;
          e.gMgr.opptMgr.refreshOppts([i], (function() {
            var n = e.gMgr.opptMgr.getOppt(i),
              o = t.D.m_c_flower().$sharingCulTime / 60;
            r.MSG.show(3127, {
              userName: n.name,
              timeStr: o
            })
          })), e._tid = r.setTimeout(e._checkNextMsg, e, 1500)
        }
      }, i.prototype._checkNextMsg = function() {
        -1 !== this._tid && (this._tid = -1, this._checkShowMsg())
      }, i
    }(t.BaseMgr);
    t.CultivateMgr = e, s(e.prototype, "G.CultivateMgr"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, e.prototype._onSyncData = function(t) {
        var e = t.usrLandTot;
        e && (e.usrLand && this.setData(e.usrLand), e.chgLandMap && this._updateLandMap(e.chgLandMap))
      }, e.prototype._updateLandMap = function(t) {
        if (t) {
          var e = this.d.landMap;
          for (var i in t) e[i] = t[i];
          this.setData({
            landMap: e
          }), r.emitter.emit("UsrLandChg", t)
        }
      }, e.prototype.getLandMap = function() {
        var t = r.OBJ.clone2(this.data.landMap || {}),
          e = r.DATE.date();
        for (var i in t) {
          var n = t[i];
          2 == n.state && n.nextTime && !r.DATE.isBefore(e, r.DATE.date(n.nextTime)) && (n.state = 3, n.nextTime = null)
        }
        return t
      }, e.prototype.getLandById = function(t) {
        var e = r.OBJ.clone2(this.data.landMap || {})[t];
        return e && 2 == e.state && e.nextTime && r.DATE.isAfter(r.DATE.date(), r.DATE.date(e.nextTime)) && (e.state = 3, e.nextTime = null), e
      }, e.prototype.getLandMapByState = function(t) {
        var e = {},
          r = this.getLandMap();
        for (var i in r) {
          var n = r[i];
          n.state == t && (e[i] = n)
        }
        return e
      }, e.prototype.getFlowerLvlId = function(t, e) {
        return 100 * t + e
      }, e.prototype.unlockLand = function(t, e, r) {
        this.request2("gs.usrLand.unlockLand", {
          landId: t
        }, e, r)
      }, e.prototype.plant = function(t, e, r, i, n) {
        this.request2("gs.usrLand.plant", {
          landId: t,
          flowerId: e
        }, r, i, n)
      }, e.prototype.plantOneKey = function(t, e, r) {
        this.request2("gs.usrLand.plantOneKey", {
          flowerId: t
        }, e, r)
      }, e.prototype.water = function(t, e, r, i) {
        this.request2("gs.usrLand.water", {
          landId: t
        }, e, r, i)
      }, e.prototype.waterOneKey = function(t, e, r) {
        this.request2("gs.usrLand.waterOneKey", {}, t, e, r)
      }, e.prototype.harvest = function(t, e, r, i) {
        this.request2("gs.usrLand.harvest", {
          landId: t
        }, e, r, i)
      }, e.prototype.harvestOneKey = function(t, e) {
        this.request2("gs.usrLand.harvestOneKey", {}, t, e)
      }, e.prototype.clear = function(t, e, r) {
        this.request2("gs.usrLand.clear", {
          landId: t
        }, e, r)
      }, e.prototype.clearOneKey = function(t, e) {
        this.request2("gs.usrLand.clearOneKey", {}, t, e)
      }, e.prototype.speedUp = function(t, e, r) {
        this.request2("gs.usrLand.speedUp", {
          landId: t
        }, e, r)
      }, e.prototype.speedUpOneKey = function(t, e) {
        this.request2("gs.usrLand.speedUpOneKey", {}, t, e)
      }, e.prototype.speedUpFree = function(t, e) {
        this.request2("gs.usrLand.speedUpFree", {}, t, e)
      }, e.prototype.plantBatch = function(t, e, r, i, n) {
        this.request2("gs.usrLand.plantBatch", {
          landIds: t,
          flowerId: e
        }, r, i, n)
      }, e.prototype.waterBatch = function(t, e, r, i) {
        this.request2("gs.usrLand.waterBatch", {
          landIds: t
        }, e, r, i)
      }, e.prototype.speedUpBatch = function(t, e, r, i) {
        this.request2("gs.usrLand.speedUpBatch", {
          landIds: t
        }, e, r, i)
      }, e.prototype.clearBatch = function(t, e, r, i) {
        this.request2("gs.usrLand.clearBatch", {
          landIds: t
        }, e, r, i)
      }, e
    }(t.BaseCtrl);
    t.UsrLandCtrl = e, s(e.prototype, "G.UsrLandCtrl"), t.GMgr.register(e), r.ifaceJHMgr.set(["gs.usrLand.plant", "gs.usrLand.water", "gs.usrLand.harvest", "gs.usrLand.speedUp", "gs.usrLand.clear", "gs.usrLand.plantBatch", "gs.usrLand.waterBatch", "gs.usrLand.speedUpBatch", "gs.usrLand.clearBatch"], !1)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, e.prototype._onSyncData = function(t) {
        var e = t.vaseTot;
        e && e.vaseMap && this.updateMbMap(e.vaseMap)
      }, e
    }(t.BaseMgr);
    t.VaseMgr = e, s(e.prototype, "G.VaseMgr"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, e.prototype._onSyncData = function(t) {
        var e = t.collectRwdTot;
        e && e.rwdMap && this.updateMbMap(e.rwdMap)
      }, e.prototype.recv = function(t, e, r) {
        this.request2("gs.collectRwd.recv", {
          type: t
        }, e, r)
      }, e.prototype.isCanRecv = function(t) {
        var e = this.getMb(t);
        if (!e) return !1;
        var i = e.lvl,
          n = e.exp,
          o = r.D.get("c_flowerCollect", 1e4 * t + i + 1);
        return !!o && n > o.exp
      }, e.prototype.recvArtCreateRwd = function(t, e, r) {
        this.request2("gs.collectRwd.recvArtCreateRwd", {
          flowerArtId: t
        }, e, r)
      }, e
    }(t.BaseMgr);
    t.CollectRwdMgr = e, s(e.prototype, "G.CollectRwdMgr"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, e.prototype._onSyncData = function(t) {
        var e = t.benefitBoxTot;
        e && e.benefitBox && this.setData(e.benefitBox)
      }, e.prototype.getBenefitBoxInfo = function() {
        var t = r.D.getMCfg("c_benefitBox"),
          e = t.$boxMax,
          i = t.$boxCd,
          n = this.$$data,
          o = r.OBJ.clone2(n),
          a = r.DATE.minus(r.DATE.date(), o.resetCntTime, "sec");
        if (o.drawCnt < e && a >= i) {
          var s = Math.floor(a / i);
          o.drawCnt = Math.min(o.drawCnt + s, e), o.resetCntTime = r.DATE.addSeconds(r.OBJ.clone2(o.resetCntTime), i * s)
        }
        return o
      }, e.prototype.draw = function(t, e) {
        this.request2("gs.benefitBox.draw", {}, t, e)
      }, e
    }(t.BaseCtrl);
    t.BenefitBoxCtrl = e, s(e.prototype, "G.BenefitBoxCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, i.prototype._onSyncData = function(t) {
        var e = t.freeWater;
        e && this.setData(e)
      }, Object.defineProperty(i.prototype, "recvIdx", {
        get: function() {
          var e = r.OBJ.clone2(this.d.recvIdx || []);
          return t.UT.calIsRefresh(this.d.rTime) && (e = []), e
        },
        enumerable: !1,
        configurable: !0
      }), i.prototype.recv = function(t, e, r) {
        this.request2("gs.freeWater.recv", {
          idx: t
        }, e, r)
      }, i
    }(t.BaseCtrl);
    t.FreeWaterCtrl = e, s(e.prototype, "G.FreeWaterCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.getTasksByDay = function(t) {
        var e = this.taskMap,
          r = this.d,
          i = e[t] || [];
        if (r)
          for (var n = r.progress || {}, o = r.recvMap || {}, a = 0; a < i.length; a++) {
            var s = i[a],
              c = Math.floor(s.cfg.id / 1e4);
            o[s.cfg.id] && (s.recv = !0), s.progress = n[c] || 0
          }
        return i
      }, e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, e.prototype._onEnterGame = function(t) {
        var e = this.taskMap || {};
        r.D.each("c_task_roadGrow", (function(t) {
          var r = t.label;
          e[r] = e[r] || [], e[r].push({
            cfg: t,
            progress: 0,
            recv: !1
          })
        })), this.taskMap = e
      }, e.prototype._onSyncData = function(t) {
        t.roadGrow && this.setData(t.roadGrow)
      }, e.prototype.getOpenDays = function() {
        return r.DATE.getSensoryDays(r.DATE.date(), r.DATE.date(this.d.cTime)) + 1
      }, e.prototype.recv = function(t, e, r) {
        this.request2("gs.roadGrow.recv", {
          id: t
        }, e, r)
      }, e.prototype.recvBox = function(t, e, r) {
        this.request2("gs.roadGrow.recvBox", {
          idx: t
        }, e, r)
      }, e
    }(t.BaseCtrl);
    t.RoadGrowCtrl = e, s(e.prototype, "G.RoadGrowCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, e.prototype._onEnterGame = function(t) {
        var e = this;
        e.onEmitter(t.notifyCtrl, "reserve_refresh", (function(t) {
          e.checkRwd()
        }))
      }, e.prototype.checkRwd = function(t, e) {
        this.request2("gs.reserve.checkRwd", {}, t, e)
      }, e
    }(t.BaseCtrl);
    t.ReserveCtrl = e, s(e.prototype, "G.ReserveCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, e.prototype._onSyncData = function(t) {
        var e = t.orderFlowerTot;
        e && e.orderFlower && this.setData(e.orderFlower)
      }, e.prototype.enter = function(t, e) {
        this.request2("gs.orderFlower.enter", {}, t, e)
      }, e.prototype.finishOrder = function(t, e, r) {
        this.request2("gs.orderFlower.finishOrder", {
          boxId: t
        }, e, r)
      }, e.prototype.finishSatinOrder = function(t, e) {
        this.request2("gs.orderFlower.finishSatinOrder", {}, t, e)
      }, e.prototype.finishDecorateOrder = function(t, e) {
        this.request2("gs.orderFlower.finishDecorateOrder", {}, t, e)
      }, e.prototype.recvOrderRwd = function(t, e, r) {
        this.request2("gs.orderFlower.recvOrderRwd", {
          target: t
        }, e, r)
      }, e.prototype.ressuieOrderRwd = function(t, e) {
        this.request2("gs.orderFlower.ressuieOrderRwd", {}, t, e)
      }, e
    }(t.BaseCtrl);
    t.OrderFlowerCtrl = e, s(e.prototype, "G.OrderFlowerCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, e.prototype._onSyncData = function(t) {
        var e = t.orderTeamTot;
        e && e.orderTeam && this.setData(e.orderTeam)
      }, e.prototype.getStatus = function() {
        var t = r.D.getMCfg("c_orderTeam");
        return 2 == this.d.status && this.d.startTime && r.DATE.minus(r.DATE.date(), this.d.startTime, "sec") > t.$orderTeamTime ? 3 : this.d.status || 0
      }, e.prototype.getStoredOrders = function() {
        for (var t = [], e = 0, i = this.d.storedOrders || []; e < i.length; e++) {
          var n = i[e];
          n.expireTime && r.DATE.isBefore(r.DATE.date(), n.expireTime) && t.push(r.OBJ.clone2(n))
        }
        return t
      }, e.prototype.takeOrder = function(t, e, r, i, n) {
        this.request2("gs.orderTeam.takeOrder", {
          isAgree: t,
          isCost: e
        }, r, i, n)
      }, e.prototype.submitOrder = function(t, e) {
        this.request2("gs.orderTeam.submitOrder", {}, t, e)
      }, e.prototype.refreshOrder = function(t, e) {
        this.request2("gs.orderTeam.refreshOrder", {}, t, e)
      }, e.prototype.recvRwd = function(t, e) {
        this.request2("gs.orderTeam.recvRwd", {}, t, e)
      }, e.prototype.storeOrder = function(t, e) {
        this.request2("gs.orderTeam.storeOrder", {}, t, e)
      }, e.prototype.takeStoredOrder = function(t, e, r, i) {
        this.request2("gs.orderTeam.takeStoredOrder", {
          npcId: t
        }, e, r, i)
      }, e
    }(t.BaseCtrl);
    t.OrderTeamCtrl = e, s(e.prototype, "G.OrderTeamCtrl"), t.GMgr.register(e), r.ifaceJHMgr.set(["gs.orderTeam.submitOrder"], !1)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, e.prototype._onSyncData = function(t) {
        var e = t.orderPalaceTot;
        e && e.orderPalace && this.setData(e.orderPalace)
      }, e.prototype.enter = function(t, e) {
        this.request2("gs.orderPalace.enter", {}, t, e)
      }, e.prototype.finishOrder = function(t, e) {
        this.request2("gs.orderPalace.finishOrder", {}, t, e)
      }, e.prototype.refreshOrder = function(t, e) {
        this.request2("gs.orderPalace.refreshOrder", {}, t, e)
      }, e.prototype.getOrderRcdList = function(t, e) {
        this.request2("gs.orderPalace.getOrderRcdList", {}, t, e)
      }, e
    }(t.BaseCtrl);
    t.OrderPalaceCtrl = e, s(e.prototype, "G.OrderPalaceCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, e.prototype._onSyncData = function(t) {
        var e = t.orderCustomerTot;
        e && e.orderCustomer && this.setData(e.orderCustomer)
      }, e.prototype.genOrder = function(t, e, r, i) {
        this.request2("gs.orderCustomer.genOrder", {
          guestNpcIdList: t
        }, e, r, i)
      }, e.prototype.finishOrder = function(t, e, r) {
        this.request2("gs.orderCustomer.finishOrder", {
          npcId: t
        }, e, r)
      }, e.prototype.rejectOrder = function(t, e, r) {
        this.request2("gs.orderCustomer.rejectOrder", {
          npcId: t
        }, e, r)
      }, e
    }(t.BaseCtrl);
    t.OrderCustomerCtrl = e, s(e.prototype, "G.OrderCustomerCtrl"), t.GMgr.register(e), r.ifaceJHMgr.set(["gs.orderCustomer.genOrder"], !1)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.sell = function(t, e, r, i) {
        var n = this.d;
        this.request2("gs.flowerRack.sell", {
          rackId: n.rackId,
          iid: t,
          num: e
        }, r, i)
      }, e.prototype.cancelSell = function(t, e) {
        var r = this.d;
        this.request2("gs.flowerRack.cancelSell", {
          rackId: r.rackId
        }, t, e)
      }, e.prototype.recvSellMoney = function(t, e) {
        var r = this.d;
        this.request2("gs.flowerRack.recvSellMoney", {
          rackId: r.rackId
        }, t, e)
      }, e
    }(t.BaseCtrl);
    t.FlowerRackCtrl = e, s(e.prototype, "G.FlowerRackCtrl")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._onSyncDataOrder = 8, this.mbIdKeys = ["rackId"], this._mbClass = t.FlowerRackCtrl
      }, i.prototype._onEnterGame = function() {
        this._mCfg = r.D.getMCfg("c_flowerRack"), this._onSellTimeChg()
      }, i.prototype._onSyncData = function(t) {
        var e = this,
          i = t.flowerRackTot;
        if (i && i.flowerRackMap) {
          e.updateMbMap(i.flowerRackMap);
          var n = i.flowerRackMap;
          for (var o in n)
            if (n[o].sellStartTime) {
              r.clearTimeout(e._sellTimer), e._sellTimer = null;
              break
            } e._onSellTimeChg()
        }
      }, i.prototype.unlockStand = function(t, e, r) {
        this.request2("gs.flowerRack.unlockStand", {
          standId: t
        }, e, r)
      }, i.prototype.recvOneKey = function(t, e, r) {
        this.d, this.request2("gs.flowerRack.recvOneKey", {
          standId: t
        }, e, r)
      }, i.prototype.getRackState = function(t) {
        var e = this._mCfg;
        if (e) {
          var i = 0,
            n = t.d,
            o = n.sellStartTime,
            a = n.num,
            s = e.$sellTime;
          if (o) {
            var c = r.DATE.date();
            i = r.DATE.minus(c, o) >= a * s * 1e3 ? 2 : 1
          }
          return i
        }
      }, i.prototype._onSellTimeChg = function() {
        var t = this,
          e = t._mCfg;
        if (e && !t._sellTimer) {
          for (var i = e.$sellTime, n = {}, o = t.getMbs(), a = r.DATE.date(), s = 0, c = o.length; s < c; s++) {
            var l = o[s],
              u = l.d,
              d = u.sellStartTime,
              p = u.num;
            if (d) {
              var g = p * i * 1e3 + r.DATE.minus(d, a);
              g > 0 && (n[l.d.rackId] = g)
            }
          }
          if (Object.keys(n).length > 0) {
            var f = 1 / 0,
              h = null;
            for (var m in n) {
              var y = n[m];
              y < f && (f = y, h = m)
            }
            h && (t._sellRackId = Number(h), t._startTimer(f))
          }
        }
      }, i.prototype._startTimer = function(t) {
        var e = this;
        e._sellTimer = r.setTimeout((function() {
          r.emitter.emit("FlowerRackStateChg", {
            refRack: 1
          }), r.clearTimeout(e._sellTimer), e._sellRackId = null, e._sellTimer = null, e._onSellTimeChg()
        }), t + 500)
      }, i.prototype.getSellMoney = function(t, e, r) {
        void 0 === e && (e = 1), void 0 === r && (r = 1);
        var i = 0;
        if (t && e) {
          var n = this.gMgr.flowerArtCtrl.calSPrice(t);
          n && n.length && (i = n[1] * e * r)
        }
        return i
      }, i
    }(t.BaseMgr);
    t.FlowerRackMgr = e, s(e.prototype, "G.FlowerRackMgr"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), Object.defineProperty(e.prototype, "canRecvNum", {
        get: function() {
          var t = r.DATE.date(),
            e = r.D.getMCfg("c_pearl"),
            i = r.D.getMCfg("c_pearlEvent"),
            n = this.d.laborEndTime,
            o = this.d.everyMakeNum;
          if (!n || !o) return 0;
          var a = r.DATE.addSeconds(r.OBJ.clone2(n), 0 - e.$hireTime),
            s = r.DATE.isBefore(t, n) ? t : n,
            c = r.DATE.minus(s, a, "sec"),
            l = Math.floor(c / i.$gatherCd);
          return Math.max(0, l - this.d.recvCnt) * o + this.d.surplusRecvNum
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(e.prototype, "remainRecvNum", {
        get: function() {
          var t = r.DATE.date(),
            e = r.D.getMCfg("c_pearl"),
            i = r.D.getMCfg("c_pearlEvent"),
            n = this.d.laborEndTime,
            o = this.d.everyMakeNum;
          if (!n || !o) return 0;
          var a = r.DATE.addSeconds(r.OBJ.clone2(n), 0 - e.$hireTime),
            s = r.DATE.isBefore(t, n) ? t : n,
            c = r.DATE.minus(s, a, "sec"),
            l = Math.floor(c / i.$gatherCd),
            u = Math.floor(e.$hireTime / i.$gatherCd);
          return Math.max(0, u - l) * o
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(e.prototype, "totalRecv", {
        get: function() {
          var t = r.D.getMCfg("c_pearl"),
            e = r.D.getMCfg("c_pearlEvent"),
            i = this.d.everyMakeNum;
          return i ? Math.floor(t.$hireTime / e.$gatherCd) * i : 0
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(e.prototype, "nextCollectEndTime", {
        get: function() {
          var t = r.DATE.date(),
            e = this.d.laborEndTime;
          if (!e || r.DATE.isAfter(t, e)) return null;
          var i = r.D.getMCfg("c_pearl"),
            n = r.D.getMCfg("c_pearlEvent"),
            o = r.DATE.addSeconds(r.OBJ.clone2(e), 0 - i.$hireTime),
            a = r.DATE.minus(t, o, "sec");
          return r.DATE.addSeconds(r.DATE.date(), n.$gatherCd - a % n.$gatherCd)
        },
        enumerable: !1,
        configurable: !0
      }), e.prototype.hire = function(t, e, r, i) {
        this.request2("gs.pearlPlace.hire", {
          placeId: this.d.placeId,
          dstUid: t
        }, e, r, i)
      }, e.prototype.recv = function(t, e) {
        this.request2("gs.pearlPlace.recv", {
          placeId: this.d.placeId
        }, t, e)
      }, e
    }(t.BaseCtrl);
    t.PearlPlaceCtrl = e, s(e.prototype, "G.PearlPlaceCtrl")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function r() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(r, e), r.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._onSyncDataOrder = 8, this.mbIdKeys = ["placeId"], this._mbClass = t.PearlPlaceCtrl
      }, Object.defineProperty(r.prototype, "canRecvNum", {
        get: function() {
          var t = 0,
            e = this.mbMap || {};
          for (var r in e) t += e[r].canRecvNum;
          return t
        },
        enumerable: !1,
        configurable: !0
      }), r.prototype._onSyncData = function(t) {
        var e = t.pearlTot;
        e && e.placeMap && this.updateMbMap(e.placeMap)
      }, r.prototype.unlockPlace = function(t, e, r) {
        this.request2("gs.pearlPlace.unlockPlace", {
          placeId: t
        }, e, r)
      }, r.prototype.recvOneKey = function(t, e) {
        this.request2("gs.pearlPlace.recvOneKey", {}, t, e)
      }, r
    }(t.BaseMgr);
    t.PearlPlaceMgr = e, s(e.prototype, "G.PearlPlaceMgr"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, e.prototype._onEnterGame = function(t) {
        var e = this;
        e.onEmitter(t.notifyCtrl, "pearl_refresh", (function(t) {
          e.refresh()
        }))
      }, e.prototype._onSyncData = function(t) {
        var e = t.pearlTot;
        e && e.pearl && this.setData(e.pearl)
      }, Object.defineProperty(e.prototype, "hireState", {
        get: function() {
          var t = r.DATE.date(),
            e = r.D.getMCfg("c_pearl"),
            i = this.d.laborEndTime;
          return i ? r.DATE.isBefore(t, i) ? 1 : r.DATE.minus(t, i, "sec") < e.$restTime ? 2 : 0 : 0
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(e.prototype, "enemyUids", {
        get: function() {
          var t = r.DATE.date(),
            e = r.D.getMCfg("c_pearl"),
            i = this.d.enemyMap || {},
            n = [],
            o = 86400 * e.$enemyTimeMax;
          for (var a in i) r.DATE.minus(t, r.DATE.date(i[a]), "sec") < o && n.push(parseInt(a));
          return n
        },
        enumerable: !1,
        configurable: !0
      }), e.prototype.setProtectState = function(t, e, r) {
        this.request2("gs.pearl.setProtectState", {
          protectState: t
        }, e, r)
      }, e.prototype.draw = function(t, e, r) {
        this.request2("gs.pearl.draw", {
          count: t
        }, e, r)
      }, e.prototype.recvDailyFree = function(t, e) {
        this.request2("gs.pearl.recvDailyFree", {}, t, e)
      }, e.prototype.refresh = function(t, e) {
        this.request2("gs.pearl.refresh", {}, t, e)
      }, e.prototype.getMyHireLog = function(t, e) {
        this.request2("gs.pearl.getMyHireLog", {}, t, e)
      }, e.prototype.getHireMyLog = function(t, e) {
        this.request2("gs.pearl.getHireMyLog", {}, t, e)
      }, e.prototype.getHireStateByUids = function(t, e, r) {
        this.request2("gs.pearl.getHireStateByUids", {
          uids: t
        }, e, r)
      }, e.prototype.getRecommendList = function(t, e) {
        this.request2("gs.pearl.getRecommendList", {}, t, e)
      }, e
    }(t.BaseCtrl);
    t.PearlCtrl = e, s(e.prototype, "G.PearlCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this.keys = ["uid0"]
      }, e
    }(t.MutiKeyMgr);
    t.FrdExtMgr = e, s(e.prototype, "G.FrdExtMgr");
    var i = function(t) {
      function i() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(i, t), i.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 12, this._frdExtMgr = new e
      }, i.prototype.follow = function(t, e, r) {
        this.request2("gs.frdExt.follow", {
          frdUid: t
        }, e, r)
      }, i.prototype.cancelFollow = function(t, e, r) {
        this.request2("gs.frdExt.cancelFollow", {
          frdUid: t
        }, e, r)
      }, i.prototype.buyStealCnt = function(t, e, r, i) {
        this.request2("gs.frdExt.buyStealCnt", {
          frdUid: t,
          buyCnt: e
        }, r, i)
      }, i.prototype.getFrdOtherInfoByUids = function(t, e, r) {
        var i = this;
        i.request2("gs.frdExt.getFrdOtherInfoByUids", t, (function(t) {
          var n = t.frdExtTot || {},
            o = n.frdOtherInfoMap || {},
            a = i.gMgr.frdStealCtrl;
          for (var s in o) {
            var c = o[s] || {};
            if (c.isSteal) {
              var l = Number(s);
              a.getStealCntLeftNumByFrdUid(l) <= 0 && (c.isSteal = 0), o[s] = c
            }
          }
          n.frdOtherInfoMap = o, t.frdExtTot = n, e && e.call(r, t)
        }), r)
      }, i.prototype.searchUser = function(t, e, i) {
        var n = this;
        n.request2("gs.frdExt.searchUser", {
          keyword: t
        }, (function(t) {
          if (r.OBJ.isEmpty(t)) return e && e.call(i, t);
          var o = (t.frdExtTot || {}).searchUids || [],
            a = n.usrCtrl.d.id,
            s = o.indexOf(a);
          s >= 0 && o.splice(s, 1), e && e.call(i, t)
        }), i)
      }, i.prototype._onSyncData = function(t) {
        var e = t.frdExtTot;
        e && e.frdExt && this._frdExtMgr.update(e.frdExt)
      }, Object.defineProperty(i.prototype, "frdExtL", {
        get: function() {
          return this._frdExtMgr.d.l || []
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "frdExtMgr", {
        get: function() {
          return this._frdExtMgr
        },
        enumerable: !1,
        configurable: !0
      }), i.prototype.isFollowMe = function(t) {
        for (var e = this.frdExtL || [], r = !1, i = this.usrCtrl.d.id, n = 0, o = e; n < o.length; n++) {
          var a = o[n];
          if (a.uid0 === t || a.uid1 === t) {
            r = (a.followList || []).indexOf(i) > -1;
            break
          }
        }
        return r
      }, i.prototype.isFollowFrd = function(t) {
        var e = this.frdExtL || [],
          r = !1;
        this.usrCtrl.d.id;
        for (var i = 0, n = e; i < n.length; i++) {
          var o = n[i];
          if (o.uid0 === t || o.uid1 === t) {
            r = (o.followList || []).indexOf(t) > -1;
            break
          }
        }
        return r
      }, i.prototype.isApplyFrdTdyMax = function() {
        var t = this.usrCtrl.d.lvl,
          e = this.gMgr.openCtrl.checkAndGetExt("crossFrd");
        if (r.OBJ.isEmpty(e)) return !1;
        var i = e.applyFrdCnt ? Number(e.applyFrdCnt[0]) : 0;
        if (0 == i) return !1;
        var n = e.limitLvl ? e.limitLvl.map((function(t) {
          return Number(t)
        })) : [];
        return !(n.length > 0 && (t < n[0] || t > n[1])) && this.usrCtrl.getTdyCount(114) >= i
      }, i.prototype.isAcceptFrdTdyMax = function() {
        var t = this.usrCtrl.d.lvl,
          e = this.gMgr.openCtrl.checkAndGetExt("crossFrd");
        if (r.OBJ.isEmpty(e)) return !1;
        var i = e.acceptFrdCnt ? Number(e.acceptFrdCnt[0]) : 0;
        if (0 == i) return !1;
        var n = e.limitLvl ? e.limitLvl.map((function(t) {
          return Number(t)
        })) : [];
        return !(n.length > 0 && (t < n[0] || t > n[1])) && this.usrCtrl.getTdyCount(115) >= i
      }, i
    }(t.BaseCtrl);
    t.FrdExtCtrl = i, s(i.prototype, "G.FrdExtCtrl"), t.GMgr.register(i)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.getFrdHomeInfo = function(t, e, i) {
        this.request2("gs.frdHome.getFrdHomeInfo", {
          frdUid: t
        }, (function(t) {
          var n = ((t.frdHomeTot || {}).frdUsrLand || {}).landMap || {},
            o = r.DATE.date();
          for (var a in n) {
            var s = n[a];
            2 == s.state && s.nextTime && !r.DATE.isBefore(o, r.DATE.date(s.nextTime)) && (s.state = 3, s.nextTime = null)
          }
          e && i ? e.call(i, t) : e && e(t)
        }))
      }, e
    }(t.BaseCtrl);
    t.FrdHomeCtrl = e, s(e.prototype, "G.FrdHomeCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.clearQuitTime = function(t, e) {
        this.request2("gs.fml.clearQuitTime", {}, t, e)
      }, e.prototype.upgradeFml = function(t, e) {
        this.request2("gs.fml.upgradeFml", {}, t, e)
      }, e.prototype.getShopCtrl = function() {
        return this.gMgr.shopFmlUsrCtrl
      }, e.prototype.getRecFmlList = function(t, e) {
        this.request2("gs.fml.getRecFmlList", {}, t, e)
      }, e.prototype.openFmlRaceBox = function(t, e, r) {
        this.request2("gs.fml.openFmlRaceBox", {
          isAll: t
        }, e, r)
      }, e.prototype.getHonor = function(t, e) {
        this.request2("gs.fml.getHonor", {}, t, e)
      }, e.prototype.getTitleLogList = function(t, e, r) {
        this.request2("gs.fml.getTitleLogList", {
          titleId: t
        }, e, r)
      }, e.prototype.unbindUnionGroup = function(t, e, r) {
        this.request2("gs.fml.unbindUnionGroup", {
          fmlId: t
        }, e, r)
      }, e
    }(t.FmlCtrl);
    t.FmlCtrl_pro = e, s(e.prototype, "G.FmlCtrl_pro"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.chgTitle = function(t, e) {
        this.request2("gs.fml.chgTitle", {
          titleId: this.d.titleId
        }, t, e)
      }, e.prototype.unloadTitle = function(t, e) {
        this.request2("gs.fml.chgTitle", {
          titleId: 0
        }, t, e)
      }, e
    }(t.BaseCtrl);
    t.FmlTitleCtrl = e, s(e.prototype, "G.FmlTitleCtrl");
    var i = function(t) {
      function i() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(i, t), i.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._mbClass = e, this.mbIdKeys = ["titleId"], this._onSyncDataOrder = 13
      }, i.prototype._onSyncData = function(t) {
        var e = t.fmlTot;
        e && e.titleList && this.updateMbs(e.titleList)
      }, i.prototype._onEnterGame = function(t) {
        this.onEmitter(this.gMgr.notifyCtrl, "syncClient", (function(t) {
          var e = t.data,
            i = e && e.$redTot && e.$redTot.map;
          i && (i.fml_title_add && (console.log("家族称号新增更新通知"), r.emitter.emit("FmlTitleChg")), i.fml_title_lvl_chg && (console.log("家族称号等级变更更新通知"), r.emitter.emit("FmlTitleChg")))
        }))
      }, i.prototype.getMbs = function() {
        for (var e = t.prototype.getMbs.call(this), r = [], i = this.gMgr.fmlCtrl.d.id, n = 0, o = e; n < o.length; n++) {
          var a = o[n];
          a.d.fid === i && r.push(a)
        }
        return r
      }, i.prototype.getMb = function(e) {
        var r = t.prototype.getMb.call(this, e);
        if (!r) return null;
        var i = this.gMgr.fmlCtrl.d.id;
        return r.d.fid === i ? r : null
      }, i.prototype.refreshTitle = function(t, e) {
        this.request2("gs.fml.refreshTitle", {}, t, e)
      }, i
    }(t.BaseMgr);
    t.FmlTitleMgr = i, s(i.prototype, "G.FmlTitleMgr"), t.GMgr.register(i)
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._onSyncDataOrder = 13
      }, i.prototype._onSyncData = function(t) {
        var e = t.fmlTot;
        e && e.fmlLand && this.setData(e.fmlLand)
      }, i.prototype.getLandMap = function() {
        var e, i = r.OBJ.clone2((null === (e = this.data) || void 0 === e ? void 0 : e.landMap) || {});
        if (r.OBJ.isEmpty(i))
          for (var n = r.D.getMCfg("c_fmlLand"), o = (null == n ? void 0 : n.$initLand) || [], a = 0; a < o.length; a++) i[o[a]] = this._createDefaultLand();
        for (var s in i) {
          var c = i[s];
          t.UT.calcFmlLandMature(c)
        }
        return i
      }, i.prototype.getLandById = function(e) {
        var i, n = this,
          o = null;
        if ((null === (i = n.data) || void 0 === i ? void 0 : i.landMap) && n.data.landMap[e]) o = r.OBJ.clone2(n.data.landMap[e]);
        else {
          var a = r.D.getMCfg("c_fmlLand");
          ((null == a ? void 0 : a.$initLand) || []).indexOf(e) >= 0 && (o = this._createDefaultLand())
        }
        return o ? (t.UT.calcFmlLandMature(o), o) : null
      }, i.prototype._createDefaultLand = function() {
        return {
          lvl: 0
        }
      }, i.prototype.unlock = function(t, e, r) {
        this.request2("gs.fmlLand.unlock", {
          landId: t
        }, e, r)
      }, i.prototype.upgrade = function(t, e, r) {
        this.request2("gs.fmlLand.upgrade", {
          landId: t
        }, e, r)
      }, i.prototype.plant = function(t, e, r, i) {
        this.request2("gs.fmlLand.plant", {
          landIds: t,
          flwId: e
        }, r, i)
      }, i.prototype.harvest = function(t, e, r) {
        this.request2("gs.fmlLand.harvest", {
          landIds: t
        }, e, r)
      }, i.prototype.harvestAll = function(t, e) {
        this.request2("gs.fmlLand.harvestAll", {}, t, e)
      }, i
    }(t.BaseCtrl);
    t.FmlLandCtrl = e, s(e.prototype, "G.FmlLandCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 13
      }, e.prototype._onSyncData = function(t) {
        var e = t.fmlTot;
        e && e.fmlFlowerShow && this.setData(e.fmlFlowerShow)
      }, e.prototype.getDefaultUnlockedSlot = function() {
        return r.D.getMCfg("c_fml").$initShowNum || 0
      }, e.prototype.getMaxSlotNum = function() {
        return r.D.getMCfg("c_fml").$showNumMax || 0
      }, e.prototype.getUnlockCost = function() {
        return r.D.getMCfg("c_fml").$showAddCost[1] || 0
      }, e.prototype.canUnlockSlot = function(t) {
        var e = this.d.unlockedSlot;
        return !(t <= e || t >= this.getMaxSlotNum() || t > 0 && t - 1 > e)
      }, e.prototype.getShowInfo = function(t, e, r) {
        this.request2("gs.fmlFlowerShow.getShowInfo", {
          targetUid: t
        }, e, r)
      }, e.prototype.unlockSlot = function(t, e) {
        this.request2("gs.fmlFlowerShow.unlockSlot", {}, t, e)
      }, e.prototype.saveShow = function(t, e, r) {
        this.request2("gs.fmlFlowerShow.saveShow", {
          showFlowers: t
        }, e, r)
      }, e
    }(t.BaseCtrl);
    t.FmlFlowerShowCtrl = e, s(e.prototype, "G.FmlFlowerShowCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._onSyncDataOrder = 13
      }, i.prototype._onEnterGame = function(t) {
        var e = this;
        e.onEmitter(t.notifyCtrl, "fml_flower_share_refresh", (function(t) {
          e.refresh()
        }))
      }, i.prototype._onSyncData = function(t) {
        var e = t.fmlTot;
        (null == e ? void 0 : e.fmlShare) && this.setData(e.fmlShare)
      }, i.prototype.getSlotMap = function() {
        var t, e = r.OBJ.clone2((null === (t = this.data) || void 0 === t ? void 0 : t.slotMap) || {});
        return r.OBJ.isEmpty(e) && (e[r.D.getMCfg("c_fmlFlowerShare").$initPlaceId] = {}), e
      }, i.prototype.getSlotById = function(t) {
        return this.getSlotMap()[t]
      }, i.prototype.getTdyTakeCnt = function() {
        var e = this.data;
        return t.UT.calIsRefresh(e.lastTakeTime) ? 0 : e.tdyTakeCnt || 0
      }, i.prototype.unlock = function(t, e, r) {
        this.request2("gs.fmlFlowerShare.unlock", {
          slotId: t
        }, e, r)
      }, i.prototype.share = function(t, e, r, i) {
        this.request2("gs.fmlFlowerShare.share", {
          slotId: t,
          flowerId: e
        }, r, i)
      }, i.prototype.getFmlOtherShareList = function(t, e) {
        this.request2("gs.fmlFlowerShare.getFmlOtherShareList", {}, t, e)
      }, i.prototype.take = function(t, e, r, i, n) {
        this.request2("gs.fmlFlowerShare.take", {
          dstUid: t,
          slotId: e
        }, r, i, n)
      }, i.prototype.addTakeCnt = function(t, e) {
        this.request2("gs.fmlFlowerShare.addTakeCnt", {}, t, e)
      }, i.prototype.recvRwd = function(t, e, r) {
        this.request2("gs.fmlFlowerShare.recvRwd", {
          slotIds: t
        }, e, r)
      }, i.prototype.refresh = function(t, e) {
        this.request2("gs.fmlFlowerShare.refresh", {}, t, e)
      }, i.prototype.getShareLogList = function(t, e) {
        this.request2("gs.fmlFlowerShare.getShareLogList", {}, t, e)
      }, i
    }(t.BaseCtrl);
    t.FmlFlowerShareCtrl = e, s(e.prototype, "G.FmlFlowerShareCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 13
      }, e.prototype.getTaskData = function(t) {
        var e, i;
        void 0 === t && (t = !0);
        var n = this.gMgr.fmlRaceMgr,
          o = this.gMgr.fmlMbCtrl;
        if (2 != n.getFmlRaceStage().status || !(null === (e = o.d) || void 0 === e ? void 0 : e.fid)) return {};
        var a = (null === (i = this.d) || void 0 === i ? void 0 : i.takeTaskData) || {};
        if (t) {
          var s = a.expireTime;
          if (s && r.DATE.isBefore(s, r.DATE.date())) return {}
        }
        return a
      }, e
    }(t.BaseCtrl);
    t.FmlRaceUsrRcdCtrl = e, s(e.prototype, "G.FmlRaceUsrRcdCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function r() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(r, e), r.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._mbClass = t.FmlRaceUsrRcdCtrl, this.mbIdKeys = ["batchId"], this._onSyncDataOrder = 13
      }, r.prototype._onSyncData = function(t) {
        var e = t.fmlTot;
        e && e.fmlRaceUsrRcdMap && this.updateMbMap(e.fmlRaceUsrRcdMap)
      }, r
    }(t.BaseMgr);
    t.FmlRaceUsrRcdMgr = e, s(e.prototype, "G.FmlRaceUsrRcdMgr"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._onSyncDataOrder = 13, this._curFmlRaceBatch = null
      }, i.prototype._onSyncData = function(t) {
        var e = t.fmlTot;
        e && e.curFmlRaceBatch && (this._curFmlRaceBatch = e.curFmlRaceBatch)
      }, i.prototype._onEnterGame = function(t) {
        var e = this;
        e.onEmitter(e.gMgr.notifyCtrl, "syncClient", (function(t) {
          var r = t.data,
            i = r && r.$redTot && r.$redTot.map;
          i && i.fml_race_gain_box && e.refreshFmlRaceBox()
        })), e.onEmitter(t.notifyCtrl, "fml_race_batch_refresh", (function(t) {
          var i = r.NUM.rand(1, 180);
          e.timerRef && (e.clearTimeout(e.timerRef), e.timerRef = 0), e.timerRef = e.setTimeout((function() {
            console.log("公会比赛批次刷新，开始刷新"), e.refreshFmlRaceBatch()
          }), 1e3 * i)
        }))
      }, i.prototype.enter = function(t, e) {
        var r = this;
        r.request2("gs.fmlRace.enter", {}, (function(e) {
          var i = e.fmlTot || {},
            n = i.groupFmlRaceRcdList || [];
          n.length && (r._setRobotFmlName(n), r._setFmlRaceRank(n));
          var o = i.curFmlRaceRcd;
          o && o.groupId && (r._curGroupId = o.groupId), t && t(e)
        }), e)
      }, i.prototype.getGroupFmlRaceRcdList = function(t, e, r) {
        var i = this;
        i.request2("gs.fmlRace.getGroupFmlRaceRcdList", {
          batchId: i._curFmlRaceBatch.batchId,
          groupId: i._curGroupId || 0,
          isRefresh: t
        }, (function(r) {
          var n = (r.fmlTot || {}).groupFmlRaceRcdList || [];
          n.length && (t || i._setRobotFmlName(n), i._setFmlRaceRank(n)), e && e(r)
        }), r)
      }, i.prototype.refreshFmlRaceBatch = function(t, e) {
        this.request2("gs.fmlRace.refreshFmlRaceBatch", {}, t, e)
      }, i.prototype.getFmlRaceHistRcdList = function(t, e) {
        this.request2("gs.fmlRace.getFmlRaceHistRcdList", {}, t, e)
      }, i.prototype.getTaskList = function(t, e) {
        this.request2("gs.fmlRace.getTaskList", {}, (function(e) {
          var i = (e.fmlTot || {}).fmlRaceTaskList || [];
          i.length && r.ARR.sort(i, "gridId:asc"), t && t(e)
        }), e)
      }, i.prototype.takeTask = function(t, e, r, i) {
        this.request2("gs.fmlRace.takeTask", {
          taskMsId: t
        }, e, r, i)
      }, i.prototype.finishTask = function(t, e, r) {
        this.request2("gs.fmlRace.finishTask", {
          taskMsId: t
        }, e, r)
      }, i.prototype.delTask = function(t, e, r, i) {
        this.request2("gs.fmlRace.delTask", {
          taskMsId: t
        }, e, r, i)
      }, i.prototype.giveUpTask = function(t, e) {
        this.request2("gs.fmlRace.giveUpTask", {}, t, e)
      }, i.prototype.refreshTask = function(t, e, r) {
        this.request2("gs.fmlRace.refreshTask", {
          idx: t
        }, e, r)
      }, i.prototype.upgradeTask = function(t, e) {
        this.request2("gs.fmlRace.upgradeTask", {}, t, e)
      }, i.prototype.buyTaskNum = function(t, e, r) {
        this.request2("gs.fmlRace.buyTaskNum", {
          num: t
        }, e, r)
      }, i.prototype.getFmlRaceUsrRankList = function(t, e) {
        var i = this._curFmlRaceBatch;
        if (r.OBJ.isEmpty(i)) return t && t({});
        this.request2("gs.fmlRace.getFmlRaceUsrRankList", {
          batchId: this._curFmlRaceBatch.batchId
        }, t, e)
      }, i.prototype.getTaskLogList = function(t, e) {
        var i = this._curFmlRaceBatch;
        if (r.OBJ.isEmpty(i)) return t && t({});
        this.request2("gs.fmlRace.getTaskLogList", {
          batchId: i.batchId
        }, t, e)
      }, i.prototype.isFmlRaceOpen = function() {
        var t = this.gMgr.gameCfgMgr.getContent(2);
        return !(!t || !t.isOpen)
      }, i.prototype.isFmlRaceNotice = function() {
        var t = this.gMgr.gameCfgMgr.getContent(2);
        return !(!t || !t.isNotice)
      }, i.prototype.refreshFmlRaceBox = function(t, e) {
        this.request2("gs.fmlRace.refreshFmlRaceBox", {}, t, e)
      }, i.prototype.getFmlRaceStage = function() {
        var e = r.DATE.date(),
          i = {
            status: 0,
            endDate: null
          },
          n = t.D.m_c_fmlRace(),
          o = this._curFmlRaceBatch;
        if (o && r.DATE.isBefore(e, o.endTime)) r.DATE.isBefore(e, o.startTime) ? (i.status = 1 == o.status ? 4 : 1, i.endDate = r.OBJ.clone2(o.startTime), i.signUpDate = r.OBJ.clone2(o.cTime)) : (i.status = 2, i.batchId = o.batchId, i.endDate = r.OBJ.clone2(o.endTime), i.signUpDate = r.OBJ.clone2(o.cTime));
        else {
          var a = (this.gMgr.gameCfgMgr.getContent(2) || {}).raceTime || [],
            s = t.UT.getMondayZeroMs(),
            c = a[0] || n.$prepareTime,
            l = a[1] || n.$matchTime,
            u = a[2] || n.$competitionTime,
            d = r.DATE.addHours(r.DATE.date(s), 24 * (c[0] - 1) + c[1]),
            p = r.DATE.addHours(r.DATE.date(s), 24 * (l[0] - 1) + l[1]),
            g = r.DATE.addHours(r.DATE.date(s), 24 * (u[0] - 1) + u[1]);
          r.DATE.isBefore(e, d) ? (i.status = 0, i.endDate = d) : r.DATE.isBefore(e, p) ? (i.status = 3, i.endDate = p) : r.DATE.isAfter(e, g) ? (i.status = 0, i.endDate = r.DATE.addDays(g, 7)) : (i.status = 1, i.endDate = g)
        }
        return i
      }, i.prototype._setRobotFmlName = function(t) {
        for (var e = 0, i = t.length; e < i; ++e) {
          var n = t[e];
          if (!(n.fid > 1e5)) {
            var o = r.D.get("c_fmlRaceName", n.fmlName),
              a = r.D.get("c_fmlRace", n.raceLvl);
            o && a && (n.fmlName = a.robotName)
          }
        }
      }, i.prototype._setFmlRaceRank = function(t) {
        if (t && !(t.length <= 0)) {
          r.ARR.sort(t, "score:desc", "scoreTime:asc", "matchRank:asc");
          for (var e = 0, i = t.length; e < i; ++e) t[e].rank = e + 1
        }
      }, i.prototype.getNextMatchAndCompetitionTime = function() {
        var e = (this.gMgr.gameCfgMgr.getContent(2) || {}).raceTime || [],
          i = t.UT.getMondayZeroMs(),
          n = e[1] || t.D.m_c_fmlRace().$matchTime,
          o = e[2] || t.D.m_c_fmlRace().$competitionTime,
          a = r.DATE.addHours(r.DATE.date(i), 24 * (n[0] - 1) + n[1]),
          s = r.DATE.addHours(r.DATE.date(i), 24 * (o[0] - 1) + o[1]);
        return r.DATE.isBefore(a, r.DATE.date()) && (a = r.DATE.addDays(a, 7), s = r.DATE.addDays(s, 7)), {
          matchStartTime: a,
          competitionStartTime: s
        }
      }, i
    }(t.BaseMgr);
    t.FmlRaceMgr = e, s(e.prototype, "G.FmlRaceMgr"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, i.prototype._onSyncData = function(t) {
        var e = t.flowerArtTot;
        e && e.flowerArt && this.setData(e.flowerArt)
      }, i.prototype.calSPrice = function(e) {
        var i = t.D.c_flowerArt(e);
        if (!i) return [];
        for (var n = i.sPrice ? r.OBJ.clone2(i.sPrice) : [], o = 0, a = 0, s = t.UT.getGldAdd(), c = 0; c < i.flowers.length; c++) {
          var l = i.flowers[c],
            u = t.D.c_flower(l);
          if (u) {
            var d = t.UT.getFlowerAdvanceSkillExt(l),
              p = u.gld;
            o += p, d[1] && (a += t.c_formula.calOrderFlowerRackGold(p, d[1], s))
          }
        }
        return n && n.length ? a > 0 && (n[1] += a) : n = [11, t.c_formula.calSPrice(o) + a], n
      }, i.prototype.calOrderCustomerRwd = function(e, i) {
        var n = t.D.c_flowerArt(e);
        if (!n) return [];
        for (var o = r.OBJ.clone2(n.cPrice), a = 0, s = 0, c = 0, l = 0, u = t.UT.getGldAdd(), d = t.UT.expAddByNoble(), p = 0; p < n.flowers.length; p++) {
          var g = n.flowers[p],
            f = t.D.c_flower(g);
          if (f) {
            var h = t.UT.getFlowerAdvanceSkillExt(g),
              m = f.gld;
            s += m, h[1] && (a += t.c_formula.calOrderGold(m, h[1], u));
            var y = f.exp;
            l += y, h[2] && (c += t.c_formula.calOrderExp(y, h[2], d))
          }
        }
        if (o && o.length) {
          if (a > 0 || c > 0)
            for (var _ = 0; _ < o.length; _++) {
              var v = o[_];
              11 === v[0] && a > 0 ? v[1] += a : 2 === v[0] && c > 0 && (v[1] += c)
            }
        } else {
          var I = t.D.m_c_flowerArt();
          o = [
            [2, t.c_formula.calCPrice1(l) + c],
            [11, t.c_formula.calCPrice2(s) + a], r.OBJ.clone2(I.$cPrice)
          ]
        }
        if (i > 1)
          for (var S = 0; S < o.length; S++) o[S][1] *= i;
        return o
      }, i.prototype.makeFlowerArt = function(t, e, r, i, n) {
        this.request2("gs.flowerArt.makeFlowerArt", {
          vaseId: t,
          flowersIds: e,
          num: r
        }, i, n)
      }, i
    }(t.BaseCtrl);
    t.FlowerArtCtrl = e, s(e.prototype, "G.FlowerArtCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, i.prototype._onSyncData = function(t) {
        var e = t.frdStealTot;
        if (e) {
          e.frdSteal && this.setData(e.frdSteal);
          var i = e.frdChgLandMap;
          i && (this.refreshLandMap(i), r.emitter.emit("UsrLandChg", i))
        }
      }, i.prototype.getStealMap = function() {
        var e = this.d;
        return t.UT.calIsRefresh(e.rTime) ? {} : e.stealMap || {}
      }, i.prototype.getStealCntByFrdUid = function(t) {
        return this.getStealMap()[t] || 0
      }, i.prototype.getStealCntLeftNumByFrdUid = function(t) {
        var e = this.getStealCntMaxNumByFrdUid(t),
          r = this.getStealCntByFrdUid(t);
        return Math.max(e - r, 0)
      }, i.prototype.getStealCntMaxNumByFrdUid = function(e) {
        return t.D.m_c_frd().$stealMax + this.getStealCntBuyNumByFrdUid(e)
      }, i.prototype.getStealCntBuyNumByFrdUid = function(e) {
        var r = this.gMgr.frdCtrl;
        return t.UT.calIsRefresh(r.d.rTime) ? 0 : (r.d.stealCntBuyMap || {})[e] || 0
      }, i.prototype.getStealCntMaxBuyNumByFrdUid = function(e) {
        var r = t.D.m_c_frd(),
          i = r.$pickMax,
          n = this.gMgr.bestieCtrl.getBestieRelation(this.usrCtrl.d.id, e) || {},
          o = n && n.lvl || 0,
          a = o && t.D.c_bestieLvl(o) || {},
          s = this.gMgr.fmlMbCtrl.d.fid && !!this.gMgr.fmlMbMgr.getMb(e);
        return i + (a.addPickMax || 0) + (s ? r.$fmlPickMax : 0)
      }, i.prototype.getStealElvesCnt = function() {
        var e = this.d;
        return t.UT.calIsRefresh(e.rTime) ? 0 : e.stealElvesCnt || 0
      }, i.prototype.refreshLandMap = function(t) {
        var e = r.DATE.date();
        for (var i in t) {
          var n = t[i];
          2 == n.state && n.nextTime && !r.DATE.isBefore(e, r.DATE.date(n.nextTime)) && (n.state = 3, n.nextTime = null)
        }
      }, i.prototype.getFrdStealRcdList = function(t, e) {
        var r = this;
        r.request2("gs.frdSteal.getFrdStealRcdList", {}, (function(e) {
          r.setData({
            hasUnReadRcd: 0
          }), t && t(e)
        }), e)
      }, i.prototype.steal = function(t, e, r, i, n, o) {
        this.request2("gs.frdSteal.steal", {
          frdUid: t,
          landId: e,
          stealElves: r
        }, i, n, o)
      }, i.prototype.getStealStateByUids = function(t, e, r) {
        this.request2("gs.frdSteal.getStealStateByUids", {
          uids: t
        }, e, r)
      }, i.prototype.stealOneKey = function(t, e, r, i) {
        this.request2("gs.frdSteal.stealOneKey", {
          frdUid: t
        }, e, r, i)
      }, i
    }(t.BaseCtrl);
    t.FrdStealCtrl = e, s(e.prototype, "G.FrdStealCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, e.prototype._onSyncData = function(t) {
        var e = t.shopGiftBag;
        e && this.setData(e)
      }, e.prototype.getContentList = function() {
        var t = this,
          e = [];
        return r.D.each("c_shop_giftbag", (function(i) {
          if (i.cnd)
            for (var n = 0; n < i.cnd.length; n++) {
              var o = i.cnd[n];
              if (t.gMgr.sysOpenCtrl.getCndValue(o[0]) < Number(o[1])) return
            }
          if (!i.rchgId && !i.rchgIdAbroat || (r.PROJ.isHW ? i.rchgIdAbroat : i.rchgId)) {
            var a = i.id,
              s = t.getBuyRecord(a, i),
              c = s[0],
              l = s[1],
              u = s[2],
              d = 1;
            0 != u && c >= l && (d = 3);
            var p = {
              shopId: a,
              shopTmp: i,
              hasBuy: c,
              buyLimit: l,
              limitType: u,
              status: d
            };
            e.push(p)
          }
        })), e
      }, e.prototype.getBuyRecord = function(t, e) {
        var r = this.data,
          i = 0,
          n = 0,
          o = 0;
        return e.dLimit ? (i = (r.dRecord || {})[t] || 0, n = Number(e.dLimit[0]), o = 1) : e.wLimit ? (i = (r.wRecord || {})[t] || 0, n = Number(e.wLimit[0]), o = 2) : e.mLimit ? (i = (r.mRecord || {})[t] || 0, n = Number(e.mLimit[0]), o = 3) : e.tLimit ? (i = (r.tRecord || {})[t] || 0, n = Number(e.tLimit[0]), o = 4) : (i = (r.tRecord || {})[t] || 0, o = 0), [i, n, o]
      }, e.prototype.enter = function(t, e) {
        this.request2("gs.shopGiftbag.enter", {}, t, e)
      }, e.prototype.buy = function(t, e, r, i) {
        var n = {
          shopId: t,
          num: e
        };
        this.request2("gs.shopGiftbag.buy", n, r, i)
      }, e
    }(t.BaseCtrl);
    t.ShopGiftbagCtrl = e, s(e.prototype, "G.ShopGiftbagCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, e.prototype._onSyncData = function(t) {
        var e = t.shopCultivate;
        e && this.setData(e)
      }, e.prototype.enter = function(t, e) {
        this.request2("gs.shopCultivate.enter", {}, t, e)
      }, e.prototype.refresh = function(t, e) {
        this.request2("gs.shopCultivate.refresh", {}, t, e)
      }, e.prototype.buy = function(t, e, r) {
        this.request2("gs.shopCultivate.buy", {
          shopId: t
        }, e, r)
      }, e
    }(t.BaseCtrl);
    t.ShopCultivateCtrl = e, s(e.prototype, "G.ShopCultivateCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._onSyncDataOrder = 13
      }, i.prototype._onSyncData = function(t) {
        var e, r;
        (null === (e = t.fmlTot) || void 0 === e ? void 0 : e.shopFmlUsr) && this.setData(t.fmlTot.shopFmlUsr), (null === (r = t.fmlTot) || void 0 === r ? void 0 : r.fmlShop) && (this._fmlShop = t.fmlTot.fmlShop)
      }, i.prototype.unlockSlot = function(t, e, r) {
        this.request2("gs.shopFmlUsr.unlockSlot", {
          slotId: t
        }, e, r)
      }, i.prototype.enter = function(t, e) {
        this.request2("gs.shopFmlUsr.enter", {}, t, e)
      }, i.prototype.refresh = function(t, e) {
        this.request2("gs.shopFmlUsr.refresh", {}, t, e)
      }, i.prototype.buy = function(t, e, r, i) {
        void 0 === e && (e = 1), this.request2("gs.shopFmlUsr.buy", {
          slotId: t,
          count: e
        }, r, i)
      }, i.prototype.buildShop = function(t, e, r) {
        this.request2("gs.shopFmlUsr.buildShop", {
          skillId: t
        }, e, r)
      }, i.prototype.getShopItems = function() {
        var t = this.d.shopItems || {},
          e = [];
        for (var r in t) e.push(t[r]);
        return e
      }, i.prototype.getUnlockedSlots = function() {
        return this.d.unlockedSlots || []
      }, i.prototype.getBuiltSkills = function() {
        var t;
        return (null === (t = this._fmlShop) || void 0 === t ? void 0 : t.builtSkills) || []
      }, i.prototype.getFreeRefreshCount = function() {
        var t = this.getMaxFreeRefreshCount();
        return Math.max(0, t - this.d.freeRefreshCount)
      }, i.prototype.getPaidRefreshCount = function() {
        var t = this.getMaxPaidRefreshCount();
        return Math.max(0, t - this.d.paidRefreshCount)
      }, i.prototype.checkNeedRefresh = function() {
        var e = this.d.lastRefreshTime;
        return !e || t.UT.calIsRefresh(e)
      }, i.prototype.getMaxFreeRefreshCount = function() {
        var t = this.getBuiltSkills();
        if (!t || 0 === t.length) return r.D.getMCfg("c_shop_fml").$frLimit || 0;
        var e = r.D.getMCfg("c_shop_fml").$frLimit || 0;
        return t.forEach((function(t) {
          var i, n = r.D.get("c_fmlShopSkill", t);
          102 === n.skillType && (e += (null === (i = n.value) || void 0 === i ? void 0 : i[0]) || 0)
        })), e
      }, i.prototype.getMaxPaidRefreshCount = function() {
        var t = this.getBuiltSkills();
        if (!t || 0 === t.length) return 0;
        var e = 0;
        return t.forEach((function(t) {
          var i, n = r.D.get("c_fmlShopSkill", t);
          103 === n.skillType && (e += (null === (i = n.value) || void 0 === i ? void 0 : i[0]) || 0)
        })), e
      }, i.prototype.canBuildSkill = function(t) {
        var e = this.getBuiltSkills();
        if (e.indexOf(t) >= 0) return !1;
        var i = r.D.get("c_fmlShopSkill", t);
        return !(!i || i.preSkill && i.preSkill > 0 && e.indexOf(i.preSkill) < 0)
      }, i
    }(t.BaseCtrl);
    t.ShopFmlUsrCtrl = e, s(e.prototype, "G.ShopFmlUsrCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 13
      }, e.prototype._onSyncData = function(t) {
        var e;
        (null === (e = t.fmlTot) || void 0 === e ? void 0 : e.shopFmlRace) && this.setData(t.fmlTot.shopFmlRace)
      }, e.prototype.buy = function(t, e, r) {
        this.request2("gs.shopFmlRace.buy", {
          isAll: t
        }, e, r)
      }, e
    }(t.BaseCtrl);
    t.ShopFmlRaceCtrl = e, s(e.prototype, "G.ShopFmlRaceCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, e.prototype._onSyncData = function(t) {
        var e = t.flowerElvesTot;
        e && e.shopFlowerElves && this.setData(e.shopFlowerElves)
      }, e.prototype.getCfgs = function() {
        var t = this.d;
        if (!t) return [];
        var e = t.buyRecord || {},
          i = this.gMgr.gameCfgMgr.getContent(3).shopCfg || {};
        if (!i) return [];
        var n = r.DATE.now(),
          o = [];
        for (var a in i) {
          var s = i[a];
          if (s) {
            var c = Number(s[6] || 0);
            if (!(c && n > 1e3 * c)) {
              var l = Number(a),
                u = Number(s[0] || 0),
                d = Number(s[1] || 0),
                p = Number(s[2] || 0),
                g = Number(s[3] || 0),
                f = Number(s[5] || 0),
                h = Number(s[7] || 0),
                m = Number(s[8] || 0),
                y = Number(s[9] || 0),
                _ = Number(s[10] || 0),
                v = e[l] || 0,
                I = 1;
              0 !== g && v >= p && (I = 3);
              var S = {
                shopId: l,
                itemId: u,
                itemNum: d,
                buyLimit: p,
                limitType: g,
                costs: r.STR.toNumsList(s[4] || ""),
                startTime: f,
                endTime: c,
                sort: h,
                price: y,
                discount: _,
                hasBuy: v,
                background: m,
                status: I
              };
              o.push(S)
            }
          }
        }
        return o
      }, e.prototype.enter = function(t, e) {
        this.request2("gs.shopFlowerElves.enter", {}, t, e)
      }, e.prototype.buy = function(t, e, r, i) {
        this.request2("gs.shopFlowerElves.buy", {
          shopId: t,
          num: e
        }, r, i)
      }, e
    }(t.BaseCtrl);
    t.ShopFlowerElvesCtrl = e, s(e.prototype, "G.ShopFlowerElvesCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype._onEnterGame = function(t) {
        this.on("progress", this._refTaskRed, this), this.on("recvMap", this._refTaskRed, this)
      }, i.prototype._refTaskRed = function() {
        r.emitter.emit("RefTaskRed_Dly")
      }, i.prototype._onSyncData = function(t) {
        var e = t.taskTot;
        e && e.week && this.setData(e.week)
      }, i.prototype.recv = function(t, e, r) {
        this.request2("gs.taskWeek.recv", {
          id: t
        }, e, r)
      }, i.prototype.getTaskList = function(t) {
        t(this._getTaskList())
      }, i.prototype.getTaskInfo = function(t) {
        t(this._getTaskInfo())
      }, i.prototype._getTaskList = function() {
        var t = this._getTaskInfo(),
          e = t.recvMap || {},
          i = t.progress || {},
          n = [];
        return r.D.each("c_task_week", (function(t, r) {
          var o = {};
          o.taskId = r, o.targetCnt = t.value[0], o.rwd = t.rewards;
          var a = t.type,
            s = i[a] || 0,
            c = o.targetCnt;
          o.finishCnt = s;
          var l = 3;
          e[r] || (l = s >= c ? 1 : 2), o.status = l, n.push(o)
        })), n
      }, i.prototype._getTaskInfo = function() {
        var e = this.$$data,
          i = r.OBJ.clone2(e);
        return t.UT.isWeekRefresh(i.uTime) && (i.progress = {}, i.recvMap = {}, i.recordMap = {}, i.uTime = r.DATE.date()), i
      }, i.prototype.getNextMonDayDate = function() {
        var t = r.DATE.date();
        t.setHours(0, 0, 0, 0);
        var e = t.getDay() ? 7 - t.getDay() + 1 : 1;
        return r.DATE.addDays(t, e)
      }, i
    }(t.BaseCtrl);
    t.TaskCtrl_week = e, s(e.prototype, "G.TaskCtrl_week"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, e.prototype._onSyncData = function(t) {
        var e = t.flowerMarketTot;
        e && (e.usrFlowerMarket && this.setData(e.usrFlowerMarket), e.tradeNotfiy && this.emit("FlowerMarketTradeNotify"))
      }, e.prototype.getShelfMap = function() {
        return r.OBJ.clone2(this.data.shelves || {})
      }, e.prototype.getShelfById = function(t) {
        return this.getShelfMap()[t]
      }, e.prototype.enter = function(t, e) {
        this.request2("gs.flowerMarket.enter", {}, t, e)
      }, e.prototype.unlockShelf = function(t, e, r) {
        this.request2("gs.flowerMarket.unlockShelf", {
          shelfId: t
        }, e, r)
      }, e.prototype.buyPutCount = function(t, e, r) {
        void 0 === t && (t = 1), this.request2("gs.flowerMarket.buyPutCount", {
          count: t
        }, e, r)
      }, e.prototype.putFlower = function(t, e, r, i, n, o, a) {
        this.request2("gs.flowerMarket.putFlower", {
          shelfId: t,
          flowerId: e,
          count: r,
          priceIdx: i,
          password: n
        }, o, a)
      }, e.prototype.takeDownFlower = function(t, e, r) {
        this.request2("gs.flowerMarket.takeDownFlower", {
          shelfId: t
        }, e, r)
      }, e.prototype.buyFlower = function(t, e, r, i, n, o, a) {
        this.request2("gs.flowerMarket.buyFlower", {
          sellerUid: t,
          shelfId: e,
          flower: r,
          password: i
        }, n, o, a)
      }, e.prototype.harvestIncome = function(t, e) {
        this.request2("gs.flowerMarket.harvestIncome", {}, t, e)
      }, e.prototype.getFriendList = function(t, e, r) {
        this.request2("gs.flowerMarket.getFriendList", {
          specificFriendIds: t
        }, e, r)
      }, e.prototype.getTradeRecords = function(t, e) {
        this.request2("gs.flowerMarket.getTradeRecords", {}, t, e)
      }, e
    }(t.BaseCtrl);
    t.UsrFlowerMarketCtrl = e, s(e.prototype, "G.UsrFlowerMarketCtrl"), t.GMgr.register(e), r.ifaceJHMgr.set(["gs.flowerMarket.unlockShelf", "gs.flowerMarket.putFlower", "gs.flowerMarket.takeDownFlower", "gs.flowerMarket.buyFlower", "gs.flowerMarket.harvestIncome", "gs.flowerMarket.getFriendList", "gs.flowerMarket.getTradeRecords"], !1)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this.mbIdKeys = ["fashionId"], this._mbClass = i
      }, e.prototype._onSyncData = function(t) {
        var e = this;
        if (!e._inited) {
          var i = {};
          r.D.each("c_fashionSuit", (function(t, e) {
            i[e] = {
              fashionId: e
            }
          })), e.updateTot({
            map: i
          }), e._inited = !0
        }
        var n = t.fashionTot;
        n && (n.fashionMap && e.updateMbMap(n.fashionMap), n.fashionSkillMap && r.emitter.emit("FashionSkillEffect", n))
      }, e
    }(t.BaseMgr);
    t.FashionMgr = e, s(e.prototype, "G.FashionMgr"), t.GMgr.register(e);
    var i = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this.onPipeData(this._pipe, this)
      }, i.prototype._onGMgrReady_b = function(r) {
        e.prototype._onGMgrReady_b.call(this, r), this.gMgr.fashionUnitMgr.on(t.FashionUnitMgr.ON_ADD_MB, this._onSkinUnitChg, this)
      }, i.prototype._onEnterGame_a = function(r) {
        e.prototype._onEnterGame_a.call(this, r), this.gMgr.fashionUnitMgr.on(t.FashionUnitMgr.ON_ADD_MB, this._onSkinUnitChg, this)
      }, i.prototype._pipe = function(t, e, i) {
        var n = this.d.fashionId,
          o = r.D.get("c_fashionSuit", n);
        o && (t.unlockedUnitNum = this.unlockedUnitNum, t.totUnitNum = o.unitId.length, t.isFull = this.isFull)
      }, Object.defineProperty(i.prototype, "unlockedUnitNum", {
        get: function() {
          var t = this,
            e = t.d.fashionId,
            i = r.D.get("c_fashionSuit", e);
          if (!i) return 0;
          t._unlockedUnitNum, t._unlockedUnitNum = 0;
          for (var n = 0; n < i.unitId.length; n++) {
            var o = i.unitId[n],
              a = t.gMgr.fashionUnitMgr.getMb(o);
            a && a.d.unlocked && (t._unlockedUnitNum += 1)
          }
          return t._unlockedUnitNum
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "isFull", {
        get: function() {
          var t = this.d.fashionId,
            e = r.D.get("c_fashionSuit", t);
          if (e) {
            var i = e.unitId.length;
            return this._isFull = this._unlockedUnitNum === i, this._isFull
          }
        },
        enumerable: !1,
        configurable: !0
      }), i.prototype._updateUnlockedNum = function() {
        this.setData({
          unlockedUnitNum: this.unlockedUnitNum
        })
      }, i.prototype._onSkinUnitChg = function(t) {
        var e = this.d.fashionId,
          i = r.D.get("c_fashionSuit", e);
        i && (this.gMgr.fashionUnitMgr.refreshRedCtrl(), i.unitId && i.unitId.indexOf(Number(t)) > -1 && this._updateUnlockedNum())
      }, i
    }(t.BaseCtrl);
    t.FashionCtrl = i, s(i.prototype, "G.FashionCtrl")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this.mbIdKeys = ["tempId"], this._mbClass = i, this._fashionUnitMap = {}
      }, e.prototype._onEnterGame = function(t) {
        var e = this;
        r.D.each("c_fashionUnit", (function(t) {
          e._fashionUnitMap[t.unit] || (e._fashionUnitMap[t.unit] = []), e._fashionUnitMap[t.unit].push(t)
        })), e.refreshRedCtrl(), e._initRedCtrl()
      }, e.prototype.getFashionsByUnit = function(t) {
        return this._fashionUnitMap && this._fashionUnitMap[t] || []
      }, e.prototype.getFashionsUnitAll = function() {
        var t = [];
        for (var e in this._fashionUnitMap)
          if (101 !== Number(e)) {
            var r = this._fashionUnitMap[e] || [];
            t = t.concat(r)
          } return t
      }, e.prototype._initRedCtrl = function() {
        var t = r.RED.mgr.get("usrFashion");
        t.register("all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [t.genCndItem("unit_father1"), t.genCndItem("unit_father2"), t.genCndItem("unit_father3"), t.genCndItem("unit_father4"), t.genCndItem("unit_father6")])
        }, !0), t.register("unit_father1", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [t.genCndItem("unit_add10")])
        }, !0), t.register("unit_father2", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [t.genCndItem("unit_add40")])
        }, !0), t.register("unit_father3", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [t.genCndItem("unit_add21"), t.genCndItem("unit_add22"), t.genCndItem("unit_add20")])
        }, !0), t.register("unit_father4", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [t.genCndItem("unit_add41"), t.genCndItem("unit_add50"), t.genCndItem("unit_add60")])
        }, !0), t.register("unit_father6", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [t.genCndItem("unit_add30")])
        }, !0)
      }, e.prototype.refreshRedCtrl = function() {
        for (var t = r.RED.mgr.get("usrFashion"), e = this.mbMap, i = [10, 20, 21, 22, 30, 40, 41, 50, 60], n = 0; n < i.length; n++) {
          var o = "unit_add" + i[n];
          t.setRed(o, !1)
        }
        for (var a in e)
          if (!e[a].d.isRead) {
            var s = r.D.get("c_fashionUnit", a);
            if (!s) continue;
            t.setRed("unit_add" + s.unit, !0)
          }
      }, e.prototype.equip = function(t, e, r) {
        this.request2("gs.fashion.equip", t, e, r)
      }, e.prototype.read = function(t, e, r) {
        this.request2("gs.fashion.read", t, e, r)
      }, e.prototype._onSyncData = function(t) {
        var e = t.fashionTot;
        e && e.fashionUnitMap && this.updateMbMap(e.fashionUnitMap)
      }, e
    }(t.BaseMgr);
    t.FashionUnitMgr = e, s(e.prototype, "G.FashionUnitMgr"), t.GMgr.register(e), r.ifaceJHMgr.set(["gs.fashion.equip", "gs.fashion.read"], !1);
    var i = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this.onPipeData(this._pipe, this)
      }, e.prototype._pipe = function(t, e, r) {
        var i = this.d;
        e.cTime && (t.unlocked = !!i.cTime)
      }, e
    }(t.BaseCtrl);
    t.FashionUnitCtrl = i, s(i.prototype, "G.FashionUnitCtrl")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, e.prototype._onSyncData = function(t) {
        var e = t.usrStatsTot;
        e && e.data && this.setData(e.data)
      }, e
    }(t.BaseCtrl);
    t.UsrStatsCtrl = e, s(e.prototype, "G.UsrStatsCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.ctor_b = function() {
        var i = this;
        e.prototype.ctor_b.call(this), i._onSyncDataOrder = 54, i.derive("unlocked", (function() {
          return i.d.isDefault || !!i.d.cTime && (!i.d.endTime || i.d.endTime > r.DATE.now())
        }), ["cTime", "endTime", "expire"], 2), i.onPipeData(i._pipe, i), t.usrCtrl.on("cardId", i._updateUsingStatus, i)
      }, i.prototype._pipe = function(e, i, n) {
        var o = this.d.cardId;
        if (i.cardId || n) {
          var a = r.D.getMCfg("c_card"),
            s = (r.D.get("c_card", o), !1);
          o == a.$initCard && (e.isDefault = !0, s = !0), e.isUsing = t.usrCtrl.d.cardId == this.d.cardId || 0 == t.usrCtrl.d.cardId && s
        }
      }, i.prototype._updateUsingStatus = function() {
        this.setData({
          isUsing: t.usrCtrl.d.cardId == this.d.cardId || 0 == t.usrCtrl.d.cardId && this.d.isDefault
        })
      }, i.prototype.activeCard = function(t, e) {
        this.request2("gs.usr.activeCard", {
          cardId: this.d.cardId
        }, t, e)
      }, i.prototype.changeCard = function(t, e) {
        var i = r.D.get("c_card", -1);
        this.request2("gs.usr.chgCard", {
          cardId: this.d.cardId == i.$initCard ? 0 : this.d.cardId
        }, t, e)
      }, i
    }(t.BaseCtrl);
    t.CardCtrl = e, s(e.prototype, "G.CardCtrl");
    var i = function(i) {
      function n() {
        return null !== i && i.apply(this, arguments) || this
      }
      return c(n, i), n.prototype.ctor_b = function() {
        i.prototype.ctor_b.call(this), this._mbClass = e, this.mbIdKeys = ["cardId"], this._onSyncDataOrder = 54
      }, n.prototype._onSyncData = function(t) {
        var e, r, i = null === (r = null === (e = null == t ? void 0 : t.$usrTot) || void 0 === e ? void 0 : e.usrExtTot) || void 0 === r ? void 0 : r.cardMap;
        i && (this.updateTot({
          map: i
        }), this._updateTimer())
      }, n.prototype._updateTimer = function() {
        var e = this.getMbs().map((function(t) {
            return t.d
          })),
          r = t.UT.getLatestEndTime(e),
          i = "cardExpire",
          n = this.gMgr.usrTimerMgr;
        r ? n.addTimer({
          key: i,
          triggerTick: r,
          hType: "server"
        }, 2) : n.delTimer(i)
      }, n.prototype._onEnterGame = function(t) {
        var e = {};
        r.D.each("c_card", (function(t) {
          e[t.id] = {
            cardId: t.id
          }
        })), this.updateTot({
          map: e
        })
      }, n
    }(t.BaseMgr);
    t.CardMgr = i, s(i.prototype, "G.CardMgr"), t.GMgr.register(i)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, e.prototype._onSyncData = function(t) {
        t.$usrTot && t.$usrTot.storyMain && this.setData(t.$usrTot.storyMain)
      }, e.prototype.enter = function(t, e) {
        this.request2("gs.storyMain.enter", {}, t, e)
      }, e.prototype.unlock = function(t, e) {
        this.request2("gs.storyMain.unlock", {}, t, e)
      }, e
    }(t.BaseCtrl);
    t.StoryMainCtrl = e, s(e.prototype, "G.StoryMainCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, e.prototype._onSyncData = function(t) {
        var e = t.waterwheel;
        e && this.setData(e)
      }, e.prototype.enter = function(t, e) {
        this.request2("gs.waterwheel.enter", {}, t, e)
      }, e.prototype.recv = function(t, e) {
        this.request2("gs.waterwheel.recv", {}, t, e)
      }, e.prototype.skip = function(t, e, r) {
        this.request2("gs.waterwheel.skip", {}, t, e, r)
      }, e
    }(t.BaseCtrl);
    t.WaterwheelCtrl = e, s(e.prototype, "G.WaterwheelCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, i.prototype._onSyncData = function(t) {
        var e = t.videoDouble;
        e && this.setData(e)
      }, i.prototype._onEnterGame = function() {
        var t = this;
        t.onEmitter(r.emitter, "VideoDoubleStateRef", (function(e) {
          e && e.isVideo && t._startTimer()
        }))
      }, i.prototype.isExist = function() {
        var t = this.d;
        return !(!t || !t.eTime) && r.DATE.isAfter(r.DATE.date(t.eTime), r.DATE.date())
      }, i.prototype.isSysOpen = function() {
        var e = t.UT.isCanAd(11);
        return e && this._startTimer(), e
      }, i.prototype._startTimer = function() {
        var t = this,
          e = t.d.eTime;
        if (t.isExist() && !t._eTimer) {
          var i = r.DATE.minus(e, r.DATE.date()) + 1e3;
          t._eTimer = r.setTimeout((function() {
            r.clearTimeout(t._eTimer), t._eTimer = null, r.emitter.emit("VideoDoubleStateRef", {
              isEnd: !0
            })
          }), i)
        }
      }, i
    }(t.BaseCtrl);
    t.VideoDoubleCtrl = e, s(e.prototype, "G.VideoDoubleCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, e.prototype.buyMonthCard = function(t, e, r) {
        this.request2("gs.misc.buyMonthCard", {
          num: t
        }, e, r)
      }, e.prototype.sellFlower = function(t, e, r, i) {
        this.request2("gs.misc.sellFlower", {
          flowerId: t,
          num: e
        }, r, i)
      }, e.prototype.recvMsgPushRwd = function(t, e) {
        this.request2("gs.misc.recvMsgPushRwd", {}, t, e)
      }, e.prototype.getAdvanceWashItem = function(t, e, r, i) {
        this.request2("gs.misc.getAdvanceWashItem", {
          itemId: t,
          num: e
        }, r, i)
      }, e.prototype.getCurAdvanceWashItem = function() {
        return this.gMgr.usrCtrl.getExtFVal("advanceWashNum") || 0
      }, e.prototype.reportCheckBw = function(t, e, r) {
        this.request2("gs.misc.reportCheckBw", {
          dstUid: t
        }, e, r)
      }, e
    }(t.BaseCtrl);
    t.MiscCtrl = e, s(e.prototype, "G.MiscCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, e.prototype._onSyncData = function(t) {
        var e = t.drawTot;
        e && e.draw && this.setData(e.draw)
      }, e.prototype.draw = function(t, e, r) {
        this.request2("gs.draw.draw", {
          num: t
        }, e, r)
      }, e
    }(t.BaseCtrl);
    t.DrawCtrl = e, s(e.prototype, "G.DrawCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, e.prototype._onSyncData = function(t) {
        t.monthFlower && this.setData(t.monthFlower)
      }, e.prototype.enter = function(t, e) {
        this.request2("gs.monthFlower.enter", {}, t, e)
      }, e.prototype.buy = function(t, e) {
        this.request2("gs.monthFlower.buy", {}, t, e)
      }, e.prototype.getFlowerInfo = function() {
        var t = this.d,
          e = {};
        if (t) {
          var i = this.gMgr.openCtrl.checkAndGetExt("shop_item_5");
          if (i) {
            var n = i[t.flowerId];
            if (n) {
              var o = n[0] || "";
              "string" == typeof o && (e.costs = r.STR.toNumsList(o)), n[1] && (e.startTime = Number(n[1])), n[2] && (e.endTime = Number(n[2]))
            }
          }
        }
        return e
      }, e
    }(t.BaseCtrl);
    t.MonthFlowerCtrl = e, s(e.prototype, "G.MonthFlowerCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype._onSyncData = function(t) {
        var e = this,
          i = t.callFriendTot,
          n = i && i.callFriend;
        if (n)
          if (e.d) {
            r.OBJ.merge(e.d, n);
            var o = !!n.cpFrdInfoList,
              a = !!n.recvRcd;
            e.emit("CallFriendDataChg", {
              isInviteChg: o,
              recvRcd: a
            })
          } else e.setData(n);
        i && i.inviterUid && (e.inviterUid = i.inviterUid)
      }, i.prototype.getInviterUid = function() {
        return this.inviterUid
      }, i.prototype.getTaskList = function(t) {
        var e, i = this.d.cpFrdInfoList || [],
          n = r.D.getMCfg("c_callFriend").$taskDesc,
          o = this.d.recvRcd || [],
          a = [];
        if (1 === t) e = "lvl";
        else if (2 === t) e = "cultivateNum";
        else {
          if (3 !== t) return [];
          e = "cny"
        }
        return r.D.each("c_callFriend", (function(s) {
          if (s.type == t) {
            for (var c = 0, l = s.value2, u = 0, d = i; u < d.length; u++) {
              var p = d[u];
              p && p[e] >= l && c++
            }
            var g = 2;
            o.indexOf(s.id) >= 0 ? g = 3 : c >= s.value1 && (g = 1);
            var f = {
              taskId: s.id,
              type: t,
              prame: s.value2,
              desc: r.STR.placeholder(n[t - 1], {
                value1: s.value1,
                value2: s.value2
              }),
              items: s.reward,
              finish: c,
              value: s.value1,
              status: g,
              progress: Math.min(c, s.value1) + "/" + s.value1
            };
            a.push(f)
          }
        })), a
      }, i.prototype.isEnd = function() {
        var e = t.D.m_c_callFriend();
        if (e.$limitTime) {
          var i = r.DATE.date(),
            n = r.DATE.date(1e3 * e.$limitTime);
          if (r.DATE.isAfter(i, n)) return !0
        }
        return !1
      }, i.prototype.enter = function(t, e) {
        this.request2("gs.callFriend.enter", {}, t, e)
      }, i.prototype.recv = function(t, e, r) {
        this.request2("gs.callFriend.recv", {
          id: t
        }, e, r)
      }, i.prototype.useCode = function(t, e, r) {
        this.request2("gs.callFriend.useCode", {
          code: t
        }, e, r)
      }, i
    }(t.BaseCtrl);
    t.CallFriendCtrl = e, s(e.prototype, "G.CallFriendCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, e.prototype._onSyncData = function(t) {
        t.randomEventTot && t.randomEventTot.randomEvent && this.setData(t.randomEventTot.randomEvent)
      }, e.prototype.enter = function(t, e) {
        this.request2("gs.randomEvent.enter", {}, t, e)
      }, e.prototype.doAffair = function(t, e, r) {
        this.request2("gs.randomEvent.doAffair", {
          eventId: t
        }, e, r)
      }, e
    }(t.BaseCtrl);
    t.RandomEventCtrl = e, s(e.prototype, "G.RandomEventCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, e.prototype._onSyncData = function(t) {
        var e = t.flowerGift;
        e && this.setData(e)
      }, e.prototype.getContentMap = function() {
        var t = this,
          e = {};
        return r.D.each("c_flowerGift", (function(r) {
          if (r.rchg) {
            var i = r.num;
            e[i] || (e[i] = []), e[i].push(t.getContentListByCfg(r))
          }
        })), e
      }, e.prototype.getContentListByCfg = function(t) {
        if (!t) return null;
        var e = this.d.giftRcd || {},
          i = t.id,
          n = e[i] || [0, 0],
          o = t.max,
          a = n[0],
          s = 1,
          c = t.flowerId,
          l = r.D.get("c_item", c);
        return l.proxy && this.gMgr.cultivateMgr.getCultivateCtrl(Number(l.proxy)) && (s = 3), 1 == s && a >= o && (s = 3), {
          shopId: i,
          shopTmp: t,
          hasBuy: a,
          buyLimit: o,
          limitType: 4,
          status: s
        }
      }, e.prototype.getGradeRcd = function(t) {
        return (this.d.gradeRcd || {})[t] || []
      }, e.prototype.getGradeChgRcd = function(t) {
        return (this.d.gradeChgRcd || {})[t] || []
      }, e.prototype.recvBox = function(t, e, r, i) {
        this.request2("gs.flowerGift.recvBox", {
          pageId: t,
          idx: e
        }, r, i)
      }, e
    }(t.BaseCtrl);
    t.FlowerGiftCtrl = e, s(e.prototype, "G.FlowerGiftCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, e.prototype._onSyncData = function(t) {
        var e = t.channelRwd;
        e && this.setData(e)
      }, e.prototype.recvFstSidebarRwd = function(t, e) {
        this.request2("gs.channelRwd.recvFstSidebarRwd", {}, t, e)
      }, e.prototype.recvFstDesktopRwd = function(t, e) {
        this.request2("gs.channelRwd.recvFstDesktopRwd", {}, t, e)
      }, e.prototype.recvDailyDesktopRwd = function(t, e) {
        this.request2("gs.channelRwd.recvDailyDesktopRwd", {}, t, e)
      }, e.prototype.recvLoginRwd = function(t, e, r) {
        this.request2("gs.channelRwd.recvLoginRwd", {
          day: t
        }, e, r)
      }, e
    }(t.BaseCtrl);
    t.ChannelRwdCtrl = e, s(e.prototype, "G.ChannelRwdCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, e.prototype.refresh = function(t, e) {
        this.request2("gs.ttMoneyTask.refresh", {}, t, e)
      }, e.prototype.recv = function(t, e, r) {
        this.request2("gs.ttMoneyTask.recv", {
          taskId: t
        }, e, r)
      }, e
    }(t.BaseCtrl);
    t.TtMoneyTaskCtrl = e, s(e.prototype, "G.TtMoneyTaskCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this)
      }, e.prototype.enter = function(t, e) {
        var r = this._ifaceName;
        this.request2("gs." + r + ".enter", {}, t, e)
      }, e.prototype.recv = function(t, e, r, i, n) {
        var o = this._ifaceName;
        this.request2("gs." + o + ".recv", {
          bid: t,
          rwdType: e,
          lvl: r
        }, i, n)
      }, e.prototype.recvOneKey = function(t, e, r) {
        var i = this._ifaceName;
        this.request2("gs." + i + ".recvOneKey", {
          bid: t
        }, e, r)
      }, e.prototype.getCurBid = function() {
        var t, e = this.gMgr.actMgr.getActiveActByTmpType(this._tmpType);
        return e && (null === (t = this.gMgr.actTmpMgr.getMb(e.d.tmpId).d.ext) || void 0 === t ? void 0 : t.termId) || 0
      }, e.prototype.isEnd = function() {
        return r.DATE.now() > this.getEndTime()
      }, e.prototype.getEndTime = function() {
        var t = this.gMgr.actMgr.getActiveActByTmpType(this._tmpType);
        return t && t.d.ems || 0
      }, e
    }(t.BaseMgr);
    t.FlowerPassBaseMgr = e, s(e.prototype, "G.FlowerPassBaseMgr");
    var i = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.getCfgs = function() {
        var t = this.d;
        if (null == t.cfgs) {
          t.cfgs = [];
          var e = this._cfgName,
            i = t.bid;
          r.D.each(e, (function(e) {
            var r = e.time;
            i == r && t.cfgs.push(e)
          }))
        }
        return t.cfgs
      }, e
    }(t.BaseCtrl);
    t.FlowerPassBaseCtrl = i, s(i.prototype, "G.FlowerPassBaseCtrl")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._mbClass = r, this._ifaceName = "flowerPass", this._tmpType = 4501
      }, e.prototype._onSyncData = function(t) {
        var e = t.flowerPassTot;
        e && this.updateTot(e)
      }, e.prototype.updateTot = function(e) {
        t.prototype.updateTot.call(this, e)
      }, e
    }(t.FlowerPassBaseMgr);
    t.FlowerPassMgr = e, s(e.prototype, "G.FlowerPassMgr");
    var r = function(e) {
      function r() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(r, e), r.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._cfg = t.D.m_c_flowerPass(), this._cfgName = "c_flowerPass"
      }, r
    }(t.FlowerPassBaseCtrl);
    t.FlowerPassCtrl = r, s(r.prototype, "G.FlowerPassCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this)
      }, e.prototype.isReceive = function(t, e) {
        var r = this.getBatchCtrl(t);
        if (!r) return 0;
        var i = r.d,
          n = e.taskType,
          o = e.id;
        if (2 == n) {
          var a = i.recvMap_challenge;
          if (a) return a[o] || 0
        } else if (1 == n) {
          var s = i.recvMap_daily;
          if (s) return s[o] || 0
        }
        return 0
      }, e.prototype.getTaskValue = function(t, e) {
        var i = this.getBatchCtrl(t);
        if (!i) return 0;
        var n = i.d,
          o = e.taskType,
          a = e.type + "_" + (e.param || 0),
          s = 0;
        if (2 == o) {
          var c = n.progress_challenge;
          return c && c[a] && (s = c[a]), s
        }
        if (1 == o) {
          var l = n.dailyTaskIds,
            u = e.id;
          if (!r.ARR.has(l, u)) return 0;
          var d = n.progress_daily;
          d && d[a] && (s += d[a])
        }
        return s
      }, e.prototype.refreshTask = function(t, e, r) {
        this.request2("gs." + this._ifaceName + ".refreshTask", {
          bid: t
        }, e, r)
      }, e.prototype.taskDone = function(t, e, r, i) {
        this.request2("gs." + this._ifaceName + ".taskDone", {
          bid: t,
          taskId: e
        }, r, i)
      }, e.prototype.getBatchCtrl = function(t) {
        return this.mbMap[t]
      }, e.prototype.hasBatch = function(t) {
        return !!this.mbMap[t]
      }, e
    }(t.BaseMgr);
    t.FlowerPassTaskBaseMgr = e, s(e.prototype, "G.FlowerPassTaskBaseMgr");
    var i = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e
    }(t.BaseCtrl);
    t.FlowerPassTaskBaseCtrl = i, s(i.prototype, "G.FlowerPassTaskBaseCtrl")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._mbClass = r, this.mbIdKeys = ["bid"], this._ifaceName = "flowerPass"
      }, e.prototype._onSyncData = function(t) {
        var e = t.flowerPassTot;
        e && this.updateTot(e)
      }, e.prototype.updateTot = function(t) {
        t.taskMap && this.updateMbMap(t.taskMap)
      }, e
    }(t.FlowerPassTaskBaseMgr);
    t.FlowerPassTaskMgr = e, s(e.prototype, "G.FlowerPassTaskMgr"), t.GMgr.register(e);
    var r = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e
    }(t.BaseCtrl);
    t.FlowerPassTaskCtrl = r, s(r.prototype, "G.FlowerPassTaskCtrl")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.upgrade = function(t, e) {
        var r = this.d;
        r && this.request2("gs.flowerElvesBook.upgrade", {
          bookId: r.bookId
        }, t, e)
      }, e
    }(t.BaseCtrl);
    t.FlowerElvesBookCtrl = e, s(e.prototype, "G.FlowerElvesBookCtrl")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._onSyncDataOrder = 8, this._mbClass = t.FlowerElvesBookCtrl, this.mbIdKeys = ["bookId"]
      }, i.prototype._onEnterGame = function(t) {
        var e = this;
        e._flowerElvesTimeMap = {}, r.D.each("c_flowerElvesTime", (function(t, r) {
          e._flowerElvesTimeMap[r] = t.time || 0
        }))
      }, i.prototype._onSyncData = function(t) {
        var e = t.flowerElvesTot;
        e && e.bookMap && this.updateMbMap(e.bookMap)
      }, i.prototype.getFlowerElvesTimeMap = function() {
        return this._flowerElvesTimeMap
      }, i
    }(t.BaseMgr);
    t.FlowerElvesBookMgr = e, s(e.prototype, "G.FlowerElvesBookMgr"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.refresh = function(t, e) {
        var r = this.d;
        r && this.request2("gs.flowerElvesBookDraw.refresh", {
          periodId: r.periodId
        }, t, e)
      }, e
    }(t.BaseCtrl);
    t.FlowerElvesBookDrawCtrl = e, s(e.prototype, "G.FlowerElvesBookDrawCtrl")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function r() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(r, e), r.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._onSyncDataOrder = 8, this._mbClass = t.FlowerElvesBookDrawCtrl, this.mbIdKeys = ["periodId"]
      }, r.prototype._onSyncData = function(t) {
        var e = t.flowerElvesTot;
        e && e.bookDrawMap && this.updateMbMap(e.bookDrawMap)
      }, r.prototype.draw = function(t, e, r, i) {
        this.request2("gs.flowerElvesBookDraw.draw", {
          periodId: t,
          gridPos: e
        }, r, i)
      }, r
    }(t.BaseMgr);
    t.FlowerElvesBookDrawMgr = e, s(e.prototype, "G.FlowerElvesBookDrawMgr"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.dispatch = function(t, e, r, i) {
        var n = this.d;
        n && this.request2("gs.flowerElvesPlace.dispatch", {
          placeId: n.placeId,
          elvesId: t,
          elvesNum: e
        }, r, i)
      }, i.prototype.recv = function(t, e) {
        var r = this.d;
        r && this.request2("gs.flowerElvesPlace.recv", {
          placeId: r.placeId
        }, t, e)
      }, i.prototype.speedUp = function(t, e) {
        var r = this.d;
        r && this.request2("gs.flowerElvesPlace.speedUp", {
          placeId: r.placeId
        }, t, e)
      }, Object.defineProperty(i.prototype, "canRecvReward", {
        get: function() {
          var e = this,
            i = e.d && e.d.elvesId;
          if (!i) return 0;
          var n = r.D.get("c_item", i);
          if (!n) return 0;
          var o = e.d.gainMulti || 0;
          if (o <= 1) {
            var a = e.gMgr.actMgr.getActiveActByTmpType(4401);
            if (a) {
              var s = e.gMgr.actTmpMgr.getMb(a.d.tmpId);
              if (s) {
                var c = (s.d.ext || {}).commonCfg || {},
                  l = c.il || [],
                  u = a.d.bms ? r.DATE.date(a.d.bms) : null,
                  d = a.d.ems ? r.DATE.date(a.d.ems) : null,
                  p = c.iv || 1;
                u && d && r.DATE.isAfter(e.d.dispEndTime, u) && r.DATE.isBefore(e.d.dispEndTime, d) && (o = l.indexOf(i) > -1 ? p : 1)
              }
            }
            0 == o && (o = 1)
          }
          var g = t.D.m_c_flowerElvesBook().$elvesMoney,
            f = g[n.color - 1] || g[0];
          return e.d.elvesNum * f * o
        },
        enumerable: !1,
        configurable: !0
      }), i
    }(t.BaseCtrl);
    t.FlowerElvesPlaceCtrl = e, s(e.prototype, "G.FlowerElvesPlaceCtrl")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._onSyncDataOrder = 8, this._mbClass = t.FlowerElvesPlaceCtrl, this.mbIdKeys = ["placeId"]
      }, i.prototype._onSyncData = function(t) {
        var e = t.flowerElvesTot;
        e && e.placeMap && this.updateMbMap(e.placeMap)
      }, i.prototype.unlock = function(t, e, r) {
        this.request2("gs.flowerElvesPlace.unlock", {
          placeId: t
        }, e, r)
      }, i.prototype.recvAllReward = function(t, e) {
        this.request2("gs.flowerElvesPlace.recvAllReward", {}, t, e)
      }, i.prototype.getEmptyPlaceId = function() {
        var t = this,
          e = 0;
        return r.D.each("c_flowerElves", (function(r, i) {
          var n = t.getMb(i);
          if (n && !n.d.elvesId) return e = r.id, !0
        })), e
      }, i
    }(t.BaseMgr);
    t.FlowerElvesPlaceMgr = e, s(e.prototype, "G.FlowerElvesPlaceMgr"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, e.prototype._onSyncData = function(t) {
        var e = t.flowerElvesTot,
          i = e && e.flowerElvesAid;
        i && (this.setData(i), (i.aidMap || i.effEndTime) && r.emitter.emit("FlowerElvesAidMapChg"))
      }, e.prototype.reqAid = function(t, e) {
        this.request2("gs.flowerElvesAid.reqAid", {}, t, e)
      }, e.prototype.helpFrd = function(t, e, r, i) {
        t && this.request2("gs.flowerElvesAid.helpFrd", {
          dstUid: t
        }, e, r, i)
      }, e.prototype.recvAidEff = function(t, e) {
        this.request2("gs.flowerElvesAid.recvAidEff", {}, t, e)
      }, Object.defineProperty(e.prototype, "aidMap", {
        get: function() {
          var t = this.d;
          return t ? t.effEndTime && r.DATE.isAfter(r.DATE.date(), t.effEndTime) ? {} : t.aidMap || {} : {}
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(e.prototype, "canReqAid", {
        get: function() {
          var t = this.d;
          return !t || !t.preReqAidTime || !(t.effEndTime && !r.DATE.isAfter(r.DATE.date(), t.effEndTime))
        },
        enumerable: !1,
        configurable: !0
      }), e
    }(t.BaseCtrl);
    t.FlowerElvesAidCtrl = e, s(e.prototype, "G.FlowerElvesAidCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._mbClass = r, this._ifaceName = "flowerElvesPass", this._tmpType = 4601
      }, e.prototype._onSyncData = function(t) {
        var e = t.flowerElvesTot;
        e && e.passMap && this.updateMbMap(e.passMap)
      }, e
    }(t.FlowerPassBaseMgr);
    t.FlowerElvesPassMgr = e, s(e.prototype, "G.FlowerElvesPassMgr");
    var r = function(e) {
      function r() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(r, e), r.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._cfg = t.D.m_c_flowerElvesPass(), this._cfgName = "c_flowerElvesPass"
      }, r
    }(t.FlowerPassBaseCtrl);
    t.FlowerElvesPassCtrl = r, s(r.prototype, "G.FlowerElvesPassCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._mbClass = r, this.mbIdKeys = ["bid"], this._ifaceName = "flowerElvesPass"
      }, e.prototype._onSyncData = function(t) {
        var e = t.flowerElvesTot;
        e && this.updateTot(e)
      }, e.prototype.updateTot = function(t) {
        t.passTaskMap && this.updateMbMap(t.passTaskMap)
      }, e
    }(t.FlowerPassTaskBaseMgr);
    t.FlowerElvesPassTaskMgr = e, s(e.prototype, "G.FlowerElvesPassTaskMgr"), t.GMgr.register(e);
    var r = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e
    }(t.BaseCtrl);
    t.FlowerElvesPassTaskCtrl = r, s(r.prototype, "G.FlowerElvesPassTaskCtrl")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function r() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(r, e), r.prototype.getCurElvesFlower = function() {
        var e = this.getLastActCtrl();
        if (!e) return 0;
        var r = (this.gMgr.actTmpMgr.getMb(e.d.tmpId).d.ext || {}).termId || 0;
        return r ? t.D.c_actDrawTerm(r).bigShow : 0
      }, r.prototype.getLastActCtrl = function() {
        var e = this.gMgr.actMgr.getActListByTmpType(5001);
        if (0 === e.length) return null;
        for (var r = null, i = 0, n = e; i < n.length; i++) {
          var o = n[i];
          if (2 == o.getPhase(0) && (!r || r.d.bms < o.d.bms)) {
            var a = (this.gMgr.actTmpMgr.getMb(o.d.tmpId).d.ext || {}).termId || 0,
              s = t.D.c_actDrawTerm(a);
            if (!s || 1 != s.type) continue;
            r = o
          }
        }
        return r
      }, r
    }(t.BaseCtrl);
    t.FlowerElvesCtrl = e, s(e.prototype, "G.FlowerElvesCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, i.prototype.getTaskItemList = function(e) {
        var r, i, n, o, a = this.gMgr.actMgr.getActByTmpType(e);
        if (!a) return [];
        var s = this.gMgr.actTmpMgr.getMb(a.d.tmpId),
          c = a.taskRcdMgr.getMb(0),
          l = {
            actType: e,
            progresses: (null === (r = null == c ? void 0 : c.d) || void 0 === r ? void 0 : r.progress) || {},
            recvMap: (null === (i = null == c ? void 0 : c.d) || void 0 === i ? void 0 : i.recvMap) || {},
            items: (null === (o = null === (n = s.d.tasks) || void 0 === n ? void 0 : n[0]) || void 0 === o ? void 0 : o.items) || []
          };
        return t.ACT.TASK.getTaskItemList(l)
      }, i.prototype.enter = function(t, e, r) {
        this.request2("gs." + this._ifaceName + ".enter", {
          batchId: t
        }, e, r)
      }, i.prototype.recv = function(t, e, r, i) {
        this.request2("gs." + this._ifaceName + ".recv", {
          batchId: t,
          idx: e
        }, r, i)
      }, i.prototype.getBigLogList = function(t, e, i) {
        this.request2("gs." + this._ifaceName + ".getBigLogList", {
          batchId: t
        }, (function(t) {
          for (var i = (t ? t.actTot : {}).actBigRwdLogList || [], n = 0; n < i.length; n++) {
            var o = i[n];
            if (!o.uid) {
              var a = (o.usrName || "").split("_");
              if (!(a.length < 4)) {
                var s, c = parseInt(a[1]),
                  l = parseInt(a[2]),
                  u = parseInt(a[3]),
                  d = r.D.get("c_usrName", l),
                  p = r.D.get("c_usrName", u);
                s = a[0] + "." + d.first + (c ? p.male : p.female), o.usrName = s
              }
            }
          }
          e(t)
        }), i)
      }, i.prototype.getOneOrderAward = function(t, e, r, i, n) {
        this.request2("gs.act.getOneOrderAward", {
          batchId: t,
          id: e,
          lvl: r
        }, i, n)
      }, i.prototype.getOrderExtRwd = function(t, e, r, i) {
        this.request2("gs." + this._ifaceName + ".getOrderExtRwd", {
          batchId: t,
          id: e
        }, r, i)
      }, i.prototype.calcOrderExtRwdCnt = function(e, r) {
        var i = this.gMgr.actMgr.getMb(e);
        if (!i || !i.d) return 0;
        var n = this.gMgr.actTmpMgr.getMb(i.d.tmpId);
        if (!n || !n.d) return 0;
        var o = this.getOrderExtItemId();
        return t.UT.calcOrderExtRwdCnt(i.d, n.d, r, o)
      }, i.prototype.getOrderExtItemId = function() {
        return 0
      }, i
    }(t.BaseCtrl);
    t.ActBaseCtrl = e, s(e.prototype, "G.ActBaseCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.draw = function(t, e, r, i) {
        this.request2("gs." + this._ifaceName + ".draw", {
          batchId: t,
          count: e
        }, r, i)
      }, e
    }(t.ActBaseCtrl);
    t.ActBaseDrawCtrl = e, s(e.prototype, "G.ActBaseDrawCtrl")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, e.prototype.getMCfg = function() {
        return null
      }, e.prototype.getCfg = function(t) {
        return null
      }, e.prototype.getDrawIds = function() {
        var t = this.gMgr.actMgr.getActByTmpType(this._tmpType);
        return t && ((t.d.ext || {}).drawData || {}).drawIds || []
      }, e.prototype.hasFreeTimes = function() {
        return 0 == this.getDrawIds().length
      }, e.prototype.getProbMap = function() {
        var t, e = this,
          i = e.getMCfg(),
          n = e.getDrawIds(),
          o = 0,
          a = e.gMgr.actMgr.getActiveActByTmpType(e._tmpType);
        if (a) {
          var s = e.gMgr.actTmpMgr.getMb(a.d.tmpId);
          o = (null === (t = s.d.ext) || void 0 === t ? void 0 : t.termId) || 0
        }
        var c = {},
          l = {},
          u = {};
        if (r.D.each(e._cfgName, (function(t) {
            if (!(o > 0 && t.termId && t.termId != o) && -1 == n.indexOf(t.id)) {
              var e = t.type;
              u[e] || (u[e] = []), u[e].push(t.id), c[e] = (c[e] || 0) + (t.wgt || 0)
            }
          })), r.OBJ.isEmpty(u)) return l;
        var d = Object.keys(u).map(Number).sort(),
          p = d[0],
          g = u[p];
        if (g.length > 0) {
          var f = Math.floor(i.$probability / g.length);
          1 != p && 1 != d.length || (f = e.getCurPoolWgt(p, d, g));
          for (var h = 0; h < g.length; h++) l[g[h]] = f
        }
        var m = 0;
        for (var y in c) {
          var _ = Number(y);
          _ <= p || (m += c[_])
        }
        for (var v = 1e4 - i.$probability, I = 1; I < d.length; I++)
          for (var S = d[I], T = u[S], M = 0; M < T.length; M++) {
            var D = T[M],
              C = e.getCfg(T[M]);
            l[D] = 1 == p ? 0 : Math.floor(v * C.wgt / m)
          }
        return l
      }, e.prototype.getCurPoolWgt = function(t, e, r) {
        return 1e4
      }, e
    }(t.ActBaseDrawCtrl);
    t.ActBaseDrawBoxCtrl = e, s(e.prototype, "G.ActBaseDrawBoxCtrl")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, e.prototype.draw = function(t, e, r, i) {
        this.request2("gs." + this._ifaceName + ".draw", {
          batchId: t,
          count: e
        }, r, i)
      }, e.prototype.giftBuy = function(t, e, r, i, n) {
        this.request2("gs." + this._ifaceName + ".giftBuy", {
          batchId: t,
          giftId: e,
          count: r
        }, i, n)
      }, e
    }(t.ActBaseCtrl);
    t.ActBaseFashionDrawCtrl = e, s(e.prototype, "G.ActBaseFashionDrawCtrl")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        var t = this;
        return (t = e.apply(this, arguments) || this)._batchUpdateDateMap = {}, t
      }
      return c(i, e), i.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this.mbIdKeys = ["batchId"], this._onSyncDataOrder = 8
      }, i.prototype._onSyncData = function(t) {
        var e = t.actTot;
        e && e.actTotalStatList && this.updateMbs(e.actTotalStatList)
      }, i.prototype.getStat = function(t, e, i, n) {
        var o = this;
        if (!n) {
          var a = o._batchUpdateDateMap[t];
          if (o.gMgr.actMgr.getMb(t) && a && r.DATE.minus(r.DATE.date(), a, "sec") < 1800) return e && e(o.getStatValue(t))
        }
        o.request2("gs.act.getStat", {
          batchId: t
        }, (function(r) {
          var i = o.getStatValue(t);
          e && e(i)
        }), i)
      }, i.prototype.getStatValue = function(e) {
        var i = this.gMgr.actMgr.getMb(e);
        if (!i) return 0;
        var n = this.gMgr.actTmpMgr.getMb(i.d.tmpId);
        if (!n) return 0;
        var o = (n.d.ext || {}).dayMap || {};
        this._batchUpdateDateMap[e] = r.DATE.date();
        var a = this.getMb(e),
          s = a ? a.totalCount : 0,
          c = t.UT.getLeastActTotalStat(r.DATE.date(i.d.bdms), o);
        return Math.max(s, c)
      }, i
    }(t.BaseMgr);
    t.ActTotalStatMgr = e, s(e.prototype, "G.ActTotalStatMgr"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8, this._ifaceName = "actHoney"
      }, e.prototype.recv = function(t, e, r, i) {
        this.request2("gs.actHoney.recv", {
          batchId: t,
          idx: e
        }, r, i)
      }, e.prototype.resetGiftCd = function(t, e, r, i) {
        this.request2("gs.actHoney.resetGiftCd", {
          batchId: t,
          giftId: e
        }, r, i)
      }, e.prototype.giftBuy = function(t, e, r, i, n) {
        this.request2("gs.actHoney.giftBuy", {
          batchId: t,
          giftId: e,
          count: r
        }, i, n)
      }, e
    }(t.ActBaseCtrl);
    t.ActHoneyCtrl = e, s(e.prototype, "G.ActHoneyCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8, this._ifaceName = "actRealFlower"
      }, e
    }(t.ActBaseCtrl);
    t.ActRealFlowerCtrl = e, s(e.prototype, "G.ActRealFlowerCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8, this.totalData = {}
      }, e.prototype._onSyncData = function(t) {
        var e = t.actTot;
        e && e.actFlowerBattleTotal && (this.totalData = r.OBJ.merge(this.totalData, e.actFlowerBattleTotal), r.emitter.emit("ActFlowerBattleTotalDataChg"))
      }, e.prototype.getFlowerArtIds = function() {
        var t, e = this.gMgr.actMgr.getActByTmpType(4101);
        if (!e) return [];
        var r = e.d.tmpId;
        return (null === (t = this.gMgr.actTmpMgr.getMb(r).d.ext) || void 0 === t ? void 0 : t.flowerArtIds) || []
      }, e.prototype.getIsAnonymous = function() {
        var t, e, r = this.gMgr.actMgr.getActByTmpType(4101);
        return r && (null === (e = null === (t = r.d.ext) || void 0 === t ? void 0 : t.flowerBattle) || void 0 === e ? void 0 : e.isAnonymous) || 0
      }, e.prototype.getFlowerArtId = function() {
        var t, e, r = this.gMgr.actMgr.getActByTmpType(4101);
        return r && (null === (e = null === (t = r.d.ext) || void 0 === t ? void 0 : t.flowerBattle) || void 0 === e ? void 0 : e.flowerArtId) || 0
      }, e.prototype.getCurGiftId = function() {
        var t, e, r = this.gMgr.actMgr.getActByTmpType(4101);
        return r ? (null === (e = null === (t = r.d.ext) || void 0 === t ? void 0 : t.flowerBattle) || void 0 === e ? void 0 : e.curGiftId) || 1 : 0
      }, e.prototype.getHasUnReadGiftRcd = function() {
        var t, e = this.gMgr.actMgr.getActByTmpType(4101);
        if (!e) return 0;
        var i = null === (t = e.d.ext) || void 0 === t ? void 0 : t.flowerBattle;
        if (!i) return 0;
        var n = i.lastGiftRcdReadTime,
          o = this.totalData.lastGiftBuyTime;
        return !n && o || n && o && r.DATE.isBefore(n, o) ? 1 : 0
      }, e.prototype.enter = function(t, e, r, i, n) {
        void 0 === i && (i = !1), void 0 === n && (n = !1), this.request2("gs.actFlowerBattle.enter", {
          batchId: t,
          isRefresh: i,
          isCrossDay: n
        }, e, r)
      }, e.prototype.chooseFlowerArt = function(t, e, r, i) {
        this.request2("gs.actFlowerBattle.chooseFlowerArt", {
          batchId: t,
          flowerArtId: e
        }, r, i)
      }, e.prototype.like = function(t, e, r, i) {
        this.request2("gs.actFlowerBattle.like", {
          batchId: t,
          count: e
        }, r, i)
      }, e.prototype.recvBoxesPrize = function(t, e, r, i) {
        this.request2("gs.actFlowerBattle.recvBoxesPrize", {
          batchId: t,
          taskId: e
        }, r, i)
      }, e.prototype.giftBuy = function(t, e, r, i) {
        this.request2("gs.actFlowerBattle.giftBuy", {
          batchId: t,
          giftId: e
        }, r, i)
      }, e.prototype.getGiftBuyRecords = function(t, e, r) {
        this.request2("gs.actFlowerBattle.getGiftBuyRecords", {
          batchId: t
        }, e, r)
      }, e.prototype.setIsAnonymous = function(t, e, r, i) {
        this.request2("gs.actFlowerBattle.setIsAnonymous", {
          batchId: t,
          isAnonymous: e
        }, r, i)
      }, e
    }(t.ActBaseCtrl);
    t.ActFlowerBattleCtrl = e, s(e.prototype, "G.ActFlowerBattleCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8, this._ifaceName = "actDraw"
      }, e.prototype.draw = function(t, e, r, i) {
        this.request2("gs.actDraw.draw", {
          batchId: t,
          count: e
        }, r, i)
      }, e.prototype._onSyncData = function(t) {
        t.actTot
      }, e
    }(t.ActBaseCtrl);
    t.ActDrawCtrl = e, s(e.prototype, "G.ActDrawCtrl"), t.GMgr.register(e);
    var r = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this)
      }, e
    }(t.BaseMgr);
    t.actDrawMgr = r, s(r.prototype, "G.actDrawMgr")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8, this._ifaceName = "actCyclicNote"
      }, e.prototype.giftBuy = function(t, e, r, i, n) {
        this.request2("gs.actCyclicNote.giftBuy", {
          batchId: t,
          giftId: e,
          count: r
        }, i, n)
      }, e.prototype.recv = function(t, e, r, i) {
        this.request2("gs.actCyclicNote.recv", {
          batchId: t,
          idx: e
        }, r, i)
      }, e.prototype.resetGiftCd = function(t, e, r, i) {
        this.request2("gs.actCyclicNote.resetGiftCd", {
          batchId: t,
          giftId: e
        }, r, i)
      }, e.prototype.reRandomTask = function(t, e, r, i) {
        this.request2("gs.actCyclicNote.reRandomTask", {
          batchId: t,
          taskId: e
        }, r, i)
      }, e.prototype.recvTaskRwd = function(t, e, r, i) {
        this.request2("gs.actCyclicNote.recvTaskRwd", {
          batchId: t,
          taskId: e
        }, r, i)
      }, e.prototype.directRecvTaskRwd = function(t, e, r, i) {
        this.request2("gs.actCyclicNote.directRecvTaskRwd", {
          batchId: t,
          taskId: e
        }, r, i)
      }, e.prototype.unlockTaskSlot = function(t, e, r, i) {
        this.request2("gs.actCyclicNote.unlockTaskSlot", {
          batchId: t,
          slotId: e
        }, r, i)
      }, e
    }(t.ActBaseCtrl);
    t.ActCyclicNoteCtrl = e, s(e.prototype, "G.ActCyclicNoteCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8, this._ifaceName = "actCyclicStory"
      }, e.prototype.giftBuy = function(t, e, r, i, n) {
        this.request2("gs.actCyclicStory.giftBuy", {
          batchId: t,
          giftId: e,
          count: r
        }, i, n)
      }, e.prototype.recv = function(t, e, r, i) {
        this.request2("gs.actCyclicStory.recv", {
          batchId: t,
          idx: e
        }, r, i)
      }, e.prototype.resetGiftCd = function(t, e, r, i) {
        this.request2("gs.actCyclicStory.resetGiftCd", {
          batchId: t,
          giftId: e
        }, r, i)
      }, e.prototype.reRandomOrder = function(t, e, r, i) {
        this.request2("gs.actCyclicStory.reRandomOrder", {
          batchId: t,
          orderIdx: e
        }, r, i)
      }, e.prototype.recvOrderRwd = function(t, e, r, i) {
        this.request2("gs.actCyclicStory.recvOrderRwd", {
          batchId: t,
          orderIdx: e
        }, r, i)
      }, e.prototype.removeOrderCd = function(t, e, r, i) {
        this.request2("gs.actCyclicStory.removeOrderCd", {
          batchId: t,
          orderIdx: e
        }, r, i)
      }, e
    }(t.ActBaseCtrl);
    t.ActCyclicStoryCtrl = e, s(e.prototype, "G.ActCyclicStoryCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8, this._ifaceName = "actCyclicVase"
      }, e.prototype.giftBuy = function(t, e, r, i, n) {
        this.request2("gs.actCyclicVase.giftBuy", {
          batchId: t,
          giftId: e,
          count: r
        }, i, n)
      }, e.prototype.recv = function(t, e, r, i) {
        this.request2("gs.actCyclicVase.recv", {
          batchId: t,
          idx: e
        }, r, i)
      }, e.prototype.resetGiftCd = function(t, e, r, i) {
        this.request2("gs.actCyclicVase.resetGiftCd", {
          batchId: t,
          giftId: e
        }, r, i)
      }, e
    }(t.ActBaseCtrl);
    t.ActCyclicVaseCtrl = e, s(e.prototype, "G.ActCyclicVaseCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, e.prototype.giftBuy = function(t, e, r, i, n) {
        this.request2("gs.actDrawGift.giftBuy", {
          batchId: t,
          giftId: e,
          count: r
        }, i, n)
      }, e.prototype._onSyncData = function(t) {
        t.actTot
      }, e
    }(t.BaseCtrl);
    t.ActDrawGiftCtrl = e, s(e.prototype, "G.ActDrawGiftCtrl"), t.GMgr.register(e);
    var r = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this)
      }, e
    }(t.BaseMgr);
    t.actDrawGiftMgr = r, s(r.prototype, "G.actDrawGiftMgr")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8, this._ifaceName = "actElim"
      }, e.prototype.enter = function(t, e, r) {
        this.request2("gs.actElim.enter", {
          batchId: t
        }, e, r)
      }, e.prototype.move = function(t, e, r, i, n, o, a, s) {
        this.request2("gs.actElim.move", {
          batchId: t,
          model: e,
          rowBefore: r,
          colBefore: i,
          rowAfter: n,
          colAfter: o
        }, a, s)
      }, e.prototype.useItem1 = function(t, e, r, i) {
        this.request2("gs.actElim.useItem1", {
          batchId: t,
          model: e
        }, r, i)
      }, e.prototype.useItem2 = function(t, e, r, i, n, o) {
        this.request2("gs.actElim.useItem2", {
          batchId: t,
          model: e,
          row: r,
          col: i
        }, n, o)
      }, e.prototype.giftBuy = function(t, e, r, i, n) {
        this.request2("gs.actElim.giftBuy", {
          batchId: t,
          giftId: e,
          count: r
        }, i, n)
      }, e.prototype.refreshMap = function(t, e, r, i) {
        this.request2("gs.actElim.refreshMap", {
          batchId: t,
          model: e
        }, r, i)
      }, e.prototype.openBox = function(t, e, r, i) {
        this.request2("gs.actElim.openBox", {
          batchId: t,
          num: e
        }, r, i)
      }, e
    }(t.ActBaseCtrl);
    t.ActElimCtrl = e, s(e.prototype, "G.ActElimCtrl"), t.GMgr.register(e);
    var r = function(t) {
      function r() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(r, t), r.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._mbClass = e, this.mbIdKeys = ["batchId"], this._onSyncDataOrder = 8
      }, r.prototype._onSyncData = function(t) {
        t.actElimTot && this.updateTot(t.actElimTot)
      }, r.prototype.updateTot = function(e) {
        t.prototype.updateTot.call(this, e)
      }, r
    }(t.BaseMgr);
    t.ActElimMgr = r, s(r.prototype, "G.ActElimMgr"), t.GMgr.register(r)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8, this._ifaceName = "actQixi"
      }, e
    }(t.ActBaseDrawCtrl);
    t.ActQixiCtrl = e, s(e.prototype, "G.ActQixiCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8, this._ifaceName = "actPaper"
      }, e.prototype.enter = function(t, e, r) {
        this.request2("gs.actPaper.enter", {
          batchId: t
        }, e, r)
      }, e.prototype.recvTaskPrize = function(t, e, r) {
        this.request2("gs.actPaper.recvTaskPrize", {
          batchId: t
        }, e, r)
      }, e.prototype.recvGamePrize = function(t, e, r, i) {
        this.request2("gs.actPaper.recvGamePrize", {
          batchId: t,
          count: e
        }, r, i)
      }, e
    }(t.ActBaseCtrl);
    t.ActPaperCtrl = e, s(e.prototype, "G.ActPaperCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8, this._ifaceName = "actDrawDragon"
      }, e.prototype.draw = function(t, e, r, i) {
        this.request2("gs.actDrawDragon.draw", {
          batchId: t,
          count: e
        }, r, i)
      }, e.prototype.giftBuy = function(t, e, r, i, n) {
        this.request2("gs.actDrawDragon.giftBuy", {
          batchId: t,
          giftId: e,
          count: r
        }, i, n)
      }, e.prototype.recv = function(t, e, r, i) {
        this.request2("gs.actDrawDragon.recv", {
          batchId: t,
          idx: e
        }, r, i)
      }, e
    }(t.ActBaseCtrl);
    t.ActDrawDragonCtrl = e, s(e.prototype, "G.ActDrawDragonCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function r() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(r, e), r.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._ifaceName = "actAutumn", this._tmpType = 5101, this._cfgName = "c_actAutumn25"
      }, r.prototype.getMCfg = function() {
        return t.D.m_c_actAutumn25()
      }, r.prototype.getCfg = function(e) {
        return t.D.c_actAutumn25(e)
      }, r
    }(t.ActBaseDrawBoxCtrl);
    t.ActAutumnCtrl = e, s(e.prototype, "G.ActAutumnCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8, this._ifaceName = "actHalloween"
      }, e
    }(t.ActBaseDrawCtrl);
    t.ActHalloweenCtrl = e, s(e.prototype, "G.ActHalloweenCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8, this._ifaceName = "actGame2048"
      }, e.prototype.enter = function(t, e, r) {
        this.request2("gs.actGame2048.enter", {
          batchId: t
        }, e, r)
      }, e.prototype.move = function(t, e, r, i, n, o, a) {
        this.request2("gs.actGame2048.move", {
          batchId: t,
          map: e,
          model: r,
          dir: i
        }, n, a, o)
      }, e.prototype.useEliminate = function(t, e, r, i, n) {
        void 0 === r && (r = []), this.request2("gs.actGame2048.useEliminate", {
          batchId: t,
          map: e,
          cells: r
        }, i, n)
      }, e.prototype.useChange = function(t, e, r, i, n) {
        void 0 === r && (r = []), this.request2("gs.actGame2048.useChange", {
          batchId: t,
          map: e,
          cells: r
        }, i, n)
      }, e.prototype.restart = function(t, e, r, i) {
        this.request2("gs.actGame2048.restart", {
          batchId: t,
          map: e
        }, r, i)
      }, e.prototype.giftBuy = function(t, e, r, i, n) {
        this.request2("gs.actGame2048.giftBuy", {
          batchId: t,
          giftId: e,
          count: r
        }, i, n)
      }, e.prototype.openBox = function(t, e, r, i) {
        this.request2("gs.actGame2048.openBox", {
          batchId: t,
          num: e
        }, r, i)
      }, e
    }(t.ActBaseCtrl);
    t.ActGame2048Ctrl = e, s(e.prototype, "G.ActGame2048Ctrl"), t.GMgr.register(e);
    var r = function(t) {
      function r() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(r, t), r.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._mbClass = e, this.mbIdKeys = ["batchId"], this._onSyncDataOrder = 8
      }, r.prototype._onSyncData = function(t) {
        t.actGame2048Tot && this.updateTot(t.actGame2048Tot)
      }, r.prototype.updateTot = function(e) {
        t.prototype.updateTot.call(this, e)
      }, r
    }(t.BaseMgr);
    t.ActGame2048Mgr = r, s(r.prototype, "G.ActGame2048Mgr"), t.GMgr.register(r)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8, this._mbClass = r, this.mbIdKeys = ["batchId"]
      }, e.prototype._onSyncData = function(t) {
        var e = t.actDailyGiftTot;
        e && e.map && this.updateMbMap(e.map)
      }, e.prototype.refreshDailyGift = function(t, e, r) {
        this.request2("gs.act.refreshDailyGift", {
          batchId: t
        }, e, r)
      }, e
    }(t.BaseMgr);
    t.ActDailyGiftMgr = e, s(e.prototype, "G.ActDailyGiftMgr"), t.GMgr.register(e);
    var r = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this)
      }, e
    }(t.BaseCtrl);
    t.ActDailyGiftCtrl = r, s(r.prototype, "G.ActDailyGiftCtrl")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.enter = function(t, e, r) {
        this.request2("gs." + this._ifaceName + ".enter", {
          batchId: t
        }, e, r)
      }, e.prototype.recvTaskPrize = function(t, e, r) {
        this.request2("gs." + this._ifaceName + ".recvTaskPrize", {
          batchId: t
        }, e, r)
      }, e.prototype.recvGamePrize = function(t, e, r, i) {
        this.request2("gs." + this._ifaceName + ".recvGamePrize", {
          batchId: t,
          count: e
        }, r, i)
      }, e
    }(t.ActBaseCtrl);
    t.ActLittleGameCtrl = e, s(e.prototype, "G.ActLittleGameCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._ifaceName = "actFeastGame"
      }, e
    }(t.ActLittleGameCtrl);
    t.ActFeastGameCtrl = e, s(e.prototype, "G.ActFeastGameCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8, this._ifaceName = "actFeast"
      }, e
    }(t.ActBaseDrawCtrl);
    t.ActFeastCtrl = e, s(e.prototype, "G.ActFeastCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, e.prototype.getCurGiftId = function() {
        var t, e = this.gMgr.actMgr.getActiveActByTmpType(5507);
        return e ? ((null === (t = e.d) || void 0 === t ? void 0 : t.score) || 0) + 1 : 0
      }, e.prototype.giftBuy = function(t, e, r, i, n) {
        void 0 === r && (r = 1), this.request2("gs.actIPDmdGift.giftBuy", {
          batchId: t,
          giftId: e,
          count: r
        }, i, n)
      }, e
    }(t.ActBaseCtrl);
    t.ActIPDmdGiftCtrl = e, s(e.prototype, "G.ActIPDmdGiftCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function r() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(r, e), r.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._ifaceName = "actIPTreasure", this._tmpType = 5508, this._cfgName = "c_actTreasure"
      }, r.prototype.getMCfg = function() {
        return t.D.m_c_actTreasure()
      }, r.prototype.getCfg = function(e) {
        return t.D.c_actTreasure(e)
      }, r.prototype.getCurPoolWgt = function(t, e, r) {
        return 1 == t ? 1e4 : 1 == e.length ? Math.floor(1e4 / r.length) : void 0
      }, r
    }(t.ActBaseDrawBoxCtrl);
    t.ActIPTreasureCtrl = e, s(e.prototype, "G.ActIPTreasureCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function r() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(r, e), r.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._onSyncDataOrder = 8, this._ifaceName = "actIPFlowerGuard"
      }, r.prototype.openBox = function(t, e, r, i) {
        this.request2("gs.actIPFlowerGuard.openBox", {
          batchId: t,
          boxId: e
        }, r, i)
      }, r.prototype.getOrderExtItemId = function() {
        return t.D.m_c_actFlowerGuard().$costItem[0]
      }, r
    }(t.ActBaseDrawCtrl);
    t.ActIPFlowerGuardCtrl = e, s(e.prototype, "G.ActIPFlowerGuardCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function r() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(r, e), r.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._onSyncDataOrder = 8, this._ifaceName = "actIPFlowWater"
      }, r.prototype.calcOrderExtRwdCnt = function(e, r) {
        var i = this.gMgr.actMgr.getMb(e);
        if (!i || !i.d) return 0;
        var n = this.gMgr.actTmpMgr.getMb(i.d.tmpId);
        if (!n || !n.d) return 0;
        var o = this.getOrderExtItemId();
        return t.UT.calcOrderExtRwdCnt2(i.d, n.d, r, o)
      }, r.prototype.getOrderExtItemId = function() {
        return t.D.m_c_deck().$costItem[0]
      }, r
    }(t.ActBaseDrawCtrl);
    t.ActIPFlowWaterCtrl = e, s(e.prototype, "G.ActIPFlowWaterCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._onSyncDataOrder = 8, this._ifaceName = "actCardCollect"
      }, i.prototype._onSyncData = function(t) {
        if (t && t.actCardCollectTot && t.actCardCollectTot.showData) {
          var e = t.actCardCollectTot.showData;
          if (e) {
            var i = null;
            if (t.$usrTot && t.$usrTot.oi) {
              var n = t.$usrTot.oi;
              n && n.bi && (i = r.OBJ.merge({}, n.bi));
              var o = e.cardSetReach;
              if (o && i)
                for (var a in o) {
                  var s = o[a];
                  if (s && s.length > 0)
                    for (var c = 0, l = s; c < l.length; c++) {
                      var u = l[c],
                        d = u[0];
                      i && i[d] && (i[d] = i[d] - u[1], i[d] <= 0 && delete i[d])
                    }
                }
            }
            r.emitter.emit("ActIPcardCollectOpen", {
              cardCollectData: r.OBJ.clone2(e),
              itemAddMap: i
            })
          }
        }
      }, i.prototype.getTaskItemList = function(e) {
        var i, n, o, a, s, c = this.gMgr.actMgr.getShowActByTmpType(e);
        if (!c) return [];
        for (var l = this.gMgr.actTmpMgr.getMb(c.d.tmpId), u = c.taskRcdMgr.getMb(0), d = (null === (n = null === (i = l.d.tasks) || void 0 === i ? void 0 : i[0]) || void 0 === n ? void 0 : n.items) || [], p = (null === (o = null == u ? void 0 : u.d) || void 0 === o ? void 0 : o.progress) || {}, g = (null === (a = null == u ? void 0 : u.d) || void 0 === a ? void 0 : a.recvMap) || {}, f = {}, h = 0, m = d; h < m.length; h++) {
          var y = m[h],
            _ = y[0],
            v = y[1],
            I = y[2],
            S = y[3],
            T = y[4],
            M = y[6],
            D = t.D.c_task_type(v);
          if (D) {
            var C = p[_] || 0;
            g[_] && (C = I), C = Math.min(C, I);
            var b = {};
            b.taskId = _, b.type = v, b.prame = S, b.name = D.name, b.desc = D.desc, b.items = r.STR.toNumsList(T), b.finish = C, b.value = I, b.progress = Math.min(C, I) + "/" + I;
            var R = 2;
            g[_] ? R = 3 : C >= I && (R = 1), b.status = R, b.jumpTo = (null === (s = D.jumpTo) || void 0 === s ? void 0 : s.toString()) || "", b.activity = M, f[v + "_" + S] && 3 != f[v + "_" + S].status ? 1 != f[v + "_" + S].status && 1 == b.status && (f[v + "_" + S] = b) : f[v + "_" + S] = b
          }
        }
        return Object.keys(f).map((function(t) {
          return f[t]
        }))
      }, i.prototype.getBoxItemListByCtrl = function(e) {
        var r = e.d,
          i = ((r.ext || {}).cardCollectData || {}).boxesRcd || {
            score: 0,
            boxes: []
          },
          n = r.tmpId,
          o = e.gMgr.actTmpMgr.getMb(n),
          a = o && o.d && o.d.boxes;
        return t.ACT.BOXES.getReachItemList({
          score: i.score,
          boxes: i.boxes,
          rwdList: a
        })
      }, i.prototype.getCardSetReach = function(t) {
        var e, r = t.d.ext;
        if (!r) return {};
        var i = r.cardCollectData;
        if (!i) return {};
        var n = i.roundId || 1;
        return (null === (e = i.cardSetRcd) || void 0 === e ? void 0 : e[n]) || {}
      }, i.prototype.getAlbumRcd = function(t) {
        var e = t.d.ext;
        if (!e) return {};
        var r = e.cardCollectData;
        return r && r.albumRcd || {}
      }, i.prototype.getCardIsUp = function(t) {
        var e = t.d.ext && t.d.ext.cardCollectData ? t.d.ext.cardCollectData : {},
          i = e.roundId || 1,
          n = 0,
          o = 0,
          a = t.d.bag || {},
          s = 0;
        return r.D.each("c_deckBook", (function(t) {
          for (var e = 0, r = t.unitId; e < r.length; e++) {
            var i = r[e];
            n++, a[i] && o++
          }
        })), 0 != n && o >= n && (s = e.albumRcd && e.albumRcd[i] ? 4 : 3), s
      }, i.prototype.getCardBagCount = function() {
        var t = this.gMgr.actMgr.getShowActByTmpType(5501);
        if (!t) return 0;
        var e = t.d.bag || {},
          i = 0;
        return r.D.each("c_deckDraw", (function(t) {
          i += e[t.id] || 0
        })), i
      }, i.prototype.getFullCardSetNum = function() {
        var e, r, i = this.gMgr.actMgr.getShowActByTmpType(5501);
        if (!i) return 0;
        var n = (null === (r = null === (e = i.d.ext) || void 0 === e ? void 0 : e.cardCollectData) || void 0 === r ? void 0 : r.cardSetRcd) || {};
        return t.UT.calCardSetFullNum(n)
      }, i.prototype.refreshTaskData = function(t, e, r) {
        this.request2("gs.actCardCollect.refreshTaskData", {
          batchId: t
        }, e, r)
      }, i.prototype.openCardPack = function(t, e, r, i) {
        this.request2("gs.actCardCollect.openCardPack", {
          cardPackId: t,
          num: e
        }, r, i)
      }, i.prototype.recvCardAlbumReward = function(t, e, r) {
        this.request2("gs.actCardCollect.recvCardAlbumReward", {
          batchId: t
        }, e, r)
      }, i.prototype.nextRound = function(t, e, r) {
        this.request2("gs.actCardCollect.nextRound", {
          batchId: t
        }, e, r)
      }, i.prototype.deckShopExchange = function(t, e, r, i) {
        this.request2("gs.actCardCollect.deckShopExchange", {
          batchId: t,
          costStar: e
        }, r, i)
      }, i.prototype.recvTaskReward = function(t, e, r, i, n) {
        this.request2("gs.actCardCollect.recvTaskReward", {
          batchId: t,
          taskIdx: e,
          taskId: r
        }, i, n)
      }, i.prototype.recvBoxReward = function(t, e, r, i) {
        this.request2("gs.actCardCollect.recvBoxReward", {
          batchId: t,
          boxId: e
        }, r, i)
      }, i.prototype.recvCollectReward = function(t, e, r, i) {
        this.request2("gs.actCardCollect.recvCollectReward", {
          batchId: t,
          idx: e
        }, r, i)
      }, i.prototype.useSelectedCard = function(t, e, r) {
        this.request2("gs.actCardCollect.useSelectedCard", {
          cardId: t
        }, e, r)
      }, i.prototype.checkLuckyCardSend = function(t, e, r) {
        this.request2("gs.actCardCollect.checkLuckyCardSend", {
          batchId: t
        }, e, r)
      }, i
    }(t.ActBaseCtrl);
    t.ActCardCollectCtrl = e, s(e.prototype, "G.ActCardCollectCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.getGiftIsSellOut = function(t) {
        var e = t.giftRcdList(),
          r = this.gMgr.actTmpMgr.getMb(t.d.tmpId).d.gift[0] || {},
          i = 0,
          n = r.limit;
        return e[r.id] && (i = e[r.id][0]), !(i < n)
      }, e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8, this._ifaceName = "actIPCardPreferred"
      }, e.prototype.getCardPreferredList = function() {
        var t, e, r = this.gMgr.actMgr.getActiveActByTmpType(5506);
        return r && (null === (e = null === (t = r.d) || void 0 === t ? void 0 : t.ext) || void 0 === e ? void 0 : e.cardPreferredList) || []
      }, e
    }(t.ActBaseCtrl);
    t.ActIPCardPreferredCtrl = e, s(e.prototype, "G.ActIPCardPreferredCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function r() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(r, e), r.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._onSyncDataOrder = 8, this._ifaceName = "actIPFlowerFall"
      }, r.prototype.getOrderExtItemId = function() {
        return t.D.m_c_actFlowerFall().$costItem[0]
      }, r
    }(t.ActBaseDrawCtrl);
    t.ActIPFlowerFallCtrl = e, s(e.prototype, "G.ActIPFlowerFallCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8, this._ifaceName = "actIPDmdDraw"
      }, e
    }(t.ActBaseFashionDrawCtrl);
    t.ActIPDmdDrawCtrl = e, s(e.prototype, "G.ActIPDmdDrawCtrl"), t.GMgr.register(e);
    var r = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this)
      }, e
    }(t.BaseMgr);
    t.actIPDmdDrawMgr = r, s(r.prototype, "G.actIPDmdDrawMgr")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function n() {
        var t = this;
        return (t = e.apply(this, arguments) || this)._lvlGiftList = [], t
      }
      return c(n, e), n.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, n.prototype._onSyncData = function(t) {
        var e = t.lvlGift;
        e && (this.setData(e), this._initLvlGiftList())
      }, n.prototype._initLvlGiftList = function() {
        var e = [],
          n = this.d.activeMap || {},
          o = this.d.giftRcd || {},
          a = r.DATE.getTime(r.DATE.date());
        for (var s in n)
          if (!o[s]) {
            var c = r.DATE.getTime(r.DATE.date(n[s]));
            if (!(a > c)) {
              var l = t.D.c_lvlGift(s);
              if (l) {
                for (var u = "", d = 0, p = l.items; d < p.length; d++) {
                  var g = p[d];
                  "" !== u && (u += ";"), u += g[0] + "," + g[1]
                }
                var f = {
                  id: Number(s),
                  name: "",
                  discountPrice: l.rchg,
                  discount: l.discount,
                  limit: 1,
                  payType: i.ActGiftPayType.rchg,
                  limitType: 2,
                  ext: [a, c],
                  showParam: {
                    lvl: 1,
                    res: l.img,
                    bg: l.bg
                  },
                  items: u
                };
                e.push(f)
              }
            }
          } this._lvlGiftList = e, r.emitter.emit("LvlGiftChg")
      }, n.prototype.getLvlGiftList = function() {
        return this._lvlGiftList
      }, n
    }(t.BaseCtrl);
    t.LvlGiftCtrl = e, s(e.prototype, "G.LvlGiftCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8, this.mbIdKeys = ["msId"]
      }, e.prototype._onSyncData = function(t) {
        var e = t.timeItemTot;
        e && e.timeItemMap && (this.updateMbMap(e.timeItemMap), e.isNew && this.emit("TimeItemNew", e.timeItemMap))
      }, e.prototype.getItemMap = function() {
        var t = {};
        for (var e in this.mbMap) {
          var i = this.mbMap[e];
          i && i.expireTime && r.DATE.isBefore(r.DATE.date(), i.expireTime) && (t[i.msId] = r.OBJ.clone2(i))
        }
        return t
      }, e.prototype.getListByItemId = function(t) {
        var e = [];
        for (var i in this.mbMap) {
          var n = this.mbMap[i];
          n && n.iid == t && n.expireTime && r.DATE.isBefore(r.DATE.date(), n.expireTime) && e.push(r.OBJ.clone2(n))
        }
        return e
      }, e
    }(t.BaseMgr);
    t.TimeItemMgr = e, s(e.prototype, "G.TimeItemMgr"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this.keys = ["uid0", "uid1"]
      }, e
    }(t.MutiKeyMgr);
    t.BestieRelationMgr = e, s(e.prototype, "G.BestieRelationMgr");
    var i = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this.keys = ["applyUid", "targetUid", "type"]
      }, e
    }(t.MutiKeyMgr);
    t.BestieApplyMgr = i, s(i.prototype, "G.BestieApplyMgr");
    var n = function(t) {
      function n() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(n, t), n.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8, this._bestieRelationMgr = new e, this._bestieApplyMgr = new i
      }, n.prototype._onEnterGame = function(t) {
        var e = this;
        e.onEmitter(e.gMgr.notifyCtrl, "syncClient", (function(t) {
          var i = t.data,
            n = i && i.$redTot && i.$redTot.map;
          n && (n.bestie_listUpd && e.enter((function() {
            r.emitter.emit("BestieListUpd")
          })), n.bestie_newApply && e.enter((function() {
            r.emitter.emit("BestieApplyChg")
          })), n.bestie_applyReject, n.bestie_applyUpd && e.enter((function() {
            r.emitter.emit("BestieApplyChg")
          })))
        }))
      }, n.prototype._onSyncData = function(t) {
        var e = this,
          i = t.bestieTot;
        if (i && (i.bestie && e.setData(i.bestie), i.bestieList && e._bestieRelationMgr.update(i.bestieList), i.applyList && e._bestieApplyMgr.update(i.applyList), i.delBestieUids)) {
          for (var n = 0, o = i.delBestieUids.length; n < o; ++n) {
            var a = i.delBestieUids[n];
            e._delBestie(a)
          }
          r.emitter.emit("BestieApplyChg")
        }
      }, n.prototype.getSlotCnt = function() {
        var t = 0,
          e = this.gMgr.usrCtrl.d.lvl;
        return r.D.each("c_bestie", (function(r) {
          r.unlockLvl <= e && t++
        })), Math.max(this.slotCnt, t)
      }, Object.defineProperty(n.prototype, "slotCnt", {
        get: function() {
          return this.d.slotCnt || 1
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(n.prototype, "bestieList", {
        get: function() {
          return this._bestieRelationMgr.d.l || []
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(n.prototype, "bestieApplyList", {
        get: function() {
          return this._bestieApplyMgr.d.l || []
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(n.prototype, "receivedApplies", {
        get: function() {
          for (var t = this.gMgr.usrCtrl.d.id, e = this._bestieApplyMgr.d.l || [], r = [], i = 0, n = e.length; i < n; ++i) {
            var o = e[i];
            o.targetUid === t && 1 === o.type && r.push(o)
          }
          return r
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(n.prototype, "receivedDissolveApplies", {
        get: function() {
          for (var t = this.gMgr.usrCtrl.d.id, e = this._bestieApplyMgr.d.l || [], r = [], i = 0, n = e.length; i < n; ++i) {
            var o = e[i];
            o.targetUid === t && 2 === o.type && r.push(o)
          }
          return r
        },
        enumerable: !1,
        configurable: !0
      }), n.prototype.getApplied = function(t, e) {
        for (var r = this.gMgr.usrCtrl.d.id, i = this._bestieApplyMgr.d.l || [], n = 0, o = i.length; n < o; ++n) {
          var a = i[n];
          if (a.applyUid === r && a.targetUid === t && a.type === e) return a
        }
        return null
      }, n.prototype.hasApplied = function(t, e) {
        return null !== this.getApplied(t, e)
      }, n.prototype.getBestieRelation = function(t, e) {
        for (var r = Math.min(t, e), i = Math.max(t, e), n = this.bestieList, o = 0, a = n.length; o < a; ++o) {
          var s = n[o];
          if (s.uid0 === r && s.uid1 === i) return s
        }
        return null
      }, n.prototype.isBestie = function(t) {
        var e = this.gMgr.usrCtrl.d.id;
        return null !== this.getBestieRelation(e, t)
      }, n.prototype.enter = function(t, e) {
        this._bestieRelationMgr.clearData(), this._bestieApplyMgr.clearData(), this.request2("gs.bestie.enter", {}, t, e)
      }, n.prototype.apply = function(t, e, r) {
        this.request2("gs.bestie.apply", {
          targetUid: t
        }, e, r)
      }, n.prototype.checkApply = function(t, e, r) {
        this.request2("gs.bestie.checkApply", {
          targetUid: t
        }, e, r)
      }, n.prototype.handleApply = function(t, e, r, i) {
        var n = this;
        n.request2("gs.bestie.handleApply", {
          applyUid: t,
          accept: e
        }, (function(o) {
          var a = o && o.$ext && o.$ext.iv;
          e && !a || (n._bestieApplyMgr.del({
            applyUid: t,
            targetUid: n.gMgr.usrCtrl.d.id,
            type: 1
          }), a && n._bestieApplyMgr.del({
            applyUid: n.gMgr.usrCtrl.d.id,
            targetUid: t,
            type: 1
          })), r && r.call(i, o)
        }), i)
      }, n.prototype.dissolve = function(t, e, r) {
        this.request2("gs.bestie.dissolve", {
          bestieUid: t
        }, e, r)
      }, n.prototype.immediateDissolve = function(t, e, r) {
        this.request2("gs.bestie.immediateDissolve", {
          bestieUid: t
        }, e, r)
      }, n.prototype.cancelDissolve = function(t, e, r) {
        var i = this;
        i.request2("gs.bestie.cancelDissolve", {
          bestieUid: t
        }, (function(n) {
          i._bestieApplyMgr.del({
            applyUid: i.gMgr.usrCtrl.d.id,
            targetUid: t,
            type: 2
          }), e && e.call(r, n)
        }), r)
      }, n.prototype.unlockSlot = function(t, e) {
        this.request2("gs.bestie.unlockSlot", {}, t, e)
      }, n.prototype._delBestie = function(t) {
        var e = this.gMgr.usrCtrl.d.id,
          r = Math.min(e, t),
          i = Math.max(e, t);
        this._bestieRelationMgr.del({
          uid0: r,
          uid1: i
        }), this._bestieApplyMgr.del({
          applyUid: this.gMgr.usrCtrl.d.id,
          targetUid: t,
          type: 2
        }), this._bestieApplyMgr.del({
          applyUid: t,
          targetUid: this.gMgr.usrCtrl.d.id,
          type: 1
        })
      }, n
    }(t.BaseCtrl);
    t.BestieCtrl = n, s(n.prototype, "G.BestieCtrl"), t.GMgr.register(n)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, e.prototype.getToken = function(t, e, r, i) {
        var n = this.usrCtrl.d.id;
        this.request2("gw.tokenInfo.getToken", {
          uid: n,
          type: t,
          param: e
        }, r, i)
      }, e
    }(t.BaseCtrl);
    t.TokenInfoCtrl = e, s(e.prototype, "G.TokenInfoCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e
    }(t.BaseCtrl);
    t.StatisticsCtrl = e, s(e.prototype, "G.StatisticsCtrl")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function r() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(r, e), r.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._onSyncDataOrder = 8, this.mbIdKeys = ["dayId"], this._mbClass = t.StatisticsCtrl
      }, r.prototype._onSyncData = function(t) {
        var e = t.statisticsTot;
        e && this.updateMbMap(e.statisticsMap)
      }, r
    }(t.BaseMgr);
    t.StatisticsMgr = e, s(e.prototype, "G.StatisticsMgr"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, e.prototype._onSyncData = function(t) {
        t.rchgSum && this.setData(t.rchgSum)
      }, e.prototype.recv = function(t, e, r) {
        this.request2("gs.rchgSum.recv", {
          id: t
        }, e, r)
      }, e
    }(t.BaseCtrl);
    t.RchgSumCtrl = e, s(e.prototype, "G.RchgSumCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this.mbIdKeys = ["type"], this._mbClass = r
      }, e.prototype.enter = function(t, e, r) {
        this.request2("gs.signType.enter", t, e, r)
      }, e.prototype._onSyncData = function(t) {
        var e = t.signTypeTot;
        e && e.signTypeMap && this.updateMbMap(e.signTypeMap)
      }, e
    }(t.BaseMgr);
    t.SignTypeMgr = e, s(e.prototype, "G.SignTypeMgr"), t.GMgr.register(e);
    var r = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.sign = function(t, e, r) {
        t.type = this.d.type, this.request2("gs.signType.sign", t, e, r)
      }, e.prototype.recv = function(t, e, r) {
        t.type = this.d.type, this.request2("gs.signType.recv", t, e, r)
      }, e
    }(t.BaseCtrl);
    t.SignTypeCtrl = r, s(r.prototype, "G.SignTypeCtrl")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function r() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(r, e), r.prototype._onGMgrReady_b = function(r) {
        e.prototype._onGMgrReady_b.call(this, r);
        var i = this;
        t.NS.LoginMgr.registerAppendLoginArgs((function(t) {
          var e = i.gMgr.sdk.getInitData();
          e.area && (t.area = e.area), e.chnId && (t.chnId = e.chnId)
        }))
      }, r
    }(t.LoginMgr);
    t.LoginMgr_pro = e, s(e.prototype, "G.LoginMgr_pro"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, e.prototype._onSyncData = function(t) {
        var e = t.$usrTot;
        e && e.usrExtTot && e.usrExtTot.extra && this.setData(e.usrExtTot.extra)
      }, e.prototype.updateTtSubscribe = function(t, e, r) {
        this.request2("gs.usrExtra.updateTtSubscribe", {
          status: t
        }, e, r)
      }, e.prototype.recvTtFansRwd = function(t, e, r, i) {
        this.request2("gs.usrExtra.recvTtFansRwd", {
          termId: t,
          rewardId: e
        }, r, i)
      }, e.prototype.reportUsr = function(t, e, r) {
        this.request2("gs.usrExtra.reportUsr", t, e, r)
      }, e
    }(t.BaseCtrl);
    t.UsrExtraCtrl = e, s(e.prototype, "G.UsrExtraCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, i.prototype._onSyncData = function(t) {
        var e = t.gameClubTot;
        e && e.gameClubMap && this.updateMbMap(e.gameClubMap)
      }, i.prototype.getGameClubCtrl = function(t) {
        return this.mbMap[t]
      }, i.prototype.getTaskList = function(e, i) {
        var n = this.getGameClubCtrl(e),
          o = n ? r.OBJ.clone2(n.taskRcd || {}) : {},
          a = [],
          s = r.D.getMCfg("c_task_gameClub");
        if (2 == e) {
          var c = o[4] || {};
          (c.receive || []).length >= s.$signTaskNum && c.finishTime && t.UT.calIsRefresh(r.DATE.date(c.finishTime)) && (o[4] = {})
        }
        return r.D.each("c_task_gameClub", (function(t) {
          if (t.showTap == e && (!i || t.publisher == i)) {
            var r = {},
              n = t.type,
              s = o[n] || {},
              c = s.receive || [],
              l = s.finish || 0,
              u = t.targetCount,
              d = c.indexOf(t.id) > -1;
            r.taskId = t.id, r.type = n, r.items = t.rewards, r.finish = l, r.value = u;
            var p = l > u ? u : l;
            r.progress = p + "/" + u;
            var g = 3;
            d || (g = l >= u ? 1 : 2), r.status = g, a.push(r)
          }
        })), a
      }, i.prototype.enter = function(t, e, r) {
        this.request2("gs.gameClub.enter", t, e, r)
      }, i.prototype.enterClub = function(t, e, r) {
        this.request2("gs.gameClub.enterClub", t, e, r)
      }, i.prototype.recvTaskRwd = function(t, e, r) {
        this.request2("gs.gameClub.recvTaskRwd", {
          taskId: t
        }, e, r)
      }, i
    }(t.BaseMgr);
    t.GameClubMgr = e, s(e.prototype, "G.GameClubMgr"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, e.prototype._onSyncData = function(t) {
        var e = t.$ext;
        if (e) {
          var i = e.im || {},
            n = {};
          i.rchgCount && (n.rchgCount = i.rchgCount), i.flowerGiftRchgCount && (n.flowerGiftRchgCount = i.flowerGiftRchgCount), r.OBJ.isEmpty(n) || this.setData(n)
        }
      }, e
    }(t.BaseCtrl);
    t.SyncExtCtrl = e, s(e.prototype, "G.SyncExtCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this.mbIdKeys = ["tempId"], this._mbClass = i
      }, e.prototype._onEnterGame_a = function(e) {
        t.prototype._onEnterGame_a.call(this, e);
        for (var i = {}, n = 0, o = r.D.getMCfg("c_decorate").$initDecorate; n < o.length; n++) {
          var a = o[n];
          i[a] = {
            tempId: a,
            uid: this.gMgr.usrCtrl.d.id,
            isDefault: !0,
            status: 2,
            lvl: 1,
            isReduce: 0
          }
        }
        this.updateMbMap(i)
      }, e.prototype.getList = function(t) {
        for (var e = this.getMbs(), r = [], i = 0; i < e.length; i++) e[i].d.status == t && r.push(e[i].d);
        return r
      }, e.prototype.getListBytype = function(t) {
        for (var e, i = this.getMbs(), n = [], o = 0; o < i.length; o++)(e = r.D.get("c_decorate", i[o].d.tempId)) && e.type == t && n.push(i[o]);
        return n
      }, e.prototype.build = function(t, e, r) {
        this.request2("gs.decorate.build", t, e, r)
      }, e.prototype.buildSuccess = function(t, e, r) {
        this.request2("gs.decorate.buildSuccess", t, e, r)
      }, e.prototype.clearBuildCd = function(t, e, r) {
        this.request2("gs.decorate.clearBuildCd", t, e, r)
      }, e.prototype._onSyncData = function(t) {
        var e = t.decorateTot;
        e && (e.decorateMap && this.updateMbMap(e.decorateMap), e.decorateSuitMap && this.updateMbMap(e.decorateSuitMap))
      }, e
    }(t.BaseMgr);
    t.DecorateMgr = e, s(e.prototype, "G.DecorateMgr"), t.GMgr.register(e);
    var i = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this)
      }, e
    }(t.BaseCtrl);
    t.DecorateCtrl = i, s(i.prototype, "G.DecorateCtrl")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this.mbIdKeys = ["tempId"], this._mbClass = r
      }, e.prototype._onSyncData = function(t) {
        var e = t.decorateTot;
        e && e.decorateSuitMap && this.updateMbMap(e.decorateSuitMap)
      }, e
    }(t.BaseMgr);
    t.DecorateSuitMgr = e, s(e.prototype, "G.DecorateSuitMgr"), t.GMgr.register(e);
    var r = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this)
      }, e
    }(t.BaseCtrl);
    t.DecorateSuitCtrl = r, s(r.prototype, "G.DecorateSuitCtrl")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this)
      }, e.prototype.recv = function(t, e, r) {
        this.request2("gs.decorate.recv", t, e, r)
      }, e.prototype.updateReadLvlList = function(t, e, r) {
        this.request2("gs.decorate.updateReadLvlList", t, e, r)
      }, e.prototype._onSyncData = function(t) {
        var e = t.decorateTot;
        e && e.decorateUsr && this.setData(e.decorateUsr)
      }, e
    }(t.BaseCtrl);
    t.DecorateUsrCtrl = e, s(e.prototype, "G.DecorateUsrCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        var e = this;
        return (e = t.apply(this, arguments) || this)._inited = !1, e._defaultDecorateMap = {}, e._loadTypes = [i.DecorateType.fml, i.DecorateType.clothingStore, i.DecorateType.streetLamp, i.DecorateType.flowerElfLottery, i.DecorateType.floor, i.DecorateType.leftWall, i.DecorateType.rightWall, i.DecorateType.leftFence, i.DecorateType.rightFence, i.DecorateType.counter, i.DecorateType.workbench, i.DecorateType.carpet, i.DecorateType.shelf, i.DecorateType.flowerBetweenShelf, i.DecorateType.ornament, i.DecorateType.orderBoard], e
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this)
      }, e.prototype.getInitRes = function() {
        for (var t = this, e = t.d.decorateMap || {}, i = {}, n = t._defaultDecorateMap, o = [], a = [], s = 0, c = t._loadTypes; s < c.length; s++) {
          var l = c[s],
            u = Number(l),
            d = e[u] || {},
            p = n[u] || {};
          for (var g in i[u] = {}, p) {
            var f = Number(g),
              h = d[f];
            h || (h = p[f]), -1 === o.indexOf(h) && o.push(h)
          }
        }
        for (var m = 0, y = o; m < y.length; m++) {
          var _ = y[m],
            v = r.D.get("c_decorate", _);
          if (v.iconNum >= 1)
            for (var I = 1; I <= v.iconNum; I++) a.push("dy/decorate/" + _ + "_" + I + ".png");
          else a.push("dy/decorate/" + _ + ".png")
        }
        return a
      }, e.prototype._initDefaultDecorateMap = function() {
        for (var t, e, i = {}, n = 0, o = r.D.getMCfg("c_decorate").$initDecorate; n < o.length; n++) {
          var a = o[n];
          if (t = r.D.get("c_decorate", a), e = r.D.get("c_decorateType", t.type), i[t.type] = {}, e.place)
            for (var s = 0, c = e.place; s < c.length; s++) {
              var l = c[s];
              i[t.type][l] = a
            } else i[t.type][1] = a
        }
        this._defaultDecorateMap = i
      }, e.prototype.getDecorateId = function(t, e) {
        void 0 === e && (e = 1);
        var r = this,
          i = (r.d.decorateMap || {})[t];
        return i ? i[e] ? i[e] : i[1] : r._defaultDecorateMap[t] ? r._defaultDecorateMap[t][e] ? r._defaultDecorateMap[t][e] : r._defaultDecorateMap[t][1] : null
      }, e.prototype.getDefaultDecorateId = function(t, e) {
        void 0 === e && (e = 1);
        var r = this;
        return r._defaultDecorateMap[t] ? r._defaultDecorateMap[t][e] ? r._defaultDecorateMap[t][e] : r._defaultDecorateMap[t][1] : null
      }, e.prototype.equip = function(t, e, r) {
        this.request2("gs.decorate.equip", t, e, r)
      }, e.prototype._onSyncData = function(t) {
        var e = this,
          r = t.decorateTot;
        e._inited || (e._initDefaultDecorateMap(), e._inited = !0), r && r.decorateUsrWear && e.setData(r.decorateUsrWear)
      }, e
    }(t.BaseCtrl);
    t.DecorateUsrWearCtrl = e, s(e.prototype, "G.DecorateUsrWearCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 8
      }, e.prototype._onSyncData = function(t) {
        var e = t.buffTot;
        e && e.triggerbuffList && this.setData(e.triggerbuffList)
      }, e
    }(t.BaseCtrl);
    t.BuffCtrl = e, s(e.prototype, "G.BuffCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function() {
      function t(t) {
        t || (t = r.DATE.now()), this._seed = t
      }
      return t.prototype.setSeed = function(t) {
        this._seed = t
      }, t.prototype.getSeed = function() {
        return this._seed
      }, t.prototype.next = function() {
        var t = Math.pow(2, 32);
        return this._seed = (1664525 * this._seed + 1013904223) % t, this._seed
      }, t.prototype.random = function(t, e) {
        var r = Math.pow(2, 32),
          i = this._seed / r;
        return Math.floor(i * (e - t + 1)) + t
      }, t
    }();
    t.SeedRandom = e, s(e.prototype, "G.SeedRandom")
  }(n || (n = {})),
  function(t) {
    var e = function() {
      function t() {
        this._poolMap = {}
      }
      return t.prototype.register = function(t, e, i) {
        void 0 === e && (e = 10), void 0 === i && (i = null);
        var n = t.__className;
        this._poolMap[n] || (this._poolMap[n] = new r(t, e, i))
      }, t.prototype.get = function(t) {
        for (var e, r = [], i = 1; i < arguments.length; i++) r[i - 1] = arguments[i];
        var n = t.__className;
        return this._poolMap[n] || this.register(t), (e = this._poolMap[n]).get.apply(e, r)
      }, t.prototype.retrieve = function(t) {
        var e;
        t.constructor && t.constructor.prototype.__className && (e = t.constructor.prototype.__className), e && this._poolMap[e] && this._poolMap[e].retrieve(t) ? t.onRetrieve() : t.onDrop()
      }, t
    }();
    t.GPool = e, s(e.prototype, "G.GPool");
    var r = function() {
      function t(t, e, r) {
        void 0 === e && (e = 0), void 0 === r && (r = null), this.pool = [], this.maximum = 0, this.createFunc = null, this.maximum = e, this.createFunc = r, this.type = t
      }
      return t.prototype.get = function() {
        for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
        var r = this,
          i = r.pool.pop();
        return i || (r.createFunc ? i = r.createFunc.apply(r, t) : (t.unshift(void 0), i = new(this.type.bind.apply(this.type, t)))), i
      }, t.prototype.retrieve = function(t) {
        return !(this.maximum > 0 && this.pool.length >= this.maximum || this.pool.indexOf(t) >= 0 || (this.pool.push(t), 0))
      }, t
    }();
    s(r.prototype, "G.TypePool"), t.gPool = new e
  }(n || (n = {})),
  function(t) {
    ! function(t) {
      function e(t, e, r) {
        if (e > r) {
          var i = e;
          e = r, r = i
        }
        return t < e ? e : t > r ? r : t
      }
      t.EPSILON = 1e-6, t.HALF_PI = Math.PI / 2, t.getLineCircleIntersections = function(t, e, r) {
        var i = t.x,
          n = t.y,
          o = e,
          a = r.p1.x,
          s = r.p1.y,
          c = r.p2.x - a,
          l = r.p2.y - s,
          u = c * c + l * l,
          d = 2 * (c * (a - i) + l * (s - n)),
          p = d * d - 4 * u * ((a - i) * (a - i) + (s - n) * (s - n) - o * o);
        if (p < 0) return null;
        var g = Math.sqrt(p),
          f = (-d + g) / (2 * u),
          h = (-d - g) / (2 * u),
          m = [];
        return f >= 0 && f <= 1 && m.push({
          x: a + f * c,
          y: s + f * l
        }), h >= 0 && h <= 1 && m.push({
          x: a + h * c,
          y: s + h * l
        }), m
      }, t.clamp = e;
      var i = function(r) {
        function i(t, e) {
          var i = this;
          return i = r.call(this) || this, "object" == a(t) ? (i.x = t.x, i.y = t.y) : (i.x = t || 0, i.y = e || 0), i
        }
        return c(i, r), i.clone = function(t) {
          return new i(t.x, t.y)
        }, i.add = function(t, e, r) {
          return t.x = e.x + r.x, t.y = e.y + r.y, t
        }, i.subtract = function(t, e, r) {
          return t.x = e.x - r.x, t.y = e.y - r.y, t
        }, i.multiply = function(t, e, r) {
          return t.x = e.x * r.x, t.y = e.y * r.y, t
        }, i.divide = function(t, e, r) {
          return t.x = e.x / r.x, t.y = e.y / r.y, t
        }, i.ceil = function(t, e) {
          return t.x = Math.ceil(e.x), t.y = Math.ceil(e.y), t
        }, i.floor = function(t, e) {
          return t.x = Math.floor(e.x), t.y = Math.floor(e.y), t
        }, i.min = function(t, e, r) {
          return t.x = Math.min(e.x, r.x), t.y = Math.min(e.y, r.y), t
        }, i.max = function(t, e, r) {
          return t.x = Math.max(e.x, r.x), t.y = Math.max(e.y, r.y), t
        }, i.round = function(t, e) {
          return t.x = Math.round(e.x), t.y = Math.round(e.y), t
        }, i.multiplyScalar = function(t, e, r) {
          return t.x = e.x * r, t.y = e.y * r, t
        }, i.scaleAndAdd = function(t, e, r, i) {
          return t.x = e.x + r.x * i, t.y = e.y + r.y * i, t
        }, i.distance = function(t, e) {
          var r = e.x - t.x,
            i = e.y - t.y;
          return Math.sqrt(r * r + i * i)
        }, i.squaredDistance = function(t, e) {
          var r = e.x - t.x,
            i = e.y - t.y;
          return r * r + i * i
        }, i.len = function(t) {
          var e = t.x,
            r = t.y;
          return Math.sqrt(e * e + r * r)
        }, i.lengthSqr = function(t) {
          var e = t.x,
            r = t.y;
          return e * e + r * r
        }, i.negate = function(t, e) {
          return t.x = -e.x, t.y = -e.y, t
        }, i.inverse = function(t, e) {
          return t.x = 1 / e.x, t.y = 1 / e.y, t
        }, i.inverseSafe = function(e, r) {
          var i = r.x,
            n = r.y;
          return Math.abs(i) < t.EPSILON ? e.x = 0 : e.x = 1 / i, Math.abs(n) < t.EPSILON ? e.y = 0 : e.y = 1 / n, e
        }, i.normaliz = function(t, e) {
          var r = e.x,
            i = e.y,
            n = r * r + i * i;
          return n > 0 ? (n = 1 / Math.sqrt(n), t.x = r * n, t.y = i * n) : (t.x = 0, t.y = 0), t
        }, i.dot = function(t, e) {
          return t.x * e.x + t.y * e.y
        }, i.cross = function(t, e) {
          return t.x * e.y - e.x * t.y
        }, i.lerp = function(t, e, r, i) {
          var n = e.x,
            o = e.y;
          return t.x = n + i * (r.x - n), t.y = o + i * (r.y - o), t
        }, i.str = function(t) {
          return "Vec2(" + t.x + ", " + t.y + ")"
        }, i.strictEquals = function(t, e) {
          return t.x === e.x && t.y === e.y
        }, i.equals = function(e, r, i) {
          return void 0 === i && (i = t.EPSILON), Math.abs(e.x - r.x) <= i * Math.max(1, Math.abs(e.x), Math.abs(r.x)) && Math.abs(e.y - r.y) <= i * Math.max(1, Math.abs(e.y), Math.abs(r.y))
        }, i.angle = function(t, r) {
          var i = t.x * t.x + t.y * t.y,
            n = r.x * r.x + r.y * r.y;
          if (0 === i || 0 === n) return 0;
          var o = (t.x * r.x + t.y * r.y) / Math.sqrt(i * n);
          return o = e(o, -1, 1), Math.acos(o)
        }, i.prototype.clone = function() {
          return new i(this.x, this.y)
        }, i.prototype.set = function(t, e) {
          return "object" == a(t) ? (this.x = t.x, this.y = t.y) : (this.x = t || 0, this.y = e || 0), this
        }, i.prototype.equals = function(e, r) {
          return void 0 === r && (r = t.EPSILON), Math.abs(this.x - e.x) <= r * Math.max(1, Math.abs(this.x), Math.abs(e.x)) && Math.abs(this.y - e.y) <= r * Math.max(1, Math.abs(this.y), Math.abs(e.y))
        }, i.prototype.equals2f = function(e, r, i) {
          return void 0 === i && (i = t.EPSILON), Math.abs(this.x - e) <= i * Math.max(1, Math.abs(this.x), Math.abs(e)) && Math.abs(this.y - r) <= i * Math.max(1, Math.abs(this.y), Math.abs(r))
        }, i.prototype.strictEquals = function(t) {
          return t && this.x === t.x && this.y === t.y
        }, i.prototype.strictEquals2f = function(t, e) {
          return this.x === t && this.y === e
        }, i.prototype.toString = function() {
          return "(" + this.x.toFixed(2) + ", " + this.y.toFixed(2) + ")"
        }, i.prototype.lerp = function(t, e) {
          var r = this.x,
            i = this.y;
          return this.x = r + e * (t.x - r), this.y = i + e * (t.y - i), this
        }, i.prototype.clampf = function(t, r) {
          return this.x = e(this.x, t.x, r.x), this.y = e(this.y, t.y, r.y), this
        }, i.prototype.add = function(t) {
          return this.x += t.x, this.y += t.y, this
        }, i.prototype.add2f = function(t, e) {
          return this.x += t, this.y += e, this
        }, i.prototype.subtract = function(t) {
          return this.x -= t.x, this.y -= t.y, this
        }, i.prototype.subtract2f = function(t, e) {
          return this.x -= t, this.y -= e, this
        }, i.prototype.multiplyScalar = function(t) {
          return "object" == a(t) && console.warn("should use Vec2.multiply for vector * vector operation"), this.x *= t, this.y *= t, this
        }, i.prototype.multiply = function(t) {
          return "object" != a(t) && console.warn("should use Vec2.scale for vector * scalar operation"), this.x *= t.x, this.y *= t.y, this
        }, i.prototype.multiply2f = function(t, e) {
          return this.x *= t, this.y *= e, this
        }, i.prototype.divide = function(t) {
          return this.x /= t.x, this.y /= t.y, this
        }, i.prototype.divide2f = function(t, e) {
          return this.x /= t, this.y /= e, this
        }, i.prototype.negative = function() {
          return this.x = -this.x, this.y = -this.y, this
        }, i.prototype.dot = function(t) {
          return this.x * t.x + this.y * t.y
        }, i.prototype.cross = function(t) {
          return this.x * t.y - this.y * t.x
        }, i.prototype.length = function() {
          return Math.sqrt(this.x * this.x + this.y * this.y)
        }, i.prototype.lengthSqr = function() {
          return this.x * this.x + this.y * this.y
        }, i.prototype.normalize = function() {
          var t = this.x,
            e = this.y,
            r = t * t + e * e;
          return r > 0 && (r = 1 / Math.sqrt(r), this.x *= r, this.y *= r), this
        }, i.prototype.angle = function(t) {
          var r = this.lengthSqr(),
            i = t.lengthSqr();
          if (0 === r || 0 === i) return 0;
          var n = this.dot(t) / Math.sqrt(r * i);
          return n = e(n, -1, 1), Math.acos(n)
        }, i.prototype.signAngle = function(t) {
          var e = this.cross(t),
            r = this.dot(t);
          return Math.atan2(e, r)
        }, i.prototype.rotate = function(t) {
          var e = this.x,
            r = this.y,
            i = Math.sin(t),
            n = Math.cos(t);
          return this.x = n * e - i * r, this.y = i * e + n * r, this
        }, i.prototype.project = function(t) {
          var e = this.dot(t) / t.dot(t);
          return this.x = t.x * e, this.y = t.y * e, this
        }, i.prototype.onRetrieve = function() {
          this.set(0, 0)
        }, i.prototype.onDrop = function() {}, i
      }(r.Class);
      i.ZERO = Object.freeze(new i(0, 0)), i.ONE = Object.freeze(new i(1, 1)), i.NEG_ONE = Object.freeze(new i(-1, -1)), i.RIGHT = Object.freeze(new i(1, 0)), i.UP = Object.freeze(new i(0, 1)), i.DOWN = Object.freeze(new i(0, 1)), i.LEFT = Object.freeze(new i(0, 1)), t.Vec2 = i, s(i.prototype, "G.MATH_UTILS.Vec2");
      var n = function(t) {
        function e(e, r) {
          var i = this;
          return (i = t.call(this) || this).p1 = {
            x: 0,
            y: 0
          }, i.p2 = {
            x: 0,
            y: 0
          }, e && i.setP1(e.x, e.y), r && i.setP2(r.x, r.y), i
        }
        return c(e, t), e.prototype.setP1 = function(t, e) {
          this.p1.x = t, this.p1.y = e
        }, e.prototype.setP2 = function(t, e) {
          this.p2.x = t, this.p2.y = e
        }, e.prototype.onRetrieve = function() {
          this.setP1(0, 0), this.setP2(0, 0)
        }, e.prototype.pointDist = function(t) {
          var e = this.p1,
            r = this.p2,
            i = r.y - e.y,
            n = e.x - r.x,
            o = r.x * e.y - e.x * r.y,
            a = Math.abs(i * t.x + n * t.y + o) / Math.sqrt(i * i + n * n);
          return Math.floor(a)
        }, e.prototype.adjustLength = function(t, e, r) {
          var i = t.x,
            n = t.y,
            o = e.x - i,
            a = e.y - n,
            s = Math.sqrt(o * o + a * a);
          if (0 === s) throw new Error("线段长度为0，无法调整长度");
          var c = r / s,
            l = i + o * c,
            u = n + a * c;
          this.setP1(i, n), this.setP2(l, u)
        }, e.prototype.onDrop = function() {}, e.getIntersection = function(t, e) {
          var r = t.p1,
            i = t.p2,
            n = e.p1,
            o = e.p2,
            a = (r.x - n.x) * (i.y - n.y) - (r.y - n.y) * (i.x - n.x),
            s = (r.x - o.x) * (i.y - o.y) - (r.y - o.y) * (i.x - o.x);
          if (a * s >= 0) return !1;
          var c = (n.x - r.x) * (o.y - r.y) - (n.y - r.y) * (o.x - r.x);
          if (c * (c + a - s) >= 0) return !1;
          var l = c / (s - a),
            u = l * (i.x - r.x),
            d = l * (i.y - r.y);
          return {
            x: r.x + u,
            y: r.y + d
          }
        }, e
      }(r.Class);
      t.LineSegment = n, s(n.prototype, "G.MATH_UTILS.LineSegment")
    }(t.MATH_UTILS || (t.MATH_UTILS = {}))
  }(n || (n = {})), (n || (n = {})).Id2ExploreColor = {
    1: 2,
    2: 3,
    3: 6,
    4: 2,
    5: 3,
    6: 1,
    7: 2,
    8: 1,
    9: 2,
    10: 6,
    11: 3,
    12: 1,
    13: 4,
    14: 2,
    15: 2,
    16: 5,
    17: 2,
    18: 3,
    19: 4,
    20: 3,
    21: 2,
    22: 3,
    23: 8,
    24: 7,
    25: 3,
    26: 2,
    27: 3,
    28: 1,
    29: 3,
    30: 8
  },
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.isMatch = function(t) {
        return this.data.id == t.data.id && !this.data.propId && !t.data.propId
      }, e
    }(r.Emitter);
    t.BlockBase = e, s(e.prototype, "G.BlockBase")
  }(n || (n = {})),
  function(t) {
    var e = function() {
      function t(t) {
        this._mapMgr = t
      }
      return t.prototype.use = function(t, e, r) {}, t
    }();
    t.ElimPropPoxyBase = e, s(e.prototype, "G.ElimPropPoxyBase")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        var r = this;
        return (r = e.call(this) || this).mapW = 6, r.mapH = 7, r.hasHole = !1, r.score = 0, r.model = 1, r.combo = 0, r.modelMultiple = [1, 5, 10, 25, 100], r._map = [], r._elimProps = [], r._elimPropsCache = [], r._elimRecord = [], r._ready = !1, r._propsRegister = new t.ElimPropsRegister(r), r._initPropsRegister(), r
      }
      return c(i, e), Object.defineProperty(i.prototype, "mCfg", {
        get: function() {
          var t = this;
          return t._mCfg || (t._mCfg = r.D.getMCfg("c_actElim")), t._mCfg
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "map", {
        get: function() {
          return this._map
        },
        enumerable: !1,
        configurable: !0
      }), i.prototype.getSeed = function() {
        return this._seedRandom.getSeed()
      }, i.prototype.useProp = function(t, e, r, i) {
        return this._propsRegister.useProp(t, e, r, i)
      }, i.prototype.initMap = function(e) {
        var r = this,
          i = r.mapW,
          n = r.mapH;
        r._ready = !1, r._seedRandom = new t.SeedRandom(e);
        for (var o = 0; o < n; o++) {
          r._map[o] = [];
          for (var a = 0; a < i; a++) {
            r._map[o][a] = new t.BlockBase;
            var s = r._seedRandom.random(1, 4);
            r._seedRandom.next(), r._map[o][a].setData({
              idx: o * i + a % i,
              id: s
            })
          }
        }
        for (this.match(!1); this.hasHole;) this.fallBlock(), this.match(!1);
        r._ready = !0
      }, i.prototype.setMap = function(e, r) {
        var i = this,
          n = i.mapW,
          o = i.mapH;
        i._seedRandom = new t.SeedRandom(e);
        for (var a = 0; a < o; a++) {
          i._map[a] = [];
          for (var s = 0; s < n; s++) {
            i._map[a][s] = new t.BlockBase;
            var c = r[a][s];
            c.idx = a * n + s % n, i._map[a][s].setData(c)
          }
        }
        i._ready = !0
      }, i.prototype.getMapData = function() {
        for (var t = this, e = t.mapW, r = t.mapH, i = [], n = 0; n < r; n++) {
          i[n] = [];
          for (var o = 0; o < e; o++) {
            var a = t._map[n][o].data;
            i[n][o] = {
              id: a.id,
              propId: a.propId
            }
          }
        }
        return i
      }, i.prototype.swapBlock = function(t, e, r, i) {
        var n = this;
        n.combo = 0, n._elimRecord.length = 0, n.exchageBlock(t, e, r, i), console.log("swapBlock_当前种子:", n.getSeed());
        var o = n._checkMatch();
        return o.length ? (n._handleMatchs(o), n._handleProps(), !0) : (n.exchageBlock(t, e, r, i), !1)
      }, i.prototype.swapBlockAndMatch = function(t, e, r, i) {
        var n = this;
        for (n._elimRecord.length = 0, n.combo = 0, n.swapBlock(t, e, r, i); n.hasHole;) n.fallBlock(), n.match();
        return n._elimRecord
      }, i.prototype.removeProp = function(t, e) {
        this._map[e][t].d.propId && (console.log("removeProp_当前种子:", this.getSeed()), this._elimRecord.length = 0, this.combo = 1, this.removeBlock(t, e, 0), this._handleProps())
      }, i.prototype.removePropAndMatch = function(t, e) {
        var r = this;
        if (r._map[e][t].d.propId) {
          for (r._elimRecord.length = 0, r.combo = 1, r.removeBlock(t, e, 0), r._handleProps(); r.hasHole;) r.fallBlock(), r.match();
          return r._elimRecord
        }
      }, i.prototype.hasBlock = function(t, e) {
        return this._map[e] && this._map[e][t]
      }, i.prototype.setScore = function(t, e) {
        this.score = t, this.model = e
      }, i.prototype.removeBlock = function(t, e, r) {
        var i = this;
        if (i._map[e][t]) {
          i.hasHole = !0;
          var n = i._map[e][t].d,
            o = n.idx,
            a = n.id,
            s = n.propId,
            c = Math.max(0, i.combo - 1),
            l = i._elimRecord[c];
          l || (i._elimRecord[c] = l = {}), l[a] = l[a] ? l[a] + 1 : 1, i._map[e][t] = null;
          var u = i.mCfg;
          i.score += Math.floor(u.$baseScore * (1 + (i.combo - 1) * u.$comboAdd)) * i.modelMultiple[i.model - 1], s && i._elimPropsCache.push({
            idx: o,
            propId: s,
            x: t,
            y: e
          }), i._handleTarget(o, a), s || i._ready && i.emit("removeBlock", o, r)
        } else {
          var d = e * i.mapW + t % i.mapH;
          i._ready && i.emit("removeBlock", d, r)
        }
      }, i.prototype.exchageBlock = function(t, e, r, i) {
        var n = this._map[e][t];
        this._map[e][t] = this._map[i][r], this._map[e][t].setData({
          idx: e * this.mapW + t
        }), this._map[i][r] = n, this._map[i][r].setData({
          idx: i * this.mapW + r
        }), this._ready && this.emit("exchageBlock", this._map[e][t].d.idx, this.map[i][r].d.idx)
      }, i.prototype.match = function(t) {
        void 0 === t && (t = !0);
        var e = this,
          r = e._checkMatch();
        r.length ? (e._handleMatchs(r, t), e._handleProps()) : e._ready && e.emit("moveEnd")
      }, i.prototype._handleTarget = function(t, e) {}, i.prototype._handleColor = function(t) {}, i.prototype._handleProps = function() {
        for (var t = this; t._elimPropsCache.length;) {
          t._elimProps = t._elimPropsCache.concat([]), t._elimPropsCache.length = 0;
          for (var e = !0; t._elimProps.length;) {
            var r = t._elimProps.shift();
            t._ready && t.emit("removeProp", r.idx, r.propId, e), e = !1, t.useProp(r.propId, r.x, r.y)
          }
        }
      }, i.prototype._handleMatchs = function(t, e) {
        void 0 === e && (e = !0);
        for (var r = 0; r < t.length; r++) {
          var i = t[r];
          if (null != i.x)
            for (var n = i.yStart; n <= i.yEnd; n++) this.removeBlock(i.x, n, 0);
          else
            for (var o = i.xStart; o <= i.xEnd; o++) this.removeBlock(o, i.y, 0)
        }
      }, i.prototype._checkMatch = function() {
        for (var t = this, e = [], r = t.mapW, i = t.mapH, n = t._map, o = 0; o < i; o++)
          for (var a = 1, s = 0; s < r - 1; s++)
            if (n[o][s].isMatch(n[o][s + 1])) {
              if (++a >= 3) {
                var c = e.length && e[e.length - 1];
                c && c.y == o && c.id == n[o][s].d.id ? e[e.length - 1].xEnd = s + 1 : e.push({
                  y: o,
                  xStart: s - a + 2,
                  xEnd: s + 1,
                  id: n[o][s].d.id
                })
              }
            } else a = 1;
        for (var l = 0; l < r; l++) {
          var u = 1;
          for (s = 0; s < i - 1; s++)
            if (n[s][l].isMatch(n[s + 1][l])) {
              if (++u >= 3) {
                var d = e.length && e[e.length - 1];
                d && d.x == l && d.id == n[s][l].d.id ? e[e.length - 1].yEnd = s + 1 : e.push({
                  x: l,
                  yStart: s - u + 2,
                  yEnd: s + 1,
                  id: n[s][l].d.id
                })
              }
            } else u = 1
        }
        return e.length && t.combo++, e
      }, i.prototype.preMatch = function() {
        for (var t, e = this, r = e.mapW, i = e.mapH, n = e._map, o = [], a = [], s = !1, c = 0; c < i; c++)
          for (var l = 0; l < r - 1; l++)
            if (n[c][l].isMatch(n[c][l + 1])) {
              var u = l - 1,
                d = l - 2,
                p = c - 1,
                g = c + 1;
              if (o.length = 0, o.push({
                  x: l,
                  y: c
                }, {
                  x: l + 1,
                  y: c
                }), (t = e.hasBlock(d, c)) && t.isMatch(n[c][l]) && (o.push({
                  x: d,
                  y: c
                }), s = !0), (t = e.hasBlock(u, p)) && t.isMatch(n[c][l]) && (o.push({
                  x: u,
                  y: p
                }), s = !0), (t = e.hasBlock(u, g)) && t.isMatch(n[c][l]) && (o.push({
                  x: u,
                  y: g
                }), s = !0), s) {
                for (; e.hasBlock(--u, c) && n[c][u].isMatch(n[c][l]);) o.push({
                  x: u,
                  y: c
                });
                return o
              }
              var f = l + 2,
                h = l + 3;
              if ((t = e.hasBlock(h, c)) && t.isMatch(n[c][l]) && (o.push({
                  x: h,
                  y: c
                }), s = !0), (t = e.hasBlock(f, p)) && t.isMatch(n[c][l]) && (o.push({
                  x: f,
                  y: p
                }), s = !0), (t = e.hasBlock(f, g)) && t.isMatch(n[c][l]) && (o.push({
                  x: f,
                  y: g
                }), s = !0), s) {
                for (; e.hasBlock(++f, c) && n[c][f].isMatch(n[c][l]);) o.push({
                  x: f,
                  y: c
                });
                return o
              }
            } for (d = 0; d < r; d++)
          for (var m = 0; m < i - 1; m++)
            if (n[m][d].d.propId && a.push({
                x: d,
                y: m
              }), n[m][d].isMatch(n[m + 1][d])) {
              var y = m - 1,
                _ = m - 2;
              if (p = d - 1, g = d + 1, o.length = 0, o.push({
                  x: d,
                  y: m
                }, {
                  x: d,
                  y: m + 1
                }), (t = e.hasBlock(d, _)) && t.isMatch(n[m][d]) && (o.push({
                  x: d,
                  y: _
                }), s = !0), (t = e.hasBlock(p, y)) && t.isMatch(n[m][d]) && (o.push({
                  x: p,
                  y: y
                }), s = !0), (t = e.hasBlock(g, y)) && t.isMatch(n[m][d]) && (o.push({
                  x: g,
                  y: y
                }), s = !0), s) {
                for (; e.hasBlock(d, --y) && n[y][d].isMatch(n[m][d]);) o.push({
                  x: d,
                  y: y
                });
                return o
              }
              if (f = m + 2, h = m + 3, (t = e.hasBlock(d, h)) && t.isMatch(n[m][d]) && (o.push({
                  x: d,
                  y: h
                }), s = !0), (t = e.hasBlock(p, f)) && t.isMatch(n[m][d]) && (o.push({
                  x: p,
                  y: f
                }), s = !0), (t = e.hasBlock(g, f)) && t.isMatch(n[m][d]) && (o.push({
                  x: g,
                  y: f
                }), s = !0), s) {
                for (; e.hasBlock(d, ++f) && n[f][d].isMatch(n[m][d]);) o.push({
                  x: d,
                  y: f
                });
                return o
              }
            } return a.length ? [a[0]] : (console.log("没有可消除的块"), null)
      }, i.prototype.fallBlock = function() {
        for (var t = this, e = t.mapW, r = t.mapH, i = t._map, n = 0; n < e; n++)
          for (var o = 0, a = r - 1; a >= 0; a--) i[a][n] ? o > 0 && (i[a + o][n] = i[a][n], i[a + o][n].setData({
            idx: (a + o) * e + n
          }), i[a][n] = null, t._ready && t.emit("moveBlock", i[a + o][n].d.idx)) : o++;
        t._fullEmptys()
      }, i.prototype._fullEmptys = function() {
        for (var e = this, r = e.mapW, i = e.mapH, n = e._map, o = 0; o < r; o++)
          for (var a = -1, s = i - 1; s >= 0; s--)
            if (!n[s][o]) {
              var c = n[s][o] = new t.BlockBase,
                l = e._seedRandom.random(1, 4);
              e._seedRandom.next(), c.setData({
                idx: s * r + o,
                id: l
              }), e._ready && e.emit("addBlock", c), c.setData({
                animStartY: a--
              })
            } e.hasHole = !1
      }, i.prototype.addBlock = function(e, r, i, n) {
        var o = new t.BlockBase;
        o.setData({
          idx: r * this.mapW + e,
          id: i,
          propId: n
        }), this._map[r][e] = o, this._ready && this.emit("addPropBlock", o)
      }, i
    }(r.Emitter);
    e.EVT_MAP_UPDATE = "EVT_MAP_UPDATE", t.ElimMapMgr = e, s(e.prototype, "G.ElimMapMgr")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e(e) {
        var r = this;
        return (r = t.call(this) || this)._propProxyMap = {}, r._mapMgr = e, r
      }
      return c(e, t), e.prototype.registerPropProxy = function(t, e) {
        var r = new e(this._mapMgr);
        r.id = t, this._propProxyMap[t] = r
      }, e.prototype.useProp = function(t, e, r, i) {
        return this._propProxyMap[t].use(e, r, i)
      }, e
    }(r.Emitter);
    t.ElimPropsRegister = e, s(e.prototype, "G.ElimPropsRegister")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        var t = this;
        return (t = e.apply(this, arguments) || this).range = 3, t
      }
      return c(i, e), i.prototype.use = function(e, i) {
        for (var n = this._mapMgr, o = Math.floor(this.range / 2), a = -o; a <= o; a++)
          for (var s = -o; s <= o; s++) n.hasBlock(e + s, i + a) && n.removeBlock(e + s, i + a, 2);
        r.emitter.emit(t.ElimMapMgr.EVT_MAP_UPDATE)
      }, i
    }(t.ElimPropPoxyBase);
    t.ElimBombProxy = e, s(e.prototype, "G.ElimBombProxy");
    var i = function(t) {
      function e() {
        var e = this;
        return (e = t.apply(this, arguments) || this).range = 5, e
      }
      return c(e, t), e
    }(e);
    t.ElimBomb5Proxy = i, s(i.prototype, "G.ElimBomb5Proxy")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.use = function(e, i) {
        for (var n = this._mapMgr, o = n.mapH, a = 0; a < o; a++) n.hasBlock(e, a) && n.removeBlock(e, a, 1);
        r.emitter.emit(t.ElimMapMgr.EVT_MAP_UPDATE)
      }, i
    }(t.ElimPropPoxyBase);
    t.ElimColCleanProxy = e, s(e.prototype, "G.ElimColCleanProxy")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.use = function(e, i) {
        for (var n = this._mapMgr, o = n.mapW, a = 0; a < o; a++) n.hasBlock(a, i) && n.removeBlock(a, i, 1);
        r.emitter.emit(t.ElimMapMgr.EVT_MAP_UPDATE)
      }, i
    }(t.ElimPropPoxyBase);
    t.ElimRowCleanProxy = e, s(e.prototype, "G.ElimRowCleanProxy")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.use = function(e, i) {
        for (var n = this._mapMgr, o = n.mapW, a = n.mapH, s = 0; s < o; s++) n.hasBlock(s, i) && n.removeBlock(s, i, 1);
        for (var c = -1; c <= 1; c++)
          for (var l = 0; l < a; l++) n.hasBlock(e + c, l) && n.removeBlock(e + c, l, 1);
        r.emitter.emit(t.ElimMapMgr.EVT_MAP_UPDATE)
      }, i
    }(t.ElimPropPoxyBase);
    t.Elim1R3CProxy = e, s(e.prototype, "G.Elim1R3CProxy")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.use = function(e, i) {
        for (var n = this._mapMgr, o = n.mapW, a = n.mapH, s = -1; s <= 1; s++)
          for (var c = 0; c < o; c++) n.hasBlock(c, i + s) && n.removeBlock(c, i + s, 1);
        for (var l = 0; l < a; l++) n.hasBlock(e, l) && n.removeBlock(e, l, 1);
        r.emitter.emit(t.ElimMapMgr.EVT_MAP_UPDATE)
      }, i
    }(t.ElimPropPoxyBase);
    t.Elim3R1CProxy = e, s(e.prototype, "G.Elim3R1CProxy")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.use = function(e, i) {
        for (var n = this._mapMgr, o = n.mapW, a = n.mapH, s = -1; s <= 1; s++)
          for (var c = 0; c < o; c++) n.hasBlock(c, i + s) && n.removeBlock(c, i + s, 1);
        for (var l = -1; l <= 1; l++)
          for (var u = 0; u < a; u++) n.hasBlock(e + l, u) && n.removeBlock(e + l, u, 1);
        r.emitter.emit(t.ElimMapMgr.EVT_MAP_UPDATE)
      }, i
    }(t.ElimPropPoxyBase);
    t.Elim3R3CProxy = e, s(e.prototype, "G.Elim3R3CProxy")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.use = function(e, i) {
        for (var n = this._mapMgr, o = n.mapW, a = n.mapH, s = 0; s < o; s++) n.hasBlock(s, i) && n.removeBlock(s, i, 1);
        for (var c = 0; c < a; c++) n.hasBlock(e, c) && n.removeBlock(e, c, 1);
        r.emitter.emit(t.ElimMapMgr.EVT_MAP_UPDATE)
      }, i
    }(t.ElimPropPoxyBase);
    t.ElimXCleanProxy = e, s(e.prototype, "G.ElimXCleanProxy")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.use = function(e, i, n) {
        for (var o, a = this._mapMgr, s = a.mapW, c = a.mapH, l = s * c, u = 0; u < l;) {
          var d = Math.floor(Math.random() * s),
            p = Math.floor(Math.random() * c),
            g = a.map[p][d];
          if (u++, !g.d.propId) {
            g.setData({
              propId: 5 == n ? 3 : 1,
              id: n
            }), o = g;
            break
          }
        }
        return r.emitter.emit(t.ElimMapMgr.EVT_MAP_UPDATE), o
      }, i
    }(t.ElimPropPoxyBase);
    t.RwdProp = e, s(e.prototype, "G.RwdProp")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.use = function(e, i) {
        var n = this._mapMgr;
        n.removeBlock(e, i, 0), n.addBlock(e, i, 5, 3), r.emitter.emit(t.ElimMapMgr.EVT_MAP_UPDATE)
      }, i
    }(t.ElimPropPoxyBase);
    t.Chg2Rope = e, s(e.prototype, "G.Chg2Rope")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function r() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(r, e), r.prototype._initPropsRegister = function() {
        var e = this._propsRegister;
        e.registerPropProxy(1, t.ElimBombProxy), e.registerPropProxy(2, t.ElimBomb5Proxy), e.registerPropProxy(3, t.ElimXCleanProxy), e.registerPropProxy(4, t.Elim1R3CProxy), e.registerPropProxy(5, t.Elim3R1CProxy), e.registerPropProxy(6, t.Elim3R3CProxy), e.registerPropProxy(7, t.RwdProp), e.registerPropProxy(8, t.Chg2Rope)
      }, r.prototype.swapBlock = function(t, e, r, i) {
        var n = this;
        n.combo = 0;
        var o = n._map[e][t],
          a = n._map[i][r];
        n.exchageBlock(t, e, r, i);
        var s = n._checkMatch();
        if (!s.length && !o.d.propId && !a.d.propId) return n.exchageBlock(t, e, r, i), !1;
        if (s.length || !o.d.propId && !a.d.propId || n.combo++, o.d.propId && a.d.propId) {
          var c = n.mergeProp(o.d.propId, a.d.propId, t != r ? 1 : 0);
          this.emit("mergeProp", a.d.idx), a.d.propId = null, o.setData({
            propId: c
          }), n.removeBlock(r, i, 0)
        } else o.d.propId ? n.removeBlock(r, i, 0) : a.d.propId && n.removeBlock(t, e, 0);
        return n._handleMatchs(s, !0, r, i), n._handleProps(), !0
      }, r.prototype.mergeProp = function(t, e, r) {
        return 1 == t && 3 == e || 3 == t && 1 == e ? 1 == r ? 4 : 5 : 1 == t && 1 == e ? 2 : 3 == t && 3 == e ? 6 : void 0
      }, r.prototype._handleMatchs = function(t, r, i, n) {
        if (void 0 === r && (r = !0), e.prototype._handleMatchs.call(this, t), r) {
          for (var o = {}, a = 0; a < t.length; a++) {
            var s = t[a];
            if (!s.handled)
              for (var c = null != s.x ? s.yStart : s.xStart, l = null != s.x ? s.yEnd : s.xEnd, u = c; u <= l; u++) {
                var d = void 0,
                  p = void 0;
                if (null != s.x ? (d = s.x, p = u) : (d = u, p = s.y), o[h = d + "_" + p] && o[h].id == s.id && !t[o[h].idx].handled) {
                  s.handled = !0, t[o[h].idx].handled = !0, this.addBlock(d, p, 5, 3);
                  break
                }
                o[h] = {
                  id: s.id,
                  idx: a
                }
              }
          }
          for (var g = 0; g < t.length; g++) {
            var f = t[g];
            if (!f.handled) {
              l = void 0, u = void 0;
              var h = 0;
              null != f.x ? (h = f.yEnd - f.yStart + 1, l = f.x, u = n || f.yStart) : (h = f.xEnd - f.xStart + 1, l = i || f.xStart, u = f.y), h > 4 ? (i && n || (null != f.x ? u = Math.floor((f.yEnd - f.yStart) / 2) + f.yStart : l = Math.floor((f.xEnd - f.xStart) / 2) + f.xStart), this.addBlock(l, u, 5, 3)) : h > 3 && this.addBlock(l, u, 6, 1)
            }
          }
        }
      }, r
    }(t.ElimMapMgr);
    t.ActElimMapMgr = e, s(e.prototype, "G.ActElimMapMgr")
  }(n || (n = {})),
  function(t) {
    var e, i;
    e = t.GAME2048 || (t.GAME2048 = {}), i = function(i) {
      function n(t) {
        var e = this;
        return (e = i.call(this, t) || this)._mapList = [], e._cellOffsetList = [], e._panelWidth = 0, e._gap = 0, e._rowNum = 4, e._colNum = 4, e._initNum = 2, e._createList = null, e._maxCellType = 0, e._maxCellTypeLimit = 11, e._initMap(t), e
      }
      return c(n, i), Object.defineProperty(n.prototype, "cellSize", {
        get: function() {
          return (this._panelWidth - (this._gap * this._colNum + 1)) / this._rowNum
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(n.prototype, "isGameOver", {
        get: function() {
          return e.UT.checkIsGameOver(this.mapList, this._maxCellTypeLimit)
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(n.prototype, "isEmptyMap", {
        get: function() {
          var t = this.mapList;
          return e.UT.getEmptyRcList(t).length === this._rowNum * this._colNum
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(n.prototype, "mapList", {
        get: function() {
          return this._mapList
        },
        set: function(t) {
          this._mapList = t, this._updateMaxCellType()
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(n.prototype, "maxCellType", {
        get: function() {
          return this._maxCellType
        },
        set: function(t) {
          t > this._maxCellType && (this._maxCellType = t, r.emitter.emit("updateMaxCellType", t))
        },
        enumerable: !1,
        configurable: !0
      }), n.prototype.setMode = function(t) {
        this._modeType = t
      }, n.prototype.setCreateList = function(t) {
        this._createList = t
      }, n.prototype.setMapList = function(t) {
        this.mapList = t
      }, n.prototype.getSeed = function() {
        var t = null;
        return this._seedRandom && (t = this._seedRandom.getSeed()), t
      }, n.prototype._initMap = function(e) {
        this._cellOffsetList = r.OBJ.clone2(e.cellOffsetList), this._createList = r.OBJ.clone2(e.createList), this._modeType = e.modeType || 1, this._panelWidth = e.panelWidth, this._gap = e.gap, this._rowNum = e.rowNum, this._colNum = e.colNum, this._maxCellType = 1, this._maxCellTypeLimit = e.maxCellTypeLimit || 11, this._seed = e.seed, this._seed && (this._seedRandom = new t.SeedRandom(this._seed)), this.mapList = r.OBJ.clone2(e.mapList)
      }, n.prototype.rc2xy = function(t, r) {
        var i = this._cellOffsetList && this._cellOffsetList[t] && this._cellOffsetList[t][r];
        return e.UT.rc2xy(t, r, this._rowNum, this._colNum, this.cellSize, i)
      }, n.prototype.xy2rc = function(t) {
        return e.UT.xy2rc(t, this._rowNum, this._colNum, this.cellSize)
      }, n.prototype._updateMaxCellType = function() {
        for (var t = this.mapList, e = 0; e < t.length; e++)
          for (var r = t[e], i = 0; i < r.length; i++) {
            var n = r[i];
            n > 1 && (this.maxCellType = n)
          }
      }, n.prototype.move = function(r) {
        var i = this,
          n = e.UT.move({
            dir: r,
            mapList: i.mapList,
            createList: i._createList,
            seedRandom: i._seedRandom,
            rowNum: i._rowNum,
            colNum: i._colNum
          }),
          o = n.seed;
        return i.maxCellType = e.UT.getMaxCellType(n.mapList), o && (i._seed = o, i._seedRandom = new t.SeedRandom(o)), n
      }, n
    }(r.Emitter), e.Game2048Mgr = i, s(i.prototype, "G.GAME2048.Game2048Mgr")
  }(n || (n = {})),
  function(t) {
    var e, i;
    (i = (e = t.GAME2048 || (t.GAME2048 = {})).UT || (e.UT = {})).genMap = function(r) {
      for (var i = r.rowNum, n = r.colNum, o = r.initNum, a = void 0 === o ? 2 : o, s = r.createList, c = r.seedRandom, l = [], u = 0; u < i * n; u++) u < a ? l.push(e.UT.getCellInitVal(s, c)) : l.push(0);
      t.GAME2048.UT.shuffleArray(l, a, c);
      for (var d = [], p = 0; p < i; p++) d.push(l.slice(p * i, (p + 1) * n));
      return d
    }, i.shuffleArray = function(t, e, r) {
      if (!e) return t;
      for (var i = 0, n = e; i < n; i++)
        for (var o = t.length - 1; o >= 0; o--) {
          var a = void 0;
          r ? (a = r.random(0, 1), r.next()) : a = Math.random();
          var s = Math.min(t.length - 1, Math.floor(a * (o + 1))),
            c = t[s];
          t[s] = t[o], t[o] = c
        }
      return t
    }, i.getCanMoveDir = function(t) {
      for (var e = t.length, r = (t[0] || []).length, i = [], n = 0; n < t.length; ++n)
        for (var o = 0; o < t[n].length; ++o) {
          var a = t[n][o];
          if (a) {
            var s = n > 0 ? t[n - 1][o] : 0,
              c = n < e - 1 ? t[n + 1][o] : 0,
              l = o > 0 ? t[n][o - 1] : 0,
              u = o < r - 1 ? t[n][o + 1] : 0; - 1 === i.indexOf(1) && (0 !== s && a !== s || i.push(1)), -1 === i.indexOf(2) && (0 !== c && a !== c || i.push(2)), -1 === i.indexOf(3) && (0 !== l && a !== l || i.push(3)), -1 === i.indexOf(4) && (0 !== u && a !== u || i.push(4))
          }
        }
      var d = i.length;
      return d > 0 ? i[Math.floor(Math.random() * d)] : null
    }, i.getCellInitVal = function(e, r) {
      return t.UT.calIdByWeight(e, r)
    }, i.getEmptyRcList = function(t) {
      for (var e = [], r = 0; r < t.length; ++r)
        for (var i = 0; i < t[r].length; ++i) t[r][i] || e.push({
          row: r,
          col: i
        });
      return e
    }, i.getEmptyRc = function(t, i) {
      var n = e.UT.getEmptyRcList(t);
      if (0 === n.length) return null;
      var o = n.length - 1;
      if (i) {
        var a = n[i.random(0, o)];
        return i.next(), a
      }
      return n[r.NUM.rand(0, o)]
    }, i.move = function(t) {
      for (var i = t.dir, n = t.mapList, o = t.createList, a = t.seedRandom, s = t.rowNum, c = void 0 === s ? 4 : s, l = t.colNum, u = void 0 === l ? 4 : l, d = [], p = [], g = [], f = [], h = 1 === i, m = 3 === i, y = h ? 1 : -1, _ = m ? 1 : -1, v = m ? 0 : u - 1, I = h ? 0 : c - 1; h ? I < c : I >= 0; I += y)
        for (var S = v; m ? S < c : S >= 0; S += _)
          if (n[I][S]) {
            var T = {
                dir: i,
                oldRc: {
                  row: I,
                  col: S
                },
                mapList: n,
                rowNum: c,
                colNum: u,
                curtMergeCellList: d,
                mergeCellList: g
              },
              M = e.UT.getTRc(T);
            if (I !== M.row || S !== M.col) {
              var D = {
                row: I,
                col: S
              };
              p.push({
                oldRc: D,
                tRc: M
              })
            }
          } var C = null;
      if (p.length > 0 || e.UT.isEmptyMap(n)) {
        var b = {
          mapList: n,
          createList: o,
          seedRandom: a
        };
        C = e.UT.addCell(b), f.push(C.type)
      }
      return {
        curtMergeCellList: r.OBJ.clone2(d),
        needMoveCellList: r.OBJ.clone2(p),
        mergeCellList: g,
        appearCellList: f,
        newCell: C,
        mapList: n,
        seed: a ? a.getSeed() : null
      }
    }, i.getTRc = function(t) {
      var r = t.dir,
        i = t.oldRc,
        n = t.mapList,
        o = t.rowNum,
        a = t.colNum,
        s = t.curtMergeCellList,
        c = void 0 === s ? [] : s,
        l = t.mergeCellList,
        u = void 0 === l ? [] : l,
        d = t.maxCellTypeLimit,
        p = void 0 === d ? 11 : d,
        g = {
          row: i.row,
          col: i.col
        };
      if (e.UT.checkIsBoundary(r, i, o, a)) return i;
      switch (r) {
        case 1:
          g.row = i.row - 1;
          break;
        case 2:
          g.row = i.row + 1;
          break;
        case 3:
          g.col = i.col - 1;
          break;
        case 4:
          g.col = i.col + 1
      }
      var f = n[i.row][i.col],
        h = n[g.row][g.col];
      if (h > 0) {
        for (var m = !1, y = 0; y < c.length; y++) {
          var _ = c[y];
          if (_.row === g.row && _.col === g.col) {
            m = !0;
            break
          }
        }
        if (f < p && f === h && !m) {
          var v = f + 1;
          return n[g.row][g.col] = v, n[i.row][i.col] = 0, c.push({
            row: g.row,
            col: g.col
          }), u.push(v), g
        }
        return i
      }
      n[g.row][g.col] = f, n[i.row][i.col] = 0;
      var I = {
        dir: r,
        oldRc: g,
        mapList: n,
        rowNum: o,
        colNum: a,
        curtMergeCellList: c,
        mergeCellList: u,
        maxCellTypeLimit: p
      };
      return e.UT.getTRc(I)
    }, i.getMaxCellType = function(t) {
      for (var e = t.length, r = t[0] && t[0].length, i = 0, n = 0; n < e; n++)
        for (var o = t[n], a = 0; a < r; a++) {
          var s = o[a];
          s > i && (i = s)
        }
      return i
    }, i.isEmptyMap = function(t) {
      var r = e.UT.getEmptyRcList(t),
        i = t.length,
        n = t[0] && t[0].length;
      return r.length === i * n
    }, i.addCell = function(t) {
      var r = t.mapList,
        i = t.createList,
        n = t.seedRandom,
        o = e.UT.getEmptyRc(r, n),
        a = e.UT.getCellInitVal(i, n),
        s = o.row,
        c = o.col;
      return r[s][c] = a, {
        row: s,
        col: c,
        type: a
      }
    }, i.rc2xy = function(t, e, r, i, n, o) {
      var a = o || [0, 0];
      return {
        x: (e - (r - 1) / 2) * n + a[0],
        y: ((i - 1) / 2 - t) * n + a[1]
      }
    }, i.xy2rc = function(t, e, r, i) {
      var n = (r - 1) / 2;
      return {
        row: Math.min(Math.round(n - t.y / i), e - 1),
        col: Math.min(Math.round(t.x / i + n), e - 1)
      }
    }, i.checkIsBoundary = function(t, e, r, i) {
      var n = !1;
      switch (t) {
        case 1:
          0 === e.row && (n = !0);
          break;
        case 2:
          e.row === r - 1 && (n = !0);
          break;
        case 3:
          0 === e.col && (n = !0);
          break;
        case 4:
          e.col === i - 1 && (n = !0)
      }
      return n
    }, i.checkIsGameOver = function(t, r) {
      void 0 === r && (r = 11);
      var i = t.length,
        n = t[0] && t[0].length;
      if (0 !== e.UT.getEmptyRcList(t).length) return !1;
      for (var o = !1, a = 0; a < t.length; ++a)
        for (var s = 0; s < t[a].length; ++s) {
          var c = t[a][s];
          if (!(c <= 0 || c === r)) {
            var l = a > 0 ? t[a - 1][s] : 0,
              u = a < i - 1 ? t[a + 1][s] : 0,
              d = s > 0 ? t[a][s - 1] : 0,
              p = s < n - 1 ? t[a][s + 1] : 0;
            if (c === l || c === u || c === d || c === p) {
              o = !0;
              break
            }
          }
        }
      return !o
    }, i.usePropEliminate = function(t, e) {
      void 0 === e && (e = []);
      for (var r = 0; r < e.length; r++) {
        var i = e[r];
        t[i.row][i.col] = 0
      }
    }, i.usePropChange = function(t, e) {
      if (void 0 === e && (e = []), e.length < 2) console.warn("目标交换方块个数不足2个");
      else {
        var i = r.OBJ.clone2(e[0]),
          n = r.OBJ.clone2(e[1]),
          o = t[i.row][i.col],
          a = t[n.row][n.col];
        t[i.row][i.col] = a, t[n.row][n.col] = o
      }
    }, i.modeToCost = function(t) {
      return {
        1: 1,
        2: 4,
        3: 8,
        4: 16
      } [t] || 0
    }
  }(n || (n = {})),
  function(t) {
    var e;
    ! function(e) {
      e.getGame2048BaseCfg = function() {
        return {
          rowNum: 4,
          colNum: 4,
          initNum: 2,
          createList: r.D.getMCfg("c_zooGame2048").$create
        }
      }, e.genGame2048Map = function() {
        var e = t.ZOOGAME.UT.getGame2048BaseCfg(),
          r = {
            rowNum: e.rowNum,
            colNum: e.colNum,
            initNum: e.initNum,
            createList: e.createList
          };
        return t.GAME2048.UT.genMap(r)
      }
    }((e = t.ZOOGAME || (t.ZOOGAME = {})).UT || (e.UT = {}))
  }(n || (n = {})),
  function(t) {
    var e, i;
    e = t.PPL || (t.PPL = {}), i = function(r) {
      function i() {
        var t = this;
        return (t = r.apply(this, arguments) || this).removeRecord = [], t
      }
      return c(i, r), i.prototype.getMaxNoEmptyRowIdx = function() {
        for (var t = this.ballData, r = 0, i = 0; i < t.length; i++) {
          for (var n = !0, o = t[i], a = 0, s = e.BallUtils.colCnt; a < s; a++)
            if (o[a]) {
              n = !1;
              break
            } if (r = i, n) break
        }
        return r
      }, i.prototype.initData = function(t) {
        this.addRows(t)
      }, i.prototype.clear = function() {
        this.ballData = [], this.removeRecord = []
      }, i.prototype.dispose = function() {
        this.ballData = null
      }, i.prototype.limitRowCol = function(t) {
        return t.row = Math.min(t.row, this.ballData.length - 1), t.col = Math.max(Math.min(t.col, e.BallUtils.colCnt - 1), 0), t
      }, i.prototype.addRows = function(t) {
        var r = this.ballData;
        e.BallUtils.rowCnt += t.length, r.unshift.apply(r, t)
      }, i.prototype.getBall = function(t, r) {
        var i = this.ballData;
        return r == e.BallUtils.colCnt ? null : i[t] ? i[t][r] : null
      }, i.prototype.isEmptyBall = function(t, r) {
        return !(t < 0 || r < 0 || r >= e.BallUtils.colCnt || this.getBall(t, r))
      }, i.prototype.addBall = function(t, r, i) {
        var n = this.ballData;
        if (!n[r]) {
          n[r] = [];
          for (var o = 0; o < e.BallUtils.colCnt; o++) n[r].push(0)
        }
        n[r][i] = t
      }, i.prototype.rmBalls = function(t, e) {
        var r = [];
        for (var i in t) {
          var n = t[i];
          this.rmBall(n.row, n.col, e), -1 == r.indexOf(n.row) && r.push(n.row)
        }
        return r
      }, i.prototype.rmBall = function(t, r, i) {
        var n = this.ballData;
        if (r != e.BallUtils.colCnt && n[t]) {
          var o = n[t][r];
          n[t][r] = 0;
          var a = this.removeRecord.length - 1;
          this.removeRecord[a].push(o), this.emit("removeBlock", {
            xIdx: r,
            yIdx: t,
            shootBallId: i,
            removeIdx: a
          })
        }
      }, i.prototype.rmEmptyRows = function() {
        for (var t = this.ballData, r = [], i = 0; i < t.length; i++) {
          for (var n = !0, o = t[i], a = 0, s = e.BallUtils.colCnt; a < s; a++)
            if (o[a]) {
              n = !1;
              break
            } n && (t.splice(i, 1), r.push(i), i--)
        }
        r.length && r.sort((function(t, e) {
          return t < e ? 1 : -1
        }))
      }, i.prototype.calcAllRowEvenState = function() {
        for (var t = this.ballData, r = t[t.length - 1], i = r && r[e.BallUtils.colCnt], n = t.length; n < e.BallUtils.maxRow; n++) {
          t[n] = [];
          for (var o = 0; o < e.BallUtils.colCnt; o++) t[n].push(0);
          i = i ? 0 : 1, t[n][e.BallUtils.colCnt] = i
        }
      }, i.prototype.xy2rc = function(t, r) {
        r = 2 * e.BallUtils.halfPanelH - r;
        var i = Math.floor(r / (e.BallUtils.ballSize + e.BallUtils.rowSpacing)),
          n = this.ballData[i] && 0 == this.ballData[i][e.BallUtils.colCnt] ? -e.BallUtils.rowOffset : e.BallUtils.rowOffset;
        return t = t + e.BallUtils.rowWidth / 2 - n, {
          row: i,
          col: Math.floor(t / e.BallUtils.ballSize)
        }
      }, i.prototype.findFallBalls = function(t) {
        void 0 === t && (t = 0);
        for (var r = this, i = {}, n = r.ballData[t = Math.max(0, t)], o = n && n.length || 0, a = 0; a < o; a++) n[a] && r.findLinkBalls(t, a, i);
        for (var s = {}, c = 0; c < r.ballData.length; c++)
          for (var l = 0; l < e.BallUtils.colCnt; l++) {
            var u = r.getBall(c, l);
            if (u) {
              var d = c + "_" + l;
              i[d] || (s[d] = {
                id: u,
                row: c,
                col: l
              })
            }
          }
        return s
      }, i.prototype.findClearBalls = function(t, e) {
        var r = {};
        return this.findSameBalls(t, e, r), Object.keys(r).length < 3 && (r = {}), r
      }, i.prototype.findSameBalls = function(t, r, i) {
        var n = this.getBall(t, r);
        if (n) {
          var o, a, s = t + "_" + r;
          if (!i[s]) {
            i[s] = {
              id: n,
              row: t,
              col: r
            };
            var c = 0 == this.ballData[t][e.BallUtils.colCnt];
            return o = t, a = r - 1, this.getBall(o, a) == n && this.findSameBalls(o, a, i), o = t - 1, a = c ? r - 1 : r, this.getBall(o, a) == n && this.findSameBalls(o, a, i), o = t + 1, a = c ? r - 1 : r, this.getBall(o, a) == n && this.findSameBalls(o, a, i), o = t, a = r + 1, this.getBall(o, a) == n && this.findSameBalls(o, a, i), o = t - 1, a = c ? r : r + 1, this.getBall(o, a) == n && this.findSameBalls(o, a, i), o = t + 1, a = c ? r : r + 1, this.getBall(o, a) == n && this.findSameBalls(o, a, i), i
          }
        }
      }, i.prototype.findLinkBalls = function(t, r, i) {
        if (!(t >= this.ballData.length)) {
          var n = this.getBall(t, r);
          if (n) {
            var o, a, s = t + "_" + r;
            if (!i[s]) {
              i[s] = {
                id: n,
                row: t,
                col: r
              };
              var c = 0 == this.ballData[t][e.BallUtils.colCnt];
              return o = t, a = r - 1, this.getBall(o, a) && this.findLinkBalls(o, a, i), o = t - 1, a = c ? r - 1 : r, this.getBall(o, a) && this.findLinkBalls(o, a, i), o = t + 1, a = c ? r - 1 : r, this.getBall(o, a) && this.findLinkBalls(o, a, i), o = t, a = r + 1, this.getBall(o, a) && this.findLinkBalls(o, a, i), o = t - 1, a = c ? r : r + 1, this.getBall(o, a) && this.findLinkBalls(o, a, i), o = t + 1, a = c ? r : r + 1, this.getBall(o, a) && this.findLinkBalls(o, a, i), i
            }
          }
        }
      }, i.prototype.getAroundBalls = function(t, e) {
        for (var r = [], i = this.getAroundPoses(t, e), n = 0, o = i.length; n < o; n++) {
          var a = i[n],
            s = this.getBall(a.row, a.col);
          if (s) {
            var c = {};
            c.id = s, c.row = a.row, c.col = a.col, r.push(c)
          }
        }
        return r
      }, i.prototype.getAroundPoses = function(t, r) {
        var i = [],
          n = this.ballData[t] && 0 == this.ballData[t][e.BallUtils.colCnt],
          o = e.BallUtils.getLeftRowCol(t, r);
        return i.push(o), o = e.BallUtils.getLeftUpRowCol(t, r, n), i.push(o), o = e.BallUtils.getLeftDownRowCol(t, r, n), i.push(o), o = e.BallUtils.getRightRowCol(t, r), i.push(o), o = e.BallUtils.getRightUpRowCol(t, r, n), i.push(o), o = e.BallUtils.getRightDownRowCol(t, r, n), i.push(o), i
      }, i.prototype.getCorrectPosByHitBall = function(t, r, i, n) {
        for (var o, a = this, s = a.getAroundPoses(i, n), c = Number.MAX_VALUE, l = 0, u = s.length; l < u; l++) {
          var d = a.limitRowCol(s[l]);
          if (a.isEmptyBall(d.row, d.col)) {
            var p = 0 == this.ballData[d.row][e.BallUtils.colCnt],
              g = e.BallUtils.rc2xy(d.row, d.col, p),
              f = t - g.x,
              h = r - g.y,
              m = f * f + h * h;
            m < c && (c = m, o = d)
          }
        }
        return o
      }, i.prototype.findBallsByColor = function(t, e) {
        for (var r = this.getAroundBalls(t, e), i = {}, n = 0; n < r.length; n++) {
          var o = r[n];
          this.findSameBalls(o.row, o.col, i)
        }
        return i
      }, i.prototype.findBallsByZPath = function(t) {
        for (var e = {}, r = 0, i = t.length - 1; r < i; r++) {
          var n = this.findBallsByPath(t[r], t[r + 1]);
          for (var o in n) e[o] || (e[o] = n[o])
        }
        return e
      }, i.prototype.findBallsByPath = function(r, i) {
        var n = {},
          o = e.BallUtils.ballR,
          a = t.gPool.get(t.MATH_UTILS.LineSegment);
        a.setP1(r.x, r.y), a.setP2(i.x, i.y);
        for (var s = 0; s < this.ballData.length; s++)
          for (var c = 0; c < e.BallUtils.colCnt; c++) {
            var l = this.getBall(s, c);
            if (l) {
              var u = e.BallUtils.rc2xy(s, c, 0 == this.ballData[s][e.BallUtils.colCnt]);
              a.pointDist(u) > o || (n[s + "_" + c] = {
                id: l,
                row: s,
                col: c,
                x: u.x,
                y: u.y
              })
            }
          }
        return n
      }, i
    }(r.Emitter), e.BallLogic = i, s(i.prototype, "G.PPL.BallLogic")
  }(n || (n = {})),
  function(t) {
    ! function(t) {
      var e = function() {
        function t() {}
        return t.getInitData = function() {
          var e = r.D.getMCfg("c_zooGamePop"),
            i = r.D.length("c_zooGamePop"),
            n = Math.floor(i * Math.random());
          n = (n = 0 == n ? 1 : n) >= i ? i - 1 : n;
          for (var o = r.D.get("c_zooGamePop", n), a = [], s = 0; s < o.map.length; s++) {
            var c = o.map[s];
            a.push(c.concat([]))
          }
          for (var l = 0, u = 0; u < a.length; u++) a[u][t.colCnt] = l % 2, l++;
          return {
            cell: a,
            ballCache: a.splice(e.$initCopy),
            rowCnd: e.$initCopy
          }
        }, t.checkGameOver = function(e) {
          for (var r = 0, i = 0; i < e.length; i++) {
            for (var n = !0, o = e[i], a = 0, s = t.colCnt; a < s; a++)
              if (o[a]) {
                n = !1;
                break
              } if (r = i, n) break;
            r == e.length - 1 && r++
          }
          return r >= this.maxRow
        }, t.getRandomBallId = function(t) {
          return void 0 === t && (t = 4), r.NUM.rand(1, 5)
        }, t.rc2xy = function(t, e, r) {
          var i = r ? -this.rowOffset : this.rowOffset;
          return {
            x: e * this.ballSize + this.ballSize / 2 - this.rowWidth / 2 + i,
            y: 2 * this.halfPanelH - (t * this.ballSize + this.ballSize / 2 + t * this.rowSpacing)
          }
        }, t.getLeftRowCol = function(t, e) {
          return {
            row: t,
            col: e - 1
          }
        }, t.getLeftUpRowCol = function(t, e, r) {
          return {
            row: t - 1,
            col: r ? e - 1 : e
          }
        }, t.getLeftDownRowCol = function(t, e, r) {
          return {
            row: t + 1,
            col: r ? e - 1 : e
          }
        }, t.getRightRowCol = function(t, e) {
          return {
            row: t,
            col: e + 1
          }
        }, t.getRightUpRowCol = function(t, e, r) {
          return {
            row: t - 1,
            col: r ? e : e + 1
          }
        }, t.getRightDownRowCol = function(t, e, r) {
          return {
            row: t + 1,
            col: r ? e : e + 1
          }
        }, t.genMap = function(e, r) {
          void 0 === r && (r = 0);
          for (var i = {}, n = t.colCnt, o = e + r, a = e; a < o; a++) {
            var s = 1 & a ? 1 : 0,
              c = 1 & a ? n : n - 1;
            a % 3 == 2 && (1 & a ? (s = 0, c = 2) : (s = n - 2, c = n));
            for (var l = [], u = 0; u < n; u++) {
              var d = 0;
              u >= s && u < c && (d = t.getRandomBallId()), l[u] = d
            }
            i[a] = l
          }
          return i
        }, t.fmtPiece = function(e) {
          var r = {};
          for (var i in e) {
            var n = e[i],
              o = n.row;
            r[o] || (r[o] = t.fixEmpty());
            var a = r[o],
              s = n.col;
            a[s] && console.warn("fmtPiece err: 重复消除项", n.id, n.row, n.col), a[s] = n.id
          }
          var c = [];
          for (var l in r) c.push(l + ":" + r[l].join(""));
          return c.join(";")
        }, t.fixEmpty = function() {
          for (var e = t.colCnt, r = [], i = 0; i < e; i++) r.push(0);
          return r
        }, t.fmtMapData = function(t) {
          for (var e = {}, r = t.split(";"), i = 0; i < r.length; i++) {
            var n = r[i];
            if (n) {
              for (var o = n.split(":"), a = o[0], s = o[1], c = [], l = 0; l < s.length; l++) {
                var u = s.charAt(l);
                c[l] = +u
              }
              e[a] = c
            }
          }
          return e
        }, t
      }();
      e.ballSize = 62, e.ballR = e.ballSize >> 1, e.ballHitR = e.ballSize - 9 >> 1, e.colCnt = 9, e.rowWidth = (e.colCnt + .5) * e.ballSize, e.keepRowCnt = 6, e.aimLineLen = 400, e.halfPanelH = 455, e.maxRow = 15, e.rowSpacing = -8, e.rowOffset = 15, e.rowCnt = 0, t.BallUtils = e, s(e.prototype, "G.PPL.BallUtils")
    }(t.PPL || (t.PPL = {}))
  }(n || (n = {})),
  function(t) {
    ! function(t) {
      t.getWaterImg = function(t) {
        return "img_pkppl_pps" + t
      }
    }(t.PPL || (t.PPL = {}))
  }(n || (n = {})),
  function(t) {
    var e, i;
    e = t.PPL || (t.PPL = {}), i = function(i) {
      function n() {
        var t = this;
        return (t = i.apply(this, arguments) || this).ballLogic = new e.BallLogic, t.idx = 0, t.gameMode = 0, t
      }
      return c(n, i), n.prototype.ctor = function() {
        var r = e.BallUtils.rowWidth / 2,
          i = -r,
          n = r - e.BallUtils.ballHitR;
        this.hitBorderL = new t.MATH_UTILS.LineSegment({
          x: i,
          y: 0
        }, {
          x: i,
          y: 1280
        }), this.hitBorderR = new t.MATH_UTILS.LineSegment({
          x: n,
          y: 0
        }, {
          x: n,
          y: 1280
        })
      }, n.prototype.initGame = function(t) {
        var i = this,
          n = i.ballLogic;
        i.defCfg = r.D.getMCfg("c_zooGamePop"), i.gameOver = !1;
        var o = t.ballData.concat();
        if (0 == t.rowCnt)
          for (var a = 0; a < o.length; a++) o[a][e.BallUtils.colCnt] = e.BallUtils.rowCnt % 2, e.BallUtils.rowCnt++;
        t.ballCache && (i.ballCache = t.ballCache), n.clear(), n.initData(o), e.BallUtils.rowCnt = t.rowCnt, n.calcAllRowEvenState(), i.score = 0, i.setPreBall(t.pre), i._checkWarning()
      }, n.prototype.setPreBall = function(t) {
        var e = this;
        t ? (e.curBall = t[0], e.nxtBall = t[1]) : e.setBall()
      }, n.prototype.swapBall = function() {
        var t = this.curBall;
        this.curBall = this.nxtBall, this.nxtBall = t, this.emit("updateCurBall")
      }, n.prototype.chgCurBall = function(t) {
        var e = this,
          r = e.curBall;
        8 != r && 9 != r && (e.oriBall = r), e.curBall = t, e.emit("updateCurBall")
      }, n.prototype.setBall = function() {
        var t = this;
        if (t.oriBall) return t.curBall = t.oriBall, t.oriBall = null, void t.emit("updateCurBall");
        var r = t.defCfg.$colorId.length || 4;
        t.curBall = t.nxtBall || e.BallUtils.getRandomBallId(r), t.nxtBall = e.BallUtils.getRandomBallId(r), t.emit("updateCurBall")
      }, n.prototype.raycastTest = function(r, i, n, o) {
        for (var a, s = this, c = [{
            x: r.x,
            y: r.y
          }], l = s.hitBorderL, u = s.hitBorderR, d = e.BallUtils.rc2xy(0, 0, !1), p = t.gPool.get(t.MATH_UTILS.LineSegment), g = !(n < t.MATH_UTILS.HALF_PI);;) {
          var f = i.y - r.y,
            h = i.x - r.x;
          p.setP1(r.x, r.y), p.setP2(i.x, i.y);
          var m = g ? t.MATH_UTILS.LineSegment.getIntersection(p, l) : t.MATH_UTILS.LineSegment.getIntersection(p, u);
          if (!m) break;
          if (!(m.y <= d.y)) break;
          m.x >>= 0, m.y >>= 0, r.x = m.x, r.y = m.y, c.push(m);
          var y = {};
          i.x = y.x = m.x - h, i.y = y.y = m.y + f, g = !g
        }
        p.setP1(r.x, r.y), p.setP2(i.x, i.y);
        var _ = t.gPool.get(t.MATH_UTILS.LineSegment);
        _.setP1(l.p1.x, d.y), _.setP2(u.p1.x, d.y);
        var v = t.MATH_UTILS.LineSegment.getIntersection(p, _);
        v && v.x >= l.p1.x && v.x <= u.p1.x && (v.x >>= 0, v.y >>= 0, c.push(v), (a = s.ballLogic.xy2rc(v.x, v.y)).col = a.col < 0 ? 0 : a.col, a.col = a.col >= e.BallUtils.colCnt ? e.BallUtils.colCnt - 1 : a.col);
        var I = c;
        g = !(n < t.MATH_UTILS.HALF_PI);
        for (var S = 0, T = c.length - 1; S < T; S++) {
          var M = s.raycastBall(c[S], c[S + 1], g);
          if (M) {
            I = c.slice(0, S + 1);
            var D = new t.MATH_UTILS.Vec2(c[S + 1].x - c[S].x, c[S + 1].y - c[S].y);
            D.normalize(), M.hitPos.x -= 25 * D.x, M.hitPos.y -= 25 * D.y, I.push(M.hitPos), a = M.rowCol;
            break
          }
          g = !g
        }
        var C = {};
        return C.path = c, C.ballPath = I, C.rowCol = a, s.raycastResult = C, o && s.shootClear(s.curBall, C.rowCol.row, C.rowCol.col, 9 == s.curBall ? c : I), C
      }, n.prototype.raycastBall = function(r, i, n) {
        for (var o = this, a = o.ballLogic, s = a.ballData, c = t.gPool.get(t.MATH_UTILS.LineSegment), l = a.ballData.length - 1; l >= 0; l--)
          for (var u = !n, d = u ? 0 : e.BallUtils.colCnt - 1; u ? d < e.BallUtils.colCnt : d >= 0; u ? d++ : d--)
            if (s[l] && s[l][d]) {
              var p = e.BallUtils.rc2xy(l, d, 0 == s[l][e.BallUtils.colCnt]),
                g = e.BallUtils.ballR + 20;
              c.setP1(r.x, r.y), c.setP2(i.x, i.y);
              var f = void 0,
                h = t.MATH_UTILS.getLineCircleIntersections(p, g, c);
              if (h && h.length) {
                (f = 1 == h.length || h[0].y < h[1].y ? h[0] : h[1]).x >>= 0, f.y >>= 0;
                var m = o.hitBorderL,
                  y = o.hitBorderR;
                if (!(f.x < m.p1.x || f.x > y.p1.x)) {
                  var _ = o.ballLogic.xy2rc(f.x, f.y);
                  if (a.isEmptyBall(_.row, _.col) || (_ = a.getCorrectPosByHitBall(f.x, f.y, l, d)), _) {
                    var v = {};
                    return v.rowCol = _, v.hitPos = f, v
                  }
                }
              }
            } return null
      }, n.prototype.shootClear = function(t, r, i, n) {
        var o = this,
          a = o.ballLogic;
        o.clearResult = null, o.clearFall = null, o.newFall = null, a.removeRecord.length = 0, a.removeRecord.push([]), a.addBall(8, r, i);
        var s = null;
        switch (t) {
          case 8:
            (s = a.findBallsByColor(r, i))[r + "_" + i] = {
              id: t, row: r, col: i
            };
            break;
          case 9:
            var c = o.raycastResult.path;
            (s = o.ballLogic.findBallsByZPath(c))[r + "_" + i] = {
              id: t, row: r, col: i
            };
            break;
          default:
            a.addBall(t, r, i), s = a.findClearBalls(r, i)
        }
        o.emit("shootBlock", {
          id: t,
          xIdx: i,
          yIdx: r
        }, n, s), o.emit("addShootBlock", {
          id: t,
          xIdx: i,
          yIdx: r,
          evenNum: 0 == a.ballData[r][e.BallUtils.colCnt]
        }), o.clearAft(s, t), o._checkWarning(), o.checkGameOver(), o.setBall()
      }, n.prototype.clearAft = function(t, e) {
        var r = this;
        if (Object.keys(t).length <= 0) r.addNewBallData();
        else {
          r.clearResult = t;
          var i = r.ballLogic;
          i.rmBalls(t, e), r.ballLogic.removeRecord.push([]), r.emit("splitAnim");
          var n = i.findFallBalls(0);
          r.clearFall = n, i.rmBalls(n), i.rmEmptyRows(), r.addNewBallData(), i.calcAllRowEvenState()
        }
      }, n.prototype.addNewBallData = function() {
        var t = this,
          e = t.ballLogic,
          r = t._chkNewBall();
        r && (e.addRows(r), t.emit("addNewRow", r), t.fallAftAddBallData())
      }, n.prototype.fallAftAddBallData = function() {
        var t = this,
          e = t.ballLogic,
          r = e.findFallBalls(0);
        if (t.newFall = r, e.rmBalls(r).length) {
          e.rmEmptyRows();
          var i = t._chkNewBall();
          i && (e.addRows(i), t.emit("addNewRow", i)), e.calcAllRowEvenState()
        }
      }, n.prototype._chkNewBall = function() {
        var t = this;
        if (0 == t.gameMode) return t.idx++, t.idx % 2 == 0 ? (t.ballCache && 0 != t.ballCache.length || (t.ballCache = t._genBallCache()), [t.ballCache.pop()]) : null;
        var r = t.ballLogic,
          i = e.BallUtils.keepRowCnt,
          n = i - r.ballData.length;
        if (n > 0) {
          var o, a = i >> 1;
          return o = n <= a ? a : i, this._getNewBallData(o)
        }
        return null
      }, n.prototype._getNewBallData = function(t) {
        var e;
        return t > 0 && (e = this.getNewFromLeft(t)), e
      }, n.prototype._genBallCache = function() {
        var t = this.rndIdType();
        return this._genNewBallData(t)
      }, n.prototype._genNewBallData = function(t) {
        var i = this.rndNewId(),
          n = [],
          o = r.D.get("c_zooGamePop", i).map,
          a = this.ballLogic.ballData,
          s = a[0] && a[0][e.BallUtils.colCnt];
        s = (s + 1) % 2;
        for (var c = 0; c < o.length; c++) {
          for (var l = o[c], u = [], d = 0; d < l.length; d++) {
            var p = l[d],
              g = p >= 6 ? p : p > 0 ? t[p - 1] : 0;
            u.push(g)
          }
          u[e.BallUtils.colCnt] = s, s = (s + 1) % 2, n.unshift(u)
        }
        return n
      }, n.prototype.getNewFromLeft = function(t) {
        var e = this.rndIdType(),
          r = this.ballLogic.ballData,
          i = r[0] && 0 == r[0][0] || !1;
        return this.getNewPiece(e, i, t)
      }, n.prototype.getNewPiece = function(t, e, r, i) {
        var n;
        void 0 === i && (i = 6), n = e ? this._genRightSData(t) : this._genLeftSData(t);
        for (var o = i - r, a = 0; a < o; a++) n.shift();
        return n
      }, n.prototype._genLeftSData = function(t) {
        for (var i = this.rndNewId(), n = [], o = r.D.get("c_zooGamePop", i).map, a = 0; a < 6; a++) {
          for (var s = o[a], c = [], l = 0; l < s.length; l++) {
            var u = s[l],
              d = u >= 6 ? u : u > 0 ? t[u - 1] : 0;
            c.push(d)
          }
          c[e.BallUtils.colCnt] = a % 2, n.push(c)
        }
        return n
      }, n.prototype._genRightSData = function(t) {
        for (var i = this.rndNewId(), n = [], o = r.D.get("c_zooGamePop", i), a = o.map, s = 3; s < 6; s++) {
          for (var c = a[s], l = [], u = 0; u < c.length; u++) {
            var d = c[u],
              p = d >= 6 ? d : d > 0 ? t[d - 1] : 0;
            l.push(p)
          }
          l[e.BallUtils.colCnt] = s % 2, n.push(l)
        }
        i = this.rndNewId(), a = (o = r.D.get("c_zooGamePop", i)).map;
        for (var g = 0; g < 3; g++) {
          for (var f = a[g], h = (l = [], 0); h < f.length; h++) {
            var m = f[h],
              y = m >= 6 ? m : m > 0 ? t[m - 1] : 0;
            l.push(y)
          }
          l[e.BallUtils.colCnt] = g % 2, n.push(l)
        }
        return n
      }, n.prototype.rndNewId = function() {
        var t = this.defCfg.$copy;
        return 1 + Math.random() * t >> 0
      }, n.prototype.rndIdType = function() {
        for (var t = [], e = this.defCfg.$colorId.slice(), r = e.length, i = 0; i < r; i++) {
          var n = Math.random() * e.length >> 0,
            o = e[n];
          e.splice(n, 1), t.push(o)
        }
        return t
      }, n.prototype.addScore = function(t) {
        t && this.modifyScore(this.score + t)
      }, n.prototype.modifyScore = function(t) {
        this.score += t || 0
      }, n.prototype.checkGameOver = function() {
        var t = this.ballLogic;
        this.gameOver = t.getMaxNoEmptyRowIdx() >= e.BallUtils.maxRow
      }, n.prototype._checkWarning = function() {
        var t = this.ballLogic;
        this.isWarning = t.getMaxNoEmptyRowIdx() >= e.BallUtils.maxRow - 4
      }, n
    }(r.Emitter), e.Game = i, s(i.prototype, "G.PPL.Game")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype._onEnterGame = function(t) {
        this.on("score", this._refTaskRed, this), this.on("progress", this._refTaskRed, this), this.on("boxes", this._refTaskRed, this), this.on("recvMap", this._refTaskRed, this)
      }, i.prototype._refTaskRed = function() {
        r.emitter.emit("RefTaskRed_Dly")
      }, i.prototype.getTaskList = function(t) {
        var e = this;
        e.getTaskInfo((function(r) {
          var i = e._getTaskList();
          t(i)
        }))
      }, i.prototype.getTaskInfo = function(e) {
        var i = this,
          n = i.$$data,
          o = r.OBJ.clone2(n);
        t.UT.calIsRefresh(n.uTime) ? i.enter((function(t) {
          e(r.OBJ.clone2(i.$$data))
        })) : e(o)
      }, i.prototype.getNextDayDate = function() {
        var t = r.DATE.date();
        return t.setHours(0, 0, 0, 0), r.DATE.addDays(t, 1)
      }, i.prototype._getTaskList = function() {
        var t = [],
          e = this.d.recvMap || {},
          i = this.d.progress || {},
          n = this.d.taskMap || {};
        for (var o in n) {
          var a = parseInt(o),
            s = r.OBJ.clone2(n[o]),
            c = r.D.get("c_task_dly", a);
          if (c) {
            var l = c.type,
              u = i[l] || 0,
              d = s.targetCnt;
            s.taskId = a, s.finishCnt = u;
            var p = 3;
            e[l] || (p = u >= d ? 1 : 2), s.status = p, t.push(s)
          }
        }
        return t
      }, i
    }(t.TaskCtrl_dly);
    t.TaskCtrl_dly_pro = e, s(e.prototype, "G.TaskCtrl_dly_pro"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.setTitleShow = function(t, e, r) {
        this.request2("gs.title.setTitleShow", {
          titleIds: t
        }, e, r)
      }, e
    }(t.TitleMgr);
    t.TitleMgr_pro = e, s(e.prototype, "G.TitleMgr_pro"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.updateSoftGuide = function(t, e, r) {
        this.request2("gs.usr.updateSoftGuide", t, e, r)
      }, e
    }(t.UsrCtrl);
    t.UsrCtrl_pro = e, s(e.prototype, "G.UsrCtrl_pro"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {}, e.prototype.getRoute = function() {
        switch (this.d.type) {
          case 1:
            return "zooGamePop";
          case 2:
            return "zooGame2048"
        }
      }, e.prototype._handleRank = function(t) {
        if (t && t.zooGameRankMap) {
          for (var e = t.zooGameRankMap, r = [], i = e.list, n = e.oppt, o = 0; o < i.length; o++)
            for (var a = i[o], s = 0; s < n.length; s++) {
              var c = n[s];
              if (c.uid === a.id) {
                r.push({
                  rank: a,
                  oppt: c
                });
                break
              }
            }
          this.settleRank = r, this.isRankUp = e.newRank > e.oldRank, this.isNewRecord = !!t.zooGameRecordMap[this.d.type].weekScore
        }
      }, e.prototype.play = function(t, e, r) {
        var i = this;
        t.type = i.d.type;
        var n = this.gMgr.usrCtrl,
          o = n.getItemNum(58);
        i.request2("gs." + i.getRoute() + ".play", t, (function(t) {
          var a = n.getItemNum(58);
          i.rewardCoin = a - o, i._handleRank(t.zooTot), e && e.call(r, t)
        }), r)
      }, e.prototype.useItem = function(t, e, r) {
        t.type = this.d.type, this.request2("gs." + this.getRoute() + ".useItem", t, (function(t) {
          e && e.call(r, t)
        }), r)
      }, e.prototype.result = function(t, e, r) {
        var i = this;
        t.type = i.d.type;
        var n = this.gMgr.usrCtrl,
          o = n.getItemNum(58);
        i.request2("gs." + i.getRoute() + ".result", t, (function(t) {
          var a = n.getItemNum(58);
          i.rewardCoin = a - o, i._handleRank(t.zooTot), e && e.call(r, t)
        }), r)
      }, e
    }(t.ZooGameBaseCtrl);
    t.ZooGameCtrl = e, s(e.prototype, "G.ZooGameCtrl");
    var i = function(i) {
      function n() {
        return null !== i && i.apply(this, arguments) || this
      }
      return c(n, i), n.prototype.ctor_b = function() {
        i.prototype.ctor_b.call(this), this._mbClass = e, this.mbIdKeys = ["type"], this._onSyncDataOrder = 76
      }, n.prototype.getRoute = function(t) {
        switch (t) {
          case 1:
            return "zooGamePop";
          case 2:
            return "zooGame2048"
        }
      }, Object.defineProperty(n.prototype, "weekCoin", {
        get: function() {
          for (var e = this.getMbs(), i = 0, n = r.D.getMCfg("c_zoo").max || 0, o = 0; o < e.length; o++) e[o].d.subType === t.UT.getMonday4YMD() && (i += e[o].d.coins);
          return Math.min(i, n)
        },
        enumerable: !1,
        configurable: !0
      }), n.prototype.enter = function(t, e, r) {
        this.request2("gs." + this.getRoute(t.type) + ".enter", t, e, r)
      }, n.prototype._onSyncData = function(t) {
        t.zooTot && this.updateTot(t.zooTot)
      }, n.prototype.updateTot = function(t) {
        i.prototype.updateTot.call(this, t)
      }, n
    }(t.ZooGameBaseMgr);
    t.ZooGameMgr = i, s(i.prototype, "G.ZooGameMgr"), t.GMgr.register(i)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._mbClass = r, this.mbIdKeys = ["tempId"], this._onSyncDataOrder = 76
      }, e.prototype.read = function(t, e, r) {
        this.request2("gs.zooDecorate.read", t, e, r)
      }, e.prototype.equip = function(t, e, r) {
        this.wait("gs.zooDecorate.equip", t, e, r)
      }, e.prototype._onSyncData = function(t) {
        var e = t.zooTot;
        e && (e.zooDecorateMap && this.updateMbMap(e.zooDecorateMap), e.data && this.setData(e.data))
      }, e
    }(t.BaseMgr);
    t.ZooDecorateMgr = e, s(e.prototype, "G.ZooDecorateMgr"), t.GMgr.register(e);
    var r = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e
    }(t.BaseCtrl);
    t.ZooDecorateCtrl = r, s(r.prototype, "G.ZooDecorateCtrl")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._mbClass = i, this.mbIdKeys = ["tempId"]
      }, e.prototype._onEnterGame_a = function(e) {
        t.prototype._onEnterGame_a.call(this, e);
        var i = this;
        if (!i._inited) {
          var n = {};
          r.D.each("c_zooDecorateSuit", (function(t, e) {
            n[e] = {
              tempId: e
            }
          })), i.updateTot({
            map: n
          }), i._inited = !0
        }
      }, e
    }(t.BaseMgr);
    t.ZooDecorateSuitMgr = e, s(e.prototype, "G.ZooDecorateSuitMgr"), t.GMgr.register(e);
    var i = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this.onPipeData(this._pipe, this)
      }, i.prototype._onGMgrReady_b = function(r) {
        e.prototype._onGMgrReady_b.call(this, r), this.gMgr.zooDecorateMgr.on(t.ZooDecorateMgr.ON_ADD_MB, this._onMbChg, this)
      }, i.prototype._onEnterGame_a = function(r) {
        e.prototype._onEnterGame_a.call(this, r), this.gMgr.zooDecorateMgr.on(t.FashionUnitMgr.ON_ADD_MB, this._onMbChg, this)
      }, i.prototype._pipe = function(t, e, i) {
        var n = this.d.tempId,
          o = r.D.get("c_zooDecorateSuit", n);
        o && (t.unlockedUnitNum = this.unlockedUnitNum, t.totUnitNum = o.unitId.length, t.isFull = this.isFull)
      }, Object.defineProperty(i.prototype, "unlockedUnitNum", {
        get: function() {
          var t = this,
            e = t.d.tempId,
            i = r.D.get("c_zooDecorateSuit", e);
          if (!i) return 0;
          t._unlockedUnitNum = 0;
          for (var n = 0; n < i.unitId.length; n++) {
            var o = i.unitId[n];
            t.gMgr.zooDecorateMgr.getMb(o) && (t._unlockedUnitNum += 1)
          }
          return t._unlockedUnitNum
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(i.prototype, "isFull", {
        get: function() {
          var t = this.d.tempId,
            e = r.D.get("c_zooDecorateSuit", t);
          if (e) {
            var i = e.unitId.length;
            return this._isFull = this._unlockedUnitNum === i, this._isFull
          }
        },
        enumerable: !1,
        configurable: !0
      }), i.prototype._updateUnlockedNum = function() {
        this.setData({
          unlockedUnitNum: this.unlockedUnitNum
        })
      }, i.prototype._onMbChg = function(t) {
        var e = this.d.tempId,
          i = r.D.get("c_zooDecorateSuit", e);
        i && i.unitId && i.unitId.indexOf(Number(t)) > -1 && this._updateUnlockedNum()
      }, i
    }(t.BaseCtrl);
    t.ZooDecorateSuitCtrl = i, s(i.prototype, "G.ZooDecorateSuitCtrl")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._onSyncDataOrder = 76
      }, e.prototype._onSyncData = function(t) {
        var e = t.zooTot;
        e && e.data && this.setData(e.data)
      }, e.prototype.initZoo = function(t, e, r) {
        this.request2("gs.zoo.initZoo", t, e, r)
      }, e.prototype.enterZoo = function(t, e, r) {
        this.request2("gs.zoo.enterZoo", t, e, r)
      }, e.prototype.setUpSleepTime = function(t, e, r) {
        this.request2("gs.zoo.setUpSleepTime", t, e, r)
      }, e.prototype.readLog = function(t, e) {
        this.gMgr.zooLogMgr.readLog(t, (function(i) {
          e && e(i);
          var n = r.RED.mgr.get("zooPetItem_" + t);
          n && n.doLogicRed("logic_petItemHasEvent")
        }))
      }, e
    }(t.BaseCtrl);
    t.ZooCtrl = e, s(e.prototype, "G.ZooCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._mbClass = i, this.mbIdKeys = ["pid"], this._onSyncDataOrder = 76
      }, e.prototype._onSyncData = function(t) {
        var e = t.zooTot;
        e && (e.petMap && this.updateMbMap(e.petMap), e.zooInfo4Visit && this.setData(e.zooInfo4Visit))
      }, e.prototype.visitZoo = function(t, e, r) {
        this.request2("gs.zoo.visitZoo", t, e, r)
      }, e.prototype.feedOtherPet = function(t, e, r) {
        this.request2("gs.zoo.feedOtherPet", t, e, r)
      }, e
    }(t.BaseMgr);
    t.ZooPetMgr = e, s(e.prototype, "G.ZooPetMgr"), t.GMgr.register(e);
    var i = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this.onPipeData(this._pipe, this)
      }, e.prototype._pipe = function(t) {
        var e = this.d,
          i = e.name,
          n = e.pid,
          o = i;
        if (!i) {
          var a = r.D.get("c_zooPet", n);
          o = a ? a.name : ""
        }
        t.pName = o
      }, e.prototype.strokePet = function(t, e, r) {
        t.petId = this.d.pid, this.request2("gs.zoo.strokePet", t, e, r)
      }, e.prototype.changePetName = function(t, e, r) {
        this.request2("gs.zoo.changePetName", t, e, r)
      }, e.prototype.feedPets = function(t, e, r) {
        t.petIdList = [this.d.pid], this.request2("gs.zoo.feedPets", t, e, r)
      }, e.prototype.addFoodstuff = function(t, e, r) {
        this.request2("gs.zoo.addFoodstuff", t, e, r)
      }, e.prototype.usePetItem = function(t, e, r) {
        this.request2("gs.zoo.usePetItem", t, e, r)
      }, e.prototype.calNaturalAtt = function(t, e, r) {
        t.petIdList = [this.d.pid], this.request2("gs.zoo.calNaturalAtt", t, e, r)
      }, e.prototype.refreshPetStatus = function(t, e, r) {
        this.gMgr && (t.petIdList = [this.d.pid], this.request2("gs.zoo.refreshPetStatus", t, e, r))
      }, e.prototype.getGuideEventRwd = function(t, e, r) {
        this.request2("gs.zoo.getGuideEventRwd", t, e, r)
      }, e.prototype.findPet = function(t, e, r) {
        this.request2("gs.zoo.findPet", t, e, r)
      }, e.prototype.handBeOverdueEvent = function(t, e, r) {
        this.request2("gs.zoo.handBeOverdueEvent", t, e, r)
      }, e.prototype.handleEvent = function(t, e, r) {
        this.request2("gs.zoo.handleEvent", t, e, r)
      }, e
    }(t.BaseCtrl);
    t.ZooPetCtrl = i, s(i.prototype, "G.ZooPetCtrl")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor_b = function() {
        t.prototype.ctor_b.call(this), this._mbClass = r, this.mbIdKeys = ["tempId"], this._onSyncDataOrder = 76
      }, e.prototype._onSyncData = function(t) {
        var e = t.zooTot;
        e && (e.souvenirMap && this.updateMbMap(e.souvenirMap), e.data && this.setData(e.data))
      }, e.prototype.recvSouvenirRwd = function(t, e, r) {
        this.request2("gs.zoo.recvSouvenirRwd", t, e, r)
      }, e
    }(t.BaseMgr);
    t.ZooSouvenirMgr = e, s(e.prototype, "G.ZooSouvenirMgr"), t.GMgr.register(e);
    var r = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.readSouvenir = function(t, e, r) {
        this.request2("gs.zoo.readSouvenir", t, e, r)
      }, e
    }(t.BaseCtrl);
    t.ZooSouvenirCtrl = r, s(r.prototype, "G.ZooSouvenirCtrl")
  }(n || (n = {})),
  function(t) {
    var e = function() {
      function t() {
        this._map = {}
      }
      return t.prototype.setTimeout = function(e, r, i) {
        var n = ++t._ID,
          o = this._setClipTimeOut(n, i);
        return this._map[n] = {
          cb: e,
          ctx: r,
          clipTimeOut: o
        }, n
      }, t.prototype.clearTimeout = function(t) {
        var e = this._map[t];
        e && (r.clearTimeout(e.clipTimeOut.timerId), delete this._map[t])
      }, t.prototype._setClipTimeOut = function(t, e) {
        var i = this,
          n = i._getClipTime(e);
        return {
          timerId: r.setTimeout((function() {
            i._onClipTimeOut(t)
          }), null, n),
          timeStamp: Date.now(),
          ramainTime: e
        }
      }, t.prototype._onClipTimeOut = function(t) {
        var e = this,
          i = e._map[t],
          n = i.clipTimeOut;
        r.clearTimeout(n.timerId);
        var o = Date.now() - n.timeStamp;
        if (n.ramainTime -= o, n.ramainTime > 0) {
          var a = e._setClipTimeOut(t, n.ramainTime);
          i.clipTimeOut = a
        } else i.cb.call(i.ctx), delete e._map[t]
      }, t.prototype._getClipTime = function(t) {
        return t > 36e5 ? 36e5 : t > 6e4 ? 6e4 : t > 1e3 ? 1e3 : t > 100 ? 100 : 17
      }, t
    }();
    e._ID = 0, t.ApproachTimeOut = e, s(e.prototype, "G.ApproachTimeOut"), t.approachTimeOut = new e
  }(n || (n = {})),
  function(t) {
    var e = function() {
      function e() {
        this._map = {}
      }
      return e.prototype.on = function(t, e, i) {
        var n = r.DATE.getTime(t),
          o = this._map[n] || this._genDateSchedule(t);
        o.emitter.on("TICK", e, i), o.listenerCnt++
      }, e.prototype.off = function(t, e, i) {
        var n = r.DATE.getTime(t),
          o = this._map[n];
        o && (o.emitter.off("TICK", e, i), o.listenerCnt--, 0 == o.listenerCnt && this._clearSchedule(o))
      }, e.prototype._genDateSchedule = function(e) {
        var i = this,
          n = new r.Emitter,
          o = {
            key: r.DATE.getTime(e),
            emitter: n,
            timer: null,
            listenerCnt: 0
          };
        return o.timer = t.approachTimeOut.setTimeout((function() {
          n.emit("TICK"), i._clearSchedule(o)
        }), null, r.DATE.getTime(e) - r.DATE.getTime(r.DATE.date())), o
      }, e.prototype._clearSchedule = function(e) {
        t.approachTimeOut.clearTimeout(e.timer), delete this._map[e.key]
      }, e
    }();
    t.DateSchedule = e, s(e.prototype, "G.DateSchedule"), t.serverDateSchedule = new e
  }(n || (n = {})),
  function(t) {
    var e = function() {
      function e() {}
      return e.prototype.initGw = function() {
        var e = this,
          i = t.gwStorage,
          n = r.DATE.date(),
          o = i.get("dayLimitTime");
        if (o && r.DATE.equalsDay(n, r.DATE.date(o))) {
          var a = i.get("dayLimit");
          e._gwMap = a && JSON.parse(a) || {}
        } else e._resetGw(n);
        var s = r.DATE.addDays(r.DATE.thatDay(n), 1);
        t.serverDateSchedule.on(s, (function() {
          e._resetGw(s)
        }), null)
      }, e.prototype.initGs = function() {
        var e = this,
          i = t.gsStorage,
          n = r.DATE.date(),
          o = i.get("dayLimitTime");
        if (o && r.DATE.equalsDay(n, r.DATE.date(o))) {
          var a = i.get("dayLimit");
          e._gsMap = a && JSON.parse(a) || {}
        } else e._resetGs(n);
        var s = r.DATE.addDays(r.DATE.thatDay(n), 1);
        t.serverDateSchedule.on(s, (function() {
          e._resetGs(s)
        }), null)
      }, e.prototype.setGs = function(e, r) {
        r ? this._gsMap[e] = r : delete this._gsMap[e], t.gsStorage.set("dayLimit", JSON.stringify(this._gsMap))
      }, e.prototype.setGw = function(e, r) {
        r ? this._gwMap[e] = r : delete this._gwMap[e], t.gwStorage.set("dayLimit", JSON.stringify(this._gwMap))
      }, e.prototype.getGw = function(t) {
        return this._gwMap[t]
      }, e.prototype.getGs = function(t) {
        return this._gsMap[t]
      }, e.prototype._resetGs = function(e) {
        t.gsStorage.rm("dayLimit"), t.gsStorage.set("dayLimitTime", r.DATE.getTime(e)), this._gsMap = {}
      }, e.prototype._resetGw = function(e) {
        t.gwStorage.rm("dayLimit"), t.gwStorage.set("dayLimitTime", r.DATE.getTime(e)), this._gwMap = {}
      }, e
    }();
    t.TimeStorage = e, s(e.prototype, "G.TimeStorage"), t.timeStorage = new e
  }(n || (n = {})),
  function(t) {
    ! function(e) {
      function i(t) {
        return !(n(t) || t.indexOf("'") > -1 || t.indexOf('"') > -1 || t.indexOf("\\") > -1)
      }

      function n(t) {
        return t.search(e.reg) >= 0
      }

      function o(e) {
        var r = t.getGMgr(),
          i = t.D.c_item(e);
        if (!i) return !1;
        var n = i.sType;
        if (3 === n) {
          var o = r.titleMgr.getMb(e);
          return o && o.d.unlocked
        }
        if (4 === n) {
          var a = r.icoFrameMgr.getMb(e);
          return a && a.d.unlocked
        }
        if (7 === n) {
          var s = r.headMgr.getMb(e);
          return s && s.d.unlocked
        }
        if (11 === n) return r.cultivateMgr.hasMb(i.proxy);
        if (8 === n) return r.fashionUnitMgr.hasMb(e);
        if (12 === n) return !!r.vaseMgr.mbMap[e];
        if (25 === n) {
          var c = r.fashionMgr.getMb(e);
          return c && c.isFull
        }
        if (5 === n) {
          var l = r.bubbleMgr.getMb(e);
          return l && l.d.unlocked
        }
        return 27 === n ? !!r.decorateMgr.getMb(e) : r.usrCtrl.getItemNum(e) > 0
      }
      var a;
      e.reg = /\uD83E[\u0000-\uFFFF]|\uD83C[\u0000-\uFFFF]|\uD83D[\u0000-\uFFFF]|[\u0000-\u001F]|[\u007F-\u009F]/g, e.placeholderTrans = function(t, e) {
        return r.STR.trans(r.STR.placeholder(r.STR.trans("$@{" + t + "}"), e))
      }, e.checkUsrNameIsLegal = function(e, n) {
        void 0 === n && (n = !0);
        var o = r.D.getMCfg("c_usr"),
          a = t.UT.getWordNum(e);
        return a < o.$usrNameMin ? (n && r.MSG.show(2001), !1) : a > o.$maxNameLength ? (n && r.MSG.show(2002), !1) : !!i(e) || (n && r.MSG.show(2003), !1)
      }, e.isLawfulNameInput = i, e.getWordNum = function(t) {
        var e = 0;
        if (!t) return e;
        for (var r = 0; r < t.length; r++) {
          var i = t[r];
          e += new RegExp("[a-z0-9฀-๿ -\\.!@#\\$%\\\\\\^&\\*\\)\\(\\+=\\{\\}\\[\\]\\/\",'<>~\\·\\?:;|]", "g").exec(i) ? 1 : 2
        }
        return e
      }, e.hasEmoji = n, e.judgeItemForceShow = function(e, i) {
        if (!e) return !0;
        var n = t.getGMgr();
        if (!n.sysOpenCtrl.isOpen("sys_itemHide")) return !1;
        var a = n.openCtrl.checkAndGetExt("sys_itemHide");
        if (!r.OBJ.isEmpty(a) && -1 != (a.show || []).indexOf(i)) return !0;
        var s = t.D.c_item(i);
        if (s && 25 === s.sType) {
          var c = n.fashionMgr.getMb(i);
          return c && c.unlockedUnitNum > 0
        }
        return s && 11 === s.type ? n.usrCtrl.getItemNum(i) > 0 || n.cultivateMgr.hasMb(i) : o(i)
      }, e.haveItem = o, e.calcShopLimit = function(t, e) {
        var r = 0,
          i = 0,
          n = 0,
          o = e.id;
        return e.dLimit ? (r = (t.dRecord || {})[o] || 0, i = Number(e.dLimit[0]), n = 1) : e.wLimit ? (r = (t.wRecord || {})[o] || 0, i = Number(e.wLimit[0]), n = 2) : e.mLimit ? (r = (t.mRecord || {})[o] || 0, i = Number(e.mLimit[0]), n = 3) : e.tLimit ? (r = (t.tRecord || {})[o] || 0, i = Number(e.tLimit[0]), n = 4) : (r = (t.tRecord || {})[o] || 0, n = 0), [r, i, n]
      }, e.getZooDecorateByType = function(e) {
        var i = [];
        return r.D.each("c_zooDecorate", (function(r) {
          var n = t.getGMgr().zooDecorateMgr.getMb(r.id);
          (t.UT.judgeItemForceShow(r.isHide, r.id) || n) && r.type === e && i.push(r)
        })), i
      }, e.getZooDecorateSuitByType = function(e) {
        var i = [];
        return r.D.each("c_zooDecorateSuit", (function(r) {
          t.UT.judgeItemForceShow(r.isHide, r.id) && r.type === e && i.push(r)
        })), i
      }, e.getFlowerAdvanceSkillExt = function(e) {
        var i = {},
          n = t.getGMgr();
        if (!n || !n.cultivateMgr) return i;
        var o = n.cultivateMgr.getMb(e);
        if (!o) return i;
        var a = o.getSlotMap();
        if (!a || r.OBJ.isEmpty(a)) return i;
        var s = {};
        for (var c in a)
          if (a[c] && a[c].skillId) {
            var l = t.D.c_flowerAdvanceSkill(a[c].skillId);
            if (!l || !l.skillType) continue;
            var u = l.skillType,
              d = l.valueType;
            s[u] || (s[u] = [d, 0]), s[u][1] += t.UT.getFlowerAdvanceSkillValueByCfg(Number(c), l)
          } for (var p in s) {
          var g = s[p];
          2 == g[0] ? i[p] = g[1] / 1e4 : i[p] = g[1]
        }
        return i
      }, e.getFlowerAdvanceSkillValueByCfg = function(t, e) {
        var r = 0;
        return e && (r = 1 == t ? e.value1 : 2 == t ? e.value2 : e.value3), r
      }, e.getFlowerAdvanceSkillValue = function(t, e) {
        var r = t;
        return e && (r = Math.round(r * (1 + e))), r
      }, e.getReputationPenaltyByRule = function(t) {
        if (!a)
          for (var e in a = {}, r.D.each("c_reputationPenalty", (function(t) {
              var e = t.ruleType,
                r = t.param,
                i = t.score;
              a[e] = a[e] || [], a[e].push({
                param: r,
                score: i
              })
            })), a) a[e].sort((function(t, e) {
            return t.score - e.score
          }));
        return a[t] || []
      }
    }(t.UT || (t.UT = {}))
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        var t = this;
        return (t = e.apply(this, arguments) || this)._tempCndData = {
          failedMsg: []
        }, t
      }
      return c(i, e), i.prototype.ctor = function() {
        this._sysOpen = [], this._showSysOpen = []
      }, i.prototype._onEnterGame = function(t) {
        var e = this,
          r = e.gMgr.usrCtrl.getExt("hasShowSysOpen");
        r && r.il && (e._sysOpen = r.il), e.registerCnd()
      }, i.prototype.registerCnd = function() {
        var e = this,
          i = e.gMgr.taskCtrl_main.d,
          n = e.gMgr.rchgCardMgr,
          o = e.gMgr.cultivateMgr;
        t.openCndMgr.register("$mainTask", (function(t, e) {
          var r = t[0];
          return i.curTaskId > Number(r)
        })), t.openCndMgr.register("$monthCard", (function(t) {
          return n.isValid(1)
        })), t.openCndMgr.register("$cultivatedNum", (function(t, e) {
          var r = t[0];
          return o.getList(2).length >= Number(r)
        })), t.openCndMgr.register("$charm", (function(t, r) {
          var i = t[0];
          return e.gMgr.usrStatsCtrl.d.charm >= Number(i)
        })), t.openCndMgr.register("$fashionUnitCount", (function(t, r) {
          var i = t[0];
          return Object.keys(e.gMgr.fashionUnitMgr.mbMap).length >= Number(i)
        })), t.CND.fMsgMgr.register("#mainTask", (function(t, e) {
          var i = t[0],
            n = r.D.get("c_msgCode", 214).text,
            o = r.D.get("c_task_main", i);
          return r.STR.placeholder(n, {
            index: o.index
          })
        })), t.openCndMgr.register("$fashionCoinNum", (function(t, r) {
          var i = t[0];
          return e.gMgr.usrCtrl.getHistValueByPram(4, 1106) >= Number(i)
        }))
      }, i.prototype.getCndValue = function(t) {
        var e = this;
        return "$fashionUnitCount" === t ? Object.keys(e.gMgr.fashionUnitMgr.mbMap).length : "$charm" === t ? e.gMgr.usrStatsCtrl.d.charm || 0 : "$cultivatedNum" === t ? e.gMgr.cultivateMgr.getList(2).length : "$lvl" === t ? e.gMgr.usrCtrl.d.lvl : "$fashionCoinNum" === t ? e.gMgr.usrCtrl.getHistValueByPram(4, 1106) : 0
      }, i.prototype.isOpen = function(e, i) {
        var n = this,
          o = n.gMgr.openCtrl.isOpened(e, n._tempCndData),
          a = o;
        if (o) {
          var s = n.gMgr.openCtrl.checkAndGetExt(e);
          r.OBJ.isEmpty(s) || -1 != (s.closeChnId || []).indexOf(n.gMgr.sdk.getInitData().chnId) && (a = !1)
        } else if (!o && i) {
          var c = t.CND.serializeFailedMsg(n._tempCndData.failedMsg),
            l = t.D.c_open(e);
          l && l.title && (c = r.STR.placeholder(c, {
            title: l.title
          })), r.MSG.show(c)
        }
        return a
      }, i.prototype.addShowSysOpen = function(t) {
        var e = r.D.get("c_open", t);
        if (e) {
          var i = e.sysNumber;
          return this.isShowSysOpen(i) || -1 !== this._showSysOpen.indexOf(e) ? void 0 : (this._showSysOpen.push(e), this._showSysOpen)
        }
      }, i.prototype.getFirstShowSysOpen = function() {
        if (this._showSysOpen.length) return this._showSysOpen[0]
      }, i.prototype.showSysOpen = function(t) {
        var e = this._showSysOpen.indexOf(t);
        return -1 !== e && (this._showSysOpen.splice(e, 1), this.setSysOpen(t.sysNumber), !0)
      }, i.prototype.isShowSysOpen = function(t) {
        return -1 !== this._sysOpen.indexOf(t)
      }, i.prototype.setSysOpen = function(t, e, r) {
        if (!this.isShowSysOpen(t)) {
          this._sysOpen.push(t);
          var i = {
            il: this._sysOpen
          };
          this.gMgr.usrCtrl.setExt("hasShowSysOpen", i, e, r)
        }
      }, i
    }(t.BaseCtrl);
    t.SysOpenCtrl = e, s(e.prototype, "G.SysOpenCtrl"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function r() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(r, e), r.prototype.ctor = function() {
        this.mbIdKeys = ["type"]
      }, r.prototype._onSyncData = function(t) {
        var e = t.gameCfgList;
        e && this.updateMbs(e)
      }, r.prototype.getGameCfgByType = function(t) {
        return this.getMb(t)
      }, r.prototype.getContent = function(t) {
        var e = this.getGameCfgByType(t);
        return e ? e.content : null
      }, r.prototype.getCrossGroupGsIdxList = function() {
        var e = t.UT.getGsIdx(this.usrCtrl.d.id),
          r = this.getContent(1);
        if (!r) return [e];
        for (var i = r.crossGrp || [], n = t.UT.transGrpCfgToNumList(i).grpGroupList, o = 0; o < n.length; o++)
          if (-1 != n[o].indexOf(e)) return n[o];
        return [e]
      }, r.prototype.getLandBatchIntervalList = function() {
        var t = this.getContent(9);
        return t && t.landBatchInterval || []
      }, r
    }(t.BaseMgr);
    t.GameCfgMgr = e, s(e.prototype, "G.GameCfgMgr"), t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype._onEnterGame = function(t) {
        this.doEnter(t), this.doAll()
      }, e.prototype.doEnter = function(t) {}, e
    }(t.RedCtrl);
    t.RedCtrl_G = e, s(e.prototype, "G.RedCtrl_G")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function() {
        var t = [];
        this.register("test.adv", {
          type: 4,
          logicName: "logic_adv"
        }), t.push(this.genCndItem("test.adv")), this.register("test.rwd", {
          type: 4,
          logicName: "logic_rwd",
          logicEvents: ["test_rwd"],
          logicEmitter: r.emitter
        }), t.push(this.genCndItem("test.rwd")), this.register("test.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, t)
        })
      }, e.prototype.logic_rwd = function() {
        return !1
      }, e.prototype.logic_adv = function() {
        return !0
      }, e
    }(t.RedCtrl_G);
    t.Red_test = e, s(e.prototype, "G.Red_test")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function s() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(s, e), s.prototype.ctor = function() {
        this.redCtrlMap = {}
      }, s.prototype.doEnter = function() {
        var e = r.D.getMCfg("c_chatHeadRim"),
          s = this._createRedCtrlList("c_chatHeadRim", i, "usr.icoFrmItem", (function(t) {
            return t.icoFrameMgr
          }), (function(e, r) {
            return t.UT.judgeItemForceShow(e.isHide, e.id) && e.id != r.initialHeadRim
          }), e);
        this.register("usr.icoFrm", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, s)
        });
        var c = r.D.getMCfg("c_card"),
          u = this._createRedCtrlList("c_card", l, "card.cardItem", (function(t) {
            return t.cardMgr
          }), (function(e, r) {
            return t.UT.judgeItemForceShow(e.isHide, e.id) && e.id != r.$initCard
          }), c);
        this.register("usr.card", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, u)
        });
        var d = r.D.getMCfg("c_title").$first,
          p = this._createRedCtrlList("c_title", n, "usr.titleItem", (function(t) {
            return t.titleMgr
          }), (function(e) {
            return e.id != d && t.UT.judgeItemForceShow(e.isHide, e.id)
          }));
        this.register("usr.title", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, p)
        });
        var g = this._createRedCtrlList("c_head", o, "usr.headItem", (function(t) {
          return t.headMgr
        }), (function(e) {
          return !!e.needGain && t.UT.judgeItemForceShow(e.isHide, e.id)
        }));
        this.register("usr.head", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, g)
        });
        var f = t.D.m_c_chatBubble().initialBubble,
          h = this._createRedCtrlList("c_chatBubble", a, "usr.bubbleItem", (function(t) {
            return t.bubbleMgr
          }), (function(e) {
            return e.id != f && t.UT.judgeItemForceShow(e.isHide, e.id)
          }));
        this.register("usr.bubble", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, h)
        }), this.register("usr.usrInfo", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [this.genCndItem("usr.icoFrm"), this.genCndItem("usr.title"), this.genCndItem("usr.head"), this.genCndItem("usr.bubble"), this.genCndItem("usr.card")])
        }), this.register("usr.usr", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [this.genCndItem("usr.usrInfo")])
        })
      }, s.prototype._createRedCtrlList = function(t, e, i, n, o, a) {
        var s = this,
          c = s.mgr,
          l = s.gMgr,
          u = [];
        return r.D.each(t, (function(t) {
          var d = t.id;
          if (o(t, a) && r.D.get("c_item", d)) {
            var p = c.createCtrl(e, e.__className + "_" + d, (function(t) {
              t.id = d, t.ctrl = n(l).getMb(d)
            }));
            u.push(p.genCndItem(i)), s.redCtrlMap[d] = p
          }
        }), null, {
          id: 1
        }), u
      }, s
    }(t.RedCtrl_G);
    t.Red_usr = e, s(e.prototype, "G.Red_usr");
    var i = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function() {
        var t = this,
          e = t.ctrl;
        e && t.onEmitter(e, "unlocked", (function() {
          t.doLogicRed("usr.icoFrmItem_new")
        })), t.register("usr.icoFrmItem_new", {
          type: 4,
          logicName: "logic_icoFrmItem_new"
        }), t.register("usr.icoFrmItem", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [t.genCndItem("usr.icoFrmItem_new")])
        })
      }, e.prototype.logic_icoFrmItem_new = function() {
        var t = this.ctrl,
          e = this.gMgr.gsStorage.get("usr.icoFrmItem_new") || {};
        return t && t.d.unlocked && !e[this.id]
      }, e
    }(t.RedCtrl_G);
    t.Red_icoFrmItem = i, s(i.prototype, "G.Red_icoFrmItem");
    var n = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function() {
        var t = this,
          e = t.ctrl;
        e && t.onEmitter(e, "unlocked", (function() {
          t.doLogicRed("usr.titleItem_new")
        })), t.register("usr.titleItem_new", {
          type: 4,
          logicName: "logic_titleItem_new"
        }), t.register("usr.titleItem", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [t.genCndItem("usr.titleItem_new")])
        })
      }, e.prototype.logic_titleItem_new = function() {
        var t = this.ctrl,
          e = this.gMgr.gsStorage.get("usr.titleItem_new") || {};
        return t && t.d.unlocked && !e[this.id]
      }, e
    }(t.RedCtrl_G);
    t.Red_titleItem = n, s(n.prototype, "G.Red_titleItem");
    var o = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function() {
        var t = this,
          e = t.ctrl;
        e && t.onEmitter(e, "unlocked", (function() {
          t.doLogicRed("usr.headItem_new")
        })), t.register("usr.headItem_new", {
          type: 4,
          logicName: "logic_headItem_new"
        }), t.register("usr.headItem", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [t.genCndItem("usr.headItem_new")])
        })
      }, e.prototype.logic_headItem_new = function() {
        var t = this.ctrl,
          e = this.gMgr.gsStorage.get("usr.headItem_new") || {};
        return t && t.d.unlocked && !e[this.id]
      }, e
    }(t.RedCtrl_G);
    t.Red_headItem = o, s(o.prototype, "G.Red_headItem");
    var a = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function() {
        var t = this,
          e = t.ctrl;
        e && t.onEmitter(e, "unlocked", (function() {
          t.doLogicRed("usr.bubbleItem_new")
        })), t.register("usr.bubbleItem_new", {
          type: 4,
          logicName: "logic_bubbleItem_new"
        }), t.register("usr.bubbleItem", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [t.genCndItem("usr.bubbleItem_new")])
        })
      }, e.prototype.logic_bubbleItem_new = function() {
        var t = this.ctrl,
          e = this.gMgr.gsStorage.get("usr.bubbleItem_new") || {};
        return t && t.d.unlocked && !e[this.id]
      }, e
    }(t.RedCtrl_G);
    t.Red_bubbleItem = a, s(a.prototype, "G.Red_bubbleItem");
    var l = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function() {
        var t = this,
          e = t.ctrl;
        e && t.onEmitter(e, "unlocked", (function() {
          t.doLogicRed("cardItem_new")
        })), t.register("cardItem_new", {
          type: 4,
          logicName: "logic_cardItem_new"
        }), t.register("card.cardItem", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [t.genCndItem("cardItem_new")])
        })
      }, e.prototype.logic_cardItem_new = function() {
        var t = this.ctrl,
          e = this.gMgr.gsStorage.get("cardItem_new") || {};
        return t && t.d.unlocked && !e[this.id]
      }, e
    }(t.RedCtrl_G);
    t.Red_cardItem = l, s(l.prototype, "G.Red_cardItem")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function o() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(o, e), o.prototype.ctor = function() {
        this.redCtrlMap = {}, this.redCtrlVaseMap = {}
      }, o.prototype.doEnter = function() {
        var e = this;
        e.gMgr.cultivateMgr.on(t.CultivateMgr.ON_ADD_MB, (function(t) {
          e.addFlowerItem(Number(t)), e.refreshFlowerRed()
        })), e.gMgr.collectRwdMgr.on(t.CollectRwdMgr.ON_UPDATE_MB_MAP, (function(t) {
          -1 != t.indexOf("11") && e.doLogicRed("album.collectFlower"), -1 != t.indexOf("12") && e.doLogicRed("album.collectVase"), -1 != t.indexOf("13") && e.doLogicRed("album.collectArt")
        }));
        var i = [e.genCndItem("album.collectFlower")];
        r.D.each("c_flower", (function(t) {
          var r = e.addFlowerItem(t.id);
          r && i.push(r.genCndItem("album.isUP"))
        }), null, {
          id: 1
        }), e.register("album.collectFlower", {
          type: 4,
          logicName: "logic_collectFlower"
        }), e.register("album.collectArt", {
          type: 4,
          logicName: "logic_collectArt"
        }), e.register("album.collectVase", {
          type: 4,
          logicName: "logic_collectVase"
        }), e.register("album.flower", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, i)
        }), i = [e.genCndItem("album.collectArt"), e.genCndItem("album.collectVase")], r.D.each("c_flowerVase", (function(t) {
          var r = e.addVaseItem(t.id);
          r && i.push(r.genCndItem("album.artReward"))
        }), null, {
          id: 1
        }), e.register("album.vase", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, i)
        }), e.register("album.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [e.genCndItem("album.flower"), e.genCndItem("album.vase")])
        })
      }, o.prototype.addFlowerItem = function(t) {
        var e = this.gMgr.cultivateMgr,
          n = r.D.getMCfg("c_flowerLvl"),
          o = e.getMb(t);
        if (o && o.d.lvl != n.$lvlMax) {
          var a = this.mgr.createCtrl(i, i.__className + "_" + t, (function(e) {
            e.flowerId = t, e.ctrl = o
          }));
          return this.redCtrlMap[t] = a, a
        }
      }, o.prototype.addVaseItem = function(t) {
        for (var e = this.gMgr.collectRwdMgr.getMb(13), r = (null == e ? void 0 : e.artCreateRwdList) || [], i = !0, o = 100 * t + 1, a = 0; a < 27; a++) {
          var s = o + a;
          if (-1 == r.indexOf(s)) {
            i = !1;
            break
          }
        }
        if (!i) {
          var c = this.mgr.createCtrl(n, n.__className + "_" + t, (function(e) {
            e.vaseId = t
          }));
          return this.redCtrlVaseMap[t] = c, c
        }
      }, o.prototype.refreshFlowerRed = function() {
        var t = this;
        t.unRegister("album.flower");
        var e = [t.genCndItem("album.collectFlower")];
        for (var i in t.redCtrlMap) e.push(t.redCtrlMap[i].genCndItem("album.isUP"));
        t.register("album.flower", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, e)
        })
      }, o.prototype.checkRwd = function(t) {
        var e = !1,
          i = this.gMgr.collectRwdMgr.getMb(t);
        if (i) {
          var n = i.recvIds || [];
          r.D.each("c_flowerCollect", (function(r) {
            if (r.type == t && r.exp > 0 && i.exp >= r.exp && -1 == n.indexOf(r.id)) return e = !0, !0
          }), null, {
            id: 1,
            exp: 1,
            type: 1
          })
        }
        return e
      }, o.prototype.logic_collectFlower = function() {
        return this.checkRwd(11)
      }, o.prototype.logic_collectArt = function() {
        return this.checkRwd(13)
      }, o.prototype.logic_collectVase = function() {
        return this.checkRwd(12)
      }, o
    }(t.RedCtrl_G);
    t.Red_album = e, s(e.prototype, "G.Red_album");
    var i = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.doEnter = function() {
        var t = this,
          e = t.ctrl;
        e && (2 !== e.d.status && t.onEmitter(e, "status", (function() {
          2 == e.d.status && (t.unRegisterAll(), t.init())
        })), t.onEmitter(e, "lvl", (function() {
          t.unRegisterAll(), t.init()
        })), t.init())
      }, i.prototype.init = function() {
        var e = this,
          i = e.ctrl;
        if (2 === i.d.status) {
          var n = i.d.lvl;
          if (n != r.D.getMCfg("c_flowerLvl").$lvlMax) {
            var o = t.UT.getFlowerLvlCfg(e.flowerId, n);
            if (o) {
              var a = o.lvlUpCost,
                s = o.gldCost,
                c = {};
              c[11] = {
                numRequired: s
              }, c[a[0]] = {
                numRequired: a[1]
              }, e.register("album.isUP", {
                type: 2,
                numInfoMap: c
              }, !0)
            }
          }
        }
      }, i
    }(t.RedCtrl_G);
    t.Red_albumFlowerItem = i, s(i.prototype, "G.Red_albumFlowerItem");
    var n = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function() {
        this.onEmitter(r.emitter, "GetArtReward", this._checkArtRwd), this.onEmitter(this.gMgr.flowerArtCtrl, "makeList", this._addNewArt), this.register("album.artReward", {
          type: 4,
          logicName: "logic_artReward"
        })
      }, e.prototype._addNewArt = function() {
        this.isRed("album.artReward") || this.doLogicRed("album.artReward")
      }, e.prototype._checkArtRwd = function(t) {
        t && t.vaseId == this.vaseId && this.doLogicRed("album.artReward")
      }, e.prototype.logic_artReward = function() {
        for (var t = !1, e = 100 * this.vaseId + 1, r = this.gMgr.collectRwdMgr.getMb(13), i = (null == r ? void 0 : r.artCreateRwdList) || [], n = this.gMgr.flowerArtCtrl.d.makeList || [], o = 0; o < 27; o++) {
          var a = e + o;
          if (-1 !== n.indexOf(a) && -1 == i.indexOf(a)) {
            t = !0;
            break
          }
        }
        return t
      }, e
    }(t.RedCtrl_G);
    t.Red_albumVaseItem = n, s(n.prototype, "G.Red_albumVaseItem")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor = function() {
        this._complete = !1
      }, e.prototype.doEnter = function() {
        this.gMgr.orderPalaceCtrl.on(r.Emitter.ON_DATA, this._orderChgd, this), this.gMgr.usrCtrl.on("ON_ITEM_CHG", this._checkComplete, this), this.register("orderPalace.orderComplete", {
          type: 4,
          logicName: "logic_orderComplete"
        }), this.register("orderPalace.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [this.genCndItem("orderPalace.orderComplete")])
        }), this._orderChgd()
      }, e.prototype._orderChgd = function() {
        this.gMgr.orderPalaceCtrl.d && this._checkComplete()
      }, e.prototype._checkComplete = function() {
        var t = this,
          e = t.gMgr.orderPalaceCtrl.d,
          r = !1;
        e && e.flowerId && !e.isFinish && (r = t.gMgr.usrCtrl.getItemNum(e.flowerId) >= e.num), t._complete !== r && (t._complete = r, t.doLogicRed("orderPalace.orderComplete"))
      }, e.prototype.logic_orderComplete = function() {
        return this._complete
      }, e
    }(t.RedCtrl_G);
    t.Red_orderPalace = e, s(e.prototype, "G.Red_orderPalace")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function() {
        var t = this;
        t.gMgr.sysOpenCtrl.isOpen("friend") ? t._registerFrdRed() : t.gMgr.usrCtrl.on("lvl", t._onUsrLvlChg, t)
      }, e.prototype._onUsrLvlChg = function() {
        var t = this;
        t.gMgr.sysOpenCtrl.isOpen("friend") && !t._isRegister && t._registerFrdRed()
      }, e.prototype._registerFrdRed = function() {
        var t = this;
        t.gMgr.frdCtrl.enter((function() {
          t._refPriChatRed(), t.register("friend.bestieApply", {
            type: 4,
            logicName: "logic_bestieApply"
          }, !0), t.register("friend.all", {
            type: 1,
            cnd: r.CND.Cnd.create(!1, [r.RED.mgr.get("frd").genCndItem("newApply"), t.genCndItem("friend.pri"), t.genCndItem("friend.bestieApply")])
          }), t.onEmitter(r.emitter, "UsrLazyCb", (function() {
            t.doLogicRed("friend.bestieApply")
          })), t.onEmitter(r.emitter, "BestieApplyChg", (function(e) {
            t.doLogicRed("friend.bestieApply")
          })), t.onEmitter(r.emitter, "RefFriendList", (function(e) {
            e && e.refPriChat && t._refPriChatRed()
          })), t.onEmitter(t.gMgr.roomMgr, "ON_ADD_MB", (function() {
            r.nextTick((function() {
              t._refPriChatRed()
            }))
          })), t.onEmitter(t.gMgr.roomMgr, "ON_RM_MB", (function() {
            t._refPriChatRed()
          })), t._isRegister = !0
        }))
      }, e.prototype._refPriChatRed = function() {
        var t = this.gMgr,
          e = [],
          i = r.RED.mgr.get("im");
        t.roomMgr.eachMb((function(r) {
          if ("1" == r.type) {
            if (t.frdCtrl.isFriend(+r.rid)) return e.push(i.genCndItem(r.redKey)), !1;
            i.setRed(r.redKey, !1)
          }
        })), this.register("friend.pri", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, e)
        })
      }, e.prototype.logic_bestieApply = function() {
        return this.gMgr.bestieCtrl.receivedApplies.length > 0
      }, e
    }(t.RedCtrl_G);
    t.Red_friend = e, s(e.prototype, "G.Red_friend")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function() {
        var t = this;
        if (t._checkOpen(), !t._isOpen) {
          var e = t.gMgr;
          t.onEmitter(e.usrCtrl, "lvl", t._checkOpen), t.onEmitter(e.taskCtrl_main, "curTaskId", t._checkOpen)
        }
        t.onEmitter(r.emitter, "RefreshOnZero", t._refreshOnZero), t.register("signDaily.totRwd", {
          type: 4,
          logicName: "logic_totRwd",
          logicEvent: "RefSignDailyData",
          logicEmitter: r.emitter
        }), t.register("signDaily.dailySign", {
          type: 4,
          logicName: "logic_dailySign",
          logicEvent: "RefSignDailyData",
          logicEmitter: r.emitter
        }), t.register("signDaily.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [t.genCndItem("signDaily.totRwd"), t.genCndItem("signDaily.dailySign")])
        })
      }, e.prototype._refreshOnZero = function() {
        this._isOpen && (r.RED.mgr.get("dailySign").doLogicRed("all"), this.doAll())
      }, e.prototype._checkOpen = function() {
        var t = this;
        t._isOpen = t.gMgr.sysOpenCtrl.isOpen("sys_sign"), t._isOpen && t.doLogicRed("signDaily.all")
      }, e.prototype.logic_dailySign = function() {
        return !!this._isOpen && r.RED.mgr.get("dailySign").isRed("all")
      }, e.prototype.logic_totRwd = function() {
        if (!this._isOpen) return !1;
        var t = !1,
          e = this.gMgr,
          i = r.D.getMCfg("c_sign").$grade,
          n = e.signCtrl.d.gradeRecord;
        n = n || [];
        var o = e.signCtrl.getInfo();
        if (!o) return !1;
        for (var a = o.doneCount, s = o.patches, c = (a = a || 0) + (s = s || []).length, l = 0, u = i.length; l < u; l++) {
          var d = i[l];
          if (-1 == n.indexOf(l) && c >= d) {
            t = !0;
            break
          }
        }
        return t
      }, e
    }(t.RedCtrl_G);
    t.Red_signDaily = e, s(e.prototype, "G.Red_signDaily")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function() {
        var t = this;
        if (t._unGetRwdMap = {}, !t._isGetAllRwd()) {
          if (t._redCtrlMap = {}, t._checkOpen(), !t._isOpen) {
            var e = t.gMgr;
            t.onEmitter(e.usrCtrl, "lvl", t._checkOpen), t.onEmitter(e.taskCtrl_main, "curTaskId", t._checkOpen)
          }
          for (var n = [], o = function(e, r) {
              var o = t.mgr.createCtrl(i, i.__className + "_" + (e + 1), (function(r) {
                var i = e + 1;
                r.day = i, r.isOpen = t._isOpen, r.isGetAllRwd = !t._unGetRwdMap[i]
              }));
              n.push(o.genCndItem("roadGrow.roadGrowTaskAll")), t._redCtrlMap[e + 1] = o
            }, a = 0, s = r.D.getMCfg("c_task_roadGrow").$labelMax; a < s; a++) o(a);
          t.register("roadGrow.roadGrowBox", {
            type: 4,
            logicName: "logic_rwdBox"
          }), n.push(t.genCndItem("roadGrow.roadGrowBox")), t.register("roadGrow.all", {
            type: 1,
            cnd: r.CND.Cnd.create(!1, n)
          });
          var c = t.gMgr.roadGrowCtrl;
          t.onEmitter(c, "score", t._doRwdBoxLogic), t.onEmitter(c, "gradeRecord", t._onGradeRecord), t.onEmitter(r.emitter, "GetRoadGrowReward", t._doTaskRwdLogic), t.onEmitter(r.emitter, "RefreshOnZero", t._onZero)
        }
      }, e.prototype._checkOpen = function() {
        var t = this,
          e = t._isOpen;
        if (!e && (e = t._isOpen = t.gMgr.sysOpenCtrl.isOpen("sys_roadGrow"))) {
          for (var r in t._redCtrlMap) {
            var i = t._redCtrlMap[r];
            i.isOpen = !0, i.doLogicRed("roadGrow.isOpen")
          }
          t.doAll()
        }
      }, e.prototype._onZero = function() {
        for (var t in this._redCtrlMap) this._redCtrlMap[t].doLogicRed("roadGrow.roadGrowTask")
      }, e.prototype._isGetAllRwd = function() {
        var t = this,
          e = !0,
          i = t.gMgr.roadGrowCtrl,
          n = r.D.getMCfg("c_task_roadGrow"),
          o = i.d.gradeRecord || [],
          a = n.$grade;
        o.length < a.length && (e = !1);
        for (var s = 0, c = n.$labelMax; s < c; s++)
          for (var l = s + 1, u = i.getTasksByDay(l), d = 0, p = u.length; d < p; d++) {
            var g = u[d],
              f = g.cfg.id;
            g.recv ? t._unGetRwdMap[l] && delete t._unGetRwdMap[l][f] : (e = !1, t._unGetRwdMap[l] || (t._unGetRwdMap[l] = {}), t._unGetRwdMap[l][f] = 1)
          }
        return e
      }, e.prototype.isGetAllRwd = function() {
        var t = !0,
          e = this.gMgr.roadGrowCtrl,
          i = r.D.getMCfg("c_task_roadGrow"),
          n = e.d.gradeRecord || [],
          o = i.$grade;
        return n.length < o.length && (t = !1), t && (t = r.OBJ.isEmpty(this._unGetRwdMap)), t
      }, e.prototype._doTaskRwdLogic = function(t) {
        var e = this;
        delete e._unGetRwdMap[t.day][t.taskId];
        var i = r.OBJ.isEmpty(e._unGetRwdMap[t.day]);
        i && delete e._unGetRwdMap[t.day];
        var n = t.day,
          o = e._redCtrlMap[n];
        o && (o.isGetAllRwd = i, o.doLogicRed("roadGrow.roadGrowTask"))
      }, e.prototype._onGradeRecord = function() {
        this._doRwdBoxLogic()
      }, e.prototype._doRwdBoxLogic = function() {
        this.doLogicRed("roadGrow.roadGrowBox")
      }, e.prototype.logic_rwdBox = function() {
        if (!this._isOpen) return !1;
        for (var t = this.gMgr.roadGrowCtrl, e = r.D.getMCfg("c_task_roadGrow").$grade, i = t.d.score || 0, n = t.d.gradeRecord || [], o = !1, a = 0, s = e.length; a < s; a++)
          if (-1 == n.indexOf(a) && i >= e[a]) {
            o = !0;
            break
          } return o
      }, e
    }(t.RedCtrl_G);
    t.Red_roadGrow = e, s(e.prototype, "G.Red_roadGrow");
    var i = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function() {
        var t = this.gMgr;
        this.ctrl = t.roadGrowCtrl, this.register("roadGrow.roadGrowTask", {
          type: 4,
          logicName: "logic_rwdTask",
          logicEvents: ["progress", "recvMap"],
          logicEmitter: this.ctrl
        }), this.register("roadGrow.isOpen", {
          type: 4,
          logicName: "logic_isOpen"
        }), this.register("roadGrow.roadGrowTaskAll", {
          type: 1,
          cnd: r.CND.Cnd.create(!0, [this.genCndItem("roadGrow.roadGrowTask"), this.genCndItem("roadGrow.isOpen")])
        })
      }, e.prototype.logic_isOpen = function() {
        return this.isOpen
      }, e.prototype.logic_rwdTask = function() {
        if (this.isGetAllRwd) return !1;
        if (this.ctrl.getOpenDays() < this.day) return !1;
        for (var t = !1, e = this.gMgr.roadGrowCtrl.getTasksByDay(this.day), r = 0, i = e.length; r < i; r++) {
          var n = e[r],
            o = n.cfg,
            a = n.progress >= o.value;
          if (!n.recv && a) {
            t = !0;
            break
          }
        }
        return t
      }, e
    }(t.RedCtrl_G);
    t.Red_roadGrowItem = i, s(i.prototype, "G.Red_roadGrowItem")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.doEnter = function() {
        var t = this;
        if (t._checkOpen(), !t._isOpen) {
          var e = t.gMgr;
          t.onEmitter(e.usrCtrl, "lvl", t._checkOpen), t.onEmitter(e.taskCtrl_main, "curTaskId", t._checkOpen)
        }
        var i = [];
        t.register("benefitBox.draw", {
          type: 4,
          logicName: "logic_draw",
          logicEvent: "BenefitBoxDraw",
          logicEmitter: r.emitter
        }), i.push(t.genCndItem("benefitBox.draw")), t.register("benefitBox.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, i)
        })
      }, i.prototype._checkOpen = function() {
        var t = this,
          e = t._isOpen;
        e || (e = t._isOpen = t.gMgr.sysOpenCtrl.isOpen("sys_benefitBox")) && t.doAll()
      }, i.prototype.logic_draw = function() {
        var t = this;
        if (!t._isOpen) return !1;
        var e = t.gMgr.benefitBoxCtrl.getBenefitBoxInfo(),
          i = e.drawCnt,
          n = r.D.getMCfg("c_benefitBox");
        if (i < n.$boxMax && e.resetCntTime) {
          var o = r.DATE.addSeconds(r.DATE.date(e.resetCntTime), n.$boxCd),
            a = r.DATE.minus(o, r.DATE.date()) + 1e3;
          t._cdTid && r.clearTimeout(t._cdTid), t._cdTid = r.setTimeout((function() {
            t.doLogicRed("benefitBox.draw")
          }), t, a)
        }
        return i > 0
      }, i.prototype.logic_share = function() {
        return !!this._isOpen && t.UT.isCanShare(12)
      }, i
    }(t.RedCtrl_G);
    t.Red_benefitBox = e, s(e.prototype, "G.Red_benefitBox")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function(t) {
        var e = this;
        e._checkOpen(), e._isOpen ? e._registerRed() : e.gMgr.taskCtrl_main.on("curTaskId", e._onLvlUp, e)
      }, e.prototype._registerRed = function() {
        this._isRegisted = !0, this.register("task.dly", {
          type: 4,
          logicName: "logic_dly",
          logicEvent: "RefTaskRed_Dly",
          logicEmitter: r.emitter
        }), this.register("task.week", {
          type: 4,
          logicName: "logic_week",
          logicEvent: "RefTaskRed_Dly",
          logicEmitter: r.emitter
        });
        var t = [this.genCndItem("task.dly"), this.genCndItem("task.week")];
        this.register("task.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, t)
        })
      }, e.prototype._checkOpen = function() {
        this._isOpen = this.gMgr.sysOpenCtrl.isOpen("sys_dailyTask")
      }, e.prototype._onLvlUp = function() {
        var t = this;
        t._checkOpen(), t._isOpen && !t._isRegisted && (t._registerRed(), t.doLogicRed("task.dly"), t.doLogicRed("task.week"), t.gMgr.taskCtrl_main.off("curTaskId", t._onLvlUp, t))
      }, e.prototype.logic_dly = function() {
        var t = this;
        if (!t._isOpen) return !1;
        if (t._delayCb_dly) return t._delayCb_dly = !1, t._isRed_dly;
        var e = !1,
          i = !1;
        return t.gMgr.taskCtrl_dly_pro.getTaskInfo((function(n) {
          var o = 1e3 + r.DATE.minus(t.gMgr.taskCtrl_dly_pro.getNextDayDate(), r.DATE.date(), "ms", "ceil");
          r.setTimeout((function() {
            r.emitter.emit("RefTaskRed_Dly")
          }), o);
          for (var a = r.D.getMCfg("c_task_dly"), s = 0, c = a.$boxes.length; s < c; s++) {
            var l = a.$boxes[s][0];
            if (n.score >= l && !n.boxes[s]) return void(e ? (t._delayCb_dly = !0, t._isRed_dly = !0, r.emitter.emit("RefTaskRed_Dly")) : i = !0)
          }
          t.gMgr.taskCtrl_dly_pro.getTaskList((function(n) {
            for (var o = 0, a = n.length; o < a; o++)
              if (1 == n[o].status) return void(e ? (t._delayCb_dly = !0, t._isRed_dly = !0, r.emitter.emit("RefTaskRed_Dly")) : i = !0)
          }))
        })), e = !0, i
      }, e.prototype.logic_week = function() {
        var t = this;
        if (!t._isOpen) return !1;
        if (t._delayCb_week) return t._delayCb_week = !1, t._isRed_week;
        var e = !1;
        return t.gMgr.taskCtrl_week.getTaskInfo((function(e) {
          var i = 1e3 + r.DATE.minus(t.gMgr.taskCtrl_week.getNextMonDayDate(), r.DATE.date(), "ms", "ceil");
          r.setTimeout((function() {
            r.emitter.emit("RefTaskRed_Dly")
          }), i)
        })), t.gMgr.taskCtrl_week.getTaskList((function(t) {
          for (var r = 0, i = t.length; r < i; r++)
            if (1 == t[r].status) return e = !0, !0
        })), e
      }, e
    }(t.RedCtrl_G);
    t.Red_task = e, s(e.prototype, "G.Red_task")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function o() {
        var t = this;
        return (t = e.apply(this, arguments) || this)._isFirst = !0, t._hasRegisterAll = !1, t
      }
      return c(o, e), o.prototype.doEnter = function() {
        var t = this;
        t.onEmitter(t.gMgr.fmlMbCtrl, r.Emitter.ON_DATA, t._updateData), t.onEmitter(t.gMgr.fmlMbCtrl, "bldCountMap", t._checkBuildRed), t.onEmitter(t.gMgr.fmlFlowerShareCtrl, "slotMap", t._checkShareRed), t.onEmitter(r.emitter, "RefreshOnZero", t._checkShareRed), t.onEmitter(t.gMgr.fmlMbCtrl, "fid", t._fmlChange), r.RED.mgr.watch("fmlHall", "newApply", this._applyChange, t), t.onEmitter(r.emitter, "FmlTitleChg", (function() {
          t.setRed("fmlExt.title", !0)
        }))
      }, o.prototype._updateData = function() {
        var t = this;
        if (t._isFirst && (t._isFirst = !1, t.registerAll(), (t.gMgr.fmlCtrl.d.applyL || []).length > 0)) {
          var e = t.gMgr.fmlMbCtrl.d.pos,
            i = r.D.get("c_fmlPos", e);
          if (i && i.p_apply) {
            var n = r.RED.mgr.get("fmlHall");
            n && n.setRed("newApply", !0)
          }
        }
      }, o.prototype._checkBuildRed = function() {
        this.doLogicRed("fmlExt.build")
      }, o.prototype._checkShareRed = function() {
        this.doLogicRed("fmlExt.share")
      }, o.prototype.registerAll = function() {
        var t = this;
        if (t.gMgr.fmlCtrl.d.id && !t._hasRegisterAll) {
          t._hasRegisterAll = !0, t.register("fmlExt.build", {
            type: 4,
            logicName: "logic_fmlBuild"
          }), t.register("fmlExt.share", {
            type: 4,
            logicName: "logic_fmlShare"
          }, !0);
          var e = [];
          r.D.each("c_fmlTitle", (function(r) {
            var i = t.mgr.createCtrl(n, "fmlTitleItem_" + r.id, (function(t) {
              t.cfg = r
            }));
            e.push(i.genCndItem("fmlExt.titleItem"))
          })), t.register("fmlExt.title", {
            type: 1,
            cnd: r.CND.Cnd.create(!1, e)
          });
          var o = [];
          r.D.each("c_fmlLand", (function(e) {
            var r = t.mgr.createCtrl(i, "fmlLandItem_" + e.id, (function(t) {
              t.cfg = e
            }));
            o.push(r.genCndItem("fmlExt.plantLandItem"))
          })), t.register("fmlExt.plant", {
            type: 1,
            cnd: r.CND.Cnd.create(!1, o)
          });
          var a = r.RED.mgr.get("fmlHall");
          t.register("fmlExt.fmlHall", {
            type: 1,
            cnd: r.CND.Cnd.create(!1, [a.genCndItem("newApply"), t.genCndItem("fmlExt.title")])
          });
          var s = [];
          s.push(t.genCndItem("fmlExt.fmlHall")), s.push(t.genCndItem("fmlExt.build")), s.push(t.genCndItem("fmlExt.plant")), s.push(t.genCndItem("fmlExt.share")), s.push(t.genCndItem("fmlExt.title")), t.register("fmlExt.all", {
            type: 1,
            cnd: r.CND.Cnd.create(!1, s)
          }, !0)
        }
      }, o.prototype._fmlChange = function() {
        var t = this;
        t.gMgr.fmlMbCtrl.d.fid ? t.registerAll() : (t._hasRegisterAll = !1, t.unRegisterAll())
      }, o.prototype._applyChange = function() {
        var t = r.RED.mgr.get("fmlHall");
        if (t && t.isRed("newApply")) {
          var e = this.gMgr.fmlMbCtrl.d.pos,
            i = r.D.get("c_fmlPos", e);
          i && i.p_apply || t.setRed("newApply", !1)
        }
      }, o.prototype.logic_fmlBuild = function() {
        var t = this.gMgr.fmlMbCtrl;
        if (!t) return !1;
        if (!t.hasFml()) return !1;
        var e = r.D.getMCfg("c_fmlBld"),
          i = t.bldCountMap;
        return e.$dailyCountMap[2] > (i[2] || 0) + (i[3] || 0)
      }, o.prototype.logic_fmlShare = function() {
        for (var e = r.D.getMCfg("c_fmlFlowerShare"), i = this.gMgr.fmlFlowerShareCtrl.getSlotMap(), n = !1, o = 0, a = e.$shareMax; o < a; o++) {
          var s = i[o + 1];
          if (s && s.shareStartTime) {
            n = t.UT.calIsRefresh(s.shareStartTime);
            break
          }
        }
        return n
      }, o
    }(t.RedCtrl_G);
    t.Red_fmlExt = e, s(e.prototype, "G.Red_fmlExt");
    var i = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function() {
        this.ctrl = this.gMgr.fmlLandCtrl, this.onEmitter(this.gMgr.fmlMbCtrl, "fid", this._fmlChange), this.onEmitter(this.ctrl, "FmlLandUpGrade", this._onFmlLandUpGrade), this.onEmitter(this.ctrl, "FmlLandHarvest", this._onFmlLandHarvest), this.onEmitter(this.ctrl, "FmlLandOpen", this._fmlLandOpen), this.onEmitter(this.ctrl, "FmlLandPlant", this._fmlLandPlant), this._landId = this.cfg.id, this._unlockCost = this.cfg.unlockCost, this.register("fmlExt.plantLandHarvest", {
          type: 4,
          logicName: "logic_fmlLandHarvest"
        }), this.register("fmlExt.plantLandPlant", {
          type: 4,
          logicName: "logic_fmlLandPlant"
        }), this.register("fmlExt.plantLandItem", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [this.genCndItem("fmlExt.plantLandHarvest"), this.genCndItem("fmlExt.plantLandPlant")])
        })
      }, e.prototype._fmlChange = function() {
        var t = this;
        t.gMgr.fmlMbCtrl.d.fid || (r.clearTimeout(t._tid), t._tid = null, t.offEmitter(), t.unRegisterAll())
      }, e.prototype._onFmlLandUpGrade = function(t) {
        t === this._landId && this._checkHarvest()
      }, e.prototype._onFmlLandHarvest = function(t) {
        -1 !== t.indexOf(this._landId) && this._checkHarvest()
      }, e.prototype._fmlLandPlant = function(t) {
        -1 !== t.indexOf(this._landId) && (this._checkHarvest(), this.doLogicRed("fmlExt.plantLandPlant"))
      }, e.prototype._fmlLandOpen = function(t) {
        t === this._landId && this.doLogicRed("fmlExt.plantLandPlant")
      }, e.prototype._checkHarvest = function() {
        var t, e = this;
        r.clearTimeout(e._tid), e._tid = null;
        var i = e.gMgr.fmlLandCtrl.getLandById(e._landId),
          n = i && i.lvl || 0,
          o = r.D.get("c_fmlLandLvl", n),
          a = o.stock;
        if (((null == i ? void 0 : i.matureFlwCnt) || 0) >= a) e.setRed("fmlExt.plantLandHarvest", !0);
        else {
          e.setRed("fmlExt.plantLandHarvest", !1);
          var s = null !== (t = null == i ? void 0 : i.lastCalcTime) && void 0 !== t ? t : null == i ? void 0 : i.startTime,
            c = s ? r.DATE.addSeconds(r.DATE.date(s), o.time) : null;
          if (c) {
            var l = r.DATE.minus(c, r.DATE.date());
            e._tid = r.setTimeout(e._checkHarvest, e, l + 500)
          }
        }
      }, e.prototype.logic_fmlLandHarvest = function() {
        var t = this,
          e = t.gMgr.fmlLandCtrl.getLandById(t._landId);
        if (!e || !e.flwId) return !1;
        var i = e && e.lvl || 0,
          n = r.D.get("c_fmlLandLvl", i).stock,
          o = ((null == e ? void 0 : e.matureFlwCnt) || 0) >= n;
        return o || t._checkHarvest(), o
      }, e.prototype.logic_fmlLandOpen = function() {
        var t = !!this.gMgr.fmlLandCtrl.getLandById(this._landId),
          e = this.gMgr.fmlCtrl.d.lvl,
          r = this.cfg.unlockLvl,
          i = this._unlockCost;
        return !t && e >= r && this.gMgr.usrCtrl.getItemNum(i[0]) >= i[1]
      }, e.prototype.logic_fmlLandPlant = function() {
        var t = this.gMgr.fmlLandCtrl.getLandById(this._landId);
        return !!t && !t.flwId
      }, e
    }(t.RedCtrl_G);
    t.Red_fmlLandItem = i, s(i.prototype, "G.Red_fmlLandItem");
    var n = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.doEnter = function() {
        this.onEmitter(r.emitter, "FmlTitleRedChg", this._fmlTitleRedChg), this.onEmitter(this.gMgr.fmlMbCtrl, "pos", this._fmlChange), this.gMgr.fmlTitleMgr.on(t.FmlTitleMgr.ON_UPDATE_MB_MAP, this._fmlTitleChg, this), this.register("fmlExt.titleItem", {
          type: 4,
          logicName: "logic_fmlTitleItem"
        })
      }, i.prototype._fmlChange = function() {
        var e = this,
          r = e.gMgr.fmlMbCtrl.d.pos;
        (!e.gMgr.fmlMbCtrl.d.fid || 1 !== r && 2 !== r) && (e.offEmitter(), e.gMgr.fmlTitleMgr.off(t.FmlTitleMgr.ON_UPDATE_MB_MAP, e._fmlTitleChg, e), e.unRegisterAll())
      }, i.prototype._fmlTitleChg = function() {
        this.doLogicRed("fmlExt.titleItem")
      }, i.prototype._fmlTitleRedChg = function(t) {
        t && t.titleId == this.cfg.id && this.doLogicRed("fmlExt.titleItem")
      }, i.prototype.logic_fmlTitleItem = function() {
        var t = this.gMgr.fmlMbCtrl.d.pos;
        if (!this.gMgr.fmlMbCtrl.d.fid || 1 !== t && 2 !== t) return !1;
        var e = this.gMgr.gsStorage.get("fmlTitleRed") || {},
          r = this.cfg;
        if (r && r.id) {
          var i = !1,
            n = this.gMgr.fmlTitleMgr.getMb(r.id);
          return n && n.d && (i = (e[n.d.titleId] || 0) !== n.d.lvl), i
        }
      }, i
    }(t.RedCtrl_G);
    t.Red_fmlTitleItem = n, s(n.prototype, "G.Red_fmlTitleItem")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor = function() {
        this.redCtrlPropsMap = {}
      }, e.prototype.doEnter = function() {
        var t = this,
          e = t.gMgr.usrCtrl;
        t.onEmitter(e, "ON_ITEM_CHG", t._updateItem);
        for (var n = [], o = e.getBagItemArr(), a = function(e) {
            var a = o[e][0],
              s = r.D.get("c_item", a);
            if (!s || 1 != s.bType) return "continue";
            var c = t.mgr.createCtrl(i, "bagExtPropsItem_" + a, (function(t) {
              t.itemId = a
            }));
            n.push(c.genCndItem("bagExt.isGift")), t.redCtrlPropsMap[a] = c
          }, s = 0; s < o.length; s++) a(s);
        t.register("bagExt.props", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, n)
        }), t.register("bagExt.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [t.genCndItem("bagExt.props")])
        })
      }, e.prototype._updateItem = function(t) {
        for (var e in t) {
          var r = this.redCtrlPropsMap[e];
          r && this.gMgr.usrCtrl.getItemNum(e) < 1 && r.setRed("bagExt.isGift", !1)
        }
      }, e
    }(t.RedCtrl_G);
    t.Red_bagExt = e, s(e.prototype, "G.Red_bagExt");
    var i = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function() {
        this.register("bagExt.isGift", {
          type: 4,
          logicName: "logic_isGift"
        })
      }, e.prototype.logic_isGift = function() {
        return !!r.D.get("c_item", this.itemId).useType
      }, e
    }(t.RedCtrl_G);
    t.Red_bagExtPropsItem = i, s(i.prototype, "G.Red_bagExtPropsItem")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.doEnter = function() {
        var e = this,
          i = e.gMgr,
          n = e.gMgr.usrCtrl;
        e.onEmitter(n, "ON_ITEM_ADD", e._onItemAdd), e.onEmitter(e.gMgr.fmlMbCtrl, r.Emitter.ON_DATA, e._checkTask), e.onEmitter(e.gMgr.fmlRaceUsrRcdMgr, t.FmlRaceUsrRcdMgr.ON_UPDATE_MB_MAP, e._checkTask);
        var o = r.emitter;
        e.onEmitter(o, "FmlRaceStatusChg", e._checkStatus), e.onEmitter(o, "FmlRaceGameOver", e._checkStatus), e.onEmitter(o, "FmlRaceEnter", e._checkEnter), e.onEmitter(o, "FmlStatusChg", e._checkEnter), e.onEmitter(o, "fid", e._checkEnter), e.onEmitter(o, "FmlRaceGetRwd", (function() {
          e.doLogicRed("fmlRace.rwd")
        })), e.register("fmlRace.box", {
          type: 4,
          logicName: "logic_openBox",
          logicEvent: "raceBoxNum",
          logicEmitter: i.fmlMbCtrl
        }), e.register("fmlRace.rwd", {
          type: 4,
          logicName: "logic_canBuyAllRwd"
        }), e.register("fmlRace.enter", {
          type: 4,
          logicName: "logic_enter"
        }), e.register("fmlRace.task", {
          type: 4,
          logicName: "logic_task"
        }), e.register("fmlRace.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [e.genCndItem("fmlRace.enter"), e.genCndItem("fmlRace.task")])
        })
      }, i.prototype._checkStatus = function() {
        this._checkTask()
      }, i.prototype._checkEnter = function() {
        this.doLogicRed("fmlRace.enter")
      }, i.prototype._checkTask = function() {
        this.doLogicRed("fmlRace.task")
      }, i.prototype._onItemAdd = function(e) {
        e[t.D.m_c_fmlRace().$prizecost[0]] && this.doLogicRed("fmlRace.rwd")
      }, i.prototype.logic_openBox = function() {
        return this.gMgr.fmlMbCtrl.d.raceBoxNum > 0
      }, i.prototype.logic_enter = function() {
        var t = this.gMgr,
          e = !1;
        if (!t.fmlMbCtrl.hasFml()) return e;
        var r = t.fmlRaceMgr.getFmlRaceStage();
        if (r) {
          var i = r.batchId;
          if (i) {
            var n = t.gsStorage.get("fmlRaceData");
            n && n.batchId == i || (e = !0)
          }
        }
        return e
      }, i.prototype.logic_task = function() {
        var t = this,
          e = t.gMgr,
          i = !1,
          n = e.fmlRaceMgr.getFmlRaceStage();
        if (n && 2 == n.status) {
          var o = n.batchId,
            a = e.fmlRaceUsrRcdMgr.getMb(o);
          if (a) {
            var s = a.getTaskData();
            if (s && s.taskId) {
              s.finishCnt >= s.targetCnt && (i = !0);
              var c = r.DATE.minus(s.expireTime, r.DATE.date()) + 1e3;
              r.clearTimeout(t._eTimer), t._eTimer = r.setTimeout((function() {
                r.clearTimeout(t._eTimer), t._eTimer = null, r.emitter.emit("FmlRaceTaskTimeOut"), t._checkTask()
              }), c)
            }
          }
        }
        return i
      }, i.prototype.logic_canBuyAllRwd = function() {
        var e = this.gMgr.usrCtrl,
          r = t.D.m_c_fmlRace().$prizecost,
          i = r[0],
          n = 5 * r[1];
        return e.getItemNum(i) >= n
      }, i
    }(t.RedCtrl_G);
    t.Red_fmlRace = e, s(e.prototype, "G.Red_fmlRace")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function() {
        this.gMgr.storyMainCtrl.on("chapter", this._updateRed, this), this.gMgr.storyMainCtrl.on("sectionIdx", this._updateRed, this), this.gMgr.usrCtrl.on("ON_ITEM_CHG", this._onItemChgd, this), this.register("storyMain.storyUnlock", {
          type: 4,
          logicName: "logic_storyUnlock"
        })
      }, e.prototype._onItemChgd = function(t) {
        t[56] && this._updateRed()
      }, e.prototype._updateRed = function() {
        this.doLogicRed("storyMain.storyUnlock")
      }, e.prototype.logic_storyUnlock = function() {
        var t = this.gMgr.storyMainCtrl,
          e = t.d.chapter,
          i = t.d.sectionIdx,
          n = r.D.get("c_storyMainChapter", e);
        if (!n) return !1;
        var o = r.D.get("c_storyMainSection", n.sectionId[i]);
        return !!o && this.gMgr.usrCtrl.getItemNoEnough(o.cost)
      }, e
    }(t.RedCtrl_G);
    t.Red_storyMain = e, s(e.prototype, "G.Red_storyMain")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function() {
        var t = this,
          e = r.emitter;
        t.onEmitter(e, "ActOpen", (function(e) {
          6002 != e.menuId || t._actCtrl || (t.unRegisterAll(), t.registerAll())
        })), t.onEmitter(r.emitter, "ActClose", (function(e) {
          6002 == e.menuId && t._actCtrl && (t.unRegisterAll(), t.offEmitter(), t._actCtrl = null)
        }))
      }, e.prototype.registerAll = function() {
        var t = this._actCtrl = this.gMgr.actMgr.getActByTmpType(4001);
        t && (this.onEmitter(t, "score", this._updateData), this.onEmitter(t, "boxes", this._updateData), this.register("actHoney.all", {
          type: 4,
          logicName: "logic_rwd"
        }, !0))
      }, e.prototype._updateData = function() {
        this.doLogicRed("actHoney.all")
      }, e.prototype.logic_rwd = function() {
        var t = this.gMgr.actMgr.getActByTmpType(4001);
        if (!t) return !1;
        var e = this.gMgr.actTmpMgr.getMb(t.d.tmpId);
        if (!e) return !1;
        for (var r = e.d.boxes, i = t.d.score, n = t.d.boxes || [], o = !1, a = 0; a < r.length; a++) {
          var s = r[a],
            c = s[0];
          if (s[1] <= i && n.indexOf(c) < 0) {
            o = !0;
            break
          }
        }
        return o
      }, e
    }(t.RedCtrl_G);
    t.Red_actHoney = e, s(e.prototype, "G.Red_actHoney")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function() {
        var t = this,
          e = r.emitter;
        t.onEmitter(e, "ActOpen", (function(e) {
          e.menuId != t.menuId || t._actCtrl || (t.unRegisterAll(), t.registerAll())
        })), t.onEmitter(r.emitter, "ActClose", (function(e) {
          e.menuId == t.menuId && t._actCtrl && (t.unRegisterAll(), t.offEmitter(), t._actCtrl = null)
        }))
      }, e.prototype._onRefreshOnZero = function() {
        var t = this,
          e = t._actCtrl;
        e && 4 != e.getPhase(0) && e.refreshTask((function() {
          t.doLogicRed("actDraw.rwd")
        }))
      }, e.prototype.registerAll = function() {
        if (this._actCtrl = this.gMgr.actMgr.getActByTmpType(this.actTmpType)) {
          this.onEmitter(r.emitter, "RefreshOnZero", this._onRefreshOnZero);
          var t = [];
          this.register("actDraw.rwd", {
            type: 4,
            logicName: "logic_rwd",
            logicEmitter: r.emitter,
            logicEvent: "ActDrawSignRwd"
          }, !0), t.push(this.genCndItem("actDraw.rwd")), this.register("actDraw.open", {
            type: 4,
            logicName: "logic_open"
          }, !0), t.push(this.genCndItem("actDraw.open")), this.register("act.all", {
            type: 1,
            cnd: r.CND.Cnd.create(!1, t)
          }, !0)
        }
      }, e.prototype.enterDraw = function() {
        var t = this._actCtrl;
        t && (this.gMgr.gsStorage.set(this.gsStorageKey + "_" + t.d.batchId, 1), this.doLogicRed("actDraw.open"))
      }, e.prototype.logic_open = function() {
        var t = this._actCtrl;
        return !!t && !this.gMgr.gsStorage.get(this.gsStorageKey + "_" + t.d.batchId)
      }, e.prototype.logic_rwd = function() {
        var t = this._actCtrl;
        if (!t) return !1;
        var e = !1,
          r = t.taskRcdMgr.getMb(0);
        if (!r) return !1;
        for (var i = r.d.progress || {}, n = r.d.recvMap || {}, o = i[7] || 7, a = 0; a < 7; a++) {
          var s = a + 1;
          if (o >= s && !n[s]) {
            e = !0;
            break
          }
        }
        return e
      }, e
    }(t.RedCtrl_G);
    t.Red_actDraw = e, s(e.prototype, "G.Red_actDraw")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        var e = this;
        return (e = t.apply(this, arguments) || this).actTmpType = 5301, e.menuId = 1007, e.gsStorageKey = "actHalloween_firstEnter", e
      }
      return c(e, t), e
    }(t.Red_actDraw);
    t.Red_actHalloween = e, s(e.prototype, "G.Red_actHalloween")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        var e = this;
        return (e = t.apply(this, arguments) || this).actTmpType = 4801, e.menuId = 1005, e.gsStorageKey = "actQixi_firstEnter", e
      }
      return c(e, t), e
    }(t.Red_actDraw);
    t.Red_actQixi = e, s(e.prototype, "G.Red_actQixi")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function() {
        var t = this,
          e = r.emitter;
        t.onEmitter(e, "ActOpen", (function(e) {
          6007 != e.menuId || t._actCtrl || (t.unRegisterAll(), t.registerAll())
        })), t.onEmitter(r.emitter, "ActClose", (function(e) {
          6007 == e.menuId && t._actCtrl && (t.unRegisterAll(), t.offEmitter(), t._actCtrl = null)
        })), t.onEmitter(r.emitter, "RefreshOnZero", t._onRefreshOnZero)
      }, e.prototype._onRefreshOnZero = function() {
        var t = this._actCtrl;
        if (t) {
          var e = t.getPhase(0);
          this._isNotActive = 2 != e, this.doAll()
        }
      }, e.prototype.registerAll = function() {
        var t = this,
          e = t._actCtrl = t.gMgr.actMgr.getActByTmpType(4002);
        if (e) {
          t._isNotActive = 2 != e.getPhase(0);
          for (var i = e.taskRcdMgr, n = r.RED.mgr.get("actCyclicNote") || t.gMgr.createRedCtrl("actCyclicNote"), o = [], a = function(e) {
              var a = "task_" + e + "_taskCanRev";
              n.register(a, {
                type: 4,
                logicEmitter: i,
                logicEvent: r.BaseMgr.ON_UPDATE_MB_MAP,
                logicHandler: function(i) {
                  if (t._isNotActive) return !1;
                  var n = t.gMgr.actMgr.getActByTmpType(4002);
                  if (!n) return !1;
                  if (!t.gMgr.actTmpMgr.getMb(n.d.tmpId)) return !1;
                  var o = !1,
                    a = (((n.d.ext || {}).cyclicNote || {}).taskList || [])[e];
                  if (!a) return !1;
                  var s = r.D.get("c_actCyclicNote", a);
                  if (!s) return !1;
                  var c = n.taskRcdMgr.getMb(0),
                    l = {};
                  c && c.d.progress && (l = c.d.progress);
                  var u = l[a] || 0,
                    d = s.value;
                  return Math.min(u, d) >= d && (o = !0), o
                }
              }, !0), o.push(n.genCndItem(a))
            }, s = 0; s < 3; s++) a(s);
          for (var c = t.gMgr.actTmpMgr.getMb(e.d.tmpId).d.boxes || [], l = function(t, r) {
              var i = "box_" + t + "_boxCanRev";
              n.register(i, {
                type: 4,
                logicEmitter: e,
                logicEvents: ["boxes", "score"],
                logicHandler: function(r) {
                  var i = e.d.boxes || [];
                  c && c.length && Number(c[c.length - 1][1]);
                  var n = e.d.score || 0,
                    o = c[t],
                    a = Number(o[0]),
                    s = i.indexOf(a) > -1,
                    l = Number(o[1]);
                  return !s && n >= l
                }
              }, !0), o.push(n.genCndItem(i))
            }, u = 0, d = c.length; u < d; u++) l(u);
          t.register("actCyclicNote.all", {
            type: 1,
            cnd: r.CND.Cnd.create(!1, o)
          }, !0)
        }
      }, e
    }(t.RedCtrl_G);
    t.Red_actCyclicNote = e, s(e.prototype, "G.Red_actCyclicNote")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function() {
        var t = this,
          e = r.emitter;
        t.onEmitter(e, "ActOpen", (function(e) {
          6009 != e.menuId || t._actCtrl || (t.unRegisterAll(), t.registerAll())
        })), t.onEmitter(r.emitter, "ActClose", (function(e) {
          6009 == e.menuId && t._actCtrl && (t.unRegisterAll(), t.offEmitter(), t._actCtrl = null)
        }))
      }, e.prototype.registerAll = function() {
        var t = this._actCtrl = this.gMgr.actMgr.getActByTmpType(4004);
        if (t) {
          for (var e = r.RED.mgr.get("actCyclicVase") || this.gMgr.createRedCtrl("actCyclicVase"), i = [], n = this.gMgr.actTmpMgr.getMb(t.d.tmpId).d.boxes || [], o = function(r, o) {
              var a = "box_" + r + "_boxCanRev";
              e.register(a, {
                type: 4,
                logicEmitter: t,
                logicEvents: ["boxes", "score"],
                logicHandler: function(e) {
                  var i = t.d.boxes || [];
                  n && n.length && Number(n[n.length - 1][1]);
                  var o = t.d.score || 0,
                    a = n[r],
                    s = Number(a[0]),
                    c = i.indexOf(s) > -1,
                    l = Number(a[1]);
                  return !c && o >= l
                }
              }, !0), i.push(e.genCndItem(a))
            }, a = 0, s = n.length; a < s; a++) o(a);
          this.register("actCyclicVase.all", {
            type: 1,
            cnd: r.CND.Cnd.create(!1, i)
          }, !0)
        }
      }, e
    }(t.RedCtrl_G);
    t.Red_actCyclicVase = e, s(e.prototype, "G.Red_actCyclicVase")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function() {
        var t = this,
          e = r.emitter;
        t.onEmitter(e, "ActOpen", (function(e) {
          if (6008 == e.menuId && !t._actCtrl) {
            t.unRegisterAll();
            var r = t.gMgr,
              i = r.actMgr.getActByTmpType(4003);
            i && (t._actCtrl = i, r.actCyclicStoryCtrl.enter(i.d.batchId, t.registerAll, t))
          }
        })), t.onEmitter(e, "ActClose", (function(e) {
          6008 == e.menuId && t._actCtrl && (t.unRegisterAll(), t.offEmitter(), t._actCtrl = null)
        })), t.onEmitter(r.emitter, "RefreshOnZero", t._onRefreshOnZero)
      }, e.prototype._onRefreshOnZero = function() {
        var t = this._actCtrl;
        if (t) {
          var e = t.getPhase(0);
          this._isNotActive = 2 != e, this.doAll()
        }
      }, e.prototype.registerAll = function() {
        var t = this,
          e = t.gMgr,
          i = t._actCtrl;
        t._isNotActive = 2 != i.getPhase(0), t.register("actCyclicStory.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [t.genCndItem("actCyclicStory.rwd"), t.genCndItem("actCyclicStory.task")])
        }, !0), t.register("actCyclicStory.rwd", {
          type: 4,
          logicEmitter: i,
          logicEvents: ["score", "boxes"],
          logicHandler: function(t) {
            var r = e.actTmpMgr.getMb(i.d.tmpId);
            if (!r) return !1;
            for (var n = !1, o = r.d.boxes, a = i.d.score, s = i.d.boxes || [], c = 0; c < o.length; c++) {
              var l = o[c],
                u = l[0];
              if (a >= l[1] && -1 == s.indexOf(u)) {
                n = !0;
                break
              }
            }
            return n
          }
        }, !0), t.register("actCyclicStory.task", {
          type: 4,
          logicEmitter: i,
          logicEvents: ["ext"],
          logicHandler: function(e) {
            if (t._isNotActive) return !1;
            t._updateTime();
            var i = !1,
              n = t._getInfoMap();
            for (var o in n) {
              var a = n[o],
                s = r.D.get("c_actCyclicStory", a.orderId || 1),
                c = r.D.get("c_item", a.flowerId);
              if (a.validTime <= r.DATE.now() && c && t.usrCtrl.getItemNum(c.id) >= s.cost) {
                i = !0;
                break
              }
            }
            return i
          }
        }, !0), t.onEmitter(t.usrCtrl, "ON_ITEM_ADD", (function() {
          t.doLogicRed("actCyclicStory.task")
        }))
      }, e.prototype._getInfoMap = function() {
        var t = this._actCtrl;
        return ((t && t.d.ext || {}).cyclicStory || {}).orderInfo || {}
      }, e.prototype._updateTime = function() {
        var t = this;
        t._clearTimer();
        var e = t.getTime();
        e > 0 && (t._timeoutId = r.setTimeout((function() {
          t.doLogicRed("actCyclicStory.task")
        }), e))
      }, e.prototype._clearTimer = function() {
        r.clearInterval(this._timeoutId), this._timeoutId = null
      }, e.prototype.getTime = function() {
        var t = [],
          e = this._getInfoMap(),
          i = r.DATE.now();
        for (var n in e) {
          var o = e[n];
          o.validTime > i && t.push(o.validTime)
        }
        return t.length > 0 ? Math.min.apply(Math, t) - i : 0
      }, e
    }(t.RedCtrl_G);
    t.Red_actCyclicStory = e, s(e.prototype, "G.Red_actCyclicStory")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function n() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(n, e), n.prototype.doEnter = function() {
        var t = this,
          e = r.emitter;
        t.onEmitter(e, "ActOpen", (function(e) {
          6001 != e.menuId || t._actCtrl || (t.unRegisterAll(), t.registerAll())
        })), t.onEmitter(r.emitter, "ActClose", (function(e) {
          6001 == e.menuId && t._actCtrl && (t.unRegisterAll(), t.offEmitter(), t._actCtrl = null, t._likeNum = null)
        })), t.onEmitter(r.emitter, "RefreshOnZero", (function() {
          t.unRegisterAll(), t.registerAll(!0)
        })), t.onEmitter(r.emitter, "ActFlowerBattleEnterLayer", (function(e) {
          t._isInFlowerBattle = e.isEnter, t._likeNum = -1, t.doLogicRed("actFlowerBattle.vote"), t.gMgr.gsStorage.set(t._openStorgeKey, 1), t.doLogicRed("actFlowerBattle.open")
        }))
      }, n.prototype.registerAll = function(t) {
        void 0 === t && (t = !1);
        var e = this,
          i = e.gMgr,
          n = [],
          o = e._actCtrl = i.actMgr.getActByTmpType(4101);
        if (o) {
          var a = [];
          e.register("actFlowerBattle.rwdBox", {
            type: 4,
            logicName: "logic_rwdBox",
            logicEmitter: o,
            logicEvents: ["score", "boxes"]
          }), a.push(e.genCndItem("actFlowerBattle.rwdBox"));
          var s = o.taskRcdMgr.getMb(0);
          e.register("actFlowerBattle.task", {
            type: 4,
            logicName: "logic_task",
            logicEmitter: s,
            logicEvents: ["progress", "recvMap"]
          }), a.push(e.genCndItem("actFlowerBattle.task")), e.register("actFlowerBattle.task_all", {
            type: 1,
            cnd: r.CND.Cnd.create(!1, a)
          });
          var c = r.D.getMCfg("c_actFlowerBattle"); - 1 != e._likeNum && (e._likeNum = e.gMgr.usrCtrl.getItemNum(c.$itemId) || 0), e.register("actFlowerBattle.vote", {
            type: 4,
            logicName: "logic_vote",
            logicEmitter: r.emitter,
            logicEvent: "ActFlowerBattleArtChoose"
          }), e._openStorgeKey = e.usrCtrl.d.id + "_" + o.d.batchId, e.register("actFlowerBattle.open", {
            type: 4,
            logicName: "logic_open"
          }), e.register("actFlowerBattle.gift", {
            type: 4,
            logicName: "logic_gift",
            logicEmitter: o,
            logicEvents: ["giftRcd"]
          }), e.onEmitter(r.emitter, "ActFlowerBattleTotalDataChg", (function() {
            e.doLogicRed("actFlowerBattle.giftRcd")
          })), e.register("actFlowerBattle.giftRcd", {
            type: 4,
            logicName: "logic_giftRcd",
            logicEmitter: o,
            logicEvents: ["ext"]
          });
          var l = [];
          if (l.push(e.genCndItem("actFlowerBattle.gift")), l.push(e.genCndItem("actFlowerBattle.task_all")), e.register("actFlowerBattle.gift_all", {
              type: 1,
              cnd: r.CND.Cnd.create(!1, l)
            }), 2 == o.getPhase(0)) {
            var u = o.d.ems - r.DATE.now() + 1e3;
            r.clearTimeout(e._actEndTime), e._actEndTime = r.setTimeout((function() {
              r.clearTimeout(e._actEndTime), e.doAll()
            }), u)
          }
          n.push(e.genCndItem("actFlowerBattle.gift_all")), n.push(e.genCndItem("actFlowerBattle.vote")), n.push(e.genCndItem("actFlowerBattle.open")), i.actFlowerBattleCtrl.enter(o.d.batchId, (function() {
            if (r.emitter.emit("ActFlowerBattleAfterEnter"), !s) {
              var t = o.taskRcdMgr.getMb(0);
              e.unRegister("actFlowerBattle.task"), e.register("actFlowerBattle.task", {
                type: 4,
                logicName: "logic_task",
                logicEmitter: t,
                logicEvents: ["progress", "recvMap"]
              })
            }
            e.doAll()
          }), e, !1, t)
        } else r.clearTimeout(e._actEndTime);
        e.register("actFlowerBattle.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, n)
        }, !0)
      }, n.prototype.logic_rwdBox = function() {
        var t = this._actCtrl;
        if (!t) return !1;
        for (var e = this.gMgr, r = t.d.score || 0, i = e.actTmpMgr.getMb(t.d.tmpId), n = i && i.d.boxes || [], o = t.d.boxes || [], a = 0, s = n.length; a < s; a++) {
          var c = n[a],
            l = Number(c[0]),
            u = Number(c[1]),
            d = o.indexOf(l) > -1;
          if (r >= u && !d) return !0
        }
        return !1
      }, n.prototype.logic_task = function() {
        if (!this._actCtrl) return !1;
        for (var t = this.gMgr.actFlowerBattleCtrl.getTaskItemList(4101), e = 0, r = t.length; e < r; e++) {
          var i = t[e];
          if (1 == i.status && i.finish >= i.value) return !0
        }
        return !1
      }, n.prototype.logic_vote = function() {
        if (this._isInFlowerBattle) return !1;
        var t = this._actCtrl;
        return !(!t || 2 != t.getPhase(0)) && !!this.gMgr.actFlowerBattleCtrl.getFlowerArtId() && this._likeNum > 0
      }, n.prototype.logic_open = function() {
        return !!this._actCtrl && !this.gMgr.gsStorage.get(this._openStorgeKey)
      }, n.prototype.logic_gift = function() {
        var e = this._actCtrl;
        if (!e) return !1;
        if (2 != e.getPhase(0)) return !1;
        var r = this.gMgr.actTmpMgr.getMb(e.d.tmpId),
          n = r && r.d.gift || [],
          o = n.length,
          a = this.gMgr.actFlowerBattleCtrl.getCurGiftId();
        if (!a || a > o) return !1;
        var s = n[a - 1];
        if (!s) return !1;
        var c = s.payType,
          l = s.price,
          u = !1;
        return c === i.ActGiftPayType.dmd ? u = !l : c === i.ActGiftPayType.video && (u = !!t.UT.isCanAd(17) || !l), u
      }, n.prototype.logic_giftRcd = function() {
        return !!this._actCtrl && !!this.gMgr.actFlowerBattleCtrl.getHasUnReadGiftRcd()
      }, n
    }(t.RedCtrl_G);
    t.Red_actFlowerBattle = e, s(e.prototype, "G.Red_actFlowerBattle")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.doEnter = function() {
        var t = this,
          e = r.emitter;
        t.onEmitter(e, "ActOpen", (function(e) {
          1006 != e.menuId || t._hasRegister || (t._hasRegister = !0, t.unRegisterAll(), t.registerAll())
        })), t.onEmitter(e, "ActClose", (function(e) {
          1006 == e.menuId && t._hasRegister && (t._hasRegister = !1, t.unRegisterAll(), t.offEmitter(), t._clear())
        })), t.onEmitter(e, "RefreshOnZero", (function() {
          var e = t._actPaperCtrl;
          e && t.gMgr.actPaperCtrl.enter(e.d.batchId, (function() {
            r.emitter.emit("ActPaperAfterEnter"), t.doLogicRed("paper.task")
          })), t._actAutumnCtrl && t.doLogicRed("autumn.draw")
        }))
      }, i.prototype.registerAll = function() {
        this.registerPaper(), this.registerAutumn(), this.registerDragon(), this.registerSign();
        var t = [this.genCndItem("paper.all"), this.genCndItem("autumn.all"), this.genCndItem("dragon.all"), this.genCndItem("sign.all")];
        this.register("act.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, t)
        }, !0)
      }, i.prototype._clear = function() {
        this._actPaperCtrl = null, this._actAutumnCtrl = null, this._actDragonCtrl = null
      }, i.prototype.registerPaper = function() {
        var t = this,
          e = [],
          i = t._actPaperCtrl = t.gMgr.actMgr.getActByTmpType(5201);
        if (i) {
          t.register("paper.item", {
            type: 4,
            logicName: "logic_paperItem",
            logicEmitter: i,
            logicEvent: "bag"
          }, !0), e.push(t.genCndItem("paper.item")), t.onEmitter(r.emitter, "ActPaperTaskRecv", (function() {
            t.doLogicRed("paper.task")
          }));
          var n = i.taskRcdMgr.getMb(0);
          if (t.register("paper.task", {
              type: 4,
              logicName: "logic_paperTask",
              logicEmitter: n,
              logicEvents: ["progress"]
            }, !0), e.push(t.genCndItem("paper.task")), 4 != i.getPhase(0)) {
            var o = i.d.ems,
              a = o + i.d.duration_after,
              s = r.DATE.now(),
              c = o - s + 1e3,
              l = a - s + 1e3;
            r.clearTimeout(t._actPaperVsbEndTid), t._actPaperVsbEndTid = r.setTimeout((function() {
              t.doLogicRed("paper.item")
            }), l), c > 0 && (r.clearTimeout(t._actPaperEndTid), t._actPaperEndTid = r.setTimeout((function() {
              t.doLogicRed("paper.task")
            }), c))
          }
        }
        t.register("paper.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, e)
        }, !0)
      }, i.prototype.logic_paperItem = function() {
        var e = this._actPaperCtrl;
        return 4 != (e && e.getPhase(0)) && !!(e && e.d.bag || {})[t.D.m_c_actPaper().$itemId]
      }, i.prototype.logic_paperTask = function() {
        var t = this._actPaperCtrl;
        if (!t) return !1;
        if (2 != t.getPhase(0)) return !1;
        for (var e = t.taskRcdMgr.getMb(0), r = e && e.d.recvMap || {}, i = r[-3] ? 1 : 0, n = this.gMgr.actPaperCtrl.getTaskItemList(5201) || [], o = !1, a = 0, s = n.length; a < s; a++) {
          var c = n[a];
          if (1 == c.status) {
            o = !0;
            break
          }
          1 != c.status && 3 != c.status || i++
        }
        return o || (o = !r[-2] && i == n.length + 1), o
      }, i.prototype.registerAutumn = function() {
        var t = this,
          e = [],
          i = t._actAutumnCtrl = t.gMgr.actMgr.getActByTmpType(5101);
        if (i && (t.onEmitter(r.emitter, "AutumnDrawRedUpdate", (function() {
            t.doLogicRed("autumn.draw")
          })), t.onEmitter(r.emitter, "AutumnBoxRedUpdate", (function() {
            t._updateAutumnTotalDraw()
          })), t.register("autumn.draw", {
            type: 4,
            logicName: "logic_autumnDraw",
            logicEmitter: i,
            logicEvent: "bag"
          }, !0), e.push(t.genCndItem("autumn.draw")), t.register("autumn.box", {
            type: 4,
            logicName: "logic_autumnBox"
          }), e.push(t.genCndItem("autumn.box")), t._updateAutumnTotalDraw(), t._autumnBoxTimer = r.setInterval((function() {
            t._updateAutumnTotalDraw()
          }), 3e5), 4 != i.getPhase(0))) {
          var n = i.d.ems + i.d.duration_after - r.DATE.now() + 1e3;
          r.clearTimeout(t.actAutumnEndTid), t.actAutumnEndTid = r.setTimeout((function() {
            t._clearAutumnBoxTimer(), t.doLogicRed("autumn.draw"), t.doLogicRed("autumn.box")
          }), n)
        }
        t.register("autumn.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, e)
        })
      }, i.prototype._updateAutumnTotalDraw = function() {
        var t = this,
          e = t._actAutumnCtrl;
        if (e) {
          var r = e.d.batchId;
          t.gMgr.actTotalStatMgr.getStat(r, (function(e) {
            t._curScore = e || 0, t.doLogicRed("autumn.box")
          }), t, !1)
        }
      }, i.prototype.logic_autumnDraw = function() {
        var e = this._actAutumnCtrl;
        if (!e || e && 2 != e.getPhase(0)) return !1;
        var r = e.d.bag,
          i = this.gMgr.actAutumnCtrl.hasFreeTimes(),
          n = t.D.m_c_actAutumn25().$itemId;
        return i || r["" + n] > 0
      }, i.prototype.logic_autumnBox = function() {
        var t = this,
          e = t._actAutumnCtrl;
        if (!e || e && 2 != e.getPhase(0)) return t._clearAutumnBoxTimer(), !1;
        var i = e.d,
          n = i.boxes,
          o = i.bms,
          a = i.tmpId;
        if (n || (n = []), n.length >= 3) return t._clearAutumnBoxTimer(), !1;
        var s = t.gMgr.actTmpMgr.getMb(a);
        if (!s) return !1;
        for (var c = s.d.boxes, l = Math.abs(r.DATE.getSensoryDays(r.DATE.date(), r.DATE.date(o))) + 1, u = t._curScore, d = 0, p = c.length; d < p; d++) {
          var g = c[d],
            f = Number(g[0]),
            h = Number(g[1]);
          if (l >= f && u >= h && -1 == n.indexOf(f)) return !0
        }
        return !1
      }, i.prototype._clearAutumnBoxTimer = function() {
        r.clearInterval(this._autumnBoxTimer), this._autumnBoxTimer = null
      }, i.prototype.registerDragon = function() {
        var t = this,
          e = [],
          i = t._actDragonCtrl = t.gMgr.actMgr.getActByTmpType(4901);
        i && (t.register("dragon.enter", {
          type: 4,
          logicName: "logic_dragonEnter"
        }, !0), e.push(t.genCndItem("dragon.enter")), t.register("dragon.draw1", {
          type: 4,
          logicName: "logic_dragonDraw1",
          logicEmitter: i,
          logicEvent: "bag"
        }, !0), t.register("dragon.draw10", {
          type: 4,
          logicName: "logic_dragonDraw10",
          logicEmitter: i,
          logicEvent: "bag"
        }, !0), t.register("dragon.draw", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [t.genCndItem("dragon.draw1"), t.genCndItem("dragon.draw10")])
        }, !0), e.push(t.genCndItem("dragon.draw")), t.register("dragon.box", {
          type: 4,
          logicName: "logic_dragonBox",
          logicEmitter: i,
          logicEvents: ["score", "boxes"]
        }, !0), e.push(t.genCndItem("dragon.box")), t._setActTimer_dragon()), t.register("dragon.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, e)
        }, !0)
      }, i.prototype._setActTimer_dragon = function() {
        var t = this,
          e = t._actDragonCtrl;
        if (e) {
          var i = e.getPhase(0),
            n = function(e) {
              var i = r.DATE.now();
              r.clearTimeout(t._actDragonTid), t._actDragonTid = r.setTimeout((function() {
                t.doLogicRed("dragon.enter"), t.doLogicRed("dragon.draw1"), t.doLogicRed("dragon.draw10"), t.doLogicRed("dragon.box"), t.doLogicRed("sign.rwd"), t._setActTimer_dragon()
              }), (e || i) - i + 1e3)
            };
          i < 3 ? n(e.d.ems) : i < 4 && n(e.d.ems + e.d.duration_after)
        }
      }, i.prototype.dragonEnter = function() {
        var t = this,
          e = t._actDragonCtrl;
        e && (t.gMgr.gsStorage.set("firstEnter_" + e.d.tmpType + "_" + e.d.batchId, 1), t.doLogicRed("dragon.enter"))
      }, i.prototype.logic_dragonEnter = function() {
        var t = this._actDragonCtrl;
        return !(!t || t.getPhase(0) > 2 || this.gMgr.gsStorage.get("firstEnter_" + t.d.tmpType + "_" + t.d.batchId))
      }, i.prototype.logic_dragonDraw1 = function() {
        return this.getDrawRed(1)
      }, i.prototype.logic_dragonDraw10 = function() {
        return this.getDrawRed(10)
      }, i.prototype.getDrawRed = function(t) {
        var e = this._actDragonCtrl;
        return !!e && !(e.getPhase(0) > 2) && e.getBagItem(1309) >= t
      }, i.prototype.logic_dragonBox = function() {
        var t = this._actDragonCtrl;
        if (!t) return !1;
        if (4 == t.getPhase(0)) return !1;
        for (var e = !1, r = this.gMgr.actTmpMgr.getMb(t.d.tmpId).d.boxes || [], i = r.length, n = t.d.boxes || [], o = t.d.score || 0, a = 0; a < i; a++) {
          var s = r[a],
            c = Number(s[0] || 0),
            l = Number(s[1] || 0);
          if (!(n.indexOf(c) > -1) && o >= l) {
            e = !0;
            break
          }
        }
        return e
      }, i.prototype.registerSign = function() {
        var t = this,
          e = [],
          i = t._actDragonCtrl;
        if (i) {
          var n = i.taskRcdMgr.getMb(0);
          t.register("sign.rwd", {
            type: 4,
            logicName: "logic_signRwd",
            logicEmitter: n,
            logicEvents: ["progress", "recvMap"]
          }, !0), e.push(t.genCndItem("sign.rwd"))
        }
        t.register("sign.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, e)
        }, !0)
      }, i.prototype.logic_signRwd = function() {
        var t = this._actDragonCtrl;
        if (!t) return !1;
        if (4 == t.getPhase(0)) return !1;
        for (var e = !1, r = this.gMgr.actTmpMgr.getMb(t.d.tmpId).d.tasks[0].items.length, i = t.taskRcdMgr.getMb(0), n = i && i.d.recvMap || {}, o = i && i.d.progress || {}, a = !n[r] && o[r] || r, s = 0; s < r; s++) {
          var c = s + 1;
          if (!n[c] && a >= c) {
            e = !0;
            break
          }
        }
        return e
      }, i
    }(t.RedCtrl_G);
    t.Red_actNational2025 = e, s(e.prototype, "G.Red_actNational2025")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function() {
        var t = this,
          e = t.gMgr,
          i = r.emitter;
        t.onEmitter(i, "ActOpen", (function(e) {
          1008 != e.menuId || t._hasRegister || (t._hasRegister = !0, t.unRegisterAll(), t.registerAll())
        })), t.onEmitter(i, "ActClose", (function(e) {
          1008 == e.menuId && t._hasRegister && (t._hasRegister = !1, t.unRegisterAll(), t.offEmitter(), t._clear())
        })), t.onEmitter(i, "RefreshOnZero", (function() {
          var r = t._actFeastGameCtrl;
          r && e.actFeastGameCtrl.enter(r.d.batchId, (function() {
            t.doLogicRed("game.task")
          }))
        }))
      }, e.prototype.registerAll = function() {
        this.registerGame(), this.registerDraw(), this.registerSign();
        var t = [this.genCndItem("game.all"), this.genCndItem("draw.all"), this.genCndItem("sign.all")];
        this.register("act.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, t)
        }, !0)
      }, e.prototype._clear = function() {
        this._actFeastCtrl = null, this._actFeastGameCtrl = null
      }, e.prototype.registerGame = function() {
        var t = this,
          e = [],
          i = t._actFeastGameCtrl = t.gMgr.actMgr.getActByTmpType(5202);
        if (i) {
          t.register("game.item", {
            type: 4,
            logicName: "logic_gameItem",
            logicEmitter: i,
            logicEvent: "bag"
          }, !0), e.push(t.genCndItem("game.item"));
          var n = i.taskRcdMgr.getMb(0);
          t.register("game.task", {
            type: 4,
            logicName: "logic_gameTask",
            logicEmitter: n,
            logicEvents: ["progress", "recvMap"]
          }, !0), e.push(t.genCndItem("game.task")), t.register("game.box", {
            type: 4,
            logicName: "logic_gameBox",
            logicEmitter: i,
            logicEvents: ["score", "boxes"]
          }, !0), e.push(t.genCndItem("game.box")), t._setActTimer_game()
        }
        t.register("game.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, e)
        }, !0)
      }, e.prototype._setActTimer_game = function() {
        var t = this,
          e = t._actFeastGameCtrl;
        if (e) {
          var i = e.getPhase(0),
            n = function(e) {
              var i = r.DATE.now();
              r.clearTimeout(t._actFeastGameTid), t._actFeastGameTid = r.setTimeout((function() {
                t.doLogicRed("game.item"), t.doLogicRed("game.task"), t.doLogicRed("game.box"), t._setActTimer_game()
              }), (e || i) - i + 1e3)
            };
          i < 3 ? n(e.d.ems) : i < 4 && n(e.d.ems + e.d.duration_after)
        }
      }, e.prototype.logic_gameItem = function() {
        var t = this._actFeastGameCtrl;
        return !!t && 4 != t.getPhase(0) && t.getBagItem(1335) >= 1
      }, e.prototype.logic_gameTask = function() {
        var t = this._actFeastGameCtrl;
        if (!t) return !1;
        if (4 == t.getPhase(0)) return !1;
        for (var e = !1, r = t.taskRcdMgr.getMb(0), i = r && r.d.progress || {}, n = r && r.d.recvMap || {}, o = this.gMgr.actTmpMgr.getMb(t.d.tmpId).d.tasks[0].items, a = 0, s = 0; s < o.length; s++) {
          var c = o[s],
            l = Number(c[0] || 0),
            u = Number(c[2] || 0),
            d = i[l] || 0;
          if (n[l]) d = u, a++;
          else if (d >= u) {
            e = !0, a++;
            break
          }
        }
        return n[-3] && a++, e || (e = !n[-2] && a >= o.length + 1), e
      }, e.prototype.logic_gameBox = function() {
        var t = this._actFeastGameCtrl;
        if (!t) return !1;
        if (4 == t.getPhase(0)) return !1;
        for (var e = !1, r = this.gMgr.actTmpMgr.getMb(t.d.tmpId).d.boxes || [], i = r.length, n = t.d.boxes || [], o = t.d.score || 0, a = 0; a < i; a++) {
          var s = r[a],
            c = Number(s[0] || 0),
            l = Number(s[1] || 0);
          if (!(n.indexOf(c) > -1) && o >= l) {
            e = !0;
            break
          }
        }
        return e
      }, e.prototype.registerDraw = function() {
        var t = this,
          e = [],
          i = t._actFeastCtrl = t.gMgr.actMgr.getActByTmpType(5302);
        i && (t.register("draw.enter", {
          type: 4,
          logicName: "logic_drawEnter"
        }, !0), e.push(t.genCndItem("draw.enter")), t.register("draw.item1", {
          type: 4,
          logicName: "logic_drawItem1",
          logicEmitter: i,
          logicEvent: "bag"
        }, !0), t.register("draw.item10", {
          type: 4,
          logicName: "logic_drawItem10",
          logicEmitter: i,
          logicEvent: "bag"
        }, !0), t.register("draw.item", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [t.genCndItem("draw.item1"), t.genCndItem("draw.item10")])
        }, !0), e.push(t.genCndItem("draw.item")), t._setActTimer_draw()), t.register("draw.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, e)
        }, !0)
      }, e.prototype._setActTimer_draw = function() {
        var t = this,
          e = t._actFeastCtrl;
        if (e) {
          var i = e.getPhase(0),
            n = function(e) {
              var i = r.DATE.now();
              r.clearTimeout(t._actFeastTid), t._actFeastTid = r.setTimeout((function() {
                t.doLogicRed("draw.enter"), t.doLogicRed("draw.item1"), t.doLogicRed("draw.item10"), t.doLogicRed("sign.rwd"), t._setActTimer_draw()
              }), (e || i) - i + 1e3)
            };
          i < 3 ? n(e.d.ems) : i < 4 && n(e.d.ems + e.d.duration_after)
        }
      }, e.prototype.logic_drawEnter = function() {
        var t = this._actFeastCtrl;
        return !(!t || t.getPhase(0) > 2 || this.gMgr.gsStorage.get(this._getStorageKey("firstEnter", t.d.tmpType, t.d.batchId)))
      }, e.prototype._getStorageKey = function(t, e, r) {
        return t + "_" + e + "_" + r
      }, e.prototype.drawEnter = function() {
        var t = this,
          e = t._actFeastCtrl;
        e && (t.gMgr.gsStorage.set(t._getStorageKey("firstEnter", e.d.tmpType, e.d.batchId), 1), t.doLogicRed("draw.enter"))
      }, e.prototype.logic_drawItem1 = function() {
        return this.getDrawRed(1)
      }, e.prototype.logic_drawItem10 = function() {
        return this.getDrawRed(10)
      }, e.prototype.getDrawRed = function(t) {
        var e = this._actFeastCtrl;
        return !!e && !(e.getPhase(0) > 2) && e.getBagItem(1334) >= t
      }, e.prototype.registerSign = function() {
        var t = this,
          e = [],
          i = t._actFeastCtrl;
        if (i) {
          var n = i.taskRcdMgr.getMb(0);
          t.register("sign.rwd", {
            type: 4,
            logicName: "logic_signRwd",
            logicEmitter: n,
            logicEvents: ["progress", "recvMap"]
          }, !0), e.push(t.genCndItem("sign.rwd"))
        }
        t.register("sign.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, e)
        }, !0)
      }, e.prototype.logic_signRwd = function() {
        var t = this._actFeastCtrl;
        if (!t) return !1;
        if (4 == t.getPhase(0)) return !1;
        for (var e = !1, r = this.gMgr.actTmpMgr.getMb(t.d.tmpId).d.tasks[0].items.length, i = t.taskRcdMgr.getMb(0), n = i && i.d.recvMap || {}, o = i && i.d.progress || {}, a = !n[r] && o[r] || r, s = 0; s < r; s++) {
          var c = s + 1;
          if (!n[c] && a >= c) {
            e = !0;
            break
          }
        }
        return e
      }, e
    }(t.RedCtrl_G);
    t.Red_actFeast = e, s(e.prototype, "G.Red_actFeast")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function() {
        var t = this,
          e = r.emitter;
        t.onEmitter(e, "ActOpen", (function(e) {
          6014 != e.menuId || t._actCtrl || (t.unRegisterAll(), t.registerAll())
        })), t.onEmitter(e, "ActClose", (function(e) {
          6014 == e.menuId && t._actCtrl && (t.unRegisterAll(), t.offEmitter(), t._actCtrl = null)
        })), t.onEmitter(e, "RefreshOnZero", (function() {
          var e = t._actCtrl;
          e && t.gMgr.actElimCtrl.enter(e.d.batchId, (function() {
            t.doLogicRed("actEliminate.task")
          }))
        }))
      }, e.prototype.registerAll = function() {
        var t = this,
          e = [],
          i = t._actCtrl = t.gMgr.actMgr.getActByTmpType(4701);
        i && (t.registerTask(), t.register("actEliminate.box", {
          type: 4,
          logicName: "logic_box",
          logicEmitter: i,
          logicEvents: ["score", "boxes"]
        }, !0), t.register("actEliminate.gift", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [t.genCndItem("actEliminate.task"), t.genCndItem("actEliminate.box")])
        }, !0), e.push(t.genCndItem("actEliminate.gift"))), t.register("actEliminate.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, e)
        }, !0)
      }, e.prototype.registerTask = function() {
        var t = this,
          e = t._actCtrl;
        if (e) {
          var i = e.taskRcdMgr.getMb(0);
          i ? t.register("actEliminate.task", {
            type: 4,
            logicName: "logic_task",
            logicEmitter: i,
            logicEvents: ["progress", "recvMap"]
          }, !0) : r.emitter.once("RefTaskRed_Dly", t.registerTask, t)
        }
      }, e.prototype.logic_task = function() {
        var t = this._actCtrl;
        if (!t) return !1;
        if (4 == t.getPhase(0)) return !1;
        for (var e = !1, r = t.taskRcdMgr.getMb(0), i = r && r.d.progress || {}, n = r && r.d.recvMap || {}, o = this.gMgr.actTmpMgr.getMb(t.d.tmpId).d.tasks[0].items, a = 0; a < o.length; a++) {
          var s = o[a],
            c = Number(s[0] || 0),
            l = Number(s[2] || 0),
            u = i[c] || 0;
          if (!n[c] && u >= l) {
            e = !0;
            break
          }
        }
        return e
      }, e.prototype.logic_box = function() {
        var t = this._actCtrl;
        if (!t) return !1;
        if (4 == t.getPhase(0)) return !1;
        for (var e = !1, r = this.gMgr.actTmpMgr.getMb(t.d.tmpId).d.boxes || [], i = r.length, n = t.d.boxes || [], o = t.d.score || 0, a = 0; a < i; a++) {
          var s = r[a],
            c = Number(s[0] || 0),
            l = Number(s[1] || 0);
          if (!(n.indexOf(c) > -1) && o >= l) {
            e = !0;
            break
          }
        }
        return e
      }, e
    }(t.RedCtrl_G);
    t.Red_actEliminate = e, s(e.prototype, "G.Red_actEliminate")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function() {
        var t = this,
          e = r.emitter;
        t.onEmitter(e, "ActOpen", (function(e) {
          6015 != e.menuId || t._actCtrl || (t.unRegisterAll(), t.registerAll())
        })), t.onEmitter(r.emitter, "ActClose", (function(e) {
          6015 == e.menuId && t._actCtrl && (t.unRegisterAll(), t.offEmitter(), t._actCtrl = null)
        })), t.onEmitter(r.emitter, "RefreshOnZero", (function() {
          var e = t._actCtrl;
          e && t.gMgr.actGame2048Ctrl.enter(e.d.batchId, (function() {
            t.doLogicRed("actGame2048.task")
          }))
        }))
      }, e.prototype.registerAll = function() {
        var t = this,
          e = [],
          i = t._actCtrl = t.gMgr.actMgr.getActByTmpType(5401);
        i && (t.registerTask(), t.register("actGame2048.box", {
          type: 4,
          logicName: "logic_box",
          logicEmitter: i,
          logicEvents: ["score", "boxes"]
        }, !0), t.register("actGame2048.gift", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [t.genCndItem("actGame2048.task"), t.genCndItem("actGame2048.box")])
        }, !0), e.push(t.genCndItem("actGame2048.gift"))), t.register("actGame2048.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, e)
        }, !0)
      }, e.prototype.registerTask = function() {
        var t = this,
          e = t._actCtrl;
        if (e) {
          var i = e.taskRcdMgr.getMb(0);
          i ? t.register("actGame2048.task", {
            type: 4,
            logicName: "logic_task",
            logicEmitter: i,
            logicEvents: ["progress", "recvMap"]
          }, !0) : r.emitter.once("RefTaskRed_Dly", t.registerTask, t)
        }
      }, e.prototype.logic_task = function() {
        var t = this._actCtrl;
        if (!t) return !1;
        if (4 == t.getPhase(0)) return !1;
        for (var e = !1, r = t.taskRcdMgr.getMb(0), i = r && r.d.progress || {}, n = r && r.d.recvMap || {}, o = this.gMgr.actTmpMgr.getMb(t.d.tmpId).d.tasks[0].items, a = 0; a < o.length; a++) {
          var s = o[a],
            c = Number(s[0] || 0),
            l = Number(s[2] || 0),
            u = i[c] || 0;
          if (!n[c] && u >= l) {
            e = !0;
            break
          }
        }
        return e
      }, e.prototype.logic_box = function() {
        var t = this._actCtrl;
        if (!t) return !1;
        if (4 == t.getPhase(0)) return !1;
        for (var e = !1, r = this.gMgr.actTmpMgr.getMb(t.d.tmpId).d.boxes || [], i = r.length, n = t.d.boxes || [], o = t.d.score || 0, a = 0; a < i; a++) {
          var s = r[a],
            c = Number(s[0] || 0),
            l = Number(s[1] || 0);
          if (!(n.indexOf(c) > -1) && o >= l) {
            e = !0;
            break
          }
        }
        return e
      }, e
    }(t.RedCtrl_G);
    t.Red_actGame2048 = e, s(e.prototype, "G.Red_actGame2048")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.doEnter = function() {
        var e = this,
          i = e.gMgr,
          n = r.emitter;

        function o() {
          i.sysOpenCtrl.isOpen("sys_cardCollect") && e.updateAll()
        }
        e.onEmitter(n, "ActOpen", (function(t) {
          6016 != t.menuId || e._actCtrl || (e.unRegisterAll(), e.registerAll())
        })), e.onEmitter(n, "ActClose", (function(t) {
          6016 == t.menuId && e._actCtrl && (e.unRegisterAll(), e.offEmitter(), e._actCtrl = null)
        })), e.onEmitter(n, "RefreshOnZero", (function() {
          if (e.info) {
            var t = e._actCtrl;
            if (!t || 2 != t.getPhase(0)) return;
            e.setRed("dlyGift.new", !0), e.info = null;
            var i = Math.floor(200 * Math.random() * 1e3);
            r.setTimeout((function() {
              e.info || e.updateAll()
            }), e, i + 1e3)
          } else e.updateAll()
        })), e.onEmitter(i.actDailyGiftMgr, t.ActDailyGiftMgr.ON_UPDATE_MB_MAP, (function() {
          e._dlyGiftUpdate()
        })), i.sysOpenCtrl.isOpen("sys_cardCollect") || (e.onEmitter(e.usrCtrl, "lvl", o), e.onEmitter(i.taskCtrl_main, "curTaskId", o))
      }, i.prototype.registerAll = function() {
        var t = this,
          e = [];
        (t._actCtrl = t.gMgr.actMgr.getActByTmpType(5501)) && (t.register("dlyGift.new", {
          type: 4,
          logicName: "logic_dlyGiftNew"
        }, !0), e.push(t.genCndItem("dlyGift.new")), t._setActTimer()), t.register("dlyGift.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, e)
        }, !0), t.register("act.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [t.genCndItem("dlyGift.all")])
        }, !0)
      }, i.prototype._setActTimer = function() {
        var t = this,
          e = t._actCtrl;
        if (e) {
          var i = e.getPhase(0),
            n = function(e) {
              r.clearTimeout(t._timerId), t._timerId = r.setTimeout((function() {
                t.doAll(), t._setActTimer()
              }), t, e - r.DATE.now() + 1e3)
            };
          i < 3 ? n(e.d.ems) : i < 4 && n(e.d.ems + e.d.duration_after)
        }
      }, i.prototype.logic_dlyGiftNew = function() {
        var t = this,
          e = t.gMgr;
        if (!e.sysOpenCtrl.isOpen("sys_cardCollect")) return !1;
        var i = t._actCtrl;
        if (!i) return !1;
        if (i.getPhase(0) > 2) return !1;
        var n = e.actTmpMgr.getMb(i.d.tmpId);
        if (!n) return !1;
        var o = e.actDailyGiftMgr.getMb(i.d.batchId);
        if (!o) return !1;
        var a = n.d.dailyGift || {},
          s = a.giftCfg || [],
          c = 1e3 * a.buyCd,
          l = 1e3 * a.refreshCd,
          u = o.d.ydyRetainRcd || [],
          d = o.d.ydyBuyRcd || {},
          p = o.d.tdyAppearRcd || [],
          g = o.d.tdyBuyRcd || {},
          f = u.length ? u : p[p.length - 1] || [],
          h = d[f[0]] || g[f[0]],
          m = r.DATE.now(),
          y = !1,
          _ = 0;
        return h ? s.length > p.length && (_ += h[1] + c - m) : (_ += f[1] + l - m) <= 0 ? _ += c : y = !0, t.info = {
          canBuy: y,
          refreshTime: _ + m
        }, _ > 0 && (r.clearTimeout(t._timerId_new), t._timerId_new = r.setTimeout((function() {
          y ? t._dlyGiftUpdate() : t._dlyGiftRefresh()
        }), t, _ + 1e3)), -1 == (e.gsStorage.get(t._getStorageKey("dlyGift.new", i.d.tmpType, i.d.batchId)) || []).indexOf(f[0])
      }, i.prototype._getStorageKey = function(t, e, r) {
        return t + "_" + e + "_" + r
      }, i.prototype._dlyGiftUpdate = function() {
        this.doLogicRed("dlyGift.new"), r.emitter.emit("ActIPDlyGiftUpdate")
      }, i.prototype._dlyGiftRefresh = function(t) {
        var e = this,
          r = e._actCtrl;
        if (r) {
          var i = e.gMgr;
          i.actDailyGiftMgr.refreshDailyGift(r.d.batchId, (function() {
            t && i.gsStorage.set(e._getStorageKey("dlyGift.new", r.d.tmpType, r.d.batchId), null), e._dlyGiftUpdate()
          }), e)
        }
      }, i.prototype.dlyGiftEnter = function() {
        var t = this,
          e = t._actCtrl;
        if (e) {
          var r = t.gMgr,
            i = r.actDailyGiftMgr.getMb(e.d.batchId),
            n = i.d.ydyRetainRcd || [],
            o = i.d.tdyAppearRcd || [],
            a = [];
          n.length && a.push(n[0]);
          for (var s = 0; s < o.length; s++) {
            var c = o[s] || [];
            c.length && a.push(c[0])
          }
          r.gsStorage.set(t._getStorageKey("dlyGift.new", e.d.tmpType, e.d.batchId), a), t.doLogicRed("dlyGift.new")
        }
      }, i.prototype.updateAll = function() {
        this.unRegisterAll(), this.registerAll(), this._dlyGiftRefresh(!0)
      }, i
    }(t.RedCtrl_G);
    t.Red_actIPDlyGift = e, s(e.prototype, "G.Red_actIPDlyGift")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function r() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(r, e), r.prototype.doEnter = function() {}, r.prototype.registerAll = function() {
        this.unRegisterAll();
        var t = this.gMgr.actMgr.getShowActByTmpType(5501);
        if (t) {
          var e = t.getPhase(0);
          2 != e && 3 != e || this.register("actIPCardWelfare.all", {
            type: 4,
            logicName: "logic_cardWelfare",
            logicEmitter: t,
            logicEvents: ["ext"]
          }, !0)
        }
      }, r.prototype.logic_cardWelfare = function() {
        var e = this.gMgr.actMgr.getShowActByTmpType(5501);
        if (!e) return !1;
        var r = e.getPhase(0);
        if (2 != r && 3 != r) return !1;
        var i = e.d.ext && e.d.ext.cardCollectData && e.d.ext.cardCollectData.collectRcd ? e.d.ext.cardCollectData.collectRcd : [],
          n = this.gMgr.actCardCollectCtrl.getFullCardSetNum(),
          o = this.gMgr.actTmpMgr.getMb(e.d.tmpId);
        if (!o) return !1;
        var a = o.d.ext.termId || 1,
          s = t.D.c_deckTerm(a);
        if (!s) return !1;
        for (var c = s.rewardCollect || [], l = 0; l < c.length; l++)
          if (n >= c[l][0][0] && !i[l + 1]) return !0;
        return !1
      }, r
    }(t.RedCtrl_G);
    t.Red_actIPCardWelfare = e, s(e.prototype, "G.Red_actIPCardWelfare")
  }(n || (n = {})),
  function(t) {
    ! function(t) {
      t.actIPCardCollectBook = "actIP.book_"
    }(t.redKey || (t.redKey = {}))
  }(i || (i = {})),
  function(t) {
    var e = function(e) {
      function o() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(o, e), o.prototype.doEnter = function() {
        var t = this,
          e = r.emitter;
        if (t._checkOpen(), !t._isOpen) {
          var i = t.gMgr;
          t.onEmitter(i.usrCtrl, "lvl", t._checkOpen), t.onEmitter(i.taskCtrl_main, "curTaskId", t._checkOpen)
        }
        t.onEmitter(e, "ActIPcardCollectStatusChg", t._checkStatus), t.onEmitter(e, "ActIPCardCollectUpgrade", t._doUpgrade), t.onEmitter(e, "ActIPcardCollectOpen", t._openCardCollect), t.onEmitter(e, "actIPCardCollectEnter", t._enterActIPCardCollect), t.onEmitter(e, "actIPCardCollectEnterBook", t._enterActIPCardCollectBook), t.onEmitter(e, "ActIPCardCollectNewCard", t._getCardRed), t._checkStatus()
      }, o.prototype._checkOpen = function() {
        var t = this;
        t._isOpen || t.gMgr.sysOpenCtrl.isOpen("sys_cardCollect") && (t._isOpen = !0, t.doLogicRed("actIP.newAct"))
      }, o.prototype._checkStatus = function(e) {
        var r = this;
        r.unRegisterAll();
        var i = r.gMgr.actMgr.getShowActByTmpType(5501);
        if (i && i.d) {
          var n = r.gMgr.actTmpMgr.getMb(i.d.tmpId);
          if (!n || !n.d) return !1;
          var o = (n.d.ext || {}).termId || 1,
            a = i.d.batchId,
            s = t.UT.getActIPCardCollectLocalData();
          (s.termId && s.termId !== o || s.batchId && s.batchId !== a) && t.UT.saveActIPCardCollectLocalData({
            termId: 0,
            batchId: a,
            cardList: []
          }), r.registerAll(), "ActIPcardCollectStatusChg" === e && r.doAll()
        }
      }, o.prototype._getCardRed = function(t) {
        if (t && t.cardId) {
          var e = t.cardId,
            i = r.RED.mgr.get("Red_actIPCardItem_" + e);
          i && !i.isRed("actIP.isCardNew") && i.setCardRed(!0)
        }
      }, o.prototype._doUpgrade = function() {
        t.UT.saveActIPCardCollectLocalData({
          cardList: []
        }), r.D.each("c_deck", (function(t) {
          var e = r.RED.mgr.get("Red_actIPCardItem_" + t.id);
          e && e.isRed("actIP.isCardNew") && e.setCardRed(!1)
        }))
      }, o.prototype._openCardCollect = function(e) {
        if (e) {
          var i = this,
            n = e.cardCollectData;
          if (n) {
            var o = n.packOpen,
              a = {};
            if (o)
              for (var s = 0, c = o; s < c.length; s++)
                for (var l = 0, u = c[s].cardList || []; l < u.length; l++) a[u[l]] = !0;
            var d = n.luckyCardMap || {};
            for (var p in d)
              for (var g = 0, f = d[p] || []; g < f.length; g++) a[f[g]] = !0;
            var h = t.UT.getActIPCardCollectLocalData().cardList || [];
            for (var m in a) {
              var y = Number(m);
              if (-1 === h.indexOf(y)) {
                var _ = r.RED.mgr.get("Red_actIPCardItem_" + y);
                _ && !_.isRed("actIP.isCardNew") && _.setCardRed(!0)
              }
            }
            n.cardSetReach && r.nextTick((function() {
              i.doLogicRed("actIP.canGetRwd")
            }))
          }
        }
      }, o.prototype.registerAll = function() {
        var t = this,
          e = t.gMgr.actMgr.getShowActByTmpType(5501);
        if (e) {
          var n = [];
          r.D.each("c_deck", (function(e) {
            var r = t.addCardItem(e.id);
            r && n.push(r.genCndItem("actIP.isCardNew"))
          })), r.D.each("c_deckBook", (function(e) {
            for (var n = [], o = 0, a = e.unitId; o < a.length; o++) {
              var s = a[o],
                c = r.RED.mgr.get("Red_actIPCardItem_" + s);
              c && n.push(c.genCndItem("actIP.isCardNew"))
            }
            t.register(i.redKey.actIPCardCollectBook + e.id, {
              type: 1,
              cnd: r.CND.Cnd.create(!1, n)
            })
          })), t.register("actIP.hasNewCard", {
            type: 1,
            cnd: r.CND.Cnd.create(!1, n)
          }), t.register("actIP.newAct", {
            type: 4,
            logicName: "logic_newAct"
          }), t.register("actIP.canGetRwd", {
            type: 4,
            logicName: "logic_canGetRwd",
            logicEmitter: r.emitter,
            logicEvents: ["actIPCardCollectGetAllRwd"]
          }), t.register("actIP.canOpenCardPack", {
            type: 4,
            logicName: "logic_canOpenCardPack",
            logicEmitter: e,
            logicEvents: ["bag"]
          }), t.register("actIP.haveIPChosenCard", {
            type: 4,
            logicName: "logic_haveIPChosenCard",
            logicEmitter: e,
            logicEvents: ["bag"]
          });
          var o = [t.genCndItem("actIP.newAct"), t.genCndItem("actIP.canOpenCardPack"), t.genCndItem("actIP.canGetRwd"), t.genCndItem("actIP.haveIPChosenCard")];
          t.register("actIP.all", {
            type: 1,
            cnd: r.CND.Cnd.create(!1, o)
          })
        }
      }, o.prototype.addCardItem = function(t) {
        return this.mgr.createCtrl(n, n.__className + "_" + t, (function(e) {
          e.cardId = t
        }))
      }, o.prototype._enterActIPCardCollect = function() {
        if (this.isRed("actIP.newAct")) {
          var e = this.gMgr.actMgr.getShowActByTmpType(5501);
          if (e && e.d) {
            var r = this.gMgr.actTmpMgr.getMb(e.d.tmpId);
            if (r && r.d) {
              var i = (r.d.ext || {}).termId || 1,
                n = e.d.batchId;
              t.UT.saveActIPCardCollectLocalData({
                termId: i,
                batchId: n
              }), this.doLogicRed("actIP.newAct")
            }
          }
        }
      }, o.prototype._enterActIPCardCollectBook = function(e) {
        if (e && e.ids) {
          for (var i = [], n = 0, o = e.ids; n < o.length; n++) {
            var a = o[n],
              s = t.D.c_deckBook(a);
            if (s && s.unitId)
              for (var c = 0, l = s.unitId; c < l.length; c++) {
                var u = l[c],
                  d = r.RED.mgr.get("Red_actIPCardItem_" + u);
                d && d.isRed("actIP.isCardNew") && i.push(d)
              }
          }
          if (i.length > 0) {
            for (var p = t.UT.getActIPCardCollectLocalData().cardList || [], g = 0, f = i; g < f.length; g++) {
              var h = f[g];
              h.setCardRed(!1), p.push(h.cardId)
            }
            t.UT.saveActIPCardCollectLocalData({
              cardList: p
            })
          }
        }
      }, o.prototype.logic_newAct = function() {
        var e = this.gMgr;
        if (!e.sysOpenCtrl.isOpen("sys_cardCollect")) return !1;
        var r = t.UT.getActIPCardCollectLocalData(),
          i = e.actMgr.getShowActByTmpType(5501);
        if (!i || !i.d) return !1;
        var n = e.actTmpMgr.getMb(i.d.tmpId);
        if (!n || !n.d) return !1;
        var o = (n.d.ext || {}).termId || 1,
          a = i.d.batchId,
          s = r.termId !== o;
        return !s && r.batchId && (s = r.batchId !== a), s
      }, o.prototype.logic_canOpenCardPack = function() {
        var t = this.gMgr.actMgr.getShowActByTmpType(5501),
          e = t && t.getPhase(0);
        if (!t || 2 != e && 3 != e) return !1;
        var i = t.d.bag || {},
          n = !1;
        return r.D.each("c_deckDraw", (function(t) {
          if (i[t.id] && i[t.id] > 0) return n = !0, !0
        })), n
      }, o.prototype.logic_canGetRwd = function() {
        var t = this.gMgr.actMgr.getShowActByTmpType(5501),
          e = t && t.getPhase(0);
        if (!t || 2 != e && 3 != e) return !1;
        var i = t.d.ext && t.d.ext.cardCollectData ? t.d.ext.cardCollectData : {},
          n = i.roundId || 1;
        if (i.albumRcd && i.albumRcd[n]) return !1;
        var o = i.cardSetRcd && i.cardSetRcd[n] || {},
          a = 0,
          s = 0;
        return r.D.each("c_deckBook", (function(t) {
          a++;
          var e = o[t.id] || [];
          e && e[0] && s++
        })), a === s
      }, o.prototype.logic_haveIPChosenCard = function() {
        if (!this._isOpen) return !1;
        var t = this.gMgr.actMgr.getShowActByTmpType(5501),
          e = t && t.getPhase(0);
        if (!t || 4 == e) return !1;
        var r = t.d.bag || {};
        return !!(r && r[1023] && r[1023] > 0)
      }, o
    }(t.RedCtrl_G);
    t.Red_actIPCardCollect = e, s(e.prototype, "G.Red_actIPCardCollect");
    var n = function(e) {
      function r() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(r, e), r.prototype.doEnter = function() {
        this.register("actIP.isCardNew", {
          type: 4,
          logicName: "logic_isCardNew"
        }), this._checkCardRed()
      }, r.prototype.setCardRed = function(t) {
        this._isRed !== t && (this._isRed = t, this.doLogicRed("actIP.isCardNew"))
      }, r.prototype._checkCardRed = function() {
        var e = this.cardId;
        if (!e) return !1;
        var r = this.gMgr.actMgr.getShowActByTmpType(5501);
        if (!r || !r.d) return !1;
        if (!(r.d.bag || {})[e]) return !1;
        var i = t.UT.getActIPCardCollectLocalData().cardList || [];
        this._isRed = -1 === i.indexOf(e)
      }, r.prototype.logic_isCardNew = function() {
        return this._isRed
      }, r
    }(t.RedCtrl_G);
    t.Red_actIPCardItem = n, s(n.prototype, "G.Red_actIPCardItem")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.doEnter = function() {
        var t = this,
          e = r.emitter;
        t.onEmitter(e, "ActOpen", (function(e) {
          8001 != e.menuId || t._actCtrl || (t.unRegisterAll(), t.registerAll())
        })), t.onEmitter(r.emitter, "ActClose", (function(e) {
          8001 == e.menuId && t._actCtrl && (t.unRegisterAll(), t.offEmitter(), t._actCtrl = null)
        }))
      }, i.prototype.registerAll = function() {
        var t = this,
          e = t.gMgr,
          i = t._actCtrl = e.actMgr.getActByTmpType(5503);
        if (i) {
          var n = [];
          t.register("actIPFlowerGuard.guard", {
            type: 4,
            logicName: "logic_guard",
            logicEmitter: i,
            logicEvents: ["bag", "ext"]
          }, !0), n.push(t.genCndItem("actIPFlowerGuard.guard")), t.register("actIPFlowerGuard.feedBackRwd", {
            type: 4,
            logicName: "logic_feedBackRwd",
            logicEmitter: i,
            logicEvents: ["orders", "orderScore", "ext"]
          }, !0), n.push(t.genCndItem("actIPFlowerGuard.feedBackRwd"));
          var o = i.taskRcdMgr.getMb(0);
          if (t.register("actIPFlowerGuard.taskRwd", {
              type: 4,
              logicName: "logic_taskRwd",
              logicEmitter: o,
              logicEvents: ["progress", "recvMap"]
            }, !0), n.push(t.genCndItem("actIPFlowerGuard.taskRwd")), !t.gMgr.gsStorage.get("ACtIPGiftOpen_" + i.d.batchId) && 2 == i.getPhase(0)) {
            var a = t.gMgr.actTmpMgr.getMb(i.d.tmpId),
              s = a && a.d.gift,
              c = s && s[0].ext,
              l = c && c[0] || 0,
              u = r.DATE.minus(r.DATE.date(), r.DATE.date(i.d.bms), "day", "floor");
            if (t._isGiftOpen = l && u >= l, l && u < l) {
              var d = r.DATE.addDays(r.DATE.date(i.d.bms), l),
                p = r.DATE.minus(d, r.DATE.date()) + 1e3;
              r.clearTimeout(t._giftOpenTimer), t._giftOpenTimer = r.setTimeout((function() {
                r.clearTimeout(t._giftOpenTimer), t._isGiftOpen = !0, t.doLogicRed("actIPFlowerGuard.giftOpen")
              }), p)
            }
          }
          t.register("actIPFlowerGuard.giftOpen", {
            type: 4,
            logicName: "logic_giftOpen",
            logicEmitter: r.emitter,
            logicEvents: ["ActIPGiftOpen"]
          }, !0), n.push(t.genCndItem("actIPFlowerGuard.giftOpen"));
          var g = i.d.ems - r.DATE.now() + 1e3;
          g > 0 && (r.clearTimeout(t._actEndTime), t._actEndTime = r.setTimeout((function() {
            r.clearTimeout(t._actEndTime), t.doLogicRed("actIPFlowerGuard.giftOpen")
          }), g)), o && void 0 !== i.d.score || e.actIPFlowerGuardCtrl.enter(i.d.batchId, (function() {
            o = i.taskRcdMgr.getMb(0), t.unRegister("actIPFlowerGuard.taskRwd"), t.register("actIPFlowerGuard.taskRwd", {
              type: 4,
              logicName: "logic_taskRwd",
              logicEmitter: o,
              logicEvents: ["progress", "recvMap"]
            }, !0)
          })), t.register("act.all", {
            type: 1,
            cnd: r.CND.Cnd.create(!1, n)
          }, !0)
        }
      }, i.prototype.logic_giftOpen = function() {
        var t = this._actCtrl;
        return !(!this._isGiftOpen || !t || 2 != t.getPhase(0) || this.gMgr.gsStorage.get("ACtIPGiftOpen_" + t.d.batchId))
      }, i.prototype.logic_guard = function() {
        var e, r = this._actCtrl,
          i = r && r.getPhase(0);
        if (!r || 2 != i && 3 != i) return !1;
        var n = r.d.bag || {},
          o = t.D.m_c_actFlowerGuard().$costItem,
          a = o[0],
          s = o[1];
        if ((n[a] || 0) < s) return !1;
        for (var c = ((null === (e = r.d.ext) || void 0 === e ? void 0 : e.drawData) || {}).drawMap || {}, l = 0; l < 20; l++)
          if (!c[l + 1]) return !0;
        return !1
      }, i.prototype.logic_taskRwd = function() {
        var t, e = this._actCtrl;
        if (!e) return !1;
        var r = e.taskRcdMgr.getMb(0);
        if (!r) return !1;
        var i = 0,
          n = r.d.progress || {},
          o = r.d.recvMap || {},
          a = this.gMgr.actTmpMgr.getMb(e.d.tmpId);
        if (!a) return !1;
        var s = null === (t = a.d.tasks) || void 0 === t ? void 0 : t[0];
        if (!s) return !1;
        var c = s.items,
          l = c.length,
          u = c[l - 1];
        if (!o[Number(u[0] || 0)])
          for (var d = 0; d < l; d++) {
            var p = c[d],
              g = Number(p[0] || 0),
              f = Number(p[2] || 0),
              h = n[g] || 0;
            if (!o[g] && h >= f) {
              i++;
              break
            }
          }
        return i > 0
      }, i.prototype.logic_feedBackRwd = function() {
        var t, e = this._actCtrl;
        if (!e) return !1;
        var r = e.d.batchId,
          i = this.gMgr.actTmpMgr.getMb(e.d.tmpId);
        if (!i) return !1;
        var n = i.d.orders,
          o = n[0],
          a = n[1],
          s = o.id,
          c = a.id,
          l = o && o.items || [],
          u = a && a.items || [],
          d = e.d.orderScore || 0,
          p = -1 != (e.d.orders || []).indexOf(c),
          g = (null === (t = e.d.ext) || void 0 === t ? void 0 : t.orderRwdMap) || {},
          f = g[s] || [],
          h = g[c] || [],
          m = this.gMgr.actIPFlowerGuardCtrl,
          y = m.calcOrderExtRwdCnt(r, s),
          _ = m.calcOrderExtRwdCnt(r, c),
          v = !1;
        if ((y > 0 || p && _ > 0) && (v = !0), !v)
          for (var I = 0, S = l.length; I < S; I++) {
            var T = l[I],
              M = u[I],
              D = d,
              C = T && Number(T[1]) || 0;
            D > C && (D = C);
            var b = Number(T[0]),
              R = Number(M[0]),
              G = d >= C,
              w = -1 != f.indexOf(b),
              E = -1 != h.indexOf(R);
            if (G && !w || G && p && !E) {
              v = !0;
              break
            }
          }
        return v
      }, i
    }(t.RedCtrl_G);
    t.Red_actIPFlowerGuard = e, s(e.prototype, "G.Red_actIPFlowerGuard")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function() {
        var t = this,
          e = r.emitter;
        t.onEmitter(e, "ActOpen", (function(e) {
          8003 != e.menuId || t._actCtrl || (t.unRegisterAll(), t.registerAll())
        })), t.onEmitter(r.emitter, "ActClose", (function(e) {
          8003 == e.menuId && t._actCtrl && (t.unRegisterAll(), t.offEmitter(), t._actCtrl = null)
        }))
      }, e.prototype.registerAll = function() {
        var t = this,
          e = t.gMgr,
          i = t._actCtrl = e.actMgr.getActByTmpType(5509);
        if (i) {
          var n = [];
          t.register("actIPFlowWater.feedBackRwd", {
            type: 4,
            logicName: "logic_feedBackRwd",
            logicEmitter: i,
            logicEvents: ["orders", "orderScore", "ext"]
          }, !0), n.push(t.genCndItem("actIPFlowWater.feedBackRwd"));
          var o = i.taskRcdMgr.getMb(0);
          if (t.register("actIPFlowWater.taskRwd", {
              type: 4,
              logicName: "logic_taskRwd",
              logicEmitter: o,
              logicEvents: ["progress", "recvMap"]
            }, !0), n.push(t.genCndItem("actIPFlowWater.taskRwd")), !t.gMgr.gsStorage.get("ACtIPGiftOpen_" + i.d.batchId) && 2 == i.getPhase(0)) {
            var a = t.gMgr.actTmpMgr.getMb(i.d.tmpId),
              s = a && a.d.gift,
              c = s && s[0].ext,
              l = c && c[0] || 0,
              u = r.DATE.minus(r.DATE.date(), r.DATE.date(i.d.bms), "day", "floor");
            if (t._isGiftOpen = l && u >= l, l && u < l) {
              var d = r.DATE.addDays(r.DATE.date(i.d.bms), l),
                p = r.DATE.minus(d, r.DATE.date()) + 1e3;
              r.clearTimeout(t._giftOpenTimer), t._giftOpenTimer = r.setTimeout((function() {
                r.clearTimeout(t._giftOpenTimer), t._isGiftOpen = !0, t.doLogicRed("actIPFlowWater.giftOpen")
              }), p)
            }
          }
          t.register("actIPFlowWater.giftOpen", {
            type: 4,
            logicName: "logic_giftOpen",
            logicEmitter: r.emitter,
            logicEvents: ["ActIPGiftOpen"]
          }, !0), n.push(t.genCndItem("actIPFlowWater.giftOpen"));
          var g = i.d.ems - r.DATE.now() + 1e3;
          r.clearTimeout(t._actEndTime), t._actEndTime = r.setTimeout((function() {
            r.clearTimeout(t._actEndTime), t.doLogicRed("actIPFlowWater.giftOpen")
          }), g), o && void 0 !== i.d.score || e.actIPFlowerGuardCtrl.enter(i.d.batchId, (function() {
            o = i.taskRcdMgr.getMb(0), t.unRegister("actIPFlowWater.taskRwd"), t.register("actIPFlowWater.taskRwd", {
              type: 4,
              logicName: "logic_taskRwd",
              logicEmitter: o,
              logicEvents: ["progress", "recvMap"]
            }, !0)
          })), t.register("act.all", {
            type: 1,
            cnd: r.CND.Cnd.create(!1, n)
          }, !0)
        }
      }, e.prototype.logic_giftOpen = function() {
        var t = this._actCtrl;
        return !(!this._isGiftOpen || !t || 2 != t.getPhase(0) || this.gMgr.gsStorage.get("ACtIPGiftOpen_" + t.d.batchId))
      }, e.prototype.logic_taskRwd = function() {
        var t, e = this._actCtrl;
        if (!e) return !1;
        var r = e.taskRcdMgr.getMb(0);
        if (!r) return !1;
        var i = 0,
          n = r.d.progress || {},
          o = r.d.recvMap || {},
          a = this.gMgr.actTmpMgr.getMb(e.d.tmpId);
        if (!a) return !1;
        var s = null === (t = a.d.tasks) || void 0 === t ? void 0 : t[0];
        if (!s) return !1;
        var c = s.items,
          l = c.length,
          u = c[l - 1];
        if (!o[Number(u[0] || 0)])
          for (var d = 0; d < l; d++) {
            var p = c[d],
              g = Number(p[0] || 0),
              f = Number(p[2] || 0),
              h = n[g] || 0;
            if (!o[g] && h >= f) {
              i++;
              break
            }
          }
        return i > 0
      }, e.prototype.logic_feedBackRwd = function() {
        var t, e = this._actCtrl;
        if (!e) return !1;
        var r = e.d.batchId,
          i = this.gMgr.actTmpMgr.getMb(e.d.tmpId);
        if (!i) return !1;
        var n = i.d.orders,
          o = n[0],
          a = n[1],
          s = o.id,
          c = a.id,
          l = o && o.items || [],
          u = a && a.items || [],
          d = e.d.orderScore || 0,
          p = -1 != (e.d.orders || []).indexOf(c),
          g = (null === (t = e.d.ext) || void 0 === t ? void 0 : t.orderRwdMap) || {},
          f = g[s] || [],
          h = g[c] || [],
          m = this.gMgr.actIPFlowWaterCtrl,
          y = m.calcOrderExtRwdCnt(r, s),
          _ = m.calcOrderExtRwdCnt(r, c),
          v = !1;
        if ((y > 0 || p && _ > 0) && (v = !0), !v)
          for (var I = 0, S = l.length; I < S; I++) {
            var T = l[I],
              M = u[I],
              D = d,
              C = T && Number(T[1]) || 0;
            D > C && (D = C);
            var b = Number(T[0]),
              R = Number(M[0]),
              G = d >= C,
              w = -1 != f.indexOf(b),
              E = -1 != h.indexOf(R);
            if (G && !w || G && p && !E) {
              v = !0;
              break
            }
          }
        return v
      }, e
    }(t.RedCtrl_G);
    t.Red_actIPFlowWater = e, s(e.prototype, "G.Red_actIPFlowWater")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.doEnter = function() {
        var t = this,
          e = r.emitter;
        t.onEmitter(e, "ActOpen", (function(e) {
          8002 != e.menuId || t._actCtrl || (t.unRegisterAll(), t.registerAll())
        })), t.onEmitter(r.emitter, "ActClose", (function(e) {
          8002 == e.menuId && t._actCtrl && (t.unRegisterAll(), t.offEmitter(), t._actCtrl = null)
        }))
      }, i.prototype.registerAll = function() {
        var t = this,
          e = t.gMgr,
          i = t._actCtrl = e.actMgr.getActByTmpType(5502);
        if (i) {
          var n = [];
          if (t.register("actIPFlowerFall.make", {
              type: 4,
              logicName: "logic_make",
              logicEmitter: i,
              logicEvents: ["bag", "ext"]
            }, !0), n.push(t.genCndItem("actIPFlowerFall.make")), t.register("actIPFlowerFall.feedBackRwd", {
              type: 4,
              logicName: "logic_feedBackRwd",
              logicEmitter: i,
              logicEvents: ["orders", "orderScore", "ext"]
            }, !0), n.push(t.genCndItem("actIPFlowerFall.feedBackRwd")), !t.gMgr.gsStorage.get("ACtIPGiftOpen_" + i.d.batchId) && 2 == i.getPhase(0)) {
            var o = t.gMgr.actTmpMgr.getMb(i.d.tmpId),
              a = o && o.d.gift,
              s = a && a[0].ext,
              c = s && s[0] || 0,
              l = r.DATE.minus(r.DATE.date(), r.DATE.date(i.d.bms), "day", "floor");
            if (t._isGiftOpen = c && l >= c, c && l < c) {
              var u = r.DATE.addDays(r.DATE.date(i.d.bms), c),
                d = r.DATE.minus(u, r.DATE.date()) + 1e3;
              r.clearTimeout(t._giftOpenTimer), t._giftOpenTimer = r.setTimeout((function() {
                r.clearTimeout(t._giftOpenTimer), t._isGiftOpen = !0, t.doLogicRed("actIPFlowerFall.giftOpen")
              }), d)
            }
          }
          t.register("actIPFlowerFall.giftOpen", {
            type: 4,
            logicName: "logic_giftOpen",
            logicEmitter: r.emitter,
            logicEvents: ["ActIPGiftOpen"]
          }, !0), n.push(t.genCndItem("actIPFlowerFall.giftOpen"));
          var p = i.d.ems - r.DATE.now() + 1e3;
          p > 0 && (r.clearTimeout(t._actEndTime), t._actEndTime = r.setTimeout((function() {
            r.clearTimeout(t._actEndTime), t.doLogicRed("actIPFlowerFall.giftOpen")
          }), p)), void 0 === i.d.score && e.actIPFlowerFallCtrl.enter(i.d.batchId), t.register("act.all", {
            type: 1,
            cnd: r.CND.Cnd.create(!1, n)
          }, !0)
        }
      }, i.prototype.logic_giftOpen = function() {
        var t = this._actCtrl;
        return !(!this._isGiftOpen || !t || 2 != t.getPhase(0) || this.gMgr.gsStorage.get("ACtIPGiftOpen_" + t.d.batchId))
      }, i.prototype.logic_make = function() {
        var e, r = this._actCtrl,
          i = r && r.getPhase(0);
        if (!r || 2 != i && 3 != i) return !1;
        var n = t.D.m_c_actFlowerFall(),
          o = (null === (e = (r.d.ext || {}).drawData) || void 0 === e ? void 0 : e.drawIds) || [],
          a = n.$restriction[0];
        if (o.length >= a) return !1;
        var s = r.d.bag || {},
          c = n.$costItem,
          l = c[0],
          u = c[1];
        return (s[l] || 0) >= u
      }, i.prototype.logic_feedBackRwd = function() {
        var t, e = this._actCtrl;
        if (!e) return !1;
        var r = e.d.batchId,
          i = this.gMgr.actTmpMgr.getMb(e.d.tmpId);
        if (!i) return !1;
        var n = i.d.orders,
          o = n[0],
          a = n[1],
          s = o.id,
          c = a.id,
          l = o && o.items || [],
          u = a && a.items || [],
          d = e.d.orderScore || 0,
          p = -1 != (e.d.orders || []).indexOf(c),
          g = (null === (t = e.d.ext) || void 0 === t ? void 0 : t.orderRwdMap) || {},
          f = g[s] || [],
          h = g[c] || [],
          m = this.gMgr.actIPFlowerFallCtrl,
          y = m.calcOrderExtRwdCnt(r, s),
          _ = m.calcOrderExtRwdCnt(r, c),
          v = !1;
        if ((y > 0 || p && _ > 0) && (v = !0), !v)
          for (var I = 0, S = l.length; I < S; I++) {
            var T = l[I],
              M = u[I],
              D = d,
              C = T && Number(T[1]) || 0;
            D > C && (D = C);
            var b = Number(T[0]),
              R = Number(M[0]),
              G = d >= C,
              w = -1 != f.indexOf(b),
              E = -1 != h.indexOf(R);
            if (G && !w || G && p && !E) {
              v = !0;
              break
            }
          }
        return v
      }, i
    }(t.RedCtrl_G);
    t.Red_actIPFlowerFall = e, s(e.prototype, "G.Red_actIPFlowerFall")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        var t = this;
        return (t = e.apply(this, arguments) || this).isInDeckShop = !1, t._refreshTimeoutId = 0, t._isNeedRefresh = !1, t._lastActEnd = !1, t
      }
      return c(i, e), i.prototype.doEnter = function() {
        var t = this,
          e = r.emitter;
        t.onEmitter(e, "ActIPcardCollectStatusChg", t._checkStatus), t.onEmitter(e, "RefreshOnZero", (function() {
          t._onRefreshOnZero()
        })), t._checkStatus()
      }, i.prototype.setIsInDeckShop = function(t) {
        var e = this,
          r = e.isInDeckShop;
        e.isInDeckShop = t, t && !r && (e._clearRefreshTimeoutId(), e._doRefreshTaskData())
      }, i.prototype._checkStatus = function() {
        var t = this;
        t._clearRefreshTimeoutId(), t._isNeedRefresh = !1, t.gMgr.sysOpenCtrl.isOpen("sys_cardCollect") && (t._actCtrl && 4 == t._actCtrl.getPhase(0) && (t._lastActEnd = !0), t.unRegisterAll(), t.registerAll())
      }, i.prototype.registerAll = function() {
        var t = this,
          e = t.gMgr,
          i = [],
          n = t._actCtrl = e.actMgr.getShowActByTmpType(5501);
        if (n) {
          var o = r.emitter;
          t.onEmitter(n, "bag", t._onBagUpdate), t.onEmitter(o, "ActIPDeckShopBoxRecv", (function() {
            t.doLogicRed("actIPDeckShop.taskBox")
          })), t.register("actIPDeckShop.exchange", {
            type: 4,
            logicName: "logic_exchange",
            logicEmitter: o,
            logicEvents: ["ActIPDeckShopExchgView"]
          }, !0), i.push(t.genCndItem("actIPDeckShop.exchange"));
          var a = n.taskRcdMgr,
            s = t._rcdCtrl = a.getMb(0);
          s ? (t.register("actIPDeckShop.taskBox", {
            type: 4,
            logicName: "logic_taskBox",
            logicEmitter: s,
            logicEvents: ["recvMap"]
          }, !0), t.register("actIPDeckShop.taskRwd", {
            type: 4,
            logicName: "logic_taskRwd",
            logicEmitter: s,
            logicEvents: ["progress", "recvMap"]
          }, !0), t.register("actIPDeckShop.task", {
            type: 1,
            cnd: r.CND.Cnd.create(!1, [t.genCndItem("actIPDeckShop.taskBox"), t.genCndItem("actIPDeckShop.taskRwd")])
          }, !0), i.push(t.genCndItem("actIPDeckShop.task"))) : t.onEmitter(a, "UPDATE_MB_MAP", (function() {
            t.offEmitter(a), t.unRegisterAll(), t.registerAll()
          })), t._lastActEnd && 2 == t._actCtrl.getPhase(0) && (t._lastActEnd = !1, t._refreshTaskData())
        }
        t.register("actIPDeckShop.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, i)
        }, !0)
      }, i.prototype._onRefreshOnZero = function() {
        var t = this,
          e = t._actCtrl;
        if (e) {
          t._clearRefreshTimeoutId(), t._isNeedRefresh = !1;
          var i = e.getPhase(0);
          if (2 != i) return t.setRed("actIPDeckShop.all", !1), void(3 == i && r.emitter.emit("ActIPDeckShopTaskDataUpdate"));
          var n = e.d,
            o = n.tmpId,
            a = n.bms,
            s = t.gMgr.actTmpMgr.getMb(o);
          if (s) {
            var c = s.d.ext || {},
              l = r.DATE.date(a),
              u = c.cardCollectRefreshDay || 1,
              d = r.DATE.getSensoryDays(r.DATE.date(), l);
            if (!(d <= 0 || d % u != 0))
              if (t._isNeedRefresh = !0, t.isInDeckShop) t._doRefreshTaskData();
              else {
                var p = 1e3 * (30 + Math.floor(60 * Math.random()));
                t._refreshTimeoutId = r.setTimeout((function() {
                  t._clearRefreshTimeoutId(), t._doRefreshTaskData()
                }), t, p)
              }
          }
        }
      }, i.prototype._clearRefreshTimeoutId = function() {
        var t = this;
        t._refreshTimeoutId && (r.clearTimeout(t._refreshTimeoutId), t._refreshTimeoutId = 0)
      }, i.prototype._doRefreshTaskData = function() {
        this._isNeedRefresh && (this._isNeedRefresh = !1, this._refreshTaskData())
      }, i.prototype._refreshTaskData = function() {
        var t = this,
          e = t._actCtrl;
        if (e && 4 != e.getPhase(0)) {
          var i = e.d.batchId;
          t.gMgr.actCardCollectCtrl.refreshTaskData(i, (function() {
            t._rcdCtrl && (t.doLogicRed("actIPDeckShop.taskBox"), t.doLogicRed("actIPDeckShop.taskRwd")), r.emitter.emit("ActIPDeckShopTaskDataUpdate")
          }))
        }
      }, i.prototype._onBagUpdate = function() {
        this.doLogicRed("actIPDeckShop.exchange")
      }, i.prototype.logic_exchange = function() {
        var e = this._actCtrl,
          i = this.gMgr;
        if (!e) return !1;
        var n = e.d.bag,
          o = 0,
          a = t.D.m_c_deckBook(),
          s = a.$starId,
          c = a.$costStar;
        if (n) {
          for (var l in n) {
            var u = t.D.c_deck(l);
            if (u && n[l] && n[l] > 1) {
              var d = n[l] - 1;
              o += u.star * d
            }
          }
          var p = n[s];
          p && (o += p)
        }
        var g = "hasViewDeckShopExchgMaxToday" + i.usrCtrl.d.id,
          f = i.gsStorage.get(g);
        return (!f || !r.DATE.equalsDay(r.DATE.date(), r.DATE.date(f))) && o >= c[c.length - 1][0][0]
      }, i.prototype.logic_taskBox = function() {
        var t = this._actCtrl;
        if (!t) return !1;
        if (3 == t.getPhase(0)) return !1;
        for (var e = this.gMgr.actCardCollectCtrl.getBoxItemListByCtrl(t), r = 0, i = e.length; r < i; r++)
          if (1 == e[r].status) return !0;
        return !1
      }, i.prototype.logic_taskRwd = function() {
        var t = this._actCtrl;
        if (!t) return !1;
        if (3 == t.getPhase(0)) return !1;
        for (var e = this.gMgr.actCardCollectCtrl.getTaskItemList(5501), r = 0, i = e.length; r < i; r++)
          if (1 == e[r].status) return !0;
        return !1
      }, i
    }(t.RedCtrl_G);
    t.Red_actIPDeckShop = e, s(e.prototype, "G.Red_actIPDeckShop")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function() {
        var t = this,
          e = r.emitter;
        t.onEmitter(e, "ActOpen", (function(e) {
          8004 != e.menuId || t._actCtrl || (t.unRegisterAll(), t.registerAll())
        })), t.onEmitter(r.emitter, "ActClose", (function(e) {
          8004 == e.menuId && t._actCtrl && (t.unRegisterAll(), t.offEmitter(), t._actCtrl = null)
        }))
      }, e.prototype.registerAll = function() {
        var t = this,
          e = t.gMgr,
          r = t._actCtrl = e.actMgr.getShowActByTmpType(5507);
        r && t.register("actIPDmdGift.all", {
          type: 4,
          logicName: "logic_all",
          logicEmitter: r,
          logicEvents: ["giftRcd"]
        }, !0)
      }, e.prototype.logic_all = function() {
        var t = this.gMgr,
          e = this._actCtrl;
        if (!e) return !1;
        if (2 != e.getPhase(0)) return !1;
        var r = t.actTmpMgr.getMb(e.d.tmpId),
          n = r && r.d.gift || [],
          o = n.length,
          a = t.actIPDmdGiftCtrl.getCurGiftId();
        if (!a || a > o) return !1;
        var s = n[a - 1];
        if (!s) return !1;
        var c = s.payType,
          l = s.price,
          u = !1;
        return c === i.ActGiftPayType.dmd && (u = !l), u
      }, e
    }(t.RedCtrl_G);
    t.Red_actIPDmdGift = e, s(e.prototype, "G.Red_actIPDmdGift")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.doEnter = function() {
        var t = this,
          e = r.emitter;
        t.onEmitter(e, "ActOpen", (function(e) {
          8007 != e.menuId || t._actCtrl || (t.unRegisterAll(), t.registerAll())
        })), t.onEmitter(e, "ActClose", (function(e) {
          8007 == e.menuId && t._actCtrl && (t.unRegisterAll(), t.offEmitter(), t._actCtrl = null)
        }))
      }, i.prototype.registerAll = function() {
        var t = this,
          e = [],
          i = t._actCtrl = t.gMgr.actMgr.getActByTmpType(5508);
        i && (t.register("treasure.item", {
          type: 4,
          logicName: "logic_treasureItem",
          logicEmitter: i,
          logicEvent: "bag"
        }, !0), e.push(t.genCndItem("treasure.item")), t._setActTimer()), t.register("treasure.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, e)
        }, !0), t.register("act.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [t.genCndItem("treasure.all")])
        }, !0)
      }, i.prototype._setActTimer = function() {
        var t = this,
          e = t._actCtrl;
        if (e) {
          var i = e.getPhase(0),
            n = function(e) {
              r.clearTimeout(t._timerId), t._timerId = r.setTimeout((function() {
                t.doAll(), t._setActTimer()
              }), t, e - r.DATE.now() + 1e3)
            };
          i < 3 ? n(e.d.ems) : i < 4 && n(e.d.ems + e.d.duration_after)
        }
      }, i.prototype.logic_treasureItem = function() {
        var e = this.gMgr;
        if (!e.sysOpenCtrl.isOpen("sys_cardCollect")) return !1;
        var r = this._actCtrl;
        if (!r) return !1;
        if (r.getPhase(0) > 2) return !1;
        var i = e.actIPTreasureCtrl.hasFreeTimes(),
          n = t.D.m_c_actTreasure();
        return i || r.getBagItem(n.$itemId) > 0
      }, i
    }(t.RedCtrl_G);
    t.Red_actIPTreasure = e, s(e.prototype, "G.Red_actIPTreasure")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor = function() {
        this.redCtrlMap = {}
      }, e.prototype.doEnter = function() {
        var t = this,
          e = [];
        t.onEmitter(r.emitter, "GetRchgSumRwd", t._getRchgSumRwd), r.D.each("c_rchgSum", (function(r) {
          var n = t.mgr.createCtrl(i, "rchgSumItem_" + r.id, (function(t) {
            t.id = r.id, t.value = r.value
          }));
          e.push(n.genCndItem("rchgSum.recv")), t.redCtrlMap[r.id] = n
        }), null), t.register("rchgSum.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, e)
        })
      }, e.prototype._getRchgSumRwd = function(t) {
        this.redCtrlMap[t] && this.redCtrlMap[t].doLogicRed("rchgSum.recv")
      }, e
    }(t.RedCtrl_G);
    t.Red_rchgSum = e, s(e.prototype, "G.Red_rchgSum");
    var i = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function() {
        var t = this.gMgr.rchgSumCtrl;
        this.onEmitter(t, "rchgValue", this._onRchg), this.register("rchgSum.recv", {
          type: 4,
          logicName: "logic_recv"
        })
      }, e.prototype._onRchg = function() {
        var t = this;
        if (!t._isRecved) {
          var e = t.gMgr.rchgSumCtrl.d.recvIds;
          r.D.length("c_rchgSum") - 1 > e.length && t.doLogicRed("rchgSum.recv")
        }
      }, e.prototype.logic_recv = function() {
        var t = this.gMgr.rchgSumCtrl.d,
          e = t.recvIds,
          r = t.rchgValue;
        return this._isRecved = e.indexOf(this.id) > -1, !this._isRecved && r >= this.value
      }, e
    }(t.RedCtrl_G);
    t.Red_rchgSumItem = i, s(i.prototype, "G.Red_rchgSumItem")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function() {
        var t = this;
        if (t._checkOpen(), !t._isOpen) {
          var e = t.gMgr;
          t.onEmitter(e.usrCtrl, "lvl", t._checkOpen), t.onEmitter(e.taskCtrl_main, "curTaskId", t._checkOpen)
        }
        t.register("sevenSignExt.open", {
          type: 4,
          logicName: "logic_isOpen"
        }), t.register("sevenSignExt.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!0, [r.RED.mgr.get("sevenSign").genCndItem("all"), t.genCndItem("sevenSignExt.open")])
        })
      }, e.prototype._checkOpen = function() {
        var t = this,
          e = t._isOpen;
        e || (e = t._isOpen = t.gMgr.sysOpenCtrl.isOpen("sys_loginSeven")) && t.doAll()
      }, e.prototype.logic_isOpen = function() {
        return this._isOpen
      }, e
    }(t.RedCtrl_G);
    t.Red_sevenSignExt = e, s(e.prototype, "G.Red_sevenSignExt")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function() {
        var t = this;
        t._unGetRwdMap = {};
        var e = t._taskTypes = [1];
        if (!t._isGetAllRwd()) {
          t._redCtrlMap = {}, t._checkOpen();
          var n = t.gMgr;
          t._isOpen || (t.onEmitter(n.usrCtrl, "lvl", t._checkOpen), t.onEmitter(n.taskCtrl_main, "curTaskId", t._checkOpen));
          for (var o = [t.genCndItem("callFriend.fstTime")], a = function(r, n) {
              var a = e[r],
                s = t.mgr.createCtrl(i, i.__className + "_" + (r + 1), (function(e) {
                  e.type = a, e.isOpen = t._isOpen, e.isGetAllRwd = !t._unGetRwdMap[a]
                }));
              o.push(s.genCndItem("callFriend.callFriendTaskAll")), t._redCtrlMap[a] = s
            }, s = 0, c = e.length; s < c; s++) a(s);
          t.register("callFriend.all", {
            type: 1,
            cnd: r.CND.Cnd.create(!1, o)
          }), t.onEmitter(r.emitter, "GetCallFriendReward", t._doTaskRwdLogic)
        }
      }, e.prototype._isGetAllRwd = function() {
        for (var t = this, e = !0, r = t._taskTypes, i = 0, n = r.length; i < n; i++)
          for (var o = r[i], a = t.gMgr.callFriendCtrl.getTaskList(o), s = 0, c = a.length; s < c; s++) {
            var l = a[s],
              u = l.taskId;
            1 == l.status || 2 == l.status ? (e = !1, t._unGetRwdMap[o] || (t._unGetRwdMap[o] = {}), t._unGetRwdMap[o][u] = 1) : t._unGetRwdMap[o] && delete t._unGetRwdMap[o][u]
          }
        return e
      }, e.prototype._checkOpen = function() {
        var t = this,
          e = t._isOpen;
        if (!e && (e = t._isOpen = t.gMgr.sysOpenCtrl.isOpen("sys_callFriend")))
          for (var r in t.gMgr.gsStorage.get("callFriend") || t.setRed("callFriend.fstTime", !0), t._redCtrlMap) {
            var i = t._redCtrlMap[r];
            i.isOpen = !0, i.doLogicRed("callFriend.isOpen")
          }
      }, e.prototype._doTaskRwdLogic = function(t) {
        delete this._unGetRwdMap[t.type][t.taskId];
        var e = r.OBJ.isEmpty(this._unGetRwdMap[t.type]);
        e && delete this._unGetRwdMap[t.type];
        var i = t.type,
          n = this._redCtrlMap[i];
        n && (n.isGetAllRwd = e, n.doLogicRed("callFriend.callFriendTask"))
      }, e
    }(t.RedCtrl_G);
    t.Red_callFriend = e, s(e.prototype, "G.Red_callFriend");
    var i = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function() {
        var t = this._ctrl = this.gMgr.callFriendCtrl;
        this.register("callFriend.callFriendTask", {
          type: 4,
          logicName: "logic_rwdTask",
          logicEvent: "CallFriendDataChg",
          logicEmitter: t
        }), this.register("callFriend.isOpen", {
          type: 4,
          logicName: "logic_isOpen"
        }), this.register("callFriend.fstTime", {
          type: 0
        }), this.register("callFriend.callFriendTaskAll", {
          type: 1,
          cnd: r.CND.Cnd.create(!0, [this.genCndItem("callFriend.callFriendTask"), this.genCndItem("callFriend.isOpen")])
        })
      }, e.prototype.logic_isOpen = function() {
        return this.isOpen
      }, e.prototype.logic_rwdTask = function() {
        var t = !1;
        if (this.isGetAllRwd) return t;
        for (var e = this._ctrl.getTaskList(this.type), r = 0, i = e.length; r < i; r++)
          if (1 == e[r].status) {
            t = !0;
            break
          } return t
      }, e
    }(t.RedCtrl_G);
    t.Red_callFriendItem = i, s(i.prototype, "G.Red_callFriendItem")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function(t) {
        var e = this;
        e._checkOpen(), e._isOpen || (e.onEmitter(t.usrCtrl, "lvl", e._checkOpen), e.onEmitter(t.taskCtrl_main, "curTaskId", e._checkOpen)), e.register("shareGroup.all", {
          type: 4,
          logicName: "logic_rwd"
        }, !0), e.onEmitter(t.sdk, "enterByGroup", e._onEnterGroup), e._checkEnterByGroup()
      }, e.prototype._checkOpen = function() {
        var t = this,
          e = t._isOpen;
        e || (e = t._isOpen = t.gMgr.sysOpenCtrl.isOpen("sys_wxGroupShare")) && t.doAll()
      }, e.prototype.logic_rwd = function() {
        if (!this._isOpen) return !1;
        var t = !1;
        return 1 != this.gMgr.rwdMgr.getStatus(7) || this.gMgr.gsStorage.get("shareGroup") || (t = !0), t
      }, e.prototype._onEnterGroup = function() {
        var t = this;
        t._isOpen && t.gMgr.rwdMgr.setCanRecv(7, (function() {
          t.doLogicRed("shareGroup.all")
        }), t)
      }, e.prototype._checkEnterByGroup = function() {
        var t = this;
        if (t._isOpen) {
          var e = t.gMgr.sdk.getLoginData();
          e && e.enterByGroup && t.gMgr.rwdMgr.setCanRecv(7, (function() {
            t.doLogicRed("shareGroup.all")
          }), t)
        }
      }, e
    }(t.RedCtrl_G);
    t.Red_shareGroup = e, s(e.prototype, "G.Red_shareGroup")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function r() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(r, e), r.prototype.doEnter = function(t) {
        var e = this;
        e._checkOpen(), e._isOpen || (e.onEmitter(t.usrCtrl, "lvl", e._checkOpen), e.onEmitter(t.taskCtrl_main, "curTaskId", e._checkOpen)), e.register("unionGroup.all", {
          type: 4,
          logicName: "logic_rwd"
        }, !0)
      }, r.prototype._checkOpen = function() {
        this._isOpen = t.UT.isTt() && this.gMgr.sysOpenCtrl.isOpen("sys_wxGroupShare"), this._isOpen && this.doAll()
      }, r.prototype.logic_rwd = function() {
        return !(!this._isOpen || !t.UT.isTt()) && 1 == this.gMgr.rwdMgr.getStatus(7)
      }, r
    }(t.RedCtrl_G);
    t.Red_unionGroup = e, s(e.prototype, "G.Red_unionGroup")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.doEnter = function() {
        var e = this;
        e._checkOpen();
        var i = e.gMgr;
        e._isOpen || (e.onEmitter(i.usrCtrl, "lvl", e._checkOpen), e.onEmitter(i.taskCtrl_main, "curTaskId", e._checkOpen)), e.onEmitter(i.rchgCardMgr, t.RchgCardMgr.ON_UPDATE_MB_MAP, e._onRchgCard), e.rchgRwdRecvMap = {};
        for (var n = [], o = t.D.m_c_task_inv(), a = i.taskCtrl_inv, s = i.rchgCardMgr, c = function(t) {
            var i = "actCultivateGift.task_" + (t + 1);
            e.register(i, {
              type: 4,
              logicEmitter: a,
              logicEvents: ["progress", "recvMap_pro"],
              logicHandler: function(i) {
                if (!e._isOpen || !o) return !1;
                var n = o.$rchgIds[t],
                  c = r.D.get("c_rchg", n);
                if (!s.isValid(c.subType)) return !1;
                e.rchgRwdRecvMap[n] = 1;
                for (var l, u, d, p, g = o.$classifications[t], f = a.d, h = f.progress, m = f.recvMap_pro, y = 0, _ = g; y < _.length; y++) {
                  var v = _[y];
                  for (p = h[v], l = m[v] || [], u = 1e4 * v + 1; r.D.has("c_task_inv", u);) {
                    if (d = r.D.get("c_task_inv", u), !(l.indexOf(u) >= 0) && (e.rchgRwdRecvMap[n] = 0, p >= d.value)) return !0;
                    u++
                  }
                }
                return !1
              }
            }, !0), n.push(e.genCndItem(i))
          }, l = 0; l < 3; l++) c(l);
        e.register("actCultivateGift.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, n)
        })
      }, i.prototype._onRchgCard = function() {
        this._isOpen && this.doAll()
      }, i.prototype._checkOpen = function() {
        var t = this,
          e = t._isOpen;
        e || (e = t._isOpen = t.gMgr.sysOpenCtrl.isOpen("sys_cultivateGift")) && t.doAll()
      }, i
    }(t.RedCtrl_G);
    t.Red_actCultivateGift = e, s(e.prototype, "G.Red_actCultivateGift")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function() {
        this.onEmitter(r.emitter, "RefreshOnZero", this._refreshOnZero)
      }, e.prototype._refreshOnZero = function() {
        var t = r.RED.mgr.get("fstRecharge");
        t && t.doAll()
      }, e
    }(t.RedCtrl_G);
    t.Red_firstRchgExt = e, s(e.prototype, "G.Red_firstRchgExt")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function() {
        var t = this;
        t._checkOpen();
        var e = t.gMgr;
        t._isOpen || (t.onEmitter(e.usrCtrl, "lvl", t._checkOpen), t.onEmitter(e.taskCtrl_main, "curTaskId", t._checkOpen)), t.onEmitter(r.emitter, "RefreshOnZero", t._refreshOnZero);
        var i = [];
        t.register("flowerPass.pass", {
          type: 4,
          logicName: "logic_pass",
          logicEvents: ["lvl", "rwdMap", "type"],
          logicEmitter: t._passCtrl
        }), i.push(t.genCndItem("flowerPass.pass")), t.register("flowerPass.task_daily", {
          type: 4,
          logicName: "logic_task_daily",
          logicEvents: ["recvMap_daily", "recordMap_daily"],
          logicEmitter: t._taskCtrl
        }), i.push(t.genCndItem("flowerPass.task_daily")), t.register("flowerPass.task_challenge", {
          type: 4,
          logicName: "logic_task_challenge",
          logicEvents: ["recvMap_challenge", "recordMap_challenge"],
          logicEmitter: t._taskCtrl
        }), i.push(t.genCndItem("flowerPass.task_challenge")), t.register("flowerPass.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, i)
        })
      }, e.prototype._checkOpen = function() {
        var t = this,
          e = t._isOpen;
        e || (e = t._isOpen = t.gMgr.sysOpenCtrl.isOpen("sys_flowerPass")) && (t._setPassCtrl(), t.doAll())
      }, e.prototype._setPassCtrl = function() {
        var t = this.gMgr.flowerPassMgr,
          e = t.getCurBid();
        this._passCtrl = t.mbMap[e], this._taskCtrl = this.gMgr.flowerPassTaskMgr.mbMap[e]
      }, e.prototype._refreshOnZero = function() {
        var t = this;
        if (t._isOpen) {
          var e = t.gMgr.flowerPassMgr,
            r = e.getCurBid();
          r && (e.mbMap[r] ? e.isEnd() ? t.doAll() : t.doLogicRed("flowerPass.task_daily") : e.enter((function() {
            t._setPassCtrl(), t.doAll()
          })))
        }
      }, e.prototype.logic_pass = function() {
        var t = this,
          e = t._passCtrl;
        if (!t._isOpen || !e || t.gMgr.flowerPassMgr.isEnd()) return !1;
        var r = e.d,
          i = r.lvl,
          n = r.rwdMap,
          o = r.type,
          a = n.free || [],
          s = n.pay || [];
        t.jumpLvl = i;
        for (var c = 1; c <= i; c++)
          if (a.indexOf(c) < 0 || s.indexOf(c) < 0 && 0 != o) return t.jumpLvl = c, !0;
        return !1
      }, e.prototype._checkTaskLogic = function(t, e) {
        var i = this.gMgr,
          n = this._taskCtrl,
          o = this._passCtrl;
        if (!this._isOpen || !n || !o || this.gMgr.flowerPassMgr.isEnd()) return !1;
        var a = o.d.bid,
          s = !1;
        return r.D.each("c_flowerPassTask", (function(r) {
          if (r.taskType == t && (!e || -1 != e.indexOf(r.id))) {
            var n = i.flowerPassTaskMgr.getTaskValue(a, r),
              o = i.flowerPassTaskMgr.isReceive(a, r);
            return n >= r.value && !o ? (s = !0, !0) : void 0
          }
        })), s
      }, e.prototype.logic_task_daily = function() {
        var t = this._taskCtrl,
          e = t && t.d.dailyTaskIds || [];
        return this._checkTaskLogic(1, e)
      }, e.prototype.logic_task_challenge = function() {
        return this._checkTaskLogic(2)
      }, e
    }(t.RedCtrl_G);
    t.Red_flowerPass = e, s(e.prototype, "G.Red_flowerPass")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function n() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(n, e), n.prototype.ctor = function() {
        this._bookTypeCtrlMap = {}
      }, n.prototype.doEnter = function() {
        var e = this;
        e._checkOpen();
        var i = e.gMgr;
        e._isOpen || (e.onEmitter(i.usrCtrl, "lvl", e._checkOpen), e.onEmitter(i.taskCtrl_main, "curTaskId", e._checkOpen)), e.onEmitter(r.emitter, "RefreshOnZero", e._refreshOnZero), e.gMgr.flowerElvesBookMgr.on(t.FlowerElvesBookMgr.ON_ADD_MB, (function(r) {
          var i = t.D.c_flowerElvesBook(r);
          e.addFlowerBookItem(i), e.refreshFlowerBookTypeRed()
        }));
        var n = [];
        e.register("flowerElves.passRwd", {
          type: 4,
          logicName: "logic_passRwd",
          logicEvents: ["lvl", "rwdMap", "type"],
          logicEmitter: e._passCtrl
        }), n.push(e.genCndItem("flowerElves.passRwd")), e.register("flowerElves.task_daily", {
          type: 4,
          logicName: "logic_task_daily",
          logicEvents: ["recvMap_daily", "recordMap_daily"],
          logicEmitter: e._taskCtrl
        }), n.push(e.genCndItem("flowerElves.task_daily")), e.register("flowerElves.task_challenge", {
          type: 4,
          logicName: "logic_task_challenge",
          logicEvents: ["recvMap_challenge", "recordMap_challenge"],
          logicEmitter: e._taskCtrl
        }), n.push(e.genCndItem("flowerElves.task_challenge")), e.register("flowerElves.pass", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, n)
        });
        var o = [];
        o.push(e.genCndItem("flowerElves.pass")), r.D.each("c_flowerElvesBook", (function(t, r) {
          e.addFlowerBookItem(t)
        })), e.refreshFlowerBookTypeRed(), o.push(e.genCndItem("flowerElves.book")), e.register("flowerElves.flowerAdd", {
          type: 4,
          logicName: "logic_flowerAdd"
        }), e.register("flowerElves.frdAdd", {
          type: 4,
          logicName: "logic_frdAdd",
          logicEmitter: r.emitter,
          logicEvent: "FlowerElvesAidMapChg"
        }), e.register("flowerElves.doubleAdd", {
          type: 4,
          logicName: "logic_doubleAdd"
        }), e.register("flowerElves.elvesAdd", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [e.genCndItem("flowerElves.flowerAdd"), e.genCndItem("flowerElves.frdAdd")])
        }), e.register("flowerElves.add", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [e.genCndItem("flowerElves.elvesAdd"), e.genCndItem("flowerElves.doubleAdd")])
        }), o.push(e.genCndItem("flowerElves.add")), e.register("flowerElves.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, o)
        })
      }, n.prototype.addFlowerBookItem = function(t) {
        var e = this,
          n = t.id,
          o = e.gMgr.flowerElvesBookMgr.getMb(n);
        if (o) {
          var a = r.D.getMCfg("c_flowerElvesBookLvl"),
            s = t.hiddenItems ? a.$lvMax2 : a.$lvMax;
          if (!(o.d.lvl >= s)) {
            var c = e.mgr.createCtrl(i, i.__className + "_" + n, (function(e) {
                e.bookId = n, e.ctrl = o, e.lvlMax = s, e.hiddenItem = !!t.hiddenItems
              })),
              l = t.type;
            return e._bookTypeCtrlMap[l] || (e._bookTypeCtrlMap[l] = []), e._bookTypeCtrlMap[l].push(c), c
          }
        }
      }, n.prototype.refreshFlowerBookTypeRed = function() {
        var t = this,
          e = t._bookTypeCtrlMap,
          i = [];
        for (var n in e) {
          for (var o = [], a = 0, s = e[n]; a < s.length; a++) {
            var c = s[a];
            o.push(c.genCndItem("flowerElves.isUP"))
          }
          var l = "flowerElves.book_" + n;
          t.unRegister(l), t.register(l, {
            type: 1,
            cnd: r.CND.Cnd.create(!1, o)
          }), i.push(t.genCndItem(l))
        }
        t.unRegister("flowerElves.book"), t.register("flowerElves.book", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, i)
        })
      }, n.prototype._checkOpen = function() {
        var t = this,
          e = t._isOpen;
        e || (e = t._isOpen = t.gMgr.sysOpenCtrl.isOpen("sys_flowerElves")) && (t._setPassCtrl(), t.doAll())
      }, n.prototype._setPassCtrl = function() {
        var t = this.gMgr.flowerElvesPassMgr,
          e = t.getCurBid();
        this._passCtrl = t.mbMap[e], this._taskCtrl = this.gMgr.flowerElvesPassTaskMgr.mbMap[e]
      }, n.prototype._refreshOnZero = function() {
        var t = this;
        if (t._isOpen) {
          var e = t.gMgr.flowerElvesPassMgr,
            r = e.getCurBid();
          r && (e.mbMap[r] ? e.isEnd() ? t.doAll() : t.doLogicRed("flowerElves.task_daily") : e.enter((function() {
            t._setPassCtrl(), t.doAll()
          })))
        }
      }, n.prototype.checkAddRed = function() {
        var t = this,
          e = t.gMgr,
          r = !1,
          i = e.gsStorage.get("flowerElvesAdd") || {},
          n = e.flowerElvesCtrl.getLastActCtrl();
        n ? i[0] !== n.d.batchId && (i[0] = n.d.batchId, i[1] = 0, t.setRed("flowerElves.flowerAdd", !0), r = !0) : (delete i[0], delete i[1], t.setRed("flowerElves.flowerAdd", !1), r = !0), (n = e.actMgr.getActiveActByTmpType(4401)) ? i[2] !== n.d.batchId && (i[2] = n.d.batchId, i[3] = 0, t.setRed("flowerElves.doubleAdd", !0), r = !0) : (delete i[2], delete i[3], t.setRed("flowerElves.doubleAdd", !1), r = !0), r && e.gsStorage.set("flowerElvesAdd", i)
      }, n.prototype.openFlowerAddUI = function() {
        var t = this;
        if (t.isRed("flowerElves.flowerAdd")) {
          var e = t.gMgr.gsStorage.get("flowerElvesAdd") || {};
          e[1] = 1, t.gMgr.gsStorage.set("flowerElvesAdd", e), t.setRed("flowerElves.flowerAdd", !1)
        }
        t.isRed("flowerElves.frdAdd") && (t.gMgr.gsStorage.set("flowerElvesFrdAdd", 1), t.setRed("flowerElves.frdAdd", !1))
      }, n.prototype.openDoubleAddUI = function() {
        var t = this.gMgr.gsStorage.get("flowerElvesAdd") || {};
        t[3] = 1, this.gMgr.gsStorage.set("flowerElvesAdd", t), this.setRed("flowerElves.doubleAdd", !1)
      }, n.prototype.logic_flowerAdd = function() {
        var t = this.gMgr.gsStorage.get("flowerElvesAdd") || {};
        return t && 0 === t[1]
      }, n.prototype.logic_frdAdd = function() {
        var e = t.D.m_c_flowerElves().$helpMax,
          i = this.gMgr.flowerElvesAidCtrl,
          n = i.d.effEndTime;
        if (n && r.DATE.isAfter(n, r.DATE.date())) return !1;
        var o = i.aidMap,
          a = this.gMgr.gsStorage.get("flowerElvesFrdAdd") || 0;
        return Object.keys(o).length >= e && 0 == a
      }, n.prototype.logic_doubleAdd = function() {
        var t = this.gMgr.gsStorage.get("flowerElvesAdd") || {};
        return t && 0 === t[3]
      }, n.prototype.logic_passRwd = function() {
        var e = this,
          r = e._passCtrl;
        if (!e._isOpen || !r || e.gMgr.flowerElvesPassMgr.isEnd()) return !1;
        var i = r.d,
          n = i.lvl,
          o = i.rwdMap,
          a = i.type,
          s = i.bid;
        if (!t.D.c_flowerElvesPassTerm(s)) return !1;
        var c = o.free || [],
          l = o.pay || [];
        e.jumpLvl = n;
        for (var u = 1; u <= n; u++)
          if (c.indexOf(u) < 0 || l.indexOf(u) < 0 && 0 != a) return e.jumpLvl = u, !0;
        return !1
      }, n.prototype._checkTaskLogic = function(t, e) {
        var i = this.gMgr,
          n = this._taskCtrl,
          o = this._passCtrl;
        if (!this._isOpen || !n || !o || this.gMgr.flowerElvesPassMgr.isEnd()) return !1;
        var a = o.d.bid,
          s = !1;
        return r.D.each("c_flowerElvesPassTask", (function(r) {
          if (r.taskType == t && (!e || -1 != e.indexOf(r.id))) {
            var n = i.flowerElvesPassTaskMgr,
              o = n.getTaskValue(a, r),
              c = n.isReceive(a, r);
            return o >= r.value && !c ? (s = !0, !0) : void 0
          }
        })), s
      }, n.prototype.logic_task_daily = function() {
        var t = this._taskCtrl,
          e = t && t.d.dailyTaskIds || [];
        return this._checkTaskLogic(1, e)
      }, n.prototype.logic_task_challenge = function() {
        return this._checkTaskLogic(2)
      }, n
    }(t.RedCtrl_G);
    t.Red_flowerElves = e, s(e.prototype, "G.Red_flowerElves");
    var i = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.doEnter = function() {
        var t = this,
          e = t.ctrl;
        e && (t.onEmitter(e, "lvl", (function() {
          t.unRegisterAll(), t.init()
        })), t.init())
      }, i.prototype.init = function() {
        var e = this,
          i = e.ctrl.d.lvl;
        if (!(i >= e.lvlMax)) {
          var n = r.D.get("c_flowerElvesBookLvl", i);
          if (n) {
            var o = t.D.c_flowerElvesBook(e.bookId),
              a = e.hiddenItem ? n.upCost20 : n.upCost,
              s = t.D.c_item(e.bookId).color,
              c = {};
            c[11] = {
              numRequired: n["goldCost" + s] || 0
            }, c[o.expId] = {
              numRequired: a
            }, e.register("flowerElves.isUP", {
              type: 2,
              numInfoMap: c
            }, !0)
          }
        }
      }, i
    }(t.RedCtrl_G);
    t.Red_flowerElvesBookItem = i, s(i.prototype, "G.Red_flowerElvesBookItem")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        var e = this;
        return (e = t.apply(this, arguments) || this)._isRed = !1, e
      }
      return c(e, t), e.prototype.doEnter = function() {
        var t = r.emitter;
        this.onEmitter(t, "AddDeskChange", this.onAddDesktopRed), this.register("addDesktop.all", {
          type: 4,
          logicName: "logic_addDesktop"
        }), this.onAddDesktopRed()
      }, e.prototype.onAddDesktopRed = function() {
        var t = this;
        t._isRed = !1, t.gMgr.sdk.query("collectToDesktop", {}, (function(e, r) {
          if (!e) {
            var i = t.gMgr.rwdMgr.getStatus(5);
            0 == i && t.gMgr.rwdMgr.setCanRecv(5), t._isRed = 2 !== i, t.doLogicRed("addDesktop.all")
          }
        }))
      }, e.prototype.logic_addDesktop = function() {
        return this.gMgr.gwStorage.get("addDesktopEnter") && (this._isRed = !1), this._isRed
      }, e
    }(t.RedCtrl_G);
    t.Red_addDesktop = e, s(e.prototype, "G.Red_addDesktop")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        var e = this;
        return (e = t.apply(this, arguments) || this)._isRed = !1, e
      }
      return c(e, t), e.prototype.doEnter = function() {
        var t = this,
          e = r.emitter;
        t.onEmitter(e, "SidebarChange", t.onSidebarRed), t.onEmitter(e, "RefreshOnZero", (function() {
          t.onSidebarRed()
        })), t.register("sidebar.all", {
          type: 4,
          logicName: "logic_sidebar"
        }), t.onSidebarRed()
      }, e.prototype.onSidebarRed = function() {
        var t = this;
        t._isRed = !1;
        var e = t.gMgr.gsStorage.get("sidebarEnter") || {};
        if (e.day && e.day != r.DATE.getTime(r.DATE.today())) return t._isRed = !0, void t.doLogicRed("sidebar.all");
        t.gMgr.sdk.query("sidebar", {}, (function(e, r) {
          e || t.doLogicRed("sidebar.all")
        }))
      }, e.prototype.logic_sidebar = function() {
        return this._isRed
      }, e
    }(t.RedCtrl_G);
    t.Red_sidebar = e, s(e.prototype, "G.Red_sidebar")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function r() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(r, e), r.prototype.doEnter = function() {
        this.onEmitter(this.gMgr.flowerGiftCtrl, "gradeRcd", this.checkFlowerGiftRed), this.onEmitter(this.gMgr.cultivateMgr, t.CultivateMgr.ON_ADD_MB, this.checkFlowerGiftRed), this.register("flowerGift.all", {
          type: 4,
          logicName: "logic_flowerGift"
        })
      }, r.prototype.checkFlowerGiftRed = function() {
        this.doLogicRed("flowerGift.all")
      }, r.prototype.logic_flowerGift = function() {
        var t = this.gMgr.flowerGiftCtrl.getContentMap(),
          e = this.gMgr.flowerGiftCtrl.d.gradeRcd || {};
        for (var r in t) {
          for (var i = t[r], n = 0, o = 0, a = i.length; o < a; o++) 3 == i[o].status && (n += 1);
          for (var s = e[r] || [], c = 0; c < 3; c++)
            if (n >= c + 1 && -1 == s.indexOf(c)) return !0
        }
        return !1
      }, r
    }(t.RedCtrl_G);
    t.Red_flowerGift = e, s(e.prototype, "G.Red_flowerGift")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        var e = this;
        return (e = t.apply(this, arguments) || this)._isRed = !0, e
      }
      return c(e, t), e.prototype.doEnter = function() {
        var t = this,
          e = r.emitter;
        t.onEmitter(e, "ShopGiftEnter", t.checkShopRed), t.onEmitter(e, "ShopGiftResetRed", t.resetShopRed), t.onEmitter(e, "RefreshOnZero", (function() {
          t.resetShopRed()
        })), t.register("shop.giftEnter", {
          type: 4,
          logicName: "logic_shopGiftEnter"
        });
        for (var i = [], n = 0, o = t.gMgr.shopGiftbagCtrl.getContentList(); n < o.length; n++) {
          var a = o[n].shopTmp;
          if (a && a.shareId) {
            var s = t.addGiftItem(a.id);
            s && i.push(s.genCndItem("shop.giftItemGet"))
          }
        }
        t.register("shop.giftItems", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, i)
        }), t.register("shop.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!0, [t.genCndItem("shop.giftEnter"), t.genCndItem("shop.giftItems")])
        })
      }, e.prototype.checkShopRed = function() {
        var t = this;
        t._isRed && (t._isRed = !1, t.doLogicRed("shop.giftEnter"))
      }, e.prototype.resetShopRed = function() {
        this._isRed = !0, this.doLogicRed("shop.giftEnter")
      }, e.prototype.addGiftItem = function(t) {
        return this.mgr.createCtrl(i, i.__className + "_" + t, (function(e) {
          e.shopId = t
        }))
      }, e.prototype.logic_shopGiftEnter = function() {
        return this._isRed
      }, e
    }(t.RedCtrl_G);
    t.Red_shop = e, s(e.prototype, "G.Red_shop");
    var i = function(e) {
      function i() {
        var t = this;
        return (t = e.apply(this, arguments) || this)._isRed = !0, t
      }
      return c(i, e), i.prototype.doEnter = function() {
        var t = this,
          e = t.gMgr.shopGiftbagCtrl;
        if (e) {
          var i = r.emitter;
          t.onEmitter(i, "ShopGiftEnter", t.checkShopRed), t.onEmitter(i, "RefreshOnZero", (function() {
            t.resetShopRed()
          })), t.onEmitter(e, "buyTimeRecord", (function() {
            var r = t.shopId;
            e && e.d && e.d.buyTimeRecord && r && e.d.buyTimeRecord[r] && t.doLogicRed("shop.giftItemGet")
          })), t.register("shop.giftItemGet", {
            type: 4,
            logicName: "logic_shopGiftItemGet"
          })
        }
      }, i.prototype.checkShopRed = function() {
        var t = this;
        t._isRed && (t._isRed = !1, t.doLogicRed("shop.giftItemGet"))
      }, i.prototype.resetShopRed = function() {
        this._isRed || (this._isRed = !0, this.doLogicRed("shop.giftItemGet"))
      }, i.prototype.logic_shopGiftItemGet = function() {
        var e = this,
          i = e.gMgr.shopGiftbagCtrl,
          n = e.shopId;
        if (!(i && i.d && i.d.buyTimeRecord && n)) return !1;
        var o = r.D.get("c_shop_giftbag", n);
        if (!o) return !1;
        var a = o.shareId;
        if (!t.UT.isCanAd(a)) return !1;
        var s = 0,
          c = 0,
          l = i.d;
        if (o.dLimit ? (s = Number(o.dLimit[0]), c = l.dRecord[n] || 0) : o.wLimit ? (s = Number(o.wLimit[0]), c = l.wRecord[n] || 0) : o.mLimit ? (s = Number(o.mLimit[0]), c = l.mRecord[n] || 0) : o.tLimit && (s = Number(o.tLimit[0]), c = l.tRecord[n] || 0), r.DATE.equalsDay(l.rTime, r.DATE.date()) || (c = 0), Math.max(s - c, 0) < 1) return !1;
        var u = l.buyTimeRecord[n];
        if (!u) return e._isRed;
        var d = r.DATE.date(u),
          p = r.DATE.addSeconds(d, o.cd),
          g = r.DATE.minus(p, r.DATE.date());
        return p && g > 0 ? (r.clearTimeout(e._eTimer), e._eTimer = r.setTimeout((function() {
          r.clearTimeout(e._eTimer), e._eTimer = null, e._isRed = !0, e.doLogicRed("shop.giftItemGet"), r.emitter.emit("ShopGiftResetRed")
        }), g), !1) : e._isRed
      }, i
    }(t.RedCtrl_G);
    t.Red_shopGiftItem = i, s(i.prototype, "G.Red_shopGiftItem")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function() {
        var t = [];
        this.register("setting.rwd", {
          type: 4,
          logicName: "logic_rwd",
          logicEvent: "RecvMsgPushRwd",
          logicEmitter: r.emitter
        }), t.push(this.genCndItem("setting.rwd")), this.register("setting.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, t)
        })
      }, e.prototype.openSettingUI = function() {
        this.setRed("setting.rwd", !1)
      }, e.prototype.logic_rwd = function() {
        return !!r.SYS.isNative && !this.gMgr.usrCtrl.getExtFVal("msgPushRwd")
      }, e
    }(t.RedCtrl_G);
    t.Red_setting = e, s(e.prototype, "G.Red_setting")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function() {
        var t = this;
        if (t._checkOpen(), !t._isOpen) {
          var e = t.gMgr;
          t.onEmitter(e.usrCtrl, "lvl", t._checkOpen), t.onEmitter(e.taskCtrl_main, "curTaskId", t._checkOpen)
        }
        t.register("antiFraud.all", {
          type: 4,
          logicName: "logic_rwd",
          logicEvent: "RecvAntiFraudRwd",
          logicEmitter: r.emitter
        })
      }, e.prototype._checkOpen = function() {
        var t = this,
          e = t._isOpen;
        e || (e = t._isOpen = t.gMgr.sysOpenCtrl.isOpen("sys_preventScams")) && t.doAll()
      }, e.prototype.logic_rwd = function() {
        var t = this;
        if (!t._isOpen) return !1;
        var e = t.gMgr.rwdMgr.getStatus(2);
        if (2 != e || r.DATE.equalsDay(r.DATE.date(), t.gMgr.rwdMgr.getMb(2).uTime)) return 2 != e;
        var i = t.gMgr.signTypeMgr.getMb(1);
        return i ? 2 != i.d.status : void 0
      }, e
    }(t.RedCtrl_G);
    t.Red_antiFraud = e, s(e.prototype, "G.Red_antiFraud")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function s() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(s, e), s.prototype.doEnter = function() {
        this._registerAllRed()
      }, s.prototype._registerAllRed = function() {
        var e = this.gMgr;
        this._updateDecorateRed(), this._updatePetRed(), e.zooCtrl.on("souvenirRwdList", this._updateSouvenirRwdRed, this), e.zooSouvenirMgr.on(t.ZooSouvenirMgr.ON_UPDATE_MB_MAP, this._updateSouvenirRwdRed, this), e.zooSouvenirMgr.on(t.ZooSouvenirMgr.ON_ADD_MB, this._updateSouvenirRed, this), e.zooSouvenirMgr.on(t.ZooSouvenirMgr.ON_UPDATE_MB_MAP, this._updateSouvenirRed, this), e.zooDecorateMgr.on(t.ZooDecorateMgr.ON_ADD_MB, this._updateDecorateRed, this), e.zooDecorateMgr.on(t.ZooDecorateMgr.ON_UPDATE_MB_MAP, this._updateDecorateRed, this), this.register("zoo.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [this.genCndItem("zoo.petEnter"), this.genCndItem("zoo.decorateEnter")])
        }, !0), this.register("zoo.zooLayerBotFunction", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [this.genCndItem("zoo.decorateEnter"), this.genCndItem("zoo.petSouvenirEnter")])
        }, !0), this.register("zoo.petSouvenirEnter", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [this.genCndItem("zoo.petSouvenirObtained"), this.genCndItem("zoo.petSouvenirRwd")])
        }, !0), this.register("zoo.petSouvenirRwd", {
          type: 0
        }, !0), this._updateSouvenirRwdRed(), this._updateSouvenirRed()
      }, s.prototype._updateSouvenirRed = function() {
        var t = this,
          e = t.gMgr.zooSouvenirMgr.mbMap,
          i = [],
          o = function(e) {
            var o = "zooSouvenirItem_" + e,
              a = r.RED.mgr.get(o);
            a = t.mgr.createCtrl(n, o, (function(t) {
              t.souvenirId = Number(e)
            })), i.push(a.genCndItem("zoo.souvenirItemUnread_" + e))
          };
        for (var a in e) o(a);
        t.register("zoo.petSouvenirObtained", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, i)
        }, !0)
      }, s.prototype._updateSouvenirRwdRed = function() {
        var t = this,
          e = !1,
          i = t.gMgr.zooCtrl.d.souvenirRwdList || [],
          n = (t.gMgr.zooSouvenirMgr.getMbs() || []).length,
          o = Math.max.apply(Math, __spreadArrays(i, [0])),
          a = r.D.get("c_zooSouvenirCollect", o + 1);
        a ? (e = n >= a.value, t.setRed("zoo.petSouvenirRwd", e)) : t.setRed("zoo.petSouvenirRwd", e)
      }, s.prototype._clearAllRed = function() {
        var e = this.gMgr;
        e.zooDecorateMgr.off(t.ZooDecorateMgr.ON_ADD_MB, this._updateDecorateRed, this), e.zooDecorateMgr.off(t.ZooDecorateMgr.ON_UPDATE_MB_MAP, this._updateDecorateRed, this), this.unRegisterAll();
        var i = e.zooDecorateMgr.mbMap;
        for (var n in i) {
          var o = "zooDecorateItem_" + n,
            a = r.RED.mgr.get(o);
          a && a.unRegisterAll()
        }
        var s = e.zooPetMgr.mbMap;
        for (var c in s) {
          var l = "zooPetItem_" + c,
            u = r.RED.mgr.get(l);
          u && u.unRegisterAll()
        }
      }, s.prototype._updateDecorateRed = function() {
        var t = this,
          e = t.gMgr.zooDecorateMgr.mbMap,
          n = {},
          a = [],
          s = function(e) {
            var i = "zooDecorateItem_" + e,
              a = r.RED.mgr.get(i);
            a = t.mgr.createCtrl(o, i, (function(t) {
              t.decorateId = Number(e)
            }));
            var s = r.D.get("c_zooDecorate", e);
            n[s.type] || (n[s.type] = []), n[s.type].push(a.genCndItem("zoo.decorateItem"))
          };
        for (var c in e) s(c);
        for (var l in i.ZooDecorateType) {
          var u = "zoo.decorateType_" + l;
          t.register(u, {
            type: 1,
            cnd: r.CND.Cnd.create(!1, n[l])
          }, !0), a.push(t.genCndItem(u))
        }
        t.register("zoo.decorateEnter", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, a)
        }, !0)
      }, s.prototype._updatePetRed = function() {
        var t = this,
          e = t.gMgr.zooPetMgr.mbMap,
          i = [],
          n = function(e) {
            if (1 === Number(e)) {
              var n = "zooPetItem_" + e,
                o = r.RED.mgr.get(n);
              o = t.mgr.createCtrl(a, n, (function(t) {
                t.pid = Number(e)
              })), i.push(o.genCndItem("zoo.petItem"))
            }
          };
        for (var o in e) n(o);
        t.register("zoo.petEnter", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, i)
        }, !0)
      }, s
    }(t.RedCtrl_G);
    t.Red_zoo = e, s(e.prototype, "G.Red_zoo");
    var n = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function() {
        var t = this.gMgr,
          e = this.souvenirId;
        this.ctrl = t.zooSouvenirMgr.getMb(e);
        var r = "zoo.souvenirItemUnread_" + this.souvenirId;
        this.register(r, {
          type: 4,
          logicName: "logic_souvenirUnread",
          logicEmitter: this.ctrl,
          logicEvent: "isRead"
        }, !0)
      }, e.prototype.logic_souvenirUnread = function() {
        var t = this.ctrl;
        return t && !t.d.isRead
      }, e
    }(t.RedCtrl_G);
    t.Red_zooSouvenirItem = n, s(n.prototype, "G.Red_zooSouvenirItem");
    var o = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function() {
        var t = this.gMgr,
          e = this.decorateId;
        this.ctrl = t.zooDecorateMgr.getMb(e);
        var i = "zoo.decorateItemUnread_" + this.decorateId;
        this.register(i, {
          type: 4,
          logicName: "logic_decorateItemUnread",
          logicEmitter: this.ctrl,
          logicEvent: "isRead"
        }, !0), this.register("zoo.decorateItem", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [this.genCndItem(i)])
        }, !0)
      }, e.prototype.logic_decorateItemUnread = function() {
        var t = this.ctrl;
        return t && !t.d.isRead
      }, e
    }(t.RedCtrl_G);
    t.Red_zooDecorateItem = o, s(o.prototype, "G.Red_zooDecorateItem");
    var a = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function() {
        var t = this,
          e = t.gMgr,
          i = t.pid;
        t.ctrl = e.zooPetMgr.getMb(i), t.register("zoo.petItemIsLose", {
          type: 4,
          logicName: "logic_petItemIsLose",
          logicEmitter: t.ctrl,
          logicEvent: "status"
        }, !0);
        var n = [];
        r.D.each("c_shop_item_9", (function(i) {
          var o = i.id;
          if (-1 !== o && 90001 === o) {
            var a = {
                11: {
                  numRequired: i && i.costs && Number(i.costs[0][1]) || 0
                }
              },
              s = "zoo.petItemEnoughFoodCost_" + o;
            t.register(s, {
              type: 2,
              numInfoMap: a
            }, !0);
            var c = e.shopMgr.getMb(9),
              l = "zoo.petItemUnLimitBuyFoodNum_" + o;
            t.register(l, {
              type: 4,
              logicEmitter: c,
              logicEvents: ["dRecord"],
              logicHandler: function(t) {
                var r = e.shopMgr.getMb(9),
                  n = Number(i.dLimit[0]),
                  o = 0;
                return r && (o = (r.d.dRecord || {})[i.id] || 0), !n || o < n
              }
            }, !0);
            var u = "zoo.petItemCanBuyFood_" + o;
            t.register(u, {
              type: 1,
              cnd: r.CND.Cnd.create(!0, [t.genCndItem(s), t.genCndItem(l)])
            }, !0), n.push(t.genCndItem(u))
          }
        })), t.register("zoo.petItemFoodShop", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, __spreadArrays(n))
        }, !0), t.register("zoo.petItemIsEmptyFood", {
          type: 4,
          logicName: "logic_petItemIsEmptyFood",
          logicEmitter: t.ctrl,
          logicEvent: "foodstuffArr"
        }, !0), t.register("zoo.petItemHasFoodRice", {
          type: 2,
          numInfoMap: {
            1501: {
              numRequired: 1
            }
          }
        }, !0), t.register("zoo.petItemHasFoodFish", {
          type: 2,
          numInfoMap: {
            1502: {
              numRequired: 1
            }
          }
        }, !0), t.register("zoo.petItemHasFood", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [t.genCndItem("zoo.petItemHasFoodRice"), t.genCndItem("zoo.petItemHasFoodFish")])
        }, !0), t.register("zoo.petItemTipAddFood", {
          type: 1,
          cnd: r.CND.Cnd.create(!0, [t.genCndItem("zoo.petItemHasFood"), t.genCndItem("zoo.petItemIsEmptyFood")])
        }, !0), t.register("zoo.petItemMaowan", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [t.genCndItem("zoo.petItemTipAddFood"), t.genCndItem("zoo.petItemFoodShop")])
        }, !0), t.register("zoo.petItemCanFondle", {
          type: 4,
          logicName: "logic_petItemCanFondle",
          logicEmitter: t.ctrl,
          logicEvents: ["status", "moodValue", "strokeCdTime"]
        }, !0), t.register("zoo.petItemHasEvent", {
          type: 4,
          logicName: "logic_petItemHasEvent",
          logicEmitter: t.ctrl,
          logicEvents: ["status", "statusCdTime", "goOutCdTime"]
        }, !0), t.register("zoo.petItem", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [t.genCndItem("zoo.petItemIsLose"), t.genCndItem("zoo.petItemMaowan"), t.genCndItem("zoo.petItemCanFondle"), t.genCndItem("zoo.petItemHasEvent")])
        }, !0), t.updateExtRed()
      }, e.prototype.logic_petItemIsLose = function() {
        var t = this.ctrl,
          e = t && t.d.status;
        return 5 === e || 6 === e
      }, e.prototype.logic_petItemIsEmptyFood = function() {
        var t = this.ctrl;
        return !(t && t.d.foodstuffArr || []).length
      }, e.prototype.logic_petItemCanFondle = function() {
        var t = this.ctrl.d,
          e = r.D.getMCfg("c_zoo"),
          i = r.D.get("c_zooState", t.status);
        return !(i && 0 == i.isTouch || t.moodValue >= e.$moodMax1 || t.strokeCdTime && r.DATE.isBefore(r.DATE.date(), t.strokeCdTime))
      }, e.prototype.logic_petItemHasEvent = function() {
        for (var t = this.gMgr.zooLogMgr.getNeedHandleLog(this.pid) || [], e = [], i = r.DATE.date(), n = 0; n < t.length; n++) {
          var o = t[n];
          if (4 != o.proType && 9001 != o.goOutEventId && 9002 != o.goOutEventId && 1001 != o.goOutEventId && 6001 != o.goOutEventId && 7001 != o.goOutEventId) {
            var a = r.D.get("c_zooEvent", o.goOutEventId);
            if (a && a.outTime) {
              var s = r.DATE.addMinutes(r.DATE.date(o.cTime), a.outTime);
              if (r.DATE.getTime(s) - r.DATE.getTime(i) < 0) continue
            }
            e.push(o)
          }
        }
        return e.length > 0
      }, e.prototype.updateExtRed = function() {
        this.gMgr.gwStorage.get("zoo_isTdyLookFoodShop") && this.unRegister("zoo.petItemFoodShop")
      }, e
    }(t.RedCtrl_G);
    t.Red_zooPetItem = a, s(a.prototype, "G.Red_zooPetItem")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function() {
        var t = this.mgr.createCtrl(i, "signType.logic_1", (function(t) {})),
          e = this.mgr.createCtrl(n, "signType.logic_2", (function(t) {}));
        this.register("signType.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [t.genCndItem("signType.logic_1"), e.genCndItem("signType.logic_2")])
        }, !0)
      }, e
    }(t.RedCtrl_G);
    t.Red_signType = e, s(e.prototype, "G.Red_signType");
    var i = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.doEnter = function() {
        this._checkOpen();
        var t = this.gMgr;
        this.onEmitter(t.usrCtrl, "lvl", this._checkOpen), this._isOpen
      }, i.prototype._registerRed = function() {
        this.onEmitter(r.emitter, "RefreshOnZero", this._refreshOnZero);
        var t = this.gMgr.signTypeMgr.getMb(3);
        t && this.register("signType.logic_1", {
          type: 4,
          logicName: "logic_revisit",
          logicEvent: "status",
          logicEmitter: t
        })
      }, i.prototype.logic_revisit = function() {
        return !!this._isOpen && 2 !== this.gMgr.signTypeMgr.getMb(3).d.status
      }, i.prototype._refreshOnZero = function() {
        this._isOpen && this._checkOpen()
      }, i.prototype._checkOpen = function() {
        var e = this,
          r = window.CCB && window.CCB.MG,
          i = t.UT.isZfb() && "Browser" == r.getSystemInfoSync().platform;
        e._isOpen = !i && e.gMgr.sysOpenCtrl.isOpen("sign_3"), e._isOpen && e.gMgr.signTypeMgr.enter({
          type: 3
        }, (function() {
          e._registerRed(), e.doAll()
        }))
      }, i
    }(t.RedCtrl_G);
    t.Red_signTypeStatus_1 = i, s(i.prototype, "G.Red_signTypeStatus_1");
    var n = function(e) {
      function r() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(r, e), r.prototype.doEnter = function() {
        var t = this;
        if (t._checkOpen(), !t._isOpen) {
          var e = t.gMgr;
          t.onEmitter(e.usrCtrl, "lvl", t._checkOpen)
        }
      }, r.prototype._registerRed = function() {
        this.register("signType.open2", {
          type: 4,
          logicName: "logic_isOpen"
        }, !0);
        var t = this.gMgr.signTypeMgr.getMb(2);
        t && this.register("signType.logic_2", {
          type: 4,
          logicName: "logic_pc",
          logicEvent: "status",
          logicEmitter: t
        })
      }, r.prototype.logic_pc = function() {
        return !!this._isOpen && !this.gMgr.gwStorage.get("zfbPcLinkRed") && 2 !== this.gMgr.signTypeMgr.getMb(2).d.status
      }, r.prototype._checkOpen = function() {
        var e = this,
          r = window.CCB && window.CCB.MG,
          i = t.UT.isZfb() && "Browser" == r.getSystemInfoSync().platform;
        e._isOpen = i && e.gMgr.sysOpenCtrl.isOpen("sign_2"), e._isOpen && e.gMgr.signTypeMgr.enter({
          type: 2
        }, (function() {
          e._registerRed(), e.doAll()
        }))
      }, r.prototype.logic_isOpen = function() {
        return this._isOpen
      }, r
    }(t.RedCtrl_G);
    t.Red_signTypeStatus_2 = n, s(n.prototype, "G.Red_signTypeStatus_2")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        var e = this;
        return (e = t.apply(this, arguments) || this)._isRed = !1, e
      }
      return c(e, t), e.prototype.doEnter = function() {
        var t = r.emitter;
        this.onEmitter(t, "CollectChange", this.onCollectRed), this.register("collect.all", {
          type: 4,
          logicName: "logic_collect"
        }), this.onCollectRed()
      }, e.prototype.onCollectRed = function() {
        var t = this;
        t._isRed = !1, t.gMgr.sdk.query("enterByMiniProgram", {}, (function(e, r) {
          if (!e) {
            var i = t.gMgr.rwdMgr.getStatus(6);
            0 == i && t.gMgr.rwdMgr.setCanRecv(6), t._isRed = 2 !== i, t.doLogicRed("collect.all")
          }
        }))
      }, e.prototype.logic_collect = function() {
        return this._isRed
      }, e
    }(t.RedCtrl_G);
    t.Red_collect = e, s(e.prototype, "G.Red_collect")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function() {
        var t = this;
        if (t._checkOpen(), !t._isOpen) {
          var e = t.gMgr;
          t.onEmitter(e.usrCtrl, "lvl", t._checkOpen), t.onEmitter(e.taskCtrl_main, "curTaskId", t._checkOpen)
        }
        t.onEmitter(r.emitter, "LiveEnter", t._liveEnter), t.register("live.all", {
          type: 4,
          logicName: "logic_all"
        })
      }, e.prototype._liveEnter = function() {
        this.gMgr.gsStorage.set("live", 1), this.doLogicRed("live.all")
      }, e.prototype._checkOpen = function() {
        var t = this,
          e = t._isOpen;
        e || (e = t._isOpen = t.gMgr.sysOpenCtrl.isOpen("act_liveTrailer")) && t.doAll()
      }, e.prototype.logic_all = function() {
        if (!this._isOpen) return !1;
        var t = !1;
        return this.gMgr.gsStorage.get("live") || (t = !0), t
      }, e
    }(t.RedCtrl_G);
    t.Red_live = e, s(e.prototype, "G.Red_live")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        var t = this;
        return (t = e.apply(this, arguments) || this)._isOpen = !1, t._isRegistered = !1, t.isNeedQuerySDK = !1, t
      }
      return c(i, e), i.prototype.doEnter = function() {
        var t = this;
        if (t._checkOpen(), !t._isOpen) {
          var e = t.gMgr;
          t.onEmitter(e.usrCtrl, "lvl", t._checkOpen), t.onEmitter(e.taskCtrl_main, "curTaskId", t._checkOpen)
        }
      }, i.prototype._checkOpen = function() {
        var e = this;
        if ((t.UT.isWx() || t.UT.isZfb()) && e.gMgr.sdk.isEnabled("gameClub")) {
          var r = e._isOpen;
          r || (r = e._isOpen = e.gMgr.sysOpenCtrl.isOpen("jump_yxq")) && !e._isRegistered && (e.registerRed(), e.doAll())
        }
      }, i.prototype.registerRed = function() {
        var t = this;
        if (!t._isRegistered) {
          t._isRegistered = !0, t.onEmitter(r.emitter, "RefreshOnZero", (function() {
            t.gMgr.gwStorage.set("gameClubEnter", 0), t.doLogicRed("gameClub.enterClub")
          })), t.onEmitter(r.emitter, "GameClubExclusiveRwd", (function() {
            t._checkIsNeedQuerySDK()
          })), t.onEmitter(r.emitter, "GameClubDailyRwd", (function() {
            t._checkIsNeedQuerySDK()
          })), t.onEmitter(r.emitter, "QueryGameClubData", (function() {
            t._queryGameClubData()
          }));
          var e = [];
          t.register("gameClub.sign", {
            type: 4,
            logicName: "logic_sign",
            logicEmitter: r.emitter,
            logicEvent: "GameClubSignRwd"
          }), e.push(t.genCndItem("gameClub.sign")), t.register("gameClub.exclusive", {
            type: 4,
            logicName: "logic_exclusive",
            logicEmitter: r.emitter,
            logicEvent: "GameClubExclusiveRwd"
          }), e.push(t.genCndItem("gameClub.exclusive")), t.register("gameClub.daily", {
            type: 4,
            logicName: "logic_daily",
            logicEmitter: r.emitter,
            logicEvent: "GameClubDailyRwd"
          }), e.push(t.genCndItem("gameClub.daily")), t.register("gameClub.enterClub", {
            type: 4,
            logicName: "logic_enterClub",
            logicEmitter: r.emitter,
            logicEvent: "GameClubEnter"
          }), e.push(t.genCndItem("gameClub.enterClub")), t.register("gameClub.all", {
            type: 1,
            cnd: r.CND.Cnd.create(!1, e)
          }), t._checkIsNeedQuerySDK()
        }
      }, i.prototype._getChn = function() {
        return t.UT.isWx() ? 1 : t.UT.isZfb() ? 2 : null
      }, i.prototype.checkHasCanGetTask = function(t) {
        var e = this._getChn();
        if (!e) return !1;
        for (var r = this.gMgr.gameClubMgr.getTaskList(t, e), i = 0, n = r.length; i < n; i++)
          if (1 == r[i].status) return !0;
        return !1
      }, i.prototype.logic_sign = function() {
        return t.UT.isWx() && this.checkHasCanGetTask(2)
      }, i.prototype.logic_exclusive = function() {
        return this.checkHasCanGetTask(1)
      }, i.prototype.logic_daily = function() {
        return t.UT.isZfb() && this.checkHasCanGetTask(3)
      }, i.prototype.logic_enterClub = function() {
        var t = this.gMgr.gwStorage.get("gameClubEnter");
        return !t || !r.DATE.equalsDay(r.DATE.date(t), r.DATE.date())
      }, i.prototype._checkIsNeedQuerySDK = function() {
        var t = this,
          e = t._getChn();
        if (!e) return !1;
        for (var r = t.gMgr.gameClubMgr.getTaskList(1, e), i = !1, n = 0, o = r.length; n < o; n++)
          if (3 != r[n].status) {
            i = !0;
            break
          } if (!i && 2 == e)
          for (var a = t.gMgr.gameClubMgr.getTaskList(3, e), s = 0, c = a.length; s < c; s++)
            if (3 != a[s].status) {
              i = !0;
              break
            } t.isNeedQuerySDK = i
      }, i.prototype._queryGameClubData = function() {
        var t = this,
          e = t.isNeedQuerySDK,
          i = t._getChn();
        if (e) {
          var n = [];
          1 == i ? n = [{
            type: 1
          }, {
            type: 5
          }, {
            type: 6
          }, {
            type: 7
          }, {
            type: 9
          }] : 2 == i && (n = [{
            type: 1
          }, {
            type: 4
          }, {
            type: 6
          }, {
            type: 12
          }]), t.gMgr.sdk.query("getGameClubData", {
            dataTypeList: n
          }, (function(e, n) {
            e || (t.gMgr.gameClubMgr.enter(n, (function() {
              t.doLogicRed("gameClub.exclusive"), r.emitter.emit("RefreshGameClubData")
            })), 2 == i && t.gMgr.gameClubMgr.enterClub(n, (function() {
              t.doLogicRed("gameClub.daily"), r.emitter.emit("GameClubDailyRwd")
            })))
          }))
        }
      }, i
    }(t.RedCtrl_G);
    t.Red_gameClub = e, s(e.prototype, "G.Red_gameClub")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function() {
        this._judgeboostRwd_1()
      }, e.prototype._judgeboostRwd_1 = function() {
        r.RED.mgr.get("boost") && this.gMgr.boostCtrl._refreshRedCtrl()
      }, e
    }(t.RedCtrl_G);
    t.Red_boostExt = e, s(e.prototype, "G.Red_boostExt")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        var e = this;
        return (e = t.apply(this, arguments) || this)._isRed = !1, e
      }
      return c(e, t), e.prototype.doEnter = function() {
        var t = r.emitter;
        this.onEmitter(t, "AddDeskChange", this.onRwdEentryAddDesktopRed), this.register("rwdEentryAddDesktop.all", {
          type: 4,
          logicName: "logic_rwdEentryAddDesktop"
        }), this.onRwdEentryAddDesktopRed()
      }, e.prototype.onRwdEentryAddDesktopRed = function() {
        var t = this;
        t.gMgr.sdk.query("collectToDesktop", {}, (function(e, r) {
          if (!e) {
            var i = t.gMgr.rwdMgr.getStatus(5);
            0 == i && t.gMgr.rwdMgr.setCanRecv(5), t._isRed = 2 !== i, t.doLogicRed("rwdEentryAddDesktop.all")
          }
        }))
      }, e.prototype.logic_rwdEentryAddDesktop = function() {
        return this.gMgr.gwStorage.get("rwdEentryAddDesktopEnter") && (this._isRed = !1), this._isRed
      }, e
    }(t.RedCtrl_G);
    t.Red_rwdEentryAddDesktop = e, s(e.prototype, "G.Red_rwdEentryAddDesktop")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function r() {
        var t = this;
        return (t = e.apply(this, arguments) || this)._isOpen = !1, t._isRegistered = !1, t
      }
      return c(r, e), r.prototype.doEnter = function() {
        this._checkOpen()
      }, r.prototype._checkOpen = function() {
        var e = this;
        e._isOpen = t.UT.isWx() && e.gMgr.sysOpenCtrl.isOpen("sys_wxRank"), e._isOpen && (e._isRegistered || (e.registerRed(), e.doAll()))
      }, r.prototype.registerRed = function() {
        this._isRegistered || (this._isRegistered = !0, this.register("wxFriendRank.all", {
          type: 4,
          logicName: "logic_all"
        }, !0))
      }, r.prototype.logic_all = function() {
        return !this.gMgr.gsStorage.get("wxFriendRankEntered")
      }, r
    }(t.RedCtrl_G);
    t.Red_wxFriendRank = e, s(e.prototype, "G.Red_wxFriendRank")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.doEnter = function() {
        var e = this;
        if (e._checkOpen(), !e._isOpen) {
          var r = e.gMgr;
          e.onEmitter(r.usrCtrl, "lvl", e._checkOpen), e.onEmitter(r.taskCtrl_main, "curTaskId", e._checkOpen)
        }
        e.register("fans.all", {
          type: 4,
          logicName: "logic_all"
        }, !0), e.onEmitter(e.gMgr.gameCfgMgr, t.GameCfgMgr.ON_ADD_MB, e._checkRed)
      }, i.prototype._checkRed = function() {
        this.doLogicRed("fans.all")
      }, i.prototype._checkOpen = function() {
        var t = this,
          e = t._isOpen;
        e || (e = t._isOpen = t.gMgr.sysOpenCtrl.isOpen("act_ttFansReward")) && t.doAll()
      }, i.prototype.logic_all = function() {
        if (!this._isOpen) return !1;
        var t = this.gMgr.gameCfgMgr.getContent(8) || {};
        if (!t || !t.ttFansData) return !1;
        var e = t.ttFansData,
          i = e.termId,
          n = e.openIndexList,
          o = e.timeList,
          a = o[0],
          s = o[1],
          c = r.DATE.getTime(r.DATE.date()),
          l = (this.gMgr.usrExtraCtrl.d.ttFansRwd || {})[i] || [];
        if (c < a || c > s) return !1;
        if (0 === n.length) return !1;
        for (var u = 0, d = n; u < d.length; u++) {
          var p = d[u];
          if (-1 === l.indexOf(p)) return !0
        }
        return !1
      }, i
    }(t.RedCtrl_G);
    t.Red_fans = e, s(e.prototype, "G.Red_fans")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function() {
        var t = this;
        if (r.SYS.isNative) {
          if (t._checkOpen(), !t._isOpen) {
            var e = t.gMgr;
            t.onEmitter(e.usrCtrl, "lvl", t._checkOpen), t.onEmitter(e.taskCtrl_main, "curTaskId", t._checkOpen)
          }
          t.onEmitter(r.emitter, "LiveRecruitEnter", t.LiveRecruitEnter), t.register("liveRecruit.all", {
            type: 4,
            logicName: "logic_all"
          })
        }
      }, e.prototype.LiveRecruitEnter = function() {
        this.gMgr.gsStorage.set("liveRecruit", 1), this.doLogicRed("liveRecruit.all")
      }, e.prototype._checkOpen = function() {
        var t = this,
          e = t._isOpen;
        e || (e = t._isOpen = t.gMgr.sysOpenCtrl.isOpen("sys_liveRecruit")) && t.doAll()
      }, e.prototype.logic_all = function() {
        if (!this._isOpen) return !1;
        var t = !1;
        return this.gMgr.gsStorage.get("liveRecruit") || (t = !0), t
      }, e
    }(t.RedCtrl_G);
    t.Red_liveRecruit = e, s(e.prototype, "G.Red_liveRecruit")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        var e = this;
        return (e = t.apply(this, arguments) || this).hasQuestionnaire = !1, e._isOpen = !1, e
      }
      return c(e, t), e.prototype.doEnter = function() {
        var t = this;
        t._checkOpen();
        var e = t.gMgr;
        t._isOpen || (t.onEmitter(e.usrCtrl, "lvl", t._checkOpen), t.onEmitter(e.taskCtrl_main, "curTaskId", t._checkOpen)), t.onEmitter(e.sdk, "onShow", t.onQuestionnaireRed), t.register("questionnaire.all", {
          type: 4,
          logicName: "logic_questionnaire"
        }, !0)
      }, e.prototype._checkOpen = function() {
        var t = this,
          e = t._isOpen;
        e || (e = t._isOpen = t.gMgr.sysOpenCtrl.isOpen("questionResearch")) && t.onQuestionnaireRed()
      }, e.prototype.onQuestionnaireRed = function() {
        var t = this;
        t.hasQuestionnaire = !1;
        var e = t.gMgr.sdk;
        e.isOpened("questionnaireRed") && t._isOpen && !r.PROJ.isAud && e.query("questionnaireRed", {}, (function(e, r) {
          e || (t.hasQuestionnaire = r.num > 0, console.log("questionnaireRed结果", t.hasQuestionnaire), t.doLogicRed("questionnaire.all"))
        }))
      }, e.prototype.logic_questionnaire = function() {
        return this.hasQuestionnaire && this._isOpen
      }, e
    }(t.RedCtrl_G);
    t.Red_questionnaire = e, s(e.prototype, "G.Red_questionnaire")
  }(n || (n = {})),
  function(t) {
    var e = function(e) {
      function i() {
        return null !== e && e.apply(this, arguments) || this
      }
      return c(i, e), i.prototype.doEnter = function() {
        this._registerAllRed()
      }, i.prototype._registerAllRed = function() {
        var e = this.gMgr,
          i = e.decorateUsrCtrl;
        e.decorateMgr.on(t.DecorateMgr.ON_ADD_MB, this._updateDecorate, this), e.decorateMgr.on(t.DecorateMgr.ON_UPDATE_MB_MAP, this._updateDecorate, this), this.register("decorate.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [this.genCndItem("decorate.made"), this.genCndItem("decorate.canRecv")])
        }, !0), this.register("decorate.canRecv", {
          type: 4,
          logicName: "logic_canRecv",
          logicEmitter: i,
          logicEvents: ["lvl", "rcvLvlList"]
        }, !0), this._updateDecorate()
      }, i.prototype._updateDecorate = function() {
        var t = this,
          e = t.gMgr.decorateMgr.getMbs(),
          r = e.length;
        t.setRed("decorate.made", !1);
        for (var i = 0; i < r; i++)
          if (2 != e[i].d.status) return void t.setRed("decorate.made", !0)
      }, i.prototype.logic_canRecv = function() {
        return this.gMgr, !1
      }, i
    }(t.RedCtrl_G);
    t.Red_decorate = e, s(e.prototype, "G.Red_decorate")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function(t) {
        this.register("miniGame.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, [this.genCndItem("miniGame_flower")])
        }), this.register("miniGame_flower", {
          type: 4,
          logicName: "logic_flower"
        })
      }, e.prototype.logic_flower = function() {
        return !this.gMgr.gsStorage.get("miniGameSynthesisEnter")
      }, e
    }(t.RedCtrl_G);
    t.Red_miniGame = e, s(e.prototype, "G.Red_miniGame")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function() {
        this._registerFuncnIconRed()
      }, e.prototype._registerFuncnIconRed = function() {
        var t = [];
        r.D.each("c_mainIcon", (function(e, i) {
          var n = e.region;
          if (n && e.redCtrl) {
            var o = e.redKey,
              a = r.RED.mgr.get(e.redCtrl);
            a && 2 == n && t.push(a.genCndItem(o))
          }
        }), null, {
          id: 1,
          region: 1,
          redKey: 1,
          redCtrl: 1
        }), this.register("association.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, t)
        }, !0)
      }, e
    }(t.RedCtrl_G);
    t.Red_association = e, s(e.prototype, "G.Red_association")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.doEnter = function() {
        var t = r.emitter;
        this.onEmitter(t, "HomeIconArea4ExtShowChg", this._area4ExtShowChg), this.onEmitter(t, "HomeIconArea7ExtShowChg", this._area7ExtShowChg), this._registerFuncnIconRed()
      }, e.prototype._registerFuncnIconRed = function() {
        var t = this,
          e = [],
          i = [],
          n = [],
          o = [],
          a = [],
          s = [];
        r.D.each("c_mainIcon", (function(t, c) {
          var l = t.region;
          if (l && t.redCtrl) {
            var u = t.redKey,
              d = r.RED.mgr.get(t.redCtrl);
            d && (3 == l ? o.push(d.genCndItem(u)) : 4 == l ? e.push(d.genCndItem(u)) : 5 == l ? n.push(d.genCndItem(u)) : 6 == l ? a.push(d.genCndItem(u)) : 7 == l ? i.push(d.genCndItem(u)) : 8 == l && s.push(d.genCndItem(u)))
          }
        }), null, {
          id: 1,
          region: 1,
          redKey: 1,
          redCtrl: 1
        }), t.unRegisterAll();
        var c = r.RED.mgr.get("actIPCardCollect");
        c && s.push(c.genCndItem("actIP.all")), e.length && (t.register("homeUI.area4Ext", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, e)
        }, !0), t.register("homeUI.area4ExtShow", {
          type: 4,
          logicName: "logic_area4ExtShow"
        }, !0), t.register("homeUI.area4ExtShowAll", {
          type: 1,
          cnd: r.CND.Cnd.create(!0, [t.genCndItem("homeUI.area4Ext"), t.genCndItem("homeUI.area4ExtShow")])
        }, !0)), i.length && (t.register("homeUI.area7Ext", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, i)
        }, !0), t.register("homeUI.area7ExtShow", {
          type: 4,
          logicName: "logic_area7ExtShow"
        }, !0), t.register("homeUI.area7ExtShowAll", {
          type: 1,
          cnd: r.CND.Cnd.create(!0, [t.genCndItem("homeUI.area7Ext"), t.genCndItem("homeUI.area7ExtShow")])
        }, !0));
        var l = [];
        r.D.each("c_actDrawIcon", (function(t) {
          if (t.redCtrl) {
            var e = r.RED.mgr.get(t.redCtrl);
            e && l.push(e.genCndItem(t.redKey))
          }
        })), t.register("rchg.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, n)
        }, !0), t.register("welfare.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, o)
        }, !0), t.register("act.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, a)
        }, !0), t.register("draw.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, l)
        }, !0), t.register("actIP.all", {
          type: 1,
          cnd: r.CND.Cnd.create(!1, s)
        }, !0)
      }, e.prototype._area4ExtShowChg = function(t) {
        this._isShowArea4Ext = t && t.isShow, this.doLogicRed("homeUI.area4ExtShow")
      }, e.prototype.logic_area4ExtShow = function() {
        return !this._isShowArea4Ext
      }, e.prototype._area7ExtShowChg = function(t) {
        this._isShowArea7Ext = t && t.isShow, this.doLogicRed("homeUI.area7ExtShow")
      }, e.prototype.logic_area7ExtShow = function() {
        return !this._isShowArea7Ext
      }, e
    }(t.RedCtrl_G);
    t.Red_homeUI = e, s(e.prototype, "G.Red_homeUI")
  }(n || (n = {})),
  function(t) {
    var e = function(t) {
      function e() {
        return null !== t && t.apply(this, arguments) || this
      }
      return c(e, t), e.prototype.ctor = function() {}, e.prototype.createCtrl = function(t, e, i) {
        var n = new t,
          o = this.gMgr;
        return n.mgr = this, n.name = e || n.__className, n.gMgr = o, i && i(n), r.RED.mgr.register(n), r.__enterGame(n), n
      }, e.prototype._onEnterGame = function(t) {
        for (var r = e.redList, i = 0, n = r.length; i < n; i++) {
          var o = r[i].__className.split("_"),
            a = o.length > 1 && o[1];
          this.createCtrl(r[i], a)
        }
      }, e
    }(t.BaseCtrl);
    t.RedMgr = e, s(e.prototype, "G.RedMgr"), e.redList = [t.Red_test, t.Red_usr, t.Red_album, t.Red_orderPalace, t.Red_friend, t.Red_signDaily, t.Red_roadGrow, t.Red_benefitBox, t.Red_task, t.Red_actHoney, t.Red_actCyclicNote, t.Red_actCyclicVase, t.Red_actCyclicStory, t.Red_actFlowerBattle, t.Red_actQixi, t.Red_actHalloween, t.Red_actNational2025, t.Red_actFeast, t.Red_actEliminate, t.Red_actGame2048, t.Red_actIPDlyGift, t.Red_actIPCardCollect, t.Red_actIPFlowerGuard, t.Red_actIPFlowWater, t.Red_actIPFlowerFall, t.Red_actIPTreasure, t.Red_fmlExt, t.Red_bagExt, t.Red_fmlRace, t.Red_rchgSum, t.Red_sevenSignExt, t.Red_storyMain, t.Red_callFriend, t.Red_actCultivateGift, t.Red_firstRchgExt, t.Red_flowerPass, t.Red_flowerElves, t.Red_addDesktop, t.Red_sidebar, t.Red_flowerGift, t.Red_shop, t.Red_setting, t.Red_antiFraud, t.Red_collect, t.Red_zoo, t.Red_signType, t.Red_shareGroup, t.Red_unionGroup, t.Red_live, t.Red_gameClub, t.Red_boostExt, t.Red_actIPDmdGift, t.Red_decorate, t.Red_wxFriendRank, t.Red_fans, t.Red_liveRecruit, t.Red_actIPDeckShop, t.Red_rwdEentryAddDesktop, t.Red_questionnaire, t.Red_miniGame, t.Red_actIPCardWelfare, t.Red_association, t.Red_homeUI], t.GMgr.register(e)
  }(n || (n = {})),
  function(t) {
    r.initCtrlInstGetter(["sdk", "soundCtrl", "gwStorage", "gsStorage"]), r.__define(t, "gMgr", (function() {
      return r.__gMgr
    }), (function() {}))
  }(n || (n = {})), o = n || (n = {}), r.STR.registerTranser("currency", (function(t) {
    if (!o.rchgMgr) return t;
    var e = o.rchgMgr.d.currency;
    "cny" == e && r.PROJ.currencyUseYuan && (e = "yuan");
    var i = r.D.get("c_currency", e);
    return i ? i.txt : t
  })), r.STR.registerTranser("cny", (function(t) {
    if (!r.PROJ.currencyUseYuan) return "CNY";
    if (!o.rchgMgr) return t;
    var e = r.D.get("c_currency", "yuan");
    return e ? e.txt : t
  })), r.STR.registerTranser("dispCost", (function(t) {
    if (!o.rchgMgr) return "";
    var e = o.rchgMgr.d.currency || "cny";
    "cny" == e && r.PROJ.currencyUseYuan && (e = "yuan");
    var i = r.D.get("c_currency", e),
      n = r.D.get("c_rchg", parseInt(t));
    if (!n) return "";
    var a = n["cost_" + e];
    a || (a = n.cost_cny);
    var s = i ? i.txt : "元";
    return "yuan" != e ? s + a : a + s
  }));