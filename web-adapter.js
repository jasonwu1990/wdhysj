var e, t, n, r = globalThis.mg = wx;
GameGlobal.MGWebAssembly = globalThis.WXWebAssembly || globalThis.WebAssembly, "function" == typeof getApp && (!r.onShow && r.onAppShow && (r.onShow = r.onAppShow), !r.onHide && r.onAppHide && (r.onHide = r.onAppHide)), e = r.getFileSystemManager ? r.getFileSystemManager() : null, t = /the maximum size of the file storage/, n = {
    fs: e,
    isOutOfStorage: function(e) {
      return t.test(e)
    },
    getUserDataPath: function() {
      return r.env.USER_DATA_PATH
    },
    checkFsValid: function() {
      return !!e || (console.warn("can not get the file system!"), !1)
    },
    deleteFile: function(t, n) {
      e.unlink({
        filePath: t,
        success: function() {
          n && n(null)
        },
        fail: function(e) {
          console.warn("Delete file failed: path: ".concat(t, " message: ").concat(e.errMsg)), n && n(new Error(e.errMsg))
        }
      })
    },
    downloadFile: function(e, t, o, i, a) {
      var u = {
        url: e,
        success: function(t) {
          200 === t.statusCode ? a && a(null, t.tempFilePath || t.filePath) : (t.filePath && n.deleteFile(t.filePath), console.warn("Download file failed: path: ".concat(e, " message: ").concat(t.statusCode)), a && a(new Error(t.statusCode), null))
        },
        fail: function(t) {
          console.warn("Download file failed: path: ".concat(e, " message: ").concat(t.errMsg)), a && a(new Error(t.errMsg), null)
        }
      };
      t && (u.filePath = t), o && (u.header = o);
      var c = r.downloadFile(u);
      i && c.onProgressUpdate(i)
    },
    saveFile: function(e, t, n) {
      r.saveFile({
        tempFilePath: e,
        filePath: t,
        success: function() {
          n && n(null)
        },
        fail: function(t) {
          console.warn("Save file failed: path: ".concat(e, " message: ").concat(t.errMsg)), n && n(new Error(t.errMsg))
        }
      })
    },
    copyFile: function(t, n, r) {
      e.copyFile({
        srcPath: t,
        destPath: n,
        success: function() {
          r && r(null)
        },
        fail: function(e) {
          console.warn("Copy file failed: path: ".concat(t, " message: ").concat(e.errMsg)), r && r(new Error(e.errMsg))
        }
      })
    },
    writeFile: function(t, n, r, o) {
      e.writeFile({
        filePath: t,
        encoding: r,
        data: n,
        success: function() {
          o && o(null)
        },
        fail: function(e) {
          console.warn("Write file failed: path: ".concat(t, " message: ").concat(e.errMsg)), o && o(new Error(e.errMsg))
        }
      })
    },
    writeFileSync: function(t, n, r) {
      try {
        return e.writeFileSync(t, n, r), null
      } catch (e) {
        return console.warn("Write file failed: path: ".concat(t, " message: ").concat(e.message)), new Error(e.message)
      }
    },
    readFile: function(t, n, r) {
      e.readFile({
        filePath: t,
        encoding: n,
        success: function(e) {
          r && r(null, e.data)
        },
        fail: function(e) {
          console.warn("Read file failed: path: ".concat(t, " message: ").concat(e.errMsg)), r && r(new Error(e.errMsg), null)
        }
      })
    },
    readDir: function(t, n) {
      e.readdir({
        dirPath: t,
        success: function(e) {
          n && n(null, e.files)
        },
        fail: function(e) {
          console.warn("Read directory failed: path: ".concat(t, " message: ").concat(e.errMsg)), n && n(new Error(e.errMsg), null)
        }
      })
    },
    readText: function(e, t) {
      n.readFile(e, "utf8", t)
    },
    readArrayBuffer: function(e, t) {
      n.readFile(e, "", t)
    },
    readJson: function(e, t) {
      n.readFile(e, "utf8", (function(n, r) {
        var o = null;
        if (!n) try {
          o = JSON.parse(r)
        } catch (t) {
          console.warn("Read json failed: path: ".concat(e, " message: ").concat(t.message)), n = new Error(t.message)
        }
        t && t(n, o)
      }))
    },
    readJsonSync: function(t) {
      try {
        var n = e.readFileSync(t, "utf8"),
          r = null != n.data ? n.data : n;
        return JSON.parse(r)
      } catch (e) {
        return console.warn("Read json failed: path: ".concat(t, " message: ").concat(e.message)), new Error(e.message)
      }
    },
    makeDirSync: function(t, n) {
      try {
        return e.mkdirSync(t, n), null
      } catch (e) {
        return console.warn("Make directory failed: path: ".concat(t, " message: ").concat(e.message)), new Error(e.message)
      }
    },
    rmdirSync: function(t, n) {
      try {
        return e.rmdirSync(t, n), null
      } catch (e) {
        return console.warn("rm directory failed: path: ".concat(t, " message: ").concat(e.message)), new Error(e.message)
      }
    },
    exists: function(t, n) {
      e.access({
        path: t,
        success: function() {
          n && n(!0)
        },
        fail: function() {
          n && n(!1)
        }
      })
    },
    loadSubpackage: function(e, t, n) {
      if (!r.loadSubpackage) return console.warn("mg.loadSubpackage not supported, fallback to loading bundle"), require("subpackages/".concat(e, "/game.js")), n && n(), null;
      var o = r.loadSubpackage({
        name: e,
        success: function() {
          n && n()
        },
        fail: function(t) {
          console.warn("Load Subpackage failed: path: ".concat(e, " message: ").concat(t.errMsg)), n && n(new Error("Failed to load subpackage ".concat(e, ": ").concat(t.errMsg)))
        }
      });
      return t && o.onProgressUpdate(t), o
    },
    unzip: function(t, n, r) {
      e.unzip({
        zipFilePath: t,
        targetPath: n,
        success: function() {
          r && r(null)
        },
        fail: function(e) {
          console.warn("unzip failed: path: ".concat(t, " message: ").concat(e.errMsg)), r && r(new Error("unzip failed: ".concat(e.errMsg)))
        }
      })
    }
  }, globalThis.fsUtils = n,
  function e(t, n, r) {
    function o(a, u) {
      if (!n[a]) {
        if (!t[a]) {
          var c = "function" == typeof require && require;
          if (!u && c) return c(a, !0);
          if (i) return i(a, !0);
          var l = new Error("Cannot find module '" + a + "'");
          throw l.code = "MODULE_NOT_FOUND", l
        }
        var s = n[a] = {
          exports: {}
        };
        t[a][0].call(s.exports, (function(e) {
          return o(t[a][1][e] || e)
        }), s, s.exports, e, t, n, r)
      }
      return n[a].exports
    }
    for (var i = "function" == typeof require && require, a = 0; a < r.length; a++) o(r[a]);
    return o
  }({
    1: [function(e, t, n) {
      function r(e) {
        this.options = e || {
          locator: {}
        }
      }

      function o() {
        this.cdata = !1
      }

      function i(e, t) {
        t.lineNumber = e.lineNumber, t.columnNumber = e.columnNumber
      }

      function a(e) {
        if (e) return "\n@" + (e.systemId || "") + "#[line:" + e.lineNumber + ",col:" + e.columnNumber + "]"
      }

      function u(e, t, n) {
        return "string" == typeof e ? e.substr(t, n) : e.length >= t + n || t ? new java.lang.String(e, t, n) + "" : e
      }

      function c(e, t) {
        e.currentElement ? e.currentElement.appendChild(t) : e.doc.appendChild(t)
      }
      r.prototype.parseFromString = function(e, t) {
        var n = this.options,
          r = new s,
          i = n.domBuilder || new o,
          u = n.errorHandler,
          c = n.locator,
          f = n.xmlns || {},
          d = /\/x?html?$/.test(t),
          p = d ? l.entityMap : {
            lt: "<",
            gt: ">",
            amp: "&",
            quot: '"',
            apos: "'"
          };
        return c && i.setDocumentLocator(c), r.errorHandler = function(e, t, n) {
          if (!e) {
            if (t instanceof o) return t;
            e = t
          }
          var r = {},
            i = e instanceof Function;

          function u(t) {
            var o = e[t];
            !o && i && (o = 2 == e.length ? function(n) {
              e(t, n)
            } : e), r[t] = o && function(e) {
              o("[xmldom " + t + "]\t" + e + a(n))
            } || function() {}
          }
          return n = n || {}, u("warning"), u("error"), u("fatalError"), r
        }(u, i, c), r.domBuilder = n.domBuilder || i, d && (f[""] = "http://www.w3.org/1999/xhtml"), f.xml = f.xml || "http://www.w3.org/XML/1998/namespace", e ? r.parse(e, f, p) : r.errorHandler.error("invalid doc source"), i.doc
      }, o.prototype = {
        startDocument: function() {
          this.doc = (new f).createDocument(null, null, null), this.locator && (this.doc.documentURI = this.locator.systemId)
        },
        startElement: function(e, t, n, r) {
          var o = this.doc,
            a = o.createElementNS(e, n || t),
            u = r.length;
          c(this, a), this.currentElement = a, this.locator && i(this.locator, a);
          for (var l = 0; l < u; l++) {
            e = r.getURI(l);
            var s = r.getValue(l),
              f = (n = r.getQName(l), o.createAttributeNS(e, n));
            this.locator && i(r.getLocator(l), f), f.value = f.nodeValue = s, a.setAttributeNode(f)
          }
        },
        endElement: function(e, t, n) {
          var r = this.currentElement;
          r.tagName, this.currentElement = r.parentNode
        },
        startPrefixMapping: function(e, t) {},
        endPrefixMapping: function(e) {},
        processingInstruction: function(e, t) {
          var n = this.doc.createProcessingInstruction(e, t);
          this.locator && i(this.locator, n), c(this, n)
        },
        ignorableWhitespace: function(e, t, n) {},
        characters: function(e, t, n) {
          if (e = u.apply(this, arguments)) {
            if (this.cdata) var r = this.doc.createCDATASection(e);
            else r = this.doc.createTextNode(e);
            this.currentElement ? this.currentElement.appendChild(r) : /^\s*$/.test(e) && this.doc.appendChild(r), this.locator && i(this.locator, r)
          }
        },
        skippedEntity: function(e) {},
        endDocument: function() {
          this.doc.normalize()
        },
        setDocumentLocator: function(e) {
          (this.locator = e) && (e.lineNumber = 0)
        },
        comment: function(e, t, n) {
          e = u.apply(this, arguments);
          var r = this.doc.createComment(e);
          this.locator && i(this.locator, r), c(this, r)
        },
        startCDATA: function() {
          this.cdata = !0
        },
        endCDATA: function() {
          this.cdata = !1
        },
        startDTD: function(e, t, n) {
          var r = this.doc.implementation;
          if (r && r.createDocumentType) {
            var o = r.createDocumentType(e, t, n);
            this.locator && i(this.locator, o), c(this, o)
          }
        },
        warning: function(e) {
          console.warn("[xmldom warning]\t" + e, a(this.locator))
        },
        error: function(e) {
          console.error("[xmldom error]\t" + e, a(this.locator))
        },
        fatalError: function(e) {
          throw console.error("[xmldom fatalError]\t" + e, a(this.locator)), e
        }
      }, "endDTD,startEntity,endEntity,attributeDecl,elementDecl,externalEntityDecl,internalEntityDecl,resolveEntity,getExternalSubset,notationDecl,unparsedEntityDecl".replace(/\w+/g, (function(e) {
        o.prototype[e] = function() {
          return null
        }
      }));
      var l = e("./entities"),
        s = e("./sax").XMLReader,
        f = n.DOMImplementation = e("./dom").DOMImplementation;
      n.XMLSerializer = e("./dom").XMLSerializer, n.DOMParser = r, window.DOMParser = r
    }, {
      "./dom": 2,
      "./entities": 3,
      "./sax": 4
    }],
    2: [function(e, t, n) {
      function r(e) {
        return (r = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
          return typeof e
        } : function(e) {
          return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
        })(e)
      }

      function o(e, t) {
        for (var n in e) t[n] = e[n]
      }

      function i(e, t) {
        var n = e.prototype;
        if (!(n instanceof t)) {
          var r = function() {};
          for (var o in r.prototype = t.prototype, r = new r, n) r[o] = n[o];
          e.prototype = n = r
        }
        n.constructor != e && ("function" != typeof e && console.error("unknow Class:" + e), n.constructor = e)
      }
      var a = {},
        u = a.ELEMENT_NODE = 1,
        c = a.ATTRIBUTE_NODE = 2,
        l = a.TEXT_NODE = 3,
        s = a.CDATA_SECTION_NODE = 4,
        f = a.ENTITY_REFERENCE_NODE = 5,
        d = a.ENTITY_NODE = 6,
        p = a.PROCESSING_INSTRUCTION_NODE = 7,
        h = a.COMMENT_NODE = 8,
        m = a.DOCUMENT_NODE = 9,
        E = a.DOCUMENT_TYPE_NODE = 10,
        y = a.DOCUMENT_FRAGMENT_NODE = 11,
        v = a.NOTATION_NODE = 12,
        b = {},
        _ = {},
        T = (b.INDEX_SIZE_ERR = (_[1] = "Index size error", 1), b.DOMSTRING_SIZE_ERR = (_[2] = "DOMString size error", 2), b.HIERARCHY_REQUEST_ERR = (_[3] = "Hierarchy request error", 3)),
        g = (b.WRONG_DOCUMENT_ERR = (_[4] = "Wrong document", 4), b.INVALID_CHARACTER_ERR = (_[5] = "Invalid character", 5), b.NO_DATA_ALLOWED_ERR = (_[6] = "No data allowed", 6), b.NO_MODIFICATION_ALLOWED_ERR = (_[7] = "No modification allowed", 7), b.NOT_FOUND_ERR = (_[8] = "Not found", 8)),
        N = (b.NOT_SUPPORTED_ERR = (_[9] = "Not supported", 9), b.INUSE_ATTRIBUTE_ERR = (_[10] = "Attribute in use", 10));

      function w(e, t) {
        if (t instanceof Error) var n = t;
        else n = this, Error.call(this, _[e]), this.message = _[e], Error.captureStackTrace && Error.captureStackTrace(this, w);
        return n.code = e, t && (this.message = this.message + ": " + t), n
      }

      function S() {}

      function A(e, t) {
        this._node = e, this._refresh = t, R(this)
      }

      function R(e) {
        var t = e._node._inc || e._node.ownerDocument._inc;
        if (e._inc != t) {
          var n = e._refresh(e._node);
          for (var r in re(e, "length", n.length), n) e[r] = n[r];
          e._inc = t
        }
      }

      function O() {}

      function I(e, t) {
        for (var n = e.length; n--;)
          if (e[n] === t) return n
      }

      function P(e, t, n, r) {
        if (r ? t[I(t, r)] = n : t[t.length++] = n, e) {
          n.ownerElement = e;
          var o = e.ownerDocument;
          o && (r && F(o, e, r), function(e, t, n) {
            e && e._inc++, "http://www.w3.org/2000/xmlns/" == n.namespaceURI && (t._nsMap[n.prefix ? n.localName : ""] = n.value)
          }(o, e, n))
        }
      }

      function M(e, t, n) {
        var r = I(t, n);
        if (!(r >= 0)) throw w(g, new Error(e.tagName + "@" + n));
        for (var o = t.length - 1; r < o;) t[r] = t[++r];
        if (t.length = o, e) {
          var i = e.ownerDocument;
          i && (F(i, e, n), n.ownerElement = null)
        }
      }

      function C(e) {
        if (this._features = {}, e)
          for (var t in e) this._features = e[t]
      }

      function D() {}

      function L(e) {
        return ("<" == e ? "&lt;" : ">" == e && "&gt;") || "&" == e && "&amp;" || '"' == e && "&quot;" || "&#" + e.charCodeAt() + ";"
      }

      function j(e, t) {
        if (t(e)) return !0;
        if (e = e.firstChild)
          do {
            if (j(e, t)) return !0
          } while (e = e.nextSibling)
      }

      function U() {}

      function F(e, t, n, r) {
        e && e._inc++, "http://www.w3.org/2000/xmlns/" == n.namespaceURI && delete t._nsMap[n.prefix ? n.localName : ""]
      }

      function x(e, t, n) {
        if (e && e._inc) {
          e._inc++;
          var r = t.childNodes;
          if (n) r[r.length++] = n;
          else {
            for (var o = t.firstChild, i = 0; o;) r[i++] = o, o = o.nextSibling;
            r.length = i
          }
        }
      }

      function B(e, t) {
        var n = t.previousSibling,
          r = t.nextSibling;
        return n ? n.nextSibling = r : e.firstChild = r, r ? r.previousSibling = n : e.lastChild = n, x(e.ownerDocument, e), t
      }

      function H(e, t, n) {
        var r = t.parentNode;
        if (r && r.removeChild(t), t.nodeType === y) {
          var o = t.firstChild;
          if (null == o) return t;
          var i = t.lastChild
        } else o = i = t;
        var a = n ? n.previousSibling : e.lastChild;
        o.previousSibling = a, i.nextSibling = n, a ? a.nextSibling = o : e.firstChild = o, null == n ? e.lastChild = i : n.previousSibling = i;
        do {
          o.parentNode = e
        } while (o !== i && (o = o.nextSibling));
        return x(e.ownerDocument || e, e), t.nodeType == y && (t.firstChild = t.lastChild = null), t
      }

      function k() {
        this._nsMap = {}
      }

      function G() {}

      function X() {}

      function V() {}

      function W() {}

      function q() {}

      function $() {}

      function Y() {}

      function K() {}

      function z() {}

      function Z() {}

      function Q() {}

      function J() {}

      function ee(e, t) {
        var n = [],
          r = 9 == this.nodeType && this.documentElement || this,
          o = r.prefix,
          i = r.namespaceURI;
        if (i && null == o && null == (o = r.lookupPrefix(i))) var a = [{
          namespace: i,
          prefix: null
        }];
        return ne(this, n, e, t, a), n.join("")
      }

      function te(e, t, n) {
        var r = e.prefix || "",
          o = e.namespaceURI;
        if (!r && !o) return !1;
        if ("xml" === r && "http://www.w3.org/XML/1998/namespace" === o || "http://www.w3.org/2000/xmlns/" == o) return !1;
        for (var i = n.length; i--;) {
          var a = n[i];
          if (a.prefix == r) return a.namespace != o
        }
        return !0
      }

      function ne(e, t, n, r, o) {
        if (r) {
          if (!(e = r(e))) return;
          if ("string" == typeof e) return void t.push(e)
        }
        switch (e.nodeType) {
          case u:
            o || (o = []), o.length;
            var i = e.attributes,
              a = i.length,
              d = e.firstChild,
              v = e.tagName;
            n = "http://www.w3.org/1999/xhtml" === e.namespaceURI || n, t.push("<", v);
            for (var b = 0; b < a; b++) "xmlns" == (_ = i.item(b)).prefix ? o.push({
              prefix: _.localName,
              namespace: _.value
            }) : "xmlns" == _.nodeName && o.push({
              prefix: "",
              namespace: _.value
            });
            for (b = 0; b < a; b++) {
              var _;
              if (te(_ = i.item(b), 0, o)) {
                var T = _.prefix || "",
                  g = _.namespaceURI,
                  N = T ? " xmlns:" + T : " xmlns";
                t.push(N, '="', g, '"'), o.push({
                  prefix: T,
                  namespace: g
                })
              }
              ne(_, t, n, r, o)
            }
            if (te(e, 0, o) && (T = e.prefix || "", g = e.namespaceURI, N = T ? " xmlns:" + T : " xmlns", t.push(N, '="', g, '"'), o.push({
                prefix: T,
                namespace: g
              })), d || n && !/^(?:meta|link|img|br|hr|input)$/i.test(v)) {
              if (t.push(">"), n && /^script$/i.test(v))
                for (; d;) d.data ? t.push(d.data) : ne(d, t, n, r, o), d = d.nextSibling;
              else
                for (; d;) ne(d, t, n, r, o), d = d.nextSibling;
              t.push("</", v, ">")
            } else t.push("/>");
            return;
          case m:
          case y:
            for (d = e.firstChild; d;) ne(d, t, n, r, o), d = d.nextSibling;
            return;
          case c:
            return t.push(" ", e.name, '="', e.value.replace(/[<&"]/g, L), '"');
          case l:
            return t.push(e.data.replace(/[<&]/g, L));
          case s:
            return t.push("<![CDATA[", e.data, "]]>");
          case h:
            return t.push("\x3c!--", e.data, "--\x3e");
          case E:
            var w = e.publicId,
              S = e.systemId;
            if (t.push("<!DOCTYPE ", e.name), w) t.push(' PUBLIC "', w), S && "." != S && t.push('" "', S), t.push('">');
            else if (S && "." != S) t.push(' SYSTEM "', S, '">');
            else {
              var A = e.internalSubset;
              A && t.push(" [", A, "]"), t.push(">")
            }
            return;
          case p:
            return t.push("<?", e.target, " ", e.data, "?>");
          case f:
            return t.push("&", e.nodeName, ";");
          default:
            t.push("??", e.nodeName)
        }
      }

      function re(e, t, n) {
        e[t] = n
      }
      b.INVALID_STATE_ERR = (_[11] = "Invalid state", 11), b.SYNTAX_ERR = (_[12] = "Syntax error", 12), b.INVALID_MODIFICATION_ERR = (_[13] = "Invalid modification", 13), b.NAMESPACE_ERR = (_[14] = "Invalid namespace", 14), b.INVALID_ACCESS_ERR = (_[15] = "Invalid access", 15), w.prototype = Error.prototype, o(b, w), S.prototype = {
        length: 0,
        item: function(e) {
          return this[e] || null
        },
        toString: function(e, t) {
          for (var n = [], r = 0; r < this.length; r++) ne(this[r], n, e, t);
          return n.join("")
        }
      }, A.prototype.item = function(e) {
        return R(this), this[e]
      }, i(A, S), O.prototype = {
        length: 0,
        item: S.prototype.item,
        getNamedItem: function(e) {
          for (var t = this.length; t--;) {
            var n = this[t];
            if (n.nodeName == e) return n
          }
        },
        setNamedItem: function(e) {
          var t = e.ownerElement;
          if (t && t != this._ownerElement) throw new w(N);
          var n = this.getNamedItem(e.nodeName);
          return P(this._ownerElement, this, e, n), n
        },
        setNamedItemNS: function(e) {
          var t, n = e.ownerElement;
          if (n && n != this._ownerElement) throw new w(N);
          return t = this.getNamedItemNS(e.namespaceURI, e.localName), P(this._ownerElement, this, e, t), t
        },
        removeNamedItem: function(e) {
          var t = this.getNamedItem(e);
          return M(this._ownerElement, this, t), t
        },
        removeNamedItemNS: function(e, t) {
          var n = this.getNamedItemNS(e, t);
          return M(this._ownerElement, this, n), n
        },
        getNamedItemNS: function(e, t) {
          for (var n = this.length; n--;) {
            var r = this[n];
            if (r.localName == t && r.namespaceURI == e) return r
          }
          return null
        }
      }, C.prototype = {
        hasFeature: function(e, t) {
          var n = this._features[e.toLowerCase()];
          return !(!n || t && !(t in n))
        },
        createDocument: function(e, t, n) {
          var r = new U;
          if (r.implementation = this, r.childNodes = new S, r.doctype = n, n && r.appendChild(n), t) {
            var o = r.createElementNS(e, t);
            r.appendChild(o)
          }
          return r
        },
        createDocumentType: function(e, t, n) {
          var r = new $;
          return r.name = e, r.nodeName = e, r.publicId = t, r.systemId = n, r
        }
      }, D.prototype = {
        firstChild: null,
        lastChild: null,
        previousSibling: null,
        nextSibling: null,
        attributes: null,
        parentNode: null,
        childNodes: null,
        ownerDocument: null,
        nodeValue: null,
        namespaceURI: null,
        prefix: null,
        localName: null,
        insertBefore: function(e, t) {
          return H(this, e, t)
        },
        replaceChild: function(e, t) {
          this.insertBefore(e, t), t && this.removeChild(t)
        },
        removeChild: function(e) {
          return B(this, e)
        },
        appendChild: function(e) {
          return this.insertBefore(e, null)
        },
        hasChildNodes: function() {
          return null != this.firstChild
        },
        cloneNode: function(e) {
          return function e(t, n, o) {
            var i = new n.constructor;
            for (var a in n) {
              var l = n[a];
              "object" != r(l) && l != i[a] && (i[a] = l)
            }
            switch (n.childNodes && (i.childNodes = new S), i.ownerDocument = t, i.nodeType) {
              case u:
                var s = n.attributes,
                  f = i.attributes = new O,
                  d = s.length;
                f._ownerElement = i;
                for (var p = 0; p < d; p++) i.setAttributeNode(e(t, s.item(p), !0));
                break;
              case c:
                o = !0
            }
            if (o)
              for (var h = n.firstChild; h;) i.appendChild(e(t, h, o)), h = h.nextSibling;
            return i
          }(this.ownerDocument || this, this, e)
        },
        normalize: function() {
          for (var e = this.firstChild; e;) {
            var t = e.nextSibling;
            t && t.nodeType == l && e.nodeType == l ? (this.removeChild(t), e.appendData(t.data)) : (e.normalize(), e = t)
          }
        },
        isSupported: function(e, t) {
          return this.ownerDocument.implementation.hasFeature(e, t)
        },
        hasAttributes: function() {
          return this.attributes.length > 0
        },
        lookupPrefix: function(e) {
          for (var t = this; t;) {
            var n = t._nsMap;
            if (n)
              for (var r in n)
                if (n[r] == e) return r;
            t = t.nodeType == c ? t.ownerDocument : t.parentNode
          }
          return null
        },
        lookupNamespaceURI: function(e) {
          for (var t = this; t;) {
            var n = t._nsMap;
            if (n && e in n) return n[e];
            t = t.nodeType == c ? t.ownerDocument : t.parentNode
          }
          return null
        },
        isDefaultNamespace: function(e) {
          return null == this.lookupPrefix(e)
        }
      }, o(a, D), o(a, D.prototype), U.prototype = {
        nodeName: "#document",
        nodeType: m,
        doctype: null,
        documentElement: null,
        _inc: 1,
        insertBefore: function(e, t) {
          if (e.nodeType == y) {
            for (var n = e.firstChild; n;) {
              var r = n.nextSibling;
              this.insertBefore(n, t), n = r
            }
            return e
          }
          return null == this.documentElement && e.nodeType == u && (this.documentElement = e), H(this, e, t), e.ownerDocument = this, e
        },
        removeChild: function(e) {
          return this.documentElement == e && (this.documentElement = null), B(this, e)
        },
        importNode: function(e, t) {
          return function e(t, n, r) {
            var o;
            switch (n.nodeType) {
              case u:
                (o = n.cloneNode(!1)).ownerDocument = t;
              case y:
                break;
              case c:
                r = !0
            }
            if (o || (o = n.cloneNode(!1)), o.ownerDocument = t, o.parentNode = null, r)
              for (var i = n.firstChild; i;) o.appendChild(e(t, i, r)), i = i.nextSibling;
            return o
          }(this, e, t)
        },
        getElementById: function(e) {
          var t = null;
          return j(this.documentElement, (function(n) {
            if (n.nodeType == u && n.getAttribute("id") == e) return t = n, !0
          })), t
        },
        createElement: function(e) {
          var t = new k;
          return t.ownerDocument = this, t.nodeName = e, t.tagName = e, t.childNodes = new S, (t.attributes = new O)._ownerElement = t, t
        },
        createDocumentFragment: function() {
          var e = new Z;
          return e.ownerDocument = this, e.childNodes = new S, e
        },
        createTextNode: function(e) {
          var t = new V;
          return t.ownerDocument = this, t.appendData(e), t
        },
        createComment: function(e) {
          var t = new W;
          return t.ownerDocument = this, t.appendData(e), t
        },
        createCDATASection: function(e) {
          var t = new q;
          return t.ownerDocument = this, t.appendData(e), t
        },
        createProcessingInstruction: function(e, t) {
          var n = new Q;
          return n.ownerDocument = this, n.tagName = n.target = e, n.nodeValue = n.data = t, n
        },
        createAttribute: function(e) {
          var t = new G;
          return t.ownerDocument = this, t.name = e, t.nodeName = e, t.localName = e, t.specified = !0, t
        },
        createEntityReference: function(e) {
          var t = new z;
          return t.ownerDocument = this, t.nodeName = e, t
        },
        createElementNS: function(e, t) {
          var n = new k,
            r = t.split(":"),
            o = n.attributes = new O;
          return n.childNodes = new S, n.ownerDocument = this, n.nodeName = t, n.tagName = t, n.namespaceURI = e, 2 == r.length ? (n.prefix = r[0], n.localName = r[1]) : n.localName = t, o._ownerElement = n, n
        },
        createAttributeNS: function(e, t) {
          var n = new G,
            r = t.split(":");
          return n.ownerDocument = this, n.nodeName = t, n.name = t, n.namespaceURI = e, n.specified = !0, 2 == r.length ? (n.prefix = r[0], n.localName = r[1]) : n.localName = t, n
        }
      }, i(U, D), k.prototype = {
        nodeType: u,
        hasAttribute: function(e) {
          return null != this.getAttributeNode(e)
        },
        getAttribute: function(e) {
          var t = this.getAttributeNode(e);
          return t && t.value || ""
        },
        getAttributeNode: function(e) {
          return this.attributes.getNamedItem(e)
        },
        setAttribute: function(e, t) {
          var n = this.ownerDocument.createAttribute(e);
          n.value = n.nodeValue = "" + t, this.setAttributeNode(n)
        },
        removeAttribute: function(e) {
          var t = this.getAttributeNode(e);
          t && this.removeAttributeNode(t)
        },
        appendChild: function(e) {
          return e.nodeType === y ? this.insertBefore(e, null) : function(e, t) {
            var n = t.parentNode;
            if (n) {
              var r = e.lastChild;
              n.removeChild(t), r = e.lastChild
            }
            return r = e.lastChild, t.parentNode = e, t.previousSibling = r, t.nextSibling = null, r ? r.nextSibling = t : e.firstChild = t, e.lastChild = t, x(e.ownerDocument, e, t), t
          }(this, e)
        },
        setAttributeNode: function(e) {
          return this.attributes.setNamedItem(e)
        },
        setAttributeNodeNS: function(e) {
          return this.attributes.setNamedItemNS(e)
        },
        removeAttributeNode: function(e) {
          return this.attributes.removeNamedItem(e.nodeName)
        },
        removeAttributeNS: function(e, t) {
          var n = this.getAttributeNodeNS(e, t);
          n && this.removeAttributeNode(n)
        },
        hasAttributeNS: function(e, t) {
          return null != this.getAttributeNodeNS(e, t)
        },
        getAttributeNS: function(e, t) {
          var n = this.getAttributeNodeNS(e, t);
          return n && n.value || ""
        },
        setAttributeNS: function(e, t, n) {
          var r = this.ownerDocument.createAttributeNS(e, t);
          r.value = r.nodeValue = "" + n, this.setAttributeNode(r)
        },
        getAttributeNodeNS: function(e, t) {
          return this.attributes.getNamedItemNS(e, t)
        },
        getElementsByTagName: function(e) {
          return new A(this, (function(t) {
            var n = [];
            return j(t, (function(r) {
              r === t || r.nodeType != u || "*" !== e && r.tagName != e || n.push(r)
            })), n
          }))
        },
        getElementsByTagNameNS: function(e, t) {
          return new A(this, (function(n) {
            var r = [];
            return j(n, (function(o) {
              o === n || o.nodeType !== u || "*" !== e && o.namespaceURI !== e || "*" !== t && o.localName != t || r.push(o)
            })), r
          }))
        }
      }, U.prototype.getElementsByTagName = k.prototype.getElementsByTagName, U.prototype.getElementsByTagNameNS = k.prototype.getElementsByTagNameNS, i(k, D), G.prototype.nodeType = c, i(G, D), X.prototype = {
        data: "",
        substringData: function(e, t) {
          return this.data.substring(e, e + t)
        },
        appendData: function(e) {
          e = this.data + e, this.nodeValue = this.data = e, this.length = e.length
        },
        insertData: function(e, t) {
          this.replaceData(e, 0, t)
        },
        appendChild: function(e) {
          throw new Error(_[T])
        },
        deleteData: function(e, t) {
          this.replaceData(e, t, "")
        },
        replaceData: function(e, t, n) {
          n = this.data.substring(0, e) + n + this.data.substring(e + t), this.nodeValue = this.data = n, this.length = n.length
        }
      }, i(X, D), V.prototype = {
        nodeName: "#text",
        nodeType: l,
        splitText: function(e) {
          var t = this.data,
            n = t.substring(e);
          t = t.substring(0, e), this.data = this.nodeValue = t, this.length = t.length;
          var r = this.ownerDocument.createTextNode(n);
          return this.parentNode && this.parentNode.insertBefore(r, this.nextSibling), r
        }
      }, i(V, X), W.prototype = {
        nodeName: "#comment",
        nodeType: h
      }, i(W, X), q.prototype = {
        nodeName: "#cdata-section",
        nodeType: s
      }, i(q, X), $.prototype.nodeType = E, i($, D), Y.prototype.nodeType = v, i(Y, D), K.prototype.nodeType = d, i(K, D), z.prototype.nodeType = f, i(z, D), Z.prototype.nodeName = "#document-fragment", Z.prototype.nodeType = y, i(Z, D), Q.prototype.nodeType = p, i(Q, D), J.prototype.serializeToString = function(e, t, n) {
        return ee.call(e, t, n)
      }, D.prototype.toString = ee;
      try {
        Object.defineProperty && (Object.defineProperty(A.prototype, "length", {
          get: function() {
            return R(this), this.$$length
          }
        }), Object.defineProperty(D.prototype, "textContent", {
          get: function() {
            return function e(t) {
              switch (t.nodeType) {
                case u:
                case y:
                  var n = [];
                  for (t = t.firstChild; t;) 7 !== t.nodeType && 8 !== t.nodeType && n.push(e(t)), t = t.nextSibling;
                  return n.join("");
                default:
                  return t.nodeValue
              }
            }(this)
          },
          set: function(e) {
            switch (this.nodeType) {
              case u:
              case y:
                for (; this.firstChild;) this.removeChild(this.firstChild);
                (e || String(e)) && this.appendChild(this.ownerDocument.createTextNode(e));
                break;
              default:
                this.data = e, this.value = e, this.nodeValue = e
            }
          }
        }), re = function(e, t, n) {
          e["$$" + t] = n
        })
      } catch (e) {}
      n.DOMImplementation = C, n.XMLSerializer = J
    }, {}],
    3: [function(e, t, n) {
      n.entityMap = {
        lt: "<",
        gt: ">",
        amp: "&",
        quot: '"',
        apos: "'",
        Agrave: "À",
        Aacute: "Á",
        Acirc: "Â",
        Atilde: "Ã",
        Auml: "Ä",
        Aring: "Å",
        AElig: "Æ",
        Ccedil: "Ç",
        Egrave: "È",
        Eacute: "É",
        Ecirc: "Ê",
        Euml: "Ë",
        Igrave: "Ì",
        Iacute: "Í",
        Icirc: "Î",
        Iuml: "Ï",
        ETH: "Ð",
        Ntilde: "Ñ",
        Ograve: "Ò",
        Oacute: "Ó",
        Ocirc: "Ô",
        Otilde: "Õ",
        Ouml: "Ö",
        Oslash: "Ø",
        Ugrave: "Ù",
        Uacute: "Ú",
        Ucirc: "Û",
        Uuml: "Ü",
        Yacute: "Ý",
        THORN: "Þ",
        szlig: "ß",
        agrave: "à",
        aacute: "á",
        acirc: "â",
        atilde: "ã",
        auml: "ä",
        aring: "å",
        aelig: "æ",
        ccedil: "ç",
        egrave: "è",
        eacute: "é",
        ecirc: "ê",
        euml: "ë",
        igrave: "ì",
        iacute: "í",
        icirc: "î",
        iuml: "ï",
        eth: "ð",
        ntilde: "ñ",
        ograve: "ò",
        oacute: "ó",
        ocirc: "ô",
        otilde: "õ",
        ouml: "ö",
        oslash: "ø",
        ugrave: "ù",
        uacute: "ú",
        ucirc: "û",
        uuml: "ü",
        yacute: "ý",
        thorn: "þ",
        yuml: "ÿ",
        nbsp: " ",
        iexcl: "¡",
        cent: "¢",
        pound: "£",
        curren: "¤",
        yen: "¥",
        brvbar: "¦",
        sect: "§",
        uml: "¨",
        copy: "©",
        ordf: "ª",
        laquo: "«",
        not: "¬",
        shy: "­­",
        reg: "®",
        macr: "¯",
        deg: "°",
        plusmn: "±",
        sup2: "²",
        sup3: "³",
        acute: "´",
        micro: "µ",
        para: "¶",
        middot: "·",
        cedil: "¸",
        sup1: "¹",
        ordm: "º",
        raquo: "»",
        frac14: "¼",
        frac12: "½",
        frac34: "¾",
        iquest: "¿",
        times: "×",
        divide: "÷",
        forall: "∀",
        part: "∂",
        exist: "∃",
        empty: "∅",
        nabla: "∇",
        isin: "∈",
        notin: "∉",
        ni: "∋",
        prod: "∏",
        sum: "∑",
        minus: "−",
        lowast: "∗",
        radic: "√",
        prop: "∝",
        infin: "∞",
        ang: "∠",
        and: "∧",
        or: "∨",
        cap: "∩",
        cup: "∪",
        int: "∫",
        there4: "∴",
        sim: "∼",
        cong: "≅",
        asymp: "≈",
        ne: "≠",
        equiv: "≡",
        le: "≤",
        ge: "≥",
        sub: "⊂",
        sup: "⊃",
        nsub: "⊄",
        sube: "⊆",
        supe: "⊇",
        oplus: "⊕",
        otimes: "⊗",
        perp: "⊥",
        sdot: "⋅",
        Alpha: "Α",
        Beta: "Β",
        Gamma: "Γ",
        Delta: "Δ",
        Epsilon: "Ε",
        Zeta: "Ζ",
        Eta: "Η",
        Theta: "Θ",
        Iota: "Ι",
        Kappa: "Κ",
        Lambda: "Λ",
        Mu: "Μ",
        Nu: "Ν",
        Xi: "Ξ",
        Omicron: "Ο",
        Pi: "Π",
        Rho: "Ρ",
        Sigma: "Σ",
        Tau: "Τ",
        Upsilon: "Υ",
        Phi: "Φ",
        Chi: "Χ",
        Psi: "Ψ",
        Omega: "Ω",
        alpha: "α",
        beta: "β",
        gamma: "γ",
        delta: "δ",
        epsilon: "ε",
        zeta: "ζ",
        eta: "η",
        theta: "θ",
        iota: "ι",
        kappa: "κ",
        lambda: "λ",
        mu: "μ",
        nu: "ν",
        xi: "ξ",
        omicron: "ο",
        pi: "π",
        rho: "ρ",
        sigmaf: "ς",
        sigma: "σ",
        tau: "τ",
        upsilon: "υ",
        phi: "φ",
        chi: "χ",
        psi: "ψ",
        omega: "ω",
        thetasym: "ϑ",
        upsih: "ϒ",
        piv: "ϖ",
        OElig: "Œ",
        oelig: "œ",
        Scaron: "Š",
        scaron: "š",
        Yuml: "Ÿ",
        fnof: "ƒ",
        circ: "ˆ",
        tilde: "˜",
        ensp: " ",
        emsp: " ",
        thinsp: " ",
        zwnj: "‌",
        zwj: "‍",
        lrm: "‎",
        rlm: "‏",
        ndash: "–",
        mdash: "—",
        lsquo: "‘",
        rsquo: "’",
        sbquo: "‚",
        ldquo: "“",
        rdquo: "”",
        bdquo: "„",
        dagger: "†",
        Dagger: "‡",
        bull: "•",
        hellip: "…",
        permil: "‰",
        prime: "′",
        Prime: "″",
        lsaquo: "‹",
        rsaquo: "›",
        oline: "‾",
        euro: "€",
        trade: "™",
        larr: "←",
        uarr: "↑",
        rarr: "→",
        darr: "↓",
        harr: "↔",
        crarr: "↵",
        lceil: "⌈",
        rceil: "⌉",
        lfloor: "⌊",
        rfloor: "⌋",
        loz: "◊",
        spades: "♠",
        clubs: "♣",
        hearts: "♥",
        diams: "♦"
      }
    }, {}],
    4: [function(e, t, n) {
      var r = /[A-Z_a-z\xC0-\xD6\xD8-\xF6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/,
        o = new RegExp("[\\-\\.0-9" + r.source.slice(1, -1) + "\\u00B7\\u0300-\\u036F\\u203F-\\u2040]"),
        i = new RegExp("^" + r.source + o.source + "*(?::" + r.source + o.source + "*)?$");

      function a() {}

      function u(e, t) {
        return t.lineNumber = e.lineNumber, t.columnNumber = e.columnNumber, t
      }

      function c(e, t, n, r, o, i) {
        for (var a, u = ++t, c = 0;;) {
          var l = e.charAt(u);
          switch (l) {
            case "=":
              if (1 === c) a = e.slice(t, u), c = 3;
              else {
                if (2 !== c) throw new Error("attribute equal must after attrName");
                c = 3
              }
              break;
            case "'":
            case '"':
              if (3 === c || 1 === c) {
                if (1 === c && (i.warning('attribute value must after "="'), a = e.slice(t, u)), t = u + 1, !((u = e.indexOf(l, t)) > 0)) throw new Error("attribute value no end '" + l + "' match");
                s = e.slice(t, u).replace(/&#?\w+;/g, o), n.add(a, s, t - 1), c = 5
              } else {
                if (4 != c) throw new Error('attribute value must after "="');
                s = e.slice(t, u).replace(/&#?\w+;/g, o), n.add(a, s, t), i.warning('attribute "' + a + '" missed start quot(' + l + ")!!"), t = u + 1, c = 5
              }
              break;
            case "/":
              switch (c) {
                case 0:
                  n.setTagName(e.slice(t, u));
                case 5:
                case 6:
                case 7:
                  c = 7, n.closed = !0;
                case 4:
                case 1:
                case 2:
                  break;
                default:
                  throw new Error("attribute invalid close char('/')")
              }
              break;
            case "":
              return i.error("unexpected end of input"), 0 == c && n.setTagName(e.slice(t, u)), u;
            case ">":
              switch (c) {
                case 0:
                  n.setTagName(e.slice(t, u));
                case 5:
                case 6:
                case 7:
                  break;
                case 4:
                case 1:
                  "/" === (s = e.slice(t, u)).slice(-1) && (n.closed = !0, s = s.slice(0, -1));
                case 2:
                  2 === c && (s = a), 4 == c ? (i.warning('attribute "' + s + '" missed quot(")!!'), n.add(a, s.replace(/&#?\w+;/g, o), t)) : ("http://www.w3.org/1999/xhtml" === r[""] && s.match(/^(?:disabled|checked|selected)$/i) || i.warning('attribute "' + s + '" missed value!! "' + s + '" instead!!'), n.add(s, s, t));
                  break;
                case 3:
                  throw new Error("attribute value missed!!")
              }
              return u;
            case "":
              l = " ";
            default:
              if (l <= " ") switch (c) {
                case 0:
                  n.setTagName(e.slice(t, u)), c = 6;
                  break;
                case 1:
                  a = e.slice(t, u), c = 2;
                  break;
                case 4:
                  var s = e.slice(t, u).replace(/&#?\w+;/g, o);
                  i.warning('attribute "' + s + '" missed quot(")!!'), n.add(a, s, t);
                case 5:
                  c = 6
              } else switch (c) {
                case 2:
                  n.tagName, "http://www.w3.org/1999/xhtml" === r[""] && a.match(/^(?:disabled|checked|selected)$/i) || i.warning('attribute "' + a + '" missed value!! "' + a + '" instead2!!'), n.add(a, a, t), t = u, c = 1;
                  break;
                case 5:
                  i.warning('attribute space is required"' + a + '"!!');
                case 6:
                  c = 1, t = u;
                  break;
                case 3:
                  c = 4, t = u;
                  break;
                case 7:
                  throw new Error("elements closed character '/' and '>' must be connected to")
              }
          }
          u++
        }
      }

      function l(e, t, n) {
        for (var r = e.tagName, o = null, i = e.length; i--;) {
          var a = e[i],
            u = a.qName,
            c = a.value;
          if ((p = u.indexOf(":")) > 0) var l = a.prefix = u.slice(0, p),
            s = u.slice(p + 1),
            f = "xmlns" === l && s;
          else s = u, l = null, f = "xmlns" === u && "";
          a.localName = s, !1 !== f && (null == o && (o = {}, d(n, n = {})), n[f] = o[f] = c, a.uri = "http://www.w3.org/2000/xmlns/", t.startPrefixMapping(f, c))
        }
        for (i = e.length; i--;)(l = (a = e[i]).prefix) && ("xml" === l && (a.uri = "http://www.w3.org/XML/1998/namespace"), "xmlns" !== l && (a.uri = n[l || ""]));
        var p;
        (p = r.indexOf(":")) > 0 ? (l = e.prefix = r.slice(0, p), s = e.localName = r.slice(p + 1)) : (l = null, s = e.localName = r);
        var h = e.uri = n[l || ""];
        if (t.startElement(h, s, r, e), !e.closed) return e.currentNSMap = n, e.localNSMap = o, !0;
        if (t.endElement(h, s, r), o)
          for (l in o) t.endPrefixMapping(l)
      }

      function s(e, t, n, r, o) {
        if (/^(?:script|textarea)$/i.test(n)) {
          var i = e.indexOf("</" + n + ">", t),
            a = e.substring(t + 1, i);
          if (/[&<]/.test(a)) return /^script$/i.test(n) ? (o.characters(a, 0, a.length), i) : (a = a.replace(/&#?\w+;/g, r), o.characters(a, 0, a.length), i)
        }
        return t + 1
      }

      function f(e, t, n, r) {
        var o = r[n];
        return null == o && ((o = e.lastIndexOf("</" + n + ">")) < t && (o = e.lastIndexOf("</" + n)), r[n] = o), o < t
      }

      function d(e, t) {
        for (var n in e) t[n] = e[n]
      }

      function p(e, t, n, r) {
        switch (e.charAt(t + 2)) {
          case "-":
            return "-" === e.charAt(t + 3) ? (o = e.indexOf("--\x3e", t + 4)) > t ? (n.comment(e, t + 4, o - t - 4), o + 3) : (r.error("Unclosed comment"), -1) : -1;
          default:
            if ("CDATA[" == e.substr(t + 3, 6)) {
              var o = e.indexOf("]]>", t + 9);
              return n.startCDATA(), n.characters(e, t + 9, o - t - 9), n.endCDATA(), o + 3
            }
            var i = function(e, t) {
                var n, r = [],
                  o = /'[^']+'|"[^"]+"|[^\s<>\/=]+=?|(\/?\s*>|<)/g;
                for (o.lastIndex = t, o.exec(e); n = o.exec(e);)
                  if (r.push(n), n[1]) return r
              }(e, t),
              a = i.length;
            if (a > 1 && /!doctype/i.test(i[0][0])) {
              var u = i[1][0],
                c = a > 3 && /^public$/i.test(i[2][0]) && i[3][0],
                l = a > 4 && i[4][0],
                s = i[a - 1];
              return n.startDTD(u, c && c.replace(/^(['"])(.*?)\1$/, "$2"), l && l.replace(/^(['"])(.*?)\1$/, "$2")), n.endDTD(), s.index + s[0].length
            }
        }
        return -1
      }

      function h(e, t, n) {
        var r = e.indexOf("?>", t);
        if (r) {
          var o = e.substring(t, r).match(/^<\?(\S*)\s*([\s\S]*?)\s*$/);
          return o ? (o[0].length, n.processingInstruction(o[1], o[2]), r + 2) : -1
        }
        return -1
      }

      function m(e) {}
      a.prototype = {
        parse: function(e, t, n) {
          var r = this.domBuilder;
          r.startDocument(), d(t, t = {}),
            function(e, t, n, r, o) {
              function i(e) {
                var t = e.slice(1, -1);
                return t in n ? n[t] : "#" === t.charAt(0) ? function(e) {
                  if (e > 65535) {
                    var t = 55296 + ((e -= 65536) >> 10),
                      n = 56320 + (1023 & e);
                    return String.fromCharCode(t, n)
                  }
                  return String.fromCharCode(e)
                }(parseInt(t.substr(1).replace("x", "0x"))) : (o.error("entity not found:" + e), e)
              }

              function a(t) {
                if (t > g) {
                  var n = e.substring(g, t).replace(/&#?\w+;/g, i);
                  b && d(g), r.characters(n, 0, t - g), g = t
                }
              }

              function d(t, n) {
                for (; t >= y && (n = v.exec(e));) E = n.index, y = E + n[0].length, b.lineNumber++;
                b.columnNumber = t - E + 1
              }
              for (var E = 0, y = 0, v = /.*(?:\r\n?|\n)|.*$/g, b = r.locator, _ = [{
                  currentNSMap: t
                }], T = {}, g = 0;;) {
                try {
                  var N = e.indexOf("<", g);
                  if (N < 0) {
                    if (!e.substr(g).match(/^\s*$/)) {
                      var w = r.doc,
                        S = w.createTextNode(e.substr(g));
                      w.appendChild(S), r.currentElement = S
                    }
                    return
                  }
                  switch (N > g && a(N), e.charAt(N + 1)) {
                    case "/":
                      var A = e.indexOf(">", N + 3),
                        R = e.substring(N + 2, A),
                        O = _.pop();
                      A < 0 ? (R = e.substring(N + 2).replace(/[\s<].*/, ""), o.error("end tag name: " + R + " is not complete:" + O.tagName), A = N + 1 + R.length) : R.match(/\s</) && (R = R.replace(/[\s<].*/, ""), o.error("end tag name: " + R + " maybe not complete"), A = N + 1 + R.length);
                      var I = O.localNSMap,
                        P = O.tagName == R;
                      if (P || O.tagName && O.tagName.toLowerCase() == R.toLowerCase()) {
                        if (r.endElement(O.uri, O.localName, R), I)
                          for (var M in I) r.endPrefixMapping(M);
                        P || o.fatalError("end tag name: " + R + " is not match the current start tagName:" + O.tagName)
                      } else _.push(O);
                      A++;
                      break;
                    case "?":
                      b && d(N), A = h(e, N, r);
                      break;
                    case "!":
                      b && d(N), A = p(e, N, r, o);
                      break;
                    default:
                      b && d(N);
                      var C = new m,
                        D = _[_.length - 1].currentNSMap,
                        L = (A = c(e, N, C, D, i, o), C.length);
                      if (!C.closed && f(e, A, C.tagName, T) && (C.closed = !0, n.nbsp || o.warning("unclosed xml attribute")), b && L) {
                        for (var j = u(b, {}), U = 0; U < L; U++) {
                          var F = C[U];
                          d(F.offset), F.locator = u(b, {})
                        }
                        r.locator = j, l(C, r, D) && _.push(C), r.locator = b
                      } else l(C, r, D) && _.push(C);
                      "http://www.w3.org/1999/xhtml" !== C.uri || C.closed ? A++ : A = s(e, A, C.tagName, i, r)
                  }
                } catch (e) {
                  o.error("element parse error: " + e), A = -1
                }
                A > g ? g = A : a(Math.max(N, g) + 1)
              }
            }(e, t, n, r, this.errorHandler), r.endDocument()
        }
      }, m.prototype = {
        setTagName: function(e) {
          if (!i.test(e)) throw new Error("invalid tagName:" + e);
          this.tagName = e
        },
        add: function(e, t, n) {
          if (!i.test(e)) throw new Error("invalid attribute:" + e);
          this[this.length++] = {
            qName: e,
            value: t,
            offset: n
          }
        },
        length: 0,
        getLocalName: function(e) {
          return this[e].localName
        },
        getLocator: function(e) {
          return this[e].locator
        },
        getQName: function(e) {
          return this[e].qName
        },
        getURI: function(e) {
          return this[e].uri
        },
        getValue: function(e) {
          return this[e].value
        }
      }, n.XMLReader = a
    }, {}],
    5: [function(e, t, n) {
      function o(e) {
        return (o = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
          return typeof e
        } : function(e) {
          return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
        })(e)
      }
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.default = void 0;
      var i, a = (i = e("./HTMLAudioElement")) && i.__esModule ? i : {
        default: i
      };

      function u(e, t) {
        for (var n = 0; n < t.length; n++) {
          var r = t[n];
          r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, "symbol" === o(i = function(e, t) {
            if ("object" !== o(e) || null === e) return e;
            var n = e[Symbol.toPrimitive];
            if (void 0 !== n) {
              var r = n.call(e, t);
              if ("object" !== o(r)) return r;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(e)
          }(r.key, "string")) ? i : String(i), r)
        }
        var i
      }

      function c() {
        return (c = "undefined" != typeof Reflect && Reflect.get ? Reflect.get.bind() : function(e, t, n) {
          var r = function(e, t) {
            for (; !Object.prototype.hasOwnProperty.call(e, t) && null !== (e = f(e)););
            return e
          }(e, t);
          if (r) {
            var o = Object.getOwnPropertyDescriptor(r, t);
            return o.get ? o.get.call(arguments.length < 3 ? e : n) : o.value
          }
        }).apply(this, arguments)
      }

      function l(e, t) {
        return (l = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
          return e.__proto__ = t, e
        })(e, t)
      }

      function s(e) {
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
          var n, r = f(e);
          if (t) {
            var i = f(this).constructor;
            n = Reflect.construct(r, arguments, i)
          } else n = r.apply(this, arguments);
          return function(e, t) {
            if (t && ("object" === o(t) || "function" == typeof t)) return t;
            if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
            return function(e) {
              if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return e
            }(e)
          }(this, n)
        }
      }

      function f(e) {
        return (f = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
          return e.__proto__ || Object.getPrototypeOf(e)
        })(e)
      }
      var d = 1,
        p = {},
        h = function(e) {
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
            }), t && l(e, t)
          }(i, a.default);
          var t, n, o = s(i);

          function i(e) {
            var t;
            ! function(e, t) {
              if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }(this, i), (t = o.call(this))._$sn = d++, t.HAVE_NOTHING = 0, t.HAVE_METADATA = 1, t.HAVE_CURRENT_DATA = 2, t.HAVE_FUTURE_DATA = 3, t.HAVE_ENOUGH_DATA = 4, t.readyState = 0;
            var n = r.createInnerAudioContext();
            return p[t._$sn] = n, t._canplayEvents = ["load", "loadend", "canplay", "canplaythrough", "loadedmetadata"], n.onCanplay((function() {
              t._loaded = !0, t.readyState = t.HAVE_CURRENT_DATA, t._canplayEvents.forEach((function(e) {
                t.dispatchEvent({
                  type: e
                })
              }))
            })), n.onPlay((function() {
              t._paused = p[t._$sn].paused, t.dispatchEvent({
                type: "play"
              })
            })), n.onPause((function() {
              t._paused = p[t._$sn].paused, t.dispatchEvent({
                type: "pause"
              })
            })), n.onEnded((function() {
              t._paused = p[t._$sn].paused, !1 === p[t._$sn].loop && t.dispatchEvent({
                type: "ended"
              }), t.readyState = 4
            })), n.onError((function() {
              t._paused = p[t._$sn].paused, t.dispatchEvent({
                type: "error"
              })
            })), e ? t.src = e : t._src = "", t._loop = n.loop, t._autoplay = n.autoplay, t._paused = n.paused, t._volume = n.volume, t._muted = !1, t
          }
          return t = i, (n = [{
            key: "addEventListener",
            value: function(e, t) {
              var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
              c(f(i.prototype), "addEventListener", this).call(this, e, t, n), e = String(e).toLowerCase(), this._loaded && -1 !== this._canplayEvents.indexOf(e) && this.dispatchEvent({
                type: e
              })
            }
          }, {
            key: "load",
            value: function() {}
          }, {
            key: "play",
            value: function() {
              p[this._$sn].play()
            }
          }, {
            key: "resume",
            value: function() {
              p[this._$sn].resume()
            }
          }, {
            key: "pause",
            value: function() {
              p[this._$sn].pause()
            }
          }, {
            key: "stop",
            value: function() {
              p[this._$sn].stop()
            }
          }, {
            key: "destroy",
            value: function() {
              p[this._$sn].destroy()
            }
          }, {
            key: "canPlayType",
            value: function() {
              var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
              return "string" != typeof e ? "" : e.indexOf("audio/mpeg") > -1 || e.indexOf("audio/mp4") ? "probably" : ""
            }
          }, {
            key: "currentTime",
            get: function() {
              return p[this._$sn].currentTime
            },
            set: function(e) {
              p[this._$sn].seek(e)
            }
          }, {
            key: "duration",
            get: function() {
              return p[this._$sn].duration
            }
          }, {
            key: "src",
            get: function() {
              return this._src
            },
            set: function(e) {
              this._src = e, this._loaded = !1, this.readyState = this.HAVE_NOTHING, p[this._$sn].src = e
            }
          }, {
            key: "loop",
            get: function() {
              return this._loop
            },
            set: function(e) {
              this._loop = e, p[this._$sn].loop = e
            }
          }, {
            key: "autoplay",
            get: function() {
              return this.autoplay
            },
            set: function(e) {
              this._autoplay = e, p[this._$sn].autoplay = e
            }
          }, {
            key: "paused",
            get: function() {
              return this._paused
            }
          }, {
            key: "volume",
            get: function() {
              return this._volume
            },
            set: function(e) {
              this._volume = e, this._muted || (p[this._$sn].volume = e)
            }
          }, {
            key: "muted",
            get: function() {
              return this._muted
            },
            set: function(e) {
              this._muted = e, p[this._$sn].volume = e ? 0 : this._volume
            }
          }, {
            key: "cloneNode",
            value: function() {
              var e = new i;
              return e.loop = this.loop, e.autoplay = this.autoplay, e.src = this.src, e
            }
          }]) && u(t.prototype, n), Object.defineProperty(t, "prototype", {
            writable: !1
          }), i
        }();
      n.default = h
    }, {
      "./HTMLAudioElement": 13
    }],
    6: [function(e, t, n) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.default = function() {
        var e = r.createCanvas();
        return e.type = "canvas", e.getContext, e.getBoundingClientRect = function() {
          return {
            top: 0,
            left: 0,
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, e.style = {
          top: "0px",
          left: "0px",
          width: o.innerWidth + "px",
          height: o.innerHeight + "px"
        }, e.addEventListener = function(e, t) {
          var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          document.addEventListener(e, t, n)
        }, e.removeEventListener = function(e, t) {
          document.removeEventListener(e, t)
        }, e.dispatchEvent = function() {
          var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          console.log("canvas.dispatchEvent", e.type, e)
        }, Object.defineProperty(e, "clientWidth", {
          enumerable: !0,
          get: function() {
            return o.innerWidth
          }
        }), Object.defineProperty(e, "clientHeight", {
          enumerable: !0,
          get: function() {
            return o.innerHeight
          }
        }), e
      };
      var o = e("./WindowProperties")
    }, {
      "./WindowProperties": 24
    }],
    7: [function(e, t, n) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.default = void 0;
      var r, o = (r = e("./Node")) && r.__esModule ? r : {
        default: r
      };

      function i(e) {
        return (i = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
          return typeof e
        } : function(e) {
          return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
        })(e)
      }

      function a(e, t) {
        return (a = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
          return e.__proto__ = t, e
        })(e, t)
      }

      function u(e) {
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
          var n, r = l(e);
          if (t) {
            var o = l(this).constructor;
            n = Reflect.construct(r, arguments, o)
          } else n = r.apply(this, arguments);
          return function(e, t) {
            if (t && ("object" === i(t) || "function" == typeof t)) return t;
            if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
            return c(e)
          }(this, n)
        }
      }

      function c(e) {
        if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
        return e
      }

      function l(e) {
        return (l = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
          return e.__proto__ || Object.getPrototypeOf(e)
        })(e)
      }

      function s(e, t, n) {
        return (t = f(t)) in e ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : e[t] = n, e
      }

      function f(e) {
        var t = function(e, t) {
          if ("object" !== i(e) || null === e) return e;
          var n = e[Symbol.toPrimitive];
          if (void 0 !== n) {
            var r = n.call(e, t);
            if ("object" !== i(r)) return r;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(e)
        }(e, "string");
        return "symbol" === i(t) ? t : String(t)
      }
      var d = function(e) {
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
        }(r, o.default);
        var t, n = u(r);

        function r() {
          var e;
          return function(e, t) {
            if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
          }(this, r), s(c(e = n.call(this)), "className", ""), s(c(e), "children", []), e
        }
        return t = r, Object.defineProperty(t, "prototype", {
          writable: !1
        }), t
      }();
      n.default = d
    }, {
      "./Node": 21
    }],
    8: [function(e, t, n) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.default = void 0;
      var r = function(e, t, n) {
        return Object.defineProperty(e, "prototype", {
          writable: !1
        }), e
      }((function e() {
        ! function(e, t) {
          if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
        }(this, e)
      }));
      n.default = r
    }, {}],
    9: [function(e, t, n) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.default = void 0;
      var o = e("../util/index.js");

      function i(e) {
        return (i = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
          return typeof e
        } : function(e) {
          return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
        })(e)
      }

      function a(e, t, n) {
        return (t = u(t)) in e ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : e[t] = n, e
      }

      function u(e) {
        var t = function(e, t) {
          if ("object" !== i(e) || null === e) return e;
          var n = e[Symbol.toPrimitive];
          if (void 0 !== n) {
            var r = n.call(e, t);
            if ("object" !== i(r)) return r;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(e)
        }(e, "string");
        return "symbol" === i(t) ? t : String(t)
      }
      var c = function(e, t, n) {
        return Object.defineProperty(e, "prototype", {
          writable: !1
        }), e
      }((function e(t) {
        ! function(e, t) {
          if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
        }(this, e), a(this, "touches", []), a(this, "targetTouches", []), a(this, "changedTouches", []), a(this, "preventDefault", o.noop), a(this, "stopPropagation", o.noop), this.type = t, this.target = window.canvas, this.currentTarget = window.canvas
      }));

      function l(e) {
        return function(t) {
          var n = new c(e);
          n.touches = t.touches, n.targetTouches = Array.prototype.slice.call(t.touches), n.changedTouches = t.changedTouches, n.timeStamp = t.timeStamp, document.dispatchEvent(n)
        }
      }
      n.default = c, r.onTouchStart(l("touchstart")), r.onTouchMove(l("touchmove")), r.onTouchEnd(l("touchend")), r.onTouchCancel(l("touchcancel"))
    }, {
      "../util/index.js": 31
    }],
    10: [function(e, t, n) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), Object.defineProperty(n, "MouseEvent", {
        enumerable: !0,
        get: function() {
          return o.default
        }
      }), Object.defineProperty(n, "TouchEvent", {
        enumerable: !0,
        get: function() {
          return r.default
        }
      });
      var r = i(e("./TouchEvent")),
        o = i(e("./MouseEvent"));

      function i(e) {
        return e && e.__esModule ? e : {
          default: e
        }
      }
    }, {
      "./MouseEvent": 8,
      "./TouchEvent": 9
    }],
    11: [function(e, t, n) {
      function r(e) {
        return (r = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
          return typeof e
        } : function(e) {
          return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
        })(e)
      }

      function o(e, t) {
        for (var n = 0; n < t.length; n++) {
          var o = t[n];
          o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, "symbol" === r(i = function(e, t) {
            if ("object" !== r(e) || null === e) return e;
            var n = e[Symbol.toPrimitive];
            if (void 0 !== n) {
              var o = n.call(e, t);
              if ("object" !== r(o)) return o;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(e)
          }(o.key, "string")) ? i : String(i), o)
        }
        var i
      }
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.default = void 0;
      var i = new WeakMap,
        a = function() {
          function e() {
            ! function(e, t) {
              if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }(this, e), i.set(this, {})
          }
          var t, n;
          return t = e, (n = [{
            key: "addEventListener",
            value: function(e, t) {
              var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                r = i.get(this);
              r || (r = {}, i.set(this, r)), r[e] || (r[e] = []), r[e].push(t), n.capture, n.once, n.passive
            }
          }, {
            key: "removeEventListener",
            value: function(e, t) {
              var n = i.get(this);
              if (n) {
                var r = n[e];
                if (r && r.length > 0)
                  for (var o = r.length; o--; o > 0)
                    if (r[o] === t) {
                      r.splice(o, 1);
                      break
                    }
              }
            }
          }, {
            key: "dispatchEvent",
            value: function() {
              var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                t = i.get(this)[e.type];
              if (t)
                for (var n = 0; n < t.length; n++) t[n](e)
            }
          }]) && o(t.prototype, n), Object.defineProperty(t, "prototype", {
            writable: !1
          }), e
        }();
      n.default = a
    }, {}],
    12: [function(e, t, n) {
      function r(e) {
        return (r = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
          return typeof e
        } : function(e) {
          return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
        })(e)
      }

      function o(e, t) {
        for (var n = 0; n < t.length; n++) {
          var o = t[n];
          o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, "symbol" === r(i = function(e, t) {
            if ("object" !== r(e) || null === e) return e;
            var n = e[Symbol.toPrimitive];
            if (void 0 !== n) {
              var o = n.call(e, t);
              if ("object" !== r(o)) return o;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(e)
          }(o.key, "string")) ? i : String(i), o)
        }
        var i
      }
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.default = void 0;
      var i = function() {
        function e() {
          ! function(e, t) {
            if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
          }(this, e)
        }
        var t, n;
        return t = e, (n = [{
          key: "construct",
          value: function() {}
        }]) && o(t.prototype, n), Object.defineProperty(t, "prototype", {
          writable: !1
        }), e
      }();
      n.default = i
    }, {}],
    13: [function(e, t, n) {
      function r(e) {
        return (r = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
          return typeof e
        } : function(e) {
          return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
        })(e)
      }
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.default = void 0;
      var o, i = (o = e("./HTMLMediaElement")) && o.__esModule ? o : {
        default: o
      };

      function a(e, t) {
        return (a = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
          return e.__proto__ = t, e
        })(e, t)
      }

      function u(e) {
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
            var i = c(this).constructor;
            n = Reflect.construct(o, arguments, i)
          } else n = o.apply(this, arguments);
          return function(e, t) {
            if (t && ("object" === r(t) || "function" == typeof t)) return t;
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
      var l = function(e) {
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
        }(r, i.default);
        var t, n = u(r);

        function r() {
          return function(e, t) {
            if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
          }(this, r), n.call(this, "audio")
        }
        return t = r, Object.defineProperty(t, "prototype", {
          writable: !1
        }), t
      }();
      n.default = l
    }, {
      "./HTMLMediaElement": 17
    }],
    14: [function(e, t, n) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.default = void 0;
      var r, o = (r = e("./Canvas")) && r.__esModule ? r : {
        default: r
      };
      GameGlobal.screencanvas = GameGlobal.screencanvas || new o.default;
      var i = GameGlobal.screencanvas.constructor;
      n.default = i
    }, {
      "./Canvas": 6
    }],
    15: [function(e, t, n) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.default = void 0;
      var r, o = (r = e("./Element")) && r.__esModule ? r : {
          default: r
        },
        i = e("./util/index.js"),
        a = e("./WindowProperties");

      function u(e) {
        return (u = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
          return typeof e
        } : function(e) {
          return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
        })(e)
      }

      function c(e, t) {
        for (var n = 0; n < t.length; n++) {
          var r = t[n];
          r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, h(r.key), r)
        }
      }

      function l(e, t) {
        return (l = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
          return e.__proto__ = t, e
        })(e, t)
      }

      function s(e) {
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
          var n, r = d(e);
          if (t) {
            var o = d(this).constructor;
            n = Reflect.construct(r, arguments, o)
          } else n = r.apply(this, arguments);
          return function(e, t) {
            if (t && ("object" === u(t) || "function" == typeof t)) return t;
            if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
            return f(e)
          }(this, n)
        }
      }

      function f(e) {
        if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
        return e
      }

      function d(e) {
        return (d = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
          return e.__proto__ || Object.getPrototypeOf(e)
        })(e)
      }

      function p(e, t, n) {
        return (t = h(t)) in e ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : e[t] = n, e
      }

      function h(e) {
        var t = function(e, t) {
          if ("object" !== u(e) || null === e) return e;
          var n = e[Symbol.toPrimitive];
          if (void 0 !== n) {
            var r = n.call(e, t);
            if ("object" !== u(r)) return r;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(e)
        }(e, "string");
        return "symbol" === u(t) ? t : String(t)
      }
      var m = function(e) {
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
          }), t && l(e, t)
        }(u, o.default);
        var t, n, r = s(u);

        function u() {
          var e, t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          return function(e, t) {
            if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
          }(this, u), p(f(e = r.call(this)), "className", ""), p(f(e), "childern", []), p(f(e), "style", {
            width: "".concat(a.innerWidth, "px"),
            height: "".concat(a.innerHeight, "px")
          }), p(f(e), "insertBefore", i.noop), p(f(e), "innerHTML", ""), e.tagName = t.toUpperCase(), e
        }
        return t = u, (n = [{
          key: "setAttribute",
          value: function(e, t) {
            this[e] = t
          }
        }, {
          key: "getAttribute",
          value: function(e) {
            return this[e]
          }
        }, {
          key: "clientWidth",
          get: function() {
            var e = parseInt(this.style.fontSize, 10) * this.innerHTML.length;
            return Number.isNaN(e) ? 0 : e
          }
        }, {
          key: "clientHeight",
          get: function() {
            var e = parseInt(this.style.fontSize, 10);
            return Number.isNaN(e) ? 0 : e
          }
        }, {
          key: "getBoundingClientRect",
          value: function() {
            return {
              top: 0,
              left: 0,
              width: a.innerWidth,
              height: a.innerHeight
            }
          }
        }, {
          key: "focus",
          value: function() {}
        }]) && c(t.prototype, n), Object.defineProperty(t, "prototype", {
          writable: !1
        }), u
      }();
      n.default = m
    }, {
      "./Element": 7,
      "./WindowProperties": 24,
      "./util/index.js": 31
    }],
    16: [function(e, t, n) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.default = void 0;
      var o = r.createImage().constructor;
      n.default = o
    }, {}],
    17: [function(e, t, n) {
      function r(e) {
        return (r = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
          return typeof e
        } : function(e) {
          return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
        })(e)
      }
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.default = void 0;
      var o, i = (o = e("./HTMLElement")) && o.__esModule ? o : {
        default: o
      };

      function a(e, t) {
        for (var n = 0; n < t.length; n++) {
          var o = t[n];
          o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, "symbol" === r(i = function(e, t) {
            if ("object" !== r(e) || null === e) return e;
            var n = e[Symbol.toPrimitive];
            if (void 0 !== n) {
              var o = n.call(e, t);
              if ("object" !== r(o)) return o;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(e)
          }(o.key, "string")) ? i : String(i), o)
        }
        var i
      }

      function u(e, t) {
        return (u = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
          return e.__proto__ = t, e
        })(e, t)
      }

      function c(e) {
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
          var n, o = l(e);
          if (t) {
            var i = l(this).constructor;
            n = Reflect.construct(o, arguments, i)
          } else n = o.apply(this, arguments);
          return function(e, t) {
            if (t && ("object" === r(t) || "function" == typeof t)) return t;
            if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
            return function(e) {
              if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return e
            }(e)
          }(this, n)
        }
      }

      function l(e) {
        return (l = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
          return e.__proto__ || Object.getPrototypeOf(e)
        })(e)
      }
      var s = function(e) {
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
          }), t && u(e, t)
        }(o, i.default);
        var t, n, r = c(o);

        function o(e) {
          return function(e, t) {
            if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
          }(this, o), r.call(this, e)
        }
        return t = o, (n = [{
          key: "addTextTrack",
          value: function() {}
        }, {
          key: "captureStream",
          value: function() {}
        }, {
          key: "fastSeek",
          value: function() {}
        }, {
          key: "load",
          value: function() {}
        }, {
          key: "pause",
          value: function() {}
        }, {
          key: "play",
          value: function() {}
        }]) && a(t.prototype, n), Object.defineProperty(t, "prototype", {
          writable: !1
        }), o
      }();
      n.default = s
    }, {
      "./HTMLElement": 15
    }],
    18: [function(e, t, n) {
      function r(e) {
        return (r = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
          return typeof e
        } : function(e) {
          return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
        })(e)
      }
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.default = void 0;
      var o, i = (o = e("./HTMLMediaElement")) && o.__esModule ? o : {
        default: o
      };

      function a(e, t) {
        return (a = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
          return e.__proto__ = t, e
        })(e, t)
      }

      function u(e) {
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
            var i = c(this).constructor;
            n = Reflect.construct(o, arguments, i)
          } else n = o.apply(this, arguments);
          return function(e, t) {
            if (t && ("object" === r(t) || "function" == typeof t)) return t;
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
      var l = function(e) {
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
        }(r, i.default);
        var t, n = u(r);

        function r() {
          return function(e, t) {
            if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
          }(this, r), n.call(this, "video")
        }
        return t = r, Object.defineProperty(t, "prototype", {
          writable: !1
        }), t
      }();
      n.default = l
    }, {
      "./HTMLMediaElement": 17
    }],
    19: [function(e, t, n) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.default = function() {
        var e = r.createImage();
        return e.premultiplyAlpha = !1, e
      }
    }, {}],
    20: [function(e, t, n) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.default = void 0;
      var r = function(e, t, n) {
        return Object.defineProperty(e, "prototype", {
          writable: !1
        }), e
      }((function e() {
        ! function(e, t) {
          if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
        }(this, e)
      }));
      n.default = r
    }, {}],
    21: [function(e, t, n) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.default = void 0;
      var r, o = (r = e("./EventTarget.js")) && r.__esModule ? r : {
        default: r
      };

      function i(e) {
        return (i = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
          return typeof e
        } : function(e) {
          return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
        })(e)
      }

      function a(e, t) {
        for (var n = 0; n < t.length; n++) {
          var r = t[n];
          r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, f(r.key), r)
        }
      }

      function u(e, t) {
        return (u = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
          return e.__proto__ = t, e
        })(e, t)
      }

      function c(e) {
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
          var n, r = s(e);
          if (t) {
            var o = s(this).constructor;
            n = Reflect.construct(r, arguments, o)
          } else n = r.apply(this, arguments);
          return function(e, t) {
            if (t && ("object" === i(t) || "function" == typeof t)) return t;
            if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
            return l(e)
          }(this, n)
        }
      }

      function l(e) {
        if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
        return e
      }

      function s(e) {
        return (s = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
          return e.__proto__ || Object.getPrototypeOf(e)
        })(e)
      }

      function f(e) {
        var t = function(e, t) {
          if ("object" !== i(e) || null === e) return e;
          var n = e[Symbol.toPrimitive];
          if (void 0 !== n) {
            var r = n.call(e, t);
            if ("object" !== i(r)) return r;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(e)
        }(e, "string");
        return "symbol" === i(t) ? t : String(t)
      }
      var d = function(e) {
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
          }), t && u(e, t)
        }(i, o.default);
        var t, n, r = c(i);

        function i() {
          var e, t, n, o;
          return function(e, t) {
            if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
          }(this, i), t = l(e = r.call(this)), o = [], (n = f(n = "childNodes")) in t ? Object.defineProperty(t, n, {
            value: o,
            enumerable: !0,
            configurable: !0,
            writable: !0
          }) : t[n] = o, e
        }
        return t = i, (n = [{
          key: "appendChild",
          value: function(e) {
            this.childNodes.push(e)
          }
        }, {
          key: "cloneNode",
          value: function() {
            var e = Object.create(this);
            return Object.assign(e, this), e
          }
        }, {
          key: "removeChild",
          value: function(e) {
            var t = this.childNodes.findIndex((function(t) {
              return t === e
            }));
            return t > -1 ? this.childNodes.splice(t, 1) : null
          }
        }]) && a(t.prototype, n), Object.defineProperty(t, "prototype", {
          writable: !1
        }), i
      }();
      n.default = d
    }, {
      "./EventTarget.js": 11
    }],
    22: [function(e, t, n) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.default = void 0;
      var r = function(e, t, n) {
        return Object.defineProperty(e, "prototype", {
          writable: !1
        }), e
      }((function e() {
        ! function(e, t) {
          if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
        }(this, e)
      }));
      n.default = r, r.ACTIVE_ATTRIBUTES = 35721, r.ACTIVE_TEXTURE = 34016, r.ACTIVE_UNIFORMS = 35718, r.ALIASED_LINE_WIDTH_RANGE = 33902, r.ALIASED_POINT_SIZE_RANGE = 33901, r.ALPHA = 6406, r.ALPHA_BITS = 3413, r.ALWAYS = 519, r.ARRAY_BUFFER = 34962, r.ARRAY_BUFFER_BINDING = 34964, r.ATTACHED_SHADERS = 35717, r.BACK = 1029, r.BLEND = 3042, r.BLEND_COLOR = 32773, r.BLEND_DST_ALPHA = 32970, r.BLEND_DST_RGB = 32968, r.BLEND_EQUATION = 32777, r.BLEND_EQUATION_ALPHA = 34877, r.BLEND_EQUATION_RGB = 32777, r.BLEND_SRC_ALPHA = 32971, r.BLEND_SRC_RGB = 32969, r.BLUE_BITS = 3412, r.BOOL = 35670, r.BOOL_VEC2 = 35671, r.BOOL_VEC3 = 35672, r.BOOL_VEC4 = 35673, r.BROWSER_DEFAULT_WEBGL = 37444, r.BUFFER_SIZE = 34660, r.BUFFER_USAGE = 34661, r.BYTE = 5120, r.CCW = 2305, r.CLAMP_TO_EDGE = 33071, r.COLOR_ATTACHMENT0 = 36064, r.COLOR_BUFFER_BIT = 16384, r.COLOR_CLEAR_VALUE = 3106, r.COLOR_WRITEMASK = 3107, r.COMPILE_STATUS = 35713, r.COMPRESSED_TEXTURE_FORMATS = 34467, r.CONSTANT_ALPHA = 32771, r.CONSTANT_COLOR = 32769, r.CONTEXT_LOST_WEBGL = 37442, r.CULL_FACE = 2884, r.CULL_FACE_MODE = 2885, r.CURRENT_PROGRAM = 35725, r.CURRENT_VERTEX_ATTRIB = 34342, r.CW = 2304, r.DECR = 7683, r.DECR_WRAP = 34056, r.DELETE_STATUS = 35712, r.DEPTH_ATTACHMENT = 36096, r.DEPTH_BITS = 3414, r.DEPTH_BUFFER_BIT = 256, r.DEPTH_CLEAR_VALUE = 2931, r.DEPTH_COMPONENT = 6402, r.DEPTH_COMPONENT16 = 33189, r.DEPTH_FUNC = 2932, r.DEPTH_RANGE = 2928, r.DEPTH_STENCIL = 34041, r.DEPTH_STENCIL_ATTACHMENT = 33306, r.DEPTH_TEST = 2929, r.DEPTH_WRITEMASK = 2930, r.DITHER = 3024, r.DONT_CARE = 4352, r.DST_ALPHA = 772, r.DST_COLOR = 774, r.DYNAMIC_DRAW = 35048, r.ELEMENT_ARRAY_BUFFER = 34963, r.ELEMENT_ARRAY_BUFFER_BINDING = 34965, r.EQUAL = 514, r.FASTEST = 4353, r.FLOAT = 5126, r.FLOAT_MAT2 = 35674, r.FLOAT_MAT3 = 35675, r.FLOAT_MAT4 = 35676, r.FLOAT_VEC2 = 35664, r.FLOAT_VEC3 = 35665, r.FLOAT_VEC4 = 35666, r.FRAGMENT_SHADER = 35632, r.FRAMEBUFFER = 36160, r.FRAMEBUFFER_ATTACHMENT_OBJECT_NAME = 36049, r.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE = 36048, r.FRAMEBUFFER_ATTACHMENT_TEXTURE_CUBE_MAP_FACE = 36051, r.FRAMEBUFFER_ATTACHMENT_TEXTURE_LEVEL = 36050, r.FRAMEBUFFER_BINDING = 36006, r.FRAMEBUFFER_COMPLETE = 36053, r.FRAMEBUFFER_INCOMPLETE_ATTACHMENT = 36054, r.FRAMEBUFFER_INCOMPLETE_DIMENSIONS = 36057, r.FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT = 36055, r.FRAMEBUFFER_UNSUPPORTED = 36061, r.FRONT = 1028, r.FRONT_AND_BACK = 1032, r.FRONT_FACE = 2886, r.FUNC_ADD = 32774, r.FUNC_REVERSE_SUBTRACT = 32779, r.FUNC_SUBTRACT = 32778, r.GENERATE_MIPMAP_HINT = 33170, r.GEQUAL = 518, r.GREATER = 516, r.GREEN_BITS = 3411, r.HIGH_FLOAT = 36338, r.HIGH_INT = 36341, r.IMPLEMENTATION_COLOR_READ_FORMAT = 35739, r.IMPLEMENTATION_COLOR_READ_TYPE = 35738, r.INCR = 7682, r.INCR_WRAP = 34055, r.INT = 5124, r.INT_VEC2 = 35667, r.INT_VEC3 = 35668, r.INT_VEC4 = 35669, r.INVALID_ENUM = 1280, r.INVALID_FRAMEBUFFER_OPERATION = 1286, r.INVALID_OPERATION = 1282, r.INVALID_VALUE = 1281, r.INVERT = 5386, r.KEEP = 7680, r.LEQUAL = 515, r.LESS = 513, r.LINEAR = 9729, r.LINEAR_MIPMAP_LINEAR = 9987, r.LINEAR_MIPMAP_NEAREST = 9985, r.LINES = 1, r.LINE_LOOP = 2, r.LINE_STRIP = 3, r.LINE_WIDTH = 2849, r.LINK_STATUS = 35714, r.LOW_FLOAT = 36336, r.LOW_INT = 36339, r.LUMINANCE = 6409, r.LUMINANCE_ALPHA = 6410, r.MAX_COMBINED_TEXTURE_IMAGE_UNITS = 35661, r.MAX_CUBE_MAP_TEXTURE_SIZE = 34076, r.MAX_FRAGMENT_UNIFORM_VECTORS = 36349, r.MAX_RENDERBUFFER_SIZE = 34024, r.MAX_TEXTURE_IMAGE_UNITS = 34930, r.MAX_TEXTURE_SIZE = 3379, r.MAX_VARYING_VECTORS = 36348, r.MAX_VERTEX_ATTRIBS = 34921, r.MAX_VERTEX_TEXTURE_IMAGE_UNITS = 35660, r.MAX_VERTEX_UNIFORM_VECTORS = 36347, r.MAX_VIEWPORT_DIMS = 3386, r.MEDIUM_FLOAT = 36337, r.MEDIUM_INT = 36340, r.MIRRORED_REPEAT = 33648, r.NEAREST = 9728, r.NEAREST_MIPMAP_LINEAR = 9986, r.NEAREST_MIPMAP_NEAREST = 9984, r.NEVER = 512, r.NICEST = 4354, r.NONE = 0, r.NOTEQUAL = 517, r.NO_ERROR = 0, r.ONE = 1, r.ONE_MINUS_CONSTANT_ALPHA = 32772, r.ONE_MINUS_CONSTANT_COLOR = 32770, r.ONE_MINUS_DST_ALPHA = 773, r.ONE_MINUS_DST_COLOR = 775, r.ONE_MINUS_SRC_ALPHA = 771, r.ONE_MINUS_SRC_COLOR = 769, r.OUT_OF_MEMORY = 1285, r.PACK_ALIGNMENT = 3333, r.POINTS = 0, r.POLYGON_OFFSET_FACTOR = 32824, r.POLYGON_OFFSET_FILL = 32823, r.POLYGON_OFFSET_UNITS = 10752, r.RED_BITS = 3410, r.RENDERBUFFER = 36161, r.RENDERBUFFER_ALPHA_SIZE = 36179, r.RENDERBUFFER_BINDING = 36007, r.RENDERBUFFER_BLUE_SIZE = 36178, r.RENDERBUFFER_DEPTH_SIZE = 36180, r.RENDERBUFFER_GREEN_SIZE = 36177, r.RENDERBUFFER_HEIGHT = 36163, r.RENDERBUFFER_INTERNAL_FORMAT = 36164, r.RENDERBUFFER_RED_SIZE = 36176, r.RENDERBUFFER_STENCIL_SIZE = 36181, r.RENDERBUFFER_WIDTH = 36162, r.RENDERER = 7937, r.REPEAT = 10497, r.REPLACE = 7681, r.RGB = 6407, r.RGB5_A1 = 32855, r.RGB565 = 36194, r.RGBA = 6408, r.RGBA4 = 32854, r.SAMPLER_2D = 35678, r.SAMPLER_CUBE = 35680, r.SAMPLES = 32937, r.SAMPLE_ALPHA_TO_COVERAGE = 32926, r.SAMPLE_BUFFERS = 32936, r.SAMPLE_COVERAGE = 32928, r.SAMPLE_COVERAGE_INVERT = 32939, r.SAMPLE_COVERAGE_VALUE = 32938, r.SCISSOR_BOX = 3088, r.SCISSOR_TEST = 3089, r.SHADER_TYPE = 35663, r.SHADING_LANGUAGE_VERSION = 35724, r.SHORT = 5122, r.SRC_ALPHA = 770, r.SRC_ALPHA_SATURATE = 776, r.SRC_COLOR = 768, r.STATIC_DRAW = 35044, r.STENCIL_ATTACHMENT = 36128, r.STENCIL_BACK_FAIL = 34817, r.STENCIL_BACK_FUNC = 34816, r.STENCIL_BACK_PASS_DEPTH_FAIL = 34818, r.STENCIL_BACK_PASS_DEPTH_PASS = 34819, r.STENCIL_BACK_REF = 36003, r.STENCIL_BACK_VALUE_MASK = 36004, r.STENCIL_BACK_WRITEMASK = 36005, r.STENCIL_BITS = 3415, r.STENCIL_BUFFER_BIT = 1024, r.STENCIL_CLEAR_VALUE = 2961, r.STENCIL_FAIL = 2964, r.STENCIL_FUNC = 2962, r.STENCIL_INDEX8 = 36168, r.STENCIL_PASS_DEPTH_FAIL = 2965, r.STENCIL_PASS_DEPTH_PASS = 2966, r.STENCIL_REF = 2967, r.STENCIL_TEST = 2960, r.STENCIL_VALUE_MASK = 2963, r.STENCIL_WRITEMASK = 2968, r.STREAM_DRAW = 35040, r.SUBPIXEL_BITS = 3408, r.TEXTURE = 5890, r.TEXTURE0 = 33984, r.TEXTURE1 = 33985, r.TEXTURE2 = 33986, r.TEXTURE3 = 33987, r.TEXTURE4 = 33988, r.TEXTURE5 = 33989, r.TEXTURE6 = 33990, r.TEXTURE7 = 33991, r.TEXTURE8 = 33992, r.TEXTURE9 = 33993, r.TEXTURE10 = 33994, r.TEXTURE11 = 33995, r.TEXTURE12 = 33996, r.TEXTURE13 = 33997, r.TEXTURE14 = 33998, r.TEXTURE15 = 33999, r.TEXTURE16 = 34e3, r.TEXTURE17 = 34001, r.TEXTURE18 = 34002, r.TEXTURE19 = 34003, r.TEXTURE20 = 34004, r.TEXTURE21 = 34005, r.TEXTURE22 = 34006, r.TEXTURE23 = 34007, r.TEXTURE24 = 34008, r.TEXTURE25 = 34009, r.TEXTURE26 = 34010, r.TEXTURE27 = 34011, r.TEXTURE28 = 34012, r.TEXTURE29 = 34013, r.TEXTURE30 = 34014, r.TEXTURE31 = 34015, r.TEXTURE_2D = 3553, r.TEXTURE_BINDING_2D = 32873, r.TEXTURE_BINDING_CUBE_MAP = 34068, r.TEXTURE_CUBE_MAP = 34067, r.TEXTURE_CUBE_MAP_NEGATIVE_X = 34070, r.TEXTURE_CUBE_MAP_NEGATIVE_Y = 34072, r.TEXTURE_CUBE_MAP_NEGATIVE_Z = 34074, r.TEXTURE_CUBE_MAP_POSITIVE_X = 34069, r.TEXTURE_CUBE_MAP_POSITIVE_Y = 34071, r.TEXTURE_CUBE_MAP_POSITIVE_Z = 34073, r.TEXTURE_MAG_FILTER = 10240, r.TEXTURE_MIN_FILTER = 10241, r.TEXTURE_WRAP_S = 10242, r.TEXTURE_WRAP_T = 10243, r.TRIANGLES = 4, r.TRIANGLE_FAN = 6, r.TRIANGLE_STRIP = 5, r.UNPACK_ALIGNMENT = 3317, r.UNPACK_COLORSPACE_CONVERSION_WEBGL = 37443, r.UNPACK_FLIP_Y_WEBGL = 37440, r.UNPACK_PREMULTIPLY_ALPHA_WEBGL = 37441, r.UNSIGNED_BYTE = 5121, r.UNSIGNED_INT = 5125, r.UNSIGNED_SHORT = 5123, r.UNSIGNED_SHORT_4_4_4_4 = 32819, r.UNSIGNED_SHORT_5_5_5_1 = 32820, r.UNSIGNED_SHORT_5_6_5 = 33635, r.VALIDATE_STATUS = 35715, r.VENDOR = 7936, r.VERSION = 7938, r.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING = 34975, r.VERTEX_ATTRIB_ARRAY_ENABLED = 34338, r.VERTEX_ATTRIB_ARRAY_NORMALIZED = 34922, r.VERTEX_ATTRIB_ARRAY_POINTER = 34373, r.VERTEX_ATTRIB_ARRAY_SIZE = 34339, r.VERTEX_ATTRIB_ARRAY_STRIDE = 34340, r.VERTEX_ATTRIB_ARRAY_TYPE = 34341, r.VERTEX_SHADER = 35633, r.VIEWPORT = 2978, r.ZERO = 0
    }, {}],
    23: [function(e, t, n) {
      function o(e) {
        return (o = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
          return typeof e
        } : function(e) {
          return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
        })(e)
      }

      function i(e, t) {
        for (var n = 0; n < t.length; n++) {
          var r = t[n];
          r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, u(r.key), r)
        }
      }

      function a(e, t, n) {
        return (t = u(t)) in e ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : e[t] = n, e
      }

      function u(e) {
        var t = function(e, t) {
          if ("object" !== o(e) || null === e) return e;
          var n = e[Symbol.toPrimitive];
          if (void 0 !== n) {
            var r = n.call(e, t);
            if ("object" !== o(r)) return r;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(e)
        }(e, "string");
        return "symbol" === o(t) ? t : String(t)
      }
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.default = void 0;
      var c = new WeakMap,
        l = function() {
          function e(t) {
            var n = this,
              o = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
            if (function(e, t) {
                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
              }(this, e), a(this, "binaryType", ""), a(this, "bufferedAmount", 0), a(this, "extensions", ""), a(this, "onclose", null), a(this, "onerror", null), a(this, "onmessage", null), a(this, "onopen", null), a(this, "protocol", ""), a(this, "readyState", 3), "string" != typeof t || !/(^ws:\/\/)|(^wss:\/\/)/.test(t)) throw new TypeError("Failed to construct 'WebSocket': The URL '".concat(t, "' is invalid"));
            this.url = t, this.readyState = e.CONNECTING;
            var i = r.connectSocket({
              url: t,
              protocols: Array.isArray(o) ? o : [o],
              tcpNoDelay: !0
            });
            return c.set(this, i), i.onClose((function(t) {
              n.readyState = e.CLOSED, "function" == typeof n.onclose && n.onclose(t)
            })), i.onMessage((function(e) {
              "function" == typeof n.onmessage && n.onmessage(e)
            })), i.onOpen((function() {
              n.readyState = e.OPEN, "function" == typeof n.onopen && n.onopen()
            })), i.onError((function(e) {
              "function" == typeof n.onerror && n.onerror(new Error(e.errMsg))
            })), this
          }
          var t, n;
          return t = e, (n = [{
            key: "close",
            value: function(t, n) {
              this.readyState = e.CLOSING, c.get(this).close({
                code: t,
                reason: n
              })
            }
          }, {
            key: "send",
            value: function(e) {
              if (!("string" == typeof e || e instanceof ArrayBuffer || ArrayBuffer.isView(e))) throw new TypeError("Failed to send message: The data ".concat(e, " is invalid"));
              c.get(this).send({
                data: e
              })
            }
          }]) && i(t.prototype, n), Object.defineProperty(t, "prototype", {
            writable: !1
          }), e
        }();
      n.default = l, a(l, "CONNECTING", 0), a(l, "OPEN", 1), a(l, "CLOSING", 2), a(l, "CLOSED", 3)
    }, {}],
    24: [function(e, t, n) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.screen = n.performance = n.ontouchstart = n.ontouchmove = n.ontouchend = n.innerWidth = n.innerHeight = n.devicePixelRatio = void 0;
      var o = r.getSystemInfoSync(),
        i = o.screenWidth,
        a = o.screenHeight,
        u = o.devicePixelRatio;
      n.devicePixelRatio = u;
      var c = i;
      n.innerWidth = c;
      var l = a;
      n.innerHeight = l;
      var s = {
        width: i,
        height: a,
        availWidth: c,
        availHeight: l,
        availLeft: 0,
        availTop: 0
      };
      n.screen = s;
      var f = {
        now: Date.now
      };
      n.performance = f, n.ontouchstart = null, n.ontouchmove = null, n.ontouchend = null
    }, {}],
    25: [function(e, t, n) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.default = void 0;
      var o, i = (o = e("./EventTarget.js")) && o.__esModule ? o : {
        default: o
      };

      function a(e) {
        return (a = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
          return typeof e
        } : function(e) {
          return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
        })(e)
      }

      function u(e, t) {
        for (var n = 0; n < t.length; n++) {
          var r = t[n];
          r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, p(r.key), r)
        }
      }

      function c(e, t) {
        return (c = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
          return e.__proto__ = t, e
        })(e, t)
      }

      function l(e) {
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
          var n, r = f(e);
          if (t) {
            var o = f(this).constructor;
            n = Reflect.construct(r, arguments, o)
          } else n = r.apply(this, arguments);
          return function(e, t) {
            if (t && ("object" === a(t) || "function" == typeof t)) return t;
            if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
            return s(e)
          }(this, n)
        }
      }

      function s(e) {
        if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
        return e
      }

      function f(e) {
        return (f = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
          return e.__proto__ || Object.getPrototypeOf(e)
        })(e)
      }

      function d(e, t, n) {
        return (t = p(t)) in e ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : e[t] = n, e
      }

      function p(e) {
        var t = function(e, t) {
          if ("object" !== a(e) || null === e) return e;
          var n = e[Symbol.toPrimitive];
          if (void 0 !== n) {
            var r = n.call(e, t);
            if ("object" !== a(r)) return r;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(e)
        }(e, "string");
        return "symbol" === a(t) ? t : String(t)
      }
      var h = new WeakMap,
        m = new WeakMap,
        E = new WeakMap,
        y = new WeakMap,
        v = new WeakMap;

      function b(e) {
        if ("function" == typeof this["on".concat(e)]) {
          for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), r = 1; r < t; r++) n[r - 1] = arguments[r];
          this["on".concat(e)].apply(this, n)
        }
      }

      function _(e) {
        this.readyState = e, b.call(this, "readystatechange")
      }
      var T = function(e) {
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
          }), t && c(e, t)
        }(a, i.default);
        var t, n, o = l(a);

        function a() {
          var e;
          return function(e, t) {
            if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
          }(this, a), d(s(e = o.call(this)), "timeout", 0), d(s(e), "onabort", null), d(s(e), "onerror", null), d(s(e), "onload", null), d(s(e), "onloadstart", null), d(s(e), "onprogress", null), d(s(e), "ontimeout", null), d(s(e), "onloadend", null), d(s(e), "onreadystatechange", null), d(s(e), "readyState", 0), d(s(e), "response", null), d(s(e), "responseText", null), d(s(e), "responseType", ""), d(s(e), "responseXML", null), d(s(e), "status", 0), d(s(e), "statusText", ""), d(s(e), "upload", {}), d(s(e), "withCredentials", !1), E.set(s(e), {
            "content-type": "application/x-www-form-urlencoded"
          }), y.set(s(e), {}), e
        }
        return t = a, (n = [{
          key: "abort",
          value: function() {
            var e = v.get(this);
            e && e.abort()
          }
        }, {
          key: "getAllResponseHeaders",
          value: function() {
            var e = y.get(this);
            return Object.keys(e).map((function(t) {
              return "".concat(t, ": ").concat(e[t])
            })).join("\n")
          }
        }, {
          key: "getResponseHeader",
          value: function(e) {
            return y.get(this)[e]
          }
        }, {
          key: "open",
          value: function(e, t) {
            m.set(this, e), h.set(this, t), _.call(this, a.OPENED)
          }
        }, {
          key: "overrideMimeType",
          value: function() {}
        }, {
          key: "send",
          value: function() {
            var e = this,
              t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
            if (this.readyState !== a.OPENED) throw new Error("Failed to execute 'send' on 'XMLHttpRequest': The object's state must be OPENED.");
            var n = r.request({
              data: t,
              url: h.get(this),
              method: m.get(this),
              header: E.get(this),
              dataType: "other",
              responseType: "arraybuffer" === this.responseType ? "arraybuffer" : "text",
              timeout: this.timeout || void 0,
              success: function(t) {
                var n = t.data,
                  r = t.statusCode,
                  o = t.header;
                switch (e.status = r, y.set(e, o), b.call(e, "loadstart"), _.call(e, a.HEADERS_RECEIVED), _.call(e, a.LOADING), e.responseType) {
                  case "json":
                    e.responseText = n;
                    try {
                      e.response = JSON.parse(n)
                    } catch (t) {
                      e.response = null
                    }
                    break;
                  case "":
                  case "text":
                    e.responseText = e.response = n;
                    break;
                  case "arraybuffer":
                    e.response = n, e.responseText = "";
                    for (var i = new Uint8Array(n), u = i.byteLength, c = 0; c < u; c++) e.responseText += String.fromCharCode(i[c]);
                    break;
                  default:
                    e.response = null
                }
                _.call(e, a.DONE), b.call(e, "load"), b.call(e, "loadend")
              },
              fail: function(t) {
                var n = t.errMsg; - 1 !== n.indexOf("abort") ? b.call(e, "abort") : -1 !== n.indexOf("timeout") ? b.call(e, "timeout") : b.call(e, "error", n), b.call(e, "loadend")
              }
            });
            v.set(this, n)
          }
        }, {
          key: "setRequestHeader",
          value: function(e, t) {
            var n = E.get(this);
            n[e] = t, E.set(this, n)
          }
        }, {
          key: "addEventListener",
          value: function(e, t) {
            if ("function" == typeof t) {
              var n = this;
              this["on" + e] = function(e) {
                t.call(n, e)
              }
            }
          }
        }]) && u(t.prototype, n), Object.defineProperty(t, "prototype", {
          writable: !1
        }), a
      }();
      n.default = T, d(T, "UNSEND", 0), d(T, "OPENED", 1), d(T, "HEADERS_RECEIVED", 2), d(T, "LOADING", 3), d(T, "DONE", 4)
    }, {
      "./EventTarget.js": 11
    }],
    26: [function(e, t, n) {
      function r(e) {
        return (r = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
          return typeof e
        } : function(e) {
          return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
        })(e)
      }
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.default = void 0;
      var o = function(e, t) {
          if (e && e.__esModule) return e;
          if (null === e || "object" !== r(e) && "function" != typeof e) return {
            default: e
          };
          var n = function(e) {
            if ("function" != typeof WeakMap) return null;
            var t = new WeakMap,
              n = new WeakMap;
            return function(e) {
              return e ? n : t
            }(e)
          }(t);
          if (n && n.has(e)) return n.get(e);
          var o = {},
            i = Object.defineProperty && Object.getOwnPropertyDescriptor;
          for (var a in e)
            if ("default" !== a && Object.prototype.hasOwnProperty.call(e, a)) {
              var u = i ? Object.getOwnPropertyDescriptor(e, a) : null;
              u && (u.get || u.set) ? Object.defineProperty(o, a, u) : o[a] = e[a]
            } return o.default = e, n && n.set(e, o), o
        }(e("./window")),
        i = s(e("./HTMLElement")),
        a = s(e("./HTMLVideoElement")),
        u = s(e("./Image")),
        c = s(e("./Audio")),
        l = s(e("./Canvas"));

      function s(e) {
        return e && e.__esModule ? e : {
          default: e
        }
      }
      e("./EventIniter/index.js");
      var f = {},
        d = {
          readyState: "complete",
          visibilityState: "visible",
          documentElement: o,
          hidden: !1,
          style: {},
          location: o.location,
          ontouchstart: null,
          ontouchmove: null,
          ontouchend: null,
          head: new i.default("head"),
          body: new i.default("body"),
          createElement: function(e) {
            return "canvas" === e ? new l.default : "audio" === e ? new c.default : "img" === e ? new u.default : "video" === e ? new a.default : new i.default(e)
          },
          createElementNS: function(e, t) {
            return this.createElement(t)
          },
          getElementById: function(e) {
            return e === o.canvas.id ? o.canvas : null
          },
          getElementsByTagName: function(e) {
            return "head" === e ? [d.head] : "body" === e ? [d.body] : "canvas" === e ? [o.canvas] : []
          },
          getElementsByName: function(e) {
            return "head" === e ? [d.head] : "body" === e ? [d.body] : "canvas" === e ? [o.canvas] : []
          },
          querySelector: function(e) {
            return "head" === e ? d.head : "body" === e ? d.body : "canvas" === e || e === "#".concat(o.canvas.id) ? o.canvas : null
          },
          querySelectorAll: function(e) {
            return "head" === e ? [d.head] : "body" === e ? [d.body] : "canvas" === e ? [o.canvas] : []
          },
          addEventListener: function(e, t) {
            f[e] || (f[e] = []), f[e].push(t)
          },
          removeEventListener: function(e, t) {
            var n = f[e];
            if (n && n.length > 0)
              for (var r = n.length; r--; r > 0)
                if (n[r] === t) {
                  n.splice(r, 1);
                  break
                }
          },
          dispatchEvent: function(e) {
            var t = f[e.type];
            if (t)
              for (var n = 0; n < t.length; n++) t[n](e)
          }
        },
        p = d;
      n.default = p
    }, {
      "./Audio": 5,
      "./Canvas": 6,
      "./EventIniter/index.js": 10,
      "./HTMLElement": 15,
      "./HTMLVideoElement": 18,
      "./Image": 19,
      "./window": 32
    }],
    27: [function(e, t, n) {
      function o(e) {
        return (o = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
          return typeof e
        } : function(e) {
          return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
        })(e)
      }
      var i, a = function(e, t) {
          if (e && e.__esModule) return e;
          if (null === e || "object" !== o(e) && "function" != typeof e) return {
            default: e
          };
          var n = function(e) {
            if ("function" != typeof WeakMap) return null;
            var t = new WeakMap,
              n = new WeakMap;
            return function(e) {
              return e ? n : t
            }(e)
          }(t);
          if (n && n.has(e)) return n.get(e);
          var r = {},
            i = Object.defineProperty && Object.getOwnPropertyDescriptor;
          for (var a in e)
            if ("default" !== a && Object.prototype.hasOwnProperty.call(e, a)) {
              var u = i ? Object.getOwnPropertyDescriptor(e, a) : null;
              u && (u.get || u.set) ? Object.defineProperty(r, a, u) : r[a] = e[a]
            } return r.default = e, n && n.set(e, r), r
        }(e("./window")),
        u = (i = e("./document")) && i.__esModule ? i : {
          default: i
        };
      var c = GameGlobal;
      GameGlobal.__isAdapterInjected || (GameGlobal.__isAdapterInjected = !0, function() {
        a.document = u.default, a.addEventListener = function(e, t) {
          a.document.addEventListener(e, t)
        }, a.removeEventListener = function(e, t) {
          a.document.removeEventListener(e, t)
        }, a.dispatchEvent = function() {
          var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          console.log("window.dispatchEvent", e.type, e)
        };
        var e = r.getSystemInfoSync().platform;
        if ("undefined" == typeof __devtoolssubcontext && "devtools" === e) {
          for (var t in a) {
            var n = Object.getOwnPropertyDescriptor(c, t);
            n && !0 !== n.configurable || Object.defineProperty(window, t, {
              value: a[t]
            })
          }
          for (var o in a.document) {
            var i = Object.getOwnPropertyDescriptor(c.document, o);
            i && !0 !== i.configurable || Object.defineProperty(c.document, o, {
              value: a.document[o]
            })
          }
          window.parent = window
        } else {
          for (var l in a) c[l] = a[l];
          c.window = a, window = c, window.top = window.parent = window, GameGlobal.global = GameGlobal.global || GameGlobal
        }
      }()), c.CCWebAssembly = c.WebAssembly = c.MGWebAssembly, e("../../../../common/xmldom/dom-parser"), e("../unify")
    }, {
      "../../../../common/xmldom/dom-parser": 1,
      "../unify": 33,
      "./document": 26,
      "./window": 32
    }],
    28: [function(e, t, n) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.default = void 0;
      var o = {
        get length() {
          return r.getStorageInfoSync().keys.length
        },
        key: function(e) {
          return r.getStorageInfoSync().keys[e]
        },
        getItem: function(e) {
          return r.getStorageSync(e)
        },
        setItem: function(e, t) {
          return r.setStorageSync(e, t)
        },
        removeItem: function(e) {
          r.removeStorageSync(e)
        },
        clear: function() {
          r.clearStorageSync()
        }
      };
      n.default = o
    }, {}],
    29: [function(e, t, n) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.default = void 0;
      n.default = {
        href: "game.js",
        protocol: "",
        reload: function() {}
      }
    }, {}],
    30: [function(e, t, n) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.default = void 0;
      var o = e("./util/index.js"),
        i = r.getSystemInfoSync();
      console.log(i);
      var a = i.system,
        u = i.platform,
        c = i.language,
        l = i.version,
        s = -1 !== a.toLowerCase().indexOf("android") ? "Android; CPU ".concat(a) : "iPhone; CPU iPhone OS ".concat(a, " like Mac OS X"),
        f = "Mozilla/5.0 (".concat(s, ") AppleWebKit/603.1.30 (KHTML, like Gecko) Mobile/14E8301 MicroMessenger/").concat(l, " MiniGame NetType/WIFI Language/").concat(c),
        d = {
          platform: u,
          language: c,
          appVersion: "5.0 (".concat(s, ") AppleWebKit/601.1.46 (KHTML, like Gecko) Version/9.0 Mobile/13B143 Safari/601.1"),
          userAgent: f,
          onLine: !0,
          geolocation: {
            getCurrentPosition: o.noop,
            watchPosition: o.noop,
            clearWatch: o.noop
          }
        };
      r.onNetworkStatusChange && r.onNetworkStatusChange((function(e) {
        d.onLine = e.isConnected
      }));
      var p = d;
      n.default = p
    }, {
      "./util/index.js": 31
    }],
    31: [function(e, t, n) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.noop = function() {}
    }, {}],
    32: [function(e, t, n) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      });
      var r = {
        canvas: !0,
        setTimeout: !0,
        setInterval: !0,
        clearTimeout: !0,
        clearInterval: !0,
        requestAnimationFrame: !0,
        cancelAnimationFrame: !0,
        navigator: !0,
        XMLHttpRequest: !0,
        WebSocket: !0,
        Image: !0,
        ImageBitmap: !0,
        Audio: !0,
        FileReader: !0,
        HTMLElement: !0,
        HTMLImageElement: !0,
        HTMLCanvasElement: !0,
        HTMLMediaElement: !0,
        HTMLAudioElement: !0,
        HTMLVideoElement: !0,
        WebGLRenderingContext: !0,
        TouchEvent: !0,
        MouseEvent: !0,
        DeviceMotionEvent: !0,
        localStorage: !0,
        location: !0
      };
      Object.defineProperty(n, "Audio", {
        enumerable: !0,
        get: function() {
          return s.default
        }
      }), Object.defineProperty(n, "DeviceMotionEvent", {
        enumerable: !0,
        get: function() {
          return b.DeviceMotionEvent
        }
      }), Object.defineProperty(n, "FileReader", {
        enumerable: !0,
        get: function() {
          return f.default
        }
      }), Object.defineProperty(n, "HTMLAudioElement", {
        enumerable: !0,
        get: function() {
          return E.default
        }
      }), Object.defineProperty(n, "HTMLCanvasElement", {
        enumerable: !0,
        get: function() {
          return h.default
        }
      }), Object.defineProperty(n, "HTMLElement", {
        enumerable: !0,
        get: function() {
          return d.default
        }
      }), Object.defineProperty(n, "HTMLImageElement", {
        enumerable: !0,
        get: function() {
          return p.default
        }
      }), Object.defineProperty(n, "HTMLMediaElement", {
        enumerable: !0,
        get: function() {
          return m.default
        }
      }), Object.defineProperty(n, "HTMLVideoElement", {
        enumerable: !0,
        get: function() {
          return y.default
        }
      }), Object.defineProperty(n, "Image", {
        enumerable: !0,
        get: function() {
          return c.default
        }
      }), Object.defineProperty(n, "ImageBitmap", {
        enumerable: !0,
        get: function() {
          return l.default
        }
      }), Object.defineProperty(n, "MouseEvent", {
        enumerable: !0,
        get: function() {
          return b.MouseEvent
        }
      }), Object.defineProperty(n, "TouchEvent", {
        enumerable: !0,
        get: function() {
          return b.TouchEvent
        }
      }), Object.defineProperty(n, "WebGLRenderingContext", {
        enumerable: !0,
        get: function() {
          return v.default
        }
      }), Object.defineProperty(n, "WebSocket", {
        enumerable: !0,
        get: function() {
          return u.default
        }
      }), Object.defineProperty(n, "XMLHttpRequest", {
        enumerable: !0,
        get: function() {
          return a.default
        }
      }), n.clearTimeout = n.clearInterval = n.canvas = n.cancelAnimationFrame = void 0, Object.defineProperty(n, "localStorage", {
        enumerable: !0,
        get: function() {
          return _.default
        }
      }), Object.defineProperty(n, "location", {
        enumerable: !0,
        get: function() {
          return T.default
        }
      }), Object.defineProperty(n, "navigator", {
        enumerable: !0,
        get: function() {
          return i.default
        }
      }), n.setTimeout = n.setInterval = n.requestAnimationFrame = void 0;
      var o = N(e("./Canvas")),
        i = N(e("./navigator")),
        a = N(e("./XMLHttpRequest")),
        u = N(e("./WebSocket")),
        c = N(e("./Image")),
        l = N(e("./ImageBitmap")),
        s = N(e("./Audio")),
        f = N(e("./FileReader")),
        d = N(e("./HTMLElement")),
        p = N(e("./HTMLImageElement")),
        h = N(e("./HTMLCanvasElement")),
        m = N(e("./HTMLMediaElement")),
        E = N(e("./HTMLAudioElement")),
        y = N(e("./HTMLVideoElement")),
        v = N(e("./WebGLRenderingContext")),
        b = e("./EventIniter/index.js"),
        _ = N(e("./localStorage")),
        T = N(e("./location")),
        g = e("./WindowProperties");

      function N(e) {
        return e && e.__esModule ? e : {
          default: e
        }
      }
      Object.keys(g).forEach((function(e) {
        "default" !== e && "__esModule" !== e && (Object.prototype.hasOwnProperty.call(r, e) || e in n && n[e] === g[e] || Object.defineProperty(n, e, {
          enumerable: !0,
          get: function() {
            return g[e]
          }
        }))
      })), GameGlobal.screencanvas = GameGlobal.screencanvas || new o.default;
      var w = GameGlobal.screencanvas;
      n.canvas = w;
      var S = GameGlobal,
        A = S.setTimeout,
        R = S.setInterval,
        O = S.clearTimeout,
        I = S.clearInterval,
        P = S.requestAnimationFrame,
        M = S.cancelAnimationFrame;
      n.cancelAnimationFrame = M, n.requestAnimationFrame = P, n.clearInterval = I, n.clearTimeout = O, n.setInterval = R, n.setTimeout = A
    }, {
      "./Audio": 5,
      "./Canvas": 6,
      "./EventIniter/index.js": 10,
      "./FileReader": 12,
      "./HTMLAudioElement": 13,
      "./HTMLCanvasElement": 14,
      "./HTMLElement": 15,
      "./HTMLImageElement": 16,
      "./HTMLMediaElement": 17,
      "./HTMLVideoElement": 18,
      "./Image": 19,
      "./ImageBitmap": 20,
      "./WebGLRenderingContext": 22,
      "./WebSocket": 23,
      "./WindowProperties": 24,
      "./XMLHttpRequest": 25,
      "./localStorage": 28,
      "./location": 29,
      "./navigator": 30
    }],
    33: [function(e, t, n) {
      var o = e("./utils");
      if (window.__globalAdapter = window.__globalAdapter || {}, window.__globalAdapter) {
        var i = window.__globalAdapter,
          a = r.getSystemInfoSync(),
          u = a.windowWidth > a.windowHeight;
        i.isSubContext = void 0 === r.getOpenDataContext, i.isDevTool = "devtools" === a.platform, o.cloneMethod(i, r, "getSystemInfoSync"), o.cloneMethod(i, r, "onTouchStart"), o.cloneMethod(i, r, "onTouchMove"), o.cloneMethod(i, r, "onTouchEnd"), o.cloneMethod(i, r, "onTouchCancel"), o.cloneMethod(i, r, "createInnerAudioContext"), o.cloneMethod(i, r, "onAudioInterruptionEnd"), o.cloneMethod(i, r, "onAudioInterruptionBegin"), o.cloneMethod(i, r, "createVideo"), o.cloneMethod(i, r, "setPreferredFramesPerSecond"), o.cloneMethod(i, r, "showKeyboard"), o.cloneMethod(i, r, "hideKeyboard"), o.cloneMethod(i, r, "updateKeyboard"), o.cloneMethod(i, r, "onKeyboardInput"), o.cloneMethod(i, r, "onKeyboardConfirm"), o.cloneMethod(i, r, "onKeyboardComplete"), o.cloneMethod(i, r, "offKeyboardInput"), o.cloneMethod(i, r, "offKeyboardConfirm"), o.cloneMethod(i, r, "offKeyboardComplete"), o.cloneMethod(i, r, "getOpenDataContext"), o.cloneMethod(i, r, "onMessage"), o.cloneMethod(i, r, "loadSubpackage"), o.cloneMethod(i, r, "getSharedCanvas"), o.cloneMethod(i, r, "loadFont"), o.cloneMethod(i, r, "onShow"), o.cloneMethod(i, r, "onHide"), o.cloneMethod(i, r, "onError"), o.cloneMethod(i, r, "offError");
        var c = !1,
          l = 1;
        r.onDeviceOrientationChange && r.onDeviceOrientationChange((function(e) {
          "landscape" === e.value ? l = 1 : "landscapeReverse" === e.value && (l = -1)
        })), Object.assign(i, {
          startAccelerometer: function(e) {
            c ? r.startAccelerometer && r.startAccelerometer({
              fail: function(e) {
                console.error("start accelerometer failed", e)
              }
            }) : (c = !0, r.onAccelerometerChange && r.onAccelerometerChange((function(t) {
              var n = {},
                r = t.x,
                o = t.y;
              if (u) {
                var i = r;
                r = -o, o = i
              }
              n.x = r * l, n.y = o * l, n.z = t.z, e && e(n)
            })))
          },
          stopAccelerometer: function() {
            r.stopAccelerometer && r.stopAccelerometer({
              fail: function(e) {
                console.error("stop accelerometer failed", e)
              }
            })
          }
        }), window._setCustGlobalAdapter && window._setCustGlobalAdapter(i)
      }
    }, {
      "./utils": 34
    }],
    34: [function(e, t, n) {
      t.exports = {
        cloneMethod: function(e, t, n, r) {
          t[n] && (e[r = r || n] = t[n].bind(t))
        }
      }
    }, {}]
  }, {}, [27]);