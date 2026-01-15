module.exports = {
  platformMap: {
    "*": {
      imports: [
        ["bundle", "./src/chunks/"],
        ["spine", "./src/cocos-js/"],
        ["spine.asm", "./src/cocos-js/"],
        ["spinejs", "./src/cocos-js/"],
        ["spine.wasm", "./src/cocos-js/"],
        ["cc", "./src/cocos-js/"],
        ["_virtual_cc", "./src/cocos-js/"]
      ],
      baseScripts: ["src/system.bundle.js"],
      list: ["src/settings.d7f52.json", "assets/internal/config.96a41.json", "assets/main/config.500e3.json", "assets/resources/config.8757c.json"],
      verMap: {
        "polyfills.bundle": "43263",
        settings: "d7f52",
        bundle: "7fc3a",
        spine: "9f8d6",
        "spine.asm": "fa0e8",
        spinejs: "95244",
        "spine.wasm": "e41f4",
        cc: "77fee",
        _virtual_cc: "2ca19",
        "system.bundle": "79d92",
        "ccb-ext": "dd6e8",
        "engine-adapter": "7bd85"
      },
      jscVerMap: {
        "system.bundle": "5ef07",
        "ccb-ext": "b021e"
      },
      bundleVers: {
        base: "e09a5",
        comm: "972a9",
        debug: "863ea",
        fast: "f0168",
        index: "66e39",
        internal: "96a41",
        main: "500e3",
        raw: "016e0",
        resources: "8757c",
        sdk: "d80ef",
        spine: "19028",
        sys: "c4247"
      },
      modules: ["mo", "modosdk", "mo-ext", "mo-dev", "ctrl", "base"],
      config: {
        host: "hygnhf2.babigame.cn",
        port_ssl: 0,
        isHttps: !0,
        isProd: 1,
        guideEnabled: 1,
        __envCfg: {
          prod: {
            host: "hygnhf2.babigame.cn",
            port_ssl: 0,
            isHttps: !0,
            isProd: 1,
            guideEnabled: 1
          },
          "test-sdk": {
            host: "hygnhf2testsdk.babigame.cn",
            port_ssl: 59e3,
            modosdkConfig: {
              gameId: 160,
              host_sdk_api: "apitest.babigame.cn",
              host_sdk_js: "sdktest.babigame.cn",
              host_sdk_report: "reporthk.babigame.cn",
              host_customer_ws: "chat.babigame.cn",
              host_customer_resource: "customsrevicesource.babigame.cn",
              host_customer_api: "customserver.babigame.cn",
              host_log_report: "log.babigame.cn",
              host_dmp_report: "dmp-report.babigame.cn/"
            },
            moniPay: 1,
            guideEnabled: 1
          },
          test: {
            host: "hygnhf2test.babigame.cn",
            port_ssl: 51e3,
            moniPay: 1,
            guideEnabled: 1
          },
          pre: {
            host: "hygnhf2pre.babigame.cn",
            port_ssl: 53e3,
            moniPay: 1,
            guideEnabled: 1
          },
          aud: {
            host: "hygnhf2aud.babigame.cn",
            port_ssl: 52e3,
            moniPay: 0,
            guideEnabled: 1
          },
          "aud-aos": {
            host: "hygnhf2audaos.babigame.cn",
            port_ssl: 56e3,
            moniPay: 0,
            guideEnabled: 1
          },
          "aud-wx": {
            host: "hygnhf2audwx.babigame.cn",
            port_ssl: 54e3,
            moniPay: 0,
            guideEnabled: 1,
            isOpenRchg: 0
          }
        },
        modosdkConfig: {
          gameId: 160,
          host_sdk_api: "api.babigame.cn",
          host_sdk_js: "sdk.babigame.cn",
          host_sdk_report: "reporthk.babigame.cn",
          host_customer_ws: "chat.babigame.cn",
          host_customer_resource: "customsrevicesource.babigame.cn",
          host_customer_api: "customserver.babigame.cn",
          host_log_report: "log.babigame.cn",
          host_dmp_report: "dmp-report.babigame.cn/",
          host_sdk_api_direct: "apidirect.babigame.cn"
        },
        version: "1.9.252"
      },
      lang: "zh",
      moduleVerMap: {
        mo: "d3bc7",
        modosdk: "3f872",
        "mo-ext": "912bc",
        "mo-dev": "bcbb9",
        ctrl: "b50f0",
        base: "c3f9d"
      }
    }
  },
  version: "1.9.252"
};