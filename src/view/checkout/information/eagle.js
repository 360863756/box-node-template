!function (e, t) {
    typeof module === "object" && typeof module.exports === "object" ? module.exports = e.document ? t(e, !0) : function (e) {
        if (!e.document)
            throw new Error("jQuery requires a window with a document");
        return t(e);
    }
        : t(e);
}(typeof window !== "undefined" ? window : this, (E, e) => {
    function t(e, t) {
        return t.toUpperCase();
    }
    const n = []
        , k = E.document
        , c = n.slice
        , m = n.concat
        , s = n.push
        , r = n.indexOf
        , i = {}
        , o = i.toString
        , h = i.hasOwnProperty
        , g = {}
        , a = "2.2.3"
        , O = function (e, t) {
            return new O.fn.init(e, t);
        }
        , d = /^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g
        , l = /^-ms-/
        , u = /-([\da-z])/gi;

    function p(e) {
        const t = !!e && "length" in e && e.length
            , n = O.type(e);
        return n !== "function" && !O.isWindow(e) && (n === "array" || t === 0 || typeof t === "number" && t > 0 && t - 1 in e);
    }
    O.fn = O.prototype = {
        jquery: a,
        constructor: O,
        selector: "",
        length: 0,
        toArray () {
            return c.call(this);
        },
        get (e) {
            return e != null ? e < 0 ? this[e + this.length] : this[e] : c.call(this);
        },
        pushStack (e) {
            const t = O.merge(this.constructor(), e);
            return t.prevObject = this,
            t.context = this.context,
            t;
        },
        each (e) {
            return O.each(this, e);
        },
        map (n) {
            return this.pushStack(O.map(this, (e, t) => n.call(e, t, e)));
        },
        slice () {
            return this.pushStack(c.apply(this, arguments));
        },
        first () {
            return this.eq(0);
        },
        last () {
            return this.eq(-1);
        },
        eq (e) {
            const t = this.length
                , n = +e + (e < 0 ? t : 0);
            return this.pushStack(n >= 0 && n < t ? [this[n]] : []);
        },
        end () {
            return this.prevObject || this.constructor();
        },
        push: s,
        sort: n.sort,
        splice: n.splice
    },
    O.extend = O.fn.extend = function () {
        let e, t, n, i, r, o, a = arguments[0] || {}, s = 1, d = arguments.length, l = !1;
        for (typeof a === "boolean" && (l = a,
        a = arguments[s] || {},
        s++),
        typeof a === "object" || O.isFunction(a) || (a = {}),
        s === d && (a = this,
        s--); s < d; s++)
            if ((e = arguments[s]) != null)
                for (t in e)
                    n = a[t],
                    a !== (i = e[t]) && (l && i && (O.isPlainObject(i) || (r = O.isArray(i))) ? (o = r ? (r = !1,
                    n && O.isArray(n) ? n : []) : n && O.isPlainObject(n) ? n : {},
                    a[t] = O.extend(l, o, i)) : void 0 !== i && (a[t] = i));
        return a;
    }
    ,
    O.extend({
        expando: `jQuery${  (a + Math.random()).replace(/\D/g, "")}`,
        isReady: !0,
        error (e) {
            throw new Error(e);
        },
        noop () { },
        isFunction (e) {
            return O.type(e) === "function";
        },
        isArray: Array.isArray,
        isWindow (e) {
            return e != null && e === e.window;
        },
        isNumeric (e) {
            const t = e && e.toString();
            return !O.isArray(e) && t - parseFloat(t) + 1 >= 0;
        },
        isPlainObject (e) {
            let t;
            if (O.type(e) !== "object" || e.nodeType || O.isWindow(e))
                return !1;
            if (e.constructor && !h.call(e, "constructor") && !h.call(e.constructor.prototype || {}, "isPrototypeOf"))
                return !1;
            for (t in e)
                ;
            return void 0 === t || h.call(e, t);
        },
        isEmptyObject (e) {
            let t;
            for (t in e)
                return !1;
            return !0;
        },
        type (e) {
            return e == null ? `${e  }` : typeof e === "object" || typeof e === "function" ? i[o.call(e)] || "object" : typeof e;
        },
        globalEval (e) {
            let t, n = eval;
            (e = O.trim(e)) && (e.indexOf("use strict") === 1 ? ((t = k.createElement("script")).text = e,
            k.head.appendChild(t).parentNode.removeChild(t)) : n(e));
        },
        camelCase (e) {
            return e.replace(l, "ms-").replace(u, t);
        },
        nodeName (e, t) {
            return e.nodeName && e.nodeName.toLowerCase() === t.toLowerCase();
        },
        each (e, t) {
            let n, i = 0;
            if (p(e))
                for (n = e.length; i < n && !1 !== t.call(e[i], i, e[i]); i++)
                    ;
            else
                for (i in e)
                    if (!1 === t.call(e[i], i, e[i]))
                        break;
            return e;
        },
        trim (e) {
            return e == null ? "" : (`${e  }`).replace(d, "");
        },
        makeArray (e, t) {
            const n = t || [];
            return e != null && (p(Object(e)) ? O.merge(n, typeof e === "string" ? [e] : e) : s.call(n, e)),
            n;
        },
        inArray (e, t, n) {
            return t == null ? -1 : r.call(t, e, n);
        },
        merge (e, t) {
            for (var n = +t.length, i = 0, r = e.length; i < n; i++)
                e[r++] = t[i];
            return e.length = r,
            e;
        },
        grep (e, t, n) {
            for (var i = [], r = 0, o = e.length, a = !n; r < o; r++)
                !t(e[r], r) != a && i.push(e[r]);
            return i;
        },
        map (e, t, n) {
            let i, r, o = 0, a = [];
            if (p(e))
                for (i = e.length; o < i; o++)
                    (r = t(e[o], o, n)) != null && a.push(r);
            else
                for (o in e)
                    (r = t(e[o], o, n)) != null && a.push(r);
            return m.apply([], a);
        },
        guid: 1,
        proxy (e, t) {
            let n, i, r;
            return typeof t === "string" && (n = e[t],
            t = e,
            e = n),
            O.isFunction(e) ? (i = c.call(arguments, 2),
            (r = function () {
                return e.apply(t || this, i.concat(c.call(arguments)));
            }
            ).guid = e.guid = e.guid || O.guid++,
            r) : void 0;
        },
        now: Date.now,
        support: g
    }),
    typeof Symbol === "function" && (O.fn[Symbol.iterator] = n[Symbol.iterator]),
    O.each("Boolean Number String Function Array Date RegExp Object Error Symbol".split(" "), (e, t) => {
        i[`[object ${  t  }]`] = t.toLowerCase();
    });
    const f = function (n) {
        function u(e, t, n) {
            const i = `0x${  t}` - 65536;
            return i != i || n ? t : i < 0 ? String.fromCharCode(65536 + i) : String.fromCharCode(i >> 10 | 55296, 1023 & i | 56320);
        }

        function r() {
            x();
        }
        let e, h, b, o, a, m, p, g, w, d, l, x, E, s, k, _, c, f, y, O = `sizzle${  +new Date}`, v = n.document, $ = 0, i = 0, C = re(), S = re(), T = re(), R = function (e, t) {
                return e === t && (l = !0),
                0;
            }, D = {}.hasOwnProperty, t = [], A = t.pop, L = t.push, N = t.push, M = t.slice, j = function (e, t) {
                for (let n = 0, i = e.length; n < i; n++)
                    if (e[n] === t)
                        return n;
                return -1;
            }, P = "checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped", z = "[\\x20\\t\\r\\n\\f]", I = "(?:\\\\.|[\\w-]|[^\\x00-\\xa0])+", H = `\\[${  z  }*(${  I  })(?:${  z  }*([*^$|!~]?=)${  z  }*(?:'((?:\\\\.|[^\\\\'])*)'|"((?:\\\\.|[^\\\\"])*)"|(${  I  }))|)${  z  }*\\]`, q = `:(${  I  })(?:\\((('((?:\\\\.|[^\\\\'])*)'|"((?:\\\\.|[^\\\\"])*)")|((?:\\\\.|[^\\\\()[\\]]|${  H  })*)|.*)\\)|)`, F = new RegExp(`${z  }+`, "g"), B = new RegExp(`^${  z  }+|((?:^|[^\\\\])(?:\\\\.)*)${  z  }+$`, "g"), W = new RegExp(`^${  z  }*,${  z  }*`), U = new RegExp(`^${  z  }*([>+~]|${  z  })${  z  }*`), J = new RegExp(`=${  z  }*([^\\]'"]*?)${  z  }*\\]`, "g"), V = new RegExp(q), X = new RegExp(`^${  I  }$`), Z = {
                ID: new RegExp(`^#(${  I  })`),
                CLASS: new RegExp(`^\\.(${  I  })`),
                TAG: new RegExp(`^(${  I  }|[*])`),
                ATTR: new RegExp(`^${  H}`),
                PSEUDO: new RegExp(`^${  q}`),
                CHILD: new RegExp(`^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\(${  z  }*(even|odd|(([+-]|)(\\d*)n|)${  z  }*(?:([+-]|)${  z  }*(\\d+)|))${  z  }*\\)|)`, "i"),
                bool: new RegExp(`^(?:${  P  })$`, "i"),
                needsContext: new RegExp(`^${  z  }*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\(${  z  }*((?:-\\d)?\\d*)${  z  }*\\)|)(?=[^-]|$)`, "i")
            }, Y = /^(?:input|select|textarea|button)$/i, G = /^h\d$/i, K = /^[^{]+\{\s*\[native \w/, Q = /^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/, ee = /[+~]/, te = /'|\\/g, ne = new RegExp(`\\\\([\\da-f]{1,6}${  z  }?|(${  z  })|.)`, "ig");
        try {
            N.apply(t = M.call(v.childNodes), v.childNodes),
            t[v.childNodes.length].nodeType;
        } catch (e) {
            N = {
                apply: t.length ? function (e, t) {
                    L.apply(e, M.call(t));
                }
                    : function (e, t) {
                        for (var n = e.length, i = 0; e[n++] = t[i++];)
                            ;
                        e.length = n - 1;
                    }
            };
        }

        function ie(e, t, n, i) {
            let r, o, a, s, d, l, c, u, p = t && t.ownerDocument, f = t ? t.nodeType : 9;
            if (n = n || [],
            typeof e !== "string" || !e || f !== 1 && f !== 9 && f !== 11)
                return n;
            if (!i && ((t ? t.ownerDocument || t : v) !== E && x(t),
            t = t || E,
            k)) {
                if (f !== 11 && (l = Q.exec(e)))
                    if (r = l[1]) {
                        if (f === 9) {
                            if (!(a = t.getElementById(r)))
                                return n;
                            if (a.id === r)
                                return n.push(a),
                                n;
                        } else if (p && (a = p.getElementById(r)) && y(t, a) && a.id === r)
                            return n.push(a),
                            n;
                    } else {
                        if (l[2])
                            return N.apply(n, t.getElementsByTagName(e)),
                            n;
                        if ((r = l[3]) && h.getElementsByClassName && t.getElementsByClassName)
                            return N.apply(n, t.getElementsByClassName(r)),
                            n;
                    }
                if (h.qsa && !T[`${e  } `] && (!_ || !_.test(e))) {
                    if (f !== 1)
                        p = t,
                        u = e;
                    else if (t.nodeName.toLowerCase() !== "object") {
                        for ((s = t.getAttribute("id")) ? s = s.replace(te, "\\$&") : t.setAttribute("id", s = O),
                        o = (c = m(e)).length,
                        d = X.test(s) ? `#${  s}` : `[id='${  s  }']`; o--;)
                            c[o] = `${d  } ${  he(c[o])}`;
                        u = c.join(","),
                        p = ee.test(e) && pe(t.parentNode) || t;
                    }
                    if (u)
                        try {
                            return N.apply(n, p.querySelectorAll(u)),
                            n;
                        } catch (e) { } finally {
                            s === O && t.removeAttribute("id");
                        }
                }
            }
            return g(e.replace(B, "$1"), t, n, i);
        }

        function re() {
            const i = [];
            return function e(t, n) {
                return i.push(`${t  } `) > b.cacheLength && delete e[i.shift()],
                e[`${t  } `] = n;
            };
        }

        function oe(e) {
            return e[O] = !0,
            e;
        }

        function ae(e) {
            let t = E.createElement("div");
            try {
                return !!e(t);
            } catch (e) {
                return !1;
            } finally {
                t.parentNode && t.parentNode.removeChild(t),
                t = null;
            }
        }

        function se(e, t) {
            for (let n = e.split("|"), i = n.length; i--;)
                b.attrHandle[n[i]] = t;
        }

        function de(e, t) {
            let n = t && e
                , i = n && e.nodeType === 1 && t.nodeType === 1 && (~t.sourceIndex || 1 << 31) - (~e.sourceIndex || 1 << 31);
            if (i)
                return i;
            if (n)
                for (; n = n.nextSibling;)
                    if (n === t)
                        return -1;
            return e ? 1 : -1;
        }

        function le(t) {
            return function (e) {
                return e.nodeName.toLowerCase() === "input" && e.type === t;
            };
        }

        function ce(n) {
            return function (e) {
                const t = e.nodeName.toLowerCase();
                return (t === "input" || t === "button") && e.type === n;
            };
        }

        function ue(a) {
            return oe((o) => (o = +o,
            oe((e, t) => {
                for (var n, i = a([], e.length, o), r = i.length; r--;)
                    e[n = i[r]] && (e[n] = !(t[n] = e[n]));
            })));
        }

        function pe(e) {
            return e && void 0 !== e.getElementsByTagName && e;
        }
        for (e in h = ie.support = {},
        a = ie.isXML = function (e) {
            const t = e && (e.ownerDocument || e).documentElement;
            return !!t && t.nodeName !== "HTML";
        }
        ,
        x = ie.setDocument = function (e) {
            let t, n, i = e ? e.ownerDocument || e : v;
            return i !== E && i.nodeType === 9 && i.documentElement && (s = (E = i).documentElement,
            k = !a(E),
            (n = E.defaultView) && n.top !== n && (n.addEventListener ? n.addEventListener("unload", r, !1) : n.attachEvent && n.attachEvent("onunload", r)),
            h.attributes = ae((e) => (e.className = "i",
            !e.getAttribute("className"))),
            h.getElementsByTagName = ae((e) => (e.appendChild(E.createComment("")),
            !e.getElementsByTagName("*").length)),
            h.getElementsByClassName = K.test(E.getElementsByClassName),
            h.getById = ae((e) => (s.appendChild(e).id = O,
            !E.getElementsByName || !E.getElementsByName(O).length)),
            h.getById ? (b.find.ID = function (e, t) {
                if (void 0 !== t.getElementById && k) {
                    const n = t.getElementById(e);
                    return n ? [n] : [];
                }
            }
            ,
            b.filter.ID = function (e) {
                const t = e.replace(ne, u);
                return function (e) {
                    return e.getAttribute("id") === t;
                };
            }
            ) : (delete b.find.ID,
            b.filter.ID = function (e) {
                const n = e.replace(ne, u);
                return function (e) {
                    const t = void 0 !== e.getAttributeNode && e.getAttributeNode("id");
                    return t && t.value === n;
                };
            }
            ),
            b.find.TAG = h.getElementsByTagName ? function (e, t) {
                return void 0 !== t.getElementsByTagName ? t.getElementsByTagName(e) : h.qsa ? t.querySelectorAll(e) : void 0;
            }
                : function (e, t) {
                    let n, i = [], r = 0, o = t.getElementsByTagName(e);
                    if (e !== "*")
                        return o;
                    for (; n = o[r++];)
                        n.nodeType === 1 && i.push(n);
                    return i;
                }
            ,
            b.find.CLASS = h.getElementsByClassName && function (e, t) {
                return void 0 !== t.getElementsByClassName && k ? t.getElementsByClassName(e) : void 0;
            }
            ,
            c = [],
            _ = [],
            (h.qsa = K.test(E.querySelectorAll)) && (ae((e) => {
                s.appendChild(e).innerHTML = `<a id='${  O  }'></a><select id='${  O  }-\r\\' msallowcapture=''><option selected=''></option></select>`,
                e.querySelectorAll("[msallowcapture^='']").length && _.push(`[*^$]=${  z  }*(?:''|"")`),
                e.querySelectorAll("[selected]").length || _.push(`\\[${  z  }*(?:value|${  P  })`),
                e.querySelectorAll(`[id~=${  O  }-]`).length || _.push("~="),
                e.querySelectorAll(":checked").length || _.push(":checked"),
                e.querySelectorAll(`a#${  O  }+*`).length || _.push(".#.+[+~]");
            }),
            ae((e) => {
                const t = E.createElement("input");
                t.setAttribute("type", "hidden"),
                e.appendChild(t).setAttribute("name", "D"),
                e.querySelectorAll("[name=d]").length && _.push(`name${  z  }*[*^$|!~]?=`),
                e.querySelectorAll(":enabled").length || _.push(":enabled", ":disabled"),
                e.querySelectorAll("*,:x"),
                _.push(",.*:");
            })),
            (h.matchesSelector = K.test(f = s.matches || s.webkitMatchesSelector || s.mozMatchesSelector || s.oMatchesSelector || s.msMatchesSelector)) && ae((e) => {
                h.disconnectedMatch = f.call(e, "div"),
                f.call(e, "[s!='']:x"),
                c.push("!=", q);
            }),
            _ = _.length && new RegExp(_.join("|")),
            c = c.length && new RegExp(c.join("|")),
            t = K.test(s.compareDocumentPosition),
            y = t || K.test(s.contains) ? function (e, t) {
                const n = e.nodeType === 9 ? e.documentElement : e
                    , i = t && t.parentNode;
                return e === i || !(!i || i.nodeType !== 1 || !(n.contains ? n.contains(i) : e.compareDocumentPosition && 16 & e.compareDocumentPosition(i)));
            }
                : function (e, t) {
                    if (t)
                        for (; t = t.parentNode;)
                            if (t === e)
                                return !0;
                    return !1;
                }
            ,
            R = t ? function (e, t) {
                if (e === t)
                    return l = !0,
                    0;
                let n = !e.compareDocumentPosition - !t.compareDocumentPosition;
                return n || (1 & (n = (e.ownerDocument || e) === (t.ownerDocument || t) ? e.compareDocumentPosition(t) : 1) || !h.sortDetached && t.compareDocumentPosition(e) === n ? e === E || e.ownerDocument === v && y(v, e) ? -1 : t === E || t.ownerDocument === v && y(v, t) ? 1 : d ? j(d, e) - j(d, t) : 0 : 4 & n ? -1 : 1);
            }
                : function (e, t) {
                    if (e === t)
                        return l = !0,
                        0;
                    let n, i = 0, r = e.parentNode, o = t.parentNode, a = [e], s = [t];
                    if (!r || !o)
                        return e === E ? -1 : t === E ? 1 : r ? -1 : o ? 1 : d ? j(d, e) - j(d, t) : 0;
                    if (r === o)
                        return de(e, t);
                    for (n = e; n = n.parentNode;)
                        a.unshift(n);
                    for (n = t; n = n.parentNode;)
                        s.unshift(n);
                    for (; a[i] === s[i];)
                        i++;
                    return i ? de(a[i], s[i]) : a[i] === v ? -1 : s[i] === v ? 1 : 0;
                }
            ),
            E;
        }
        ,
        ie.matches = function (e, t) {
            return ie(e, null, null, t);
        }
        ,
        ie.matchesSelector = function (e, t) {
            if ((e.ownerDocument || e) !== E && x(e),
            t = t.replace(J, "='$1']"),
            h.matchesSelector && k && !T[`${t  } `] && (!c || !c.test(t)) && (!_ || !_.test(t)))
                try {
                    const n = f.call(e, t);
                    if (n || h.disconnectedMatch || e.document && e.document.nodeType !== 11)
                        return n;
                } catch (e) { }
            return ie(t, E, null, [e]).length > 0;
        }
        ,
        ie.contains = function (e, t) {
            return (e.ownerDocument || e) !== E && x(e),
            y(e, t);
        }
        ,
        ie.attr = function (e, t) {
            (e.ownerDocument || e) !== E && x(e);
            let n = b.attrHandle[t.toLowerCase()]
                , i = n && D.call(b.attrHandle, t.toLowerCase()) ? n(e, t, !k) : void 0;
            return void 0 !== i ? i : h.attributes || !k ? e.getAttribute(t) : (i = e.getAttributeNode(t)) && i.specified ? i.value : null;
        }
        ,
        ie.error = function (e) {
            throw new Error(`Syntax error, unrecognized expression: ${  e}`);
        }
        ,
        ie.uniqueSort = function (e) {
            let t, n = [], i = 0, r = 0;
            if (l = !h.detectDuplicates,
            d = !h.sortStable && e.slice(0),
            e.sort(R),
            l) {
                for (; t = e[r++];)
                    t === e[r] && (i = n.push(r));
                for (; i--;)
                    e.splice(n[i], 1);
            }
            return d = null,
            e;
        }
        ,
        o = ie.getText = function (e) {
            let t, n = "", i = 0, r = e.nodeType;
            if (r) {
                if (r === 1 || r === 9 || r === 11) {
                    if (typeof e.textContent === "string")
                        return e.textContent;
                    for (e = e.firstChild; e; e = e.nextSibling)
                        n += o(e);
                } else if (r === 3 || r === 4)
                    return e.nodeValue;
            } else
                for (; t = e[i++];)
                    n += o(t);
            return n;
        }
        ,
        (b = ie.selectors = {
            cacheLength: 50,
            createPseudo: oe,
            match: Z,
            attrHandle: {},
            find: {},
            relative: {
                ">": {
                    dir: "parentNode",
                    first: !0
                },
                " ": {
                    dir: "parentNode"
                },
                "+": {
                    dir: "previousSibling",
                    first: !0
                },
                "~": {
                    dir: "previousSibling"
                }
            },
            preFilter: {
                ATTR (e) {
                    return e[1] = e[1].replace(ne, u),
                    e[3] = (e[3] || e[4] || e[5] || "").replace(ne, u),
                    e[2] === "~=" && (e[3] = ` ${  e[3]  } `),
                    e.slice(0, 4);
                },
                CHILD (e) {
                    return e[1] = e[1].toLowerCase(),
                    e[1].slice(0, 3) === "nth" ? (e[3] || ie.error(e[0]),
                    e[4] = +(e[4] ? e[5] + (e[6] || 1) : 2 * (e[3] === "even" || e[3] === "odd")),
                    e[5] = +(e[7] + e[8] || e[3] === "odd")) : e[3] && ie.error(e[0]),
                    e;
                },
                PSEUDO (e) {
                    let t, n = !e[6] && e[2];
                    return Z.CHILD.test(e[0]) ? null : (e[3] ? e[2] = e[4] || e[5] || "" : n && V.test(n) && (t = m(n, !0)) && (t = n.indexOf(")", n.length - t) - n.length) && (e[0] = e[0].slice(0, t),
                    e[2] = n.slice(0, t)),
                    e.slice(0, 3));
                }
            },
            filter: {
                TAG (e) {
                    const t = e.replace(ne, u).toLowerCase();
                    return e === "*" ? function () {
                        return !0;
                    }
                        : function (e) {
                            return e.nodeName && e.nodeName.toLowerCase() === t;
                        };
                },
                CLASS (e) {
                    let t = C[`${e  } `];
                    return t || (t = new RegExp(`(^|${  z  })${  e  }(${  z  }|$)`)) && C(e, (e) => t.test(typeof e.className === "string" && e.className || void 0 !== e.getAttribute && e.getAttribute("class") || ""));
                },
                ATTR (n, i, r) {
                    return function (e) {
                        let t = ie.attr(e, n);
                        return t == null ? i === "!=" : !i || (t += "",
                        i === "=" ? t === r : i === "!=" ? t !== r : i === "^=" ? r && t.indexOf(r) === 0 : i === "*=" ? r && t.indexOf(r) > -1 : i === "$=" ? r && t.slice(-r.length) === r : i === "~=" ? (` ${  t.replace(F, " ")  } `).indexOf(r) > -1 : i === "|=" && (t === r || t.slice(0, r.length + 1) === `${r  }-`));
                    };
                },
                CHILD (h, e, t, m, g) {
                    const _ = h.slice(0, 3) !== "nth"
                        , y = h.slice(-4) !== "last"
                        , v = e === "of-type";
                    return m === 1 && g === 0 ? function (e) {
                        return !!e.parentNode;
                    }
                        : function (e, t, n) {
                            let i, r, o, a, s, d, l = _ != y ? "nextSibling" : "previousSibling", c = e.parentNode, u = v && e.nodeName.toLowerCase(), p = !n && !v, f = !1;
                            if (c) {
                                if (_) {
                                    for (; l;) {
                                        for (a = e; a = a[l];)
                                            if (v ? a.nodeName.toLowerCase() === u : a.nodeType === 1)
                                                return !1;
                                        d = l = h === "only" && !d && "nextSibling";
                                    }
                                    return !0;
                                }
                                if (d = [y ? c.firstChild : c.lastChild],
                                y && p) {
                                    for (f = (s = (i = (r = (o = (a = c)[O] || (a[O] = {}))[a.uniqueID] || (o[a.uniqueID] = {}))[h] || [])[0] === $ && i[1]) && i[2],
                                    a = s && c.childNodes[s]; a = ++s && a && a[l] || (f = s = 0) || d.pop();)
                                        if (a.nodeType === 1 && ++f && a === e) {
                                            r[h] = [$, s, f];
                                            break;
                                        }
                                } else if (p && (f = s = (i = (r = (o = (a = e)[O] || (a[O] = {}))[a.uniqueID] || (o[a.uniqueID] = {}))[h] || [])[0] === $ && i[1]),
                                !1 === f)
                                    for (; (a = ++s && a && a[l] || (f = s = 0) || d.pop()) && ((v ? a.nodeName.toLowerCase() !== u : a.nodeType !== 1) || !++f || (p && ((r = (o = a[O] || (a[O] = {}))[a.uniqueID] || (o[a.uniqueID] = {}))[h] = [$, f]),
                                    a !== e));)
                                        ;
                                return (f -= g) === m || f % m == 0 && f / m >= 0;
                            }
                        };
                },
                PSEUDO (e, o) {
                    let t, a = b.pseudos[e] || b.setFilters[e.toLowerCase()] || ie.error(`unsupported pseudo: ${  e}`);
                    return a[O] ? a(o) : a.length > 1 ? (t = [e, e, "", o],
                    b.setFilters.hasOwnProperty(e.toLowerCase()) ? oe((e, t) => {
                        for (var n, i = a(e, o), r = i.length; r--;)
                            e[n = j(e, i[r])] = !(t[n] = i[r]);
                    }) : function (e) {
                        return a(e, 0, t);
                    }
                    ) : a;
                }
            },
            pseudos: {
                not: oe((e) => {
                    const i = []
                        , r = []
                        , s = p(e.replace(B, "$1"));
                    return s[O] ? oe((e, t, n, i) => {
                        for (var r, o = s(e, null, i, []), a = e.length; a--;)
                            (r = o[a]) && (e[a] = !(t[a] = r));
                    }) : function (e, t, n) {
                        return i[0] = e,
                        s(i, null, n, r),
                        i[0] = null,
                        !r.pop();
                    };
                }),
                has: oe((t) => function (e) {
                    return ie(t, e).length > 0;
                }),
                contains: oe((t) => (t = t.replace(ne, u),
                function (e) {
                    return (e.textContent || e.innerText || o(e)).indexOf(t) > -1;
                })),
                lang: oe((n) => (X.test(n || "") || ie.error(`unsupported lang: ${  n}`),
                n = n.replace(ne, u).toLowerCase(),
                function (e) {
                    let t;
                    do {
                        if (t = k ? e.lang : e.getAttribute("xml:lang") || e.getAttribute("lang"))
                            return (t = t.toLowerCase()) === n || t.indexOf(`${n  }-`) === 0;
                    } while ((e = e.parentNode) && e.nodeType === 1);
                    return !1;
                })),
                target (e) {
                    const t = n.location && n.location.hash;
                    return t && t.slice(1) === e.id;
                },
                root (e) {
                    return e === s;
                },
                focus (e) {
                    return e === E.activeElement && (!E.hasFocus || E.hasFocus()) && !!(e.type || e.href || ~e.tabIndex);
                },
                enabled (e) {
                    return !1 === e.disabled;
                },
                disabled (e) {
                    return !0 === e.disabled;
                },
                checked (e) {
                    const t = e.nodeName.toLowerCase();
                    return t === "input" && !!e.checked || t === "option" && !!e.selected;
                },
                selected (e) {
                    return e.parentNode && e.parentNode.selectedIndex,
                    !0 === e.selected;
                },
                empty (e) {
                    for (e = e.firstChild; e; e = e.nextSibling)
                        if (e.nodeType < 6)
                            return !1;
                    return !0;
                },
                parent (e) {
                    return !b.pseudos.empty(e);
                },
                header (e) {
                    return G.test(e.nodeName);
                },
                input (e) {
                    return Y.test(e.nodeName);
                },
                button (e) {
                    const t = e.nodeName.toLowerCase();
                    return t === "input" && e.type === "button" || t === "button";
                },
                text (e) {
                    let t;
                    return e.nodeName.toLowerCase() === "input" && e.type === "text" && ((t = e.getAttribute("type")) == null || t.toLowerCase() === "text");
                },
                first: ue(() => [0]),
                last: ue((e, t) => [t - 1]),
                eq: ue((e, t, n) => [n < 0 ? n + t : n]),
                even: ue((e, t) => {
                    for (let n = 0; n < t; n += 2)
                        e.push(n);
                    return e;
                }),
                odd: ue((e, t) => {
                    for (let n = 1; n < t; n += 2)
                        e.push(n);
                    return e;
                }),
                lt: ue((e, t, n) => {
                    for (let i = n < 0 ? n + t : n; --i >= 0;)
                        e.push(i);
                    return e;
                }),
                gt: ue((e, t, n) => {
                    for (let i = n < 0 ? n + t : n; ++i < t;)
                        e.push(i);
                    return e;
                })
            }
        }).pseudos.nth = b.pseudos.eq,
        {
            radio: !0,
            checkbox: !0,
            file: !0,
            password: !0,
            image: !0
        })
            b.pseudos[e] = le(e);
        for (e in {
            submit: !0,
            reset: !0
        })
            b.pseudos[e] = ce(e);

        function fe() { }

        function he(e) {
            for (var t = 0, n = e.length, i = ""; t < n; t++)
                i += e[t].value;
            return i;
        }

        function me(s, e, t) {
            const d = e.dir
                , l = t && d === "parentNode"
                , c = i++;
            return e.first ? function (e, t, n) {
                for (; e = e[d];)
                    if (e.nodeType === 1 || l)
                        return s(e, t, n);
            }
                : function (e, t, n) {
                    let i, r, o, a = [$, c];
                    if (n) {
                        for (; e = e[d];)
                            if ((e.nodeType === 1 || l) && s(e, t, n))
                                return !0;
                    } else
                        for (; e = e[d];)
                            if (e.nodeType === 1 || l) {
                                if ((i = (r = (o = e[O] || (e[O] = {}))[e.uniqueID] || (o[e.uniqueID] = {}))[d]) && i[0] === $ && i[1] === c)
                                    return a[2] = i[2];
                                if ((r[d] = a)[2] = s(e, t, n))
                                    return !0;
                            }
                };
        }

        function ge(r) {
            return r.length > 1 ? function (e, t, n) {
                for (let i = r.length; i--;)
                    if (!r[i](e, t, n))
                        return !1;
                return !0;
            }
                : r[0];
        }

        function _e(e, t, n, i, r) {
            for (var o, a = [], s = 0, d = e.length, l = t != null; s < d; s++)
                (o = e[s]) && (n && !n(o, i, r) || (a.push(o),
                l && t.push(s)));
            return a;
        }

        function ye(f, h, m, g, _, e) {
            return g && !g[O] && (g = ye(g)),
            _ && !_[O] && (_ = ye(_, e)),
            oe((e, t, n, i) => {
                let r, o, a, s = [], d = [], l = t.length, c = e || function (e, t, n) {
                        for (let i = 0, r = t.length; i < r; i++)
                            ie(e, t[i], n);
                        return n;
                    }(h || "*", n.nodeType ? [n] : n, []), u = !f || !e && h ? c : _e(c, s, f, n, i), p = m ? _ || (e ? f : l || g) ? [] : t : u;
                if (m && m(u, p, n, i),
                g)
                    for (r = _e(p, d),
                    g(r, [], n, i),
                    o = r.length; o--;)
                        (a = r[o]) && (p[d[o]] = !(u[d[o]] = a));
                if (e) {
                    if (_ || f) {
                        if (_) {
                            for (r = [],
                            o = p.length; o--;)
                                (a = p[o]) && r.push(u[o] = a);
                            _(null, p = [], r, i);
                        }
                        for (o = p.length; o--;)
                            (a = p[o]) && (r = _ ? j(e, a) : s[o]) > -1 && (e[r] = !(t[r] = a));
                    }
                } else
                    p = _e(p === t ? p.splice(l, p.length) : p),
                    _ ? _(null, t, p, i) : N.apply(t, p);
            });
        }

        function ve(e) {
            for (var r, t, n, i = e.length, o = b.relative[e[0].type], a = o || b.relative[" "], s = o ? 1 : 0, d = me((e) => e === r, a, !0), l = me((e) => j(r, e) > -1, a, !0), c = [function (e, t, n) {
                const i = !o && (n || t !== w) || ((r = t).nodeType ? d : l)(e, t, n);
                return r = null,
                i;
            }
            ]; s < i; s++)
                if (t = b.relative[e[s].type])
                    c = [me(ge(c), t)];
                else {
                    if ((t = b.filter[e[s].type].apply(null, e[s].matches))[O]) {
                        for (n = ++s; n < i && !b.relative[e[n].type]; n++)
                            ;
                        return ye(s > 1 && ge(c), s > 1 && he(e.slice(0, s - 1).concat({
                            value: e[s - 2].type === " " ? "*" : ""
                        })).replace(B, "$1"), t, s < n && ve(e.slice(s, n)), n < i && ve(e = e.slice(n)), n < i && he(e));
                    }
                    c.push(t);
                }
            return ge(c);
        }
        return fe.prototype = b.filters = b.pseudos,
        b.setFilters = new fe,
        m = ie.tokenize = function (e, t) {
            let n, i, r, o, a, s, d, l = S[`${e  } `];
            if (l)
                return t ? 0 : l.slice(0);
            for (a = e,
            s = [],
            d = b.preFilter; a;) {
                for (o in n && !(i = W.exec(a)) || (i && (a = a.slice(i[0].length) || a),
                s.push(r = [])),
                n = !1,
                (i = U.exec(a)) && (n = i.shift(),
                r.push({
                    value: n,
                    type: i[0].replace(B, " ")
                }),
                a = a.slice(n.length)),
                b.filter)
                    !(i = Z[o].exec(a)) || d[o] && !(i = d[o](i)) || (n = i.shift(),
                    r.push({
                        value: n,
                        type: o,
                        matches: i
                    }),
                    a = a.slice(n.length));
                if (!n)
                    break;
            }
            return t ? a.length : a ? ie.error(e) : S(e, s).slice(0);
        }
        ,
        p = ie.compile = function (e, t) {
            let n, g, _, y, v, i, r = [], o = [], a = T[`${e  } `];
            if (!a) {
                for (n = (t = t || m(e)).length; n--;)
                    (a = ve(t[n]))[O] ? r.push(a) : o.push(a);
                (a = T(e, (g = o,
                y = (_ = r).length > 0,
                v = g.length > 0,
                i = function (e, t, n, i, r) {
                    let o, a, s, d = 0, l = "0", c = e && [], u = [], p = w, f = e || v && b.find.TAG("*", r), h = $ += p == null ? 1 : Math.random() || .1, m = f.length;
                    for (r && (w = t === E || t || r); l !== m && (o = f[l]) != null; l++) {
                        if (v && o) {
                            for (a = 0,
                            t || o.ownerDocument === E || (x(o),
                            n = !k); s = g[a++];)
                                if (s(o, t || E, n)) {
                                    i.push(o);
                                    break;
                                }
                            r && ($ = h);
                        }
                        y && ((o = !s && o) && d--,
                        e && c.push(o));
                    }
                    if (d += l,
                    y && l !== d) {
                        for (a = 0; s = _[a++];)
                            s(c, u, t, n);
                        if (e) {
                            if (d > 0)
                                for (; l--;)
                                    c[l] || u[l] || (u[l] = A.call(i));
                            u = _e(u);
                        }
                        N.apply(i, u),
                        r && !e && u.length > 0 && d + _.length > 1 && ie.uniqueSort(i);
                    }
                    return r && ($ = h,
                    w = p),
                    c;
                }
                ,
                y ? oe(i) : i))).selector = e;
            }
            return a;
        }
        ,
        g = ie.select = function (e, t, n, i) {
            let r, o, a, s, d, l = typeof e === "function" && e, c = !i && m(e = l.selector || e);
            if (n = n || [],
            c.length === 1) {
                if ((o = c[0] = c[0].slice(0)).length > 2 && (a = o[0]).type === "ID" && h.getById && t.nodeType === 9 && k && b.relative[o[1].type]) {
                    if (!(t = (b.find.ID(a.matches[0].replace(ne, u), t) || [])[0]))
                        return n;
                    l && (t = t.parentNode),
                    e = e.slice(o.shift().value.length);
                }
                for (r = Z.needsContext.test(e) ? 0 : o.length; r-- && (a = o[r],
                !b.relative[s = a.type]);)
                    if ((d = b.find[s]) && (i = d(a.matches[0].replace(ne, u), ee.test(o[0].type) && pe(t.parentNode) || t))) {
                        if (o.splice(r, 1),
                        !(e = i.length && he(o)))
                            return N.apply(n, i),
                            n;
                        break;
                    }
            }
            return (l || p(e, c))(i, t, !k, n, !t || ee.test(e) && pe(t.parentNode) || t),
            n;
        }
        ,
        h.sortStable = O.split("").sort(R).join("") === O,
        h.detectDuplicates = !!l,
        x(),
        h.sortDetached = ae((e) => 1 & e.compareDocumentPosition(E.createElement("div"))),
        ae((e) => (e.innerHTML = "<a href='#'></a>",
        e.firstChild.getAttribute("href") === "#")) || se("type|href|height|width", (e, t, n) => n ? void 0 : e.getAttribute(t, t.toLowerCase() === "type" ? 1 : 2)),
        h.attributes && ae((e) => (e.innerHTML = "<input/>",
        e.firstChild.setAttribute("value", ""),
        e.firstChild.getAttribute("value") === "")) || se("value", (e, t, n) => n || e.nodeName.toLowerCase() !== "input" ? void 0 : e.defaultValue),
        ae((e) => e.getAttribute("disabled") == null) || se(P, (e, t, n) => {
            let i;
            return n ? void 0 : !0 === e[t] ? t.toLowerCase() : (i = e.getAttributeNode(t)) && i.specified ? i.value : null;
        }),
        ie;
    }(E);
    O.find = f,
    O.expr = f.selectors,
    O.expr[":"] = O.expr.pseudos,
    O.uniqueSort = O.unique = f.uniqueSort,
    O.text = f.getText,
    O.isXMLDoc = f.isXML,
    O.contains = f.contains;

    function _(e, t, n) {
        for (var i = [], r = void 0 !== n; (e = e[t]) && e.nodeType !== 9;)
            if (e.nodeType === 1) {
                if (r && O(e).is(n))
                    break;
                i.push(e);
            }
        return i;
    }

    function y(e, t) {
        for (var n = []; e; e = e.nextSibling)
            e.nodeType === 1 && e !== t && n.push(e);
        return n;
    }
    const v = O.expr.match.needsContext
        , b = /^<([\w-]+)\s*\/?>(?:<\/\1>|)$/
        , w = /^.[^:#\[\.,]*$/;

    function x(e, n, i) {
        if (O.isFunction(n))
            return O.grep(e, (e, t) => !!n.call(e, t, e) !== i);
        if (n.nodeType)
            return O.grep(e, (e) => e === n !== i);
        if (typeof n === "string") {
            if (w.test(n))
                return O.filter(n, e, i);
            n = O.filter(n, e);
        }
        return O.grep(e, (e) => r.call(n, e) > -1 !== i);
    }
    O.filter = function (e, t, n) {
        const i = t[0];
        return n && (e = `:not(${  e  })`),
        t.length === 1 && i.nodeType === 1 ? O.find.matchesSelector(i, e) ? [i] : [] : O.find.matches(e, O.grep(t, (e) => e.nodeType === 1));
    }
    ,
    O.fn.extend({
        find (e) {
            let t, n = this.length, i = [], r = this;
            if (typeof e !== "string")
                return this.pushStack(O(e).filter(function () {
                    for (t = 0; t < n; t++)
                        if (O.contains(r[t], this))
                            return !0;
                }));
            for (t = 0; t < n; t++)
                O.find(e, r[t], i);
            return (i = this.pushStack(n > 1 ? O.unique(i) : i)).selector = this.selector ? `${this.selector  } ${  e}` : e,
            i;
        },
        filter (e) {
            return this.pushStack(x(this, e || [], !1));
        },
        not (e) {
            return this.pushStack(x(this, e || [], !0));
        },
        is (e) {
            return !!x(this, typeof e === "string" && v.test(e) ? O(e) : e || [], !1).length;
        }
    });
    let $, C = /^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]*))$/;
    (O.fn.init = function (e, t, n) {
        let i, r;
        if (!e)
            return this;
        if (n = n || $,
        typeof e !== "string")
            return e.nodeType ? (this.context = this[0] = e,
            this.length = 1,
            this) : O.isFunction(e) ? void 0 !== n.ready ? n.ready(e) : e(O) : (void 0 !== e.selector && (this.selector = e.selector,
            this.context = e.context),
            O.makeArray(e, this));
        if (!(i = e[0] === "<" && e[e.length - 1] === ">" && e.length >= 3 ? [null, e, null] : C.exec(e)) || !i[1] && t)
            return !t || t.jquery ? (t || n).find(e) : this.constructor(t).find(e);
        if (i[1]) {
            if (t = t instanceof O ? t[0] : t,
            O.merge(this, O.parseHTML(i[1], t && t.nodeType ? t.ownerDocument || t : k, !0)),
            b.test(i[1]) && O.isPlainObject(t))
                for (i in t)
                    O.isFunction(this[i]) ? this[i](t[i]) : this.attr(i, t[i]);
            return this;
        }
        return (r = k.getElementById(i[2])) && r.parentNode && (this.length = 1,
        this[0] = r),
        this.context = k,
        this.selector = e,
        this;
    }
    ).prototype = O.fn,
    $ = O(k);
    const S = /^(?:parents|prev(?:Until|All))/
        , T = {
            children: !0,
            contents: !0,
            next: !0,
            prev: !0
        };

    function R(e, t) {
        for (; (e = e[t]) && e.nodeType !== 1;)
            ;
        return e;
    }
    O.fn.extend({
        has (e) {
            const t = O(e, this)
                , n = t.length;
            return this.filter(function () {
                for (let e = 0; e < n; e++)
                    if (O.contains(this, t[e]))
                        return !0;
            });
        },
        closest (e, t) {
            for (var n, i = 0, r = this.length, o = [], a = v.test(e) || typeof e !== "string" ? O(e, t || this.context) : 0; i < r; i++)
                for (n = this[i]; n && n !== t; n = n.parentNode)
                    if (n.nodeType < 11 && (a ? a.index(n) > -1 : n.nodeType === 1 && O.find.matchesSelector(n, e))) {
                        o.push(n);
                        break;
                    }
            return this.pushStack(o.length > 1 ? O.uniqueSort(o) : o);
        },
        index (e) {
            return e ? typeof e === "string" ? r.call(O(e), this[0]) : r.call(this, e.jquery ? e[0] : e) : this[0] && this[0].parentNode ? this.first().prevAll().length : -1;
        },
        add (e, t) {
            return this.pushStack(O.uniqueSort(O.merge(this.get(), O(e, t))));
        },
        addBack (e) {
            return this.add(e == null ? this.prevObject : this.prevObject.filter(e));
        }
    }),
    O.each({
        parent (e) {
            const t = e.parentNode;
            return t && t.nodeType !== 11 ? t : null;
        },
        parents (e) {
            return _(e, "parentNode");
        },
        parentsUntil (e, t, n) {
            return _(e, "parentNode", n);
        },
        next (e) {
            return R(e, "nextSibling");
        },
        prev (e) {
            return R(e, "previousSibling");
        },
        nextAll (e) {
            return _(e, "nextSibling");
        },
        prevAll (e) {
            return _(e, "previousSibling");
        },
        nextUntil (e, t, n) {
            return _(e, "nextSibling", n);
        },
        prevUntil (e, t, n) {
            return _(e, "previousSibling", n);
        },
        siblings (e) {
            return y((e.parentNode || {}).firstChild, e);
        },
        children (e) {
            return y(e.firstChild);
        },
        contents (e) {
            return e.contentDocument || O.merge([], e.childNodes);
        }
    }, (i, r) => {
        O.fn[i] = function (e, t) {
            let n = O.map(this, r, e);
            return i.slice(-5) !== "Until" && (t = e),
            t && typeof t === "string" && (n = O.filter(t, n)),
            this.length > 1 && (T[i] || O.uniqueSort(n),
            S.test(i) && n.reverse()),
            this.pushStack(n);
        };
    });
    let D, A = /\S+/g;

    function L() {
        k.removeEventListener("DOMContentLoaded", L),
        E.removeEventListener("load", L),
        O.ready();
    }
    O.Callbacks = function (i) {
        let n;
        i = typeof i === "string" ? (n = {},
        O.each(i.match(A) || [], (e, t) => {
            n[t] = !0;
        }),
        n) : O.extend({}, i);

        function r() {
            for (a = i.once,
            t = o = !0; d.length; l = -1)
                for (e = d.shift(); ++l < s.length;)
                    !1 === s[l].apply(e[0], e[1]) && i.stopOnFalse && (l = s.length,
                    e = !1);
            i.memory || (e = !1),
            o = !1,
            a && (s = e ? [] : "");
        }
        var o, e, t, a, s = [], d = [], l = -1, c = {
            add () {
                return s && (e && !o && (l = s.length - 1,
                d.push(e)),
                function n(e) {
                    O.each(e, (e, t) => {
                        O.isFunction(t) ? i.unique && c.has(t) || s.push(t) : t && t.length && O.type(t) !== "string" && n(t);
                    });
                }(arguments),
                e && !o && r()),
                this;
            },
            remove () {
                return O.each(arguments, (e, t) => {
                    for (var n; (n = O.inArray(t, s, n)) > -1;)
                        s.splice(n, 1),
                        n <= l && l--;
                }),
                this;
            },
            has (e) {
                return e ? O.inArray(e, s) > -1 : s.length > 0;
            },
            empty () {
                return s = s && [],
                this;
            },
            disable () {
                return a = d = [],
                s = e = "",
                this;
            },
            disabled () {
                return !s;
            },
            lock () {
                return a = d = [],
                e || (s = e = ""),
                this;
            },
            locked () {
                return !!a;
            },
            fireWith (e, t) {
                return a || (t = [e, (t = t || []).slice ? t.slice() : t],
                d.push(t),
                o || r()),
                this;
            },
            fire () {
                return c.fireWith(this, arguments),
                this;
            },
            fired () {
                return !!t;
            }
        };
        return c;
    }
    ,
    O.extend({
        Deferred (e) {
            var o = [["resolve", "done", O.Callbacks("once memory"), "resolved"], ["reject", "fail", O.Callbacks("once memory"), "rejected"], ["notify", "progress", O.Callbacks("memory")]]
                , r = "pending"
                , a = {
                    state () {
                        return r;
                    },
                    always () {
                        return s.done(arguments).fail(arguments),
                        this;
                    },
                    then () {
                        let r = arguments;
                        return O.Deferred((i) => {
                            O.each(o, (e, t) => {
                                const n = O.isFunction(r[e]) && r[e];
                                s[t[1]](function () {
                                    const e = n && n.apply(this, arguments);
                                    e && O.isFunction(e.promise) ? e.promise().progress(i.notify).done(i.resolve).fail(i.reject) : i[`${t[0]  }With`](this === a ? i.promise() : this, n ? [e] : arguments);
                                });
                            }),
                            r = null;
                        }).promise();
                    },
                    promise (e) {
                        return e != null ? O.extend(e, a) : a;
                    }
                }
                , s = {};
            return a.pipe = a.then,
            O.each(o, (e, t) => {
                const n = t[2]
                    , i = t[3];
                a[t[1]] = n.add,
                i && n.add(() => {
                    r = i;
                }, o[1 ^ e][2].disable, o[2][2].lock),
                s[t[0]] = function () {
                    return s[`${t[0]  }With`](this === s ? a : this, arguments),
                    this;
                }
                ,
                s[`${t[0]  }With`] = n.fireWith;
            }),
            a.promise(s),
            e && e.call(s, s),
            s;
        },
        when (e) {
            function t(t, n, i) {
                return function (e) {
                    n[t] = this,
                    i[t] = arguments.length > 1 ? c.call(arguments) : e,
                    i === r ? l.notifyWith(n, i) : --d || l.resolveWith(n, i);
                };
            }
            var r, n, i, o = 0, a = c.call(arguments), s = a.length, d = s !== 1 || e && O.isFunction(e.promise) ? s : 0, l = d === 1 ? e : O.Deferred();
            if (s > 1)
                for (r = new Array(s),
                n = new Array(s),
                i = new Array(s); o < s; o++)
                    a[o] && O.isFunction(a[o].promise) ? a[o].promise().progress(t(o, n, r)).done(t(o, i, a)).fail(l.reject) : --d;
            return d || l.resolveWith(i, a),
            l.promise();
        }
    }),
    O.fn.ready = function (e) {
        return O.ready.promise().done(e),
        this;
    }
    ,
    O.extend({
        isReady: !1,
        readyWait: 1,
        holdReady (e) {
            e ? O.readyWait++ : O.ready(!0);
        },
        ready (e) {
            (!0 === e ? --O.readyWait : O.isReady) || (O.isReady = !0) !== e && --O.readyWait > 0 || (D.resolveWith(k, [O]),
            O.fn.triggerHandler && (O(k).triggerHandler("ready"),
            O(k).off("ready")));
        }
    }),
    O.ready.promise = function (e) {
        return D || (D = O.Deferred(),
        k.readyState === "complete" || k.readyState !== "loading" && !k.documentElement.doScroll ? E.setTimeout(O.ready) : (k.addEventListener("DOMContentLoaded", L),
        E.addEventListener("load", L))),
        D.promise(e);
    }
    ,
    O.ready.promise();

    function N(e) {
        return e.nodeType === 1 || e.nodeType === 9 || !+e.nodeType;
    }
    const M = function (e, t, n, i, r, o, a) {
        let s = 0
            , d = e.length
            , l = n == null;
        if (O.type(n) === "object")
            for (s in r = !0,
            n)
                M(e, t, s, n[s], !0, o, a);
        else if (void 0 !== i && (r = !0,
        O.isFunction(i) || (a = !0),
        l && (t = a ? (t.call(e, i),
        null) : (l = t,
        function (e, t, n) {
            return l.call(O(e), n);
        }
        )),
        t))
            for (; s < d; s++)
                t(e[s], n, a ? i : i.call(e[s], s, t(e[s], n)));
        return r ? e : l ? t.call(e) : d ? t(e[0], n) : o;
    };

    function j() {
        this.expando = O.expando + j.uid++;
    }
    j.uid = 1,
    j.prototype = {
        register (e, t) {
            const n = t || {};
            return e.nodeType ? e[this.expando] = n : Object.defineProperty(e, this.expando, {
                value: n,
                writable: !0,
                configurable: !0
            }),
            e[this.expando];
        },
        cache (e) {
            if (!N(e))
                return {};
            let t = e[this.expando];
            return t || (t = {},
            N(e) && (e.nodeType ? e[this.expando] = t : Object.defineProperty(e, this.expando, {
                value: t,
                configurable: !0
            }))),
            t;
        },
        set (e, t, n) {
            let i, r = this.cache(e);
            if (typeof t === "string")
                r[t] = n;
            else
                for (i in t)
                    r[i] = t[i];
            return r;
        },
        get (e, t) {
            return void 0 === t ? this.cache(e) : e[this.expando] && e[this.expando][t];
        },
        access (e, t, n) {
            let i;
            return void 0 === t || t && typeof t === "string" && void 0 === n ? void 0 !== (i = this.get(e, t)) ? i : this.get(e, O.camelCase(t)) : (this.set(e, t, n),
            void 0 !== n ? n : t);
        },
        remove (e, t) {
            let n, i, r, o = e[this.expando];
            if (void 0 !== o) {
                if (void 0 === t)
                    this.register(e);
                else {
                    n = (i = O.isArray(t) ? t.concat(t.map(O.camelCase)) : (r = O.camelCase(t),
                    t in o ? [t, r] : (i = r) in o ? [i] : i.match(A) || [])).length;
                    for (; n--;)
                        delete o[i[n]];
                }
                void 0 !== t && !O.isEmptyObject(o) || (e.nodeType ? e[this.expando] = void 0 : delete e[this.expando]);
            }
        },
        hasData (e) {
            const t = e[this.expando];
            return void 0 !== t && !O.isEmptyObject(t);
        }
    };
    const P = new j
        , z = new j
        , I = /^(?:\{[\w\W]*\}|\[[\w\W]*\])$/
        , H = /[A-Z]/g;

    function q(e, t, n) {
        let i;
        if (void 0 === n && e.nodeType === 1)
            if (i = `data-${  t.replace(H, "-$&").toLowerCase()}`,
            typeof (n = e.getAttribute(i)) === "string") {
                try {
                    n = n === "true" || n !== "false" && (n === "null" ? null : `${+n  }` === n ? +n : I.test(n) ? O.parseJSON(n) : n);
                } catch (e) { }
                z.set(e, t, n);
            } else
                n = void 0;
        return n;
    }
    O.extend({
        hasData (e) {
            return z.hasData(e) || P.hasData(e);
        },
        data (e, t, n) {
            return z.access(e, t, n);
        },
        removeData (e, t) {
            z.remove(e, t);
        },
        _data (e, t, n) {
            return P.access(e, t, n);
        },
        _removeData (e, t) {
            P.remove(e, t);
        }
    }),
    O.fn.extend({
        data (i, e) {
            let t, n, r, o = this[0], a = o && o.attributes;
            if (void 0 !== i)
                return typeof i === "object" ? this.each(function () {
                    z.set(this, i);
                }) : M(this, function (t) {
                    let e, n;
                    if (o && void 0 === t) {
                        if (void 0 !== (e = z.get(o, i) || z.get(o, i.replace(H, "-$&").toLowerCase())))
                            return e;
                        if (n = O.camelCase(i),
                        void 0 !== (e = z.get(o, n)))
                            return e;
                        if (void 0 !== (e = q(o, n, void 0)))
                            return e;
                    } else
                        n = O.camelCase(i),
                        this.each(function () {
                            const e = z.get(this, n);
                            z.set(this, n, t),
                            i.indexOf("-") > -1 && void 0 !== e && z.set(this, i, t);
                        });
                }, null, e, arguments.length > 1, null, !0);
            if (this.length && (r = z.get(o),
            o.nodeType === 1 && !P.get(o, "hasDataAttrs"))) {
                for (t = a.length; t--;)
                    a[t] && (n = a[t].name).indexOf("data-") === 0 && (n = O.camelCase(n.slice(5)),
                    q(o, n, r[n]));
                P.set(o, "hasDataAttrs", !0);
            }
            return r;
        },
        removeData (e) {
            return this.each(function () {
                z.remove(this, e);
            });
        }
    }),
    O.extend({
        queue (e, t, n) {
            let i;
            return e ? (t = `${t || "fx"  }queue`,
            i = P.get(e, t),
            n && (!i || O.isArray(n) ? i = P.access(e, t, O.makeArray(n)) : i.push(n)),
            i || []) : void 0;
        },
        dequeue (e, t) {
            t = t || "fx";
            let n = O.queue(e, t)
                , i = n.length
                , r = n.shift()
                , o = O._queueHooks(e, t);
            r === "inprogress" && (r = n.shift(),
            i--),
            r && (t === "fx" && n.unshift("inprogress"),
            delete o.stop,
            r.call(e, () => {
                O.dequeue(e, t);
            }, o)),
            !i && o && o.empty.fire();
        },
        _queueHooks (e, t) {
            const n = `${t  }queueHooks`;
            return P.get(e, n) || P.access(e, n, {
                empty: O.Callbacks("once memory").add(() => {
                    P.remove(e, [`${t  }queue`, n]);
                })
            });
        }
    }),
    O.fn.extend({
        queue (t, n) {
            let e = 2;
            return typeof t !== "string" && (n = t,
            t = "fx",
            e--),
            arguments.length < e ? O.queue(this[0], t) : void 0 === n ? this : this.each(function () {
                const e = O.queue(this, t, n);
                O._queueHooks(this, t),
                t === "fx" && e[0] !== "inprogress" && O.dequeue(this, t);
            });
        },
        dequeue (e) {
            return this.each(function () {
                O.dequeue(this, e);
            });
        },
        clearQueue (e) {
            return this.queue(e || "fx", []);
        },
        promise (e, t) {
            function n() {
                --r || o.resolveWith(a, [a]);
            }
            var i, r = 1, o = O.Deferred(), a = this, s = this.length;
            for (typeof e !== "string" && (t = e,
            e = void 0),
            e = e || "fx"; s--;)
                (i = P.get(a[s], `${e  }queueHooks`)) && i.empty && (r++,
                i.empty.add(n));
            return n(),
            o.promise(t);
        }
    });

    function F(e, t) {
        return e = t || e,
        O.css(e, "display") === "none" || !O.contains(e.ownerDocument, e);
    }
    const B = /[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source
        , W = new RegExp(`^(?:([+-])=|)(${  B  })([a-z%]*)$`, "i")
        , U = ["Top", "Right", "Bottom", "Left"];

    function J(e, t, n, i) {
        let r, o = 1, a = 20, s = i ? function () {
                return i.cur();
            }
                : function () {
                    return O.css(e, t, "");
                }
            , d = s(), l = n && n[3] || (O.cssNumber[t] ? "" : "px"), c = (O.cssNumber[t] || l !== "px" && +d) && W.exec(O.css(e, t));
        if (c && c[3] !== l)
            for (l = l || c[3],
            n = n || [],
            c = +d || 1; c /= o = o || ".5",
                O.style(e, t, c + l),
                o !== (o = s() / d) && o !== 1 && --a;)
                ;
        return n && (c = +c || +d || 0,
        r = n[1] ? c + (n[1] + 1) * n[2] : +n[2],
        i && (i.unit = l,
        i.start = c,
        i.end = r)),
        r;
    }
    const V = /^(?:checkbox|radio)$/i
        , X = /<([\w:-]+)/
        , Z = /^$|\/(?:java|ecma)script/i
        , Y = {
            option: [1, "<select multiple='multiple'>", "</select>"],
            thead: [1, "<table>", "</table>"],
            col: [2, "<table><colgroup>", "</colgroup></table>"],
            tr: [2, "<table><tbody>", "</tbody></table>"],
            td: [3, "<table><tbody><tr>", "</tr></tbody></table>"],
            _default: [0, "", ""]
        };

    function G(e, t) {
        const n = void 0 !== e.getElementsByTagName ? e.getElementsByTagName(t || "*") : void 0 !== e.querySelectorAll ? e.querySelectorAll(t || "*") : [];
        return void 0 === t || t && O.nodeName(e, t) ? O.merge([e], n) : n;
    }

    function K(e, t) {
        for (let n = 0, i = e.length; n < i; n++)
            P.set(e[n], "globalEval", !t || P.get(t[n], "globalEval"));
    }
    Y.optgroup = Y.option,
    Y.tbody = Y.tfoot = Y.colgroup = Y.caption = Y.thead,
    Y.th = Y.td;
    let Q, ee, te = /<|&#?\w+;/;

    function ne(e, t, n, i, r) {
        for (var o, a, s, d, l, c, u = t.createDocumentFragment(), p = [], f = 0, h = e.length; f < h; f++)
            if ((o = e[f]) || o === 0)
                if (O.type(o) === "object")
                    O.merge(p, o.nodeType ? [o] : o);
                else if (te.test(o)) {
                    for (a = a || u.appendChild(t.createElement("div")),
                    s = (X.exec(o) || ["", ""])[1].toLowerCase(),
                    d = Y[s] || Y._default,
                    a.innerHTML = d[1] + O.htmlPrefilter(o) + d[2],
                    c = d[0]; c--;)
                        a = a.lastChild;
                    O.merge(p, a.childNodes),
                    (a = u.firstChild).textContent = "";
                } else
                    p.push(t.createTextNode(o));
        for (u.textContent = "",
        f = 0; o = p[f++];)
            if (i && O.inArray(o, i) > -1)
                r && r.push(o);
            else if (l = O.contains(o.ownerDocument, o),
            a = G(u.appendChild(o), "script"),
            l && K(a),
            n)
                for (c = 0; o = a[c++];)
                    Z.test(o.type || "") && n.push(o);
        return u;
    }
    Q = k.createDocumentFragment().appendChild(k.createElement("div")),
    (ee = k.createElement("input")).setAttribute("type", "radio"),
    ee.setAttribute("checked", "checked"),
    ee.setAttribute("name", "t"),
    Q.appendChild(ee),
    g.checkClone = Q.cloneNode(!0).cloneNode(!0).lastChild.checked,
    Q.innerHTML = "<textarea>x</textarea>",
    g.noCloneChecked = !!Q.cloneNode(!0).lastChild.defaultValue;
    const ie = /^key/
        , re = /^(?:mouse|pointer|contextmenu|drag|drop)|click/
        , oe = /^([^.]*)(?:\.(.+)|)/;

    function ae() {
        return !0;
    }

    function se() {
        return !1;
    }

    function de() {
        try {
            return k.activeElement;
        } catch (e) { }
    }

    function le(e, t, n, i, r, o) {
        let a, s;
        if (typeof t === "object") {
            for (s in typeof n !== "string" && (i = i || n,
            n = void 0),
            t)
                le(e, s, n, i, t[s], o);
            return e;
        }
        if (i == null && r == null ? (r = n,
        i = n = void 0) : r == null && (typeof n === "string" ? (r = i,
        i = void 0) : (r = i,
        i = n,
        n = void 0)),
        !1 === r)
            r = se;
        else if (!r)
            return e;
        return o === 1 && (a = r,
        (r = function (e) {
            return O().off(e),
            a.apply(this, arguments);
        }
        ).guid = a.guid || (a.guid = O.guid++)),
        e.each(function () {
            O.event.add(this, t, r, i, n);
        });
    }
    O.event = {
        global: {},
        add (t, e, n, i, r) {
            let o, a, s, d, l, c, u, p, f, h, m, g = P.get(t);
            if (g)
                for (n.handler && (n = (o = n).handler,
                r = o.selector),
                n.guid || (n.guid = O.guid++),
                (d = g.events) || (d = g.events = {}),
                (a = g.handle) || (a = g.handle = function (e) {
                    return void 0 !== O && O.event.triggered !== e.type ? O.event.dispatch.apply(t, arguments) : void 0;
                }
                ),
                l = (e = (e || "").match(A) || [""]).length; l--;)
                    f = m = (s = oe.exec(e[l]) || [])[1],
                    h = (s[2] || "").split(".").sort(),
                    f && (u = O.event.special[f] || {},
                    f = (r ? u.delegateType : u.bindType) || f,
                    u = O.event.special[f] || {},
                    c = O.extend({
                        type: f,
                        origType: m,
                        data: i,
                        handler: n,
                        guid: n.guid,
                        selector: r,
                        needsContext: r && O.expr.match.needsContext.test(r),
                        namespace: h.join(".")
                    }, o),
                    (p = d[f]) || ((p = d[f] = []).delegateCount = 0,
                    u.setup && !1 !== u.setup.call(t, i, h, a) || t.addEventListener && t.addEventListener(f, a)),
                    u.add && (u.add.call(t, c),
                    c.handler.guid || (c.handler.guid = n.guid)),
                    r ? p.splice(p.delegateCount++, 0, c) : p.push(c),
                    O.event.global[f] = !0);
        },
        remove (e, t, n, i, r) {
            let o, a, s, d, l, c, u, p, f, h, m, g = P.hasData(e) && P.get(e);
            if (g && (d = g.events)) {
                for (l = (t = (t || "").match(A) || [""]).length; l--;)
                    if (f = m = (s = oe.exec(t[l]) || [])[1],
                    h = (s[2] || "").split(".").sort(),
                    f) {
                        for (u = O.event.special[f] || {},
                        p = d[f = (i ? u.delegateType : u.bindType) || f] || [],
                        s = s[2] && new RegExp(`(^|\\.)${  h.join("\\.(?:.*\\.|)")  }(\\.|$)`),
                        a = o = p.length; o--;)
                            c = p[o],
                            !r && m !== c.origType || n && n.guid !== c.guid || s && !s.test(c.namespace) || i && i !== c.selector && (i !== "**" || !c.selector) || (p.splice(o, 1),
                            c.selector && p.delegateCount--,
                            u.remove && u.remove.call(e, c));
                        a && !p.length && (u.teardown && !1 !== u.teardown.call(e, h, g.handle) || O.removeEvent(e, f, g.handle),
                        delete d[f]);
                    } else
                        for (f in d)
                            O.event.remove(e, f + t[l], n, i, !0);
                O.isEmptyObject(d) && P.remove(e, "handle events");
            }
        },
        dispatch (e) {
            e = O.event.fix(e);
            let t, n, i, r, o, a = [], s = c.call(arguments), d = (P.get(this, "events") || {})[e.type] || [], l = O.event.special[e.type] || {};
            if ((s[0] = e).delegateTarget = this,
            !l.preDispatch || !1 !== l.preDispatch.call(this, e)) {
                for (a = O.event.handlers.call(this, e, d),
                t = 0; (r = a[t++]) && !e.isPropagationStopped();)
                    for (e.currentTarget = r.elem,
                    n = 0; (o = r.handlers[n++]) && !e.isImmediatePropagationStopped();)
                        e.rnamespace && !e.rnamespace.test(o.namespace) || (e.handleObj = o,
                        e.data = o.data,
                        void 0 !== (i = ((O.event.special[o.origType] || {}).handle || o.handler).apply(r.elem, s)) && !1 === (e.result = i) && (e.preventDefault(),
                        e.stopPropagation()));
                return l.postDispatch && l.postDispatch.call(this, e),
                e.result;
            }
        },
        handlers (e, t) {
            let n, i, r, o, a = [], s = t.delegateCount, d = e.target;
            if (s && d.nodeType && (e.type !== "click" || isNaN(e.button) || e.button < 1))
                for (; d !== this; d = d.parentNode || this)
                    if (d.nodeType === 1 && (!0 !== d.disabled || e.type !== "click")) {
                        for (i = [],
                        n = 0; n < s; n++)
                            void 0 === i[r = `${(o = t[n]).selector  } `] && (i[r] = o.needsContext ? O(r, this).index(d) > -1 : O.find(r, this, null, [d]).length),
                            i[r] && i.push(o);
                        i.length && a.push({
                            elem: d,
                            handlers: i
                        });
                    }
            return s < t.length && a.push({
                elem: this,
                handlers: t.slice(s)
            }),
            a;
        },
        props: "altKey bubbles cancelable ctrlKey currentTarget detail eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),
        fixHooks: {},
        keyHooks: {
            props: "char charCode key keyCode".split(" "),
            filter (e, t) {
                return e.which == null && (e.which = t.charCode != null ? t.charCode : t.keyCode),
                e;
            }
        },
        mouseHooks: {
            props: "button buttons clientX clientY offsetX offsetY pageX pageY screenX screenY toElement".split(" "),
            filter (e, t) {
                let n, i, r, o = t.button;
                return e.pageX == null && t.clientX != null && (i = (n = e.target.ownerDocument || k).documentElement,
                r = n.body,
                e.pageX = t.clientX + (i && i.scrollLeft || r && r.scrollLeft || 0) - (i && i.clientLeft || r && r.clientLeft || 0),
                e.pageY = t.clientY + (i && i.scrollTop || r && r.scrollTop || 0) - (i && i.clientTop || r && r.clientTop || 0)),
                e.which || void 0 === o || (e.which = 1 & o ? 1 : 2 & o ? 3 : 4 & o ? 2 : 0),
                e;
            }
        },
        fix (e) {
            if (e[O.expando])
                return e;
            let t, n, i, r = e.type, o = e, a = this.fixHooks[r];
            for (a || (this.fixHooks[r] = a = re.test(r) ? this.mouseHooks : ie.test(r) ? this.keyHooks : {}),
            i = a.props ? this.props.concat(a.props) : this.props,
            e = new O.Event(o),
            t = i.length; t--;)
                e[n = i[t]] = o[n];
            return e.target || (e.target = k),
            e.target.nodeType === 3 && (e.target = e.target.parentNode),
            a.filter ? a.filter(e, o) : e;
        },
        special: {
            load: {
                noBubble: !0
            },
            focus: {
                trigger () {
                    return this !== de() && this.focus ? (this.focus(),
                    !1) : void 0;
                },
                delegateType: "focusin"
            },
            blur: {
                trigger () {
                    return this === de() && this.blur ? (this.blur(),
                    !1) : void 0;
                },
                delegateType: "focusout"
            },
            click: {
                trigger () {
                    return this.type === "checkbox" && this.click && O.nodeName(this, "input") ? (this.click(),
                    !1) : void 0;
                },
                _default (e) {
                    return O.nodeName(e.target, "a");
                }
            },
            beforeunload: {
                postDispatch (e) {
                    void 0 !== e.result && e.originalEvent && (e.originalEvent.returnValue = e.result);
                }
            }
        }
    },
    O.removeEvent = function (e, t, n) {
        e.removeEventListener && e.removeEventListener(t, n);
    }
    ,
    O.Event = function (e, t) {
        return this instanceof O.Event ? (e && e.type ? (this.originalEvent = e,
        this.type = e.type,
        this.isDefaultPrevented = e.defaultPrevented || void 0 === e.defaultPrevented && !1 === e.returnValue ? ae : se) : this.type = e,
        t && O.extend(this, t),
        this.timeStamp = e && e.timeStamp || O.now(),
        void (this[O.expando] = !0)) : new O.Event(e, t);
    }
    ,
    O.Event.prototype = {
        constructor: O.Event,
        isDefaultPrevented: se,
        isPropagationStopped: se,
        isImmediatePropagationStopped: se,
        preventDefault () {
            const e = this.originalEvent;
            this.isDefaultPrevented = ae,
            e && e.preventDefault();
        },
        stopPropagation () {
            const e = this.originalEvent;
            this.isPropagationStopped = ae,
            e && e.stopPropagation();
        },
        stopImmediatePropagation () {
            const e = this.originalEvent;
            this.isImmediatePropagationStopped = ae,
            e && e.stopImmediatePropagation(),
            this.stopPropagation();
        }
    },
    O.each({
        mouseenter: "mouseover",
        mouseleave: "mouseout",
        pointerenter: "pointerover",
        pointerleave: "pointerout"
    }, (e, r) => {
        O.event.special[e] = {
            delegateType: r,
            bindType: r,
            handle (e) {
                let t, n = e.relatedTarget, i = e.handleObj;
                return n && (n === this || O.contains(this, n)) || (e.type = i.origType,
                t = i.handler.apply(this, arguments),
                e.type = r),
                t;
            }
        };
    }),
    O.fn.extend({
        on (e, t, n, i) {
            return le(this, e, t, n, i);
        },
        one (e, t, n, i) {
            return le(this, e, t, n, i, 1);
        },
        off (e, t, n) {
            let i, r;
            if (e && e.preventDefault && e.handleObj)
                return i = e.handleObj,
                O(e.delegateTarget).off(i.namespace ? `${i.origType  }.${  i.namespace}` : i.origType, i.selector, i.handler),
                this;
            if (typeof e !== "object")
                return !1 !== t && typeof t !== "function" || (n = t,
                t = void 0),
                !1 === n && (n = se),
                this.each(function () {
                    O.event.remove(this, e, n, t);
                });
            for (r in e)
                this.off(r, t, e[r]);
            return this;
        }
    });
    const ce = /<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:-]+)[^>]*)\/>/gi
        , ue = /<script|<style|<link/i
        , pe = /checked\s*(?:[^=]|=\s*.checked.)/i
        , fe = /^true\/(.*)/
        , he = /^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;

    function me(e, t) {
        return O.nodeName(e, "table") && O.nodeName(t.nodeType !== 11 ? t : t.firstChild, "tr") ? e.getElementsByTagName("tbody")[0] || e.appendChild(e.ownerDocument.createElement("tbody")) : e;
    }

    function ge(e) {
        return e.type = `${e.getAttribute("type") !== null  }/${  e.type}`,
        e;
    }

    function _e(e) {
        const t = fe.exec(e.type);
        return t ? e.type = t[1] : e.removeAttribute("type"),
        e;
    }

    function ye(e, t) {
        let n, i, r, o, a, s, d, l;
        if (t.nodeType === 1) {
            if (P.hasData(e) && (o = P.access(e),
            a = P.set(t, o),
            l = o.events))
                for (r in delete a.handle,
                a.events = {},
                l)
                    for (n = 0,
                    i = l[r].length; n < i; n++)
                        O.event.add(t, r, l[r][n]);
            z.hasData(e) && (s = z.access(e),
            d = O.extend({}, s),
            z.set(t, d));
        }
    }

    function ve(n, i, r, o) {
        i = m.apply([], i);
        let e, t, a, s, d, l, c = 0, u = n.length, p = u - 1, f = i[0], h = O.isFunction(f);
        if (h || u > 1 && typeof f === "string" && !g.checkClone && pe.test(f))
            return n.each(function (e) {
                const t = n.eq(e);
                h && (i[0] = f.call(this, e, t.html())),
                ve(t, i, r, o);
            });
        if (u && (t = (e = ne(i, n[0].ownerDocument, !1, n, o)).firstChild,
        e.childNodes.length === 1 && (e = t),
        t || o)) {
            for (s = (a = O.map(G(e, "script"), ge)).length; c < u; c++)
                d = e,
                c !== p && (d = O.clone(d, !0, !0),
                s && O.merge(a, G(d, "script"))),
                r.call(n[c], d, c);
            if (s)
                for (l = a[a.length - 1].ownerDocument,
                O.map(a, _e),
                c = 0; c < s; c++)
                    d = a[c],
                    Z.test(d.type || "") && !P.access(d, "globalEval") && O.contains(l, d) && (d.src ? O._evalUrl && O._evalUrl(d.src) : O.globalEval(d.textContent.replace(he, "")));
        }
        return n;
    }

    function be(e, t, n) {
        for (var i, r = t ? O.filter(t, e) : e, o = 0; (i = r[o]) != null; o++)
            n || i.nodeType !== 1 || O.cleanData(G(i)),
            i.parentNode && (n && O.contains(i.ownerDocument, i) && K(G(i, "script")),
            i.parentNode.removeChild(i));
        return e;
    }
    O.extend({
        htmlPrefilter (e) {
            return e.replace(ce, "<$1></$2>");
        },
        clone (e, t, n) {
            let i, r, o, a, s, d, l, c = e.cloneNode(!0), u = O.contains(e.ownerDocument, e);
            if (!(g.noCloneChecked || e.nodeType !== 1 && e.nodeType !== 11 || O.isXMLDoc(e)))
                for (a = G(c),
                i = 0,
                r = (o = G(e)).length; i < r; i++)
                    s = o[i],
                    (l = (d = a[i]).nodeName.toLowerCase()) === "input" && V.test(s.type) ? d.checked = s.checked : l !== "input" && l !== "textarea" || (d.defaultValue = s.defaultValue);
            if (t)
                if (n)
                    for (o = o || G(e),
                    a = a || G(c),
                    i = 0,
                    r = o.length; i < r; i++)
                        ye(o[i], a[i]);
                else
                    ye(e, c);
            return (a = G(c, "script")).length > 0 && K(a, !u && G(e, "script")),
            c;
        },
        cleanData (e) {
            for (var t, n, i, r = O.event.special, o = 0; void 0 !== (n = e[o]); o++)
                if (N(n)) {
                    if (t = n[P.expando]) {
                        if (t.events)
                            for (i in t.events)
                                r[i] ? O.event.remove(n, i) : O.removeEvent(n, i, t.handle);
                        n[P.expando] = void 0;
                    }
                    n[z.expando] && (n[z.expando] = void 0);
                }
        }
    }),
    O.fn.extend({
        domManip: ve,
        detach (e) {
            return be(this, e, !0);
        },
        remove (e) {
            return be(this, e);
        },
        text (e) {
            return M(this, function (e) {
                return void 0 === e ? O.text(this) : this.empty().each(function () {
                    this.nodeType !== 1 && this.nodeType !== 11 && this.nodeType !== 9 || (this.textContent = e);
                });
            }, null, e, arguments.length);
        },
        append () {
            return ve(this, arguments, function (e) {
                this.nodeType !== 1 && this.nodeType !== 11 && this.nodeType !== 9 || me(this, e).appendChild(e);
            });
        },
        prepend () {
            return ve(this, arguments, function (e) {
                let t;
                this.nodeType !== 1 && this.nodeType !== 11 && this.nodeType !== 9 || (t = me(this, e)).insertBefore(e, t.firstChild);
            });
        },
        before () {
            return ve(this, arguments, function (e) {
                this.parentNode && this.parentNode.insertBefore(e, this);
            });
        },
        after () {
            return ve(this, arguments, function (e) {
                this.parentNode && this.parentNode.insertBefore(e, this.nextSibling);
            });
        },
        empty () {
            for (var e, t = 0; (e = this[t]) != null; t++)
                e.nodeType === 1 && (O.cleanData(G(e, !1)),
                e.textContent = "");
            return this;
        },
        clone (e, t) {
            return e = e != null && e,
            t = t == null ? e : t,
            this.map(function () {
                return O.clone(this, e, t);
            });
        },
        html (e) {
            return M(this, function (e) {
                let t = this[0] || {}
                    , n = 0
                    , i = this.length;
                if (void 0 === e && t.nodeType === 1)
                    return t.innerHTML;
                if (typeof e === "string" && !ue.test(e) && !Y[(X.exec(e) || ["", ""])[1].toLowerCase()]) {
                    e = O.htmlPrefilter(e);
                    try {
                        for (; n < i; n++)
                            (t = this[n] || {}).nodeType === 1 && (O.cleanData(G(t, !1)),
                            t.innerHTML = e);
                        t = 0;
                    } catch (e) { }
                }
                t && this.empty().append(e);
            }, null, e, arguments.length);
        },
        replaceWith () {
            const n = [];
            return ve(this, arguments, function (e) {
                const t = this.parentNode;
                O.inArray(this, n) < 0 && (O.cleanData(G(this)),
                t && t.replaceChild(e, this));
            }, n);
        }
    }),
    O.each({
        appendTo: "append",
        prependTo: "prepend",
        insertBefore: "before",
        insertAfter: "after",
        replaceAll: "replaceWith"
    }, (e, a) => {
        O.fn[e] = function (e) {
            for (var t, n = [], i = O(e), r = i.length - 1, o = 0; o <= r; o++)
                t = o === r ? this : this.clone(!0),
                O(i[o])[a](t),
                s.apply(n, t.get());
            return this.pushStack(n);
        };
    });
    let we, xe = {
        HTML: "block",
        BODY: "block"
    };

    function Ee(e, t) {
        const n = O(t.createElement(e)).appendTo(t.body)
            , i = O.css(n[0], "display");
        return n.detach(),
        i;
    }

    function ke(e) {
        let t = k
            , n = xe[e];
        return n || ((n = Ee(e, t)) !== "none" && n || ((t = (we = (we || O("<iframe frameborder='0' width='0' height='0'/>")).appendTo(t.documentElement))[0].contentDocument).write(),
        t.close(),
        n = Ee(e, t),
        we.detach()),
        xe[e] = n),
        n;
    }

    function Oe(e, t, n, i) {
        let r, o, a = {};
        for (o in t)
            a[o] = e.style[o],
            e.style[o] = t[o];
        for (o in r = n.apply(e, i || []),
        t)
            e.style[o] = a[o];
        return r;
    }
    let $e, Ce, Se, Te, Re, De, Ae = /^margin/, Le = new RegExp(`^(${  B  })(?!px)[a-z%]+$`, "i"), Ne = function (e) {
            let t = e.ownerDocument.defaultView;
            return t && t.opener || (t = E),
            t.getComputedStyle(e);
        }, Me = k.documentElement;

    function je(e, t, n) {
        let i, r, o, a, s = e.style;
        return (a = (n = n || Ne(e)) ? n.getPropertyValue(t) || n[t] : void 0) !== "" && void 0 !== a || O.contains(e.ownerDocument, e) || (a = O.style(e, t)),
        n && !g.pixelMarginRight() && Le.test(a) && Ae.test(t) && (i = s.width,
        r = s.minWidth,
        o = s.maxWidth,
        s.minWidth = s.maxWidth = s.width = a,
        a = n.width,
        s.width = i,
        s.minWidth = r,
        s.maxWidth = o),
        void 0 !== a ? `${a  }` : a;
    }

    function Pe(e, t) {
        return {
            get () {
                return e() ? void delete this.get : (this.get = t).apply(this, arguments);
            }
        };
    }

    function ze() {
        De.style.cssText = "-webkit-box-sizing:border-box;-moz-box-sizing:border-box;box-sizing:border-box;position:relative;display:block;margin:auto;border:1px;padding:1px;top:1%;width:50%",
        De.innerHTML = "",
        Me.appendChild(Re);
        const e = E.getComputedStyle(De);
        $e = e.top !== "1%",
        Te = e.marginLeft === "2px",
        Ce = e.width === "4px",
        De.style.marginRight = "50%",
        Se = e.marginRight === "4px",
        Me.removeChild(Re);
    }
    Re = k.createElement("div"),
    (De = k.createElement("div")).style && (De.style.backgroundClip = "content-box",
    De.cloneNode(!0).style.backgroundClip = "",
    g.clearCloneStyle = De.style.backgroundClip === "content-box",
    Re.style.cssText = "border:0;width:8px;height:0;top:0;left:-9999px;padding:0;margin-top:1px;position:absolute",
    Re.appendChild(De),
    O.extend(g, {
        pixelPosition () {
            return ze(),
            $e;
        },
        boxSizingReliable () {
            return Ce == null && ze(),
            Ce;
        },
        pixelMarginRight () {
            return Ce == null && ze(),
            Se;
        },
        reliableMarginLeft () {
            return Ce == null && ze(),
            Te;
        },
        reliableMarginRight () {
            let e, t = De.appendChild(k.createElement("div"));
            return t.style.cssText = De.style.cssText = "-webkit-box-sizing:content-box;box-sizing:content-box;display:block;margin:0;border:0;padding:0",
            t.style.marginRight = t.style.width = "0",
            De.style.width = "1px",
            Me.appendChild(Re),
            e = !parseFloat(E.getComputedStyle(t).marginRight),
            Me.removeChild(Re),
            De.removeChild(t),
            e;
        }
    }));
    const Ie = /^(none|table(?!-c[ea]).+)/
        , He = {
            position: "absolute",
            visibility: "hidden",
            display: "block"
        }
        , qe = {
            letterSpacing: "0",
            fontWeight: "400"
        }
        , Fe = ["Webkit", "O", "Moz", "ms"]
        , Be = k.createElement("div").style;

    function We(e) {
        if (e in Be)
            return e;
        for (let t = e[0].toUpperCase() + e.slice(1), n = Fe.length; n--;)
            if ((e = Fe[n] + t) in Be)
                return e;
    }

    function Ue(e, t, n) {
        const i = W.exec(t);
        return i ? Math.max(0, i[2] - (n || 0)) + (i[3] || "px") : t;
    }

    function Je(e, t, n, i, r) {
        for (var o = n === (i ? "border" : "content") ? 4 : t === "width" ? 1 : 0, a = 0; o < 4; o += 2)
            n === "margin" && (a += O.css(e, n + U[o], !0, r)),
            i ? (n === "content" && (a -= O.css(e, `padding${  U[o]}`, !0, r)),
            n !== "margin" && (a -= O.css(e, `border${  U[o]  }Width`, !0, r))) : (a += O.css(e, `padding${  U[o]}`, !0, r),
            n !== "padding" && (a += O.css(e, `border${  U[o]  }Width`, !0, r)));
        return a;
    }

    function Ve(e, t, n) {
        let i = !0
            , r = t === "width" ? e.offsetWidth : e.offsetHeight
            , o = Ne(e)
            , a = O.css(e, "boxSizing", !1, o) === "border-box";
        if (k.msFullscreenElement && E.top !== E && e.getClientRects().length && (r = Math.round(100 * e.getBoundingClientRect()[t])),
        r <= 0 || r == null) {
            if (((r = je(e, t, o)) < 0 || r == null) && (r = e.style[t]),
            Le.test(r))
                return r;
            i = a && (g.boxSizingReliable() || r === e.style[t]),
            r = parseFloat(r) || 0;
        }
        return `${r + Je(e, t, n || (a ? "border" : "content"), i, o)  }px`;
    }

    function Xe(e, t) {
        for (var n, i, r, o = [], a = 0, s = e.length; a < s; a++)
            (i = e[a]).style && (o[a] = P.get(i, "olddisplay"),
            n = i.style.display,
            t ? (o[a] || n !== "none" || (i.style.display = ""),
            i.style.display === "" && F(i) && (o[a] = P.access(i, "olddisplay", ke(i.nodeName)))) : (r = F(i),
            n === "none" && r || P.set(i, "olddisplay", r ? n : O.css(i, "display"))));
        for (a = 0; a < s; a++)
            (i = e[a]).style && (t && i.style.display !== "none" && i.style.display !== "" || (i.style.display = t ? o[a] || "" : "none"));
        return e;
    }

    function Ze(e, t, n, i, r) {
        return new Ze.prototype.init(e, t, n, i, r);
    }
    O.extend({
        cssHooks: {
            opacity: {
                get (e, t) {
                    if (t) {
                        const n = je(e, "opacity");
                        return n === "" ? "1" : n;
                    }
                }
            }
        },
        cssNumber: {
            animationIterationCount: !0,
            columnCount: !0,
            fillOpacity: !0,
            flexGrow: !0,
            flexShrink: !0,
            fontWeight: !0,
            lineHeight: !0,
            opacity: !0,
            order: !0,
            orphans: !0,
            widows: !0,
            zIndex: !0,
            zoom: !0
        },
        cssProps: {
            float: "cssFloat"
        },
        style (e, t, n, i) {
            if (e && e.nodeType !== 3 && e.nodeType !== 8 && e.style) {
                let r, o, a, s = O.camelCase(t), d = e.style;
                return t = O.cssProps[s] || (O.cssProps[s] = We(s) || s),
                a = O.cssHooks[t] || O.cssHooks[s],
                void 0 === n ? a && "get" in a && void 0 !== (r = a.get(e, !1, i)) ? r : d[t] : ((o = typeof n) == "string" && (r = W.exec(n)) && r[1] && (n = J(e, t, r),
                o = "number"),
                void (n != null && n == n && (o === "number" && (n += r && r[3] || (O.cssNumber[s] ? "" : "px")),
                g.clearCloneStyle || n !== "" || t.indexOf("background") !== 0 || (d[t] = "inherit"),
                a && "set" in a && void 0 === (n = a.set(e, n, i)) || (d[t] = n))));
            }
        },
        css (e, t, n, i) {
            let r, o, a, s = O.camelCase(t);
            return t = O.cssProps[s] || (O.cssProps[s] = We(s) || s),
            (a = O.cssHooks[t] || O.cssHooks[s]) && "get" in a && (r = a.get(e, !0, n)),
            void 0 === r && (r = je(e, t, i)),
            r === "normal" && t in qe && (r = qe[t]),
            n === "" || n ? (o = parseFloat(r),
            !0 === n || isFinite(o) ? o || 0 : r) : r;
        }
    }),
    O.each(["height", "width"], (e, a) => {
        O.cssHooks[a] = {
            get (e, t, n) {
                return t ? Ie.test(O.css(e, "display")) && e.offsetWidth === 0 ? Oe(e, He, () => Ve(e, a, n)) : Ve(e, a, n) : void 0;
            },
            set (e, t, n) {
                let i, r = n && Ne(e), o = n && Je(e, a, n, O.css(e, "boxSizing", !1, r) === "border-box", r);
                return o && (i = W.exec(t)) && (i[3] || "px") !== "px" && (e.style[a] = t,
                t = O.css(e, a)),
                Ue(0, t, o);
            }
        };
    }),
    O.cssHooks.marginLeft = Pe(g.reliableMarginLeft, (e, t) => t ? `${parseFloat(je(e, "marginLeft")) || e.getBoundingClientRect().left - Oe(e, {
        marginLeft: 0
    }, () => e.getBoundingClientRect().left)  }px` : void 0),
    O.cssHooks.marginRight = Pe(g.reliableMarginRight, (e, t) => t ? Oe(e, {
        display: "inline-block"
    }, je, [e, "marginRight"]) : void 0),
    O.each({
        margin: "",
        padding: "",
        border: "Width"
    }, (r, o) => {
        O.cssHooks[r + o] = {
            expand (e) {
                for (var t = 0, n = {}, i = typeof e === "string" ? e.split(" ") : [e]; t < 4; t++)
                    n[r + U[t] + o] = i[t] || i[t - 2] || i[0];
                return n;
            }
        },
        Ae.test(r) || (O.cssHooks[r + o].set = Ue);
    }),
    O.fn.extend({
        css (e, t) {
            return M(this, (e, t, n) => {
                let i, r, o = {}, a = 0;
                if (O.isArray(t)) {
                    for (i = Ne(e),
                    r = t.length; a < r; a++)
                        o[t[a]] = O.css(e, t[a], !1, i);
                    return o;
                }
                return void 0 !== n ? O.style(e, t, n) : O.css(e, t);
            }, e, t, arguments.length > 1);
        },
        show () {
            return Xe(this, !0);
        },
        hide () {
            return Xe(this);
        },
        toggle (e) {
            return typeof e === "boolean" ? e ? this.show() : this.hide() : this.each(function () {
                F(this) ? O(this).show() : O(this).hide();
            });
        }
    }),
    ((O.Tween = Ze).prototype = {
        constructor: Ze,
        init (e, t, n, i, r, o) {
            this.elem = e,
            this.prop = n,
            this.easing = r || O.easing._default,
            this.options = t,
            this.start = this.now = this.cur(),
            this.end = i,
            this.unit = o || (O.cssNumber[n] ? "" : "px");
        },
        cur () {
            const e = Ze.propHooks[this.prop];
            return e && e.get ? e.get(this) : Ze.propHooks._default.get(this);
        },
        run (e) {
            let t, n = Ze.propHooks[this.prop];
            return this.options.duration ? this.pos = t = O.easing[this.easing](e, this.options.duration * e, 0, 1, this.options.duration) : this.pos = t = e,
            this.now = (this.end - this.start) * t + this.start,
            this.options.step && this.options.step.call(this.elem, this.now, this),
            n && n.set ? n.set(this) : Ze.propHooks._default.set(this),
            this;
        }
    }).init.prototype = Ze.prototype,
    (Ze.propHooks = {
        _default: {
            get (e) {
                let t;
                return e.elem.nodeType !== 1 || e.elem[e.prop] != null && e.elem.style[e.prop] == null ? e.elem[e.prop] : (t = O.css(e.elem, e.prop, "")) && t !== "auto" ? t : 0;
            },
            set (e) {
                O.fx.step[e.prop] ? O.fx.step[e.prop](e) : e.elem.nodeType !== 1 || e.elem.style[O.cssProps[e.prop]] == null && !O.cssHooks[e.prop] ? e.elem[e.prop] = e.now : O.style(e.elem, e.prop, e.now + e.unit);
            }
        }
    }).scrollTop = Ze.propHooks.scrollLeft = {
        set (e) {
            e.elem.nodeType && e.elem.parentNode && (e.elem[e.prop] = e.now);
        }
    },
    O.easing = {
        linear (e) {
            return e;
        },
        swing (e) {
            return .5 - Math.cos(e * Math.PI) / 2;
        },
        _default: "swing"
    },
    O.fx = Ze.prototype.init,
    O.fx.step = {};
    let Ye, Ge, Ke, Qe, et, tt = /^(?:toggle|show|hide)$/, nt = /queueHooks$/;

    function it() {
        return E.setTimeout(() => {
            Ye = void 0;
        }),
        Ye = O.now();
    }

    function rt(e, t) {
        let n, i = 0, r = {
            height: e
        };
        for (t = t ? 1 : 0; i < 4; i += 2 - t)
            r[`margin${  n = U[i]}`] = r[`padding${  n}`] = e;
        return t && (r.opacity = r.width = e),
        r;
    }

    function ot(e, t, n) {
        for (var i, r = (at.tweeners[t] || []).concat(at.tweeners["*"]), o = 0, a = r.length; o < a; o++)
            if (i = r[o].call(n, t, e))
                return i;
    }

    function at(o, e, t) {
        var n, a, i = 0, r = at.prefilters.length, s = O.Deferred().always(() => {
                delete d.elem;
            }), d = function () {
                if (a)
                    return !1;
                for (var e = Ye || it(), t = Math.max(0, l.startTime + l.duration - e), n = 1 - (t / l.duration || 0), i = 0, r = l.tweens.length; i < r; i++)
                    l.tweens[i].run(n);
                return s.notifyWith(o, [l, n, t]),
                n < 1 && r ? t : (s.resolveWith(o, [l]),
                !1);
            }, l = s.promise({
                elem: o,
                props: O.extend({}, e),
                opts: O.extend(!0, {
                    specialEasing: {},
                    easing: O.easing._default
                }, t),
                originalProperties: e,
                originalOptions: t,
                startTime: Ye || it(),
                duration: t.duration,
                tweens: [],
                createTween (e, t) {
                    const n = O.Tween(o, l.opts, e, t, l.opts.specialEasing[e] || l.opts.easing);
                    return l.tweens.push(n),
                    n;
                },
                stop (e) {
                    let t = 0
                        , n = e ? l.tweens.length : 0;
                    if (a)
                        return this;
                    for (a = !0; t < n; t++)
                        l.tweens[t].run(1);
                    return e ? (s.notifyWith(o, [l, 1, 0]),
                    s.resolveWith(o, [l, e])) : s.rejectWith(o, [l, e]),
                    this;
                }
            }), c = l.props;
        for (function (e, t) {
            let n, i, r, o, a;
            for (n in e)
                if (r = t[i = O.camelCase(n)],
                o = e[n],
                O.isArray(o) && (r = o[1],
                o = e[n] = o[0]),
                n !== i && (e[i] = o,
                delete e[n]),
                (a = O.cssHooks[i]) && "expand" in a)
                    for (n in o = a.expand(o),
                    delete e[i],
                    o)
                        n in e || (e[n] = o[n],
                        t[n] = r);
                else
                    t[i] = r;
        }(c, l.opts.specialEasing); i < r; i++)
            if (n = at.prefilters[i].call(l, o, c, l.opts))
                return O.isFunction(n.stop) && (O._queueHooks(l.elem, l.opts.queue).stop = O.proxy(n.stop, n)),
                n;
        return O.map(c, ot, l),
        O.isFunction(l.opts.start) && l.opts.start.call(o, l),
        O.fx.timer(O.extend(d, {
            elem: o,
            anim: l,
            queue: l.opts.queue
        })),
        l.progress(l.opts.progress).done(l.opts.done, l.opts.complete).fail(l.opts.fail).always(l.opts.always);
    }
    O.Animation = O.extend(at, {
        tweeners: {
            "*": [function (e, t) {
                const n = this.createTween(e, t);
                return J(n.elem, e, W.exec(t), n),
                n;
            }
            ]
        },
        tweener (e, t) {
            for (var n, i = 0, r = (e = O.isFunction(e) ? (t = e,
            ["*"]) : e.match(A)).length; i < r; i++)
                n = e[i],
                at.tweeners[n] = at.tweeners[n] || [],
                at.tweeners[n].unshift(t);
        },
        prefilters: [function (t, e, n) {
            let i, r, o, a, s, d, l, c = this, u = {}, p = t.style, f = t.nodeType && F(t), h = P.get(t, "fxshow");
            for (i in n.queue || ((s = O._queueHooks(t, "fx")).unqueued == null && (s.unqueued = 0,
            d = s.empty.fire,
            s.empty.fire = function () {
                s.unqueued || d();
            }
            ),
            s.unqueued++,
            c.always(() => {
                c.always(() => {
                    s.unqueued--,
                    O.queue(t, "fx").length || s.empty.fire();
                });
            })),
            t.nodeType === 1 && ("height" in e || "width" in e) && (n.overflow = [p.overflow, p.overflowX, p.overflowY],
            ((l = O.css(t, "display")) === "none" ? P.get(t, "olddisplay") || ke(t.nodeName) : l) === "inline" && O.css(t, "float") === "none" && (p.display = "inline-block")),
            n.overflow && (p.overflow = "hidden",
            c.always(() => {
                p.overflow = n.overflow[0],
                p.overflowX = n.overflow[1],
                p.overflowY = n.overflow[2];
            })),
            e)
                if (r = e[i],
                tt.exec(r)) {
                    if (delete e[i],
                    o = o || r === "toggle",
                    r === (f ? "hide" : "show")) {
                        if (r !== "show" || !h || void 0 === h[i])
                            continue;
                        f = !0;
                    }
                    u[i] = h && h[i] || O.style(t, i);
                } else
                    l = void 0;
            if (O.isEmptyObject(u))
                (l === "none" ? ke(t.nodeName) : l) === "inline" && (p.display = l);
            else
                for (i in h ? "hidden" in h && (f = h.hidden) : h = P.access(t, "fxshow", {}),
                o && (h.hidden = !f),
                f ? O(t).show() : c.done(() => {
                    O(t).hide();
                }),
                c.done(() => {
                    let e;
                    for (e in P.remove(t, "fxshow"),
                    u)
                        O.style(t, e, u[e]);
                }),
                u)
                    a = ot(f ? h[i] : 0, i, c),
                    i in h || (h[i] = a.start,
                    f && (a.end = a.start,
                    a.start = i === "width" || i === "height" ? 1 : 0));
        }
        ],
        prefilter (e, t) {
            t ? at.prefilters.unshift(e) : at.prefilters.push(e);
        }
    }),
    O.speed = function (e, t, n) {
        const i = e && typeof e === "object" ? O.extend({}, e) : {
            complete: n || !n && t || O.isFunction(e) && e,
            duration: e,
            easing: n && t || t && !O.isFunction(t) && t
        };
        return i.duration = O.fx.off ? 0 : typeof i.duration === "number" ? i.duration : i.duration in O.fx.speeds ? O.fx.speeds[i.duration] : O.fx.speeds._default,
        i.queue != null && !0 !== i.queue || (i.queue = "fx"),
        i.old = i.complete,
        i.complete = function () {
            O.isFunction(i.old) && i.old.call(this),
            i.queue && O.dequeue(this, i.queue);
        }
        ,
        i;
    }
    ,
    O.fn.extend({
        fadeTo (e, t, n, i) {
            return this.filter(F).css("opacity", 0).show().end().animate({
                opacity: t
            }, e, n, i);
        },
        animate (t, e, n, i) {
            function r() {
                const e = at(this, O.extend({}, t), a);
                (o || P.get(this, "finish")) && e.stop(!0);
            }
            var o = O.isEmptyObject(t)
                , a = O.speed(e, n, i);
            return r.finish = r,
            o || !1 === a.queue ? this.each(r) : this.queue(a.queue, r);
        },
        stop (r, e, o) {
            function a(e) {
                const t = e.stop;
                delete e.stop,
                t(o);
            }
            return typeof r !== "string" && (o = e,
            e = r,
            r = void 0),
            e && !1 !== r && this.queue(r || "fx", []),
            this.each(function () {
                let e = !0
                    , t = r != null && `${r  }queueHooks`
                    , n = O.timers
                    , i = P.get(this);
                if (t)
                    i[t] && i[t].stop && a(i[t]);
                else
                    for (t in i)
                        i[t] && i[t].stop && nt.test(t) && a(i[t]);
                for (t = n.length; t--;)
                    n[t].elem !== this || r != null && n[t].queue !== r || (n[t].anim.stop(o),
                    e = !1,
                    n.splice(t, 1));
                !e && o || O.dequeue(this, r);
            });
        },
        finish (a) {
            return !1 !== a && (a = a || "fx"),
            this.each(function () {
                let e, t = P.get(this), n = t[`${a  }queue`], i = t[`${a  }queueHooks`], r = O.timers, o = n ? n.length : 0;
                for (t.finish = !0,
                O.queue(this, a, []),
                i && i.stop && i.stop.call(this, !0),
                e = r.length; e--;)
                    r[e].elem === this && r[e].queue === a && (r[e].anim.stop(!0),
                    r.splice(e, 1));
                for (e = 0; e < o; e++)
                    n[e] && n[e].finish && n[e].finish.call(this);
                delete t.finish;
            });
        }
    }),
    O.each(["toggle", "show", "hide"], (e, i) => {
        const r = O.fn[i];
        O.fn[i] = function (e, t, n) {
            return e == null || typeof e === "boolean" ? r.apply(this, arguments) : this.animate(rt(i, !0), e, t, n);
        };
    }),
    O.each({
        slideDown: rt("show"),
        slideUp: rt("hide"),
        slideToggle: rt("toggle"),
        fadeIn: {
            opacity: "show"
        },
        fadeOut: {
            opacity: "hide"
        },
        fadeToggle: {
            opacity: "toggle"
        }
    }, (e, i) => {
        O.fn[e] = function (e, t, n) {
            return this.animate(i, e, t, n);
        };
    }),
    O.timers = [],
    O.fx.tick = function () {
        let e, t = 0, n = O.timers;
        for (Ye = O.now(); t < n.length; t++)
            (e = n[t])() || n[t] !== e || n.splice(t--, 1);
        n.length || O.fx.stop(),
        Ye = void 0;
    }
    ,
    O.fx.timer = function (e) {
        O.timers.push(e),
        e() ? O.fx.start() : O.timers.pop();
    }
    ,
    O.fx.interval = 13,
    O.fx.start = function () {
        Ge = Ge || E.setInterval(O.fx.tick, O.fx.interval);
    }
    ,
    O.fx.stop = function () {
        E.clearInterval(Ge),
        Ge = null;
    }
    ,
    O.fx.speeds = {
        slow: 600,
        fast: 200,
        _default: 400
    },
    O.fn.delay = function (i, e) {
        return i = O.fx && O.fx.speeds[i] || i,
        e = e || "fx",
        this.queue(e, (e, t) => {
            const n = E.setTimeout(e, i);
            t.stop = function () {
                E.clearTimeout(n);
            };
        });
    }
    ,
    Ke = k.createElement("input"),
    et = (Qe = k.createElement("select")).appendChild(k.createElement("option")),
    Ke.type = "checkbox",
    g.checkOn = Ke.value !== "",
    g.optSelected = et.selected,
    Qe.disabled = !0,
    g.optDisabled = !et.disabled,
    (Ke = k.createElement("input")).value = "t",
    Ke.type = "radio",
    g.radioValue = Ke.value === "t";
    let st, dt = O.expr.attrHandle;
    O.fn.extend({
        attr (e, t) {
            return M(this, O.attr, e, t, arguments.length > 1);
        },
        removeAttr (e) {
            return this.each(function () {
                O.removeAttr(this, e);
            });
        }
    }),
    O.extend({
        attr (e, t, n) {
            let i, r, o = e.nodeType;
            if (o !== 3 && o !== 8 && o !== 2)
                return void 0 === e.getAttribute ? O.prop(e, t, n) : (o === 1 && O.isXMLDoc(e) || (t = t.toLowerCase(),
                r = O.attrHooks[t] || (O.expr.match.bool.test(t) ? st : void 0)),
                void 0 !== n ? n === null ? void O.removeAttr(e, t) : r && "set" in r && void 0 !== (i = r.set(e, n, t)) ? i : (e.setAttribute(t, `${n  }`),
                n) : !(r && "get" in r && (i = r.get(e, t)) !== null) && (i = O.find.attr(e, t)) == null ? void 0 : i);
        },
        attrHooks: {
            type: {
                set (e, t) {
                    if (!g.radioValue && t === "radio" && O.nodeName(e, "input")) {
                        const n = e.value;
                        return e.setAttribute("type", t),
                        n && (e.value = n),
                        t;
                    }
                }
            }
        },
        removeAttr (e, t) {
            let n, i, r = 0, o = t && t.match(A);
            if (o && e.nodeType === 1)
                for (; n = o[r++];)
                    i = O.propFix[n] || n,
                    O.expr.match.bool.test(n) && (e[i] = !1),
                    e.removeAttribute(n);
        }
    }),
    st = {
        set (e, t, n) {
            return !1 === t ? O.removeAttr(e, n) : e.setAttribute(n, n),
            n;
        }
    },
    O.each(O.expr.match.bool.source.match(/\w+/g), (e, t) => {
        const o = dt[t] || O.find.attr;
        dt[t] = function (e, t, n) {
            let i, r;
            return n || (r = dt[t],
            dt[t] = i,
            i = o(e, t, n) != null ? t.toLowerCase() : null,
            dt[t] = r),
            i;
        };
    });
    const lt = /^(?:input|select|textarea|button)$/i
        , ct = /^(?:a|area)$/i;
    O.fn.extend({
        prop (e, t) {
            return M(this, O.prop, e, t, arguments.length > 1);
        },
        removeProp (e) {
            return this.each(function () {
                delete this[O.propFix[e] || e];
            });
        }
    }),
    O.extend({
        prop (e, t, n) {
            let i, r, o = e.nodeType;
            if (o !== 3 && o !== 8 && o !== 2)
                return o === 1 && O.isXMLDoc(e) || (t = O.propFix[t] || t,
                r = O.propHooks[t]),
                void 0 !== n ? r && "set" in r && void 0 !== (i = r.set(e, n, t)) ? i : e[t] = n : r && "get" in r && (i = r.get(e, t)) !== null ? i : e[t];
        },
        propHooks: {
            tabIndex: {
                get (e) {
                    const t = O.find.attr(e, "tabindex");
                    return t ? parseInt(t, 10) : lt.test(e.nodeName) || ct.test(e.nodeName) && e.href ? 0 : -1;
                }
            }
        },
        propFix: {
            for: "htmlFor",
            class: "className"
        }
    }),
    g.optSelected || (O.propHooks.selected = {
        get (e) {
            const t = e.parentNode;
            return t && t.parentNode && t.parentNode.selectedIndex,
            null;
        },
        set (e) {
            const t = e.parentNode;
            t && (t.selectedIndex,
            t.parentNode && t.parentNode.selectedIndex);
        }
    }),
    O.each(["tabIndex", "readOnly", "maxLength", "cellSpacing", "cellPadding", "rowSpan", "colSpan", "useMap", "frameBorder", "contentEditable"], function () {
        O.propFix[this.toLowerCase()] = this;
    });
    const ut = /[\t\r\n\f]/g;

    function pt(e) {
        return e.getAttribute && e.getAttribute("class") || "";
    }
    O.fn.extend({
        addClass (t) {
            let e, n, i, r, o, a, s, d = 0;
            if (O.isFunction(t))
                return this.each(function (e) {
                    O(this).addClass(t.call(this, e, pt(this)));
                });
            if (typeof t === "string" && t)
                for (e = t.match(A) || []; n = this[d++];)
                    if (r = pt(n),
                    i = n.nodeType === 1 && (` ${  r  } `).replace(ut, " ")) {
                        for (a = 0; o = e[a++];)
                            i.indexOf(` ${  o  } `) < 0 && (i += `${o  } `);
                        r !== (s = O.trim(i)) && n.setAttribute("class", s);
                    }
            return this;
        },
        removeClass (t) {
            let e, n, i, r, o, a, s, d = 0;
            if (O.isFunction(t))
                return this.each(function (e) {
                    O(this).removeClass(t.call(this, e, pt(this)));
                });
            if (!arguments.length)
                return this.attr("class", "");
            if (typeof t === "string" && t)
                for (e = t.match(A) || []; n = this[d++];)
                    if (r = pt(n),
                    i = n.nodeType === 1 && (` ${  r  } `).replace(ut, " ")) {
                        for (a = 0; o = e[a++];)
                            for (; i.indexOf(` ${  o  } `) > -1;)
                                i = i.replace(` ${  o  } `, " ");
                        r !== (s = O.trim(i)) && n.setAttribute("class", s);
                    }
            return this;
        },
        toggleClass (r, t) {
            const o = typeof r;
            return typeof t === "boolean" && o == "string" ? t ? this.addClass(r) : this.removeClass(r) : O.isFunction(r) ? this.each(function (e) {
                O(this).toggleClass(r.call(this, e, pt(this), t), t);
            }) : this.each(function () {
                let e, t, n, i;
                if (o == "string")
                    for (t = 0,
                    n = O(this),
                    i = r.match(A) || []; e = i[t++];)
                        n.hasClass(e) ? n.removeClass(e) : n.addClass(e);
                else
                    void 0 !== r && o != "boolean" || ((e = pt(this)) && P.set(this, "__className__", e),
                    this.setAttribute && this.setAttribute("class", !e && !1 !== r && P.get(this, "__className__") || ""));
            });
        },
        hasClass (e) {
            for (var t, n = 0, i = ` ${  e  } `; t = this[n++];)
                if (t.nodeType === 1 && (` ${  pt(t)  } `).replace(ut, " ").indexOf(i) > -1)
                    return !0;
            return !1;
        }
    });
    const ft = /\r/g
        , ht = /[\x20\t\r\n\f]+/g;
    O.fn.extend({
        val (n) {
            let i, e, r, t = this[0];
            return arguments.length ? (r = O.isFunction(n),
            this.each(function (e) {
                let t;
                this.nodeType === 1 && ((t = r ? n.call(this, e, O(this).val()) : n) == null ? t = "" : typeof t === "number" ? t += "" : O.isArray(t) && (t = O.map(t, (e) => e == null ? "" : `${e  }`)),
                (i = O.valHooks[this.type] || O.valHooks[this.nodeName.toLowerCase()]) && "set" in i && void 0 !== i.set(this, t, "value") || (this.value = t));
            })) : t ? (i = O.valHooks[t.type] || O.valHooks[t.nodeName.toLowerCase()]) && "get" in i && void 0 !== (e = i.get(t, "value")) ? e : typeof (e = t.value) === "string" ? e.replace(ft, "") : e == null ? "" : e : void 0;
        }
    }),
    O.extend({
        valHooks: {
            option: {
                get (e) {
                    const t = O.find.attr(e, "value");
                    return t != null ? t : O.trim(O.text(e)).replace(ht, " ");
                }
            },
            select: {
                get (e) {
                    for (var t, n, i = e.options, r = e.selectedIndex, o = e.type === "select-one" || r < 0, a = o ? null : [], s = o ? r + 1 : i.length, d = r < 0 ? s : o ? r : 0; d < s; d++)
                        if (((n = i[d]).selected || d === r) && (g.optDisabled ? !n.disabled : n.getAttribute("disabled") === null) && (!n.parentNode.disabled || !O.nodeName(n.parentNode, "optgroup"))) {
                            if (t = O(n).val(),
                            o)
                                return t;
                            a.push(t);
                        }
                    return a;
                },
                set (e, t) {
                    for (var n, i, r = e.options, o = O.makeArray(t), a = r.length; a--;)
                        ((i = r[a]).selected = O.inArray(O.valHooks.option.get(i), o) > -1) && (n = !0);
                    return n || (e.selectedIndex = -1),
                    o;
                }
            }
        }
    }),
    O.each(["radio", "checkbox"], function () {
        O.valHooks[this] = {
            set (e, t) {
                return O.isArray(t) ? e.checked = O.inArray(O(e).val(), t) > -1 : void 0;
            }
        },
        g.checkOn || (O.valHooks[this].get = function (e) {
            return e.getAttribute("value") === null ? "on" : e.value;
        }
        );
    });
    const mt = /^(?:focusinfocus|focusoutblur)$/;
    O.extend(O.event, {
        trigger (e, t, n, i) {
            let r, o, a, s, d, l, c = [n || k], u = h.call(e, "type") ? e.type : e, p = h.call(e, "namespace") ? e.namespace.split(".") : [], f = o = n = n || k;
            if (n.nodeType !== 3 && n.nodeType !== 8 && !mt.test(u + O.event.triggered) && (u.indexOf(".") > -1 && (u = (p = u.split(".")).shift(),
            p.sort()),
            s = u.indexOf(":") < 0 && `on${  u}`,
            (e = e[O.expando] ? e : new O.Event(u, typeof e === "object" && e)).isTrigger = i ? 2 : 3,
            e.namespace = p.join("."),
            e.rnamespace = e.namespace ? new RegExp(`(^|\\.)${  p.join("\\.(?:.*\\.|)")  }(\\.|$)`) : null,
            e.result = void 0,
            e.target || (e.target = n),
            t = t == null ? [e] : O.makeArray(t, [e]),
            l = O.event.special[u] || {},
            i || !l.trigger || !1 !== l.trigger.apply(n, t))) {
                if (!i && !l.noBubble && !O.isWindow(n)) {
                    for (a = l.delegateType || u,
                    mt.test(a + u) || (f = f.parentNode); f; f = f.parentNode)
                        c.push(f),
                        o = f;
                    o === (n.ownerDocument || k) && c.push(o.defaultView || o.parentWindow || E);
                }
                for (r = 0; (f = c[r++]) && !e.isPropagationStopped();)
                    e.type = r > 1 ? a : l.bindType || u,
                    (d = (P.get(f, "events") || {})[e.type] && P.get(f, "handle")) && d.apply(f, t),
                    (d = s && f[s]) && d.apply && N(f) && (e.result = d.apply(f, t),
                    !1 === e.result && e.preventDefault());
                return e.type = u,
                i || e.isDefaultPrevented() || l._default && !1 !== l._default.apply(c.pop(), t) || !N(n) || s && O.isFunction(n[u]) && !O.isWindow(n) && ((o = n[s]) && (n[s] = null),
                n[O.event.triggered = u](),
                O.event.triggered = void 0,
                o && (n[s] = o)),
                e.result;
            }
        },
        simulate (e, t, n) {
            const i = O.extend(new O.Event, n, {
                type: e,
                isSimulated: !0
            });
            O.event.trigger(i, null, t),
            i.isDefaultPrevented() && n.preventDefault();
        }
    }),
    O.fn.extend({
        trigger (e, t) {
            return this.each(function () {
                O.event.trigger(e, t, this);
            });
        },
        triggerHandler (e, t) {
            const n = this[0];
            return n ? O.event.trigger(e, t, n, !0) : void 0;
        }
    }),
    O.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "), (e, n) => {
        O.fn[n] = function (e, t) {
            return arguments.length > 0 ? this.on(n, null, e, t) : this.trigger(n);
        };
    }),
    O.fn.extend({
        hover (e, t) {
            return this.mouseenter(e).mouseleave(t || e);
        }
    }),
    g.focusin = "onfocusin" in E,
    g.focusin || O.each({
        focus: "focusin",
        blur: "focusout"
    }, (n, i) => {
        function r(e) {
            O.event.simulate(i, e.target, O.event.fix(e));
        }
        O.event.special[i] = {
            setup () {
                const e = this.ownerDocument || this
                    , t = P.access(e, i);
                t || e.addEventListener(n, r, !0),
                P.access(e, i, (t || 0) + 1);
            },
            teardown () {
                const e = this.ownerDocument || this
                    , t = P.access(e, i) - 1;
                t ? P.access(e, i, t) : (e.removeEventListener(n, r, !0),
                P.remove(e, i));
            }
        };
    });
    let gt = E.location
        , _t = O.now()
        , yt = /\?/;
    O.parseJSON = function (e) {
        return JSON.parse(`${e  }`);
    }
    ,
    O.parseXML = function (e) {
        let t;
        if (!e || typeof e !== "string")
            return null;
        try {
            t = (new E.DOMParser).parseFromString(e, "text/xml");
        } catch (e) {
            t = void 0;
        }
        return t && !t.getElementsByTagName("parsererror").length || O.error(`Invalid XML: ${  e}`),
        t;
    }
    ;
    const vt = /#.*$/
        , bt = /([?&])_=[^&]*/
        , wt = /^(.*?):[ \t]*([^\r\n]*)$/gm
        , xt = /^(?:GET|HEAD)$/
        , Et = /^\/\//
        , kt = {}
        , Ot = {}
        , $t = "*/".concat("*")
        , Ct = k.createElement("a");

    function St(o) {
        return function (e, t) {
            typeof e !== "string" && (t = e,
            e = "*");
            let n, i = 0, r = e.toLowerCase().match(A) || [];
            if (O.isFunction(t))
                for (; n = r[i++];)
                    n[0] === "+" ? (n = n.slice(1) || "*",
                    (o[n] = o[n] || []).unshift(t)) : (o[n] = o[n] || []).push(t);
        };
    }

    function Tt(t, r, o, a) {
        const s = {}
            , d = t === Ot;

        function l(e) {
            let i;
            return s[e] = !0,
            O.each(t[e] || [], (e, t) => {
                const n = t(r, o, a);
                return typeof n !== "string" || d || s[n] ? d ? !(i = n) : void 0 : (r.dataTypes.unshift(n),
                l(n),
                !1);
            }),
            i;
        }
        return l(r.dataTypes[0]) || !s["*"] && l("*");
    }

    function Rt(e, t) {
        let n, i, r = O.ajaxSettings.flatOptions || {};
        for (n in t)
            void 0 !== t[n] && ((r[n] ? e : i = i || {})[n] = t[n]);
        return i && O.extend(!0, e, i),
        e;
    }
    Ct.href = gt.href,
    O.extend({
        active: 0,
        lastModified: {},
        etag: {},
        ajaxSettings: {
            url: gt.href,
            type: "GET",
            isLocal: /^(?:about|app|app-storage|.+-extension|file|res|widget):$/.test(gt.protocol),
            global: !0,
            processData: !0,
            async: !0,
            contentType: "application/x-www-form-urlencoded; charset=UTF-8",
            accepts: {
                "*": $t,
                text: "text/plain",
                html: "text/html",
                xml: "application/xml, text/xml",
                json: "application/json, text/javascript"
            },
            contents: {
                xml: /\bxml\b/,
                html: /\bhtml/,
                json: /\bjson\b/
            },
            responseFields: {
                xml: "responseXML",
                text: "responseText",
                json: "responseJSON"
            },
            converters: {
                "* text": String,
                "text html": !0,
                "text json": O.parseJSON,
                "text xml": O.parseXML
            },
            flatOptions: {
                url: !0,
                context: !0
            }
        },
        ajaxSetup (e, t) {
            return t ? Rt(Rt(e, O.ajaxSettings), t) : Rt(O.ajaxSettings, e);
        },
        ajaxPrefilter: St(kt),
        ajaxTransport: St(Ot),
        ajax (e, t) {
            typeof e === "object" && (t = e,
            e = void 0),
            t = t || {};
            var c, u, p, n, f, i, h, r, m = O.ajaxSetup({}, t), g = m.context || m, _ = m.context && (g.nodeType || g.jquery) ? O(g) : O.event, y = O.Deferred(), v = O.Callbacks("once memory"), b = m.statusCode || {}, o = {}, a = {}, w = 0, s = "canceled", x = {
                readyState: 0,
                getResponseHeader (e) {
                    let t;
                    if (w === 2) {
                        if (!n)
                            for (n = {}; t = wt.exec(p);)
                                n[t[1].toLowerCase()] = t[2];
                        t = n[e.toLowerCase()];
                    }
                    return t == null ? null : t;
                },
                getAllResponseHeaders () {
                    return w === 2 ? p : null;
                },
                setRequestHeader (e, t) {
                    const n = e.toLowerCase();
                    return w || (e = a[n] = a[n] || e,
                    o[e] = t),
                    this;
                },
                overrideMimeType (e) {
                    return w || (m.mimeType = e),
                    this;
                },
                statusCode (e) {
                    let t;
                    if (e)
                        if (w < 2)
                            for (t in e)
                                b[t] = [b[t], e[t]];
                        else
                            x.always(e[x.status]);
                    return this;
                },
                abort (e) {
                    const t = e || s;
                    return c && c.abort(t),
                    d(0, t),
                    this;
                }
            };
            if (y.promise(x).complete = v.add,
            x.success = x.done,
            x.error = x.fail,
            m.url = (`${e || m.url || gt.href  }`).replace(vt, "").replace(Et, `${gt.protocol  }//`),
            m.type = t.method || t.type || m.method || m.type,
            m.dataTypes = O.trim(m.dataType || "*").toLowerCase().match(A) || [""],
            m.crossDomain == null) {
                i = k.createElement("a");
                try {
                    i.href = m.url,
                    i.href = i.href,
                    m.crossDomain = `${Ct.protocol  }//${  Ct.host}` != `${i.protocol  }//${  i.host}`;
                } catch (e) {
                    m.crossDomain = !0;
                }
            }
            if (m.data && m.processData && typeof m.data !== "string" && (m.data = O.param(m.data, m.traditional)),
            Tt(kt, m, t, x),
            w === 2)
                return x;
            for (r in (h = O.event && m.global) && O.active++ == 0 && O.event.trigger("ajaxStart"),
            m.type = m.type.toUpperCase(),
            m.hasContent = !xt.test(m.type),
            u = m.url,
            m.hasContent || (m.data && (u = m.url += (yt.test(u) ? "&" : "?") + m.data,
            delete m.data),
            !1 === m.cache && (m.url = bt.test(u) ? u.replace(bt, `$1_=${  _t++}`) : `${u + (yt.test(u) ? "&" : "?")  }_=${  _t++}`)),
            m.ifModified && (O.lastModified[u] && x.setRequestHeader("If-Modified-Since", O.lastModified[u]),
            O.etag[u] && x.setRequestHeader("If-None-Match", O.etag[u])),
            (m.data && m.hasContent && !1 !== m.contentType || t.contentType) && x.setRequestHeader("Content-Type", m.contentType),
            x.setRequestHeader("Accept", m.dataTypes[0] && m.accepts[m.dataTypes[0]] ? m.accepts[m.dataTypes[0]] + (m.dataTypes[0] !== "*" ? `, ${  $t  }; q=0.01` : "") : m.accepts["*"]),
            m.headers)
                x.setRequestHeader(r, m.headers[r]);
            if (m.beforeSend && (!1 === m.beforeSend.call(g, x, m) || w === 2))
                return x.abort();
            for (r in s = "abort",
            {
                success: 1,
                error: 1,
                complete: 1
            })
                x[r](m[r]);
            if (c = Tt(Ot, m, t, x)) {
                if (x.readyState = 1,
                h && _.trigger("ajaxSend", [x, m]),
                w === 2)
                    return x;
                m.async && m.timeout > 0 && (f = E.setTimeout(() => {
                    x.abort("timeout");
                }, m.timeout));
                try {
                    w = 1,
                    c.send(o, d);
                } catch (e) {
                    if (!(w < 2))
                        throw e;
                    d(-1, e);
                }
            } else
                d(-1, "No Transport");

            function d(e, t, n, i) {
                let r, o, a, s, d, l = t;
                w !== 2 && (w = 2,
                f && E.clearTimeout(f),
                c = void 0,
                p = i || "",
                x.readyState = e > 0 ? 4 : 0,
                r = e >= 200 && e < 300 || e === 304,
                n && (s = function (e, t, n) {
                    for (var i, r, o, a, s = e.contents, d = e.dataTypes; d[0] === "*";)
                        d.shift(),
                        void 0 === i && (i = e.mimeType || t.getResponseHeader("Content-Type"));
                    if (i)
                        for (r in s)
                            if (s[r] && s[r].test(i)) {
                                d.unshift(r);
                                break;
                            }
                    if (d[0] in n)
                        o = d[0];
                    else {
                        for (r in n) {
                            if (!d[0] || e.converters[`${r  } ${  d[0]}`]) {
                                o = r;
                                break;
                            }
                            a = a || r;
                        }
                        o = o || a;
                    }
                    return o ? (o !== d[0] && d.unshift(o),
                    n[o]) : void 0;
                }(m, x, n)),
                s = function (e, t, n, i) {
                    let r, o, a, s, d, l = {}, c = e.dataTypes.slice();
                    if (c[1])
                        for (a in e.converters)
                            l[a.toLowerCase()] = e.converters[a];
                    for (o = c.shift(); o;)
                        if (e.responseFields[o] && (n[e.responseFields[o]] = t),
                        !d && i && e.dataFilter && (t = e.dataFilter(t, e.dataType)),
                        d = o,
                        o = c.shift())
                            if (o === "*")
                                o = d;
                            else if (d !== "*" && d !== o) {
                                if (!(a = l[`${d  } ${  o}`] || l[`* ${  o}`]))
                                    for (r in l)
                                        if ((s = r.split(" "))[1] === o && (a = l[`${d  } ${  s[0]}`] || l[`* ${  s[0]}`])) {
                                            !0 === a ? a = l[r] : !0 !== l[r] && (o = s[0],
                                            c.unshift(s[1]));
                                            break;
                                        }
                                if (!0 !== a)
                                    if (a && e.throws)
                                        t = a(t);
                                    else
                                        try {
                                            t = a(t);
                                        } catch (e) {
                                            return {
                                                state: "parsererror",
                                                error: a ? e : `No conversion from ${  d  } to ${  o}`
                                            };
                                        }
                            }
                    return {
                        state: "success",
                        data: t
                    };
                }(m, s, x, r),
                r ? (m.ifModified && ((d = x.getResponseHeader("Last-Modified")) && (O.lastModified[u] = d),
                (d = x.getResponseHeader("etag")) && (O.etag[u] = d)),
                e === 204 || m.type === "HEAD" ? l = "nocontent" : e === 304 ? l = "notmodified" : (l = s.state,
                o = s.data,
                r = !(a = s.error))) : (a = l,
                !e && l || (l = "error",
                e < 0 && (e = 0))),
                x.status = e,
                x.statusText = `${t || l  }`,
                r ? y.resolveWith(g, [o, l, x]) : y.rejectWith(g, [x, l, a]),
                x.statusCode(b),
                b = void 0,
                h && _.trigger(r ? "ajaxSuccess" : "ajaxError", [x, m, r ? o : a]),
                v.fireWith(g, [x, l]),
                h && (_.trigger("ajaxComplete", [x, m]),
                --O.active || O.event.trigger("ajaxStop")));
            }
            return x;
        },
        getJSON (e, t, n) {
            return O.get(e, t, n, "json");
        },
        getScript (e, t) {
            return O.get(e, void 0, t, "script");
        }
    }),
    O.each(["get", "post"], (e, r) => {
        O[r] = function (e, t, n, i) {
            return O.isFunction(t) && (i = i || n,
            n = t,
            t = void 0),
            O.ajax(O.extend({
                url: e,
                type: r,
                dataType: i,
                data: t,
                success: n
            }, O.isPlainObject(e) && e));
        };
    }),
    O._evalUrl = function (e) {
        return O.ajax({
            url: e,
            type: "GET",
            dataType: "script",
            async: !1,
            global: !1,
            throws: !0
        });
    }
    ,
    O.fn.extend({
        wrapAll (t) {
            let e;
            return O.isFunction(t) ? this.each(function (e) {
                O(this).wrapAll(t.call(this, e));
            }) : (this[0] && (e = O(t, this[0].ownerDocument).eq(0).clone(!0),
            this[0].parentNode && e.insertBefore(this[0]),
            e.map(function () {
                for (var e = this; e.firstElementChild;)
                    e = e.firstElementChild;
                return e;
            }).append(this)),
            this);
        },
        wrapInner (n) {
            return O.isFunction(n) ? this.each(function (e) {
                O(this).wrapInner(n.call(this, e));
            }) : this.each(function () {
                const e = O(this)
                    , t = e.contents();
                t.length ? t.wrapAll(n) : e.append(n);
            });
        },
        wrap (t) {
            const n = O.isFunction(t);
            return this.each(function (e) {
                O(this).wrapAll(n ? t.call(this, e) : t);
            });
        },
        unwrap () {
            return this.parent().each(function () {
                O.nodeName(this, "body") || O(this).replaceWith(this.childNodes);
            }).end();
        }
    }),
    O.expr.filters.hidden = function (e) {
        return !O.expr.filters.visible(e);
    }
    ,
    O.expr.filters.visible = function (e) {
        return e.offsetWidth > 0 || e.offsetHeight > 0 || e.getClientRects().length > 0;
    }
    ;
    const Dt = /%20/g
        , At = /\[\]$/
        , Lt = /\r?\n/g
        , Nt = /^(?:submit|button|image|reset|file)$/i
        , Mt = /^(?:input|select|textarea|keygen)/i;

    function jt(n, e, i, r) {
        let t;
        if (O.isArray(e))
            O.each(e, (e, t) => {
                i || At.test(n) ? r(n, t) : jt(`${n  }[${  typeof t === "object" && t != null ? e : ""  }]`, t, i, r);
            });
        else if (i || O.type(e) !== "object")
            r(n, e);
        else
            for (t in e)
                jt(`${n  }[${  t  }]`, e[t], i, r);
    }
    O.param = function (e, t) {
        function n(e, t) {
            t = O.isFunction(t) ? t() : t == null ? "" : t,
            r[r.length] = `${encodeURIComponent(e)  }=${  encodeURIComponent(t)}`;
        }
        var i, r = [];
        if (void 0 === t && (t = O.ajaxSettings && O.ajaxSettings.traditional),
        O.isArray(e) || e.jquery && !O.isPlainObject(e))
            O.each(e, function () {
                n(this.name, this.value);
            });
        else
            for (i in e)
                jt(i, e[i], t, n);
        return r.join("&").replace(Dt, "+");
    }
    ,
    O.fn.extend({
        serialize () {
            return O.param(this.serializeArray());
        },
        serializeArray () {
            return this.map(function () {
                const e = O.prop(this, "elements");
                return e ? O.makeArray(e) : this;
            }).filter(function () {
                const e = this.type;
                return this.name && !O(this).is(":disabled") && Mt.test(this.nodeName) && !Nt.test(e) && (this.checked || !V.test(e));
            }).map(function (e, t) {
                const n = O(this).val();
                return n == null ? null : O.isArray(n) ? O.map(n, (e) => ({
                    name: t.name,
                    value: e.replace(Lt, "\r\n")
                })) : {
                    name: t.name,
                    value: n.replace(Lt, "\r\n")
                };
            }).get();
        }
    }),
    O.ajaxSettings.xhr = function () {
        try {
            return new E.XMLHttpRequest;
        } catch (e) { }
    }
    ;
    let Pt = {
            0: 200,
            1223: 204
        }
        , zt = O.ajaxSettings.xhr();
    g.cors = !!zt && "withCredentials" in zt,
    g.ajax = zt = !!zt,
    O.ajaxTransport((r) => {
        let o, a;
        return g.cors || zt && !r.crossDomain ? {
            send (e, t) {
                let n, i = r.xhr();
                if (i.open(r.type, r.url, r.async, r.username, r.password),
                r.xhrFields)
                    for (n in r.xhrFields)
                        i[n] = r.xhrFields[n];
                for (n in r.mimeType && i.overrideMimeType && i.overrideMimeType(r.mimeType),
                r.crossDomain || e["X-Requested-With"] || (e["X-Requested-With"] = "XMLHttpRequest"),
                e)
                    i.setRequestHeader(n, e[n]);
                o = function (e) {
                    return function () {
                        o && (o = a = i.onload = i.onerror = i.onabort = i.onreadystatechange = null,
                        e === "abort" ? i.abort() : e === "error" ? typeof i.status !== "number" ? t(0, "error") : t(i.status, i.statusText) : t(Pt[i.status] || i.status, i.statusText, (i.responseType || "text") !== "text" || typeof i.responseText !== "string" ? {
                            binary: i.response
                        } : {
                            text: i.responseText
                        }, i.getAllResponseHeaders()));
                    };
                }
                ,
                i.onload = o(),
                a = i.onerror = o("error"),
                void 0 !== i.onabort ? i.onabort = a : i.onreadystatechange = function () {
                    i.readyState === 4 && E.setTimeout(() => {
                        o && a();
                    });
                }
                ,
                o = o("abort");
                try {
                    i.send(r.hasContent && r.data || null);
                } catch (e) {
                    if (o)
                        throw e;
                }
            },
            abort () {
                o && o();
            }
        } : void 0;
    }),
    O.ajaxSetup({
        accepts: {
            script: "text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"
        },
        contents: {
            script: /\b(?:java|ecma)script\b/
        },
        converters: {
            "text script": function (e) {
                return O.globalEval(e),
                e;
            }
        }
    }),
    O.ajaxPrefilter("script", (e) => {
        void 0 === e.cache && (e.cache = !1),
        e.crossDomain && (e.type = "GET");
    }),
    O.ajaxTransport("script", (n) => {
        let i, r;
        if (n.crossDomain)
            return {
                send (e, t) {
                    i = O("<script>").prop({
                        charset: n.scriptCharset,
                        src: n.url
                    }).on("load error", r = function (e) {
                        i.remove(),
                        r = null,
                        e && t(e.type === "error" ? 404 : 200, e.type);
                    }
                    ),
                    k.head.appendChild(i[0]);
                },
                abort () {
                    r && r();
                }
            };
    });
    const It = []
        , Ht = /(=)\?(?=&|$)|\?\?/;
    O.ajaxSetup({
        jsonp: "callback",
        jsonpCallback () {
            const e = It.pop() || `${O.expando  }_${  _t++}`;
            return this[e] = !0,
            e;
        }
    }),
    O.ajaxPrefilter("json jsonp", (e, t, n) => {
        let i, r, o, a = !1 !== e.jsonp && (Ht.test(e.url) ? "url" : typeof e.data === "string" && (e.contentType || "").indexOf("application/x-www-form-urlencoded") === 0 && Ht.test(e.data) && "data");
        return a || e.dataTypes[0] === "jsonp" ? (i = e.jsonpCallback = O.isFunction(e.jsonpCallback) ? e.jsonpCallback() : e.jsonpCallback,
        a ? e[a] = e[a].replace(Ht, `$1${  i}`) : !1 !== e.jsonp && (e.url += `${(yt.test(e.url) ? "&" : "?") + e.jsonp  }=${  i}`),
        e.converters["script json"] = function () {
            return o || O.error(`${i  } was not called`),
            o[0];
        }
        ,
        e.dataTypes[0] = "json",
        r = E[i],
        E[i] = function () {
            o = arguments;
        }
        ,
        n.always(() => {
            void 0 === r ? O(E).removeProp(i) : E[i] = r,
            e[i] && (e.jsonpCallback = t.jsonpCallback,
            It.push(i)),
            o && O.isFunction(r) && r(o[0]),
            o = r = void 0;
        }),
        "script") : void 0;
    }),
    O.parseHTML = function (e, t, n) {
        if (!e || typeof e !== "string")
            return null;
        typeof t === "boolean" && (n = t,
        t = !1),
        t = t || k;
        let i = b.exec(e)
            , r = !n && [];
        return i ? [t.createElement(i[1])] : (i = ne([e], t, r),
        r && r.length && O(r).remove(),
        O.merge([], i.childNodes));
    }
    ;
    const qt = O.fn.load;

    function Ft(e) {
        return O.isWindow(e) ? e : e.nodeType === 9 && e.defaultView;
    }
    O.fn.load = function (e, t, n) {
        if (typeof e !== "string" && qt)
            return qt.apply(this, arguments);
        let i, r, o, a = this, s = e.indexOf(" ");
        return s > -1 && (i = O.trim(e.slice(s)),
        e = e.slice(0, s)),
        O.isFunction(t) ? (n = t,
        t = void 0) : t && typeof t === "object" && (r = "POST"),
        a.length > 0 && O.ajax({
            url: e,
            type: r || "GET",
            dataType: "html",
            data: t
        }).done(function (e) {
            o = arguments,
            a.html(i ? O("<div>").append(O.parseHTML(e)).find(i) : e);
        }).always(n && ((e, t) => {
            a.each(function () {
                n.apply(this, o || [e.responseText, t, e]);
            });
        })
        ),
        this;
    }
    ,
    O.each(["ajaxStart", "ajaxStop", "ajaxComplete", "ajaxError", "ajaxSuccess", "ajaxSend"], (e, t) => {
        O.fn[t] = function (e) {
            return this.on(t, e);
        };
    }),
    O.expr.filters.animated = function (t) {
        return O.grep(O.timers, (e) => t === e.elem).length;
    }
    ,
    O.offset = {
        setOffset (e, t, n) {
            let i, r, o, a, s, d, l = O.css(e, "position"), c = O(e), u = {};
            l === "static" && (e.style.position = "relative"),
            s = c.offset(),
            o = O.css(e, "top"),
            d = O.css(e, "left"),
            r = (l === "absolute" || l === "fixed") && (o + d).indexOf("auto") > -1 ? (a = (i = c.position()).top,
            i.left) : (a = parseFloat(o) || 0,
            parseFloat(d) || 0),
            O.isFunction(t) && (t = t.call(e, n, O.extend({}, s))),
            t.top != null && (u.top = t.top - s.top + a),
            t.left != null && (u.left = t.left - s.left + r),
            "using" in t ? t.using.call(e, u) : c.css(u);
        }
    },
    O.fn.extend({
        offset (t) {
            if (arguments.length)
                return void 0 === t ? this : this.each(function (e) {
                    O.offset.setOffset(this, t, e);
                });
            let e, n, i = this[0], r = {
                    top: 0,
                    left: 0
                }, o = i && i.ownerDocument;
            return o ? (e = o.documentElement,
            O.contains(e, i) ? (r = i.getBoundingClientRect(),
            n = Ft(o),
            {
                top: r.top + n.pageYOffset - e.clientTop,
                left: r.left + n.pageXOffset - e.clientLeft
            }) : r) : void 0;
        },
        position () {
            if (this[0]) {
                let e, t, n = this[0], i = {
                    top: 0,
                    left: 0
                };
                return O.css(n, "position") === "fixed" ? t = n.getBoundingClientRect() : (e = this.offsetParent(),
                t = this.offset(),
                O.nodeName(e[0], "html") || (i = e.offset()),
                i.top += O.css(e[0], "borderTopWidth", !0),
                i.left += O.css(e[0], "borderLeftWidth", !0)),
                {
                    top: t.top - i.top - O.css(n, "marginTop", !0),
                    left: t.left - i.left - O.css(n, "marginLeft", !0)
                };
            }
        },
        offsetParent () {
            return this.map(function () {
                for (var e = this.offsetParent; e && O.css(e, "position") === "static";)
                    e = e.offsetParent;
                return e || Me;
            });
        }
    }),
    O.each({
        scrollLeft: "pageXOffset",
        scrollTop: "pageYOffset"
    }, (t, r) => {
        const o = r === "pageYOffset";
        O.fn[t] = function (e) {
            return M(this, (e, t, n) => {
                const i = Ft(e);
                return void 0 === n ? i ? i[r] : e[t] : void (i ? i.scrollTo(o ? i.pageXOffset : n, o ? n : i.pageYOffset) : e[t] = n);
            }, t, e, arguments.length);
        };
    }),
    O.each(["top", "left"], (e, n) => {
        O.cssHooks[n] = Pe(g.pixelPosition, (e, t) => t ? (t = je(e, n),
        Le.test(t) ? `${O(e).position()[n]  }px` : t) : void 0);
    }),
    O.each({
        Height: "height",
        Width: "width"
    }, (o, a) => {
        O.each({
            padding: `inner${  o}`,
            content: a,
            "": `outer${  o}`
        }, (i, e) => {
            O.fn[e] = function (e, t) {
                const n = arguments.length && (i || typeof e !== "boolean")
                    , r = i || (!0 === e || !0 === t ? "margin" : "border");
                return M(this, (e, t, n) => {
                    let i;
                    return O.isWindow(e) ? e.document.documentElement[`client${  o}`] : e.nodeType === 9 ? (i = e.documentElement,
                    Math.max(e.body[`scroll${  o}`], i[`scroll${  o}`], e.body[`offset${  o}`], i[`offset${  o}`], i[`client${  o}`])) : void 0 === n ? O.css(e, t, r) : O.style(e, t, n, r);
                }, a, n ? e : void 0, n, null);
            };
        });
    }),
    O.fn.extend({
        bind (e, t, n) {
            return this.on(e, null, t, n);
        },
        unbind (e, t) {
            return this.off(e, null, t);
        },
        delegate (e, t, n, i) {
            return this.on(t, e, n, i);
        },
        undelegate (e, t, n) {
            return arguments.length === 1 ? this.off(e, "**") : this.off(t, e || "**", n);
        },
        size () {
            return this.length;
        }
    }),
    O.fn.andSelf = O.fn.addBack,
    typeof define === "function" && define.amd && define("jquery", [], () => O);
    const Bt = E.jQuery
        , Wt = E.$;
    return O.noConflict = function (e) {
        return E.$ === O && (E.$ = Wt),
        e && E.jQuery === O && (E.jQuery = Bt),
        O;
    }
    ,
    e || (E.jQuery = E.$ = O),
    O;
});
const jquerybindings_cache = {};

function bindings_create(e, t, n) {
    const i = this;
    if (e == null)
        return $.extend({}, i.data("model"));
    let r = i.data("model");
    if (i.data("isChange", !1),
    void 0 !== r)
        return typeof e === "function" ? (r = e(r)) && i.data("model", r) : i.data("model", e),
        bindings_refresh.call(i, n),
        i.trigger("model-update", [e, n]),
        i;
    if (void 0 !== t) {
        if (t.substring(0, 1) === "/")
            return i.trigger("template-download-begin", [t]),
            void $.get(t, {}, (e) => {
                i.trigger("template-download-end", [t, e]),
                bindings_create.call(i, i.data("model"), e);
            });
        t.indexOf(">") !== -1 && t.indexOf("<") !== -1 ? i.html(t) : t = $(t).html();
    }
    return i.data("default", $.extend(!0, {}, e)),
    i.data("model", e),
    i.on("change", "input[data-model]", function (e) {
        bindings_internal_change.call(this, e, i, i.data("model"), n);
    }),
    i.on("change", "textarea[data-model],select[data-model]", function (e) {
        bindings_internal_change.call(this, e, i, i.data("model"), n);
    }),
    bindings_refresh.call(i, n),
    bindings_delay(() => {
        i.trigger("model-create", [e, n]);
    }),
    bindings_rebind.call(i);
}

function bindings_internal_change(e, t, n, i) {
    let r = $(this)
        , o = r.attr("data-model")
        , a = r.attr("type")
        , s = r.val();
    /(MSIE\ [0-8]\.\d+)/.test(navigator.userAgent) || e.preventDefault(),
    e.stopPropagation(),
    e.stopImmediatePropagation(),
    a === "checkbox" && (s = this.checked);
    let d = r.attr("data-prepare")
        , l = $.bindings.prepare.call(r, o, s, d, n, i);
    void 0 === l && (l = $.bindings._prepare.call(r, o, s, d, n, i));
    const c = $.bindings._validation.call(r, o, l, n, i);
    if ($.bindings.watch.call(r, c, o, l, n, i),
    c) {
        if (bindings_setvalue.call(r, n, o, l, i),
        a !== "checkbox" && a !== "radio")
            switch (this.tagName.toLowerCase()) {
            case "input":
            case "textarea":
                this.value = $.bindings.format.call(r, o, l, r.attr("data-format"), t.data("model"), i);
            }
        else
            this.checked = s;
        bindings_rebind.call(t, i),
        t.data("isChange", !0),
        bindings_delay(() => {
            t.trigger("model-change", [o, l, n, i, r]),
            t.trigger("model-update", [n, o, i]);
        });
    }
}

function bindings_json(e, t, n) {
    const i = $(e);
    switch (i.get(0).tagName.toLowerCase()) {
    case "input":
    case "select":
    case "textarea":
        return void bindings_create.call(this, $.parseJSON(i.val().replace(/\n/g, "\\n")), t, n);
    }
    return bindings_create.call(this, $.parseJSON(i.html().replace(/\n/g, "\\n")), t, n),
    this;
}

function bindings_download(n, t, e, i) {
    const r = this;
    typeof t === "object" && (t = e = t),
    (e = e || {}).type || (e.type = "GET"),
    e.dataType || (e.dataType = "json");
    const o = n + JSON.stringify(e);
    if (!jquerybindings_cache[o])
        return r.trigger("model-download-begin", [n]),
        e.success = function (e) {
            r.trigger("model-download-end", [n, e, i]),
            delete jquerybindings_cache[o],
            bindings_create.call(r, e, t, i);
        }
        ,
        e.error = function (e, t) {
            r.trigger("model-download-end", [n, i]),
            delete jquerybindings_cache[o],
            r.trigger("model-download-error", [t, n, i]);
        }
        ,
        $.ajax(n, e),
        r;
}

function bindings_destroy() {
    const e = this
        , t = e.attr("data-name");
    return e.removeData("model"),
    e.removeData("default"),
    e.removeData("isChange"),
    e.find("input[data-model],textarea[data-model],select[data-model]").unbind("change"),
    e.trigger("model-destroy", [t]),
    e;
}

function bindings_default() {
    const e = this
        , t = e.data("default")
        , n = e.attr("data-name");
    return e.data("model", $.extend({}, t)),
    e.data("isChange", !1),
    bindings_refresh.call(e, n),
    bindings_delay(() => {
        e.trigger("model-default", [t, n]);
    }),
    e;
}

function bindings_validate(r) {
    const o = this
        , e = o.data("model")
        , a = [];
    return bindings_reflection(e, (e, t, n) => {
        const i = $.bindings._validation(e, t, r);
        i == null || i || a.push({
            path: e,
            value: t,
            element: o.find(`input[data-model="${  e  }"],textarea[data-model="${  e  }"],select[data-model="${  e  }"]`)
        });
    }),
    o.trigger("validate", [a, r]),
    o.trigger("validation", [a, r]),
    o.trigger("model-validate", [a, r]),
    o.trigger("model-validation", [a, r]),
    o;
}

function bindings_set(e, t, n) {
    const i = this
        , r = i.data("model");
    if (void 0 === r)
        return i;
    typeof t === "function" && (t = t(bindings_getvalue(r, e, n)));
    const o = $.bindings._validation(e, t, r, n);
    return $.bindings.watch.call($(`input[data-model="${  e  }"],textarea[data-model="${  e  }"],select[data-model="${  e  }"]`), o, e, t, r, n),
    o && (bindings_setvalue(r, e, t, n) && bindings_refresh.call(i, n),
    i.data("isChange", !0),
    i.trigger("model-update", [r, e, n])),
    i;
}

function bindings_get(e, t) {
    const n = this.data("model");
    if (void 0 !== n)
        return bindings_getvalue(n, e, t);
}

function bindings_rebind_force(s) {
    const d = this.data("model");
    return void 0 === d || this.find("[data-model]").each(function () {
        let e, t, n, i, r, o, a = this.tagName.toLowerCase();
        a !== "input" && a !== "select" && a !== "textarea" && (t = (e = $(this)).attr("data-model"),
        n = e.attr("data-custom"),
        i = bindings_getvalue(d, t),
        void 0 === n ? (r = e.attr("data-encode"),
        void 0 === (o = $.bindings.format.call(e, t, i, e.attr("data-format"), d, s)) && (o = ""),
        typeof o !== "string" && (o = o instanceof Array ? o.join(", ") : o === null ? "" : o.toString()),
        e.html(o)) : $.bindings.custom.call(e, t, i, n || "", d, s));
    }),
    this;
}

function bindings_rebind(e) {
    const t = this;
    if (void 0 === t.data("model"))
        return t;
    (n = t.data("timeout_rebind") || null) !== null && clearTimeout(n);
    var n = setTimeout(() => {
        bindings_rebind_force.call(t, e);
    }, 100);
    return t.data("timeout_rebind", n),
    t;
}

function bindings_refresh(e) {
    const t = this;
    if (void 0 === t.data("model"))
        return t;
    (n = t.data("timeout_refresh") || null) !== null && clearTimeout(n);
    var n = setTimeout(() => {
        bindings_refresh_force.call(t, e);
    }, 100);
    return t.data("timeout_refresh", n),
    t;
}

function bindings_refresh_force(c) {
    let u = this
        , p = u.data("model");
    return void 0 === p && (p = {},
    u.data("model", p)),
    u.find("[data-model]").each(function () {
        let e = $(this)
            , t = e.attr("data-model") || ""
            , n = !1;
        switch (this.tagName.toLowerCase()) {
        case "input":
        case "textarea":
        case "select":
            n = !0;
        }
        let i = bindings_getvalue(p, t, c)
            , r = e.attr("data-format")
            , o = e.attr("data-custom");
        if (void 0 === i && (i = e.attr("data-default")),
        void 0 === o) {
            let a = $.bindings.format.call(u, t, i, r, p, c);
            if (n) {
                const s = e.attr("type");
                if (s === "checkbox")
                    this.checked = !0 === i || i === 1 || i === "true";
                else if (s === "radio") {
                    if (this.value != i)
                        return;
                    this.checked = !0;
                } else
                    e.val(a);
            } else {
                const d = e.attr("data-encode")
                    , l = void 0 !== d && d === "false";
                void 0 === a && (a = ""),
                typeof a !== "string" && (a = a instanceof Array ? a.join(", ") : a === null ? "" : a.toString()),
                e.html(l ? a : a.encode());
            }
        } else
            $.bindings.custom.call(e, t, i, o || "", p, c);
    }),
    u;
}

function bindings_send(n, e, i, r) {
    const o = (a = this).data("model");
    if (!o)
        return a;
    var t, a = this;
    $.isPlainObject(n) && (t = e,
    e = n,
    n = t),
    n = n || window.location.pathname,
    (e = e || {}).type || (e.type = "POST"),
    e.dataType || (e.dataType = "json");
    const s = n + JSON.stringify(e);
    return jquerybindings_cache[s] ? void 0 : (a.trigger("model-send-begin", [n, o, i]),
    e.contentType = "application/json",
    e.data = JSON.stringify(o),
    e.success = function (e) {
        a.trigger("model-send-end", [n, o, i]),
        delete jquerybindings_cache[s],
        a.trigger("send", [e, o, i]),
        a.trigger("model-send", [e, o, i]),
        r && r(null, e);
    }
    ,
    e.error = function (e, t) {
        a.trigger("model-send-end", [n, o, i]),
        delete jquerybindings_cache[s],
        a.trigger("model-send-error", [t, n, o, i]),
        r && r(t, null);
    }
    ,
    $.ajax(n, e),
    a);
}

function bindings_setvalue(e, t, n, i) {
    for (var r = (t = t.split(".")).length, o = e, a = 0; a < r - 1; a++)
        if (void 0 === (o = bindings_findpipe(o, t[a])))
            return !1;
    return o = bindings_findpipe(o, t[r - 1], n),
    !0;
}

function bindings_findpipe(e, t, n) {
    let i, r = t.lastIndexOf("["), o = -1;
    if (r !== -1) {
        if (o = parseInt(t.substring(r + 1).replace(/\]\[/g, "")),
        isNaN(o))
            return;
        i = e[t = t.substring(0, r)][o];
    } else
        i = e[t];
    if (void 0 !== i)
        return void 0 === n ? i : i = o !== -1 ? (e[t][o] = n,
        e[t][o]) : (e[t] = n,
        e[t]);
}

function bindings_getvalue(e, t, n) {
    (t = t.split(".")).length;
    for (var i = e, r = 0; r < t.length; r++)
        if (void 0 === (i = bindings_findpipe(i, t[r])))
            return;
    return i;
}

function bindings_reflection(e, t, n) {
    for (const i in n = n || "",
    e) {
        var r, o;
        typeof i === "string" && (r = n + (n !== "" ? "." : "") + i,
        (o = typeof e[i]) != "function" && (t(r, e[i], i),
        o == "object" && bindings_reflection(e[i], t, r)));
    }
}

function bindings_delay(e) {
    setTimeout(() => {
        e();
    }, 120);
}
$.bindings = {},
$.fn.bindings = function (e) {
    const i = this;
    void 0 === e && (e = "model");
    const r = i.attr("data-name");
    switch (e) {
    case "create":
        return function (e, t) {
            return bindings_create.call(i, e, t, r);
        }
        ;
    case "json":
        return function (e, t) {
            return bindings_json.call(i, e, t, r);
        }
        ;
    case "download":
        return function (e, t, n) {
            return bindings_download.call(i, e, t, n, r);
        }
        ;
    case "change":
        return function (e) {
            return typeof e !== "boolean" ? i.data("isChange") || !1 : i.data("isChange", e);
        }
        ;
    case "refresh":
        return void bindings_refresh.call(i, r);
    case "destroy":
        return void bindings_destroy.call(i, r);
    case "default":
        return void bindings_default.call(i, r);
    case "validate":
    case "validation":
        return bindings_validate.call(i, r);
    case "set":
        return function (e, t) {
            return bindings_set.call(i, e, t, r);
        }
        ;
    case "get":
        return function (e) {
            return bindings_get.call(i, e, r);
        }
        ;
    case "update":
        return function (e) {
            return bindings_create.call(i, e, r);
        }
        ;
    case "model":
        return bindings_create.call(i, null, null, r);
    case "send":
        return function (e, t, n) {
            return typeof t === "function" && (t = n = t),
            bindings_send.call(i, e, t, r, n);
        };
    }
    return i;
}
,
$.bindings.prepare = function (e, t, n, i, r) { }
,
$.bindings._prepare = function (e, t, n, i, r) {
    if (typeof t !== "string")
        return t;
    if (bindings_getvalue(i, e) instanceof Array) {
        for (var o = t.split(","), a = o.length, s = [], d = 0; d < a; d++) {
            const l = $.trim(o[d]);
            l.length > 0 && s.push(l);
        }
        return s;
    }
    return !t.isNumber() || t[0] === "0" && t.length > 1 ? t : ((t = t.replace(",", ".")).indexOf(".") === -1 ? parseInt : parseFloat)(t);
}
,
$.bindings.format = function (e, t, n, i, r) {
    return t instanceof Array ? t.join(", ") : t;
}
,
$.bindings.custom = function (e, t, n, i, r) { }
,
$.bindings.watch = function (e, t, n, i, r) { }
,
$.bindings.validation = function (e, t, n, i) {
    return !0;
}
,
$.bindings._validation = function (e, t, n, i) {
    let r = $.bindings.validation(e, t, n, i);
    return r == null && (r = !0),
    !0 === r;
}
,
String.prototype.isNumber || (String.prototype.isNumber = function (e) {
    const t = this.length;
    if (t === 0)
        return !1;
    e = e || !0;
    for (let n = 0; n < t; n++) {
        const i = this.charCodeAt(n);
        if (!e || i !== 44 && i !== 46) {
            if (i < 48 || i > 57)
                return !1;
        } else
            e = !1;
    }
    return !0;
}
),
String.prototype.encode || (String.prototype.encode = function () {
    return this.replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
),
function (n) {
    const i = {};

    function r(e) {
        if (i[e])
            return i[e].exports;
        const t = i[e] = {
            i: e,
            l: !1,
            exports: {}
        };
        return n[e].call(t.exports, t, t.exports, r),
        t.l = !0,
        t.exports;
    }
    r.m = n,
    r.c = i,
    r.d = function (e, t, n) {
        r.o(e, t) || Object.defineProperty(e, t, {
            enumerable: !0,
            get: n
        });
    }
    ,
    r.r = function (e) {
        typeof Symbol !== "undefined" && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, {
            value: "Module"
        }),
        Object.defineProperty(e, "__esModule", {
            value: !0
        });
    }
    ,
    r.t = function (t, e) {
        if (1 & e && (t = r(t)),
        8 & e)
            return t;
        if (4 & e && typeof t === "object" && t && t.__esModule)
            return t;
        const n = Object.create(null);
        if (r.r(n),
        Object.defineProperty(n, "default", {
            enumerable: !0,
            value: t
        }),
        2 & e && typeof t !== "string")
            for (const i in t)
                r.d(n, i, ((e) => t[e])
                    .bind(null, i));
        return n;
    }
    ,
    r.n = function (e) {
        const t = e && e.__esModule ? function () {
            return e.default;
        }
            : function () {
                return e;
            }
                  ;
        return r.d(t, "a", t),
        t;
    }
    ,
    r.o = function (e, t) {
        return Object.prototype.hasOwnProperty.call(e, t);
    }
    ,
    r.p = "",
    r(r.s = 1);
}([function (e, t) {
    e.exports = jQuery;
}
, function (e, t, n) {
    

    n.r(t),
    n(2);
}
, function (e, t, n) {
    e.exports = function (a, s) {
        

        function e(e, t) {
            for (let n = 0; n < t.length; n++) {
                const i = t[n];
                i.enumerable = i.enumerable || !1,
                i.configurable = !0,
                "value" in i && (i.writable = !0),
                Object.defineProperty(e, i.key, i);
            }
        }

        function d(r) {
            for (let e = 1; e < arguments.length; e++) {
                var o = arguments[e] != null ? arguments[e] : {}
                    , t = Object.keys(o);
                typeof Object.getOwnPropertySymbols === "function" && (t = t.concat(Object.getOwnPropertySymbols(o).filter((e) => Object.getOwnPropertyDescriptor(o, e).enumerable))),
                t.forEach((e) => {
                    let t, n, i;
                    t = r,
                    i = o[n = e],
                    n in t ? Object.defineProperty(t, n, {
                        value: i,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : t[n] = i;
                });
            }
            return r;
        }
        a = a && a.hasOwnProperty("default") ? a.default : a,
        s = s && s.hasOwnProperty("default") ? s.default : s;
        let t, n = "modal", i = ".bs.modal", r = a.fn[n], o = {
                backdrop: !0,
                keyboard: !0,
                focus: !0,
                show: !0
            }, l = {
                backdrop: "(boolean|string)",
                keyboard: "boolean",
                focus: "boolean",
                show: "boolean"
            }, c = {
                HIDE: `hide${  i}`,
                HIDDEN: `hidden${  i}`,
                SHOW: `show${  i}`,
                SHOWN: `shown${  i}`,
                FOCUSIN: `focusin${  i}`,
                RESIZE: `resize${  i}`,
                CLICK_DISMISS: `click.dismiss${  i}`,
                KEYDOWN_DISMISS: `keydown.dismiss${  i}`,
                MOUSEUP_DISMISS: `mouseup.dismiss${  i}`,
                MOUSEDOWN_DISMISS: `mousedown.dismiss${  i}`,
                CLICK_DATA_API: `click${  i  }.data-api`
            }, u = "modal-open", p = "fade", f = "show", h = ".fixed-top, .fixed-bottom, .is-fixed, .sticky-top", m = ".sticky-top", g = ((t = _.prototype).toggle = function (e) {
                return this._isShown ? this.hide() : this.show(e);
            }
            ,
            t.show = function (e) {
                let t, n = this;
                this._isShown || this._isTransitioning || (a(this._element).hasClass(p) && (this._isTransitioning = !0),
                t = a.Event(c.SHOW, {
                    relatedTarget: e
                }),
                a(this._element).trigger(t),
                this._isShown || t.isDefaultPrevented() || (this._isShown = !0,
                this._checkScrollbar(),
                this._setScrollbar(),
                this._adjustDialog(),
                this._setEscapeEvent(),
                this._setResizeEvent(),
                a(this._element).on(c.CLICK_DISMISS, '[data-dismiss="modal"]', (e) => n.hide(e)),
                a(this._dialog).on(c.MOUSEDOWN_DISMISS, () => {
                    a(n._element).one(c.MOUSEUP_DISMISS, (e) => {
                        a(e.target).is(n._element) && (n._ignoreBackdropClick = !0);
                    });
                }),
                this._showBackdrop(() => n._showElement(e))));
            }
            ,
            t.hide = function (e) {
                let t, n, i, r = this;
                e && e.preventDefault(),
                this._isShown && !this._isTransitioning && (t = a.Event(c.HIDE),
                a(this._element).trigger(t),
                this._isShown && !t.isDefaultPrevented() && (this._isShown = !1,
                (n = a(this._element).hasClass(p)) && (this._isTransitioning = !0),
                this._setEscapeEvent(),
                this._setResizeEvent(),
                a(document).off(c.FOCUSIN),
                a(this._element).removeClass(f),
                a(this._element).off(c.CLICK_DISMISS),
                a(this._dialog).off(c.MOUSEDOWN_DISMISS),
                n ? (i = s.getTransitionDurationFromElement(this._element),
                a(this._element).one(s.TRANSITION_END, (e) => r._hideModal(e)).emulateTransitionEnd(i)) : this._hideModal()));
            }
            ,
            t.dispose = function () {
                [window, this._element, this._dialog].forEach((e) => a(e).off(i)),
                a(document).off(c.FOCUSIN),
                a.removeData(this._element, "bs.modal"),
                this._config = null,
                this._element = null,
                this._dialog = null,
                this._backdrop = null,
                this._isShown = null,
                this._isBodyOverflowing = null,
                this._ignoreBackdropClick = null,
                this._isTransitioning = null,
                this._scrollbarWidth = null;
            }
            ,
            t.handleUpdate = function () {
                this._adjustDialog();
            }
            ,
            t._getConfig = function (e) {
                return e = d({}, o, e),
                s.typeCheckConfig(n, e, l),
                e;
            }
            ,
            t._showElement = function (e) {
                const t = this
                    , n = a(this._element).hasClass(p);

                function i() {
                    t._config.focus && t._element.focus(),
                    t._isTransitioning = !1,
                    a(t._element).trigger(o);
                }
                this._element.parentNode && this._element.parentNode.nodeType === Node.ELEMENT_NODE || document.body.appendChild(this._element),
                this._element.style.display = "block",
                this._element.removeAttribute("aria-hidden"),
                this._element.setAttribute("aria-modal", !0),
                a(this._dialog).hasClass("modal-dialog-scrollable") ? this._dialog.querySelector(".modal-body").scrollTop = 0 : this._element.scrollTop = 0,
                n && s.reflow(this._element),
                a(this._element).addClass(f),
                this._config.focus && this._enforceFocus();
                var r, o = a.Event(c.SHOWN, {
                    relatedTarget: e
                });
                n ? (r = s.getTransitionDurationFromElement(this._dialog),
                a(this._dialog).one(s.TRANSITION_END, i).emulateTransitionEnd(r)) : i();
            }
            ,
            t._enforceFocus = function () {
                const t = this;
                a(document).off(c.FOCUSIN).on(c.FOCUSIN, (e) => {
                    document !== e.target && t._element !== e.target && a(t._element).has(e.target).length === 0 && t._element.focus();
                });
            }
            ,
            t._setEscapeEvent = function () {
                const t = this;
                this._isShown && this._config.keyboard ? a(this._element).on(c.KEYDOWN_DISMISS, (e) => {
                    e.which === 27 && (e.preventDefault(),
                    t.hide());
                }) : this._isShown || a(this._element).off(c.KEYDOWN_DISMISS);
            }
            ,
            t._setResizeEvent = function () {
                const t = this;
                this._isShown ? a(window).on(c.RESIZE, (e) => t.handleUpdate(e)) : a(window).off(c.RESIZE);
            }
            ,
            t._hideModal = function () {
                const e = this;
                this._element.style.display = "none",
                this._element.setAttribute("aria-hidden", !0),
                this._element.removeAttribute("aria-modal"),
                this._isTransitioning = !1,
                this._showBackdrop(() => {
                    a(document.body).removeClass(u),
                    e._resetAdjustments(),
                    e._resetScrollbar(),
                    a(e._element).trigger(c.HIDDEN);
                });
            }
            ,
            t._removeBackdrop = function () {
                this._backdrop && (a(this._backdrop).remove(),
                this._backdrop = null);
            }
            ,
            t._showBackdrop = function (e) {
                let t, n, i = this, r = a(this._element).hasClass(p) ? p : "";
                if (this._isShown && this._config.backdrop) {
                    if (this._backdrop = document.createElement("div"),
                    this._backdrop.className = "modal-backdrop",
                    r && this._backdrop.classList.add(r),
                    a(this._backdrop).appendTo(document.body),
                    a(this._element).on(c.CLICK_DISMISS, (e) => {
                        i._ignoreBackdropClick ? i._ignoreBackdropClick = !1 : e.target === e.currentTarget && (i._config.backdrop === "static" ? i._element.focus() : i.hide());
                    }),
                    r && s.reflow(this._backdrop),
                    a(this._backdrop).addClass(f),
                    !e)
                        return;
                    if (!r)
                        return void e();
                    const o = s.getTransitionDurationFromElement(this._backdrop);
                    a(this._backdrop).one(s.TRANSITION_END, e).emulateTransitionEnd(o);
                } else
                    !this._isShown && this._backdrop ? (a(this._backdrop).removeClass(f),
                    t = function () {
                        i._removeBackdrop(),
                        e && e();
                    }
                    ,
                    a(this._element).hasClass(p) ? (n = s.getTransitionDurationFromElement(this._backdrop),
                    a(this._backdrop).one(s.TRANSITION_END, t).emulateTransitionEnd(n)) : t()) : e && e();
            }
            ,
            t._adjustDialog = function () {
                const e = this._element.scrollHeight > document.documentElement.clientHeight;
                !this._isBodyOverflowing && e && (this._element.style.paddingLeft = `${this._scrollbarWidth  }px`),
                this._isBodyOverflowing && !e && (this._element.style.paddingRight = `${this._scrollbarWidth  }px`);
            }
            ,
            t._resetAdjustments = function () {
                this._element.style.paddingLeft = "",
                this._element.style.paddingRight = "";
            }
            ,
            t._checkScrollbar = function () {
                const e = document.body.getBoundingClientRect();
                this._isBodyOverflowing = e.left + e.right < window.innerWidth,
                this._scrollbarWidth = this._getScrollbarWidth();
            }
            ,
            t._setScrollbar = function () {
                let e, t, n, i, r = this;
                this._isBodyOverflowing && (e = [].slice.call(document.querySelectorAll(h)),
                t = [].slice.call(document.querySelectorAll(m)),
                a(e).each((e, t) => {
                    const n = t.style.paddingRight
                        , i = a(t).css("padding-right");
                    a(t).data("padding-right", n).css("padding-right", `${parseFloat(i) + r._scrollbarWidth  }px`);
                }),
                a(t).each((e, t) => {
                    const n = t.style.marginRight
                        , i = a(t).css("margin-right");
                    a(t).data("margin-right", n).css("margin-right", `${parseFloat(i) - r._scrollbarWidth  }px`);
                }),
                n = document.body.style.paddingRight,
                i = a(document.body).css("padding-right"),
                a(document.body).data("padding-right", n).css("padding-right", `${parseFloat(i) + this._scrollbarWidth  }px`)),
                a(document.body).addClass(u);
            }
            ,
            t._resetScrollbar = function () {
                const e = [].slice.call(document.querySelectorAll(h));
                a(e).each((e, t) => {
                    const n = a(t).data("padding-right");
                    a(t).removeData("padding-right"),
                    t.style.paddingRight = n || "";
                });
                const t = [].slice.call(document.querySelectorAll(m));
                a(t).each((e, t) => {
                    const n = a(t).data("margin-right");
                    void 0 !== n && a(t).css("margin-right", n).removeData("margin-right");
                });
                const n = a(document.body).data("padding-right");
                a(document.body).removeData("padding-right"),
                document.body.style.paddingRight = n || "";
            }
            ,
            t._getScrollbarWidth = function () {
                const e = document.createElement("div");
                e.className = "modal-scrollbar-measure",
                document.body.appendChild(e);
                const t = e.getBoundingClientRect().width - e.clientWidth;
                return document.body.removeChild(e),
                t;
            }
            ,
            _._jQueryInterface = function (n, i) {
                return this.each(function () {
                    let e = a(this).data("bs.modal")
                        , t = d({}, o, a(this).data(), typeof n === "object" && n ? n : {});
                    if (e || (e = new _(this, t),
                    a(this).data("bs.modal", e)),
                    typeof n === "string") {
                        if (void 0 === e[n])
                            throw new TypeError(`No method named "${  n  }"`);
                        e[n](i);
                    } else
                        t.show && e.show(i);
                });
            }
            ,
            e(_, [{
                key: "VERSION",
                get () {
                    return "4.3.1";
                }
            }, {
                key: "Default",
                get () {
                    return o;
                }
            }]),
            _);

        function _(e, t) {
            this._config = this._getConfig(t),
            this._element = e,
            this._dialog = e.querySelector(".modal-dialog"),
            this._backdrop = null,
            this._isShown = !1,
            this._isBodyOverflowing = !1,
            this._ignoreBackdropClick = !1,
            this._isTransitioning = !1,
            this._scrollbarWidth = 0;
        }
        return a(document).on(c.CLICK_DATA_API, '[data-toggle="modal"]', function (e) {
            let t, n = this, i = s.getSelectorFromElement(this);
            i && (t = document.querySelector(i));
            const r = a(t).data("bs.modal") ? "toggle" : d({}, a(t).data(), a(this).data());
            this.tagName !== "A" && this.tagName !== "AREA" || e.preventDefault();
            var o = a(t).one(c.SHOW, (e) => {
                e.isDefaultPrevented() || o.one(c.HIDDEN, () => {
                    a(n).is(":visible") && n.focus();
                });
            });
            g._jQueryInterface.call(a(t), r, this);
        }),
        a.fn[n] = g._jQueryInterface,
        a.fn[n].Constructor = g,
        a.fn[n].noConflict = function () {
            return a.fn[n] = r,
            g._jQueryInterface;
        }
        ,
        g;
    }(n(0), n(3));
}
, function (e, t, n) {
    e.exports = function (o) {
        

        o = o && o.hasOwnProperty("default") ? o.default : o;
        var s = {
            TRANSITION_END: "bsTransitionEnd",
            getUID (e) {
                for (; e += ~~(1e6 * Math.random()),
                document.getElementById(e);)
                    ;
                return e;
            },
            getSelectorFromElement (e) {
                let t, n = e.getAttribute("data-target");
                n && n !== "#" || (n = (t = e.getAttribute("href")) && t !== "#" ? t.trim() : "");
                try {
                    return document.querySelector(n) ? n : null;
                } catch (e) {
                    return null;
                }
            },
            getTransitionDurationFromElement (e) {
                if (!e)
                    return 0;
                let t = o(e).css("transition-duration")
                    , n = o(e).css("transition-delay")
                    , i = parseFloat(t)
                    , r = parseFloat(n);
                return i || r ? (t = t.split(",")[0],
                n = n.split(",")[0],
                1e3 * (parseFloat(t) + parseFloat(n))) : 0;
            },
            reflow (e) {
                return e.offsetHeight;
            },
            triggerTransitionEnd (e) {
                o(e).trigger("transitionend");
            },
            supportsTransitionEnd () {
                return Boolean("transitionend");
            },
            isElement (e) {
                return (e[0] || e).nodeType;
            },
            typeCheckConfig (e, t, n) {
                for (const i in n)
                    if (Object.prototype.hasOwnProperty.call(n, i)) {
                        const r = n[i]
                            , o = t[i]
                            , a = o && s.isElement(o) ? "element" : {}.toString.call(o).match(/\s([a-z]+)/i)[1].toLowerCase();
                        if (!new RegExp(r).test(a))
                            throw new Error(`${e.toUpperCase()  }: Option "${  i  }" provided type "${  a  }" but expected type "${  r  }".`);
                    }
            },
            findShadowRoot (e) {
                if (!document.documentElement.attachShadow)
                    return null;
                if (typeof e.getRootNode !== "function")
                    return e instanceof ShadowRoot ? e : e.parentNode ? s.findShadowRoot(e.parentNode) : null;
                const t = e.getRootNode();
                return t instanceof ShadowRoot ? t : null;
            }
        };
        return o.fn.emulateTransitionEnd = function (e) {
            let t = this
                , n = !1;
            return o(this).one(s.TRANSITION_END, () => {
                n = !0;
            }),
            setTimeout(() => {
                n || s.triggerTransitionEnd(t);
            }, e),
            this;
        }
        ,
        o.event.special[s.TRANSITION_END] = {
            bindType: "transitionend",
            delegateType: "transitionend",
            handle (e) {
                if (o(e.target).is(this))
                    return e.handleObj.handler.apply(this, arguments);
            }
        },
        s;
    }(n(0));
}
]),
function (e, t) {
    typeof exports === "object" && typeof module === "object" ? module.exports = t() : typeof define === "function" && define.amd ? define([], t) : typeof exports === "object" ? exports.template = t() : e.template = t();
}(this, () => {
    return r = {},
    i.m = n = [function (t, e, n) {
        (function (e) {
            t.exports = !1;
            try {
                t.exports = Object.prototype.toString.call(e.process) === "[object process]";
            } catch (e) { }
        }
        ).call(e, n(4));
    }
    , function (e, t, n) {
        

        function u(e, t) {
            function n() {
                return "{Template Error}";
            }
            return t.onerror(e, t),
            n.mappings = [],
            n.sourcesContent = [],
            n;
        }

        function p(e, t) {
            let i = arguments.length > 1 && void 0 !== t ? t : {};
            typeof e !== "string" ? i = e : i.source = e,
            e = (i = h.$extend(i)).source,
            !0 === i.debug && (i.cache = !1,
            i.minimize = !1,
            i.compileDebug = !0),
            i.compileDebug && (i.minimize = !1),
            i.filename && (i.filename = i.resolveFilename(i.filename, i));
            const n = i.filename
                , r = i.cache
                , o = i.caches;
            if (r && n) {
                const a = o.get(n);
                if (a)
                    return a;
            }
            if (!e)
                try {
                    e = i.loader(n, i),
                    i.source = e;
                } catch (e) {
                    const s = new m({
                        name: "CompileError",
                        path: n,
                        message: `template not found: ${  e.message}`,
                        stack: e.stack
                    });
                    if (i.bail)
                        throw s;
                    return u(s, i);
                }
            let d = void 0
                , l = new f(i);
            try {
                d = l.build();
            } catch (s) {
                if (s = new m(s),
                i.bail)
                    throw s;
                return u(s, i);
            }

            function c(t, n) {
                try {
                    return d(t, n);
                } catch (e) {
                    if (!i.compileDebug)
                        return i.cache = !1,
                        i.compileDebug = !0,
                        p(i)(t, n);
                    if (e = new m(e),
                    i.bail)
                        throw e;
                    return u(e, i)();
                }
            }
            return c.mappings = d.mappings,
            c.sourcesContent = d.sourcesContent,
            c.toString = function () {
                return d.toString();
            }
            ,
            r && n && o.set(n, c),
            c;
        }
        var f = n(8)
            , h = n(3)
            , m = n(23);
        p.Compiler = f,
        e.exports = p;
    }
    , function (e, t) {
        Object.defineProperty(t, "__esModule", {
            value: !0
        }),
        t.default = /((['"])(?:(?!\2|\\).|\\(?:\r\n|[\s\S]))*(\2)?|`(?:[^`\\$]|\\[\s\S]|\$(?!\{)|\$\{(?:[^{}]|\{[^}]*\}?)*\}?)*(`)?)|(\/\/.*)|(\/\*(?:[^*]|\*(?!\/))*(\*\/)?)|(\/(?!\*)(?:\[(?:(?![\]\\]).|\\.)*\]|(?![\/\]\\]).|\\.)+\/(?:(?!\s*(?:\b|[\u0080-\uFFFF$\\'"~({]|[+\-!](?!=)|\.?\d))|[gmiyu]{1,5}\b(?![\u0080-\uFFFF$\\]|\s*(?:[+\-*%&|^<>!=?({]|\/(?![\/*])))))|(0[xX][\da-fA-F]+|0[oO][0-7]+|0[bB][01]+|(?:\d*\.\d+|\d+\.?)(?:[eE][+-]?\d+)?)|((?!\d)(?:(?!\s)[$\w\u0080-\uFFFF]|\\u[\da-fA-F]{4}|\\u\{[\da-fA-F]+\})+)|(--|\+\+|&&|\|\||=>|\.{3}|(?:[+\-\/%&|^]|\*{1,2}|<{1,2}|>{1,3}|!=?|={1,2})=?|[?~.,:;[\](){}])|(\s+)|(^$|[\s\S])/g,
        t.matchToToken = function (e) {
            const t = {
                type: "invalid",
                value: e[0]
            };
            return e[1] ? (t.type = "string",
            t.closed = !(!e[3] && !e[4])) : e[5] ? t.type = "comment" : e[6] ? (t.type = "comment",
            t.closed = !!e[7]) : e[8] ? t.type = "regex" : e[9] ? t.type = "number" : e[10] ? t.type = "name" : e[11] ? t.type = "punctuator" : e[12] && (t.type = "whitespace"),
            t;
        };
    }
    , function (e, t, n) {
        

        function i() {
            this.$extend = function (e) {
                return a(e = e || {}, e instanceof i ? e : this);
            };
        }
        var r = n(0)
            , o = n(12)
            , a = n(13)
            , s = n(14)
            , d = n(15)
            , l = n(16)
            , c = n(17)
            , u = n(18)
            , p = n(19)
            , f = n(20)
            , h = n(22)
            , m = {
                source: null,
                filename: null,
                rules: [p, u],
                escape: !0,
                debug: !!r && process.env.NODE_ENV !== "production",
                bail: !0,
                cache: !0,
                minimize: !0,
                compileDebug: !1,
                resolveFilename: h,
                include: s,
                htmlMinifier: f,
                htmlMinifierOptions: {
                    collapseWhitespace: !0,
                    minifyCSS: !0,
                    minifyJS: !0,
                    ignoreCustomFragments: []
                },
                onerror: d,
                loader: c,
                caches: l,
                root: "/",
                extname: ".art",
                ignore: [],
                imports: o
            };
        i.prototype = m,
        e.exports = new i;
    }
    , function (e, t) {
        let n = function () {
            return this;
        }();
        try {
            n = n || Function("return this")() || (0,
            eval)("this");
        } catch (e) {
            typeof window === "object" && (n = window);
        }
        e.exports = n;
    }
    , function (e, t) { }
    , function (e, t, n) {
        

        function i(e, t) {
            return t instanceof Object ? r({
                filename: e
            }, t) : o({
                filename: e,
                source: t
            });
        }
        var r = n(7)
            , o = n(1)
            , a = n(24);
        i.render = r,
        i.compile = o,
        i.defaults = a,
        e.exports = i;
    }
    , function (e, t, n) {
        

        const i = n(1);
        e.exports = function (e, t, n) {
            return i(e, n)(t);
        };
    }
    , function (e, t, n) {
        

        function v(e, t) {
            return Object.hasOwnProperty.call(e, t);
        }
        const i = n(9)
            , b = n(11)
            , w = "$data"
            , x = "$imports"
            , s = "print"
            , E = "include"
            , k = "extend"
            , d = "block"
            , O = "$$out"
            , $ = "$$line"
            , C = "$$blocks"
            , l = "$$slice"
            , S = "$$from"
            , T = "$$options"
            , R = JSON.stringify
            , r = (c.prototype.getTplTokens = function () {
                return b.apply(void 0, arguments);
            }
            ,
            c.prototype.getEsTokens = function (e) {
                return i(e);
            }
            ,
            c.prototype.getVariables = function (e) {
                let t = !1;
                return e.filter((e) => e.type !== "whitespace" && e.type !== "comment").filter((e) => e.type === "name" && !t || (t = e.type === "punctuator" && e.value === ".",
                !1)).map((e) => e.value);
            }
            ,
            c.prototype.importContext = function (e) {
                let t = this
                    , n = ""
                    , i = this.internal
                    , r = this.dependencies
                    , o = this.ignore
                    , a = this.context
                    , s = this.options.imports
                    , d = this.CONTEXT_MAP;
                v(d, e) || o.indexOf(e) !== -1 || (v(i, e) ? (n = i[e],
                v(r, e) && r[e].forEach((e) => t.importContext(e))) : n = e === "$escape" || e === "$each" || v(s, e) ? `${x  }.${  e}` : `${w  }.${  e}`,
                d[e] = n,
                a.push({
                    name: e,
                    value: n
                }));
            }
            ,
            c.prototype.parseString = function (e) {
                let t, n = e.value;
                n && (t = `${O  }+=${  R(n)}`,
                this.scripts.push({
                    source: n,
                    tplToken: e,
                    code: t
                }));
            }
            ,
            c.prototype.parseExpression = function (e) {
                let t = this
                    , n = e.value
                    , i = e.script
                    , r = i.output
                    , o = this.options.escape
                    , a = i.code;
                r && (a = !1 === o || r === b.TYPE_RAW ? `${O  }+=${  i.code}` : `${O  }+=$escape(${  i.code  })`);
                const s = this.getEsTokens(a);
                this.getVariables(s).forEach((e) => t.importContext(e)),
                this.scripts.push({
                    source: n,
                    tplToken: e,
                    code: a
                });
            }
            ,
            c.prototype.checkExpression = function (e) {
                for (let t = [[/^\s*}[\w\W]*?{?[\s;]*$/, ""], [/(^[\w\W]*?\([\w\W]*?(?:=>|\([\w\W]*?\))\s*{[\s;]*$)/, "$1})"], [/(^[\w\W]*?\([\w\W]*?\)\s*{[\s;]*$)/, "$1}"]], n = 0; n < t.length;) {
                    if (t[n][0].test(e)) {
                        e = e.replace.apply(e, t[n]);
                        break;
                    }
                    n++;
                }
                try {
                    return new Function(e),
                    !0;
                } catch (e) {
                    return !1;
                }
            }
            ,
            c.prototype.build = function () {
                function t(e, t) {
                    const n = t.line
                        , i = t.start
                        , r = {
                            generated: {
                                line: o.length + u + 1,
                                column: 1
                            },
                            original: {
                                line: n + 1,
                                column: i + 1
                            }
                        };
                    return u += e.split(/\n/).length - 1,
                    r;
                }

                function n(e) {
                    return e.replace(/^[\t ]+|[\t ]$/g, "");
                }
                var e = this.options
                    , i = this.context
                    , r = this.scripts
                    , o = this.stacks
                    , a = this.source
                    , s = e.filename
                    , d = e.imports
                    , l = []
                    , c = v(this.CONTEXT_MAP, k)
                    , u = 0;
                o.push(`function(${  w  }){`),
                o.push("'use strict'"),
                o.push(`${w  }=${  w  }||{}`),
                o.push(`var ${  i.map((e) => `${e.name  }=${  e.value}`).join(",")}`),
                e.compileDebug ? (o.push("try{"),
                r.forEach((e) => {
                    e.tplToken.type === b.TYPE_EXPRESSION && o.push(`${$  }=[${  [e.tplToken.line, e.tplToken.start].join(",")  }]`),
                    l.push(t(e.code, e.tplToken)),
                    o.push(n(e.code));
                }),
                o.push("}catch(error){"),
                o.push(`throw {${  ["name:'RuntimeError'", `path:${  R(s)}`, "message:error.message", "line:$$line[0]+1", "column:$$line[1]+1", `source:${  R(a)}`, "stack:error.stack"].join(",")  }}`),
                o.push("}")) : r.forEach((e) => {
                    l.push(t(e.code, e.tplToken)),
                    o.push(n(e.code));
                }),
                c && (o.push(`${O  }=''`),
                o.push(`${E  }(${  S  },${  w  },${  C  })`)),
                o.push(`return ${  O}`),
                o.push("}");
                const p = o.join("\n");
                try {
                    const f = new Function(x, T, `return ${  p}`)(d, e);
                    return f.mappings = l,
                    f.sourcesContent = [a],
                    f;
                } catch (e) {
                    for (var h = 0, m = 0, g = 0, _ = void 0; h < r.length;) {
                        const y = r[h];
                        if (!this.checkExpression(y.code)) {
                            m = y.tplToken.line,
                            g = y.tplToken.start,
                            _ = y.code;
                            break;
                        }
                        h++;
                    }
                    throw {
                        name: "CompileError",
                        path: s,
                        message: e.message,
                        line: m + 1,
                        column: g + 1,
                        source: a,
                        generated: _,
                        stack: e.stack
                    };
                }
            }
            ,
            c);

        function c(e) {
            let t, n, i = this;
            !function (e, t) {
                if (!(e instanceof t))
                    throw new TypeError("Cannot call a class as a function");
            }(this, c);
            let r = e.source
                , o = e.minimize
                , a = e.htmlMinifier;
            if (this.options = e,
            this.stacks = [],
            this.context = [],
            this.scripts = [],
            this.CONTEXT_MAP = {},
            this.ignore = [w, x, T].concat(e.ignore),
            this.internal = ((t = {})[O] = "''",
            t[$] = "[0,0]",
            t[C] = "arguments[1]||{}",
            t[S] = "null",
            t[s] = "function(){var s=''.concat.apply('',arguments);$$out+=s;return s}",
            t[E] = `function(src,data){var s=${  T  }.include(src,data||${  w  },arguments[2]||${  C  },${  T  });${  O  }+=s;return s}`,
            t[k] = "function(from){$$from=from}",
            t[l] = "function(c,p,s){p=$$out;$$out='';c();s=$$out;$$out=p+s;return s}",
            t[d] = `function(){var a=arguments,s;if(typeof a[0]==='function'){return ${  l  }(a[0])}else if(${  S  }){if(!${  C  }[a[0]]){${  C  }[a[0]]=${  l  }(a[1])}else{${  O  }+=${  C  }[a[0]]}}else{s=${  C  }[a[0]];if(typeof s==='string'){${  O  }+=s}else{s=${  l  }(a[1])}return s}}`,
            t),
            this.dependencies = ((n = {})[s] = [O],
            n[E] = [O, T, w, C],
            n[k] = [S, E],
            n[d] = [l, S, O, C],
            n),
            this.importContext(O),
            e.compileDebug && this.importContext($),
            o)
                try {
                    r = a(r, e);
                } catch (e) { }
            this.source = r,
            this.getTplTokens(r, e.rules, this).forEach((e) => {
                e.type === b.TYPE_STRING ? i.parseString(e) : i.parseExpression(e);
            });
        }
        r.CONSTS = {
            DATA: w,
            IMPORTS: x,
            PRINT: s,
            INCLUDE: E,
            EXTEND: k,
            BLOCK: d,
            OPTIONS: T,
            OUT: O,
            LINE: $,
            BLOCKS: C,
            SLICE: l,
            FROM: S,
            ESCAPE: "$escape",
            EACH: "$each"
        },
        e.exports = r;
    }
    , function (e, t, n) {
        

        const i = n(10)
            , r = n(2).default
            , o = n(2).matchToToken;
        e.exports = function (e) {
            return e.match(r).map((e) => (r.lastIndex = 0,
            o(r.exec(e)))).map((e) => (e.type === "name" && i(e.value) && (e.type = "keyword"),
            e));
        };
    }
    , function (e, t, n) {
        

        const i = {
            abstract: !0,
            await: !0,
            boolean: !0,
            break: !0,
            byte: !0,
            case: !0,
            catch: !0,
            char: !0,
            class: !0,
            const: !0,
            continue: !0,
            debugger: !0,
            default: !0,
            delete: !0,
            do: !0,
            double: !0,
            else: !0,
            enum: !0,
            export: !0,
            extends: !0,
            false: !0,
            final: !0,
            finally: !0,
            float: !0,
            for: !0,
            function: !0,
            goto: !0,
            if: !0,
            implements: !0,
            import: !0,
            in: !0,
            instanceof: !0,
            int: !0,
            interface: !0,
            let: !0,
            long: !0,
            native: !0,
            new: !0,
            null: !0,
            package: !0,
            private: !0,
            protected: !0,
            public: !0,
            return: !0,
            short: !0,
            static: !0,
            super: !0,
            switch: !0,
            synchronized: !0,
            this: !0,
            throw: !0,
            transient: !0,
            true: !0,
            try: !0,
            typeof: !0,
            var: !0,
            void: !0,
            volatile: !0,
            while: !0,
            with: !0,
            yield: !0
        };
        e.exports = function (e) {
            return i.hasOwnProperty(e);
        };
    }
    , function (e, t, n) {
        

        function w(e, t, n, i) {
            const r = new String(e);
            return r.line = t,
            r.start = n,
            r.end = i,
            r;
        }

        function i(e, t) {
            for (var v = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, b = [{
                    type: "string",
                    value: e,
                    line: 0,
                    start: 0,
                    end: e.length
                }], n = 0; n < t.length; n++)
                !function (e) {
                    for (let t = e.test.ignoreCase ? "ig" : "g", n = `${e.test.source  }|^$|[\\w\\W]`, i = new RegExp(n, t), r = 0; r < b.length; r++)
                        if (b[r].type === "string") {
                            for (var o = b[r].line, a = b[r].start, s = b[r].end, d = b[r].value.match(i), l = [], c = 0; c < d.length; c++) {
                                const u = d[c];
                                e.test.lastIndex = 0;
                                var p, f = e.test.exec(u), h = f ? "expression" : "string", m = l[l.length - 1], g = m || b[r], _ = g.value, y = {
                                    type: h,
                                    value: u,
                                    line: o,
                                    start: a = g.line === o ? m ? m.end : a : _.length - _.lastIndexOf("\n") - 1,
                                    end: s = a + u.length
                                };
                                h == "string" ? m && m.type === "string" ? (m.value += u,
                                m.end += u.length) : l.push(y) : (f[0] = new w(f[0], o, a, s),
                                p = e.use.apply(v, f),
                                y.script = p,
                                l.push(y)),
                                o += u.split(/\n/).length - 1;
                            }
                            b.splice.apply(b, [r, 1].concat(l)),
                            r += l.length - 1;
                        }
                }(t[n]);
            return b;
        }
        i.TYPE_STRING = "string",
        i.TYPE_EXPRESSION = "expression",
        i.TYPE_RAW = "raw",
        i.TYPE_ESCAPE = "escape",
        e.exports = i;
    }
    , function (i, e, r) {
        

        (function (e) {
            const t = r(0)
                , n = Object.create(t ? e : window)
                , s = /["&'<>]/;
            n.$escape = function (e) {
                return function (e) {
                    const t = `${  e}`
                        , n = s.exec(t);
                    if (!n)
                        return e;
                    for (var i = "", r = void 0, o = void 0, a = void 0, r = n.index, o = 0; r < t.length; r++) {
                        switch (t.charCodeAt(r)) {
                        case 34:
                            a = "&#34;";
                            break;
                        case 38:
                            a = "&#38;";
                            break;
                        case 39:
                            a = "&#39;";
                            break;
                        case 60:
                            a = "&#60;";
                            break;
                        case 62:
                            a = "&#62;";
                            break;
                        default:
                            continue;
                        }
                        o !== r && (i += t.substring(o, r)),
                        o = r + 1,
                        i += a;
                    }
                    return o !== r ? i + t.substring(o, r) : i;
                }(function e(t) {
                    return typeof t !== "string" && (t = t == null ? "" : typeof t === "function" ? e(t.call(t)) : JSON.stringify(t)),
                    t;
                }(e));
            }
            ,
            n.$each = function (e, t) {
                if (Array.isArray(e))
                    for (let n = 0, i = e.length; n < i; n++)
                        t(e[n], n);
                else
                    for (const r in e)
                        t(e[r], r);
            }
            ,
            i.exports = n;
        }
        ).call(e, r(4));
    }
    , function (e, t, n) {
        

        const s = Object.prototype.toString;
        e.exports = function e(t, n) {
            let i, r = void 0, o = (i = t) === null ? "Null" : s.call(i).slice(8, -1);
            if (o === "Object" ? r = Object.create(n || {}) : o === "Array" && (r = [].concat(n || [])),
            r) {
                for (const a in t)
                    Object.hasOwnProperty.call(t, a) && (r[a] = e(t[a], r[a]));
                return r;
            }
            return t;
        };
    }
    , function (e, t, r) {
        

        e.exports = function (e, t, n, i) {
            return r(1)(i = i.$extend({
                filename: i.resolveFilename(e, i),
                bail: !0,
                source: null
            }))(t, n);
        };
    }
    , function (e, t, n) {
        

        e.exports = function (e) {
            console.error(e.name, e.message);
        };
    }
    , function (e, t, n) {
        

        const i = {
            __data: Object.create(null),
            set (e, t) {
                this.__data[e] = t;
            },
            get (e) {
                return this.__data[e];
            },
            reset () {
                this.__data = {};
            }
        };
        e.exports = i;
    }
    , function (e, t, n) {
        

        const i = n(0);
        e.exports = function (e) {
            if (i)
                return n(5).readFileSync(e, "utf8");
            const t = document.getElementById(e);
            return t.value || t.innerHTML;
        };
    }
    , function (e, t, n) {
        

        var h = {
            test: /{{([@#]?)[ \t]*(\/?)([\w\W]*?)[ \t]*}}/,
            use (n, e, t, i) {
                function r(e, t) {
                    console.warn(`${a.filename || "anonymous"  }:${  n.line + 1  }:${  n.start + 1  }\nTemplate upgrade: {{${  e  }}} -> {{${  t  }}}`);
                }
                var o, a = this.options, s = this.getEsTokens(i), d = s.map((e) => e.value), l = {}, c = void 0, u = !!e && "raw", p = t + d.shift();
                switch (e === "#" && r("#value", "@value"),
                p) {
                case "set":
                    i = `var ${  d.join("").trim()}`;
                    break;
                case "if":
                    i = `if(${  d.join("").trim()  }){`;
                    break;
                case "else":
                    var f = d.indexOf("if");
                    i = ~f ? (d.splice(0, f + 1),
                    `}else if(${  d.join("").trim()  }){`) : "}else{";
                    break;
                case "/if":
                    i = "}";
                    break;
                case "each":
                    (c = h._split(s)).shift(),
                    c[1] === "as" && (r("each object as value index", "each object value index"),
                    c.splice(1, 1)),
                    i = `$each(${  c[0] || "$data"  },function(${  c[1] || "$value"  },${  c[2] || "$index"  }){`;
                    break;
                case "/each":
                    i = "})";
                    break;
                case "block":
                    (c = h._split(s)).shift(),
                    i = `block(${  c.join(",").trim()  },function(){`;
                    break;
                case "/block":
                    i = "})";
                    break;
                case "echo":
                    p = "print",
                    r("echo value", "value");
                case "print":
                case "include":
                case "extend":
                    if (d.join("").trim().indexOf("(") !== 0) {
                        (c = h._split(s)).shift(),
                        i = `${p  }(${  c.join(",")  })`;
                        break;
                    }
                default:
                    ~d.indexOf("|") && (i = (o = s.reduce((e, t) => {
                        const n = t.value
                            , i = t.type;
                        return n === "|" ? e.push([]) : i !== "whitespace" && i !== "comment" && (e.length || e.push([]),
                        n === ":" && e[e.length - 1].length === 1 ? r("value | filter: argv", "value | filter argv") : e[e.length - 1].push(t)),
                        e;
                    }, []).map((e) => h._split(e))).reduce((e, t) => {
                        const n = t.shift();
                        return t.unshift(e),
                        `$imports.${  n  }(${  t.join(",")  })`;
                    }, o.shift().join(" ").trim())),
                    u = u || "escape";
                }
                return l.code = i,
                l.output = u,
                l;
            },
            _split (e) {
                for (var t = 0, n = (e = e.filter((e) => {
                        const t = e.type;
                        return t !== "whitespace" && t !== "comment";
                    })).shift(), i = /\]|\)/, r = [[n]]; t < e.length;) {
                    const o = e[t];
                    o.type === "punctuator" || n.type === "punctuator" && !i.test(n.value) ? r[r.length - 1].push(o) : r.push([o]),
                    n = o,
                    t++;
                }
                return r.map((e) => e.map((e) => e.value).join(""));
            }
        };
        e.exports = h;
    }
    , function (e, t, n) {
        

        e.exports = {
            test: /<%(#?)((?:==|=#|[=-])?)[ \t]*([\w\W]*?)[ \t]*(-?)%>/,
            use (e, t, n, i) {
                return n = {
                    "-": "raw",
                    "=": "escape",
                    "": !1,
                    "==": "raw",
                    "=#": "raw"
                }[n],
                t && (i = `/*${  i  }*/`,
                n = !1),
                {
                    code: i,
                    output: n
                };
            }
        };
    }
    , function (e, t, a) {
        

        const s = a(0);
        e.exports = function (e, t) {
            let n, i, r, o;
            return s && (i = a(21).minify,
            r = t.htmlMinifierOptions,
            o = t.rules.map((e) => e.test),
            (n = r.ignoreCustomFragments).push.apply(n, o),
            e = i(e, r)),
            e;
        };
    }
    , function (e, t) {
        (typeof e === "object" && typeof e.exports === "object" ? e.exports : window).noop = function () { };
    }
    , function (e, t, s) {
        

        const d = s(0)
            , l = /^\.+\//;
        e.exports = function (e, t) {
            let n, i, r, o, a;
            return d && (n = s(5),
            i = t.root,
            r = t.extname,
            e = l.test(e) ? (a = !(o = t.filename) || e === o ? i : n.dirname(o),
            n.resolve(a, e)) : n.resolve(i, e),
            n.extname(e) || (e += r)),
            e;
        };
    }
    , function (e, t, n) {
        

        let i, r = (function (e, t) {
            if (typeof t !== "function" && t !== null)
                throw new TypeError(`Super expression must either be null or a function, not ${  typeof t}`);
            e.prototype = Object.create(t && t.prototype, {
                constructor: {
                    value: e,
                    enumerable: !1,
                    writable: !0,
                    configurable: !0
                }
            }),
            t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t);
        }(o, i = Error),
        o);

        function o(e) {
            !function (e, t) {
                if (!(e instanceof t))
                    throw new TypeError("Cannot call a class as a function");
            }(this, o);
            const t = function (e, t) {
                if (!e)
                    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                return !t || typeof t !== "object" && typeof t !== "function" ? e : t;
            }(this, i.call(this, e.message));
            return t.name = "TemplateError",
            t.message = function (e) {
                const t = e.name
                    , n = e.source
                    , i = e.path
                    , r = e.line
                    , o = e.column
                    , a = e.generated
                    , s = e.message;
                if (!n)
                    return s;
                const d = n.split(/\n/)
                    , l = Math.max(r - 3, 0)
                    , c = Math.min(d.length, r + 3)
                    , u = d.slice(l, c).map((e, t) => {
                        const n = t + l + 1;
                        return `${(n === r ? " >> " : "    ") + n  }| ${  e}`;
                    }).join("\n");
                return `${i || "anonymous"  }:${  r  }:${  o  }\n${  u  }\n\n${  t  }: ${  s  }${a ? `\n   generated: ${  a}` : ""}`;
            }(e),
            Error.captureStackTrace && Error.captureStackTrace(t, t.constructor),
            t;
        }
        e.exports = r;
    }
    , function (e, t, n) {
        

        e.exports = n(3);
    }
    ],
    i.c = r,
    i.d = function (e, t, n) {
        i.o(e, t) || Object.defineProperty(e, t, {
            configurable: !1,
            enumerable: !0,
            get: n
        });
    }
    ,
    i.n = function (e) {
        const t = e && e.__esModule ? function () {
            return e.default;
        }
            : function () {
                return e;
            }
                  ;
        return i.d(t, "a", t),
        t;
    }
    ,
    i.o = function (e, t) {
        return Object.prototype.hasOwnProperty.call(e, t);
    }
    ,
    i.p = "",
    i(i.s = 6);

    function i(e) {
        if (r[e])
            return r[e].exports;
        const t = r[e] = {
            i: e,
            l: !1,
            exports: {}
        };
        return n[e].call(t.exports, t, t.exports, i),
        t.l = !0,
        t.exports;
    }
    let n, r;
}),
function (e) {
    typeof define === "function" && define.amd ? define(["jquery"], e) : e(jQuery);
}((l) => {
    l.extend(l.fn, {
        validate (e) {
            if (this.length) {
                let i = l.data(this[0], "validator");
                return i || (this.attr("novalidate", "novalidate"),
                i = new l.validator(e, this[0]),
                l.data(this[0], "validator", i),
                i.settings.onsubmit && (this.on("click.validate", ":submit", function (e) {
                    i.settings.submitHandler && (i.submitButton = e.target),
                    l(this).hasClass("cancel") && (i.cancelSubmit = !0),
                    void 0 !== l(this).attr("formnovalidate") && (i.cancelSubmit = !0);
                }),
                this.on("submit.validate", (n) => {
                    function e() {
                        let e, t;
                        return !i.settings.submitHandler || (i.submitButton && (e = l("<input type='hidden'/>").attr("name", i.submitButton.name).val(l(i.submitButton).val()).appendTo(i.currentForm)),
                        t = i.settings.submitHandler.call(i, i.currentForm, n),
                        i.submitButton && e.remove(),
                        void 0 !== t && t);
                    }
                    return i.settings.debug && n.preventDefault(),
                    i.cancelSubmit ? (i.cancelSubmit = !1,
                    e()) : i.form() ? i.pendingRequest ? !(i.formSubmitted = !0) : e() : (i.focusInvalid(),
                    !1);
                })),
                i);
            }
            e && e.debug && window.console && console.warn("Nothing selected, can't validate, returning nothing.");
        },
        valid () {
            let e, t, n;
            return l(this[0]).is("form") ? e = this.validate().form() : (n = [],
            e = !0,
            t = l(this[0].form).validate(),
            this.each(function () {
                e = t.element(this) && e,
                n = n.concat(t.errorList);
            }),
            t.errorList = n),
            e;
        },
        rules (e, t) {
            let n, i, r, o, a, s, d = this[0];
            if (e)
                switch (n = l.data(d.form, "validator").settings,
                i = n.rules,
                r = l.validator.staticRules(d),
                e) {
                case "add":
                    l.extend(r, l.validator.normalizeRule(t)),
                    delete r.messages,
                    i[d.name] = r,
                    t.messages && (n.messages[d.name] = l.extend(n.messages[d.name], t.messages));
                    break;
                case "remove":
                    return t ? (s = {},
                    l.each(t.split(/\s/), (e, t) => {
                        s[t] = r[t],
                        delete r[t],
                        t === "required" && l(d).removeAttr("aria-required");
                    }),
                    s) : (delete i[d.name],
                    r);
                }
            return (o = l.validator.normalizeRules(l.extend({}, l.validator.classRules(d), l.validator.attributeRules(d), l.validator.dataRules(d), l.validator.staticRules(d)), d)).required && (a = o.required,
            delete o.required,
            o = l.extend({
                required: a
            }, o),
            l(d).attr("aria-required", "true")),
            o.remote && (a = o.remote,
            delete o.remote,
            o = l.extend(o, {
                remote: a
            })),
            o;
        }
    }),
    l.extend(l.expr[":"], {
        blank (e) {
            return !l.trim(`${  l(e).val()}`);
        },
        filled (e) {
            return !!l.trim(`${  l(e).val()}`);
        },
        unchecked (e) {
            return !l(e).prop("checked");
        }
    }),
    l.validator = function (e, t) {
        this.settings = l.extend(!0, {}, l.validator.defaults, e),
        this.currentForm = t,
        this.init();
    }
    ,
    l.validator.format = function (n, e) {
        return arguments.length === 1 ? function () {
            const e = l.makeArray(arguments);
            return e.unshift(n),
            l.validator.format.apply(this, e);
        }
            : (arguments.length > 2 && e.constructor !== Array && (e = l.makeArray(arguments).slice(1)),
            e.constructor !== Array && (e = [e]),
            l.each(e, (e, t) => {
                n = n.replace(new RegExp(`\\{${  e  }\\}`, "g"), () => t);
            }),
            n);
    }
    ,
    l.extend(l.validator, {
        defaults: {
            messages: {},
            groups: {},
            rules: {},
            errorClass: "error",
            validClass: "valid",
            errorElement: "label",
            focusCleanup: !1,
            focusInvalid: !0,
            errorContainer: l([]),
            errorLabelContainer: l([]),
            onsubmit: !0,
            ignore: ":hidden",
            ignoreTitle: !1,
            onfocusin (e) {
                this.lastActive = e,
                this.settings.focusCleanup && (this.settings.unhighlight && this.settings.unhighlight.call(this, e, this.settings.errorClass, this.settings.validClass),
                this.hideThese(this.errorsFor(e)));
            },
            onfocusout (e) {
                this.checkable(e) || !(e.name in this.submitted) && this.optional(e) || this.element(e);
            },
            onkeyup (e, t) {
                t.which === 9 && this.elementValue(e) === "" || l.inArray(t.keyCode, [16, 17, 18, 20, 35, 36, 37, 38, 39, 40, 45, 144, 225]) !== -1 || (e.name in this.submitted || e === this.lastElement) && this.element(e);
            },
            onclick (e) {
                e.name in this.submitted ? this.element(e) : e.parentNode.name in this.submitted && this.element(e.parentNode);
            },
            highlight (e, t, n) {
                e.type === "radio" ? this.findByName(e.name).addClass(t).removeClass(n) : l(e).addClass(t).removeClass(n);
            },
            unhighlight (e, t, n) {
                e.type === "radio" ? this.findByName(e.name).removeClass(t).addClass(n) : l(e).removeClass(t).addClass(n);
            }
        },
        setDefaults (e) {
            l.extend(l.validator.defaults, e);
        },
        messages: {
            required: "This field is required.",
            remote: "Please fix this field.",
            email: "Please enter a valid email address.",
            url: "Please enter a valid URL.",
            date: "Please enter a valid date.",
            dateISO: "Please enter a valid date ( ISO ).",
            number: "Please enter a valid number.",
            digits: "Please enter only digits.",
            creditcard: "Please enter a valid credit card number.",
            equalTo: "Please enter the same value again.",
            maxlength: l.validator.format("Please enter no more than {0} characters."),
            minlength: l.validator.format("Please enter at least {0} characters."),
            rangelength: l.validator.format("Please enter a value between {0} and {1} characters long."),
            range: l.validator.format("Please enter a value between {0} and {1}."),
            max: l.validator.format("Please enter a value less than or equal to {0}."),
            min: l.validator.format("Please enter a value greater than or equal to {0}.")
        },
        autoCreateRanges: !1,
        prototype: {
            init () {
                function e(e) {
                    const t = l.data(this.form, "validator")
                        , n = `on${  e.type.replace(/^validate/, "")}`
                        , i = t.settings;
                    i[n] && !l(this).is(i.ignore) && i[n].call(t, this, e);
                }
                this.labelContainer = l(this.settings.errorLabelContainer),
                this.errorContext = this.labelContainer.length && this.labelContainer || l(this.currentForm),
                this.containers = l(this.settings.errorContainer).add(this.settings.errorLabelContainer),
                this.submitted = {},
                this.valueCache = {},
                this.pendingRequest = 0,
                this.pending = {},
                this.invalid = {},
                this.reset();
                let n, i = this.groups = {};
                l.each(this.settings.groups, (n, e) => {
                    typeof e === "string" && (e = e.split(/\s/)),
                    l.each(e, (e, t) => {
                        i[t] = n;
                    });
                }),
                n = this.settings.rules,
                l.each(n, (e, t) => {
                    n[e] = l.validator.normalizeRule(t);
                }),
                l(this.currentForm).on("focusin.validate focusout.validate keyup.validate", ":text, [type='password'], [type='file'], select, textarea, [type='number'], [type='search'], [type='tel'], [type='url'], [type='email'], [type='datetime'], [type='date'], [type='month'], [type='week'], [type='time'], [type='datetime-local'], [type='range'], [type='color'], [type='radio'], [type='checkbox']", e).on("click.validate", "select, option, [type='radio'], [type='checkbox']", e),
                this.settings.invalidHandler && l(this.currentForm).on("invalid-form.validate", this.settings.invalidHandler),
                l(this.currentForm).find("[required], [data-rule-required], .required").attr("aria-required", "true");
            },
            form () {
                return this.checkForm(),
                l.extend(this.submitted, this.errorMap),
                this.invalid = l.extend({}, this.errorMap),
                this.valid() || l(this.currentForm).triggerHandler("invalid-form", [this]),
                this.showErrors(),
                this.valid();
            },
            checkForm () {
                this.prepareForm();
                for (let e = 0, t = this.currentElements = this.elements(); t[e]; e++)
                    this.check(t[e]);
                return this.valid();
            },
            element (e) {
                let t = this.clean(e)
                    , n = this.validationTargetFor(t)
                    , i = !0;
                return void 0 === (this.lastElement = n) ? delete this.invalid[t.name] : (this.prepareElement(n),
                this.currentElements = l(n),
                (i = !1 !== this.check(n)) ? delete this.invalid[n.name] : this.invalid[n.name] = !0),
                l(e).attr("aria-invalid", !i),
                this.numberOfInvalids() || (this.toHide = this.toHide.add(this.containers)),
                this.showErrors(),
                i;
            },
            showErrors (t) {
                if (t) {
                    for (const e in l.extend(this.errorMap, t),
                    this.errorList = [],
                    t)
                        this.errorList.push({
                            message: t[e],
                            element: this.findByName(e)[0]
                        });
                    this.successList = l.grep(this.successList, (e) => !(e.name in t));
                }
                this.settings.showErrors ? this.settings.showErrors.call(this, this.errorMap, this.errorList) : this.defaultShowErrors();
            },
            resetForm () {
                l.fn.resetForm && l(this.currentForm).resetForm(),
                this.submitted = {},
                this.lastElement = null,
                this.prepareForm(),
                this.hideErrors();
                let e, t = this.elements().removeData("previousValue").removeAttr("aria-invalid");
                if (this.settings.unhighlight)
                    for (e = 0; t[e]; e++)
                        this.settings.unhighlight.call(this, t[e], this.settings.errorClass, "");
                else
                    t.removeClass(this.settings.errorClass);
            },
            numberOfInvalids () {
                return this.objectLength(this.invalid);
            },
            objectLength (e) {
                let t, n = 0;
                for (t in e)
                    n++;
                return n;
            },
            hideErrors () {
                this.hideThese(this.toHide);
            },
            hideThese (e) {
                e.not(this.containers).text(""),
                this.addWrapper(e).hide();
            },
            valid () {
                return this.size() === 0;
            },
            size () {
                return this.errorList.length;
            },
            focusInvalid () {
                if (this.settings.focusInvalid)
                    try {
                        l(this.findLastActive() || this.errorList.length && this.errorList[0].element || []).filter(":visible").focus().trigger("focusin");
                    } catch (e) { }
            },
            findLastActive () {
                const t = this.lastActive;
                return t && l.grep(this.errorList, (e) => e.element.name === t.name).length === 1 && t;
            },
            elements () {
                const e = this
                    , t = {};
                return l(this.currentForm).find("input, select, textarea").not(":submit, :reset, :image, :disabled").not(this.settings.ignore).filter(function () {
                    return !this.name && e.settings.debug && window.console && console.error("%o has no name assigned", this),
                    !(this.name in t || !e.objectLength(l(this).rules())) && (t[this.name] = !0);
                });
            },
            clean (e) {
                return l(e)[0];
            },
            errors () {
                const e = this.settings.errorClass.split(" ").join(".");
                return l(`${this.settings.errorElement  }.${  e}`, this.errorContext);
            },
            reset () {
                this.successList = [],
                this.errorList = [],
                this.errorMap = {},
                this.toShow = l([]),
                this.toHide = l([]),
                this.currentElements = l([]);
            },
            prepareForm () {
                this.reset(),
                this.toHide = this.errors().add(this.containers);
            },
            prepareElement (e) {
                this.reset(),
                this.toHide = this.errorsFor(e);
            },
            elementValue (e) {
                let t, n = l(e), i = e.type;
                return i === "radio" || i === "checkbox" ? this.findByName(e.name).filter(":checked").val() : i === "number" && void 0 !== e.validity ? !e.validity.badInput && n.val() : typeof (t = n.val()) === "string" ? t.replace(/\r/g, "") : t;
            },
            check (t) {
                t = this.validationTargetFor(this.clean(t));
                let e, n, i, r = l(t).rules(), o = l.map(r, (e, t) => t).length, a = !1, s = this.elementValue(t);
                for (n in r) {
                    i = {
                        method: n,
                        parameters: r[n]
                    };
                    try {
                        if ((e = l.validator.methods[n].call(this, s, t, i.parameters)) === "dependency-mismatch" && o === 1) {
                            a = !0;
                            continue;
                        }
                        if (a = !1,
                        e === "pending")
                            return void (this.toHide = this.toHide.not(this.errorsFor(t)));
                        if (!e)
                            return this.formatAndAdd(t, i),
                            !1;
                    } catch (e) {
                        throw this.settings.debug && window.console && console.log(`Exception occurred when checking element ${  t.id  }, check the '${  i.method  }' method.`, e),
                        e instanceof TypeError && (e.message += `.  Exception occurred when checking element ${  t.id  }, check the '${  i.method  }' method.`),
                        e;
                    }
                }
                if (!a)
                    return this.objectLength(r) && this.successList.push(t),
                    !0;
            },
            customDataMessage (e, t) {
                return l(e).data(`msg${  t.charAt(0).toUpperCase()  }${t.substring(1).toLowerCase()}`) || l(e).data("msg");
            },
            customMessage (e, t) {
                const n = this.settings.messages[e];
                return n && (n.constructor === String ? n : n[t]);
            },
            findDefined () {
                for (let e = 0; e < arguments.length; e++)
                    if (void 0 !== arguments[e])
                        return arguments[e];
            },
            defaultMessage (e, t) {
                return this.findDefined(this.customMessage(e.name, t), this.customDataMessage(e, t), !this.settings.ignoreTitle && e.title || void 0, l.validator.messages[t], `<strong>Warning: No message defined for ${  e.name  }</strong>`);
            },
            formatAndAdd (e, t) {
                let n = this.defaultMessage(e, t.method)
                    , i = /\$?\{(\d+)\}/g;
                typeof n === "function" ? n = n.call(this, t.parameters, e) : i.test(n) && (n = l.validator.format(n.replace(i, "{$1}"), t.parameters)),
                this.errorList.push({
                    message: n,
                    element: e,
                    method: t.method
                }),
                this.errorMap[e.name] = n,
                this.submitted[e.name] = n;
            },
            addWrapper (e) {
                return this.settings.wrapper && (e = e.add(e.parent(this.settings.wrapper))),
                e;
            },
            defaultShowErrors () {
                for (var e, t, n = 0; this.errorList[n]; n++)
                    t = this.errorList[n],
                    this.settings.highlight && this.settings.highlight.call(this, t.element, this.settings.errorClass, this.settings.validClass),
                    this.showLabel(t.element, t.message);
                if (this.errorList.length && (this.toShow = this.toShow.add(this.containers)),
                this.settings.success)
                    for (n = 0; this.successList[n]; n++)
                        this.showLabel(this.successList[n]);
                if (this.settings.unhighlight)
                    for (n = 0,
                    e = this.validElements(); e[n]; n++)
                        this.settings.unhighlight.call(this, e[n], this.settings.errorClass, this.settings.validClass);
                this.toHide = this.toHide.not(this.toShow),
                this.hideErrors(),
                this.addWrapper(this.toShow).show();
            },
            validElements () {
                return this.currentElements.not(this.invalidElements());
            },
            invalidElements () {
                return l(this.errorList).map(function () {
                    return this.element;
                });
            },
            showLabel (e, t) {
                let n, i, r, o = this.errorsFor(e), a = this.idOrName(e), s = l(e).attr("aria-describedby");
                o.length ? (o.removeClass(this.settings.validClass).addClass(this.settings.errorClass),
                o.html(t)) : (n = o = l(`<${  this.settings.errorElement  }>`).attr("id", `${a  }-error`).addClass(this.settings.errorClass).html(t || ""),
                this.settings.wrapper && (n = o.hide().show().wrap(`<${  this.settings.wrapper  }/>`).parent()),
                this.labelContainer.length ? this.labelContainer.append(n) : this.settings.errorPlacement ? this.settings.errorPlacement(n, l(e)) : n.insertAfter(e),
                o.is("label") ? o.attr("for", a) : o.parents(`label[for='${  a  }']`).length === 0 && (r = o.attr("id").replace(/(:|\.|\[|\]|\$)/g, "\\$1"),
                s ? s.match(new RegExp(`\\b${  r  }\\b`)) || (s += ` ${  r}`) : s = r,
                l(e).attr("aria-describedby", s),
                (i = this.groups[e.name]) && l.each(this.groups, function (e, t) {
                    t === i && l(`[name='${  e  }']`, this.currentForm).attr("aria-describedby", o.attr("id"));
                }))),
                !t && this.settings.success && (o.text(""),
                typeof this.settings.success === "string" ? o.addClass(this.settings.success) : this.settings.success(o, e)),
                this.toShow = this.toShow.add(o);
            },
            errorsFor (e) {
                let t = this.idOrName(e)
                    , n = l(e).attr("aria-describedby")
                    , i = `label[for='${  t  }'], label[for='${  t  }'] *`;
                return n && (i = `${i  }, #${  n.replace(/\s+/g, ", #")}`),
                this.errors().filter(i);
            },
            idOrName (e) {
                return this.groups[e.name] || !this.checkable(e) && e.id || e.name;
            },
            validationTargetFor (e) {
                return this.checkable(e) && (e = this.findByName(e.name)),
                l(e).not(this.settings.ignore)[0];
            },
            checkable (e) {
                return /radio|checkbox/i.test(e.type);
            },
            findByName (e) {
                return l(this.currentForm).find(`[name='${  e  }']`);
            },
            getLength (e, t) {
                switch (t.nodeName.toLowerCase()) {
                case "select":
                    return l("option:selected", t).length;
                case "input":
                    if (this.checkable(t))
                        return this.findByName(t.name).filter(":checked").length;
                }
                return e.length;
            },
            depend (e, t) {
                return !this.dependTypes[typeof e] || this.dependTypes[typeof e](e, t);
            },
            dependTypes: {
                boolean (e) {
                    return e;
                },
                string (e, t) {
                    return !!l(e, t.form).length;
                },
                function (e, t) {
                    return e(t);
                }
            },
            optional (e) {
                const t = this.elementValue(e);
                return !l.validator.methods.required.call(this, t, e) && "dependency-mismatch";
            },
            startRequest (e) {
                this.pending[e.name] || (this.pendingRequest++,
                this.pending[e.name] = !0);
            },
            stopRequest (e, t) {
                this.pendingRequest--,
                this.pendingRequest < 0 && (this.pendingRequest = 0),
                delete this.pending[e.name],
                t && this.pendingRequest === 0 && this.formSubmitted && this.form() ? (l(this.currentForm).submit(),
                this.formSubmitted = !1) : !t && this.pendingRequest === 0 && this.formSubmitted && (l(this.currentForm).triggerHandler("invalid-form", [this]),
                this.formSubmitted = !1);
            },
            previousValue (e) {
                return l.data(e, "previousValue") || l.data(e, "previousValue", {
                    old: null,
                    valid: !0,
                    message: this.defaultMessage(e, "remote")
                });
            },
            destroy () {
                this.resetForm(),
                l(this.currentForm).off(".validate").removeData("validator");
            }
        },
        classRuleSettings: {
            required: {
                required: !0
            },
            email: {
                email: !0
            },
            url: {
                url: !0
            },
            date: {
                date: !0
            },
            dateISO: {
                dateISO: !0
            },
            number: {
                number: !0
            },
            digits: {
                digits: !0
            },
            creditcard: {
                creditcard: !0
            }
        },
        addClassRules (e, t) {
            e.constructor === String ? this.classRuleSettings[e] = t : l.extend(this.classRuleSettings, e);
        },
        classRules (e) {
            const t = {}
                , n = l(e).attr("class");
            return n && l.each(n.split(" "), function () {
                this in l.validator.classRuleSettings && l.extend(t, l.validator.classRuleSettings[this]);
            }),
            t;
        },
        normalizeAttributeRule (e, t, n, i) {
            /min|max/.test(n) && (t === null || /number|range|text/.test(t)) && (i = Number(i),
            isNaN(i) && (i = void 0)),
            i || i === 0 ? e[n] = i : t === n && t !== "range" && (e[n] = !0);
        },
        attributeRules (e) {
            let t, n, i = {}, r = l(e), o = e.getAttribute("type");
            for (t in l.validator.methods)
                n = t === "required" ? ((n = e.getAttribute(t)) === "" && (n = !0),
                !!n) : r.attr(t),
                this.normalizeAttributeRule(i, o, t, n);
            return i.maxlength && /-1|2147483647|524288/.test(i.maxlength) && delete i.maxlength,
            i;
        },
        dataRules (e) {
            let t, n, i = {}, r = l(e), o = e.getAttribute("type");
            for (t in l.validator.methods)
                n = r.data(`rule${  t.charAt(0).toUpperCase()  }${t.substring(1).toLowerCase()}`),
                this.normalizeAttributeRule(i, o, t, n);
            return i;
        },
        staticRules (e) {
            let t = {}
                , n = l.data(e.form, "validator");
            return n.settings.rules && (t = l.validator.normalizeRule(n.settings.rules[e.name]) || {}),
            t;
        },
        normalizeRules (i, r) {
            return l.each(i, (e, t) => {
                if (!1 !== t) {
                    if (t.param || t.depends) {
                        let n = !0;
                        switch (typeof t.depends) {
                        case "string":
                            n = !!l(t.depends, r.form).length;
                            break;
                        case "function":
                            n = t.depends.call(r, r);
                        }
                        n ? i[e] = void 0 === t.param || t.param : delete i[e];
                    }
                } else
                    delete i[e];
            }),
            l.each(i, (e, t) => {
                i[e] = l.isFunction(t) ? t(r) : t;
            }),
            l.each(["minlength", "maxlength"], function () {
                i[this] && (i[this] = Number(i[this]));
            }),
            l.each(["rangelength", "range"], function () {
                let e;
                i[this] && (l.isArray(i[this]) ? i[this] = [Number(i[this][0]), Number(i[this][1])] : typeof i[this] === "string" && (e = i[this].replace(/[\[\]]/g, "").split(/[\s,]+/),
                i[this] = [Number(e[0]), Number(e[1])]));
            }),
            l.validator.autoCreateRanges && (i.min != null && i.max != null && (i.range = [i.min, i.max],
            delete i.min,
            delete i.max),
            i.minlength != null && i.maxlength != null && (i.rangelength = [i.minlength, i.maxlength],
            delete i.minlength,
            delete i.maxlength)),
            i;
        },
        normalizeRule (e) {
            let t;
            return typeof e === "string" && (t = {},
            l.each(e.split(/\s/), function () {
                t[this] = !0;
            }),
            e = t),
            e;
        },
        addMethod (e, t, n) {
            l.validator.methods[e] = t,
            l.validator.messages[e] = void 0 !== n ? n : l.validator.messages[e],
            t.length < 3 && l.validator.addClassRules(e, l.validator.normalizeRule(e));
        },
        methods: {
            required (e, t, n) {
                if (!this.depend(n, t))
                    return "dependency-mismatch";
                if (t.nodeName.toLowerCase() !== "select")
                    return this.checkable(t) ? this.getLength(e, t) > 0 : e.length > 0;
                const i = l(t).val();
                return i && i.length > 0;
            },
            email (e, t) {
                return this.optional(t) || /^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/.test(e);
            },
            url (e, t) {
                return this.optional(t) || /^(?:(?:(?:https?|ftp):)?\/\/)(?:\S+(?::\S*)?@)?(?:(?!(?:10|127)(?:\.\d{1,3}){3})(?!(?:169\.254|192\.168)(?:\.\d{1,3}){2})(?!172\.(?:1[6-9]|2\d|3[0-1])(?:\.\d{1,3}){2})(?:[1-9]\d?|1\d\d|2[01]\d|22[0-3])(?:\.(?:1?\d{1,2}|2[0-4]\d|25[0-5])){2}(?:\.(?:[1-9]\d?|1\d\d|2[0-4]\d|25[0-4]))|(?:(?:[a-z\u00a1-\uffff0-9]-*)*[a-z\u00a1-\uffff0-9]+)(?:\.(?:[a-z\u00a1-\uffff0-9]-*)*[a-z\u00a1-\uffff0-9]+)*(?:\.(?:[a-z\u00a1-\uffff]{2,})).?)(?::\d{2,5})?(?:[/?#]\S*)?$/i.test(e);
            },
            date (e, t) {
                return this.optional(t) || !/Invalid|NaN/.test(new Date(e).toString());
            },
            dateISO (e, t) {
                return this.optional(t) || /^\d{4}[\/\-](0?[1-9]|1[012])[\/\-](0?[1-9]|[12][0-9]|3[01])$/.test(e);
            },
            number (e, t) {
                return this.optional(t) || /^(?:-?\d+|-?\d{1,3}(?:,\d{3})+)?(?:\.\d+)?$/.test(e);
            },
            digits (e, t) {
                return this.optional(t) || /^\d+$/.test(e);
            },
            creditcard (e, t) {
                if (this.optional(t))
                    return "dependency-mismatch";
                if (/[^0-9 \-]+/.test(e))
                    return !1;
                let n, i, r = 0, o = 0, a = !1;
                if ((e = e.replace(/\D/g, "")).length < 13 || e.length > 19)
                    return !1;
                for (n = e.length - 1; n >= 0; n--)
                    i = e.charAt(n),
                    o = parseInt(i, 10),
                    a && (o *= 2) > 9 && (o -= 9),
                    r += o,
                    a = !a;
                return r % 10 == 0;
            },
            minlength (e, t, n) {
                const i = l.isArray(e) ? e.length : this.getLength(e, t);
                return this.optional(t) || n <= i;
            },
            maxlength (e, t, n) {
                const i = l.isArray(e) ? e.length : this.getLength(e, t);
                return this.optional(t) || i <= n;
            },
            rangelength (e, t, n) {
                const i = l.isArray(e) ? e.length : this.getLength(e, t);
                return this.optional(t) || i >= n[0] && i <= n[1];
            },
            min (e, t, n) {
                return this.optional(t) || n <= e;
            },
            max (e, t, n) {
                return this.optional(t) || e <= n;
            },
            range (e, t, n) {
                return this.optional(t) || e >= n[0] && e <= n[1];
            },
            equalTo (e, t, n) {
                const i = l(n);
                return this.settings.onfocusout && i.off(".validate-equalTo").on("blur.validate-equalTo", () => {
                    l(t).valid();
                }),
                e === i.val();
            },
            remote (o, a, e) {
                if (this.optional(a))
                    return "dependency-mismatch";
                let s, t, d = this.previousValue(a);
                return this.settings.messages[a.name] || (this.settings.messages[a.name] = {}),
                d.originalMessage = this.settings.messages[a.name].remote,
                this.settings.messages[a.name].remote = d.message,
                e = typeof e === "string" ? {
                    url: e
                } : e,
                d.old === o ? d.valid : (d.old = o,
                (s = this).startRequest(a),
                (t = {})[a.name] = o,
                l.ajax(l.extend(!0, {
                    mode: "abort",
                    port: `validate${  a.name}`,
                    dataType: "json",
                    data: t,
                    context: s.currentForm,
                    success (e) {
                        let t, n, i, r = !0 === e || e === "true";
                        s.settings.messages[a.name].remote = d.originalMessage,
                        r ? (i = s.formSubmitted,
                        s.prepareElement(a),
                        s.formSubmitted = i,
                        s.successList.push(a),
                        delete s.invalid[a.name],
                        s.showErrors()) : (t = {},
                        n = e || s.defaultMessage(a, "remote"),
                        t[a.name] = d.message = l.isFunction(n) ? n(o) : n,
                        s.invalid[a.name] = !0,
                        s.showErrors(t)),
                        d.valid = r,
                        s.stopRequest(a, r);
                    }
                }, e)),
                "pending");
            }
        }
    });
    let i, r = {};
    l.ajaxPrefilter ? l.ajaxPrefilter((e, t, n) => {
        const i = e.port;
        e.mode === "abort" && (r[i] && r[i].abort(),
        r[i] = n);
    }) : (i = l.ajax,
    l.ajax = function (e) {
        const t = ("mode" in e ? e : l.ajaxSettings).mode
            , n = ("port" in e ? e : l.ajaxSettings).port;
        return t === "abort" ? (r[n] && r[n].abort(),
        r[n] = i.apply(this, arguments),
        r[n]) : i.apply(this, arguments);
    }
    );
}),
function (m) {
    m.isSupportWebp = !![].map && document.createElement("canvas").toDataURL("image/webp").indexOf("data:image/webp") == 0,
    m.isMobile = function () {
        const e = navigator.userAgent
            , t = e.indexOf("Android") > -1 || e.indexOf("Adr") > -1
            , n = !!e.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/);
        return t || n;
    }
    ,
    m.getObjKeys = function (e) {
        if (e !== Object(e))
            throw new TypeError("Invalid object");
        const t = [];
        for (const n in e)
            Object.prototype.hasOwnProperty.call(e, n) && (t[t.length] = n);
        return t;
    }
    ,
    m.globalFinance = function (e, t, n) {
        return window.template.defaults.imports.finance_money_with_shop_symbol(e);
    }
    ,
    m.getCookie = function (e) {
        for (let t = document.cookie.split(";"), n = 0; n < t.length; n++) {
            const i = t[n].split("=")
                , r = decodeURIComponent(i[0].trim())
                , o = i.length > 1 ? i[1] : "";
            if (r == e)
                return decodeURIComponent(o);
        }
        return "";
    }
    ,
    m.setCookie = function (e, t, n) {
        let i = `${encodeURIComponent(e)  }=${  encodeURIComponent(t)}`;
        n instanceof Date && (n = {
            expires: n
        }),
        (n = n || {}).expires && (i += `; expires=${  n.expires.toGMTString()}`),
        n.path && (i += `; path=${  n.path.toString()}`),
        n.domain && (i += `; domain=${  n.domain.toString()}`),
        n.secure && (i += "; secure"),
        document.cookie = i;
    }
    ,
    m.delCookie = function (e, t) {
        (t = t || {}).expires = new Date,
        m.setCookie(e, "", t);
    }
    ,
    m.ajaxSettings.beforeSend = function (e) {
        m.getCookie("CSRF-TOKEN") && e.setRequestHeader("X-CSRF-Token", m.getCookie("CSRF-TOKEN"));
    }
    ,
    m.ajaxSetup({
        global: !0,
        error (e) {
            e.status == 302 && (window.safeHref = e.getResponseHeader("X-Redirect") || e.getResponseHeader("Location") || `/account/login?_returnUrl=${  encodeURI(window.location.pathname)}`);
        }
    }),
    m.throttle = function (n, i, r) {
        if (window.requestAnimationFrame)
            return function () {
                requestAnimationFrame(n);
            }
            ;
        let o, a = new Date;
        return function () {
            const e = arguments
                , t = new Date;
            clearTimeout(o),
            r && r <= t - a ? (n.apply(this, e),
            a = t) : o = setTimeout(n, i);
        };
    }
    ,
    m.debounce = function (n, i) {
        let r;
        return function () {
            const e = this
                , t = arguments;
            clearTimeout(r),
            r = setTimeout(() => {
                n.apply(e, t);
            }, i);
        };
    }
    ,
    m.params = function (e) {
        e = e || window.location.href;
        const i = {};
        return e.replace(/[?&]+([^=&]+)=([^&]*)/gi, (e, t, n) => {
            try {
                i[t] = decodeURIComponent(n);
            } catch (e) {
                i[t] = n;
            }
        }),
        i;
    }
    ,
    m.toQuery = function (e) {
        const t = [];
        for (const n in e)
            t.push(`${encodeURIComponent(n)  }=${  encodeURIComponent(e[n])}`);
        return t.join("&");
    }
    ,
    m.replaceQuery = function (e) {
        const t = m.params();
        return m.extend(t, e),
        `${location.origin + location.pathname  }?${  m.toQuery(t)}`;
    }
    ,
    m.getYoutubeId = function (e) {
        const t = e.match(/^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#\\&\\?]*).*/);
        return !(!t || t[7].length != 11) && t[7];
    }
    ,
    m.isToPageEnd = function (e) {
        const t = m(`[data-section-id=${  e  }]`)
            , n = m(document).scrollTop()
            , i = m(window).height()
            , r = m(document).height();
        return r <= n + i + (r - (t.height() + t.offset().top)) + 100;
    }
    ,
    m.copy2Clipboard = function (e) {
        let t = document.getElementById("common_copy_input");
        t || (m("<input>", {
            id: "common_copy_input",
            type: "text",
            style: "position: absolute; left: -99999px"
        }).appendTo(document.body),
        t = document.getElementById("common_copy_input"));
        let n, i, r, o, a = m("#common_copy_input");
        a.val(e),
        navigator.userAgent.match(/ipad|ipod|iphone/i) ? (a.attr("disabled", !0),
        n = t.contentEditable,
        i = t.readOnly,
        t.contentEditable = !0,
        t.readOnly = !1,
        (r = document.createRange()).selectNodeContents(t),
        (o = window.getSelection()).removeAllRanges(),
        o.addRange(r),
        t.setSelectionRange(0, 999999),
        t.contentEditable = n,
        t.readOnly = i) : a.select(),
        document.execCommand("copy"),
        a.blur();
    }
    ,
    m(() => {
        const e = parseInt(window.SHOP_PARAMS.shop_env);
        window.safeHref || e != 0 || (m.sliceQuery = function (e, t) {
            return (t += t.indexOf("?") === -1 ? "?" : "&") + m.toQuery(e);
        }
        ,
        Object.defineProperty(window, "safeHref", {
            get () {
                return location.href;
            },
            set (e) {
                location.href = e;
            },
            configurable: !0
        }),
        location.safeReplace = function (e) {
            location.replace(e);
        }
        ,
        m(document).click((e) => {
            const t = m(e.target).data("product-id");
            t && (e.preventDefault(),
            m(document).trigger("dj.common.product.select", {
                id: t,
                url: m(e.target).data("product-url"),
                variantsId: m(e.target).data("product-variants-id"),
                variants: m(e.target).data("product-variants")
            }));
        }));
    }),
    document.body.addEventListener("touchstart", () => { }),
    m.fn.slider = function (h) {
        return m.each(this, (e, t) => {
            const s = m(t);
            h = m.extend({
                startIdx: Math.max(s.children().filter((e, t) => t.style.display == "block").index(), 0),
                interval: 5e3,
                duration: 200,
                autoPlay: !0,
                className: "",
                next: "&gt;",
                prev: "&lt;",
                buttons: !0,
                bullets: !0,
                rtl: document.documentElement.getAttribute("dir") == "rtl",
                transition: "righttoleft"
            }, h);
            const d = s.children();
            if (d.length < 2)
                return s;

            function l(e) {
                const t = s.data("sliders_cache") || {}
                    , n = e > 0 ? e - 1 : d.length - 1
                    , i = e < d.length - 1 ? e + 1 : 0;
                return '<div class="sep-loaded-slider__item" data-slider-idx="'.concat(n, '">').concat(t[n] || (d.eq(n)[0] ? d.eq(n)[0].outerHTML : ""), '</div><div class="sep-loaded-slider__item">').concat(t[e] || (d.eq(e)[0] ? d.eq(e)[0].outerHTML : ""), '</div><div class="sep-loaded-slider__item" data-slider-idx="').concat(i, '">').concat(t[i] || (d.eq(i)[0] ? d.eq(i)[0].outerHTML : ""), "</div>");
            }
            const c = m('<div class="sep-loaded-slider"><div class="sep-loaded-slider__wrapper">'.concat(l(h.startIdx), '</div><div class="sep-loaded-slider__bullets">  ').concat(Array.apply(null, Array(d.length)).map((e, t) => `<a href="javascript:;" class="sep-loaded-slider__bullet ${  t == h.startIdx ? " sep-loaded-slider__bullet_active" : ""  } "></a>`).join(""), '</div><div class="sep-loaded-slider__buttons"><a href="javascript:;" class="sep-loaded-slider__button sep-loaded-slider__button-prev ').concat(h.startIdx == 0 ? "sep-loaded-slider__button-prev_disabled" : "", '"  >').concat(h.prev, '</a><a href="javascript:;" class="sep-loaded-slider__button sep-loaded-slider__button-next ">').concat(h.next, "</a></div></div>"));
            s.addClass("sep-slider_loaded").nextAll(".sep-loaded-slider").remove().end().after(c).attr("data-slider-curidx", h.startIdx),
            c.on("click", ".sep-loaded-slider__bullet", (e) => {
                s.trigger("slider.switch", {
                    idx: m(e.target).index()
                });
            }).addClass(`${h.className  } ${  h.buttons ? "" : "sep-loaded-slider_no-buttons"  } ${  h.bullets ? "" : "sep-loaded-slider_no-bullets"  } sep-loaded-slider_${  h.transition  }${s[0].className.replace(/sep-slider\w*/g, "")}`).on("click", ".sep-loaded-slider__button-prev:not(.sep-loaded-slider__button-prev_disabled)", () => {
                s.trigger("slider.prev");
            }).on("click", ".sep-loaded-slider__button-next:not(.sep-loaded-slider__button-next_disabled)", () => {
                s.trigger("slider.next");
            }),
            s.on("slider.prev", () => {
                const e = ~~s.attr("data-slider-curidx");
                s.trigger("slider.switch", {
                    idx: e == 0 ? d.length - 1 : e - 1
                });
            }).on("slider.next", () => {
                const e = ~~s.attr("data-slider-curidx");
                s.trigger("slider.switch", {
                    idx: e == d.length - 1 ? 0 : 1 + e
                });
            });

            function u() {
                p.find(".swiper-slide").show(),
                window.lazySizes && lazySizes.loader.unveil(p[0]),
                setTimeout(() => {
                    const e = s.data("sliders_cache") || {}
                        , t = p.children();
                    e[t.eq(0).attr("data-slider-idx")] = t.eq(0).html(),
                    e[s.attr("data-slider-curidx")] = t.eq(1).html(),
                    e[t.eq(2).attr("data-slider-idx")] = t.eq(2).html(),
                    s.data("sliders_cache", e);
                }, 100);
            }
            var p = c.find(".sep-loaded-slider__wrapper");
            u();

            function f() {
                s.data("slider_timeout") && clearTimeout(s.data("slider_timeout")),
                h.autoPlay && s.data("slider_timeout", setTimeout(() => {
                    const e = ~~s.attr("data-slider-curidx");
                    s.trigger("slider.switch", {
                        idx: e < d.length - 1 ? 1 + e : 0,
                        auto: !0
                    });
                }, h.interval));
            }
            s.on("slider.switch", (e, t) => {
                const n = ~~s.attr("data-slider-curidx");
                if (p.is(":animated"))
                    return f();
                const i = ~~parseFloat(((p.css("transform") || "").split(/,/g)[4] || "0").trim(), 10).toFixed(0);
                if (t.dx = t.dx || 0,
                n == t.idx && h.transition != "fadeinout")
                    return t.dx && p.animate({
                        x: t.dx
                    }, {
                        duration: h.duration * (Math.abs(t.dx) / c.width()),
                        step (e) {
                            p.css("transform", "translate(".concat(i + e, "px)"));
                        },
                        done () {
                            p.html(l(t.idx)).css({
                                transform: h.rtl ? "translate(33.3333%)" : "translate(-33.3333%)",
                                x: ""
                            }),
                            u();
                        }
                    }),
                    f();
                if (n == t.idx && h.transition == "fadeinout")
                    return t.dx && p.html(l(t.idx)),
                    u(),
                    f();
                const r = s.data("sliders_cache") || {};
                t.dx || p.children().eq(n < t.idx ? 2 : 0).html(r[t.idx] || (d.eq(t.idx)[0] ? d.eq(t.idx)[0].outerHTML : "")).attr("data-slider-idx", t.idx).addClass("sep-loaded-slider_item_transiting"),
                p.children().eq(t.dx ? t.dx > 0 ? 0 : 2 : n < t.idx ? 0 : 2).attr("data-slider-idx", ""),
                t.auto && p.children().eq(2).html(d.eq(t.idx)[0] ? d.eq(t.idx)[0].outerHTML : "").attr("data-slider-idx", t.idx).addClass("sep-loaded-slider_item_transiting"),
                t.auto && p.children().eq(0).attr("data-slider-idx", "");

                function o() {
                    c.find(".sep-loaded-slider__bullet_active").removeClass("sep-loaded-slider__bullet_active"),
                    c.find(".sep-loaded-slider__bullet").eq(t.idx).addClass("sep-loaded-slider__bullet_active"),
                    s.attr("data-slider-curidx", t.idx),
                    c.find(".sep-loaded-slider__button-prev")[t.idx == 0 ? "addClass" : "removeClass"]("sep-loaded-slider__button-prev_disabled"),
                    c.find(".sep-loaded-slider__button-next")[t.idx == d.length - 1 ? "addClass" : "removeClass"]("sep-loaded-slider__button-next_disabled"),
                    s.trigger("slider.change", {
                        length: d.length,
                        idx: t.idx
                    }),
                    f();
                }
                let a;
                h.transition != "fadeinout" && p.animate({
                    x: c.width() - Math.abs(t.dx)
                }, {
                    duration: h.duration * ((c.width() - Math.abs(t.dx)) / c.width()),
                    step (e) {
                        e = h.rtl ? 0 - e : e,
                        p.css("transform", "translate(".concat(parseInt(p.children().eq(0).attr("data-slider-idx")) === t.idx ? i + e : i - e, "px)"));
                    },
                    done () {
                        p.html(l(t.idx)).css({
                            transform: h.rtl ? "translate(33.3333%)" : "translate(-33.3333%)",
                            x: ""
                        }),
                        o(),
                        u();
                    }
                }),
                h.transition == "fadeinout" && (a = c.find(`[data-slider-idx=${  t.idx  }]`),
                p.children().eq(1).animate({
                    opacity: 0
                }, {
                    queue: !1,
                    duration: h.duration
                }),
                a.addClass("sep-loaded-slider_fadeinout-transiting").animate({
                    opacity: 1
                }, {
                    queue: !1,
                    duration: h.duration,
                    complete () {
                        p.html(l(t.idx)),
                        u(),
                        o();
                    }
                }));
            }).trigger("slider.switch", {
                idx: ~~s.attr("data-slider-curidx")
            }),
            c.on("mousedown.slider touchstart.slider", (e) => {
                c.data("slider.userselect", c.css("user-select")).css("user-select", "none");
                const t = ((e.originalEvent.changedTouches || [])[0] || e.originalEvent).clientX;
                c.data("slider.startx", t),
                c.data("slider.starttime", e.timeStamp);
                const n = ~~parseFloat(((p.css("transform") || "").split(/,/g)[4] || "0").trim(), 10).toFixed(0);
                c.data("slider.startTranslateX", n);
            }),
            c.on("mousemove.slider touchmove.slider", (e) => {
                let t, n, i = c.data("slider.startx"), r = ((e.originalEvent.changedTouches || [])[0] || e.originalEvent).clientX;
                i && (t = i - r,
                n = c.data("slider.startTranslateX"),
                h.transition == "fadeinout" || p.css("transform", "translate(".concat(n - t, "px)")),
                p.children().eq(h.rtl ? t < 0 ? 2 : 0 : t < 0 ? 0 : 2).addClass("sep-loaded-slider_item_transiting"));
            }),
            c.on("mouseup.slider touchend.slider mouseout.slider", (e) => {
                c.css("user-select", c.data("slider.userselect"));
                let t, n, i, r = c.data("slider.startx"), o = ((e.originalEvent.changedTouches || [])[0] || e.originalEvent).clientX;
                r && (t = r - o,
                c.data("slider.startx", !1),
                n = ~~s.attr("data-slider-curidx"),
                i = e.timeStamp - c.data("slider.starttime"),
                Math.abs(t) > 0 && s.trigger("slider.switch", {
                    idx: i < 200 || Math.abs(t) > c.width() / 2 ? ~~p.children().eq(t < 0 ? 0 : 2).attr("data-slider-idx") : n,
                    dx: t
                }));
            }),
            m(window).on("resize", () => {
                s.data("sliders_cache", {}),
                u();
            });
        }),
        this;
    }
    ,
    m.fn.thumbs = function () {
        return this.each((e, t) => {
            const i = m(t)
                , n = i.find(".swiper-pagination-bullet-active").index()
                , r = document.documentElement.getAttribute("dir") == "rtl";
            i.data("thumbs.index", n);
            const o = i.find(".pagination-item")
                , a = r ? i.find(".swiper-button-next") : i.find(".swiper-button-prev")
                , s = r ? i.find(".swiper-button-prev") : i.find(".swiper-button-next");
            i.on("thumbs.switch", m.debounce((e, t) => {
                i.find(".swiper-pagination-bullet-active").removeClass("swiper-pagination-bullet-active");
                const n = o.eq(t.idx);
                n.addClass("swiper-pagination-bullet-active"),
                a[t.idx == 0 ? "addClass" : "removeClass"]("swiper-button-disabled").attr("data-idx", t.idx == 0 ? o.length - 1 : ~~t.idx - 1),
                s[t.idx == o.length - 1 ? "addClass" : "removeClass"]("swiper-button-disabled").attr("data-idx", t.idx < o.length - 1 ? 1 + ~~t.idx : 0),
                i.data("thumbs.index", t.idx),
                m(".product-image__thumbs").removeClass("d-none"),
                n[0].scrollIntoViewIfNeeded(!1),
                i.trigger("thumbs.change", {
                    length: o.length,
                    idx: t.idx
                });
            }, 300)).trigger("thumbs.switch", {
                idx: n
            }),
            i.on("click", "[data-idx]", function () {
                i.trigger("thumbs.switch", {
                    idx: ~~this.getAttribute("data-idx")
                });
            });
        }),
        this;
    }
    ,
    m.fn.pagination = function (n) {
        n = m.extend({
            labelPrev: "<PREV",
            labelNext: "NEXT>",
            labelPageSize: "{} items per page",
            pageSize: 10,
            delimiterPageSize: 7,
            onChange () { }
        }, n),
        template.defaults.imports.clamp = function (e, t, n) {
            return t < e ? e < n ? e : n : t;
        }
        ;
        const i = this;
        return i.on("pagination-change", n.onChange),
        this.html(template("tpl-pagination", n)).off("click").on("click", ".sep-pagination__link", (e) => {
            const t = parseInt(e.target.getAttribute("data-page"), 10);
            n.page = t,
            i.html(template("tpl-pagination", n)).trigger("pagination-change", {
                page: t
            });
        }),
        this;
    }
    ,
    m.loading = {
        state: 0,
        $wrapper: m('<div class="sep-loading"><div class="sep-loading__content"></div></div>'),
        show (e) {
            return this.state === 0 && (e && typeof e === "object" ? m(e.selector).prepend(this.$wrapper) : m(document.body).prepend(this.$wrapper),
            this.state = 1),
            this;
        },
        hide () {
            return this.state === 1 && (this.$wrapper.remove(),
            this.state = 0),
            this;
        },
        getState () {
            return this.state;
        }
    },
    m.toast = {
        defaultOptions: {
            titleShow: !1,
            content: "this is content",
            type: "normal",
            animate: 300,
            timeOut: 2e3
        },
        state: 0,
        $wrapper: m('<div class="sep-toast"></div>'),
        show (e) {
            e = m.extend({}, this.defaultOptions, e),
            this.options = e,
            this.state == 1 && this.hide(),
            this.$wrapper.addClass(e.type).addClass("isShowing"),
            this.setTimeout(e),
            this.$wrapper.html(e.content),
            m(document.body).prepend(this.$wrapper),
            this.$wrapper.css({
                marginTop: `-${  this.$wrapper.outerHeight() / 2  }px`,
                marginLeft: `-${  this.$wrapper.outerWidth() / 2  }px`
            }),
            this.state = 1;
        },
        setTimeout () {
            const e = this;
            e.showT = setTimeout(() => {
                e.$wrapper.addClass("show");
            }, 0),
            e.moveT = setTimeout(() => {
                e.$wrapper.removeClass("isShowing");
            }, e.options.animate),
            e.hideT = setTimeout(() => {
                e.$wrapper.addClass("isLeave"),
                setTimeout(() => {
                    e.hide(e.options);
                }, e.options.animate);
            }, e.options.timeOut);
        },
        clear () {
            clearInterval(this.showT),
            clearInterval(this.moveT),
            clearInterval(this.hideT);
        },
        hide () {
            this.$wrapper.remove(),
            this.$wrapper = m('<div class="sep-toast"></div>'),
            this.clear(),
            this.state = 0,
            this.options.cancelCallback && this.options.cancelCallback();
        }
    },
    m(document).on("hidden.bs.modal", ".modal", () => {
        m(".modal:visible").length && m(document.body).addClass("modal-open");
    });
}(window.jQuery, window.SHOP_PARAMS),
window.$.validator.addMethod("specialChar", (e, t, n) => !/[~!@#$%^&*()_+<>?:"{}/;[\]\s]/.test(e), window.SHOP_PARAMS.form_lang.invalid_characters),
window.$.validator.addMethod("djEmail", (e, t, n) => {
    if (!e)
        return !0;
    return /^[a-zA-Z0-9!#$%&'*+\\/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+\\/=?^_`{|}~-]+)*@(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?\.)+[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?$/g.test(e);
}, window.SHOP_PARAMS.form_lang.invalid_characters),
window.$.validator.addMethod("specialCharNoSpace", (e, t, n) => !/[~!@#$%^&*()_+<>?:"{}/;[\]]|^0$/.test(e), window.SHOP_PARAMS.form_lang.invalid_characters),
window.template.defaults.imports.finance_money_with_symbol = function (e) {
    return $.globalFinance(e);
}
,
Number.prototype.format = function (e) {
    const t = {
            amount: {
                n: 2,
                x: 3,
                s: ",",
                c: "."
            },
            amount_no_decimals: {
                n: 0,
                x: 3,
                s: ",",
                c: ""
            },
            amount_with_comma_separator: {
                n: 2,
                x: 3,
                s: ".",
                c: ","
            },
            amount_no_decimals_with_comma_separator: {
                n: 0,
                x: 3,
                s: ".",
                c: ""
            },
            amount_with_apostrophe_separator: {
                n: 2,
                x: 3,
                s: "'",
                c: "."
            }
        }[e] || "amount"
        , n = `\\d(?=(\\d{${  t.x || 3  }})+${  t.n > 0 ? "\\D" : "$"  })`
        , i = t.n === 0 ? this.toFixed(0) : parseFloat(this).toFixed(t.n + 1).slice(0, -1);
    return (t.c ? i.replace(".", t.c) : i).replace(new RegExp(n, "g"), `$&${  t.s || ","}`);
}
,
window.template.defaults.imports.finance_money_with_shop_symbol = function (e, t) {
    const n = t ? "" : window.SHOP_PARAMS.finance_symbol
        , i = window.PARAMETER ? window.PARAMETER.currency_symbol_pos : "left"
        , r = window.PARAMETER ? window.PARAMETER.money_format : "amount";
    return i == "right" ? Number(+Number(e)).format(r) + n : n + Number(+Number(e)).format(r);
}
,
window.template.defaults.imports.reset_image = function (e, t) {
    let n, i = "";
    return e && (i = (n = e.lastIndexOf(".")) === -1 ? e : `${e.substr(0, n)  }_${  t || "330x"  }${/Safari/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) ? "_nw" : ""  }${e.substr(n)}`),
    i;
}
,
window.template.defaults.imports.image_padding_bottom = function (e, t, n) {
    if (n = n || "limit",
    e && t) {
        const i = t / e;
        if (n == "limit") {
            if (i < .62)
                return "62%";
            if (i > 1.6)
                return "160%";
        }
        return `${parseInt(100 * i)  }%`;
    }
    return "100%";
}
,
window.template.defaults.imports.srcset = function (n, i) {
    if (i) {
        let r = "";
        return $.each([2, 3], (e, t) => {
            r && (r += ","),
            r += `${window.template.defaults.imports.img_url(n, i, t)  } ${  t  }x`;
        }),
        r;
    }
    return n;
}
,
window.template.defaults.imports.img_url = function (e, t, n) {
    n = n || 1;
    let i = e.lastIndexOf(".")
        , r = `${e.substring(0, i)  }_${  parseInt(t) * n  }x`;
    return $.isSupportWebp || (r += "_nw"),
    r + e.substr(i);
}
,
window.template.defaults.imports.toTimestamp = function (e) {
    return new Date(e).getTime();
}
,
window.template.defaults.imports.dateFormat = function (e, t) {
    e = e.toString().length === 13 ? +e : 1e3 * e;
    const n = new Date(e)
        , i = {
            "M+": n.getMonth() + 1,
            "d+": n.getDate(),
            "h+": n.getHours(),
            "m+": n.getMinutes(),
            "s+": n.getSeconds(),
            "q+": Math.floor((n.getMonth() + 3) / 3),
            S: n.getMilliseconds()
        };
    for (const r in /(y+)/.test(t) && (t = t.replace(RegExp.$1, (`${n.getFullYear()  }`).substr(4 - RegExp.$1.length))),
    i)
        new RegExp(`(${  r  })`).test(t) && (t = t.replace(RegExp.$1, RegExp.$1.length == 1 ? i[r] : (`00${  i[r]}`).substr((`${  i[r]}`).length)));
    return t;
}
,
window.template.defaults.imports.getNumber = function (e) {
    return (e += "").match(/\d+(\.\d+)?/g) ? Number(e.match(/\d+(\.\d+)?/g)[0]) : e;
}
,
window.template.defaults.imports.getI18n = function (e, t) {
    const n = Object.keys(t);
    for (const i in n)
        e = e.replace(n[i], t[n[i]]);
    return e;
}
,
window.template.defaults.imports.within = function (e, t) {
    return (t && t.url ? t.url : "") + e;
}
,
window.template.defaults.imports.contentClass = function (e) {
    return e ? "has-content" : "";
}
,
window.template.defaults.imports.parse = function (e) {
    return JSON.parse(e || "{}");
}
,
function (e) {
    const t = function (i, f) {
        

        let h, m;
        if (function () {
            let e, t = {
                lazyClass: "lazyload",
                loadedClass: "lazyloaded",
                loadingClass: "lazyloading",
                preloadClass: "lazypreload",
                errorClass: "lazyerror",
                autosizesClass: "lazyautosizes",
                srcAttr: "data-src",
                srcsetAttr: "data-srcset",
                sizesAttr: "data-sizes",
                minSize: 40,
                customMedia: {},
                init: !0,
                expFactor: 1.5,
                hFac: .8,
                loadMode: 2,
                loadHidden: !0,
                ricTimeout: 0,
                throttleDelay: 125
            };
            for (e in m = i.lazySizesConfig || i.lazysizesConfig || {},
            t)
                e in m || (m[e] = t[e]);
        }(),
        !f || !f.getElementsByClassName)
            return {
                init () { },
                cfg: m,
                noSupport: !0
            };

        function o(e, t) {
            return be[t] || (be[t] = new RegExp(`(\\s|^)${  t  }(\\s|$)`)),
            be[t].test(e[fe]("class") || "") && be[t];
        }

        function u(e, t) {
            o(e, t) || e.setAttribute("class", `${(e[fe]("class") || "").trim()  } ${  t}`);
        }

        function p(e, t) {
            let n;
            (n = o(e, t)) && e.setAttribute("class", (e[fe]("class") || "").replace(n, " "));
        }

        function g(e, t, n, i, r) {
            const o = f.createEvent("Event");
            return (n = n || {}).instance = h,
            o.initEvent(t, !i, !r),
            o.detail = n,
            e.dispatchEvent(o),
            o;
        }

        function _(e, t) {
            let n;
            !ue && (n = i.picturefill || m.pf) ? (t && t.src && !e[fe]("srcset") && e.setAttribute("srcset", t.src),
            n({
                reevaluate: !0,
                elements: [e]
            })) : t && t.src && (e.src = t.src);
        }

        function a(e, t) {
            return (getComputedStyle(e, null) || {})[t];
        }

        function s(e, t, n) {
            for (n = n || e.offsetWidth; n < m.minSize && t && !e._lazysizesWidth;)
                n = t.offsetWidth,
                t = t.parentNode;
            return n;
        }

        function e(n, e) {
            return e ? function () {
                Ee(n);
            }
                : function () {
                    const e = this
                        , t = arguments;
                    Ee(() => {
                        n.apply(e, t);
                    });
                };
        }

        function t(e) {
            function t() {
                n = null,
                e();
            }
            let n, i, r = function () {
                const e = ce.now() - i;
                e < 99 ? me(r, 99 - e) : (_e || t)(t);
            };
            return function () {
                i = ce.now(),
                n = n || me(r, 99);
            };
        }
        var n, d, r, l, y, v, b, w, c, x, E, k, O, $, C, S, T, R, D, A, L, N, M, j, P, z, I, H, q, F, B, W, U, J, V, X, Z, Y, G, K, Q, ee, te, ne, ie, re, oe, ae, se, de, le = f.documentElement, ce = i.Date, ue = i.HTMLPictureElement, pe = "addEventListener", fe = "getAttribute", he = i[pe], me = i.setTimeout, ge = i.requestAnimationFrame || me, _e = i.requestIdleCallback, ye = /^picture$/i, ve = ["load", "error", "lazyincluded", "_lazyloaded"], be = {}, we = Array.prototype.forEach, xe = function (t, n, e) {
                const i = e ? pe : "removeEventListener";
                e && xe(t, n),
                ve.forEach((e) => {
                    t[i](e, n);
                });
            }, Ee = (oe = [],
            ae = re = [],
            (de = function (e, t) {
                ne && !t ? e.apply(this, arguments) : (ae.push(e),
                ie || (ie = !0,
                (f.hidden ? me : ge)(se)));
            }
            )._lsFlush = se = function () {
                const e = ae;
                for (ae = re.length ? oe : re,
                ie = !(ne = !0); e.length;)
                    e.shift()();
                ne = !1;
            }
            ,
            de), ke = (j = /^img$/i,
            P = /^iframe$/i,
            z = "onscroll" in i && !/(gle|ing)bot/.test(navigator.userAgent),
            q = -1,
            F = function (e) {
                H--,
                e && !(H < 0) && e.target || (H = 0);
            }
            ,
            B = function (e) {
                return S == null && (S = a(f.body, "visibility") == "hidden"),
                S || a(e.parentNode, "visibility") != "hidden" && a(e, "visibility") != "hidden";
            }
            ,
            W = function (e, t) {
                let n, i = e, r = B(e);
                for (k -= t,
                C += t,
                O -= t,
                $ += t; r && (i = i.offsetParent) && i != f.body && i != le;)
                    (r = (a(i, "opacity") || 1) > 0) && a(i, "overflow") != "visible" && (n = i.getBoundingClientRect(),
                    r = $ > n.left && O < n.right && C > n.top - 1 && k < n.bottom + 1);
                return r;
            }
            ,
            T = U = function () {
                let e, t, n, i, r, o, a, s, d, l, c, u, p = h.elements;
                if ((w = m.loadMode) && H < 8 && (e = p.length)) {
                    for (t = 0,
                    q++; t < e; t++)
                        if (p[t] && !p[t]._lazyRace)
                            if (!z || h.prematureUnveil && h.prematureUnveil(p[t]))
                                K(p[t]);
                            else if ((s = p[t][fe]("data-expand")) && (o = +s) || (o = I),
                            l || (l = !m.expand || m.expand < 1 ? le.clientHeight > 500 && le.clientWidth > 500 ? 500 : 370 : m.expand,
                            c = (h._defEx = l) * m.expFactor,
                            u = m.hFac,
                            S = null,
                            I < c && H < 1 && q > 2 && w > 2 && !f.hidden ? (I = c,
                            q = 0) : I = w > 1 && q > 1 && H < 6 ? l : 0),
                            d !== o && (x = innerWidth + o * u,
                            E = innerHeight + o,
                            a = -1 * o,
                            d = o),
                            n = p[t].getBoundingClientRect(),
                            (C = n.bottom) >= a && (k = n.top) <= E && ($ = n.right) >= a * u && (O = n.left) <= x && (C || $ || O || k) && (m.loadHidden || B(p[t])) && (v && H < 3 && !s && (w < 3 || q < 4) || W(p[t], o))) {
                                if (K(p[t]),
                                r = !0,
                                H > 9)
                                    break;
                            } else
                                !r && v && !i && H < 4 && q < 4 && w > 2 && (y[0] || m.preloadAfterLoad) && (y[0] || !s && (C || $ || O || k || p[t][fe](m.sizesAttr) != "auto")) && (i = y[0] || p[t]);
                    i && !r && K(i);
                }
            }
            ,
            D = H = I = 0,
            A = m.throttleDelay,
            L = m.ricTimeout,
            N = function () {
                R = !1,
                D = ce.now(),
                T();
            }
            ,
            M = _e && L > 49 ? function () {
                _e(N, {
                    timeout: L
                }),
                L !== m.ricTimeout && (L = m.ricTimeout);
            }
                : e(() => {
                    me(N);
                }, !0),
            X = e(V = function (e) {
                const t = e.target;
                t._lazyCache ? delete t._lazyCache : (F(e),
                u(t, m.loadedClass),
                p(t, m.loadingClass),
                xe(t, Z),
                g(t, "lazyloaded"));
            }
            ),
            Z = function (e) {
                X({
                    target: e.target
                });
            }
            ,
            Y = function (e) {
                let t, n = e[fe](m.srcsetAttr);
                (t = m.customMedia[e[fe]("data-media") || e[fe]("media")]) && e.setAttribute("media", t),
                n && e.setAttribute("srcset", n);
            }
            ,
            G = e((t, e, n, i, r) => {
                let o, a, s, d, l, c;
                (l = g(t, "lazybeforeunveil", e)).defaultPrevented || (i && (n ? u(t, m.autosizesClass) : t.setAttribute("sizes", i)),
                a = t[fe](m.srcsetAttr),
                o = t[fe](m.srcAttr),
                r && (d = (s = t.parentNode) && ye.test(s.nodeName || "")),
                c = e.firesLoad || "src" in t && (a || o || d),
                l = {
                    target: t
                },
                u(t, m.loadingClass),
                c && (clearTimeout(b),
                b = me(F, 2500),
                xe(t, Z, !0)),
                d && we.call(s.getElementsByTagName("source"), Y),
                a ? t.setAttribute("srcset", a) : o && !d && (P.test(t.nodeName) ? function (t, n) {
                    try {
                        t.contentWindow.location.replace(n);
                    } catch (e) {
                        t.src = n;
                    }
                }(t, o) : t.src = o),
                r && (a || d) && _(t, {
                    src: o
                })),
                t._lazyRace && delete t._lazyRace,
                p(t, m.lazyClass),
                Ee(() => {
                    const e = t.complete && t.naturalWidth > 1;
                    c && !e || (e && u(t, "ls-is-cached"),
                    V(l),
                    t._lazyCache = !0,
                    me(() => {
                        "_lazyCache" in t && delete t._lazyCache;
                    }, 9)),
                    t.loading == "lazy" && H--;
                }, !0);
            }),
            Q = t(() => {
                m.loadMode = 3,
                J();
            }),
            te = function () {
                if (!v) {
                    if (ce.now() - c < 999)
                        return void me(te, 999);
                    v = !0,
                    m.loadMode = 3,
                    J(),
                    he("scroll", ee, !0);
                }
            }
            ,
            {
                _ () {
                    c = ce.now(),
                    h.elements = f.getElementsByClassName(m.lazyClass),
                    y = f.getElementsByClassName(`${m.lazyClass  } ${  m.preloadClass}`),
                    he("scroll", J, !0),
                    he("resize", J, !0),
                    i.MutationObserver ? new MutationObserver(J).observe(le, {
                        childList: !0,
                        subtree: !0,
                        attributes: !0
                    }) : (le[pe]("DOMNodeInserted", J, !0),
                    le[pe]("DOMAttrModified", J, !0),
                    setInterval(J, 999)),
                    he("hashchange", J, !0),
                    ["focus", "mouseover", "click", "load", "transitionend", "animationend"].forEach((e) => {
                        f[pe](e, J, !0);
                    }),
                    /d$|^c/.test(f.readyState) ? te() : (he("load", te),
                    f[pe]("DOMContentLoaded", J),
                    me(te, 2e4)),
                    h.elements.length ? (U(),
                    Ee._lsFlush()) : J();
                },
                checkElems: J = function (e) {
                    let t;
                    (e = !0 === e) && (L = 33),
                    R || (R = !0,
                    (t = A - (ce.now() - D)) < 0 && (t = 0),
                    e || t < 9 ? M() : me(M, t));
                }
                ,
                unveil: K = function (e) {
                    let t, n, i, r;
                    e._lazyRace || (!(r = (i = (n = j.test(e.nodeName)) && (e[fe](m.sizesAttr) || e[fe]("sizes"))) == "auto") && v || !n || !e[fe]("src") && !e.srcset || e.complete || o(e, m.errorClass) || !o(e, m.lazyClass)) && (t = g(e, "lazyunveilread").detail,
                    r && Oe.updateElem(e, !0, e.offsetWidth),
                    e._lazyRace = !0,
                    H++,
                    G(e, t, r, i, n));
                }
                ,
                _aLSL: ee = function () {
                    m.loadMode == 3 && (m.loadMode = 2),
                    Q();
                }
            }), Oe = (d = e((e, t, n, i) => {
                let r, o, a;
                if (e._lazysizesWidth = i,
                i += "px",
                e.setAttribute("sizes", i),
                ye.test(t.nodeName || ""))
                    for (o = 0,
                    a = (r = t.getElementsByTagName("source")).length; o < a; o++)
                        r[o].setAttribute("sizes", i);
                n.detail.dataAttr || _(e, n.detail);
            }),
            {
                _ () {
                    n = f.getElementsByClassName(m.autosizesClass),
                    he("resize", l);
                },
                checkElems: l = t(() => {
                    let e, t = n.length;
                    if (t)
                        for (e = 0; e < t; e++)
                            r(n[e]);
                }),
                updateElem: r = function (e, t, n) {
                    let i, r = e.parentNode;
                    r && (n = s(e, r, n),
                    (i = g(e, "lazybeforesizes", {
                        width: n,
                        dataAttr: !!t
                    })).defaultPrevented || (n = i.detail.width) && n !== e._lazysizesWidth && d(e, r, i, n));
                }
            }), $e = function () {
                !$e.i && f.getElementsByClassName && ($e.i = !0,
                Oe._(),
                ke._());
            };
        return me(() => {
            m.init && $e();
        }),
        h = {
            cfg: m,
            autoSizer: Oe,
            loader: ke,
            init: $e,
            uP: _,
            aC: u,
            rC: p,
            hC: o,
            fire: g,
            gW: s,
            rAF: Ee
        };
    }(e, e.document);
    e.lazySizes = t,
    typeof module === "object" && module.exports && (module.exports = t);
}(typeof window !== "undefined" ? window : {}),
function (e, t) {
    let n;
    e && (n = function () {
        t(e.lazySizes),
        e.removeEventListener("lazyunveilread", n, !0);
    }
    ,
    t = t.bind(null, e, e.document),
    typeof module === "object" && module.exports ? t(require("lazysizes")) : e.lazySizes ? n() : e.addEventListener("lazyunveilread", n, !0));
}(typeof window !== "undefined" ? window : 0, (t, e, d) => {
    

    let l, a, n, r, c, s, u, p, i, f, o, h, m, g, _;
    t.addEventListener && (a = /^picture$/i,
    n = e.documentElement,
    g = /(([^,\s].[^\s]+)\s+(\d+)(w|h)(\s+(\d+)(w|h))?)/g,
    _ = function (e, t, n, i, r, o, a, s) {
        m.push({
            c: t,
            u: n,
            w: +(s == "w" ? a : i)
        });
    }
    ,
    r = function (e) {
        return m = [],
        e.replace(g, _),
        m;
    }
    ,
    o = function (e, t) {
        return e.w - t.w;
    }
    ,
    h = function (e, t) {
        const n = {
                srcset: e.getAttribute(d.cfg.srcsetAttr) || ""
            }
            , i = r(n.srcset);
        return Object.defineProperty(e, t, {
            value: n,
            writable: !0
        }),
        n.cands = i,
        n.index = 0,
        n.dirty = !1,
        i[0] && i[0].w ? (i.sort(o),
        n.cSrcset = [i[n.index].c]) : (n.cSrcset = n.srcset ? [n.srcset] : [],
        n.cands = []),
        n;
    }
    ,
    c = function (e, t) {
        let n, i, r, o;
        if (!e[t] && (o = e.parentNode || {},
        e[t] = h(e, t),
        e[t].isImg = !0,
        a.test(o.nodeName || "")))
            for (e[t].picture = !0,
            i = 0,
            r = (n = o.getElementsByTagName("source")).length; i < r; i++)
                h(n[i], t).isImg = !1;
        return e[t];
    }
    ,
    s = {
        _lazyOptimumx (e, t, n) {
            for (var i, r, o, a, s, d, l = 0; l < e.cands.length; l++)
                if ((i = e.cands[l]).d = (i.w || 1) / t,
                !(e.index >= l)) {
                    if (!(i.d <= n) && (r = e.cands[l - 1],
                    o = i.d,
                    a = n,
                    d = s = void 0,
                    r && r.d && (d = a > .7 ? .6 : .4,
                    r.d >= a || ((s = (r.d - d)**1.6 || .1) < .1 ? s = .1 : s > 3 && (s = 3),
                    !(r.d + (o - a) * s < a)))))
                        break;
                    e.cSrcset.push(i.c),
                    e.index = l;
                }
        }
    },
    f = function (e, t, n, i, r) {
        let o, a = e[r];
        a && (o = a.index,
        s[r](a, t, n),
        a.dirty && o == a.index || (a.cSrcset.join(", "),
        e.setAttribute(i, a.cSrcset.join(", ")),
        a.dirty = !0));
    }
    ,
    u = function (e, t, n, i, r) {
        let o, a, s, d, l = e[r];
        if (l.width = t,
        l.picture && (a = e.parentNode))
            for (d = 0,
            s = (o = a.getElementsByTagName("source")).length; d < s; d++)
                f(o[d], t, n, i, r);
        f(e, t, n, i, r);
    }
    ,
    p = function (e) {
        let t = e.getAttribute("data-optimumx") || e.getAttribute("data-maxdpr");
        return !t && l.constrainPixelDensity && (t = "auto"),
        t = t && (t == "auto" ? l.getOptimumX(e) : parseFloat(t, 10));
    }
    ,
    i = function () {
        d && !d.getOptimumX && (d.getX = p,
        d.pWS = r,
        n.removeEventListener("lazybeforeunveil", i));
    }
    ,
    n.addEventListener("lazybeforeunveil", i),
    setTimeout(i),
    typeof (l = d && d.cfg).getOptimumX !== "function" && (l.getOptimumX = function () {
        let e = t.devicePixelRatio || 1;
        return e > 2.6 ? e *= .6 : e > 1.9 ? e *= .8 : e -= .01,
        Math.min(Math.round(100 * e) / 100, 2);
    }
    ),
    t.devicePixelRatio && addEventListener("lazybeforesizes", (e) => {
        let t, n, i, r, o, a, s;
        e.detail.instance == d && (o = e.target,
        s = (a = e.detail).dataAttr,
        e.defaultPrevented || !(t = p(o)) || t >= devicePixelRatio || (!s || !o._lazyOptimumx || a.reloaded || l.unloadedClass && d.hC(o, l.unloadedClass) || (o._lazyOptimumx = null),
        n = c(o, "_lazyOptimumx"),
        (i = a.width) && (n.width || 0) < i && (r = s ? d.cfg.srcsetAttr : "srcset",
        d.rAF(() => {
            u(o, i, t, r, "_lazyOptimumx");
        }))));
    }));
}),
function (e, t) {
    const n = function () {
        t(e.lazySizes),
        e.removeEventListener("lazyunveilread", n, !0);
    };
    t = t.bind(null, e, e.document),
    typeof module === "object" && module.exports ? t(require("lazysizes")) : e.lazySizes ? n() : e.addEventListener("lazyunveilread", n, !0);
}(window, (c, l, h) => {
    

    function m(e, t, n) {
        let o, a, s, i = 0, r = 0, d = n;
        if (e) {
            if (t.ratio === "container") {
                for (i = d.scrollWidth,
                r = d.scrollHeight; !(i && r || d === l);)
                    i = (d = d.parentNode).scrollWidth,
                    r = d.scrollHeight;
                i && r && (t.ratio = r / i);
            }
            o = e,
            a = t,
            (s = []).srcset = [],
            a.absUrl && (E.setAttribute("href", o),
            o = E.href),
            o = ((a.prefix || "") + o + (a.postfix || "")).replace(f, (e, t) => u[typeof a[t]] ? a[t] : e),
            a.widths.forEach((e) => {
                const t = a.widthmap[e] || e
                    , n = a.aspectratio || a.ratio
                    , i = !a.aspectratio && v.traditionalRatio
                    , r = {
                        u: o.replace(b, t).replace(p, n ? i ? Math.round(e * n) : Math.round(e / n) : ""),
                        w: e
                    };
                s.push(r),
                s.srcset.push(r.c = `${r.u  } ${  e  }w`);
            }),
            (e = s).isPicture = t.isPicture,
            k && n.nodeName.toUpperCase() == "IMG" ? n.removeAttribute(y.srcsetAttr) : n.setAttribute(y.srcsetAttr, e.srcset.join(", ")),
            Object.defineProperty(n, "_lazyrias", {
                value: e,
                writable: !0
            });
        }
    }

    function g(e, t) {
        const n = function (r, e) {
            function n(e, t) {
                let n, i = r.getAttribute(`data-${  e}`);
                if (i || (n = o.getPropertyValue(`--ls-${  e}`)) && (i = n.trim()),
                i) {
                    if (i == "true")
                        i = !0;
                    else if (i == "false")
                        i = !1;
                    else if (s.test(i))
                        i = parseFloat(i);
                    else if (typeof v[e] === "function")
                        i = v[e](r, i);
                    else if (w.test(i))
                        try {
                            i = JSON.parse(i);
                        } catch (e) { }
                    a[e] = i;
                } else
                    e in v && typeof v[e] !== "function" ? a[e] = v[e] : t && typeof v[e] === "function" && (a[e] = v[e](r, i));
            }
            var t, o = c.getComputedStyle(r), i = r.parentNode, a = {
                isPicture: !(!i || !d.test(i.nodeName || ""))
            };
            for (t in v)
                n(t);
            return e.replace(f, (e, t) => {
                t in a || n(t, !0);
            }),
            a;
        }(e, t);
        return v.modifyOptions.call(e, {
            target: e,
            details: n,
            detail: n
        }),
        h.fire(e, "lazyriasmodifyoptions", n),
        n;
    }

    function _(e) {
        return e.getAttribute(e.getAttribute("data-srcattr") || v.srcAttr) || e.getAttribute(y.srcsetAttr) || e.getAttribute(y.srcAttr) || e.getAttribute("data-pfsrcset") || "";
    }
    var y, v, i = h.cfg, u = {
            string: 1,
            number: 1
        }, s = /^\-*\+*\d+\.*\d*$/, d = /^picture$/i, b = /\s*\{\s*width\s*\}\s*/i, p = /\s*\{\s*height\s*\}\s*/i, f = /\s*\{\s*([a-z0-9]+)\s*\}\s*/gi, w = /^\[.*\]|\{.*\}$/, x = /^(?:auto|\d+(px)?)$/, E = l.createElement("a"), e = l.createElement("img"), k = "srcset" in e && !("sizes" in e), O = !!c.HTMLPictureElement && !k;
    !function () {
        let e, t = {
            prefix: "",
            postfix: "",
            srcAttr: "data-src",
            absUrl: !1,
            modifyOptions () { },
            widthmap: {},
            ratio: !1,
            traditionalRatio: !1,
            aspectratio: !1
        };
        for (e in (y = h && h.cfg).supportsType || (y.supportsType = function (e) {
            return !e;
        }
        ),
        y.rias || (y.rias = {}),
        "widths" in (v = y.rias) || (v.widths = [],
        function (e) {
            for (var t, n = 0; !t || t < 3e3;)
                (n += 5) > 30 && (n += 1),
                t = 36 * n,
                e.push(t);
        }(v.widths)),
        t)
            e in v || (v[e] = t[e]);
    }(),
    addEventListener("lazybeforesizes", (e) => {
        let t, n, i, r, o, a, s, d, l, c, u, p, f;
        if (e.detail.instance == h && (t = e.target,
        e.detail.dataAttr && !e.defaultPrevented && !v.disabled && (l = t.getAttribute(y.sizesAttr) || t.getAttribute("sizes")) && x.test(l))) {
            if (i = g(t, n = _(t)),
            u = b.test(i.prefix) || b.test(i.postfix),
            i.isPicture && (r = t.parentNode))
                for (a = 0,
                s = (o = r.getElementsByTagName("source")).length; a < s; a++)
                    (u || b.test(d = _(o[a]))) && (m(d, i, o[a]),
                    p = !0);
            u || b.test(n) ? (m(n, i, t),
            p = !0) : p && ((f = []).srcset = [],
            f.isPicture = !0,
            Object.defineProperty(t, "_lazyrias", {
                value: f,
                writable: !0
            })),
            p && (O ? t.removeAttribute(y.srcAttr) : l != "auto" && (c = {
                width: parseInt(l, 10)
            },
            S({
                target: t,
                detail: c
            })));
        }
    }, !0);
    var $, C, r, o, S = ($ = function (e, t) {
        return e.w - t.w;
    }
    ,
    C = function (e, t) {
        let n;
        return !e._lazyrias && h.pWS && (n = h.pWS(e.getAttribute(y.srcsetAttr || ""))).length && (Object.defineProperty(e, "_lazyrias", {
            value: n,
            writable: !0
        }),
        t && e.parentNode && (n.isPicture = e.parentNode.nodeName.toUpperCase() == "PICTURE")),
        e._lazyrias;
    }
    ,
    r = function (e, t) {
        let n, i, r, o, a, s, d, l;
        if ((a = e._lazyrias).isPicture && c.matchMedia)
            for (i = 0,
            r = (n = e.parentNode.getElementsByTagName("source")).length; i < r; i++)
                if (C(n[i]) && !n[i].getAttribute("type") && (!(o = n[i].getAttribute("media")) || (matchMedia(o) || {}).matches)) {
                    a = n[i]._lazyrias;
                    break;
                }
        return (!a.w || a.w < t) && (a.w = t,
        a.d = (d = c.devicePixelRatio || 1,
        l = h.getX && h.getX(e),
        Math.min(l || d, 2.4, d)),
        s = function (e) {
            for (var t, n, i = e.length, r = e[i - 1], o = 0; o < i; o++)
                if ((r = e[o]).d = r.w / e.w,
                r.d >= e.d) {
                    !r.cached && (t = e[o - 1]) && t.d > e.d - .13 * e.d**2.2 && (n = (t.d - .6)**1.6,
                    t.cached && (t.d += .15 * n),
                    t.d + (r.d - e.d) * n > e.d && (r = t));
                    break;
                }
            return r;
        }(a.sort($))),
        s;
    }
    ,
    o = function (e) {
        if (e.detail.instance == h) {
            let t, n = e.target;
            if (!k && (c.respimage || c.picturefill || i.pf))
                return void l.removeEventListener("lazybeforesizes", o);
            ("_lazyrias" in n || e.detail.dataAttr && C(n, !0)) && (t = r(n, e.detail.width)) && t.u && n._lazyrias.cur != t.u && (n._lazyrias.cur = t.u,
            t.cached = !0,
            h.rAF(() => {
                n.setAttribute(y.srcAttr, t.u),
                n.setAttribute("src", t.u);
            }));
        }
    }
    ,
    O ? o = function () { }
        : addEventListener("lazybeforesizes", o),
    o);
}),
function (e, t) {
    const n = function () {
        t(e.lazySizes),
        e.removeEventListener("lazyunveilread", n, !0);
    };
    t = t.bind(null, e, e.document),
    typeof module === "object" && module.exports ? t(require("lazysizes")) : e.lazySizes ? n() : e.addEventListener("lazyunveilread", n, !0);
}(window, (e, u, p) => {
    

    let f, h, m, g, i, o, r, _, y;
    e.addEventListener && (f = p.cfg,
    h = /\s+/g,
    m = /\s*\|\s+|\s+\|\s*/g,
    g = /^(.+?)(?:\s+\[\s*(.+?)\s*\])(?:\s+\[\s*(.+?)\s*\])?$/,
    i = /^\s*\(*\s*type\s*:\s*(.+?)\s*\)*\s*$/,
    o = /\(|\)|'/,
    r = {
        contain: 1,
        cover: 1
    },
    _ = function (e, t) {
        let n;
        t && ((n = t.match(i)) && n[1] ? e.setAttribute("type", n[1]) : e.setAttribute("media", f.customMedia[t] || t));
    }
    ,
    y = function (e) {
        let t, n, i, r;
        e.target._lazybgset && (n = (t = e.target)._lazybgset,
        (i = t.currentSrc || t.src) && ((r = p.fire(n, "bgsetproxy", {
            src: i,
            useSrc: o.test(i) ? JSON.stringify(i) : i
        })).defaultPrevented || (n.style.backgroundImage = `url(${  r.detail.useSrc  })`)),
        t._lazybgsetLoading && (p.fire(n, "_lazyloaded", {}, !1, !0),
        delete t._lazybgsetLoading));
    }
    ,
    addEventListener("lazybeforeunveil", (e) => {
        let t, n, i, r, o, a, s, d, l, c;
        !e.defaultPrevented && (t = e.target.getAttribute("data-bgset")) && (i = e.target,
        (n = u.createElement("img")).alt = "",
        n._lazybgsetLoading = !0,
        e.detail.firesLoad = !0,
        r = t,
        o = i,
        a = n,
        s = u.createElement("picture"),
        d = o.getAttribute(f.sizesAttr),
        l = o.getAttribute("data-ratio"),
        c = o.getAttribute("data-optimumx"),
        o._lazybgset && o._lazybgset.parentNode == o && o.removeChild(o._lazybgset),
        Object.defineProperty(a, "_lazybgset", {
            value: o,
            writable: !0
        }),
        Object.defineProperty(o, "_lazybgset", {
            value: s,
            writable: !0
        }),
        r = r.replace(h, " ").split(m),
        s.style.display = "none",
        a.className = f.lazyClass,
        r.length != 1 || d || (d = "auto"),
        r.forEach((e) => {
            let t, n = u.createElement("source");
            d && d != "auto" && n.setAttribute("sizes", d),
            (t = e.match(g)) ? (n.setAttribute(f.srcsetAttr, t[1]),
            _(n, t[2]),
            _(n, t[3])) : n.setAttribute(f.srcsetAttr, e),
            s.appendChild(n);
        }),
        d && (a.setAttribute(f.sizesAttr, d),
        o.removeAttribute(f.sizesAttr),
        o.removeAttribute("sizes")),
        c && a.setAttribute("data-optimumx", c),
        l && a.setAttribute("data-ratio", l),
        s.appendChild(a),
        o.appendChild(s),
        setTimeout(() => {
            p.loader.unveil(n),
            p.rAF(() => {
                p.fire(n, "_lazyloaded", {}, !0, !0),
                n.complete && y({
                    target: n
                });
            });
        }));
    }),
    u.addEventListener("load", y, !0),
    e.addEventListener("lazybeforesizes", (e) => {
        let t, n, i;
        e.detail.instance == p && e.target._lazybgset && e.detail.dataAttr && (n = e.target._lazybgset,
        i = (getComputedStyle(n) || {
            getPropertyValue () { }
        }).getPropertyValue("background-size"),
        !r[i] && r[n.style.backgroundSize] && (i = n.style.backgroundSize),
        r[t = i] && (e.target._lazysizesParentFit = t,
        p.rAF(() => {
            e.target.setAttribute("data-parent-fit", t),
            e.target._lazysizesParentFit && delete e.target._lazysizesParentFit;
        })));
    }, !0),
    u.documentElement.addEventListener("lazybeforesizes", (e) => {
        let t, n;
        !e.defaultPrevented && e.target._lazybgset && e.detail.instance == p && (e.detail.width = (t = e.target._lazybgset,
        n = p.gW(t, t.parentNode),
        (!t._lazysizesWidth || n > t._lazysizesWidth) && (t._lazysizesWidth = n),
        t._lazysizesWidth));
    }));
}),
document.addEventListener("lazybeforesizes", (e) => {
    let t, n, i, r, o = e.target.getAttribute("data-srcs"), a = e.target.clientWidth;
    o && (n = o.split(","),
    t = [48, 180, 360, 540, 720, 900, 1080, 1296, 1512, 1728, 1944, 2160, 2376, 2592, 2808, 3024],
    n = [n[0] || n[1], n[1] || n[0]],
    i = t.filter((e) => e <= Math.max(a, t[0])).map((e) => `${n[e <= 768 ? 0 : 1].replace("{width}", e)  } ${  e  }w`).join(", "),
    e.target.setAttribute("srcset", i),
    e.target.setAttribute("size", `${a  }px`),
    r = e.target.parentNode,
    /lazyload/g.test(r.className) && r.getAttribute("data-bgs") && (r.style.backgroundImage = `url(${  n[a <= 768 ? 0 : 1].replace("{width}", a)  })`));
}),
document.addEventListener("lazybeforeunveil", (e) => {
    const t = (e.target.getAttribute("data-bgs") || "").split(",");
    t.length == 2 && (e.target.innerHTML += `<img data-sizes="auto" data-srcs="${  t  }" class="lazyload" style = "width:100%;height:0;" />`,
    e.target.clientWidth && lazySizes.loader.unveil(e.target.querySelector(".lazyload")));
}),
$(() => {
    $.bindings.custom = function (path, value, custom, model, name) {
        var expr = `with(${  path ? `model.${  path}` : "model"  } || ""){  ({${  custom  }}) }`, customObj = eval(expr), $this = $(this), root, strRoot, $this, $this;
        customObj.template && (root = customObj.context || (path ? value : model),
        strRoot = JSON.stringify(root),
        $this.data("_last_template_data") != strRoot && ($this.data("_last_template_data", strRoot),
        $this.bindings("destroy"),
        $this.html(template(customObj.template, root)).bindings("create")(model).trigger("template_render", customObj))),
        customObj.css && Object.keys(customObj.css).forEach((e) => {
            $this.toggleClass(e, !!customObj.css[e]);
        }),
        customObj.attr && ($this = this,
        Object.keys(customObj.attr).forEach((e) => {
            e == "value" ? $this.val(customObj.attr[e]) : $this.attr(e, customObj.attr[e]);
        })),
        customObj.html && ($this = this,
        $this.html(customObj.html));
    }
    ,
    $.bindings.prepare = function (e, t) {
        return t;
    };
}),
$(() => {
    const i = window.MODEL
        , e = window.ORDER
        , r = $("#eagle");
    if (e.order_token) {
        const t = i.order.customer_info || {};
        ["use_shipping_address", "payment_lines", "card_info", "except_notification", "payment_line"].forEach((e) => {
            i.order[e] || (i.order[e] = !1);
        }),
        Object.keys(i.order).forEach((e) => {
            (!i.order[e] || Array.isArray(i.order[e]) && i.order[e].length == 0 || ["shipping_address", "billing_address"].indexOf(e) !== -1) && (i.order[e] = {
                shipping_address: $.extend({
                    id: "",
                    first_name: "",
                    last_name: "",
                    phone_area_code: "",
                    phone: "",
                    country_code: "",
                    province_code: "",
                    province: "",
                    area: "",
                    city: "",
                    company: "",
                    address: "",
                    address1: "",
                    zip: "",
                    extra_info: {
                        cpf: ""
                    },
                    email: i.order.customer && i.order.customer.email || t && t.email || "",
                    email_or_phone: "",
                    flag_phone_area_code: ""
                }, i.order.shipping_address),
                billing_address: $.extend({
                    id: "",
                    first_name: "",
                    last_name: "",
                    phone_area_code: "",
                    phone: "",
                    country_code: "",
                    country: "",
                    province_code: "",
                    province: "",
                    area: "",
                    city: "",
                    company: "",
                    address: "",
                    address1: "",
                    zip: "",
                    email: i.order.customer && i.order.customer.email || t && t.email || ""
                }, i.order.billing_address),
                customer: {
                    id: "",
                    email: ""
                },
                payment_lines: [],
                card_info: {},
                payment_line: i.order.payment_lines[0] || {
                    id: ""
                },
                customer_info: {
                    newsletter: t.newsletter === 0 ? 0 : t.newsletter || 1,
                    note: t.note || "",
                    email: t.email || "",
                    save_address: t.save_address == "0" ? 0 : t.save_address || 1,
                    phone: t.phone || ""
                },
                customer_note: "",
                fail_code: "",
                cancel_reason: "",
                shipping_line: {
                    id: ""
                },
                use_shipping_address: "1",
                except_notification: {}
            }[e] || i.order[e]);
        }),
        i.state.stepInterval.length === 1 && i.state.stepValue === "1" && (i.state.shipping_lines = [{
            id: -1,
            name: SHOP_PARAMS.lang.payment_method.delivery_virtual_product
        }],
        i.order.shipping_line = i.state.shipping_lines[0] || {
            id: ""
        });
        let n = (i.order.shipping_address.extra_info || {}).cpf ? i.order.shipping_address : $.extend(i.order.shipping_address, {
            extra_info: {
                cpf: ""
            }
        });
        Object.keys(i.state).forEach((e) => {
            i.state[e] && !Array.isArray(i.state[e] && i.state[e].length == 0) || (i.state[e] = {
                save_address: i.order.customer_info && i.order.customer_info.save_address == "1",
                discount_code_temp: i.state.discount_code_plus ? "" : i.order.discount_code,
                discount_code_status: i.order.discount_code.length > 0,
                discount_code_message: !i.state.discount_code_plus && i.order.discount_code.length > 0 ? SHOP_PARAMS.lang.have_been_applied.replace("{{ count }}", i.order.discount_code) : "",
                selected_id: n.id || ""
            }[e] || i.state[e]);
        }),
        i.state.save_address = !(!i.order.customer_info || i.order.customer_info.save_address != "1"),
        i.state.newsletter = !(!i.order.customer_info || i.order.customer_info.newsletter != "1");
        let o = i.order.shipping_address;
        o.country_code = $("#shipping_country_select:not(:hidden)").val() || o.country_code || "",
        o.country = o.country_code ? $("#shipping_country_select:not(:hidden) option:selected").text() || o.country : "",
        o.email = $("[name=contact_email]:not(:hidden)").val() || o.email || "",
        o.email_or_phone = o.email || o.phone;
        let a = window.Countries[o.country] || {
                provinces: {}
            }
            , s = a.provinces
            , d = Object.keys(s);
        i.state.province_list = d.map((e) => $.extend({
            name: e
        }, s[e])),
        o.province_code = d.length ? $("#shipping_province_select:not(:hidden)").val() || o.province_code || "" : o.country_code == "" ? "" : "ALL",
        o.province = d.length ? o.province_code && ($("#shipping_province_select option:selected").text() || o.province) || "" : "ALL",
        o.phone_area_code = $("#shipping_phone_select:not(:hidden)").val() || o.phone_area_code || "",
        o.address1 = o.address1 || "",
        (i.order.address_settings || {}).name == "normal" && i.order.customer && i.order.customer.email && (o.last_name = o.first_name ? `${o.first_name  } ${  o.last_name}` : o.last_name),
        Object.keys(o).forEach((e) => {
            o[e] = o[e] || "";
        }),
        a.address_format && CountriesDefaultInfo.address_format.edit[a.address_format.edit].indexOf("{province}") == -1 && (o.province_code = "ALL",
        o.province = "ALL"),
        $("#address-form [name=zip]").attr("required", a.address_format && CountriesDefaultInfo.address_format.edit[a.address_format.edit].indexOf("{zip}") != -1);
        const l = o.country_code ? ($(`#shipping_country_select option[value=${  o.country_code  }]:first`).data("alternate-names") || "").split("#")[2] : "";
        o.country !== l && (o.province_code = "",
        o.province = "");
        let c = {}
            , u = (ORDER.ip_address || {}).country_code;
        i.state.stepValue === "1" && i.order.address_settings.phone != "hidden" && (n.phone ? $.ajax({
            type: "POST",
            url: "/api/phone/check",
            data: JSON.stringify({
                phone_number: n.phone
            }),
            contentType: "application/json",
            dataType: "json"
        }).always((e) => {
            const t = e.readyState ? e.responseJSON : e;
            c = (MODEL.state.phone_area || {}).find((e) => 
                e.iso_code_2 == u//(t.region_code || u)
            ) || {},
            r.trigger("init_flag_code", {
                selectedArea: c
            });
        }) : c = (MODEL.state.phone_area || {}).find((e) => e.iso_code_2 == u) || {}),
        (o = i.order.billing_address).address1 = o.address1 || "",
        Object.keys(o).forEach((e) => {
            o[e] = o[e] || "";
        });
        s = (window.Countries[o.country] || {
            provinces: {}
        }).provinces,
        d = Object.keys(s);
        i.state.billing_province_list = d.map((e) => $.extend({
            name: e
        }, s[e])),
        i.order_info = i.order,
        ORDER.payment_settings = {
            settings: PARAMETER.payment_settings
        },
        $(document.body).data("dj.checkout", {
            model: i
        }),
        $(document).ajaxSend((e, t, n) => {
            n && n.silent || /^\/api\/checkout/g.test(n.url) && r.bindings("set")("state.pendings", i.state.pendings + 1);
        }),
        $(document).ajaxComplete((e, t, n) => {
            n && n.silent || /^\/api\/checkout/g.test(n.url) && r.bindings("set")("state.pendings", i.state.pendings - 1);
        }),
        i.order.shipping_address.country_code || window.sa && sa.track("checkout_invalid_country", {
            data: JSON.stringify(i.order.ip_address)
        }),
        window.sa && sa.track("checkout_address_settings", {
            data: JSON.stringify(i.order.address_settings)
        }),
        r.bindings("create")(window.MODEL);
        let p, f, h, m, g = (n = i.order.shipping_address).country_code, _ = n.province_code, y = (i.order.checkout_settings || {}).shipping_cpf;
        y && y.is_show && (p = y.countries || [],
        f = g == "BR" ? "^[0-9]*$" : "^[\\s\\S]*$",
        h = (y.config_info || {})[g == "BR" ? "config_br" : "config_default"].length,
        $("#address-form [name='extra_info.cpf']").attr({
            pattern: f,
            "data-max-length": h
        }),
        p.some((e) => e.country_code == "ALL") ? ($("#address-form [data-form-field=cpf]").removeClass("d-none"),
        $("#address-form [name='extra_info.cpf']").attr({
            required: p.find((e) => e.country_code == "ALL").provinces[0].filled == "required"
        }),
        r.bindings("set")("state.isCPFShow", !0)) : p.some((e) => e.country_code == g && e.provinces.some((e) => e.province_code == "ALL" || e.province_code == _)) ? ($("#address-form [data-form-field=cpf]").removeClass("d-none"),
        m = ((p.find((e) => e.country_code == g) || {}).provinces.find((e) => e.province_code == "ALL" || e.province_code == _) || {}).filled == "required",
        $("#address-form [name='extra_info.cpf']").attr({
            required: m
        }),
        r.bindings("set")("state.isCPFShow", !0)) : ($("#address-form [data-form-field=cpf]").addClass("d-none"),
        $("#address-form [name='extra_info.cpf']").attr({
            required: !1
        }),
        r.bindings("set")("state.isCPFShow", !1)));
        const v = i.state.contactType == "email_or_phone" ? i.order.shipping_address.email_or_phone : i.order.shipping_address.phone;
        r.bindings("set")("state.isFlagShow", v.search(MODEL.config.rePhone) > -1),
        r.on("init_flag_code", (e, t) => {
            const n = t.selectedArea || {};
            r.bindings("set")("state.previousSelectedArea", n),
            r.bindings("set")("order.shipping_address.flag_phone_area_code", n.phone_key),
            $(".checkout__flag .checkout__flag_icon").css("background-image", `url(${  n.flag  })`);
        }).trigger("init_flag_code", {
            selectedArea: c
        });
        try {
            document.referrer.indexOf("/checkout") == -1 && sessionStorage.setItem("back", document.referrer);
        } catch (e) { }
        r.on("click", ".checkout-back", () => {
            const e = window.MODEL;
            window.safeHref = e.order.checkout_page_type === "three_step" && e.order.step == "payment_method" ? "?step=shipping_method" : e.state.stepValue === "3" || e.order.step === "shipping_method" ? "?step=contact_information" : e.state.stepValue === "1" ? !((sessionStorage.getItem("back") || "").indexOf("/admin/") > -1) && sessionStorage.getItem("back") || "/" : document.referrer;
        }),
        $("#attachment-modal").on("show.bs.modal", function (e) {
            const t = $.loading.show({
                selector: "#attachment-modal .modal-body"
            });
            $("#attachment-modal .modal-body img").one("load", () => {
                t && t.hide();
            }),
            $(e.relatedTarget).data("src") && $(this).find(".modal-body img").attr("src", $(e.relatedTarget).data("src"));
        }),
        r.on("show.bs.modal", ".modal-policy", function () {
            let n, i, r = $(this).data("title");
            r && (n = `#${  $(this).attr("id")  } .checkout-policy__content`,
            (i = window.MODEL).state.policies[r] ? $(n).html(i.state.policies[r]) : $.get("/api/global-config/policy", {
                title: r
            }).always((e) => {
                const t = e.readyState ? e.responseJSON : e;
                i.state.policies[r] = t[r],
                $(n).html(t[r]);
            }));
        }),
        r.on("click", "#checkout-switch__title", function (e) {
            window.sa && sa.track("checkout_switch_order", {
                status: $(this).siblings("#checkout-switch__order").is(":checked") ? "close" : "open"
            });
        }),
        ORDER.checkout_status == "fail" && ORDER.status == "opened" && $("#paymentFailureModal").modal("show"),
        r.on("hide.bs.modal", "#paymentFailureModal", () => {
            $.loading.show(),
            $.post("/api/checkout/order/repay", {
                order_token: i.order.order_token
            }).always((e) => {
                $.loading.hide();
                const t = e.readyState ? e.responseJSON : e;
                window.top.location.href = t.state == "success" ? `/checkout/${  i.order.order_token  }?step=payment_method` : `/order/${  i.order_info.order_token}`;
            });
        });
    }
}),
window.addEventListener("pageshow", (e) => {
    e.persisted && window.location.reload();
}),
function (e, t) {
    typeof exports === "object" && typeof module !== "undefined" ? module.exports = t() : typeof define === "function" && define.amd ? define(t) : (e = typeof globalThis !== "undefined" ? globalThis : e || self).autocomplete = t();
}(this, () => function (l) {
    let c, a, u = document, p = u.createElement("div"), f = p.style, e = navigator.userAgent, t = e.indexOf("Firefox") !== -1 && e.indexOf("Mobile") !== -1, s = l.debounceWaitMs || 0, i = l.preventSubmit || !1, d = l.disableAutoSelect || !1, n = t ? "input" : "keyup", h = [], m = "", g = 2, r = l.showOnFocus, _ = 0;
    if (void 0 !== l.minLength && (g = l.minLength),
    !l.input)
        throw new Error("input undefined");
    const y = l.input;

    function v() {
        a && window.clearTimeout(a);
    }

    function b() {
        return !!p.parentNode;
    }

    function w() {
        let e;
        _++,
        h = [],
        m = "",
        c = void 0,
        (e = p.parentNode) && e.removeChild(p);
    }

    function x() {
        for (; p.firstChild;)
            p.removeChild(p.firstChild);
        let i = function (e, t) {
            const n = u.createElement("div");
            return n.textContent = e.label || "",
            n;
        };
        l.render && (i = l.render);
        let r = function (e, t) {
            const n = u.createElement("div");
            return n.textContent = e,
            n;
        };
        l.renderGroup && (r = l.renderGroup);
        let s, d, o = u.createDocumentFragment(), a = "#9?$";
        if (h.forEach((t) => {
            let e;
            t.group && t.group !== a && (a = t.group,
            (e = r(t.group, m)) && (e.className += " group",
            o.appendChild(e)));
            const n = i(t, m);
            n && (n.addEventListener("click", (e) => {
                l.onSelect(t, y, w, S),
                e.preventDefault(),
                e.stopPropagation();
            }),
            t === c && (n.className += " selected"),
            o.appendChild(n));
        }),
        p.appendChild(o),
        h.length < 1) {
            if (!l.emptyMsg)
                return void w();
            const e = u.createElement("div");
            e.className = "empty",
            e.textContent = l.emptyMsg,
            p.appendChild(e);
        }

        function t() {
            const e = u.documentElement
                , t = e.clientTop || u.body.clientTop || 0
                , n = e.clientLeft || u.body.clientLeft || 0
                , i = window.pageYOffset || e.scrollTop
                , r = window.pageXOffset || e.scrollLeft
                , o = (d = y.getBoundingClientRect()).top + y.offsetHeight + i - t
                , a = d.left + r - n;
            f.top = `${o  }px`,
            f.left = `${a  }px`,
            (s = window.innerHeight - (d.top + y.offsetHeight)) < 0 && (s = 0),
            f.top = `${o  }px`,
            f.bottom = "",
            f.left = `${a  }px`,
            f.maxHeight = `${s  }px`;
        }
        p.parentNode || u.body.appendChild(p),
        b() && (f.height = "auto",
        f.width = `${y.offsetWidth  }px`,
        s = 0,
        t(),
        t(),
        l.customize && d && l.customize(y, d, p, s)),
        function () {
            const e = p.getElementsByClassName("selected");
            {
                let t, n, i, r;
                e.length > 0 && (t = e[0],
                (n = t.previousElementSibling) && n.className.indexOf("group") !== -1 && !n.previousElementSibling && (t = n),
                t.offsetTop < p.scrollTop ? p.scrollTop = t.offsetTop : (i = t.offsetTop + t.offsetHeight,
                (r = p.scrollTop + p.offsetHeight) < i && (p.scrollTop += i - r)));
            }
        }();
    }

    function o() {
        b() && x();
    }

    function E() {
        o();
    }

    function k(e) {
        e.target !== p ? o() : e.preventDefault();
    }

    function O(e) {
        for (var t = e.which || e.keyCode || 0, n = 0, i = [38, 13, 27, 39, 37, 16, 17, 18, 20, 91, 9]; n < i.length; n++) {
            if (t === i[n])
                return;
        }
        t >= 112 && t <= 123 || t === 40 && b() || S(0);
    }

    function $(e) {
        const t = e.which || e.keyCode || 0;
        if (t === 38 || t === 40 || t === 27) {
            const n = b();
            if (t === 27)
                w();
            else {
                if (!n || h.length < 1)
                    return;
                (t === 38 ? function () {
                    if (h.length < 1)
                        c = void 0;
                    else if (c === h[0])
                        c = h[h.length - 1];
                    else
                        for (let e = h.length - 1; e > 0; e--)
                            if (c === h[e] || e === 1) {
                                c = h[e - 1];
                                break;
                            }
                }
                    : function () {
                        if (h.length < 1 && (c = void 0),
                        c && c !== h[h.length - 1]) {
                            for (let e = 0; e < h.length - 1; e++)
                                if (c === h[e]) {
                                    c = h[e + 1];
                                    break;
                                }
                        } else
                            c = h[0];
                    }
                )(),
                x();
            }
            return e.preventDefault(),
            void (n && e.stopPropagation());
        }
        t === 13 && (c && l.onSelect(c, y, w, S),
        i && e.preventDefault());
    }

    function C() {
        r && S(1);
    }

    function S(e, t, n) {
        const i = ++_
            , r = t || y.value
            , o = n;
        r.length >= g || e === 1 ? (v(),
        a = window.setTimeout(() => {
            l.fetch(r, o, (e) => {
                _ === i && e && (m = r,
                c = (h = e).length < 1 || d ? void 0 : h[0],
                x());
            }, e);
        }, e === 0 ? s : 0)) : w();
    }

    function T() {
        setTimeout(() => {
            u.activeElement !== y && w();
        }, 200);
    }
    return p.className = `autocomplete ${  l.className || ""}`,
    f.position = "absolute",
    p.addEventListener("mousedown", (e) => {
        e.stopPropagation(),
        e.preventDefault();
    }),
    p.addEventListener("focus", () => y.focus()),
    y.addEventListener("keydown", $),
    y.addEventListener(n, O),
    y.addEventListener("blur", T),
    y.addEventListener("focus", C),
    window.addEventListener("resize", E),
    u.addEventListener("scroll", k, !0),
    {
        destroy () {
            y.removeEventListener("focus", C),
            y.removeEventListener("keydown", $),
            y.removeEventListener(n, O),
            y.removeEventListener("blur", T),
            window.removeEventListener("resize", E),
            u.removeEventListener("scroll", k, !0),
            v(),
            w();
        }
    };
}),
$(() => {
    const o = $("#eagle")
        , y = /[~!@#$%^&*()_+<>?:"{}/;[\]]|^0$/
        , a = /[\d\s]{2,30}/;
    $.validDate = function (e) {
        const t = new Date
            , n = e.split("/")
            , i = Number(t.getFullYear().toString().substr(2, 4))
            , r = Number(t.getMonth()) + 1;
        return /([0]\d|[1][0-2])\/\d{2}/.test(e) && (Number(n[1]) > Number(i) || Number(n[1]) === Number(i) && Number(r) < Number(n[0]));
    }
    ,
    $.validPhone = function (e, t) {
        const n = ((ORDER.shipping_address.flag_phone_area_code || "").match(/([a-zA-Z]+)_\d+/) || [])[1] || (ORDER.ip_address || {}).country_code || ORDER.shipping_address.country_code;
        if (e && n && !(e.search(MODEL.config.rePhone) < 0) && a.test(e)) {
            let i = null;
            try {
                i = new libphonenumber.parsePhoneNumber(e, n);
            } catch (e) {
                return;
            }
            if (i) {
                const r = i.formatInternational();
                return t && t.phone_format && o.bindings("set")("order.shipping_address.phone", r), o.bindings("set")("state.previousSelectedArea", (MODEL.state.phone_area || {}).find((e) => e.iso_code_2 == n) || {}), o.trigger("model-change", ["order.shipping_address.phone", o.bindings("get")("order.shipping_address.phone"), window.MODEL]), !MODEL.state.isFlagShow || MODEL.state.isFlagShow && i.isValid();
            }
        }
    }
    ,
    $(document.body).on("validate.eagle", (e, _) => {
        const t = $(e.target);
        (t.is(".form-control:visible") ? t : t.find(".form-control:visible")).each((e, t) => {
            const n = t.validity
                , i = $(t);
            i.is(".static-has-content") || i.toggleClass("has-content", i.val() !== "");
            let r = !0;
            for (const o in n)
                o !== "valid" && (i.toggleClass(o, !1 !== n[o]),
                o !== "valid" && n[o] && (r = !1));
            const a = !i.hasClass("valid-date") || i.hasClass("valid-date") && $.validDate(i.val())
                , s = !i.hasClass("valid-characters") || i.hasClass("valid-characters") && !y.test(i.val())
                , d = !i.hasClass("valid-max255") || i.hasClass("valid-max255") && new RegExp(`^.{0,${  i.attr("data-max-length") || 255  }}$`, "g").test(i.val())
                , l = ($("#shipping_country_select option:selected").data("alternate-names") || "").split("#")[2] || ""
                , c = ($("#shipping_country_select").val(),
                $("#shipping_province_select").val())
                , u = $("#shipping_province_select option:selected").text()
                , p = (Countries[l] || {}).zip || {
                    rules: {
                        ALL: []
                    },
                    length: 255
                }
                , f = p.rules
                , h = f.ALL.concat(f[c] || [])
                , m = !i.hasClass("valid-zip") || !r || !s || !c || i.hasClass("valid-zip") && (h.length == 0 || h.indexOf(i.val().substr(0, 3)) !== -1) && (p.length == 255 || p.length.indexOf(i.val().length) > -1);
            $("#invalidZip").html((SHOP_PARAMS.lang.form.enter_correct_postal_code || "").replace("{{area}}", `${u  }, ${  l}`).replace(/zip|postal\scode/i, $(".placeholder[for=zip] span[data-zip-msg]:not(:hidden)").text()));
            const g = !i.hasClass("valid-phone") || i.hasClass("valid-phone") && !i.val() || i.hasClass("valid-phone") && i.val() && $.validPhone(i.val(), _);
            i.toggleClass("invalidZip", !m),
            i.toggleClass("invalidCharacters", !s),
            i.toggleClass("invalidCreditDate", !a),
            i.toggleClass("tooLong", !d),
            i.toggleClass("invalidPhone", !g),
            i.toggleClass("invalid", !(r && a && s && d && m && g));
        });
    }),
    $(document.body).on("input change", ".form-control:not(.form-control-blur)", function (e) {
        $(this).trigger("validate.eagle");
    }),
    $(document.body).on("blur", ".form-control-blur", function (e) {
        e.target.value && $(this).trigger("validate.eagle");
    }),
    $(document.body).on("input focus", ".form-control-uppercase", function (e) {
        this.value = this.value.toUpperCase();
    });
}),
$(() => {
    const a = $("#eagle");
    a.on("update_labels", (e, t) => {
        if (t.country_code) {
            let n = t.context
                , i = n == "#address-form" ? ($(`#shipping_country_select option[value=${  t.country_code  }]:first`).data("alternate-names") || "").split("#")[2] : $(`#shipping_country option[value=${  t.country_code  }]:first`).text()
                , r = window.Countries[i] || {
                    provinces: {}
                };
            if ((document.documentElement.lang || "en-US").split("-")[0] == "en") {
                const o = r.labels && r.labels.zip || CountriesDefaultInfo.labels.zip;
                $(`${n  } [data-zip-msg]`).each((e, t) => {
                    t.innerHTML = t.getAttribute("data-zip-msg").replace(/zip|postal\scode/i, o);
                });
                const a = r.labels && r.labels.province || CountriesDefaultInfo.labels.province || "Province";
                $(`${n  } [data-province-msg]`).each((e, t) => {
                    t.innerHTML = t.getAttribute("data-province-msg").replace(/region|state|province/i, a);
                }),
                setTimeout(() => {
                    n == "#address-form" && $(".checkout-shipping-line__grid [data-province-msg]").each((e, t) => {
                        t.innerHTML = t.getAttribute("data-province-msg").replace(/region|state|province/i, a);
                    });
                }, 200);
                const s = r.labels && r.labels.city || CountriesDefaultInfo.labels.city;
                $(`${n  } [data-city-msg]`).each((e, t) => {
                    t.innerHTML = t.getAttribute("data-city-msg").replace(/city/i, s);
                });
                const d = r.labels && r.labels.address1 || CountriesDefaultInfo.labels.address1;
                $(`${n  } [data-address1-msg]`).each((e, t) => {
                    t.innerHTML = t.getAttribute("data-address1-msg").replace(/address/i, d);
                });
                const l = r.labels && r.labels.last_name || CountriesDefaultInfo.labels.last_name;
                $(`${n  } [data-last_name-msg]`).each((e, t) => {
                    t.innerHTML = t.getAttribute("data-last_name-msg").replace(/last\sname/i, l);
                });
                i = r.labels && r.labels.country || CountriesDefaultInfo.labels.country;
                $(`${n  } [data-country-msg]`).each((e, t) => {
                    t.innerHTML = t.getAttribute("data-country-msg").replace(/country\/area/i, i);
                });
                const c = r.labels && r.labels.phone || CountriesDefaultInfo.labels.phone;
                $(`${n  } [data-phone-msg]`).each((e, t) => {
                    t.innerHTML = t.getAttribute("data-phone-msg").replace(/phone/i, c);
                });
                if (SHOP_PARAMS.lang.apartment != "Apartment, suite, etc. ")
                    return;
                const u = r.labels && r.labels.address2 || CountriesDefaultInfo.labels.address2;
                $(`${n  } [data-address2-msg]`).each((e, t) => {
                    t.innerHTML = t.getAttribute("data-address2-msg").replace(/Apartment, suite, etc. /i, u);
                });
            }
        }
    }),
    a.on("template_render", (e, t) => {
        t.template == "tpl_shipping_province" && a.trigger("update_labels", {
            context: "#address-form",
            country_code: $("#shipping_country_select").val()
        }),
        t.template == "tpl_billing_province" && a.trigger("update_labels", {
            context: ".checkout-billing__form",
            country_code: $("#shipping_country").val()
        }),
        t.template == "tpl_shipping_lines" && a.trigger("update_labels", {
            context: "#address-form",
            country_code: $("#shipping_country_select").val()
        });
    }),
    a.on("model-change", (e, t, n, i, r, o) => {
        t == "order.shipping_address.country_code" && a.trigger("update_labels", {
            context: "#address-form",
            country_code: n
        });
    }),
    a.on("model-change", (e, t, n, i, r, o) => {
        t == "order.billing_address.country_code" && a.trigger("update_labels", {
            context: ".checkout-billing__form",
            country_code: n
        });
    });
}),
$(() => {
    let e, a = ".checkout-address__form [name=phone]:not(:hidden)", c = "#address-form [data-form-field=phone] input:not(:hidden)";
    (
        $(a).length || $(c).length) && ((e = document.createElement("script")).src = '/pubassets/static/43acec9d-bf5d-48d7-8245-771b50f64859/country.js',
    e.onload = function () {
        const d = $("#eagle");
        d.on("model-change", (e, t, n, i, r, o) => {
            t == "order.shipping_address.country_code" && n && $(a).val() && $(a).trigger("format_phone");
        }),
        $(a).on("blur", (e) => {
            d.bindings("set")("order.shipping_address.phone", e.target.value);
        });

        function l(e) {
            e && $(".checkout__flag .checkout__flag_icon").css("background-image", `url(${  e  })`);
        }
        d.on("model-change", (e, t, n, i, r, o) => {
            let a, s;
            t == "order.shipping_address.flag_phone_area_code" && (d.bindings("set")("order.shipping_address.flag_phone_area_code", n),
            a = (MODEL.state.phone_area || {}).find((e) => e.phone_key == n) || {},
            l(a.flag),
            (s = $(c).val()).indexOf("+") > -1 ? d.bindings("set")(MODEL.state.contactType == "email_or_phone" ? "order.shipping_address.email_or_phone" : "order.shipping_address.phone", s.replace(new RegExp(`\\+${  (MODEL.state.previousSelectedArea || {}).phone_code  } ?`), `+${  a.phone_code  } `)) : d.bindings("set")(MODEL.state.contactType == "email_or_phone" ? "order.shipping_address.email_or_phone" : "order.shipping_address.phone", `+${  a.phone_code  } ${  s}`),
            setTimeout(() => {
                d.bindings("set")("state.previousSelectedArea", a);
            }, 300));
        }),
        d.on("input change", c, function (e) {
            const t = e.target.value.search(MODEL.config.rePhone) > -1;
            d.bindings("set")("state.isFlagShow", t);
            const n = new libphonenumber.AsYouType;
            n.input(e.target.value);
            const i = (n.getNumber() || {}).country || ORDER.ip_address.country_code || ORDER.shipping_address.country_code
                , r = (MODEL.state.phone_area || {}).find((e) => e.iso_code_2 == i) || {};
            l(r.flag),
            d.bindings("set")("state.previousSelectedArea", r),
            d.bindings("set")("order.shipping_address.flag_phone_area_code", r.phone_key),
            d.bindings("set")(MODEL.state.contactType == "email_or_phone" ? "order.shipping_address.email_or_phone" : "order.shipping_address.phone", e.target.value),
            MODEL.state.contactType == "email_or_phone" && (setTimeout(() => {
                d.trigger("model-change", ["order.shipping_address.email_or_phone", d.bindings("get")("order.shipping_address.email_or_phone"), window.MODEL]);
            }, 250),
            t ? $(this).removeAttr("pattern") : $(this).attr({
                pattern: $(this).data("pattern")
            }),
            $(this).toggleClass("valid-phone", t));
        }),
        $("#shipping_flag_select").on("change", () => {
            setTimeout(() => {
                $(c).trigger("validate.eagle");
            }, 250);
        });
    }
    ,
    document.body.appendChild(e)
    );
}),
$(() => {
    const h = $("#eagle");
    h.on("model-change", (e, t, n, i, r, o) => {
        if (t == "state.save_address" && h.bindings("set")("order.customer_info.save_address", n ? 1 : 0),
        t == "state.newsletter" && h.bindings("set")("order.customer_info.newsletter", n ? 1 : 0),
        t == "order.shipping_address.country_code") {
            if (!$("#shipping_country_select:visible").length)
                return;
            const a = n ? ($(`#shipping_country_select option[value=${  n  }]:first`).data("alternate-names") || "").split("#")[2] : "";
            h.bindings("set")("order.shipping_address.country", a);
        }
        if (t == "order.shipping_address.province_code") {
            if (!$("#shipping_province_select:visible").length)
                return;
            h.bindings("set")("order.shipping_address.province", i.state.province_list.length == 0 ? "ALL" : (i.state.province_list.filter((e) => e.code == n)[0] || {
                name: ""
            }).name);
        }
        t == "order.shipping_address.email" && h.bindings("set")("order.customer_info.email", n),
        t == "order.shipping_address.phone" && h.bindings("set")("order.customer_info.phone", n),
        t == "order.shipping_address.email_or_phone" && (h.bindings("set")("order.shipping_address.email", i.state.isFlagShow ? "" : n),
        h.bindings("set")("order.shipping_address.phone", i.state.isFlagShow ? n : ""),
        h.bindings("set")("order.customer_info.email", i.state.isFlagShow ? "" : n),
        h.bindings("set")("order.customer_info.phone", i.state.isFlagShow ? n : ""));
    }),
    h.on("model-change", (e, t, n, i, r, o) => {
        let a, s = i.order.shipping_address;
        if (t == "order.shipping_address.country_code" && n) {
            if (h.data("_last_shipping_params", ""),
            h.data("_last_payment_params", ""),
            h.data("_last_price_param", ""),
            !$("#shipping_phone_select").length || (a = $(`#shipping_phone_select option[data-key=${  n  }]`).attr("value")) && h.bindings("set")("order.shipping_address.phone_area_code", a),
            !$("#shipping_country_select").length)
                return;
            const d = window.Countries[s.country] || {
                    provinces: {}
                }
                , l = d.provinces
                , c = Object.keys(l);
            h.bindings("set")("state.province_list", c.map((e) => $.extend({
                name: e
            }, l[e]))),
            d.address_format && CountriesDefaultInfo.address_format.edit[d.address_format.edit].indexOf("{province}") == -1 ? (h.bindings("set")("order.shipping_address.province_code", "ALL"),
            h.bindings("set")("order.shipping_address.province", "ALL")) : (h.bindings("set")("order.shipping_address.province_code", c.length ? "" : "ALL"),
            h.bindings("set")("order.shipping_address.province", c.length ? "" : "ALL"));
        }
        t == "order.shipping_address.province_code" && n && h.data("_last_payment_params", "");
    }),
    h.on("change", ".autocomplete_field", (e) => {
        let t, n, i = e.target.value.toLowerCase();
        e.target.getAttribute("data-autocomplete-field") == "country" ? (n = $("#shipping_country_select option[data-alternate-names]").toArray().map((e) => e.getAttribute("data-alternate-names").split("#")).filter((e) => e[0].toLowerCase() == i || e[1].toLowerCase() == i || e[2].toLowerCase() == i || e[3].toLowerCase() == i)).length && (h.bindings("set")("order.shipping_address.country_code", n.length ? n[0][0] : ""),
        h.bindings("set")("order.shipping_address.country", n.length ? n[0][2] : ""),
        h.trigger("model-change", ["order.shipping_address.country_code", h.bindings("get")("order.shipping_address.country_code"), window.MODEL])) : e.target.getAttribute("data-autocomplete-field") == "province" ? (t = window.Countries[ORDER.shipping_address.country] || {
            provinces: {}
        },
        n = MODEL.state.province_list.filter((e) => e.code.toLowerCase() == i || i && e.code.toLowerCase().indexOf(i) !== -1 || e.name.toLowerCase() == i || (e.alternate_names || []).map((e) => e.toLowerCase()).indexOf(i) !== -1),
        t.address_format && CountriesDefaultInfo.address_format.edit[t.address_format.edit].indexOf("{province}") == -1 ? (h.bindings("set")("order.shipping_address.province_code", "ALL"),
        h.bindings("set")("order.shipping_address.province", "ALL")) : (n.length && h.bindings("set")("order.shipping_address.province_code", n[0].code),
        n.length && h.bindings("set")("order.shipping_address.province", n[0].name)),
        h.trigger("model-change", ["order.shipping_address.province_code", h.bindings("get")("order.shipping_address.province_code"), window.MODEL])) : (e.target && e.target.value && h.bindings("set")(`order.shipping_address.${  e.target.getAttribute("data-autocomplete-field")}`, e.target.value),
        e.target.getAttribute("data-autocomplete-field") == "phone" && setTimeout(() => {
            $(".checkout-address__form [name=phone]:not(:hidden)").trigger("format_phone");
        }, 150)),
        clearTimeout(h.data("shipping_ac_timeout")),
        h.data("shipping_ac_timeout", setTimeout(() => {
            const n = {};
            $(".autocomplete_field").each((e, t) => {
                n[t.getAttribute("data-autocomplete-field")] = t.value;
            }),
            window.sa && sa.track("checkout_autofill", {
                data: JSON.stringify(n)
            }),
            $("#ac_fields").html(template("tpl_ac_fields")()),
            $(".checkout-address__form :input").each(function () {
                $(this).val() && $(this).trigger("input");
            });
        }, 1e3));
    }),
    $("#tpl_ac_fields").length && $("#ac_fields").html(template("tpl_ac_fields")()),
    h.on("model-change", (e, t, n, i, r, o) => {
        if (t == "order.shipping_address.country_code") {
            const a = window.Countries[ORDER.shipping_address.country];
            if (!a)
                return;
            let s = CountriesDefaultInfo.address_format.edit[a.address_format.edit];
            ORDER.address_settings.name == "normal" && (s = s.replace("{lastName}{firstName}", "{lastName}").replace("{firstName}{lastName}", "{lastName}"));
            const d = s.split("_");
            $("[data-field]").removeClass((e, t) => t.split(/\s/g).filter((e) => /gap|order-|col-/g.test(e)).join(" ")).each((e, t) => {
                const n = t.getAttribute("data-field");
                $(t)[s.indexOf(`{${  n  }}`) == -1 || ORDER.address_settings[{
                    address2: "address1",
                    company: "company",
                    phone: "phone"
                }[n]] == "hidden" ? "addClass" : "removeClass"]("d-none");
            }),
            $(".name-normal")[ORDER.address_settings.name == "normal" ? "removeClass" : "addClass"]("d-none"),
            $(".name-separate")[ORDER.address_settings.name != "normal" ? "removeClass" : "addClass"]("d-none"),
            i.state.contactType != "only_phone" && ORDER.address_settings.contact_details != "single" || $("#address-form [data-field=phone]").addClass("d-none");
            let l = 1;
            d.forEach((e) => {
                const r = e.split(/(?={)/).map((e) => e.slice(1, -1));
                r.forEach((e, t) => {
                    const n = $(`[data-field=${  e  }]`).addClass(`order-${  l}`)
                        , i = {
                            1: "",
                            2: "6",
                            3: "4"
                        }[r.length];
                    i && n.addClass(`col-${  i}`),
                    r.length > 1 && t > 0 && n.addClass("gap"),
                    l++;
                });
            });
        }
    }),
    h.on("model-change", (e, t, n, i, r, o) => {
        let a, s;
        t != "order.shipping_address.country_code" || (a = window.Countries[ORDER.shipping_address.country]) && a.address_format && (s = CountriesDefaultInfo.address_format.edit[a.address_format.edit],
        $("#address-form [name=zip]").attr("required", s.indexOf("{zip}") != -1));
    }),
    h.on("model-change", (e, t, n, i, r, o) => {
        let a, s, d, l, c, u, p = i.order.shipping_address, f = i.order.checkout_settings.shipping_cpf;
        f && (a = f.countries || [],
        f.is_show && t == "order.shipping_address.country_code" && (s = n == "BR" ? "^[0-9]*$" : "^[\\s\\S]*$",
        d = (f.config_info || {})[n == "BR" ? "config_br" : "config_default"].length,
        l = n == "BR" ? "valid_number_cpf" : "valid_string_cpf",
        $("#address-form [name='extra_info.cpf']").attr({
            pattern: s,
            "data-max-length": d
        }),
        $("#address-form [name='extra_info.cpf'] ~ .tooLong").text(SHOP_PARAMS.lang.form.cpf_is_too_long.replace("255", d)),
        $("#address-form [name='extra_info.cpf'] ~ .patternMismatch").text(SHOP_PARAMS.lang.form[l]),
        a.some((e) => e.country_code == "ALL") ? ($("#address-form [data-form-field=cpf]").removeClass("d-none"),
        $("#address-form [name='extra_info.cpf']").attr({
            required: a.find((e) => e.country_code == "ALL").provinces[0].filled == "required"
        }),
        h.bindings("set")("state.isCPFShow", !0)) : a.some((e) => e.country_code == n && e.provinces.some((e) => e.province_code == "ALL")) ? ($("#address-form [data-form-field=cpf]").removeClass("d-none"),
        $("#address-form [name='extra_info.cpf']").attr({
            required: a.find((e) => e.country_code == n).provinces[0].filled == "required"
        }),
        h.bindings("set")("state.isCPFShow", !0)) : ($("#address-form [data-form-field=cpf]").addClass("d-none"),
        $("#address-form [name='extra_info.cpf']").attr({
            required: !1
        }),
        h.bindings("set")("state.isCPFShow", !1))),
        f.is_show && t == "order.shipping_address.province_code" && (c = a.find((e) => e.country_code == p.country_code) || {
            provinces: []
        },
        a.some((e) => e.country_code == "ALL") ? ($("#address-form [data-form-field=cpf]").removeClass("d-none"),
        $("#address-form [name='extra_info.cpf']").attr({
            required: a.find((e) => e.country_code == "ALL").provinces[0].filled == "required"
        }),
        h.bindings("set")("state.isCPFShow", !0)) : c.provinces.some((e) => e.province_code == "ALL") ? ($("#address-form [data-form-field=cpf]").removeClass("d-none"),
        $("#address-form [name='extra_info.cpf']").attr({
            required: c.provinces.find((e) => e.province_code == "ALL").filled == "required"
        }),
        h.bindings("set")("state.isCPFShow", !0)) : (u = c.provinces.some((e) => e.province_code == n),
        $("#address-form [data-form-field=cpf]")[u ? "removeClass" : "addClass"]("d-none"),
        $("#address-form [name='extra_info.cpf']").attr({
            required: (c.provinces.find((e) => e.province_code == n) || {}).filled == "required"
        }),
        h.bindings("set")("state.isCPFShow", u))));
    }),
    MODEL.state.stepValue == "1" && MODEL.order.customer.email && $.get("/api/customers/addresses?page=1&per_page=100").always((e) => {
        const t = e.readyState ? e.responseJSON : e
            , n = MODEL.order.shipping_address;
        t.addresses = (t.addresses || []).map((t) => (Object.keys(t).forEach((e) => {
            t[e] || (t[e] = "");
        }),
        t)),
        h.bindings("set")("state.address_book", t.addresses);
        let i = {}
            , r = ["country_code", "province_code", "address"];
        r.forEach((e) => {
            i[e] = n[e];
        }),
        i = JSON.stringify(i);
        let o, a, s = "";
        t.addresses.forEach((t) => {
            let n;
            s || (n = {},
            r.forEach((e) => {
                n[e] = t[e];
            }),
            i == JSON.stringify(n) && (s = t.id));
        }),
        s && h.bindings("set")("state.selected_id", s),
        n.province_code || (o = $("#shipping_country_select option[data-alternate-names]").toArray().map((e) => e.getAttribute("data-alternate-names").split("#")).find((e) => e.indexOf(n.country_code) > -1),
        (a = t.addresses.length == 0 ? 0 : JSON.parse(JSON.stringify(t.addresses)).filter((e) => (e.address1 = e.address1 || "",
        e.company = e.company || "",
        e.extra_info = {
            cpf: ""
        },
        e.province = "ALL",
        e.province_code = "",
        e.email_or_phone = e.email_or_phone || e.email || e.phone || (ORDER.customer || {}).email || "",
        e.email = e.email || (ORDER.customer || {}).email || "",
        ORDER.address_settings.name == "normal" && (e.last_name = e.first_name ? `${e.first_name  } ${  e.last_name}` : e.last_name),
        o || (e.country_code = "",
        e.country = "",
        h.bindings("set")("state.shippingLoading", !1)),
        e.is_default))[0]) && h.bindings("set")("order.shipping_address", a));
    }),
    h.on("click", ".checkout-address-book__btn", () => {
        h.data("_address_book_fill", 1);
        let e, t, n, i = h.find("[name=address_book]:checked").val(), r = h.bindings("get")("state.address_book").filter((e) => e.id == i)[0];
        r && (e = $("#shipping_country_select option[data-alternate-names]").toArray().map((e) => e.getAttribute("data-alternate-names").split("#")).find((e) => e.indexOf(r.country_code) > -1),
        t = $.extend({}, r),
        n = r.country_code == "GB",
        h.bindings("set")("order.shipping_address", e ? $.extend({}, ORDER.shipping_address, r) : $.extend({}, ORDER.shipping_address, r, {
            province: "ALL",
            province_code: "",
            country_code: "",
            country: ""
        })),
        h.bindings("set")("state.select_id", i),
        h.trigger("model-change", ["order.shipping_address.country_code", h.bindings("get")("order.shipping_address.country_code"), window.MODEL]),
        h.bindings("set")("order.shipping_address.province_code", !e || n ? "ALL" : t.province_code),
        h.bindings("set")("order.shipping_address.province", !e || n ? "ALL" : t.province),
        ORDER.address_settings.name == "normal" && h.bindings("set")("order.shipping_address.last_name", t.first_name ? `${t.first_name  } ${  t.last_name}` : t.last_name),
        h.trigger("model-change", ["order.shipping_address.province_code", h.bindings("get")("order.shipping_address.province_code"), window.MODEL]),
        setTimeout(() => {
            h.bindings("set")("order.shipping_address.zip", t.zip || ""),
            h.bindings("set")("order.shipping_address.phone", t.phone || ""),
            h.bindings("set")("order.shipping_address.email", t.email || (ORDER.customer || {}).email || ""),
            h.bindings("set")("order.shipping_address.email_or_phone", {
                only_phone: t.phone,
                only_email: t.email,
                email_or_phone: t.email || t.phone
            }[MODEL.state.contactType] || "");
            const e = (ORDER.shipping_address.email_or_phone || "").search(MODEL.config.rePhone) > -1;
            h.bindings("set")("state.isFlagShow", e),
            setTimeout(() => {
                $("#address-form [data-form-field=phone] input:not(:hidden)").trigger("input");
            }, 120);
        }, 100),
        MODEL.state.contactType == "email_or_phone" && setTimeout(() => {
            h.trigger("model-change", ["order.shipping_address.email_or_phone", h.bindings("get")("order.shipping_address.email_or_phone"), window.MODEL]);
        }, 250),
        setTimeout(() => {
            $("#address-form").trigger("validate.eagle"),
            h.trigger("model-change", ["order.shipping_address.zip", h.bindings("get")("order.shipping_address.zip"), window.MODEL]),
            $("#address-form [name=zip]:not(:hidden)").trigger("blur");
        }, 250),
        $("#addressBookModal").modal("hide"));
    }),
    h.on("hide.bs.modal", "#addressBookModal", () => {
        setTimeout(() => {
            h.data("_address_book_fill", 0);
        }, 1e3);
    }),
    h.on("model-change", $.debounce((e, t, n, i, r, o) => {
        const a = i.order.shipping_address
            , s = {
                country_code: a.country_code,
                province_code: a.province_code == "ALL" ? "-1" : a.province_code,
                order_token: i.order.order_token
            }
            , d = a.country_code == "GB";
        d && (s.zip = a.zip) && (s.province_code = "-1");
        const l = i.state.stepInterval.length === 3 && d && !($("#address-form [name=zip]:not(:hidden)")[0] && $("#address-form [name=zip]:not(:hidden)")[0].checkValidity());
        return s.province_code && s.country_code && !l ? i.state.stepInterval.indexOf("2") != -1 && h.data("_last_shipping_params") != JSON.stringify(s) ? (h.data("_last_shipping_params", JSON.stringify(s)),
        h.bindings("set")("state.shippingLoading", !0),
        $.get("/api/checkout/shipping-lines", s).always((e) => {
            // var t, n = e.readyState ? e.responseJSON : e;
            // h.bindings("set")("state.shippingLoading", !1),
            // h.bindings("set")("state.shippingLoaded", !0),
            // "success" == n.state && (n.data.requires_shipping ? 0 == n.data.shipping_lines.length ? (window.sa && sa.track("checkout_shipping_not_available", {
            //     data: JSON.stringify({
            //         ip_address: i.order.ip_address,
            //         country_code: i.order.shipping_address.country_code,
            //         province_code: i.order.shipping_address.province_code
            //     })
            // }),
            // d && window.sa && sa.track("checkout_uk_shipping_not_available", {
            //     create_time: new Date,
            //     zip: i.order.shipping_address.zip,
            //     source: h.data("_address_book_fill") ? "address_fill" : "user_input"
            // }),
            // i.state.shipping_lines = [],
            // i.order.shipping_line = {},
            // h.bindings("set")("state.shipping_lines", []),
            // h.bindings("set")("order.shipping_line", {
            //     id: ""
            // })) : (h.bindings("set")("state.shipping_lines", n.data.shipping_lines),
            // t = i.order.shipping_line && n.data.shipping_lines.filter(function(e) {
            //     return e.id == i.order.shipping_line.id
            // }) || [],
            // h.bindings("set")("order.shipping_line", t[0] || n.data.shipping_lines[0]),
            // h.bindings("set")("order.prices.shipping_price", i.order.shipping_line.shipping_price),
            // h.trigger("model-change", ["order.prices", h.bindings("get")("order.prices"), window.MODEL])) : (h.bindings("set")("state.shipping_lines", [{
            //     id: -1,
            //     name: SHOP_PARAMS.lang.payment_method.delivery_virtual_product
            // }]),
            // h.bindings("set")("order.shipping_line", i.state.shipping_lines[0])))
        })) : void 0 : (i.state.shipping_lines = [],
        i.order.shipping_line = {},
        h.bindings("set")("state.shipping_lines", []),
        h.bindings("set")("order.shipping_line", {
            id: ""
        }),
        h.bindings("set")("state.shippingLoaded", !1),
        void (l && h.bindings("set")("state.shippingLoading", !1)));
    }, 100)),
    ["contact_information_single", "contact_information_normal", "shipping_method_three_step"].indexOf(`${ORDER.step  }_${  ORDER.checkout_page_type}`) !== -1 && h.trigger("model-change", ["order.shipping_address.province_code", h.bindings("get")("order.shipping_address.province_code"), window.MODEL]),
    h.on("change", "[name=shipping_line]", () => {
        const e = MODEL.state.shipping_lines
            , t = h.find("[name=shipping_line]:checked").val()
            , n = e.filter((e) => e.id == t)[0];
        h.bindings("set")("order.shipping_line", n);
    }),
    h.on("model-change", (e, t, n, i) => {
        let r;
        (t == "order.shipping_address.email" && h.find("[name=contact_email].invalid").length == 0 || t == "order.shipping_address.email_or_phone" && h.find("[name=email_or_phone].invalid").length == 0) && i.state.stepValue === "1" && (r = JSON.parse(JSON.stringify(i.order.shipping_address)),
        ORDER.shipping_address.extra_info && !i.state.isCPFShow && (r.extra_info = null),
        i.state.isCPFShow && (ORDER.shipping_address.extra_info || {}).cpf == "" && (r.extra_info = JSON.stringify({})),
        clearTimeout(h.data("presave_timeout")),
        h.data("presave_timeout", setTimeout(() => {
            let e, t;
            i.order.address_settings.contact_details == "single" && (e = i.state.phone_area.find((e) => e.phone_key == r.phone_area_code) || {},
            t = i.state.phone_area.find((e) => e.phone_key == r.flag_phone_area_code) || {},
            r.phone && r.phone.indexOf("+") == -1 && e.phone_code && (r.phone = `+${  e.phone_code  } ${  r.phone}`),
            r.email_or_phone && r.email_or_phone.indexOf("+") == -1 && r.email_or_phone.indexOf("@") == -1 && t.phone_code && (r.email_or_phone = `+${  t.phone_code  } ${  r.email_or_phone}`)),
            $.ajax({
                type: "post",
                url: "/api/checkout/order/presave",
                data: {
                    order_token: i.order.id,
                    shipping_address: r
                },
                silent: !0,
                dataType: "json"
            });
        }, 200)));
    }),
    h.on("model-change", (e, t, n, i, r, o) => {
        let a, s;
        t == "order.shipping_address.country_code" && (a = n == "GB" ? MODEL.config.reZipGb : MODEL.config.reZip,
        s = ["GB", "US"].indexOf(n) > -1 ? SHOP_PARAMS.lang.form.enter_correct_postal_code.replace("{{area}}", ORDER.shipping_address.country) : SHOP_PARAMS.lang.form.invalid_characters,
        $("#address-form [name='zip']").attr({
            pattern: a
        }),
        $("#address-form [name='zip']~.patternMismatch").attr({
            "data-zip-msg": s
        }),
        $("#address-form [name='zip']~.patternMismatch").text(s),
        ORDER.shipping_address.country_code != "US" && ORDER.shipping_address.zip && $("#address-form [name='zip']").trigger("validate.eagle")),
        t == "order.shipping_address.province_code" && ORDER.shipping_address.country_code == "US" && (s = SHOP_PARAMS.lang.form.enter_correct_postal_code.replace("{{area}}", `${ORDER.shipping_address.province  }, ${  ORDER.shipping_address.country}`),
        $("#address-form [name='zip']~.patternMismatch").attr({
            "data-zip-msg": s
        }),
        $("#address-form [name='zip']~.patternMismatch").text(s),
        ORDER.shipping_address.zip && $("#address-form [name='zip']").trigger("validate.eagle"));
    }),
    $("#checkout-form").on("submit", (e) => (e.preventDefault(),
    !1)),
    h.on("input change", ".checkout-instruction__textarea", $.debounce(function (e) {
        $(this).attr("rows", e.target.value ? 3 : 1);
    }, 100));
    const e = $("#shipping_country_select option:not(:disabled)");
    e.length != 1 || ORDER.shipping_address.country_code || (h.bindings("set")("order.shipping_address.country_code", e.val()),
    h.trigger("model-change", ["order.shipping_address.country_code", e.val(), MODEL])),
    h.on("input change", "#address-form [name=contact_email]", function (e) {
        $(this)[0].checkValidity() && $(this).trigger("validate.eagle");
    }),
    h.on("blur", "#address-form [name=zip]", (e) => {
        ORDER.shipping_address.country_code == "GB" && h.find("[name=zip].patternMismatch").length > 0 && window.sa && sa.track("checkout_uk_zip_invalid", {
            create_time: new Date,
            zip: model.order.shipping_address.zip
        });
    });
});
var model = window.MODEL
    , $eagle = $("#eagle")
    , fixForm = function () {
        model.order.shipping_address.city || (model.order.shipping_address.city = "");
        let e, t, n = "string:";
        (model.order.shipping_address.city || "").indexOf(n) == 0 && model.order.shipping_address.city != n && (model.order.shipping_address.city = (model.order.shipping_address.city || "").replace(n, "")),
        !ORDER.shipping_address.country || (e = window.Countries[ORDER.shipping_address.country]) && e.address_format && (t = CountriesDefaultInfo.address_format.edit[e.address_format.edit],
        model.order.shipping_address.zip = t.indexOf("{zip}") != -1 ? ORDER.shipping_address.zip : "00000");
    };
$.handleContactModel = function () {
    if (fixForm(),
    $("#address-form").trigger("validate.eagle", {
        phone_format: !0
    }) && $("#address-form .invalid:visible").length)
        return $("#address-form .invalid:visible").focus(),
        $.loading.hide(),
        !1;
    model.order.customer_info || (model.order.customer_info = {}),
    model.order.customer && model.order.customer.email ? model.order.customer_info.email = model.order.customer.email : model.order.customer_info.email = model.order.shipping_address.email,
    model.order.address_settings.name === "normal" && (model.order.shipping_address.first_name = ""),
    model.order.address_settings.address1 === "hidden" && (model.order.shipping_address.address1 = ""),
    model.order.address_settings.company === "hidden" && (model.order.shipping_address.company = "");
    const e = model.order.shipping_address.country_code ? ($(`#shipping_country_select option[value=${  model.order.shipping_address.country_code  }]:first`).data("alternate-names") || "").split("#")[2] : "";
    if (model.order.shipping_address.country != e)
        return $.loading.hide(),
        $("#address-form #shipping_country_select").focus(),
        !1;
    model.state.contactType == "only_email" && model.order.address_settings.contact_details == "single" || model.state.contactType == "email_or_phone" && !model.state.isFlagShow ? model.order.shipping_address.phone = "" : (model.state.contactType == "only_phone" && model.order.address_settings.contact_details == "single" || model.state.contactType == "email_or_phone" && model.state.isFlagShow) && (model.order.shipping_address.email = "");
    const t = (model.state.address_book || []).filter((e) => e.id == model.order.shipping_address.id)[0];
    model.order.shipping_address.id && t && ["email", "country", "country_code", "province", "province_code", "area", "city", "address", "address1", "zip"].forEach((e) => {
        (t[e] || "") != (model.order.shipping_address[e] || "") && (model.order.shipping_address.id = "",
        model.order.shipping_address.is_default = !1);
    });
    let n, i, r = {};
    return ["order_token", "shipping_address", "customer_info", "prices"].forEach((e) => {
        r[e] = JSON.parse(JSON.stringify(model.order[e]));
    }),
    ORDER.shipping_address.extra_info && !model.state.isCPFShow && (r.shipping_address.extra_info = null),
    model.state.isCPFShow && (ORDER.shipping_address.extra_info || {}).cpf == "" && (r.shipping_address.extra_info = {}),
    model.order.address_settings.contact_details == "single" && (n = model.state.phone_area.find((e) => e.phone_key == ORDER.shipping_address.phone_area_code) || {},
    r.shipping_address.phone && r.shipping_address.phone.indexOf("+") == -1 && n.phone_code && (r.shipping_address.phone = `+${  n.phone_code  } ${  r.shipping_address.phone}`),
    i = model.state.phone_area.find((e) => e.phone_key == r.shipping_address.flag_phone_area_code) || {},
    r.shipping_address.email_or_phone && r.shipping_address.email_or_phone.indexOf("+") == -1 && r.shipping_address.email_or_phone.indexOf("@") == -1 && i.phone_code && (r.shipping_address.email_or_phone = `+${  i.phone_code  } ${  r.shipping_address.email_or_phone}`)),
    r;
}
,
$.handleShippingModel = function () {
    if (fixForm(),
    !model.order.shipping_line.id) {
        const e = $(".checkout-shipping-line__invalid").html();
        return e && $.toast.show({
            content: e
        }),
        $.loading.hide(),
        !1;
    }
    model.order.customer_info.note = $(".checkout-instruction__textarea").val();
    const t = {};
    return ["order_token", "shipping_line", "prices", "customer_info"].forEach((e) => {
        t[e] = model.order[e];
    }),
    t;
}
,
$.handlePaymentModel = function () {
    let e;
    if (fixForm(),
    !model.order.shipping_line.id)
        return (e = $(".checkout-shipping-line__invalid").html()) && $.toast.show({
            content: e
        }),
        $.loading.hide(),
        !1;
    if (!model.order.payment_line.id)
        return (e = $(".payment-method__invalid").html()) && $.toast.show({
            content: e
        }),
        $.loading.hide(),
        !1;
    if (model.order.use_shipping_address == "0" && $("#billing-form").trigger("validate.eagle") && $("#billing-form .invalid").length)
        return $("#billing-form .invalid").focus(),
        $.loading.hide(),
        !1;
    if ($("#credit-form:visible").trigger("validate.eagle") && $("#credit-form:visible .invalid").length)
        return $("#credit-form:visible .invalid").focus(),
        $.loading.hide(),
        !1;
    model.order.use_shipping_address == "1" && (model.order.billing_address = $.extend(!0, {}, model.order.shipping_address)),
    $("#credit-form").serializeArray().forEach((e) => {
        if (e.name == "card_date") {
            const t = e.value.split("/");
            return model.order.card_info.card_month = t[0],
            model.order.card_info.card_year = t[1],
            !1;
        }
        if (e.name == "card_number")
            return model.order.card_info.card_number = e.value.replace(/\s|\D/g, ""),
            !1;
        model.order.card_info[e.name] = e.value;
    });
    const t = {
        risk_control_info: [{
            type: "forter",
            forter_token_cookie: $.getCookie("forterToken")
        }]
    };
    return ["order_token", "payment_line", "card_info", "use_shipping_address", "billing_address"].forEach((e) => {
        t[e] = model.order[e];
    }),
    t;
}
,
$(() => {
    let u, n, i, o = $("#eagle"), a = window.MODEL;
    ORDER.order_token && ($(".payment-method__credit-img-list img").on("load", () => {
        const e = $(".payment-method__credit-img-list");
        e.height() > 44 && e.addClass("payment-method__credit-img-list_wrapped");
    }),
    $.loadScript = function (e, t, n, i) {
        if (e())
            return i();
        let r;
        o.bindings("set")("state.pendings", a.state.pendings + 1),
        $(window).one(`${t  }-sdk-loaded`, () => {
            o.bindings("set")("state.pendings", a.state.pendings - 1),
            i();
        }),
        document.getElementById(`${t  }-sdk`) || ((r = document.createElement("script")).id = `${t  }-sdk`,
        r.src = n,
        r.setAttribute("onload", `window.dispatchEvent(new CustomEvent('${  t  }-sdk-loaded'))`),
        r.setAttribute("onerror", `window.sa && sa.track('load_sdk_error',{name:'${  t  }'})`),
        document.getElementsByTagName("head")[0].appendChild(r));
    }
    ,
    o.on("model-update", (e, r, t) => {
        if ((t == "order.prices" || t === "order.shipping_address.zip" || t == "order.shipping_address.country_code") && r.state.stepInterval.indexOf("3") != -1) {
            if (!r.order.shipping_line.id || !r.order.shipping_address.province_code || !r.order.shipping_address.country_code)
                return r.order.payment_lines = [],
                r.order.payment_line = {
                    id: ""
                },
                o.bindings("set")("order.payment_lines", []),
                void o.bindings("set")("order.payment_line", {
                    id: ""
                });
            const n = {
                    currency_code: r.order.currency_code,
                    total_price: r.order.prices.total_price,
                    shipping_line_id: r.order.shipping_line.id,
                    country_code: r.order.shipping_address.country_code,
                    zip: r.order.shipping_address.zip
                }
                , i = JSON.stringify(n);
            if (o.data("_last_payment_params") == i)
                return;
            o.trigger("select.card_info"),
            o.data("_last_payment_params", i),
            $.get("/api/checkout/payments", n).always((e) => {
                const t = e.readyState ? e.responseJSON : e
                    , n = t.state == "success" ? t.data : [];
                o.bindings("set")("order.payment_lines", n);
                const i = n.filter((e) => e.name == r.order.payment_line.name);
                o.bindings("set")("order.payment_line", i[0] || n[0] || {
                    id: ""
                });
            });
        }
    }),
    o.on("model-update", (e, t, n) => {
        if (ORDER.step != "checkout_result" && n == "order.payment_line") {
            if (ORDER.payment_line && ORDER.payment_line.id || (ORDER.payment_line = (t.order.payment_lines || []).filter((e) => e.name == ORDER.payment_line.name)[0] || {
                id: ""
            }),
            !ORDER.payment_line || !ORDER.payment_line.id)
                return;
            setTimeout(() => {
                const e = ORDER.payment_line.channel || ORDER.payment_line.payment_channel;
                o.find(".checkout-footer__wrapper")[e == "paypal" ? "hide" : "show"](),
                $(".payment-paypal-container")[e != "paypal" ? "hide" : "show"](),
                o.bindings("set")("order.use_shipping_address", e == "paypal" || e == "pingpong" ? "1" : ORDER.use_shipping_address),
                $(document.body).trigger("paymentmethodchanged", {
                    channel: e
                }).attr("data-cur-channel", e);
            }, 200);
        }
    }),
    o.trigger("model-update", [window.MODEL, "order.payment_line", o.bindings("get")("order.payment_line")]),
    $(document.body).on("select.card_info", (e, t) => {
        ORDER.payment_line.payment_method == "credit_card" && setTimeout(() => {
            const n = $("#credit-form");
            n.serializeArray().forEach((e) => {
                const t = n.find(`[name=${  e.name  }]`);
                a.state.card_info[e.name] ? t.addClass("has-content") : t.removeClass("has-content"),
                t.val(a.state.card_info[e.name]);
            });
        }, 800);
    }),
    o.on("click", ".payment-method__item:not(.payment-method__item_selected):not(:has(.payment-method__mask))", (e) => {
        const t = e.currentTarget.getAttribute("data-name")
            , n = ORDER.payment_lines.filter((e) => e.name == t)[0];
        window.sa && sa.track("select_card_methods", {
            card_method: t
        }),
        o.bindings("set")("order.payment_line", n),
        o.trigger("select.card_info");
    }),
    o.on("keyup", "#credit_holder_date", function (e) {
        const t = this.value.replace(/[^\d\/]/g, "")
            , n = e.keyCode;
        t.length == 2 && n != 8 && (this.value = `${t  }/`),
        t.length == 2 && n == 8 && (this.value = t.substr(0, 1)),
        t.length < 5 && t.length > 2 && (this.value = t.replace(/\/\//g, "/")),
        t.length < 2 && (this.value = t.replace(/[^\d\/]/g, "")),
        t.length >= 5 && (this.value = t.substr(0, 5)),
        t.length == 5 && [37, 39].indexOf(n) < 0 && $("#credit_card_code").focus(),
        $(this).toggleClass("invalidCreditDate", !$.validDate(t));
    }),
    o.on("click", "#stripe_form_btn", (e) => {
        e.stopPropagation();
    }),
    o.keydown((e) => {
        if (e.keyCode == 13)
            return !1;
    }),
    u = function (e, t) {
        return (Array.isArray(t) ? i : n)(e, t);
    }
    ,
    n = function (e, t) {
        return t instanceof RegExp ? t.test(e) : (t = t.toString(),
        e.substr(0, t.length) === t);
    }
    ,
    i = function (e, t) {
        const n = t[0]
            , i = t[1]
            , r = n.toString().length
            , o = parseInt(e.substr(0, r));
        return n <= o && o <= i;
    }
    ,
    o.on("input change", "[name=card_first_name],[name=card_last_name],[name=card_date],[name=card_code],[name=card_number],[name=instalments_plans]", (e) => {
        o.bindings("set")(`state.card_info.${  e.target.name}`, e.target.value);
    }),
    o.on("focus input blur", "#credit_card_number", function (e) {
        let t, n, i, r, o, a, s, d, l = e.target.value && (t = e.target.value,
            n = t.toString().replace(/\D/g, "").substr(0, 6),
            i = [],
            CreditCardTypes.forEach((t) => {
                t.patterns.forEach((e) => {
                    u(n, e) && i.unshift(t.type);
                });
            }),
            i[0] || ""), c = CreditCardTypes.filter((e) => l == e.type)[0] || {};
        c.lengths ? (r = c.lengths,
        o = c.gaps.length,
        a = r[0] + o,
        c.gaps.some((e) => r.indexOf(e) != -1) && --a,
        s = r[r.length - 1] + o,
        $(this).attr({
            minlength: a,
            maxlength: s,
            pattern: `^[\\d\\s]{${  a  },${  s  }}$`
        })) : $(this).attr({
            minlength: 6,
            maxlength: 24,
            pattern: "^[\\d\\s]{6,24}$"
        }),
        c.code ? (d = c.code.size,
        $("#credit_card_code").attr({
            minlength: d,
            maxlength: d,
            pattern: `^[\\d]{${  d  }}$`
        })) : $("#credit_card_code").attr({
            minlength: 3,
            maxlength: 3,
            pattern: "^[\\d]{3}$"
        }),
        e.target.value = function (e, t) {
            const n = CreditCardTypes.filter((e) => t == e.type)[0];
            if (n) {
                for (var i = [].concat(0, n.gaps, e.length), r = [], o = 0; i[o] < e.length; o++) {
                    const a = i[o]
                        , s = Math.min(i[o + 1], e.length);
                    r.push(e.substring(a, s));
                }
                return r.join(" ");
            }
            return e;
        }(e.target.value.replace(/\s|\D/g, ""), l),
        $(this).hasClass("valueMissing") ? $("#credit_card_icon").attr("src", `${window.PARAMETER.image_domain  }oss/operation/ea2a598d5d208fb777800b7439721f72.png`) : $("#credit_card_icon").attr("src", window.PARAMETER.image_domain + (c.icon || "oss/operation/ea8ee37a46bea7d2180006ec4bc78100.png"));
    }));
}),
$(() => {
    const c = $("#eagle");
    c.bindings("set")("order.billing_address", $.extend(!0, {}, ORDER.shipping_address)),
    c.on("model-change", (e, t, n, i, r, o) => {
        let a;
        t == "order.use_shipping_address" && window.sa && sa.track("checkout_select_billing_address", {
            create_time: new Date,
            use_shipping_address: n
        }),
        t == "order.use_shipping_address" && n == "0" && c.trigger("model-change", ["order.billing_address.country_code", c.bindings("get")("order.billing_address.country_code"), window.MODEL]),
        t == "order.use_shipping_address" && n == "1" && c.bindings("set")("order.billing_address", $.extend(!0, {}, ORDER.shipping_address)),
        t == "order.billing_address.country_code" && n && (a = $(`#shipping_country option[value=${  n  }]`).text(),
        c.bindings("set")("order.billing_address.country", a),
        c.bindings("set")("order.billing_address.province_code", ""),
        c.bindings("set")("order.billing_address.province", "")),
        t == "order.billing_address.province_code" && c.bindings("set")("order.billing_address.province", (i.state.billing_province_list.filter((e) => e.code == n)[0] || {
            name: ""
        }).name);
    }),
    c.on("model-change", (e, t, n, i, r, o) => {
        let a, s, d, l = i.order.billing_address;
        t == "order.billing_address.country_code" && n && (a = window.Countries[l.country] || {
            provinces: {}
        },
        s = a.provinces,
        d = Object.keys(s),
        c.bindings("set")("state.billing_province_list", d.map((e) => $.extend({
            name: e
        }, s[e]))),
        a.address_format && CountriesDefaultInfo.address_format.edit[a.address_format.edit].indexOf("{province}") == -1 ? (c.bindings("set")("order.billing_address.province_code", "ALL"),
        c.bindings("set")("order.billing_address.province", "ALL")) : (c.bindings("set")("order.billing_address.province_code", d.length ? "" : "ALL"),
        c.bindings("set")("order.billing_address.province", d.length ? "" : "ALL")));
    });
}),
$(() => {
    const a = $("#eagle");
    a.on("input", "[name=coupon_code]", (e) => {
        a.bindings("set")("state.discount_code_temp", e.target.value),
        a.bindings("set")("state.discount_code_status", "success"),
        a.bindings("set")("state.discount_code_message", "");
    }),
    a.on("focus", "[name=coupon_code]", (e) => {
        $(".coupon__message").hide();
    }),
    a.on("blur", "[name=coupon_code]", (e) => {
        $(".coupon__message").show();
    }),
    a.on("click", ".coupon__apply-btn,.coupon__close,.coupon__code-remove", (e) => {
        $target = $(e.target);
        const i = !$target.is(".coupon__close")
            , r = $target.is(".coupon__code-remove")
            , t = {
                discount_code: r ? $target.attr("data-coupon") : MODEL.state.discount_code_temp,
                order_token: ORDER.order_token,
                shipping_address: MODEL.order.shipping_address,
                shipping_line: MODEL.order.shipping_line,
                use_discount_code: 1,
                discount_code_enable: !r && i
            };
        // $.ajax({
        //     type: "POST",
        //     url: "/api/checkout/price" + (MODEL.state.discount_code_plus ? "s" : ""),
        //     data: JSON.stringify(t),
        //     contentType: "application/json",
        //     dataType: "json"
        // }).always(function (e) {
        //     var t, n = e.readyState ? e.responseJSON : e;
        //     a.bindings("set")("state.discount_code_status", "success" == n.state), "success" == n.state ? (a.bindings("set")("order.prices", n.data.prices), t = (n.data.discount_applications.map(function (e) {
        //         return e.code
        //     }) || []).filter(function (e) {
        //         return e && e.trim()
        //     }).join(","), a.bindings("set")("order.discount_code", i || r ? t : ""), a.bindings("set")("order.discount_applications", n.data.discount_applications), a.bindings("set")("state.discount_code_message", i ? n.message : ""), a.bindings("set")("state.discount_code_temp", !MODEL.state.discount_code_plus && i ? t : ""), $target.is(".coupon__apply-btn") && t && window.sa && sa.track("checkout_coupon_apply", {
        //         data: JSON.stringify({
        //             discount_code: t
        //         })
        //     }), $target.is(".coupon__close") && window.sa && sa.track("checkout_coupon_close", {}), clearTimeout($(".coupon__message").data("_timeout")), MODEL.state.discount_code_plus && $(".coupon__message").data("_timeout", setTimeout(function () {
        //         a.bindings("set")("state.discount_code_message", "")
        //     }, 2e3))) : a.bindings("set")("state.discount_code_message", n.message)
        // })
    }),
    a.on("model-update", $.debounce((e, t, n, i) => {
        let r, o = MODEL.order.shipping_address;
        o.province_code && o.country_code && (r = JSON.stringify({
            discount_code: t.order.discount_code,
            order_token: ORDER.order_token,
            shipping_address: {
                country_code: o.country_code,
                province_code: o.province_code
            },
            shipping_line: MODEL.order.shipping_line,
            use_discount_code: 0
        }),
        t.state.stepValue != "3" && t.state.stepValue != "4" && a.data("_last_price_param") != r && (a.data("_last_price_param", r)// ,$.ajax({
        //     type: "POST",
        //     url: "/api/checkout/price",
        //     data: r,
        //     contentType: "application/json",
        //     dataType: "json"
        // }).always(function (e) {
        //     var t = e.readyState ? e.responseJSON : e;
        //     "success" == t.state && a.bindings("set")("order.prices", t.data.prices)
        // })
        ));
    }, 100)),
    a.on("template_render", (e, t) => {
        t.template == "tpl_prices" && $(document).trigger("dj.common.checkout.change");
    });
});
var model = window.MODEL;
$(() => {
    const i = $("#eagle");
    ORDER.order_token && ($.submitShipping = function (e) {
        try {
            const event = new Event('submitForm');
            window.dispatchEvent(new CustomEvent('submitForm'));
        } catch (error) {
            const event2 = document.createEvent('HTMLEvents');
            event2.initEvent('submitForm', false, true);
            window.dispatchEvent(event2);
        }
        // var t = "1" === model.state.stepValue ? "/api/checkout/shipping-address" : "/api/checkout/shipping-lines";
        // $.loading.show(),
        // $.trackStep(),
        // $.ajax({
        //     type: "POST",
        //     url: t,
        //     contentType: "application/json",
        //     data: JSON.stringify(e),
        //     dataType: "json"
        // }).always(function(e) {
        //     if (302 != e.status) {
        //         var t = (e.readyState ? e.responseJSON : e) || {};
        //         if ("success" == t.state)
        //             return t.data && t.data.except_notification && t.data.except_notification.code ? ("shipping_not_available" == t.data.except_notification.code && (window.sa && sa.track("checkout_shipping_not_available", {
        //                 data: JSON.stringify({
        //                     ip_address: model.order.ip_address,
        //                     country_code: model.order.shipping_address.country_code,
        //                     province_code: model.order.shipping_address.province_code
        //                 })
        //             }),
        //             "GB" == model.order.shipping_address.country_code && window.sa && sa.track("checkout_uk_shipping_not_available", {
        //                 create_time: new Date,
        //                 zip: model.order.shipping_address.zip
        //             })),
        //             $.loading.hide(),
        //             i.bindings("set")("order.except_notification", t.data.except_notification),
        //             !1) : (window.safeHref = "/checkout/" + model.order.order_token + "?step=" + ("1" === model.state.stepValue ? "shipping_method" : "payment_method"),
        //             !0);
        //         window.safeHref = "/submit_error?error_code=" + (t.state || "")
        //     } else
        //         window.safeHref = jqXHR.getResponseHeader("X-Redirect") || jqXHR.getResponseHeader("Location")
        // })
    }
    ,
    $.submitOrder = function (e, n) {
        const t = model.order.checkout_page_type === "single" ? "/api/checkout/order/complete" : "/api/checkout/order/place";
        $.loading.show(),
        $.trackStep(),
        $.ajax({
            type: "POST",
            url: t,
            contentType: "application/json",
            data: JSON.stringify(e),
            dataType: "json"
        }).always((e) => {
            if (e.status != 302) {
                const t = e.readyState ? e.responseJSON : e;
                if (t.state == "success")
                    return t.data.except_notification.code ? ($.loading.hide(),
                    i.bindings("set")("order.except_notification", t.data.except_notification),
                    !1) : (model.order.checkout_page_type === "single" ? typeof n === "function" && n() : window.safeHref = `/${  model.order.order_treck  }/checkouts/${  model.order.order_token  }?step=payment_method`,
                    !0);
                window.safeHref = `/submit_error?error_code=${  t.state}`;
            } else
                window.safeHref = jqXHR.getResponseHeader("X-Redirect") || jqXHR.getResponseHeader("Location");
        });
    }
    ,
    $.submitPayment = function (e) {
        if (typeof e === "object" && document.getElementById("recaptcha"))
            return i.data("submit_params", e),
            void (window.grecaptcha ? grecaptcha.execute() : window.sa && sa.track("grecaptcha_error", {}));
        typeof e !== "string" && document.getElementById("recaptcha") ? window.sa && sa.track("submitpayment_invalid_call", {}) : (typeof e === "string" && document.getElementById("recaptcha") && (e = $.extend({}, i.data("submit_params"), {
            recaptcha_response: e
        })),
        i.data("submit_params", !1),
        $.loading.show(),
        $.trackStep(),
        $.ajax({
            type: "POST",
            url: "/api/checkout/payments/pay",
            contentType: "application/json",
            data: JSON.stringify(e),
            dataType: "json"
        }).always((e) => {
            if (e.status != 302) {
                const t = e.readyState ? e.responseJSON : e;
                if ($.loading.hide(),
                t.state == "jump_to_order_detail")
                    return $.loading.show(),
                    void (window.safeHref = `/order/${  model.order.order_token}`);
                if (t.state == "success" && t.data.except_notification.code)
                    i.bindings("set")("order.except_notification", t.data.except_notification);
                else {
                    if (t.state == "pay_failed")
                        return $.loading.show(),
                        void (window.safeHref = `/${  model.order.order_treck  }/checkouts/${  model.order.order_token}`);
                    t.data && t.data.result && t.data.result.redirect_url ? t.data.result.redirect_type == "newwindow" ? ($.loading.show(),
                    window.open(t.data.result.redirect_url)) : t.data.result.redirect_type == "redirect" ? ($.loading.show(),
                    location.href = t.data.result.redirect_url) : ($("#modal-iframe-dlg").modal("show"),
                    $(".modal-backdrop").hide(),
                    $("#modal-iframe").attr("src", t.data.result.redirect_url)) : t.data && t.data.result && t.data.result.redirect_type == "form" ? function () {
                        $.loading.show();
                        const e = document.createElement("div");
                        e.innerHTML = t.data.result.form,
                        document.body.appendChild(e),
                        e.getElementsByTagName("form")[0] && e.getElementsByTagName("form")[0].submit();
                    }() : ($.loading.show(),
                    window.safeHref = `/${  model.order.order_treck  }/checkouts/${  model.order.order_token  }?step=checkout_result`);
                }
            } else
                window.safeHref = jqXHR.getResponseHeader("X-Redirect") || jqXHR.getResponseHeader("Location");
        }));
    }
    ,
    $.submit = function (e) {
        const t = ["pacypay", "photon", "useepay", "pingpong"].indexOf(ORDER.payment_line.name) == -1 ? {} : {
            browser_info: {
                java_enabled: navigator.javaEnabled() ? 1 : 0,
                color_depth: screen.colorDepth,
                screen_height: screen.height,
                screen_width: screen.width,
                time_zone_offset: (new Date).getTimezoneOffset()
            }
        };
        if (model.state.stepInterval.length === 3) {
            if (model.contactModel = $.handleContactModel(),
            !model.contactModel)
                return !1;
            if (model.shippingModel = $.handleShippingModel(),
            model.paymentModel = $.handlePaymentModel(),
            !model.paymentModel)
                return $.loading.hide(),
                !1;
            model.paymentModel = $.extend(!0, model.paymentModel, t, e),
            model.contactModel && model.shippingModel && !$.isEmptyObject(model.paymentModel) && $.submitOrder($.extend({}, model.contactModel, model.shippingModel, model.paymentModel), () => {
                $.submitPayment(model.paymentModel);
            });
        } else if (model.state.stepInterval.length === 2) {
            if (model.contactModel = $.handleContactModel(),
            !model.contactModel)
                return !1;
            model.shippingModel = $.handleShippingModel(),
            model.contactModel && model.shippingModel && $.submitOrder($.extend({}, model.contactModel, model.shippingModel));
        } else if (model.state.stepValue === "1")
            model.contactModel = $.handleContactModel(),
            model.contactModel && $.submitShipping(model.contactModel);
        else if (model.state.stepValue === "2")
            model.shippingModel = $.handleShippingModel(),
            model.shippingModel && $.submitShipping(model.shippingModel);
        else {
            if (model.paymentModel = $.handlePaymentModel(),
            !model.paymentModel)
                return $.loading.hide(),
                !1;
            model.paymentModel = $.extend(!0, model.paymentModel, t, e),
            $.submitPayment(model.paymentModel);
        }
    }
    ,
    $.trackStep = function () {
        const e = $(".checkout-footer__btn");
        if (!e.data("_step_tracked")) {
            e.data("_step_tracked", 1);
            try {
                model.state.stepInterval.indexOf("1") != -1 && $(document.body).trigger("dj.checkoutStepAddress", model.order);
            } catch (e) { }
            try {
                model.state.stepInterval.indexOf("2") != -1 && $(document.body).trigger("dj.addShippingMethod", model.order);
            } catch (e) { }
            try {
                model.state.stepInterval.indexOf("3") != -1 && ($(document.body).trigger("dj.checkoutStepPayment", model.order),
                ORDER.payment_line.name != "paypal" && ORDER.use_shipping_address == "0" && window.sa && sa.track("checkout_billing_address", {
                    create_time: new Date,
                    country_code: ORDER.billing_address.country_code,
                    province_code: ORDER.billing_address.province_code
                }));
            } catch (e) { }
        }
    }
    ,
    i.on("click", ".checkout-footer__wrapper", () => {
        $.loading.show(),
        $.submit();
    }),
    i.on("model-update", $.debounce((e, t) => {
        t.state.pendings == 0 && ~location.href.indexOf("except_code=checkout_address_invalid") && ~location.href.indexOf("step=contact_information") && t.order.refer_info.pay_method == "paypal" && !i.data("_auto_submit") && (i.data("_auto_submit", 1),
        $(".checkout-footer__btn").click(),
        setTimeout(() => {
            const e = t.state.contactType == "only_phone" ? "#address-form .invalid:visible:first" : "#address-form .invalid:visible:last";
            $(e).length && $("html, body").animate({
                scrollTop: $(e).focus().offset().top - 25
            }, 1e3);
        }, 250));
    }, 100)),
    i.on("model-update", (e, t) => {
        t.order.except_notification && t.order.except_notification.code && $("#exceptionModal").modal("show");
    }).trigger("model-update", [window.MODEL, "order.except_notification", i.bindings("get")("order.except_notification")]));
}),
$(() => {
    const g = $("#eagle")
        , _ = $(".checkout-address__form input[name=address]:not(:hidden)")
        , e = window.PREFERED_AUTOCOMPLETE_TYPE;
    _.length && e === "loqate" && autocomplete({
        input: _[0],
        fetch (n, e, i) {
            n = n.toLowerCase();
            const t = g.data("_auto_complete");
            t && t.abort(),
            n && g.data("_auto_complete", $.ajax({
                type: "GET",
                url: "/api/loqate/address/find",
                data: {
                    text: n,
                    countries: ORDER.shipping_address.country_code && ORDER.shipping_address.country_code.toUpperCase() || ORDER.ip_address.country_code,
                    language: document.documentElement.lang || "en-US",
                    container: e
                },
                success (e) {
                    const t = ((e || {}).items || []).filter((e) => e.Text != "").map((e) => ({
                        label: e.Text && `${e.Text.replace(new RegExp(n.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&"), "gi"), "<span style='font-weight: 500; color: #333333;'>$&</span>")  }<span style="color: #6b6b6b;"> ${  e.Description  }</span>`,
                        container: e.Id,
                        text: e.Text,
                        isAddress: e.Type === "Address"
                    }));
                    i(t);
                }
            }));
        },
        onSelect (f, h, m, e) {
            f.isAddress ? $.get("/api/loqate/address/retrieve", {
                id: f.container,
                countries: ORDER.shipping_address.country_code && ORDER.shipping_address.country_code.toUpperCase() || ORDER.ip_address.country_code
            }).always((e) => {
                m(),
                _.value = f.label;
                let t, n, i, r, o, a, s, d, l, c, u, p = e && e.Items || [];
                p.length && (t = p.find((e) => e.Language == "ENG") || p[0] || {},
                n = window.Countries[ORDER.shipping_address.country],
                i = n && CountriesDefaultInfo.address_format.edit[n.address_format.edit] || "",
                r = t.CountryIso2 == "US" ? (t.PostalCode || "").split("-")[0] : t.PostalCode,
                o = t.City,
                a = (["IE", "IT", "HK"].indexOf(t.CountryIso2) > -1 ? t.ProvinceCode : `${t.CountryIso2  }-${  t.ProvinceCode}`) || "",
                s = MODEL.state.province_list.filter((e) => e.code == a),
                d = $("#shipping_province_select option").toArray().map((e) => (e.getAttribute("data-alternate-names") || "").split("#")),
                l = [],
                s.length || (l = d.filter((e) => e.indexOf(t.Province) > 0 || t.ProvinceCode && e.indexOf(t.ProvinceCode) > 0),
                a = l.length && l[0][0] || ""),
                c = t.Line4 || (t.Line3 ? `${t.Line1  } ${  t.Line2}` : t.Line1) || $(h).val(),
                u = t.Line4 ? `${t.Line3  } ${  t.Line4}` : t.Line3 ? t.Line3 : t.Line2,
                window.sa && sa.track("checkout_loqate_autocomplete", {
                    data: JSON.stringify({
                        province_code: a,
                        city: o,
                        postal_code: r,
                        address1: c,
                        address2: u,
                        company: t.Company
                    })
                }),
                g.bindings("set")("order.shipping_address.city", o),
                setTimeout(() => {
                    o && $(".checkout-address__form [name=city]:not(:hidden)").trigger("input"),
                    g.bindings("set")("order.shipping_address.province_code", a),
                    g.trigger("model-change", ["order.shipping_address.province_code", a, MODEL]),
                    i.indexOf("{zip}") != -1 && g.bindings("set")("order.shipping_address.zip", r),
                    setTimeout(() => {
                        $(".checkout-address__form :input").each(function () {
                            $(this).val() && $(this).trigger("input");
                        });
                    }, 250);
                }, 250),
                g.bindings("set")("order.shipping_address.address", c),
                g.bindings("set")("order.shipping_address.address1", u),
                ORDER.shipping_address.company || ORDER.address_settings.company === "hidden" || g.bindings("set")("order.shipping_address.company", t.Company));
            }) : e(0, f.text, f.container);
        },
        showOnFocus: !0,
        className: "checkout-autocomplete-pop",
        debounceWaitMs: 300,
        render (e, t) {
            const n = document.createElement("div");
            return n.innerHTML = e.label + (e.isAddress ? "" : '<i class="iconfont icon-angle-right checkout-autocomplete-icon">'),
            n;
        }
    });
});
var CreditCardTypes = [{
    niceType: "Visa",
    type: "visa",
    patterns: [4],
    gaps: [4, 8, 12],
    lengths: [16, 18, 19],
    code: {
        name: "CVV",
        size: 3
    },
    icon: "oss/operation/b09ec1cd96a3041aa28b246c3639bc6f.png"
}, {
    niceType: "Maestro",
    type: "maestro",
    patterns: [493698, [5e5, 504174], [504176, 506698], [506779, 508999], [56, 59], 63, 67, 6],
    gaps: [4, 8, 12],
    lengths: [12, 13, 14, 15, 16, 17, 18, 19],
    code: {
        name: "CVC",
        size: 3
    },
    icon: "oss/operation/20d3fbf7d124a392725530409d8ec5c3.png"
}, {
    niceType: "Mastercard",
    type: "mastercard",
    patterns: [[51, 55], [2221, 2229], [223, 229], [23, 26], [270, 271], 2720],
    gaps: [4, 8, 12],
    lengths: [16],
    code: {
        name: "CVC",
        size: 3
    },
    icon: "oss/operation/7cc7da2abdc6e689b3745fcb6c478a24.png"
}, {
    niceType: "American Express",
    type: "american-express",
    patterns: [34, 37],
    gaps: [4, 10],
    lengths: [15],
    code: {
        name: "CID",
        size: 4
    },
    icon: "oss/operation/3a10a2b3ac7c2e89d037ee0544afa53d.png"
}, {
    niceType: "Diners Club",
    type: "diners-club",
    patterns: [[300, 305], 36, 38, 39],
    gaps: [4, 10],
    lengths: [14, 16, 19],
    code: {
        name: "CVV",
        size: 3
    },
    icon: "oss/operation/713c4f13fc7d8142832ae563983e1022.png"
}, {
    niceType: "Discover",
    type: "discover",
    patterns: [6011, [644, 649], 65],
    gaps: [4, 8, 12],
    lengths: [16, 19],
    code: {
        name: "CID",
        size: 3
    },
    icon: "oss/operation/9624d54be4db931f84c770fa41965f38.png"
}, {
    niceType: "JCB",
    type: "jcb",
    patterns: [2131, 1800, [3528, 3589]],
    gaps: [4, 8, 12],
    lengths: [16, 17, 18, 19],
    code: {
        name: "CVV",
        size: 3
    },
    icon: "oss/operation/2d9a48ae30ea532451ce4c54825d5dfe.png"
}, {
    niceType: "UnionPay",
    type: "unionpay",
    patterns: [620, [624, 626], [62100, 62182], [62184, 62187], [62185, 62197], [62200, 62205], [622010, 622999], 622018, [622019, 622999], [62207, 62209], [622126, 622925], [623, 626], 6270, 6272, 6276, [627700, 627779], [627781, 627799], [6282, 6289], 6291, 6292, 810, [8110, 8131], [8132, 8151], [8152, 8163], [8164, 8171]],
    gaps: [4, 8, 12],
    lengths: [14, 15, 16, 17, 18, 19],
    code: {
        name: "CVN",
        size: 3
    },
    icon: "oss/operation/2b8ae1d8deeee48452f1b1d553772cd6.png"
}, {
    niceType: "Elo",
    type: "elo",
    patterns: [401178, 401179, 438935, 457631, 457632, 431274, 451416, 457393, 504175, [506699, 506778], [509e3, 509999], 627780, 636297, 636368, [650031, 650033], [650035, 650051], [650405, 650439], [650485, 650538], [650541, 650598], [650700, 650718], [650720, 650727], [650901, 650978], [651652, 651679], [655e3, 655019], [655021, 655058]],
    gaps: [4, 8, 12],
    lengths: [16],
    code: {
        name: "CVE",
        size: 3
    },
    icon: "oss/operation/7cdccd476113588065808ed01b97d232.png"
}, {
    niceType: "Mir",
    type: "mir",
    patterns: [[2200, 2204]],
    gaps: [4, 8, 12],
    lengths: [16, 17, 18, 19],
    code: {
        name: "CVP2",
        size: 3
    },
    icon: "oss/operation/f71a537685ab9792e554e610b67c6c30.png"
}, {
    niceType: "Hiper",
    type: "hiper",
    patterns: [637095, 637568, 637599, 637609, 637612],
    gaps: [4, 8, 12],
    lengths: [16],
    code: {
        name: "CVC",
        size: 3
    },
    icon: "oss/operation/bbae38afe47c13ae10b2e4f7d2581d1b.png"
}, {
    niceType: "Hipercard",
    type: "hipercard",
    patterns: [606282],
    gaps: [4, 8, 12],
    lengths: [16],
    code: {
        name: "CVC",
        size: 3
    },
    icon: "oss/operation/4ceaae98f5778178c5358530e8d98d5f.png"
}];
$(() => {
    const n = $("#eagle");
    ORDER.order_token && (n.on("model-update", (e, l, t) => {
        if (ORDER.step != "checkout_result" && (t == "order.payment_lines" || t == "order.payment_line")) {
            if (!ORDER.payment_line || !ORDER.payment_line.id)
                return;
            if (l.order.payment_line.payment_channel != "stripe")
                return;
            setTimeout(() => {
                $.loadScript(() => window.Stripe, "stripe", "https://js.stripe.com/v3/", () => {
                    const d = $(".checkout-footer__btn");
                    $.ajax({
                        type: "POST",
                        url: "/api/checkout/payment/prepay",
                        data: JSON.stringify({
                            payment_channel: "stripe",
                            order_id: l.order.order_token,
                            order: {
                                id: l.order.order_token,
                                currency_code: l.order.currency_code,
                                total: l.order.prices.total_price,
                                customer: l.order.customer,
                                shipping_address: l.order.shipping_address
                            },
                            risk_control_info: [{
                                type: "forter",
                                forter_token_cookie: $.getCookie("forterToken")
                            }]
                        }),
                        contentType: "application/json",
                        dataType: "json"
                    }).then((e) => {
                        const o = e && e.client_secret
                            , t = e && e.public_key
                            , a = window.Stripe(t)
                            , s = a.elements({
                                locale: "en"
                            }).create("card", {
                                style: {
                                    base: {
                                        color: "#32325d",
                                        lineHeight: "18px",
                                        fontSize: "16px",
                                        "::placeholder": {
                                            color: "#aab7c4"
                                        }
                                    },
                                    invalid: {
                                        color: "#fa755a",
                                        iconColor: "#fa755a"
                                    }
                                }
                            });
                        if ($("#card-element").length != 0) {
                            $("#card-element").empty(),
                            $("body > iframe[name*=Stripe]").remove();
                            try {
                                s.unmount("#card-element");
                            } catch (e) { }
                            s.mount("#card-element"),
                            s.addEventListener("change", (e) => {
                                const t = document.getElementById("card-error");
                                e.error ? t.textContent = e.error.message : t.textContent = "";
                            }),
                            $(document.body).on("paymentmethodchanged", (e, t) => {
                                d.off("click.stripe").on("click.stripe", (e) => {
                                    if (l.order.payment_line.payment_channel == "stripe") {
                                        let t, n = $.handleContactModel(), i = $.handleShippingModel(), r = $.handlePaymentModel();
                                        if (n) {
                                            if (l.order.use_shipping_address == "0" && $("#billing-form").trigger("validate.eagle") && $("#billing-form .invalid").length)
                                                return $("#billing-form .invalid").focus(),
                                                $.loading.hide(),
                                                !1;
                                            e.stopPropagation(),
                                            e.stopImmediatePropagation(),
                                            r && n && i && (t = function () {
                                                a.confirmCardPayment(o, {
                                                    payment_method: {
                                                        card: s
                                                    }
                                                }).then((e) => {
                                                    if (e.error)
                                                        $.loading.hide(),
                                                        document.getElementById("card-error").textContent = e.error.message;
                                                    else {
                                                        if (d.data("_stripe_submit") == 1)
                                                            return;
                                                        d.data("_stripe_submit", 1),
                                                        !1 === $.submit({
                                                            card_info: {
                                                                token: (e.paymentIntent || {}).id
                                                            }
                                                        }) && d.data("_stripe_submit", 0);
                                                    }
                                                });
                                            }
                                            ,
                                            $.loading.show(),
                                            l.order.checkout_page_type === "single" && n && i && !$.isEmptyObject(r) ? $.ajax({
                                                type: "POST",
                                                url: "/api/checkout/order/complete",
                                                contentType: "application/json",
                                                data: JSON.stringify($.extend({}, n, i, r)),
                                                dataType: "json"
                                            }).always((e) => {
                                                (e.readyState ? e.responseJSON : e).state == "success" ? t() : $.loading.hide();
                                            }) : t());
                                        }
                                    }
                                });
                            }).trigger("paymentmethodchanged", {
                                channel: "stripe"
                            });
                        }
                    }).fail((e) => {
                        const t = l.order.payment_lines.filter((e) => e.payment_channel != "stripe");
                        n.bindings("set")("order.payment_lines", t),
                        n.bindings("set")("order.payment_line", t[0] || {
                            id: ""
                        });
                    }),
                    document.getElementById("payment-form").addEventListener("submit", (e) => {
                        e.preventDefault(),
                        $.loading.getState() || ($.loading.show(),
                        $.submit());
                    });
                });
            }, 200);
        }
    }),
    ORDER.payment_line && ORDER.payment_line.payment_channel == "stripe" && (n.trigger("model-update", [window.MODEL, "order.payment_lines", n.bindings("get")("order.payment_lines")]),
    n.trigger("model-update", [window.MODEL, "order.payment_line", n.bindings("get")("order.payment_line")])));
}),
$(() => {
    const n = $("#eagle");
    ORDER.order_token && (n.on("model-update", (e, a, t) => {
        if (ORDER.step != "checkout_result" && (t == "order.payment_lines" || t == "order.payment_line")) {
            if (!ORDER.payment_line || !ORDER.payment_line.id)
                return;
            if (a.order.payment_line.payment_channel != "adyen")
                return void n.bindings("set")("state.submitBtnDisabledByAdyen", !1);
            setTimeout(() => {
                $.loadScript(() => window.chckt, "adyen", `https://checkoutshopper-${  /preview./g.test(location.host) ? "test" : "live"  }.adyen.com/checkoutshopper/assets/js/sdk/checkoutSDK.1.6.4.min.js`, () => {
                    $.ajax({
                        type: "POST",
                        url: "/api/checkout/payment/prepay",
                        data: JSON.stringify({
                            payment_channel: "adyen",
                            order_id: a.order.order_token,
                            order: {
                                id: a.order.order_token,
                                currency_code: a.order.currency_code,
                                total: a.order.prices.total_price,
                                customer: a.order.customer,
                                shipping_address: a.order.shipping_address
                            }
                        }),
                        contentType: "application/json",
                        dataType: "json"
                    }).then((e) => {
                        chckt.checkout(e.payment_token, "#adyen-checkout", {}),
                        $(".payment-method__item[data-channel=adyen]").find(".payment-method__mask,> .payment-method__loaded").remove(),
                        $(document.body).on("paymentmethodchanged", () => {
                            $(".checkout-footer__btn").unbind("click.adyen").bind("click.adyen", (e) => {
                                const t = $(".js-chckt-button--submit");
                                if (a.order.payment_line.payment_channel == "adyen") {
                                    const n = $.handleContactModel()
                                        , i = $.handleShippingModel()
                                        , r = $.handlePaymentModel();
                                    if (n) {
                                        if (a.order.use_shipping_address == "0" && $("#billing-form").trigger("validate.eagle") && $("#billing-form .invalid").length)
                                            return $("#billing-form .invalid").focus(),
                                            $.loading.hide(),
                                            !1;
                                        if (e.stopPropagation(),
                                        e.stopImmediatePropagation(),
                                        t.prop("disabled"))
                                            return $("#adyen-checkout")[0].scrollIntoView(),
                                            !1;
                                        if (r && n && i)
                                            return a.order.checkout_page_type === "single" && n && i && !$.isEmptyObject(r) ? $.ajax({
                                                type: "POST",
                                                url: "/api/checkout/order/complete",
                                                contentType: "application/json",
                                                data: JSON.stringify($.extend({}, n, i, r)),
                                                dataType: "json"
                                            }).always((e) => {
                                                t.click();
                                            }) : t.click(),
                                            $.loading.show(),
                                            !1;
                                    }
                                }
                            });
                            let e, t = $(".js-chckt-button--submit");
                            t.length && ($(document.body).data("adyen_observer") && ($(document.body).data("adyen_observer").disconnect() || $(document.body).data("adyen_observer", !1)),
                            n.bindings("set")("state.submitBtnDisabledByAdyen", !1),
                            $(".payment-method__item_selected").attr("data-channel") === "adyen" && (e = new (window.MutationObserver || window.WebKitMutationObserver || window.MozMutationObserver)((e) => {
                                $(".payment-method__item_selected").attr("data-channel") === "adyen" && e.forEach((e) => {
                                    e.type == "attributes" && n.bindings("set")("state.submitBtnDisabledByAdyen", t.prop("disabled"));
                                });
                            }
                            ),
                            n.bindings("set")("state.submitBtnDisabledByAdyen", t.prop("disabled")),
                            e.observe(t[0], {
                                attributes: !0
                            }),
                            $(document.body).data("adyen_observer", e)));
                        }).trigger("paymentmethodchanged");
                        const o = window.XMLHttpRequest.prototype.open;
                        window.XMLHttpRequest.prototype.open = function (e, t, n, i, r) {
                            return e.toUpperCase() == "POST" && t.indexOf("initiate") !== -1 && t.indexOf("adyen") !== -1 && Object.defineProperty(this, "responseText", {
                                get () {
                                    const e = JSON.parse(this.response);
                                    return e.errorMessage && e.payload && $.submit({
                                        card_info: e
                                    }),
                                    this.response;
                                },
                                configurable: !0
                            }),
                            o.apply(this, arguments);
                        };
                    }).fail((e) => {
                        let t;
                        e.status == 406 && (t = a.order.payment_lines.filter((e) => e.payment_channel != "adyen"),
                        n.bindings("set")("order.payment_lines", t),
                        n.bindings("set")("order.payment_line", t[0] || {
                            id: ""
                        }));
                    }),
                    chckt.hooks.beforeComplete = function (e, t) {
                        return $.submit({
                            card_info: t
                        }),
                        !1;
                    };
                });
            }, 200);
        }
    }),
    ORDER.payment_line && ORDER.payment_line.payment_channel == "adyen" && (n.trigger("model-update", [window.MODEL, "order.payment_lines", n.bindings("get")("order.payment_lines")]),
    n.trigger("model-update", [window.MODEL, "order.payment_line", n.bindings("get")("order.payment_line")])));
}),
$(() => {
    const e = $("#eagle");
    ORDER.order_token && (e.on("model-update", (e, t, n) => {
        if (ORDER.step != "checkout_result" && (n == "order.payment_lines" || n == "order.payment_line")) {
            if (!ORDER.payment_line || !ORDER.payment_line.id)
                return;
            if (t.order.payment_line.payment_channel != "pacypay")
                return;
            setTimeout(() => {
                $(".checkout-footer__btn").off("click.pacypay").on("click.pacypay", (e) => {
                    t.order.payment_line.payment_channel == "pacypay" && (e.stopPropagation(),
                    e.stopImmediatePropagation(),
                    $.submit());
                });
            }, 200);
        }
    }),
    ORDER.payment_line && ORDER.payment_line.payment_channel == "pacypay" && (e.trigger("model-update", [window.MODEL, "order.payment_lines", e.bindings("get")("order.payment_lines")]),
    e.trigger("model-update", [window.MODEL, "order.payment_line", e.bindings("get")("order.payment_line")])));
}),
$(() => {
    const r = $("#eagle");
    ORDER.order_token && (r.on("model-update", (e, i, t) => {
        if (ORDER.step != "checkout_result" && (t == "order.payment_lines" || t == "order.payment_line")) {
            if (!ORDER.payment_line || !ORDER.payment_line.id)
                return;
            if (i.order.payment_line.payment_channel != "paypal")
                return;
            setTimeout(() => {
                $.loadScript(() => !!window.paypal, "paypal", "https://www.paypal.com/sdk/js?client-id=AUwoRlv3iZ3jt3o3hhcft_tZ5g6tvefEpjCf9YNGeH7q8p_WraleitkKfLnWIs8HLpzalgRA5AMT0BYO", () => {
                    let e;
                    $("#paypal-button-container").html().length || ($(".payment-method__item[data-channel=paypal]").find(" .payment-method__mask,.payment-method__loaded").remove(),
                    $("#paypal-button-container").html(""),
                    e = i.state.paypal_creditcard_enabled,
                    window.paypal.Buttons({
                        env: "production",
                        locale: "en_US",
                        commit: !0,
                        style: e ? {
                            color: "blue"
                        } : {
                            layout: "horizontal",
                            size: "responsive",
                            shape: "rect",
                            color: "blue",
                            tagline: !1
                        },
                        funding: {},
                        createOrder () {
                            const e = $.handleContactModel()
                                , t = $.handleShippingModel()
                                , n = $.handlePaymentModel();
                            return n && e && t ? (i.order.checkout_page_type === "single" && e && t ? fetch("/api/checkout/order/complete", {
                                headers: {
                                    "Content-Type": "application/json"
                                },
                                method: "POST",
                                body: JSON.stringify($.extend({}, e, t, n))
                            }).then((e) => e.redirected ? (location.href = e.url,
                            Promise.resolve({
                                state: "success",
                                data: {}
                            })) : e.json()).catch((e) => Promise.resolve(JSON.parse((String(e).match(/[^\{]+(\{[^\}]+\})/m) || [])[1] || {
                                state: "",
                                data: {}
                            }))).then((e) => {
                                if (e.state == "success") {
                                    if (e.data.except_notification.code)
                                        return $.loading.hide(),
                                        r.bindings("set")("order.except_notification", e.data.except_notification),
                                        Promise.reject(new Error(`complete order exception ${  e.data.except_notification.code}`));
                                } else
                                    window.safeHref = `/submit_error?error_code=${  e.state}`;
                            }) : Promise.resolve()).then(() => ($.trackStep(),
                            fetch("/api/checkout/payments/pay", {
                                headers: {
                                    "Content-Type": "application/json"
                                },
                                method: "POST",
                                body: JSON.stringify(n)
                            }).then((e) => e.redirected ? (location.href = e.url,
                            Promise.resolve({
                                state: "redirected",
                                data: {}
                            })) : e.json()).catch((t) => {
                                let e = {
                                    state: "pay_failed"
                                };
                                try {
                                    e = JSON.parse(t.message.replace(/Request.+\n/m, ""));
                                } catch (e) {
                                    console.log(`string to parse:${  t.message}`);
                                }
                                return Promise.resolve(e);
                            }))).then((e) => {
                                if (e.state != "jump_to_order_detail") {
                                    if (e.state != "pay_failed")
                                        return e.state == "success" ? ($.loading.hide(),
                                        e.data.except_notification.code ? void r.bindings("set")("order.except_notification", e.data.except_notification) : e.data && e.data.result && e.data.result.trade_id ? i.order.refer_info.pay_method != "paypal" || e.data.result.new_order ? Promise.resolve(e.data.result.trade_id) : ($(document.body).trigger("dj.beginpurchase"),
                                        fetch("/api/payment/paypal-execute", {
                                            method: "POST",
                                            headers: {
                                                "Content-Type": "application/json"
                                            },
                                            body: JSON.stringify({
                                                trade_id: e.data.result.trade_id,
                                                order_id: i.order.order_token
                                            })
                                        }).then((e) => {
                                            e.status == 200 ? ($.loading.show(),
                                            window.safeHref = `/checkout/${  i.order.order_token  }?step=checkout_result`) : window.safeHref = "?step=checkout_result";
                                        }).catch(() => {
                                            window.safeHref = "?step=checkout_result";
                                        })) : void (window.safeHref = "?step=checkout_result")) : void (window.safeHref = e.data && e.data.result && e.data.result.redirect_url ? e.data.result.redirect_url : window.safeHref = `/checkout/${  i.order.order_token  }?step=checkout_result`);
                                    window.safeHref = `/checkout/${  i.order.order_token}`;
                                } else
                                    window.safeHref = `/order/${  i.order.order_token}`;
                            }) : Promise.reject("model null,create paypal order failed");
                        },
                        onApprove (e) {
                            return $.loading.show(),
                            fetch("/api/payment/paypal-execute", {
                                method: "POST",
                                headers: {
                                    "Content-Type": "application/json"
                                },
                                body: JSON.stringify({
                                    trade_id: e.orderID,
                                    order_id: i.order.order_token
                                })
                            }).then((e) => {
                                e.status == 200 ? window.safeHref = `/checkout/${  i.order.order_token  }?step=checkout_result` : window.safeHref = "?step=checkout_result";
                            }).catch(() => {
                                window.safeHref = "?step=checkout_result";
                            });
                        }
                    }).render("#paypal-button-container"));
                });
            }, 200);
        }
    }),
    ORDER.payment_line && ORDER.payment_line.payment_channel == "paypal" && (r.trigger("model-update", [window.MODEL, "order.payment_lines", r.bindings("get")("order.payment_lines")]),
    r.trigger("model-update", [window.MODEL, "order.payment_line", r.bindings("get")("order.payment_line")])));
}),
$(() => {
    const e = $("#eagle");
    ORDER.order_token && (e.on("model-update", (e, t, n) => {
        if (ORDER.step != "checkout_result" && (n == "order.payment_lines" || n == "order.payment_line")) {
            if (!ORDER.payment_line || !ORDER.payment_line.id)
                return;
            if (t.order.payment_line.payment_channel != "pingpong")
                return;
            setTimeout(() => {
                $.get("/api/payment/pingpong/merchant-info").always((e) => {
                    const t = e.readyState ? e.responseJSON : e;
                    t.merchantDesc && $(".pingpong_merchant_desc").text(t.merchantDesc).css("padding-bottom", "10px"),
                    t.merchantLocation && $(".pingpong_merchant_location").text(t.merchantLocation).css("padding-bottom", "20px");
                });
                let e = document.getElementById("pingpong_cypher");
                e || ((e = document.createElement("script")).src = `https://h.online-metrix.net/fp/tags.js?org_id=${  /\.preview\./g.test(location.href) ? "1snn5n9w" : "k8vif92e"  }&session_id=${  t.order.payment_line.public_key  }_${  t.order.id}`,
                e.id = "pingpong_cypher",
                document.body.appendChild(e));
            }, 200);
        }
    }),
    ORDER.payment_line && ORDER.payment_line.payment_channel == "pingpong" && (e.trigger("model-update", [window.MODEL, "order.payment_lines", e.bindings("get")("order.payment_lines")]),
    e.trigger("model-update", [window.MODEL, "order.payment_line", e.bindings("get")("order.payment_line")])));
}),
$(() => {
    const e = $("#eagle");
    ORDER.order_token && (e.on("model-update", (e, t, n) => {
        if (ORDER.step != "checkout_result" && (n == "order.payment_lines" || n == "order.payment_line")) {
            if (!ORDER.payment_line || !ORDER.payment_line.id)
                return;
            let i = document.querySelector(".checkout-box_container");
            if (t.order.payment_line.payment_channel == "checkout") {
                if (i)
                    return void (i.style.display = "block");
                const r = document.querySelector(".checkout-footer");
                (i = document.createElement("div")).className = "checkout-box_container",
                i.innerHTML = '<style>        .checkout-box_container{          align-self: flex-start;          align-items: center;          flex-direction: row;          margin-bottom: 20px;        }        .checkout-box_wrapper{         display: flex;         align-items: center;        }        .checkout-box_condition{          color: #1f7df8;          font-size: 14px;          margin-left: 4px;          text-decoration: underline;        }        .checkout-box_condition:hover{          cursor: pointer;        }        .checkout-tip_show{          color: #bd1414;          font-size: 14px;        }        .checkout-tip_hide{          display: none;        }        #checkout-tip_label{          color: #777;          font-size: 14px;          margin: 0;          margin-left: 6px;        }        #checkout-tip_label::after{          display: none;        }        </style><div class="checkout-box_wrapper">          <input type="checkbox" id="checkout_checkbox"/>          <label id="checkout-tip_label" for="checkout_checkbox">I agree with </label>          <span class="checkout-box_condition" data-toggle="modal" data-target="#policy-checkbox_modal">the Terms & Conditions and Refund Policy.</span>        </div>        <span id="checkout_box_tip" class="checkout-tip_show">Please accept the Terms & Conditions and Refund Policy.</span>';
                const o = document.querySelector(".checkout-footer__btn-wrapper");
                r.insertBefore(i, o);
                const a = document.createElement("div");
                a.innerHTML = '<div class="checkout-policy__grid">          <div class="modal fade bd-example-modal-lg modal-policy" id="policy-checkbox_modal" data-title="service_policy" tabindex="-1" role="dialog" aria-labelledby="myLargeModalLabel" aria-hidden="true">            <div class="modal-dialog modal-dialog-centered modal-lg" role="document">              <div class="modal-content">                <div class="modal-header">                  <button type="button" class="close" data-dismiss="modal" aria-label="Close">                    <span aria-hidden="true">&times;</span>                  </button>                </div>                <div class="modal-body">                  <div class="checkout-policy__content"></div>                </div>              </div>            </div>          </div>        </div>',
                a.className = "checkout-policy",
                document.body.appendChild(a);
                const s = document.querySelector("#checkout_checkbox");
                s.addEventListener("click", (e) => {
                    s.checked ? document.querySelector("#checkout_box_tip").className = "checkout-tip_hide" : document.querySelector("#checkout_box_tip").className = "checkout-tip_show";
                }),
                $(".checkout-footer__btn").off("click.checkout").on("click.checkout", (e) => {
                    t.order.payment_line.payment_channel == "checkout" && (e.stopPropagation(),
                    e.stopImmediatePropagation(),
                    $.handlePaymentModel() && (s.checked ? $.submit() : $.toast.show({
                        content: document.querySelector("#checkout_box_tip").innerText
                    })));
                });
            } else
                i && (i.style.display = "none");
        }
    }),
    ORDER.payment_line && ORDER.payment_line.payment_channel == "checkout" && (e.trigger("model-update", [window.MODEL, "order.payment_lines", e.bindings("get")("order.payment_lines")]),
    e.trigger("model-update", [window.MODEL, "order.payment_line", e.bindings("get")("order.payment_line")])));
}),
$(() => {
    const e = $("#eagle");
    ORDER.order_token && (e.on("model-update", (e, i, t) => {
        if (ORDER.step != "checkout_result" && (t == "order.payment_lines" || t == "order.payment_line")) {
            if (!ORDER.payment_line || !ORDER.payment_line.id)
                return;
            if (i.order.payment_line.payment_channel != "spreedly")
                return;
            setTimeout(() => {
                $.loadScript(() => window.Spreedly, "spreedly", "https://core.spreedly.com/iframe/iframe-v1.min.js", () => {
                    const e = $("#spreedly-form").find("[name=card_first_name]")
                        , t = i.order.shipping_address;
                    e.val() || e.val(t.last_name ? `${t.first_name  } ${  t.last_name}` : t.first_name);
                    const n = $(".checkout-footer__btn");
                    n.off("click.spreedly").on("click.spreedly", (e) => {
                        i.order.payment_line.payment_channel == "spreedly" && (e.stopPropagation(),
                        Spreedly.validate());
                    }),
                    $(".spreedly-container").empty(),
                    Spreedly.init(i.order.payment_line.public_key, {
                        numberEl: "spreedly-number",
                        cvvEl: "spreedly-cvv"
                    }),
                    Spreedly.on("ready", () => {
                        const e = $("#card_first_name");
                        Spreedly.setStyle("number", `width: 100%;font-size:${  e.css("font-size")  };height:20px;font-family:${  e.css("font-family")}`),
                        Spreedly.setStyle("cvv", `width: 100%;font-size:${  e.css("font-size")  };height:20px;font-family:${  e.css("font-family")}`);
                    }),
                    Spreedly.on("validation", (e) => {
                        let t, n, i;
                        $("#card_first_name").val() ? e.validNumber ? (t = $("#credit_holder_date").val(),
                        $.validDate(t) ? e.validCvv ? ((n = {}).full_name = document.getElementById("card_first_name").value,
                        i = t.split("/"),
                        n.month = i[0],
                        n.year = `20${  i[1] || ""}`,
                        $.loading.show(),
                        Spreedly.tokenizeCreditCard(n)) : $("#spreedly-paymentErrors").html(SHOP_PARAMS.lang.form.invalid_cvc)[0].scrollIntoView() : $("#spreedly-paymentErrors").html(SHOP_PARAMS.lang.form.invalid_card_expiry)[0].scrollIntoView()) : $("#spreedly-paymentErrors").html(SHOP_PARAMS.lang.form.valid_card_number)[0].scrollIntoView() : $("#spreedly-paymentErrors").html(SHOP_PARAMS.lang.form.enter_name)[0].scrollIntoView();
                    }),
                    Spreedly.on("errors", (e) => {
                        $.loading.hide(),
                        $("#spreedly-paymentErrors").html(e.map((e) => `<p>${  e.message  }</p>`).join(""));
                    }),
                    Spreedly.on("paymentMethod", (e, t) => {
                        n.data("_spreedly_submit") != 1 && (n.data("_spreedly_submit", 1),
                        !1 === $.submit({
                            card_info: {
                                token: e
                            }
                        }) && n.data("_spreedly_submit", 0));
                    });
                });
            }, 200);
        }
    }),
    ORDER.payment_line && ORDER.payment_line.payment_channel == "spreedly" && (e.trigger("model-update", [window.MODEL, "order.payment_lines", e.bindings("get")("order.payment_lines")]),
    e.trigger("model-update", [window.MODEL, "order.payment_line", e.bindings("get")("order.payment_line")])));
}),
$(() => {
    const a = $("#eagle");
    ORDER.order_token && (a.on("model-update", (e, i, t) => {
        if (ORDER.step != "checkout_result" && (t == "order.payment_lines" || t == "order.payment_line")) {
            if (!ORDER.payment_line || !ORDER.payment_line.id)
                return;
            if (i.order.payment_line.payment_channel != "worldpay")
                return;
            setTimeout(() => {
                $.loadScript(() => window.Worldpay, "worldpay", "https://cdn.worldpay.com/v1/worldpay.js", () => {
                    const r = $(".checkout-footer__btn")
                        , o = $("#credit-form")
                        , e = o.find("[name=card_first_name]")
                        , t = i.order.shipping_address
                        , n = t.last_name ? `${t.first_name  } ${  t.last_name}` : t.first_name;
                    e.val() || e.val(n),
                    a.bindings("set")("state.card_info.card_first_name", n),
                    e.toggleClass("has-content", !!e.val()),
                    r.off("click.worldpay").on("click.worldpay", (e) => {
                        let t;
                        i.order.payment_line.payment_channel == "worldpay" && (t = $("#credit_holder_date").val(),
                        $("#worldpay_card_month").val(t.split("/")[0]),
                        $("#worldpay_card_year").val(`20${  t.split("/")[1]}`),
                        $.loading.show(),
                        o.submit(),
                        r.data("pending", !0),
                        e.stopPropagation());
                    }),
                    Worldpay.useOwnForm({
                        clientKey: i.order.payment_line.public_key,
                        form: o[0],
                        reusable: !1,
                        callback (e, t) {
                            const n = {
                                "Card Number is not valid": SHOP_PARAMS.lang.form.valid_card_number,
                                "Name on card is not valid": `${SHOP_PARAMS.lang.credit_card.cardholder_name  } ${  SHOP_PARAMS.lang.form.invalid_characters}`,
                                "Card Expiry is not valid": SHOP_PARAMS.lang.form.invalid_card_expiry,
                                "CVC is not valid": SHOP_PARAMS.lang.form.invalid_cvc
                            };
                            document.getElementById("worldpay-paymentErrors").innerHTML = "";
                            const i = t.error && t.error.message && t.error.message.length > 0;
                            if ((i || t.token) && $.loading.hide(),
                            t.error && t.error.customCode == "UNAUTHORIZED")
                                $.toast.show({
                                    content: "Invalid Merchant,please contact us to confirm the payment result"
                                });
                            else if (t.error && typeof t.error.message === "string" && t.error.message.length)
                                $.toast.show({
                                    content: t.error.message
                                });
                            else {
                                if (i)
                                    return t.error.message = t.error.message.map((e) => n[e] || e),
                                    Worldpay.handleError(o[0], document.getElementById("worldpay-paymentErrors"), t.error),
                                    void document.querySelector(".payment-method__item[data-channel=worldpay]").scrollIntoView();
                                t.token && $("#worldpay_card_token").val(t.token),
                                t.token && r.data("pending") && r.data("pending", !1) && $.loading.show() && $.submit();
                            }
                        }
                    });
                });
            }, 200);
        }
    }),
    ORDER.payment_line && ORDER.payment_line.payment_channel == "worldpay" && (a.trigger("model-update", [window.MODEL, "order.payment_lines", a.bindings("get")("order.payment_lines")]),
    a.trigger("model-update", [window.MODEL, "order.payment_line", a.bindings("get")("order.payment_line")])));
}),
$(() => {
    const e = $("#eagle");
    ORDER.order_token && (e.on("model-update", (e, t, n) => {
        if (ORDER.step != "checkout_result" && (n == "order.payment_lines" || n == "order.payment_line")) {
            if (!ORDER.payment_line || !ORDER.payment_line.id)
                return;
            if (t.order.payment_line.payment_channel != "useepay")
                return;
            setTimeout(() => {
                $(".checkout-footer__btn").off("click.useepay").on("click.useepay", (e) => {
                    t.order.payment_line.payment_channel == "useepay" && (e.stopPropagation(),
                    e.stopImmediatePropagation(),
                    $.submit());
                });
            }, 200);
        }
    }),
    ORDER.payment_line && ORDER.payment_line.payment_channel == "useepay" && (e.trigger("model-update", [window.MODEL, "order.payment_lines", e.bindings("get")("order.payment_lines")]),
    e.trigger("model-update", [window.MODEL, "order.payment_line", e.bindings("get")("order.payment_line")])));
}),
$(() => {
    const e = $("#eagle");
    ORDER.order_token && (e.on("model-update", (e, t, n) => {
        if (ORDER.step != "checkout_result" && (n == "order.payment_lines" || n == "order.payment_line")) {
            if (!ORDER.payment_line || !ORDER.payment_line.id)
                return;
            if (t.order.payment_line.payment_channel != "photon")
                return;
            setTimeout(() => {
                $.loadScript(() => window.__AGEIS, "photon", "https://cdn.photonpay.com/ageis.js", () => {
                    $(".checkout-footer__btn").off("click.photon").on("click.photon", (e) => {
                        t.order.payment_line.payment_channel == "photon" && (window.__AGEIS(),
                        e.stopPropagation(),
                        e.stopImmediatePropagation(),
                        $.submit({
                            browser_info: {
                                fingerprint_id: photonPayApi && photonPayApi.getFingerprintId()
                            }
                        }));
                    });
                });
            }, 200);
        }
    }),
    ORDER.payment_line && ORDER.payment_line.payment_channel == "photon" && (e.trigger("model-update", [window.MODEL, "order.payment_lines", e.bindings("get")("order.payment_lines")]),
    e.trigger("model-update", [window.MODEL, "order.payment_line", e.bindings("get")("order.payment_line")])));
}),
$(() => {
    const e = $("#eagle");
    ORDER.order_token && (e.on("model-update", (e, t, n) => {
        if (ORDER.step != "checkout_result" && (n == "order.payment_lines" || n == "order.payment_line")) {
            if (!ORDER.payment_line || !ORDER.payment_line.id)
                return;
            if (t.order.payment_line.payment_channel != "payssion")
                return;
            setTimeout(() => {
                $(".checkout-footer__btn").off("click.payssion").on("click.payssion", (e) => {
                    t.order.payment_line.payment_channel == "payssion" && (e.stopPropagation(),
                    e.stopImmediatePropagation(),
                    $.submit({
                        extra_info: {
                            public_key: t.order.payment_line.public_key
                        }
                    }));
                });
            }, 200);
        }
    }),
    ORDER.payment_line && ORDER.payment_line.payment_channel == "payssion" && (e.trigger("model-update", [window.MODEL, "order.payment_lines", e.bindings("get")("order.payment_lines")]),
    e.trigger("model-update", [window.MODEL, "order.payment_line", e.bindings("get")("order.payment_line")])));
}),
$(() => {
    const e = $("#eagle");
    ORDER.order_token && (e.on("model-update", (e, t, n) => {
        if (ORDER.step != "checkout_result" && (n == "order.payment_lines" || n == "order.payment_line")) {
            if (!ORDER.payment_line || !ORDER.payment_line.id)
                return;
            if (t.order.payment_line.payment_channel != "ebanxlocal")
                return;
            setTimeout(() => {
                $(".checkout-footer__btn").off("click.ebanxlocal").on("click.ebanxlocal", (e) => {
                    t.order.payment_line.payment_channel == "ebanxlocal" && (e.stopPropagation(),
                    e.stopImmediatePropagation(),
                    $.submit({
                        extra_info: {
                            public_key: t.order.payment_line.public_key
                        }
                    }));
                });
            }, 200);
        }
    }),
    ORDER.payment_line && ORDER.payment_line.payment_channel == "ebanxlocal" && (e.trigger("model-update", [window.MODEL, "order.payment_lines", e.bindings("get")("order.payment_lines")]),
    e.trigger("model-update", [window.MODEL, "order.payment_line", e.bindings("get")("order.payment_line")])));
}),
$(() => {
    const i = $("#eagle");
    ORDER.order_token && (i.on("model-update", (e, n, t) => {
        if (ORDER.step != "checkout_result" && (t == "order.payment_lines" || t == "order.payment_line")) {
            if (!ORDER.payment_line || !ORDER.payment_line.id)
                return;
            setTimeout(() => {
                const e = n.order.shipping_address
                    , t = JSON.stringify({
                        order_token: n.order.order_token,
                        shipping_address: {
                            country_code: e.country_code,
                            province_code: e.province_code
                        },
                        shipping_line: n.order.shipping_line,
                        payment_line: n.order.payment_line,
                        total_price: n.order.prices.total_price
                    });
                i.data("_last_instalments_params") != t && (i.data("_last_instalments_params", t),
                n.order.payment_line.payment_channel == "ebanx" && ($.get("/api/checkout/payment/ebanx/installments-plan", {
                    order_id: n.order.order_token,
                    country_code: e.country_code,
                    total_price: n.order.prices.total_price
                }).always((e) => {
                    let t;
                    (e || []).length > 0 ? (t = window.template("tpl_instalments_plans", {
                        instalments_plans: e || []
                    }),
                    i.find("#instalments_plans").empty().append(t),
                    i.bindings("set")("state.card_info.instalments_plans", $("#instalments_plans_select").val())) : i.find("#instalments_plans").empty();
                }),
                $(".checkout-footer__btn").off("click.ebanx").on("click.ebanx", (e) => {
                    n.order.payment_line.payment_channel == "ebanx" && (e.stopPropagation(),
                    e.stopImmediatePropagation(),
                    $.submit({
                        extra_info: {
                            card_type: "creditcard",
                            instalments: ($("#instalments_plans_select:not(:hidden) option:selected").val() || "").split("-")[0],
                            amount_total: ($("#instalments_plans_select:not(:hidden) option:selected").val() || "-").split("-")[1]
                        }
                    }));
                })));
            }, 200);
        }
    }),
    ORDER.payment_line && ORDER.payment_line.payment_channel == "ebanx" && (i.trigger("model-update", [window.MODEL, "order.payment_lines", i.bindings("get")("order.payment_lines")]),
    i.trigger("model-update", [window.MODEL, "order.payment_line", i.bindings("get")("order.payment_line")])));
});
