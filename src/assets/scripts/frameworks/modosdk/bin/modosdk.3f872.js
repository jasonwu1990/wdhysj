require("../../../../../../@babel/runtime/helpers/Arrayincludes");
var _typeof2 = require("../../../../../../@babel/runtime/helpers/typeof"),
  __reflect = window.__reflect,
  __extends = window.__extends,
  mo, CONST, modosdk, G;
mo = window.mo = window.mo || {}, CONST = window.CONST = window.CONST || {}, modosdk = window.modosdk = window.modosdk || {}, G = window.G = window.G || {}, "undefined" == typeof globalThis && ("undefined" != typeof window ? window.globalThis = window : "undefined" != typeof global && (global.globalThis = global)), "undefined" == typeof global && (globalThis.global = globalThis);
for (var list = ["mo", "moe", "CONST", "modosdk", "G", "egret", "moegret", "mocs"], i = 0, l_i = list.length; i < l_i; i++) {
  var ns = list[i];
  globalThis[ns] = globalThis[ns] || {}
}
var mo = globalThis.mo,
  moe = globalThis.moe,
  CONST = globalThis.CONST,
  modosdk = globalThis.modosdk,
  G = globalThis.G,
  moegret = globalThis.moegret,
  mocs = globalThis.mocs,
  env = globalThis.env,
  egret = globalThis.egret,
  eui = globalThis.eui,
  cc = globalThis.cc,
  jsb = globalThis.jsb,
  modosdk, modosdk, modosdk, modosdk, modosdk, modosdk, modosdk, modosdk, modosdk, modosdk, e;
