cc.PLAT && (cc.PLAT.binaryUrlGetter = function(e) {
    return "src/cocos-js/" + e
  }),
  function e(t, n, i) {
    function o(r, c) {
      if (!n[r]) {
        if (!t[r]) {
          var s = "function" == typeof require && require;
          if (!c && s) return s(r, !0);
          if (a) return a(r, !0);
          var l = new Error("Cannot find module '" + r + "'");
          throw l.code = "MODULE_NOT_FOUND", l
        }
        var u = n[r] = {
          exports: {}
        };
        t[r][0].call(u.exports, (function(e) {
          return o(t[r][1][e] || e)
        }), u, u.exports, e, t, n, i)
      }
      return n[r].exports
    }
    for (var a = "function" == typeof require && require, r = 0; r < i.length; r++) o(i[r]);
    return o
  }({
    1: [function(e, t, n) {
      var i = e("./cache-manager"),
        o = window.fsUtils,
        a = (o.fs, o.downloadFile),
        r = o.readText,
        c = o.readArrayBuffer,
        s = o.readJson,
        l = o.loadSubpackage,
        u = o.getUserDataPath,
        d = o.exists,
        f = /^https?:\/\/.*/,
        h = cc.assetManager.downloader,
        p = cc.assetManager.parser,
        m = cc.assetManager.presets;
      h.maxConcurrency = 12, h.maxRequestsPerFrame = 64, m.scene.maxConcurrency = 12, m.scene.maxRequestsPerFrame = 64;
      var _ = {},
        v = cc.sys;

      function y(t, n, i) {
        f.test(t) ? i && i(new Error("Can not load remote scripts")) : (v.platform !== v.Platform.TAOBAO_CREATIVE_APP && e("../../../".concat(t)), i && i(null))
      }

      function g(e, t, n) {
        cc.AudioPlayer.load(e).then((function(t) {
          var i = {
            player: t,
            url: e,
            duration: t.duration,
            type: t.type
          };
          n(null, i)
        })).catch((function(e) {
          n(e)
        }))
      }

      function b(e, t, n, i, o, a) {
        var r = "".concat(t[n]).concat(i);
        fsUtils.downloadFile(r, o, null, null, (function(r, c) {
          if (r) {
            var s = r.message || r.errMsg;
            if (s && "string" == typeof s && s.indexOf("the maximum size of the file storage limit") >= 0) return a("_full_");
            e > 0 && n < t.length - 1 ? b(e - 1, t, n + 1, i, o, a) : a(r)
          } else a(null, c)
        }))
      }
      v.platform === v.Platform.TAOBAO_MINI_GAME && (e = globalThis.__taobaoRequire);
      var w = 0;

      function x(e, t, n, o, r) {
        var c = function(e, t) {
          var n = !1,
            o = !1;
          if (e.startsWith(u())) n = !0;
          else if (f.test(e)) {
            if (!t.reload) {
              var a = i.cachedFiles.get(e);
              if (a) o = !0, e = a.url;
              else {
                var r = i.tempFiles.get(e);
                r && (n = !0, e = r)
              }
            }
          } else n = !0;
          return {
            url: e,
            inLocal: n,
            inCache: o
          }
        }(e, n);
        c.inLocal ? function(e, t) {
          var n = u();
          fsUtils.exists(e, (function(i) {
            if (i) return t(null, e);
            var o = cc.settings,
              a = o.querySettings("assets", "servers");
            if (!a || !a.length) return t(new Error("Set servers please!"));
            var r = o.querySettings("assets", "retryCount") || 3,
              c = o.querySettings("assets", "localRootDir") || "data/",
              s = n + "/",
              l = s + c + e;
            fsUtils.exists(l, (function(n) {
              if (n) return t(null, l);
              var i = e.split("/");
              i.pop();
              var o = s + c + i.join("/");
              fsUtils.exists(o, (function(n) {
                if (!n) {
                  var i = fsUtils.makeDirSync(o, !0);
                  if (i) return t(i)
                }
                if (w >= 5) return b(r, a, 0, e, null, t);
                b(r, a, 0, e, l, (function(n, i) {
                  if ("_full_" == n) return w++, b(r, a, 0, e, null, t);
                  t(null, i)
                }))
              }))
            }))
          }))
        }(c.url, (function(e, i) {
          if (e) return r(e);
          t(i, n, r)
        })) : c.inCache ? (i.updateLastTime(e), t(c.url, n, (function(t, n) {
          t && i.removeCache(e), r(t, n)
        }))) : a(e, null, n.header, o, (function(o, a) {
          o ? r(o, null) : t(a, n, (function(t, o) {
            t || (i.tempFiles.add(e, a), i.cacheFile(e, a, n.cacheEnabled, n.__cacheBundleRoot__, !0)), r(t, o)
          }))
        }))
      }

      function E(e, t, n) {
        c(e, n)
      }

      function P(e, t, n) {
        r(e, n)
      }

      function T(e, t, n) {
        s(e, n)
      }

      function F(e, t, n) {
        x(e, T, t, t.onFileProgress, n)
      }

      function C(e, t, n) {
        n(null, __globalAdapter.loadFont(e) || "Arial")
      }

      function A(e, t, n) {
        d(e, (function(t) {
          t ? n(null, e) : n(new Error("file ".concat(e, " does not exist!")))
        }))
      }

      function k(e, t, n) {
        x(e, A, t, t.onFileProgress, n)
      }
      var O = p.parsePVRTex,
        S = function(e, t, n) {
          c(e, (function(e, i) {
            e ? n(e) : O(i, t, n)
          }))
        },
        M = p.parsePKMTex,
        I = function(e, t, n) {
          c(e, (function(e, i) {
            e ? n(e) : M(i, t, n)
          }))
        },
        D = p.parseASTCTex,
        K = function(e, t, n) {
          c(e, (function(e, i) {
            e ? n(e) : D(i, t, n)
          }))
        },
        B = p.parsePlist,
        R = function(e, t, n) {
          r(e, (function(e, i) {
            e ? n(e) : B(i, t, n)
          }))
        };
      h.downloadScript = y, h._downloadArrayBuffer = function(e, t, n) {
        x(e, E, t, t.onFileProgress, n)
      }, h._downloadJson = F, p.parsePVRTex = S, p.parsePKMTex = I, p.parseASTCTex = K, p.parsePlist = R, h.register({
        ".js": y,
        ".mp3": k,
        ".ogg": k,
        ".wav": k,
        ".m4a": k,
        ".png": k,
        ".jpg": k,
        ".bmp": k,
        ".jpeg": k,
        ".gif": k,
        ".ico": k,
        ".tiff": k,
        ".image": k,
        ".webp": k,
        ".pvr": k,
        ".pkm": k,
        ".astc": k,
        ".font": k,
        ".eot": k,
        ".ttf": k,
        ".woff": k,
        ".svg": k,
        ".ttc": k,
        ".txt": k,
        ".text": k,
        ".xml": k,
        ".vsh": k,
        ".fsh": k,
        ".atlas": k,
        ".tmx": k,
        ".tsx": k,
        ".plist": k,
        ".fnt": k,
        ".json": F,
        ".ExportJson": k,
        ".binary": k,
        ".bin": k,
        ".dbbin": k,
        ".skel": k,
        ".mp4": k,
        ".avi": k,
        ".mov": k,
        ".mpg": k,
        ".mpeg": k,
        ".rm": k,
        ".rmvb": k,
        bundle: function(t, n, o) {
          var a = cc.path.basename(t),
            r = n.version || cc.assetManager.downloader.bundleVers[a],
            c = cc.settings.querySettings("assets", "bundleConfigVers"),
            s = (c ? c[a] : null) || r,
            d = r ? "".concat(r, ".") : "",
            p = s ? "".concat(s, ".") : "";
          if (_[a]) {
            var m = v.platform === v.Platform.TAOBAO_MINI_GAME ? "".concat(a, "/config.").concat(p, "json") : "subpackages/".concat(a, "/config.").concat(p, "json");
            l(a, n.onFileProgress, (function(e) {
              e ? o(e, null) : F(m, n, (function(e, t) {
                ! function(e) {
                  e && (v.platform === v.Platform.TAOBAO_MINI_GAME ? e.base = "".concat(a, "/") : e.base = "subpackages/".concat(a, "/"))
                }(t), o(e, t)
              }))
            }))
          } else {
            var y, g;
            f.test(t) || t.startsWith(u()) ? (g = t, y = "src/bundle-scripts/".concat(a, "/index.").concat(d, "js"), i.makeBundleFolder(a)) : -1 !== h.remoteBundles.indexOf(a) ? (g = "".concat(h.remoteServerAddress, "remote/").concat(a), y = "src/bundle-scripts/".concat(a, "/index.").concat(d, "js"), i.makeBundleFolder(a)) : (g = "assets/".concat(a), y = "assets/".concat(a, "/index.").concat(d, "js")), v.platform === v.Platform.TAOBAO_MINI_GAME ? e(y) : v.platform !== v.Platform.TAOBAO_CREATIVE_APP && e("./".concat(y)), n.__cacheBundleRoot__ = a, F("".concat(g, "/config.").concat(p, "json"), n, (function(e, t) {
              if (e) o && o(e);
              else {
                if (t.isZip) throw new Error("Can't support zip bundle ".concat(a));
                t.base = "".concat(g, "/"), o && o(null, t)
              }
            }))
          }
        },
        default: function(e, t, n) {
          x(e, P, t, t.onFileProgress, n)
        }
      }), p.register({
        ".png": h.downloadDomImage,
        ".jpg": h.downloadDomImage,
        ".bmp": h.downloadDomImage,
        ".jpeg": h.downloadDomImage,
        ".gif": h.downloadDomImage,
        ".ico": h.downloadDomImage,
        ".tiff": h.downloadDomImage,
        ".image": h.downloadDomImage,
        ".webp": h.downloadDomImage,
        ".pvr": S,
        ".pkm": I,
        ".astc": K,
        ".font": C,
        ".eot": C,
        ".ttf": C,
        ".woff": C,
        ".svg": C,
        ".ttc": C,
        ".mp3": g,
        ".ogg": g,
        ".wav": g,
        ".m4a": g,
        ".txt": P,
        ".text": P,
        ".xml": P,
        ".vsh": P,
        ".fsh": P,
        ".atlas": P,
        ".tmx": P,
        ".tsx": P,
        ".fnt": P,
        ".plist": R,
        ".binary": E,
        ".bin": E,
        ".dbbin": E,
        ".skel": E,
        ".ExportJson": T
      }), cc.assetManager.transformPipeline.append((function(e) {
        for (var t = e.output = e.input, n = 0, i = t.length; n < i; n++) {
          var o = t[n],
            a = o.options;
          if (o.config) a.__cacheBundleRoot__ = o.config.name;
          else {
            if ("bundle" === o.ext) continue;
            a.cacheEnabled = void 0 !== a.cacheEnabled && a.cacheEnabled
          }
          ".cconb" === o.ext ? o.url = o.url.replace(o.ext, ".bin") : ".ccon" === o.ext && (o.url = o.url.replace(o.ext, ".json"))
        }
      }));
      var U = cc.assetManager.init;
      cc.assetManager.init = function(e) {
        U.call(cc.assetManager, e);
        var t = cc.settings.querySettings("assets", "subpackages");
        t && t.forEach((function(e) {
          return _[e] = "subpackages/".concat(e)
        })), i.init()
      }
    }, {
      "./cache-manager": 3
    }],
    2: [function(e, t, n) {
      ! function() {
        if (cc && cc.internal && cc.internal.EditBox) {
          var e = cc.internal.EditBox,
            t = cc.js,
            n = e.KeyboardReturnType,
            i = null,
            o = null;
          t.extend(a, e._EditBoxImpl), e._EditBoxImpl = a, Object.assign(a.prototype, {
            init: function(e) {
              e ? this._delegate = e : cc.error("EditBox init failed")
            },
            beginEditing: function() {
              var e = this;
              this._editing || this._ensureKeyboardHide((function() {
                var t = e._delegate;
                e._showKeyboard(), e._registerKeyboardEvent(), e._editing = !0, o = e, t._editBoxEditingDidBegan()
              }))
            },
            endEditing: function() {
              this._hideKeyboard();
              var e = this._eventListeners;
              e.onKeyboardComplete && e.onKeyboardComplete()
            },
            _registerKeyboardEvent: function() {
              var e = this,
                t = this._delegate,
                n = this._eventListeners;
              n.onKeyboardInput = function(e) {
                t._string !== e.value && t._editBoxTextChanged(e.value)
              }, n.onKeyboardConfirm = function(n) {
                n && n.value ? t._editBoxEditingReturn(n.value) : t._editBoxEditingReturn();
                var i = e._eventListeners;
                i.onKeyboardComplete && i.onKeyboardComplete(n)
              }, n.onKeyboardComplete = function(n) {
                e._editing = !1, o = null, cc.sys.platform !== cc.sys.Platform.WECHAT_MINI_PROGRAM && e._unregisterKeyboardEvent(), n && n.value && n.value !== t.string && t._editBoxTextChanged(n.value), n && n.value ? t._editBoxEditingDidEnded(n.value) : t._editBoxEditingDidEnded()
              }, __globalAdapter.onKeyboardInput(n.onKeyboardInput), __globalAdapter.onKeyboardConfirm(n.onKeyboardConfirm), __globalAdapter.onKeyboardComplete(n.onKeyboardComplete)
            },
            _unregisterKeyboardEvent: function() {
              var e = this._eventListeners;
              e.onKeyboardInput && (__globalAdapter.offKeyboardInput(e.onKeyboardInput), e.onKeyboardInput = null), e.onKeyboardConfirm && (__globalAdapter.offKeyboardConfirm(e.onKeyboardConfirm), e.onKeyboardConfirm = null), e.onKeyboardComplete && (__globalAdapter.offKeyboardComplete(e.onKeyboardComplete), e.onKeyboardComplete = null)
            },
            _otherEditing: function() {
              return !!o && o !== this && o._editing
            },
            _ensureKeyboardHide: function(e) {
              var t = this._otherEditing();
              if (!t && !i) return e();
              i && clearTimeout(i), t && o.endEditing(), i = setTimeout((function() {
                i = null, e()
              }), 600)
            },
            _showKeyboard: function() {
              var t = this._delegate,
                i = t.inputMode === e.InputMode.ANY;
              __globalAdapter.showKeyboard({
                defaultValue: t.string,
                maxLength: t.maxLength < 0 ? 65535 : t.maxLength,
                multiple: i,
                confirmHold: !1,
                confirmType: function(e) {
                  switch (e) {
                    case n.DEFAULT:
                    case n.DONE:
                      return "done";
                    case n.SEND:
                      return "send";
                    case n.SEARCH:
                      return "search";
                    case n.GO:
                      return "go";
                    case n.NEXT:
                      return "next";
                    default:
                      return "done"
                  }
                }(t.returnType),
                success: function(e) {},
                fail: function(e) {
                  cc.warn(e.errMsg)
                }
              })
            },
            _hideKeyboard: function() {
              __globalAdapter.hideKeyboard({
                success: function(e) {},
                fail: function(e) {
                  cc.warn(e.errMsg)
                }
              })
            }
          })
        }

        function a() {
          this._delegate = null, this._editing = !1, this._eventListeners = {
            onKeyboardInput: null,
            onKeyboardConfirm: null,
            onKeyboardComplete: null
          }
        }
      }()
    }, {}],
    3: [function(e, t, n) {
      var i = window.fsUtils,
        o = i.getUserDataPath,
        a = i.readJsonSync,
        r = i.makeDirSync,
        c = i.writeFileSync,
        s = i.copyFile,
        l = i.downloadFile,
        u = i.deleteFile,
        d = i.rmdirSync,
        f = (i.unzip, i.isOutOfStorage),
        h = !1,
        p = null,
        m = !1,
        _ = 0,
        v = /^https?:\/\/.*/,
        y = {
          cacheDir: "gamecaches",
          cachedFileName: "cacheList.json",
          cacheEnabled: !0,
          autoClear: !0,
          cacheInterval: 500,
          deleteInterval: 500,
          writeFileInterval: 2e3,
          outOfStorage: !1,
          tempFiles: null,
          cachedFiles: null,
          cacheQueue: {},
          version: "1.0",
          getCache: function(e) {
            return this.cachedFiles.has(e) ? this.cachedFiles.get(e).url : ""
          },
          getTemp: function(e) {
            return this.tempFiles.has(e) ? this.tempFiles.get(e) : ""
          },
          init: function() {
            this.cacheDir = "".concat(o(), "/").concat(this.cacheDir);
            var e = "".concat(this.cacheDir, "/").concat(this.cachedFileName),
              t = a(e);
            t instanceof Error || !t.version ? (t instanceof Error || d(this.cacheDir, !0), this.cachedFiles = new cc.AssetManager.Cache, r(this.cacheDir, !0), c(e, JSON.stringify({
              files: this.cachedFiles._map,
              version: this.version
            }), "utf8")) : this.cachedFiles = new cc.AssetManager.Cache(t.files), this.tempFiles = new cc.AssetManager.Cache
          },
          updateLastTime: function(e) {
            this.cachedFiles.has(e) && (this.cachedFiles.get(e).lastTime = Date.now())
          },
          _write: function() {
            p = null, c("".concat(this.cacheDir, "/").concat(this.cachedFileName), JSON.stringify({
              files: this.cachedFiles._map,
              version: this.version
            }), "utf8")
          },
          writeCacheFile: function() {
            p || (p = setTimeout(this._write.bind(this), this.writeFileInterval))
          },
          _cache: function() {
            h = !1;
            var e = this,
              t = "";
            for (var n in this.cacheQueue) {
              t = n;
              break
            }
            if (t) {
              var i = this.cacheQueue[t],
                o = i.srcUrl,
                a = i.isCopy,
                r = i.cacheBundleRoot,
                c = Date.now().toString(),
                u = "";
              u = r ? "".concat(this.cacheDir, "/").concat(r, "/").concat(c).concat(_++).concat(cc.path.extname(t)) : "".concat(this.cacheDir, "/").concat(c).concat(_++).concat(cc.path.extname(t)), a ? s(o, u, d) : l(o, u, null, d)
            }

            function d(n) {
              if (n) {
                if (f(n.message)) return e.outOfStorage = !0, void(e.autoClear && e.clearLRU())
              } else e.cachedFiles.add(t, {
                bundle: r,
                url: u,
                lastTime: c
              }), e.writeCacheFile();
              delete e.cacheQueue[t], cc.js.isEmptyObject(e.cacheQueue) || h || (h = !0, setTimeout(e._cache.bind(e), e.cacheInterval))
            }
          },
          cacheFile: function(e, t, n, i, o) {
            !(n = void 0 !== n ? n : this.cacheEnabled) || this.cacheQueue[e] || this.cachedFiles.has(e) || (this.cacheQueue[e] = {
              srcUrl: t,
              cacheBundleRoot: i,
              isCopy: o
            }, h || this.outOfStorage || (h = !0, setTimeout(this._cache.bind(this), this.cacheInterval)))
          },
          clearCache: function() {
            var e = this;
            d(this.cacheDir, !0), this.cachedFiles = new cc.AssetManager.Cache, r(this.cacheDir, !0), this.outOfStorage = !1, clearTimeout(p), this._write(), cc.assetManager.bundles.forEach((function(t) {
              v.test(t.base) && e.makeBundleFolder(t.name)
            }))
          },
          clearLRU: function() {
            if (!m) {
              m = !0;
              var e = [],
                t = this;
              this.cachedFiles.forEach((function(n, i) {
                t._isZipFile(i) && cc.assetManager.bundles.find((function(e) {
                  return -1 !== e.base.indexOf(n.url)
                })) || e.push({
                  originUrl: i,
                  url: n.url,
                  lastTime: n.lastTime
                })
              })), e.sort((function(e, t) {
                return e.lastTime - t.lastTime
              })), e.length < 3 ? console.warn("Insufficient storage, cleaning now") : e.length = Math.floor(e.length / 3);
              for (var n = 0, i = e.length; n < i; n++) {
                var o = "".concat(cc.assetManager.utils.getUuidFromURL(e[n].originUrl), "@native");
                cc.assetManager.files.remove(o), this.cachedFiles.remove(e[n].originUrl)
              }
              clearTimeout(p), this._write(), setTimeout((function n() {
                var i = e.pop();
                t._removePathOrFile(i.originUrl, i.url), e.length > 0 ? setTimeout(n, t.deleteInterval) : m = !1
              }), t.deleteInterval)
            }
          },
          removeCache: function(e) {
            if (this.cachedFiles.has(e)) {
              var t = this.cachedFiles.remove(e).url;
              clearTimeout(p), this._write(), this._removePathOrFile(e, t)
            }
          },
          _removePathOrFile: function(e, t) {
            this._isZipFile(e) ? this._isZipFile(t) ? u(t, this._deleteFileCB.bind(this)) : (d(t, !0), this._deleteFileCB()) : u(t, this._deleteFileCB.bind(this))
          },
          _deleteFileCB: function(e) {
            e || (this.outOfStorage = !1)
          },
          makeBundleFolder: function(e) {
            r("".concat(this.cacheDir, "/").concat(e), !0)
          },
          _isZipFile: function(e) {
            return ".zip" === e.slice(-4)
          }
        };
      cc.assetManager.cacheManager = t.exports = y
    }, {}],
    4: [function(e, t, n) {
      e("./Editbox"), e("./AssetManager")
    }, {
      "./AssetManager": 1,
      "./Editbox": 2
    }],
    5: [function(e, t, n) {
      function i(e) {
        return (i = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
          return typeof e
        } : function(e) {
          return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
        })(e)
      }

      function o(e, t) {
        for (var n = 0; n < t.length; n++) {
          var o = t[n];
          o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, "symbol" === i(a = function(e, t) {
            if ("object" !== i(e) || null === e) return e;
            var n = e[Symbol.toPrimitive];
            if (void 0 !== n) {
              var o = n.call(e, t);
              if ("object" !== i(o)) return o;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(e)
          }(o.key, "string")) ? a : String(a), o)
        }
        var a
      }

      function a(e, t) {
        return (a = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
          return e.__proto__ = t, e
        })(e, t)
      }

      function r(e) {
        var t = function() {
          if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
          if (Reflect.construct.sham) return !1;
          if ("function" == typeof Proxy) return !0;
          try {
            return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
          } catch (e) {
            return !1
          }
        }();
        return function() {
          var n, o = c(e);
          if (t) {
            var a = c(this).constructor;
            n = Reflect.construct(o, arguments, a)
          } else n = o.apply(this, arguments);
          return function(e, t) {
            if (t && ("object" === i(t) || "function" == typeof t)) return t;
            if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
            return function(e) {
              if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return e
            }(e)
          }(this, n)
        }
      }

      function c(e) {
        return (c = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
          return e.__proto__ || Object.getPrototypeOf(e)
        })(e)
      }
      if (cc.internal.VideoPlayer) {
        var s = cc.internal.VideoPlayer.EventType,
          l = cc.mat4(),
          u = new cc.Vec3,
          d = new cc.Vec3,
          f = wx.getSystemInfoSync().pixelRatio;
        cc.internal.VideoPlayerImplManager.getImpl = function(e) {
          return new h(e)
        };
        var h = function(e) {
          ! function(e, t) {
            if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function");
            e.prototype = Object.create(t && t.prototype, {
              constructor: {
                value: e,
                writable: !0,
                configurable: !0
              }
            }), Object.defineProperty(e, "prototype", {
              writable: !1
            }), t && a(e, t)
          }(c, cc.internal.VideoPlayerImpl);
          var t, n, i = r(c);

          function c(e) {
            return function(e, t) {
              if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }(this, c), i.call(this, e)
          }
          return t = c, (n = [{
            key: "syncClip",
            value: function(e) {
              this.removeVideoPlayer(), e && this.createVideoPlayer(e._nativeAsset)
            }
          }, {
            key: "syncURL",
            value: function(e) {
              this.removeVideoPlayer(), e && this.createVideoPlayer(e)
            }
          }, {
            key: "onCanplay",
            value: function() {
              this._loaded || (this._loaded = !0, this.setVisible(this._visible), this.dispatchEvent(s.READY_TO_PLAY), this.delayedPlay())
            }
          }, {
            key: "_bindEvent",
            value: function() {
              var e = this._video,
                t = this;
              e && (e.onPlay((function() {
                t._video === e && (t._playing = !0, t.dispatchEvent(s.PLAYING))
              })), e.onEnded((function() {
                t._video === e && (t._playing = !1, t._currentTime = t._duration, t.dispatchEvent(s.COMPLETED))
              })), e.onPause((function() {
                t._video === e && (t._playing = !1, t.dispatchEvent(s.PAUSED))
              })), e.onTimeUpdate((function(e) {
                t._duration = e.duration, t._currentTime = e.position
              })))
            }
          }, {
            key: "_unbindEvent",
            value: function() {
              var e = this._video;
              e && (e.offPlay(), e.offEnded(), e.offPause(), e.offTimeUpdate())
            }
          }, {
            key: "createVideoPlayer",
            value: function(e) {
              __globalAdapter.createVideo ? (this._video || (this._video = __globalAdapter.createVideo(), this._video.showCenterPlayBtn = !1, this._video.controls = !1, this._duration = 0, this._currentTime = 0, this._loaded = !1, this.setVisible(this._visible), this._bindEvent(), this._forceUpdate = !0), this.setURL(e), this._forceUpdate = !0) : console.warn("VideoPlayer not supported")
            }
          }, {
            key: "setURL",
            value: function(e) {
              var t = this._video;
              if (t && t.src !== e) {
                t.stop(), this._unbindEvent(), t.autoplay = !0, t.src = e, t.muted = !0;
                var n = this;
                this._loaded = !1, t.onPlay((function() {
                  t.offPlay(), n._bindEvent(), t.stop(), t.muted = !1, n._loaded = !0, n._playing = !1, n._currentTime = 0, n.dispatchEvent(s.READY_TO_PLAY), t.autoplay = !1
                }))
              }
            }
          }, {
            key: "removeVideoPlayer",
            value: function() {
              var e = this.video;
              e && (e.stop(), e.destroy(), this._playing = !1, this._loaded = !1, this._loadedMeta = !1, this._ignorePause = !1, this._cachedCurrentTime = 0, this._video = null)
            }
          }, {
            key: "setVisible",
            value: function(e) {
              var t = this._video;
              t && this._visible !== e && (t.width = e && this._actualWidth || 0, this._visible = e)
            }
          }, {
            key: "getDuration",
            value: function() {
              return this.duration()
            }
          }, {
            key: "duration",
            value: function() {
              return this._duration
            }
          }, {
            key: "syncPlaybackRate",
            value: function(e) {
              var t = this._video;
              t && e !== t.playbackRate && (.5 === e | .8 === e | 1 === e | 1.25 === e | 1.5 === e ? t.playbackRate = e : console.warn("The platform does not support this PlaybackRate!"))
            }
          }, {
            key: "syncVolume",
            value: function() {
              console.warn("The platform does not support")
            }
          }, {
            key: "syncMute",
            value: function(e) {
              var t = this._video;
              t && t.muted !== e && (t.muted = e)
            }
          }, {
            key: "syncLoop",
            value: function(e) {
              var t = this._video;
              t && t.loop !== e && (t.loop = e)
            }
          }, {
            key: "syncStayOnBottom",
            value: function() {
              console.warn("The platform does not support")
            }
          }, {
            key: "getCurrentTime",
            value: function() {
              return this.video ? this.currentTime() : -1
            }
          }, {
            key: "currentTime",
            value: function() {
              return this._currentTime
            }
          }, {
            key: "seekTo",
            value: function(e) {
              var t = this._video;
              t && this._loaded && t.seek(e)
            }
          }, {
            key: "disable",
            value: function(e) {
              this._video && (e || this._video.pause(), this.setVisible(!1), this._visible = !1)
            }
          }, {
            key: "enable",
            value: function() {
              this._video && (this.setVisible(!0), this._visible = !0)
            }
          }, {
            key: "canPlay",
            value: function() {
              this._video.play(), this.syncCurrentTime()
            }
          }, {
            key: "resume",
            value: function() {
              var e = this._video;
              !this._playing && e && e.play()
            }
          }, {
            key: "pause",
            value: function() {
              var e = this._video;
              this._playing && e && e.pause()
            }
          }, {
            key: "stop",
            value: function() {
              var e = this,
                t = this._video;
              t && this._visible && (this._playing || t.play(), t.stop().then((function(t) {
                !t.errMsg || t.errMsg.includes("ok") ? (e._currentTime = 0, e._playing = !1, e.dispatchEvent(s.STOPPED)) : console.error("failed to stop video player")
              })))
            }
          }, {
            key: "canFullScreen",
            value: function(e) {
              this._video && this.setFullScreenEnabled(e)
            }
          }, {
            key: "setFullScreenEnabled",
            value: function(e) {
              var t = this._video;
              t && this._fullScreenEnabled !== e && (e ? t.requestFullScreen() : t.exitFullScreen(), this._fullScreenEnabled = e)
            }
          }, {
            key: "syncKeepAspectRatio",
            value: function(e) {
              console.warn("On wechat game videoPlayer is always keep the aspect ratio")
            }
          }, {
            key: "syncMatrix",
            value: function() {
              if (this._video && this._component && this._uiTrans) {
                var e = this.UICamera;
                if (e) {
                  this._component.node.getWorldMatrix(l);
                  var t = this._uiTrans.contentSize,
                    n = t.width,
                    i = t.height;
                  if (this._forceUpdate || this._m00 !== l.m00 || this._m01 !== l.m01 || this._m04 !== l.m04 || this._m05 !== l.m05 || this._m12 !== l.m12 || this._m13 !== l.m13 || this._w !== n || this._h !== i) {
                    this._m00 = l.m00, this._m01 = l.m01, this._m04 = l.m04, this._m05 = l.m05, this._m12 = l.m12, this._m13 = l.m13, this._w = n, this._h = i;
                    var o = cc.game.canvas.height,
                      a = this._uiTrans.anchorPoint;
                    cc.Vec3.set(u, -a.x * this._w, (1 - a.y) * this._h, 0), cc.Vec3.set(d, (1 - a.x) * this._w, -a.y * this._h, 0), cc.Vec3.transformMat4(u, u, l), cc.Vec3.transformMat4(d, d, l), e.worldToScreen(u, u), e.worldToScreen(d, d);
                    var r = d.x - u.x,
                      c = u.y - d.y;
                    this._video.x = u.x / f, this._video.y = (o - u.y) / f, this._actualWidth = this._video.width = r / f, this._video.height = c / f, this._forceUpdate = !1
                  }
                }
              }
            }
          }]) && o(t.prototype, n), Object.defineProperty(t, "prototype", {
            writable: !1
          }), c
        }()
      }
    }, {}],
    6: [function(e, t, n) {
      e("../../../../common/engine/index"), e("./VideoPlayer"), e("./sprite-frame")
    }, {
      "../../../../common/engine/index": 4,
      "./VideoPlayer": 5,
      "./sprite-frame": 7
    }],
    7: [function(e, t, n) {
      cc.SpriteFrame && (cc.SpriteFrame.prototype._checkPackable = function() {
        var e = cc.internal.dynamicAtlasManager;
        if (e) {
          var t = this._texture;
          if (t instanceof cc.Texture2D && !t.isCompressed) {
            var n = this.width,
              i = this.height;
            !t.image || n > e.maxFrameSize || i > e.maxFrameSize ? this._packable = !1 : t.image && t.image.getContext && (this._packable = !0)
          } else this._packable = !1
        }
      })
    }, {}]
  }, {}, [6]);