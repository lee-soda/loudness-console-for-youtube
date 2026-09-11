"use strict";
(() => {
  // node_modules/preact/dist/preact.module.js
  var n;
  var l;
  var u;
  var t;
  var i;
  var r;
  var o;
  var e;
  var f;
  var c;
  var a;
  var s;
  var h;
  var p;
  var v;
  var y;
  var d = {};
  var w = [];
  var _ = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i;
  var g = Array.isArray;
  function m(n2, l3) {
    for (var u4 in l3) n2[u4] = l3[u4];
    return n2;
  }
  function b(n2) {
    n2 && n2.parentNode && n2.parentNode.removeChild(n2);
  }
  function k(l3, u4, t3) {
    var i3, r3, o3, e3 = {};
    for (o3 in u4) "key" == o3 ? i3 = u4[o3] : "ref" == o3 ? r3 = u4[o3] : e3[o3] = u4[o3];
    if (arguments.length > 2 && (e3.children = arguments.length > 3 ? n.call(arguments, 2) : t3), "function" == typeof l3 && null != l3.defaultProps) for (o3 in l3.defaultProps) void 0 === e3[o3] && (e3[o3] = l3.defaultProps[o3]);
    return x(l3, e3, i3, r3, null);
  }
  function x(n2, t3, i3, r3, o3) {
    var e3 = { type: n2, props: t3, key: i3, ref: r3, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: null == o3 ? ++u : o3, __i: -1, __u: 0 };
    return null == o3 && null != l.vnode && l.vnode(e3), e3;
  }
  function S(n2) {
    return n2.children;
  }
  function C(n2, l3) {
    this.props = n2, this.context = l3;
  }
  function $(n2, l3) {
    if (null == l3) return n2.__ ? $(n2.__, n2.__i + 1) : null;
    for (var u4; l3 < n2.__k.length; l3++) if (null != (u4 = n2.__k[l3]) && null != u4.__e) return u4.__e;
    return "function" == typeof n2.type ? $(n2) : null;
  }
  function I(n2) {
    if (n2.__P && n2.__d) {
      var u4 = n2.__v, t3 = u4.__e, i3 = [], r3 = [], o3 = m({}, u4);
      o3.__v = u4.__v + 1, l.vnode && l.vnode(o3), q(n2.__P, o3, u4, n2.__n, n2.__P.namespaceURI, 32 & u4.__u ? [t3] : null, i3, null == t3 ? $(u4) : t3, !!(32 & u4.__u), r3), o3.__v = u4.__v, o3.__.__k[o3.__i] = o3, D(i3, o3, r3), u4.__e = u4.__ = null, o3.__e != t3 && P(o3);
    }
  }
  function P(n2) {
    if (null != (n2 = n2.__) && null != n2.__c) return n2.__e = n2.__c.base = null, n2.__k.some(function(l3) {
      if (null != l3 && null != l3.__e) return n2.__e = n2.__c.base = l3.__e;
    }), P(n2);
  }
  function A(n2) {
    (!n2.__d && (n2.__d = true) && i.push(n2) && !H.__r++ || r != l.debounceRendering) && ((r = l.debounceRendering) || o)(H);
  }
  function H() {
    try {
      for (var n2, l3 = 1; i.length; ) i.length > l3 && i.sort(e), n2 = i.shift(), l3 = i.length, I(n2);
    } finally {
      i.length = H.__r = 0;
    }
  }
  function L(n2, l3, u4, t3, i3, r3, o3, e3, f4, c3, a3) {
    var s3, h3, p3, v3, y3, _2, g2 = t3 && t3.__k || w, m3 = l3.length;
    for (f4 = T(u4, l3, g2, f4, m3), s3 = 0; s3 < m3; s3++) null != (p3 = u4.__k[s3]) && (h3 = -1 != p3.__i && g2[p3.__i] || d, p3.__i = s3, _2 = q(n2, p3, h3, i3, r3, o3, e3, f4, c3, a3), v3 = p3.__e, p3.ref && h3.ref != p3.ref && (h3.ref && J(h3.ref, null, p3), a3.push(p3.ref, p3.__c || v3, p3)), null == y3 && null != v3 && (y3 = v3), 4 & p3.__u ? (f4 = j(p3, f4, n2), h3.__e && (h3.__e = null)) : "function" == typeof p3.type && void 0 !== _2 ? f4 = _2 : v3 && (f4 = v3.nextSibling), p3.__u &= -7);
    return u4.__e = y3, f4;
  }
  function T(n2, l3, u4, t3, i3) {
    var r3, o3, e3, f4, c3, a3 = u4.length, s3 = a3, h3 = 0;
    for (n2.__k = new Array(i3), r3 = 0; r3 < i3; r3++) null != (o3 = l3[r3]) && "boolean" != typeof o3 && "function" != typeof o3 ? ("string" == typeof o3 || "number" == typeof o3 || "bigint" == typeof o3 || o3.constructor == String ? o3 = n2.__k[r3] = x(null, o3, null, null, null) : g(o3) ? o3 = n2.__k[r3] = x(S, { children: o3 }, null, null, null) : void 0 === o3.constructor && o3.__b > 0 ? o3 = n2.__k[r3] = x(o3.type, o3.props, o3.key, o3.ref ? o3.ref : null, o3.__v) : n2.__k[r3] = o3, f4 = r3 + h3, o3.__ = n2, o3.__b = n2.__b + 1, e3 = null, -1 != (c3 = o3.__i = O(o3, u4, f4, s3)) && (s3--, (e3 = u4[c3]) && (e3.__u |= 2)), null == e3 || null == e3.__v ? (-1 == c3 && (i3 > a3 ? h3-- : i3 < a3 && h3++), "function" != typeof o3.type && (o3.__u |= 4)) : c3 != f4 && (c3 == f4 - 1 ? h3-- : c3 == f4 + 1 ? h3++ : (c3 > f4 ? h3-- : h3++, o3.__u |= 4))) : n2.__k[r3] = null;
    if (s3) for (r3 = 0; r3 < a3; r3++) null != (e3 = u4[r3]) && 0 == (2 & e3.__u) && (e3.__e == t3 && (t3 = $(e3)), K(e3, e3));
    return t3;
  }
  function j(n2, l3, u4) {
    var t3, i3;
    if ("function" == typeof n2.type) {
      for (t3 = n2.__k, i3 = 0; t3 && i3 < t3.length; i3++) t3[i3] && (t3[i3].__ = n2, l3 = j(t3[i3], l3, u4));
      return l3;
    }
    n2.__e != l3 && (l3 && n2.type && !l3.parentNode && (l3 = $(n2)), l3 = u4.insertBefore(n2.__e, l3 || null));
    do {
      l3 = l3 && l3.nextSibling;
    } while (null != l3 && 8 == l3.nodeType);
    return l3;
  }
  function F(n2, l3) {
    return l3 = l3 || [], null == n2 || "boolean" == typeof n2 || (g(n2) ? n2.some(function(n3) {
      F(n3, l3);
    }) : l3.push(n2)), l3;
  }
  function O(n2, l3, u4, t3) {
    var i3, r3, o3, e3 = n2.key, f4 = n2.type, c3 = l3[u4], a3 = null != c3 && 0 == (2 & c3.__u);
    if (null === c3 && null == e3 || a3 && e3 == c3.key && f4 == c3.type) return u4;
    if (t3 > (a3 ? 1 : 0)) {
      for (i3 = u4 - 1, r3 = u4 + 1; i3 >= 0 || r3 < l3.length; ) if (null != (c3 = l3[o3 = i3 >= 0 ? i3-- : r3++]) && 0 == (2 & c3.__u) && e3 == c3.key && f4 == c3.type) return o3;
    }
    return -1;
  }
  function z(n2, l3, u4) {
    "-" == l3[0] ? n2.setProperty(l3, null == u4 ? "" : u4) : n2[l3] = null == u4 ? "" : "number" != typeof u4 || _.test(l3) ? u4 : u4 + "px";
  }
  function N(n2, l3, u4, t3, i3) {
    var r3, o3;
    n: if ("style" == l3) if ("string" == typeof u4) n2.style.cssText = u4;
    else {
      if ("string" == typeof t3 && (n2.style.cssText = t3 = ""), t3) for (l3 in t3) u4 && l3 in u4 || z(n2.style, l3, "");
      if (u4) for (l3 in u4) t3 && u4[l3] == t3[l3] || z(n2.style, l3, u4[l3]);
    }
    else if ("o" == l3[0] && "n" == l3[1]) r3 = l3 != (l3 = l3.replace(s, "$1")), o3 = l3.toLowerCase(), l3 = o3 in n2 || "onFocusOut" == l3 || "onFocusIn" == l3 ? o3.slice(2) : l3.slice(2), n2.l || (n2.l = {}), n2.l[l3 + r3] = u4, u4 ? t3 ? u4[a] = t3[a] : (u4[a] = h, n2.addEventListener(l3, r3 ? v : p, r3)) : n2.removeEventListener(l3, r3 ? v : p, r3);
    else {
      if ("http://www.w3.org/2000/svg" == i3) l3 = l3.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
      else if ("width" != l3 && "height" != l3 && "href" != l3 && "list" != l3 && "form" != l3 && "tabIndex" != l3 && "download" != l3 && "rowSpan" != l3 && "colSpan" != l3 && "role" != l3 && "popover" != l3 && l3 in n2) try {
        n2[l3] = null == u4 ? "" : u4;
        break n;
      } catch (n3) {
      }
      "function" == typeof u4 || (null == u4 || false === u4 && "-" != l3[4] ? n2.removeAttribute(l3) : n2.setAttribute(l3, "popover" == l3 && 1 == u4 ? "" : u4));
    }
  }
  function V(n2) {
    return function(u4) {
      if (this.l) {
        var t3 = this.l[u4.type + n2];
        if (null == u4[c]) u4[c] = h++;
        else if (u4[c] < t3[a]) return;
        return t3(l.event ? l.event(u4) : u4);
      }
    };
  }
  function q(n2, u4, t3, i3, r3, o3, e3, f4, c3, a3) {
    var s3, h3, p3, v3, y3, d3, _2, k3, x2, M, I2, P2, A3, H2, T3, j3, F2 = u4.type;
    if (void 0 !== u4.constructor) return null;
    128 & t3.__u && (c3 = !!(32 & t3.__u), o3 = [f4 = u4.__e = t3.__e]), (s3 = l.__b) && s3(u4);
    n: if ("function" == typeof F2) {
      h3 = e3.length;
      try {
        if (x2 = u4.props, M = F2.prototype && F2.prototype.render, I2 = (s3 = F2.contextType) && i3[s3.__c], P2 = s3 ? I2 ? I2.props.value : s3.__ : i3, t3.__c ? k3 = (p3 = u4.__c = t3.__c).__ = p3.__E : (M ? u4.__c = p3 = new F2(x2, P2) : (u4.__c = p3 = new C(x2, P2), p3.constructor = F2, p3.render = Q), I2 && I2.sub(p3), p3.state || (p3.state = {}), p3.__n = i3, v3 = p3.__d = true, p3.__h = [], p3._sb = []), M && null == p3.__s && (p3.__s = p3.state), M && null != F2.getDerivedStateFromProps && (p3.__s == p3.state && (p3.__s = m({}, p3.__s)), m(p3.__s, F2.getDerivedStateFromProps(x2, p3.__s))), y3 = p3.props, d3 = p3.state, p3.__v = u4, v3) M && null == F2.getDerivedStateFromProps && null != p3.componentWillMount && p3.componentWillMount(), M && null != p3.componentDidMount && p3.__h.push(p3.componentDidMount);
        else {
          if (M && null == F2.getDerivedStateFromProps && x2 !== y3 && null != p3.componentWillReceiveProps && p3.componentWillReceiveProps(x2, P2), u4.__v == t3.__v || !p3.__e && null != p3.shouldComponentUpdate && false === p3.shouldComponentUpdate(x2, p3.__s, P2)) {
            u4.__v != t3.__v && (p3.props = x2, p3.state = p3.__s, p3.__d = false), u4.__e = t3.__e, u4.__k = t3.__k, u4.__k.some(function(n3) {
              n3 && (n3.__ = u4);
            }), w.push.apply(p3.__h, p3._sb), p3._sb = [], p3.__h.length && e3.push(p3), f4 = $(t3);
            break n;
          }
          null != p3.componentWillUpdate && p3.componentWillUpdate(x2, p3.__s, P2), M && null != p3.componentDidUpdate && p3.__h.push(function() {
            p3.componentDidUpdate(y3, d3, _2);
          });
        }
        if (p3.context = P2, p3.props = x2, p3.__P = n2, p3.__e = false, A3 = l.__r, H2 = 0, M) p3.state = p3.__s, p3.__d = false, A3 && A3(u4), s3 = p3.render(p3.props, p3.state, p3.context), w.push.apply(p3.__h, p3._sb), p3._sb = [];
        else do {
          p3.__d = false, A3 && A3(u4), s3 = p3.render(p3.props, p3.state, p3.context), p3.state = p3.__s;
        } while (p3.__d && ++H2 < 25);
        p3.state = p3.__s, null != p3.getChildContext && (i3 = m(m({}, i3), p3.getChildContext())), M && !v3 && null != p3.getSnapshotBeforeUpdate && (_2 = p3.getSnapshotBeforeUpdate(y3, d3)), T3 = null != s3 && s3.type === S && null == s3.key ? E(s3.props.children) : s3, f4 = L(n2, g(T3) ? T3 : [T3], u4, t3, i3, r3, o3, e3, f4, c3, a3), p3.base = u4.__e, u4.__u &= -161, p3.__h.length && e3.push(p3), k3 && (p3.__E = p3.__ = null);
      } catch (n3) {
        if (e3.length = h3, u4.__v = null, c3 || null != o3) {
          if (n3.then) {
            for (u4.__u |= c3 ? 160 : 128; f4 && 8 == f4.nodeType && f4.nextSibling; ) f4 = f4.nextSibling;
            null != o3 && (o3[o3.indexOf(f4)] = null), u4.__e = f4;
          } else if (null != o3) for (j3 = o3.length; j3--; ) b(o3[j3]);
        } else u4.__e = t3.__e;
        null == u4.__k && (u4.__k = t3.__k || []), n3.then || B(u4), l.__e(n3, u4, t3);
      }
    } else null == o3 && u4.__v == t3.__v ? (u4.__k = t3.__k, u4.__e = t3.__e) : f4 = u4.__e = G(t3.__e, u4, t3, i3, r3, o3, e3, c3, a3);
    return (s3 = l.diffed) && s3(u4), 128 & u4.__u ? void 0 : f4;
  }
  function B(n2) {
    n2 && (n2.__c && (n2.__c.__e = true), n2.__k && n2.__k.some(B));
  }
  function D(n2, u4, t3) {
    for (var i3 = 0; i3 < t3.length; i3++) J(t3[i3], t3[++i3], t3[++i3]);
    l.__c && l.__c(u4, n2), n2.some(function(u5) {
      try {
        n2 = u5.__h, u5.__h = [], n2.some(function(n3) {
          n3.call(u5);
        });
      } catch (n3) {
        l.__e(n3, u5.__v);
      }
    });
  }
  function E(n2) {
    return "object" != typeof n2 || null == n2 || n2.__b > 0 ? n2 : g(n2) ? n2.map(E) : void 0 !== n2.constructor ? null : m({}, n2);
  }
  function G(u4, t3, i3, r3, o3, e3, f4, c3, a3) {
    var s3, h3, p3, v3, y3, w3, _2, m3 = i3.props || d, k3 = t3.props, x2 = t3.type;
    if ("svg" == x2 ? o3 = "http://www.w3.org/2000/svg" : "math" == x2 ? o3 = "http://www.w3.org/1998/Math/MathML" : o3 || (o3 = "http://www.w3.org/1999/xhtml"), null != e3) {
      for (s3 = 0; s3 < e3.length; s3++) if ((y3 = e3[s3]) && "setAttribute" in y3 == !!x2 && (x2 ? y3.localName == x2 : 3 == y3.nodeType)) {
        u4 = y3, e3[s3] = null;
        break;
      }
    }
    if (null == u4) {
      if (null == x2) return document.createTextNode(k3);
      u4 = document.createElementNS(o3, x2, k3.is && k3), c3 && (l.__m && l.__m(t3, e3), c3 = false), e3 = null;
    }
    if (null == x2) m3 === k3 || c3 && u4.data == k3 || (u4.data = k3);
    else {
      if (e3 = "textarea" == x2 && null != k3.defaultValue ? null : e3 && n.call(u4.childNodes), !c3 && null != e3) for (m3 = {}, s3 = 0; s3 < u4.attributes.length; s3++) m3[(y3 = u4.attributes[s3]).name] = y3.value;
      for (s3 in m3) y3 = m3[s3], "dangerouslySetInnerHTML" == s3 ? p3 = y3 : "children" == s3 || s3 in k3 || "value" == s3 && "defaultValue" in k3 || "checked" == s3 && "defaultChecked" in k3 || N(u4, s3, null, y3, o3);
      for (s3 in k3) y3 = k3[s3], "children" == s3 ? v3 = y3 : "dangerouslySetInnerHTML" == s3 ? h3 = y3 : "value" == s3 ? w3 = y3 : "checked" == s3 ? _2 = y3 : c3 && "function" != typeof y3 || m3[s3] === y3 || N(u4, s3, y3, m3[s3], o3);
      if (h3) c3 || p3 && (h3.__html == p3.__html || h3.__html == u4.innerHTML) || (u4.innerHTML = h3.__html), t3.__k = [];
      else if (p3 && (u4.innerHTML = ""), L("template" == t3.type ? u4.content : u4, g(v3) ? v3 : [v3], t3, i3, r3, "foreignObject" == x2 ? "http://www.w3.org/1999/xhtml" : o3, e3, f4, e3 ? e3[0] : i3.__k && $(i3, 0), c3, a3), null != e3) for (s3 = e3.length; s3--; ) b(e3[s3]);
      c3 && "textarea" != x2 || (s3 = "value", "progress" == x2 && null == w3 ? u4.removeAttribute("value") : null != w3 && (w3 !== u4[s3] || "progress" == x2 && !w3 || "option" == x2 && w3 != m3[s3]) && N(u4, s3, w3, m3[s3], o3), s3 = "checked", null != _2 && _2 != u4[s3] && N(u4, s3, _2, m3[s3], o3));
    }
    return u4;
  }
  function J(n2, u4, t3) {
    try {
      if ("function" == typeof n2) {
        var i3 = "function" == typeof n2.__u;
        i3 && n2.__u(), i3 && null == u4 || (n2.__u = n2(u4));
      } else n2.current = u4;
    } catch (n3) {
      l.__e(n3, t3);
    }
  }
  function K(n2, u4, t3) {
    var i3, r3;
    if (l.unmount && l.unmount(n2), (i3 = n2.ref) && (i3.current && i3.current != n2.__e || J(i3, null, u4)), null != (i3 = n2.__c)) {
      if (i3.componentWillUnmount) try {
        i3.componentWillUnmount();
      } catch (n3) {
        l.__e(n3, u4);
      }
      i3.base = i3.__P = i3.__n = null;
    }
    if (i3 = n2.__k) for (r3 = 0; r3 < i3.length; r3++) i3[r3] && K(i3[r3], u4, t3 || "function" != typeof n2.type);
    t3 || b(n2.__e), n2.__c = n2.__ = n2.__e = void 0;
  }
  function Q(n2, l3, u4) {
    return this.constructor(n2, u4);
  }
  function R(u4, t3, i3) {
    var r3, o3, e3, f4;
    t3 == document && (t3 = document.documentElement), l.__ && l.__(u4, t3), o3 = (r3 = "function" == typeof i3) ? null : i3 && i3.__k || t3.__k, e3 = [], f4 = [], q(t3, u4 = (!r3 && i3 || t3).__k = k(S, null, [u4]), o3 || d, d, t3.namespaceURI, !r3 && i3 ? [i3] : o3 ? null : t3.firstChild ? n.call(t3.childNodes) : null, e3, !r3 && i3 ? i3 : o3 ? o3.__e : t3.firstChild, r3, f4), D(e3, u4, f4), u4.props.children = null;
  }
  n = w.slice, l = { __e: function(n2, l3, u4, t3) {
    for (var i3, r3, o3; l3 = l3.__; ) if ((i3 = l3.__c) && !i3.__) try {
      if ((r3 = i3.constructor) && null != r3.getDerivedStateFromError && (i3.setState(r3.getDerivedStateFromError(n2)), o3 = i3.__d), null != i3.componentDidCatch && (i3.componentDidCatch(n2, t3 || {}), o3 = i3.__d), o3) return i3.__E = i3;
    } catch (l4) {
      n2 = l4;
    }
    throw n2;
  } }, u = 0, t = function(n2) {
    return null != n2 && void 0 === n2.constructor;
  }, C.prototype.setState = function(n2, l3) {
    var u4;
    u4 = null != this.__s && this.__s != this.state ? this.__s : this.__s = m({}, this.state), "function" == typeof n2 && (n2 = n2(m({}, u4), this.props)), n2 && m(u4, n2), null != n2 && this.__v && (l3 && this._sb.push(l3), A(this));
  }, C.prototype.forceUpdate = function(n2) {
    this.__v && (this.__e = true, n2 && this.__h.push(n2), A(this));
  }, C.prototype.render = S, i = [], o = "function" == typeof Promise ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, e = function(n2, l3) {
    return n2.__v.__b - l3.__v.__b;
  }, H.__r = 0, f = Math.random().toString(8), c = "__d" + f, a = "__a" + f, s = /(PointerCapture)$|Capture$/i, h = 0, p = V(false), v = V(true), y = 0;

  // node_modules/preact/hooks/dist/hooks.module.js
  var t2;
  var r2;
  var u2;
  var i2;
  var o2 = 0;
  var f2 = [];
  var c2 = l;
  var e2 = c2.__b;
  var a2 = c2.__r;
  var v2 = c2.diffed;
  var l2 = c2.__c;
  var m2 = c2.unmount;
  var p2 = c2.__;
  function s2(n2, t3) {
    c2.__h && c2.__h(r2, n2, o2 || t3), o2 = 0;
    var u4 = r2.__H || (r2.__H = { __: [], __h: [] });
    return n2 >= u4.__.length && u4.__.push({}), u4.__[n2];
  }
  function d2(n2) {
    return o2 = 1, y2(D2, n2);
  }
  function y2(n2, u4, i3) {
    var o3 = s2(t2++, 2);
    if (o3.t = n2, !o3.__c && (o3.__ = [i3 ? i3(u4) : D2(void 0, u4), function(n3) {
      var t3 = o3.__N ? o3.__N[0] : o3.__[0], r3 = o3.t(t3, n3);
      t3 !== r3 && (o3.__N = [r3, o3.__[1]], o3.__c.setState({}));
    }], o3.__c = r2, !r2.__f)) {
      var f4 = function(n3, t3, r3) {
        if (!o3.__c.__H) return true;
        var u5 = false, i4 = o3.__c.props !== n3;
        if (o3.__c.__H.__.some(function(n4) {
          if (n4.__N) {
            u5 = true;
            var t4 = n4.__[0];
            n4.__ = n4.__N, n4.__N = void 0, t4 !== n4.__[0] && (i4 = true);
          }
        }), c3) {
          var f5 = c3.call(this, n3, t3, r3);
          return u5 ? f5 || i4 : f5;
        }
        return !u5 || i4;
      };
      r2.__f = true;
      var c3 = r2.shouldComponentUpdate, e3 = r2.componentWillUpdate;
      r2.componentWillUpdate = function(n3, t3, r3) {
        if (this.__e) {
          var u5 = c3;
          c3 = void 0, f4(n3, t3, r3), c3 = u5;
        }
        e3 && e3.call(this, n3, t3, r3);
      }, r2.shouldComponentUpdate = f4;
    }
    return o3.__N || o3.__;
  }
  function h2(n2, u4) {
    var i3 = s2(t2++, 3);
    !c2.__s && C2(i3.__H, u4) && (i3.__ = n2, i3.u = u4, r2.__H.__h.push(i3));
  }
  function A2(n2) {
    return o2 = 5, T2(function() {
      return { current: n2 };
    }, []);
  }
  function T2(n2, r3) {
    var u4 = s2(t2++, 7);
    return C2(u4.__H, r3) && (u4.__ = n2(), u4.__H = r3, u4.__h = n2), u4.__;
  }
  function q2(n2, t3) {
    return o2 = 8, T2(function() {
      return n2;
    }, t3);
  }
  function j2() {
    for (var n2; n2 = f2.shift(); ) {
      var t3 = n2.__H;
      if (n2.__P && t3) try {
        t3.__h.some(z2), t3.__h.some(B2), t3.__h = [];
      } catch (r3) {
        t3.__h = [], c2.__e(r3, n2.__v);
      }
    }
  }
  c2.__b = function(n2) {
    r2 = null, e2 && e2(n2);
  }, c2.__ = function(n2, t3) {
    n2 && t3.__k && t3.__k.__m && (n2.__m = t3.__k.__m), p2 && p2(n2, t3);
  }, c2.__r = function(n2) {
    a2 && a2(n2), t2 = 0;
    var i3 = (r2 = n2.__c).__H;
    i3 && (u2 === r2 ? (i3.__h = [], r2.__h = [], i3.__.some(function(n3) {
      n3.__N && (n3.__ = n3.__N), n3.u = n3.__N = void 0;
    })) : (i3.__h.some(z2), i3.__h.some(B2), i3.__h = [], t2 = 0)), u2 = r2;
  }, c2.diffed = function(n2) {
    v2 && v2(n2);
    var t3 = n2.__c;
    t3 && t3.__H && (t3.__H.__h.length && (1 !== f2.push(t3) && i2 === c2.requestAnimationFrame || ((i2 = c2.requestAnimationFrame) || w2)(j2)), t3.__H.__.some(function(n3) {
      n3.u && (n3.__H = n3.u, n3.u = void 0);
    })), u2 = r2 = null;
  }, c2.__c = function(n2, t3) {
    t3.some(function(n3) {
      try {
        n3.__h.some(z2), n3.__h = n3.__h.filter(function(n4) {
          return !n4.__ || B2(n4);
        });
      } catch (r3) {
        t3.some(function(n4) {
          n4.__h && (n4.__h = []);
        }), t3 = [], c2.__e(r3, n3.__v);
      }
    }), l2 && l2(n2, t3);
  }, c2.unmount = function(n2) {
    m2 && m2(n2);
    var t3, r3 = n2.__c;
    r3 && r3.__H && (r3.__H.__.some(function(n3) {
      try {
        z2(n3);
      } catch (n4) {
        t3 = n4;
      }
    }), r3.__H = void 0, t3 && c2.__e(t3, r3.__v));
  };
  var k2 = "function" == typeof requestAnimationFrame;
  function w2(n2) {
    var t3, r3 = function() {
      clearTimeout(u4), k2 && cancelAnimationFrame(t3), setTimeout(n2);
    }, u4 = setTimeout(r3, 35);
    k2 && (t3 = requestAnimationFrame(r3));
  }
  function z2(n2) {
    var t3 = r2, u4 = n2.__c;
    "function" == typeof u4 && (n2.__c = void 0, u4()), r2 = t3;
  }
  function B2(n2) {
    var t3 = r2;
    n2.__c = n2.__(), r2 = t3;
  }
  function C2(n2, t3) {
    return !n2 || n2.length !== t3.length || t3.some(function(t4, r3) {
      return t4 !== n2[r3];
    });
  }
  function D2(n2, t3) {
    return "function" == typeof t3 ? t3(n2) : t3;
  }

  // node_modules/lucide-preact/dist/esm/shared/src/utils.js
  var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
  var mergeClasses = (...classes) => classes.filter((className, index, array) => {
    return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
  }).join(" ").trim();

  // node_modules/lucide-preact/dist/esm/defaultAttributes.js
  var defaultAttributes = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "2",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
  };

  // node_modules/lucide-preact/dist/esm/Icon.js
  var Icon = ({
    color = "currentColor",
    size = 24,
    strokeWidth = 2,
    absoluteStrokeWidth,
    children,
    iconNode,
    class: classes = "",
    ...rest
  }) => k(
    "svg",
    {
      ...defaultAttributes,
      width: String(size),
      height: size,
      stroke: color,
      ["stroke-width"]: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
      class: ["lucide", classes].join(" "),
      ...rest
    },
    [...iconNode.map(([tag, attrs]) => k(tag, attrs)), ...F(children)]
  );

  // node_modules/lucide-preact/dist/esm/createLucideIcon.js
  var createLucideIcon = (iconName, iconNode) => {
    const Component = ({ class: classes = "", children, ...props }) => k(
      Icon,
      {
        ...props,
        iconNode,
        class: mergeClasses(
          `lucide-${toKebabCase(iconName)}`,
          classes
        )
      },
      children
    );
    Component.displayName = `${iconName}`;
    return Component;
  };

  // node_modules/lucide-preact/dist/esm/icons/activity.js
  var Activity = createLucideIcon("Activity", [
    [
      "path",
      {
        d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
        key: "169zse"
      }
    ]
  ]);

  // node_modules/lucide-preact/dist/esm/icons/circle-check.js
  var CircleCheck = createLucideIcon("CircleCheck", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
  ]);

  // node_modules/lucide-preact/dist/esm/icons/circle-help.js
  var CircleHelp = createLucideIcon("CircleHelp", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3", key: "1u773s" }],
    ["path", { d: "M12 17h.01", key: "p32p05" }]
  ]);

  // node_modules/lucide-preact/dist/esm/icons/circle-stop.js
  var CircleStop = createLucideIcon("CircleStop", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["rect", { x: "9", y: "9", width: "6", height: "6", rx: "1", key: "1ssd4o" }]
  ]);

  // node_modules/lucide-preact/dist/esm/icons/download.js
  var Download = createLucideIcon("Download", [
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
    ["polyline", { points: "7 10 12 15 17 10", key: "2ggqvy" }],
    ["line", { x1: "12", x2: "12", y1: "15", y2: "3", key: "1vk2je" }]
  ]);

  // node_modules/lucide-preact/dist/esm/icons/gauge.js
  var Gauge = createLucideIcon("Gauge", [
    ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
    ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
  ]);

  // node_modules/lucide-preact/dist/esm/icons/keyboard.js
  var Keyboard = createLucideIcon("Keyboard", [
    ["path", { d: "M10 8h.01", key: "1r9ogq" }],
    ["path", { d: "M12 12h.01", key: "1mp3jc" }],
    ["path", { d: "M14 8h.01", key: "1primd" }],
    ["path", { d: "M16 12h.01", key: "1l6xoz" }],
    ["path", { d: "M18 8h.01", key: "emo2bl" }],
    ["path", { d: "M6 8h.01", key: "x9i8wu" }],
    ["path", { d: "M7 16h10", key: "wp8him" }],
    ["path", { d: "M8 12h.01", key: "czm47f" }],
    ["rect", { width: "20", height: "16", x: "2", y: "4", rx: "2", key: "18n3k1" }]
  ]);

  // node_modules/lucide-preact/dist/esm/icons/languages.js
  var Languages = createLucideIcon("Languages", [
    ["path", { d: "m5 8 6 6", key: "1wu5hv" }],
    ["path", { d: "m4 14 6-6 2-3", key: "1k1g8d" }],
    ["path", { d: "M2 5h12", key: "or177f" }],
    ["path", { d: "M7 2h1", key: "1t2jsx" }],
    ["path", { d: "m22 22-5-10-5 10", key: "don7ne" }],
    ["path", { d: "M14 18h6", key: "1m8k6r" }]
  ]);

  // node_modules/lucide-preact/dist/esm/icons/maximize-2.js
  var Maximize2 = createLucideIcon("Maximize2", [
    ["polyline", { points: "15 3 21 3 21 9", key: "mznyad" }],
    ["polyline", { points: "9 21 3 21 3 15", key: "1avn1i" }],
    ["line", { x1: "21", x2: "14", y1: "3", y2: "10", key: "ota7mn" }],
    ["line", { x1: "3", x2: "10", y1: "21", y2: "14", key: "1atl0r" }]
  ]);

  // node_modules/lucide-preact/dist/esm/icons/message-square.js
  var MessageSquare = createLucideIcon("MessageSquare", [
    ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }]
  ]);

  // node_modules/lucide-preact/dist/esm/icons/minimize-2.js
  var Minimize2 = createLucideIcon("Minimize2", [
    ["polyline", { points: "4 14 10 14 10 20", key: "11kfnr" }],
    ["polyline", { points: "20 10 14 10 14 4", key: "rlmsce" }],
    ["line", { x1: "14", x2: "21", y1: "10", y2: "3", key: "o5lafz" }],
    ["line", { x1: "3", x2: "10", y1: "21", y2: "14", key: "1atl0r" }]
  ]);

  // node_modules/lucide-preact/dist/esm/icons/minus.js
  var Minus = createLucideIcon("Minus", [["path", { d: "M5 12h14", key: "1ays0h" }]]);

  // node_modules/lucide-preact/dist/esm/icons/picture-in-picture-2.js
  var PictureInPicture2 = createLucideIcon("PictureInPicture2", [
    ["path", { d: "M21 9V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h4", key: "daa4of" }],
    ["rect", { width: "10", height: "7", x: "12", y: "13", rx: "2", key: "1nb8gs" }]
  ]);

  // node_modules/lucide-preact/dist/esm/icons/plus.js
  var Plus = createLucideIcon("Plus", [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "M12 5v14", key: "s699le" }]
  ]);

  // node_modules/lucide-preact/dist/esm/icons/radio.js
  var Radio = createLucideIcon("Radio", [
    ["path", { d: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9", key: "1vaf9d" }],
    ["path", { d: "M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5", key: "u1ii0m" }],
    ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
    ["path", { d: "M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5", key: "1j5fej" }],
    ["path", { d: "M19.1 4.9C23 8.8 23 15.1 19.1 19", key: "10b0cb" }]
  ]);

  // node_modules/lucide-preact/dist/esm/icons/rotate-ccw.js
  var RotateCcw = createLucideIcon("RotateCcw", [
    ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
    ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
  ]);

  // node_modules/lucide-preact/dist/esm/icons/settings.js
  var Settings = createLucideIcon("Settings", [
    [
      "path",
      {
        d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
        key: "1qme2f"
      }
    ],
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
  ]);

  // node_modules/lucide-preact/dist/esm/icons/volume-1.js
  var Volume1 = createLucideIcon("Volume1", [
    [
      "path",
      {
        d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
        key: "uqj9uw"
      }
    ],
    ["path", { d: "M16 9a5 5 0 0 1 0 6", key: "1q6k2b" }]
  ]);

  // node_modules/lucide-preact/dist/esm/icons/volume-2.js
  var Volume2 = createLucideIcon("Volume2", [
    [
      "path",
      {
        d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
        key: "uqj9uw"
      }
    ],
    ["path", { d: "M16 9a5 5 0 0 1 0 6", key: "1q6k2b" }],
    ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728", key: "ijwkga" }]
  ]);

  // node_modules/lucide-preact/dist/esm/icons/volume-x.js
  var VolumeX = createLucideIcon("VolumeX", [
    [
      "path",
      {
        d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
        key: "uqj9uw"
      }
    ],
    ["line", { x1: "22", x2: "16", y1: "9", y2: "15", key: "1ewh16" }],
    ["line", { x1: "16", x2: "22", y1: "9", y2: "15", key: "5ykzw1" }]
  ]);

  // node_modules/lucide-preact/dist/esm/icons/x.js
  var X = createLucideIcon("X", [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ]);

  // src/v3/i18n.ts
  var STRINGS = {
    ko: {
      settings: "\uCE21\uC815 \uC124\uC815",
      continuous: "\uC5F0\uC18D \uB77C\uC6B0\uB4DC\uB2C8\uC2A4",
      programme: "\uD504\uB85C\uADF8\uB7A8 \uB77C\uC6B0\uB4DC\uB2C8\uC2A4",
      targetDelta: "\uBAA9\uD45C \uD3B8\uCC28",
      range: "\uB77C\uC6B0\uB4DC\uB2C8\uC2A4 \uBC94\uC704",
      events: "\uC774\uBCA4\uD2B8",
      truePeak: "\uD2B8\uB8E8 \uD53C\uD06C",
      analysis: "\uC2E0\uD638 \uBD84\uC11D",
      stereo: "\uC2A4\uD14C\uB808\uC624 \uC774\uBBF8\uC9C0",
      standards: "\uAD6D\uC81C \uD45C\uC900",
      platform: "\uD50C\uB7AB\uD3FC \uCC38\uACE0\uAC12",
      calibration: "\uCE98\uB9AC\uBE0C\uB808\uC774\uC158",
      local: "\uB85C\uCEEC \uC624\uB514\uC624 \xB7 \uC678\uBD80 \uC804\uC1A1 \uC5C6\uC74C",
      language: "\uC5B8\uC5B4",
      export: "\uB0B4\uBCF4\uB0B4\uAE30",
      theme: "\uCEEC\uB7EC \uD14C\uB9C8",
      monitor: "\uBAA8\uB2C8\uD130 \uC74C\uB7C9",
      trim: "\uBD84\uC11D \uD2B8\uB9BC",
      vuReference: "VU \uAE30\uC900",
      help: "\uB3C4\uC6C0\uB9D0",
      displayMode: "\uD654\uBA74 \uBAA8\uB4DC",
      dialogueAnchor: "\uB300\uD654 \uAD6C\uAC04 \uD45C\uC2DC",
      meterPip: "\uBBF8\uD130 \uD654\uBA74 \uC18D \uD654\uBA74",
      resetMeasurement: "\uCE21\uC815 \uCD08\uAE30\uD654",
      stopMeasurement: "\uCE21\uC815 \uC885\uB8CC",
      hideConsole: "\uCF58\uC194 \uC228\uAE30\uAE30",
      shortcuts: "\uB2E8\uCD95\uD0A4 \uB3C4\uC6C0\uB9D0",
      shortcutAction: "\uCE21\uC815 \uC2DC\uC791 \xB7 \uCF58\uC194 \uB2E4\uC2DC \uD45C\uC2DC",
      shortcutCloseSettings: "\uC124\uC815 \uB2EB\uAE30",
      shortcutTimeZoom: "\uC2DC\uAC04\uCD95 \uD655\uB300 \xB7 \uCD95\uC18C",
      shortcutLuZoom: "LU\uCD95 \uD655\uB300 \xB7 \uCD95\uC18C",
      shortcutPan: "\uADF8\uB798\uD504 \uC774\uB3D9",
      shortcutResetView: "\uADF8\uB798\uD504 \uBCF4\uAE30 \uCD08\uAE30\uD654",
      mouseWheel: "\uB9C8\uC6B0\uC2A4 \uD720",
      shiftWheel: "Shift + \uD720",
      drag: "\uB4DC\uB798\uADF8",
      doubleClick: "\uB354\uBE14\uD074\uB9AD",
      zoomOut: "\uCD95\uC18C",
      zoomIn: "\uD655\uB300",
      spectrumFloor: "\uC2A4\uD399\uD2B8\uB7FC \uCD5C\uC800\uAC12",
      spectrumCeiling: "\uC2A4\uD399\uD2B8\uB7FC \uCD5C\uACE0\uAC12",
      htmlReport: "HTML \uB9AC\uD3EC\uD2B8",
      pipUnavailable: "\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C\uB294 \uBBF8\uD130 PiP\uB97C \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
      startFailed: "\uCE21\uC815\uC744 \uC2DC\uC791\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.",
      sourceFallback: "YouTube \uC18C\uC2A4",
      target: "\uBAA9\uD45C",
      measureOnly: "\uCE21\uC815 \uC804\uC6A9",
      referenceLabel: "\uCC38\uACE0\uAC12",
      complianceLabel: "\uC801\uD569\uC131",
      channelMapUnknown: "\uCC44\uB110 \uAD6C\uC131 \uBBF8\uD655\uC778",
      adjusted: "\uBCF4\uC815 \uC801\uC6A9",
      incomplete: "\uCE21\uC815 \uBBF8\uC644\uB8CC",
      truePeakFail: "\uD2B8\uB8E8 \uD53C\uD06C \uCD08\uACFC",
      outsideTarget: "\uBAA9\uD45C \uBC94\uC704 \uBC97\uC5B4\uB0A8",
      nominal: "\uC801\uD569",
      current: "\uD604\uC7AC",
      maximum: "\uCD5C\uB300",
      video: "\uC601\uC0C1",
      all: "\uC804\uCCB4",
      program: "\uD504\uB85C\uADF8\uB7A8",
      dialogue: "\uB300\uD654",
      incompleteShort: "\uBBF8\uC644",
      linear: "\uC120\uD615",
      radar: "\uB808\uC774\uB354",
      timeAxis: "\uC2DC\uAC04",
      loudnessAxis: "LU",
      fit: "\uD654\uBA74 \uB9DE\uCDA4",
      follow: "\uC2E4\uC2DC\uAC04 \uB530\uB77C\uAC00\uAE30",
      full: "\uC804\uCCB4",
      fullPage: "\uC804\uCCB4 \uD398\uC774\uC9C0 \uBCF4\uAE30",
      windowView: "\uCC3D \uBCF4\uAE30",
      continuousHelp: "\uC2DC\uAC04\uC5D0 \uB530\uB77C Momentary(400 ms), Short-term(3\uCD08), Integrated(\uB204\uC801) \uB77C\uC6B0\uB4DC\uB2C8\uC2A4\uB97C \uAE30\uB85D\uD569\uB2C8\uB2E4. \uC120\uD615\xB7\uB808\uC774\uB354 \uBCF4\uAE30\uC640 \uC2DC\uAC04\xB7LU \uD655\uB300\uB97C \uC9C0\uC6D0\uD569\uB2C8\uB2E4.",
      programmeHelp: "\uC138\uC158\uC758 \uB300\uD45C \uB204\uC801 \uB77C\uC6B0\uB4DC\uB2C8\uC2A4\uC785\uB2C8\uB2E4. \uBAA9\uD45C \uD3B8\uCC28\uB294 \uD604\uC7AC\uAC12\uC5D0\uC11C \uBAA9\uD45C\uAC12\uC744 \uBE80 \uCC28\uC774(LU), \uB77C\uC6B0\uB4DC\uB2C8\uC2A4 \uBC94\uC704(LRA)\uB294 \uC870\uC6A9\uD55C \uAD6C\uAC04\uACFC \uD070 \uAD6C\uAC04\uC758 \uBCC0\uD654 \uD3ED\uC785\uB2C8\uB2E4. PLR\uC740 \uC138\uC158 \uCD5C\uB300 True Peak\uC640 Integrated\uC758 \uCC28\uC774, PSR\uC740 \uD604\uC7AC True Peak\uC640 Short-term\uC758 \uCC28\uC774\uC785\uB2C8\uB2E4. \uC774\uBCA4\uD2B8\uB294 \uD0D0\uC0C9, \uC77C\uC2DC\uC815\uC9C0, \uD074\uB9AC\uD551, \uAE30\uC900 \uCD08\uACFC \uB4F1 \uAE30\uB85D\uB41C QC \uD56D\uBAA9 \uC218\uC785\uB2C8\uB2E4.",
      complianceHelp: "\uCC38\uACE0\uAC12\uC740 \uD50C\uB7AB\uD3FC \uAD8C\uC7A5\uCE58\uC774\uBA70 \uACF5\uC2DD \uD45C\uC900 \uC801\uD569\uC131 \uD310\uC815\uC774 \uC544\uB2D9\uB2C8\uB2E4. \uBAA9\uD45C \uBC94\uC704 \uBC97\uC5B4\uB0A8\uC740 \uCE21\uC815\uAC12\uC774 \uC120\uD0DD\uD55C \uBAA9\uD45C\uC640 \uD5C8\uC6A9 \uD3B8\uCC28 \uBC16\uC774\uB77C\uB294 \uB73B\uC785\uB2C8\uB2E4. \uD2B8\uB8E8 \uD53C\uD06C \uCD08\uACFC, \uBD84\uC11D \uBCF4\uC815 \uC801\uC6A9, \uCE21\uC815 \uBBF8\uC644\uB8CC, \uCC44\uB110 \uAD6C\uC131 \uBBF8\uD655\uC778 \uC0C1\uD0DC\uB3C4 \uC774\uACF3\uC5D0 \uD45C\uC2DC\uB429\uB2C8\uB2E4.",
      truePeakHelp: "\uC0D8\uD50C \uC0AC\uC774\uC758 \uD53C\uD06C\uAE4C\uC9C0 4\uBC30 \uC624\uBC84\uC0D8\uD50C\uB9C1\uC73C\uB85C \uCD94\uC815\uD569\uB2C8\uB2E4. NOW\uB294 \uD604\uC7AC\uAC12, MAX\uB294 \uC138\uC158 \uCD5C\uACE0\uAC12\uC774\uBA70 \uB2E8\uC704\uB294 dBTP\uC785\uB2C8\uB2E4.",
      rtaHelp: "\uC8FC\uD30C\uC218\uBCC4 \uC5D0\uB108\uC9C0\uB97C 1/3\uC625\uD0C0\uBE0C \uB9C9\uB300\uB85C \uBCF4\uC5EC\uC90D\uB2C8\uB2E4. \uC5B4\uB290 \uC800\uC5ED\xB7\uC911\uC5ED\xB7\uACE0\uC5ED\uC774 \uAC15\uD55C\uC9C0 \uBE60\uB974\uAC8C \uD655\uC778\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
      spectrogramHelp: "\uAC00\uB85C\uCD95\uC740 20 Hz~20 kHz \uC8FC\uD30C\uC218, \uC0C9 \uBC1D\uAE30\uB294 \uC5D0\uB108\uC9C0 \uD06C\uAE30\uC785\uB2C8\uB2E4. \uCD5C\uC2E0 \uC18C\uB9AC\uAC00 \uC544\uB798\uC5D0 \uCD94\uAC00\uB418\uACE0 \uC774\uC804 \uAE30\uB85D\uC740 \uC704\uB85C \uC774\uB3D9\uD569\uB2C8\uB2E4.",
      scopeHelp: "\uC624\uB514\uC624 \uD30C\uD615\uC758 \uC21C\uAC04\uC801\uC778 \uBAA8\uC591\uACFC \uC9C4\uD3ED\uC744 \uBCF4\uC5EC\uC90D\uB2C8\uB2E4. \uD30C\uD615\uC774 \uC704\uC544\uB798 \uB05D\uC5D0 \uC790\uC8FC \uB2FF\uC73C\uBA74 \uD074\uB9AC\uD551 \uAC00\uB2A5\uC131\uC744 \uD568\uAED8 \uD655\uC778\uD558\uC138\uC694.",
      stereoHelp: "L/R \uC2E0\uD638\uC758 \uD3ED\uACFC \uC704\uC0C1 \uAD00\uACC4\uB97C \uC810 \uAD6C\uB984\uC73C\uB85C \uBCF4\uC5EC\uC90D\uB2C8\uB2E4. \uC138\uB85C\uB85C \uBAA8\uC77C\uC218\uB85D \uBAA8\uB178\uC5D0 \uAC00\uAE5D\uACE0, \uC88C\uC6B0\uB85C \uB113\uC744\uC218\uB85D \uC2A4\uD14C\uB808\uC624 \uD3ED\uC774 \uD07D\uB2C8\uB2E4.",
      rmsHelp: "\uC57D 300 ms \uB3D9\uC548\uC758 \uD3C9\uADE0 \uC5D0\uB108\uC9C0\uC785\uB2C8\uB2E4. \uC21C\uAC04 \uD53C\uD06C\uBCF4\uB2E4 \uC9C0\uC18D\uC801\uC73C\uB85C \uB290\uAEF4\uC9C0\uB294 \uC18C\uB9AC \uD06C\uAE30\uB97C \uD655\uC778\uD558\uB294 \uB370 \uC720\uC6A9\uD569\uB2C8\uB2E4.",
      vuHelp: "300 ms \uBC18\uC751 \uC18D\uB3C4\uC758 \uB514\uC9C0\uD138 VU\uC785\uB2C8\uB2E4. \uAE30\uBCF8 0 VU\uB294 -18 dBFS\uC774\uBA70, \uC9C0\uC18D\uC801\uC778 \uD504\uB85C\uADF8\uB7A8 \uB808\uBCA8\uC744 \uD655\uC778\uD569\uB2C8\uB2E4.",
      lrHelp: "L\uC740 \uC67C\uCABD, R\uC740 \uC624\uB978\uCABD \uCC44\uB110\uC785\uB2C8\uB2E4. \uB450 \uAC12\uC758 \uCC28\uC774\uAC00 \uACC4\uC18D \uD06C\uBA74 \uC88C\uC6B0 \uBC38\uB7F0\uC2A4\uC640 \uC18C\uC2A4 \uC5F0\uACB0\uC744 \uD655\uC778\uD558\uC138\uC694.",
      expertMode: "\uC804\uBB38\uAC00",
      simpleMode: "\uAC04\uD3B8",
      currentSound: "\uD604\uC7AC \uC18C\uB9AC \uC0C1\uD0DC",
      targetLufs: "LUFS \uBAA9\uD45C",
      longTerm: "\uC7A5\uAE30 \uD3C9\uADE0",
      measuringFor: "\uCE21\uC815 \uC2DC\uAC04",
      simpleWaitingTitle: "\uC18C\uB9AC\uB97C \uD655\uC778\uD558\uACE0 \uC788\uC5B4\uC694",
      simpleWaitingDetail: "\uC548\uC815\uC801\uC778 \uD310\uB2E8\uC744 \uC704\uD574 3\uCD08 \uC815\uB3C4 \uAE30\uB2E4\uB824 \uC8FC\uC138\uC694.",
      simpleNoTargetTitle: "\uBAA9\uD45C\uAC12\uC774 \uC5C6\uB294 \uCE21\uC815 \uBAA8\uB4DC\uC608\uC694",
      simpleNoTargetDetail: "\uC18C\uB9AC \uC0C1\uD0DC \uC548\uB0B4\uAC00 \uD544\uC694\uD558\uBA74 \uBAA9\uD45C LUFS\uAC00 \uC788\uB294 \uD504\uB9AC\uC14B\uC744 \uC120\uD0DD\uD574 \uC8FC\uC138\uC694.",
      simpleLoudTitle: "\uC18C\uB9AC\uAC00 \uCEE4\uC694",
      simpleLoudDetail: "\uBAA9\uD45C\uBCF4\uB2E4 \uD07D\uB2C8\uB2E4. \uC1A1\uCD9C \uBCFC\uB968\uC744 \uC870\uAE08 \uB0AE\uCDB0 \uC8FC\uC138\uC694.",
      simpleGoodTitle: "\uC18C\uB9AC\uAC00 \uC801\uC808\uD574\uC694",
      simpleGoodDetail: "\uC120\uD0DD\uD55C LUFS \uBAA9\uD45C\uC5D0 \uC54C\uB9DE\uC740 \uC18C\uB9AC \uD06C\uAE30\uC608\uC694.",
      simpleQuietTitle: "\uC18C\uB9AC\uAC00 \uC791\uC544\uC694",
      simpleQuietDetail: "\uAC15\uC5F0, \uC5F0\uC124, \uC124\uAD50\uCC98\uB7FC \uB9D0 \uC911\uC2EC \uC601\uC0C1\uC774\uB77C\uBA74 \uC801\uC815\uD560 \uC218 \uC788\uC5B4\uC694.",
      simpleTooQuietTitle: "\uC18C\uB9AC\uAC00 \uB108\uBB34 \uC791\uC544\uC694",
      simpleTooQuietDetail: "\uAC15\uC5F0, \uC5F0\uC124, \uC124\uAD50 \uC0C1\uD0DC\uC5EC\uB3C4 \uB108\uBB34 \uC791\uC544\uC694! \uC1A1\uCD9C \uBCFC\uB968\uC744 \uD0A4\uC6CC \uC8FC\uC138\uC694.",
      zoneTooQuiet: "\uB108\uBB34 \uC791\uC74C",
      zoneQuiet: "\uC791\uC74C",
      zoneGood: "\uC801\uC808",
      zoneLoud: "\uD07C",
      targetDifference: "\uBAA9\uD45C \uB300\uBE44",
      assessmentValue: "\uD604\uC7AC \uD310\uB2E8\uAC12",
      capturing: "PCM \uCE21\uC815 \uC911",
      standby: "\uB300\uAE30",
      stopped: "\uCE21\uC815\uC774 \uC885\uB8CC\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",
      split: "\uC601\uC0C1 \uBCC0\uACBD\uC744 \uAC10\uC9C0\uD574 \uC0C8 \uC138\uC158\uC744 \uC2DC\uC791\uD588\uC2B5\uB2C8\uB2E4.",
      measurementReset: "\uC0C8 \uCE21\uC815 \uC138\uC158\uC744 \uC2DC\uC791\uD588\uC2B5\uB2C8\uB2E4.",
      storage70: "\uB85C\uCEEC \uC800\uC7A5 \uACF5\uAC04 \uC0AC\uC6A9\uB7C9\uC774 70%\uB97C \uB118\uC5C8\uC2B5\uB2C8\uB2E4.",
      storage95: "\uC800\uC7A5 \uACF5\uAC04\uC774 \uBD80\uC871\uD574 \uC218\uCE58 \uAE30\uB85D\uC744 \uC911\uB2E8\uD588\uC2B5\uB2C8\uB2E4.",
      sourceTitle: "\uBD84\uC11D\uD560 YouTube \uC18C\uC2A4",
      sourceDescription: "\uC2E4\uC81C YouTube \uD0ED\uC744 \uC5F4\uACE0 \uC601\uC0C1 \uC704\uC5D0 \uCE21\uC815 \uCF58\uC194\uC744 \uC5F0\uACB0\uD569\uB2C8\uB2E4.",
      openUrl: "URL \uC5F4\uAE30",
      usePlaying: "\uC7AC\uC0DD \uC911\uC778 \uD0ED \uC0AC\uC6A9",
      recent: "\uCD5C\uADFC \uC138\uC158",
      empty: "\uC800\uC7A5\uB41C \uCE21\uC815 \uC138\uC158\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.",
      remove: "\uC138\uC158 \uC0AD\uC81C",
      compare: "\uC138\uC158 \uBE44\uAD50",
      selectFour: "\uCD5C\uB300 4\uAC1C \uC138\uC158\uC744 \uC120\uD0DD\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
      noSelection: "\uBE44\uAD50\uD560 \uC138\uC158\uC744 \uC120\uD0DD\uD558\uC138\uC694.",
      integrated: "\uD1B5\uD569",
      shortTerm: "\uB2E8\uAE30 \uD3C9\uADE0",
      duration: "\uAE38\uC774",
      profile: "\uD504\uB85C\uD544",
      storageIncomplete: "\uC800\uC7A5 \uBD88\uC644\uC804",
      comparisonChartLabel: "\uC138\uC158 \uB77C\uC6B0\uB4DC\uB2C8\uC2A4 \uBE44\uAD50",
      normalizedElapsedTime: "\uC815\uADDC\uD654\uB41C \uACBD\uACFC \uC2DC\uAC04",
      localPcm: "\uB85C\uCEEC PCM",
      openingYouTube: "YouTube \uD0ED\uC744 \uC5EC\uB294 \uC911...",
      attachedToTab: "\uD0ED\uC5D0 \uCF58\uC194\uC744 \uC5F0\uACB0\uD588\uC2B5\uB2C8\uB2E4.",
      playingAttached: "\uC7AC\uC0DD \uC911\uC778 \uD0ED\uC5D0 \uCF58\uC194\uC744 \uC5F4\uC5C8\uC2B5\uB2C8\uB2E4.",
      findingPlaying: "\uC7AC\uC0DD \uC911\uC778 YouTube \uD0ED\uC744 \uCC3E\uB294 \uC911...",
      noPlayable: "\uC7AC\uC0DD \uAC00\uB2A5\uD55C \uD0ED\uC744 \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.",
      connectionFailed: "\uD655\uC7A5 \uD504\uB85C\uADF8\uB7A8\uACFC \uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.",
      dialogueStarted: "\uB300\uD654 \uAD6C\uAC04 \uCE21\uC815\uC744 \uC2DC\uC791\uD588\uC2B5\uB2C8\uB2E4.",
      dialogueEnded: "\uB300\uD654 \uAD6C\uAC04 \uCE21\uC815\uC744 \uC885\uB8CC\uD588\uC2B5\uB2C8\uB2E4."
    },
    en: {
      settings: "Meter settings",
      continuous: "Continuous Loudness",
      programme: "Programme Loudness",
      targetDelta: "Target delta",
      range: "Loudness range",
      events: "Events",
      truePeak: "True Peak",
      analysis: "Signal Analysis",
      stereo: "Stereo Image",
      standards: "Standards",
      platform: "Platform reference",
      calibration: "Calibration",
      local: "Local audio \xB7 no upload",
      language: "Language",
      export: "Export",
      theme: "Color theme",
      monitor: "Monitor level",
      trim: "Analysis trim",
      vuReference: "VU reference",
      help: "Help",
      displayMode: "Display mode",
      dialogueAnchor: "Mark dialogue segment",
      meterPip: "Meter Picture-in-Picture",
      resetMeasurement: "Reset measurement",
      stopMeasurement: "Stop measurement",
      hideConsole: "Hide console",
      shortcuts: "Keyboard shortcuts",
      shortcutAction: "Start measurement \xB7 show console",
      shortcutCloseSettings: "Close settings",
      shortcutTimeZoom: "Zoom time axis",
      shortcutLuZoom: "Zoom LU axis",
      shortcutPan: "Pan graph",
      shortcutResetView: "Reset graph view",
      mouseWheel: "Mouse wheel",
      shiftWheel: "Shift + wheel",
      drag: "Drag",
      doubleClick: "Double-click",
      zoomOut: "Zoom out",
      zoomIn: "Zoom in",
      spectrumFloor: "Spectrum floor",
      spectrumCeiling: "Spectrum ceiling",
      htmlReport: "HTML report",
      pipUnavailable: "Meter Picture-in-Picture is unavailable in this browser.",
      startFailed: "Could not start measurement.",
      sourceFallback: "YouTube source",
      target: "Target",
      measureOnly: "Measure only",
      referenceLabel: "Reference",
      complianceLabel: "Compliance",
      channelMapUnknown: "Channel map unknown",
      adjusted: "Adjusted",
      incomplete: "Incomplete",
      truePeakFail: "True Peak exceeded",
      outsideTarget: "Outside target",
      nominal: "Nominal",
      current: "Now",
      maximum: "Max",
      video: "Video",
      all: "All",
      program: "Program",
      dialogue: "Dialogue",
      incompleteShort: "INC",
      linear: "Linear",
      radar: "Radar",
      timeAxis: "Time",
      loudnessAxis: "LU",
      fit: "Fit view",
      follow: "Follow live",
      full: "Full",
      fullPage: "Full-page console",
      windowView: "Windowed console",
      continuousHelp: "Tracks Momentary (400 ms), Short-term (3 s), and cumulative Integrated loudness over time. Includes Linear and Radar views with time and LU zoom.",
      programmeHelp: "The session's representative cumulative loudness. Target delta is the current value minus the target in LU; Loudness Range (LRA) describes variation between quieter and louder passages. PLR is session maximum True Peak minus Integrated, while PSR is current True Peak minus Short-term. Events counts logged QC items such as seeks, pauses, clipping, and limit excursions.",
      complianceHelp: "Reference means a platform recommendation, not formal standards compliance. Outside target means the reading is beyond the selected target and tolerance. True Peak exceeded, analysis adjustment, incomplete measurement, and unknown channel mapping are also reported here.",
      truePeakHelp: "Estimates peaks between samples with 4x oversampling. NOW is the current value and MAX is the session maximum, measured in dBTP.",
      rtaHelp: "Shows energy by frequency in 1/3-octave bars, making it easy to see which low, mid, or high bands are dominant.",
      spectrogramHelp: "The horizontal axis is frequency from 20 Hz to 20 kHz and brighter colors mean more energy. New sound enters at the bottom and history moves upward.",
      scopeHelp: "Shows the instantaneous waveform shape and amplitude. If it frequently touches the top or bottom, check the clipping indication as well.",
      stereoHelp: "Shows L/R width and phase as a point cloud. A narrow vertical shape is closer to mono; a wider horizontal shape indicates greater stereo width.",
      rmsHelp: "Average energy over about 300 ms. It is useful for judging sustained perceived level rather than brief peaks.",
      vuHelp: "A digital VU meter with 300 ms response. The default reference is 0 VU = -18 dBFS for monitoring sustained programme level.",
      lrHelp: "L is the left channel and R is the right channel. A persistent difference suggests checking channel balance and source connections.",
      expertMode: "Expert",
      simpleMode: "Simple",
      currentSound: "Current sound",
      targetLufs: "LUFS target",
      longTerm: "Long-term",
      measuringFor: "Measurement time",
      simpleWaitingTitle: "Checking the sound",
      simpleWaitingDetail: "Please wait about three seconds for a stable reading.",
      simpleNoTargetTitle: "This profile has no target",
      simpleNoTargetDetail: "Choose a preset with a LUFS target to receive a simple sound-level assessment.",
      simpleLoudTitle: "The sound is loud",
      simpleLoudDetail: "It is above the target. Lower the broadcast level a little.",
      simpleGoodTitle: "The sound level is appropriate",
      simpleGoodDetail: "The level is suitable for the selected LUFS target.",
      simpleQuietTitle: "The sound is quiet",
      simpleQuietDetail: "This may be appropriate for speech-led content such as a lecture, address, or sermon.",
      simpleTooQuietTitle: "The sound is too quiet",
      simpleTooQuietDetail: "It is too quiet even for a lecture, address, or sermon. Raise the broadcast level.",
      zoneTooQuiet: "Too quiet",
      zoneQuiet: "Quiet",
      zoneGood: "Good",
      zoneLoud: "Loud",
      targetDifference: "From target",
      assessmentValue: "Current assessment",
      capturing: "PCM running",
      standby: "Standby",
      stopped: "Measurement stopped.",
      split: "Video changed. A new session was started.",
      measurementReset: "A new measurement session was started.",
      storage70: "Local storage usage exceeded 70%.",
      storage95: "Numeric logging stopped because local storage is almost full.",
      sourceTitle: "YouTube source",
      sourceDescription: "Open a real YouTube tab and attach the measurement console over the video.",
      openUrl: "Open URL",
      usePlaying: "Use playing tab",
      recent: "Recent sessions",
      empty: "No saved measurement sessions.",
      remove: "Delete session",
      compare: "Compare sessions",
      selectFour: "You can select up to four sessions.",
      noSelection: "Select sessions to compare.",
      integrated: "Integrated",
      shortTerm: "Short-term",
      duration: "Duration",
      profile: "Profile",
      storageIncomplete: "Storage incomplete",
      comparisonChartLabel: "Session loudness comparison",
      normalizedElapsedTime: "Normalized elapsed time",
      localPcm: "Local PCM",
      openingYouTube: "Opening YouTube tab...",
      attachedToTab: "Console attached to the tab.",
      playingAttached: "Console opened on the playing tab.",
      findingPlaying: "Finding a playing YouTube tab...",
      noPlayable: "No playable tab found.",
      connectionFailed: "Could not connect to the extension.",
      dialogueStarted: "Dialogue segment measurement started.",
      dialogueEnded: "Dialogue segment measurement ended."
    },
    ja: {
      settings: "\u6E2C\u5B9A\u8A2D\u5B9A",
      continuous: "\u9023\u7D9A\u30E9\u30A6\u30C9\u30CD\u30B9",
      programme: "\u30D7\u30ED\u30B0\u30E9\u30E0\u30E9\u30A6\u30C9\u30CD\u30B9",
      targetDelta: "\u30BF\u30FC\u30B2\u30C3\u30C8\u5DEE",
      range: "\u30E9\u30A6\u30C9\u30CD\u30B9\u30EC\u30F3\u30B8",
      events: "\u30A4\u30D9\u30F3\u30C8",
      truePeak: "\u30C8\u30A5\u30EB\u30FC\u30D4\u30FC\u30AF",
      analysis: "\u4FE1\u53F7\u89E3\u6790",
      stereo: "\u30B9\u30C6\u30EC\u30AA\u30A4\u30E1\u30FC\u30B8",
      standards: "\u56FD\u969B\u898F\u683C",
      platform: "\u30D7\u30E9\u30C3\u30C8\u30D5\u30A9\u30FC\u30E0\u53C2\u8003\u5024",
      calibration: "\u30AD\u30E3\u30EA\u30D6\u30EC\u30FC\u30B7\u30E7\u30F3",
      local: "\u30ED\u30FC\u30AB\u30EB\u97F3\u58F0 \xB7 \u5916\u90E8\u9001\u4FE1\u306A\u3057",
      language: "\u8A00\u8A9E",
      export: "\u30A8\u30AF\u30B9\u30DD\u30FC\u30C8",
      theme: "\u30AB\u30E9\u30FC\u30C6\u30FC\u30DE",
      monitor: "\u30E2\u30CB\u30BF\u30FC\u97F3\u91CF",
      trim: "\u89E3\u6790\u30C8\u30EA\u30E0",
      vuReference: "VU\u57FA\u6E96",
      help: "\u30D8\u30EB\u30D7",
      displayMode: "\u8868\u793A\u30E2\u30FC\u30C9",
      dialogueAnchor: "\u30C0\u30A4\u30A2\u30ED\u30B0\u533A\u9593\u3092\u6307\u5B9A",
      meterPip: "\u30E1\u30FC\u30BF\u30FC\u306E\u30D4\u30AF\u30C1\u30E3\u30FC\u30A4\u30F3\u30D4\u30AF\u30C1\u30E3\u30FC",
      resetMeasurement: "\u6E2C\u5B9A\u3092\u30EA\u30BB\u30C3\u30C8",
      stopMeasurement: "\u6E2C\u5B9A\u3092\u505C\u6B62",
      hideConsole: "\u30B3\u30F3\u30BD\u30FC\u30EB\u3092\u96A0\u3059",
      shortcuts: "\u30B7\u30E7\u30FC\u30C8\u30AB\u30C3\u30C8\u30D8\u30EB\u30D7",
      shortcutAction: "\u6E2C\u5B9A\u958B\u59CB \xB7 \u30B3\u30F3\u30BD\u30FC\u30EB\u3092\u518D\u8868\u793A",
      shortcutCloseSettings: "\u8A2D\u5B9A\u3092\u9589\u3058\u308B",
      shortcutTimeZoom: "\u6642\u9593\u8EF8\u3092\u62E1\u5927 \xB7 \u7E2E\u5C0F",
      shortcutLuZoom: "LU\u8EF8\u3092\u62E1\u5927 \xB7 \u7E2E\u5C0F",
      shortcutPan: "\u30B0\u30E9\u30D5\u3092\u79FB\u52D5",
      shortcutResetView: "\u30B0\u30E9\u30D5\u8868\u793A\u3092\u30EA\u30BB\u30C3\u30C8",
      mouseWheel: "\u30DE\u30A6\u30B9\u30DB\u30A4\u30FC\u30EB",
      shiftWheel: "Shift + \u30DB\u30A4\u30FC\u30EB",
      drag: "\u30C9\u30E9\u30C3\u30B0",
      doubleClick: "\u30C0\u30D6\u30EB\u30AF\u30EA\u30C3\u30AF",
      zoomOut: "\u7E2E\u5C0F",
      zoomIn: "\u62E1\u5927",
      spectrumFloor: "\u30B9\u30DA\u30AF\u30C8\u30E9\u30E0\u4E0B\u9650",
      spectrumCeiling: "\u30B9\u30DA\u30AF\u30C8\u30E9\u30E0\u4E0A\u9650",
      htmlReport: "HTML\u30EC\u30DD\u30FC\u30C8",
      pipUnavailable: "\u3053\u306E\u30D6\u30E9\u30A6\u30B6\u3067\u306F\u30E1\u30FC\u30BF\u30FCPiP\u3092\u4F7F\u7528\u3067\u304D\u307E\u305B\u3093\u3002",
      startFailed: "\u6E2C\u5B9A\u3092\u958B\u59CB\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002",
      sourceFallback: "YouTube\u30BD\u30FC\u30B9",
      target: "\u30BF\u30FC\u30B2\u30C3\u30C8",
      measureOnly: "\u6E2C\u5B9A\u306E\u307F",
      referenceLabel: "\u53C2\u8003\u5024",
      complianceLabel: "\u9069\u5408\u5224\u5B9A",
      channelMapUnknown: "\u30C1\u30E3\u30F3\u30CD\u30EB\u69CB\u6210\u672A\u78BA\u8A8D",
      adjusted: "\u88DC\u6B63\u9069\u7528",
      incomplete: "\u6E2C\u5B9A\u672A\u5B8C\u4E86",
      truePeakFail: "\u30C8\u30A5\u30EB\u30FC\u30D4\u30FC\u30AF\u8D85\u904E",
      outsideTarget: "\u30BF\u30FC\u30B2\u30C3\u30C8\u7BC4\u56F2\u5916",
      nominal: "\u9069\u5408",
      current: "\u73FE\u5728",
      maximum: "\u6700\u5927",
      video: "\u52D5\u753B",
      all: "\u5168\u4F53",
      program: "\u30D7\u30ED\u30B0\u30E9\u30E0",
      dialogue: "\u30C0\u30A4\u30A2\u30ED\u30B0",
      incompleteShort: "\u672A\u5B8C",
      linear: "\u30EA\u30CB\u30A2",
      radar: "\u30EC\u30FC\u30C0\u30FC",
      timeAxis: "\u6642\u9593",
      loudnessAxis: "LU",
      fit: "\u5168\u4F53\u8868\u793A",
      follow: "\u30E9\u30A4\u30D6\u8FFD\u5F93",
      full: "\u5168\u4F53",
      fullPage: "\u5168\u753B\u9762\u30B3\u30F3\u30BD\u30FC\u30EB",
      windowView: "\u30A6\u30A3\u30F3\u30C9\u30A6\u8868\u793A",
      continuousHelp: "Momentary\uFF08400 ms\uFF09\u3001Short-term\uFF083\u79D2\uFF09\u3001Integrated\uFF08\u7D2F\u7A4D\uFF09\u30E9\u30A6\u30C9\u30CD\u30B9\u3092\u6642\u9593\u8EF8\u3067\u8A18\u9332\u3057\u307E\u3059\u3002\u30EA\u30CB\u30A2\u30FB\u30EC\u30FC\u30C0\u30FC\u8868\u793A\u3068\u6642\u9593\u30FBLU\u30BA\u30FC\u30E0\u306B\u5BFE\u5FDC\u3057\u307E\u3059\u3002",
      programmeHelp: "\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u4EE3\u8868\u3059\u308B\u7D2F\u7A4D\u30E9\u30A6\u30C9\u30CD\u30B9\u3067\u3059\u3002\u30BF\u30FC\u30B2\u30C3\u30C8\u5DEE\u306F\u73FE\u5728\u5024\u304B\u3089\u30BF\u30FC\u30B2\u30C3\u30C8\u3092\u5F15\u3044\u305F\u5DEE\uFF08LU\uFF09\u3001\u30E9\u30A6\u30C9\u30CD\u30B9\u30EC\u30F3\u30B8\uFF08LRA\uFF09\u306F\u9759\u304B\u306A\u533A\u9593\u3068\u5927\u304D\u306A\u533A\u9593\u306E\u5909\u52D5\u5E45\u3067\u3059\u3002PLR\u306F\u30BB\u30C3\u30B7\u30E7\u30F3\u6700\u5927True Peak\u3068Integrated\u306E\u5DEE\u3001PSR\u306F\u73FE\u5728\u306ETrue Peak\u3068Short-term\u306E\u5DEE\u3067\u3059\u3002\u30A4\u30D9\u30F3\u30C8\u306F\u30B7\u30FC\u30AF\u3001\u4E00\u6642\u505C\u6B62\u3001\u30AF\u30EA\u30C3\u30D4\u30F3\u30B0\u3001\u57FA\u6E96\u8D85\u904E\u306A\u3069\u8A18\u9332\u3055\u308C\u305FQC\u9805\u76EE\u6570\u3067\u3059\u3002",
      complianceHelp: "\u53C2\u8003\u5024\u306F\u30D7\u30E9\u30C3\u30C8\u30D5\u30A9\u30FC\u30E0\u63A8\u5968\u5024\u3067\u3042\u308A\u3001\u516C\u5F0F\u898F\u683C\u306E\u9069\u5408\u5224\u5B9A\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002\u30BF\u30FC\u30B2\u30C3\u30C8\u7BC4\u56F2\u5916\u306F\u6E2C\u5B9A\u5024\u304C\u9078\u629E\u3057\u305F\u30BF\u30FC\u30B2\u30C3\u30C8\u3068\u8A31\u5BB9\u5DEE\u306E\u5916\u306B\u3042\u308B\u3053\u3068\u3092\u793A\u3057\u307E\u3059\u3002\u30C8\u30A5\u30EB\u30FC\u30D4\u30FC\u30AF\u8D85\u904E\u3001\u89E3\u6790\u88DC\u6B63\u3001\u6E2C\u5B9A\u672A\u5B8C\u4E86\u3001\u30C1\u30E3\u30F3\u30CD\u30EB\u69CB\u6210\u672A\u78BA\u8A8D\u3082\u3053\u3053\u306B\u8868\u793A\u3055\u308C\u307E\u3059\u3002",
      truePeakHelp: "\u30B5\u30F3\u30D7\u30EB\u9593\u30D4\u30FC\u30AF\u30924\u500D\u30AA\u30FC\u30D0\u30FC\u30B5\u30F3\u30D7\u30EA\u30F3\u30B0\u3067\u63A8\u5B9A\u3057\u307E\u3059\u3002NOW\u306F\u73FE\u5728\u5024\u3001MAX\u306F\u30BB\u30C3\u30B7\u30E7\u30F3\u6700\u5927\u5024\u3067\u3001\u5358\u4F4D\u306FdBTP\u3067\u3059\u3002",
      rtaHelp: "\u5468\u6CE2\u6570\u3054\u3068\u306E\u30A8\u30CD\u30EB\u30AE\u30FC\u30921/3\u30AA\u30AF\u30BF\u30FC\u30D6\u30D0\u30FC\u3067\u8868\u793A\u3057\u307E\u3059\u3002\u4F4E\u57DF\u30FB\u4E2D\u57DF\u30FB\u9AD8\u57DF\u306E\u3069\u3053\u304C\u5F37\u3044\u304B\u3092\u3059\u3070\u3084\u304F\u78BA\u8A8D\u3067\u304D\u307E\u3059\u3002",
      spectrogramHelp: "\u6A2A\u8EF8\u306F20 Hz\uFF5E20 kHz\u306E\u5468\u6CE2\u6570\u3001\u8272\u306E\u660E\u308B\u3055\u306F\u30A8\u30CD\u30EB\u30AE\u30FC\u91CF\u3067\u3059\u3002\u6700\u65B0\u306E\u97F3\u306F\u4E0B\u306B\u8FFD\u52A0\u3055\u308C\u3001\u904E\u53BB\u306E\u8A18\u9332\u306F\u4E0A\u3078\u79FB\u52D5\u3057\u307E\u3059\u3002",
      scopeHelp: "\u97F3\u58F0\u6CE2\u5F62\u306E\u77AC\u9593\u7684\u306A\u5F62\u3068\u632F\u5E45\u3092\u8868\u793A\u3057\u307E\u3059\u3002\u4E0A\u4E0B\u7AEF\u306B\u983B\u7E41\u306B\u89E6\u308C\u308B\u5834\u5408\u306F\u3001\u30AF\u30EA\u30C3\u30D4\u30F3\u30B0\u8868\u793A\u3082\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
      stereoHelp: "L/R\u4FE1\u53F7\u306E\u5E83\u304C\u308A\u3068\u4F4D\u76F8\u95A2\u4FC2\u3092\u70B9\u7FA4\u3067\u8868\u793A\u3057\u307E\u3059\u3002\u7E26\u306B\u96C6\u307E\u308B\u307B\u3069\u30E2\u30CE\u30E9\u30EB\u306B\u8FD1\u304F\u3001\u6A2A\u306B\u5E83\u3044\u307B\u3069\u30B9\u30C6\u30EC\u30AA\u5E45\u304C\u5927\u304D\u304F\u306A\u308A\u307E\u3059\u3002",
      rmsHelp: "\u7D04300 ms\u306E\u5E73\u5747\u30A8\u30CD\u30EB\u30AE\u30FC\u3067\u3059\u3002\u77AC\u9593\u30D4\u30FC\u30AF\u3067\u306F\u306A\u304F\u3001\u6301\u7D9A\u7684\u306B\u611F\u3058\u308B\u97F3\u91CF\u306E\u78BA\u8A8D\u306B\u5F79\u7ACB\u3061\u307E\u3059\u3002",
      vuHelp: "300 ms\u5FDC\u7B54\u306E\u30C7\u30B8\u30BF\u30EBVU\u3067\u3059\u3002\u521D\u671F\u57FA\u6E96\u306F0 VU = -18 dBFS\u3067\u3001\u6301\u7D9A\u7684\u306A\u30D7\u30ED\u30B0\u30E9\u30E0\u30EC\u30D9\u30EB\u3092\u78BA\u8A8D\u3057\u307E\u3059\u3002",
      lrHelp: "L\u306F\u5DE6\u3001R\u306F\u53F3\u30C1\u30E3\u30F3\u30CD\u30EB\u3067\u3059\u3002\u5DEE\u304C\u7D99\u7D9A\u3057\u3066\u5927\u304D\u3044\u5834\u5408\u306F\u3001\u5DE6\u53F3\u30D0\u30E9\u30F3\u30B9\u3068\u30BD\u30FC\u30B9\u63A5\u7D9A\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
      expertMode: "\u30A8\u30AD\u30B9\u30D1\u30FC\u30C8",
      simpleMode: "\u30B7\u30F3\u30D7\u30EB",
      currentSound: "\u73FE\u5728\u306E\u97F3\u91CF",
      targetLufs: "LUFS\u30BF\u30FC\u30B2\u30C3\u30C8",
      longTerm: "\u30ED\u30F3\u30B0\u30BF\u30FC\u30E0",
      measuringFor: "\u6E2C\u5B9A\u6642\u9593",
      simpleWaitingTitle: "\u97F3\u91CF\u3092\u78BA\u8A8D\u3057\u3066\u3044\u307E\u3059",
      simpleWaitingDetail: "\u5B89\u5B9A\u3057\u305F\u5224\u5B9A\u306E\u305F\u3081\u3001\u7D043\u79D2\u304A\u5F85\u3061\u304F\u3060\u3055\u3044\u3002",
      simpleNoTargetTitle: "\u30BF\u30FC\u30B2\u30C3\u30C8\u306E\u306A\u3044\u6E2C\u5B9A\u30E2\u30FC\u30C9\u3067\u3059",
      simpleNoTargetDetail: "\u97F3\u91CF\u72B6\u614B\u306E\u6848\u5185\u304C\u5FC5\u8981\u306A\u5834\u5408\u306F\u3001LUFS\u30BF\u30FC\u30B2\u30C3\u30C8\u306E\u3042\u308B\u30D7\u30EA\u30BB\u30C3\u30C8\u3092\u9078\u629E\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
      simpleLoudTitle: "\u97F3\u304C\u5927\u304D\u3044\u3067\u3059",
      simpleLoudDetail: "\u30BF\u30FC\u30B2\u30C3\u30C8\u3092\u4E0A\u56DE\u3063\u3066\u3044\u307E\u3059\u3002\u914D\u4FE1\u97F3\u91CF\u3092\u5C11\u3057\u4E0B\u3052\u3066\u304F\u3060\u3055\u3044\u3002",
      simpleGoodTitle: "\u9069\u5207\u306A\u97F3\u91CF\u3067\u3059",
      simpleGoodDetail: "\u9078\u629E\u3057\u305FLUFS\u30BF\u30FC\u30B2\u30C3\u30C8\u306B\u9069\u3057\u305F\u97F3\u91CF\u3067\u3059\u3002",
      simpleQuietTitle: "\u97F3\u304C\u5C0F\u3055\u3044\u3067\u3059",
      simpleQuietDetail: "\u8B1B\u6F14\u3001\u6F14\u8AAC\u3001\u8AAC\u6559\u306A\u3069\u97F3\u58F0\u4E2D\u5FC3\u306E\u52D5\u753B\u3067\u3042\u308C\u3070\u9069\u5207\u306A\u5834\u5408\u304C\u3042\u308A\u307E\u3059\u3002",
      simpleTooQuietTitle: "\u97F3\u304C\u5C0F\u3055\u3059\u304E\u307E\u3059",
      simpleTooQuietDetail: "\u8B1B\u6F14\u3001\u6F14\u8AAC\u3001\u8AAC\u6559\u3067\u3042\u3063\u3066\u3082\u5C0F\u3055\u3059\u304E\u307E\u3059\u3002\u914D\u4FE1\u97F3\u91CF\u3092\u4E0A\u3052\u3066\u304F\u3060\u3055\u3044\u3002",
      zoneTooQuiet: "\u5C0F\u3055\u3059\u304E\u308B",
      zoneQuiet: "\u5C0F\u3055\u3044",
      zoneGood: "\u9069\u5207",
      zoneLoud: "\u5927\u304D\u3044",
      targetDifference: "\u30BF\u30FC\u30B2\u30C3\u30C8\u5DEE",
      assessmentValue: "\u73FE\u5728\u306E\u5224\u5B9A\u5024",
      capturing: "PCM\u6E2C\u5B9A\u4E2D",
      standby: "\u5F85\u6A5F",
      stopped: "\u6E2C\u5B9A\u3092\u7D42\u4E86\u3057\u307E\u3057\u305F\u3002",
      split: "\u52D5\u753B\u306E\u5909\u66F4\u3092\u691C\u51FA\u3057\u3001\u65B0\u3057\u3044\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u958B\u59CB\u3057\u307E\u3057\u305F\u3002",
      measurementReset: "\u65B0\u3057\u3044\u6E2C\u5B9A\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u958B\u59CB\u3057\u307E\u3057\u305F\u3002",
      storage70: "\u30ED\u30FC\u30AB\u30EB\u30B9\u30C8\u30EC\u30FC\u30B8\u306E\u4F7F\u7528\u91CF\u304C70%\u3092\u8D85\u3048\u307E\u3057\u305F\u3002",
      storage95: "\u5BB9\u91CF\u4E0D\u8DB3\u306E\u305F\u3081\u6570\u5024\u8A18\u9332\u3092\u505C\u6B62\u3057\u307E\u3057\u305F\u3002",
      sourceTitle: "\u89E3\u6790\u3059\u308BYouTube\u30BD\u30FC\u30B9",
      sourceDescription: "\u5B9F\u969B\u306EYouTube\u30BF\u30D6\u3092\u958B\u304D\u3001\u52D5\u753B\u4E0A\u306B\u6E2C\u5B9A\u30B3\u30F3\u30BD\u30FC\u30EB\u3092\u8868\u793A\u3057\u307E\u3059\u3002",
      openUrl: "URL\u3092\u958B\u304F",
      usePlaying: "\u518D\u751F\u4E2D\u306E\u30BF\u30D6\u3092\u4F7F\u7528",
      recent: "\u6700\u8FD1\u306E\u30BB\u30C3\u30B7\u30E7\u30F3",
      empty: "\u4FDD\u5B58\u3055\u308C\u305F\u6E2C\u5B9A\u30BB\u30C3\u30B7\u30E7\u30F3\u306F\u3042\u308A\u307E\u305B\u3093\u3002",
      remove: "\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u524A\u9664",
      compare: "\u30BB\u30C3\u30B7\u30E7\u30F3\u6BD4\u8F03",
      selectFour: "\u6700\u59274\u30BB\u30C3\u30B7\u30E7\u30F3\u307E\u3067\u9078\u629E\u3067\u304D\u307E\u3059\u3002",
      noSelection: "\u6BD4\u8F03\u3059\u308B\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u9078\u629E\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
      integrated: "\u7D71\u5408",
      shortTerm: "\u30B7\u30E7\u30FC\u30C8\u30BF\u30FC\u30E0",
      duration: "\u9577\u3055",
      profile: "\u30D7\u30ED\u30D5\u30A1\u30A4\u30EB",
      storageIncomplete: "\u4FDD\u5B58\u672A\u5B8C\u4E86",
      comparisonChartLabel: "\u30BB\u30C3\u30B7\u30E7\u30F3\u30E9\u30A6\u30C9\u30CD\u30B9\u6BD4\u8F03",
      normalizedElapsedTime: "\u6B63\u898F\u5316\u7D4C\u904E\u6642\u9593",
      localPcm: "\u30ED\u30FC\u30AB\u30EBPCM",
      openingYouTube: "YouTube\u30BF\u30D6\u3092\u958B\u3044\u3066\u3044\u307E\u3059...",
      attachedToTab: "\u30BF\u30D6\u306B\u30B3\u30F3\u30BD\u30FC\u30EB\u3092\u63A5\u7D9A\u3057\u307E\u3057\u305F\u3002",
      playingAttached: "\u518D\u751F\u4E2D\u306E\u30BF\u30D6\u306B\u30B3\u30F3\u30BD\u30FC\u30EB\u3092\u958B\u304D\u307E\u3057\u305F\u3002",
      findingPlaying: "\u518D\u751F\u4E2D\u306EYouTube\u30BF\u30D6\u3092\u691C\u7D22\u4E2D...",
      noPlayable: "\u518D\u751F\u53EF\u80FD\u306A\u30BF\u30D6\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002",
      connectionFailed: "\u62E1\u5F35\u6A5F\u80FD\u306B\u63A5\u7D9A\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002",
      dialogueStarted: "\u30C0\u30A4\u30A2\u30ED\u30B0\u533A\u9593\u306E\u6E2C\u5B9A\u3092\u958B\u59CB\u3057\u307E\u3057\u305F\u3002",
      dialogueEnded: "\u30C0\u30A4\u30A2\u30ED\u30B0\u533A\u9593\u306E\u6E2C\u5B9A\u3092\u7D42\u4E86\u3057\u307E\u3057\u305F\u3002"
    }
  };
  function strings(language) {
    return STRINGS[language];
  }

  // src/v3/presets.ts
  var ITU = "https://www.itu.int/rec/R-REC-BS.1770-5-202311-I/en";
  var EBU = "https://tech.ebu.ch/files/live/sites/tech/files/shared/r/r128.pdf";
  var EBU_STREAMING = "https://tech.ebu.ch/docs/r/r128s2.pdf";
  var ATSC = "https://www.atsc.org/wp-content/uploads/2026/07/A85-2026-07-Annex-M.pdf";
  var ARIB = "https://www.arib.or.jp/english/std_tr/broadcasting/tr-b32.html";
  var PROFILES = [
    {
      id: "youtube-reference",
      name: "YouTube Platform Reference",
      shortName: "YouTube -14",
      category: "platform",
      document: "Observed platform reference",
      revision: "2026-08",
      sourceUrl: "https://support.google.com/youtube/",
      unit: "LUFS",
      targetLufs: -14,
      toleranceLu: 1,
      maxTruePeakDb: -1,
      vuReferenceDbfs: -18,
      scaleMin: -42,
      scaleMax: 0,
      method: "reference",
      advisory: true,
      note: "\uBE44\uACF5\uC2DD \uD50C\uB7AB\uD3FC \uCC38\uACE0\uAC12\uC785\uB2C8\uB2E4. YouTube\uAC00 \uACF5\uAC1C\uD55C \uB0A9\uD488 \uADDC\uACA9\uC774 \uC544\uB2D9\uB2C8\uB2E4.",
      verifiedAt: "2026-09-06"
    },
    {
      id: "itu-bs1770-5",
      name: "ITU-R BS.1770-5 Measurement",
      shortName: "ITU 1770",
      category: "measurement",
      document: "ITU-R BS.1770-5",
      revision: "2023-11",
      sourceUrl: ITU,
      unit: "LKFS",
      targetLufs: null,
      toleranceLu: 0.2,
      maxTruePeakDb: null,
      vuReferenceDbfs: -18,
      scaleMin: -48,
      scaleMax: 0,
      method: "bs1770-gated",
      note: "\uD0C0\uAC9F \uC5C6\uC774 \uCE21\uC815 \uC54C\uACE0\uB9AC\uC998\uB9CC \uC801\uC6A9\uD569\uB2C8\uB2E4.",
      verifiedAt: "2026-09-06"
    },
    {
      id: "ebu-r128",
      name: "EBU R128 Programme",
      shortName: "EBU -23",
      category: "standard",
      document: "EBU R128",
      revision: "v5 / 2023",
      sourceUrl: EBU,
      unit: "LUFS",
      targetLufs: -23,
      toleranceLu: 0.5,
      maxTruePeakDb: -1,
      vuReferenceDbfs: -18,
      scaleMin: -41,
      scaleMax: -5,
      method: "full-program",
      note: "\uB77C\uC774\uBE0C \uD504\uB85C\uADF8\uB7A8\uC740 \xB11 LU \uD5C8\uC6A9 \uBC94\uC704\uB97C \uC0AC\uC6A9\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
      verifiedAt: "2026-09-06"
    },
    {
      id: "ebu-r128-s2",
      name: "EBU R128 s2 Streaming",
      shortName: "EBU S2",
      category: "standard",
      document: "EBU R128 supplement 2",
      revision: "v3 / 2023",
      sourceUrl: EBU_STREAMING,
      unit: "LUFS",
      targetLufs: -23,
      targetRange: [-20, -16],
      toleranceLu: 0.5,
      maxTruePeakDb: -1,
      vuReferenceDbfs: -18,
      scaleMin: -41,
      scaleMax: -5,
      method: "full-program",
      note: "\uAE30\uBCF8\uC740 -23 LUFS\uC774\uBA70 -20~-16 LUFS\uB294 \uC81C\uC5B4\uB41C \uC801\uC751\uD615 \uBC30\uD3EC \uBC94\uC704\uC785\uB2C8\uB2E4.",
      verifiedAt: "2026-09-06"
    },
    {
      id: "atsc-a85-short",
      name: "ATSC A/85 Short Form",
      shortName: "A/85 Short",
      category: "standard",
      document: "ATSC A/85",
      revision: "2026-07",
      sourceUrl: ATSC,
      unit: "LKFS",
      targetLufs: -24,
      toleranceLu: 2,
      maxTruePeakDb: -2,
      vuReferenceDbfs: -20,
      scaleMin: -42,
      scaleMax: -6,
      method: "full-program",
      note: "\uB2E8\uD3B8 \uCF58\uD150\uCE20\uC758 full-program \uCE21\uC815\uC785\uB2C8\uB2E4.",
      verifiedAt: "2026-09-06"
    },
    {
      id: "atsc-a85-long",
      name: "ATSC A/85 Long Form Dialogue",
      shortName: "A/85 DLG",
      category: "standard",
      document: "ATSC A/85",
      revision: "2026-07",
      sourceUrl: ATSC,
      unit: "LKFS",
      targetLufs: -24,
      toleranceLu: 2,
      maxTruePeakDb: -2,
      vuReferenceDbfs: -20,
      scaleMin: -42,
      scaleMax: -6,
      method: "dialogue-anchor",
      note: "\uC0AC\uC6A9\uC790\uAC00 Dialogue \uAD6C\uAC04\uC744 \uC9C0\uC815\uD574\uC57C \uD310\uC815\uC774 \uC644\uB8CC\uB429\uB2C8\uB2E4.",
      verifiedAt: "2026-09-06"
    },
    {
      id: "atsc-a85-stream",
      name: "ATSC A/85 Streaming",
      shortName: "A/85 Stream",
      category: "standard",
      document: "ATSC A/85 Annex M",
      revision: "2026-07",
      sourceUrl: ATSC,
      unit: "LKFS",
      targetLufs: -24,
      targetRange: [-27, -23],
      toleranceLu: 2,
      maxTruePeakDb: -2,
      vuReferenceDbfs: -20,
      scaleMin: -45,
      scaleMax: -6,
      method: "full-program",
      note: "\uC11C\uBE44\uC2A4\uAC00 -27~-23 LKFS \uBC94\uC704\uC5D0\uC11C \uD558\uB098\uC758 \uD0C0\uAC9F\uC744 \uC815\uD569\uB2C8\uB2E4.",
      verifiedAt: "2026-09-06"
    },
    {
      id: "arib-tr-b32",
      name: "ARIB TR-B32",
      shortName: "ARIB -24",
      category: "standard",
      document: "ARIB TR-B32",
      revision: "1.6 / 2025",
      sourceUrl: ARIB,
      unit: "LKFS",
      targetLufs: -24,
      toleranceLu: 1,
      maxTruePeakDb: -1,
      vuReferenceDbfs: -20,
      scaleMin: -42,
      scaleMax: -6,
      method: "full-program",
      note: "\uC77C\uBCF8 \uB514\uC9C0\uD138 \uD154\uB808\uBE44\uC804 \uD504\uB85C\uADF8\uB7A8 \uC6B4\uC6A9 \uD504\uB85C\uD544\uC785\uB2C8\uB2E4.",
      verifiedAt: "2026-09-06"
    },
    {
      id: "smpte-calibration",
      name: "SMPTE Calibration Workflow",
      shortName: "SMPTE CAL",
      category: "calibration",
      document: "SMPTE calibration workflow",
      revision: "reference",
      sourceUrl: "https://www.smpte.org/standards/document-index",
      unit: "LKFS",
      targetLufs: null,
      toleranceLu: 0,
      maxTruePeakDb: null,
      vuReferenceDbfs: -20,
      scaleMin: -48,
      scaleMax: 0,
      method: "reference",
      advisory: true,
      note: "\uC77C\uBC18 SMPTE \uB2E8\uC77C \uB77C\uC6B0\uB4DC\uB2C8\uC2A4 \uD0C0\uAC9F\uC774 \uC544\uB2C8\uB77C -20 dBFS \uC815\uB82C\xB7\uCC44\uB110 \uD655\uC778\uC6A9\uC785\uB2C8\uB2E4.",
      verifiedAt: "2026-09-06"
    }
  ];
  function getProfile(id) {
    return PROFILES.find((profile) => profile.id === id) ?? PROFILES[0];
  }

  // src/v3/themes.ts
  var THEMES = [
    {
      id: "signal-graphite",
      name: "Signal Graphite",
      colors: {
        background: "#090b0d",
        surface: "#101316",
        surfaceRaised: "#181c20",
        border: "#343a40",
        grid: "#2a3035",
        text: "#f2f5f6",
        textMuted: "#919ba1",
        momentary: "#aeb8bd",
        shortTerm: "#42d7e8",
        integrated: "#ffc857",
        program: "#61e3b4",
        dialogue: "#b79cff",
        target: "#ffd36a",
        warning: "#ffb454",
        error: "#ff5967",
        stereo: "#74d6ff"
      }
    },
    {
      id: "chromatic-noir",
      name: "Chromatic Noir",
      colors: {
        background: "#07070a",
        surface: "#0e0e13",
        surfaceRaised: "#17171e",
        border: "#383541",
        grid: "#302d3a",
        text: "#f7f4fa",
        textMuted: "#a19aa9",
        momentary: "#9f93c8",
        shortTerm: "#2ee6ed",
        integrated: "#ff62bd",
        program: "#a4ed58",
        dialogue: "#ff9d4d",
        target: "#ffcf4a",
        warning: "#ffad42",
        error: "#ff4f68",
        stereo: "#c088ff"
      }
    },
    {
      id: "studio-classic",
      name: "Studio Classic",
      colors: {
        background: "#090a09",
        surface: "#111310",
        surfaceRaised: "#1a1d18",
        border: "#3b4038",
        grid: "#30352d",
        text: "#f3f4ed",
        textMuted: "#9da397",
        momentary: "#d8d9cf",
        shortTerm: "#66db71",
        integrated: "#f5dd4c",
        program: "#5bd5dc",
        dialogue: "#f2a04d",
        target: "#f7e65f",
        warning: "#ffb342",
        error: "#ff504d",
        stereo: "#8ee79a"
      }
    },
    {
      id: "arctic-signal",
      name: "Arctic Signal",
      colors: {
        background: "#080b0e",
        surface: "#10161a",
        surfaceRaised: "#182126",
        border: "#34444c",
        grid: "#29383f",
        text: "#f4fbff",
        textMuted: "#91a6b1",
        momentary: "#d0e2e9",
        shortTerm: "#56dff4",
        integrated: "#ffcf5a",
        program: "#69e5bf",
        dialogue: "#e48cff",
        target: "#fff07b",
        warning: "#ffad57",
        error: "#ff6070",
        stereo: "#79bfff"
      }
    },
    {
      id: "coral-circuit",
      name: "Coral Circuit",
      colors: {
        background: "#0d090b",
        surface: "#171012",
        surfaceRaised: "#21171a",
        border: "#4a363b",
        grid: "#392b2f",
        text: "#fff7f5",
        textMuted: "#b59b9d",
        momentary: "#d8c7c5",
        shortTerm: "#43d9d2",
        integrated: "#ff8d78",
        program: "#8ee36f",
        dialogue: "#c99bff",
        target: "#ffd166",
        warning: "#ffb24d",
        error: "#ff4f64",
        stereo: "#73c8ff"
      }
    },
    {
      id: "high-contrast",
      name: "High Contrast",
      colors: {
        background: "#000000",
        surface: "#0a0a0a",
        surfaceRaised: "#151515",
        border: "#737373",
        grid: "#404040",
        text: "#ffffff",
        textMuted: "#d0d0d0",
        momentary: "#ffffff",
        shortTerm: "#00e5ff",
        integrated: "#ffdf00",
        program: "#55ff9a",
        dialogue: "#dd8cff",
        target: "#fff27a",
        warning: "#ff9f1c",
        error: "#ff3b4f",
        stereo: "#66bfff"
      }
    }
  ];
  var DEFAULT_THEME_ID = "signal-graphite";
  var LEGACY_THEME_IDS = {
    "broadcast-graphite": "signal-graphite",
    "hardware-meter": "studio-classic"
  };
  function getTheme(id) {
    const normalized = id ? LEGACY_THEME_IDS[id] ?? id : DEFAULT_THEME_ID;
    return THEMES.find((theme) => theme.id === normalized) ?? THEMES[0];
  }
  function themeVariables(theme) {
    return Object.fromEntries(Object.entries(theme.colors).map(([key, value]) => [
      `--${key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`,
      value
    ]));
  }

  // src/v3/branding.ts
  var PRODUCT_NAME = "Loudness Console for YouTube";
  var PRODUCT_VERSION_LABEL = "V1.0.1 beta";
  var COPYRIGHT_NOTICE = "\xA9 2026 Lee Soda";
  var REPOSITORY_URL = "https://github.com/lee-soda/loudness-console-for-youtube";
  var INDEPENDENCE_NOTICE = "Independent project. Not affiliated with or endorsed by YouTube or Google.";

  // src/v3/reports.ts
  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  }
  function fixed(value, digits = 1) {
    return Number.isFinite(value) ? Number(value).toFixed(digits) : "";
  }
  function sessionCsv(frames) {
    const header = ["schema_version", "capture_epoch", "sequence", "sample_rate", "timestamp", "elapsed_s", "momentary_lufs", "short_term_lufs", "integrated_lufs", "program_integrated_lufs", "dialogue_integrated_lkfs", "lra_lu", "true_peak_dbtp", "max_true_peak_dbtp", "rms_dbfs", "vu", "plr_db", "psr_db", "correlation", "width", "balance_db", "compliance_state"];
    const rows = frames.map((frame) => [
      2,
      frame.captureEpoch,
      frame.sequence,
      frame.sampleRate,
      frame.wallClock,
      frame.elapsed.toFixed(3),
      fixed(frame.loudness.momentary, 2),
      fixed(frame.loudness.shortTerm, 2),
      fixed(frame.loudness.integrated, 2),
      fixed(frame.loudness.programIntegrated, 2),
      fixed(frame.loudness.dialogueIntegrated, 2),
      fixed(frame.loudness.range, 2),
      fixed(frame.peaks.truePeakDb, 2),
      fixed(frame.peaks.maxTruePeakDb, 2),
      fixed(frame.dynamics.rmsDb, 2),
      fixed(frame.dynamics.vu, 2),
      fixed(frame.dynamics.plr, 2),
      fixed(frame.dynamics.psr, 2),
      fixed(frame.stereo.correlation, 3),
      fixed(frame.stereo.width, 3),
      fixed(frame.stereo.balanceDb, 2),
      frame.config.complianceState
    ].map((value) => `"${String(value).replaceAll('"', '""')}"`).join(","));
    return [header.join(","), ...rows].join("\n");
  }
  function chartSvg(frames, target, theme) {
    const values = frames.filter((frame) => frame.loudness.shortTerm !== null);
    if (values.length < 2) return "<p>No continuous data recorded.</p>";
    const width = 1e3;
    const height = 270;
    const min = -48;
    const max = 0;
    const points = (key) => values.map((frame, index) => {
      const metric = frame.loudness[key] ?? min;
      const x2 = index / (values.length - 1) * width;
      const y3 = height - (metric - min) / (max - min) * height;
      return `${x2.toFixed(1)},${Math.max(0, Math.min(height, y3)).toFixed(1)}`;
    }).join(" ");
    const targetY = target === null ? null : height - (target - min) / (max - min) * height;
    const c3 = theme.colors;
    return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Continuous loudness chart"><rect width="100%" height="100%" fill="${c3.background}"/>
    ${[-42, -36, -30, -24, -18, -12, -6].map((db) => `<line x1="0" y1="${height - (db - min) / (max - min) * height}" x2="${width}" y2="${height - (db - min) / (max - min) * height}" stroke="${c3.grid}"/><text x="8" y="${height - (db - min) / (max - min) * height - 4}" fill="${c3.textMuted}" font-size="11">${db}</text>`).join("")}
    ${targetY === null ? "" : `<line x1="0" y1="${targetY}" x2="${width}" y2="${targetY}" stroke="${c3.target}" stroke-dasharray="8 6"/>`}
    <polyline points="${points("momentary")}" fill="none" stroke="${c3.momentary}" stroke-width="1" stroke-dasharray="2 3"/><polyline points="${points("shortTerm")}" fill="none" stroke="${c3.shortTerm}" stroke-width="2"/><polyline points="${points("integrated")}" fill="none" stroke="${c3.integrated}" stroke-width="2.5"/></svg>`;
  }
  function radarSvg(frames, session, theme) {
    const values = frames.filter((frame) => frame.loudness.shortTerm !== null);
    const size = 420;
    const center = size / 2;
    const radius = 165;
    const inner = 48;
    const duration = Math.max(60, session.radarSeconds || 300);
    const latest = values.at(-1)?.elapsed ?? 0;
    const recent = values.filter((frame) => frame.elapsed >= latest - duration);
    const scale = (metric) => inner + Math.max(0, Math.min(1, (metric - session.profile.scaleMin) / (session.profile.scaleMax - session.profile.scaleMin))) * (radius - inner);
    const points = recent.map((frame) => {
      const angle = -Math.PI / 2 + frame.elapsed % duration / duration * Math.PI * 2;
      const r3 = scale(frame.loudness.shortTerm);
      return `${(center + Math.cos(angle) * r3).toFixed(1)},${(center + Math.sin(angle) * r3).toFixed(1)}`;
    }).join(" ");
    const c3 = theme.colors;
    return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Loudness radar"><rect width="100%" height="100%" fill="${c3.background}"/>${[0.25, 0.5, 0.75, 1].map((ratio) => `<circle cx="${center}" cy="${center}" r="${inner + (radius - inner) * ratio}" fill="none" stroke="${c3.grid}"/>`).join("")}<polygon points="${center},${center} ${points}" fill="${c3.shortTerm}44" stroke="${c3.shortTerm}" stroke-width="2"/><line x1="${center}" y1="${center - radius - 10}" x2="${center}" y2="${center - radius + 8}" stroke="${c3.target}" stroke-width="3"/><text x="${center}" y="${center - 8}" fill="${c3.textMuted}" font-size="12" text-anchor="middle">INTEGRATED</text><text x="${center}" y="${center + 24}" fill="${c3.integrated}" font-size="32" font-weight="700" text-anchor="middle">${fixed(session.summary?.loudness.integrated) || "--.-"}</text></svg>`;
  }
  var REPORT_TEXT = {
    ko: { report: "\uB77C\uC6B0\uB4DC\uB2C8\uC2A4 \uB9AC\uD3EC\uD2B8", integrated: "\uD1B5\uD569", program: "\uD504\uB85C\uADF8\uB7A8", short: "\uB2E8\uAE30", lra: "\uB77C\uC6B0\uB4DC\uB2C8\uC2A4 \uBC94\uC704", peak: "\uCD5C\uB300 \uD2B8\uB8E8 \uD53C\uD06C", events: "QC \uC774\uBCA4\uD2B8", noEvents: "QC \uC774\uBCA4\uD2B8 \uC5C6\uC74C", local: "\uC624\uB514\uC624\uB294 \uB85C\uCEEC\uC5D0\uC11C \uCC98\uB9AC\uB418\uC5C8\uC73C\uBA70 \uC774 \uB9AC\uD3EC\uD2B8\uC5D0 \uD3EC\uD568\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4.", independent: "YouTube \uB610\uB294 Google\uACFC \uC81C\uD734\uD558\uAC70\uB098 \uBCF4\uC99D\uBC1B\uC740 \uC81C\uD488\uC774 \uC544\uB2CC \uB3C5\uB9BD \uD504\uB85C\uC81D\uD2B8\uC785\uB2C8\uB2E4." },
    en: { report: "Loudness report", integrated: "Integrated", program: "Program", short: "Short-term", lra: "Loudness range", peak: "True Peak Max", events: "QC events", noEvents: "No QC events", local: "Audio was processed locally and was not included in this report.", independent: INDEPENDENCE_NOTICE },
    ja: { report: "\u30E9\u30A6\u30C9\u30CD\u30B9\u30EC\u30DD\u30FC\u30C8", integrated: "\u7D71\u5408", program: "\u30D7\u30ED\u30B0\u30E9\u30E0", short: "\u30B7\u30E7\u30FC\u30C8\u30BF\u30FC\u30E0", lra: "\u30E9\u30A6\u30C9\u30CD\u30B9\u30EC\u30F3\u30B8", peak: "\u6700\u5927\u30C8\u30A5\u30EB\u30FC\u30D4\u30FC\u30AF", events: "QC\u30A4\u30D9\u30F3\u30C8", noEvents: "QC\u30A4\u30D9\u30F3\u30C8\u306A\u3057", local: "\u97F3\u58F0\u306F\u30ED\u30FC\u30AB\u30EB\u3067\u51E6\u7406\u3055\u308C\u3001\u3053\u306E\u30EC\u30DD\u30FC\u30C8\u306B\u306F\u542B\u307E\u308C\u3066\u3044\u307E\u305B\u3093\u3002", independent: "YouTube \u307E\u305F\u306F Google \u3068\u63D0\u643A\u30FB\u627F\u8A8D\u3055\u308C\u305F\u88FD\u54C1\u3067\u306F\u306A\u3044\u72EC\u7ACB\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u3067\u3059\u3002" }
  };
  function sessionHtml(session, frames, events, selectedTheme, selectedLanguage, fontDataUrl) {
    const theme = selectedTheme ?? getTheme(session.themeId);
    const language = selectedLanguage ?? session.language ?? "ko";
    const text = REPORT_TEXT[language];
    const c3 = theme.colors;
    const summary = session.summary ?? frames.at(-1) ?? null;
    const profile = session.profile;
    const metric = (label, value, unit) => `<div class="metric"><span>${escapeHtml(label)}</span><strong>${escapeHtml(value || "--.-")}</strong><small>${escapeHtml(unit)}</small></div>`;
    const fontFace = fontDataUrl ? `@font-face{font-family:"Pretendard Variable";src:url("${escapeHtml(fontDataUrl)}") format("woff2");font-style:normal;font-weight:45 920;font-display:swap}` : "";
    return `<!doctype html><html lang="${language}"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; font-src data:; img-src data:; base-uri 'none'; form-action 'none'"><meta name="viewport" content="width=device-width"><meta name="youtube-loudness-schema" content="2"><title>${escapeHtml(text.report)} - ${escapeHtml(session.title)}</title><style>
    ${fontFace}:root{color-scheme:dark;font-family:"Pretendard Variable",Pretendard,sans-serif;background:${c3.background};color:${c3.text}}body{margin:0;padding:32px;background:${c3.background}}main{max-width:1120px;margin:auto}header{border-bottom:1px solid ${c3.border};padding-bottom:20px}h1{font-size:24px;margin:0 0 8px}p,small,span{color:${c3.textMuted}}a{color:${c3.text};text-decoration:none}a:hover,a:focus{text-decoration:underline;color:${c3.shortTerm}}.grid{display:grid;grid-template-columns:repeat(6,1fr);gap:1px;background:${c3.border};margin:28px 0}.metric{background:${c3.surface};padding:16px}.metric span,.metric small{display:block;font-size:11px;text-transform:uppercase}.metric strong{display:block;color:${c3.integrated};font-size:30px;margin:8px 0}.charts{display:grid;grid-template-columns:minmax(0,2fr) minmax(280px,1fr);gap:16px}.charts svg{width:100%;height:100%;border:1px solid ${c3.border}}table{width:100%;border-collapse:collapse;margin-top:28px}th,td{text-align:left;border-bottom:1px solid ${c3.grid};padding:10px;font-size:12px}th{color:${c3.textMuted}}.adjusted{color:${c3.warning};font-weight:700}footer{display:flex;justify-content:space-between;gap:16px;margin-top:28px;padding-top:14px;border-top:1px solid ${c3.border};font-size:11px}@media(max-width:800px){.grid{grid-template-columns:repeat(2,1fr)}.charts{grid-template-columns:1fr}footer{display:block}}
  </style></head><body><main><header><h1>${escapeHtml(session.title)}</h1><p>${escapeHtml(PRODUCT_NAME)} \xB7 ${escapeHtml(PRODUCT_VERSION_LABEL)} \xB7 ${escapeHtml(profile.name)} \xB7 ${new Date(session.startedAt).toLocaleString(language)} \xB7 decoded YouTube tab PCM \xB7 schema v2</p>${session.inputGainDb !== 0 ? `<p class="adjusted">ADJUSTED \xB7 Analysis Trim ${session.inputGainDb > 0 ? "+" : ""}${session.inputGainDb.toFixed(1)} dB</p>` : ""}</header><section class="grid">
    ${metric(text.integrated, fixed(summary?.loudness.integrated), profile.unit)}${metric(text.program, fixed(summary?.loudness.programIntegrated), profile.unit)}${metric(text.short, fixed(summary?.loudness.shortTerm), "LUFS")}${metric(text.lra, fixed(summary?.loudness.range), "LU")}${metric(text.peak, fixed(summary?.peaks.maxTruePeakDb), "dBTP")}${metric("PLR", fixed(summary?.dynamics.plr), "dB")}
  </section><section class="charts">${chartSvg(frames, profile.targetLufs, theme)}${radarSvg(frames, session, theme)}</section><table><thead><tr><th>Time</th><th>Type</th><th>Severity</th><th>${escapeHtml(text.events)}</th><th>Value</th></tr></thead><tbody>${events.map((event) => `<tr><td>${event.elapsed.toFixed(1)}s</td><td>${escapeHtml(event.type)}</td><td>${escapeHtml(event.severity)}</td><td>${escapeHtml(event.label)}</td><td>${fixed(event.value, 2)}</td></tr>`).join("") || `<tr><td colspan="5">${escapeHtml(text.noEvents)}</td></tr>`}</tbody></table><p><small>${escapeHtml(text.local)}</small></p><footer><a href="${escapeHtml(REPOSITORY_URL)}" target="_blank" rel="noopener noreferrer">${escapeHtml(COPYRIGHT_NOTICE)}</a><span>${escapeHtml(text.independent)}</span></footer></main></body></html>`;
  }
  function downloadText(filename, type, content) {
    const url = URL.createObjectURL(new Blob([content], { type }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1e3);
  }

  // src/v3/simple-mode.ts
  function classifySimpleLoudness(frame, targetLufs) {
    if (targetLufs === null) return { level: "no-target", referenceLufs: null, deltaLu: null };
    const shortTerm = frame?.loudness.shortTerm;
    if (!frame || frame.elapsed < 3 || typeof shortTerm !== "number" || !Number.isFinite(shortTerm)) return { level: "waiting", referenceLufs: null, deltaLu: null };
    const integrated = frame.loudness.integrated;
    const reference = frame.elapsed >= 10 && typeof integrated === "number" && Number.isFinite(integrated) ? integrated : shortTerm;
    const delta = reference - targetLufs;
    if (shortTerm > targetLufs + 5 || delta > 2) return { level: "loud", referenceLufs: reference, deltaLu: delta };
    if (delta >= -3) return { level: "appropriate", referenceLufs: reference, deltaLu: delta };
    if (delta >= -10) return { level: "quiet", referenceLufs: reference, deltaLu: delta };
    return { level: "too-quiet", referenceLufs: reference, deltaLu: delta };
  }

  // src/v3/youtube.ts
  function parseYouTubeVideoId(value) {
    if (!value) return null;
    const raw = value.trim();
    if (/^[A-Za-z0-9_-]{11}$/.test(raw)) return raw;
    try {
      const url = new URL(raw.startsWith("http") ? raw : `https://${raw}`);
      const host2 = url.hostname.replace(/^www\./, "").replace(/^m\./, "");
      let candidate = null;
      if (host2 === "youtu.be") candidate = url.pathname.split("/").filter(Boolean)[0] ?? null;
      if (host2 === "youtube.com" || host2 === "youtube-nocookie.com") {
        candidate = url.searchParams.get("v");
        if (!candidate) {
          const parts = url.pathname.split("/").filter(Boolean);
          if (["embed", "shorts", "live"].includes(parts[0])) candidate = parts[1] ?? null;
        }
      }
      return candidate && /^[A-Za-z0-9_-]{11}$/.test(candidate) ? candidate : null;
    } catch {
      return null;
    }
  }

  // src/v3/limits.ts
  var MAX_SESSION_SECONDS = 8 * 60 * 60;
  var MAX_SESSION_FRAMES = MAX_SESSION_SECONDS;
  var MAX_STORED_SESSIONS = 200;
  var MAX_RENDER_ARCHIVE_FRAMES = MAX_SESSION_FRAMES;
  var MAX_SESSION_LIST_LIMIT = MAX_STORED_SESSIONS + 1;

  // src/v3/content/canvas.ts
  function context(canvas) {
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return null;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const pixelWidth = Math.round(rect.width * dpr);
    const pixelHeight = Math.round(rect.height * dpr);
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, width: rect.width, height: rect.height };
  }
  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }
  var spectrogramRasterCache = /* @__PURE__ */ new WeakMap();
  var spectrogramColorCache = /* @__PURE__ */ new Map();
  function yFor(value, min, max, top, bottom) {
    return bottom - (value - min) / (max - min) * (bottom - top);
  }
  function formatSeconds(value) {
    if (value >= 3600) return `${(value / 3600).toFixed(value >= 36e3 ? 0 : 1)}h`;
    if (value >= 60) return `${Math.round(value / 60)}m`;
    return `${Math.round(value)}s`;
  }
  function continuousBounds(frames, viewport) {
    const latest = frames.at(-1)?.elapsed ?? 0;
    const earliest = frames[0]?.elapsed ?? 0;
    const available = Math.max(2, latest - earliest);
    const span = viewport.timeSpan === Infinity ? available : clamp(viewport.timeSpan, 2, available);
    const requestedEnd = viewport.follow || viewport.timeEnd === null ? latest : viewport.timeEnd;
    const end = clamp(requestedEnd, earliest + Math.min(span, available), Math.max(latest, earliest + span));
    return { start: Math.max(earliest, end - span), end, latest, earliest };
  }
  function drawContinuous(canvas, frames, events, profile, viewport, theme) {
    const value = context(canvas);
    if (!value) return;
    const { ctx, width, height } = value;
    const left = 42;
    const right = width - 10;
    const top = 10;
    const bottom = height - 25;
    const min = viewport.minLu;
    const max = viewport.maxLu;
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = theme.colors.background;
    ctx.fillRect(0, 0, width, height);
    if (profile.targetLufs !== null) {
      const bandTop = yFor(profile.targetLufs + profile.toleranceLu, min, max, top, bottom);
      const bandBottom = yFor(profile.targetLufs - profile.toleranceLu, min, max, top, bottom);
      ctx.fillStyle = `${theme.colors.target}18`;
      ctx.fillRect(left, bandTop, right - left, bandBottom - bandTop);
    }
    ctx.font = '10px "Pretendard Variable", sans-serif';
    ctx.textBaseline = "middle";
    const luStep = max - min <= 12 ? 2 : max - min <= 30 ? 3 : 6;
    ctx.textAlign = "right";
    for (let lu = Math.ceil(min / luStep) * luStep; lu <= max; lu += luStep) {
      const y3 = yFor(lu, min, max, top, bottom);
      ctx.strokeStyle = theme.colors.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(left, y3);
      ctx.lineTo(right, y3);
      ctx.stroke();
      ctx.fillStyle = theme.colors.textMuted;
      ctx.fillText(String(lu), left - 7, y3);
    }
    const bounds = continuousBounds(frames, viewport);
    const span = Math.max(1e-3, bounds.end - bounds.start);
    const xFor = (elapsed) => left + (elapsed - bounds.start) / span * (right - left);
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    for (let tick = 0; tick <= 5; tick += 1) {
      const elapsed = bounds.start + span * tick / 5;
      const x2 = xFor(elapsed);
      ctx.strokeStyle = theme.colors.grid;
      ctx.beginPath();
      ctx.moveTo(x2, top);
      ctx.lineTo(x2, bottom);
      ctx.stroke();
      ctx.fillStyle = theme.colors.textMuted;
      ctx.fillText(formatSeconds(elapsed), x2, bottom + 6);
    }
    const visible = frames.filter((frame) => frame.elapsed >= bounds.start && frame.elapsed <= bounds.end);
    const drawSeries = (read, color, lineWidth, dash = []) => {
      const buckets = /* @__PURE__ */ new Map();
      for (const frame of visible) {
        const metric = read(frame);
        if (metric === null || !Number.isFinite(metric)) continue;
        const pixel = Math.round(xFor(frame.elapsed));
        const current = buckets.get(pixel);
        if (current) {
          current.min = Math.min(current.min, metric);
          current.max = Math.max(current.max, metric);
          current.last = metric;
        } else buckets.set(pixel, { min: metric, max: metric, last: metric });
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = lineWidth;
      ctx.setLineDash(dash);
      ctx.beginPath();
      let started = false;
      for (const [pixel, bucket] of buckets) {
        const y3 = clamp(yFor(bucket.last, min, max, top, bottom), top, bottom);
        if (!started) {
          ctx.moveTo(pixel, y3);
          started = true;
        } else ctx.lineTo(pixel, y3);
        if (bucket.max - bucket.min > 0.15) {
          ctx.moveTo(pixel, clamp(yFor(bucket.max, min, max, top, bottom), top, bottom));
          ctx.lineTo(pixel, clamp(yFor(bucket.min, min, max, top, bottom), top, bottom));
          ctx.moveTo(pixel, y3);
        }
      }
      if (started) ctx.stroke();
      ctx.setLineDash([]);
    };
    drawSeries((frame) => frame.loudness.momentary, theme.colors.momentary, 1, [2, 3]);
    drawSeries((frame) => frame.loudness.shortTerm, theme.colors.shortTerm, 1.8);
    drawSeries((frame) => frame.loudness.integrated, theme.colors.integrated, 2.2);
    if (profile.targetLufs !== null) {
      const y3 = yFor(profile.targetLufs, min, max, top, bottom);
      ctx.setLineDash([6, 5]);
      ctx.strokeStyle = theme.colors.target;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(left, y3);
      ctx.lineTo(right, y3);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    for (const event of events.filter((item) => item.elapsed >= bounds.start && item.elapsed <= bounds.end)) {
      const x2 = xFor(event.elapsed);
      ctx.fillStyle = event.severity === "error" ? theme.colors.error : event.severity === "warning" ? theme.colors.warning : theme.colors.shortTerm;
      ctx.beginPath();
      ctx.moveTo(x2, bottom + 2);
      ctx.lineTo(x2 - 3, bottom + 9);
      ctx.lineTo(x2 + 3, bottom + 9);
      ctx.closePath();
      ctx.fill();
    }
    if (!viewport.follow && bounds.latest > bounds.end + 0.1) {
      ctx.fillStyle = theme.colors.shortTerm;
      ctx.beginPath();
      ctx.moveTo(right, top + 6);
      ctx.lineTo(right - 9, top + 1);
      ctx.lineTo(right - 9, top + 11);
      ctx.closePath();
      ctx.fill();
    }
  }
  function drawRadar(canvas, frames, events, profile, seconds, theme) {
    const value = context(canvas);
    if (!value) return;
    const { ctx, width, height } = value;
    const cx = width / 2;
    const cy = height / 2 + 2;
    const radius = Math.max(35, Math.min(width, height) * 0.39);
    const inner = radius * 0.22;
    const latest = frames.at(-1)?.elapsed ?? 0;
    const start = Math.max(0, latest - seconds * 2);
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = theme.colors.background;
    ctx.fillRect(0, 0, width, height);
    ctx.strokeStyle = theme.colors.grid;
    ctx.lineWidth = 1;
    for (let ring = 1; ring <= 4; ring += 1) {
      ctx.beginPath();
      ctx.arc(cx, cy, inner + (radius - inner) * ring / 4, 0, Math.PI * 2);
      ctx.stroke();
    }
    const radial = (loudness) => inner + clamp((loudness - profile.scaleMin) / (profile.scaleMax - profile.scaleMin), 0, 1) * (radius - inner);
    if (profile.targetLufs !== null) {
      ctx.strokeStyle = `${theme.colors.target}66`;
      ctx.lineWidth = Math.max(3, radial(profile.targetLufs + profile.toleranceLu) - radial(profile.targetLufs - profile.toleranceLu));
      ctx.beginPath();
      ctx.arc(cx, cy, radial(profile.targetLufs), 0, Math.PI * 2);
      ctx.stroke();
    }
    const visible = frames.filter((frame) => frame.elapsed >= start && frame.loudness.shortTerm !== null);
    const drawRevolution = (age) => {
      const revolution = visible.filter((frame) => Math.floor((latest - frame.elapsed) / seconds) === age);
      if (revolution.length < 2) return;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      for (const frame of revolution) {
        const angle = -Math.PI / 2 + frame.elapsed % seconds / seconds * Math.PI * 2;
        const r3 = radial(frame.loudness.shortTerm);
        ctx.lineTo(cx + Math.cos(angle) * r3, cy + Math.sin(angle) * r3);
      }
      ctx.closePath();
      ctx.fillStyle = `${theme.colors.shortTerm}${age ? "20" : "50"}`;
      ctx.fill();
      ctx.strokeStyle = `${theme.colors.shortTerm}${age ? "55" : "dd"}`;
      ctx.lineWidth = age ? 1 : 1.5;
      ctx.stroke();
    };
    drawRevolution(1);
    drawRevolution(0);
    ctx.font = '9px "Pretendard Variable", sans-serif';
    ctx.fillStyle = theme.colors.textMuted;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (let tick = 0; tick < 12; tick += 1) {
      const angle = -Math.PI / 2 + tick / 12 * Math.PI * 2;
      const outer = radius + 7;
      const innerTick = radius + (tick % 3 === 0 ? 0 : 3);
      ctx.strokeStyle = theme.colors.textMuted;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(angle) * innerTick, cy + Math.sin(angle) * innerTick);
      ctx.lineTo(cx + Math.cos(angle) * outer, cy + Math.sin(angle) * outer);
      ctx.stroke();
      if (tick % 3 === 0) ctx.fillText(formatSeconds(seconds * tick / 12), cx + Math.cos(angle) * (radius + 20), cy + Math.sin(angle) * (radius + 20));
    }
    ctx.strokeStyle = theme.colors.target;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy - radius - 9);
    ctx.lineTo(cx, cy - radius + 6);
    ctx.stroke();
    const current = frames.at(-1);
    const momentary = current?.loudness.momentary;
    if (momentary !== null && momentary !== void 0) {
      const normalized = clamp((momentary - profile.scaleMin) / (profile.scaleMax - profile.scaleMin), 0, 1);
      ctx.strokeStyle = theme.colors.momentary;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(cx, cy, radius + 10, -Math.PI / 2, -Math.PI / 2 + normalized * Math.PI * 2);
      ctx.stroke();
    }
    for (const event of events.filter((event2) => event2.elapsed >= latest - seconds)) {
      const angle = -Math.PI / 2 + event.elapsed % seconds / seconds * Math.PI * 2;
      ctx.fillStyle = event.severity === "error" ? theme.colors.error : event.severity === "warning" ? theme.colors.warning : theme.colors.shortTerm;
      ctx.beginPath();
      ctx.arc(cx + Math.cos(angle) * (radius + 10), cy + Math.sin(angle) * (radius + 10), 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = theme.colors.textMuted;
    ctx.font = '9px "Pretendard Variable", sans-serif';
    ctx.fillText("INTEGRATED", cx, cy - 15);
    ctx.fillStyle = theme.colors.integrated;
    ctx.font = '700 26px "Pretendard Variable", sans-serif';
    ctx.fillText(Number.isFinite(current?.loudness.integrated) ? current.loudness.integrated.toFixed(1) : "--.-", cx, cy + 8);
    ctx.fillStyle = theme.colors.textMuted;
    ctx.font = '10px "Pretendard Variable", sans-serif';
    ctx.fillText(formatSeconds(latest), cx, cy + 29);
  }
  var OCTAVES = [20, 25, 31.5, 40, 50, 63, 80, 100, 125, 160, 200, 250, 315, 400, 500, 630, 800, 1e3, 1250, 1600, 2e3, 2500, 3150, 4e3, 5e3, 6300, 8e3, 1e4, 12500, 16e3, 2e4];
  function logBin(frequency, length) {
    return clamp(Math.round(Math.log(frequency / 20) / Math.log(1e3) * (length - 1)), 0, length - 1);
  }
  function drawRta(canvas, frame, theme) {
    const value = context(canvas);
    if (!value) return;
    const { ctx, width, height } = value;
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = theme.colors.background;
    ctx.fillRect(0, 0, width, height);
    if (!frame) return;
    const barWidth = width / OCTAVES.length;
    OCTAVES.forEach((frequency, index) => {
      const db = frame.frequencyDb[logBin(frequency, frame.frequencyDb.length)] ?? -120;
      const ratio = clamp((db + 84) / 84, 0, 1);
      const h3 = ratio * (height - 22);
      ctx.fillStyle = db > -12 ? theme.colors.error : db > -24 ? theme.colors.warning : theme.colors.shortTerm;
      ctx.fillRect(index * barWidth + 1, height - 19 - h3, Math.max(1, barWidth - 2), h3);
      if (index % 4 === 0) {
        ctx.fillStyle = theme.colors.textMuted;
        ctx.font = '9px "Pretendard Variable",sans-serif';
        ctx.fillText(frequency >= 1e3 ? `${frequency / 1e3}k` : String(frequency), index * barWidth, height - 5);
      }
    });
  }
  function drawScope(canvas, frame, theme) {
    const value = context(canvas);
    if (!value) return;
    const { ctx, width, height } = value;
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = theme.colors.background;
    ctx.fillRect(0, 0, width, height);
    ctx.strokeStyle = theme.colors.grid;
    ctx.beginPath();
    ctx.moveTo(0, height / 2);
    ctx.lineTo(width, height / 2);
    ctx.stroke();
    if (!frame?.waveform.length) return;
    ctx.strokeStyle = theme.colors.shortTerm;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    frame.waveform.forEach((sample, index) => {
      const x2 = index / (frame.waveform.length - 1) * width;
      const y3 = height / 2 - sample * height * 0.42;
      if (index === 0) ctx.moveTo(x2, y3);
      else ctx.lineTo(x2, y3);
    });
    ctx.stroke();
  }
  function spectrogramColors(theme, floor, ceiling) {
    const key = `${theme.id}:${floor}:${ceiling}`;
    const cached = spectrogramColorCache.get(key);
    if (cached) return cached;
    if (spectrogramColorCache.size > 32) spectrogramColorCache.clear();
    const result = new Uint8ClampedArray(256 * 4);
    const parse = (hex) => {
      const value = hex.replace("#", "");
      return [Number.parseInt(value.slice(0, 2), 16), Number.parseInt(value.slice(2, 4), 16), Number.parseInt(value.slice(4, 6), 16)];
    };
    const stops = [theme.colors.background, theme.colors.stereo, theme.colors.shortTerm, theme.colors.integrated, theme.colors.warning, theme.colors.text].map(parse);
    for (let index = 0; index < 256; index += 1) {
      const position = index / 255 * (stops.length - 1);
      const from = Math.min(stops.length - 2, Math.floor(position));
      const amount = position - from;
      const offset = index * 4;
      result[offset] = Math.round(stops[from][0] + (stops[from + 1][0] - stops[from][0]) * amount);
      result[offset + 1] = Math.round(stops[from][1] + (stops[from + 1][1] - stops[from][1]) * amount);
      result[offset + 2] = Math.round(stops[from][2] + (stops[from + 1][2] - stops[from][2]) * amount);
      result[offset + 3] = 255;
    }
    spectrogramColorCache.set(key, result);
    return result;
  }
  function drawSpectrogram(canvas, history, _seconds, theme, floor = -100, ceiling = -20) {
    const value = context(canvas);
    if (!value) return;
    const { ctx, width, height } = value;
    const bottom = height - 22;
    const left = 2;
    const right = width - 2;
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = theme.colors.background;
    ctx.fillRect(0, 0, width, height);
    const plotHeight = bottom - 2;
    if (history.length) {
      const rows = Math.min(history.length, Math.max(1, Math.floor(plotHeight)));
      let raster = spectrogramRasterCache.get(canvas);
      if (!raster) {
        raster = document.createElement("canvas");
        spectrogramRasterCache.set(canvas, raster);
      }
      if (raster.width !== 256) raster.width = 256;
      if (raster.height !== rows) raster.height = rows;
      const rasterContext = raster.getContext("2d");
      const image = rasterContext.createImageData(256, rows);
      const pixels = image.data;
      const colors = spectrogramColors(theme, floor, ceiling);
      const span = Math.max(1, ceiling - floor);
      for (let row = 0; row < rows; row += 1) {
        const from = Math.floor(row * history.length / rows);
        const to = Math.max(from + 1, Math.floor((row + 1) * history.length / rows));
        for (let bin = 0; bin < 256; bin += 1) {
          let db = -120;
          for (let source = from; source < to; source += 1) db = Math.max(db, history[source]?.[bin] ?? -120);
          const color = Math.round(clamp((db - floor) / span, 0, 1) * 255) * 4;
          const offset = (row * 256 + bin) * 4;
          pixels[offset] = colors[color];
          pixels[offset + 1] = colors[color + 1];
          pixels[offset + 2] = colors[color + 2];
          pixels[offset + 3] = 255;
        }
      }
      rasterContext.putImageData(image, 0, 0);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(raster, left, 2, right - left, plotHeight);
    }
    const labels = [20, 50, 100, 200, 500, 1e3, 2e3, 5e3, 1e4, 2e4];
    ctx.font = '8px "Pretendard Variable",sans-serif';
    ctx.textBaseline = "top";
    labels.forEach((frequency, index) => {
      const x2 = left + Math.log(frequency / 20) / Math.log(1e3) * (right - left);
      ctx.strokeStyle = `${theme.colors.grid}aa`;
      ctx.beginPath();
      ctx.moveTo(x2, 2);
      ctx.lineTo(x2, bottom);
      ctx.stroke();
      ctx.fillStyle = theme.colors.textMuted;
      ctx.textAlign = index === 0 ? "left" : index === labels.length - 1 ? "right" : "center";
      const label = frequency >= 1e3 ? `${frequency / 1e3}k` : String(frequency);
      ctx.fillText(index === labels.length - 1 ? `${label} Hz` : label, x2, bottom + 5);
    });
  }
  function drawStereo(canvas, frame, theme) {
    const value = context(canvas);
    if (!value) return;
    const { ctx, width, height } = value;
    const cx = width / 2, cy = height / 2, r3 = Math.min(width, height) * 0.4;
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = theme.colors.background;
    ctx.fillRect(0, 0, width, height);
    ctx.strokeStyle = theme.colors.grid;
    ctx.lineWidth = 1;
    for (let i3 = 1; i3 <= 4; i3++) {
      ctx.beginPath();
      ctx.arc(cx, cy, r3 * i3 / 4, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(cx - r3, cy);
    ctx.lineTo(cx + r3, cy);
    ctx.moveTo(cx, cy - r3);
    ctx.lineTo(cx, cy + r3);
    ctx.stroke();
    if (!frame) return;
    ctx.globalCompositeOperation = "lighter";
    frame.stereoPoints.forEach(([side, mid], index) => {
      const age = index / frame.stereoPoints.length;
      ctx.fillStyle = `${theme.colors.stereo}${Math.round((0.12 + age * 0.62) * 255).toString(16).padStart(2, "0")}`;
      ctx.fillRect(cx + side * r3 - 1, cy - mid * r3 - 1, 2, 2);
    });
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = theme.colors.textMuted;
    ctx.font = '10px "Pretendard Variable",sans-serif';
    ctx.fillText("L", cx - r3 - 14, cy);
    ctx.fillText("R", cx + r3 + 7, cy);
    ctx.fillText("M", cx - 4, cy - r3 - 7);
  }

  // src/v3/content/styles.ts
  var CONSOLE_STYLES = String.raw`
@font-face{font-family:"Pretendard Variable";src:url("__FONT_URL__") format("woff2");font-style:normal;font-weight:45 920;font-display:swap}
:host{all:initial;position:fixed;inset:0;z-index:2147483647;pointer-events:none;font-family:"Pretendard Variable",Pretendard,sans-serif;letter-spacing:0;color:#f2f5f6;color-scheme:dark}
*{box-sizing:border-box;letter-spacing:0}.console{position:fixed;left:var(--x,24px);top:var(--y,24px);width:min(1180px,calc(100vw - 48px));height:min(720px,calc(100vh - 48px));min-width:760px;min-height:520px;max-width:calc(100vw - 16px);max-height:calc(100vh - 16px);display:grid;grid-template-rows:40px 42px minmax(0,1fr) 26px;background:var(--background);border:1px solid var(--border);border-radius:5px;box-shadow:0 18px 60px rgba(0,0,0,.65);overflow:hidden;resize:both;pointer-events:auto;font-variant-numeric:tabular-nums;color:var(--text)}
  .console.hidden{display:none}.console.full-page{--page-gutter:clamp(14px,1.5vmin,22px);inset:var(--page-gutter)!important;left:var(--page-gutter)!important;top:var(--page-gutter)!important;width:auto!important;height:auto!important;min-width:0;min-height:0;max-width:none;max-height:none;border-radius:4px;box-shadow:0 12px 42px rgba(0,0,0,.58);resize:none}.console.full-page .titlebar{cursor:default}.console.full-page .workspace{grid-template-columns:minmax(0,7fr) minmax(190px,1.15fr) minmax(120px,.72fr);grid-template-rows:minmax(0,1.35fr) minmax(0,1fr)}.console.full-page .legend-item>strong{font-size:17px}.console.full-page .master-value strong{font-size:48px}button,select,input{font:inherit;color:inherit}.titlebar{display:flex;align-items:center;gap:9px;padding:0 7px 0 12px;background:var(--surface-raised);border-bottom:1px solid var(--border);cursor:move;user-select:none}.brand{max-width:260px;overflow:hidden;text-overflow:ellipsis;font-size:12px;font-weight:850;white-space:nowrap}.version{font-size:9px;color:var(--text-muted);white-space:nowrap}.spacer{flex:1}.status{display:flex;align-items:center;gap:6px;color:var(--text-muted);font-size:9px;text-transform:uppercase}.status-dot{width:7px;height:7px;border-radius:50%;background:var(--short-term);box-shadow:0 0 8px color-mix(in srgb,var(--short-term) 65%,transparent)}
  .icon-button{width:29px;height:29px;display:grid;place-items:center;border:1px solid transparent;border-radius:3px;background:transparent;color:var(--text-muted);cursor:pointer}.icon-button:hover{background:color-mix(in srgb,var(--surface-raised) 60%,var(--text) 8%);color:var(--text);border-color:var(--border)}.icon-button.active{color:var(--short-term);border-color:color-mix(in srgb,var(--short-term) 65%,var(--border));background:color-mix(in srgb,var(--short-term) 10%,var(--surface-raised))}.icon-button.stop-button{border-radius:50%;color:var(--error);border-color:color-mix(in srgb,var(--error) 48%,var(--border));background:color-mix(in srgb,var(--error) 10%,var(--surface-raised))}.icon-button.stop-button:hover{color:#fff;border-color:var(--error);background:color-mix(in srgb,var(--error) 76%,var(--surface-raised));box-shadow:0 0 0 2px color-mix(in srgb,var(--error) 18%,transparent)}
  .ui-mode-switch{height:25px;display:flex;gap:1px;margin-left:7px;padding:2px;border:1px solid var(--border);border-radius:3px;background:var(--background)}.ui-mode-switch button{height:19px;display:inline-flex;align-items:center;gap:4px;padding:0 7px;border:0;border-radius:2px;background:transparent;color:var(--text-muted);font-size:8px;cursor:pointer}.ui-mode-switch button:hover{color:var(--text)}.ui-mode-switch button.active{background:var(--surface-raised);color:var(--short-term);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--short-term) 40%,transparent)}
.sourcebar{display:grid;grid-template-columns:minmax(180px,1fr) auto auto auto;align-items:center;gap:10px;padding:0 10px;background:var(--surface);border-bottom:1px solid var(--border)}.source{min-width:0;display:flex;align-items:center;gap:8px}.source strong{font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.badge{height:20px;display:inline-flex;align-items:center;padding:0 6px;border:1px solid var(--border);border-radius:2px;color:var(--text-muted);font-size:9px;font-weight:850}.badge.live{border-color:var(--error);color:var(--error)}.timecode{font-size:12px;font-weight:750;color:var(--text);white-space:nowrap}.profile-select{height:26px;max-width:190px;border:1px solid var(--border);border-radius:2px;background:var(--surface-raised);padding:0 24px 0 8px;font-size:10px;outline:none}.profile-select:focus{border-color:var(--short-term)}
  .workspace{min-height:0;display:grid;grid-template-columns:minmax(0,7fr) 174px 104px;grid-template-rows:minmax(250px,1.25fr) minmax(190px,.9fr);background:var(--border);gap:1px}.panel{min-width:0;min-height:0;background:var(--surface);position:relative;overflow:hidden}.panel.has-help{overflow:visible;z-index:3}.continuous{display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:34px minmax(0,1fr) 43px}.panel-head{height:34px;display:flex;align-items:center;gap:7px;padding:0 9px;border-bottom:1px solid var(--grid);white-space:nowrap}.panel-head strong{font-size:9px;text-transform:uppercase;color:var(--text-muted)}.panel-head>span{font-size:8px;color:var(--text-muted)}.continuous-head{min-width:0;max-width:100%;overflow:visible}.canvas{display:block;width:100%;height:100%;min-width:0;min-height:0;max-width:100%}.interactive-canvas{cursor:crosshair;touch-action:none}
  .meter-help{position:relative;display:inline-grid;place-items:center;flex:0 0 auto}.help-button{width:18px;height:18px;display:grid;place-items:center;padding:0;border:0;border-radius:50%;background:transparent;color:var(--text-muted);cursor:help}.help-button:hover,.help-button:focus-visible{color:var(--short-term);outline:1px solid color-mix(in srgb,var(--short-term) 65%,transparent);outline-offset:1px}.help-pop{position:absolute;left:-5px;top:calc(100% + 7px);width:270px;padding:11px 12px;border:1px solid var(--border);border-radius:4px;background:color-mix(in srgb,var(--surface-raised) 96%,black);box-shadow:0 12px 30px rgba(0,0,0,.55);color:var(--text);white-space:normal;line-height:1.5;text-transform:none;opacity:0;visibility:hidden;transform:translateY(-5px);transition:opacity 140ms ease,transform 140ms ease,visibility 140ms;pointer-events:none;z-index:20}.help-pop::before{content:"";position:absolute;left:9px;top:-5px;width:8px;height:8px;background:inherit;border-left:1px solid var(--border);border-top:1px solid var(--border);transform:rotate(45deg)}.help-pop>strong{display:block;margin-bottom:4px;color:var(--text);font-size:10px;text-transform:none}.help-pop>span{display:block;color:var(--text-muted);font-size:10px}.meter-help:hover .help-pop,.meter-help:focus-within .help-pop{opacity:1;visibility:visible;transform:translateY(0)}.peak-panel .help-pop{left:auto;right:-5px;width:250px}.peak-panel .help-pop::before{left:auto;right:9px}.shortcut-help{position:relative;display:inline-grid;place-items:center;flex:0 0 auto}.shortcut-pop{position:absolute;right:-4px;top:calc(100% + 7px);width:320px;padding:12px;border:1px solid var(--border);border-radius:4px;background:color-mix(in srgb,var(--surface-raised) 97%,black);box-shadow:0 14px 34px rgba(0,0,0,.6);color:var(--text);opacity:0;visibility:hidden;transform:translateY(-5px);transition:opacity 140ms ease,transform 140ms ease,visibility 140ms;pointer-events:none;z-index:30;cursor:default}.shortcut-pop::before{content:"";position:absolute;right:13px;top:-5px;width:8px;height:8px;background:inherit;border-left:1px solid var(--border);border-top:1px solid var(--border);transform:rotate(45deg)}.shortcut-pop>strong{display:block;margin-bottom:9px;font-size:10px}.shortcut-list{display:grid;gap:1px}.shortcut-list>span{min-height:25px;display:grid;grid-template-columns:106px minmax(0,1fr);align-items:center;gap:9px;border-top:1px solid var(--grid)}.shortcut-list kbd{justify-self:start;padding:2px 5px;border:1px solid var(--border);border-radius:2px;background:var(--background);color:var(--text);font:700 8px/1.4 inherit;white-space:nowrap}.shortcut-list em{color:var(--text-muted);font-size:9px;font-style:normal;line-height:1.35}.shortcut-help:hover .shortcut-pop,.shortcut-help:focus-within .shortcut-pop{opacity:1;visibility:visible;transform:translateY(0)}
.range-tabs,.view-tabs,.mode-tabs,.axis-tabs,.graph-tools{display:flex;gap:1px}.mode-tabs{margin-left:auto}.range-tabs button,.view-tabs button,.mode-tabs button,.axis-tabs button,.graph-tools button{height:21px;min-width:23px;padding:0 6px;border:1px solid transparent;border-radius:2px;background:color-mix(in srgb,var(--surface-raised) 88%,black);color:var(--text-muted);font-size:8px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:3px}.range-tabs button:hover,.view-tabs button:hover,.mode-tabs button:hover,.axis-tabs button:hover,.graph-tools button:hover{color:var(--text);border-color:var(--border)}.range-tabs button.active,.view-tabs button.active,.mode-tabs button.active,.axis-tabs button.active,.graph-tools button.active{background:color-mix(in srgb,var(--surface-raised) 65%,var(--short-term) 16%);border-color:color-mix(in srgb,var(--short-term) 55%,var(--border));color:var(--text)}.axis-tabs{margin-left:2px}.graph-tools button span{font-size:7px}.radar-range{margin-left:auto}.spectrogram-range{margin-left:auto}.view-tabs{margin-left:auto}
  .legend{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));border-top:1px solid var(--grid);background:color-mix(in srgb,var(--surface) 90%,black)}.legend-item{min-width:0;display:grid;grid-template-columns:5px minmax(24px,auto) minmax(52px,1fr);align-items:center;gap:6px;padding:5px 8px;border-right:1px solid var(--grid)}.legend-item:last-child{border:0}.legend-item>i{width:4px;height:19px}.legend-item>span{min-width:0;font-size:7px;color:var(--text-muted);text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.legend-item>strong{min-width:52px;justify-self:end;text-align:right;font-size:14px;line-height:1;background:transparent!important;white-space:nowrap}.legend-item.m>i{background:var(--momentary)}.legend-item.m>strong{color:var(--momentary)}.legend-item.s>i{background:var(--short-term)}.legend-item.s>strong{color:var(--short-term)}.legend-item.i>i{background:var(--integrated)}.legend-item.i>strong{color:var(--integrated)}.legend-item.p>i{background:var(--program)}.legend-item.p>strong{color:var(--program)}.legend-item.d>i{background:var(--dialogue)}.legend-item.d>strong{color:var(--dialogue)}
.master{grid-column:2;grid-row:1;display:grid;grid-template-rows:auto auto 1fr auto}.master-title{min-height:34px;display:flex;align-items:center;gap:4px;padding:8px 12px 5px;color:var(--text-muted);font-size:8px;text-transform:uppercase}.master .help-pop{left:auto;right:-5px;width:320px}.master .help-pop::before{left:auto;right:9px}.master-value{padding:0 12px 12px;border-bottom:1px solid var(--grid)}.master-value strong{display:block;font-size:40px;line-height:1;color:var(--integrated)}.master-value small{color:var(--text-muted);font-size:9px}.master-stack{display:grid;align-content:start}.metric-row{display:flex;align-items:end;justify-content:space-between;padding:8px 12px;border-bottom:1px solid var(--grid)}.metric-row span{font-size:8px;color:var(--text-muted)}.metric-row strong{font-size:16px}.compliance{padding:8px 12px;background:var(--surface-raised);border-left:3px solid var(--program)}.compliance-label{display:flex;align-items:center;justify-content:space-between;gap:4px}.compliance-label>span{font-size:8px;color:var(--text-muted)}.compliance-label .help-button{width:15px;height:15px}.compliance>strong{display:block;margin-top:3px;font-size:10px;color:var(--program)}.compliance.warn{border-left-color:var(--warning)}.compliance.warn>strong{color:var(--warning)}.compliance.error{border-left-color:var(--error)}.compliance.error>strong{color:var(--error)}
.peak-panel{grid-column:3;grid-row:1;display:grid;grid-template-rows:34px 1fr auto}.peak-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:8px 12px 6px}.peak-channel{display:grid;grid-template-rows:1fr auto;gap:5px;min-height:0}.peak-track{position:relative;background:repeating-linear-gradient(to top,var(--surface-raised) 0,var(--surface-raised) 7px,var(--background) 8px);border:1px solid var(--border);overflow:hidden}.peak-fill{position:absolute;inset:auto 0 0;background:linear-gradient(to top,var(--short-term) 0 68%,var(--warning) 68% 88%,var(--error) 88%);transform-origin:bottom;transition:height 80ms linear}.peak-hold{position:absolute;left:0;right:0;height:2px;background:var(--text);transition:bottom 80ms linear}.peak-channel label{text-align:center;font-size:9px;color:var(--text-muted)}.peak-readout{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid var(--grid)}.peak-readout div{padding:7px 4px;text-align:center}.peak-readout span{display:block;color:var(--text-muted);font-size:7px}.peak-readout strong{font-size:11px}
.analysis{grid-column:1;grid-row:2;display:grid;grid-template-rows:34px minmax(0,1fr)}.stereo{grid-column:2;grid-row:2;display:grid;grid-template-rows:34px minmax(0,1fr) 42px}.stereo-stats{display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid var(--grid)}.stereo-stats div{text-align:center;padding:5px 2px;border-right:1px solid var(--grid)}.stereo-stats div:last-child{border:0}.stereo-stats span{display:block;font-size:7px;color:var(--text-muted)}.stereo-stats strong{font-size:11px}.compact-stereo{min-height:0;display:grid;grid-template-rows:minmax(0,1fr) 28px}.compact-stereo-stats{display:flex;align-items:center;justify-content:center;gap:20px;border-top:1px solid var(--grid);color:var(--text-muted);font-size:8px}.compact-stereo-stats strong{margin-left:4px;color:var(--text);font-size:11px}
.dynamics{grid-column:3;grid-row:2;padding:8px 7px 6px;display:grid;grid-template-rows:auto 1fr 1fr auto;gap:7px}.dynamics h3{margin:0;color:var(--text-muted);font-size:8px;text-transform:uppercase}.dynamic-meter{min-height:0;display:grid;align-content:center;grid-template-rows:auto auto 13px;gap:6px;border-top:1px solid var(--grid);padding-top:6px}.dynamic-head{display:flex;align-items:baseline;justify-content:space-between;gap:4px;color:var(--text-muted);font-size:7px;white-space:nowrap}.dynamic-head strong{color:var(--text);font-size:11px}.dynamic-channels{display:grid;gap:5px}.dynamic-channel{display:grid;grid-template-columns:8px minmax(0,1fr) 27px;align-items:center;gap:3px}.dynamic-channel b{color:var(--text-muted);font-size:7px}.dynamic-channel em{color:var(--text);font-size:8px;font-style:normal;text-align:right}.dynamic-track{height:8px;background:var(--background);border-block:1px solid var(--grid);overflow:hidden}.dynamic-track i{display:block;height:100%;background:var(--short-term);box-shadow:2px 0 5px color-mix(in srgb,var(--short-term) 45%,transparent);transition:width 80ms linear}.dynamic-meter.vu .dynamic-track i{background:var(--integrated);box-shadow:2px 0 5px color-mix(in srgb,var(--integrated) 45%,transparent)}.dynamic-scale{position:relative;height:12px;margin:0 29px 0 11px;border-top:1px solid var(--border)}.dynamic-scale span{position:absolute;top:2px;transform:translateX(-50%);font-size:6px;color:var(--text-muted)}.dynamic-scale span:first-child{transform:none}.dynamic-scale span:last-child{transform:translateX(-100%)}.dynamic-pairs{display:grid;grid-template-columns:1fr 1fr;gap:4px}.dynamic-pairs div{padding:5px 3px;border-top:1px solid var(--grid);text-align:center}.dynamic-pairs span{display:block;font-size:7px;color:var(--text-muted)}.dynamic-pairs strong{font-size:10px}
  .footer{display:flex;align-items:center;gap:12px;padding:0 9px;background:var(--surface-raised);color:var(--text-muted);font-size:8px;overflow:hidden;white-space:nowrap}.footer .alert{color:var(--warning)}.footer .copyright{margin-left:auto;color:var(--text);text-decoration:none}.footer .copyright:hover,.footer .copyright:focus-visible{color:var(--short-term);text-decoration:underline;outline:none}.footer .privacy{margin-left:0}
  .simple-sourcebar{grid-template-columns:minmax(180px,1fr) auto}.simple-workspace{min-width:0;min-height:0;display:grid;grid-template-rows:minmax(0,1fr) 120px;background:var(--border);gap:1px}.simple-status{--level-color:var(--text-muted);min-width:0;min-height:0;position:relative;display:grid;grid-template-columns:minmax(300px,1.15fr) minmax(280px,.85fr);align-items:center;gap:48px;padding:34px 54px;background:var(--surface);overflow:hidden}.simple-status::before{content:"";position:absolute;left:0;top:0;bottom:0;width:5px;background:var(--level-color)}.level-loud .simple-status{--level-color:var(--warning)}.level-appropriate .simple-status{--level-color:var(--program)}.level-quiet .simple-status{--level-color:var(--short-term)}.level-too-quiet .simple-status{--level-color:var(--error)}.simple-message{min-width:0}.simple-eyebrow{display:block;margin-bottom:14px;color:var(--text-muted);font-size:10px;font-weight:750}.simple-title{display:flex;align-items:center;gap:16px;color:var(--level-color)}.simple-title svg{flex:0 0 auto;stroke-width:1.6}.simple-title h1{min-width:0;margin:0;color:var(--text);font-size:34px;line-height:1.2;font-weight:800}.simple-message p{max-width:620px;margin:17px 0 0;color:var(--text-muted);font-size:14px;line-height:1.65}.level-too-quiet .simple-message p{color:color-mix(in srgb,var(--error) 75%,var(--text))}.simple-scale{min-width:0;align-self:center}.simple-scale-labels{display:flex;justify-content:space-between;align-items:center;margin-bottom:9px;color:var(--text-muted);font-size:8px}.simple-scale-labels strong{color:var(--text);font-size:9px}.simple-scale-track{height:18px;position:relative;display:grid;grid-template-columns:2fr 7fr 5fr 4fr;gap:2px;padding-block:3px;border-block:1px solid var(--grid)}.simple-scale-track>i:nth-child(1){background:color-mix(in srgb,var(--error) 42%,var(--surface-raised))}.simple-scale-track>i:nth-child(2){background:color-mix(in srgb,var(--short-term) 34%,var(--surface-raised))}.simple-scale-track>i:nth-child(3){background:color-mix(in srgb,var(--program) 48%,var(--surface-raised))}.simple-scale-track>i:nth-child(4){background:color-mix(in srgb,var(--warning) 46%,var(--surface-raised))}.target-pin,.short-pin,.long-pin{position:absolute;display:block;transform:translateX(-50%);pointer-events:none}.target-pin{left:66.666%;top:-5px;width:1px;height:26px;background:var(--target)}.short-pin,.long-pin{width:8px;height:8px;top:5px;border:2px solid var(--background);border-radius:50%}.short-pin{background:var(--short-term)}.long-pin{top:2px;width:4px;height:14px;border-radius:0;background:var(--integrated)}.simple-marker-key{display:flex;justify-content:flex-end;gap:12px;margin-top:9px;color:var(--text-muted);font-size:8px}.simple-marker-key span{display:flex;align-items:center;gap:4px}.simple-marker-key i{display:block;width:7px;height:7px}.simple-marker-key i.short{border-radius:50%;background:var(--short-term)}.simple-marker-key i.long{width:4px;height:10px;background:var(--integrated)}.simple-metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));background:var(--surface)}.simple-metrics>div{min-width:0;display:grid;grid-template-columns:1fr auto;grid-template-rows:auto 1fr;align-items:end;padding:18px 24px;border-right:1px solid var(--grid)}.simple-metrics>div:last-child{border-right:0}.simple-metrics span{grid-column:1/3;align-self:start;color:var(--text-muted);font-size:9px}.simple-metrics strong{min-width:0;color:var(--text);font-size:30px;line-height:1;font-variant-numeric:tabular-nums;white-space:nowrap}.simple-metrics>div:nth-child(2) strong{color:var(--short-term)}.simple-metrics>div:nth-child(3) strong{color:var(--integrated)}.simple-metrics small{padding-left:6px;color:var(--text-muted);font-size:9px}.simple-metrics .duration-value{font-size:23px}.simple-footer .privacy{margin-left:auto}
.settings-pop{position:absolute;top:38px;right:42px;width:340px;max-height:min(650px,calc(100vh - 64px));overflow:auto;padding:13px;background:var(--surface-raised);border:1px solid var(--border);border-radius:4px;box-shadow:0 14px 35px rgba(0,0,0,.6);z-index:5;cursor:default}.settings-pop h3{font-size:11px;margin:0 0 12px}.field{display:grid;grid-template-columns:94px 1fr;align-items:center;gap:8px;margin-top:9px}.field label,.theme-field>label{font-size:9px;color:var(--text-muted)}.field input:not([type=range]),.field select{height:28px;min-width:0;border:1px solid var(--border);border-radius:2px;background:var(--background);padding:0 7px;font-size:10px}.monitor-field>div{display:grid;grid-template-columns:1fr 34px;gap:6px;align-items:center}.monitor-field input{width:100%;accent-color:var(--short-term)}.monitor-field output{font-size:9px;text-align:right}.theme-field{margin-top:12px}.theme-options{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;margin-top:6px}.theme-options button{height:38px;min-width:0;display:grid;grid-template-columns:38px minmax(0,1fr);align-items:center;gap:7px;border:1px solid var(--border);border-radius:2px;background:var(--surface);color:var(--text-muted);cursor:pointer;text-align:left}.theme-options button.active{border-color:var(--short-term);color:var(--text)}.theme-options button>span{height:14px;display:grid;grid-template-columns:repeat(4,1fr);overflow:hidden}.theme-options button i{height:14px}.theme-options button b{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:8px}.language-select,.export-buttons button{height:28px;border:1px solid var(--border);border-radius:2px;background:var(--surface);color:var(--text);font-size:9px}.language-select{min-width:0;display:grid;grid-template-columns:27px minmax(0,1fr);align-items:center;background:#0c0f12!important;color:#f7f9fa!important}.language-select svg{justify-self:center;color:#aeb7bd}.language-select select{width:100%;height:26px!important;border:0!important;background:#0c0f12!important;padding:0 22px 0 0!important;color:#f7f9fa!important;-webkit-text-fill-color:#f7f9fa;color-scheme:dark;cursor:pointer;outline:none}.language-select select option{background:#0c0f12!important;color:#f7f9fa!important;-webkit-text-fill-color:#f7f9fa}.language-select:focus-within{border-color:var(--short-term);box-shadow:0 0 0 1px color-mix(in srgb,var(--short-term) 35%,transparent)}.export-buttons{display:flex;gap:4px}.export-buttons button{min-width:35px;padding:0 7px;display:inline-flex;align-items:center;justify-content:center;gap:5px;cursor:pointer}.trim-badge{color:var(--warning)!important;border-color:var(--warning)!important}.dialogue-on{color:var(--dialogue)!important;border-color:var(--dialogue)!important}
.panel-head{min-width:0;max-width:100%;overflow:visible}.analysis,.stereo{grid-template-columns:minmax(0,1fr)}.peak-panel .help-pop,.stereo .help-pop,.dynamics .help-pop{left:auto;right:-5px;width:250px}.peak-panel .help-pop::before,.stereo .help-pop::before,.dynamics .help-pop::before{left:auto;right:9px}
.dynamics h3{min-width:0;display:flex;align-items:center;justify-content:space-between;gap:3px}.dynamic-head{align-items:center;gap:3px}.dynamic-label{min-width:0;display:flex;align-items:center;gap:2px}.dynamic-label>.meter-help .help-button,.dynamics h3 .help-button{width:15px;height:15px}
.simple-status{grid-template-columns:minmax(300px,1.05fr) minmax(360px,.95fr);gap:56px}.simple-reference{width:min(310px,100%);display:grid;grid-template-columns:1fr auto;grid-template-rows:auto auto;align-items:end;margin-top:26px;padding:13px 0 11px;border-block:1px solid var(--grid)}.simple-reference span{grid-column:1/3;color:var(--text-muted);font-size:9px;font-weight:700}.simple-reference strong{margin-top:5px;color:var(--level-color);font-size:35px;line-height:1;font-variant-numeric:tabular-nums}.simple-reference small{padding:0 0 3px 7px;color:var(--text-muted);font-size:9px}.simple-scale{padding:26px 24px;border-block:1px solid var(--grid);background:color-mix(in srgb,var(--surface-raised) 48%,transparent)}.simple-scale-summary{display:flex;align-items:end;justify-content:space-between;gap:12px;margin-bottom:20px;color:var(--text-muted)}.simple-scale-summary span{font-size:10px;font-weight:750}.simple-scale-summary strong{color:var(--level-color);font-size:34px;line-height:1;font-variant-numeric:tabular-nums}.simple-scale-labels{margin-bottom:8px}.simple-scale-track{height:68px;grid-template-columns:2fr 7fr 5fr 4fr;gap:2px;padding-block:4px}.simple-scale-track>i{min-width:0;display:grid;place-items:center;overflow:hidden}.simple-scale-track>i>span{max-width:100%;padding:0 3px;color:var(--text);font-size:9px;font-weight:750;line-height:1.15;text-align:center;white-space:normal}.target-pin{top:-5px;height:78px}.short-pin{top:28px;width:11px;height:11px}.long-pin{top:17px;width:5px;height:34px}.simple-marker-key{margin-top:12px;font-size:9px}
@media(max-width:1050px){.continuous-head>span{display:none}.graph-tools button span{display:none}.graph-tools button{padding:0 4px}.range-tabs button,.mode-tabs button,.axis-tabs button{padding-inline:5px}}
  @media(max-width:900px){.console{min-width:min(760px,calc(100vw - 16px));min-height:min(520px,calc(100vh - 16px))}.brand{max-width:150px}.version{display:none}.ui-mode-switch{margin-left:0}.workspace{grid-template-columns:minmax(0,1fr) 150px 92px}.analysis{grid-column:1/3}.stereo{display:none}.legend-item{padding-inline:5px}.legend-item strong{font-size:12px}.profile-select{max-width:140px}.sourcebar{grid-template-columns:minmax(120px,1fr) auto auto}.simple-sourcebar{grid-template-columns:minmax(120px,1fr) auto}.sourcebar .trim{display:none}.continuous-head strong{display:none}.status{font-size:0;gap:0}.shortcut-pop{width:292px}.simple-status{grid-template-columns:1fr;gap:24px;padding:26px 32px}.simple-title h1{font-size:28px}.simple-message p{font-size:12px}.simple-metrics>div{padding:15px 12px}.simple-metrics strong{font-size:23px}.simple-metrics .duration-value{font-size:18px}}
@media(max-width:900px){.workspace{grid-template-columns:minmax(0,1fr) 150px 104px;grid-template-rows:minmax(245px,1.25fr) minmax(164px,.9fr)}.master-title{padding:7px 8px 4px}.master-value{padding:0 8px 7px}.master-value strong{font-size:30px}.metric-row{padding:5px 8px}.metric-row strong{font-size:13px}.compliance{padding:5px 8px}.legend-item{grid-template-columns:4px minmax(10px,1fr) minmax(44px,auto);gap:3px;padding-inline:4px}.legend-item>strong{min-width:44px}.dynamics{padding-inline:5px}.dynamics .help-pop,.stereo .help-pop{right:0}.simple-status{grid-template-columns:minmax(0,1fr) minmax(300px,.9fr);gap:24px;padding:22px 26px}.simple-reference{margin-top:18px}.simple-reference strong{font-size:29px}.simple-scale{padding:16px 18px}.simple-scale-summary{margin-bottom:12px}.simple-scale-summary strong{font-size:23px}.simple-scale-track{height:48px}.simple-scale-track>i>span{font-size:8px}.target-pin{height:58px}.short-pin{top:18px}.long-pin{top:11px;height:25px}}
`;

  // node_modules/preact/jsx-runtime/dist/jsxRuntime.module.js
  var f3 = 0;
  function u3(e3, t3, n2, o3, i3, u4) {
    t3 || (t3 = {});
    var a3, c3, p3 = t3;
    if ("ref" in p3) for (c3 in p3 = {}, t3) "ref" == c3 ? a3 = t3[c3] : p3[c3] = t3[c3];
    var l3 = { type: e3, props: p3, key: n2, ref: a3, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: --f3, __i: -1, __u: 0, __source: i3, __self: u4 };
    if ("function" == typeof e3 && (a3 = e3.defaultProps)) for (c3 in a3) void 0 === p3[c3] && (p3[c3] = a3[c3]);
    return l.vnode && l.vnode(l3), l3;
  }

  // src/v3/content/index.tsx
  var rootId = "youtube-loudness-console-v4";
  document.getElementById("youtube-loudness-console-v3")?.remove();
  document.getElementById(rootId)?.remove();
  var host = document.createElement("div");
  host.id = rootId;
  document.documentElement.append(host);
  var ownerToken = crypto.randomUUID();
  host.dataset.ownerToken = ownerToken;
  var ownedHost = host;
  var shadow = host.attachShadow({ mode: "closed" });
  for (const type of ["click", "input", "change", "submit", "keydown", "pointerdown"]) {
    shadow.addEventListener(type, (event) => {
      if (!event.isTrusted) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    }, true);
  }
  var retireCallback = null;
  var retired = false;
  function retireExtensionContext() {
    if (retired) return;
    retired = true;
    queueMicrotask(() => {
      try {
        retireCallback?.();
      } catch {
      }
      if (ownedHost.dataset.ownerToken === ownerToken) ownedHost.remove();
    });
  }
  function extensionApiAvailable() {
    try {
      return typeof chrome !== "undefined" && Boolean(chrome.runtime?.id);
    } catch {
      return false;
    }
  }
  async function runtimeMessage(message) {
    try {
      if (!extensionApiAvailable() || !chrome.runtime?.sendMessage) {
        retireExtensionContext();
        return void 0;
      }
      return await chrome.runtime.sendMessage(message);
    } catch (error) {
      if (!extensionApiAvailable() || String(error).includes("Extension context invalidated")) retireExtensionContext();
      return void 0;
    }
  }
  async function localStorageGet(keys) {
    try {
      if (!extensionApiAvailable()) {
        retireExtensionContext();
        return {};
      }
      const area = chrome.storage?.local;
      return area ? await area.get(keys) : {};
    } catch (error) {
      if (!extensionApiAvailable() || String(error).includes("Extension context invalidated")) retireExtensionContext();
      return {};
    }
  }
  async function localStorageSet(values) {
    try {
      if (!extensionApiAvailable()) {
        retireExtensionContext();
        return;
      }
      const area = chrome.storage?.local;
      if (area) await area.set(values);
    } catch (error) {
      if (!extensionApiAvailable() || String(error).includes("Extension context invalidated")) retireExtensionContext();
    }
  }
  function runtimeUrl(path) {
    try {
      if (!extensionApiAvailable()) {
        retireExtensionContext();
        return "";
      }
      return chrome.runtime.getURL(path);
    } catch {
      retireExtensionContext();
      return "";
    }
  }
  var reportFontDataPromise = null;
  function reportFontDataUrl() {
    if (reportFontDataPromise) return reportFontDataPromise;
    reportFontDataPromise = (async () => {
      const url = runtimeUrl("dist/assets/PretendardVariable.woff2");
      if (!url) return "";
      const response = await fetch(url);
      if (!response.ok) return "";
      const bytes = new Uint8Array(await response.arrayBuffer());
      const chunks = [];
      for (let offset = 0; offset < bytes.length; offset += 32768) {
        chunks.push(String.fromCharCode(...bytes.subarray(offset, offset + 32768)));
      }
      return `data:font/woff2;base64,${btoa(chunks.join(""))}`;
    })().catch(() => "");
    return reportFontDataPromise;
  }
  function number(value, digits = 1) {
    return Number.isFinite(value) ? Number(value).toFixed(digits) : "--.-";
  }
  function percentDb(value, min = -60, max = 0) {
    return Number.isFinite(value) ? Math.max(0, Math.min(100, (Number(value) - min) / (max - min) * 100)) : 0;
  }
  function formatTime(value) {
    if (!Number.isFinite(value)) return "--:--:--";
    const seconds = Math.max(0, Math.floor(Number(value)));
    return [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60].map((part) => String(part).padStart(2, "0")).join(":");
  }
  function locale(language) {
    return language === "ko" ? "ko-KR" : language === "ja" ? "ja-JP" : "en-US";
  }
  function clamp2(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }
  function cleanYouTubeTitle(value) {
    return (value ?? "").replace(/^\(\d+\)\s*/, "").replace(/\s*-\s*YouTube\s*$/, "").trim();
  }
  function readYouTubeTitle() {
    const candidates = [
      document.querySelector("ytd-watch-metadata h1 yt-formatted-string")?.textContent,
      document.querySelector("ytd-watch-flexy #title h1 yt-formatted-string")?.textContent,
      document.querySelector('meta[name="title"]')?.getAttribute("content"),
      document.querySelector('meta[property="og:title"]')?.getAttribute("content"),
      document.title
    ];
    return (candidates.map(cleanYouTubeTitle).find((title) => title && title !== "YouTube") ?? cleanYouTubeTitle(document.title)) || "YouTube";
  }
  function readPlayback(dialogueActive) {
    const video = document.querySelector("video");
    const duration = Number.isFinite(video?.duration) ? video.duration : null;
    const liveByUi = Boolean(document.querySelector(".ytp-live, .ytp-live-badge, .ytp-live-badge-expanded, .ytp-live-badge.ytp-button"));
    const liveEdge = video?.seekable?.length ? video.seekable.end(video.seekable.length - 1) : null;
    const currentTime = Number.isFinite(video?.currentTime) ? video.currentTime : null;
    const isLive = liveByUi || video?.duration === Infinity;
    const player = document.querySelector("#movie_player");
    return {
      title: readYouTubeTitle(),
      url: location.href,
      videoId: parseYouTubeVideoId(location.href),
      currentTime,
      duration,
      liveEdge,
      dvrOffset: isLive && liveEdge !== null && currentTime !== null ? Math.max(0, liveEdge - currentTime) : null,
      isLive,
      paused: video?.paused ?? true,
      isAd: Boolean(document.querySelector(".ad-showing, .ytp-ad-player-overlay, .video-ads.ytp-ad-module:not(:empty)")),
      adDetectionAvailable: Boolean(player),
      dialogueActive,
      volume: video?.volume ?? null,
      muted: video?.muted ?? null,
      updatedAt: Date.now()
    };
  }
  function CanvasPanel({ kind, subscribe, spectrogramSeconds, spectrogramFloor, spectrogramCeiling, theme, sessionId }) {
    const ref = A2(null);
    const history = A2([]);
    const lastSequence = A2(-1);
    h2(() => {
      history.current = [];
      lastSequence.current = -1;
    }, [sessionId]);
    h2(() => {
      let animation = 0;
      let latest = null;
      const draw = () => {
        animation = 0;
        if (!ref.current) return;
        if (kind === "rta") drawRta(ref.current, latest, theme);
        if (kind === "scope") drawScope(ref.current, latest, theme);
        if (kind === "spectrogram") drawSpectrogram(ref.current, history.current, spectrogramSeconds, theme, spectrogramFloor, spectrogramCeiling);
      };
      const unsubscribe = subscribe((visualization) => {
        if (visualization.sequence <= lastSequence.current) return;
        lastSequence.current = visualization.sequence;
        latest = visualization;
        if (kind === "spectrogram") {
          history.current.push(visualization.frequencyDb);
          const maxRows = Math.ceil(spectrogramSeconds * 15);
          if (history.current.length > maxRows) history.current.splice(0, history.current.length - maxRows);
        }
        if (!animation) animation = requestAnimationFrame(draw);
      });
      return () => {
        unsubscribe();
        if (animation) cancelAnimationFrame(animation);
      };
    }, [kind, subscribe, spectrogramSeconds, spectrogramFloor, spectrogramCeiling, theme]);
    return /* @__PURE__ */ u3("canvas", { class: "canvas", ref });
  }
  function LinearCanvas({ frames, events, profile, viewport, setViewport, theme }) {
    const ref = A2(null);
    const drag = A2(null);
    h2(() => {
      const id = requestAnimationFrame(() => {
        if (ref.current) drawContinuous(ref.current, frames, events, profile, viewport, theme);
      });
      return () => cancelAnimationFrame(id);
    }, [frames, events, profile, viewport, theme]);
    const zoom = (event) => {
      event.preventDefault();
      const canvas = ref.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const factor = Math.exp(event.deltaY * 15e-4);
      if (event.shiftKey) {
        const span = viewport.maxLu - viewport.minLu;
        const nextSpan2 = clamp2(span * factor, 6, 73);
        const ratio2 = clamp2((event.clientY - rect.top - 10) / Math.max(1, rect.height - 35), 0, 1);
        const anchor2 = viewport.maxLu - ratio2 * span;
        let max = anchor2 + ratio2 * nextSpan2;
        let min = max - nextSpan2;
        if (max > 3) {
          min -= max - 3;
          max = 3;
        }
        if (min < -70) {
          max += -70 - min;
          min = -70;
        }
        setViewport({ ...viewport, minLu: min, maxLu: max });
        return;
      }
      const bounds = continuousBounds(frames, viewport);
      const available = Math.max(2, bounds.latest - bounds.earliest);
      const current = Math.max(2, bounds.end - bounds.start);
      const nextSpan = clamp2(current * factor, 2, available);
      const ratio = clamp2((event.clientX - rect.left - 42) / Math.max(1, rect.width - 52), 0, 1);
      const anchor = bounds.start + ratio * current;
      let end = anchor + (1 - ratio) * nextSpan;
      end = clamp2(end, bounds.earliest + nextSpan, Math.max(bounds.latest, bounds.earliest + nextSpan));
      setViewport({ ...viewport, timeSpan: nextSpan, timeEnd: end, follow: false });
    };
    const pointerDown = (event) => {
      drag.current = { x: event.clientX, y: event.clientY, viewport: { ...viewport } };
      event.currentTarget.setPointerCapture(event.pointerId);
    };
    const pointerMove = (event) => {
      if (!drag.current || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const initial = drag.current.viewport;
      const bounds = continuousBounds(frames, initial);
      const timeShift = -(event.clientX - drag.current.x) / Math.max(1, rect.width - 52) * (bounds.end - bounds.start);
      const luShift = (event.clientY - drag.current.y) / Math.max(1, rect.height - 35) * (initial.maxLu - initial.minLu);
      let min = initial.minLu + luShift;
      let max = initial.maxLu + luShift;
      if (max > 3) {
        min -= max - 3;
        max = 3;
      }
      if (min < -70) {
        max += -70 - min;
        min = -70;
      }
      setViewport({ ...initial, timeEnd: clamp2(bounds.end + timeShift, bounds.earliest + (bounds.end - bounds.start), Math.max(bounds.latest, bounds.earliest + (bounds.end - bounds.start))), follow: false, minLu: min, maxLu: max });
    };
    return /* @__PURE__ */ u3("canvas", { class: "canvas interactive-canvas", ref, onWheel: zoom, onPointerDown: pointerDown, onPointerMove: pointerMove, onPointerUp: () => {
      drag.current = null;
    }, onDblClick: () => setViewport({ ...viewport, minLu: profile.scaleMin, maxLu: profile.scaleMax, timeEnd: null, follow: true }) });
  }
  function RadarCanvas({ frames, events, profile, seconds, theme }) {
    const ref = A2(null);
    h2(() => {
      const id = requestAnimationFrame(() => {
        if (ref.current) drawRadar(ref.current, frames, events, profile, seconds, theme);
      });
      return () => cancelAnimationFrame(id);
    }, [frames, events, profile, seconds, theme]);
    return /* @__PURE__ */ u3("canvas", { class: "canvas", ref });
  }
  function DynamicsRail({ kind, values, overall, helpText, helpLabel }) {
    const channels = [values?.[0] ?? overall ?? -100, values?.[1] ?? values?.[0] ?? overall ?? -100];
    const min = kind === "rms" ? -60 : -20;
    const max = kind === "rms" ? 0 : 3;
    const ticks = kind === "rms" ? [[-60, "-60"], [-36, "-36"], [-18, "-18"], [0, "0"]] : [[-20, "-20"], [-10, "-10"], [0, "0"], [3, "+3"]];
    const position = (value) => Math.max(0, Math.min(100, (value - min) / (max - min) * 100));
    const label = kind === "rms" ? "RMS \xB7 300 ms" : "VU \xB7 300 ms";
    return /* @__PURE__ */ u3("div", { class: `dynamic-meter ${kind}`, children: [
      /* @__PURE__ */ u3("div", { class: "dynamic-head", children: [
        /* @__PURE__ */ u3("span", { class: "dynamic-label", children: [
          /* @__PURE__ */ u3("span", { children: label }),
          /* @__PURE__ */ u3(MeterHelp, { id: `${kind}-help`, label, text: helpText, helpLabel })
        ] }),
        /* @__PURE__ */ u3("strong", { children: number(overall) })
      ] }),
      /* @__PURE__ */ u3("div", { class: "dynamic-channels", children: channels.map((value, channel) => /* @__PURE__ */ u3("div", { class: "dynamic-channel", children: [
        /* @__PURE__ */ u3("b", { children: channel === 0 ? "L" : "R" }),
        /* @__PURE__ */ u3("div", { class: "dynamic-track", children: /* @__PURE__ */ u3("i", { style: { width: `${position(value)}%` } }) }),
        /* @__PURE__ */ u3("em", { children: number(value) })
      ] })) }),
      /* @__PURE__ */ u3("div", { class: "dynamic-scale", children: ticks.map(([value, label2]) => /* @__PURE__ */ u3("span", { style: { left: `${position(Number(value))}%` }, children: label2 })) })
    ] });
  }
  function TruePeakChannel({ label, value }) {
    const hold = A2({ value: -60, until: 0, last: performance.now() });
    const [display, setDisplay] = d2(-60);
    h2(() => {
      let animation = 0;
      const incoming = Number.isFinite(value) ? Number(value) : -60;
      const now = performance.now();
      if (incoming >= hold.current.value) {
        hold.current.value = incoming;
        hold.current.until = now + 1500;
      }
      hold.current.last = now;
      const tick = (time) => {
        const elapsed = Math.max(0, (time - hold.current.last) / 1e3);
        hold.current.last = time;
        if (time > hold.current.until) hold.current.value = Math.max(incoming, hold.current.value - elapsed * 18);
        setDisplay(hold.current.value);
        if (time < hold.current.until || hold.current.value > incoming + 0.05) animation = requestAnimationFrame(tick);
      };
      animation = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(animation);
    }, [value]);
    return /* @__PURE__ */ u3("div", { class: "peak-channel", children: [
      /* @__PURE__ */ u3("div", { class: "peak-track", children: [
        /* @__PURE__ */ u3("i", { class: "peak-fill", style: { height: `${percentDb(value)}%` } }),
        /* @__PURE__ */ u3("i", { class: "peak-hold", style: { bottom: `${percentDb(display)}%` } })
      ] }),
      /* @__PURE__ */ u3("label", { children: label })
    ] });
  }
  function MeterHelp({ id, label, text, helpLabel }) {
    return /* @__PURE__ */ u3("span", { class: "meter-help", children: [
      /* @__PURE__ */ u3("button", { type: "button", class: "help-button", "aria-label": `${label} ${helpLabel}`, "aria-describedby": id, children: /* @__PURE__ */ u3(CircleHelp, { size: 12 }) }),
      /* @__PURE__ */ u3("span", { id, class: "help-pop", role: "tooltip", children: [
        /* @__PURE__ */ u3("strong", { children: label }),
        /* @__PURE__ */ u3("span", { children: text })
      ] })
    ] });
  }
  function ShortcutHelp({ ui }) {
    const shortcuts = [
      ["Alt + Shift + L", ui.shortcutAction],
      ["Esc", ui.shortcutCloseSettings],
      [ui.mouseWheel, ui.shortcutTimeZoom],
      [ui.shiftWheel, ui.shortcutLuZoom],
      [ui.drag, ui.shortcutPan],
      [ui.doubleClick, ui.shortcutResetView]
    ];
    return /* @__PURE__ */ u3("span", { class: "shortcut-help", children: [
      /* @__PURE__ */ u3("button", { type: "button", class: "icon-button shortcut-help-button", title: ui.shortcuts, "aria-label": ui.shortcuts, "aria-describedby": "shortcut-help-pop", children: /* @__PURE__ */ u3(Keyboard, { size: 15 }) }),
      /* @__PURE__ */ u3("span", { id: "shortcut-help-pop", class: "shortcut-pop", role: "tooltip", children: [
        /* @__PURE__ */ u3("strong", { children: ui.shortcuts }),
        /* @__PURE__ */ u3("span", { class: "shortcut-list", children: shortcuts.map(([key, description]) => /* @__PURE__ */ u3("span", { children: [
          /* @__PURE__ */ u3("kbd", { children: key }),
          /* @__PURE__ */ u3("em", { children: description })
        ] })) })
      ] })
    ] });
  }
  function SimpleConsole({ frame, profile, ui }) {
    const result = classifySimpleLoudness(frame, profile.targetLufs);
    const elapsed = frame?.elapsed ?? 0;
    const shortTerm = frame?.loudness.shortTerm;
    const longTerm = frame?.loudness.integrated;
    const presentations = {
      waiting: { title: ui.simpleWaitingTitle, detail: ui.simpleWaitingDetail, icon: Gauge },
      "no-target": { title: ui.simpleNoTargetTitle, detail: ui.simpleNoTargetDetail, icon: Gauge },
      loud: { title: ui.simpleLoudTitle, detail: ui.simpleLoudDetail, icon: Volume2 },
      appropriate: { title: ui.simpleGoodTitle, detail: ui.simpleGoodDetail, icon: CircleCheck },
      quiet: { title: ui.simpleQuietTitle, detail: ui.simpleQuietDetail, icon: Volume1 },
      "too-quiet": { title: ui.simpleTooQuietTitle, detail: ui.simpleTooQuietDetail, icon: VolumeX }
    };
    const presentation = presentations[result.level];
    const StatusIcon = presentation.icon;
    const marker = (value) => profile.targetLufs === null || !Number.isFinite(value) ? null : clamp2((Number(value) - profile.targetLufs + 12) / 18 * 100, 0, 100);
    const shortPosition = marker(shortTerm);
    const longPosition = marker(longTerm);
    return /* @__PURE__ */ u3("main", { class: `simple-workspace level-${result.level}`, children: [
      /* @__PURE__ */ u3("section", { class: "simple-status", children: [
        /* @__PURE__ */ u3("div", { class: "simple-message", children: [
          /* @__PURE__ */ u3("span", { class: "simple-eyebrow", children: ui.currentSound }),
          /* @__PURE__ */ u3("div", { class: "simple-title", children: [
            /* @__PURE__ */ u3(StatusIcon, { size: 42 }),
            /* @__PURE__ */ u3("h1", { children: presentation.title })
          ] }),
          /* @__PURE__ */ u3("p", { children: presentation.detail }),
          /* @__PURE__ */ u3("div", { class: "simple-reference", children: [
            /* @__PURE__ */ u3("span", { children: ui.assessmentValue }),
            /* @__PURE__ */ u3("strong", { children: number(result.referenceLufs) }),
            /* @__PURE__ */ u3("small", { children: profile.unit })
          ] })
        ] }),
        /* @__PURE__ */ u3("div", { class: "simple-scale", children: [
          /* @__PURE__ */ u3("div", { class: "simple-scale-summary", children: [
            /* @__PURE__ */ u3("span", { children: ui.targetDifference }),
            /* @__PURE__ */ u3("strong", { children: result.deltaLu === null ? "--.- LU" : `${result.deltaLu >= 0 ? "+" : ""}${result.deltaLu.toFixed(1)} LU` })
          ] }),
          /* @__PURE__ */ u3("div", { class: "simple-scale-labels", children: [
            /* @__PURE__ */ u3("span", { children: "-12 LU" }),
            /* @__PURE__ */ u3("strong", { children: ui.targetLufs }),
            /* @__PURE__ */ u3("span", { children: "+6 LU" })
          ] }),
          /* @__PURE__ */ u3("div", { class: "simple-scale-track", children: [
            /* @__PURE__ */ u3("i", { children: /* @__PURE__ */ u3("span", { children: ui.zoneTooQuiet }) }),
            /* @__PURE__ */ u3("i", { children: /* @__PURE__ */ u3("span", { children: ui.zoneQuiet }) }),
            /* @__PURE__ */ u3("i", { children: /* @__PURE__ */ u3("span", { children: ui.zoneGood }) }),
            /* @__PURE__ */ u3("i", { children: /* @__PURE__ */ u3("span", { children: ui.zoneLoud }) }),
            /* @__PURE__ */ u3("b", { class: "target-pin" }),
            shortPosition !== null && /* @__PURE__ */ u3("b", { class: "short-pin", style: { left: `${shortPosition}%` } }),
            longPosition !== null && /* @__PURE__ */ u3("b", { class: "long-pin", style: { left: `${longPosition}%` } })
          ] }),
          /* @__PURE__ */ u3("div", { class: "simple-marker-key", children: [
            /* @__PURE__ */ u3("span", { children: [
              /* @__PURE__ */ u3("i", { class: "short" }),
              ui.shortTerm
            ] }),
            /* @__PURE__ */ u3("span", { children: [
              /* @__PURE__ */ u3("i", { class: "long" }),
              ui.longTerm
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ u3("section", { class: "simple-metrics", children: [
        /* @__PURE__ */ u3("div", { children: [
          /* @__PURE__ */ u3("span", { children: ui.targetLufs }),
          /* @__PURE__ */ u3("strong", { children: number(profile.targetLufs) }),
          /* @__PURE__ */ u3("small", { children: profile.unit })
        ] }),
        /* @__PURE__ */ u3("div", { children: [
          /* @__PURE__ */ u3("span", { children: ui.shortTerm }),
          /* @__PURE__ */ u3("strong", { children: number(shortTerm) }),
          /* @__PURE__ */ u3("small", { children: "LUFS" })
        ] }),
        /* @__PURE__ */ u3("div", { children: [
          /* @__PURE__ */ u3("span", { children: ui.longTerm }),
          /* @__PURE__ */ u3("strong", { children: number(longTerm) }),
          /* @__PURE__ */ u3("small", { children: profile.unit })
        ] }),
        /* @__PURE__ */ u3("div", { children: [
          /* @__PURE__ */ u3("span", { children: ui.measuringFor }),
          /* @__PURE__ */ u3("strong", { class: "duration-value", children: formatTime(elapsed) }),
          /* @__PURE__ */ u3("small", { children: "H:M:S" })
        ] })
      ] })
    ] });
  }
  function App() {
    const [visible, setVisible] = d2(false);
    const [session, setSession] = d2(null);
    const [frame, setFrame] = d2(null);
    const [frames, setFrames] = d2([]);
    const [archiveFrames, setArchiveFrames] = d2([]);
    const [events, setEvents] = d2([]);
    const [view, setView] = d2("rta");
    const [settingsOpen, setSettingsOpen] = d2(false);
    const [pageMode, setPageMode] = d2(false);
    const [uiMode, setUiMode] = d2("expert");
    const [language, setLanguage] = d2("ko");
    const [compact, setCompact] = d2(innerWidth < 900);
    const [profileId, setProfileId] = d2("youtube-reference");
    const [trim, setTrim] = d2(0);
    const [monitorGain, setMonitorGain] = d2(1);
    const [dialogue, setDialogue] = d2(false);
    const [notice, setNotice] = d2("");
    const [themeId, setThemeId] = d2(DEFAULT_THEME_ID);
    const [continuousMode, setContinuousMode] = d2("linear");
    const [range, setRange] = d2(60);
    const [radarSeconds, setRadarSeconds] = d2(300);
    const [spectrogramSeconds, setSpectrogramSeconds] = d2(30);
    const [spectrogramFloor, setSpectrogramFloor] = d2(-100);
    const [spectrogramCeiling, setSpectrogramCeiling] = d2(-20);
    const [axis, setAxis] = d2("time");
    const [viewport, setViewport] = d2({ timeSpan: 60, timeEnd: null, minLu: -42, maxLu: 0, follow: true });
    const panelRef = A2(null);
    const pipRef = A2(null);
    const pageModeRef = A2(false);
    const visualizationRef = A2(null);
    const visualizationListeners = A2(/* @__PURE__ */ new Set());
    const dragging = A2(null);
    const lastMeterSequence = A2(-1);
    const lastVisualSequence = A2(-1);
    const profile = getProfile(profileId);
    const theme = getTheme(themeId);
    const ui = strings(language);
    const subscribeVisualization = q2((listener) => {
      visualizationListeners.current.add(listener);
      if (visualizationRef.current) listener(visualizationRef.current);
      return () => visualizationListeners.current.delete(listener);
    }, []);
    h2(() => {
      localStorageGet(["v4Language", "v4ThemeId", "v4ContinuousMode", "v4LinearViewport", "v4RadarSeconds", "v4SpectrogramFloor", "v4SpectrogramCeiling", "v4SpectrogramSeconds", "v4AnalysisView", "v4UiMode", "v3Language"]).then((stored) => {
        setLanguage(["ko", "en", "ja"].includes(stored.v4Language) ? stored.v4Language : stored.v3Language === "en" ? "en" : "ko");
        setThemeId(getTheme(stored.v4ThemeId).id);
        setContinuousMode(stored.v4ContinuousMode === "radar" ? "radar" : "linear");
        setUiMode(stored.v4UiMode === "simple" ? "simple" : "expert");
        if (["rta", "spectrogram", "scope", "stereo"].includes(stored.v4AnalysisView)) setView(stored.v4AnalysisView);
        if (stored.v4LinearViewport) setViewport(stored.v4LinearViewport);
        if ([60, 300, 600, 1800].includes(stored.v4RadarSeconds)) setRadarSeconds(stored.v4RadarSeconds);
        if ([15, 30, 120].includes(stored.v4SpectrogramSeconds)) setSpectrogramSeconds(stored.v4SpectrogramSeconds);
        if (Number.isFinite(stored.v4SpectrogramFloor)) setSpectrogramFloor(clamp2(stored.v4SpectrogramFloor, -120, -60));
        if (Number.isFinite(stored.v4SpectrogramCeiling)) setSpectrogramCeiling(clamp2(stored.v4SpectrogramCeiling, -40, 0));
      });
    }, []);
    h2(() => {
      if (!settingsOpen) return;
      const closeOutside = (event) => {
        const isSettings = event.composedPath().some((node) => node instanceof Element && node.hasAttribute("data-settings-ui"));
        if (!isSettings) setSettingsOpen(false);
      };
      const closeOnEscape = (event) => {
        if (event.key === "Escape") setSettingsOpen(false);
      };
      document.addEventListener("pointerdown", closeOutside, true);
      window.addEventListener("keydown", closeOnEscape);
      return () => {
        document.removeEventListener("pointerdown", closeOutside, true);
        window.removeEventListener("keydown", closeOnEscape);
      };
    }, [settingsOpen]);
    h2(() => {
      const listener = (message) => {
        if (message?.type === "overlay:open") {
          setVisible(true);
          if (message.session) {
            setSession(message.session);
            setProfileId(message.session.presetId);
            setTrim(message.session.inputGainDb ?? 0);
            setMonitorGain(message.session.monitorGain ?? 1);
            runtimeMessage({ type: "session:load", sessionId: message.session.id }).then((response) => {
              setArchiveFrames(response?.frames ?? []);
              setEvents(response?.events ?? []);
              if (response?.session) {
                setThemeId(response.session.themeId ?? themeId);
                setContinuousMode(response.session.continuousMode ?? "linear");
                setRadarSeconds(response.session.radarSeconds ?? 300);
                if (response.session.linearViewport) setViewport(response.session.linearViewport);
              }
            });
          }
        }
        if (message?.type === "overlay:error") {
          setVisible(true);
          setNotice(message.error ?? ui.startFailed);
        }
        if (message?.type === "capture:stopped") {
          setSession(null);
          setFrame(null);
          setFrames([]);
          setArchiveFrames([]);
          setEvents([]);
          visualizationRef.current = null;
          lastMeterSequence.current = -1;
          lastVisualSequence.current = -1;
          setNotice(ui.stopped);
        }
        if (message?.type === "session:split") {
          setSession(message.session);
          setFrames([]);
          setArchiveFrames([]);
          setEvents([]);
          visualizationRef.current = null;
          lastMeterSequence.current = -1;
          lastVisualSequence.current = -1;
          setNotice(message.reason === "reset" || message.reason === "trim" ? ui.measurementReset : ui.split);
        }
        if (message?.type === "session:metadata") setSession((current) => current?.id === message.session?.id ? message.session : current);
        if (message?.type === "meter:frame") {
          if (message.frame.captureEpoch !== message.session?.captureEpoch || message.frame.sequence <= lastMeterSequence.current) return;
          lastMeterSequence.current = message.frame.sequence;
          setFrame(message.frame);
          setSession((current) => {
            if (current && current.id === message.session.id && current.playback?.updatedAt === message.session.playback?.updatedAt && current.captureStatus === message.session.captureStatus) return current;
            return message.session;
          });
          setFrames((current) => [...current, message.frame].slice(-1200));
          setArchiveFrames((current) => {
            const second = Math.floor(message.frame.elapsed);
            const last = current.at(-1);
            if (last && Math.floor(last.elapsed) === second) return current;
            return [...current, message.frame].slice(-MAX_RENDER_ARCHIVE_FRAMES);
          });
        }
        if (message?.type === "visualization:frame") {
          if (session && message.frame.captureEpoch !== session.captureEpoch) return;
          if (message.frame.sequence <= lastVisualSequence.current) return;
          lastVisualSequence.current = message.frame.sequence;
          visualizationRef.current = message.frame;
          for (const listener2 of visualizationListeners.current) listener2(message.frame);
        }
        if (message?.type === "session:event") setEvents((current) => [...current, message.event].slice(-2e3));
        if (message?.type === "storage:pressure") setNotice(message.recordingStopped ? ui.storage95 : ui.storage70);
      };
      try {
        if (!extensionApiAvailable()) {
          retireExtensionContext();
          return;
        }
        chrome.runtime.onMessage.addListener(listener);
      } catch {
        retireExtensionContext();
        return;
      }
      runtimeMessage({ type: "session:get" }).then((response) => {
        if (response?.session?.videoId === parseYouTubeVideoId(location.href)) {
          setSession(response.session);
          setFrame(response.frame);
          setProfileId(response.session.presetId);
          setTrim(response.session.inputGainDb ?? 0);
          setMonitorGain(response.session.monitorGain ?? 1);
          runtimeMessage({ type: "session:load", sessionId: response.session.id }).then((loaded) => {
            setArchiveFrames(loaded?.frames ?? []);
            setEvents(loaded?.events ?? []);
          });
        }
      });
      return () => {
        try {
          chrome.runtime?.onMessage?.removeListener(listener);
        } catch {
        }
      };
    }, [language, session?.captureEpoch]);
    h2(() => {
      if (!session) return;
      let port = null;
      let heartbeat = null;
      try {
        port = chrome.runtime.connect({ name: "measurement-owner" });
        const announce = () => port?.postMessage({ type: "heartbeat", captureEpoch: session.captureEpoch });
        port.postMessage({ type: "bind", captureEpoch: session.captureEpoch });
        heartbeat = window.setInterval(announce, 2e4);
      } catch {
        retireExtensionContext();
      }
      return () => {
        if (heartbeat !== null) window.clearInterval(heartbeat);
        try {
          port?.disconnect();
        } catch {
        }
      };
    }, [session?.captureEpoch]);
    h2(() => {
      if (!session) return;
      const send = () => {
        void runtimeMessage({ type: "source:update", playback: readPlayback(dialogue) });
      };
      const timer = window.setInterval(send, 500);
      const navigate = () => window.setTimeout(send, 100);
      document.addEventListener("yt-navigate-finish", navigate);
      document.querySelector("video")?.addEventListener("loadedmetadata", send);
      send();
      return () => {
        clearInterval(timer);
        document.removeEventListener("yt-navigate-finish", navigate);
        document.querySelector("video")?.removeEventListener("loadedmetadata", send);
      };
    }, [session?.id, dialogue]);
    h2(() => {
      const onFullscreen = () => {
        const target = document.fullscreenElement ?? document.documentElement;
        if (host && host.parentElement !== target) target.append(host);
      };
      document.addEventListener("fullscreenchange", onFullscreen);
      return () => document.removeEventListener("fullscreenchange", onFullscreen);
    }, []);
    h2(() => {
      const media = matchMedia("(max-width: 900px)");
      const update = () => setCompact(media.matches);
      update();
      media.addEventListener("change", update);
      return () => media.removeEventListener("change", update);
    }, []);
    h2(() => {
      if (!session) return;
      const timer = setTimeout(() => {
        void runtimeMessage({ type: "capture:configure", options: { themeId, language, continuousMode, linearViewport: viewport, radarSeconds, uiMode } });
      }, 300);
      return () => clearTimeout(timer);
    }, [session?.id, themeId, language, continuousMode, viewport, radarSeconds, uiMode]);
    h2(() => {
      void localStorageSet({ v4AnalysisView: view, v4SpectrogramSeconds: spectrogramSeconds, v4SpectrogramFloor: spectrogramFloor, v4SpectrogramCeiling: spectrogramCeiling });
    }, [view, spectrogramSeconds, spectrogramFloor, spectrogramCeiling]);
    h2(() => {
      const doc = pipRef.current?.document;
      if (!doc) return;
      const set = (id, value) => {
        const node = doc.getElementById(id);
        if (node) node.textContent = value;
      };
      set("pip-profile", profile.shortName);
      set("pip-i", number(frame?.loudness.integrated));
      set("pip-s", number(frame?.loudness.shortTerm));
      set("pip-tp", number(frame?.peaks.maxTruePeakDb));
      doc.body.style.background = theme.colors.background;
    }, [frame, profileId, themeId]);
    h2(() => {
      let saveTimer = null;
      void localStorageGet(["v4ConsoleRect"]).then((stored) => {
        const value = stored.v4ConsoleRect;
        if (!value || typeof value !== "object" || !panelRef.current) return;
        const rect = value;
        const x2 = Number(rect.x), y3 = Number(rect.y), width = Number(rect.width), height = Number(rect.height);
        if (![x2, y3, width, height].every(Number.isFinite)) return;
        panelRef.current.style.setProperty("--x", `${Math.max(8, Math.min(innerWidth - 200, x2))}px`);
        panelRef.current.style.setProperty("--y", `${Math.max(8, Math.min(innerHeight - 100, y3))}px`);
        panelRef.current.style.width = `${Math.max(720, Math.min(innerWidth - 16, width))}px`;
        panelRef.current.style.height = `${Math.max(520, Math.min(innerHeight - 16, height))}px`;
      });
      const observer = new ResizeObserver(() => {
        if (saveTimer !== null) window.clearTimeout(saveTimer);
        saveTimer = window.setTimeout(() => saveRect(), 250);
      });
      if (panelRef.current) observer.observe(panelRef.current);
      return () => {
        observer.disconnect();
        if (saveTimer !== null) window.clearTimeout(saveTimer);
      };
    }, []);
    const saveRect = () => {
      if (pageModeRef.current) return;
      const rect = panelRef.current?.getBoundingClientRect();
      if (rect) void localStorageSet({ v4ConsoleRect: { x: rect.x, y: rect.y, width: rect.width, height: rect.height } });
    };
    const pointerDown = (event) => {
      if (pageModeRef.current || event.target.closest("button,select,input")) return;
      const rect = panelRef.current?.getBoundingClientRect();
      if (!rect) return;
      dragging.current = { x: event.clientX, y: event.clientY, left: rect.left, top: rect.top };
      event.currentTarget.setPointerCapture(event.pointerId);
    };
    const pointerMove = (event) => {
      if (!dragging.current || !panelRef.current) return;
      const x2 = Math.max(8, Math.min(innerWidth - panelRef.current.offsetWidth - 8, dragging.current.left + event.clientX - dragging.current.x));
      const y3 = Math.max(8, Math.min(innerHeight - 40, dragging.current.top + event.clientY - dragging.current.y));
      panelRef.current.style.setProperty("--x", `${x2}px`);
      panelRef.current.style.setProperty("--y", `${y3}px`);
    };
    const pointerUp = () => {
      dragging.current = null;
      saveRect();
    };
    const togglePageMode = () => {
      const next = !pageModeRef.current;
      if (next) saveRect();
      pageModeRef.current = next;
      setPageMode(next);
      setSettingsOpen(false);
    };
    const configure = async (nextProfile = profileId, nextTrim = trim, nextMonitor = monitorGain) => {
      setProfileId(nextProfile);
      setTrim(nextTrim);
      setMonitorGain(nextMonitor);
      await runtimeMessage({ type: "capture:configure", options: { presetId: nextProfile, inputGainDb: nextTrim, monitorGain: nextMonitor } });
    };
    const stop = async () => {
      await runtimeMessage({ type: "capture:stop" });
      setVisible(false);
    };
    const reset = async () => {
      await runtimeMessage({ type: "capture:reset" });
      setFrames([]);
      setArchiveFrames([]);
      setEvents([]);
      visualizationRef.current = null;
    };
    const markDialogue = () => {
      const next = !dialogue;
      setDialogue(next);
      void runtimeMessage({ type: "session:event", event: { type: "dialogue", severity: "info", label: next ? ui.dialogueStarted : ui.dialogueEnded } });
    };
    const setQuickRange = (next) => {
      setRange(next);
      setViewport((current) => ({ ...current, timeSpan: next, timeEnd: null, follow: true }));
    };
    const adjustZoom = (factor) => setViewport((current) => {
      if (axis === "lu") {
        const span2 = current.maxLu - current.minLu;
        const next = clamp2(span2 * factor, 6, 73);
        const center = (current.maxLu + current.minLu) / 2;
        let min = center - next / 2, max = center + next / 2;
        if (max > 3) {
          min -= max - 3;
          max = 3;
        }
        if (min < -70) {
          max += -70 - min;
          min = -70;
        }
        return { ...current, minLu: min, maxLu: max };
      }
      const latest = archiveFrames.at(-1)?.elapsed ?? frames.at(-1)?.elapsed ?? 2;
      const earliest = archiveFrames[0]?.elapsed ?? frames[0]?.elapsed ?? 0;
      const available = Math.max(2, latest - earliest);
      const span = current.timeSpan === Infinity ? available : current.timeSpan;
      return { ...current, timeSpan: clamp2(span * factor, 2, available), timeEnd: null, follow: true };
    });
    const fitView = () => setViewport({ timeSpan: range, timeEnd: null, minLu: profile.scaleMin, maxLu: profile.scaleMax, follow: true });
    const exportSession = async (kind) => {
      if (!session) return;
      const response = await runtimeMessage({ type: "session:load", sessionId: session.id });
      if (!response?.session) return;
      const record = response.session;
      const name = `loudness-${record.videoId}-${Date.now()}`;
      if (kind === "csv") downloadText(`${name}.csv`, "text/csv", sessionCsv(response.frames));
      if (kind === "json") downloadText(`${name}.json`, "application/json", JSON.stringify({ schemaVersion: 2, ...response }, null, 2));
      if (kind === "html") {
        const fontDataUrl = await reportFontDataUrl();
        downloadText(`${name}.html`, "text/html", sessionHtml(record, response.frames, response.events, theme, language, fontDataUrl));
      }
    };
    const openPip = async () => {
      if (!window.documentPictureInPicture) {
        setNotice(ui.pipUnavailable);
        return;
      }
      const pip = await window.documentPictureInPicture.requestWindow({ width: 440, height: 260 });
      const c3 = theme.colors;
      pip.document.body.innerHTML = `<style>@font-face{font-family:"Pretendard Variable";src:url('${runtimeUrl("dist/assets/PretendardVariable.woff2")}') format("woff2");font-style:normal;font-weight:45 920;font-display:swap}body{margin:0;background:${c3.background};color:${c3.text};font-family:"Pretendard Variable",Pretendard,sans-serif;display:grid;grid-template-rows:38px 1fr}header{padding:10px;border-bottom:1px solid ${c3.border};color:${c3.textMuted};font-size:11px}main{display:grid;grid-template-columns:1.5fr 1fr;gap:1px;background:${c3.border}.m,.s{background:${c3.surface};padding:16px}.m span,.s small{display:block;color:${c3.textMuted};font-size:10px}.m strong{display:block;color:${c3.integrated};font-size:54px;margin-top:10px}.s{display:grid;align-content:center}.s strong{font-size:25px}</style><header>LOUDNESS CONSOLE \xB7 <span id="pip-profile">${profile.shortName}</span></header><main><div class=m><span>${ui.integrated.toUpperCase()}</span><strong id="pip-i">${number(frame?.loudness.integrated)}</strong><small>${profile.unit}</small></div><div class=s><small>${ui.shortTerm.toUpperCase()}</small><strong id="pip-s">${number(frame?.loudness.shortTerm)}</strong><small>${ui.truePeak.toUpperCase()} ${ui.maximum.toUpperCase()}</small><strong id="pip-tp">${number(frame?.peaks.maxTruePeakDb)}</strong></div></main>`;
      pipRef.current = pip;
      pip.addEventListener("pagehide", () => {
        if (pipRef.current === pip) pipRef.current = null;
      }, { once: true });
    };
    const activeIntegrated = profile.method === "dialogue-anchor" ? frame?.loudness.dialogueIntegrated : frame?.loudness.integrated;
    const delta = profile.targetLufs !== null && activeIntegrated !== null && activeIntegrated !== void 0 ? activeIntegrated - profile.targetLufs : null;
    const complianceState = frame?.config.complianceState === "channel-map-unknown" ? "channel-map-unknown" : frame?.config.complianceState === "adjusted" ? "adjusted" : profile.method === "dialogue-anchor" && !frame?.loudness.dialogueComplete ? "incomplete" : frame?.flags.overTruePeak ? "true-peak-fail" : frame?.flags.aboveTarget || frame?.flags.belowTarget ? "outside-target" : "nominal";
    const complianceLabels = { "channel-map-unknown": ui.channelMapUnknown, adjusted: ui.adjusted, incomplete: ui.incomplete, "true-peak-fail": ui.truePeakFail, "outside-target": ui.outsideTarget, nominal: ui.nominal };
    const compliance = complianceLabels[complianceState];
    const complianceClass = complianceState === "true-peak-fail" ? "error" : complianceState === "nominal" ? "" : "warn";
    const playback = session?.playback;
    const sourceTitle = playback?.title || session?.title || ui.sourceFallback;
    const timeLabel = playback?.isLive ? `${new Date(frame?.timestamp ?? Date.now()).toLocaleTimeString(locale(language), { hour12: false })} \xB7 ${formatTime(frame?.elapsed)} \xB7 DVR -${number(playback.dvrOffset, 1)}s` : `${formatTime(playback?.currentTime)} / ${formatTime(playback?.duration)}`;
    const groups = T2(() => ({ standard: PROFILES.filter((item) => item.category === "standard" || item.category === "measurement"), platform: PROFILES.filter((item) => item.category === "platform"), calibration: PROFILES.filter((item) => item.category === "calibration") }), []);
    const analysisViews = compact ? [["rta", "RTA"], ["spectrogram", "Spectrogram"], ["scope", "Scope"], ["stereo", "Stereo"]] : [["rta", "RTA"], ["spectrogram", "Spectrogram"], ["scope", "Scope"]];
    const linearFrames = viewport.timeSpan === Infinity || viewport.timeSpan > 120 ? archiveFrames : frames;
    const radarFrames = archiveFrames.length ? archiveFrames : frames;
    const analysisHelp = view === "spectrogram" ? { label: "Spectrogram", text: ui.spectrogramHelp } : view === "scope" ? { label: "Scope", text: ui.scopeHelp } : view === "stereo" ? { label: ui.stereo, text: ui.stereoHelp } : { label: "RTA", text: ui.rtaHelp };
    return /* @__PURE__ */ u3("div", { ref: panelRef, class: `console ${visible ? "" : "hidden"} ${pageMode ? "full-page" : ""}`, "data-theme": themeId, style: themeVariables(theme), children: [
      /* @__PURE__ */ u3("header", { class: "titlebar", onPointerDown: pointerDown, onPointerMove: pointerMove, onPointerUp: pointerUp, children: [
        /* @__PURE__ */ u3("span", { class: "brand", title: PRODUCT_NAME, children: PRODUCT_NAME }),
        /* @__PURE__ */ u3("span", { class: "version", children: PRODUCT_VERSION_LABEL }),
        /* @__PURE__ */ u3("div", { class: "ui-mode-switch", role: "group", "aria-label": ui.displayMode, children: [
          /* @__PURE__ */ u3("button", { class: uiMode === "simple" ? "active" : "", onClick: () => setUiMode("simple"), children: [
            /* @__PURE__ */ u3(Gauge, { size: 12 }),
            ui.simpleMode
          ] }),
          /* @__PURE__ */ u3("button", { class: uiMode === "expert" ? "active" : "", onClick: () => setUiMode("expert"), children: [
            /* @__PURE__ */ u3(Activity, { size: 12 }),
            ui.expertMode
          ] })
        ] }),
        /* @__PURE__ */ u3("span", { class: "spacer" }),
        /* @__PURE__ */ u3("span", { class: "status", children: [
          /* @__PURE__ */ u3("i", { class: "status-dot" }),
          session ? ui.capturing : ui.standby
        ] }),
        /* @__PURE__ */ u3(ShortcutHelp, { ui }),
        /* @__PURE__ */ u3("button", { class: `icon-button ${dialogue ? "dialogue-on" : ""}`, title: ui.dialogueAnchor, "aria-label": ui.dialogueAnchor, onClick: markDialogue, children: /* @__PURE__ */ u3(MessageSquare, { size: 15 }) }),
        /* @__PURE__ */ u3("button", { class: "icon-button", title: ui.meterPip, "aria-label": ui.meterPip, onClick: openPip, children: /* @__PURE__ */ u3(PictureInPicture2, { size: 15 }) }),
        /* @__PURE__ */ u3("button", { class: `icon-button ${pageMode ? "active" : ""}`, title: pageMode ? ui.windowView : ui.fullPage, "aria-label": pageMode ? ui.windowView : ui.fullPage, onClick: togglePageMode, children: pageMode ? /* @__PURE__ */ u3(Minimize2, { size: 15 }) : /* @__PURE__ */ u3(Maximize2, { size: 15 }) }),
        /* @__PURE__ */ u3("button", { class: "icon-button", title: ui.resetMeasurement, "aria-label": ui.resetMeasurement, onClick: reset, children: /* @__PURE__ */ u3(RotateCcw, { size: 15 }) }),
        /* @__PURE__ */ u3("button", { class: "icon-button", "data-settings-ui": true, title: ui.settings, "aria-label": ui.settings, onClick: () => setSettingsOpen(!settingsOpen), children: /* @__PURE__ */ u3(Settings, { size: 15 }) }),
        /* @__PURE__ */ u3("button", { class: "icon-button stop-button", title: ui.stopMeasurement, "aria-label": ui.stopMeasurement, onClick: stop, children: /* @__PURE__ */ u3(CircleStop, { size: 17 }) }),
        /* @__PURE__ */ u3("button", { class: "icon-button", title: ui.hideConsole, "aria-label": ui.hideConsole, onClick: () => setVisible(false), children: /* @__PURE__ */ u3(X, { size: 16 }) }),
        settingsOpen && /* @__PURE__ */ u3("div", { class: "settings-pop", "data-settings-ui": true, children: [
          /* @__PURE__ */ u3("h3", { children: ui.settings }),
          /* @__PURE__ */ u3("div", { class: "field", children: [
            /* @__PURE__ */ u3("label", { children: ui.trim }),
            /* @__PURE__ */ u3("input", { type: "number", min: "-24", max: "24", step: "0.1", value: trim, onChange: (event) => configure(profileId, clamp2(Number(event.currentTarget.value), -24, 24), monitorGain) })
          ] }),
          /* @__PURE__ */ u3("div", { class: "field monitor-field", children: [
            /* @__PURE__ */ u3("label", { children: ui.monitor }),
            /* @__PURE__ */ u3("div", { children: [
              /* @__PURE__ */ u3("input", { type: "range", min: "0", max: "1", step: "0.01", value: monitorGain, onInput: (event) => configure(profileId, trim, Number(event.currentTarget.value)) }),
              /* @__PURE__ */ u3("output", { children: [
                Math.round(monitorGain * 100),
                "%"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ u3("div", { class: "field", children: [
            /* @__PURE__ */ u3("label", { children: ui.vuReference }),
            /* @__PURE__ */ u3("input", { value: `${profile.vuReferenceDbfs} dBFS`, disabled: true })
          ] }),
          /* @__PURE__ */ u3("div", { class: "field", children: [
            /* @__PURE__ */ u3("label", { children: ui.spectrumFloor }),
            /* @__PURE__ */ u3("input", { type: "number", min: "-120", max: "-60", step: "1", value: spectrogramFloor, onChange: (event) => setSpectrogramFloor(clamp2(Number(event.currentTarget.value), -120, -60)) })
          ] }),
          /* @__PURE__ */ u3("div", { class: "field", children: [
            /* @__PURE__ */ u3("label", { children: ui.spectrumCeiling }),
            /* @__PURE__ */ u3("input", { type: "number", min: "-40", max: "0", step: "1", value: spectrogramCeiling, onChange: (event) => setSpectrogramCeiling(clamp2(Number(event.currentTarget.value), -40, 0)) })
          ] }),
          /* @__PURE__ */ u3("div", { class: "theme-field", children: [
            /* @__PURE__ */ u3("label", { children: ui.theme }),
            /* @__PURE__ */ u3("div", { class: "theme-options", children: THEMES.map((item) => /* @__PURE__ */ u3("button", { class: themeId === item.id ? "active" : "", title: item.name, onClick: () => setThemeId(item.id), children: [
              /* @__PURE__ */ u3("span", { children: [item.colors.shortTerm, item.colors.integrated, item.colors.program, item.colors.error].map((color) => /* @__PURE__ */ u3("i", { style: { background: color } })) }),
              /* @__PURE__ */ u3("b", { children: item.name })
            ] })) })
          ] }),
          /* @__PURE__ */ u3("div", { class: "field", children: [
            /* @__PURE__ */ u3("label", { for: "console-language", children: ui.language }),
            /* @__PURE__ */ u3("div", { class: "language-select", children: [
              /* @__PURE__ */ u3(Languages, { size: 14 }),
              /* @__PURE__ */ u3("select", { id: "console-language", value: language, "aria-label": ui.language, onChange: (event) => setLanguage(event.currentTarget.value), children: [
                /* @__PURE__ */ u3("option", { value: "ko", children: "\uD55C\uAD6D\uC5B4" }),
                /* @__PURE__ */ u3("option", { value: "en", children: "English" }),
                /* @__PURE__ */ u3("option", { value: "ja", children: "\u65E5\u672C\u8A9E" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ u3("div", { class: "field", children: [
            /* @__PURE__ */ u3("label", { children: ui.export }),
            /* @__PURE__ */ u3("div", { class: "export-buttons", children: [
              /* @__PURE__ */ u3("button", { title: ui.htmlReport, "aria-label": ui.htmlReport, onClick: () => exportSession("html"), children: /* @__PURE__ */ u3(Download, { size: 14 }) }),
              /* @__PURE__ */ u3("button", { title: "CSV", onClick: () => exportSession("csv"), children: "CSV" }),
              /* @__PURE__ */ u3("button", { title: "JSON", onClick: () => exportSession("json"), children: "JSON" })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ u3("div", { class: `sourcebar ${uiMode === "simple" ? "simple-sourcebar" : ""}`, children: [
        /* @__PURE__ */ u3("div", { class: "source", children: [
          /* @__PURE__ */ u3("span", { class: `badge ${playback?.isLive ? "live" : ""}`, children: playback?.isLive ? "LIVE" : ui.video.toUpperCase() }),
          /* @__PURE__ */ u3("strong", { title: sourceTitle, children: sourceTitle })
        ] }),
        uiMode === "expert" && /* @__PURE__ */ u3("span", { class: "timecode", children: timeLabel }),
        uiMode === "expert" && /* @__PURE__ */ u3("span", { class: `badge trim ${trim !== 0 ? "trim-badge" : ""}`, children: [
          "TRIM ",
          trim >= 0 ? "+" : "",
          trim.toFixed(1)
        ] }),
        /* @__PURE__ */ u3("select", { class: "profile-select", value: profileId, onChange: (event) => configure(event.currentTarget.value, trim, monitorGain), children: [
          /* @__PURE__ */ u3("optgroup", { label: ui.standards, children: groups.standard.map((item) => /* @__PURE__ */ u3("option", { value: item.id, children: item.shortName })) }),
          /* @__PURE__ */ u3("optgroup", { label: ui.platform, children: groups.platform.map((item) => /* @__PURE__ */ u3("option", { value: item.id, children: item.shortName })) }),
          /* @__PURE__ */ u3("optgroup", { label: ui.calibration, children: groups.calibration.map((item) => /* @__PURE__ */ u3("option", { value: item.id, children: item.shortName })) })
        ] })
      ] }),
      uiMode === "simple" ? /* @__PURE__ */ u3(SimpleConsole, { frame, profile, ui }) : /* @__PURE__ */ u3("main", { class: "workspace", children: [
        /* @__PURE__ */ u3("section", { class: "panel continuous has-help", children: [
          /* @__PURE__ */ u3("div", { class: "panel-head continuous-head", children: [
            /* @__PURE__ */ u3("strong", { children: ui.continuous }),
            /* @__PURE__ */ u3(MeterHelp, { id: "continuous-help", label: ui.continuous, text: ui.continuousHelp, helpLabel: ui.help }),
            /* @__PURE__ */ u3("span", { children: profile.targetLufs === null ? ui.measureOnly.toUpperCase() : `${ui.target.toUpperCase()} ${profile.targetLufs} ${profile.unit}` }),
            /* @__PURE__ */ u3("div", { class: "mode-tabs", children: [
              /* @__PURE__ */ u3("button", { class: continuousMode === "linear" ? "active" : "", onClick: () => setContinuousMode("linear"), children: ui.linear }),
              /* @__PURE__ */ u3("button", { class: continuousMode === "radar" ? "active" : "", onClick: () => setContinuousMode("radar"), children: ui.radar })
            ] }),
            continuousMode === "linear" ? /* @__PURE__ */ u3(S, { children: [
              /* @__PURE__ */ u3("div", { class: "axis-tabs", children: [
                /* @__PURE__ */ u3("button", { class: axis === "time" ? "active" : "", onClick: () => setAxis("time"), children: ui.timeAxis }),
                /* @__PURE__ */ u3("button", { class: axis === "lu" ? "active" : "", onClick: () => setAxis("lu"), children: ui.loudnessAxis })
              ] }),
              /* @__PURE__ */ u3("div", { class: "graph-tools", children: [
                /* @__PURE__ */ u3("button", { title: ui.zoomOut, "aria-label": ui.zoomOut, onClick: () => adjustZoom(1.35), children: /* @__PURE__ */ u3(Minus, { size: 13 }) }),
                /* @__PURE__ */ u3("button", { title: ui.zoomIn, "aria-label": ui.zoomIn, onClick: () => adjustZoom(0.74), children: /* @__PURE__ */ u3(Plus, { size: 13 }) }),
                /* @__PURE__ */ u3("button", { title: ui.fit, "aria-label": ui.fit, onClick: fitView, children: /* @__PURE__ */ u3(Maximize2, { size: 13 }) }),
                /* @__PURE__ */ u3("button", { class: viewport.follow ? "active" : "", title: ui.follow, onClick: () => setViewport((current) => ({ ...current, timeEnd: null, follow: true })), children: [
                  /* @__PURE__ */ u3(Radio, { size: 13 }),
                  /* @__PURE__ */ u3("span", { children: "LIVE" })
                ] })
              ] }),
              /* @__PURE__ */ u3("div", { class: "range-tabs", children: [[10, "10s"], [60, "1m"], [600, "10m"], [Infinity, ui.full]].map(([value, label]) => /* @__PURE__ */ u3("button", { class: range === value ? "active" : "", onClick: () => setQuickRange(value), children: label })) })
            ] }) : /* @__PURE__ */ u3("div", { class: "range-tabs radar-range", children: [[60, "1m"], [300, "5m"], [600, "10m"], [1800, "30m"]].map(([value, label]) => /* @__PURE__ */ u3("button", { class: radarSeconds === value ? "active" : "", onClick: () => setRadarSeconds(value), children: label })) })
          ] }),
          continuousMode === "linear" ? /* @__PURE__ */ u3(LinearCanvas, { frames: linearFrames, events, profile, viewport, setViewport, theme }) : /* @__PURE__ */ u3(RadarCanvas, { frames: radarFrames, events, profile, seconds: radarSeconds, theme }),
          /* @__PURE__ */ u3("div", { class: "legend", children: [
            /* @__PURE__ */ u3("div", { class: "legend-item m", children: [
              /* @__PURE__ */ u3("i", {}),
              /* @__PURE__ */ u3("span", { children: "M" }),
              /* @__PURE__ */ u3("strong", { children: number(frame?.loudness.momentary) })
            ] }),
            /* @__PURE__ */ u3("div", { class: "legend-item s", children: [
              /* @__PURE__ */ u3("i", {}),
              /* @__PURE__ */ u3("span", { children: "S" }),
              /* @__PURE__ */ u3("strong", { children: number(frame?.loudness.shortTerm) })
            ] }),
            /* @__PURE__ */ u3("div", { class: "legend-item i", children: [
              /* @__PURE__ */ u3("i", {}),
              /* @__PURE__ */ u3("span", { children: [
                "I \xB7 ",
                ui.all.toUpperCase()
              ] }),
              /* @__PURE__ */ u3("strong", { children: number(frame?.loudness.integrated) })
            ] }),
            /* @__PURE__ */ u3("div", { class: "legend-item p", children: [
              /* @__PURE__ */ u3("i", {}),
              /* @__PURE__ */ u3("span", { children: [
                "I \xB7 ",
                ui.program.toUpperCase()
              ] }),
              /* @__PURE__ */ u3("strong", { children: frame?.loudness.programComplete ? number(frame?.loudness.programIntegrated) : ui.incompleteShort })
            ] }),
            /* @__PURE__ */ u3("div", { class: "legend-item d", children: [
              /* @__PURE__ */ u3("i", {}),
              /* @__PURE__ */ u3("span", { children: [
                "I \xB7 ",
                ui.dialogue.toUpperCase()
              ] }),
              /* @__PURE__ */ u3("strong", { children: number(frame?.loudness.dialogueIntegrated) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ u3("section", { class: "panel master has-help", children: [
          /* @__PURE__ */ u3("div", { class: "master-title", children: [
            /* @__PURE__ */ u3("span", { children: ui.programme }),
            /* @__PURE__ */ u3(MeterHelp, { id: "programme-help", label: ui.programme, text: ui.programmeHelp, helpLabel: ui.help })
          ] }),
          /* @__PURE__ */ u3("div", { class: "master-value", children: [
            /* @__PURE__ */ u3("strong", { children: number(activeIntegrated) }),
            /* @__PURE__ */ u3("small", { children: profile.unit })
          ] }),
          /* @__PURE__ */ u3("div", { class: "master-stack", children: [
            /* @__PURE__ */ u3("div", { class: "metric-row", children: [
              /* @__PURE__ */ u3("span", { children: ui.targetDelta }),
              /* @__PURE__ */ u3("strong", { children: delta === null ? "--.-" : `${delta >= 0 ? "+" : ""}${delta.toFixed(1)}` })
            ] }),
            /* @__PURE__ */ u3("div", { class: "metric-row", children: [
              /* @__PURE__ */ u3("span", { children: ui.range }),
              /* @__PURE__ */ u3("strong", { children: number(frame?.loudness.range) })
            ] }),
            /* @__PURE__ */ u3("div", { class: "metric-row", children: [
              /* @__PURE__ */ u3("span", { children: "PLR / PSR" }),
              /* @__PURE__ */ u3("strong", { children: [
                number(frame?.dynamics.plr),
                " / ",
                number(frame?.dynamics.psr)
              ] })
            ] }),
            /* @__PURE__ */ u3("div", { class: "metric-row", children: [
              /* @__PURE__ */ u3("span", { children: ui.events }),
              /* @__PURE__ */ u3("strong", { children: events.length })
            ] })
          ] }),
          /* @__PURE__ */ u3("div", { class: `compliance ${complianceClass}`, children: [
            /* @__PURE__ */ u3("div", { class: "compliance-label", children: [
              /* @__PURE__ */ u3("span", { children: profile.advisory ? ui.referenceLabel : ui.complianceLabel }),
              /* @__PURE__ */ u3(MeterHelp, { id: "compliance-help", label: profile.advisory ? ui.referenceLabel : ui.complianceLabel, text: ui.complianceHelp, helpLabel: ui.help })
            ] }),
            /* @__PURE__ */ u3("strong", { children: compliance })
          ] })
        ] }),
        /* @__PURE__ */ u3("section", { class: "panel peak-panel has-help", children: [
          /* @__PURE__ */ u3("div", { class: "panel-head", children: [
            /* @__PURE__ */ u3("strong", { children: ui.truePeak }),
            /* @__PURE__ */ u3(MeterHelp, { id: "true-peak-help", label: ui.truePeak, text: ui.truePeakHelp, helpLabel: ui.help })
          ] }),
          /* @__PURE__ */ u3("div", { class: "peak-grid", children: [
            /* @__PURE__ */ u3(TruePeakChannel, { label: "L", value: frame?.stereo.leftTruePeakDb }),
            /* @__PURE__ */ u3(TruePeakChannel, { label: "R", value: frame?.stereo.rightTruePeakDb })
          ] }),
          /* @__PURE__ */ u3("div", { class: "peak-readout", children: [
            /* @__PURE__ */ u3("div", { children: [
              /* @__PURE__ */ u3("span", { children: ui.current.toUpperCase() }),
              /* @__PURE__ */ u3("strong", { children: number(frame?.peaks.truePeakDb) })
            ] }),
            /* @__PURE__ */ u3("div", { children: [
              /* @__PURE__ */ u3("span", { children: ui.maximum.toUpperCase() }),
              /* @__PURE__ */ u3("strong", { children: number(frame?.peaks.maxTruePeakDb) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ u3("section", { class: "panel analysis has-help", children: [
          /* @__PURE__ */ u3("div", { class: "panel-head", children: [
            /* @__PURE__ */ u3("strong", { children: ui.analysis }),
            /* @__PURE__ */ u3(MeterHelp, { id: `analysis-${view}-help`, label: analysisHelp.label, text: analysisHelp.text, helpLabel: ui.help }),
            view === "spectrogram" && /* @__PURE__ */ u3("div", { class: "range-tabs spectrogram-range", children: [[15, "15s"], [30, "30s"], [120, "2m"]].map(([value, label]) => /* @__PURE__ */ u3("button", { class: spectrogramSeconds === value ? "active" : "", onClick: () => setSpectrogramSeconds(value), children: label })) }),
            /* @__PURE__ */ u3("div", { class: "view-tabs", children: analysisViews.map(([id, label]) => /* @__PURE__ */ u3("button", { class: view === id ? "active" : "", onClick: () => setView(id), children: label })) })
          ] }),
          view === "stereo" ? /* @__PURE__ */ u3("div", { class: "compact-stereo", children: [
            /* @__PURE__ */ u3(StereoCanvas, { subscribe: subscribeVisualization, theme }),
            /* @__PURE__ */ u3("div", { class: "compact-stereo-stats", children: [
              /* @__PURE__ */ u3("span", { children: [
                "CORR ",
                /* @__PURE__ */ u3("strong", { children: number(frame?.stereo.correlation, 2) })
              ] }),
              /* @__PURE__ */ u3("span", { children: [
                "WIDTH ",
                /* @__PURE__ */ u3("strong", { children: number(frame?.stereo.width, 2) })
              ] }),
              /* @__PURE__ */ u3("span", { children: [
                "BAL ",
                /* @__PURE__ */ u3("strong", { children: number(frame?.stereo.balanceDb) })
              ] })
            ] })
          ] }) : /* @__PURE__ */ u3(CanvasPanel, { kind: view, subscribe: subscribeVisualization, spectrogramSeconds, spectrogramFloor, spectrogramCeiling, theme, sessionId: session?.id })
        ] }),
        /* @__PURE__ */ u3("section", { class: "panel stereo has-help", children: [
          /* @__PURE__ */ u3("div", { class: "panel-head", children: [
            /* @__PURE__ */ u3("strong", { children: ui.stereo }),
            /* @__PURE__ */ u3(MeterHelp, { id: "stereo-help", label: ui.stereo, text: ui.stereoHelp, helpLabel: ui.help }),
            /* @__PURE__ */ u3("span", { children: "L / R \xB7 M / S" })
          ] }),
          /* @__PURE__ */ u3(StereoCanvas, { subscribe: subscribeVisualization, theme }),
          /* @__PURE__ */ u3("div", { class: "stereo-stats", children: [
            /* @__PURE__ */ u3("div", { children: [
              /* @__PURE__ */ u3("span", { children: "CORRELATION" }),
              /* @__PURE__ */ u3("strong", { children: number(frame?.stereo.correlation, 2) })
            ] }),
            /* @__PURE__ */ u3("div", { children: [
              /* @__PURE__ */ u3("span", { children: "WIDTH" }),
              /* @__PURE__ */ u3("strong", { children: number(frame?.stereo.width, 2) })
            ] }),
            /* @__PURE__ */ u3("div", { children: [
              /* @__PURE__ */ u3("span", { children: "BALANCE" }),
              /* @__PURE__ */ u3("strong", { children: number(frame?.stereo.balanceDb) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ u3("section", { class: "panel dynamics has-help", children: [
          /* @__PURE__ */ u3("h3", { children: [
            /* @__PURE__ */ u3("span", { children: "RMS / VU \xB7 L/R" }),
            /* @__PURE__ */ u3(MeterHelp, { id: "lr-help", label: "L/R", text: ui.lrHelp, helpLabel: ui.help })
          ] }),
          /* @__PURE__ */ u3(DynamicsRail, { kind: "rms", values: frame?.dynamics.perChannelRmsDb, overall: frame?.dynamics.rmsDb, helpText: ui.rmsHelp, helpLabel: ui.help }),
          /* @__PURE__ */ u3(DynamicsRail, { kind: "vu", values: frame?.dynamics.perChannelVu, overall: frame?.dynamics.vu, helpText: ui.vuHelp, helpLabel: ui.help }),
          /* @__PURE__ */ u3("div", { class: "dynamic-pairs", children: [
            /* @__PURE__ */ u3("div", { children: [
              /* @__PURE__ */ u3("span", { children: "MID" }),
              /* @__PURE__ */ u3("strong", { children: number(frame?.stereo.midDb) })
            ] }),
            /* @__PURE__ */ u3("div", { children: [
              /* @__PURE__ */ u3("span", { children: "SIDE" }),
              /* @__PURE__ */ u3("strong", { children: number(frame?.stereo.sideDb) })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ u3("footer", { class: `footer ${uiMode === "simple" ? "simple-footer" : ""}`, children: [
        uiMode === "expert" && /* @__PURE__ */ u3("span", { children: [
          profile.document,
          " \xB7 ",
          profile.revision,
          " \xB7 ",
          profile.verifiedAt
        ] }),
        uiMode === "expert" && /* @__PURE__ */ u3("span", { children: [
          frame?.config.channelCount ?? 2,
          " CH / ",
          ((frame?.sampleRate ?? 48e3) / 1e3).toFixed(1),
          " kHz"
        ] }),
        notice && /* @__PURE__ */ u3("span", { class: "alert", children: notice }),
        /* @__PURE__ */ u3("a", { class: "copyright", href: REPOSITORY_URL, target: "_blank", rel: "noopener noreferrer", title: "GitHub", children: COPYRIGHT_NOTICE }),
        /* @__PURE__ */ u3("span", { class: "privacy", children: ui.local })
      ] })
    ] });
  }
  function StereoCanvas({ subscribe, theme }) {
    const ref = A2(null);
    h2(() => {
      let animation = 0;
      let latest = null;
      const unsubscribe = subscribe((frame) => {
        latest = frame;
        if (!animation) animation = requestAnimationFrame(() => {
          animation = 0;
          if (ref.current) drawStereo(ref.current, latest, theme);
        });
      });
      return () => {
        unsubscribe();
        if (animation) cancelAnimationFrame(animation);
      };
    }, [subscribe, theme]);
    return /* @__PURE__ */ u3("canvas", { class: "canvas", ref });
  }
  var style = document.createElement("style");
  style.textContent = CONSOLE_STYLES.replace("__FONT_URL__", runtimeUrl("dist/assets/PretendardVariable.woff2"));
  shadow.append(style);
  var mount = document.createElement("div");
  shadow.append(mount);
  R(/* @__PURE__ */ u3(App, {}), mount);
  retireCallback = () => R(null, mount);
})();