! function(e) {
  function t(t, n, o) {
    var i = e[t] = e[t] || {};
    if (n)
      for (var r = 0, a = (n = n.sort()).length; r < a; ++r) {
        var s = u = n[r];
        i[u] = s
      }
    if (o)
      for (var u in o) i[u] = o[u]
  }
  t("SIMULATOR_TYPE", ["login", "register", "msg", "result"]), t("UIMGR_HANDLER_TYPE", ["mask"]), t("FUN_PARAM", ["share", "evaluate", "custService", "playVideo", "bindPhone", "androidBtnBack", "invite", "screenShot", "setLang", "setGameArea", "bindAccount", "gameVideo", "enterFanPage", "sdkOnEvent", "enterQuestion", "thirdPay", "notifyAuth", "microphoneAuth", "appAgreement", "preRegistration", "clearResCache", "setVolume", "probe", "registerRN", "loadVideo", "forum"]), t("EVENT", ["ON_EVENT", "btnBack", "netChanged", "custServiceRed", "enterByGroup", "loginCancel", "forceOffline", "logout", "onHasReady", "onEnthrallment", "phoneChanged", "onWebViewClosed", "disposeAccount", "mgVolChat_onStateChanged", "mgVolChat_onSpeakersChanged", "mgVolChat_onMembersChanged", "mgVolChat_onInterrupted", "voiceTranslating", "input_text", "input_blur", "input_focus", "input_close", "onShow", "adClose", "onLiveStateChange", "certificationResult", "notificationClick", "paySuccess", "userRechargeData", "im_onCallUserStateChanged", "im_onCallInvitationTimeout", "im_onCallInvitationReceived", "im_onCallInvitationCancelled", "im_onConnectionStateChanged", "addHomePage", "revisit", "onFeedStatusChange", "can_not_pay", "onPlatGold"]), t("CURRENCY", ["KRW", "USD", "CNY"]), t("ENV", ["prod", "test", "aud", "pre", "dev"], {
    aud_aos: "aud-aos",
    test_sdk: "test-sdk",
    aud_ver: "aud-ver",
    aud_wx: "aud-wx",
    aud_qq: "aud-qq",
    aud_qd: "aud-qd",
    aud_tt: "aud-tt",
    aud_vie: "aud-vie"
  }), t("SHARE_MODE", ["QQ", "Wx", "QQZone", "WXCircle", "Facebook", "MOMO", "SYSTEM", "TAPTAP", "WEIBO", "LINE", "Instagram"]), t("BI_EVENT", ["item", "section", "account_create", "account_login", "role_create", "role_login", "change_role_lvl", "change_role_vip", "change_role_name", "combat_power"]), t("TAG_EVENT", ["guideComplete", "indexEnter", "clickServerBtn", "serverList", "indexCreate", "clickCreateRole", "enterGame"]), t("GAME_AREA", ["Singapore", "America", "Europe", "Thailand", "Russian", "SouthAmerica", "MiddleEastern", "Korea", "China"]), t("INVITE_TYPE", ["facebook", "native"]), t("FORUM_VISIT_TYPE", [], {
    default: 0,
    overviewPage: 1,
    qqChannel: 2
  }), t("FORUM_NAV_TYPE", [], {
    fb: -2,
    guide: 0,
    advanced: 1,
    top: 2
  }), t("FORUM_NAV_MODULE", [], {
    fb: -2,
    category: 1,
    column: 2
  }), t("NETWORK_TYPE", ["wifi", "none", "unknown"], {
    $2g: "2g",
    $3g: "3g",
    $4g: "4g",
    $5g: "5g"
  }), t("SHOW_MESSAGE_TYPE", ["playVideo"]), t("REPORT_GAME_DATA", ["round"]), t("LANG", ["zh", "en", "yue", "wyw", "jp", "kor", "fra", "spa", "th", "ara", "ru", "pt", "de", "it", "el", "nl", "pl", "bul", "est", "dan", "fin", "cs", "rom", "slo", "swe", "hu", "cht", "vie", "idn", "ms", "tr"]), t("BTN_TYPE_RECORD_VIDEO", ["start", "stop", "share"]), t("FUNC_NAME", ["recordVideo"]), t("AUTH_BTN", ["getUserInfo", "saveImgToLocal", "recordVoice", "saveImageToLocal", "custService", "gameClub"]), t("FAN_PAGE_MODE", ["FB", "VK", "DC", "LINE"]), t("RET_CODE", [], {
    SUCCESS: 1,
    FAIL: 0,
    CANCEL: -1,
    WAIT: 2,
    IS_OPEN_APK: 3,
    IS_NOT_APK: 2
  }), t("UI_TYPE", ["certification_antiAuth", "certification_antiAuthRes", "certification_antiGuestRecharge", "certification_antiHealthRecharge", "privacyAgreement", "customerService", "messageTip", "game_downloadDlg", "game_showPayUrlDlg", "game_bindEmailDlg", "game_certificationDlg", "game_bindPhoneDlg", "game_custServiceDlg", "game_birthDatadlg", "payment_selectDlg", "certification_antiHealthTime", "certification_antiHealthTime16", "record_video", "bonbon_xcxLoginDlg", "privacyAgreementDlg", "evaluateDlg", "confirmDlg", "selectPayMethodDlg", "payDlg", "videoProtocolDlg", "bindPhoneDlg", "unBindPhoneDlg", "certificationDlg", "birthDateDlg", "custServiceDlg", "bindEmailDlg", "unBindEmailDlg", "packageUrlDownloadDlg", "showPayUrlDlg", "qrCodePayDlg", "phoneVerificationDlg", "verificationDlg", "payByMoneyDlg", "openLiveDlg", "jh"]), t("PAY_TYPE", ["miniJumpPay", "useCustPay", "urlLinkPay", "miniCodePay", "qrCodePay", "smsPay"]), t("LIVE_ERR_CODE", [], {
    unknown: -1,
    noPermission: 1,
    living: 2,
    videoConflict: -3,
    cameraConflict: 4,
    invalidParam: -10000400,
    liveNotEnded: -10115001
  }), t("AUTH_TYPE", ["media", "camera", "notification"]), t("REWARD_TUTELAGE_TYPE", ["empty", "share", "video"]), t("REWARD_REPORT_TYPE", ["share", "video"]), t("REWARD_OPERATION", [], {
    exposure: 1,
    click: 2,
    close: 3,
    success: 4,
    fail: 5,
    shareEnter: 6,
    sharePay: 7
  }), t("REWARD_STRATEGY", [], {
    business: 0,
    strategy: 1
  }), t("OFFICIAL_URL_TYPE", ["reCreate", "live", "competition"]), t("LIVE_STATUS", [], {
    empty: 1,
    live: 2,
    end: 3,
    prepare: 4
  }), t("REPLAY_STATUS", [], {
    empty: 0,
    success: 1,
    ing: 3,
    overdue: 6
  }), t("NOTICE_STATUS", [], {
    enable: 0,
    cancel: 1,
    used: 2
  }), t("RESERVE_STATE", [], {
    cancelToLive: 1,
    allowToLive: 2,
    canceled: 3,
    liveEnded: 4,
    unReserveAndIgnore: 5,
    unReserveAndSuccess: 6,
    reservedButCancel: 7,
    reservedButIgnore: 8,
    directlyIgnore: 9,
    overdue: 10
  }), t("PLATFORM_BTN_TYPE", ["recordVideoShareBtn"]), t("BIND_EMAIL_MODE", [], {
    bind: 0,
    change: 1,
    verify: 2
  }), t("OPT_SCAN_TYPE", ["barCode", "qrCode", "datamatrix", "pdf417"]), t("RSP_SCAN_TYPE", ["QR_CODE", "AZTEC", "CODABAR", "CODE_39", "CODE_93", "CODE_128", "DATA_MATRIX", "EAN_8", "EAN_13", "ITF", "MAXICODE", "PDF_417", "RSS_14", "RSS_EXPANDED", "UPC_A", "UPC_E", "UPC_EAN_EXTENSION", "WX_CODE", "CODE_25"]), t("QR_CODE_TYPE", ["shareActivity"]), t("CONTENT_TYPE", ["anniversary", "recordVideo", "friendInvite", "frdForceGet", "dmmInvite", "partyInvite", "boostToWinFlower", "lotteryTreasure"]), t("ACCOUNT_TYPE", ["APPLE", "LINE", "TWITTER", "fb", "WECHAT", "EMAIL", "VK", "PHONE", "GOOGLE", "HUAWEI", "AMAZON", "QQ", "ONECLICKLOGIN", "TAPTAP", "ALIPAY", "GOOGLEPGS", "TIKTOK"]), t("PAY_METHOD", ["xsolla", "paypal", "stripe", "cnp", "default", "requestFriendPayment", "cusPay", "urlLinkPay", "qrCodePay", "smsPay"]), t("PAY_SUB_METHOD", ["googlePay", "applePay"]), t("APP_TYPE", ["tiktok", "bilibili", "xhs", "ks", "wb", "hy", "dy"]), t("VIDEO_QUALITY", ["hd", "普通"]), t("EXCLUDE_FORMAT", ["gif"]), t("MEDIA_TYPE", ["image", "video"]), t("SOURCE_TYPE", ["album", "camera"]), t("CAMERA", ["back", "front"]), t("RSP_TYPE", ["filePath", "base64", "url"]), t("CROP_TYPE", ["original", "fixedRatio", "free"]), t("PLATFORM_TYPE", ["reyun"]), t("VOICE_TRANSLATION_ERROR", [], {
    FailedOperation: 61001,
    InternalError: 61002,
    InvalidParameter: 61003,
    InvalidParameterValue: 61004,
    CommonErr: 61005
  }), t("ENGINESERVICE_TYPE", [], {
    $8k_zh: "8k_zh",
    $8k_en: "8k_en",
    $16k_zh: "8k_zh",
    $16k_en: "16k_en",
    $16k_ca: "16k_ca",
    $16k_ja: "16k_ja",
    $16k_zh_medical: "8k_zh",
    $16k_zh_PY: "8k_zh",
    $16k_zh_dialect: "8k_zh"
  }), t("AD_TYPE", [], {
    video: 0,
    link: 1
  }), t("ZONE_CODE", ["aa", "am", "eu", "ee", "md", "th", "kr", "ys", "sq", "qd", "tt", "gt", "jp"]), t("BIND_PHONE_MODE", [], {
    bind: 0,
    change: 1,
    verify: 2
  }), t("LAUNCH_SCENE", ["douyin", "douyinLite", "wechatLive", "directPlay", "directPlayCustomer"]), t("LAUNCH_START_PAGE", ["reward"]), t("CUST_SERVICE_ENTER_TYPE", ["complaint"]), t("TRANSLATE_SCENE", ["chat", "email", "announcement", "messageBoard", "moments"]), t("LIVE_PLATFORM", ["bilibili", "douyin", "huya", "douyu", "kuaishou", "xiaohongshu"]), t("DIRECT_PLAY_SCENE", [], {
    revenue: 1,
    physical: 2,
    event: 3
  }), t("ON_SHOW_FROM", ["sidebar"]), t("FEED_STATUS_TYPE", ["feedEnter", "feedExit"]), t("LIVE_STATE", ["start", "end"]), t("LIVE_MATERIAL_STATUS", [], {
    review: 1,
    pass: 2,
    reject: 3,
    cancel: 4
  }), t("CONFIRM_TYPE", ["bindEmail", "bindPhone", "pay", "subscribeMsg", "disposeAccount_confirm", "disposeAccount", "subscribePay", "disposeAccount_completed", "disposingAccount", "videoAdAgreement", "ad"]), t("VIBRATE_MODE", [], {
    VibrateType_System1519: 0,
    VibrateType_System1520: 1,
    VibrateType_System1521: 2,
    VibrateType_SystemVibrate: 3,
    VibrateType_FeedbackLight: 4,
    VibrateType_FeedbackMedium: 5,
    VibrateType_FeedbackHeavy: 6
  }), t("JOIN_GROUP_TYPE", ["qq"]), t("IM_RESPOND_INVITATION_TYPE", ["accept", "reject", "cancel"]), t("GAME_CLUB_DATA_TYPE", [], {
    joinTime: 1,
    muteStatus: 3,
    likePostCount: 4,
    commentPostCount: 5,
    publishPostCount: 6,
    publishVideoPostCount: 7,
    likeOfficialPostCount: 8,
    commentOfficialPostCount: 9,
    publishTopicPostCount: 10,
    lastRecommendGameTime: 11,
    browseSeconds: 12,
    browsePostCount: 13
  }), t("SUBSCRIBE_PAY_STATUS", [], {
    notPurchased: 0,
    purchased: 1,
    canceled: 2,
    expired: 3,
    paused: 4
  }), t("ABILITY", ["exit", "logout", "reLogin", "userCenter", "gameCenter", "customerService", "share", "flaunt", "invite", "bindPhone", "favorite", "subscribe", "certification", "forceCertification", "sendPlatformMsg", "downloadApk", "csInfo", "forum", "platformCurrency", "platformPayment", "competition", "birthDate", "userAgreement", "preventAddiction", "vipPrivilege", "vipPackage", "userAuth", "playVideo", "recordVideo", "tribes", "petExpress", "setLanguage", "balance", "rank", "custService", "reportAd", "translate", "bindAccount", "collectMiniProgram", "evaluate", "collectToDesktop", "collectToTop", "recordVoice", "subscribeMsg", "bannerAd", "bell", "sendMsg", "jumpHomepage", "screenshot", "addDesktop", "subscribeWhatsNew", "vibrateShort", "vibrateLong", "setGameArea", "boxAd", "interstitialAd", "blockAd", "gridAd", "appAgreement", "saveImageToLocal", "bindEmail", "unBindEmail", "packageUrlDownload", "showPayUrl", "disposeAccount", "appreciate", "enterFanPage", "gameVideo", "preRegistration", "deepLink", "clearResCache", "setVolume", "enterQuestion", "notifyAuth", "openThirdPayPage", "probe", "ageAppropriateTips", "openUrl", "useCoupon", "unBindPhone", "forumEvent", "addColorSign", "changePassword", "setKeepScreenOn", "getSafetyCode", "mgVolChat", "gameClub", "chat", "follow", "updateGameStatus", "tipOff", "openProfileCard", "followCircle", "requestFriendPayment", "getRandName", "getLocalCurrency", "getFriends", "showAct", "showPreNotifyAuth", "sidebar", "chooseLocalImg", "getQRCode", "scanCode", "customAd", "rmCustomAd", "chooseMedia", "openSetting", "custComplaint", "showShareImageMenu", "rewardTutelage", "live", "startLive", "joinGroup", "jumpToApp", "selectPayMethod", "microphoneAuth", "showAuth", "getOfficialUrl", "sph", "directPlay", "openAboutUs", "addHomePage", "revisit", "phoneVerification", "receiveEvent", "money", "showRecommend", "unionGroup", "subscribePay", "sendGift", "platGold"]), t("QUERY", ["apkInstall", "csInfo", "bindPhone", "favorite", "subscribe", "certification", "enterByAPK", "enterByWYW", "showPayPage", "showVipPage", "sendEmail", "sendEmailTag", "enterByMiniProgram", "totalPay", "balance", "rankList", "languages", "accountBound", "collectToDesktop", "collectToTop", "bell", "shareMode", "qrCode", "subscribeWhatsNew", "gameAreas", "funcStatus", "appAgreement", "bindEmail", "enterByNewPackage", "preRegistrationUser", "fanPageMode", "notifyAuthStatus", "forumLink", "isAPK", "forumNews", "forumRed", "networkType", "payMethods", "orderInfo", "deepLink", "roleGrade", "questionnaireRed", "sidebar", "authStatus", "loginMethods", "accountMigrated", "follows", "followCircle", "microphoneAuthStatus", "subscribeTmp", "mgVolChatSupported", "directPlay", "addHomePage", "getGameClubData", "subscribePay"]), t("RUN", ["enterUserCenter", "enterGameCenter", "openCustomerService", "share", "flaunt", "invite", "bindPhone", "favorite", "subscribe", "certification", "sendMessage", "downloadApk", "tribes", "skipMiniGameCenter", "forum", "postChannelData", "petExpress", "saveImageToLocal", "getUserInfo", "showAuthBtn", "getPlatformCurrency", "pullUpPlatformPayment", "competition", "getBanner", "playVideo", "startRecordVideo", "stopRecordVideo", "setLanguage", "setClipboardData", "sendRank", "openCustService", "setCustServiceRed", "refreshCustServiceRed", "reportAd", "reportGameData", "translate", "bindAccount", "evaluate", "loadVideo", "startRecordVoice", "stopRecordVoice", "subscribeMsg", "bannerAd", "rmBannerAd", "setBell", "sendMsg", "tagEventData", "jumpHomepage", "addDesktop", "subscribeWhatsNew", "vibrateShort", "vibrateLong", "setGameArea", "setRecordVideoConfig", "showBoxAd", "showInterstitialAd", "showBlockAd", "showGridAd", "rmBlockAd", "rmGridAd", "setFuncStatus", "showAppAgreement", "showSubscribePayAgreement", "agreeAppAgreement", "bindEmail", "packageUrlDownload", "reportActivity", "enterFanPage", "loadGameVideo", "playGameVideo", "sendBI", "sendPreRegistrationGoods", "clearResCache", "setVolume", "enterQuestion", "showNotifyAuth", "showMessage", "openThirdPayPage", "probe", "openUrl", "unBindPhone", "collectToDesktop", "addColorSign", "accountCreate", "accountLogin", "roleCreate", "roleLogin", "enterGame", "apkDownLoad", "apkUrl", "bindAccount4SingleGame", "csInfo", "disposeAccount", "exitApp", "frameCount", "getChannelData", "getNetworkType", "init", "isAPK", "isOpenAPK", "login", "loginByModoAccount", "logout", "pay", "recordItems", "reLogin", "setRoleLevel", "setRoleVip", "jumpToAppStore", "tag", "tagCustEvent", "tagErr", "tagEvent", "triggerSharing", "tryLogin", "runProgress", "showLoadingMsg", "closeLoading", "resetSession1", "setOrderConfig", "changePassword", "recognition", "thirdPartyAccVerify", "startVoiceTranslating", "stopVoiceTranslating", "getAttributionDataList", "restart", "chooseMedia", "setKeepScreenOn", "mgVolChat_join", "mgVolChat_exit", "mgVolChat_updateMuteConfig", "showShareImageMenu", "questionnaire", "canPay", "openSidebar", "joinGroup", "showAuth", "getVerifyComponent", "sendVerifyCode", "checkEmailBind", "checkPhoneBind", "activeAccount", "setPassword", "loadAd", "playAd", "changeEmail", "showPlatformBtn", "rmPlatformBtn", "getSafetyCode", "chat", "follow", "followCircle", "updateGameStatus", "tipOff", "openProfileCard", "getClUserId", "setChatBtnVisible", "volChat_enable3DSpatialAudioEffect", "volChat_updateRemote3DSpatialPosition", "volChat_updateSelf3DSpatialPosition", "collectMiniProgram", "getRandName", "getLocalCurrency", "getFriends", "showAct", "showPreNotifyAuth", "showMicrophoneAuth", "chooseLocalImg", "scanCode", "getQRCode", "openSetting", "startLive", "openLiveList", "getCurrentLiveInfo", "getRecentLiveInfo", "getLiveDetails", "getLiveStatistics", "getRewardTutelage", "customAd", "rmCustomAd", "reportActivities", "reportRewardTutelage", "getOfficialUrl", "getLiveInfo", "openLive", "getLiveNotice", "reserveLive", "openLiveProfile", "setGameData", "getGameData", "changeRechargeBindDevice", "imInit", "imLogin", "imLogout", "imSendInvitation", "imRespondInvitation", "subscribeDirectPlay", "openAboutUs", "addHomePage", "revisit", "phoneVerification", "receiveEvent", "rechargeMoney", "showRecommend", "getUnionGroupInfo", "bindUnionGroup", "joinUnionGroup", "getJoinGroupData", "sendGift", "sendPlatGold", "getPlatGoldBalance", "unBindEmail"])
}(modosdk || (modosdk = {})), e = modosdk || (modosdk = {}),
  function(e) {
    function t(t, n, o) {
      var i = e[t] = e[t] || {};
      if (n)
        for (var r = 0, a = (n = n.sort()).length; r < a; ++r) {
          var s = u = n[r];
          i[u] = s
        }
      if (o)
        for (var u in o) i[u] = o[u]
    }
    t("COMMON", [], {
      fail: 1,
      param: 2,
      sdk_Req: 3,
      token_Not_Exist: 4,
      driver_Not_Exist: 5,
      runApi_Unrealized: 6,
      queryApi_Unrealized: 7,
      takeOver: 8,
      dlg_Not_Exist: 9,
      uninitialized: 10,
      jsonParse: 11,
      driverCall: 12,
      httpRsp_Param: 13,
      cancel: 14,
      net: 15,
      timeout: 16,
      version_Error: 17,
      server_error: 18,
      try_later: 19,
      click_frequent: 20
    }), t("INIT", [], {
      initialized: 1001,
      boot: 1002,
      set_Mode: 1003
    }), t("LOGIN", [], {
      closedUserRegister: 101,
      channelNotRelease: 102,
      ipRegisterMax: 103,
      ipLoginMax: 104,
      sdk_Logged: 2001,
      user_logout: 2002,
      user_logout_protection: 2003,
      user_ban: 2004,
      sign_not_match: 2005,
      need_login: 2006,
      register_fail: 2007,
      user_exist: 2008,
      reg_limit_amount: 2009,
      reg_limit_phone: 2010,
      password_error: 2011,
      username_error: 2012,
      reg_often: 2013,
      sensitive_word: 2014,
      register_ban: 2015,
      user_register_ip_limit: 2016,
      user_device_is_fobid: 2017,
      registered_too_many_times: 2018,
      sign_fail: 2019,
      sign_phone_not_exist: 2020,
      sing_error_code: 2021,
      sing_limit_amount: 2022,
      sign_not_exist: 2023,
      old_pwd_error: 2024,
      phone_unbind: 2025,
      phone_limit_amount: 2026,
      ip_limit_amount: 2027,
      phone_type_error: 2028,
      phone_sms_error: 2029,
      phone_al_user: 2030,
      phone_error: 2031,
      phone_not_exist: 2032,
      phone_al_user_change_bind: 2033,
      send_fail: 2034,
      pict_valid_error: 2035,
      pict_valid_limit_amount: 2036,
      phone_sms_maintenance_in_progress: 2037,
      failed_to_obtain_verification_code: 2038,
      email_unbind: 2039,
      email_formal_error: 2040,
      email_limit_amount: 2041,
      template_id_not_exist: 2042,
      email_al_user_change_bind: 2043,
      email_verify_old_email: 2044,
      email_sign_not_exist: 2045,
      email_is_exist: 2046,
      email_send_frequent: 2047
    }), t("PAY", [], {
      pay_Close: 3001,
      pay_Limit: 3002,
      order_create: 3003,
      web_pay_method_list_empty: 3004,
      web_pay_ui_un_registered: 3005,
      order_has_paid: 3006,
      order_expired: 3007,
      order_protected: 3008,
      pay_failure: 3009,
      pay_cancel: 3010,
      pay_item_err: 3011,
      browser_not_installed: 3012,
      not_support_pay_type: 3013,
      order_delivery_failure: 3014,
      pay_req_param_err: 3015,
      insufficient_balance: 3016,
      can_not_pay: 903017,
      subs_paid: 903018
    }), t("AGREEMENT", [], {
      shown_Agreement: 4001,
      no_AgreementData: 4002
    }), t("DISPOSE_AGREEMENT", [], {
      shown_dispose_agreement: 4101,
      no_dispose_agreement: 4102,
      no_register_ui: 4103
    }), t("SUBSCRIBE_PAY_AGREEMENT", [], {
      no_agreement: 904201,
      no_register_ui: 904202
    }), t("CUST_SERVICE", [], {
      no_Shown_Cust: 5001,
      open_Dlg: 5002,
      no_Load_CusJs: 5003
    }), t("APK", [], {
      no_Url: 6001
    }), t("EVALUATE", [], {
      time_Limit: 7001
    }), t("CERTIFICATION", [], {
      dlg_Close: 8001
    }), t("VIDEO", [], {
      loadVideo: 9001,
      loading: 9002,
      no_LoadVideo_func: 9003,
      loaded: 9004,
      playVideo: 9005,
      no_Video: 9006,
      video_not_watched: 9007,
      no_loadVideo: 9008,
      init_video_error: 9009,
      playing: 9010
    }), t("CHANGE_RECHARGE_BIND_DEVICE", [], {
      no_purchase: 10001,
      no_id: 10002
    }), t("VERIFICATION", [], {
      phone_send_fail: 11001,
      phone_check_fail: 11002,
      img_get_fail: 11003,
      img_check_fail: 11004,
      frequent: 11005
    })
  }(e.ERR_CODE = e.ERR_CODE || {}),
  function(e) {
    e.isSimulator = !1, mo.__define(e, "isSimulator", (function() {
      return mo.SYS.isBrowser && !!mo.PROJ.srcUrlParam.sdk_simulator_enabled
    }))
  }(modosdk || (modosdk = {})),
  function(e) {
    var t = function(e) {
      function t() {
        return null !== e && e.apply(this, arguments) || this
      }
      return __extends(t, e), t
    }(mo.Emitter);
    e.Emitter = t, __reflect(t.prototype, "modosdk.Emitter"), e.emitter = new t, e.$innerEmitter = new t
  }(modosdk || (modosdk = {})),
  function(e) {
    function t(t, n) {
      if (void 0 === n && (n = {}), !e.$clientInfo.initialized) return e.error("init is uninitialized");
      var o = e.sdkMgr.getDriver();
      return o ? "function" != typeof o[t] ? e.error(t + "is Unrealized") : o[t].call(o, n) : e.error("driver is undefined")
    }
    mo.LOG.initLogger(e, "modosdk"), mo.LOG.setLvl("modosdk", 1), e.$simulatorConfig = {}, e.setSimulatorConfig = function(t) {
      e.isSimulator && (e.$simulatorConfig = t || {}, e.Driver_modo && e.ModoSdk.setDriver(new e.Driver_modo))
    }, e.has = function(t) {
      return e.sdkMgr.has(t)
    }, e.isOpened = function(t) {
      return e.sdkMgr.isOpened(t)
    }, e.isEnabled = function(t) {
      return e.sdkMgr.isEnabled(t)
    }, e.run = function(t, n, o, i) {
      e.sdkMgr.run(t, n, o, i)
    }, e.query = function(t, n, o, i) {
      e.sdkMgr.query(t, n, o, i)
    }, e.$doSdkEvent = function(t, n) {
      e.emitter.emit(t, n || {}), e.emitter.emit("ON_EVENT", t, n || {})
    }, e.$runDriMetNoCb = t, e.getInitData = function() {
      return t("getInitData")
    }, e.onBeforeLogout = function(e) {
      return t("onBeforeLogout", e)
    }, e.offBeforeLogout = function(e) {
      return t("offBeforeLogout", e)
    }, e.initConfig = function(t) {
      e.ModoSdk._initConfig(t)
    }, e.initPackageConfig = function(t) {
      e.ModoSdk._initPackageConfig(t)
    }, e.getBasicBIInfo = function() {
      return t("getBasicBIInfo")
    }, e.rmAuthBtn = function(e) {
      return t("rmAuthBtn", e)
    }, e.getAppInfo = function() {
      return e.ModoSdk._driver.getAppInfo()
    }, e.getTodayMin = function() {
      return t("getTodayMin")
    }, e.getAccountInfo = function() {
      return t("getAccountInfo")
    }, e.getLoginData = function() {
      return t("getLoginData")
    }, e.emitter.on("onWebViewClosed", (function(t) {
      e.log("onWebViewClosed事件参数：" + JSON.stringify(t));
      var n = t.webViewId;
      n && e.$innerEmitter.emit("onWebViewClosed|" + n)
    }))
  }(modosdk || (modosdk = {})),
  function(e) {
    var t = function(e) {
      function t() {
        return null !== e && e.apply(this, arguments) || this
      }
      return __extends(t, e), t.prototype.registerUI = function(e, t) {
        (this._uiMap = this._uiMap || {})[e] = t
      }, t.prototype.isUIRegistered = function(e) {
        var t = this._uiMap;
        return t && !!t[e]
      }, t.prototype.openUI = function(e, t, n) {
        t = t || {};
        var o = (this._uiMap = this._uiMap || {})[e];
        if (!o) throw new Error("请先在【" + this.__className + "】中注册type为[" + e + "]的UI");
        return o.open(t), n && n(o, t), o
      }, t
    }(e.Emitter);
    e.BaseUIMgr = t, __reflect(t.prototype, "modosdk.BaseUIMgr");
    var n = function(e) {
      function t() {
        return null !== e && e.apply(this, arguments) || this
      }
      return __extends(t, e), t.prototype.doHandler = function(e, t) {
        this._handlerMap = this._handlerMap || {};
        var n = this._handlerMap[e];
        return n ? n.apply(null, t || []) : null
      }, t.prototype.register = function(e, t) {
        this._handlerMap = this._handlerMap || {}, this._handlerMap[e] = t
      }, t.prototype.showMask = function() {
        return this.doHandler("mask")
      }, t
    }(t);
    e.UIMgr = n, __reflect(n.prototype, "modosdk.UIMgr"), e.uiMgr = new n, e.registerUi = function(t, n) {
      var o = {
        open: function(e) {
          n.show && (this._src = n.show(e))
        },
        close: function() {
          this._src && this._src.close && this._src.close()
        }
      };
      e.uiMgr.registerUI(t, o)
    }
  }(modosdk || (modosdk = {})),
  function(modosdk) {
    var TOOL;
    ! function(TOOL) {
      function getDeviceId() {
        var e, t = modosdk.ModoSdk._driver.getAppInfo();
        return (null == t ? void 0 : t.deviceId) || (null === (e = null == t ? void 0 : t.equipmentInfo) || void 0 === e ? void 0 : e.deviceId) || modosdk.TOOL.getOption("deviceId")
      }

      function getCustomerData(e, t) {
        var n = TOOL.getOption("open_id"),
          o = String(TOOL.getOption("moUserId")),
          i = String(TOOL.getGameID()),
          r = modosdk.ModoSdk._driver.getAppInfo(),
          a = r.equipmentInfo || "";
        if (e.customerObj = {
            domainName: {
              cdn: modosdk.$URL_HOST.CUSTOMER_RESOURCE,
              ws: modosdk.$URL_HOST.CUSTOMER_WS,
              api: modosdk.$URL_HOST.CUSTOMER_API
            },
            environment: TOOL.getOption("modoCusEnv") || "prod",
            gameUser: {
              id: "",
              gameAppId: "",
              gameId: i,
              sdkOpenId: n,
              isVip: e.isVip || modosdk.$userInfo.vip > 0,
              userType: modosdk.$clientInfo.loggedIn
            },
            gameUserRole: {
              id: "",
              gameId: i,
              roleId: String(modosdk.$userInfo.roleId),
              roleDid: String(modosdk.$userInfo.roleDid),
              roleName: modosdk.$userInfo.roleName,
              serverId: String(modosdk.$userInfo.serverId),
              serverIndex: String(modosdk.$userInfo.serverIndex),
              serverName: modosdk.$userInfo.serverName,
              vipLevel: String(modosdk.$userInfo.vip),
              roleCuid: modosdk.$userInfo.roleCuid || ""
            },
            isH5: 0,
            extra: {
              packageId: TOOL.getOption("packageId", ""),
              deviceId: a.deviceId || "",
              platform: a.os || "",
              deviceName: a.equipmentBrand || "",
              memoryState: a.ram || "",
              networkType: a.netWorkType || "",
              packageVersion: r.appVersion || "",
              phoneSystemLang: r.sysLang || "",
              phoneSystemVersion: a.osVersion || "",
              moUserId: o || "",
              roleDid: String(modosdk.$userInfo.roleDid) || "",
              roleCuid: String(modosdk.$userInfo.roleCuid) || ""
            }
          }, !modosdk.$clientInfo.loggedIn) return t();
        var s = {
          isComplaint: "complaint" == e.enterType
        };
        TOOL.newSend("clientToInfo", s, (function(n, o) {
          if (n || !o.cl_name || !o.cl_id || !o.game_name) return t(n || {
            code: 2
          });
          e.customerObj.gameUser.channelName = o.cl_name, e.customerObj.gameUser.channelId = o.cl_id, e.customerObj.gameUser.language = o.language || "zh_cn", e.customerObj.gameUser.packageName = o.packageName || "", e.customerObj.gameUser.sdkUserId = o.sdkUserId || "", e.customerObj.gameUserRole.gameName = o.game_name, o.cusAppId && (e.customerObj.appId = o.cusAppId), o.cusPath && (e.customerObj.path = o.cusPath), o.cusEnvVer && (e.customerObj.envVersion = o.cusEnvVer), e.customerObj.extra.openingType = o.openingType || 0;
          var i = o.complaint,
            r = e.customerObj.gameUserRole,
            a = e.customerObj.extra;
          i && (r.roleId || (r.roleId = i.roleId || ""), r.serverIndex || (r.serverIndex = i.serverIndex || ""), a.isComplaint = !!i.complaint, a.minorRefund = i.minorRefund || !1, e.customerObj.gameUserRole = r, e.customerObj.extra = a), t(null, e)
        }))
      }

      function getClipboardData(e) {
        TOOL.isAbilityOperatingEnv() ? TOOL.requestNativeAbility("basic", "default", "getClipboardData", {}, (function(t, n) {
          if (t) return e(t);
          e(null, n)
        })) : e(null, {})
      }

      function reportAppStartProgress(e) {
        modosdk.sdkMgr.run("sendBI", {
          event: "app_start_progress",
          uuid: TOOL.getOption("uuid"),
          _step: e,
          _report_time: (new Date).getTime()
        })
      }

      function isObject(e) {
        return "[object Object]" === Object.prototype.toString.call(e)
      }

      function isSameDay(e, t) {
        var n = new Date(e),
          o = new Date(t),
          i = n.toDateString() === o.toDateString();
        return modosdk.log("timestamp1: " + n.toDateString() + ", timestamp2: " + o.toDateString() + ", ret: " + i), i
      }

      function shuffleArray(e) {
        for (var t, n = e.length - 1; n > 0; n--) {
          var o = Math.floor(Math.random() * (n + 1));
          t = [e[o], e[n]], e[n] = t[0], e[o] = t[1]
        }
        return e
      }

      function isNetworkConnected() {
        var e = modosdk.ModoSdk._driver.getAppInfo(),
          t = e.equipmentInfo && e.equipmentInfo.netWorkType ? e.equipmentInfo.netWorkType : "none";
        return modosdk.log("log_isNetworkConnected: " + t), "none" != t
      }

      function compareVersion(e, t) {
        e = e.split("."), t = t.split(".");
        for (var n = Math.max(e.length, t.length); e.length < n;) e.push("0");
        for (; t.length < n;) t.push("0");
        for (var o = 0; o < n; o++) {
          var i = parseInt(e[o]),
            r = parseInt(t[o]);
          if (i > r) return "1";
          if (i < r) return "-1"
        }
        return "0"
      }

      function formatDate(e) {
        return e ? e.getFullYear() + "-" + ("0" + (e.getMonth() + 1)).slice(-2) + "-" + ("0" + e.getDate()).slice(-2) + " " + ("0" + e.getHours()).slice(-2) + ":" + ("0" + e.getMinutes()).slice(-2) + ":" + ("0" + e.getSeconds()).slice(-2) : ""
      }

      function checkParamsExist(e, t) {
        for (var n = 0, o = t; n < o.length; n++) {
          var i = o[n];
          if (!e.hasOwnProperty(i)) return !1
        }
        return !0
      }

      function getHref() {
        return "undefined" != typeof location ? location.href : null
      }

      function clientLogReport(e, t) {
        if (Number(TOOL.getOption("logReport"))) {
          var n = {};
          n.tip = e, n.data = JSON.stringify(t) || null, TOOL.newSend("clientLogReport", n, (function() {}))
        }
      }

      function recordRuntimeLog(e, t, n, o) {
        if (Number(TOOL.getOption("logReport"))) {
          var i = {};
          i.gameId = TOOL.getGameID(), i.clId = TOOL.getChannelId(), i.func = t, i.position = n, i._reqUid = e, i.roleId = modosdk.$userInfo.roleId, i.openId = TOOL.getOption("open_id"), i.deviceId = TOOL.getDeviceId(), i.mstime = (new Date).getTime(), i.content = JSON.stringify(o) || null, console.log("recordRuntimeLog sendOpt: " + JSON.stringify(i));
          var r = modosdk.$URL_HOST.API_HOST + "/modo/api/recordRuntimeLog";
          TOOL.newSend(r, i, (function() {}))
        }
      }

      function logReport(e, t) {
        if (void 0 === t && (t = !1), TOOL.getOption("logReport") || t) {
          var n = e();
          console.log("上报日志数据：" + JSON.stringify(n)), n.tip && clientLogReport(n.tip, n.data || "")
        }
      }

      function loadjsfile(e) {
        if (document && "function" == typeof document.getElementsByTagName && "function" == typeof document.createElement) {
          var t = document.getElementsByTagName("HEAD").item(0),
            n = document.createElement("script");
          n.type = "text/javascript", n.charset = "utf-8", n.src = e, t.appendChild(n)
        }
      }

      function uuid(e) {
        for (var t = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz" + (new Date).getTime(), n = "", o = 0; o < e; o++) {
          var i = Math.floor(Math.random() * t.length);
          n += t.charAt(i)
        }
        return n
      }

      function filterSendData(e, t) {
        var n = TOOL.getOption("lang");
        if (n && (t.lang = n), -1 != e.toLowerCase().indexOf("/game/login")) {
          var o = JSON.stringify(TOOL.getCommonAppInfo());
          t.session1 = TOOL.getSession1(), t.appInfo = o
        }
        return -1 != e.toLowerCase().indexOf("/game/") && (TOOL.getOption("token") && -1 == e.toLowerCase().indexOf("/game/login") ? t.token = TOOL.getOption("token") : TOOL.getOption("uuid") && (t.uuid = TOOL.getOption("uuid"))), TOOL.getOption("userParams") || -1 == e.toLowerCase().indexOf("/pack/init") && -1 == e.toLowerCase().indexOf("/game/") || (t.notifyUrl = TOOL.getNotifyUrl()), t
      }

      function getSession1() {
        var e = modosdk.ModoSdk.temStorage.session1 || TOOL.uuid(32);
        return modosdk.ModoSdk.temStorage.session1 = e, e
      }

      function getSession0() {
        return modosdk.$clientInfo.session0
      }

      function getTimeZone() {
        var e = new Date;
        return String(-e.getTimezoneOffset() / 60)
      }

      function getCommonAppInfo() {
        var e = {},
          t = modosdk.sdkMgr.getDriver().getAppInfo(),
          n = t.equipmentInfo || modosdk.$clientInfo.equipmentInfo || {};
        return e._ip = modosdk.$clientInfo.clientIp, e._os = (n.os || "").toLowerCase(), e._ram = n.ram || "", e._os_version = n.osVersion || "", e._cpu_type = n.cpuType || "", e._time_zone = this.getTimeZone(), e._game_platform = modosdk.$clientInfo.gameType, e._game_version = modosdk.$clientInfo.gameVersion || TOOL.getOption("gameVersion"), e._package_name = (t.packageName || "").toLowerCase(), e._sdk_version = modosdk.$clientInfo.SDK_VERSION, e._screen_height = n.screenHeight || "", e._screen_width = n.screenWidth || "", e._network_type = n.netWorkType || "", e._native_version = e._package_version = t.appVersion || TOOL.getOption("appVersion"), e._equipment_model = (n.equipmentModel || "").toLowerCase(), e._equipment_brand = (n.equipmentBrand || "").toLowerCase(), e._deviceId = n.deviceId || "", e._equipment_language = this.getSysLang(), e._runtime_language = (t.userLanguage || TOOL.getOption("lang")).toLowerCase(), e._egretNativeSupport_version = t.egretNTVersion || "", e.boot_scene = n.bootScene || "", Object.keys(e).map((function(t) {
          return e[t] ? "" : delete e[t]
        })), modosdk.log("getCommonAppInfo" + JSON.stringify(e)), e
      }

      function getSdkApiFastestRspUrlFromCache(e) {
        var t = {
          host: ""
        };
        modosdk.sdkMgr.run("getCache", {
          key: "sdkApiFastestRspUrl"
        }, (function(n, o) {
          if (!n && !mo.OBJ.isEmpty(o)) {
            var i = (o = JSON.parse(o)).host,
              r = o.time;
            i && r && Date.now() - r < 864e5 && (t.host = i)
          }
          e(t)
        }))
      }

      function setSdkApiFastestRspUrlToCache(e) {
        modosdk.sdkMgr.run("setCache", {
          key: "sdkApiFastestRspUrl",
          value: JSON.stringify({
            host: e,
            time: Date.now()
          })
        }, (function() {}))
      }
      TOOL.getDeviceId = getDeviceId, TOOL.getCustomerData = getCustomerData, TOOL.getClipboardData = getClipboardData, TOOL.reportAppStartProgress = reportAppStartProgress, TOOL.isObject = isObject, TOOL.isSameDay = isSameDay, TOOL.shuffleArray = shuffleArray, TOOL.isNetworkConnected = isNetworkConnected, TOOL.compareVersion = compareVersion, TOOL.formatDate = formatDate, TOOL.checkParamsExist = checkParamsExist, TOOL.getHref = getHref, TOOL.clientLogReport = clientLogReport, TOOL.recordRuntimeLog = recordRuntimeLog, TOOL.logReport = logReport, TOOL.loadjsfile = loadjsfile, TOOL.uuid = uuid, TOOL.filterSendData = filterSendData, TOOL.getSession1 = getSession1, TOOL.getSession0 = getSession0, TOOL.getTimeZone = getTimeZone, TOOL.getCommonAppInfo = getCommonAppInfo, TOOL.getSdkApiFastestRspUrlFromCache = getSdkApiFastestRspUrlFromCache, TOOL.setSdkApiFastestRspUrlToCache = setSdkApiFastestRspUrlToCache;
      var reportReqTimeUrl = ["/showpaypage"];

      function newSend(e, t, n, o, i, r, a) {
        void 0 === o && (o = "POST"), void 0 === i && (i = {
          "Content-Type": "application/json"
        }), void 0 === r && (r = 1), void 0 === a && (a = !0);
        var s = TOOL.uuid(6),
          u = useRpHost(e); - 1 == e.indexOf("/") && -1 == e.indexOf("http") && (e = TOOL.getApiUrl(e, u)), -1 != e.indexOf("showpaypage") && (r = 1), -1 != e.indexOf("/clientSendBI/") && (r = 1), t = TOOL.filterSendData(e, t);
        var d = 0,
          l = 0,
          c = !1;
        reportReqTimeUrl.some((function(t) {
          return e.includes(t)
        })) && (d = Date.now(), c = !0);
        var g = 1,
          p = function(e) {
            var a = g;
            mo.UT.retry({
              retryCount: r,
              handler: function(n, r) {
                !mo.SYS.isMiniGame && modosdk.log("reqUid===>>>" + s + " retry 结果 " + JSON.stringify(n)), mo.NET.requestHttp(e, {
                  method: o,
                  headers: i
                }, t, (function(i, u) {
                  if (mo.SYS.isMiniGame || (modosdk.log("reqUid===>>>" + s + " newSendUrl:" + e), modosdk.log("reqUid===>>>" + s + " newSendNum:" + a + " currentNum:" + g), modosdk.log("reqUid===>>>" + s + " newSendData:" + JSON.stringify(t)), modosdk.log("reqUid===>>>" + s + " newSendErr:" + JSON.stringify(i)), modosdk.log("reqUid===>>>" + s + " newSendResult:" + u)), c && (l = Date.now(), TOOL.reportNetworkRequest(e, o, u, d, l)), i) {
                    if ("object" == _typeof2(i) && "code" in i && 100001 == i.code) return modosdk.log("reqUid===>>>" + s + " 进入请求超时"), r(i);
                    modosdk.log("reqUid===>>>" + s + " 服务端请求返回错误,不在请求"), n.isLast = !0
                  }
                  r(i, u)
                }))
              },
              cb: function(e, t) {
                if (a === g) {
                  if (m && clearInterval(m), e) return n(e, "");
                  var o = jsonParse(t);
                  o.hasOwnProperty("status") && (-1 != ["success", "1", 1].indexOf(o.status) && (o.status = 1), "wait" == o.status && (o.status = 2), "fail" == o.status && (o.status = 0, (e = {}).code = 1, o.msg || o.message && (e.msg = o.msg || o.message), e.msg || (e.msg = o.msg || ""))), n(e, o)
                } else !mo.SYS.isMiniGame && modosdk.log("reqUid===>>>" + s + " 请求次数不等，不进行cb回调")
              }
            })
          };
        p(e);
        var f = (u ? modosdk.$URL_HOST.HOST_SDK_API_RP_LIST : modosdk.$URL_HOST.HOST_SDK_API_LIST) || [],
          m = 0;
        if (a && !mo.OBJ.isEmpty(f)) {
          var O = [];
          m = setInterval((function() {
            var t = e.match(/https?:\/\/[^\/]+/);
            O = O.concat(t), modosdk.log("reqUid===>>>" + s + " " + (new Date).getTime() + " alreadySendHost:" + JSON.stringify(O));
            var n = "";
            for (var o in f)
              if (-1 == O.indexOf(f[o])) {
                n = f[o];
                break
              } n ? (e = e.replace(/https?:\/\/[^\/]+/, n), modosdk.log("reqUid===>>>" + s + " selectHost: " + n + " replacedUrl: " + e), g++, p(e)) : clearInterval(m)
          }), 3300)
        }
      }

      function reportNetworkRequest(e, t, n, o, i) {
        var r, a;
        try {
          n = jsonParse(n) || {};
          var s = modosdk.sdkMgr.getDriver().getAppInfo(),
            u = "/" + (null === (r = e.match(/https?:\/\/[^\/]+\/(.*?)(?:\?|$)/)) || void 0 === r ? void 0 : r[1]) || "",
            d = null === (a = e.match(/https?:\/\/[^\/]+/)[0]) || void 0 === a ? void 0 : a.replace(/^https?:\/\//, ""),
            l = {
              event: "network_request",
              game_id: TOOL.getOption("mdgid"),
              channle_id: TOOL.getOption("mdclid"),
              request_type: "request",
              network_type: mo.OBJ.getValue(s, "equipmentInfo.netWorkType") || "unknown",
              interface_type: null == t ? void 0 : t.toLowerCase(),
              agreement: e.includes("https") ? "https" : "http",
              domain: d,
              api: u,
              interface: u,
              status: n.status || "0",
              start_time: o,
              end_time: i,
              elapsed_time: i - o,
              duration: i - o,
              source: "client"
            };
          modosdk.sdkMgr.run("sendBI", l, (function() {}))
        } catch (e) {
          modosdk.log("reportNetworkRequest error:" + JSON.stringify(e))
        }
      }

      function returnByCall(e, t, n, o, i, r) {
        TOOL.newSend(e, t, (function(e, t) {
          var a = !!e;
          !a && n && n(t) && (a = !0), (t = t || {}).status = a ? 0 : 1, o && o(t), i.call(r, t)
        }))
      }

      function getAllParam() {
        return modosdk.$userInfo.USER_PARAMS || TOOL.getAllParamOld()
      }

      function getAllParamOld() {
        return getUrlQueryParam(TOOL.getNotifyUrl())
      }

      function getUrlQueryParam(e) {
        var t = {};
        if (e && -1 != e.indexOf("?"))
          for (var n = e.substr(e.indexOf("?") + 1).split("&"), o = 0; o < n.length; o++) {
            var i = n[o].split("=");
            if (i.length > 2) {
              var r = n[o].split(i[0] + "=");
              t[i[0]] = r[1]
            } else t[i[0]] = i[1]
          }
        return t
      }
      TOOL.newSend = newSend, TOOL.reportNetworkRequest = reportNetworkRequest, TOOL.returnByCall = returnByCall, TOOL.getAllParam = getAllParam, TOOL.getAllParamOld = getAllParamOld, TOOL.getUrlQueryParam = getUrlQueryParam;
      var abRunEnv = !1;

      function isAbilityOperatingEnv() {
        return abRunEnv || (Number(TOOL.getOption("nativeAbSwitch")) ? abRunEnv = !0 : mo.AB && mo.AB.mgr && (abRunEnv = mo.AB.mgr.getPlugin("network").has("getInfo")), abRunEnv)
      }

      function abIsEnabled(e, t) {
        var n = mo.AB && mo.AB.mgr && mo.AB.mgr.getPlugin(e).isEnabled(t);
        return modosdk.log("plugin:" + e + " api:" + t + " 是否能使用：", n), n
      }

      function abOnEvent(e, t, n) {
        void 0 === n && (n = "event"), mo.AB && mo.AB.mgr && mo.AB.mgr.on(n + "." + e, (function(o) {
          modosdk.log("abOnEvent plugin: " + n + ", ' + api: " + e + " + ', 监听返回：", JSON.stringify(o)), t(o)
        }))
      }

      function abOnceEvent(e, t, n) {
        void 0 === n && (n = "event"), mo.AB && mo.AB.mgr && mo.AB.mgr.once(n + "." + e, (function(o) {
          modosdk.log("abOnceEvent plugin: " + n + ", ' + api: " + e + " + ', 监听返回：", JSON.stringify(o)), t(o)
        }))
      }

      function abOnEventSingle(e, t, n) {
        void 0 === n && (n = "event"), mo.AB && mo.AB.mgr && mo.AB.mgr.single(n + "." + e, (function(o) {
          modosdk.log("abOnEventSingle plugin: " + n + ", ' + api: " + e + " + ', 监听返回：", JSON.stringify(o)), t(o)
        }))
      }

      function initApp() {
        modosdk.$clientInfo.loggedIn = !1, modosdk.$clientInfo.initialized = !1, modosdk.$clientInfo.env = ""
      }

      function getOption(e, t) {
        return void 0 === t && (t = ""), modosdk.$userInfo.USER_PARAMS[e] || TOOL.getAllParamOld()[e] || t
      }

      function getChannelId() {
        return modosdk.$clientInfo.channelId || TOOL.getOption("mdclid")
      }

      function getGameID() {
        return modosdk.$clientInfo.gameId || TOOL.getOption("mdgid")
      }

      function getApiUrl(e, t) {
        void 0 === t && (t = !1);
        var n = modosdk.$URL_HOST.API_HOST;
        t && (n = modosdk.$URL_HOST.API_HOST_RP);
        var o = n + "/game/" + e + "/mdcl/c" + TOOL.getChannelId() + "/mdgid/" + TOOL.getGameID();
        return (modosdk.$clientInfo.env || TOOL.getOption("env")) && (modosdk.$clientInfo.env = modosdk.$clientInfo.env || TOOL.getOption("env")), modosdk.$clientInfo.env && (o = o + "/env/" + modosdk.$clientInfo.env), o
      }
      TOOL.isAbilityOperatingEnv = isAbilityOperatingEnv, TOOL.abIsEnabled = abIsEnabled, TOOL.abOnEvent = abOnEvent, TOOL.abOnceEvent = abOnceEvent, TOOL.abOnEventSingle = abOnEventSingle, TOOL.initApp = initApp, TOOL.getOption = getOption, TOOL.getChannelId = getChannelId, TOOL.getGameID = getGameID, TOOL.getApiUrl = getApiUrl;
      var rpUrlCache = {},
        MAX_CACHE_SIZE = 50;

      function useRpHost(e, t) {
        if (void 0 === t && (t = ["clientsendbi"]), !Number(TOOL.getOption("useRpHost")) || !modosdk.$URL_HOST.API_HOST_RP) return !1;
        if (e = e.toLowerCase(), modosdk.log("rpUrlCache: " + rpUrlCache[e]), rpUrlCache.hasOwnProperty(e)) return rpUrlCache[e];
        var n = Object.keys(rpUrlCache);
        if (n.length >= MAX_CACHE_SIZE)
          for (var o = Math.floor(MAX_CACHE_SIZE / 2), i = 0; i < o; i++) delete rpUrlCache[n[i]];
        for (var r = !1, a = 0; a < t.length; a++) {
          var s = t[a];
          if (s && (e == s || -1 != e.indexOf("/" + s + "/"))) {
            r = !0;
            break
          }
        }
        return r
      }

      function getApiHostBySuffix(e, t) {
        if (!e || !t) return e;
        var n = e.split(".");
        return n[0] += t, n.join(".")
      }

      function getProxyReportUrl(e) {
        return modosdk.$URL_HOST.API_HOST + "/proxy/report/" + e
      }

      function getClientIP() {
        var e = modosdk.$URL_HOST.API_HOST + "/client/info";
        TOOL.newSend(e, {}, (function(e, t) {
          !e && t.data && t.data.clientIp && (modosdk.$clientInfo.clientIp = t.data.clientIp)
        }))
      }

      function getPackageInitUrl(e) {
        return modosdk.$URL_HOST.API_HOST + "/pack/init/packageName/" + e
      }

      function getNotifyUrlCache(e) {
        this.getItem("modosdk.$clientInfo.GAME_URL", (function(t) {
          e(t)
        }))
      }

      function getNotifyUrl() {
        return modosdk.$clientInfo.GAME_URL || this.getHref()
      }

      function getEquipmentType() {
        if (modosdk.$clientInfo.equipmentType) return modosdk.$clientInfo.equipmentType;
        var e = (navigator && navigator.userAgent || "").toLowerCase(),
          t = !!e.match(/\(i[^;]+;( u;)? cpu.+mac os x/);
        return e.indexOf("android") > -1 || e.indexOf("linux") > -1 ? "android" : t ? "ios" : "web"
      }

      function trim(e) {
        return e.replace(/(^\s*)|(\s*$)/g, "")
      }

      function getSysLang() {
        var e = modosdk.sdkMgr.getDriver().getAppInfo(),
          t = e.sysLanguage || e.sysLang;
        if (!t) return "unknown";
        if ("in_id" == (t = TOOL.trim(t).toLowerCase()) || "in-id" == t) return "id";
        var n = ["-", "_"].filter((function(e) {
          return -1 != t.indexOf(e)
        }));
        return n.length ? 1 == (t = t.split(n[0])).length || "zh" != t[0] ? t[0] : -1 == ["mo", "hk", "tw", "hant", "hans"].indexOf(t.pop()) ? "zh" : "zh-tw" : t
      }

      function loadExtensionJs() {
        modosdk.ModoSdk.driver_flag || mo.CHAIN.then((function(e, t) {
          var n = TOOL.getOption("mdclname");
          if (n) {
            var o = parseInt(TOOL.getOption("newLoadJs")) || 0,
              i = TOOL.getOption("mdclver"),
              r = TOOL.getOption("driverBaseVersion");
            t(null, {
              mdclname: n,
              newLoadJsFlag: o,
              version: i,
              driverBaseVersion: r
            })
          } else mo.SYS.isNative ? (setTimeout((function() {
            return t("get url timeout")
          }), 1e3), TOOL.nativeRequest("getPackageConfigUrl", {}, (function(e, n) {
            if (modosdk.log("getPackageConfigUrl:err:" + JSON.stringify(e)), modosdk.log("getPackageConfigUrl:res:" + JSON.stringify(n)), e || !n.url) return t("no url");
            modosdk.$clientInfo.GAME_URL = n.url;
            var o = TOOL.getOption("mdclname"),
              i = parseInt(TOOL.getOption("newLoadJs")) || 0,
              r = TOOL.getOption("mdclver"),
              a = TOOL.getOption("driverBaseVersion"),
              s = mo.OBJ.getValue(n, "userParams.platform", "");
            return "huawei" == o && "harmony" == s && (o = "huaweiharmony"), t(null, {
              mdclname: o,
              newLoadJsFlag: i,
              version: r,
              driverBaseVersion: a
            })
          }))) : t("is not native")
        })).end((function(chErr, chResult) {
          if (modosdk.log("loadExtensionJs:end:cErr:" + JSON.stringify(chErr)), modosdk.log("loadExtensionJs:end:cRes:" + JSON.stringify(chResult)), chErr) mo.SYS.isNative && modosdk.ModoSdk.setDriver(new(eval("modosdk.Driver_official")));
          else {
            var filename, mdclname = chResult.mdclname,
              newLoadJsFlag = chResult.newLoadJsFlag,
              version = chResult.version,
              driverBaseVersion = chResult.driverBaseVersion;
            if (newLoadJsFlag) {
              if (2 == newLoadJsFlag) {
                var driverClass = "modosdk.Driver_" + mdclname;
                return modosdk.log("loadExtensionJs:driverClass:" + driverClass), void modosdk.ModoSdk.setDriver(new(eval(driverClass)))
              }
              var e = modosdk.$clientInfo.SDK_VERSION.split("."),
                t = e[0] + "." + e[1] + ".0",
                n = driverBaseVersion || t,
                o = driverBaseVersion.split(".");
              o[2] = version;
              var i_5 = o.join(".");
              modosdk.log("driverBaseVersion:" + driverBaseVersion + " SDK_VERSION:" + t), filename = modosdk.$URL_HOST.SDK_HOST + "/version/h5/" + n + "/driver-" + mdclname + "-" + i_5 + ".js"
            } else {
              var e = version || (new Date).getDate();
              filename = modosdk.$URL_HOST.SDK_HOST + "/driver/modosdk_" + mdclname + ".js?v=" + e
            }
            TOOL.loadjsfile([filename])
          }
        }))
      }

      function loadScript(e, t, n) {
        if (void 0 === n && (n = "async"), !document || "function" != typeof document.getElementsByTagName) return t({
          status: 0
        });
        var o = document.getElementsByTagName("HEAD").item(0),
          i = document.createElement("script");
        if (i.type = "text/javascript", i.async = n, i.charset = "utf-8", i.src = e, o.appendChild(i), !i.readyState) return i.onload = function() {
          t()
        };
        i.onreadystatechange = function() {
          "complete" != i.readyState && "loaded" != i.readyState || (i.onreadystatechange = null, t())
        }
      }

      function loadCustomerServiceJs() {
        if (TOOL.getOption("customer") || TOOL.getOption("mdcs")) {
          var e = TOOL.getOption("customerJs") || "customerservice",
            t = TOOL.getOption("csv") || (new Date).getDate(),
            n = modosdk.$URL_HOST.SDK_HOST + "/driver/modosdk_" + e + ".js?v=" + t;
          TOOL.loadScript([n], (function() {
            modosdk.ModoSdk.loadCusJs = !0
          }))
        }
      }

      function msgTip(e, t, n) {
        if (!document || !document.hasOwnProperty("createElement")) return n({
          status: 0
        });
        var o = document.createElement("div");
        o.innerHTML = '<div class="mui-popup mui-popup-in" style="position: fixed;z-index: 10000;top: 50%;left: 50%;display: none;overflow: hidden;width: 270px;-webkit-transition-property: -webkit-transform, opacity;transition-property: transform, opacity;-webkit-transform: translate3d(-50%, -50%, 0) scale(1.185);transform: translate3d(-50%, -50%, 0) scale(1.185);text-align: center;opacity: 0;color: #000;border-radius: 13px;display: block;-webkit-transition-duration: 400ms;transition-duration: 400ms;-webkit-transform: translate3d(-50%, -50%, 0) scale(1);transform: translate3d(-50%, -50%, 0) scale(1);opacity: 1;"><div class="mui-popup-inner" style="position: relative;padding: 15px;border-radius: 13px 13px 0 0;background: rgba(255, 255, 255, .95);"><div class="mui-popup-title" style="font-size: 18px;font-weight: 500;text-align: center;">' + t + '</div><div class="mui-popup-text" style="font-family: inherit;font-size: 14px;margin: 5px 0 0;">' + e + '</div></div><div class="mui-popup-buttons" style="position: relative;display: -webkit-box;display: -webkit-flex;display: flex;height: 44px;-webkit-box-pack: center;-webkit-justify-content: center;justify-content: center;"><span class="mui-popup-button mui-popup-button-bold" id="cc" style="font-size: 17px;line-height: 44px;position: relative;display: block;overflow: hidden;box-sizing: border-box;width: 100%;height: 44px;padding: 0 5px;cursor: pointer;text-align: center;white-space: nowrap;text-overflow: ellipsis;color: #007aff;background: rgba(255, 255, 255, .95);-webkit-box-flex: 1;border-radius: 0 0 13px 13px;">确定</span></div></div><div class="mui-popup-backdrop mui-active" style="position: fixed;z-index: 998;top: 0;right: 0;bottom: 0;left: 0;-webkit-transition-duration: 400ms;transition-duration: 400ms;opacity: 1;background: rgba(0, 0, 0, .4);display: block"></div>', document.body.appendChild(o), document.getElementById("cc").onclick = function() {
          n(), o.parentNode.removeChild(o)
        }
      }

      function createRandomId() {
        return (1e7 * Math.random()).toString(16).substr(0, 4) + "_" + (new Date).getTime() + "_" + Math.random().toString().substr(2, 5)
      }

      function jsonParse(e) {
        try {
          return JSON.parse(e)
        } catch (e) {
          return ""
        }
      }

      function isExistUndefined(e) {
        for (var t in e)
          if (null == e[t]) return !0;
        return !1
      }

      function nativeRequest(e, t, n) {
        modosdk.log(e + "请求参数: " + JSON.stringify(t)), mo.SYS.native.request(e, t, (function(t, o) {
          modosdk.log(e + "返回err：" + JSON.stringify(t)), modosdk.log(e + "返回result：" + JSON.stringify(o)), n(t, o = o || {})
        }))
      }

      function requestNativeAbility(e, t, n, o, i) {
        modosdk.log(e + "-" + t + "-" + n + "请求参数: " + JSON.stringify(o));
        var r = mo.AB.mgr.getPlugin(e),
          a = {
            reward_video: ["play"],
            video: ["play", "playIntersAd"]
          };
        a[e] && -1 != a[e].indexOf(n) && (modosdk.log("设置不超时" + e + "-" + n), mo.AB.mgr.setNoTimeout(e, n, !0)), r.run(t, n, o, (function(r, a) {
          modosdk.log(e + "-" + t + "-" + n + " err: " + JSON.stringify(r)), modosdk.log(e + "-" + t + "-" + n + " result: " + JSON.stringify(a)), (Number(TOOL.getOption("logReport")) || r) && TOOL.clientLogReport(e + "_" + t + "_" + n, {
            data: o,
            err: r,
            result: a
          }), mo.OBJ.isEmpty(r) || (r.originType = JSON.stringify(r)), i(r, a)
        }))
      }

      function emitAbilityEvent(e, t) {
        modosdk.log(e + "请求参数: " + JSON.stringify(t)), mo.AB.mgr.emit(e, t), Number(TOOL.getOption("logReport")) && TOOL.clientLogReport("abilityEvent_" + e, {
          data: t
        })
      }

      function protocol() {
        if (!TOOL.getOption("mdclver")) return "https://";
        var e = modosdk.$clientInfo.GAME_URL || this.getHref();
        return "string" == typeof e && 0 == e.indexOf("https:") ? "https://" : "http://"
      }

      function is_weixin() {
        return "micromessenger" == (navigator.userAgent || "").toLowerCase().match(/MicroMessenger/i)
      }

      function clearALLApi(e) {
        e.forEach((function(e) {
          e.clearRegisterInfo("*")
        }))
      }

      function requestRN(e, t, n) {
        var o = {};
        o.event = e, !mo.OBJ.isEmpty(t) && (o.param = t), modosdk.log(e + "：事件请求参数：" + JSON.stringify(o)), mo.SYS.native.setNoTimeout("modoCallRN"), mo.SYS.native.request("modoCallRN", o, (function(t, o) {
          modosdk.log("modoCallRN_" + e + "返回err：" + JSON.stringify(t)), modosdk.log("modoCallRN_" + e + "返回result：" + JSON.stringify(o)), n(t, o = o || {})
        }))
      }

      function requestRNNew(e, t, n) {
        var o = {};
        o.event = e, !mo.OBJ.isEmpty(t) && (o.param = t), modosdk.log(e + "：事件请求参数：" + JSON.stringify(o)), mo.SYS.native.request("callRN", o, (function(t, o) {
          modosdk.log("callRN_" + e + "返回err：" + JSON.stringify(t)), modosdk.log("callRN_" + e + "返回result：" + JSON.stringify(o)), n(t, o = o || {})
        }))
      }

      function clientErrLogReport(e) {
        if (modosdk.log("clientErrLogReport: " + JSON.stringify(e)), e.stack || e.message) {
          if (TOOL.isAbilityOperatingEnv() && !mo.SYS.isMiniGame) {
            modosdk.log("mo.AB.mgr.appInfo", mo.AB.mgr.appInfo);
            var t = mo.AB.mgr.appInfo,
              n = t.systemVersion,
              o = t.platform,
              i = t.networkType,
              r = t.deviceName,
              a = t.memoryState;
            r && (e.model = r), o && n && (e.system = o + " " + n), i && (e.networkType = i), a && (e.memoryState = a)
          }
          var s = {
            gameId: modosdk.$clientInfo.gameId || TOOL.getOption("mdgid", "1"),
            clId: modosdk.$clientInfo.channelId || TOOL.getOption("mdclid", "0"),
            packageId: TOOL.getOption("packageId", "0"),
            openId: TOOL.getOption("open_id") || "",
            stack: e.stack || "",
            message: e.message || "",
            clientVersion: e.clientVersion || "",
            phoneModel: e.model || "",
            systemVersion: e.system || "",
            wxVersion: e.version || "",
            gameVersion: e.gameVersion || TOOL.getOption("gameVersion") || "",
            networkType: e.networkType || "",
            memoryState: e.memoryState || "",
            env: TOOL.getOption("env") || "",
            miniProgramVer: e.miniProgramVer || "",
            userId: String(modosdk.$userInfo.roleId || ""),
            accountId: String(modosdk.$userInfo.accountId || "")
          };
          if (!modosdk.$URL_HOST.API_HOST) return modosdk.error("api host not exist");
          var u = modosdk.$URL_HOST.API_HOST + "/modo/api/clientErrLogReport";
          modosdk.log("clientErrLogReport reqObj: " + JSON.stringify(s)), newSend(u, s, (function(e, t) {
            modosdk.log("clientErrLogReport返回err：" + JSON.stringify(e)), modosdk.log("clientErrLogReport返回result：" + JSON.stringify(t))
          }))
        } else modosdk.log("clientErrLogReport: stack or message is empty")
      }

      function urlAddQueryParams(e, t) {
        if (!e) return e;
        var n = e.split("?"),
          o = n[0],
          i = n[1],
          r = [];
        for (var a in t) t.hasOwnProperty(a) && r.push(a + "=" + t[a]);
        var s = r.join("&");
        return i && (s = i + "&" + s), o + "?" + s
      }

      function _loopHandle(e, t) {
        void 0 === t && (t = 3e3);
        var n = 0;
        mo.UT.retry({
          retryCount: 64,
          handler: function(t, o) {
            -1 != [20, 35, 47, 58].indexOf(t.curCount) && (n += 1e3), mo.setTimeout((function() {
              e((function(e, n) {
                !e && (t.toBreak = !0), o(e, n)
              }))
            }), n)
          },
          delay: t
        })
      }

      function getLocalStorage(e) {
        return mo.SYS.localStorage.getItem(e)
      }

      function setLocalStorage(e, t) {
        mo.SYS.localStorage.setItem(e, t)
      }

      function base64Encode(e) {
        for (var t, n, o, i, r, a, s, u = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", d = "", l = 0, c = e.length; l < c;) i = (t = e.charCodeAt(l++)) >> 2, r = (3 & t) << 4 | (n = e.charCodeAt(l++)) >> 4, a = (15 & n) << 2 | (o = e.charCodeAt(l++)) >> 6, s = 63 & o, isNaN(n) ? a = s = 64 : isNaN(o) && (s = 64), d += u.charAt(i) + u.charAt(r) + u.charAt(a) + u.charAt(s);
        return d
      }
      TOOL.useRpHost = useRpHost, TOOL.getApiHostBySuffix = getApiHostBySuffix, TOOL.getProxyReportUrl = getProxyReportUrl, TOOL.getClientIP = getClientIP, TOOL.getPackageInitUrl = getPackageInitUrl, TOOL.getNotifyUrlCache = getNotifyUrlCache, TOOL.getNotifyUrl = getNotifyUrl, TOOL.getEquipmentType = getEquipmentType, TOOL.trim = trim, TOOL.getSysLang = getSysLang, TOOL.loadExtensionJs = loadExtensionJs, TOOL.loadScript = loadScript, TOOL.loadCustomerServiceJs = loadCustomerServiceJs, TOOL.msgTip = msgTip, TOOL.createRandomId = createRandomId, TOOL.jsonParse = jsonParse, TOOL.isExistUndefined = isExistUndefined, TOOL.nativeRequest = nativeRequest, TOOL.requestNativeAbility = requestNativeAbility, TOOL.emitAbilityEvent = emitAbilityEvent, TOOL.protocol = protocol, TOOL.is_weixin = is_weixin, TOOL.clearALLApi = clearALLApi, TOOL.requestRN = requestRN, TOOL.requestRNNew = requestRNNew, TOOL.clientErrLogReport = clientErrLogReport, TOOL.urlAddQueryParams = urlAddQueryParams, TOOL._loopHandle = _loopHandle, TOOL.getLocalStorage = getLocalStorage, TOOL.setLocalStorage = setLocalStorage, TOOL.base64Encode = base64Encode
    }(TOOL = modosdk.TOOL || (modosdk.TOOL = {}))
  }(modosdk || (modosdk = {})),
  function(e) {
    ! function(t) {
      t.AdStatusMapCode = {
        unloaded: 9008,
        loading: 9002,
        loaded: 9004,
        loadErr: 9001,
        playing: 9010
      };
      var n = function() {
        function n() {
          this.adConfig = {}, this.adIdStatusStore = new Map
        }
        return n.prototype.setAdConfig = function(t) {
          e.log("[setAdConfig] start:" + JSON.stringify(t)), this.adConfig = t, e.log("[setAdConfig] end:" + JSON.stringify(this.adConfig))
        }, n.prototype.getStatus = function(e) {
          var n, o = this.getCurrentAdId(e);
          return (null === (n = this.adIdStatusStore.get(o)) || void 0 === n ? void 0 : n.status) || t.AdStatusMapCode.unloaded
        }, n.prototype.getCurrentAdId = function(e) {
          return this.adConfig[e] || this.adConfig.default || null
        }, n.prototype.canLoad = function(n) {
          var o = this.getStatus(n),
            i = this.getCurrentAdId(n);
          e.log("[canLoad] tag:" + n + " currentStatus:" + o + " configAdId:" + i);
          var r = {
            status: 1,
            code: o,
            adId: i
          };
          return o === t.AdStatusMapCode.loading || o === t.AdStatusMapCode.playing || o === t.AdStatusMapCode.loaded ? r.status = 0 : this.setStatus(n, t.AdStatusMapCode.loading, i), e.log("[canLoad] tag:" + n + " ret:" + JSON.stringify(r)), r
        }, n.prototype.canPlay = function(n) {
          var o = this.getCurrentAdId(n),
            i = this.getStatus(n);
          e.log("[canPlay] tag:" + n + " currentStatus:" + i + " adId:" + o);
          var r = {
            status: 0,
            code: i,
            adId: o
          };
          return i === t.AdStatusMapCode.loaded && (r.status = 1, this.clearTimeoutHandler(n), this.setStatus(n, t.AdStatusMapCode.playing)), e.log("[canPlay] tag:" + n + " ret:" + JSON.stringify(r)), r
        }, n.prototype.setStatus = function(n, o, i) {
          e.log("[setStatus] tag:" + n + " newStatus:" + o + " adId:" + i), i || (i = this.getCurrentAdId(n));
          var r = this.adIdStatusStore.get(i),
            a = this.getStatus(n);
          r = Object.assign(Object.assign({}, r), {
            status: o
          }), e.log("[setStatus] tag:" + n + " newStatus:" + o + " currentStatus:" + a), o === t.AdStatusMapCode.loaded && a !== t.AdStatusMapCode.loaded && (r = Object.assign(Object.assign({}, r), {
            timeoutClearStatus: function(n) {
              return setTimeout((function() {
                var o = t.videoStatusMgr.getStatus(n);
                e.log("[videoStatusMgr timeoutClearStatus] tag:" + n + " currentStatus:" + o), o === t.AdStatusMapCode.loaded && (e.log("[videoStatusMgr timeoutClearStatus] tag:" + n + " setStatus unloaded: " + t.AdStatusMapCode.unloaded), t.videoStatusMgr.setStatus(n, t.AdStatusMapCode.unloaded), t.videoStatusMgr.clearTimeoutHandler(n))
              }), 2e4)
            }(n)
          })), e.log("[setStatus] tag:" + n + " currentData:" + JSON.stringify(r)), this.adIdStatusStore.set(i, r), this.adConfig[n] = i
        }, n.prototype.clearTimeoutHandler = function(t) {
          e.log("[clearTimeoutHandler] tag:" + t);
          var n = this.getCurrentAdId(t),
            o = this.adIdStatusStore.get(n);
          (null == o ? void 0 : o.timeoutClearStatus) && (clearTimeout(o.timeoutClearStatus), this.adIdStatusStore.set(n, Object.assign(Object.assign({}, o), {
            timeoutClearStatus: null
          })))
        }, n.prototype.setStatusByErrCode = function(n, o, i) {
          if (void 0 === i && (i = "loadVideo"), e.log("[setStatusByErrCode] tag:" + n + " errCode:" + o + " action:" + i), "loadVideo" === i) {
            if (!o || o == t.AdStatusMapCode.loaded || o == t.AdStatusMapCode.no_LoadVideo_func) return void this.setStatus(n, t.AdStatusMapCode.loaded);
            o != t.AdStatusMapCode.loading && this.setStatus(n, t.AdStatusMapCode.loadErr)
          }
          "playVideo" === i && (o && o == t.AdStatusMapCode.playing || this.setStatus(n, t.AdStatusMapCode.unloaded)), e.log("[setStatusByErrCode] tagStore:" + JSON.stringify(this.adConfig)), e.log("[setStatusByErrCode] adIdStatusStore:" + JSON.stringify(this.adIdStatusStore))
        }, n
      }();
      __reflect(n.prototype, "AdStatusManager"), t.loadPlayVideoBefore = function(t, n, o) {
        void 0 === o && (o = "loadVideo"), e.log("VideoStatusMgr:loadPlayVideoBefore:" + JSON.stringify(t) + " action:" + o);
        var i = {
          status: 0,
          code: 1,
          adId: ""
        };
        return "loadVideo" == o ? i = e.VIDEOSTATUS.videoStatusMgr.canLoad(t.tag || "default") : "playVideo" == o && (i = e.VIDEOSTATUS.videoStatusMgr.canPlay(t.tag || "default")), 0 == i.status ? n({
          code: i.code
        }) : (t.adId = i.adId, t.adId ? void n(null, {}) : n({
          code: 1,
          msg: "未获取到adId"
        }))
      }, t.loadVideoFinally = function(t, n, o) {
        e.log("VideoStatusMgr:loadVideoFinally:" + JSON.stringify(t) + " err:" + JSON.stringify(n) + " result:" + JSON.stringify(o));
        var i = t.tag || "default";
        e.VIDEOSTATUS.videoStatusMgr.setStatusByErrCode(i, n ? n.code : 0, "loadVideo")
      }, t.playVideoFinally = function(t, n, o) {
        e.log("VideoStatusMgr:playVideoFinally:" + JSON.stringify(t) + " err:" + JSON.stringify(n) + " result:" + JSON.stringify(o));
        var i = t.tag || "default";
        e.VIDEOSTATUS.videoStatusMgr.setStatusByErrCode(i, n ? n.code : 0, "playVideo")
      }, t.videoStatusMgr = new n
    }(e.VIDEOSTATUS || (e.VIDEOSTATUS = {}))
  }(modosdk || (modosdk = {})),
  function(e) {
    var t = function(e) {
      function t() {
        return null !== e && e.apply(this, arguments) || this
      }
      return __extends(t, e), t.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this.setRedirectOfRun("openCustomerService", "openCustService"), this.setRedirectOfRun("loadAd", "loadVideo"), this.setRedirectOfRun("playAd", "playVideo");
        for (var t = [
            ["shareMode", "share"],
            ["languages", "setLanguage"],
            ["gameAreas", "setGameArea"],
            ["fanPageMode", "enterFanPage"],
            ["notifyAuthStatus", "notifyAuth"],
            ["authStatus", "notifyAuth"],
            ["preRegistrationUser", "preRegistration"],
            ["setBell", "bell"],
            ["sendRank", "rank"],
            ["rmGridAd", "gridAd"],
            ["showBoxAd", "boxAd"],
            ["rmBlockAd", "blockAd"],
            ["showGridAd", "gridAd"],
            ["loadVideo", "playVideo"],
            ["showBlockAd", "blockAd"],
            ["rmBannerAd", "bannerAd"],
            ["triggerSharing", "share"],
            ["showAuthBtn", "userAuth"],
            ["loadGameVideo", "gameVideo"],
            ["playGameVideo", "gameVideo"],
            ["showNotifyAuth", "notifyAuth"],
            ["enterGameCenter", "gameCenter"],
            ["enterUserCenter", "userCenter"],
            ["stopRecordVoice", "recordVoice"],
            ["sendMessage", "sendPlatformMsg"],
            ["openCustService", "custService"],
            ["stopRecordVideo", "recordVideo"],
            ["startRecordVideo", "recordVideo"],
            ["startRecordVoice", "recordVoice"],
            ["showAppAgreement", "appAgreement"],
            ["setCustServiceRed", "custService"],
            ["agreeAppAgreement", "appAgreement"],
            ["setRecordVideoConfig", "recordVideo"],
            ["refreshCustServiceRed", "custService"],
            ["showInterstitialAd", "interstitialAd"],
            ["getPlatformCurrency", "platformCurrency"],
            ["pullUpPlatformPayment", "platformPayment"],
            ["sendPreRegistrationGoods", "preRegistration"],
            ["getUnionGroupInfo", "unionGroup"],
            ["bindUnionGroup", "unionGroup"],
            ["joinUnionGroup", "unionGroup"],
            ["loadAd", "loadVideo"],
            ["playAd", "playVideo"],
            ["exit", "exitApp"],
            ["downloadApk", "apkDownLoad"],
            ["sendPlatformMsg", "sendMessage"],
            ["customerService", "custService"],
            ["forumLink", "forum"],
            ["invite", "share"],
            ["openSidebar", "sidebar"],
            ["subscribeDirectPlay", "directPlay"],
            ["directPlay", "directPlay"],
            ["showSubscribePayAgreement", "subscribePay"],
            ["subscribePay", "subscribePay"],
            ["sendPlatGold", "platGold"],
            ["getPlatGoldBalance", "platGold"]
          ], n = 0; n < t.length; n++) this.setRedirectOfHas(t[n][0], t[n][1])
      }, t.prototype._hasDefault = function(e) {
        return !!{
          init: 1,
          login: 1,
          pay: 1
        } [e]
      }, t.prototype._runDefault = function(e, t, n) {
        n({
          code: 6,
          msg: "please register handler for " + (this.type ? this.type + " " : "") + " api [" + e + "]"
        })
      }, t
    }(mo.Api);
    e.Api_sdk = t, __reflect(t.prototype, "modosdk.Api_sdk");
    var n = function(e) {
      function n() {
        return null !== e && e.apply(this, arguments) || this
      }
      return __extends(n, e), Object.defineProperty(n.prototype, "api_has", {
        get: function() {
          return this._api_has
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(n.prototype, "api_isOpened", {
        get: function() {
          return this._api_isOpened
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(n.prototype, "api_isEnabled", {
        get: function() {
          return this._api_isEnabled
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(n.prototype, "api_run", {
        get: function() {
          return this._api_run
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(n.prototype, "api_query", {
        get: function() {
          return this._api_query
        },
        enumerable: !1,
        configurable: !0
      }), n.prototype.ctor_b = function() {
        e.prototype.ctor_b.call(this), this._api_has = new t, this._api_isOpened = new t, this._api_isEnabled = new t, this._api_run = new t, this._api_query = new t
      }, n.prototype.ctor_a = function() {
        e.prototype.ctor_a.call(this), this._api_run.setHasProxy(this._api_isEnabled), this._api_query.setHasProxy(this._api_isEnabled)
      }, n.prototype.has = function(e) {
        return this._api_has.has(e)
      }, n.prototype.isOpened = function(e) {
        return this._api_isOpened.has(e)
      }, n.prototype.isEnabled = function(e) {
        return this._api_isEnabled.has(e)
      }, n.prototype.run = function(e, t, n, o) {
        return this._api_run.run(e, t, n, o)
      }, n.prototype.query = function(e, t, n, o) {
        return this._api_query.run(e, t, n, o)
      }, n
    }(e.Emitter);
    e.BaseApiClass = n, __reflect(n.prototype, "modosdk.BaseApiClass")
  }(modosdk || (modosdk = {})),
  function(e) {
    var t = function(t) {
      function n() {
        return null !== t && t.apply(this, arguments) || this
      }
      return __extends(n, t), n.prototype.ctor_b = function() {
        var n = this;
        t.prototype.ctor_b.call(this);
        var o = {};
        this._abilityName2SwitchName = {
          csInfo: "csinfo",
          userCenter: "mduc",
          exitApp: "mdea",
          vipPackage: "package",
          vipPrivilege: "privilege",
          petExpress: "pet",
          logout: "mdlg",
          reLogin: "mdrl",
          send_msg: "smsg",
          sendMsg: "newSmsg",
          sendMessage: "smsg",
          bindPhone: "binding",
          unBindPhone: "binding",
          apkDownLoad: "is_need_apk",
          preventAddiction: "enthrallment",
          playVideo: "video",
          setLanguage: "setLang",
          openCustService: "custService",
          openCreatRole: "create",
          showNotifyAuth: "notifyAuth",
          showAuth: "notifyAuth",
          openThirdPayPage: "thirdPay",
          startVoiceTranslating: "voiceTranslation",
          stopVoiceTranslating: "voiceTranslation",
          mgVolChat_join: "mgVolChat",
          mgVolChat_exit: "mgVolChat",
          mgVolChat_updateMuteConfig: "mgVolChat"
        }, this._skipAbilityList = ["questionnaireRed", "reportAd", "joinGroup", "openAboutUs", "phoneVerification", "money", "rechargeMoney", "sph", "canPay", "subscribePay", "showRecommend"], this._defaultOnList = ["init", "login", "tryLogin", "loginByModoAccount", "bindAccount4SingleGame", "logout", "pay", "competition", "getUserInfo", "isAPK", "isOpenAPK", "apkUrl", "getBanner", "postChannelData", "getChannelData", "setRoleVip", "recordItems", "tag", "setRoleLevel", "reportGameData", "sendBI", "reportActivity", "accountCreate", "accountLogin", "roleCreate", "roleLogin", "enterGame", "tagEventData", "tagErr", "tagEvent", "tagCustEvent", "frameCount", "setClipboardData", "showMessage", "setFuncStatus", "skipMiniGameCenter", "resetSession1", "isAPK", "enterByAPK", "funcStatus", "apkInstall", "showPayPage", "showVipPage", "sendEmail", "sendEmailTag", "enterByWYW", "rankList", "totalPay", "enterByMiniProgram", "accountBound", "qrCode", "preRegistrationUser", "enterByNewPackage", "networkType", "useCoupon", "payMethods", "orderInfo", "setOrderConfig", "jumpToAppStore", "recognition", "thirdPartyAccVerify", "getAttributionDataList", "closeLoading", "deepLink", "runProgress", "roleGrade", "getGameData", "changeRechargeBindDevice", "rechargeMoney", "openLive", "getLiveInfo", "getLiveNotice", "openLiveProfile", "reserveLive", "getGameClubData", "canPay"], this._internalUseList = [];
        var i = this._api_run,
          r = this._api_has,
          a = this._api_query,
          s = this._api_isOpened,
          u = this._api_isEnabled;
        r.clearRegisterInfo("*"), s.clearRegisterInfo("*"), u.clearRegisterInfo("*"), i.clearRegisterInfo("*"), a.clearRegisterInfo("*"), this._abilityName2NativeName = {
          screenshot: "screenShot",
          setLanguage: "setLang"
        }, this._abilityName2NewNativeName = {
          evaluate: "storeReview",
          jumpToAppStore: "jumpToAppStore",
          jumpToApp: "jumpToApp",
          loadingPage: "loadingPage",
          pay: "pay",
          recognition: "recognition",
          simpleOAuth: "simpleOAuth",
          startVoiceTranslating: "start",
          stopVoiceTranslating: "stop",
          loadVideo: "load",
          playVideo: "play",
          mgVolChat_join: "enterRoom",
          mgVolChat_exit: "exitRoom",
          mgVolChat_updateMuteConfig: "muteLocalAudio",
          chooseMedia: "choose",
          enterQuestion: "openWebview",
          vibrateShort: "vibrate",
          vibrateLong: "vibrate",
          bannerAd: "loadBannerAd",
          rmBannerAd: "destroyBannerAd",
          userCenter: "showMemberCenter",
          getLocalCurrency: "getLocalInfo",
          custService: "openCs",
          saveImageToLocal: "savePhotos"
        }, this._abilityToPlugin = {
          exitApp: "basic",
          openWebview: "basic",
          closeWebview: "basic",
          storeReview: "basic",
          jumpToAppStore: "basic",
          jumpToApp: "basic",
          loadingPage: "basic",
          queryFont: "basic",
          jumpLocation: "basic",
          queryLocation: "basic",
          vibrate: "basic",
          vibrateShort: "basic",
          vibrateLong: "basic",
          location: "map",
          search: "map",
          stopLocation: "map",
          distance: "map",
          pay: "pay",
          recognition: "face_recognition",
          simpleOAuth: "oauth",
          startVoiceTranslating: "voice_translation",
          stopVoiceTranslating: "voice_translation",
          loadVideo: "reward_video",
          playVideo: "reward_video",
          share: "share",
          restart: "game",
          setKeepScreenOn: "basic",
          chooseMedia: "media",
          mgVolChat_join: "trtc",
          mgVolChat_exit: "trtc",
          mgVolChat_updateMuteConfig: "trtc",
          enterQuestion: "basic",
          bannerAd: "video",
          rmBannerAd: "video",
          userCenter: "basic",
          getLocalCurrency: "basic",
          saveImageToLocal: "basic"
        };
        var d = ["setRoleVip", "setRoleLevel"];
        i.register("*", {
          default: function(e, t, o) {
            var i = n.sdk[e];
            return "function" == typeof i ? n.defaultCall(i, t, o) : d.indexOf(e) >= 0 ? o() : void o({
              code: 6,
              msg: "please register handler api [" + e + "]"
            })
          }
        }), s.registerHas("*", {
          default: function(t) {
            return -1 != n._defaultOnList.indexOf(t) || "1" == e.TOOL.getOption(n._abilityName2SwitchName[t] || t)
          }
        }), r.registerHas("*", {
          default: function(e) {
            return !0
          },
          native: function(t) {
            if (e.log(t + "_has开关开始"), -1 != n._defaultOnList.indexOf(t)) return !0;
            if (-1 != n._skipAbilityList.indexOf(t)) return !0;
            var o = n._abilityName2NewNativeName,
              i = mo.OBJ.getValue(o, t, t);
            if (e.TOOL.isAbilityOperatingEnv()) {
              var r = mo.OBJ.getValue(n._abilityToPlugin, t, "");
              if (r) {
                var a;
                a = mo.AB.mgr.getPlugin(r).isEnabled(i);
                var s = {
                  reward_video: "video"
                };
                if (mo.OBJ.getValue(s, r) && !a && (a = mo.AB.mgr.getPlugin(s[r]).isEnabled(i)), e.log("has: plugin-" + r + "; apiName-" + i + " ret-" + a), a) return a
              }
            }
            var u = n.sdk.getAppInfo(),
              d = u.functionParameters ? u.functionParameters : [],
              l = n._abilityName2NativeName,
              c = l[t] ? l[t] : t;
            return e.log(t + "_has开关结束， " + c + "_调用结果: " + (-1 != d.indexOf(c))), -1 != d.indexOf(c)
          }
        }), u.registerHas("*", {
          default: function(e) {
            var t = n.sdk["has_" + e];
            return "function" == typeof t ? t.call(n.sdk) : -1 != n._internalUseList.indexOf(e) || n._api_isOpened.has(e) && n._api_has.has(e)
          }
        }), a.register("*", {
          default: function(e, t, o) {
            var i = n.sdk["query_" + e];
            if ("function" == typeof i) return n.defaultCall(i, t, o);
            o({
              code: 7,
              msg: "please register handler query [" + e + "]"
            })
          }
        }), a.register("payMethods", {
          default: function(t, n, o) {
            var i = {};
            mo.OBJ.isEmpty(e.$clientInfo.payMethods) ? e.TOOL.newSend("queryPayMethods", {}, (function(t, n) {
              if (t || 0 === n.status) return o(t || n);
              n.data && (e.$clientInfo.payMethods = i.list = n.data), o(null, i)
            })) : (i.list = e.$clientInfo.payMethods, o(null, i))
          }
        }), a.register("networkType", {
          native: function(t, n, o) {
            e.TOOL.nativeRequest("modoGetNetworkType", {}, (function(e, t) {
              if (e || !t.type) return o(e || {
                code: 12
              });
              o(null, {
                status: 1,
                type: t.type || "unknown"
              })
            }))
          },
          default: function(t, n, o) {
            var i = (navigator && navigator.userAgent || "").toLowerCase(),
              r = i.match(/nettype\/\w+/) ? i.match(/nettype\/\w+/)[0] : "nettype/other";
            "3gnet" == (r = r.replace("nettype/", "")) && (r = "3g"), e.$clientInfo.equipmentInfo = e.$clientInfo.equipmentInfo || {}, o(null, {
              status: 1,
              type: e.$clientInfo.equipmentInfo.netWorkType = 1 != ["wifi", "5g", "4g", "3g", "2g"].indexOf(r) ? r : "unknown"
            })
          }
        }), a.register("orderInfo", {
          default: function(t, n, o) {
            e.TOOL.newSend("queryOrderInfo", n, (function(t, n) {
              e.log("orderInfo请求服务端err " + JSON.stringify(t)), e.log("orderInfo请求服务端result" + JSON.stringify(n)), t && o(t);
              var i = n.data;
              o(null, i)
            }))
          }
        }), i.register("setOrderConfig", {
          default: function(t, n, o) {
            e.TOOL.newSend("setOrderConfig", n, (function(e, t) {
              if (e || 0 == t.status) return o(e || t);
              o(null, t)
            }))
          }
        }), a.register("bindPhone", {
          default: function(t, n, o) {
            e.log("进入 default query_bindPhone:", n);
            var i = {
                status: 0
              },
              r = e.$userInfo.bindPhoneInfo;
            if (r && r.phoneNumber) return i.phoneNumber = parseInt(r.phoneNumber), r.updateTime && (i.updateTime = Number(r.updateTime)), i.status = 1, o(null, i);
            e.TOOL.newSend("queryBindPhone", {}, (function(t, n) {
              if (t || !n.phoneNumber) return o(t || n);
              e.$userInfo.bindPhoneInfo = n, n.updateTime && (i.updateTime = n.updateTime), i.phoneNumber = parseInt(n.phoneNumber), i.status = 1, o(null, i)
            }))
          }
        }), i.register("bindPhone", {
          default: function(t, o, i) {
            e.log("进入 baseAdapter default bindPhone:", o), n._bindPhone(o, i)
          }
        }), i.register("unBindPhone", {
          default: function(t, n, o) {
            var i, r = e.uiMgr.isUIRegistered("unBindPhoneDlg");
            if (e.log("enter baseAdapter default unBindPhone:", n, r), !r) return o({
              code: 1,
              msg: "未注册UI"
            });
            var a = e.uiMgr.openUI("unBindPhoneDlg", {
              send: function(t) {
                i = t.phoneNumber, e.TOOL.newSend("sendPhoneMessage", {
                  phoneNumber: t.phoneNumber
                }, (function(e, n) {
                  t.cb(e, n)
                }))
              },
              unBind: function(t) {
                var n = {};
                n.phoneNumber = i, n.message = t.verificationCode, e.TOOL.newSend("unBindPhone", n, (function(e, n) {
                  o(e, n), t.cb(e, n), a.close()
                }))
              },
              cancel: function() {
                e.log("unBind cancel"), o({
                  code: 14
                }), a.close()
              }
            })
          }
        }, !0), i.register("changePassword", {
          native: function(t, n, o) {
            e.TOOL.requestRN("changePassword", {}, (function(e, t) {
              if (e || 1 !== Number(t.status)) {
                var n = {};
                return -1 == t.status ? (n.code = 14, n.msg = "取消修改密码") : (n.code = 1, n.msg = "密码修改失败"), o(e || n)
              }
              o()
            }))
          }
        }), a.register("forumLink", {
          default: function(t, n, o) {
            var i = {};
            i.openId = e.TOOL.getOption("open_id"), i.accountId = e.$userInfo.accountId, i.roleId = e.$userInfo.roleId, i.accountId = e.$userInfo.serverId, i.accountId = e.$userInfo.serverIndex, i.visitType = mo.OBJ.getValue(n, "visitType", 0), e.TOOL.newSend("query_forumLink", i, (function(e, t) {
              if (e || 0 == t.status) return o(e || {
                code: 1,
                msg: "查询forumLink失败"
              });
              delete t.status, o(null, t)
            }))
          }
        }), i.register("forum", {
          native: function(t, o, i) {
            var r = n;
            e.query("forumLink", o, (function(t, n) {
              if (t) return i(t);
              var o = n.url,
                a = n.type;
              if (!o && !a) return i({
                code: 2,
                msg: "未获取到url和type"
              });
              var s = {
                  is_bind: !1,
                  event: "game_community_view"
                },
                u = {};
              if (o) {
                var d = n.bound,
                  l = n.appUrl,
                  c = n.packageName;
                d && (s.is_bind = !0), u.url = o, u.appUrl = l || "", u.packageName = c || "", e.run("setClipboardData", {
                  data: o
                }, (function(e, t) {})), e.TOOL.nativeRequest("forum", u, (function(e, t) {
                  if (e || 0 == t.status) return i(e || {
                    code: 12,
                    msg: "调用NT返回错误"
                  });
                  i()
                }))
              } else if (1 == a) {
                var g = n.groupId,
                  p = n.bonbonSdkOpenId,
                  f = n.serverType,
                  m = n.jumpCode,
                  O = n.appId,
                  _ = n.userName,
                  y = n.path,
                  v = n.miniprogramType;
                e.query("roleGrade", {}, (function(t, n) {
                  if (t) return i(t);
                  var o = n.grade,
                    a = void 0 === o ? 0 : o,
                    s = {
                      groupId: g || 0,
                      openId: p || "",
                      gameSdkOpenId: e.TOOL.getOption("open_id"),
                      roleId: e.$userInfo.roleId,
                      roleDid: e.$userInfo.roleDid,
                      accountId: e.$userInfo.accountId,
                      lv: e.$userInfo.roleLevel,
                      vip: e.$userInfo.vip,
                      gameId: e.TOOL.getOption("mdgid"),
                      clId: e.TOOL.getOption("mdclid"),
                      ip: e.$clientInfo.clientIp,
                      grade: a,
                      serverType: f || "",
                      jumpCode: m || "",
                      env: e.TOOL.getOption("env"),
                      ms: (new Date).getTime()
                    },
                    d = "";
                  for (var l in s) d += l + "=" + s[l] + "&";
                  d = d.substring(0, d.length - 1), u.appid = O, u.userName = _, u.path = (y || "") + "?" + d, u.miniprogramType = v, r.isOfficial ? e.TOOL.nativeRequest("jumpApplet", u, (function(e, t) {
                    if (e || 0 == t.status) return i(e || {
                      code: 12,
                      msg: "调用NT返回错误"
                    });
                    i()
                  })) : (e.TOOL.requestNativeAbility("login", "wx", "jumpApplet", u, (function(e, t) {
                    1 == t.status ? i(null, {}) : i({
                      code: 1
                    })
                  })), i())
                }))
              }
              e.run("sendBI", s)
            }))
          }
        }), i.register("sendBI", {
          default: function(e, t, n) {}
        }), i.register("runProgress", {
          native: function(t, o, i) {
            e.TOOL.nativeRequest("runProgress", o, (function(e, t) {})), n.run("sendBI", {
              event: "app_start_progress",
              _step: "runProgress",
              _report_time: (new Date).getTime()
            })
          },
          default: function(e, t, n) {
            n(null, {})
          }
        }), a.register("roleGrade", {
          default: function(t, n, o) {
            var i = {
              vip: e.$userInfo.vip || "0",
              level: e.$userInfo.roleLevel || "0"
            };
            e.TOOL.newSend("queryRoleGrade", i, (function(e, t) {
              if (e || 0 == t.status) return o(e || {
                code: 1,
                msg: "查询roleGrade失败"
              });
              o(null, {
                grade: Number(t.grade)
              })
            }))
          }
        }), i.register("vibrateShort", {
          before: function(t, i, r) {
            o.short || !mo.SYS.isNative ? r(null, {}) : e.TOOL.newSend("queryAbConfig", {}, (function(e, i) {
              o.short = n.getVibrateConfig(t, i.ab_config || {}), r(null, {})
            }))
          },
          mini_game: function(t, n, o) {
            e.log("baseAdapter mini_game vibrateShort"), o(null, {})
          },
          native: function(t, n, i) {
            e.log("baseAdapter native vibrateShort"), n.type = n.type || "default";
            var r = (o.short || {})[n.type] || {},
              a = {
                ms: r.ms || 20,
                mode: r.mode || 5,
                shockproofness: r.shockproofness || .5
              };
            e.TOOL.requestNativeAbility("basic", "default", "vibrate", a, (function(e, t) {
              e || i(null, {}), i({
                code: 1
              })
            }))
          }
        }), i.register("vibrateLong", {
          before: function(t, i, r) {
            o.long || !mo.SYS.isNative ? r(null, {}) : e.TOOL.newSend("queryAbConfig", {}, (function(e, i) {
              o.long = n.getVibrateConfig(t, i.ab_config || {}), r(null, {})
            }))
          },
          mini_game: function(t, n, o) {
            e.log("baseAdapter mini_game vibrateLong"), o(null, {})
          },
          native: function(t, n, i) {
            e.log("baseAdapter native vibrateLong"), n.type = n.type || "default";
            var r = (o.long || {})[n.type] || {},
              a = {
                ms: r.ms || 500,
                mode: r.mode || 6,
                shockproofness: r.shockproofness || 1
              };
            e.TOOL.requestNativeAbility("basic", "default", "vibrate", a, (function(e, t) {
              e || i(null, {}), i({
                code: 1
              })
            }))
          }
        }), i.register("joinGroup", {
          all: function(t, n, o) {
            e.log("enter joinGroup: " + JSON.stringify(n));
            var i = n.type;
            e.TOOL.newSend("getFanGroupNum", {}, (function(t, r) {
              e.log("getFanGroupNum ret: " + JSON.stringify(r));
              var a = r.status,
                s = r.socialGroupConfig;
              if (1 != a) return o({
                code: 3
              });
              var u = mo.OBJ.getValue(s, i, ""),
                d = mo.OBJ.getValue(u, "key", ""),
                l = mo.OBJ.getValue(u, "webUrl", ""),
                c = mo.OBJ.getValue(u, "socialPackageName", "");
              if (!d && !l) return o({
                code: 2,
                msg: "群组信息解析失败2"
              });
              mo.CHAIN.begin(n).then((function(t, n) {
                c ? "qq" == i ? e.TOOL.requestNativeAbility("basic", "default", "queryAppInstalled", {
                  packageName: c
                }, (function(t, o) {
                  var i = mo.OBJ.getValue(o, "status", 0);
                  t || 1 != i ? n({
                    code: 1
                  }) : e.TOOL.requestNativeAbility("basic", "default", "joinQQGroup", {
                    key: d
                  }, (function(e, t) {
                    n(e, t)
                  }))
                })) : n({
                  code: 2,
                  msg: "不支持的类型"
                }) : n({
                  code: 1
                })
              })).end((function(t, n) {
                e.log("joinGroup end: " + JSON.stringify(t) + " res: " + JSON.stringify(n)), t && 1 == t.code && l ? e.TOOL.requestNativeAbility("basic", "default", "openWebview", {
                  url: l,
                  browser: "default"
                }, (function(e, t) {
                  e ? o({
                    code: 12,
                    msg: JSON.stringify(t)
                  }) : o()
                })) : o(t, n)
              }))
            }))
          }
        }), i.register("openAboutUs", {
          native: function(t, n, o) {
            e.TOOL.requestRNNew("openAboutUs", n, (function(e, t) {
              if (1 != mo.OBJ.getValue(t, "status", 0)) return o({
                code: 1,
                msg: "打开关于我们失败"
              });
              o(null, {
                status: 1
              })
            }))
          }
        }), i.register("exitApp", {
          native: function(t, n, o) {
            e.log("base adapter exitApp", JSON.stringify(n)), e.TOOL.requestNativeAbility("basic", "default", "exitApp", {}, (function(e, t) {
              return o
            }))
          }
        }), a.register("bindEmail", {
          default: function(t, n, o) {
            e.log("进入 default query_bindEmail:", n);
            var i = {
              status: 0
            };
            e.TOOL.newSend("queryBindEmail", {}, (function(e, t) {
              if (e || !t.email) return e && delete e.msg, o(e || t);
              t.updateTime && (i.updateTime = t.updateTime), i.email = t.email, i.status = 1, o(null, i)
            }))
          }
        }), i.register("bindEmail", {
          default: function(t, n, o) {
            if (e.log("进入 ui bindEmail:", n), !e.uiMgr.isUIRegistered("game_bindEmailDlg")) return o({
              code: 9
            });
            var i, r = {},
              a = e.uiMgr.openUI("game_bindEmailDlg", {
                send: function(t) {
                  e.log("bindEmail send返回:", JSON.stringify(t)), r.email = i = t.email, e.TOOL.newSend("sendEmailMessage", r, (function(e, n) {
                    var i = {
                      status: e ? 0 : 1
                    };
                    o(e, i), t.cb(i)
                  }))
                },
                bind: function(t) {
                  e.log("bindEmail bind返回:", JSON.stringify(t)), r.email = i, r.message = t.verificationCode, r.password = t.password, r.password2 = t.password2, e.TOOL.newSend("bindEmail", r, (function(e, n) {
                    var i = {
                      status: e ? 0 : 1
                    };
                    o(e, i), t.cb(i), a.close()
                  }))
                },
                contactCustomer: function() {},
                cancel: function() {
                  o({
                    code: 14
                  }), a.close()
                }
              })
          }
        }, !0), i.register("rnBindEmail", {
          default: function(t, o, i) {
            e.log("进入 rn bindEmail:", o);
            var r = {
                status: 0
              },
              a = o.mode || 0;
            if (1 == a || 2 == a) {
              var s = 1 == a ? "bind" : "verifyEmail";
              e.log("bindEmail RN模式-" + (1 == a ? "换绑" : "验证") + ":" + JSON.stringify(o));
              var u = {
                event: s,
                param: ""
              };
              e.TOOL.nativeRequest("modoCallRN", u, (function(e, t) {
                e || 1 != t.status || (r.status = 1, t.email && (r.email = t.email)), i(e, r)
              }))
            } else e.log("bindEmail RN模式-绑定"), e.TOOL.nativeRequest("modoBindEmail", {}, (function(e, t) {
              e || 1 != t.status || "" == t.email || (r.email = t.email, r.status = 1, n.run("sendBI", {
                event: "bind_email"
              }, (function() {}))), i(e, r)
            }))
          }
        }, !0), i.register("unBindEmail", {
          default: function(e, t, n) {
            n(null, {
              status: 0
            })
          },
          native: function(t, o, i) {
            e.log("进入 native unBindEmail:", o);
            var r = {
              status: 0
            };
            e.TOOL.nativeRequest("modoUnBindEmail", {}, (function(e, t) {
              e || 1 != t.status || (r.status = 1, n.run("sendBI", {
                event: "unbind_email"
              }, (function() {}))), i(e, r)
            }))
          }
        }, !0)
      }, n.prototype.getVibrateConfig = function(e, t) {
        var n = {},
          o = {},
          i = {};
        return t = t || {}, "vibrateShort" == e && (o = {
          heavy: {
            ms: 50,
            mode: 6,
            shockproofness: 1
          },
          medium: {
            ms: 20,
            mode: 5,
            shockproofness: .5
          },
          light: {
            ms: 20,
            mode: 4,
            shockproofness: .2
          },
          default: {
            ms: 20,
            mode: 5,
            shockproofness: .5
          }
        }, i = t.vibrateShortConfig || null), "vibrateLong" == e && (o = {
          default: {
            ms: 500,
            mode: 6,
            shockproofness: 1
          }
        }, i = t.vibrateLongConfig || null), n = o, this.validateVibrateRelation(i) && (n = Object.assign(Object.assign({}, o), i)), n
      }, n.prototype.validateVibrateRelation = function(e) {
        return "object" == _typeof2(e) && null !== e && Object.keys(e).every((function(t) {
          return void 0 !== e[t].ms && void 0 !== e[t].mode && void 0 !== e[t].shockproofness
        }))
      }, n.prototype.defaultCall = function(e, t, n) {
        e.call(this.sdk, t, (function(t) {
          var o = t.status;
          if (0 == o) return n({
            code: 1,
            msg: e + "_请求返回fail"
          });
          1 == o && delete t.status, n(null, t)
        }), null)
      }, n.prototype._bindPhone = function(t, n) {
        var o;
        e.log("进入 bindPhone:", t);
        var i = e.uiMgr.isUIRegistered("bindPhoneDlg");
        if (e.log("bindPhone isUIRegistered:", t, i), !i) return n({
          code: 1,
          msg: "未注册UI"
        });
        e.$userInfo.bindPhoneInfo = null;
        var r = e.uiMgr.openUI("bindPhoneDlg", {
          send: function(t) {
            o = t.phoneNumber, e.TOOL.newSend("sendPhoneMessage", {
              phoneNumber: t.phoneNumber
            }, (function(n, o) {
              o && 1 == o.status && (e.$userInfo.bindPhoneInfo = null), t.cb(n, o)
            }))
          },
          bind: function(t) {
            var i = {};
            i.phoneNumber = o, i.message = t.verificationCode, e.TOOL.newSend("bindPhone", i, (function(o, i) {
              if (i && 1 == i.status) {
                var a = {
                  event: "getphonenumber",
                  is_first: i.is_first || !1
                };
                e.run("sendBI", a)
              }
              n(o, i), t.cb(o, i), r.close()
            }))
          },
          cancel: function() {
            e.log("bindPhone cancel"), n({
              code: 14
            }), r.close()
          }
        })
      }, n
    }(e.BaseApiClass);
    e.BaseAdapter = t, __reflect(t.prototype, "modosdk.BaseAdapter")
  }(modosdk || (modosdk = {})),
  function(e) {
    var t = function(t) {
      function n() {
        var e = this;
        return (e = t.apply(this, arguments) || this).initialized = !1, e.allowCallList = ["init", "getNetworkType", "resetSession1", "jumpToAppStore", "runProgress"], e
      }
      return __extends(n, t), n.prototype.getDriver = function() {
        return e.ModoSdk._driver
      }, n.prototype.ctor_b = function() {
        var o = this;
        t.prototype.ctor_b.call(this);
        var i = this,
          r = this._api_run,
          a = this._api_has,
          s = this._api_query,
          u = this._api_isOpened,
          d = this._api_isEnabled;
        e.TOOL.clearALLApi([r, a, s, u, d]);
        var l = ["openCustService", "openCustomerService", "setCache", "getCache", "getNetworkType", "closeLoading", "exitApp", "restart", "runProgress", "setLanguage"],
          c = ["setLanguage", "login", "tryLogin", "loginByModoAccount", "tagCustEvent", "tagEvent", "tagEventData", "frameCount", "loadVideo", "competition", "skipMiniGameCenter", "apkDownLoad", "isAPK", "isOpenAPK", "postChannelData", "getChannelData", "tag", "showAuthBtn", "clearResCache", "packageUrlDownload", "sendBI", "vibrateShort", "vibrateLong", "forum", "getNetworkType", "resetSession1", "jumpToAppStore", "share", "evaluate", "getVerifyComponent", "sendVerifyCode", "checkEmailBind", "checkPhoneBind", "activeAccount", "loadAd", "setPassword", "getGameData", "showAuth", "playAd", "playVideo", "imLogout"],
          g = ["shareMode", "loginMethods", "appAgreement", "authStatus"],
          p = ["deepLink"];
        a.registerHas("*", this.getSwitch((function(e) {
          return i.getDriver().has(e)
        }))), u.registerHas("*", this.getSwitch((function(e) {
          return i.getDriver().isOpened(e)
        }))), d.registerHas("*", this.getSwitch((function(e) {
          return i.getDriver().isEnabled(e)
        }))), r.register("*", {
          before: function(t, n, o) {
            if (n || (n = {}), n._reqUid = e.TOOL.uuid(6), e.TOOL.recordRuntimeLog(n._reqUid, t, "start", n), e.log("sdk run 接口调用" + t + JSON.stringify(n)), -1 != l.indexOf(t)) return o();
            if (!e.$clientInfo.initialized) return o({
              code: 10,
              msg: "未初始化"
            });
            if (!i.getDriver()) return o({
              code: 5
            });
            if (-1 != c.indexOf(t)) return o();
            var r = i.getDriver();
            return e.log("loggedIn:" + JSON.stringify(e.$clientInfo.loggedIn) + " autoLogin:" + JSON.stringify(r.autoLogin) + "loggingIn:" + JSON.stringify(e.$clientInfo.loggingIn)), e.$clientInfo.loggedIn || !r.autoLogin || e.$clientInfo.loggingIn ? e.$userInfo.accountInfo && e.$clientInfo.loggedIn ? void o() : o({
              code: 4,
              msg: "未登录"
            }) : (e.log("自动登录中..."), e.$clientInfo.loggingIn = !0, void r.run("login", {
              waitLoginSuc: !0
            }, (function(t, n) {
              if (e.$clientInfo.loggingIn = !1, t) return o(t);
              o()
            })))
          },
          all: function(t, n, r) {
            var a = i.getDriver(),
              s = a.isEarlyCBApi;
            if ("function" == typeof s && s.call(a, t)) {
              var u = a[t + "EarlyCB"];
              "function" == typeof u && (u.call(a, n, r), r = function(n, o) {
                e.log(t + " isEarlyCBApi err: " + JSON.stringify(n)), e.log(t + " isEarlyCBApi result: " + JSON.stringify(o))
              })
            }
            o.getDriver().run(t, n, r)
          }
        }), r.registerFilter("*", {
          success: function(t, n, o, i, r) {
            r(o, i || {});
            var a = e.ModoSdk._driver[t + "After"];
            o || "function" != typeof a || a.call(e.ModoSdk._driver, n, i)
          },
          finally: function(t, n, o, i, r) {
            e.log("sdk run 接口回调" + t + ":result: " + JSON.stringify(i)), e.log("sdk run 接口回调" + t + ":err: " + JSON.stringify(o)), e.TOOL.recordRuntimeLog(null == n ? void 0 : n._reqUid, t, "end", {
              err: o,
              result: i
            }), o && o.originType && delete o.originType, r(o, i)
          }
        }), s.register("*", {
          before: function(t, n, o) {
            if (n || (n = {}), n._reqUid = e.TOOL.uuid(6), e.TOOL.recordRuntimeLog(n._reqUid, "query_" + t, "start", n), e.log("sdk query 接口调用" + t + JSON.stringify(n)), -1 != p.indexOf(t)) return o();
            if (!e.$clientInfo.initialized) return o({
              code: 10,
              msg: "未初始化"
            });
            if (-1 != g.indexOf(t)) return o();
            if (!i.getDriver()) return o({
              code: 5,
              msg: "驱动未加载成功"
            });
            if (-1 != ["languages"].indexOf(t)) return o();
            var r = i.getDriver();
            return e.log("loggedIn:" + JSON.stringify(e.$clientInfo.loggedIn) + " autoLogin:" + JSON.stringify(r.autoLogin) + "loggingIn:" + JSON.stringify(e.$clientInfo.loggingIn)), e.$clientInfo.loggedIn || !r.autoLogin || e.$clientInfo.loggingIn ? e.$userInfo.accountInfo && e.$clientInfo.loggedIn ? void o() : o({
              code: 4,
              msg: "未登录"
            }) : (e.log("自动登录中..."), e.$clientInfo.loggingIn = !0, void r.run("login", {
              waitLoginSuc: !0
            }, (function(t, n) {
              if (e.$clientInfo.loggingIn = !1, t) return o(t);
              o()
            })))
          },
          all: function(e, t, n) {
            i.getDriver().query(e, t, n)
          }
        }), s.registerFilter("*", {
          success: function(e, t, n, o, i) {
            i(n, o || {})
          },
          finally: function(t, n, o, i, r) {
            e.log("sdk query 接口回调" + t + ":result: " + JSON.stringify(i)), e.log("sdk query 接口回调" + t + ":err: " + JSON.stringify(o)), e.TOOL.recordRuntimeLog(null == n ? void 0 : n._reqUid, "query_" + t, "end", {
              err: o,
              result: i
            }), o && o.originType && delete o.originType, r(o, i)
          }
        }), r.register("init", {
          before: function(t, o, i) {
            return o || (o = {}), o._reqUid = e.TOOL.uuid(6), e.TOOL.recordRuntimeLog(o._reqUid, t, "start", o), e.log("sdk run 接口调用init"), e.$clientInfo.initialized ? i({
              code: 1001,
              msg: "已初始化"
            }) : (n.setSimulatorConfig(), e.ModoSdk.base_flag && e.ModoSdk.driver_flag ? void i() : (e.warn("init_config_flag: " + e.ModoSdk.base_flag + ", driver_flag: " + e.ModoSdk.driver_flag), e.emitter.on("$init", i)))
          }
        }), s.register("networkType", {
          before: function(t, n, o) {
            if (!i.getDriver()) return e.emitter.on("$queryNetworkType", o);
            o()
          }
        })
      }, n.prototype.getSwitch = function(e) {
        var t = this;
        return function(n) {
          return -1 != t.allowCallList.indexOf(n) || !!t.getDriver() && e(n)
        }
      }, n.setSimulatorConfig = function() {
        e.isSimulator && (e.log("进入模拟器配置"), e.$clientInfo.gameId = e.$simulatorConfig.gameId ? e.$simulatorConfig.gameId + "" : "", e.$clientInfo.channelId = "1", e.$clientInfo.env = e.$simulatorConfig.env || "prod", e.ModoSdk._initConfig({
          host_sdk_api: e.$simulatorConfig.host,
          host_sdk_js: "sdktest.modo.cn",
          host_sdk_report: "reporthktest.modo.cn",
          host_customer_ws: "chattest.modo.cn",
          host_customer_resource: "customsrevicesourcetest.modo.cn",
          host_customer_api: "customservertest.modo.cn",
          host_log_report: "logtest.modo.cn",
          host_dmp_report: "dmp-reporttest.modo.cn"
        }))
      }, n
    }(e.BaseApiClass);
    e.SdkMgr = t, __reflect(t.prototype, "modosdk.SdkMgr"), e.sdkMgr = new t
  }(modosdk || (modosdk = {})),
  function(e) {
    mo.emitter.on(mo.ON_WIN_ERROR, (function(t) {
      e.log("ON_WIN_ERROR 回调", t);
      var n = t.msg,
        o = t.stack,
        i = t.fileName,
        r = t.lineNo,
        a = void 0 === r ? "" : r,
        s = t.colNo,
        u = {
          message: n,
          stack: o,
          fileName: i,
          lineNo: a,
          colNo: void 0 === s ? "" : s,
          error: t.error,
          clientVersion: t.clientVersion
        };
      if (e.$clientErrLog[o]) {
        var d = e.$clientErrLog[o].time,
          l = Number(Date.now().toString()),
          c = Number(e.TOOL.getOption("errThrowInterval", "2000"));
        if (e.$clientErrLog[o].count++, e.$clientErrLog[o].time = l, l - d <= c && e.$clientErrLog[o].count > 3) return void e.log("clientErrLogReport: stack repeat")
      } else e.$clientErrLog[o] = {
        count: 1,
        time: Number(Date.now().toString())
      };
      e.TOOL.clientErrLogReport(u)
    }));
    var t = function(t) {
      function n() {
        var e = this;
        return (e = t.apply(this, arguments) || this).agreement = {
          key: "agreeAppAgreementKey"
        }, e.showAgreementFlag = !1, e.showDisposeFlag = !1, e.payJh = null, e.notForceHasOpenCertifyKey = "not_force_has_open_certify", e
      }
      return __extends(n, t), Object.defineProperty(n.prototype, "adapter", {
        get: function() {
          return this._adapter
        },
        enumerable: !1,
        configurable: !0
      }), n.prototype._createAdapter = function() {
        return new e.BaseAdapter
      }, n.prototype.ctor_b = function() {
        var o = this;
        t.prototype.ctor_b.call(this), this._adapter = this._createAdapter(), this._adapter.sdk = this;
        var i = this._api_run,
          r = this._api_has,
          a = this._api_query,
          s = this._api_isOpened,
          u = this._api_isEnabled;
        e.TOOL.clearALLApi([i, r, a, s, u]);
        var d, l, c, g, p, f, m, O, _, y, v, h, S, T = {},
          I = e.TOOL.getOption("takeOver"),
          L = ["certification", "bindPhone", "bindEmail"];
        r.registerHas("*", {
          default: function(e) {
            return o._adapter.has(e)
          }
        }, !0), r.registerHas("custService", {
          default: function(e) {
            return !0
          }
        }, !0), s.registerHas("*", {
          default: function(e) {
            return o._adapter.isOpened(e)
          }
        }, !0), u.registerHas("*", {
          default: function(e) {
            return -1 != ["oldCertification", "newCertification", "setCache", "getCache", "jumpToAppStore", "phoneVerification", "money"].indexOf(e) || o._adapter.isEnabled(e)
          }
        }, !0), i.register("*", {
          before: function(t, n, o) {
            var i = e.$queryName2runName[t] || t;
            e.log("query realName: " + i), e.log("queryCache 旧缓存" + JSON.stringify(T)), T[i] && delete T[i], e.log("queryCache 新缓存" + JSON.stringify(T)), o()
          },
          default: function(e, t, n) {
            o._adapter.run(e, t, n)
          }
        }, !0), a.register("*", {
          default: function(e, t, n) {
            var i = o,
              r = T[e];
            mo.CHAIN.then((function(t, n) {
              if (!r) return n();
              var o = (new Date).getTime() - 3e5,
                i = "certification" == e && 2 == r.status && o > r.time;
              return delete r.time, i ? void 0 : n({
                msg: "not cache or invalid cache"
              })
            })).end((function(o) {
              if (o) return n(null, r);
              i._adapter.query(e, t, n)
            }))
          }
        }, !0), a.registerFilter("*", {
          success: function(t, n, o, i, r) {
            L.indexOf(t) > 0 && (e.log("queryCache 旧缓存" + JSON.stringify(T)), T[t] = i || {}, "certification" == t && (T[t].time = (new Date).getTime()), e.log("queryCache 新缓存" + JSON.stringify(T))), r(o, i)
          }
        }, !0), i.register("init", {
          before: function(t, n, i) {
            if (o._resetApiHost(), e.$userInfo.USER_PARAMS = {}, e.$clientInfo.deepLinkData = {}, e.$clientInfo.biFilterEvent = [], T = {}, I) return i({
              code: 8
            });
            n.gameVersion && (e.$clientInfo.equipmentInfo.gameVersion = e.$clientInfo.gameVersion = n.gameVersion), n.gameId && (e.$clientInfo.gameId = n.gameId), i()
          },
          default: function(t, n, i) {
            e.$clientInfo.env && (n.mode = e.$clientInfo.env), o._adapter.run("init", n, i)
          }
        }, !0), i.register("resetSession1", {
          default: function(t, o, i) {
            if (!n.temStorage || !n.temStorage.session1) return i(null, {
              status: 0
            });
            var r = n.temStorage.session1;
            delete n.temStorage.session1;
            var a = e.TOOL.getSession1(),
              s = {},
              u = e.sdkMgr.getDriver().getAppInfo(),
              d = u.equipmentInfo || e.$clientInfo.equipmentInfo || {};
            s.oldSession1 = r, s.newSession1 = a, s.session1 = a, s.token = e.TOOL.getOption("token"), ["equipmentArea", "equipmentModel", "equipmentBrand", "os", "osVersion", "cpuType", "ram", "screenHeight", "screenWidth", "netWorkType", "equipmentType"].forEach((function(e) {
              mo.OBJ.getValue(d, e) && (s[e] = mo.OBJ.getValue(d, e))
            })), s.equipmentType || (s.equipmentType = e.TOOL.getEquipmentType()), ["lang", "gameVersion", "appVersion"].forEach((function(t) {
              e.TOOL.getOption(t) && (s[t] = e.TOOL.getOption(t))
            })), ["packageName", "appVersion", "egretNTVersion", "sysLanguage", "networkCountryCode", "simCountryCode", "isp", "storeCountryCode"].forEach((function(e) {
              mo.OBJ.getValue(u, e) && (s[e] = mo.OBJ.getValue(u, e))
            })), s.sysLanguage || (s.sysLanguage = mo.OBJ.getValue(u, "sysLang")), s.lang || (s.lang = mo.OBJ.getValue(u, "userLanguage")), s.timeZone = e.TOOL.getTimeZone(), s.sdkVersion = e.$clientInfo.SDK_VERSION, e.TOOL.newSend("resetSession1", s, (function(e, t) {
              return e || 1 != t.status ? i(null, {
                status: 0
              }) : i(null, {
                status: 1
              })
            }))
          }
        }), i.registerFilter("init", {
          success: function(t, n, i, r, a) {
            r.url && (e.$clientInfo.GAME_URL = r.url), r.userParams && !mo.OBJ.isEmpty(r.userParams) && (e.$clientInfo.biFilterEvent = mo.OBJ.getValue(e.$userInfo.USER_PARAMS, "bi_filter_event", []), e.$userInfo.USER_PARAMS = r.userParams), e.$clientInfo.gameId = e.TOOL.getGameID(), e.$clientInfo.channelId = e.TOOL.getChannelId();
            var s = o;
            o._queryInitParams((function(t) {
              var n = {};
              n.hotUpdate = "1" === e.TOOL.getOption("bundleHotUpdate"), r && r.launchOptions && (n.launchOptions = r.launchOptions), a(t, n), s.run("sendBI", {
                event: "app_start_progress",
                _step: "init",
                _report_time: (new Date).getTime()
              })
            }))
          },
          failure: function(t, n, o, i, r) {
            e.log("初始化失败后,默认开启客服开关");
            var a = {};
            ["custService"].map((function(e) {
              a[e] = 1
            })), e.$userInfo.USER_PARAMS = a, r(o, i)
          },
          finally: function(t, n, o, i, r) {
            var a = e.TOOL.getOption("session0");
            a && (e.$clientInfo.session0 = a), o && 8 == o.code && (o = null), o || (e.$clientInfo.initialized = !0);
            var s = e.TOOL.getOption("env");
            if (s && (e.$clientInfo.env = s), r(o, i), !o && e.TOOL.getOption("canPayNew")) {
              var u = e.TOOL.getApiUrl("canPayNew");
              e.TOOL.newSend(u, {
                equipmentType: e.$clientInfo.equipmentType
              }, (function(t, n) {
                console.log("canPayNew服返:", JSON.stringify(t), JSON.stringify(n)), t || (e.$pay.canPayIds = n.ids)
              }))
            }
            if (n.session0Info) {
              var d = {
                session0: e.$clientInfo.session0 || e.TOOL.uuid(32),
                session0Info: "object" == _typeof2(n.session0Info) ? JSON.stringify(n.session0Info) : n.session0Info
              };
              e.TOOL.newSend("reportSession0", d, (function(t) {
                t || (e.$clientInfo.session0 = d.session0)
              }), "POST", {
                "Content-Type": "application/json"
              }, 2)
            }
          }
        }, !0), d = l = c = {
          before: function(t, n, o) {
            var i = (new Date).getTime(),
              r = (e.$clientInfo.loginTime || i) + 864e5;
            if (e.$clientInfo.loggedIn && r >= i && !n.toSwitch) return o({
              code: 2001,
              msg: "已登录"
            });
            e.$clientInfo.loggedIn = !1, o()
          },
          default: function(e, t, n) {
            o._adapter.run(e, t, n)
          }
        }, i.register("login", d, !0), i.register("tryLogin", l, !0), i.register("loginByModoAccount", c, !0), g = p = f = {
          success: function(t, n, i, r, a) {
            e.log("基类success.result." + t + ": " + JSON.stringify(r)), e.log("基类success.err." + t + ": " + JSON.stringify(i));
            var s = o;
            if ("function" == typeof r.checkRes) {
              var u = r.checkRes(r);
              if (!u) return a();
              if (u && u.canceled) return a(null, u)
            }
            m = null, "function" == typeof r.loginAfterNewFn && (m = r.loginAfterNewFn, delete r.loginAfterNewFn), mo.CHAIN.begin(r).then((function(e, t) {
              if (e.url) return mo.OBJ.getValue(e, "data.content") && (e.content = e.data.content), mo.OBJ.getValue(e, "data.userParams") && (e.userParams = e.data.userParams), mo.OBJ.getValue(e, "data.userPrototype") && (e.userPrototype = e.data.userPrototype), t(e);
              t()
            })).then((function(t, n) {
              e.log("login request obj", JSON.stringify(r)), e.TOOL.newSend("login", r, (function(t, o) {
                if (e.log("login request ret", JSON.stringify(t), JSON.stringify(o)), t || !o.url) return a(t || {
                  code: 13
                });
                var i = {
                  url: o.url,
                  userParams: mo.OBJ.getValue(o, "data.userParams"),
                  content: mo.OBJ.getValue(o, "data.content"),
                  userPrototype: mo.OBJ.getValue(o, "data.userPrototype") || ""
                };
                e.$userInfo.channelLoginInfo = o, n(i)
              }))
            })).end((function(t) {
              e.$clientInfo.GAME_URL = t.url, s._userDispose({
                code: e.$userInfo.channelLoginInfo.code || "",
                disposeTime: e.$userInfo.channelLoginInfo.disposeTime || ""
              });
              var o = {
                token: e.TOOL.getOption("token"),
                open_id: e.TOOL.getOption("open_id")
              };
              if (t.userPrototype) {
                o.reportDataGeted = {};
                var i = e.TOOL.jsonParse(t.userPrototype);
                o.reportDataGeted.reyun = mo.OBJ.getValue(i, "hotCloudData") || {}
              }
              if (e.log("登录返回:clientInfo.deepLinkData: " + JSON.stringify(e.$clientInfo.deepLinkData)), e.$clientInfo.deepLinkData && !mo.OBJ.isEmpty(e.$clientInfo.deepLinkData) && (o.deepLinkData = e.$clientInfo.deepLinkData), r.isNewDevice && (o.isNewDevice = r.isNewDevice), t.content && (o.content = t.content), !o.token || !o.open_id) return a({
                code: 13
              });
              r.inviter && (o.inviter = r.inviter), r.gift && (o.gift = r.gift), r.birthDate && (o.birthDate = r.birthDate), r.deviceId && (o.deviceId = r.deviceId), r.shareExt && (o.shareExt = r.shareExt), r.enterByGroup && (o.enterByGroup = r.enterByGroup), r.deepLink && (o.deepLink = r.deepLink), r.hasOwnProperty("isAnonymous") && (o.isAnonymous = r.isAnonymous);
              var u = e.TOOL.getOption("zoneCode");
              u && (o.zoneCode = u), n.launchOptions && (o.launchOptions = n.launchOptions), r.launchOptions && (o.launchOptions = r.launchOptions);
              var d = n.appVersion || e.TOOL.getOption("appVersion"),
                l = n.packageId || Number(e.TOOL.getOption("packageId"));
              d && (o.appVersion = d), l && (o.packageId = l), e.$clientInfo.loggedIn = !0, e.$userInfo.accountInfo = o, e.$clientInfo.loginTime = (new Date).getTime(), mo.CHAIN.then((function(n, o) {
                t.userParams && !mo.OBJ.isEmpty(t.userParams) ? (e.$userInfo.USER_PARAMS = t.userParams, o()) : s._queryLoginParams(r.token, (function(t) {
                  e.log("queryLoginParams.err: " + JSON.stringify(t)), o()
                }))
              })).end((function(t, n) {
                if (s.run("sendBI", {
                    event: "app_start_progress",
                    uuid: e.TOOL.getOption("uuid"),
                    _step: "login",
                    _report_time: (new Date).getTime()
                  }), !("function" == typeof r.reloadGame && r.reloadGame() || s._restartApp())) {
                  if (s._newEnthrall(), s._queryLimitPay(), s._heartbeat(), e.emitter.emit("onHasReady", null), "function" == typeof r.handlerRes && (o = r.handlerRes(o)), "function" == typeof r.handlerCb) return o = r.handlerCb(o, (function(e) {
                    a(null, e)
                  }));
                  "function" == typeof m && (o = m()), a(null, o)
                }
              }))
            }))
          }
        }, i.registerFilter("login", g, !0), i.registerFilter("tryLogin", p, !0), i.registerFilter("loginByModoAccount", f, !0), i.registerFilter("logout", {
          success: function(t, n, o, i, r) {
            e.$clientInfo.loggedIn = !1, i && i.noClearInitStatus || (e.$clientInfo.initialized = !1), e.$clientInfo.env = "", e.$clientInfo.payMethods = [], r(o, i)
          }
        }, !0), i.register("rechargeMoney", {
          default: function(t, n, i) {
            (n = o._filterPayOpt(n)).rechargeMoney = 1, n.orderno || (n.orderno = o.generateVirtualId()), n.sign || (n.sign = e.TOOL.base64Encode(n.orderno + n.id)), o.run("pay", n, (function(e, t) {
              i(e, t)
            }))
          }
        }), i.register("pay", {
          before: function(t, n, i) {
            return n.$crtOrderRes && delete n.$crtOrderRes, e.TOOL.getOption("close") ? i({
              code: 3001,
              msg: "支付关闭"
            }) : e.$pay.limitPay ? void e.TOOL.newSend("limitPay", n, (function(t, n) {
              if (!t) return i();
              var r = n.msgCode,
                a = n.force,
                s = n.age,
                u = n.fee;
              if (20004 == r) return o.run("certification", {
                force: a,
                verifyScene: "pay"
              }, i);
              if (Number(e.TOOL.getOption("rnEnthrall"))) return o.run("rnPayEnthrall", n, (function(t, n) {
                if (e.log("rnPayEnthrall.err: " + JSON.stringify(t)), e.log("rnPayEnthrall.ret: " + JSON.stringify(n)), !e.$clientInfo.isVer) {
                  if (-1 == n.status && !a) return i();
                  1 == n.status && (e.$clientInfo.enthrallCode = 0, o._newEnthrall(), o._queryLimitPay())
                }
                i({
                  code: 3002,
                  msg: "支付限制"
                })
              }));
              var d = {
                hideClose: a || !1,
                onClose: function() {
                  if (a) return i({
                    code: 3002,
                    msg: "支付限制"
                  });
                  i()
                },
                onOk: function(t) {
                  t(), i({
                    code: 3002,
                    msg: "支付限制"
                  }), !e.$clientInfo.isVer && o.run("certification", {
                    onceMore: 1,
                    force: !1,
                    verifyScene: "pay"
                  }, (function() {}))
                }
              };
              d.age = s, d.isLimit = Number(20002 == r), d.isVer = e.$clientInfo.isVer, 20001 != r && (d.fee = u), e.uiMgr.openUI("certification_antiHealthRecharge", d)
            })) : i()
          },
          default: function(t, i, r) {
            e.log("基类pay接口: " + JSON.stringify(i)), i = o._filterPayOpt(i);
            var a = n._driver.getClPayOpt;
            if ("function" == typeof a) {
              var s = a.call(n._driver);
              for (var u in s) i[u] = s[u]
            }
            if (!i.rechargeMoney && mo.OBJ.getValue(i, "ext") && "string" == typeof mo.OBJ.getValue(i, "ext")) {
              var d = e.TOOL.jsonParse(mo.OBJ.getValue(i, "ext", ""));
              if (d || (d = {}), mo.OBJ.getValue(d, "ext.useMoney")) return i.useMoney = 1, o.payJh = e.uiMgr.openUI("jh", {}), void e.TOOL.newSend("showpaypage", i, (function(e, t) {
                return o.payJh && o.payJh.close && o.payJh.close(), e || 1 != t.status ? r({
                  code: 3009
                }) : r(null)
              }))
            }
            mo.CHAIN.then((function(t, n) {
              e.log("moneySwitch:" + e.TOOL.getOption("money")), e.log("moneyDlg:" + e.uiMgr.isUIRegistered("payByMoneyDlg")), !i.rechargeMoney && e.TOOL.getOption("money") && e.uiMgr.isUIRegistered("payByMoneyDlg") ? e.TOOL.newSend("queryMoney", {
                subject_id: i.id
              }, (function(t, r) {
                if (e.log("qmServerErr:" + JSON.stringify(t)), e.log("qmServerRes:" + JSON.stringify(r)), t || !r || !r.data || !r.data.money || r.data.money <= 0) return n();
                if ("subs" == mo.OBJ.getValue(r, "data.rcgType")) return n();
                if (!mo.OBJ.getValue(r, "data.enough") && !mo.OBJ.getValue(r, "data.notEnoughMoneySwitch")) return n();
                var a = {
                  payOpt: i,
                  money: r.data.money,
                  moneyRequired: mo.OBJ.getValue(r, "data.needMoney", 0),
                  confirm: function() {
                    i.useMoney = 1, o.payJh = e.uiMgr.openUI("jh", {}), e.log("request money showpaypage obj", JSON.stringify(i)), e.TOOL.newSend("showpaypage", i, (function(t, i) {
                      if (e.log("request money showpaypage ret", JSON.stringify(t), JSON.stringify(i)), o.payJh && o.payJh.close && o.payJh.close(), t || 1 != i.status) return n({
                        code: 3009
                      });
                      n({
                        moneyPay: !0
                      }), s.close()
                    }))
                  },
                  rechargeMoney: function() {
                    n({
                      moneyPay: !0
                    });
                    var t = {
                      url: mo.OBJ.getValue(r, "data.webview.url"),
                      id: e.TOOL.uuid(16),
                      browser: mo.OBJ.getValue(r, "data.webview.external", "default"),
                      hideCloseBtn: mo.OBJ.getValue(r, "data.webview.hideCloseBtn", !0)
                    };
                    o.payJh = e.uiMgr.openUI("jh", {}), e.TOOL.requestNativeAbility("basic", "default", "openWebview", t, (function(e, t) {
                      o.payJh && o.payJh.close && o.payJh.close(), s.close()
                    }))
                  },
                  payDirectly: function() {
                    s.close(), o.payJh = e.uiMgr.openUI("jh", {}), n()
                  },
                  cancel: function() {
                    s.close(), n({
                      code: 3009,
                      originCode: "-1",
                      msg: "充值取消"
                    })
                  }
                };
                i.onPayDlgShown && i.onPayDlgShown();
                var s = e.uiMgr.openUI("payByMoneyDlg", a)
              })) : n()
            })).then((function(t, n) {
              if (e.TOOL.getOption("canPayNew") && !i.rechargeMoney && -1 === e.$pay.canPayIds.indexOf(i.id)) return e.$doSdkEvent("can_not_pay"), n({
                code: 903017,
                msg: "宝钞不足"
              });
              var r = o._adapter._enterThirdPay;
              "function" == typeof r ? r.call(o._adapter, i, (function(e, t) {
                t && t.thirdPay && !e && ((e = {}).thirdPay = !0), n(e, t)
              })) : n()
            })).then((function(t, n) {
              e.log("request showpaypage obj", JSON.stringify(i)), e.TOOL.newSend("showpaypage", i, (function(t, r) {
                if (e.log("driver request showpaypage ret", JSON.stringify(t), JSON.stringify(r)), t || !r.url) return n(t || {
                  code: 3003
                }, {});
                i.$crtOrderRes = r.url;
                var a = e.TOOL.jsonParse(i.$crtOrderRes);
                if (a && a.subsPaid) return n({
                  code: 903018,
                  msg: "已购买当前订阅项"
                });
                o._adapter.run("pay", i, n)
              }))
            })).end((function(e, t) {
              e && e.thirdPay && (e = null), e && e.moneyPay && (e = null), o.payJh && o.payJh.close && o.payJh.close(), r(e, t)
            }))
          }
        }, !0), i.registerFilter("pay", {
          failure: function(t, n, o, i, r) {
            if (r(o, i), n.$crtOrderRes) {
              var a = "object" == _typeof2(n.$crtOrderRes) ? n.$crtOrderRes : JSON.parse(n.$crtOrderRes),
                s = a.cp_order_id || a.order_no;
              if (s) {
                var u = {
                  orderNo: s,
                  _error_code: o.originCode || "",
                  _error_message: o.msg || "",
                  fail_reason: o.msg || "",
                  _error_nt_origin_code: o.ntOriginCode || ""
                };
                e.TOOL.newSend("clientPayCall", u, (function() {}))
              }
            }
          }
        }, !0), i.register("playVideo", {
          before: function(e, t, n) {
            t.tag && o.run("sendBI", {
              event: "video_click",
              tag_id: t.tag
            }), t.status = !1, o.playVideoReport(t), n()
          }
        }), i.registerFilter("playVideo", {
          success: function(e, t, n, i, r) {
            t.status = !0, o.playVideoReport(t), o.videoPullUp(t), o.videoSuccess(t), r(n, i)
          },
          failure: function(e, t, n, i, r) {
            14 == n.code || 9007 == n.code ? o.videoPullUp(t) : o.videoPullUp(t, !1), o.videoSuccess(t, !1), r(n, i)
          }
        }, !0), i.register("setRoleLevel", {
          before: function(t, n, o) {
            e.log("setRoleLevel", n), e.$userInfo.roleLevel = n.level, o()
          }
        }), i.register("setRoleVip", {
          before: function(t, n, o) {
            e.log("setRoleVip", n), e.$userInfo.vip = n.vip, o()
          }
        }), i.register("accountCreate", {
          before: function(t, n, i) {
            e.$userInfo.accountId = n.accountid || e.$userInfo.accountId, i(), e.log("accountCreate触发sendBi"), o.run("sendBI", Object.assign(Object.assign({}, n), {
              event: "accountCreate",
              notSendSever: !0
            }))
          }
        }, !0), i.registerFilter("accountCreate", {
          success: function(e, t, n, o, i) {
            i(n, o)
          }
        }, !0), i.register("accountLogin", {
          before: function(t, n, i) {
            return I ? i({
              code: 8
            }) : (e.$userInfo.accountId = n.accountid || e.$userInfo.accountId, e.log("accountLogin触发sendBi"), o.run("sendBI", Object.assign(Object.assign({}, n), {
              event: "accountLogin",
              notSendSever: !0
            })), mo.SYS.isMiniGame ? void e.TOOL.newSend("getUserExtInfo", {}, (function(e, t) {
              var o = mo.OBJ.getValue(t, "data.tag");
              o && (n.register_tag = o), i()
            })) : i())
          }
        }, !0), i.registerFilter("accountLogin", {
          success: function(e, t, n, i, r) {
            o.refreshCustServiceRed(), r(n, i)
          }
        }, !0), i.register("roleCreate", {
          before: function(e, t, n) {
            o._setAccountParam(t, n), o.run("sendBI", Object.assign(Object.assign({}, t), {
              event: "roleCreate",
              notSendSever: !0
            }))
          }
        }, !0), i.registerFilter("roleCreate", {
          success: function(e, t, n, o, i) {
            i(n, o)
          }
        }, !0), i.register("roleLogin", {
          before: function(e, t, n) {
            if (I) return n({
              code: 8
            });
            o._setAccountParam(t, n), o.run("sendBI", Object.assign(Object.assign({}, t), {
              event: "roleLogin",
              notSendSever: !0
            }))
          }
        }, !0), i.registerFilter("roleLogin", {
          success: function(e, t, n, i, r) {
            o.refreshCustServiceRed(), r(n, i)
          }
        }, !0), a.register("appAgreement", {
          mini_game: function(e, t, n) {
            o._queryAppAgreement(t, n)
          },
          browser: function(e, t, n) {
            o._queryAppAgreement(t, n)
          }
        }, !0), a.register("subscribePay", {
          all: function(t, n, o) {
            e.log("QUERY.subscribePay:", JSON.stringify(n)), e.TOOL.newSend("querySubscribePay", {
              rechargeId: n.rechargeId
            }, (function(e, t) {
              if (e) return o({
                code: 1
              });
              o(null, {
                status: mo.OBJ.getValue(t, "data.status", 0)
              })
            }))
          }
        }, !0), i.register("showAppAgreement", {
          before: function(t, n, i) {
            if (o.showAgreementFlag) return i({
              code: 4001,
              msg: "用户协议已展示"
            });
            if (o.showAgreementFlag = !0, e.uiMgr.isUIRegistered("privacyAgreementDlg") && !mo.SYS.isNative) {
              var r = o.agreement.data;
              if (!r) return i({
                code: 4002,
                msg: "隐私协议内容未查询到"
              });
              if (!(r.leadingWords && r.agreementUrl && r.leadingWords.agreeTitle && r.leadingWords.headerTitle)) return i({
                code: 3
              })
            }
            i()
          },
          mini_game: function(e, t, n) {
            o._showAppAgreement(t, n)
          },
          browser: function(e, t, n) {
            o._showAppAgreement(t, n)
          }
        }, !0), i.register("showSubscribePayAgreement", {
          before: function(t, n, o) {
            if (!e.uiMgr.isUIRegistered("confirmDlg")) return o({
              code: 904202,
              msg: "弹窗未注册"
            });
            o()
          },
          default: function(t, n, i) {
            e.TOOL.newSend("queryAppAgreement", {
              agreementType: "subscribePay"
            }, (function(t, n) {
              if (1 != n.status || !mo.OBJ.getValue(n, "agreementJson.autoSubscription")) return i({
                code: 904201,
                msg: "协议内容未查询到"
              });
              var r = o._formatAgreementContent(mo.OBJ.getValue(n, "agreementJson.autoSubscription")),
                a = {
                  notice: {
                    title: n.title || "",
                    baseStyle: {},
                    contents: r
                  },
                  type: "subscribePay",
                  confirm: function() {
                    e.log("disposeAccountConfirmSuccess"), s.close(), i(null)
                  },
                  cancel: function() {
                    e.log("disposeAccountConfirmCancel"), s.close(), i({
                      code: 14
                    })
                  }
                },
                s = e.uiMgr.openUI("confirmDlg", a)
            }))
          }
        }, !0), i.register("agreeAppAgreement", {
          mini_game: function(e, t, n) {
            o._agreeAppAgreement(t, n)
          },
          browser: function(e, t, n) {
            o._agreeAppAgreement(t, n)
          }
        }), i.registerFilter("showAppAgreement", {
          success: function(e, t, n, i, r) {
            o.showAgreementFlag = !1, r(n, i)
          }
        }, !0), i.register("refreshCustServiceRed", {
          before: function(e, t, n) {
            n()
          }
        }, !0), i.register("apkUrl", {
          before: function(t, n, o) {
            if (!e.TOOL.getOption("apk_url") || !e.TOOL.getOption("is_apk") || !e.TOOL.getOption("is_need_apk")) return o({
              code: 6001
            });
            o()
          }
        }, !0), O = _ = y = {
          before: function(t, n, i) {
            n.tag && o.run("sendBI", {
              event: "share_click",
              tag_id: n.tag
            }), n.show = !mo.OBJ.isEmpty(n), n.token = e.TOOL.getOption("token"), i()
          }
        }, v = h = S = {
          success: function(e, t, n, i, r) {
            t.tag && o.run("sendBI", {
              event: "share_success",
              tag_id: t.tag
            }), r(n, i)
          }
        }, i.register("share", O, !0), i.register("triggerSharing", _, !0), i.register("invite", y, !0), i.registerFilter("share", v, !0), i.registerFilter("triggerSharing", h, !0), i.registerFilter("invite", S, !0), i.register("setCustServiceRed", {
          before: function(e, t, n) {
            n()
          }
        }, !0), i.register("tagCustEvent", {
          before: function(t, n, i) {
            if (o) return i();
            e.emitter.on("$tagCustEvent", i)
          }
        }, !0), i.register("bindEmail", {
          default: function(t, n, i) {
            if (Number(e.TOOL.getOption("rnBindEmail"))) return o._adapter.run("rnBindEmail", n, i);
            o._adapter.run(t, n, i)
          }
        }, !0), i.register("packageUrlDownload", {
          before: function(t, n, o) {
            if (!e.uiMgr.isUIRegistered("game_downloadDlg")) return o({
              code: 9
            });
            o()
          }
        }, !0), i.register("setClipboardData", {
          default: function(e, t, n) {
            mo.SYS.api.run("setClipboard", t, n)
          },
          mini_game: function(e, t, n) {
            o._adapter.run("setClipboardData", t, n)
          },
          browser: function(e, t, n) {
            var o = document.createElement("input");
            document.body.appendChild(o), o.value = t.data, o.select(), document.execCommand("Copy"), o.className = "copyDocument", o.style.display = "none", n(null, {})
          }
        }, !0), i.register("tagEvent", {
          before: function(e, t, n) {
            n()
          }
        }, !0), i.register("openCustService", {
          before: function(t, n, i) {
            var r = e.TOOL.getOption("open_id"),
              a = String(e.TOOL.getOption("moUserId")),
              s = String(e.TOOL.getGameID()),
              u = o.getAppInfo(),
              d = u.equipmentInfo || "";
            if (n.customerObj = {
                domainName: {
                  cdn: e.$URL_HOST.CUSTOMER_RESOURCE,
                  ws: e.$URL_HOST.CUSTOMER_WS,
                  api: e.$URL_HOST.CUSTOMER_API
                },
                environment: e.TOOL.getOption("modoCusEnv") || "prod",
                gameUser: {
                  id: "",
                  gameAppId: "",
                  gameId: s,
                  sdkOpenId: r,
                  isVip: n.isVip || e.$userInfo.vip > 0,
                  userType: e.$clientInfo.loggedIn
                },
                gameUserRole: {
                  id: "",
                  gameId: s,
                  roleId: String(e.$userInfo.roleId),
                  roleDid: String(e.$userInfo.roleDid),
                  roleName: e.$userInfo.roleName,
                  serverId: String(e.$userInfo.serverId),
                  serverIndex: String(e.$userInfo.serverIndex),
                  serverName: e.$userInfo.serverName,
                  vipLevel: String(e.$userInfo.vip),
                  roleCuid: e.$userInfo.roleCuid || ""
                },
                isH5: 0,
                extra: {
                  packageId: e.TOOL.getOption("packageId", ""),
                  deviceId: d.deviceId || "",
                  platform: d.os || "",
                  deviceName: d.equipmentBrand || "",
                  memoryState: d.ram || "",
                  networkType: d.netWorkType || "",
                  packageVersion: u.appVersion || "",
                  phoneSystemLang: u.sysLang || "",
                  phoneSystemVersion: d.osVersion || "",
                  moUserId: a || "",
                  roleDid: String(e.$userInfo.roleDid) || "",
                  roleCuid: String(e.$userInfo.roleCuid) || "",
                  channel: e.TOOL.getChannelId() || ""
                }
              }, !e.$clientInfo.loggedIn) return i();
            var l = {
              isComplaint: "complaint" == n.enterType
            };
            e.TOOL.newSend("clientToInfo", l, (function(e, t) {
              if (e || !t.cl_name || !t.cl_id || !t.game_name) return i(e || {
                code: 2
              });
              n.customerObj.gameUser.channelName = t.cl_name, n.customerObj.gameUser.channelId = t.cl_id, n.customerObj.gameUser.language = t.language || "zh_cn", n.customerObj.gameUser.packageName = t.packageName || "", n.customerObj.gameUser.sdkUserId = t.sdkUserId || "", n.customerObj.gameUserRole.gameName = t.game_name, t.cusAppId && (n.customerObj.appId = t.cusAppId), t.cusPath && (n.customerObj.path = t.cusPath), t.cusEnvVer && (n.customerObj.envVersion = t.cusEnvVer), t.clCode && (n.customerObj.extra.clCode = t.clCode), n.customerObj.extra.openingType = t.openingType || 0;
              var o = t.complaint,
                r = n.customerObj.gameUserRole,
                a = n.customerObj.extra;
              o && (r.roleId || (r.roleId = o.roleId || ""), r.serverIndex || (r.serverIndex = o.serverIndex || ""), a.isComplaint = !!o.complaint, a.minorRefund = o.minorRefund || !1, n.customerObj.gameUserRole = r, n.customerObj.extra = a), i()
            }))
          },
          browser: function(e, t, i) {
            if (!n.loadCusJs) return i({
              code: 5003
            });
            o.browserOpeCusSer(t.customerObj, i)
          },
          native: function(t, n, i) {
            if (e.TOOL.getOption("customer")) return o._adapter.run("openCustService", n, i);
            o.nativeOpeCusSer(n.customerObj, i)
          },
          mini_game: function(t, n, i) {
            if (e.TOOL.getOption("customer")) return o._adapter.run("openCustService", n, i);
            o.miniGameOpeCusSer(n.customerObj, i)
          }
        }, !0);
        var A = [];
        for (var b in i.register("setLanguage", {
            before: function(e, t, n) {
              if (t.language && -1 == A.indexOf(t.language)) return n({
                code: 2
              });
              n()
            }
          }, !0), i.registerFilter("setLanguage", {
            success: function(t, n, o, i, r) {
              e.$userInfo.USER_PARAMS.lang = n.language, r(o, i)
            }
          }), a.registerFilter("languages", {
            success: function(t, n, o, i, r) {
              A = i.data || i.list, i.language = e.TOOL.getOption("lang"), r(o, i)
            }
          }), i.register("certification", {
            default: function(t, n, o) {
              return Number(e.TOOL.getOption("rnEnthrall")) ? e.run("rnCertification", n, o) : e.TOOL.getOption("newCertification") ? e.run("newCertification", n, o) : void e.run("oldCertification", n, o)
            }
          }, !0), i.registerFilter("certification", {
            success: function(t, n, i, r, a) {
              0 != r.status && (e.$clientInfo.enthrallCode = 0, o._newEnthrall(), o._queryLimitPay()), a(i, r)
            },
            finally: function(e, t, n, o, i) {
              if ("wait" == t.status) return i(null, {
                status: 2
              });
              i(n, o)
            }
          }, !0), i.register("oldCertification", {
            before: function(t, n, o) {
              if (!e.uiMgr.isUIRegistered("game_certificationDlg")) return o({
                code: 9
              });
              e.uiMgr.openUI("game_certificationDlg", {
                onOk: function(t, n) {
                  var i = {
                    identity_card_id: n.identity_card_id,
                    name: n.name
                  };
                  e.TOOL.newSend("certification", i, (function(t, n) {
                    return t ? e.TOOL.msgTip(n.msg || "实名认证失败", "提示", null) : (o(), 2 == n.status ? e.TOOL.msgTip("实名认证中", "提示", null) : void e.TOOL.msgTip("实名认证成功", "提示", null))
                  }))
                },
                onCancel: function() {
                  o({
                    code: 8001
                  })
                }
              })
            }
          }, !0), i.register("newCertification", {
            before: function(t, n, o) {
              n.$ui = e.uiMgr.openUI("certification_antiAuth", {
                hideClose: n.force || !1,
                onSubmit: function(t, i, r) {
                  var a = {
                    identity_card_id: i,
                    name: t,
                    onceMore: n.onceMore || 0
                  };
                  delete n.onceMore, e.TOOL.newSend("certification", a, (function(t, i) {
                    if (t) return i.msg && e.uiMgr.openUI("messageTip", {
                      msg: i.msg
                    }), r(t.msg || t.code || "错误");
                    n.$res = i, o()
                  }))
                },
                onClose: function() {
                  if ("pay" == n.verifyScene && !n.force) return o({
                    msg: "支付场景，关闭弹窗"
                  });
                  o({
                    code: 8001
                  })
                }
              })
            },
            default: function(t, n, i) {
              n.$ui && (n.$ui.close(), delete n.$ui);
              var r = {},
                a = n.$res && "fail" != n.$res.status && "pay" == n.verifyScene;
              r.onClose = function() {
                if (a) return i({
                  msg: "支付场景触发实名后，关闭弹窗"
                });
                i()
              }, r.status = 2 === n.$res.status ? -1 : Number(!n.$res.juvenile), r.status || (r.onOk = function(e) {
                a = !0, e(), o.run("certification", {
                  onceMore: 1,
                  force: n.force,
                  verifyScene: n.verifyScene || "game"
                }, (function() {}))
              }), e.uiMgr.openUI("certification_antiAuthRes", r), mo.clearTimeout(o.certificationTimeOut)
            }
          }, !0), i.register("setCache", {
            default: function(e, t, n) {
              "object" == _typeof2(t.value) && (t.value = JSON.stringify(t.value)), mo.SYS.asyncLocalStorage.setItem(t.key, t.value, n)
            }
          }, !0), i.register("getCache", {
            default: function(e, t, n) {
              mo.SYS.asyncLocalStorage.getItem(t.key, n)
            }
          }, !0), i.register("bindPhone", {
            default: function(t, n, i) {
              e.log("进入 default bindPhone:", n), o._adapter.run(t, n, (function(e, n) {
                !e && T[t] && delete T[t], i(e, n)
              }))
            }
          }, !0), i.register("sendBI", {
            before: function(t, n, o) {
              if (!mo.OBJ.getValue(n, "event", "")) return o({
                code: 2,
                msg: "上报事件名不能为空"
              });
              n._session1 = e.TOOL.getSession1(), n._session0 = e.TOOL.getSession0(), n._openid = e.TOOL.getOption("open_id") || "unknown", n._account_id = e.$userInfo.accountId || "unknown", n._role_id = e.$userInfo.roleId || "unknown", n._role_did = e.$userInfo.roleDid || "unknown", n._role_cuid = e.$userInfo.roleCuid || "unknown", n._role_job_id = e.$userInfo.roleJobId || "unknown", n._role_name = e.$userInfo.roleName || "unknown", n._server_id = e.$userInfo.serverId || "unknown", n._server_index = e.$userInfo.serverIndex || "unknown", e.$userInfo.roleLevel && (n._role_lvl = e.$userInfo.roleLevel);
              var i = e.TOOL.getOption("biReportAppId");
              e.log("biReportAppId: " + i + "; 请求参数：" + JSON.stringify(n));
              var r = e.$clientInfo.biFilterEvent || [];
              return !mo.OBJ.isEmpty(r) && r.indexOf(n.event) >= 0 ? (e.log("biFilterEvent: " + n.event + "被过滤"), o()) : n.notSendSever ? (e.log("标注接口触发: " + n.event + "被过滤"), o()) : (i && e.TOOL.newSend("clientSendBI", n, (function(t, n) {
                e.log("clientSendBI请求返回error: " + JSON.stringify(t)), e.log("clientSendBI请求返回result: " + JSON.stringify(n))
              })), void o())
            }
          }, !0), i.register("subscribeMsg", {
            before: function(e, t, n) {
              n(t.tmpIds && t.tmpIds instanceof Array ? null : {
                code: 2
              })
            }
          }), e.AUTH_BTN) e.$clientInfo.authButtons[e.AUTH_BTN[b]] = {};
        i.register("showAuthBtn", {
          before: function(t, n, o) {
            o(e.$clientInfo.authButtons.hasOwnProperty(n.type) ? null : {
              code: 2
            })
          }
        }), i.register("disposeAccount", {
          before: function(t, n, i) {
            return e.log("disposeAccount start:", o.showDisposeFlag, JSON.stringify(n)), o.showDisposeFlag ? i({
              code: 4101,
              msg: "注销弹窗已展示"
            }) : (o.showDisposeFlag = !0, !mo.SYS.isBrowser && !mo.SYS.isMiniGame || e.uiMgr.isUIRegistered("confirmDlg") ? void i() : i({
              code: 4103,
              msg: "注销弹窗未注册"
            }))
          },
          browser: function(e, t, n) {
            o._disposeAccount(t, n)
          },
          mini_game: function(e, t, n) {
            o._disposeAccount(t, n)
          }
        }), i.registerFilter("disposeAccount", {
          finally: function(e, t, n, i, r) {
            o.showDisposeFlag = !1, r(n, i)
          }
        }, !0), i.register("reportAd", {
          before: function(t, n, o) {
            var i = n;
            i.openId = e.TOOL.getOption("open_id"), i.informerRoleName = e.$userInfo.roleName, i.informerRoleId = e.$userInfo.roleId, i.informerRoleDid = e.$userInfo.roleDid, i.informerRoleCuid = e.$userInfo.roleCuid, i.informerServerName = e.$userInfo.serverName, i.informerServerId = e.$userInfo.serverId, "object" == _typeof2(i.msgTime) && (i.msgTime = i.msgTime.getTime().toString()), e.TOOL.newSend("reportAd", i, (function(e, t) {
              if (e || 0 == t.status) return o({
                code: 3,
                msg: "举报失败"
              });
              o(null, {})
            }))
          },
          default: function(e, t, n) {
            n(null, {})
          }
        }), i.registerFilter("unBindPhone", {
          success: function(t, n, o, i, r) {
            e.log("unBindPhoneSuccess"), e.$userInfo.bindPhoneInfo = null, T.bindPhone && delete T.bindPhone, r(o, i)
          }
        }, !0), i.registerFilter("showNotifyAuth", {
          finally: function(t, n, i, r, a) {
            e.log("showNotifyAuth finally");
            var s = !(i || r && -1 == r.status);
            o.run("sendBI", {
              event: "notify_auth_click",
              is_agree: s
            }, (function(e, t) {})), a(i, r)
          }
        }, !0), i.register("phoneVerification", {
          default: function(t, n, o) {
            e.log("enter:run:phoneVerification:", JSON.stringify(n));
            var i = {
                get: function(t) {
                  var o = e.TOOL.getApiUrl("sendPhoneMessage"),
                    i = {
                      requestId: null,
                      mdSmsType: n.mdSmsType || "default",
                      phoneState: t.phoneState,
                      phoneNumber: t.phoneNumber
                    };
                  e.TOOL.newSend(o, i, (function(n, r) {
                    if (e.log("pvgServerErr:", JSON.stringify(n)), e.log("pvgServerRes:", JSON.stringify(r)), n) t.cb({
                      code: r.code || 11001
                    });
                    else if (r.code && -1 == r.code) var a = {
                        get: function(t) {
                          var n = e.TOOL.getApiUrl("getCaptcha"),
                            o = {};
                          o.requestId = mo.OBJ.getValue(r.data, "requestId"), t.type && (o.captchaType = t.type), e.TOOL.newSend(n, o, (function(n, o) {
                            e.log("ivgServerErr:", JSON.stringify(n)), e.log("ivgServerRes:", JSON.stringify(o)), n ? t.cb({
                              code: o.code || 11003
                            }) : t.cb(null, o.data)
                          }), "POST", {
                            "Content-Type": "application/json"
                          }, 0)
                        },
                        check: function(n) {
                          var r = e.TOOL.getApiUrl("checkCaptcha"),
                            a = {
                              requestId: n.requestId,
                              code: n.code
                            };
                          e.TOOL.newSend(r, a, (function(r, a) {
                            e.log("ivcServerErr:", JSON.stringify(r)), e.log("ivcServerRes:", JSON.stringify(a)), r ? n.cb({
                              code: a.code || 11004
                            }) : (i.requestId = n.requestId, e.TOOL.newSend(o, i, (function(o, i) {
                              e.log("pvgServerErr-2:", JSON.stringify(o)), e.log("pvgServerRes-2:", JSON.stringify(i)), o ? (n.cb({
                                code: i.code || 11001
                              }), t.cb({
                                code: i.code || 11001
                              })) : (n.cb(null, {}), t.cb(null, {}))
                            })))
                          }), "POST", {
                            "Content-Type": "application/json"
                          }, 0)
                        },
                        cancel: function() {
                          s.close()
                        }
                      },
                      s = e.uiMgr.openUI("verificationDlg", a);
                    else t.cb(null, {})
                  }), "POST", {
                    "Content-Type": "application/json"
                  }, 0)
                },
                check: function(t) {
                  var o = e.TOOL.getApiUrl("checkPhoneMessage"),
                    i = {
                      mdSmsType: n.mdSmsType || "default",
                      phoneState: t.phoneState,
                      phoneNumber: t.phoneNumber,
                      message: t.code
                    };
                  e.TOOL.newSend(o, i, (function(n, o) {
                    e.log("pvcServerErr:", JSON.stringify(n)), e.log("pvcServerRes:", JSON.stringify(o)), n ? t.cb({
                      code: o.code || 11002
                    }) : t.cb(null, {})
                  }), "POST", {
                    "Content-Type": "application/json"
                  }, 0)
                },
                cancel: function() {
                  r.close()
                }
              },
              r = e.uiMgr.openUI("phoneVerificationDlg", i);
            o(null)
          }
        })
      }, n.prototype._disposeAccount = function(t, n) {
        var o = this;
        mo.CHAIN.begin(t).then((function(t, n) {
          e.TOOL.newSend("queryDisposeAccountAgreement", {}, (function(t, o) {
            if ("success" != o.status) return n({
              code: 4102,
              msg: "注销协议内容未查询到"
            });
            var i = [];
            i.push({
              text: o.dispose_explain,
              style: {},
              section: !0
            });
            var r = {
                notice: {
                  title: "账号注销",
                  baseStyle: {},
                  contents: i
                },
                type: "disposeAccount_confirm",
                confirm: function() {
                  e.log("disposeAccountConfirmSuccess"), a.close(), n(null, o)
                },
                cancel: function() {
                  e.log("disposeAccountConfirmCancel"), a.close(), n({
                    code: 14
                  })
                }
              },
              a = e.uiMgr.openUI("confirmDlg", r)
          }))
        })).then((function(t, n) {
          var i = JSON.parse(t.disposeAgreementJson);
          if (i) var r = {
              notice: {
                title: "游戏账号注销协议",
                baseStyle: {},
                contents: o._formatAgreementContent(i.disposeAgreement)
              },
              type: "disposeAccount",
              confirm: function() {
                e.log("disposeAccountSuccess"), a.close(), n(null, t)
              },
              cancel: function() {
                e.log("disposeAccountCancel"), a.close(), n({
                  code: 14
                })
              }
            },
            a = e.uiMgr.openUI("confirmDlg", r);
          else n({
            code: 4102,
            msg: "注销协议内容异常"
          })
        })).then((function(t, n) {
          var o = [];
          o.push({
            text: t.dispose_suc_explain,
            style: {},
            section: !0
          });
          var i = {
              notice: {
                title: "账号注销",
                baseStyle: {},
                contents: o
              },
              type: "disposeAccount_completed",
              confirm: function() {
                e.log("disposeAccountCompletedSuccess"), r.close(), n(null, {})
              }
            },
            r = e.uiMgr.openUI("confirmDlg", i)
        })).end((function(e, t) {
          n(e, t)
        }))
      }, n.prototype._userDispose = function(e) {
        mo.SYS.isNative ? this._nativeUserDispose(e) : (mo.SYS.isBrowser || mo.SYS.isMiniGame) && this._miniGameDispose(e)
      }, n.prototype._miniGameDispose = function(t) {
        if (1e3 == t.code || 1001 == t.code)
          if (e.uiMgr.isUIRegistered("confirmDlg")) {
            var n = {
                text: "",
                style: {},
                section: !0
              },
              o = {
                title: "温馨提示",
                baseStyle: {},
                contents: []
              };
            if (1e3 == t.code && t.disposeTime) {
              n.text = "该账号仍在注册保护期内，继续登录即代表您同意取消注销，恢复账号使用。保护期倒计时：" + t.disposeTime, o.contents.push(n);
              var i = {
                  notice: o,
                  type: "disposingAccount",
                  confirm: function() {
                    e.log("disposingAccountSuccess"), r.close(), e.TOOL.newSend("updateDisposeAccount", {}, (function(e, t) {}))
                  },
                  cancel: function() {
                    e.log("disposingAccountCancel"), r.close(), e.sdkMgr.run("exitApp", {}, (function(e, t) {}))
                  }
                },
                r = e.uiMgr.openUI("confirmDlg", i)
            } else if (1001 == t.code) {
              n.text = "该账号已注销，请联系官方客服", o.contents.push(n);
              var a = {
                  notice: o,
                  type: "disposingAccount",
                  confirm: function() {
                    e.log("disposedAccountSuccess"), s.close()
                  }
                },
                s = e.uiMgr.openUI("confirmDlg", a)
            }
          } else e.log("注销弹窗未注册")
      }, n.prototype._nativeUserDispose = function(t) {
        1e3 == t.code && t.disposeTime ? e.TOOL.nativeRequest("cancellation", {
          isDispose: 1,
          disposeTime: t.disposeTime
        }, (function(t, n) {
          1 == n.status && (e.log("------cancellation原生回调status=1"), e.TOOL.newSend("updateDisposeAccount", {}, (function(e, t) {})))
        })) : 1001 == t.code && e.TOOL.nativeRequest("cancellation", {
          isDispose: 0
        }, (function(e, t) {}))
      }, n.prototype._isAgree = function(t, n, o) {
        e.log("query app agreement", o);
        var i = {
            status: -1
          },
          r = window.localStorage.getItem(e.$defaultCacheKey.agreeAppAgreementKey);
        e.log("agreementCache value", Number(r)), i.title = t.leadingWords.gameTitle, Number(r) && (i.status = 1);
        var a = e.TOOL.getOption("agreementSelected");
        e.log("agreementSelectedFlag!=null:", "" !== a), "" !== a && (Number(a) >= 10 ? null == r && (a = String(Number(a) - 10), i.status = "1" == a ? 1 : -1, e.log("enter select control"), i.status = a, window.localStorage.setItem(e.$defaultCacheKey.agreeAppAgreementKey, a)) : (e.log("enter select control"), i.status = "1" == a ? 1 : -1, window.localStorage.setItem(e.$defaultCacheKey.agreeAppAgreementKey, a))), e.log("query_appAgreement 返回游戏", i), n(null, i)
      }, n.prototype._formatAgreement = function() {
        var t = this,
          n = this.agreement.data;
        if (!(n && n.leadingWords && n.agreementUrl && n.leadingWords.agreeTitle && n.leadingWords.headerTitle)) return null;
        var o = n.leadingWords.agreeTitle,
          i = o.text.split("|"),
          r = [{
            text: i[0]
          }, {
            text: o.protocol,
            style: {
              color: "#85c42f"
            }
          }, {
            text: i[1]
          }, {
            text: o.privacy,
            style: {
              color: "#85c42f"
            }
          }],
          a = {},
          s = {};
        e.TOOL.newSend(n.agreementUrl, {}, (function(o, i) {
          if (!o) {
            i.protocol && (s = t._formatAgreementContent(i.protocol)), i.privacy && (a = t._formatAgreementContent(i.privacy));
            var u = {
                title: n.leadingWords.headerTitle.privacy,
                baseStyle: {},
                contents: a
              },
              d = {
                title: n.leadingWords.headerTitle.protocol,
                baseStyle: {},
                contents: s
              };
            t.agreementNew = {
              leadWords: r,
              privacy: u,
              protocol: d
            }, e.log("queryAppAgreement agreementNew:", t.agreementNew)
          }
        }), "GET", {
          "Content-Type": "application/json"
        }, 2, !1)
      }, n.prototype._formatAgreementContent = function(e) {
        var t = [];
        return e.forEach((function(e, n) {
          var o = {};
          if ("title" == e.name && (o = {
              align: "center",
              bold: !0
            }), e.textConfig) {
            var i = e.textConfig.length;
            e.textConfig.forEach((function(e, n) {
              var r = {};
              r.section = n + 1 == i, r.style = Object.assign({}, o), r.text = e.text;
              var a = e.attr;
              for (var s in a) a.hasOwnProperty(s) && (r.style[s] = a[s]);
              t.push(r)
            }))
          } else {
            var r = {};
            r.text = e.text, r.style = Object.assign({}, o), r.section = !0, t.push(r)
          }
        })), t
      }, n.prototype._bindPhone = function(t) {
        var n, o = e.uiMgr.openUI("game_bindPhoneDlg", {
          send: function(t, o) {
            n = o.phoneNumber, e.TOOL.newSend("sendPhoneMessage", {
              phoneNumber: o.phoneNumber
            }, (function(e) {
              var t = {
                status: e ? 0 : 1
              };
              o.cb(t)
            }))
          },
          bind: function(i, r) {
            var a = {};
            a.phoneNumber = n, a.message = r.verificationCode, e.TOOL.newSend("bindPhone", a, (function(e) {
              var n = {
                status: e ? 0 : 1
              };
              t(null, n), r.cb(n), o.close()
            }))
          },
          cancel: function() {
            t(null, {
              status: 0
            })
          }
        })
      }, n.prototype._queryInitParams = function(t, n) {
        void 0 === n && (n = !1);
        var o = e.TOOL.getOption("uuid");
        if (e.log("获取uuid: " + o), !(n || o && mo.OBJ.isEmpty(e.$userInfo.USER_PARAMS))) return t();
        e.TOOL.newSend("queryInitParams", {
          uuid: o
        }, (function(n, o) {
          e.log("queryInitParams res:" + JSON.stringify(o)), !n && o.data && (e.$clientInfo.biFilterEvent = mo.OBJ.getValue(o.data, "bi_filter_event", []), delete o.data.bi_filter_event, e.$userInfo.USER_PARAMS = o.data), n || o.data || !o.msg || (n = {
            msg: o.msg
          }), t(n)
        }))
      }, n.prototype._queryLoginParams = function(t, n) {
        if (!e.TOOL.getOption("uuid")) return n();
        e.$userInfo.USER_PARAMS.token = t, e.TOOL.newSend("queryLoginParams", {}, (function(t, o) {
          if (t || !o.data) return n(t || {
            code: 2
          });
          e.$userInfo.USER_PARAMS = o.data, n()
        }))
      }, n.prototype._newEnthrall = function() {
        var t = this;
        if (e.TOOL.getOption("newEnthrall")) {
          var n = this,
            o = {
              enthrallCode: e.$clientInfo.enthrallCode,
              version: 3,
              sdkVersion: e.$clientInfo.SDK_VERSION
            };
          e.TOOL.newSend("enthrall", o, (function(o, i) {
            var r = i.dateFlag,
              a = i.msgCode,
              s = i.isVer,
              u = i.callback,
              d = i.nextTime,
              l = i.intervalTime,
              c = i.forceOffline;
            if (e.$clientInfo.enthrallCode = r + "_" + a, s && (e.$clientInfo.isVer = s), !o && "immediately" == u) {
              if (e.$clientInfo.isVer && e.$clientInfo.notifyForceOffline && c) return e.log("通知游戏强制下线"), e.$doSdkEvent("forceOffline", null);
              Number(e.TOOL.getOption("rnEnthrall")) ? t._rnAgeEnthrall(i) : t._enthrallUiRegister(i), e.$clientInfo.notifyForceOffline = !0
            }
            e.$clientInfo.isVer ? l && "immediately" == u && (e.log("版署开启轮询任务", l), mo.clearInterval(n.certificationTimeOut), n.certificationTimeOut = mo.setInterval((function() {
              e.log("请求服务端间隔时间", l), n._newEnthrall()
            }), Number(l))) : d && (e.log("定时任务开启", d), mo.clearTimeout(n.certificationTimeOut), n.certificationTimeOut = mo.setTimeout((function() {
              n._newEnthrall()
            }), Number(d)))
          }))
        }
      }, n.prototype._enthrallUiRegister = function(t) {
        var n = this,
          o = t.data,
          i = t.msgCode,
          r = t.force,
          a = t.nextTime,
          s = o && o.value || "",
          u = o && o.layerType || "";
        if (10001 == i) {
          if (this._checkNotForceHasOpenCertify(r)) return;
          return this.run("certification", {
            onceMore: 0,
            force: r || !1,
            verifyScene: "login"
          }, (function() {}))
        }
        var d = e.TOOL.getOption("env"),
          l = (["aud-ver", "aud-aos"].indexOf(d) >= 0 ? {
            health_antiTime_enter: "antiHealthTime",
            health_antiTime: "antiHealthTime",
            health_antiTime16: "antiHealthTime16",
            game_noticeNew: "antiGameNotice"
          } : {
            health_antiDone: "antiHealthTime",
            health_antiTime: "antiHealthTime",
            game_noticeNew: "antiGameNotice"
          })[u];
        if (l) {
          var c = {};
          c.hideClose = !(!r || 10005 == i) && r, "antiGameNotice" != l && s && (c.nowTime = s), c.onOk = function(t) {
            e.log("layerType", u), e.$clientInfo.isVer ? e.$clientInfo.isVer && (10009 != i && 10003 != i || n.run("exitApp", {})) : 10005 != i && n.run("certification", {
              onceMore: 1,
              force: !(["health_antiTime_enter", "health_antiDone"].indexOf(u) >= 0) && (r || !1),
              verifyScene: "login"
            }, (function() {})), t()
          }, c.isVer = e.$clientInfo.isVer;
          var g = e.uiMgr.openUI("certification_" + l, c);
          a && mo.setTimeout((function() {
            e.$clientInfo.enthrallCode = 0, g.close()
          }), a)
        }
      }, n.prototype._rnAgeEnthrall = function(t) {
        var n = this,
          o = this,
          i = t.msgCode,
          r = t.force;
        return e.$clientInfo.isVer || 10001 != i ? this.run("rnAgeEnthrall", t, (function(t, i) {
          e.log("rnAgeEnthrall 返回值", t, i), 1 == i.status ? (e.$clientInfo.enthrallCode = 0, o._newEnthrall(), o._queryLimitPay()) : 0 == i.status && n.run("exitApp", {})
        })) : o._checkNotForceHasOpenCertify(r) ? void 0 : this.run("certification", {
          onceMore: 0,
          force: r,
          verifyScene: "login"
        }, (function() {}))
      }, n.prototype._checkNotForceHasOpenCertify = function(t) {
        if (!t) {
          var n = !!Number(e.TOOL.getLocalStorage(this.notForceHasOpenCertifyKey));
          if (console.log("-------------\x3ehasOpen" + n), n) return !0;
          e.TOOL.setLocalStorage(this.notForceHasOpenCertifyKey, "1")
        }
        return !1
      }, n.prototype._heartbeat = function() {
        var t = this,
          n = Number(e.TOOL.getOption("timeStep"));
        e.TOOL.getOption("heartbeat") && n && setInterval((function() {
          var o = {};
          o.timeStep = e.$userInfo.timeStep = n, o.serverIndex = e.$userInfo.serverIndex, o.env = e.$clientInfo.env || e.TOOL.getOption("env"), o.packageId = e.TOOL.getOption("packageId"), o._openid = e.TOOL.getOption("open_id") || "unknown", o._account_id = e.$userInfo.accountId || "unknown", o._role_did = e.$userInfo.roleDid ? e.$userInfo.roleDid : "unknown", o._role_id = e.$userInfo.roleId || "unknown", o._role_name = e.$userInfo.roleName || "unknown", o._server_id = e.$userInfo.serverId || "unknown", o._role_lvl = e.$userInfo.roleLevel, o._role_vip = e.$userInfo.vip, e.TOOL.newSend("heartbeat", o, (function(n, o) {
            !n && o.data && o.data.userOnlineTime && (e.$userInfo.todayMin = o.data.userOnlineTime);
            var i = t.sendStationLetterRedDot;
            e.TOOL.getOption("pushMsg") && o.redPoint && "function" == typeof i && i.call(t, {
              redPoint: o.redPoint
            })
          }))
        }), 60 * n * 1e3)
      }, n.prototype._queryLimitPay = function() {
        e.TOOL.getOption("limitPay") && e.TOOL.newSend("query_limitPay", {}, (function(t, n) {
          e.$pay.limitPay = 1 === n.status
        }))
      }, n.prototype._filterPayOpt = function(t) {
        return t.serverid = t.serverid || e.$userInfo.serverId || 0, t.servername = t.servername || e.$userInfo.serverName || "0", t.serverindex = t.serverindex || e.$userInfo.serverIndex, t.accountid = t.accountid || e.$userInfo.accountId, t.roleid = t.roleid || e.$userInfo.roleId, t.rolename = t.rolename || e.$userInfo.roleName, t.ext = t.ext || "", t.rolelevel = e.$userInfo.roleLevel, t.vip = e.$userInfo.vip, t.sdkExt = JSON.stringify(this._getSdkOrderExt()), t.biOpt && (t.biOpt = JSON.stringify(t.biOpt)), e.TOOL.getOption("balance") || (t.useBalance = !1), t
      }, n.prototype._getSdkOrderExt = function() {
        var t = this.getAppInfo().equipmentInfo || e.$clientInfo.equipmentInfo,
          n = {
            sysLang: e.TOOL.getSysLang(),
            tagId: e.TOOL.getOption("tag") || "",
            deviceId: t.deviceId || e.TOOL.getOption("deviceId"),
            equipmentType: e.TOOL.getEquipmentType()
          };
        return t.idfa && (n.idfa = t.idfa), t.idfv && (n.idfv = t.idfv), t.gpsAdid && (n.gpsAdid = t.gpsAdid), t.adia && (n.adia = t.adia), n
      }, n.prototype._setAccountParam = function(t, n) {
        e.$userInfo.serverId = t.serverid || e.$userInfo.serverId, e.$userInfo.serverIndex = t.serverindex || e.$userInfo.serverIndex, e.$userInfo.serverName = t.servername || e.$userInfo.serverName, e.$userInfo.accountId = t.accountid || e.$userInfo.accountId, e.$userInfo.roleId = t.roleid || e.$userInfo.roleId, e.$userInfo.roleDid = t.roledid || e.$userInfo.roleDid, e.$userInfo.roleCuid = t.roleCuid || e.$userInfo.roleCuid, e.$userInfo.roleJobId = t.roleJobId || e.$userInfo.roleJobId, e.$userInfo.roleName = t.rolename || e.$userInfo.roleName, e.$userInfo.roleLevel = t.rolelevel || e.$userInfo.roleLevel, e.$userInfo.vip = t.vip || e.$userInfo.vip, n()
      }, n.prototype.playVideoReport = function(t) {
        t.open_id = e.TOOL.getOption("open_id"), e.TOOL.newSend("playVideo", t, (function(e, t) {}))
      }, n.prototype.videoPullUp = function(t, n) {
        if (void 0 === n && (n = !0), t.tag) {
          var o = {};
          o.tag = t.tag, o.channel_id = e.$clientInfo.channelId || e.TOOL.getOption("cl_channel"), o.game_type = e.$clientInfo.gameType, this.run("sendBI", {
            event: "video_pull_up",
            tag_id: t.tag,
            type: String(mo.OBJ.getValue(t, "type") || 0),
            is_success: n
          })
        }
      }, n.prototype.videoSuccess = function(e, t) {
        void 0 === t && (t = !0), e.tag && (this.run("sendBI", {
          event: "video_award",
          tag_id: e.tag,
          type: String(mo.OBJ.getValue(e, "type") || 0),
          is_success: t
        }), this.run("sendBI", {
          event: "video_success",
          tag_id: e.tag,
          type: String(mo.OBJ.getValue(e, "type") || 0),
          is_success: t
        }))
      }, n.prototype._restartApp = function() {
        var t = e.TOOL.getOption("lastTimeGameId"),
          n = e.TOOL.getGameID();
        return e.log("restartApp:lastTimeGameId: " + t), !(!t || t == n || (e.TOOL.requestNativeAbility("basic", "default", "restartApp", {
          gameId: Number(t)
        }, (function(e, t) {})), 0))
      }, n.prototype.getAppInfo = function() {
        if (e.$appInfo) return e.$appInfo;
        var t = mo.SYS.appInfo || {};
        return t.channelLanguage && (t.channelLanguage = t.channelLanguage.toLowerCase()), "kr" == t.channelLanguage && (t.channelLanguage = "kor"), "tw" == t.channelLanguage && (t.channelLanguage = "cht"), e.$appInfo = t, t
      }, n.prototype.getInitData = function() {
        var t = {
            gameid: e.TOOL.getGameID(),
            channelid: e.TOOL.getChannelId()
          },
          n = e.TOOL.getOption("maintain"),
          o = e.TOOL.getOption("env"),
          i = e.TOOL.getOption("packageId"),
          r = e.TOOL.getOption("appVersion");
        1 == n && (t.maintain = parseInt(n)), (o || e.$clientInfo.env) && (t.env = e.$clientInfo.env = e.$clientInfo.env || o), i && (t.packageId = Number(i)), r && (t.appVersion = r);
        var a = e.TOOL.getOption("gameVersion");
        a && (t.gameVersion = a);
        var s = e.TOOL.getOption("area");
        s && (t.area = s);
        var u = e.TOOL.getOption("zoneCode");
        u && (t.zoneCode = u);
        var d = this._adapter._handleLaunchOptions;
        return "function" == typeof d && (t.launchOptions = d.call(this._adapter)), t
      }, n.prototype.getBasicBIInfo = function() {
        var t = e.TOOL.getCommonAppInfo(),
          n = e.sdkMgr.getDriver().getAppInfo().equipmentInfo || e.$clientInfo.equipmentInfo || {};
        return t.appId = e.TOOL.getOption("biReportAppId"), t._game_id = e.TOOL.getGameID(), t._channel_id = e.TOOL.getChannelId(), t._sub_channel_id = e.TOOL.getOption("cl_channel") || "0", t._env_id = e.TOOL.getOption("env_id"), t._openid = e.TOOL.getOption("open_id"), t._device_id = n.deviceId, t._device_id && (t.__distinct_id = t._device_id), t._session0 = e.TOOL.getSession0(), t._session1 = e.TOOL.getSession1(), t
      }, n.prototype.onEnthrallment = function(t, n) {
        e.TOOL.returnByCall("enthrallment", {}, (function(e) {
          return !e.level || !e.msg || !e.todayMin || "immediately" != e.callback
        }), (function(e) {
          var o = this;
          e.nextTime && setTimeout((function() {
            o.onEnthrallment(t, n)
          }), e.nextTime), e.level || (e.level = ""), e.msg || (e.msg = ""), e.todayMin || (e.todayMin = ""), delete e.status
        }), (function(t) {
          e.$doSdkEvent("onEnthrallment", {
            result: t
          })
        }), n)
      }, n.prototype.getLoginData = function() {
        return {
          token: e.TOOL.getOption("token")
        }
      }, n.prototype.getTodayMin = function() {
        return e.$userInfo.todayMin
      }, n.prototype.getAccountInfo = function() {
        var t = (new Date).getTime();
        if (e.$userInfo.accountInfo && e.$clientInfo.loggedIn && !((e.$clientInfo.loginTime || t) + 864e5 < t)) return e.$userInfo.accountInfo;
        e.error("user Not logged in")
      }, n.prototype.registerPackageUrlDownloadDlg = function(t) {
        var n;
        e.uiMgr.registerUI("game_downloadDlg", {
          open: function(e) {
            n = t.show({
              type: 0,
              download: e.download,
              contactCustomer: e.contactCustomer,
              channelUserName: e.user_name || "",
              channelPassword: e.password || "",
              cancel: function() {
                e.cancel && e.cancel(), n.close()
              }
            })
          },
          close: function() {}
        })
      }, n.prototype.registerShowPayUrlDlg = function(t) {
        var n;
        e.uiMgr.registerUI("game_showPayUrlDlg", {
          open: function(e) {
            n = e.show({
              payUrl: e.payUrl,
              alreadyPaid: e.alreadyPaid,
              cancel: function() {
                e.cancel && e.cancel(), n.close()
              }
            })
          },
          close: function() {
            n.close()
          }
        })
      }, n.prototype.registerBindEmailDlg = function(t) {
        var n;
        e.uiMgr.registerUI("game_bindEmailDlg", {
          open: function(e) {
            n = t.show({
              send: e.send,
              bind: e.bind,
              contactCustomer: function(e) {},
              cancel: function() {
                e.cancel && e.cancel(), n.close()
              }
            })
          },
          close: function() {
            n.close()
          }
        })
      }, n.prototype.registerCertificationDlg = function(t) {
        var n;
        e.uiMgr.registerUI("game_certificationDlg", {
          open: function(e) {
            n = t.show({
              onOk: e.onOk,
              onCancel: function() {
                e.onCancel && e.onCancel(), n.close()
              }
            })
          },
          close: function() {
            n.close()
          }
        })
      }, n.prototype.registerBindPhoneDlg = function(t) {
        e.uiMgr.registerUI("game_bindPhoneDlg", {
          open: function(e) {
            t.show({
              send: e.send,
              bind: e.bind,
              cancel: function() {
                e.cancel && e.cancel(), (void 0).close()
              }
            })
          },
          close: function() {
            (void 0).close()
          }
        })
      }, n.prototype.registerCustService = function(t) {
        var n;
        e.uiMgr.registerUI("game_custServiceDlg", {
          open: function(e) {
            var o = new ChatsSystem(e.opt, (function(e) {
              n = t.createHome({
                client: o,
                close: function() {
                  o.closeSystem((function(e) {
                    1 == e.status && n.close()
                  }))
                }
              })
            }))
          },
          close: function() {
            n.close()
          }
        })
      }, n.prototype.registerBirthDateDlg = function(t) {
        var n;
        e.uiMgr.registerUI("game_birthDatadlg", {
          open: function(e) {
            n = t.show({
              onOk: e.onOk,
              onCancel: function() {
                n.close()
              }
            })
          },
          close: function() {
            n.close()
          }
        })
      }, n.prototype.init = function(e, t, n) {
        t.call(n, {
          status: 1
        })
      }, n.prototype.login = function(t, n, o) {
        var i = e.TOOL.getOption("token"),
          r = {};
        i && (r.token = i), r.status = Number(!!i), n.call(o, r)
      }, n.prototype.tagErr = function(t) {
        var n = e.$URL_HOST.BASE_LOG_HOST + "/alerm/report",
          o = (new Date).getTime();
        t.gameId = e.TOOL.getGameID(), t.channelId = e.TOOL.getChannelId(), t.serverId = e.$userInfo.serverId, t.accountId = e.$userInfo.accountId, t.roleId = e.$userInfo.roleId, t.alermTime = Math.floor(o / 1e3), e.TOOL.newSend(n, t, (function() {}))
      }, n.prototype.csInfo = function(t, n, o) {
        e.TOOL.newSend("csInfo", t, (function(e, t) {
          var i = {
            status: e || !t.url ? 0 : 1
          };
          n.call(o, i)
        }))
      }, n.prototype.browserOpeCusSer = function(e, t) {
        (new CustomerService).connectWebSocket(e), t()
      }, n.prototype.nativeOpeCusSer = function(t, n) {
        e.$clientInfo.loggedIn || (t = {}), e.TOOL.nativeRequest("showConversation", t, (function() {
          n()
        }))
      }, n.prototype.miniGameOpeCusSer = function(t, o) {
        e.uiMgr.openUI("customerService", t, (function(t, i) {
          if (e.log("miniGameOpeCusSer.opt：" + JSON.stringify(i)), 1 != i.status) return o({
            code: 5002
          });
          n.showCustRedFlag = 1 == i.type, o()
        }))
      }, n.prototype.browserFrameCount = function(e) {
        if (window) try {
          window.frameCount.count(e.timeInterval)
        } catch (e) {}
      }, n.prototype.sendMessage = function(t, n, o) {
        e.TOOL.newSend("sendMessage", t, (function(e) {
          n.call(o, {
            status: e ? 0 : 1
          })
        }))
      }, n.prototype.sendMsg = function(t, n, o) {
        e.TOOL.newSend("sendMsg", t, (function(e) {
          n.call(o, {
            status: e ? 0 : 1
          })
        }))
      }, n.prototype.refreshCustServiceRed = function() {
        var t = {};
        t.sdkOpenId = e.TOOL.getOption("open_id") || "", t.roleId = e.$userInfo.roleId || "", t.modoCusEnv = e.TOOL.getOption("modoCusEnv") || "prod", e.TOOL.newSend("querySetCustServiceRed", t, (function(t, n) {
          t || e.$doSdkEvent("custServiceRed")
        }))
      }, n.prototype.setCustServiceRed = function() {
        e.$doSdkEvent("custServiceRed")
      }, n.prototype._queryAppAgreement = function(t, n) {
        var o = this;
        if (e.log("queryAppAgreement", t), this.agreement.data) this._isAgree(this.agreement.data, n, "cache");
        else {
          var i = {};
          e.TOOL.getOption("lang") && (i.lang = e.TOOL.getOption("lang")), e.TOOL.getOption("appVersion") && (i.appVersion = e.TOOL.getOption("appVersion")), e.TOOL.getOption("platform") && (i.platform = e.TOOL.getOption("platform")), e.log("queryAppAgreement sendOpt", i), e.TOOL.newSend("queryAppAgreement", i, (function(t, i) {
            e.log("queryAppAgreement服返：", i), 1 == i.status && (delete i.status, o.agreement.data = i, o._formatAgreement(), o._isAgree(o.agreement.data, n, "first"))
          }))
        }
      }, n.prototype._agreeAppAgreement = function(t, n) {
        e.log("agreeAppAgreementStart", t), t.agree ? (window.localStorage.setItem(e.$defaultCacheKey.agreeAppAgreementKey, "1"), n(null, {
          status: 1
        })) : (window.localStorage.setItem(e.$defaultCacheKey.agreeAppAgreementKey, "0"), n({
          code: 14
        }))
      }, n.prototype._showAppAgreement = function(t, n) {
        var o = this;
        e.log("showAppAgreement", t);
        var i = {
          status: -1
        };
        if (!e.uiMgr.isUIRegistered("privacyAgreementDlg")) return i.msg = "协议弹窗未注册", n({
          code: 1,
          msg: i.msg
        }, {});
        var r = {
            showAgreeBtn: !!t.showAgreeBtn,
            leadWords: this.agreementNew.leadWords,
            privacy: this.agreementNew.privacy,
            protocol: this.agreementNew.protocol,
            agree: function() {
              window.localStorage.setItem(e.$defaultCacheKey.agreeAppAgreementKey, "1"), i.status = 1, e.log("showAppAgreement agree:", i), o.showAgreementFlag = !1, a.close(), n(null, i)
            },
            disagree: function() {
              window.localStorage.setItem(e.$defaultCacheKey.agreeAppAgreementKey, "0"), i.status = 0, e.log("showAppAgreement disagree:", i), o.showAgreementFlag = !1, a.close(), n(null, i)
            },
            close: function() {
              e.log("showAppAgreement close:", i), o.showAgreementFlag = !1, a.close(), n(null, i)
            }
          },
          a = e.uiMgr.openUI("privacyAgreementDlg", r)
      }, n.prototype.showAppAgreement = function(t, n, o) {
        var i = this,
          r = {
            status: 0
          },
          a = this.agreement.key,
          s = this.agreement.data;
        if (!(s.agreementUrl && s.leadingWords && s.leadingWords.agreeTitle && s.leadingWords.headerTitle)) return n.call(o, r);
        var u = {
          readonly: 0 != t.showAgreeBtn,
          onOk: function(e) {
            i.run("setCache", {
              key: a,
              value: "1"
            }, (function() {
              r.status = 1, n.call(o, r), e()
            }))
          },
          onClose: function() {
            i.run("setCache", {
              key: a,
              value: "0"
            }, (function() {
              r.status = -1, n.call(o, r)
            }))
          }
        };
        e.TOOL.newSend(s.agreementUrl, {}, (function(t, i) {
          if (t) return n.call(o, r);
          var a = {};
          a.leadwords = s.leadingWords.agreeTitle, a.title = s.leadingWords.headerTitle, a.content = i, u.content = a, e.log("open agreement layer opt", JSON.stringify(u)), e.uiMgr.openUI("privacyAgreement", u)
        }), "GET")
      }, n.prototype.agreeAppAgreement = function(e, t, n) {
        var o = 1 == e.agree ? "1" : "0";
        this.run("setCache", {
          key: this.agreement.key,
          value: o
        }, (function() {
          t.call(n, {
            status: 1
          })
        }))
      }, n.prototype.reportAd = function(t, n, o) {
        var i = t;
        i.openId = e.TOOL.getOption("open_id"), i.informerRoleName = e.$userInfo.roleName, i.informerRoleId = e.$userInfo.roleId, i.informerServerName = e.$userInfo.serverName, i.informerServerId = e.$userInfo.serverId, "object" == _typeof2(i.msgTime) && (i.msgTime = i.msgTime.getTime().toString()), e.TOOL.newSend("reportAd", i, (function(e) {
          n.call(o, {
            status: e ? 0 : 1
          })
        }))
      }, n.prototype.translate = function(t, n, o) {
        var i = this.getAppInfo() || {};
        t.to = i.userLanguage || "auto", t.openId = e.TOOL.getOption("open_id"), e.TOOL.newSend("translate", t, (function(e, t) {
          if (e || !t.dst) return n.call(o, {
            status: 0
          });
          n.call(o, {
            status: 1,
            dst: t.dst
          })
        }))
      }, n.prototype.isOpenAPK = function(t, n, o) {
        var i = {};
        e.TOOL.getOption("is_need_apk") ? i.status = 3 : i.status = 2, n.call(o, i)
      }, n.prototype.showMessage = function(t, n, o) {
        var i = (t.err.msg || "") + "errorCode:" + (t.err.originCode || "unknown");
        e.uiMgr.openUI("messageTip", {
          msg: i
        }), n.call(o, {
          status: 1
        })
      }, n.prototype.onBeforeLogout = function(t) {
        var o = e.TOOL.createRandomId();
        return n.logoutList[o] = t, o
      }, n.prototype.offBeforeLogout = function(e) {
        return !!n.logoutList[e] && (delete n.logoutList[e], !0)
      }, n.prototype.query_subscribe = function(e, t, n) {
        t.call(n, {
          status: 0
        })
      }, n.prototype.query_favorite = function(e, t, n) {
        t.call(n, {
          status: 0
        })
      }, n.prototype.query_appAgreement = function(t, n, o) {
        var i = this,
          r = e.TOOL.getApiUrl("queryAppAgreement"),
          a = e.TOOL.getOption("lang"),
          s = e.TOOL.getOption("appVersion"),
          u = e.TOOL.getOption("platform");
        a && (r += "/lang/" + a), s && "0.0.0" != s && (r += "/appVersion/" + s), u && (r += "/platform/" + u), e.TOOL.returnByCall(r, t, (function(e) {
          return !this.getCache(i.agreement.key) || !e.leadingWords || !e.leadingWords.gameTitle
        }), (function(e) {
          i.agreement.data = e, e.title = e.leadingWords.gameTitle, delete e.leadingWords
        }), n, o)
      }, n.prototype.query_bindEmail = function(t, n, o) {
        e.TOOL.returnByCall("queryBindEmail", t, (function(e) {
          return !e.email
        }), null, n, o)
      }, n.prototype.query_shareMode = function(t, n, o) {
        e.TOOL.returnByCall("queryShareMode", t, (function(e) {
          return !(e.shareModes || e.shareModeMapping)
        }), (function(t) {
          e.$share.shareModeMapping = t.shareModeMapping, delete t.shareModeMapping
        }), n, o)
      }, n.prototype.query_qrCode = function(t, n, o) {
        e.TOOL.returnByCall("queryQRCode", t, (function(e) {
          return !e.qrCodeUrl
        }), null, n, o)
      }, n.prototype.query_languages = function(t, n, o) {
        e.TOOL.returnByCall("queryLangs", t, (function(e) {
          return !e.langs
        }), (function(e) {
          e.data = e.list = e.langs, delete e.langs
        }), n, o)
      }, n.prototype.query_balance = function(t, n, o) {
        e.TOOL.returnByCall("queryBalance", t, (function(e) {
          return !e.balance
        }), (function(e) {
          e.dst = e.balance, delete e.balance
        }), n, o)
      }, n.prototype.query_totalPay = function(t, n, o) {
        e.TOOL.returnByCall("queryTotalPayment", t, (function(e) {
          return !(e.type || e.money)
        }), null, n, o)
      }, n.prototype.query_certification = function(t, n, o) {
        e.TOOL.returnByCall("queryCertification", t, null, null, n, o)
      }, n.prototype.query_showPayPage = function(e, t, n) {
        t.call(n, {
          status: 1
        })
      }, n.prototype.query_showVipPage = function(e, t, n) {
        t.call(n, {
          status: 1
        })
      }, n.prototype.query_sendEmail = function(e, t, n) {
        t.call(n, {
          status: 1
        })
      }, n.prototype.query_sendEmailTag = function(e, t, n) {
        t.call(n, {
          status: e.autoSend ? 0 : 1
        })
      }, n.prototype.query_isAPK = function(e, t, n) {
        t.call(n, {
          status: 0
        })
      }, n.prototype.query_enterByAPK = function(e, t, n) {
        this.query_isAPK(e, t, n)
      }, n.prototype.has_invite = function() {
        return !(!e.TOOL.getOption("Bhinvite") && !e.TOOL.getOption("invite"))
      }, n.prototype.has_customerService = function() {
        return !(!e.TOOL.getOption("customer") && !e.TOOL.getOption("mdcs"))
      }, n.prototype.has_certification = function() {
        return !(!e.TOOL.getOption("certification") && !e.TOOL.getOption("newCertification"))
      }, n._initConfig = function(t) {
        n.base_flag || (t.env && (e.$clientInfo.env = t.env), t.gameId && (e.$clientInfo.gameId = t.gameId), n.base_flag = !0, n.init_url(t), e.TOOL.loadExtensionJs(), mo.SYS.isBrowser && e.TOOL.loadCustomerServiceJs(), e.TOOL.getClientIP())
      }, n.init_url = function(t) {
        var o = e.TOOL.protocol(),
          i = "https://" == o ? "wss://" : "ws://";
        if (!t) return e.error("游戏传入配置错误");
        var r = t.host_sdk_api_list,
          a = void 0 === r ? [] : r,
          s = t.host_sdk_api,
          u = t.host_sdk_api_direct;
        a.length <= 0 && !s && e.error("host_sdk_api_list 和 host_sdk_api 都缺失"), u && (e.$URL_HOST.Second_HOST_SDK_API = t.host_sdk_api_direct, e.$URL_HOST.Second_API_HOST = o + e.$URL_HOST.Second_HOST_SDK_API, a = n._changeDomainLocation(u, a)), s && (e.$URL_HOST.HOST_SDK_API = s, e.$URL_HOST.API_HOST = o + e.$URL_HOST.HOST_SDK_API, a = n._changeDomainLocation(s, a)), a.length > 0 && (e.$URL_HOST.HOST_SDK_API_LIST = a.map((function(e) {
          return o + e
        })), e.$URL_HOST.API_HOST || (e.$URL_HOST.API_HOST = e.$URL_HOST.HOST_SDK_API_LIST[0]), e.$URL_HOST.API_HOST_RP = e.TOOL.getApiHostBySuffix(e.$URL_HOST.API_HOST, "rp"), e.$URL_HOST.HOST_SDK_API_RP_LIST = e.$URL_HOST.HOST_SDK_API_LIST.map((function(t) {
          return e.TOOL.getApiHostBySuffix(t, "rp")
        }))), e.$URL_HOST.HOST_SDK_JS = t.host_sdk_js || e.error("host_sdk_js缺失"), e.$URL_HOST.SDK_HOST = o + e.$URL_HOST.HOST_SDK_JS, e.$URL_HOST.HOST_CUSTOMER_WS = t.host_customer_ws || e.error("host_customer_ws缺失"), e.$URL_HOST.CUSTOMER_WS = i + e.$URL_HOST.HOST_CUSTOMER_WS + "/ws", e.$URL_HOST.HOST_CUSTOMER_RESOURCE = t.host_customer_resource || e.error("host_customer_resource缺失"), e.$URL_HOST.CUSTOMER_RESOURCE = o + e.$URL_HOST.HOST_CUSTOMER_RESOURCE, e.$URL_HOST.HOST_CUSTOMER_API = t.host_customer_api || e.error("host_customer_api缺失"), e.$URL_HOST.CUSTOMER_API = o + e.$URL_HOST.HOST_CUSTOMER_API, t.host_log_report && (e.$URL_HOST.HOST_LOG_REPORT = t.host_log_report, e.$URL_HOST.BASE_LOG_HOST = o + e.$URL_HOST.HOST_LOG_REPORT), t.host_dmp_report && (e.$URL_HOST.HOST_DMP_REPORT = t.host_dmp_report, e.$URL_HOST.BASE_DMP_REPORT = o + e.$URL_HOST.HOST_DMP_REPORT)
      }, n.setDriver = function(t) {
        n._driver = t, n.driver_flag = !0, e.emitter.emit("$init", null), e.emitter.emit("$queryNetworkType", null), e.emitter.emit("$tagCustEvent", null)
      }, n.getPackageInitUrl = function(t) {
        return e.$URL_HOST.API_HOST + "/pack/init/packageName/" + t
      }, n._initPackageConfig = function(t) {
        if (e.log("initPackageConfig", JSON.stringify(t)), t && mo.OBJ.getValue(t, "initParams")) {
          e.TOOL.initApp(), e.$initParams = "string" == typeof t.initParams ? JSON.parse(t.initParams) : t.initParams;
          var n = mo.OBJ.getValue(e.$initParams, "functionParameters", []);
          n = mo.OBJ.merge(n, ["share", "evaluate", "custService", "bindPhone", "androidBtnBack", "invite", "screenShot", "appAgreement", "bindAccount", "setLang", "enterFanPage", "setGameArea", "playVideo", "loadVideo", "sdkOnEvent", "enterQuestion", "clearResCache", "setVolume", "gameVideo", "notifyAuth", "canModoPayCall", "saveImageToLocal", "userCenter", "disposeAccount"]), e.$appInfo = {
            packageName: t.packageName,
            appVersion: t.packageVersion,
            appVersionCode: t.appVersionCode,
            appVersionNum: mo.STR.getVerNum(t.packageVersion),
            sysLanguage: t.systemLang,
            userLanguage: mo.OBJ.getValue(t, "language"),
            releaseDate: mo.OBJ.getValue(t, "releaseDate"),
            simCountryCode: t.simCountryCode,
            storeCountryCode: t.storeCountryCode,
            networkCountryCode: t.networkCountryCode,
            userAgent: t.userAgent,
            equipmentInfo: {
              deviceId: t.deviceId,
              cpuType: t.cpuType,
              equipmentModel: t.equipmentModel,
              equipmentBrand: t.equipmentBrand,
              ram: t.ram,
              os: t.os,
              osVersion: t.osVersion,
              screenHeight: t.screenHeight,
              screenWidth: t.screenWidth,
              netWorkType: t.networkType
            },
            functionParameters: n
          }
        } else e.log("initPackageConfig缺少参数initParams")
      }, n.prototype._userRunningStatusRecord = function(t) {
        if (void 0 === t && (t = !1), Number(e.TOOL.getOption("userRunStatusUpload"))) {
          if (e.log("进入_userRunningStatusRecord: " + e.$clientInfo.loggedIn), e.$clientInfo.loggedIn || t) {
            var n = this.getAppInfo(),
              o = {};
            o.env = e.TOOL.getOption("env"), o.version = e.TOOL.getOption("appVersion"), o.packageId = e.TOOL.getOption("packageId"), o.platform = e.TOOL.getOption("platform"), o.deviceId = e.TOOL.getOption("deviceId"), o.gameLang = e.TOOL.getOption("lang"), o.pushId = mo.OBJ.getValue(n, "equipmentInfo.pushDeviceId", ""), n.sysLanguage && (o.sysLang = n.sysLanguage.toLowerCase()), n.sysLang && (o.sysLang = n.sysLang.toLowerCase()), n.simCountryCode && (o.simCountryCode = n.simCountryCode.toLowerCase()), n.networkCountryCode && (o.networkCountryCode = n.networkCountryCode.toLowerCase()), n.storeCountryCode && (o.storeCountryCode = n.storeCountryCode.toLowerCase()), e.TOOL.newSend("userStatusSave", o, (function(t, n) {
              e.log("userStatusSave上报结果：" + JSON.stringify(n))
            }))
          }
          e.log("进入_userRunningStatusRecord结束")
        }
      }, n.prototype._resetApiHost = function() {
        var t = e.$URL_HOST.HOST_SDK_API_LIST,
          o = (n._driver && n._driver.getAppInfo() || {}).sdkApiFastestRspUrl;
        e.log("sdkApiFastestRspUrl: " + o);
        var i = function(o) {
          o = e.TOOL.protocol() + (o = o.replace(/^https?:\/\//, "").replace(/\/$/, "")), e.$URL_HOST.API_HOST = o, t = n._changeDomainLocation(o, t), e.$URL_HOST.HOST_SDK_API_LIST = t, e.$URL_HOST.API_HOST_RP = e.TOOL.getApiHostBySuffix(o, "rp"), e.$URL_HOST.HOST_SDK_API_RP_LIST = t.map((function(t) {
            return e.TOOL.getApiHostBySuffix(t, "rp")
          }))
        };
        o ? (i(o), e.log("$URL_HOST.HOST_SDK_API_LIST: " + JSON.stringify(e.$URL_HOST.HOST_SDK_API_LIST)), e.log("API_HOST: " + e.$URL_HOST.API_HOST)) : e.TOOL.getSdkApiFastestRspUrlFromCache((function(t) {
          var n = t.host;
          n && i(n), e.log("$URL_HOST.HOST_SDK_API_LIST: " + JSON.stringify(e.$URL_HOST.HOST_SDK_API_LIST)), e.log("API_HOST: " + e.$URL_HOST.API_HOST)
        }))
      }, n._changeDomainLocation = function(e, t) {
        var n = t.indexOf(e);
        return n >= 1 && t.splice(n, 1), (n >= 1 || n < 0) && t.unshift(e), t
      }, n.prototype.loginAfter = function(e) {
        this._userRunningStatusRecord()
      }, n.prototype.generateVirtualId = function() {
        var e = new Date;
        return "virtual_" + [e.getFullYear(), String(e.getMonth() + 1).padStart(2, "0"), String(e.getDate()).padStart(2, "0"), String(e.getHours()).padStart(2, "0"), String(e.getMinutes()).padStart(2, "0"), String(e.getSeconds()).padStart(2, "0")].join("") + Math.random().toString(36).substring(2, 9)
      }, n
    }(e.BaseApiClass);
    t.base_flag = !1, t.driver_flag = !1, t.loadCusJs = !1, t.temStorage = {}, t.logoutList = {}, t.emitter = e.emitter, t.showCustRedFlag = !0, e.ModoSdk = t, __reflect(t.prototype, "modosdk.ModoSdk"), e.$pay = {
      limitPay: !1,
      limitedQuantity: 10,
      canPayIds: []
    }, e.$URL_HOST = {}, e.$userInfo = {
      serverId: 0,
      serverIndex: 0,
      roleId: 0,
      roleDid: "",
      roleCuid: "",
      roleJobId: "",
      accountId: 0,
      roleLevel: 0,
      vip: 0,
      todayMin: 0,
      timeStep: 2,
      serverName: "",
      roleName: "",
      USER_PARAMS: {},
      channelLoginInfo: {},
      deeplinkUrl: "",
      bindPhoneInfo: {}
    }, e.$clientInfo = {
      equipmentInfo: {},
      gameType: "h5",
      SDK_VERSION: "7.0.4",
      gameId: "",
      channelId: "",
      clientIp: "",
      loggedIn: !1,
      loggingIn: !1,
      enthrallCode: 0,
      initialized: !1,
      payMethods: [],
      deepLinkData: {},
      biFilterEvent: [],
      session0: "",
      equipmentType: "",
      authButtons: {},
      pushCustomData: ""
    }, e.$share = {
      shareModes: []
    }, e.$queryName2runName = {
      showAppAgreement: "appAgreement",
      unBindEmail: "bindEmail"
    }, e.$initParams = {
      data: {},
      url: "",
      userParams: {}
    }, e.$clientErrLog = {}, e.$defaultCacheKey = {
      agreeAppAgreementKey: "agreeAppAgreementKey",
      agreementNoFirstSelectedKey: "agreementNoFirstSelectedKey"
    }
  }(modosdk || (modosdk = {}));