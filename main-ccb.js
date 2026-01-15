var e, t, n, r, i, o, s = require("./@babel/runtime/helpers/typeof"),
  a = window.__reflect = function(e, t, n) {
    var r = e.constructor;
    r || console.error(1003, "classDefinition"), r.prototype || console.error(1012, "classDefinition"), void 0 === t && console.error(1003, "className");
    var i = r.prototype;
    Object.defineProperty(i, "__class__", {
      value: t,
      enumerable: !1,
      writable: !0
    });
    var o = [t];
    n && (o = o.concat(n));
    var s = i.__types__;
    if (i.__types__)
      for (var a = s.length, u = 0; u < a; u++) {
        var f = s[u]; - 1 == o.indexOf(f) && o.push(f)
      }
    Object.defineProperty(i, "__types__", {
      value: o,
      enumerable: !1,
      writable: !0
    })
  };
window.__extends = function(e, t) {
  for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);

  function r() {
    this.constructor = e
  }
  e.prototype = null === t ? Object.create(t) : (r.prototype = t.prototype, new r)
}, window.__decorate = function(e, t, n, r) {
  var i, o = arguments.length,
    a = o < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, n) : r;
  if ("object" == ("undefined" == typeof Reflect ? "undefined" : s(Reflect)) && "function" == typeof Reflect.decorate) a = Reflect.decorate(e, t, n, r);
  else
    for (var u = e.length - 1; u >= 0; u--)(i = e[u]) && (a = (o < 3 ? i(a) : o > 3 ? i(t, n, a) : i(t, n)) || a);
  return o > 3 && a && Object.defineProperty(t, n, a), a
};
window.self = window,
  function(e) {
    e.$require = function(e) {
      0 == e.indexOf("/") ? e = e.substring(1) : 0 == e.indexOf("./") && e.substring(2), require("./" + e)
    }, e.isJsb = !window.__isMg__ && "undefined" != typeof jsb, e.MG = null;
    var t = null;
    Object.defineProperty(e, "mgFS", {
      get: function() {
        return e.isMG ? (t || (t = e.MG.getFileSystemManager()), t) : null
      }
    }), Object.defineProperty(e, "isMG", {
      get: function() {
        return !e.isJsb && !!e.MG
      }
    }), Object.defineProperty(e, "trustPlatformCache", {
      get: function() {
        return !(!window.__isTaobaoMG__ || !window.__trustPlatformCache__)
      }
    }), e.dontPreloadRes = !1;
    var n = function() {};

    function r(t) {
      e.error = console.error.bind(console), e.warn = console.warn.bind(console), e.info = console.info.bind(console), e.log = console.log.bind(console), e.debug = console.debug.bind(console), t >= 1 && (e.debug = n), t >= 2 && (e.log = n), t >= 3 && (e.info = n), t >= 4 && (e.warn = n)
    }
    e.initLogger = r, r(3), e.createEmitter = function() {
      return {
        _eventMap: {},
        emit: function(e) {
          for (var t = [], n = 1; n < arguments.length; n++) t[n - 1] = arguments[n];
          var r = this._eventMap,
            i = r[e];
          if (i) {
            for (var o = !1, s = 0, a = i.length; s < a; s++) {
              var u = i[s];
              u ? u[0].apply(u[1], t) : o = !0
            }
            if (o) {
              for (s = i.length - 1; s >= 0; s--) i[s] || i.splice(s, 1);
              i.length || delete r[e]
            }
          }
        },
        on: function(e, t, n) {
          if (t) {
            for (var r = this._eventMap, i = r[e] = r[e] || [], o = 0, s = i.length; o < s; o++) {
              var a = i[o];
              if (a[0] == t && a[1] == n) return
            }
            i.push([t, n])
          }
        },
        off: function(e, t, n) {
          var r = this._eventMap[e];
          if (r)
            for (var i = r.length - 1; i >= 0; i--) {
              var o = r[i];
              o[0] == t && o[1] == n && (r[i] = null)
            }
        },
        offAll: function(e) {
          var t = this._eventMap;
          for (var n in t)
            if (!e || n == e) {
              var r = t[n];
              if (r)
                for (var i = 0, o = r.length; i < o; i++) r[i] = null
            }
        },
        offCtx: function(e) {
          for (var t in this._eventMap, this._eventMap)
            for (var n = this._eventMap[t], r = n.length - 1; r >= 0; r--) n[r][1] == e && (n[r] = null)
        }
      }
    }, e.emitter = {
      _eventMap: {},
      emit: function(e) {
        for (var t = [], n = 1; n < arguments.length; n++) t[n - 1] = arguments[n];
        var r = this._eventMap,
          i = r[e];
        if (i) {
          for (var o = !1, s = 0, a = i.length; s < a; s++) {
            var u = i[s];
            u ? u[0].apply(u[1], t) : o = !0
          }
          if (o) {
            for (s = i.length - 1; s >= 0; s--) i[s] || i.splice(s, 1);
            i.length || delete r[e]
          }
        }
      },
      on: function(e, t, n) {
        if (t) {
          for (var r = this._eventMap, i = r[e] = r[e] || [], o = 0, s = i.length; o < s; o++) {
            var a = i[o];
            if (a[0] == t && a[1] == n) return
          }
          i.push([t, n])
        }
      },
      off: function(e, t, n) {
        var r = this._eventMap[e];
        if (r)
          for (var i = r.length - 1; i >= 0; i--) {
            var o = r[i];
            o[0] == t && o[1] == n && (r[i] = null)
          }
      },
      offAll: function(e) {
        var t = this._eventMap;
        for (var n in t)
          if (!e || n == e) {
            var r = t[n];
            if (r)
              for (var i = 0, o = r.length; i < o; i++) r[i] = null
          }
      },
      offCtx: function(e) {
        for (var t in this._eventMap, this._eventMap)
          for (var n = this._eventMap[t], r = n.length - 1; r >= 0; r--) n[r][1] == e && (n[r] = null)
      }
    }, e.EVT = {
      FETCH_FAILED: "FETCH_FAILED",
      PLEASE_CHECK_NET: "PLEASE_CHECK_NET"
    }, e._platformMap = {
      0: "windows",
      1: "linux",
      2: "mac",
      3: "android",
      4: "ios",
      5: "ipad",
      6: "ohos",
      7: "openharmony",
      8: "qnx",
      90: "web-mobile",
      91: "devtools"
    }, e.__imports = [
      ["cc", "./src/cocos-js/"],
      ["_virtual_cc", "./src/cocos-js/"],
      ["bundle", "./src/chunks/"]
    ];
    var i = "abcdefghijklmnopqrstuvwxyz";

    function o(e, t) {
      var n = Math.random(),
        r = t - e + 1,
        i = e - 1 + Math.ceil(n * r);
      return Math.max(0, Math.min(i, t))
    }

    function s() {
      var t = e.isJsb ? __getPlatform() : 90;
      return e._platformMap[t] || t + ""
    }
    if (e.rand = o, e.randStr = function(e) {
        for (var t = "", n = i.length, r = 0; r < e; r++) {
          var s = Math.floor(o(0, n - 1));
          t += i[s %= n]
        }
        return t
      }, e.getPlatform = s, e.createCache = function() {
        return {
          _map: {},
          _count: 0,
          add: function(e, t) {
            this.has(e) || this._count++, this._map[e] = t
          },
          get: function(e) {
            return this._map[e]
          },
          has: function(e) {
            return e in this._map
          },
          remove: function(e) {
            var t = this._map[e];
            return this.has(e) && this._count--, delete this._map[e], t
          },
          clear: function() {
            this._map = {}, this._count = 0
          },
          forEach: function(e) {
            var t = this._map;
            for (var n in t) e(t[n], n)
          },
          find: function(e) {
            var t = this._map;
            for (var n in t)
              if (e(t[n], n)) return t[n];
            return null
          },
          getCount: function() {
            return this._count
          }
        }
      }, e.subPackages = null, e.loadSubPackage = function(t, n) {
        if (!e.isMG || !e.MG.loadSubpackage) return n();
        if (!e.subPackages || e.subPackages.indexOf(t) < 0) return e.error("SubPackage [" + t + "] not exists!"), n();
        var r = {
          success: function(e) {
            n()
          },
          fail: function(r) {
            e.error(r), n(new Error("Load subPackage [" + t + "] failed!"))
          }
        };
        r[window.__mgSubPackageNameKey__ || "name"] = t, e.MG.loadSubpackage(r)
      }, e.isJsb && "openharmony" == s()) {
      var a = jsb;
      Object.defineProperty(a, "reflection", {
        get: function() {
          return void 0 !== a.__bridge || (globalThis.JavaScriptArkTsBridge ? a.__bridge = new globalThis.JavaScriptArkTsBridge : a.__bridge = null), a.__bridge
        },
        enumerable: !0,
        configurable: !0,
        set: function(e) {
          a.__bridge = e
        }
      })
    }
  }((o = window.CCB = window.CCB || {}) || (o = {})),
  function(e) {
    var t = function() {
      function e() {
        this._handlerMap = {}
      }
      return e.prototype.register = function(e, t) {
        this._handlerMap[e] = t
      }, e.prototype.run = function(e, t) {
        var n = this._handlerMap[e];
        return !!n && (n(t), !0)
      }, e
    }();
    a(t.prototype, "MethodMgr");
    var n = function() {
      function e() {}
      return e.prototype.sendToNative = function(e, t) {
        var n = "JsbBridge_callByScript##" + (null == e ? "" : e) + "@" + (null == t ? "" : t);
        try {
          jsb.reflection.callStaticMethod("entry/src/main/ets/cocos/MethodBridge", "callNativeMethod", n, !0)
        } catch (e) {
          console.error(e)
        }
      }, e
    }();
    a(n.prototype, "ScriptNativeBridge"), e.isJsb && (window.__methodMgr || (window.__methodMgr = new t), e.isJsb && !globalThis.ScriptNativeBridge && "openharmony" == e.getPlatform() && (globalThis.ScriptNativeBridge = n, window.__methodMgr.register("JsbBridge_callByNative", (function(e) {
      var t = e.indexOf("@"),
        n = t < 0 ? e : e.substring(0, t),
        r = t < 0 ? "" : e.substring(t + 1),
        i = jsb.bridge;
      i && i.onNative && i.onNative(n, r)
    }))))
  }(o || (o = {})), e = o || (o = {}), t = e.isJsb && jsb.fileUtils, n = e.createCache(), r = null, i = "", e.fsAdapter = {
    _wPath: null,
    _rPath: null,
    _staticMap: {},
    _tmpPathMap: {},
    setStaticMap: function(e, t) {
      if (e = e || {}, t)
        for (var n in e) this._staticMap[n] = e[n];
      else this._staticMap = e
    },
    isFullPath: function(e) {
      return !!(e && e.indexOf("://") > 0)
    },
    transPath: function(t, n) {
      if (t && !e.isJsb && e.MG && !this.isFullPath(t)) {
        if (n && this._tmpPathMap[t]) return this._tmpPathMap[t];
        t = this.getWritablePath() + "data/" + t
      }
      return t
    },
    getDataDir: function() {
      return this.getWritablePath() + "data/"
    },
    getWritablePath: function() {
      if (e.MG && this._wPath) return this._wPath;
      var n = null;
      return e.isJsb ? n = t.getWritablePath() : e.MG && (n = e.MG.env.USER_DATA_PATH), n && (n = n.replace(/[\/\\]+$/, "") + "/"), !e.isJsb && e.MG && (this._wPath = n), n
    },
    stat: function(t, n) {
      if (!e.isJsb && e.MG) {
        if (t = this.transPath(t), !e.mgFS.stat) {
          var r = {
            _isFile: !1,
            isFile: function() {
              return this._isFile
            },
            isDirectory: function() {
              return !this._isFile
            }
          };
          return window.__isTaobaoMG__ && 0 != t.indexOf(this.getWritablePath()) ? void e.mgFS.readFile({
            filePath: t,
            success: function() {
              r._isFile = !0, n(null, r)
            },
            fail: function() {
              n(null, r)
            }
          }) : void e.mgFS.getFileInfo({
            filePath: t,
            success: function() {
              r._isFile = !0, n(null, r)
            },
            fail: function() {
              n(null, r)
            }
          })
        }
        e.mgFS.stat({
          path: t,
          success: function(e) {
            n(null, e.stats)
          },
          fail: function(e) {
            var r = e.errMsg || e.errorMessage;
            console.warn("stat file failed: path: " + t + " message: " + r), n(new Error(r))
          }
        })
      } else n(new Error("Not support!"))
    },
    exists: function(n, r) {
      var i = window.__packageFileMap__;
      if (e.isJsb) r(t.isFileExist(n));
      else if (e.MG) {
        if (!this.isFullPath(n)) {
          if (i && i[n]) return r(!0);
          if (this._staticMap[n]) return r(!0);
          n = this.getWritablePath() + "data/" + n
        }
        if (!e.mgFS.access) return window.__isTaobaoMG__ && 0 != n.indexOf(this.getWritablePath()) ? void e.mgFS.readFile({
          filePath: n,
          success: function() {
            return r(!0)
          },
          fail: function() {
            return r(!1)
          }
        }) : void e.mgFS.getFileInfo({
          filePath: n,
          success: function() {
            return r(!0)
          },
          fail: function() {
            return r(!1)
          }
        });
        e.mgFS.access({
          path: n,
          success: function() {
            r(!0)
          },
          fail: function() {
            r(!1)
          }
        })
      } else r(!1)
    },
    existsDir: function(n, r) {
      if (e.isJsb) r(t.isDirectoryExist(n));
      else if (e.MG) {
        if (!e.mgFS.access) return r(!1);
        e.fsAdapter.exists(n, r)
      } else r(!1)
    },
    rm: function(n, r, i) {
      var o = this;
      n = this.transPath(n), o.exists(n, (function(s) {
        if (!s) return r();
        var a = function(e) {
          if (e && i) return console.error(e), r();
          r(e)
        };
        e.isJsb ? a(!0 === t.removeFile(n) ? null : new Error("Delete file failed: path: " + n)) : e.MG ? o._mg_unlink(n, a) : a(new Error("Not support!"))
      }))
    },
    _mg_unlink: function(t, n) {
      e.mgFS.unlink({
        filePath: t,
        success: function() {
          n()
        },
        fail: function(e) {
          var r = e.errMsg || e.errorMessage;
          console.warn("Delete file failed: path: " + t + " message: " + r), n(new Error(r))
        }
      })
    },
    save: function(t, n, r) {
      if (e.MG && e.mgFS.saveFile) {
        var i = {
          tempFilePath: t,
          filePath: n,
          success: function(e) {
            r()
          },
          fail: function(e) {
            var n = e.errMsg || e.errorMessage;
            console.warn("Save file failed: path: " + t + " message: " + n), r(new Error(n))
          }
        };
        e.mgFS.saveFile(i)
      } else e.fsAdapter.copy(t, n, r)
    },
    copy: function(t, n, r) {
      e.isJsb ? e.fsAdapter.rename(t, n, r) : e.MG ? e.mgFS.copyFile({
        srcPath: t,
        destPath: n,
        success: function() {
          r()
        },
        fail: function(e) {
          var n = e.errMsg || e.errorMessage;
          console.warn("Copy file failed: path: " + t + " message: " + n), r(new Error(n))
        }
      }) : r(new Error("Not support!"))
    },
    rename: function(n, r, i) {
      if (e.isJsb) {
        try {
          t.renameFile(n, r)
        } catch (e) {
          return i(e)
        }
        i()
      } else e.MG && e.mgFS.rename({
        oldPath: n,
        newPath: r,
        success: function(e) {
          i()
        },
        fail: function(e) {
          var t = e.errMsg || e.errorMessage;
          console.warn("Rename file [" + n + "] to [" + r + "] failed: " + t), i(new Error(t))
        }
      })
    },
    write: function(n, r, i, o) {
      if (e.isJsb) {
        try {
          "utf8" == i ? t.writeStringToFile(r, n) : t.writeDataToFile(r, n)
        } catch (e) {
          return o(e)
        }
        o()
      } else e.MG ? e.mgFS.writeFile({
        filePath: n,
        encoding: i,
        data: r,
        success: function() {
          o && o()
        },
        fail: function(e) {
          var t = e.errMsg || e.errorMessage;
          console.warn("Write file failed: path: " + n + " message: " + t), o && o(new Error(t))
        }
      }) : o(new Error("Not support!"))
    },
    read: function(n, r, i) {
      var o = function(t, o) {
          if (t) return i(t);
          if ("json" == r) try {
            o = JSON.parse(o)
          } catch (t) {
            return e.warn("Read json failed: path: " + n + " message: " + t.message), i(t)
          }
          i(null, o)
        },
        s = "json" == (r = r || "binary") ? "utf8" : r;
      e.isJsb ? o(null, "utf8" == s ? t.getStringFromFile(n) : t.getDataFromFile(n)) : e.MG ? (this.isFullPath(n) || this._staticMap[n] || (n = this.getWritablePath() + "data/" + n), e.mgFS.readFile({
        filePath: n,
        encoding: s,
        success: function(e) {
          o(null, e.data)
        },
        fail: function(e) {
          var t = e.errMsg || e.errorMessage;
          console.warn("Read file failed: path: " + n + " message: " + t), o(new Error(t), null)
        }
      })) : o(new Error("Not support!"))
    },
    readdir: function(n, r) {
      if (e.isJsb) {
        var i = null,
          o = null;
        try {
          i = t.listFiles(n);
          for (var s = [], a = 0, u = i.length; a < u; a++) {
            var f = i[a];
            0 == f.indexOf(n) && (f = f.substring(n.length)), "/" == f[0] && (f = f.substring(1)), f.indexOf("/") >= 0 || s.push(f)
          }
          i = s
        } catch (e) {
          console.error("Read dir failed: path: " + n + " message: " + e.message), o = new Error(e.message)
        }
        return r(o, i)
      }
      e.MG ? e.mgFS.readdir({
        dirPath: n,
        success: function(e) {
          r(null, e.files)
        },
        fail: function(e) {
          var t = e.errMsg || e.errorMessage;
          console.warn("Read directory failed: path: " + n + " message: " + t), r(new Error(t))
        }
      }) : r(new Error("Not support!"))
    },
    mkdir: function(n, r) {
      n = this.transPath(n), e.fsAdapter.existsDir(n, (function(i) {
        if (i) return r();
        e.isJsb ? (t.createDirectory(n), r()) : e.MG ? e.mgFS.mkdir({
          dirPath: n,
          recursive: !0,
          success: function() {
            r()
          },
          fail: function(e) {
            if (window.__isTaobaoMG__ && (10025 == e.error || "10025" == e.error)) return r();
            r(new Error("mkdir failed"))
          }
        }) : r(new Error("Not support!"))
      }))
    },
    rmdir: function(n, r, i) {
      n = this.transPath(n), e.fsAdapter.existsDir(n, (function(o) {
        if (!o && (!e.isMG || e.mgFS.access)) return r();
        var s = function(e) {
          if (e && i) return console.error(e), r();
          r(e)
        };
        e.isJsb ? (t.removeDirectory(n), s()) : e.MG ? e.mgFS.rmdir({
          dirPath: n,
          recursive: !0,
          success: function() {
            s()
          },
          fail: function() {
            s(new Error("rmdir failed"))
          }
        }) : s(new Error("Not support!"))
      }))
    },
    isStorageFull: !1,
    isStorageFullMsg: function(e) {
      return !!(e && e.indexOf("the maximum size of the file storage limit") >= 0)
    },
    download: function(t, o, s, a, u, f) {
      var c = this;
      if (e.isJsb) {
        n.add(t, {
          onProgress: a,
          onComplete: function(e, t) {
            if (e) return u(e);
            var n = {};
            o ? n.filePath = t : n.tempFilePath = t, u(null, n)
          }
        });
        var l = o;
        l || (l = i + "/" + performance.now() + e.PATH.extname(t)), r.createDownloadTask(t, l, s)
      } else if (e.MG) {
        var d = o,
          p = this._tmpPathMap;
        if (f || c.isStorageFull) {
          var h = d && p[d];
          if (h) return u(null, {
            tempFilePath: h
          });
          o = null
        }
        var g = {
          url: t,
          success: function(n) {
            console.log(n);
            var r = n.apFilePath;
            if (window.__isTaobaoMG__ && r) return o ? void c.copy(r, o, (function(e) {
              if (e) return console.error(e), u(null, {
                tempFilePath: r
              });
              delete p[d], u(null, {
                filePath: d
              })
            })) : void u(null, {
              tempFilePath: r
            });
            var i = n.tempFilePath,
              s = n.filePath;
            200 === n.statusCode ? (d && (i ? p[d] = i : delete p[d]), u(null, {
              tempFilePath: i,
              filePath: s
            })) : (s && e.fsAdapter.rm(s, (function() {}), !0), console.warn("Download file failed: path: " + t + " message: " + n.statusCode), u(new Error(n.statusCode), null))
          },
          fail: function(e) {
            var n = e.errMsg || e.errorMessage;
            console.warn("Download file failed: path: " + t + " message: " + n), c.isStorageFullMsg(n) && (c.isStorageFull = !0), u(new Error(n))
          }
        };
        o && (g.filePath = o), s && (g.header = s);
        var v = e.MG.downloadFile(g);
        a && v.onProgressUpdate && v.onProgressUpdate(a)
      } else u(new Error("[downloadFile] not support!"))
    },
    setSearchPaths: function(n) {
      e.isJsb && t.setSearchPaths(n)
    }
  }, e.isJsb && (r = new jsb.Downloader({
    countOfMaxProcessingTasks: 32,
    timeoutInSeconds: 30,
    tempFileNameSuffix: ".tmp"
  }), i = e.fsAdapter.getWritablePath() + "temp", !t.isDirectoryExist(i) && t.createDirectory(i), r.onSuccess = function(e) {
    if (n.has(e.requestURL)) {
      var t = n.remove(e.requestURL).onComplete;
      t && t(null, e.storagePath)
    }
  }, r.onError = function(e, t, r, i) {
    if (n.has(e.requestURL)) {
      var o = n.remove(e.requestURL).onComplete;
      console.error("Download file failed: path: " + e.requestURL + " message: " + i + ", " + t), o(new Error(i), null)
    }
  }, r.onProgress = function(e, t, r, i) {
    if (n.has(e.requestURL)) {
      var o = n.get(e.requestURL).onProgress;
      o && o(r, i)
    }
  }), (e.isJsb || e.MG) && (window.__fsAdapter = e.fsAdapter),
  function(e) {
    var t = function() {
      function e() {
        this._handlerMap = {}
      }
      return e.prototype._getHandler = function(e) {
        var t = this._handlerMap[e];
        if (!t) throw new Error("没有找到对应的处理器: " + e);
        return t
      }, e.prototype.decode = function(e) {
        var t = e.indexOf("@");
        if (t < 0) return e;
        var n = e.substring(0, t);
        return this._getHandler(n).decode(e.substring(t + 1))
      }, e.prototype.registerHandler = function(e, t) {
        this._handlerMap[e] = t
      }, e
    }();
    e.StrCompiler = t, a(t.prototype, "CCB.StrCompiler"), e.strCompiler = new t;
    var n = function() {
      function e() {}
      return e.prototype.decode = function(e) {
        for (var t = [], n = e.length, r = Math.ceil(n / 2), i = r, o = 0; o < n; o++) {
          var s = e[o];
          i > 0 ? t[2 * o] = s : t[2 * (o - r) + 1] = s, i--
        }
        return t.join("")
      }, e
    }();
    e.StrCompilerHandler_OddAndEven = n, a(n.prototype, "CCB.StrCompilerHandler_OddAndEven"), e.strCompiler.registerHandler("a", new n)
  }(o || (o = {})),
  function(e) {
    var t = "download",
      n = "getIndexInfo",
      r = "fetchRes",
      i = "fetchBaseScripts",
      o = "boot";
    e.phases = [n, i, r, o];
    var u, f, c, l = "begin",
      d = "success",
      p = null,
      h = null,
      g = null,
      v = null;

    function m(e) {
      p = e
    }

    function _(e) {
      h = e
    }

    function b(e) {
      g = e
    }

    function y(e) {
      v = e
    }

    function M(e) {
      u = e
    }

    function w(e) {
      c = e
    }

    function I(t) {
      e.isJsb || e.isMG ? function(t) {
        ! function(t) {
          ! function(t) {
            var n = e.fsAdapter.getDataDir() + "assets/",
              r = [],
              i = [];
            e.fsAdapter.readdir(n, (function(o, s) {
              if (o) return t(o);
              for (var a = 0, u = s.length; a < u; a++) {
                var f = s[a];
                f.indexOf(".") < 0 && i.push(f)
              }
              B.limit(i, 5, (function(t, i, o) {
                e.fsAdapter.readdir(n + t, (function(n, i) {
                  if (n) return e.error(n), o();
                  for (var s = 0, a = i.length; s < a && !(r.indexOf(t) >= 0); s++) {
                    var u = i[s];
                    if ("native" == u || "import" == u || u.match(/^config.[a-z0-9]+.json$/i) || u.match(/^index.[a-z0-9]+.js$/i)) {
                      r.push(t);
                      break
                    }
                  }
                  o()
                }))
              }), (function(e) {
                t(null, r)
              }))
            }))
          }((function(n, r) {
            r = r || [];
            for (var i = [], o = [], s = e.indexInfo.bundleVers || {}, a = 0, u = r.length; a < u; a++) {
              var f = r[a];
              "internal" != f && "main" != f && "resources" != f && (s[f] ? o.push(f) : i.push(f))
            }
            t(null, {
              wastes: i,
              extensions: o
            })
          }))
        }((function(n, r) {
          ! function(t, n) {
            t = t || [], B.limit(t, 5, (function(t, n, r) {
              V("assets/" + t, {
                count: 999999
              }, (function(t) {
                t && e.error(t), r()
              }))
            }), (function() {
              n()
            }))
          }(r && r.wastes, (function() {
            t(null, r && r.extensions || [])
          }))
        }))
      }((function(n, i) {
        n && e.error(n),
          function t(n, r, i, o) {
            var s = [],
              a = [];
            ! function(t, n, r) {
              var i = e.indexInfo,
                o = e.debugJsInfo,
                s = i.list || [],
                a = i.modules,
                u = o.cdn,
                f = o.jsList;
              e.$put2FetchList(s, t, null, (function(i) {
                if (u && f && f.length) {
                  for (var o = 0, s = f.length; o < s; o++) n.push(f[o]);
                  r()
                } else a && a.length ? e.$put2FetchList(a, t, (function(e) {
                  return A(e, !0)
                }), r) : r()
              }))
            }(s, a, (function() {
              e.$doFetch(n, r, i, s, a, (function(e, n, r, i) {
                t(e, n, r, i)
              }), o)
            }))
          }(e.isMG, r, i, t)
      })) : (S(r, {
        cur: 0,
        total: 0
      }, !0)({}), t())
    }

    function P(t, n) {
      var r = n && n.step;
      if (r) {
        try {
          e.reporter.emit("action", t, n)
        } catch (t) {
          e.error(t)
        }
        try {
          if (e.phases.indexOf(t) < 0) return;
          if (r != l && r != d) return;
          var i = n.total || 1,
            o = 0;
          "ing" == r ? o = n.curCount || 0 : r == d && (o = i), e.runProgress(t, o, i)
        } catch (t) {
          e.error(t)
        }
      }
    }

    function S(t, n, r, i) {
      var o = !1;
      n = n || {};
      try {
        n.step = l, P(t, n)
      } catch (t) {
        e.error(t)
      }
      var s = function(e, r) {
        if (!o && (o = !0, arguments.length > 1)) {
          var i = {};
          for (var s in n) i[s] = n[s];
          if (e)
            for (var s in e) i[s] = e[s];
          delete i.step, C(t, i, r)
        }
      };
      return s.ing = function(e) {}, s
    }

    function C(t, n, r) {
      try {
        (n = n || {}).step || (n.step = r ? "fail" : d), r && !n.reason && (n.reason = r), P(t, n)
      } catch (t) {
        e.error(t)
      }
    }

    function j(t, n) {
      try {
        (n = n || {}).step || (n.step = "retry"), P(t, n)
      } catch (t) {
        e.error(t)
      }
    }

    function x(t) {
      return (e.indexInfo.config || {})[t]
    }

    function E(e) {
      return !!x(e)
    }

    function F() {
      return e.entryInfo.cdnList
    }

    function A(t, n) {
      var r = e.indexInfo.moduleVerMap || {},
        i = e.indexInfo.moduleJscVerMap || {},
        o = e.jscEnabled && !!i[t],
        s = o ? i[t] : "",
        a = "assets/scripts/frameworks/" + t + "/bin/" + t + ((s = s || r[t]) ? "." + s : "") + (o ? ".jsc" : ".js");
      return n && (a = "src/" + a), a
    }

    function J(e, t, n, r) {
      var i = !1,
        o = function(e, t) {
          i || (i = !0, n ? n.apply(r, arguments) : e && console.error(e), n = null, r = null)
        };
      try {
        var s = [].concat(t);
        return s.push(o), e.apply(null, s)
      } catch (e) {
        if (i) throw e;
        return void o(e)
      }
    }
    e.setEntryGetter = m, e.setIndexJsonGetter = _, e.setErrHandler = b, e.handleErr = function(e) {
      g(e)
    }, e.setProgressHandler = y, e.runProgress = function(e, t, n, r) {
      console.log("progress: ", e, t, n, JSON.stringify(r)), v && v(e, t, n, r || {})
    }, e.setResListHandler = M, e.setBooter = function(e) {
      f = e
    }, e.setCanvasHandler = function(t) {
      e._canvasHandler = t
    }, e.onBeforeInitApp = function(t) {
      e._onBeforeInitApp = t
    }, e.onAfterStartApp = function(t) {
      e._onAfterStartApp = t
    }, e.onBeforeBundle = function(t) {
      e._onBeforeBundle = t
    }, e.setPlatformOpenIdCodeGetter = w, e.isSetXXTEAKeyEnabled = !(!e.isJsb || !jsb.setXXTEAKey), e.jscEnabled = !1, e.$loadRes = I, e.$runBeforeBundle = function(t) {
      I((function(n) {
        return n ? t(n) : e._onBeforeBundle ? void e._onBeforeBundle(t) : t()
      }))
    }, w((function(t) {
      e.MG.login({
        success: function(e) {
          e.code ? t(null, e.code) : t(e.errMsg || "Failed")
        },
        fail: function(e) {
          t(e || "Failed")
        }
      })
    })), e.reporter = e.createEmitter(), e.reportBegin = S, e.reportEnd = C, e.reportRetry = j, e.get = x, e.is = E, e.urlParam = {}, e.entryInfo = {
      param: {}
    }, e.appInfo = {}, e.indexInfo = {}, e.debugJsInfo = {}, e.getCdnList = F, e.getImportMap = function() {
      for (var t = e.indexInfo, n = t.imports || e.__imports, r = {
          imports: {}
        }, i = t.verMap || {}, o = t.jscVerMap || {}, s = 0, a = n.length; s < a; s++) {
        var u = n[s],
          f = u[0],
          c = u[1],
          l = e.jscEnabled ? o[f] : null,
          d = l || i[f],
          p = l ? ".jsc" : ".js";
        r.imports[f] = c + f + (d ? "." + d : "") + p
      }
      return r
    }, e.getRequirePath = function(t) {
      var n = e.indexInfo.verMap || {},
        r = e.indexInfo.jscVerMap || {},
        i = t.split("/"),
        o = i.pop(),
        s = o.split("."),
        a = "." + s.pop();
      o = s.join(".");
      var u = e.jscEnabled && !!r[o],
        f = u ? r[o] : "";
      f = f || n[o];
      var c = u ? ".jsc" : a;
      return i.push(o + (f ? "." + f : "") + c), i.join("/")
    }, e.getModuleJsPath = A, e.getOverrideSettings = function() {
      var t = e.indexInfo,
        n = {
          engine: {
            platform: e.getPlatform()
          },
          assets: {
            retryCount: x("retryCount") || 3,
            servers: F(),
            bundleVers: t.bundleVers || {},
            bundleConfigVers: t.bundleConfigVers || {},
            bundleJscVers: t.bundleJscVers || {}
          },
          scripting: {
            scriptPackages: t.scriptPackages || ["bundle"]
          },
          profiling: {
            showFPS: !!E("showFPS")
          }
        },
        r = e.debugJsInfo.cdn,
        i = e.debugJsInfo.jsList,
        o = t.modules;
      if (r && i && i.length) {
        for (var s = [], a = 0, u = i.length; a < u; a++) s.push("assets/_dev_/scripts/" + i[a]);
        n.plugins = {
          jsList: s
        }
      } else if (o && o.length) {
        s = [], e.entryInfo.isDev;
        var f = t.devModuleMap || {};
        for (a = 0, u = o.length; a < u; a++) {
          var c = o[a];
          f[c] || s.push(A(c))
        }
        n.plugins = {
          jsList: s
        }
      }
      var l = t.overrideSettings || {};
      for (var d in l) "platform" !== d && (n[d] = l[d]);
      return n
    }, e.runFunc = J;
    var O, B, T, k = function() {
      function t() {
        this._cbInfoMap = {}, this._requestHandlerMap = {}, this._type2eventSenderMap = {}, this._increaseId = 0, this.timeout = 3e5, this.name = "CCB#MsgBridge", this._noTimeoutMap = {}, this._timeoutMap = {}, this._listenerMap = {}
      }
      return Object.defineProperty(t.prototype, "destroyed", {
        get: function() {
          return !!this._destroyed
        },
        enumerable: !1,
        configurable: !0
      }), t.prototype.dtor_b = function() {
        var e = this._cbInfoMap;
        for (var t in clearInterval(this._intervalId), this._increaseId = null, this._cbInfoMap = {}, this._cbInfoMap = {}, this._requestHandlerMap = {}, this._type2eventSenderMap = {}, this._listenerMap = {}, e) {
          var n = e[t];
          n && n.cb && n.cb.call(n.ctx, {
            code: -1e4,
            msg: "MsgBridge [" + this.name + "] has destroyed!"
          }, {})
        }
      }, t.prototype.destroy = function() {
        this.destroyed || this.dtor_b()
      }, t.prototype.receive = function(t, n) {
        var r = this;
        if (!this.destroyed) {
          var i = t;
          if ("string" == typeof t) try {
            i = JSON.parse(t)
          } catch (e) {
            return void console.error("Received content is not a json: " + t)
          }
          e.log("MsgBridge [" + this.name + "] receive:"), e.log(i);
          var o = i.type,
            s = i.uk,
            a = i.event,
            u = i.data || {},
            f = i.err,
            c = this._cbInfoMap;
          if ("request" != o)
            if (s) {
              var l = c[s];
              delete c[s], l && l.cb ? l.cb.call(l.ctx, f, u) : f && (e.error("MsgBridge [" + this.name + "] receive an error:"), console.error(f))
            } else if ("response" == o);
          else {
            if (f) return e.error("MsgBridge [" + this.name + "] receive an error:"), void console.error(f);
            a && this.emit(a, u || {})
          } else {
            if (f) return;
            var d = this._requestHandlerMap,
              p = d[a] || d["*"];
            if (p) J(p, [a, {
              uk: s,
              event: a,
              data: u
            }], (function(e, t) {
              var i = {
                type: "response",
                uk: s,
                data: t
              };
              e && (i.err = e), r._send("response", a, i, n)
            }));
            else {
              var h = "MsgBridge [" + this.name + "] can not found requestHandler for event [" + a + "]",
                g = {
                  type: "response",
                  uk: s,
                  data: {},
                  err: {
                    code: -10003,
                    msg: h
                  }
                };
              e.error(h), r._send("response", a, g, n)
            }
          }
        }
      }, t.prototype.onRequest = function(e, t) {
        this.destroyed || (this._requestHandlerMap[e] = t)
      }, t.prototype.registerSender = function(e, t, n) {
        if (!this.destroyed)
          for (var r = this._type2eventSenderMap, i = e.split("|"), o = 0; o < i.length; o++) {
            var s = i[o];
            s && ((r[s] = r[s] || {})[t] = n)
          }
      }, t.prototype._getSender = function(e, t) {
        var n, r = this._type2eventSenderMap,
          i = r[e],
          o = r["*"];
        return i && (n = i[t] || i["*"]) || o && (n = o[t] || o["*"]), n
      }, t.prototype._send = function(t, n, r, i) {
        e.log(this.name + " send event [" + n + "] for type [" + t + "] :");
        try {
          e.log(r)
        } catch (e) {}
        var o = this._getSender(t, n);
        o ? o(t, n, r, i) : e.error(this.name + "  can not find sender of event [" + n + "] for type [" + t + "]!")
      }, t.prototype._checkBeforeRequest = function(e, t) {
        return null
      }, t.prototype.request = function(e, t, n, r) {
        var i = this.destroyed ? {
          code: -1e4,
          msg: "MsgBridge [" + this.name + "] has destroyed!"
        } : null;
        if (i || (i = this._checkBeforeRequest(e, t)), null == i) {
          t = t || {}, this._increaseId++, this._increaseId >= 1e10 && (this._increaseId = 1);
          var o = t.$$timeout || this._timeoutMap[e] || this.timeout,
            s = !!t.$$noTimeout || !!this._noTimeoutMap[e],
            a = Date.now(),
            u = e + "|" + a + "|" + Math.random() + "|" + this._increaseId;
          delete t.$$timeout, delete t.$$noTimeout, n && (this._cbInfoMap[u] = {
            cb: n,
            ctx: r,
            ms: a,
            timeout: o,
            noTimeout: s
          }, this.destroyed || this._intervalId || (this._intervalId = setInterval(function() {
            this._checkTimeout()
          }.bind(this), 100))), this._send("request", e, {
            type: "request",
            uk: u,
            data: t,
            event: e
          })
        } else n ? n.call(r, i) : console.error(i)
      }, t.prototype.setNoTimeout = function(e) {
        this._noTimeoutMap[e] = !0
      }, t.prototype.setTimeout = function(e, t) {
        this._timeoutMap[e] = t
      }, t.prototype.notify = function(e, t) {
        this.destroyed || (t = t || {}, this._send("notify", e, {
          data: t,
          event: e
        }))
      }, t.prototype._checkTimeout = function() {
        var e, t = this._cbInfoMap,
          n = Date.now();
        for (var r in t)(o = t[r]) ? !o.noTimeout && n - o.ms >= o.timeout && (delete t[r], (e = e || []).push(o)) : delete t[r];
        if (e)
          for (var i = 0; i < e.length; i++) {
            var o, s = {
              code: -10001,
              msg: "timeout:<" + (o = e[i]).timeout + ">"
            };
            o.cb.call(o.ctx, s, {})
          }
        O.isEmpty(t) && (clearInterval(this._intervalId), this._intervalId = null)
      }, t.prototype.on = function(e, t, n) {
        if (t) {
          for (var r = this._listenerMap, i = r[e] || (r[e] = []), o = !1, s = 0; s < i.length; s++) {
            var a = i[s];
            if (a.listener == t && a.ctx == n) {
              o = !0;
              break
            }
          }
          o || i.push({
            listener: t,
            ctx: n
          })
        }
        return this
      }, t.prototype.off = function(e, t, n) {
        if (t) {
          var r = this._listenerMap,
            i = r[e];
          if (i) {
            for (var o = 0; o < i.length; o++) {
              var s = i[o];
              if (s.listener == t && s.ctx == n) {
                i.splice(o, 1);
                break
              }
            }
            0 == i.length && delete r[e]
          }
        }
        return this
      }, t.prototype.emit = function(e, t) {
        var n = this._listenerMap[e];
        if (n)
          for (var r = 0; r < n.length; r++) {
            var i = n[r];
            i.listener.call(i.ctx, t)
          }
        return this
      }, t
    }();

    function N(e, t, n) {
      for (var r in e = e || {}, t = t || {})
        if (n && n[r]) e[r] = t[r];
        else {
          var i = t[r];
          if (null !== i && "object" == s(i)) {
            var o = e[r];
            i instanceof Array ? e[r] = (o instanceof Array ? o : []).concat(i) : ((!o || o instanceof Array) && (o = e[r] = {}), Object.assign(o, i))
          } else e[r] = i
        } return e
    }

    function G(t) {
      if (!e.isJsb) return t();
      var n = e.fsAdapter.getWritablePath() + "data/src/assets/_dev_/";
      e.fsAdapter.rmdir(n, t)
    }

    function R(t, n, r) {
      var i = e.fsAdapter.getWritablePath();
      return n && null != ("undefined" == typeof localStorage ? "undefined" : s(localStorage)) && localStorage.clear && localStorage.clear(), t && (e.isJsb || e.isMG) ? void B.limit(["data/", "gamecaches/", "temp/"], 5, (function(t, n, r) {
        e.fsAdapter.rmdir(i + t, (function(e) {
          e && console.error(e), r()
        }))
      }), r) : r()
    }

    function $(e, t) {
      if (t = t || {}, !e) return t;
      for (var n = e ? e.split("&") : [], r = 0; r < n.length; r++) {
        var i = n[r].split("="),
          o = i[0].trim(),
          s = i[1];
        o && null != s && (s.match(/(^\d+$)/) ? s = parseInt(s) : s.match(/(^\d+.\d+$)/) ? s = parseFloat(s) : "true" == s ? s = !0 : "false" == s && (s = !1), t[o] = s)
      }
      return t
    }

    function D(t) {
      var n = (e.isJsb || e.isMG) && e.indexInfo.baseScripts || [];
      e.$fetchBaseScripts(n, (function(r) {
        if (r) return t(r);
        e.$requireBaseScripts(n), t()
      }))
    }

    function L(n, r, i, o, s) {
      var a = r[0],
        u = {
          server: a
        },
        f = S(t, {
          url: i,
          server: a,
          dstPath: o
        });
      ! function n(r, i, o, s, a, u, f) {
        var c = r.server = s[o % s.length],
          l = "" + c + a;
        e.fsAdapter.download(l, u, null, null, (function(l) {
          if (o++, l)
            if (o <= i) {
              e.error("download fail, retry: ", a, u, l);
              var d = {
                url: a,
                dstPath: u
              };
              d.failedServer = c, d.reason = l, d.server = s[o % s.length], j(t, d), n(r, i, o, s, a, u, f)
            } else e.error("download fail: ", a, u, l), f(l);
          else e.log("download success: ", a, u), f()
        }))
      }(u, n, 0, r, i, o, (function(e) {
        f({}, e), s.apply(null, arguments)
      }))
    }

    function q(t, n, r, i, o, s) {
      ! function(t, n, r) {
        n ? e.trustPlatformCache ? r(!1) : e.fsAdapter.exists(t, r) : r(!1)
      }(r = r || n, i, (function(i) {
        if (!o && i) return s();
        if (!t || !t.length) return s("Set cdnList please!");
        var a = r.split("/");
        a.pop();
        var u = e.fsAdapter.getWritablePath(),
          f = u + "data/" + a.join("/"),
          c = u + "data/" + r;
        ! function(t, n) {
          if (e.trustPlatformCache) return n();
          e.fsAdapter.mkdir(t, n)
        }(f, (function(r) {
          if (r) return s(r);
          e.trustPlatformCache && (c = null), console.log("_download====>>>>", n, c), L(3, t, n, c, s)
        }))
      }))
    }

    function H(e, t, n) {
      q(F(), e, null, !0, t, n)
    }

    function V(t, n, r) {
      "/" != t[t.length - 1] && (t += "/"), t = e.fsAdapter.transPath(t);
      var i = function(n, r, i) {
        return n ? (e.error(n), i(), !0) : r && r.length ? void 0 : (e.fsAdapter.rmdir(t, (function(t) {
          t && e.error(t), i()
        })), !0)
      };
      e.fsAdapter.readdir(t, (function(o, s) {
        if (!i(o, s, r)) {
          var a = [],
            u = [];
          e.CHAIN.limit(s, 5, (function(r, i, o) {
            if (n.count <= 0) return o();
            var s = t + r;
            e.fsAdapter.stat(s, (function(t, n) {
              if (t) return e.error(t), o();
              n.isFile() ? a.push(s) : u.push(s), o()
            }))
          }), (function(o) {
            if (o) return r(o);
            e.CHAIN.limit(u, 5, (function(e, t, r) {
              if (n.count <= 0) return r();
              V(e, n, r)
            }), (function(o) {
              if (o || n.count <= 0) return r(o);
              e.CHAIN.limit(a, 5, (function(t, r, i) {
                if (n.count <= 0) return i();
                e.fsAdapter.rm(t, (function(e) {
                  e ? console.error(e) : n.count--, i()
                }))
              }), (function(n) {
                n && e.error(n), e.fsAdapter.readdir(t, (function(e, t) {
                  i(e, t, r) || r()
                }))
              }))
            }))
          }))
        }
      }))
    }
    if (e.MsgBridge = k, a(k.prototype, "CCB.MsgBridge"), function(e) {
        e.isEmpty = function(e) {
          if (!e) return !0;
          for (var t in e)
            if (e.hasOwnProperty(t)) return !1;
          return !0
        }
      }(O = e.OBJ || (e.OBJ = {})), function(e) {
        function t(e, t) {
          var n = e.cb,
            r = e.results;
          n && (delete e.cb, delete e.results, n(t, r))
        }
        e.limit = function(e, n, r, i) {
          if (!e) return i();
          ! function e(n) {
            if (n.doingCount >= n.limit) return !0;
            var r = n.list;
            if (!r || r.length <= 0) return t(n, null);
            if (n.doneCount >= r.length) return t(n, null);
            if (!(n._index > r.length - 1)) {
              var i = n.itor,
                o = n._index;
              n._index++, n.doingCount++, i(r[o], o, (function(r, i) {
                if (n.doingCount--, r) return t(n, r);
                n.results && (n.doneCount++, n.results[o] = i, e(n))
              })), e(n)
            }
          }({
            limit: n,
            list: e,
            itor: r,
            cb: i,
            results: [],
            _index: 0,
            doingCount: 0,
            doneCount: 0
          })
        }
      }(B = e.CHAIN || (e.CHAIN = {})), function(e) {
        e.extname = function(e) {
          var t = e.match(/\.[\d\w]+$/i);
          return t ? t[0] : null
        }
      }(e.PATH || (e.PATH = {})), function(e) {
        function t(e, t, n) {
          var r = new XMLHttpRequest;
          r.onreadystatechange = function() {
            4 == r.readyState && (r.status >= 200 && r.status < 400 ? n(null, r.responseText) : 0 == r.status ? n({
              code: 100001,
              msg: "timeout"
            }) : n({
              code: r.status
            }))
          }, r.ontimeout = function() {
            n({
              code: 100001,
              msg: "timeout"
            })
          }, r.onabort = function() {
            n({
              code: 100002,
              msg: "abort"
            })
          }, r.open(t.method, e, !0), t.timeout && (r.timeout = t.timeout);
          var i = t.headers || {};
          for (var o in i) r.setRequestHeader(o, i[o]);
          r.send(t.body || "")
        }

        function n(e, n, r) {
          var i = n || {};
          i.method = "GET", t(e, i, r)
        }

        function r(e, n, r, i, o) {
          ! function e(n, r, i, o, s, a) {
            if (!n || !n.length) return a("Servers can not be empty!");
            s = s || 0, s %= n.length;
            var u = n[s];
            if (s++, !u) return e(n, r, i, o, s, a);
            var f = u + ("/" == u[u.length - 1] ? "" : "/") + r;
            t(f, i, (function(t, u) {
              if (t) {
                if (--o <= 0) return a(t);
                console.error("Retry request to [" + f + "]:", t), e(n, r, i, o, s, a)
              } else a(null, u)
            }))
          }(e, n, r, i || 0, 0, o)
        }
        e.request = t, e.get = n, e.getJson = function(e, t, r) {
          n(e, t, (function(e, t) {
            if (e) return r(e);
            var n;
            try {
              n = JSON.parse(t)
            } catch (e) {
              return r({
                code: 100003,
                msg: "json parse error"
              })
            }
            r(null, n)
          }))
        }, e.tryPost = function(e, t, n, i, o, s) {
          (i = i || {})["Content-Type"] || (i["Content-Type"] = "application/json");
          var a = window._headerKey_ContentType;
          a && !i[a] && (i[a] = "application/json"), r(e, t, {
            method: "POST",
            headers: i,
            body: JSON.stringify(n)
          }, o, s)
        }, e.tryRequest = r
      }(T = e.NET || (e.NET = {})), e.msgBridge = new k, e.msgBridge.setNoTimeout("getEntryInfo"), e.clearCache = R, e.boot = function(t) {
        ! function(t) {
          p((function(n, r) {
            if (n) return t(n);
            var i = r.path,
              o = i ? $(i.split("?")[1]) : {},
              s = o && o.use_cust_servers && o.servers;
            Object.assign(e.appInfo, r.appInfo || {}),
              function() {
                if (!e.appInfo.deviceId) {
                  var t = "MO.__deviceId",
                    n = localStorage.getItem(t);
                  if (!n) {
                    var r = localStorage.getItem("MORPT.__deviceId");
                    r && (n = r, localStorage.setItem(t, n))
                  }
                  n || (n = (e.appInfo.channelPackName || e.appInfo.packageName || "default") + "|" + e.randStr(5) + "|" + Date.now() + "|" + e.rand(0, 100), localStorage.setItem(t, n)), e.appInfo.deviceId = n
                }
              }(), delete r.appInfo, Object.assign(e.entryInfo, r), s && (e.appInfo.servers = s.split(",")), o && Object.assign(e.entryInfo.param, o), o && o.dev && (e.entryInfo.isDev = !0),
              function(t) {
                var n = e.appInfo;
                e.isJsb ? (n.platform = e.getPlatform(), t()) : e.isMG ? e.MG.getSystemInfo({
                  success: function(r) {
                    try {
                      var i = r.platform,
                        o = r.system;
                      if (o) {
                        var s = /[\d]+.[\d]+.[\d]+$/,
                          a = (o = o.toLowerCase()).match(s);
                        if (a && a.length && (n.systemVersion = a[0]), 0 == o.indexOf("ipad")) i = "ipad";
                        else if ("devtools" == i) {
                          var u = o.replace(s, ""),
                            f = e._platformMap;
                          for (var c in f) {
                            var l = f[c];
                            if (0 == u.indexOf(l)) {
                              i = l;
                              break
                            }
                          }
                        }
                      }
                      n.platform = i, n.deviceName = r.model
                    } catch (t) {
                      e.error(t)
                    }
                    t()
                  },
                  fail: function(n) {
                    e.error(n), t()
                  }
                }) : t()
              }((function() {
                try {
                  console.log("appInfo:"), console.log(JSON.stringify(e.appInfo))
                } catch (t) {
                  e.error(t)
                }
                try {
                  console.log("entryInfo:"), console.log(JSON.stringify(e.entryInfo))
                } catch (t) {
                  e.error(t)
                }
                if (e.isMG) {
                  if (!e.platformOpenIdCodeMode) return t();
                  if (!c) throw new Error("Set platformOpenIdCodeGetter please!");
                  ! function t(n, r) {
                    e.__platformOpenIdCode || (n >= 5 && e.emitter.emit(e.EVT.PLEASE_CHECK_NET, n), c((function(i, o) {
                      e.__platformOpenIdCode || (!i && o ? (Object.defineProperty(e, "__platformOpenIdCode", {
                        value: o
                      }), Object.defineProperty(window, "__platformOpenIdCode", {
                        value: o
                      }), r()) : setTimeout((function() {
                        n++, console.error("Try get platformOpenIdCode [" + n + "]!"), t(n, r)
                      }), 3e3))
                    })))
                  }(0, t)
                } else t()
              }))
          }))
        }((function(r) {
          if (r) return t(r);
          G((function(r) {
            r && console.error(r), R(e.entryInfo.clearCache, e.entryInfo.clearCacheData, (function() {
              var r = S(n, {});
              ! function(t) {
                var n = e.entryInfo.path,
                  r = e.entryInfo.cdnList;
                if (r) {
                  for (var i = [], o = 0, s = r.length; o < s; o++) {
                    var a = r[o];
                    a && ("/" != a[a.length - 1] && (a += "/"), i.push(a))
                  }
                  e.entryInfo.cdnList = i
                }
                h(n, (function(n, r) {
                  if (n) return t(n);
                  var i = e.getPlatform(),
                    o = r.platformMap || {},
                    s = Object.assign({
                      modules: !0
                    }, r.replaceMap || {});
                  N(e.indexInfo, o["*"], s), N(e.indexInfo, o[i], s), "openharmony" == i && N(e.indexInfo, o["harmonyos-next"], s), e.indexInfo.config = e.indexInfo.config || {};
                  var a = r.jk;
                  a && (a = e.strCompiler.decode(a), e.indexInfo.jk = a), e.jscEnabled = e.isSetXXTEAKeyEnabled && !!a;
                  try {
                    e.jscEnabled && jsb.setXXTEAKey(a)
                  } catch (t) {
                    console.error(t), e.jscEnabled = !1
                  }
                  var u = e.appInfo.env;
                  e.entryInfo.isDev && e.appInfo.env && (e.indexInfo.config.sdk_env = u), t()
                }))
              }((function(n) {
                if (n) return r({}, n), t(n);
                console.log("indexInfo:"), console.log(JSON.stringify(e.indexInfo)),
                  function(t) {
                    var n = e.entryInfo.param,
                      r = null,
                      i = e.indexInfo.debugInfo;
                    if (e.isJsb && i && (r = i.debugUrl), !r) {
                      var o = n.ccbDebugHost,
                        s = n.ccbDebugPort;
                      e.isJsb && (o || s) && (s = s || 8080, o || (o = e.entryInfo.cdnList[0].replace(/^http[s]?:\/\//i, "").split(":")[0]), r = "http://" + o + ":" + s + "/debug.json")
                    }
                    if (!r) return t();
                    T.getJson(r, null, (function(n, i) {
                      if (n) return t(n);
                      Object.assign(e.debugJsInfo, i || {}), e.debugJsInfo.cdn || (e.debugJsInfo.cdn = r.split("?")[0].replace(/\/[^\/]+$/, "/")), t()
                    }))
                  }((function(n) {
                    if (r({}, n), n) return t(n);
                    D((function(n) {
                      if (n) return t(n);
                      e.$washResList(), u((function(e) {
                        if (e) return t(e);
                        var n = S(o, {});
                        f((function(e) {
                          n({}, e), e && console.error(e), G((function(n) {
                            n && console.error(n), t(e)
                          }))
                        }))
                      }))
                    }))
                  }))
              }))
            }))
          }))
        }))
      }, e.$fetchBaseScripts = function(t, n) {
        if (!e.isJsb) return n();
        for (var r = [], o = 0, s = t.length; o < s; o++) {
          var a = t[o];
          r.push(e.getRequirePath(a))
        }
        e.$put2FetchList(r, [], null, (function(t) {
          e.$doFetch(!1, i, [], r, [], null, n)
        }))
      }, e.$requireBaseScripts = function(t) {
        if (e.isMG && e.$require(e.getRequirePath("src/polyfills.bundle.js")), e.isJsb || e.isMG)
          for (var n = 0, r = t.length; n < r; n++) {
            var i = t[n];
            "src/system.bundle.js" == i && window.__SystemJsReady__ || e.$require(e.getRequirePath(i))
          }
      }, e.$loadAndStartBaseScripts = D, function(t) {
        t.getWritablePath = function() {
          return e.fsAdapter.getWritablePath()
        }, t.readText = function(t, n) {
          e.fsAdapter.read(t, "utf8", n)
        }, t.readJson = function(t, n) {
          e.fsAdapter.read(t, "json", n)
        }, t.readDir = function(t, n) {
          e.fsAdapter.readdir(t, n)
        }, t.exists = function(t, n) {
          e.fsAdapter.exists(t, n)
        }, t.existsDir = function(t, n) {
          e.fsAdapter.existsDir(t, n)
        }, t.mkdir = function(t, n) {
          e.fsAdapter.mkdir(t, n)
        }, t.rmdir = function(t, n) {
          e.fsAdapter.rmdir(t, n)
        }, t.rmFile = function(t, n, r) {
          e.fsAdapter.rm(t, r, n)
        }, t.downloadFile = function(t, n, r, i, o) {
          e.fsAdapter.download(t, n, r, i, o)
        }
      }(e.FS || (e.FS = {})), e.download = q, b((function(t) {
        t && e.error(t)
      })), m((function(t) {
        var n = location.href,
          r = /^http[s]?:\/\/[\d\w\-_\.]+[\:]?[\d]*/i,
          i = n.match(r) + "/",
          o = n.split("?"),
          s = o[0].replace(r, "");
        "/" == s[0] && (s = s.substr(1)), s = s || "index.html", $(o[1], e.urlParam);
        var a = {
            path: s,
            cdnList: [i]
          },
          u = e.urlParam.dev;
        window.__isDev && (u = !0), u && (a.isDev = !0), e.urlParam.env && (a.appInfo = {
          env: e.urlParam.env
        }), t(null, a)
      })), _((function(t, n) {
        if (e.isMG) return n(null, e.$require(t));
        n(null, window.__indexJson || {})
      })), e.$put2FetchList = function(t, n, r, i) {
        B.limit(t, 5, (function(t, i, o) {
          return r && (t = r(t)), t ? !e.isJsb && e.isMG && (t.match(/.js$/i) || t.match(/.jsc$/i) || t.match(/.wasm$/i) || 0 == t.indexOf("src/settings")) ? o() : e.trustPlatformCache ? (n.push(t), o()) : void e.fsAdapter.exists(t, (function(r) {
            r && e.isMG && window.__checkFileContent__ ? function(t, n) {
              if (!e.mgFS.getFileInfo) return n(!0);
              t = e.fsAdapter.transPath(t), e.mgFS.getFileInfo({
                filePath: t,
                success: function(r) {
                  r.size ? n(!0) : e.fsAdapter.rm(t, (function(e) {
                    n(!1)
                  }))
                },
                fail: function() {
                  n(!1)
                }
              })
            }(t, (function(e) {
              e || n.push(t), o()
            })) : (r || n.push(t), o())
          })) : o()
        }), i)
      }, e.$washResList = function() {
        for (var t = e.indexInfo.list || [], n = e.indexInfo.bundleVers || {}, r = e.indexInfo.bundleJscVers || {}, i = e.indexInfo.bundleConfigVers, o = e.indexInfo.jscVerMap || {}, s = 0, a = t.length; s < a; s++) {
          var u = t[s];
          if (u.match(/^assets\/[\w_\-]+\/config.\w+.json$/i)) {
            if (!i) continue;
            var f = n[v = u.split("/")[1]],
              c = i[v];
            c && f != c && (t[s] = "assets/" + v + "/config." + c + ".json")
          } else if (e.jscEnabled && u.match(/.js$/i))
            if (u.match(/^assets\/[\w_\-]+\/index.\w+.js$/i)) {
              var l = r[v = u.split("/")[1]];
              l && (t[s] = "assets/" + v + "/index." + l + ".jsc")
            } else {
              var d = u.split("/"),
                p = d.pop().replace(/.js$/i, "").split(".");
              p.pop();
              var h = p.join("."),
                g = o[h];
              g && (t[s] = d.join("/") + "/" + h + "." + g + ".jsc")
            }
        }
        if (i)
          for (var v in i) {
            var m = "assets/" + v + "/config." + (f = i[v]) + ".json";
            f && t.indexOf(m) < 0 && t.push(m)
          }
        var _ = {};
        if (e.jscEnabled)
          for (var v in r) m = "assets/" + v + "/index." + (f = r[v]) + ".jsc", f && t.indexOf(m) < 0 && t.push(m);
        for (var v in n) _[v] || (m = "assets/" + v + "/index." + (f = n[v]) + ".js", f && t.indexOf(m) < 0 && t.push(m))
      }, e.$doFetch = function(t, n, r, i, o, s, a) {
        var u = i.length + o.length,
          f = a,
          c = 0,
          l = !1,
          d = S(n, {
            cur: 0,
            total: u
          });
        if (a = function(e) {
            d({
              cur: c,
              total: u
            }, e), f.apply(null, arguments)
          }, !u) return a();
        e.CHAIN.limit(i, 5, (function(t, n, r) {
          H(t, !1, (function(n) {
            return n ? (console.error(n), void e.emitter.emit(e.EVT.FETCH_FAILED, t)) : l ? r() : (c++, d.ing && d.ing(), void r())
          }))
        }), (function(i) {
          if (t && e.fsAdapter.isStorageFull) {
            d({
              cur: c,
              total: u
            }, "storageFull");
            var f = S("releaseCache", {});
            ! function(e, t, n) {
              var r = [],
                i = {
                  count: 200
                };
              if (e)
                for (var o = 0, s = e.length; o < s; o++) {
                  var a = e[o];
                  a && r.push("assets/" + a + "/native/")
                }
              r.push("assets/resources/native/"), B.limit(r, 1, (function(e, t, n) {
                if (i.count <= 0) return n();
                V(e, i, (function(e) {
                  e && console.error(e), n()
                }))
              }), n)
            }(r, 0, (function(t) {
              f({}, t), e.fsAdapter.isStorageFull = !1, t && console.error(t), s(!1, n + "2", r, a)
            }))
          } else {
            if (i) return a(i);
            var p = e.debugJsInfo.cdn,
              h = p ? [p] : [];
            e.CHAIN.limit(o, 5, (function(e, t, n) {
              q(h, e, "src/assets/_dev_/scripts/" + e, !0, !1, (function(e) {
                return e ? n(e) : l ? n() : (c++, void n())
              }))
            }), (function(e) {
              l = !0, a(e)
            }))
          }
        }))
      }, M((function(t) {
        e.dontPreloadRes ? (S(r, {
          cur: 0,
          total: 0
        })({}), t()) : e.$loadRes(t)
      })), e.isJsb) {
      var W = function(t, n) {
          var r = function(r) {
            e.fsAdapter.read(t, "json", (function(e, t) {
              n(e, t, r)
            }))
          };
          if (e.entryInfo.indexJson) return n(null, e.entryInfo.indexJson);
          if (!t) return n("entryInfo.path is empty");
          if (e.isMG) return r(!1);
          var i = e.entryInfo.param.ccbRefreshIndexJson;
          e.fsAdapter.exists(t, (function(e) {
            if (!i && e) return r(!0);
            H(t, i, (function(e) {
              if (e) return n(e);
              r()
            }))
          }))
        },
        U = e.fsAdapter.getWritablePath();
      e.fsAdapter.setSearchPaths(["data/", "Resources/", U + "data/"]), jsb.Downloader.prototype._ctor = function() {
        this.__nativeRefs = {}
      }, Object.defineProperty(jsb, "bridge", {
        get: function() {
          return void 0 !== jsb.__ccbridge || (globalThis.ScriptNativeBridge ? jsb.__ccbridge = new globalThis.ScriptNativeBridge : jsb.__ccbridge = null), jsb.__ccbridge
        },
        enumerable: !0,
        configurable: !0,
        set: function(e) {
          jsb.__ccbridge = e
        }
      });
      var K = function() {
        function e() {
          this.eventMap = {}
        }
        return e.prototype.addNativeEventListener = function(e, t) {
          if (t) {
            var n = this.eventMap,
              r = n[e] = n[e] || [];
            r.indexOf(t) < 0 && r.push(t)
          }
        }, e.prototype.dispatchEventToNative = function(e, t) {
          jsb.bridge.sendToNative(e, t)
        }, e.prototype.removeAllListenersForEvent = function(e) {
          delete this.eventMap[e]
        }, e.prototype.removeNativeEventListener = function(e, t) {
          var n = this.eventMap,
            r = n[e];
          if (!r || !r.length) return delete n[e], !1;
          for (var i = 0, o = r.length; i < o; i++)
            if (r[i] === t) return r.splice(i, 1), !0;
          return !0
        }, e.prototype.removeAllListeners = function() {
          this.eventMap = {}
        }, e.prototype.triggerEvent = function(e, t) {
          var n = this.eventMap[e];
          if (n)
            for (var r = 0, i = n.length; r < i; r++)(0, n[r])(t);
          else console.error("listeners for " + e + " do not exist")
        }, e
      }();
      a(K.prototype, "_JsbBridgeWrapper"), Object.defineProperty(jsb, "jsbBridgeWrapper", {
        get: function() {
          return void 0 !== jsb.__JsbBridgeWrapper || (jsb.bridge ? (jsb.__JsbBridgeWrapper = new K, jsb.bridge.onNative = function(e, t) {
            jsb.__JsbBridgeWrapper.triggerEvent(e, t)
          }) : jsb.__JsbBridgeWrapper = null), jsb.__JsbBridgeWrapper
        },
        enumerable: !0,
        configurable: !0,
        set: function(e) {
          jsb.__JsbBridgeWrapper = e
        }
      }), e.msgBridge.registerSender("*", "*", (function(t, n, r) {
        try {
          var i = JSON.stringify(r);
          jsb.bridge.sendToNative("BASE.J2N", i)
        } catch (t) {
          e.msgBridge.receive({
            uk: r.uk,
            err: {
              code: -1e4,
              msg: t
            }
          })
        }
      })), jsb.jsbBridgeWrapper.addNativeEventListener("BASE.N2J", (function(t) {
        e.msgBridge.receive(t)
      })), m((function(t) {
        e.msgBridge.request("getEntryInfo", {}, (function(e, n) {
          t(e, n)
        }))
      }));
      var X = [],
        z = !1;
      y((function(t, n, r, i) {
        if (!z) {
          n > 0 && n == r && (X.indexOf(t) < 0 && X.push(t), "boot" == t && (z = !0));
          var o = z ? 6 : X.length;
          e.msgBridge.request("setProgress", {
            phase: t,
            curCount: o,
            totalCount: 6
          }, (function() {}))
        }
      })), _((function(t, n) {
        var r = t.indexOf("?");
        r > 0 && (t = t.substring(0, r)), W(t, (function(r, i, o) {
          if (r) return n(r);
          i = i || {};
          var s = e.entryInfo.param;
          R(s.ccbClearCache, s.ccbClearCacheData, (function() {
            if (s.ccbClearCache && o) return W(t, n);
            n(null, i)
          }))
        }))
      }))
    }
    e.onInitEngine = function(t) {
      e._onInitEngine = t
    }, e.onCloseLoading = function(t) {
      e._onCloseLoading = t
    }, e.closeLoading = function() {
      e._onCloseLoading && e._onCloseLoading()
    }, e.checkReportEnabled = function(t) {
      try {
        var n = "CCB.reportEnabledInfo",
          r = Date.now(),
          i = localStorage.getItem(n),
          o = i ? JSON.parse(i) : [],
          s = o[0],
          a = !s || s <= r,
          u = !!o[1];
        if (a) {
          var f = Math.random();
          o = [r + 864e5, (u = 1 == (t = Math.min(1, Math.max(0, t || 0))) || f < t) ? 1 : 0], localStorage.setItem(n, JSON.stringify(o)), console.log("save reportEnabledInfo", o)
        }
        return console.log("checkReportEnabled:", u, r, a, t, o), u
      } catch (t) {
        return e.error(t), !1
      }
    }
  }(o || (o = {})),
  function(e) {
    ! function(t) {
      var n;
      t.setSender = function(e) {
        n = e
      }, t.send = function(t, r, i) {
        if (e.entryInfo.reportEnabled) {
          var o = e.appInfo,
            s = o.deviceId,
            a = e.__platformOpenIdCode,
            u = function(e) {
              i ? i(e) : e && console.error(e)
            };
          if (!s) return u("deviceId can not be empty!");
          e.isMG && e.platformOpenIdCodeMode && !a && e.error("Get platformOpenIdCode first!"), r._event_time || (r._event_time = Date.now()), r.event || (r.event = "_loading"), r._sub = t;
          var f = n || function(t, n, r, i, s) {
              e.NET.tryPost(t, n, r, i, o.retryCount || 3, s)
            },
            c = r._package_name = o.channelPackName || o.packageName;
          o.packageVersion && (r._package_version = o.packageVersion), o.deviceName && (r._device_name = o.deviceName), o.networkType && (r._network_type = o.networkType), o.systemVersion && (r._system_version = o.systemVersion), o.cpuType && (r._cpu_type = o.cpuType), o.isSimulator && (r._is_simulator = 1), o.countryCode && (r._country_code_device = o.countryCode), o.simCountryCode && (r._country_code_sim = o.simCountryCode), o.networkCountryCode && (r._country_code_network = o.networkCountryCode), o.os && (r._os = o.os), o.osVersion && (r._os_version = o.osVersion), o.ram && (r._ram = o.ram), o.appVersionCode && (r._app_version = o.appVersionCode), o.language && (r._lang = o.language), o.systemLang && (r._lang_system = o.systemLang), o.userLang && (r._lang_user = o.userLang), o.platform && (r._platform = o.platform), f(o.servers, "modo/api/sendBI/distinct", {
            gameId: o.gameId,
            type: c,
            env: o.env,
            deviceId: s,
            platformOpenIdCode: a,
            data: r
          }, {}, (function(e, t) {
            u(e)
          }))
        } else i && i()
      }, e.reporter.on("action", (function(e, n) {
        var r = {
            _step: n.step,
            cur_count: n.cur,
            total_count: n.total
          },
          i = n.reason;
        if (null != n.cur && (r.cur_count = n.cur), null != n.total && (r.total_count = n.total), n.url && (r.url = n.url), n.server && (r.server = n.server), i) try {
          i = "string" == typeof i ? i : i instanceof Error ? i.toString() + "\n" + i.stack : JSON.stringify(i)
        } catch (e) {
          i = "unknown"
        }
        "download" == e && n.failedServer && (i = (i || "") + ": [" + n.failedServer + "]"), i && (r.reason = i), t.send(e, r)
      }))
    }(e.RPT || (e.RPT = {}))
  }(o || (o = {})),
  function(e) {
    e.setCanvasHandler((function() {
      if (!e.isMG) {
        var t = document.getElementById("GameCanvas"),
          n = t.parentElement.getBoundingClientRect();
        t.width = n.width, t.height = n.height
      }
    })), e.setBooter((function(t) {
      if (!(e.indexInfo.baseScripts || []).length) {
        for (var n = [], r = e.indexInfo.list, i = 0, o = r.length; i < o; i++) {
          var s = r[i];
          0 == s.indexOf("src/ccb.") && s.match(/\.js$/) && n.push("src/ccb.js")
        }
        n.push("src/system.bundle.js"), e.$requireBaseScripts(n)
      }
      var a, u = window.System || System;
      u.warmup({
        importMap: e.getImportMap(),
        defaultHandler: function(t) {
          e.$require(t)
        }
      });
      !e.isJsb && e._canvasHandler && e._canvasHandler();
      var f = null;
      u.import("cc").then((function(t) {
        f = t;
        try {
          (e.indexInfo.verMap || {})["ccb-ext"] && (e.isJsb || e.isMG) && e.$require(e.getRequirePath("src/ccb-ext.js"))
        } catch (e) {
          console.error(e)
        }
        return e.isJsb ? e.$require(e.getRequirePath("jsb-adapter/engine-adapter.js")) : e.isMG && e.$require(e.getRequirePath("engine-adapter.js")), new Promise((function(t, n) {
          if (e._onBeforeInitApp) return e._onBeforeInitApp((function() {
            t(null)
          }));
          t(null)
        }))
      })).then((function() {
        return function(t) {
          a = t, e._onInitEngine && e._onInitEngine()
        }(f)
      })).then((function() {
        return e.dontPreloadRes && a.game.onPreSubsystemInitDelegate.add((function() {
          return new Promise((function(t, n) {
            e.$runBeforeBundle((function(e) {
              e ? n(e) : t(null)
            }))
          }))
        })), a.game.init({
          settingsPath: e.getRequirePath("src/settings.json"),
          debugMode: e.is("debugMode") ? a.DebugMode.INFO : a.DebugMode.ERROR,
          overrideSettings: e.getOverrideSettings()
        }).then((function() {
          return a.game.run()
        }))
      })).then((function() {
        return new Promise((function(t, n) {
          if (e._onAfterStartApp) return e._onAfterStartApp((function() {
            t(null)
          }));
          t(null)
        }))
      })).then((function() {
        t()
      })).catch(t)
    }))
  }(o || (o = {})), o.initLogger(3), o.isJsb && o.boot((function(e) {
    e ? o.handleErr(e) : console.log("boot success")
  }));