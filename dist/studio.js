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
    var s3, h3, p3, v3, y3, d3, _2, k3, x2, M, I2, P2, A2, H2, T3, j3, F2 = u4.type;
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
        if (p3.context = P2, p3.props = x2, p3.__P = n2, p3.__e = false, A2 = l.__r, H2 = 0, M) p3.state = p3.__s, p3.__d = false, A2 && A2(u4), s3 = p3.render(p3.props, p3.state, p3.context), w.push.apply(p3.__h, p3._sb), p3._sb = [];
        else do {
          p3.__d = false, A2 && A2(u4), s3 = p3.render(p3.props, p3.state, p3.context), p3.state = p3.__s;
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
  function T2(n2, r3) {
    var u4 = s2(t2++, 7);
    return C2(u4.__H, r3) && (u4.__ = n2(), u4.__H = r3, u4.__h = n2), u4.__;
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

  // node_modules/lucide-preact/dist/esm/icons/external-link.js
  var ExternalLink = createLucideIcon("ExternalLink", [
    ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
    ["path", { d: "M10 14 21 3", key: "gplh6r" }],
    ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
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

  // node_modules/lucide-preact/dist/esm/icons/play.js
  var Play = createLucideIcon("Play", [
    ["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]
  ]);

  // node_modules/lucide-preact/dist/esm/icons/radio.js
  var Radio = createLucideIcon("Radio", [
    ["path", { d: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9", key: "1vaf9d" }],
    ["path", { d: "M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5", key: "u1ii0m" }],
    ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
    ["path", { d: "M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5", key: "1j5fej" }],
    ["path", { d: "M19.1 4.9C23 8.8 23 15.1 19.1 19", key: "10b0cb" }]
  ]);

  // node_modules/lucide-preact/dist/esm/icons/trash-2.js
  var Trash2 = createLucideIcon("Trash2", [
    ["path", { d: "M3 6h18", key: "d0wm0j" }],
    ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
    ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
    ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
    ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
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
  var PRODUCT_VERSION_LABEL = "V1.0 beta";
  var COPYRIGHT_NOTICE = "\xA9 2026 Lee Soda";
  var REPOSITORY_URL = "https://github.com/lee-soda/loudness-console-for-youtube";
  var INDEPENDENCE_NOTICE = "Independent project. Not affiliated with or endorsed by YouTube or Google.";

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

  // src/v3/studio.tsx
  function fixed(value) {
    return Number.isFinite(value) ? Number(value).toFixed(1) : "--.-";
  }
  function duration(session) {
    return session.frames.at(-1)?.elapsed ?? session.session.summary?.elapsed ?? 0;
  }
  function formatDuration(value) {
    const seconds = Math.max(0, Math.floor(value));
    return `${String(Math.floor(seconds / 3600)).padStart(2, "0")}:${String(Math.floor(seconds / 60) % 60).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  }
  async function runtimeMessage(message) {
    try {
      return chrome.runtime?.id ? await chrome.runtime.sendMessage(message) : void 0;
    } catch {
      return void 0;
    }
  }
  async function localStorageGet(keys) {
    try {
      return chrome.runtime?.id && chrome.storage?.local ? await chrome.storage.local.get(keys) : {};
    } catch {
      return {};
    }
  }
  async function localStorageSet(values) {
    try {
      if (chrome.runtime?.id && chrome.storage?.local) await chrome.storage.local.set(values);
    } catch {
    }
  }
  function CompareChart({ sessions, colors, empty, label, axisLabel }) {
    if (!sessions.length) return /* @__PURE__ */ u3("div", { class: "compare-empty", children: empty });
    const width = 1e3, height = 270, left = 44, bottom = height - 25, min = -48, max = 0;
    const path = (loaded) => {
      const frames = loaded.frames.filter((frame) => frame.loudness.shortTerm !== null);
      const end = Math.max(1, frames.at(-1)?.elapsed ?? 1);
      return frames.map((frame, index) => {
        const x2 = left + frame.elapsed / end * (width - left - 8);
        const y3 = bottom - (frame.loudness.shortTerm - min) / (max - min) * (bottom - 8);
        return `${index ? "L" : "M"}${x2.toFixed(1)} ${Math.max(8, Math.min(bottom, y3)).toFixed(1)}`;
      }).join(" ");
    };
    return /* @__PURE__ */ u3("svg", { class: "compare-chart", viewBox: `0 0 ${width} ${height}`, role: "img", "aria-label": label, children: [
      /* @__PURE__ */ u3("rect", { width, height }),
      [-42, -36, -30, -24, -18, -12, -6].map((lu) => /* @__PURE__ */ u3("g", { children: [
        /* @__PURE__ */ u3("line", { x1: left, y1: bottom - (lu - min) / (max - min) * (bottom - 8), x2: width - 8, y2: bottom - (lu - min) / (max - min) * (bottom - 8) }),
        /* @__PURE__ */ u3("text", { x: left - 8, y: bottom - (lu - min) / (max - min) * (bottom - 8) + 3, children: lu })
      ] })),
      sessions.map((loaded, index) => /* @__PURE__ */ u3("path", { d: path(loaded), style: { stroke: colors[index] } })),
      /* @__PURE__ */ u3("text", { class: "axis-label", x: width - 10, y: height - 7, children: axisLabel.toUpperCase() })
    ] });
  }
  function App() {
    const [url, setUrl] = d2("https://www.youtube.com/watch?v=-rvoeSBd1u8&t=8220s");
    const [message, setMessage] = d2("");
    const [sessions, setSessions] = d2([]);
    const [selected, setSelected] = d2([]);
    const [loaded, setLoaded] = d2({});
    const [language, setLanguage] = d2("ko");
    const [themeId, setThemeId] = d2(DEFAULT_THEME_ID);
    const theme = getTheme(themeId);
    const text = strings(language);
    const refresh = async () => {
      const response = await runtimeMessage({ type: "session:list", limit: 100 });
      setSessions(response?.sessions ?? []);
    };
    h2(() => {
      void refresh();
      localStorageGet(["v4Language", "v4ThemeId", "v3Language"]).then((stored) => {
        setLanguage(["ko", "en", "ja"].includes(stored.v4Language) ? stored.v4Language : stored.v3Language === "en" ? "en" : "ko");
        setThemeId(getTheme(stored.v4ThemeId).id);
      });
    }, []);
    h2(() => {
      for (const id of selected) {
        if (loaded[id]) continue;
        runtimeMessage({ type: "session:load", sessionId: id }).then((response) => {
          if (response?.session) setLoaded((current) => ({ ...current, [id]: response }));
        });
      }
    }, [selected]);
    h2(() => {
      document.documentElement.lang = language;
      void localStorageSet({ v4Language: language, v4ThemeId: themeId });
    }, [language, themeId]);
    const openUrl = async () => {
      setMessage(text.openingYouTube);
      const response = await runtimeMessage({ type: "studio:open-url", url });
      setMessage(response?.ok ? text.attachedToTab : response?.error ?? text.connectionFailed);
    };
    const usePlaying = async () => {
      setMessage(text.findingPlaying);
      const response = await runtimeMessage({ type: "capture:start-detected" });
      setMessage(response?.ok ? text.playingAttached : response?.error ?? text.noPlayable);
    };
    const remove = async (id) => {
      await runtimeMessage({ type: "session:delete", sessionId: id });
      setSelected((current) => current.filter((item) => item !== id));
      setLoaded((current) => {
        const next = { ...current };
        delete next[id];
        return next;
      });
      await refresh();
    };
    const toggleSelected = (id) => setSelected((current) => {
      if (current.includes(id)) return current.filter((item) => item !== id);
      if (current.length >= 4) {
        setMessage(text.selectFour);
        return current;
      }
      return [...current, id];
    });
    const comparisons = T2(() => selected.map((id) => loaded[id]).filter(Boolean), [selected, loaded]);
    const comparisonColors = [theme.colors.shortTerm, theme.colors.integrated, theme.colors.program, theme.colors.dialogue];
    return /* @__PURE__ */ u3("div", { class: "studio", style: themeVariables(theme), children: [
      /* @__PURE__ */ u3("header", { class: "studio-header", children: [
        /* @__PURE__ */ u3("div", { class: "brand", children: [
          /* @__PURE__ */ u3("strong", { children: PRODUCT_NAME }),
          /* @__PURE__ */ u3("span", { children: [
            PRODUCT_VERSION_LABEL,
            " / ",
            text.localPcm.toUpperCase()
          ] })
        ] }),
        /* @__PURE__ */ u3("div", { class: "studio-controls", children: [
          /* @__PURE__ */ u3("select", { value: themeId, "aria-label": text.theme, onChange: (event) => setThemeId(event.currentTarget.value), children: THEMES.map((item) => /* @__PURE__ */ u3("option", { value: item.id, children: item.name })) }),
          /* @__PURE__ */ u3("div", { class: "studio-language", children: [
            /* @__PURE__ */ u3(Languages, { size: 15 }),
            /* @__PURE__ */ u3("select", { value: language, title: text.language, "aria-label": text.language, onChange: (event) => setLanguage(event.currentTarget.value), children: [
              /* @__PURE__ */ u3("option", { value: "ko", children: "\uD55C\uAD6D\uC5B4" }),
              /* @__PURE__ */ u3("option", { value: "en", children: "English" }),
              /* @__PURE__ */ u3("option", { value: "ja", children: "\u65E5\u672C\u8A9E" })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ u3("main", { class: "studio-main", children: [
        /* @__PURE__ */ u3("section", { class: "launch", children: [
          /* @__PURE__ */ u3("h1", { children: text.sourceTitle }),
          /* @__PURE__ */ u3("p", { children: text.sourceDescription }),
          /* @__PURE__ */ u3("div", { class: "url-row", children: [
            /* @__PURE__ */ u3("input", { id: "youtubeUrl", value: url, onInput: (event) => setUrl(event.currentTarget.value), onKeyDown: (event) => {
              if (event.key === "Enter") openUrl();
            }, "aria-label": "YouTube URL" }),
            /* @__PURE__ */ u3("button", { id: "openUrl", class: "button", onClick: openUrl, children: [
              /* @__PURE__ */ u3(ExternalLink, { size: 17 }),
              text.openUrl
            ] })
          ] }),
          /* @__PURE__ */ u3("div", { class: "actions", children: /* @__PURE__ */ u3("button", { id: "usePlaying", class: "button secondary", onClick: usePlaying, children: [
            /* @__PURE__ */ u3(Play, { size: 17 }),
            text.usePlaying
          ] }) }),
          /* @__PURE__ */ u3("div", { id: "message", class: "notice", children: message })
        ] }),
        /* @__PURE__ */ u3("section", { class: "review", children: [
          /* @__PURE__ */ u3("div", { class: "section-title", children: [
            /* @__PURE__ */ u3("h2", { children: text.compare }),
            /* @__PURE__ */ u3("span", { children: [
              selected.length,
              " / 4"
            ] })
          ] }),
          /* @__PURE__ */ u3(CompareChart, { sessions: comparisons, colors: comparisonColors, empty: text.noSelection, label: text.comparisonChartLabel, axisLabel: text.normalizedElapsedTime }),
          comparisons.length > 0 && /* @__PURE__ */ u3("div", { class: "comparison-table", children: [
            /* @__PURE__ */ u3("div", { class: "comparison-head", children: [
              /* @__PURE__ */ u3("span", { children: text.profile }),
              /* @__PURE__ */ u3("span", { children: text.duration }),
              /* @__PURE__ */ u3("span", { children: text.integrated }),
              /* @__PURE__ */ u3("span", { children: "LRA" }),
              /* @__PURE__ */ u3("span", { children: "MAX TP" }),
              /* @__PURE__ */ u3("span", { children: "QC" })
            ] }),
            comparisons.map((item, index) => /* @__PURE__ */ u3("div", { class: "comparison-row", children: [
              /* @__PURE__ */ u3("strong", { children: [
                /* @__PURE__ */ u3("i", { style: { background: comparisonColors[index] } }),
                item.session.title
              ] }),
              /* @__PURE__ */ u3("span", { children: formatDuration(duration(item)) }),
              /* @__PURE__ */ u3("span", { children: fixed(item.session.summary?.loudness.integrated) }),
              /* @__PURE__ */ u3("span", { children: fixed(item.session.summary?.loudness.range) }),
              /* @__PURE__ */ u3("span", { children: fixed(item.session.summary?.peaks.maxTruePeakDb) }),
              /* @__PURE__ */ u3("span", { children: [
                item.events.length,
                item.session.storageIncomplete ? ` \xB7 ${text.incompleteShort}` : ""
              ] })
            ] }))
          ] })
        ] }),
        /* @__PURE__ */ u3("section", { class: "sessions", children: [
          /* @__PURE__ */ u3("h2", { children: [
            /* @__PURE__ */ u3(Radio, { size: 14 }),
            text.recent
          ] }),
          sessions.length === 0 ? /* @__PURE__ */ u3("div", { class: "session-empty", children: text.empty }) : sessions.map((session) => /* @__PURE__ */ u3("div", { class: `session-row ${selected.includes(session.id) ? "selected" : ""}`, children: [
            /* @__PURE__ */ u3("input", { type: "checkbox", checked: selected.includes(session.id), onChange: () => toggleSelected(session.id), "aria-label": text.compare }),
            /* @__PURE__ */ u3("button", { class: "session-select", onClick: () => toggleSelected(session.id), children: [
              /* @__PURE__ */ u3("strong", { children: session.title }),
              /* @__PURE__ */ u3("span", { children: [
                new Date(session.startedAt).toLocaleString(language),
                " \xB7 ",
                getProfile(session.presetId).shortName,
                session.storageIncomplete ? ` \xB7 ${text.storageIncomplete}` : ""
              ] })
            ] }),
            /* @__PURE__ */ u3("button", { class: "delete-button", title: text.remove, onClick: () => remove(session.id), children: /* @__PURE__ */ u3(Trash2, { size: 16 }) })
          ] }, session.id))
        ] })
      ] }),
      /* @__PURE__ */ u3("footer", { class: "studio-footer", children: [
        /* @__PURE__ */ u3("a", { href: REPOSITORY_URL, target: "_blank", rel: "noopener noreferrer", children: COPYRIGHT_NOTICE }),
        /* @__PURE__ */ u3("span", { children: INDEPENDENCE_NOTICE })
      ] })
    ] });
  }
  R(/* @__PURE__ */ u3(App, {}), document.getElementById("studio-root"));
})();
