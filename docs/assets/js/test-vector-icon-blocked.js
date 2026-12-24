/*@cc_on Array.prototype.splice||(Array.prototype.splice=function(c,e){var f=arguments,d=f.length-2-e,g=this.slice(c,c+e),b;if(0<d){var a=this.length-1;for(b=c+e;a>=b;--a)this[a+d]=this[a]}else if(0>d){a=c+e;for(b=this.length;a<b;++a)this[a+d]=this[a];this.length+=d}a=2;for(b=f.length;a<b;++a)this[a-2+c]=f[a];return g});
Array.prototype.push||(Array.prototype.push=function(){for(var b=arguments,a=0,c=b.length,d=this.length;a<c;++a)this[d+a]=b[a];return this.length});
Array.prototype.pop||(Array.prototype.pop=function(){var a=this.length,b=this[a-1];a&&--this.length;return b});
Array.prototype.shift||(Array.prototype.shift=function(){var b=this.length;if(b){for(var c=this[0],a=1;a<b;++a)this[a-1]=this[a];--this.length;return c}});
Function.prototype.apply||(Function.prototype.apply=function(_x,_y){var f=this,x=_x!=null?_x:{},y=_y||[],j=y.length,i=0,r,a,u;x.__apply=f;if(!x.__apply)a=x.constructor.prototype.__apply=f;switch(j){case 0:r=x.__apply();break;case 1:r=x.__apply(y[0]);break;case 2:r=x.__apply(y[0],y[1]);break;case 3:r=x.__apply(y[0],y[1],y[2]);break;case 4:r=x.__apply(y[0],y[1],y[2],y[3]);break;case 5:r=x.__apply(y[0],y[1],y[2],y[3],y[4]);break;case 6:r=x.__apply(y[0],y[1],y[2],y[3],y[4],y[5]);break;case 7:r=x.__apply(y[0],
y[1],y[2],y[3],y[4],y[5],y[6]);break;case 8:r=x.__apply(y[0],y[1],y[2],y[3],y[4],y[5],y[6],y[7]);break;case 9:r=x.__apply(y[0],y[1],y[2],y[3],y[4],y[5],y[6],y[7],y[8]);break;default:r=[];for(;i<j;++i)r[i]="y["+i+"]";r=eval("x.__apply("+r.join(",")+")")}a?delete x.constructor.prototype.__apply:x.__apply=u;return r});
Function.prototype.call||(Function.prototype.call=function(){for(var b=arguments,c=[],a=1,d=b.length;a<d;++a)c[a-1]=b[a];return this.apply(b[0],c)});
Array.prototype.unshift||(Array.prototype.unshift=function(){for(var c=arguments,b=c.length,d=this.length+=b-1,a=d;a>=b;--a)this[a]=this[a-b];for(a=0;a<b;++a)this[a]=c[a];return d});
window.decodeURI||(decodeURI=function(d){var e=[],f=parseInt,h=String.fromCharCode;d+="";for(var g=-1,b=0,k=d.length,c,a;b<k;++b)a?(a=f(d.substr(b,2),16),++b,127<a&&(223<a?(c=(a&15)<<12,a=f(d.substr(b+2,2),16)&63,b+=3,c+=a<<6):c=(a&63)<<6,a=f(d.substr(b+2,2),16)&63,b+=3,a+=c),e[++g]=h(a),a=!1):(c=d.charAt(b),(a="%"===c)||(e[++g]=c));return e.join("")});window.decodeURIComponent||(decodeURIComponent=decodeURI); @*/
Array.prototype.indexOf||(Array.prototype.indexOf=function(c,a){var b=this.length>>>0;if(0===b||a&&(a=a||0,a=a===-1/0?0:(0>a?-a:a)|0,b<=a))return-1;for(a=0<=a?a:0<b+a?b+a:0;a<b;++a)if(this[a]===c)return a;return-1});
var F, rb;
(function(Ra, aa, eb, Ic, M, mc, nd, $b, sb, nc, oc, Jc, pc, v) {
  function ea(P) {
    if (Ra[0] === P) {
      return Xa === Xa + "" ? sb(Xa) : Xa;
    }
  }
  function Ia(P) {
    var J = Ra[3];
    if (Ra[2] === P) {
      return J === J + "" ? sb(J) : J;
    }
  }
  function yb(P) {
    var J = yb.O || (yb.O = {}), N = J[P], X, Q;
    if (N) {
      return N;
    }
    N = P.split("-");
    X = N.length;
    if (2 > X) {
      return P;
    }
    for (; 1 < X;) {
      Q = N[--X];
      N[X] = Q.charAt(0).toUpperCase() + Q.substr(1);
    }
    return J[P] = N.join("");
  }
  function qc() {
    return 6 > z ? ra.scrollTop : z ? Ib.scrollTop : aa.pageYOffset;
  }
  var ra = M.body, fb = ra.style, Ib, zb, Ab, Xa = Ra[1], z = ea(2) || ea(3), Jb = ea(7), kb = ea(5) || ea(6), D = ea(8) || ea(9), Y = ea(11) || ea(12), Vb = Y && 0 <= Ra.conpare(Xa, "1.9.1"), Bb = ea(13), qa = ea(16), Fa = ea(17) || ea(18), Kc = ea(10) || ea(26), Ca = ea(21) || ea(23), Lc = ea(24), gb = ea(22), ac = ea(25), od = Ca || Lc || gb || ac, Mc = Ca && sb(mc.userAgent.split("Edg/")[1]), pd = sb(mc.appVersion.split("Trident/")[1]) + 4, Kb = Ia(37) || Ia(38) || Ia(39), qd = Ia(40) || Ia(41) || 
  Ia(42) || Ia(43), rd = 0 <= mc.userAgent.indexOf("Googlebot/"), ib = 0.9 > Y, rc = (Jb ? "ie5mac" : 5.5 > z ? "ie5win" : 6 > z ? "ie55" : 10 > z ? "ie" + (z | 0) : 7.2 > D ? "opr70" : 8 > D ? "opr72" : 9.5 > D ? "opr" + (D | 0) : Y && !Vb ? 1.4 <= Y ? "gck19" : 1.3 <= Y ? "gck13" : 1 <= Y ? "gck12" : ib ? 0.8 <= Y ? "gck08" : "gck07" : "gck09" : "modern") + ".css", bc = "", sd = Ia(1) || Ia(2) || Ia(3) || Ia(4) || Ia(8) || Ia(9), Nc, tb = 8 > z || 7.2 > D ? !1 : v, Oc = fb.transform !== v ? "transform" : 
  fb["-o-transform"] !== v ? "-o-transform" : fb["-ms-transform"] !== v ? "-ms-transform" : fb.MozTransform !== v ? "-moz-transform" : fb["-webkit-transform"] !== v ? "-webkit-transform" : "", Ya = [], Pc = [], jb = [], sc, Qc, Rc, Sc, cc, Tc, Uc, dc, ec, Vc = !1, tc = 525 > qa || 3.1 > Fa || 2.2 > gb || 10 > D || Y && !Vb || ea(26) || 10 > ea(3) || Ia(34) || Ia(32) || Ia(3), ba, Lb, fc, Wc, td = !!ra.getBoundingClientRect, gc = [], hc = [], uc, Xc, vc, Yc, Za = $b.now || function() {
    return +new $b();
  }, Cb, Mb, Zc, Db, $c, Oa, lb, ad, wc, wa, Wb, bd, cd, xc, Sa, Eb, dd, ed, $a, Ta, ub, mb, nb, fd, ic, ob, Fb, gd, La, ab, hd, pb, ja, Pa, cb, Nb, zc, Qb, Ob, Ac, Bc, jc, id, jd, kd, Rb, Ka, Cc, Ub, Zb, xb, Gc, yc, Ba, md, Hc;
  (function() {
    function P() {
      for (var U, ha = 0, V = Za(); ha < O.length;) {
        V < O[0].t ? ++ha : (U = O.splice(ha, 1)[0], U.f(U.p));
      }
      ka = O.length ? oc(P, Da) : 0;
    }
    function J() {
      for (var U, ha = 0; ha < Q.length; ++ha) {
        U = Q[ha], U.f();
      }
    }
    function N() {
      ma && (ma = clearInterval(ma));
    }
    function X() {
      ka && (ka = Jc(ka));
    }
    F = function(U) {
      gc.push(U);
    };
    rb = function(U) {
      hc.push(U);
    };
    fc = function(U) {
      Q.length || (ma = pc(J, za));
      Q.push({f:U, u:++Aa});
      return Aa;
    };
    Wc = function(U) {
      for (var ha = Q.length, V; V = Q[--ha];) {
        if (V.u === U) {
          Q.splice(ha, 1);
          Q[0] || N();
          break;
        }
      }
      return 0;
    };
    uc = function() {
      ma && (N(), ma = pc(J, za));
    };
    Xc = N;
    var Q = [], za = 500, Aa = 0, ma, O, Da, Ga, ka;
    if (5 > z || Jb) {
      aa._wdb_onlooptimer = J, J = "_wdb_onlooptimer()";
    }
    ba = function(U, ha, V) {
      O.length || (ka = oc(P, Da));
      O.push({f:U, p:ha, u:++Ga, t:Za() + (Da < V ? V : Da)});
      return Ga;
    };
    Lb = function(U) {
      for (var ha = O.length, V; V = O[--ha];) {
        if (V.u === U) {
          O.splice(ha, 1);
          break;
        }
      }
      return 0;
    };
    vc = function() {
      ka && (X(), ka = oc(P, Da));
    };
    Yc = X;
    O = [];
    Da = Fa | 0 || 530 <= qa && 534 > qa ? 64 : 16;
    Ga = 0;
    F("[core] TIMER_INTERVAL:" + Da);
    if (5 > z || Jb) {
      aa._wdb_ontimer = P, P = "_wdb_ontimer()";
    }
  })();
  pb = 7.2 > D ? "-0" : 8 > D ? "0" : "-0";
  (function() {
    function P(a, d, n) {
      var u = ["<", a], A = 1, L, R, S;
      if (d) {
        for (L in d) {
          S = d[L];
          if (null != S && "" !== S) {
            if ("style" === L) {
              u[++A] = ' style="';
              for (R in S) {
                for (var Z = ++A, na, e = [], c = R.split(""), b = c.length; b;) {
                  na = c[--b], "A" <= na && "Z" >= na && (na = "-" + na.toLowerCase()), e[b] = na;
                }
                u[Z] = e.join("") + ":" + S[R] + ";";
              }
              u[++A] = '"';
            } else {
              "className" === L && (L = "class"), u[++A] = " " + L + '="' + S + '"';
            }
          }
        }
      }
      u[++A] = ">";
      null != n && (la && "FONT" !== a ? u[++A] = "<FONT>" + J(n) + "</FONT>" : u[++A] = J(n));
      u[++A] = "</" + a + ">";
      return u.join("");
    }
    function J(a) {
      return a.split("&").join("&amp;").split("<").join("&lt;").split(">").join("&gt;");
    }
    function N(a) {
      return X(M, a);
    }
    function X(a, d) {
      var n = "*" === d;
      n = la ? n ? a.all : a.all.tags(d.toUpperCase()) : 6 > z && n ? a.all : a.getElementsByTagName(d);
      for (var u = [], A = 0, L = n.length; A < L; ++A) {
        u[A] = n[A];
      }
      return u;
    }
    function Q(a, d) {
      var n = [], u = 0, A, L = -1, R, S, Z;
      if (9 > z || !a.getElementsByClassName) {
        R = 6 > z ? a.all : a.getElementsByTagName("*");
      } else {
        S = !0;
        R = a.getElementsByClassName(d);
      }
      for (A = R.length; u < A; ++u) {
        Z = R[u];
        if (S || (la || 1 === Z.nodeType) && sa(Z, d)) {
          n[++L] = Z;
        }
      }
      return n;
    }
    function za(a) {
      return la ? a.parentElement : a.parentNode;
    }
    function Aa(a, d, n, u, A, L) {
      var R, S;
      if (la) {
        R = 0 === a ? "beforebegin" : 1 === a ? "afterend" : "beforeend";
        S = lb(2 > a ? Oa(d) : d);
        S = 2 > a ? S.indexOf(d) + a : S.length;
        d.insertAdjacentHTML(R, P(n, u, A));
        d = lb(d)[S];
        null != A && ("FONT" === n ? d.nodeType = 3 : (d.nodeType = 1, d.children[0].nodeType = 3));
      } else if (Na) {
        d = M.createElement(P(n, u));
      } else {
        d = L ? M.createElementNS("http://www.w3.org/2000/svg", n) : M.createElement(n);
        if (u) {
          for (R in u) {
            if ((a = u[R]) || 0 === a) {
              switch(R) {
                case "class":
                case "className":
                  ic(d, a);
                  break;
                case "style":
                  L = d.style;
                  for (S in a) {
                    L[S] = a[S];
                  }
                  break;
                default:
                  ub(d, R, a);
              }
            }
          }
          !D || "a" !== n && "A" !== n || !u.href || u.tabindex || ub(d, "tabindex", pb, !0);
        }
        Ma || null != A && O(d, A);
      }
      return d;
    }
    function ma(a, d) {
      var n;
      if (la) {
        return Aa(2, a, "FONT", v, d);
      }
      n = M.createTextNode("" + d);
      a.appendChild(n);
      return n;
    }
    function O(a, d) {
      D ? (a.firstChild && (a.innerHTML = ""), ma(a, d)) : a.textContent = d;
    }
    function Da(a) {
      return "A" === Ga(a) && V(a, "href", !0);
    }
    function Ga(a) {
      return a.tagName.toUpperCase();
    }
    function ka(a, d, n) {
      if (8 > D || 5.5 > z) {
        d = yb(d);
      }
      a = a.getAttribute(d);
      return !n && D && "tabindex" === d ? a === pb ? "" : "0" === a ? "" : "" === a ? "-1" : a : a || "";
    }
    function U(a, d, n, u) {
      if (!u && D) {
        if ("tabindex" === d) {
          if ("-1" === n) {
            ha(a, d, !0);
            return;
          }
          !n && Da(a) && (n = pb);
        } else {
          "href" === d && ka(a, "tabindex", !0) !== pb && "A" === Ga(a) && U(a, "tabindex", pb, !0);
        }
      }
      if (8 > D || 5.5 > z) {
        7.2 <= D && "tabindex" === d ? d = "tabIndex" : d = yb(d);
      }
      a.setAttribute(d, n);
    }
    function ha(a, d, n) {
      if (!n && D) {
        if ("tabindex" === d) {
          ka(a, d, !0) !== pb && Da(a) && U(a, d, pb, !0);
          return;
        }
        "href" === d && ka(a, "tabindex", !0) === pb && ha(a, "tabindex", !0);
      }
      if (8 > D || 5.5 > z) {
        d = yb(d);
      }
      a.removeAttribute(d);
    }
    function V(a, d, n) {
      if (!n && D && "tabindex" === d && Da(a)) {
        return ka(a, d, !0) !== pb;
      }
      if (8 > D || 5.5 > z) {
        if (D && Ja[d]) {
          return a = a.outerHTML.split(">")[0] + ">", -1 !== a.indexOf(" " + d + ">") || -1 !== a.indexOf(" " + d + "=") || -1 !== a.indexOf(" " + d + " ");
        }
        if (D && "tabindex" === d) {
          return "0" !== a.getAttribute(d);
        }
        if (D) {
          return !!a[yb(d)];
        }
        d = yb(d);
      }
      return 6 <= z && 8 > z ? (d = a.getAttributeNode(d)) && d.specified : a.hasAttribute ? a.hasAttribute(d) : null != a.getAttribute(d);
    }
    function Ea(a, d) {
      9 > z ? a.className = d : a.setAttribute("class", d);
    }
    function sa(a, d) {
      return -1 !== (" " + a.className + " ").indexOf(" " + d + " ");
    }
    function ca(a, d, n) {
      if (8 > D || 5.5 > z) {
        d = yb(d);
      }
      a.style[d] = n;
    }
    function xa(a) {
      var d;
      if (5.5 > z) {
        d = "";
        a = a.style.cssText.split(";");
        for (var n = -1, u, A; u = a[++n];) {
          A = u.split(":")[0], d += ";" + A.toLowerCase() + ":" + u.substr(A.length + 1);
        }
        return d.substr(1);
      }
      return a.style.cssText;
    }
    var la = 5 > z, Na, Ma, Ja;
    Ib = N("html")[0];
    zb = N("head")[0];
    Cb = function(a) {
      return aa[a] || M[a] || M.getElementById(a);
    };
    Mb = N;
    Zc = function(a) {
      return Q(M, a);
    };
    Db = X;
    $c = Q;
    Oa = za;
    lb = function(a) {
      a = la ? a.children : a.childNodes;
      for (var d = [], n = a.length; n;) {
        d[--n] = a[n];
      }
      return d;
    };
    ad = function(a) {
      var d = !(7.03 < D && 7.2 > D) && a.children;
      a = d ? d : a.childNodes;
      for (var n = [], u = a.length, A = -1, L; u;) {
        if (L = a[--u], la) {
          3 !== L.nodeType && (n[++A] = L);
        } else {
          if (d || 1 === L.nodeType) {
            n[++A] = L;
          }
        }
      }
      return n;
    };
    wc = function(a) {
      return la ? a.children.length ? a.children[0] : null : a.firstChild;
    };
    wa = function(a, d, n, u, A) {
      d = Aa(2, a, d, n, u, A);
      la || (a.appendChild(d), Ma && null != u && (9 > z ? ma(d, u) : O(d, u)));
      return d;
    };
    Wb = function(a, d, n, u, A) {
      d = Aa(0, a, d, n, u, A);
      la || (za(a).insertBefore(d, a), Ma && null != u && (9 > z ? ma(d, u) : O(d, u)));
      return d;
    };
    bd = function(a, d, n, u, A) {
      d = Aa(1, a, d, n, u, A);
      var L;
      la || ((L = a.nextSibling) ? Oa(L).insertBefore(d, L) : Oa(a).appendChild(d), Ma && null != u && (9 > z ? ma(d, u) : O(d, u)));
      return d;
    };
    cd = ma;
    xc = function(a, d) {
      var n, u;
      if (la) {
        return Aa(1, a, "FONT", v, d);
      }
      u = M.createTextNode("" + d);
      (n = a.nextSibling) ? Oa(a).insertBefore(u, n) : Oa(a).appendChild(u);
      return u;
    };
    Sa = function(a) {
      if (Oa(a)) {
        if (la) {
          a.outerHTML = "";
        } else {
          return 5.5 > z && 1 === a.nodeType && (a.style.filter = ""), Oa(a).removeChild(a), a;
        }
      } else {
        F("[DOM] p_DOM_remove(), No parentNode!");
      }
    };
    Eb = function(a, d) {
      if (a.contains) {
        return a.contains(d);
      }
      for (; d && d !== Ib;) {
        if (d = Oa(d), a === d) {
          return !0;
        }
      }
    };
    dd = function(a) {
      var n;
      function d(u, A, L, R) {
        var S, Z, na, c;
        switch(u.nodeType) {
          case 1:
            if (!R) {
              S = u.tagName;
              A[++L] = "<" + S;
              Z = u.attributes;
              na = Z.length;
              if (na) {
                for (var e = 0; e < na; ++e) {
                  c = Z[e];
                  c.specified && (A[++L] = " " + c.name + '="' + J(c.value).replace('"', "&quot;") + '"');
                }
              }
              A[++L] = ">";
            }
            for (Z = u.firstChild; Z; Z = Z.nextSibling) {
              L = d(Z, A, L, !1);
            }
            R || !u.firstChild && -1 !== "BR,HR,LINK,IMG,META".indexOf(S.toUpperCase()) || (A[++L] = "</" + S + ">");
            break;
          case 3:
          case 4:
            A[++L] = J(u.nodeValue);
        }
        return L;
      }
      if (419.3 >= qa) {
        n = [];
        d(a, n, -1, !0);
        a = n.join("");
        a = a.split("\u00a0").join("&nbsp;");
      } else {
        a = a.innerHTML, la && (a = a.split("<FONT>").join("").split("</FONT>").join(""));
      }
      return a.split("\r\n").join("\n").split("\r").join("\n");
    };
    ed = function(a) {
      return la ? a.innerHTML : 1 === a.nodeType ? D ? a.innerText : a.textContent : a.nodeValue;
    };
    Na = 9 > z;
    Ma = Na;
    $a = Ga;
    Ta = ka;
    ub = U;
    mb = ha;
    nb = V;
    fd = function(a) {
      return a.className;
    };
    ic = Ea;
    ob = sa;
    Fb = function(a, d) {
      var n;
      if (!sa(a, d)) {
        if (n = a.className) {
          n += " ";
        }
        Ea(a, n + d);
      }
    };
    gd = function(a, d) {
      var n;
      if (sa(a, d)) {
        n = a.className.split(" ");
        n.splice(n.indexOf(d), 1);
        Ea(a, n.join(" "));
      }
    };
    Ja = {disabled:!0};
    La = ca;
    ab = function(a, d) {
      var n, u = -1, A, L;
      if (5.5 > z || 7.1 > D) {
        if (z) {
          if (n = xa(a)) {
            for (n = n.split(";"); A = n[++u];) {
              ca(a, A.split(":")[0], "");
            }
            u = -1;
          }
        } else {
          a.setAttribute("style", "");
        }
        if (d) {
          for (n = d.split(";"); A = n[++u];) {
            L = A.split(":")[0];
            ca(a, L, A.substr(L.length + 1));
          }
        }
      } else {
        9 > D || 1 > Y ? d ? a.setAttribute("style", d) : a.removeAttribute("style") : a.style.cssText = d;
      }
    };
    hd = xa;
    Ya.splice(0, 0, function() {
      function a(Z) {
        Z = lb(Z);
        for (var na = Z.length, e, c, b; na;) {
          if (e = Z[--na], c = e.nodeType, 8 === c) {
            d && R.push(e);
          } else if (1 === c) {
            switch(c = $a(e), "/" === c.charAt(0) && (c = c.substr(1), S[c] = !0), c) {
              case "STYLE":
                if (7.2 <= D && 9 > D) {
                  break;
                }
              case "LINK":
                la || u || Eb(zb, e) || L.push(e);
                break;
              case "META":
                c = Ta(e, "name") || Ta(e, "property");
                for (b = A.length; b;) {
                  if (0 === c.indexOf(A[--b])) {
                    R.push(e);
                    break;
                  }
                }
                break;
              case "SCRIPT":
                if (rd) {
                  break;
                }
                if (e !== yc && (nb(e, "async") || nb(e, "defer"))) {
                  break;
                }
                if (n) {
                  e.innerText = "";
                  n = !1;
                  break;
                }
              case "NOSCRIPT":
                if (nb(e, "skip-cleanup")) {
                  break;
                }
              case "!":
                R.push(e);
                break;
              case "SOURCE":
                aa.HTMLSourceElement || R.push(e);
                break;
              default:
                S[c] ? R.push(e) : lb(e).length && a(e);
            }
          }
        }
        for (; L[0];) {
          zb.appendChild(L.pop());
        }
        for (; R[0];) {
          Sa(R.pop());
        }
      }
      Ab = Cb("jsMain");
      var d = !(8 > D || 5 > z || Jb || ib), n = Sc, u = 7 > z, A = ["og:", "twitter:", "fb:"], L = [], R = [], S = {};
      a(Ib);
    });
  })();
  (function() {
    function P() {
      return l ? B ? 2 : h ? 3 : 1 : 0;
    }
    function J(g) {
      Pa(aa, "load", J);
      J = v;
      X(Ya, g, !0);
      Ya = v;
    }
    function N(g, k) {
      Ob(function() {
        var w = U(g);
        k(w);
        w.addListener(k);
        return !0;
      });
    }
    function X(g, k, w) {
      for (var r = 0; r < g.length; ++r) {
        !0 === g[r](k) && (g.splice(r, 1), --r);
      }
      w && (g.length = 0);
    }
    function Q(g, k, w) {
      Ya || V.length || ba(za);
      V.push(g, k, w);
    }
    function za() {
      var g = V, k;
      for (V = []; k = g.shift();) {
        X(k, g.shift(), g.shift());
      }
    }
    function Aa(g, k, w, r) {
      var G, ia, pa, db;
      if (la) {
        g.removeEventListener(k, w, r ? Ea ? r : r.capture || !0 === r : !1);
      } else {
        G = sa[k];
        ia = !!r === r ? r : r ? !!r.capture : !1;
        pa = "on" + k;
        if (G) {
          if (Na) {
            Ma.push(g, k, w, r);
          } else {
            k = 0;
            for (r = G.length; k < r; k += 3) {
              G[k] === g && (G[k + 1] === w && G[k + 2] === ia ? G.splice(k, 3) : db = !0);
            }
            db || (ca ? g.detachEvent(pa, ma) : z ? (g[pa] = eb, g[pa] = null) : delete g[pa]);
          }
        }
      }
    }
    function ma(g) {
      var k = g || event, w = k.type, r, G, ia, pa, db;
      g = sa[w];
      w = "on" + w;
      r = 0;
      G = g.length;
      ++Na;
      5 > z ? k = {type:event.type, target:event.srcElement, preventDefault:bz, stopPropagation:function() {
        event.cancelBubble = !0;
      }} : z ? (k.target = k.srcElement, k.preventDefault = function() {
        k.returnValue = !1;
      }, k.stopPropagation = function() {
        k.cancelBubble = !0;
      }) : xa && (k.I = k.stopPropagation, k.stopPropagation = function() {
        ia = !0;
      });
      for (; r < G; r += 2) {
        pa = g[r];
        if (pa === this) {
          db = g[r + 1];
          11 !== pd && 5.5 > z ? (pa[w] = db, pa[w](k), pa[w] = ma) : db.call(pa, k);
        } else {
          7.2 > D && this === M && pa === aa && g[r + 1].call(pa, k);
        }
      }
      if (z) {
        return k.preventDefault = k.stopPropagation = eb, k.preventDefault = k.stopPropagation = v, k.returnValue;
      }
      xa && (k.defaultPrevented && "click" === k.type && "A" === k.target.tagName && k.target.getAttribute("href") && (Ja = !0), ia && !Ja && k.I(), k.I = k.stopPropagation = v);
      --Na;
      if (0 === Na) {
        for (g = Ma; g.length;) {
          Aa(g.shift(), g.shift(), g.shift(), g.shift());
        }
      }
      function bz() {
        event.returnValue = !1;
      }
      bz = !1;
    }
    function O() {
      var g = 9 === ha.offsetWidth;
      Rb !== g && (Q(Pc, Rb = g), F("p_cssAvailability:" + Rb));
    }
    function Da() {
      !Ya && C && (Lb(C), C = ba(Ga));
    }
    function Ga() {
      C = 0;
      X(E);
    }
    function ka(g) {
      Ya || X(oa, g);
    }
    var U = aa.matchMedia, ha, V = [], Ea, sa, ca, xa, la, Na, Ma, Ja, a, d, n, u, A, L, R, S, Z, na, e, c, b, m, x, l, h, B, q, H, t, E, C, oa, ta, Ha, Ua, hb, Va, Pb, vb, wb;
    Ya.push(function() {
      N = v;
      ha = wa(ra, "div", {"aria-hidden":"true", style:{position:"absolute", top:0, left:0, width:"9px", height:"9px", visibility:"hidden"}});
      cb(function() {
        V.length && ba(za);
      });
    });
    ja = function(g, k, w, r) {
      var G, ia, pa;
      if (la) {
        g.addEventListener(k, w, r ? Ea ? r : r.capture || !0 === r : !1);
      } else {
        G = sa[k];
        ia = !!r === r ? r : r ? !!r.capture : !1;
        r = "on" + k;
        if (G) {
          k = 0;
          for (pa = G.length; k < pa; k += 3) {
            if (G[k] === g && G[k + 1] === w && G[k + 2] === ia) {
              return;
            }
          }
          G.push(g, w, ia);
        } else {
          G = sa[k] = [g, w, ia];
        }
        ca ? g.attachEvent(r, ma) : (w = g[r], w !== ma && ("function" === typeof w && G.unshift(g, w, !1), g[r] = ma));
      }
    };
    Pa = Aa;
    Ea = !z && !Jb && (new nd('try{var r,o=Object.defineProperty({},"passive",{get:function(){r=!0}});addEventListener("t",o,o);removeEventListener("t",o,o);return r}catch(e){}'))();
    sa = {};
    ca = !1;
    xa = 525.13 > qa;
    la = !xa && !Jb && ra.addEventListener;
    Na = 0;
    Ma = [];
    xa && Ib.addEventListener("click", function(g) {
      if (Ja) {
        return Ja = !1, g.preventDefault(), !1;
      }
    });
    cb = function(g) {
      Ya ? Ya.push(g) : alert("Load event has already been dispatched!");
    };
    Nb = function(g) {
      d && d.push(g);
    };
    if (419.3 >= qa) {
      a = function() {
        var g;
        if (a) {
          g = M.readyState;
          "loaded" === g || "complete" === g ? (a = v, J()) : ba(a);
        }
      };
      ba(a);
    } else {
      ja(aa, "load", J), ib && ba(function() {
        J && J();
      }, 999);
    }
    if (z || !ib && 1.8 > Y) {
      ja(aa, "unload", function(g) {
        X(d, g, !0);
      });
      d = [];
    }
    Ob = function(g) {
      Pc.push(g);
    };
    cb(function() {
      O();
      fc(O);
    });
    jc = function(g, k) {
      if (n) {
        ja(g, "focusin", k);
      } else if (u) {
        ja(g, "DOMFocusIn", k);
      } else {
        if (L) {
          na || (na = pc(b, 333));
        } else if (A || R) {
          ja(M, "focus", Z, !0);
        } else {
          return;
        }
        for (var w = S, r = 0, G = w.length; r < G; r += 2) {
          if (w[r] === g && w[r + 1] === k) {
            return;
          }
        }
        w.push(g, k);
      }
    };
    id = function(g, k) {
      if (n) {
        ja(g, "focusin", k);
      } else if (u) {
        ja(g, "DOMFocusIn", k, !1);
      } else {
        for (var w = S, r = 0, G = w.length; r < G; r += 2) {
          if (w[r] === g && w[r + 1] === k) {
            w.splice(r, 2);
            w.length || (L ? na = Wc(na) : (A || R) && Pa(M, "focus", Z, !0));
            break;
          }
        }
      }
    };
    n = 6 <= z || kb || 52 <= Y || 15 <= Ca || 534 <= qa || 5 <= Fa || Lc || 4 <= gb || 4 <= ac || 11.6 <= ea(8) || 12 <= ea(9);
    u = 8 <= D || Ca || gb || ac || qa || Fa;
    A = 8 > D;
    L = 6 > z;
    R = 52 > Y || Bb;
    if (R || A) {
      S = [];
      Z = function(g) {
        var k = S, w = A ? M.activeElement : g.target, r = 0, G = k.length, ia, pa;
        if (A) {
          ia = g;
          g = {type:"focusin", target:w, cancelable:!0, preventDefault:function() {
            ia.preventDefault();
          }, stopPropagation:function() {
            ia.stopPropagation();
          }};
        }
        for (; r < G; r += 2) {
          pa = k[r];
          (pa === w || Eb(pa, w)) && k[r + 1].call(pa, g);
        }
      };
    } else if (L) {
      S = [];
      b = function() {
        c = aa.onerror;
        aa.onerror = m;
        var g = M.activeElement;
        if (e !== g) {
          e = g;
          for (var k = S, w = 0, r = k.length, G, ia; w < r; w += 2) {
            if (G = k[w], G === g || Eb(G, g)) {
              ia = G.onmousemove, G.onmousemove = k[w + 1], G.onmousemove({type:"focusin", target:g, preventDefault:eb, stopPropagation:eb}), ia ? G.onmousemove = ia : (G.onmousemove = eb, G.onmousemove = null);
            }
          }
        }
        aa.onerror = c;
        c = v;
      };
      5 > z && (_wdb_watchactiveelm = b, b = "_wdb_watchactiveelm()");
      m = function() {
        F("error!");
        aa.onerror = c;
        c = e = v;
        return !0;
      };
    }
    Bc = function(g) {
      jb && jb.push(g);
    };
    x = 60 > Y || Bb;
    if (89 <= Y || 89 <= Ca || Kb && 79 <= Mc || U && (U("(forced-colors:none)").matches || U("(forced-colors:active)").matches)) {
      Cc = !0, N("(forced-colors:active)", function(g) {
        l = g.matches;
        Ka = P();
        Q(jb, Ka);
        F("(forced-colors:active):" + Ka);
      });
    } else if (10 <= z || kb || Kb && Mc) {
      Cc = !0, N("(-ms-high-contrast:black-on-white)", function(g) {
        l = h = g.matches;
        Ka !== P() && (Ka = P(), Q(jb, Ka), F("(-ms-high-contrast:black-on-white):" + Ka));
      }), N("(-ms-high-contrast:white-on-black)", function(g) {
        l = B = g.matches;
        Ka !== P() && (Ka = P(), Q(jb, Ka), F("(-ms-high-contrast:white-on-black):" + Ka));
      }), N("(-ms-high-contrast:active)", function(g) {
        l = g.matches;
        Ka !== P() && (Ka = P(), Q(jb, Ka), F("(-ms-high-contrast:active):" + Ka));
      });
    } else if (Kb && (z || Y && 0 <= Ra.conpare(Xa, "1.8.1") || Bb)) {
      q = function() {
        function g(r, G) {
          var ia;
          if (G && "transparent" === r) {
            return 382.5;
          }
          if ("#" === r.charAt(0)) {
            return parseInt("0x" + r.substr(1, 2), 16) + parseInt("0x" + r.substr(3, 2), 16) + parseInt("0x" + r.substr(5, 2), 16);
          }
          ia = r.split("(")[1].split(",");
          return sb(ia[0]) + sb(ia[1]) + sb(ia[2]);
        }
        var k = M.defaultView, w;
        w = k ? k.getComputedStyle(ha, null) : ha.currentStyle;
        k = (w && w.color || "").split(" ").join("");
        w = (w && w.backgroundColor || "").split(" ").join("");
        k && (l = "#123456" !== k && "rgb(18,52,86)" !== k, h = g(k) < g(w, !0), B = g(k) > g(w, !0), Ka !== P() && (Ka = P(), F("(forced-colors-fallback):" + Ka), Q(jb, Ka, x)));
      };
      Ob(function(g) {
        if (g) {
          return La(ha, "color", "#123456"), La(ha, "backgroundColor", "#123456"), x ? (q(), jb = v) : fc(q), q = v, !0;
        }
      });
    } else {
      jb = P = v;
    }
    Ac = function(g) {
      Ya || alert("p_listenImageReady is called back for images present at load time.");
      H.push(g);
    };
    H = [];
    t = 7.5 <= D && 8 > D;
    t && function() {
      for (var g = M.images, k = g.length, w; k;) {
        w = g[--k], w.G = w.src, mb(w, "src");
      }
    }();
    cb(function() {
      function g() {
        r ? (G = w[--r], t && ub(G, "src", G.G), Qc(k, t ? G.G : G.src)) : H = v;
      }
      function k(pa) {
        X(H, {C:G, D:pa}, !r);
        g();
      }
      var w = M.images || Mb("img"), r = w.length, G, ia;
      if (12 > D || 532 > qa) {
        g();
      } else {
        for (; r;) {
          G = w[--r];
          ia = 9 > z ? G.complete : 0 <= G.naturalWidth ? G.naturalWidth : G.width;
          Q(H, {C:G, D:ia}, !r);
        }
        H = v;
      }
    });
    zc = function(g) {
      E.push(g);
    };
    E = [];
    ja(aa, "resize", Da);
    Nb(function() {
      C && Jc(C);
      Pa(aa, "resize", Da);
    });
    Qb = function(g) {
      oa.push(g);
    };
    oa = [];
    ta = 1 > Y || 1.2 <= Y && 1.8 > Y || 7.2 >= D;
    ta ? fc(function() {
      var g = aa.pageYOffset;
      Ha !== g && (Ha = g, ka({type:"scroll", cancelable:!1, stopPropagation:eb, preventDefault:eb}));
    }) : ja(aa, "scroll", ka, {passive:!0});
    Nb(function() {
      ta || Pa(aa, "scroll", ka, {passive:!0});
    });
    jd = function(g, k) {
      if (Ua) {
        ja(g, "wheel", k, {passive:!1});
      } else if (hb) {
        ja(g, "mousewheel", k, !1);
      } else if (Va) {
        ja(g, "MozMousePixelScroll", k, !1);
      } else if (Pb) {
        for (var w = vb, r = 0, G = w.length; r < G; r += 2) {
          if (w[r] === g && w[r + 1] === k) {
            return;
          }
        }
        w.length || ja(M, "DOMMouseScroll", wb, !1);
        w.push(g, k);
      }
    };
    kd = function(g, k) {
      if (Ua) {
        Pa(g, "wheel", k, {passive:!1});
      } else if (hb) {
        Pa(g, "mousewheel", k, !1);
      } else if (Va) {
        Pa(g, "MozMousePixelScroll", k, !1);
      } else if (Pb) {
        for (var w = vb, r = 0, G = w.length; r < G; r += 2) {
          if (w[r] === g && w[r + 1] === k) {
            w.splice(r, 2);
            w.length || Pa(M, "DOMMouseScroll", wb, !1);
            break;
          }
        }
      }
    };
    Ua = 9 <= z || kb || 17 <= Y || Bb || 31 <= Ca || 537.7 <= qa || 7 <= Fa;
    hb = 6 <= z || kb || 9 <= D || Ca || 522 <= qa || Fa;
    Va = Vb;
    Pb = Y && 0 <= Ra.conpare(Xa, "0.9.7") && !Vb;
    if (Pb) {
      vb = [];
      wb = function(g) {
        for (var k = vb, w = g.target, r = 0, G = k.length, ia; r < G; r += 2) {
          ia = k[r], (ia === w || Eb(ia, w)) && k[r + 1].call(ia, g);
        }
      };
    }
  })();
  (function() {
    function P(l) {
      switch(l) {
        case 1:
          return xa;
        case 2:
          return !!la;
        case 3:
          return !!Na;
        case 4:
          return !!Ma;
        case 5:
          return a;
        case 6:
          return Ja && !ka;
      }
      return !1;
    }
    function J(l) {
      d(l);
      m && !l && Sa(m);
      d = n = A = L = R = S = c = b = m = x = v;
    }
    function N(l) {
      var h = '1.6em "' + l + '"';
      F("[webFontTest] testByNativeFontLoaderAPI start.");
      M.fonts.load(h).then(function(B) {
        F("[webFontTest] fonts.check() : " + M.fonts.check(h, "i") + ", fonts.length : " + B.length);
        (B = Aa(n)) ? ba(J, B) : (F("[webFontTest] mesureWebFont() : false"), Q(!0));
      }, function(B) {
        F("[webFontTest] fonts.load() rejected! " + B);
        tb !== v ? ma(tb) : sc(ma);
      });
    }
    function X(l) {
      return M.hidden || M.msHidden || M.mozHidden || M.webkitHidden ? (e = Za(), !1) : l < Za() - e;
    }
    function Q(l) {
      l && (F("[webFontTest] testWebFont start."), e = Za());
      (l = Aa(n, Z)) ? (F("[webFontTest] testWebFont mesurement success : " + l), J(l)) : X(Z) ? (F("[webFontTest] testWebFont timeout!"), c ? O() : Ga ? J(0) : tb !== v ? ma(tb) : sc(ma)) : ba(Q);
    }
    function za() {
      return wa(ra, 5 > z ? "div" : "span", {"aria-hidden":"true", style:{position:"absolute", top:0, left:0, visibility:"hidden", fontSize:"72px", "-webkit-font-feature-settings":'"liga"', "-moz-font-feature-settings":15 > Y ? '"liga=1"' : '"liga"', "-ms-font-feature-settings":'"liga" 1', "-o-font-feature-settings":'"liga"', "font-feature-settings":'"liga"'}}, u);
    }
    function Aa(l, h) {
      var B = 0, q = -1, H = [], t, E, C;
      if (!x) {
        t = -1;
        b = za();
        for (x = []; E = ca[++t];) {
          La(b, "fontFamily", E), x[t] = b.offsetWidth;
        }
        F("[webFontTest] default width " + x.join(", "));
      }
      for (5 > z ? b || (b = za()) : Oa(b) || ra.appendChild(b); t = ca[++q];) {
        La(b, "fontFamily", '"' + l + '",' + t);
        C = b.offsetWidth;
        sa ? H[q] = C : (H[q] = C, C !== x[q] && (B = 9 > z ? C ? 1 : 0 : 1));
      }
      if (sa && C === H[0] && C === H[1]) {
        for (F("[webFontTest] Hit... : width=" + C), B = 1, q = -1; 0 <= (C = x[++q]);) {
          if (C === H[0] && C === H[1] && C === H[2]) {
            F("[webFontTest] Failed! : font[" + q + "]=" + ca[q]);
            B = 0;
            break;
          }
        }
      }
      !z && B && R && (b.textContent = R, C = b.offsetWidth, b.textContent = S, B = C === b.offsetWidth ? 2 : 1, b.textContent = u);
      b = Sa(b);
      h && (B || X(h)) && F("[webFontTest] " + l + " " + H.join(", "));
      return B;
    }
    function ma(l) {
      F("[webFontTest] onTestDataURIComplete : " + l);
      l ? (c = !0, Z = V, F("[webFontTest] webFontTest_repeatToTestDataURIedCSSWebFont start!"), n = n.replace(U, ""), O()) : J(0);
    }
    function O() {
      var l, h;
      if (A) {
        for (; A.length;) {
          l = A.shift();
          h = A.shift();
          if (P(l)) {
            F("[webFontTest] maybe can use! " + h);
            m = Uc(h, Da, L, m, na);
            return;
          }
        }
      }
      J(0);
    }
    function Da(l) {
      l ? Q(!0) : O();
    }
    sc = !1 === tb ? function(l) {
      ba(l, !1);
    } : function(l) {
      var B, q;
      function h(H) {
        q && (q = Lb(q), tb = H, B.onload = B.onerror = eb, ba(l, H));
      }
      if (tb !== v) {
        F("[dataURITest] already done : " + tb), ba(l, tb);
      } else {
        F("[dataURITest] start!");
        B = new Image();
        q = ba(h, !1, 99);
        B.onerror = function() {
          F("[dataURITest] no DATA URI!");
          h(!1);
        };
        B.onload = function() {
          F("[dataURITest] DATA URI:" + (1 === B.width * B.height));
          h(1 === B.width * B.height);
        };
        B.src = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==";
      }
    };
    9 > z && cb(function() {
      var l = wa(ra, "div");
      ab(l, "position:absolute;top:0;left:0;width:1px;height:1px;line-height:1px;filter:dropshadow() progid:DXImageTransform.Microsoft.Shadow()");
      Nc = 1 < l.offsetHeight;
      Sa(l);
    });
    Qc = function(l, h) {
      function B() {
        H || !t || q.complete ? (F("[imageTest] timer -> img.complete. img.width=" + q.width), ba(l, !!q.width), q.onerror = q.onload = eb, q = l = v) : (--t, ba(B));
      }
      var q = new Image(), H, t = 99;
      F("[imageTest] start.");
      q.onerror = function() {
        F("[imageTest] error!");
        H = !0;
      };
      q.onload = function() {
        F("[imageTest] onload.");
        H = !0;
      };
      q.src = h;
      ba(B);
    };
    Rc = function(l, h, B, q, H, t, E, C) {
      d = l;
      n = h;
      u = B || Ea;
      A = q;
      L = H;
      R = t;
      S = E;
      Z = na = C || ha;
      n = U + n;
      F("[webFontTest] WEBFONT_DEBUG_MODE : 1");
      F("[webFontTest] UNAVAILABLE_DUE_TO_BLOCKLIST : " + !!tc);
      ea(10) ? ba(J, 1) : tc ? ba(J, 0) : !M.fonts || 603 > qa || 11 > Fa ? (F("[webFontTest] No native font loader."), Q(!0)) : (F("[webFontTest] Use Native font loader."), N(n));
    };
    var Ga = 9 > z, ka = 6 > Ca || D || 530 > qa || 5 > Fa || Ia(10), U = "bad_" + Za() + "_", ha = 5E3, V = 500, Ea = "mmmmmmmmmmlliiiiiiiii", sa = 9 <= Ca && 18 > Ca || 3 > gb || 7 > Fa || qa && 0 >= Ra.conpare(Xa, "536.11"), ca = ["monospace", "sans-serif", "serif"], xa, la, Na, Ma, Ja, a, d, n, u, A, L, R, S, Z, na, e, c, b, m, x;
    tc || (sa && Ca && F("[webFontTest] hasWebKitFallbackBug : p_Chromium=" + Ca), sa && Fa && F("[webFontTest] hasWebKitFallbackBug : p_SafariMobile=" + Fa), sa && qa && F("[webFontTest] hasWebKitFallbackBug : p_WebKit=" + qa), sa && gb && F("[webFontTest] hasWebKitFallbackBug : p_AOSP=" + gb));
    xa = 14 <= kb || 36 <= Ca || 39 <= Y || 3 <= Bb || 602 <= qa && 0 <= Ra.conpare("10.12", qd) || 10 <= Fa;
    la = 6 <= Ca || Y && 0 <= Ra.conpare(Xa, "1.9.2") || Bb || 533 <= qa || 5 <= Fa || 4.4 <= gb || 11.5 <= D || kb || 9 <= ea(2) || 10 <= ea(3);
    Na = 2 <= Ca || Vb || Bb || 525 <= qa || 4 <= Fa || 2.2 <= gb || 10.1 <= D || kb || 9 <= ea(2) || 10 <= ea(3);
    Ma = Na;
    Ja = 5.1 <= Kb && 5.2 >= Kb && 40 > Ca || 6 <= Kb && 6.1 > Kb && 51 > Ca || 37 > Ca || 525 <= qa || 3.1 <= Fa || 3 <= gb || 11.5 <= D;
    a = 4 <= ea(2) || 10 <= ea(3);
  })();
  (function() {
    var J, N, X, Q, za, Aa, ma, O, Da, Ga, ka, U, ha, V, Ea, sa, ca, xa, la, Na, Ma, Ja, a, d, n, u, A, L, R, S, Z, na;
    function P(e) {
      var c, b, m, x;
      if (2 !== e) {
        F("[VectorIcon] " + e);
        c = Zc("ico");
        b = 0;
        m = c.length;
        if (m) {
          if (1 === e) {
            for (; b < m; ++b) {
              e = c[b];
              x = dd(e);
              if (x = na[x]) {
                e.innerHTML = x;
              }
            }
          } else {
            if (R) {
              aa.VectorIconFallback = bz, dc(Ba + "js/vector-icon-svg-fallback.js", !0);
            } else {
              for (; b < m; ++b) {
                Sa(c[b]);
              }
            }
          }
        }
      }
      function bz() {
        ec(Ba + "js/vector-icon-svg-fallback.js");
        return [na, c, wa, ed, L];
      }
      bz = !1;
    }
    Ac(function(e) {
      var c = e.C, b;
      e = e.D;
      b = Oa(c);
      !ob(b, "aBodyRoot") && e ? Fb(b, "js-image-has-been-loaded") : e || Ta(c, "alt") || "lazy" === Ta(c, "loading") || La(c, "display", "none");
    });
    ib && (Ya.splice(1, 0, function() {
      for (var e = $c(Ab, "RichLink-sep"), c, b, m, x, l, h; c = e.shift();) {
        for (c = lb(c); b = c.shift();) {
          if ("A" === $a(b) && !b.innerHTML) {
            for (F("\u25a0 Broken Anchor " + b.parentNode.innerHTML); m = c.shift();) {
              if (1 === m.nodeType) {
                if ("A" === $a(m)) {
                  break;
                }
                for (x = Db(m, "A"); l = x.shift();) {
                  for (h = lb(l); h.length;) {
                    l.parentNode.insertBefore(h.shift(), l);
                  }
                  Sa(l);
                }
              }
              b.appendChild(m);
            }
          }
        }
      }
    }), Ya.splice(2, 0, function() {
      for (var e = Mb("A"), c, b; c = e.shift();) {
        "A" !== $a(c) || c.innerHTML || (b = c.nextSibling && c.nextSibling.firstChild) && b.href === c.href && (F("\u25b2 Broken Anchor " + b.innerHTML), Sa(c));
      }
    }));
    if (Y && 0 > Ra.conpare(Xa, "0.9.5")) {
      Vc = !0;
      cb(function() {
        ja(M, "keydown", Aa);
        ja(M, "keyup", ma);
        jc(ra, O);
        ib || (ja(aa, "blur", ha), ja(ra, "click", U));
      });
      Aa = ib ? function(e) {
        16 === e.keyCode ? J = !0 : 9 === e.keyCode && Q && Da(Q, !0) && (Q.blur && Q.blur(), e.stopPropagation(), e.preventDefault(), ba(ka));
      } : function(e) {
        16 === e.keyCode ? J = !0 : 9 === e.keyCode && (N = Za());
      };
      ma = function(e) {
        16 === e.keyCode && (J = !1);
      };
      O = ib ? function(e) {
        e.target.innerHTML || F(e.target.parentNode.innerHTML);
        Q = e.target;
      } : function(e) {
        var c = e.target;
        if (Q === c) {
          X = v;
        } else if (X) {
          c === X ? (e.stopPropagation(), ka(!0)) : (c.blur && Ea(c), e.preventDefault(), ka());
        } else {
          if (e = Q) {
            Q = v, Ea(e);
          }
          X = c;
          ka(!0);
        }
      };
      Da = function(e, c) {
        var b = Za(), m = ra, x = "nextSibling", l = "firstChild", h;
        J && (c || b - 99 < N && N <= b) && (x = "previousSibling", l = "lastChild");
        for (X = v; e !== m;) {
          if (h) {
            b = e;
            h = !1;
          } else {
            b = e[x];
          }
          if (b) {
            if (1 === b.nodeType) {
              if (Ga(b)) {
                return X = b, !0;
              }
              e = (h = b[l]) || b;
            } else {
              e = b;
            }
          } else {
            e = e.parentNode;
          }
        }
      };
      Ga = function(e, c) {
        var x;
        function b() {
          return "-1" !== Ta(e, "tabindex");
        }
        function m() {
          return 0 < e.offsetHeight * e.offsetWidth;
        }
        if (e.focus) {
          switch({A:c ? 0 : 1, INPUT:2, OBJECT:3, EMBED:3, IFRAME:3, TEXTAREA:3, BUTTON:3, SELECT:3}[$a(e)]) {
            case 1:
              if (nb(e, "href") && b() && m()) {
                return !0;
              }
              break;
            case 2:
              if (b() && !nb(e, "disabled") && m()) {
                return !0;
              }
              break;
            case 3:
              if (b() && !nb(e, "disabled") && m()) {
                return !0;
              }
              break;
            default:
              if ((x = Ta(e, "tabindex")) && "-1" !== x && m()) {
                return !0;
              }
          }
        }
      };
      ka = function(e) {
        za = 0;
        X && (ib || ja(X, "blur", V), Q = X, X = v, e || Q.focus());
      };
      if (!ib) {
        U = function(e) {
          var c = e.target, b;
          if (Q && Ga(c, !0)) {
            b = Q;
            Q = v;
            Ea(b);
            X = c;
            e.stopPropagation();
            e.preventDefault();
            ka();
          }
        };
        ha = function(e) {
          e.target === M && (X = v);
        };
        V = function(e) {
          e = e.target;
          Pa(e, "blur", V);
          Q === e && Da(e) && (za || (za = ba(ka)));
        };
        Ea = function(e) {
          Pa(e, "blur", V);
          e.blur();
        };
      }
    }
    D && cb(function() {
      for (var e = Db(ra, "a"), c = e.length, b = 0, m; b < c; ++b) {
        m = e[b], "-1" === Ta(m, "tabindex", !0) ? mb(m, "tabindex", !0) : nb(m, "href", !0) && !nb(m, "tabindex", !0) && ub(m, "tabindex", pb, !0);
      }
      e = Db(ra, "input");
      b = 0;
      for (c = e.length; b < c; ++b) {
        m = e[b], "hidden" === Ta(m, "type") && mb(m, "tabindex", !0);
      }
    });
    if (7.5 <= D && 8 > D) {
      xa = M.activeElement;
      cb(function() {
        ja(M, "keydown", la);
        ja(M, "keyup", Na);
        jc(ra, Ma);
        ja(aa, "blur", n);
        ja(ra, "click", d);
      });
      la = function(e) {
        16 === e.keyCode ? sa = !0 : 9 === e.keyCode && Za();
      };
      Na = function(e) {
        16 === e.keyCode && (sa = !1);
      };
      Ma = function(e) {
        var c = e.target, b, m, x, l, h, B;
        if (xa === c) {
          ca = v;
        } else {
          function bz() {
            b = xa;
            Za();
            m = ra;
            x = "nextSibling";
            l = "firstChild";
            sa && (x = "previousSibling", l = "lastChild");
            for (ca = v; b !== m;) {
              if (B) {
                h = b;
                B = !1;
              } else {
                h = b[x];
              }
              if (h) {
                if (1 === h.nodeType) {
                  if (Ja(h)) {
                    ca = h;
                    b = !0;
                    return;
                  }
                  b = (B = h[l]) || h;
                } else {
                  b = h;
                }
              } else {
                b = b.parentNode;
              }
            }
            b = void 0;
          }
          bz();
          bz = !1;
          b ? c !== ca && (e.stopPropagation(), e.preventDefault(), c.blur(), ca.focus(), a()) : xa = c;
        }
      };
      Ja = function(e, c) {
        var m;
        function b() {
          return 0 < e.offsetHeight * e.offsetWidth;
        }
        if (e.focus) {
          switch({A:c ? 0 : 1, INPUT:2, OBJECT:3, EMBED:3, IFRAME:3, TEXTAREA:3, BUTTON:3, SELECT:3}[$a(e)]) {
            case 1:
              if (nb(e, "href") && b()) {
                return !0;
              }
              break;
            case 2:
              if ("hidden" !== Ta(e, "type") && b()) {
                return !0;
              }
              break;
            case 3:
              if (b()) {
                return !0;
              }
              break;
            default:
              if ((m = Ta(e, "tabindex")) && "-1" !== m && b()) {
                return !0;
              }
          }
        }
      };
      a = function(e) {
        ca && (xa = ca, ca = v, e || xa.focus());
      };
      d = function(e) {
        e = e.target;
        Ja(e, !0) && (ca = e, a(!0));
      };
      n = function(e) {
        e.target === M && (ca = v);
      };
    }
    5.5 <= z && 8 > z && jb && Bc(function(e) {
      for (var c = Db(ra, "a"), b = c.length, m = 0; m < b; ++m) {
        c[m].hideFocus = !e;
      }
    });
    if (!Cc && jb) {
      A = function() {
        u = wa(zb, "link", {type:"text/css", rel:"stylesheet", media:"screen", href:Ba + "css/" + bc + "hc/" + rc});
        if (Oc || 5.5 <= z && 9 > z && Nc) {
          Fb(ra, "js-canuse-css-rotate-when-forced-colors-mode"), F("js-canuse-css-rotate-when-forced-colors-mode!");
        }
        A = v;
      };
      Bc(function(e) {
        e && !u ? A() : u && (e ? zb.appendChild(u) : Sa(u));
      });
    }
    Ob(function(e) {
      if (e) {
        return Rc(P, "web-doc-base", "mmmmmmmmmmlliiiiiiiii\ueab0", [1, Ba + "iconfont/woff2.css", 2, Ba + "iconfont/woff.css", 3, Ba + "iconfont/ttf.css", 5, Ba + "iconfont/eot.css", 6, Ba + "iconfont/svg.css"], "js-myIconFont-testCssReady", S, Z), P = v, !0;
      }
    });
    L = 8 <= ea(8) && 9 > D;
    R = 9 <= z || kb || 1.8 <= Y || Bb || 8 <= ea(8) || 9 <= ea(9) || 3 <= ea(22) || od || 312.6 <= qa && 312.7 >= qa || 419.3 <= qa || Fa;
    S = "IE";
    Z = "\ueadb";
    na = {YouTube:"\ud83d\udcfa", Windows:"\ud83e\ude9f", Twitter:"\ud83d\udd4a", Samsung:"\ud83e\ude90", Safari:"\ud83e\udded", Opera:"\ueade", Netscape:"\ue901", Linux:"\ud83d\udc27", IE:"\ueadb", Github:"\ueab0", Firefox:"\ud83e\udd8a", Edge:"\ueadc", Chrome:"\uead9", Browser:"\ud83c\udf10", Apple:"\ud83c\udf4e", Android:"\ud83e\udd16"};
  })();
  (function() {
    function P(f) {
      var p = Z.length, I, K, da, y, T, W, fa;
      if (13 === (f.keyCode || f.Z) || f.type !== na) {
        for (; p;) {
          T = Z[--p];
          if (T.B === this || T.m === this) {
            p = T.B;
            W = I = T.m;
            if (T.M) {
              if (La(p, "width", T.X), p.src = T.W, ic(W, T.R), p = T.H) {
                ab(p, T.P), gd(p, "js-captioned-thumbnail__large");
              }
            } else {
              if (K = T.K) {
                delete T.K;
                if (T.J) {
                  for (; I = Oa(I);) {
                    if (!ob(I, "caption")) {
                      fa = $a(I);
                      if ("DIV" === fa || "P" === fa || "BLOCKQUOT" === fa || "LI" === fa || "DD" === fa || "TD" === fa || "TH" === fa || "FORM" === fa || "PRE" === fa) {
                        break;
                      }
                    }
                  }
                  I = (I.offsetWidth | 0) - 4;
                  1600 < I && (I = 1600);
                  if (2 === T.J) {
                    K = K.split("=");
                    fa = K.length;
                    if (da = K[fa - 1]) {
                      (y = sb(da.substr(1))) && da === "s" + y ? K[fa - 1] = "w" + I : K[fa] = "w" + I;
                    }
                    K = K.join("=");
                  } else {
                    K = K.split("/");
                    fa = K.length;
                    if (da = K[fa - 2]) {
                      (y = sb(da.substr(1))) && da === "s" + y ? K[fa - 2] = "w" + I : K.splice(fa - 1, 0, "w" + I);
                    }
                    K = K.join("/");
                  }
                }
                T.U = K;
              }
              T.R = fd(W);
              Fb(W, "js-pica-thumbnail__large");
              La(p, "width", "");
              p.src = T.U;
              if (p = T.H) {
                ab(p, ""), Fb(p, "js-captioned-thumbnail__large");
              }
            }
            T.M = !T.M;
            break;
          }
        }
        J(f);
      }
    }
    function J(f) {
      f.preventDefault();
      f.stopPropagation();
    }
    function N(f) {
      var p = oa;
      if (Rb) {
        if (ta && !p) {
          if (Za() < ta) {
            return;
          }
          ta = v;
        }
        7 === f ? (O("t"), Ha = 0) : (O("s"), Ha && (Ha = Lb(Ha)), E = qc());
        p ? (oa = Q(v, p[0], p[1])) || (ta = Za() + 99) : Q();
        Ga();
      } else {
        oa = v;
      }
    }
    function X() {
      O("w.blur");
    }
    function Q(f, p, I) {
      function K(qb) {
        var Dc, Xb;
        W = qb;
        if (H) {
          fa = H + ":translate" + (C ? "3D(0," : "(0,") + qb + (C ? "px,0)" : "px)") + ";-webkit-overflow-scrolling:touch";
        } else if (0 !== qb) {
          if (m || x) {
            Dc = h.offsetWidth;
          }
          fa = m ? "position:fixed;width:" + Dc + "px;top:" + (qb - da + ya) + "px" : l ? "top:" + qb + "px" : "position:absolute;top:" + qb + "px;left:0";
          if (x && fa) {
            Xb = 8 > z ? " " : ",";
            fa += ";clip:rect(" + (0 > qb ? -qb + "px" + Xb + Dc + "px" + Xb + Qa : "0" + Xb + Dc + "px" + Xb + (qb + Qa < Yb ? Qa : Yb - qb)) + "px" + Xb + "0)";
          }
        }
      }
      var da = E, y = B, T = h.offsetTop === y.offsetTop, W = 0, fa = "", bb = !0, Ec, Qa, Yb, Gb, Sb, kc, lc, ld, ud, Hb, Tb;
      if (T) {
        for (var va = 0, ya = 0, Wa = y; Wa && Wa !== ra;) {
          ya += Wa.offsetTop, Wa = Wa.offsetParent;
        }
        W = t;
        Wa = 11 > z ? Ib.offsetHeight : aa.innerHeight;
        Ec = y.offsetHeight;
        Qa = q.offsetHeight;
        Yb = Qa < Ec ? Ec : Qa;
        Gb = da;
        Sb = Gb + Wa;
        kc = ya;
        lc = kc + Yb;
        ld = ya + W;
        ud = ld + Qa;
        y = Gb < kc ? kc : Gb;
        Hb = lc < Sb ? lc : Sb;
        Tb = Hb - y;
        Gb = lc <= Gb;
        Sb = Sb <= kc;
        if (p !== v) {
          bb = ya + p;
          f = bb + I;
          if (Gb || Sb) {
            return Wa <= I ? (p = ya, O("4.1.1")) : Gb ? (p = lc - I, O("4.1.2")) : (p = ya + I - Wa, O("4.1.3")), ta = v, aa.scroll(0, p), O("4.1.*"), oa;
          }
          Qa <= Tb ? (va = 3, O("4.2")) : I <= Tb ? Qa - p <= Tb ? (va = 2, O("4.3.1")) : y <= bb && f <= Hb ? y < ya + W && (va = 4, O("4.3.2")) : y <= bb && bb <= Hb ? (va = 5, O("4.3.3")) : y <= f && f <= Hb ? (va = 4, O("4.3.4")) : f < y ? (va = 4, O("4.3.5")) : (va = 5, O("4.3.6")) : (va = 4, O("4.4"));
          bb = !1;
        } else {
          f !== v ? Qa <= Tb ? (va = 7, bb = !1, O("3.1")) : (W -= 60 * f, va = Hb - ya - Qa, f = y - ya, W < va ? (W = va, O("3.2.1")) : f < W ? (W = f, O("3.2.2")) : O("3.2.3"), va = 6) : Ec <= Qa || (Gb ? (va = 1, O("2.2.1")) : Sb ? O("2.2.2") : Qa <= Tb ? (va = 3, O("2.3")) : y < ld ? (va = 3, O("2.4.1")) : ud < Hb ? (va = 2, O("2.4.2")) : da < ya + Qa - Tb ? O("2.4.3") : (va = 2, O("2.4.4")));
        }
        switch(va) {
          case 0:
            K(0);
            break;
          case 1:
            K(Yb - Qa);
            break;
          case 2:
            K(Hb - ya - Qa);
            break;
          case 3:
            K(y - ya);
            break;
          case 4:
            K(y - ya - p);
            break;
          case 5:
            K(Hb - ya - (p + I));
            break;
          case 6:
            K(W);
        }
        ka(W, Qa, ya, Yb, Wa, p || "-", I || "-");
      } else {
        ka(W, "-", "-", "-", "-", "-", "-");
      }
      ab(q, fa);
      t = W;
      return T && bb;
    }
    function za(f) {
      var p;
      if (Rb && (O("m"), Y && (E = qc(), Ga()), this !== f.target)) {
        p = nc(f.deltaY) ? f.deltaY : nc(f.wheelDeltaY) ? f.wheelDeltaY / 120 : nc(f.wheelDelta) ? f.wheelDelta / -120 : f.detail / ("MozMousePixelScroll" === f.type ? 45 : 1);
        p && Q(9 >= p ? -9 >= p ? -3 : p : 3) && (f.preventDefault(), f.stopPropagation());
      }
    }
    function Aa(f) {
      var p, I, K, da, y;
      if (Rb) {
        p = Y && 0 > Ra.conpare(Xa, "0.9.4");
        I = f.target;
        K = q;
        da = 0;
        if (Eb(K, I)) {
          O(f.type || "ie5focus");
          ja(I, "blur", ma);
          if (H) {
            p = I.getBoundingClientRect(), f = p.bottom - p.top, da = p.top - K.getBoundingClientRect().top | 0;
          } else {
            f = I.offsetHeight;
            y = I;
            if (p) {
              for (var T = []; y && (Y ? Eb(K, y) : K !== y);) {
                for (; y.previousSibling;) {
                  y = y.previousSibling, y.tagName && T.unshift(y.tagName + ":" + y.offsetTop);
                }
                y = y.offsetParent;
              }
              F(T.join());
              y = I;
            }
            for (; y && (Y ? Eb(K, y) : K !== y);) {
              if (p) {
                for (; y.previousSibling;) {
                  y = y.previousSibling, da += y.offsetHeight || 0;
                }
                y = y.parentNode;
              } else {
                da += y.offsetTop, y = y.offsetParent;
              }
            }
          }
          b ? (oa = [da, f], Ha && Lb(Ha), Ha = ba(N, 7, 1 > Y || 536 > qa || 14 > Ca ? 500 : 0)) : (E = qc(), Q(v, da, f));
          U(da, f);
        }
      }
    }
    function ma() {
      Pa(this, "blur", ma);
      U(0, 0);
    }
    function O(f) {
      Va && (k && (k = Lb(k)), k = ba(Da, 0, 1400), Va.innerHTML += " " + f);
    }
    function Da() {
      Va.innerHTML = "";
    }
    function Ga() {
      vb && (La(vb, "top", (E / 10 | 0) + "px"), hb.innerHTML = " scrl:" + (E | 0));
    }
    function ka(f, p, I, K, da, y, T) {
      wb && (La(wb, "top", ((f + I) / 10 | 0) + "px"), La(wb, "height", (p / 10 | 0) + "px"), La(vb, "height", (da / 10 | 0) + "px"), La(Pb, "height", (ra.scrollHeight / 10 | 0) + "px"), Ua.innerHTML = "conY:" + I + "/sidY" + f + ", conH:" + K + "/sidH" + p + ", focY:" + y + " focH:" + T);
    }
    function U(f, p) {
      g && (La(g, "top", (f / 10 | 0) + "px"), La(g, "height", (p / 10 | 0) + "px"));
    }
    function ha() {
      w.call(r);
    }
    function V() {
      M.fullscreenElement || M.fullscreen || M.webkitIsFullscreen || M.msFullscreenElement || aa.fullScreen ? (ub(r, "id", "blog2slide-root"), pa[1].parentNode.insertBefore(G, pa[1]), Ea(), M.onkeydown = sa) : ia && (Sa(G), mb(r, "id"), mb(ia, "id"), ia = M.onkeydown = v);
    }
    function Ea() {
      ia && mb(ia, "id");
      db = 0 < db ? Fc < db ? Fc : db : 0;
      ia = pa[db];
      ub(ia, "id", "blog2slide-current");
    }
    function sa(f) {
      if ("ArrowRight" === f.key || 39 === f.keyCode) {
        ++db, Ea();
      } else if ("ArrowLeft" === f.key || 37 === f.keyCode) {
        --db, Ea();
      }
    }
    Uc = function(f, p, I, K, da) {
      var y, T, W;
      if (xa) {
        F("[CSS Loader] UNSUPPORTED"), ba(p, !1);
      } else {
        if (K) {
          if (Ca && K.href) {
            T = K.cloneNode();
            K.parentNode.insertBefore(T, K);
            Sa(K);
          } else {
            T = K;
          }
        } else {
          T = wa(zb, "link", {type:"text/css", rel:"stylesheet"});
        }
        if (!a) {
          (y = Cb(I)) ? mb(y, "id") : y = wa(ra, "div", {"aria-hidden":"true", className:I});
          W = y.offsetWidth;
          F("[CSS Loader] widthBeforeCSSLoaded = " + W);
          ub(y, "id", I);
        }
        d(T, f, p, y, W, da || ca);
        return T;
      }
    };
    var ca = 5E3, xa = Y && 0 > Ra.conpare(Xa, "0.9.1"), la = 11 <= z || kb || 9 <= D && 9.5 > D, Na = 11 > z, Ma = 7.2 <= D && 7.5 > D, Ja = 9 > Y && !xa || 19 > Ca || 4.3 > gb || 2 > ac || 536 > qa || 6 > Fa || 7 <= D && 9 > D && !Ma, a = !xa && !la && !Na && !Ma && !Ja, d = a ? function(f, p, I) {
      F("[CSS Loader] onload + onerror");
      f.onload = bz;
      f.onerror = function() {
        f.onload = f.onerror = null;
        ba(I, !1);
      };
      f.href = p;
      function bz() {
        f.onload = f.onerror = null;
        ba(I, !0);
      }
      bz = !1;
    } : la ? function(f, p, I, K, da) {
      F("[CSS Loader] onload + mesure");
      f.onload = bz;
      f.href = p;
      function bz() {
        ba(I, n(K, da));
        f.onload = null;
        K = v;
      }
      bz = !1;
    } : Na ? function(f, p, I, K, da) {
      F("[CSS Loader] onreadystatechange + onerror");
      f.onreadystatechange = bz;
      f.href = p;
      function bz() {
        if ("loaded" === f.readyState || "complete" === f.readyState) {
          ba(I, n(K, da)), K = v, f.onreadystatechange = eb;
        }
      }
      bz = !1;
    } : Ja || Ma ? function(f, p, I, K, da, y) {
      function T() {
        fa && (bb = Lb(bb), F("[CSS Loader] onComplete"), va = Za() + 999, ba(W, 0, 99), Ja ? fa.onerror = null : fa.removeEventListener("load", T, !1), fa = v);
      }
      function W() {
        n(K, da) ? (ba(I, !0), K = I = v) : Za() < va ? ba(W, 0, 99) : (ba(I, !1), K = I = v);
      }
      var fa = new Image(), bb = ba(T, 0, y), va;
      Ja ? (F("[CSS Loader] img.onerror + mesure"), fa.onerror = T) : (F('[CSS Loader] img.addEventListener("load") + mesure'), fa.addEventListener("load", T, !1));
      fa.src = f.href = p;
    } : v, n = !a && !xa && function(f, p) {
      F("[CSS Loader] elmTest.offsetWidth = " + f.offsetWidth);
      return f.offsetWidth !== p;
    }, u, A, L, R, S, Z, na, e, c, b, m, x, l, h, B, q, H, t, E, C, oa, ta, Ha, Ua, hb, Va, Pb, vb, wb, g, k, w, r, G, ia, pa, db, Fc;
    Tc = Y && 0 >= Ra.conpare(Xa, "0.9");
    cc = !(7.2 > D || Tc);
    dc = function(f, p) {
      u ? Ya ? M.write('<script src="' + f + '">\x3c/script>') : rb("[DynamicScvriptLoader] Document already loaded! " + f) : Ya || R.length ? R.push(f, p) : S(f, p);
    };
    ec = function(f) {
      u ? F("[DynamicScvriptLoader] " + f + " loaded.") : f === L ? S(R.shift(), R.shift()) : rb(f + " <> " + L);
    };
    u = !cc;
    A = cc && 7.5 > D;
    if (!u) {
      R = [];
      A && (Sc = !0);
      cb(function() {
        S(R.shift(), R.shift());
      });
      S = function(f, p) {
        if (L = f) {
          A ? Gc[0].src = f : wa(zb, "script", {src:f, async:!!p});
        }
      };
    }
    Z = [];
    na = 5.5 <= z && 8 > z ? "keypress" : "keydown";
    if (!Kc) {
      e = fb.transition !== v || fb["-o-transition"] !== v || fb["-moz-transition"] !== v || fb["-webkit-transition"] !== v;
      Ac(function(f) {
        var p, I, K, da, y, T, W;
        if (f.D && Ab) {
          f = f.C;
          p = Oa(f);
          I = "";
          if ("A" === $a(p) && 1 === ad(p).length) {
            da = Ta(p, "href");
            y = da.split("?")[0].split("#")[0].split(".");
            y = (y[y.length - 1] || "").toLowerCase();
            if ((K = 0 < da.indexOf("blogger.googleusercontent.com/img/")) || 0 <= ".jpg.png.gif.bmp.jpeg.webp.".indexOf("." + y + ".")) {
              ja(p, na, P);
              ja(f, "click", P);
              ja(p, "click", J);
              e && (I = f.naturalWidth + "px", La(f, "width", I));
              Fb(p, "js-pica-thumbnail");
              for (y = p; y = Oa(y);) {
                if (ob(y, "caption")) {
                  Fb(y, "js-captioned-thumbnail");
                  T = y;
                  W = hd(T);
                  break;
                }
              }
              Z.push({m:p, H:T, P:W, W:f.src, X:I, K:da, B:f, J:K ? 0 < da.indexOf("/img/a/") ? 2 : 3 : 0 < da.indexOf(".bp.blogspot.com/") ? 1 : 0});
            }
          }
        }
      });
      Nb(function(f, p) {
        for (f = -1; p = Z[++f];) {
          Pa(p.m, na, P), Pa(p.B, "click", P), Pa(p.m, "click", J);
        }
      });
    }
    c = ["jsSidebarFixer1", "jsSidebarFixer2"];
    b = !(9 > z || D || 1 <= Y && 1.3 > Y || Vc);
    m = !(5 > Fa || 2.2 > gb || 6 > ea(12) || Ia(32) && 534 > qa || Ia(34) || 7 > z || 9 > D || 1 > Y);
    x = m || 6 === z || 1 > Y;
    l = 7.5 > D;
    H = td && Oc;
    t = 0;
    E = 0;
    md || Kc || (Ob(function(f) {
      var p;
      if (f) {
        if (!Ab) {
          return !0;
        }
        f = -1;
        h = Cb("jsSide");
        B = Ab;
        if (!h) {
          return !0;
        }
        Qb(N);
        zc(N);
        q = Wb(wc(h), "div", {id:"jsSidebarFixer"});
        ja(aa, "blur", X);
        for (jc(q, Aa); 1 < lb(h).length;) {
          q.appendChild(lb(h)[1]);
        }
        for (; p = c[++f];) {
          jd(Cb(p), za);
        }
        z || kb || 2 > Ca || (C = fb.perspective !== v || fb.MozPerspective !== v || fb["-webkit-perspective"] !== v);
        N();
        return !0;
      }
    }), Nb(function() {
      for (var f = -1, p; p = c[++f];) {
        kd(Cb(p), za);
      }
      Pa(aa, "blur", X);
      id(q, Aa);
    }));
    if (!(5 > Fa || 8 > D)) {
      Ob(function(f) {
        var p;
        if (f) {
          if (!Ab) {
            return !0;
          }
          p = lb(ra);
          f = Wb(p[0], "div");
          if (m) {
            ab(f, "position:fixed;z-index:9999;top:0;left:0;background:#000;color:#6f6;padding:0 .5em 0 70px");
          } else {
            for (; p.length;) {
              f.appendChild(p.shift());
            }
            ib || (ab(f, "width:100%;height:100%;overflow:auto;position:relative"), ab(Ib, "overflow:hidden"), ab(ra, "overflow:hidden"));
            f = bd(f, "div");
            ab(f, "position:absolute;z-index:9999;top:0;left:0;background:#000;color:#6f6;padding:0 .5em 0 70px");
          }
          wa(f, "div", v, H ? "transform" + (C ? "3D" : "") : m ? "pos:fixed" : "pos:absolute");
          p = wa(f, "div");
          Ua = wa(p, "span");
          hb = wa(p, "span");
          Va = wa(f, "div");
          Pb = wa(f, "div");
          ab(Pb, "position:absolute;left:0;top:0;width:54px;background:#242");
          wb = wa(f, "div");
          ab(wb, "position:absolute;left:0;width:54px;background:#363");
          vb = wa(f, "div");
          ab(vb, "position:absolute;left:1px;width:50px;height:50px;border:1px solid #fff");
          g = wa(wb, "div");
          ab(g, "position:absolute;left:0;top:0;width:54px;line-height:0;font-size:0;background:#66c");
          return !0;
        }
      });
    }
    cb(function() {
      function f(T, W, fa, bb) {
        var va = bb ? "div" : "cite";
        if (0 === W.indexOf("urn:isbn:")) {
          W = W.substr(9).toUpperCase().split("-").join("");
          if (13 === W.length) {
            W = W.toString().slice(3, -1);
            for (var ya = 0, Wa = 0; 9 > Wa; Wa++) {
              ya += (W.charAt(Wa) - 0) * (10 - Wa);
            }
            ya = (11 - ya % 11) % 11;
            ya = 10 === ya ? "X" : ya.toString();
            W += ya;
          }
          10 === W.length && (W = "//www.amazon.co.jp/exec/obidos/ASIN/" + W + "/itozyun-22/ref=nosim/");
        }
        fa = bb ? Wb(wc(I), va, {className:fa}) : wa(I, va, {className:fa});
        wa(fa, "a", 0 === W.indexOf("http") || 0 === W.indexOf("//") ? {target:"_blank", rel:"nofollow noopener noreferrer", href:W} : {href:W}, T);
      }
      if (Ab) {
        for (var p = Db(Ab, "blockquote"), I, K = -1, da, y; I = p[++K];) {
          da = Ta(I, "title"), y = Ta(I, "cite"), da && y ? (mb(I, "title"), f(da, y, "js-generated-link-in-blockquote", !0)) : y && (mb(I, "cite"), f(aa.decodeURI ? decodeURI(y) : y, y, "js-generated-cite-in-blockquote"));
        }
      }
    });
    cb(function() {
      var f = Cb("blog2slide-start"), p;
      if (f) {
        p = M.onfullscreenchange !== v ? "f" : M.onmozfullscreenchange !== v ? "mozF" : M.onwebkitfullscreenchange !== v ? "webkitF" : 0;
        w = f.requestFullscreen || f.webkitRequestFullscreen || f.mozRequestFullscreen || f.msRequestFullscreen;
        0 !== p || w ? (f.innerHTML = '<button class="btn">\u30b9\u30e9\u30a4\u30c9\u3092\u958b\u59cb\u3059\u308b</button>', ja(f.firstChild, "click", ha), f = Oa(f), r = Oa(f), pa = Db(f, "section"), G = M.createElement("h1"), G.innerHTML = Db(ra, "h1")[0].innerHTML, Fc = pa.length, pa.splice(0, 0, G), 0 !== p ? ja(M, p + "ullscreenchange", V) : z ? ja(M, "MSFullscreenChange", V, !1) : zc(V)) : Sa(f);
      }
    });
  })();
  Zb = !Ic || .9 > Y || 8 > D || 5.5 > z;
  (function() {
    function P(c) {
      return c === "" + c;
    }
    function J(c, b) {
      return Zb ? new ha(c, b) : new Ic(c, b);
    }
    function N(c, b, m, x, l) {
      var h = V.codeBlocks[V.codeBlocks.length - 1], B = U(), q = B - sa;
      switch(m || 0) {
        case 1:
          V.initRegExpCount++;
          V.initRegExpTotal += q;
          V.initRegExpMax < q && (V.initRegExpMax = q, V.initRegExpSource = l.toString(), V.initRegExpInstance = l);
          break;
        case 2:
          h.decorateCount++;
          h.decorateTime += q;
          break;
        case 3:
          h.updateDOMTime += q;
      }
      if (B - Ea < Na && !x) {
        return sa = B, c(b);
      }
      ba(X, {S:c, V:b});
    }
    function X(c) {
      Ea = sa = U();
      c.S(c.V);
    }
    function Q(c, b) {
      c && Ub[c] || (c = Ma.test(b) ? "default-markup" : "default-code");
      var m = !!Ub[c];
      m && N(u, c, 0, !0);
      return m;
    }
    function za() {
      function c(Ua, hb, Va) {
        hb && (b.g = b.g || [], b.g.push({h:b, s:b.s, L:1, l:B, v:Ua, j:hb, i:Va, N:{}, o:0}));
      }
      var b = ca, m = b.i, x = m[0], l = m[2], h = b.v, B = b.l, q = b.Y.shift(), H = b.N, t, E, C, oa, ta, Ha;
      if (q) {
        t = H[q];
        if (!(0 <= t)) {
          if (E = x[q.charAt(0)]) {
            C = q.match(E[1]);
            t = E[0];
          } else {
            for (t = 0, x = -1; E = l[++x];) {
              if (C = q.match(E[1])) {
                t = E[0];
                break;
              }
            }
          }
          !(E = P(t)) || C && P(C[1]) || (E = !1, t = 11);
          E || (H[q] = t);
        }
        l = b.o;
        H = q.length;
        b.o += H;
        if (E) {
          E = C[1];
          x = q.indexOf(E);
          oa = E.length;
          ta = x + oa;
          C[2] && (ta = H - C[2].length, x = ta - oa);
          c(h + l, q.substr(0, x), m);
          if (oa && Q(t, E)) {
            c(h + l + x, E);
            Ha = !0;
          }
          c(h + l + ta, q.substr(ta), m);
          b.g && b.g.length && (ca = b.g.shift());
          Ha || (ca !== b ? N(d, v, 2) : N(za, v, 2));
        } else {
          B.push(h + l, t), N(za, v, 2);
        }
      } else {
        b.h ? (ca = b.h.g.shift()) ? N(d, v, 2) : (ca = b.h, N(za, v, 2)) : N(R, v, 2);
      }
    }
    function Aa(c) {
      var b, m;
      if (n.length) {
        b = n.shift();
        m = Ga[b];
        if (m.pop) {
          Ga[b] = m = J(m[0], m[1]);
        } else if (P(m)) {
          Ga[b] = m = J(m);
        } else {
          return Aa(c);
        }
        N(Aa, c, 1, !1, m);
      } else {
        N(u, c);
      }
    }
    function ma(c) {
      var x;
      for (var b, m = c.firstChild; m; m = m.nextSibling) {
        x = m.nodeType;
        b = 1 === x ? b ? c : m : 3 === x ? Ja.test(m.nodeValue) ? c : b : b;
      }
      return b === c ? v : b;
    }
    Ub = {ts:[0, 3, [3, 4, 5, 6, 7, 8, 9, 0, 10, 11]], js:"ts", xsl:[1, 13, [12, 13, 14, 15, 16, 17, 18, 19, 20, 21]], xml:"xsl", htm:"xsl", css:[2, 25, [23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33]], mxml:"xsl", html:"xsl", json:[0, 37, [34, 7, 8, 9, 0, 10, 35]], xhtml:"xsl", regex:[1, 40, [36]], "in.tag":[3, 44, [39, 40, 41, 42, 43, 44, 45, 46, 47, 48]], "uq.val":[1, 40, [49]], typescript:"ts", javascript:"ts", "default-code":[4, 57, [52, 3, 4, 5, 53, 7, 8, 9, 0, 10, 11]], "default-markup":"xsl"};
    var O = [{"'":1, '"':1, "\u00a0":2, "\t":2, "\n":2, "\r":2, " ":2, "-num":0}, {}, {"\f":22, "\n":22, "\r":22, "\t":22, " ":22}, {"\n":37, "\r":37, "\t":37, " ":37, "'":38, '"':38}, {"`":50, '"':50, "'":50, "#":51, "\u00a0":2, "\t":2, "\n":2, "\r":2, " ":2, "-num":0}], Da = [[4, 0], [1, 1], [0, 2], [2, 4], [2, 5], ["regex", 6], [5, 7], [4, 8], [7, 9], [0, 10], [0, 11], [3, 12], [0, 14], [8, 15], [2, 16], ["", 17], ["", 18], [3, 19], ["", 20], ["js", 21], ["css", 22], ["in.tag", 23], [0, 24], [1, 
    26], [1, 27], ["css-str", 28], [5, 29], ["css-kw", 30], [2, 31], [2, 32], [4, 33], [4, 34], [0, 35], [3, 36], [5, 38], [3, 39], [1, 41], [0, 42], [6, 43], [9, 45], [10, 46], ["uq.val", 47], [3, 48], ["js", 49], ["js", 50], ["js", 51], ["css", 52], ["css", 53], ["css", 54], [6, 41], [1, 55], [2, 56], [1, 58], [5, 59]], Ga = [["^(?:0x[a-f0-9]+|(?:\\d(?:_\\d+)*\\d*(?:\\.\\d*)?|\\.\\d\\+)(?:e[+\\-]?\\d+)?)[a-z]*", "i"], "^(?:\\'(?:[^\\\\\\'\\r\\n]|\\\\.)*(?:\\'|$)|\\\"(?:[^\\\\\\\"\\r\\n]|\\\\.)*(?:\\\"|$))", 
    "^\\s+", ["(?:(?:\\'(?:[^\\\\\\'\\r\\n]|\\\\.)*(?:\\'|$)|\\\"(?:[^\\\\\\\"\\r\\n]|\\\\.)*(?:\\\"|$)))|(?:\\s+)|(?:\\/\\/[^\\r\\n]*)|(?:\\/\\*[\\s\\S]*?(?:\\*\\/|$))|(?:(?:^\\.?|[+-]|[!=]=?=?|\\#|%=?|&&?=?|\\(|\\*=?|[+\\-]=|->|\\/=?|::?|<<?=?|>>?>?=?|,|;|\\?|@|\\[|~|{|\\^\\^?=?|\\|\\|?=?|break|case|continue|delete|do|else|finally|instanceof|return|throw|try|typeof)\\s*(?:\\/(?=[^/*\\n\\r])(?:[^/\\x5B\\x5C\\n\\r]|\\x5C[\\S\\s]|\\x5B(?:[^\\x5C\\x5D\\n\\r]|\\x5C[\\S\\s])*(?:\\x5D|$))+\\/))|(?:(?:break|continue|do|else|for|if|return|while|auto|case|char|const|default|double|enum|extern|float|goto|inline|int|long|register|restrict|short|signed|sizeof|static|struct|switch|typedef|union|unsigned|void|volatile|catch|class|delete|false|import|new|operator|private|protected|public|this|throw|true|try|typeof|abstract|async|await|constructor|debugger|enum|eval|export|from|function|get|import|implements|instanceof|interface|let|null|of|set|undefined|var|with|yield|Infinity|NaN)\\b)|(?:@[$A-Z_a-z][$0-9@-Z_a-z]*)|(?:(?:[@_]?[A-Z]+[a-z][A-Za-z_$@0-9]*|\\w+_t\\b))|(?:[$A-Z_a-z][$0-9@-Z_a-z]*)|(?:(?:0[Xx][0-9A-Fa-f]+|(?:\\d(?:_\\d+)*\\d*(?:\\.\\d*)?|\\.\\d\\+)(?:[Ee][+\\-]?\\d+)?)[A-Za-z]*)|(?:\\\\[\\s\\S]?)|(?:.[^\\s\\w.$@'\"`/\\\\]*(?!s*\\/))|(?:[\x00-\uffff])", 
    "g"], "^\\/\\/[^\\r\\n]*", "^\\/\\*[\\s\\S]*?(?:\\*\\/|$)", "^(?:^^\\.?|[+-]|[!=]=?=?|\\#|%=?|&&?=?|\\(|\\*=?|[+\\-]=|->|\\/=?|::?|<<?=?|>>?>?=?|,|;|\\?|@|\\[|~|{|\\^\\^?=?|\\|\\|?=?|break|case|continue|delete|do|else|finally|instanceof|return|throw|try|typeof)\\s*(\\/(?=[^/*\\n\\r])(?:[^/\\x5B\\x5C\\n\\r]|\\x5C[\\S\\s]|\\x5B(?:[^\\x5C\\x5D\\n\\r]|\\x5C[\\S\\s])*(?:\\x5D|$))+\\/)", "^(?:break|continue|do|else|for|if|return|while|auto|case|char|const|default|double|enum|extern|float|goto|inline|int|long|register|restrict|short|signed|sizeof|static|struct|switch|typedef|union|unsigned|void|volatile|catch|class|delete|false|import|new|operator|private|protected|public|this|throw|true|try|typeof|abstract|async|await|constructor|debugger|enum|eval|export|from|function|get|import|implements|instanceof|interface|let|null|of|set|undefined|var|with|yield|Infinity|NaN)\\b", 
    ["^@[a-z_$][a-z_$@0-9]*", "i"], "^(?:[@_]?[A-Z]+[a-z][A-Za-z_$@0-9]*|\\w+_t\\b)", ["^[a-z_$][a-z_$@0-9]*", "i"], "^\\\\[\\s\\S]?", "^.[^\\s\\w.$@'\"`/\\\\]*(?!s*\\/)", ["(?:[^<?]+)|(?:<!\\w[^>]*(?:>|$))|(?:<\\!--[\\s\\S]*?(?:-\\->|$))|(?:<\\?(?:[\\s\\S]+?)(?:\\?>|$))|(?:<%(?:[\\s\\S]+?)(?:%>|$))|(?:(?:<[%?]|[%?]>))|(?:<xmp\\b[^>]*>(?:[\\s\\S]+?)<\\/xmp\\b[^>]*>)|(?:<script\\b[^>]*>(?:[\\s\\S]*?)(?:<\\/script\\b[^>]*>))|(?:<style\\b[^>]*>(?:[\\s\\S]*?)(?:<\\/style\\b[^>]*>))|(?:(?:<\\/?[a-z][^<>]*>))|(?:[\x00-\uffff])", 
    "gi"], "^[^<?]+", "^<!\\w[^>]*(?:>|$)", "^<\\!--[\\s\\S]*?(?:-\\->|$)", "^<\\?([\\s\\S]+?)(?:\\?>|$)", "^<%([\\s\\S]+?)(?:%>|$)", "^(?:<[%?]|[%?]>)", ["^<xmp\\b[^>]*>([\\s\\S]+?)<\\/xmp\\b[^>]*>", "i"], ["^<script\\b[^>]*>([\\s\\S]*?)(<\\/script\\b[^>]*>)", "i"], ["^<style\\b[^>]*>([\\s\\S]*?)(<\\/style\\b[^>]*>)", "i"], ["^(<\\/?[a-z][^<>]*>)", "i"], "^[ \\t\\r\\n\\f]+", ["(?:[ \\t\\r\\n\\f]+)|(?:\\\"(?:[^\\n\\r\\f\\\\\\\"]|\\\\(?:\\r\\n?|\\n|\\f)|\\\\[\\s\\S])*\\\")|(?:\\'(?:[^\\n\\r\\f\\\\\\']|\\\\(?:\\r\\n?|\\n|\\f)|\\\\[\\s\\S])*\\')|(?:url\\((?:[^\\)\\\"\\']+)\\))|(?:(?:url|rgb|\\!important|@import|@page|@media|@charset|inherit)(?=[^\\-\\w]|$))|(?:(?:-?(?:[_a-z]|(?:\\\\[0-9a-f]+ ?))(?:[_a-z0-9\\-]|\\\\(?:\\\\[0-9a-f]+ ?))*)\\s*:)|(?:\\/\\*[^*]*\\*+(?:[^\\/*][^*]*\\*+)*\\/)|(?:(?:\x3c!--|--\x3e))|(?:(?:\\d+|\\d*\\.\\d+)(?:%|[a-z]+)?)|(?:#(?:[0-9a-f]{3}){1,2}\\b)|(?:-?(?:[_a-z]|(?:\\\\[\\da-f]+ ?))(?:[_a-z\\d\\-]|\\\\(?:\\\\[\\da-f]+ ?))*)|(?:[^\\s\\w\\'\\\"]+)|(?:[\x00-\uffff])", 
    "gi"], '^\\"(?:[^\\n\\r\\f\\\\\\"]|\\\\(?:\\r\\n?|\\n|\\f)|\\\\[\\s\\S])*\\"', "^\\'(?:[^\\n\\r\\f\\\\\\']|\\\\(?:\\r\\n?|\\n|\\f)|\\\\[\\s\\S])*\\'", ["^url\\(([^\\)\\\"\\']+)\\)", "i"], ["^(?:url|rgb|\\!important|@import|@page|@media|@charset|inherit)(?=[^\\-\\w]|$)", "i"], ["^(-?(?:[_a-z]|(?:\\\\[0-9a-f]+ ?))(?:[_a-z0-9\\-]|\\\\(?:\\\\[0-9a-f]+ ?))*)\\s*:", "i"], "^\\/\\*[^*]*\\*+(?:[^\\/*][^*]*\\*+)*\\/", "^(?:\x3c!--|--\x3e)", ["^(?:\\d+|\\d*\\.\\d+)(?:%|[a-z]+)?", "i"], ["^#(?:[0-9a-f]{3}){1,2}\\b", 
    "i"], ["^-?(?:[_a-z]|(?:\\\\[\\da-f]+ ?))(?:[_a-z\\d\\-]|\\\\(?:\\\\[\\da-f]+ ?))*", "i"], "^[^\\s\\w\\'\\\"]+", ["(?:(?:\\'(?:[^\\\\\\'\\r\\n]|\\\\.)*(?:\\'|$)|\\\"(?:[^\\\\\\\"\\r\\n]|\\\\.)*(?:\\\"|$)))|(?:\\s+)|(?:(?:null|true|false)\\b)|(?:@[$A-Z_a-z][$0-9@-Z_a-z]*)|(?:(?:[@_]?[A-Z]+[a-z][A-Za-z_$@0-9]*|\\w+_t\\b))|(?:[$A-Z_a-z][$0-9@-Z_a-z]*)|(?:(?:0[Xx][0-9A-Fa-f]+|(?:\\d(?:_\\d+)*\\d*(?:\\.\\d*)?|\\.\\d\\+)(?:[Ee][+\\-]?\\d+)?)[A-Za-z]*)|(?:\\\\[\\s\\S]?)|(?:.[^\\s\\w.$@'\"`/\\\\]*)|(?:[\x00-\uffff])", 
    "g"], "^(?:null|true|false)\\b", "^.[^\\s\\w.$@'\"`/\\\\]*", ["(?:[\\s\\S]+)|(?:[\x00-\uffff])", "g"], "^[\\s\\S]+", "^[\\s]+", "^(?:\\\"[^\\\"]*\\\"?|\\'[^\\']*\\'?)", ["(?:[\\s]+)|(?:(?:\\\"[^\\\"]*\\\"?|\\'[^\\']*\\'?))|(?:^<\\/?[a-z](?:[\\w.:-]*\\w)?|\\/?>$)|(?:(?!style[\\s=]|on)[a-z](?:[\\w:-]*\\w)?)|(?:=\\s*(?:[^>\\'\\\"\\s]*(?:[^>\\'\\\"\\s\\/]|\\/(?=\\s))))|(?:[=<>\\/]+)|(?:on\\w+\\s*=\\s*\\\"(?:[^\\\"]+)\\\")|(?:on\\w+\\s*=\\s*\\'(?:[^\\']+)\\')|(?:on\\w+\\s*=\\s*(?:[^\\\"\\'>\\s]+))|(?:style\\s*=\\s*\\\"(?:[^\\\"]+)\\\")|(?:style\\s*=\\s*\\'(?:[^\\']+)\\')|(?:style\\s*=\\s*(?:[^\\\"\\'>\\s]+))|(?:[\x00-\uffff])", 
    "gi"], ["^^<\\/?[a-z](?:[\\w.:-]*\\w)?|\\/?>$", "i"], ["^(?!style[\\s=]|on)[a-z](?:[\\w:-]*\\w)?", "i"], "^=\\s*([^>\\'\\\"\\s]*(?:[^>\\'\\\"\\s\\/]|\\/(?=\\s)))", "^[=<>\\/]+", ['^on\\w+\\s*=\\s*\\"([^\\"]+)\\"', "i"], ["^on\\w+\\s*=\\s*\\'([^\\']+)\\'", "i"], ["^on\\w+\\s*=\\s*([^\\\"\\'>\\s]+)", "i"], ['^style\\s*=\\s*\\"([^\\"]+)\\"', "i"], ["^style\\s*=\\s*\\'([^\\']+)\\'", "i"], ["^style\\s*=\\s*([^\\\"\\'>\\s]+)", "i"], "^(?:\\'(?:[^\\\\\\']|\\\\[\\s\\S])*(?:\\'|$)|\\\"(?:[^\\\\\\\"]|\\\\[\\s\\S])*(?:\\\"|$)|\\`(?:[^\\\\\\`]|\\\\[\\s\\S])*(?:\\`|$))", 
    "^#(?:(?:define|e(?:l|nd)if|else|error|ifn?def|include|line|pragma|undef|warning)\\b|[^\\r\\n]*)", ["(?:(?:\\'(?:[^\\\\\\']|\\\\[\\s\\S])*(?:\\'|$)|\\\"(?:[^\\\\\\\"]|\\\\[\\s\\S])*(?:\\\"|$)|\\`(?:[^\\\\\\`]|\\\\[\\s\\S])*(?:\\`|$)))|(?:#(?:(?:define|e(?:l|nd)if|else|error|ifn?def|include|line|pragma|undef|warning)\\b|[^\\r\\n]*))|(?:\\s+)|(?:<(?:(?:(?:\\.\\.\\/)*|\\/?)(?:[\\w-]+(?:\\/[\\w-]+)+)?[\\w-]+\\.h(?:h|pp|\\+\\+)?|[a-z]\\w*)>)|(?:\\/\\/[^\\r\\n]*)|(?:\\/\\*[\\s\\S]*?(?:\\*\\/|$))|(?:(?:^\\.?|[+-]|[!=]=?=?|\\#|%=?|&&?=?|\\(|\\*=?|[+\\-]=|->|\\/=?|::?|<<?=?|>>?>?=?|,|;|\\?|@|\\[|~|{|\\^\\^?=?|\\|\\|?=?|break|case|continue|delete|do|else|finally|instanceof|return|throw|try|typeof)\\s*(?:\\/(?=[^/*\\n\\r])(?:[^/\\x5B\\x5C\\n\\r]|\\x5C[\\S\\s]|\\x5B(?:[^\\x5C\\x5D\\n\\r]|\\x5C[\\S\\s])*(?:\\x5D|$))+\\/))|(?:(?:break|continue|do|else|for|if|return|while|auto|case|char|const|default|double|enum|extern|float|goto|inline|int|long|register|restrict|short|signed|sizeof|static|struct|switch|typedef|union|unsigned|void|volatile|catch|class|delete|false|import|new|operator|private|protected|public|this|throw|true|try|typeof|alignas|alignof|align_union|asm|axiom|bool|concept|concept_map|const_cast|constexpr|decltype|delegate|dynamic_cast|explicit|export|friend|generic|late_check|mutable|namespace|noexcept|noreturn|nullptr|property|reinterpret_cast|static_assert|static_cast|template|typeid|typename|using|virtual|where|break|continue|do|else|for|if|return|while|auto|case|char|const|default|double|enum|extern|float|goto|inline|int|long|register|restrict|short|signed|sizeof|static|struct|switch|typedef|union|unsigned|void|volatile|catch|class|delete|false|import|new|operator|private|protected|public|this|throw|true|try|typeof|abstract|add|alias|as|ascending|async|await|base|bool|by|byte|checked|decimal|delegate|descending|dynamic|event|finally|fixed|foreach|from|get|global|group|implicit|in|interface|internal|into|is|join|let|lock|null|object|out|override|orderby|params|partial|readonly|ref|remove|sbyte|sealed|select|set|stackalloc|string|select|uint|ulong|unchecked|unsafe|ushort|value|var|virtual|where|yield|break|continue|do|else|for|if|return|while|auto|case|char|const|default|double|enum|extern|float|goto|inline|int|long|register|restrict|short|signed|sizeof|static|struct|switch|typedef|union|unsigned|void|volatile|catch|class|delete|false|import|new|operator|private|protected|public|this|throw|true|try|typeof|abstract|assert|boolean|byte|extends|finally|final|implements|import|instanceof|interface|null|native|package|strictfp|super|synchronized|throws|transient|break|continue|do|else|for|if|return|while|auto|case|char|const|default|double|enum|extern|float|goto|inline|int|long|register|restrict|short|signed|sizeof|static|struct|switch|typedef|union|unsigned|void|volatile|catch|class|delete|false|import|new|operator|private|protected|public|this|throw|true|try|typeof|abstract|async|await|constructor|debugger|enum|eval|export|from|function|get|import|implements|instanceof|interface|let|null|of|set|undefined|var|with|yield|Infinity|NaN|caller|delete|die|do|dump|elsif|eval|exit|foreach|for|goto|if|import|last|local|my|next|no|our|print|package|redo|require|sub|undef|unless|until|use|wantarray|while|BEGIN|END|break|continue|do|else|for|if|return|while|and|as|assert|class|def|del|elif|except|exec|finally|from|global|import|in|is|lambda|nonlocal|not|or|pass|print|raise|try|with|yield|False|True|None|break|continue|do|else|for|if|return|while|alias|and|begin|case|class|def|defined|elsif|end|ensure|false|in|module|next|nil|not|or|redo|rescue|retry|self|super|then|true|undef|unless|until|when|yield|BEGIN|END|break|continue|do|else|for|if|return|while|case|done|elif|esac|eval|fi|function|in|local|set|then|until)\\b)|(?:@[$A-Z_a-z][$0-9@-Z_a-z]*)|(?:(?:[@_]?[A-Z]+[a-z][A-Za-z_$@0-9]*|\\w+_t\\b))|(?:[$A-Z_a-z][$0-9@-Z_a-z]*)|(?:(?:0[Xx][0-9A-Fa-f]+|(?:\\d(?:_\\d+)*\\d*(?:\\.\\d*)?|\\.\\d\\+)(?:[Ee][+\\-]?\\d+)?)[A-Za-z]*)|(?:\\\\[\\s\\S]?)|(?:.[^\\s\\w.$@'\"`/\\\\]*(?!s*\\/))|(?:[\x00-\uffff])", 
    "g"], "^<(?:(?:(?:\\.\\.\\/)*|\\/?)(?:[\\w-]+(?:\\/[\\w-]+)+)?[\\w-]+\\.h(?:h|pp|\\+\\+)?|[a-z]\\w*)>", "^(?:break|continue|do|else|for|if|return|while|auto|case|char|const|default|double|enum|extern|float|goto|inline|int|long|register|restrict|short|signed|sizeof|static|struct|switch|typedef|union|unsigned|void|volatile|catch|class|delete|false|import|new|operator|private|protected|public|this|throw|true|try|typeof|alignas|alignof|align_union|asm|axiom|bool|concept|concept_map|const_cast|constexpr|decltype|delegate|dynamic_cast|explicit|export|friend|generic|late_check|mutable|namespace|noexcept|noreturn|nullptr|property|reinterpret_cast|static_assert|static_cast|template|typeid|typename|using|virtual|where|break|continue|do|else|for|if|return|while|auto|case|char|const|default|double|enum|extern|float|goto|inline|int|long|register|restrict|short|signed|sizeof|static|struct|switch|typedef|union|unsigned|void|volatile|catch|class|delete|false|import|new|operator|private|protected|public|this|throw|true|try|typeof|abstract|add|alias|as|ascending|async|await|base|bool|by|byte|checked|decimal|delegate|descending|dynamic|event|finally|fixed|foreach|from|get|global|group|implicit|in|interface|internal|into|is|join|let|lock|null|object|out|override|orderby|params|partial|readonly|ref|remove|sbyte|sealed|select|set|stackalloc|string|select|uint|ulong|unchecked|unsafe|ushort|value|var|virtual|where|yield|break|continue|do|else|for|if|return|while|auto|case|char|const|default|double|enum|extern|float|goto|inline|int|long|register|restrict|short|signed|sizeof|static|struct|switch|typedef|union|unsigned|void|volatile|catch|class|delete|false|import|new|operator|private|protected|public|this|throw|true|try|typeof|abstract|assert|boolean|byte|extends|finally|final|implements|import|instanceof|interface|null|native|package|strictfp|super|synchronized|throws|transient|break|continue|do|else|for|if|return|while|auto|case|char|const|default|double|enum|extern|float|goto|inline|int|long|register|restrict|short|signed|sizeof|static|struct|switch|typedef|union|unsigned|void|volatile|catch|class|delete|false|import|new|operator|private|protected|public|this|throw|true|try|typeof|abstract|async|await|constructor|debugger|enum|eval|export|from|function|get|import|implements|instanceof|interface|let|null|of|set|undefined|var|with|yield|Infinity|NaN|caller|delete|die|do|dump|elsif|eval|exit|foreach|for|goto|if|import|last|local|my|next|no|our|print|package|redo|require|sub|undef|unless|until|use|wantarray|while|BEGIN|END|break|continue|do|else|for|if|return|while|and|as|assert|class|def|del|elif|except|exec|finally|from|global|import|in|is|lambda|nonlocal|not|or|pass|print|raise|try|with|yield|False|True|None|break|continue|do|else|for|if|return|while|alias|and|begin|case|class|def|defined|elsif|end|ensure|false|in|module|next|nil|not|or|redo|rescue|retry|self|super|then|true|undef|unless|until|when|yield|BEGIN|END|break|continue|do|else|for|if|return|while|case|done|elif|esac|eval|fi|function|in|local|set|then|until)\\b"], 
    ka = "pln str com pun lit kwd atv typ dec tag atn src".split(" "), U = $b.now || function() {
      return +new $b();
    }, ha, V = {useRegExpCompat:Zb, initRegExpTotal:0, initRegExpMax:0, initRegExpSource:"", initRegExpCount:0, codeBlocks:[]}, Ea, sa, ca, xa, la, Na, Ma, Ja, a, d, n, u, A, L, R, S, Z, na, e;
    Ea = U();
    Na = 5 > z ? 60 : 5.5 > z ? 0 : Zb ? 20 : 10;
    xb = [function(c) {
      aa.RegExpCompat = ha = c;
    }, function() {
      Ma = J("^\\s*<");
      Ja = J("\\S");
    }];
    Zb || (xb[1](), xb = v);
    a = function() {
      var c = ca, b = c.T, m = A(c.s, c.L), x = c.j = m.j;
      c.F = m.F;
      Q(b, x) || (ca = v, N(e, v, 0, !0));
    };
    d = function() {
      var c = ca;
      c.Y = c.j.match(c.i[1]) || [];
      c.l.push(c.v, 0);
      N(za, v, 2);
    };
    n = [];
    u = function(c) {
      function b(t) {
        var E = t;
        0 <= t && (E = Da[t]);
        0 <= E[1] && (E[1] = m(E[1]));
        return E;
      }
      function m(t) {
        var E = t;
        return 0 <= t && (E = Ga[t], !E.exec) ? (n.push(t), t) : E;
      }
      var x = ca, l = Ub[c], h, B;
      P(l) && (l = Ub[c] = Ub[l]);
      h = l[0];
      if (0 <= h) {
        h = O[h];
        if (0 <= h["-num"]) {
          B = h["-num"];
          delete h["-num"];
          for (var q = -1; 9 > q;) {
            h["" + ++q] = B;
          }
        }
        l[0] = h;
      }
      for (var H in h) {
        h[H] = b(h[H]);
      }
      l[1] = m(l[1]);
      h = l[2];
      q = 0;
      for (B = h.length; q < B; ++q) {
        h[q] = b(h[q]);
      }
      n.length ? N(Aa, c, 2) : (x.i ? x.h && (x.h.g[0].i = l) : x.i = l, N(d, v, 1));
    };
    A = function(c, b) {
      function m(H) {
        var t = H.nodeType;
        if (1 === t) {
          if (!ob(H, "nocode")) {
            for (t = H.firstChild; t; t = t.nextSibling) {
              m(t);
            }
            t = $a(H);
            if ("BR" === t || "LI" === t) {
              x[B] = "\n", h[B << 1] = l++, h[B++ << 1 | 1] = H;
            }
          }
        } else if (3 === t || 4 === t) {
          if (t = H.nodeValue) {
            t = b ? t.split("\r\n").join("\n").split("\r").join("\n") : t.split("\t").join(" ").split("\r").join(" ").split("\n").join(" "), x[B] = t, h[B << 1] = l, l += t.length, h[B++ << 1 | 1] = H;
          }
        }
      }
      var x = [], l = 0, h = [], B = 0, q;
      m(c);
      q = x.join("");
      "\n" === q.charAt(q.length - 1) && (q = q.substr(0, q.length - 1));
      return {j:q, F:h};
    };
    L = function(c, b, m) {
      var H;
      function x(t) {
        var E = t.nodeType, C, oa, ta;
        if (1 === E && !ob(t, "nocode")) {
          if ("BR" === $a(t)) {
            l(t), t.parentNode && Sa(t);
          } else {
            for (t = t.firstChild; t; t = t.nextSibling) {
              x(t);
            }
          }
        } else if ((3 === E || 4 === E) && m) {
          C = t.nodeValue;
          oa = C.indexOf("\r\n");
          ta = 2;
          -1 === oa && (oa = C.indexOf("\n"), ta = 1);
          -1 === oa && (oa = C.indexOf("\r"));
          -1 !== oa && (E = C.substr(0, oa), t.nodeValue = E, (C = C.substr(oa + ta)) && xc(t, C), l(t), E || Sa(t));
        }
      }
      function l(t) {
        function E(oa, ta) {
          var Ha = ta ? oa.cloneNode(!1) : oa, Ua = oa.parentNode, hb;
          if (Ua) {
            Ua = E(Ua, 1);
            hb = oa.nextSibling;
            Ua.appendChild(Ha);
            for (var Va = hb; Va; Va = hb) {
              hb = Va.nextSibling, Ua.appendChild(Va);
            }
          }
          return Ha;
        }
        for (; !t.nextSibling;) {
          if (t = t.parentNode, !t) {
            return;
          }
        }
        t = E(t.nextSibling, 0);
        for (var C; (C = t.parentNode) && 1 === C.nodeType;) {
          t = C;
        }
        B.push(t);
      }
      for (var h = M.createElement("li"); c.firstChild;) {
        h.appendChild(c.firstChild);
      }
      for (var B = [h], q = 0; q < B.length; ++q) {
        x(B[q]);
      }
      if (b === (b | 0)) {
        if (10 <= b && 7.2 > D) {
          H = M.createElement("ol");
          H.innerHTML = '<li value="' + b + '">' + h.innerHTML + "</li>";
          B[0] = H.firstChild;
        } else {
          ub(h, "value", b);
        }
      }
      H = wa(c, "ol", {className:"linenums"});
      c = Math.max(0, b - 1 | 0) || 0;
      q = 0;
      for (b = B.length; q < b; ++q) {
        h = B[q], ic(h, "L" + (q + c) % 10), h.firstChild || cd(h, "\u00a0"), H.appendChild(h);
      }
    };
    R = function() {
      var c = ca, b = c.j, m = b.length, x = 0, l = c.F, h = l.length, B = 0, q = c.l, H = q.length, t = 0, E, C, oa, ta, Ha, Ua;
      q[H] = m;
      for (C = E = 0; C < H;) {
        q[C] !== q[C + 2] ? (q[E++] = q[C++], q[E++] = q[C++]) : C += 2;
      }
      H = E;
      for (C = E = 0; C < H;) {
        oa = q[C];
        ta = q[C + 1];
        for (C += 2; C + 2 <= H && q[C + 1] === ta;) {
          C += 2;
        }
        q[E++] = oa;
        q[E++] = ta;
      }
      q.length = E;
      c = c.s;
      H = "";
      c && (H = c.style.display, La(c, "display", "none"));
      for (; B < h;) {
        E = l[B + 2] || m;
        oa = q[t + 2] || m;
        C = Math.min(E, oa);
        ta = l[B + 1];
        if (1 !== ta.nodeType && (Ha = b.substring(x, C))) {
          9 > z && (Ha = Ha.split("\n").join("\r"));
          Ua = Wb(ta, "span", {className:ka[q[t + 1]]}, Ha);
          Sa(ta);
          x < E && (l[B + 1] = xc(Ua, b.substring(C, E)));
        }
        x = C;
        x >= E && (B += 2);
        x >= oa && (t += 2);
      }
      c && La(c, "display", H);
      ca = v;
      N(e, v, 3, !0);
    };
    S = [];
    V.readyTime = U() - Ea;
    Ob(function(c) {
      if (c) {
        c = [Mb("pre"), Mb("code"), Mb("xmp")];
        for (var b = 0; b < c.length; ++b) {
          for (var m = 0, x = c[b].length; m < x; ++m) {
            na(c[b][m]);
          }
        }
        return !0;
      }
    });
    na = function(c) {
      S.push(c);
      Z = S.length;
      1 === Z && (Hc ? ba(Hc, e) : xb ? xb.push(function() {
        ba(e);
      }) : ba(e));
    };
    e = function() {
      var b, l, h;
      function c(B, q) {
        return (B.split(q)[1] || "").split(" ")[0];
      }
      if (!ca) {
        Z !== S.length && la && la(Z - S.length, Z);
        b = S.shift();
        if (b) {
          Ea = U();
          if (ob(b, "prettyprint") && !ob(b, "prettyprinted")) {
            for (var m = !1, x = b.parentNode; x !== ra; x = x.parentNode) {
              l = $a(x);
              if (("PRE" === l || "XMP" === l || "CODE" === l) && ob(x, "prettyprint")) {
                m = !0;
                break;
              }
            }
            if (!m) {
              m = b.className;
              Fb(b, "prettyprinted");
              x = !1;
              if (!x) {
                x = c(m, "lang-") || c(m, "language-");
                !x && (h = ma(b)) && "CODE" === $a(h) && (x = c(h.className, "lang-") || c(h.className, "language-"));
              }
              l = $a(b);
              "PRE" === l || "XMP" === l ? l = 1 : (l = b.currentStyle, h = M.defaultView, l = (l = l ? l.whiteSpace : h && h.getComputedStyle ? h.getComputedStyle(b, null).getPropertyValue("white-space") : 0) && "pre" === l.substr(0, 3));
              h = !1;
              (h = "true" === h || +h) || (h = c(m, "linenums:") || ob(b, "linenums"), h = h.length ? +h : h);
              h && L(b, h, l);
              ca = {T:x, s:b, $:h, L:l, v:0, o:0, N:{}, l:[]};
              V.codeBlocks.push({elm:b, lang:x, readyTime:U() - Ea, decorateTime:0, decorateCount:0, updateDOMTime:0});
              N(a);
              return;
            }
          }
          N(e, v, 0, !0);
        } else {
          xa && xa(V);
        }
      }
    };
    aa.PR = {RegExpProxy:J, prettifyElement:na, registerCompleteHandler:function(c, b) {
      xa = c;
      la = b;
    }};
  })();
  Gc = M.scripts || Mb("script");
  yc = M.currentScript || Gc[Gc.length - 1];
  if ("SCRIPT" === yc.tagName) {
    Ba = yc.src.split("/");
    --Ba.length;
    "js" === Ba[Ba.length - 1] && --Ba.length;
    (Ba = Ba.join("/")) && (Ba += "/");
  } else {
    Ba = "";
  }
  F("[p_assetUrl] " + Ba);
  md = sd || "1" === Ta(ra, "mob");
  bc = (md ? "mb" : "pc") + "/";
  cb(function() {
    var P;
    (P = Cb("logger")) || alert("#logger not found!");
    P ? (F = bz, rb = function(J) {
      wa(P, "DIV", {style:{color:"red"}}, J);
    }, aa.onerror = function(J, N, X) {
      rb(J + ", " + N + ", " + X);
      return !0;
    }) : aa.console ? (F = console.log, rb = console.error) : D ? (F = eb, rb = opera.postError) : F = rb = eb;
    for (; gc.length;) {
      F(gc.shift());
    }
    for (; hc.length;) {
      rb(hc.shift());
    }
    gc = hc = v;
    function bz(J) {
      wa(P, "DIV", v, J);
    }
    bz = !1;
  });
  6.1 > Fa && (Qb ? Qb(uc) : ja(aa, "scroll", uc));
  Nb(Xc);
  6.1 > Fa && (Qb ? Qb(vc) : ja(aa, "scroll", vc));
  Nb(Yc);
  10 > z || (9 > D || Y && 0 > Ra.conpare(Xa, "0.9.6") || !Jb && !aa.addEventListener ? M.write('<link href="' + Ba + "css/" + bc + rc + '" rel="stylesheet"' + (8 > D ? "" : ' media="screen,handheld,projection,print"') + ">") : 419.13 > qa && cb(function() {
    wa(zb, "link", {href:Ba + "css/" + bc + rc, rel:"stylesheet", media:"screen,handheld,projection,tv,print"});
  }));
  if (Zb) {
    if (cc) {
      Hc = function(P) {
        aa.RegExpCompat = bz;
        Hc = v;
        dc(Ba + "js/regexpcompat.js");
        function bz(J) {
          for (var N; N = xb.shift();) {
            N(J);
          }
          xb = v;
          ba(P);
          ec(Ba + "js/regexpcompat.js");
        }
        bz = !1;
      };
    } else {
      aa.RegExpCompat = function(P) {
        for (var J; J = xb.shift();) {
          J(P);
        }
        xb = v;
        ec(Ba + "js/regexpcompat.js");
      }, dc(Ba + "js/regexpcompat.js");
    }
  }
})(ua, this, function() {
}, this.RegExp, document, navigator, Function, Date, parseFloat, isFinite, setTimeout, clearTimeout, setInterval, void 0);

