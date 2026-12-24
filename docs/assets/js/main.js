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
(function(Ga, aa, Va, oc, I, Xb, Tc, Jb, cb, Yb, Zb, pc, $b, v) {
  function V(M) {
    if (Ga[0] === M) {
      return Ja === Ja + "" ? cb(Ja) : Ja;
    }
  }
  function Aa(M) {
    var K = Ga[3];
    if (Ga[2] === M) {
      return K === K + "" ? cb(K) : K;
    }
  }
  function ib(M) {
    var K = ib.O || (ib.O = {}), J = K[M], R, N;
    if (J) {
      return J;
    }
    J = M.split("-");
    R = J.length;
    if (2 > R) {
      return M;
    }
    for (; 1 < R;) {
      N = J[--R];
      J[R] = N.charAt(0).toUpperCase() + N.substr(1);
    }
    return K[M] = J.join("");
  }
  function ac() {
    return 6 > A ? oa.scrollTop : A ? wb.scrollTop : aa.pageYOffset;
  }
  var oa = I.body, Ra = oa.style, wb, jb, qb, Ja = Ga[1], A = V(2) || V(3), rb = V(7), Wa = V(5) || V(6), D = V(8) || V(9), T = V(11) || V(12), Eb = T && 0 <= Ga.conpare(Ja, "1.9.1"), kb = V(13), la = V(16), Da = V(17) || V(18), qc = V(10) || V(26), xa = V(21) || V(23), rc = V(24), Xa = V(22), Kb = V(25), Uc = xa || rc || Xa || Kb, sc = xa && cb(Xb.userAgent.split("Edg/")[1]), Vc = cb(Xb.appVersion.split("Trident/")[1]) + 4, sb = Aa(37) || Aa(38) || Aa(39), Wc = Aa(40) || Aa(41) || Aa(42) || Aa(43), 
  Xc = 0 <= Xb.userAgent.indexOf("Googlebot/"), db = 0.9 > T, bc = (rb ? "ie5mac" : 5.5 > A ? "ie5win" : 6 > A ? "ie55" : 10 > A ? "ie" + (A | 0) : 7.2 > D ? "opr70" : 8 > D ? "opr72" : 9.5 > D ? "opr" + (D | 0) : T && !Eb ? 1.4 <= T ? "gck19" : 1.3 <= T ? "gck13" : 1 <= T ? "gck12" : db ? 0.8 <= T ? "gck08" : "gck07" : "gck09" : "modern") + ".css", Lb = "", Yc = Aa(1) || Aa(2) || Aa(3) || Aa(4) || Aa(8) || Aa(9), tc, lb = 8 > A || 7.2 > D ? !1 : v, uc = Ra.transform !== v ? "transform" : Ra["-o-transform"] !== 
  v ? "-o-transform" : Ra["-ms-transform"] !== v ? "-ms-transform" : Ra.MozTransform !== v ? "-moz-transform" : Ra["-webkit-transform"] !== v ? "-webkit-transform" : "", Sa = [], vc = [], Ta = [], cc, wc, xc, yc, Mb, zc, Ac, Nb, Ob, Bc = !1, Zc = 525 > la || 3.1 > Da || 2.2 > Xa || 10 > D || T && !Eb || V(26) || 10 > V(3) || Aa(34) || Aa(32) || Aa(3), Y, xb, Pb, Cc, $c = !!oa.getBoundingClientRect, dc, Dc, ec, Ec, Na = Jb.now || function() {
    return +new Jb();
  }, tb, ub, Fc, mb, Gc, Oa, eb, Hc, fc, Pa, Qb, Ic, gc, Ba, nb, Jc, Kc, Ka, Ha, fb, Ya, Za, Lc, Rb, $a, ob, Mc, Ua, Fb, Nc, ab, fa, La, Qa, vb, ic, yb, zb, Gb, jc, Sb, Oc, Pc, Qc, Hb, Ma, kc, Db, Wb, hb, mc, hc, ta, Sc, nc;
  (function() {
    function M() {
      for (var ba, W = 0, Z = Na(); W < ka.length;) {
        Z < ka[0].t ? ++W : (ba = ka.splice(W, 1)[0], ba.f(ba.p));
      }
      ca = ka.length ? Zb(M, va) : 0;
    }
    function K() {
      for (var ba, W = 0; W < N.length; ++W) {
        ba = N[W], ba.f();
      }
    }
    function J() {
      ja && (ja = clearInterval(ja));
    }
    function R() {
      ca && (ca = pc(ca));
    }
    Pb = function(ba) {
      N.length || (ja = $b(K, pa));
      N.push({f:ba, u:++qa});
      return qa;
    };
    Cc = function(ba) {
      for (var W = N.length, Z; Z = N[--W];) {
        if (Z.u === ba) {
          N.splice(W, 1);
          N[0] || J();
          break;
        }
      }
      return 0;
    };
    dc = function() {
      ja && (J(), ja = $b(K, pa));
    };
    Dc = J;
    var N = [], pa = 500, qa = 0, ja, ka, va, ya, ca;
    if (5 > A || rb) {
      aa._wdb_onlooptimer = K, K = "_wdb_onlooptimer()";
    }
    Y = function(ba, W, Z) {
      ka.length || (ca = Zb(M, va));
      ka.push({f:ba, p:W, u:++ya, t:Na() + (va < Z ? Z : va)});
      return ya;
    };
    xb = function(ba) {
      for (var W = ka.length, Z; Z = ka[--W];) {
        if (Z.u === ba) {
          ka.splice(W, 1);
          break;
        }
      }
      return 0;
    };
    ec = function() {
      ca && (R(), ca = Zb(M, va));
    };
    Ec = R;
    ka = [];
    va = Da | 0 || 530 <= la && 534 > la ? 64 : 16;
    ya = 0;
    if (5 > A || rb) {
      aa._wdb_ontimer = M, M = "_wdb_ontimer()";
    }
  })();
  ab = 7.2 > D ? "-0" : 8 > D ? "0" : "-0";
  (function() {
    function M(b, d, r) {
      var w = ["<", b], C = 1, H, P, U;
      if (d) {
        for (H in d) {
          U = d[H];
          if (null != U && "" !== U) {
            if ("style" === H) {
              w[++C] = ' style="';
              for (P in U) {
                for (var S = ++C, l, a = [], f = P.split(""), g = f.length; g;) {
                  l = f[--g], "A" <= l && "Z" >= l && (l = "-" + l.toLowerCase()), a[g] = l;
                }
                w[S] = a.join("") + ":" + U[P] + ";";
              }
              w[++C] = '"';
            } else {
              "className" === H && (H = "class"), w[++C] = " " + H + '="' + U + '"';
            }
          }
        }
      }
      w[++C] = ">";
      null != r && (ha && "FONT" !== b ? w[++C] = "<FONT>" + K(r) + "</FONT>" : w[++C] = K(r));
      w[++C] = "</" + b + ">";
      return w.join("");
    }
    function K(b) {
      return b.split("&").join("&amp;").split("<").join("&lt;").split(">").join("&gt;");
    }
    function J(b) {
      return R(I, b);
    }
    function R(b, d) {
      var r = "*" === d;
      r = ha ? r ? b.all : b.all.tags(d.toUpperCase()) : 6 > A && r ? b.all : b.getElementsByTagName(d);
      for (var w = [], C = 0, H = r.length; C < H; ++C) {
        w[C] = r[C];
      }
      return w;
    }
    function N(b, d) {
      var r = [], w = 0, C, H = -1, P, U, S;
      if (9 > A || !b.getElementsByClassName) {
        P = 6 > A ? b.all : b.getElementsByTagName("*");
      } else {
        U = !0;
        P = b.getElementsByClassName(d);
      }
      for (C = P.length; w < C; ++w) {
        S = P[w];
        if (U || (ha || 1 === S.nodeType) && ra(S, d)) {
          r[++H] = S;
        }
      }
      return r;
    }
    function pa(b) {
      return ha ? b.parentElement : b.parentNode;
    }
    function qa(b, d, r, w, C, H) {
      var P, U;
      if (ha) {
        P = 0 === b ? "beforebegin" : 1 === b ? "afterend" : "beforeend";
        U = eb(2 > b ? Oa(d) : d);
        U = 2 > b ? U.indexOf(d) + b : U.length;
        d.insertAdjacentHTML(P, M(r, w, C));
        d = eb(d)[U];
        null != C && ("FONT" === r ? d.nodeType = 3 : (d.nodeType = 1, d.children[0].nodeType = 3));
      } else if (Ea) {
        d = I.createElement(M(r, w));
      } else {
        d = H ? I.createElementNS("http://www.w3.org/2000/svg", r) : I.createElement(r);
        if (w) {
          for (P in w) {
            if ((b = w[P]) || 0 === b) {
              switch(P) {
                case "class":
                case "className":
                  Rb(d, b);
                  break;
                case "style":
                  H = d.style;
                  for (U in b) {
                    H[U] = b[U];
                  }
                  break;
                default:
                  fb(d, P, b);
              }
            }
          }
          !D || "a" !== r && "A" !== r || !w.href || w.tabindex || fb(d, "tabindex", ab, !0);
        }
        Ca || null != C && ka(d, C);
      }
      return d;
    }
    function ja(b, d) {
      var r;
      if (ha) {
        return qa(2, b, "FONT", v, d);
      }
      r = I.createTextNode("" + d);
      b.appendChild(r);
      return r;
    }
    function ka(b, d) {
      D ? (b.firstChild && (b.innerHTML = ""), ja(b, d)) : b.textContent = d;
    }
    function va(b) {
      return "A" === ya(b) && Z(b, "href", !0);
    }
    function ya(b) {
      return b.tagName.toUpperCase();
    }
    function ca(b, d, r) {
      if (8 > D || 5.5 > A) {
        d = ib(d);
      }
      b = b.getAttribute(d);
      return !r && D && "tabindex" === d ? b === ab ? "" : "0" === b ? "" : "" === b ? "-1" : b : b || "";
    }
    function ba(b, d, r, w) {
      if (!w && D) {
        if ("tabindex" === d) {
          if ("-1" === r) {
            W(b, d, !0);
            return;
          }
          !r && va(b) && (r = ab);
        } else {
          "href" === d && ca(b, "tabindex", !0) !== ab && "A" === ya(b) && ba(b, "tabindex", ab, !0);
        }
      }
      if (8 > D || 5.5 > A) {
        7.2 <= D && "tabindex" === d ? d = "tabIndex" : d = ib(d);
      }
      b.setAttribute(d, r);
    }
    function W(b, d, r) {
      if (!r && D) {
        if ("tabindex" === d) {
          ca(b, d, !0) !== ab && va(b) && ba(b, d, ab, !0);
          return;
        }
        "href" === d && ca(b, "tabindex", !0) === ab && W(b, "tabindex", !0);
      }
      if (8 > D || 5.5 > A) {
        d = ib(d);
      }
      b.removeAttribute(d);
    }
    function Z(b, d, r) {
      if (!r && D && "tabindex" === d && va(b)) {
        return ca(b, d, !0) !== ab;
      }
      if (8 > D || 5.5 > A) {
        if (D && wa[d]) {
          return b = b.outerHTML.split(">")[0] + ">", -1 !== b.indexOf(" " + d + ">") || -1 !== b.indexOf(" " + d + "=") || -1 !== b.indexOf(" " + d + " ");
        }
        if (D && "tabindex" === d) {
          return "0" !== b.getAttribute(d);
        }
        if (D) {
          return !!b[ib(d)];
        }
        d = ib(d);
      }
      return 6 <= A && 8 > A ? (d = b.getAttributeNode(d)) && d.specified : b.hasAttribute ? b.hasAttribute(d) : null != b.getAttribute(d);
    }
    function da(b, d) {
      9 > A ? b.className = d : b.setAttribute("class", d);
    }
    function ra(b, d) {
      return -1 !== (" " + b.className + " ").indexOf(" " + d + " ");
    }
    function ma(b, d, r) {
      if (8 > D || 5.5 > A) {
        d = ib(d);
      }
      b.style[d] = r;
    }
    function sa(b) {
      var d;
      if (5.5 > A) {
        d = "";
        b = b.style.cssText.split(";");
        for (var r = -1, w, C; w = b[++r];) {
          C = w.split(":")[0], d += ";" + C.toLowerCase() + ":" + w.substr(C.length + 1);
        }
        return d.substr(1);
      }
      return b.style.cssText;
    }
    var ha = 5 > A, Ea, Ca, wa;
    wb = J("html")[0];
    jb = J("head")[0];
    tb = function(b) {
      return aa[b] || I[b] || I.getElementById(b);
    };
    ub = J;
    Fc = function(b) {
      return N(I, b);
    };
    mb = R;
    Gc = N;
    Oa = pa;
    eb = function(b) {
      b = ha ? b.children : b.childNodes;
      for (var d = [], r = b.length; r;) {
        d[--r] = b[r];
      }
      return d;
    };
    Hc = function(b) {
      var d = !(7.03 < D && 7.2 > D) && b.children;
      b = d ? d : b.childNodes;
      for (var r = [], w = b.length, C = -1, H; w;) {
        if (H = b[--w], ha) {
          3 !== H.nodeType && (r[++C] = H);
        } else {
          if (d || 1 === H.nodeType) {
            r[++C] = H;
          }
        }
      }
      return r;
    };
    fc = function(b) {
      return ha ? b.children.length ? b.children[0] : null : b.firstChild;
    };
    Pa = function(b, d, r, w, C) {
      d = qa(2, b, d, r, w, C);
      ha || (b.appendChild(d), Ca && null != w && (9 > A ? ja(d, w) : ka(d, w)));
      return d;
    };
    Qb = function(b, d, r, w, C) {
      d = qa(0, b, d, r, w, C);
      ha || (pa(b).insertBefore(d, b), Ca && null != w && (9 > A ? ja(d, w) : ka(d, w)));
      return d;
    };
    Ic = ja;
    gc = function(b, d) {
      var r, w;
      if (ha) {
        return qa(1, b, "FONT", v, d);
      }
      w = I.createTextNode("" + d);
      (r = b.nextSibling) ? Oa(b).insertBefore(w, r) : Oa(b).appendChild(w);
      return w;
    };
    Ba = function(b) {
      if (ha) {
        b.outerHTML = "";
      } else {
        return 5.5 > A && 1 === b.nodeType && (b.style.filter = ""), Oa(b).removeChild(b), b;
      }
    };
    nb = function(b, d) {
      if (b.contains) {
        return b.contains(d);
      }
      for (; d && d !== wb;) {
        if (d = Oa(d), b === d) {
          return !0;
        }
      }
    };
    Jc = function(b) {
      var r;
      function d(w, C, H, P) {
        var U, S, l, f;
        switch(w.nodeType) {
          case 1:
            if (!P) {
              U = w.tagName;
              C[++H] = "<" + U;
              S = w.attributes;
              l = S.length;
              if (l) {
                for (var a = 0; a < l; ++a) {
                  f = S[a];
                  f.specified && (C[++H] = " " + f.name + '="' + K(f.value).replace('"', "&quot;") + '"');
                }
              }
              C[++H] = ">";
            }
            for (S = w.firstChild; S; S = S.nextSibling) {
              H = d(S, C, H, !1);
            }
            P || !w.firstChild && -1 !== "BR,HR,LINK,IMG,META".indexOf(U.toUpperCase()) || (C[++H] = "</" + U + ">");
            break;
          case 3:
          case 4:
            C[++H] = K(w.nodeValue);
        }
        return H;
      }
      if (419.3 >= la) {
        r = [];
        d(b, r, -1, !0);
        b = r.join("");
        b = b.split("\u00a0").join("&nbsp;");
      } else {
        b = b.innerHTML, ha && (b = b.split("<FONT>").join("").split("</FONT>").join(""));
      }
      return b.split("\r\n").join("\n").split("\r").join("\n");
    };
    Kc = function(b) {
      return ha ? b.innerHTML : 1 === b.nodeType ? D ? b.innerText : b.textContent : b.nodeValue;
    };
    Ea = 9 > A;
    Ca = Ea;
    Ka = ya;
    Ha = ca;
    fb = ba;
    Ya = W;
    Za = Z;
    Lc = function(b) {
      return b.className;
    };
    Rb = da;
    $a = ra;
    ob = function(b, d) {
      var r;
      if (!ra(b, d)) {
        if (r = b.className) {
          r += " ";
        }
        da(b, r + d);
      }
    };
    Mc = function(b, d) {
      var r;
      if (ra(b, d)) {
        r = b.className.split(" ");
        r.splice(r.indexOf(d), 1);
        da(b, r.join(" "));
      }
    };
    wa = {disabled:!0};
    Ua = ma;
    Fb = function(b, d) {
      var r, w = -1, C, H;
      if (5.5 > A || 7.1 > D) {
        if (A) {
          if (r = sa(b)) {
            for (r = r.split(";"); C = r[++w];) {
              ma(b, C.split(":")[0], "");
            }
            w = -1;
          }
        } else {
          b.setAttribute("style", "");
        }
        if (d) {
          for (r = d.split(";"); C = r[++w];) {
            H = C.split(":")[0];
            ma(b, H, C.substr(H.length + 1));
          }
        }
      } else {
        9 > D || 1 > T ? d ? b.setAttribute("style", d) : b.removeAttribute("style") : b.style.cssText = d;
      }
    };
    Nc = sa;
    Sa.splice(0, 0, function() {
      function b(S) {
        S = eb(S);
        for (var l = S.length, a, f, g; l;) {
          if (a = S[--l], f = a.nodeType, 8 === f) {
            d && P.push(a);
          } else if (1 === f) {
            switch(f = Ka(a), "/" === f.charAt(0) && (f = f.substr(1), U[f] = !0), f) {
              case "STYLE":
                if (7.2 <= D && 9 > D) {
                  break;
                }
              case "LINK":
                ha || w || nb(jb, a) || H.push(a);
                break;
              case "META":
                f = Ha(a, "name") || Ha(a, "property");
                for (g = C.length; g;) {
                  if (0 === f.indexOf(C[--g])) {
                    P.push(a);
                    break;
                  }
                }
                break;
              case "SCRIPT":
                if (Xc) {
                  break;
                }
                if (a !== hc && (Za(a, "async") || Za(a, "defer"))) {
                  break;
                }
                if (r) {
                  a.innerText = "";
                  r = !1;
                  break;
                }
              case "NOSCRIPT":
                if (Za(a, "skip-cleanup")) {
                  break;
                }
              case "!":
                P.push(a);
                break;
              case "SOURCE":
                aa.HTMLSourceElement || P.push(a);
                break;
              default:
                U[f] ? P.push(a) : eb(a).length && b(a);
            }
          }
        }
        for (; H[0];) {
          jb.appendChild(H.pop());
        }
        for (; P[0];) {
          Ba(P.pop());
        }
      }
      qb = tb("jsMain");
      var d = !(8 > D || 5 > A || rb || db), r = yc, w = 7 > A, C = ["og:", "twitter:", "fb:"], H = [], P = [], U = {};
      b(wb);
    });
  })();
  (function() {
    function M() {
      return B ? F ? 2 : p ? 3 : 1 : 0;
    }
    function K(c) {
      La(aa, "load", K);
      K = v;
      R(Sa, c, !0);
      Qa = Sa = v;
    }
    function J(c, e) {
      zb(function() {
        var q = ba(c);
        e(q);
        q.addListener(e);
        return !0;
      });
    }
    function R(c, e, q) {
      for (var m = 0; m < c.length; ++m) {
        !0 === c[m](e) && (c.splice(m, 1), --m);
      }
      q && (c.length = 0);
    }
    function N(c, e, q) {
      Sa || Z.length || Y(pa);
      Z.push(c, e, q);
    }
    function pa() {
      var c = Z, e;
      for (Z = []; e = c.shift();) {
        R(e, c.shift(), c.shift());
      }
    }
    function qa(c, e, q, m) {
      var x, O, na, gb;
      if (ha) {
        c.removeEventListener(e, q, m ? da ? m : m.capture || !0 === m : !1);
      } else {
        x = ra[e];
        O = !!m === m ? m : m ? !!m.capture : !1;
        na = "on" + e;
        if (x) {
          if (Ea) {
            Ca.push(c, e, q, m);
          } else {
            e = 0;
            for (m = x.length; e < m; e += 3) {
              x[e] === c && (x[e + 1] === q && x[e + 2] === O ? x.splice(e, 3) : gb = !0);
            }
            gb || (ma ? c.detachEvent(na, ja) : A ? (c[na] = Va, c[na] = null) : delete c[na]);
          }
        }
      }
    }
    function ja(c) {
      var e = c || event, q = e.type, m, x, O, na, gb;
      c = ra[q];
      q = "on" + q;
      m = 0;
      x = c.length;
      ++Ea;
      5 > A ? e = {type:event.type, target:event.srcElement, preventDefault:bz, stopPropagation:function() {
        event.cancelBubble = !0;
      }} : A ? (e.target = e.srcElement, e.preventDefault = function() {
        e.returnValue = !1;
      }, e.stopPropagation = function() {
        e.cancelBubble = !0;
      }) : sa && (e.I = e.stopPropagation, e.stopPropagation = function() {
        O = !0;
      });
      for (; m < x; m += 2) {
        na = c[m];
        if (na === this) {
          gb = c[m + 1];
          11 !== Vc && 5.5 > A ? (na[q] = gb, na[q](e), na[q] = ja) : gb.call(na, e);
        } else {
          7.2 > D && this === I && na === aa && c[m + 1].call(na, e);
        }
      }
      if (A) {
        return e.preventDefault = e.stopPropagation = Va, e.preventDefault = e.stopPropagation = v, e.returnValue;
      }
      sa && (e.defaultPrevented && "click" === e.type && "A" === e.target.tagName && e.target.getAttribute("href") && (wa = !0), O && !wa && e.I(), e.I = e.stopPropagation = v);
      --Ea;
      if (0 === Ea) {
        for (c = Ca; c.length;) {
          qa(c.shift(), c.shift(), c.shift(), c.shift());
        }
      }
      function bz() {
        event.returnValue = !1;
      }
      bz = !1;
    }
    function ka() {
      var c = 9 === W.offsetWidth;
      Hb !== c && N(vc, Hb = c);
    }
    function va() {
      !Sa && ia && (xb(ia), ia = Y(ya));
    }
    function ya() {
      ia = 0;
      R(ea);
    }
    function ca(c) {
      Sa || R(za, c);
    }
    var ba = aa.matchMedia, W, Z = [], da, ra, ma, sa, ha, Ea, Ca, wa, b, d, r, w, C, H, P, U, S, l, a, f, g, h, n, B, p, F, u, z, L, ea, ia, za, Fa, k, t, G, E, X, y, Q;
    Sa.push(function() {
      J = v;
      W = Pa(oa, "div", {"aria-hidden":"true", style:{position:"absolute", top:0, left:0, width:"9px", height:"9px", visibility:"hidden"}});
      Qa(function() {
        Z.length && Y(pa);
      });
    });
    fa = function(c, e, q, m) {
      var x, O, na;
      if (ha) {
        c.addEventListener(e, q, m ? da ? m : m.capture || !0 === m : !1);
      } else {
        x = ra[e];
        O = !!m === m ? m : m ? !!m.capture : !1;
        m = "on" + e;
        if (x) {
          e = 0;
          for (na = x.length; e < na; e += 3) {
            if (x[e] === c && x[e + 1] === q && x[e + 2] === O) {
              return;
            }
          }
          x.push(c, q, O);
        } else {
          x = ra[e] = [c, q, O];
        }
        ma ? c.attachEvent(m, ja) : (q = c[m], q !== ja && ("function" === typeof q && x.unshift(c, q, !1), c[m] = ja));
      }
    };
    La = qa;
    da = !A && !rb && (new Tc('try{var r,o=Object.defineProperty({},"passive",{get:function(){r=!0}});addEventListener("t",o,o);removeEventListener("t",o,o);return r}catch(e){}'))();
    ra = {};
    ma = !1;
    sa = 525.13 > la;
    ha = !sa && !rb && oa.addEventListener;
    Ea = 0;
    Ca = [];
    sa && wb.addEventListener("click", function(c) {
      if (wa) {
        return wa = !1, c.preventDefault(), !1;
      }
    });
    Qa = function(c) {
      Sa.push(c);
    };
    vb = function(c) {
      d && d.push(c);
    };
    if (419.3 >= la) {
      b = function() {
        var c;
        if (b) {
          c = I.readyState;
          "loaded" === c || "complete" === c ? (b = v, K()) : Y(b);
        }
      };
      Y(b);
    } else {
      fa(aa, "load", K);
    }
    if (A || !db && 1.8 > T) {
      fa(aa, "unload", function(c) {
        R(d, c, !0);
      });
      d = [];
    }
    zb = function(c) {
      vc.push(c);
    };
    Qa(function() {
      ka();
      Pb(ka);
    });
    Sb = function(c, e) {
      if (r) {
        fa(c, "focusin", e);
      } else if (w) {
        fa(c, "DOMFocusIn", e);
      } else {
        if (H) {
          l || (l = $b(g, 333));
        } else if (C || P) {
          fa(I, "focus", S, !0);
        } else {
          return;
        }
        for (var q = U, m = 0, x = q.length; m < x; m += 2) {
          if (q[m] === c && q[m + 1] === e) {
            return;
          }
        }
        q.push(c, e);
      }
    };
    Oc = function(c, e) {
      if (r) {
        fa(c, "focusin", e);
      } else if (w) {
        fa(c, "DOMFocusIn", e, !1);
      } else {
        for (var q = U, m = 0, x = q.length; m < x; m += 2) {
          if (q[m] === c && q[m + 1] === e) {
            q.splice(m, 2);
            q.length || (H ? l = Cc(l) : (C || P) && La(I, "focus", S, !0));
            break;
          }
        }
      }
    };
    r = 6 <= A || Wa || 52 <= T || 15 <= xa || 534 <= la || 5 <= Da || rc || 4 <= Xa || 4 <= Kb || 11.6 <= V(8) || 12 <= V(9);
    w = 8 <= D || xa || Xa || Kb || la || Da;
    C = 8 > D;
    H = 6 > A;
    P = 52 > T || kb;
    if (P || C) {
      U = [];
      S = function(c) {
        var e = U, q = C ? I.activeElement : c.target, m = 0, x = e.length, O, na;
        if (C) {
          O = c;
          c = {type:"focusin", target:q, cancelable:!0, preventDefault:function() {
            O.preventDefault();
          }, stopPropagation:function() {
            O.stopPropagation();
          }};
        }
        for (; m < x; m += 2) {
          na = e[m];
          (na === q || nb(na, q)) && e[m + 1].call(na, c);
        }
      };
    } else if (H) {
      U = [];
      g = function() {
        f = aa.onerror;
        aa.onerror = h;
        var c = I.activeElement;
        if (a !== c) {
          a = c;
          for (var e = U, q = 0, m = e.length, x, O; q < m; q += 2) {
            if (x = e[q], x === c || nb(x, c)) {
              O = x.onmousemove, x.onmousemove = e[q + 1], x.onmousemove({type:"focusin", target:c, preventDefault:Va, stopPropagation:Va}), O ? x.onmousemove = O : (x.onmousemove = Va, x.onmousemove = null);
            }
          }
        }
        aa.onerror = f;
        f = v;
      };
      5 > A && (_wdb_watchactiveelm = g, g = "_wdb_watchactiveelm()");
      h = function() {
        aa.onerror = f;
        f = a = v;
        return !0;
      };
    }
    jc = function(c) {
      Ta && Ta.push(c);
    };
    n = 60 > T || kb;
    if (89 <= T || 89 <= xa || sb && 79 <= sc || ba && (ba("(forced-colors:none)").matches || ba("(forced-colors:active)").matches)) {
      kc = !0, J("(forced-colors:active)", function(c) {
        B = c.matches;
        Ma = M();
        N(Ta, Ma);
      });
    } else if (10 <= A || Wa || sb && sc) {
      kc = !0, J("(-ms-high-contrast:black-on-white)", function(c) {
        B = p = c.matches;
        Ma !== M() && (Ma = M(), N(Ta, Ma));
      }), J("(-ms-high-contrast:white-on-black)", function(c) {
        B = F = c.matches;
        Ma !== M() && (Ma = M(), N(Ta, Ma));
      }), J("(-ms-high-contrast:active)", function(c) {
        B = c.matches;
        Ma !== M() && (Ma = M(), N(Ta, Ma));
      });
    } else if (sb && (A || T && 0 <= Ga.conpare(Ja, "1.8.1") || kb)) {
      u = function() {
        function c(m, x) {
          var O;
          if (x && "transparent" === m) {
            return 382.5;
          }
          if ("#" === m.charAt(0)) {
            return parseInt("0x" + m.substr(1, 2), 16) + parseInt("0x" + m.substr(3, 2), 16) + parseInt("0x" + m.substr(5, 2), 16);
          }
          O = m.split("(")[1].split(",");
          return cb(O[0]) + cb(O[1]) + cb(O[2]);
        }
        var e = I.defaultView, q;
        q = e ? e.getComputedStyle(W, null) : W.currentStyle;
        e = (q && q.color || "").split(" ").join("");
        q = (q && q.backgroundColor || "").split(" ").join("");
        e && (B = "#123456" !== e && "rgb(18,52,86)" !== e, p = c(e) < c(q, !0), F = c(e) > c(q, !0), Ma !== M() && (Ma = M(), N(Ta, Ma, n)));
      };
      zb(function(c) {
        if (c) {
          return Ua(W, "color", "#123456"), Ua(W, "backgroundColor", "#123456"), n ? (u(), Ta = v) : Pb(u), u = v, !0;
        }
      });
    } else {
      Ta = M = v;
    }
    Gb = function(c) {
      z.push(c);
    };
    z = [];
    L = 7.5 <= D && 8 > D;
    L && function() {
      for (var c = I.images, e = c.length, q; e;) {
        q = c[--e], q.G = q.src, Ya(q, "src");
      }
    }();
    Qa(function() {
      function c() {
        m ? (x = q[--m], L && fb(x, "src", x.G), wc(e, L ? x.G : x.src)) : Gb = z = v;
      }
      function e(na) {
        R(z, {C:x, D:na}, !m);
        c();
      }
      var q = I.images || ub("img"), m = q.length, x, O;
      if (12 > D || 532 > la) {
        c();
      } else {
        for (; m;) {
          x = q[--m];
          O = 9 > A ? x.complete : 0 <= x.naturalWidth ? x.naturalWidth : x.width;
          N(z, {C:x, D:O}, !m);
        }
        Gb = z = v;
      }
    });
    ic = function(c) {
      ea.push(c);
    };
    ea = [];
    fa(aa, "resize", va);
    vb(function() {
      ia && pc(ia);
      La(aa, "resize", va);
    });
    yb = function(c) {
      za.push(c);
    };
    za = [];
    Fa = 1 > T || 1.2 <= T && 1.8 > T || 7.2 >= D;
    Fa ? Pb(function() {
      var c = aa.pageYOffset;
      k !== c && (k = c, ca({type:"scroll", cancelable:!1, stopPropagation:Va, preventDefault:Va}));
    }) : fa(aa, "scroll", ca, {passive:!0});
    vb(function() {
      Fa || La(aa, "scroll", ca, {passive:!0});
    });
    Pc = function(c, e) {
      if (t) {
        fa(c, "wheel", e, {passive:!1});
      } else if (G) {
        fa(c, "mousewheel", e, !1);
      } else if (E) {
        fa(c, "MozMousePixelScroll", e, !1);
      } else if (X) {
        for (var q = y, m = 0, x = q.length; m < x; m += 2) {
          if (q[m] === c && q[m + 1] === e) {
            return;
          }
        }
        q.length || fa(I, "DOMMouseScroll", Q, !1);
        q.push(c, e);
      }
    };
    Qc = function(c, e) {
      if (t) {
        La(c, "wheel", e, {passive:!1});
      } else if (G) {
        La(c, "mousewheel", e, !1);
      } else if (E) {
        La(c, "MozMousePixelScroll", e, !1);
      } else if (X) {
        for (var q = y, m = 0, x = q.length; m < x; m += 2) {
          if (q[m] === c && q[m + 1] === e) {
            q.splice(m, 2);
            q.length || La(I, "DOMMouseScroll", Q, !1);
            break;
          }
        }
      }
    };
    t = 9 <= A || Wa || 17 <= T || kb || 31 <= xa || 537.7 <= la || 7 <= Da;
    G = 6 <= A || Wa || 9 <= D || xa || 522 <= la || Da;
    E = Eb;
    X = T && 0 <= Ga.conpare(Ja, "0.9.7") && !Eb;
    if (X) {
      y = [];
      Q = function(c) {
        for (var e = y, q = c.target, m = 0, x = e.length, O; m < x; m += 2) {
          O = e[m], (O === q || nb(O, q)) && e[m + 1].call(O, c);
        }
      };
    }
  })();
  (function() {
    function M(h) {
      switch(h) {
        case 1:
          return ra;
        case 2:
          return !!ma;
        case 3:
          return !!sa;
        case 4:
          return !!ha;
        case 5:
          return Ca;
        case 6:
          return Ea && !ya;
      }
      return !1;
    }
    function K(h) {
      wa(h);
      f && !h && Ba(f);
      wa = b = r = w = C = H = l = a = f = g = v;
    }
    function J(h) {
      I.fonts.load('1.6em "' + h + '"').then(function() {
        var n;
        (n = pa(b)) ? Y(K, n) : R(!0);
      }, function() {
        lb !== v ? qa(lb) : cc(qa);
      });
    }
    function R(h) {
      h && (S = Na());
      (h = pa(b, P)) ? K(h) : (h = P, I.hidden || I.msHidden || I.mozHidden || I.webkitHidden ? (S = Na(), h = !1) : h = h < Na() - S, h ? l ? ja() : va ? K(0) : lb !== v ? qa(lb) : cc(qa) : Y(R));
    }
    function N() {
      return Pa(oa, 5 > A ? "div" : "span", {"aria-hidden":"true", style:{position:"absolute", top:0, left:0, visibility:"hidden", fontSize:"72px", "-webkit-font-feature-settings":'"liga"', "-moz-font-feature-settings":15 > T ? '"liga=1"' : '"liga"', "-ms-font-feature-settings":'"liga" 1', "-o-font-feature-settings":'"liga"', "font-feature-settings":'"liga"'}}, d);
    }
    function pa(h) {
      var n = 0, B = -1, p = (Z || !1) && [], F, u, z;
      if (!g) {
        F = -1;
        a = N();
        for (g = []; u = da[++F];) {
          Ua(a, "fontFamily", u), g[F] = a.offsetWidth;
        }
      }
      for (5 > A ? a || (a = N()) : Oa(a) || oa.appendChild(a); F = da[++B];) {
        Ua(a, "fontFamily", '"' + h + '",' + F);
        z = a.offsetWidth;
        if (Z) {
          p[B] = z;
        } else {
          if (z !== g[B]) {
            n = 9 > A ? z ? 1 : 0 : 1;
            break;
          }
        }
      }
      if (Z && z === p[0] && z === p[1]) {
        for (n = 1, B = -1; 0 <= (z = g[++B]);) {
          if (z === p[0] && z === p[1] && z === p[2]) {
            n = 0;
            break;
          }
        }
      }
      !A && n && C && (a.textContent = C, z = a.offsetWidth, a.textContent = H, n = z === a.offsetWidth ? 2 : 1, a.textContent = d);
      a = Ba(a);
      return n;
    }
    function qa(h) {
      h ? (l = !0, P = ba, ja()) : K(0);
    }
    function ja() {
      var h, n;
      if (r) {
        for (; r.length;) {
          h = r.shift();
          n = r.shift();
          if (M(h)) {
            f = Ac(n, ka, w, f, U);
            return;
          }
        }
      }
      K(0);
    }
    function ka(h) {
      h ? R(!0) : ja();
    }
    cc = !1 === lb ? function(h) {
      Y(h, !1);
    } : function(h) {
      var B, p;
      function n(F) {
        p && (p = xb(p), lb = F, B.onload = B.onerror = Va, Y(h, F));
      }
      if (lb !== v) {
        Y(h, lb);
      } else {
        B = new Image();
        p = Y(n, !1, 99);
        B.onerror = function() {
          n(!1);
        };
        B.onload = function() {
          n(1 === B.width * B.height);
        };
        B.src = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==";
      }
    };
    9 > A && Qa(function() {
      var h = Pa(oa, "div");
      Fb(h, "position:absolute;top:0;left:0;width:1px;height:1px;line-height:1px;filter:dropshadow() progid:DXImageTransform.Microsoft.Shadow()");
      tc = 1 < h.offsetHeight;
      Ba(h);
    });
    wc = function(h, n) {
      function B() {
        F || !u || p.complete ? (Y(h, !!p.width), p.onerror = p.onload = Va, p = h = v) : (--u, Y(B));
      }
      var p = new Image(), F, u = 99;
      p.onerror = function() {
        F = !0;
      };
      p.onload = function() {
        F = !0;
      };
      p.src = n;
      Y(B);
    };
    xc = function(h, n, B, p, F, u, z, L) {
      wa = h;
      b = n;
      d = B || W;
      r = p;
      w = F;
      C = u;
      H = z;
      P = U = L || ca;
      V(10) ? Y(K, 1) : Zc ? Y(K, 0) : !I.fonts || 603 > la || 11 > Da ? R(!0) : J(b);
    };
    var va = 9 > A, ya = 6 > xa || D || 530 > la || 5 > Da || Aa(10), ca = 5E3, ba = 500, W = "mmmmmmmmmmlliiiiiiiii", Z = 9 <= xa && 18 > xa || 3 > Xa || 7 > Da || la && 0 >= Ga.conpare(Ja, "536.11"), da = ["monospace", "sans-serif", "serif"], ra = 14 <= Wa || 36 <= xa || 39 <= T || 3 <= kb || 602 <= la && 0 <= Ga.conpare("10.12", Wc) || 10 <= Da, ma = 6 <= xa || T && 0 <= Ga.conpare(Ja, "1.9.2") || kb || 533 <= la || 5 <= Da || 4.4 <= Xa || 11.5 <= D || Wa || 9 <= V(2) || 10 <= V(3), sa = 2 <= 
    xa || Eb || kb || 525 <= la || 4 <= Da || 2.2 <= Xa || 10.1 <= D || Wa || 9 <= V(2) || 10 <= V(3), ha = sa, Ea = 5.1 <= sb && 5.2 >= sb && 40 > xa || 6 <= sb && 6.1 > sb && 51 > xa || 37 > xa || 525 <= la || 3.1 <= Da || 3 <= Xa || 11.5 <= D, Ca = 4 <= V(2) || 10 <= V(3), wa, b, d, r, w, C, H, P, U, S, l, a, f, g;
  })();
  (function() {
    var K, J, R, N, pa, qa, ja, ka, va, ya, ca, ba, W, Z, da, ra, ma, sa, ha, Ea, Ca, wa, b, d, r, w, C, H, P, U, S, l;
    function M(a) {
      var f, g, h, n;
      if (2 !== a) {
        f = Fc("ico");
        g = 0;
        h = f.length;
        if (h) {
          if (1 === a) {
            for (; g < h; ++g) {
              a = f[g];
              n = Jc(a);
              if (n = l[n]) {
                a.innerHTML = n;
              }
            }
          } else {
            if (P) {
              aa.VectorIconFallback = bz, Nb(ta + "js/vector-icon-svg-fallback.js", !0);
            } else {
              for (; g < h; ++g) {
                Ba(f[g]);
              }
            }
          }
        }
      }
      function bz() {
        Ob(ta + "js/vector-icon-svg-fallback.js");
        return [l, f, Pa, Kc, H];
      }
      bz = !1;
    }
    Gb(function(a) {
      var f = a.C, g;
      a = a.D;
      g = Oa(f);
      !$a(g, "aBodyRoot") && a ? ob(g, "js-image-has-been-loaded") : a || Ha(f, "alt") || "lazy" === Ha(f, "loading") || Ua(f, "display", "none");
    });
    db && (Sa.splice(1, 0, function() {
      for (var a = Gc(qb, "RichLink-sep"), f, g, h, n, B, p; f = a.shift();) {
        for (f = eb(f); g = f.shift();) {
          if ("A" === Ka(g) && !g.innerHTML) {
            for (; h = f.shift();) {
              if (1 === h.nodeType) {
                if ("A" === Ka(h)) {
                  break;
                }
                for (n = mb(h, "A"); B = n.shift();) {
                  for (p = eb(B); p.length;) {
                    B.parentNode.insertBefore(p.shift(), B);
                  }
                  Ba(B);
                }
              }
              g.appendChild(h);
            }
          }
        }
      }
    }), Sa.splice(2, 0, function() {
      for (var a = ub("A"), f, g; f = a.shift();) {
        "A" !== Ka(f) || f.innerHTML || (g = f.nextSibling && f.nextSibling.firstChild) && g.href === f.href && Ba(f);
      }
    }));
    if (T && 0 > Ga.conpare(Ja, "0.9.5")) {
      Bc = !0;
      Qa(function() {
        fa(I, "keydown", qa);
        fa(I, "keyup", ja);
        Sb(oa, ka);
        db || (fa(aa, "blur", W), fa(oa, "click", ba));
      });
      qa = db ? function(a) {
        16 === a.keyCode ? K = !0 : 9 === a.keyCode && N && va(N, !0) && (N.blur && N.blur(), a.stopPropagation(), a.preventDefault(), Y(ca));
      } : function(a) {
        16 === a.keyCode ? K = !0 : 9 === a.keyCode && (J = Na());
      };
      ja = function(a) {
        16 === a.keyCode && (K = !1);
      };
      ka = db ? function(a) {
        N = a.target;
      } : function(a) {
        var f = a.target;
        if (N === f) {
          R = v;
        } else if (R) {
          f === R ? (a.stopPropagation(), ca(!0)) : (f.blur && da(f), a.preventDefault(), ca());
        } else {
          if (a = N) {
            N = v, da(a);
          }
          R = f;
          ca(!0);
        }
      };
      va = function(a, f) {
        var g = Na(), h = oa, n = "nextSibling", B = "firstChild", p;
        K && (f || g - 99 < J && J <= g) && (n = "previousSibling", B = "lastChild");
        for (R = v; a !== h;) {
          if (p) {
            g = a;
            p = !1;
          } else {
            g = a[n];
          }
          if (g) {
            if (1 === g.nodeType) {
              if (ya(g)) {
                return R = g, !0;
              }
              a = (p = g[B]) || g;
            } else {
              a = g;
            }
          } else {
            a = a.parentNode;
          }
        }
      };
      ya = function(a, f) {
        var n;
        function g() {
          return "-1" !== Ha(a, "tabindex");
        }
        function h() {
          return 0 < a.offsetHeight * a.offsetWidth;
        }
        if (a.focus) {
          switch({A:f ? 0 : 1, INPUT:2, OBJECT:3, EMBED:3, IFRAME:3, TEXTAREA:3, BUTTON:3, SELECT:3}[Ka(a)]) {
            case 1:
              if (Za(a, "href") && g() && h()) {
                return !0;
              }
              break;
            case 2:
              if (g() && !Za(a, "disabled") && h()) {
                return !0;
              }
              break;
            case 3:
              if (g() && !Za(a, "disabled") && h()) {
                return !0;
              }
              break;
            default:
              if ((n = Ha(a, "tabindex")) && "-1" !== n && h()) {
                return !0;
              }
          }
        }
      };
      ca = function(a) {
        pa = 0;
        R && (db || fa(R, "blur", Z), N = R, R = v, a || N.focus());
      };
      if (!db) {
        ba = function(a) {
          var f = a.target, g;
          if (N && ya(f, !0)) {
            g = N;
            N = v;
            da(g);
            R = f;
            a.stopPropagation();
            a.preventDefault();
            ca();
          }
        };
        W = function(a) {
          a.target === I && (R = v);
        };
        Z = function(a) {
          a = a.target;
          La(a, "blur", Z);
          N === a && va(a) && (pa || (pa = Y(ca)));
        };
        da = function(a) {
          La(a, "blur", Z);
          a.blur();
        };
      }
    }
    D && Qa(function() {
      for (var a = mb(oa, "a"), f = a.length, g = 0, h; g < f; ++g) {
        h = a[g], "-1" === Ha(h, "tabindex", !0) ? Ya(h, "tabindex", !0) : Za(h, "href", !0) && !Za(h, "tabindex", !0) && fb(h, "tabindex", ab, !0);
      }
      a = mb(oa, "input");
      g = 0;
      for (f = a.length; g < f; ++g) {
        h = a[g], "hidden" === Ha(h, "type") && Ya(h, "tabindex", !0);
      }
    });
    if (7.5 <= D && 8 > D) {
      sa = I.activeElement;
      Qa(function() {
        fa(I, "keydown", ha);
        fa(I, "keyup", Ea);
        Sb(oa, Ca);
        fa(aa, "blur", r);
        fa(oa, "click", d);
      });
      ha = function(a) {
        16 === a.keyCode ? ra = !0 : 9 === a.keyCode && Na();
      };
      Ea = function(a) {
        16 === a.keyCode && (ra = !1);
      };
      Ca = function(a) {
        var f = a.target, g, h, n, B, p, F;
        if (sa === f) {
          ma = v;
        } else {
          function bz() {
            g = sa;
            Na();
            h = oa;
            n = "nextSibling";
            B = "firstChild";
            ra && (n = "previousSibling", B = "lastChild");
            for (ma = v; g !== h;) {
              if (F) {
                p = g;
                F = !1;
              } else {
                p = g[n];
              }
              if (p) {
                if (1 === p.nodeType) {
                  if (wa(p)) {
                    ma = p;
                    g = !0;
                    return;
                  }
                  g = (F = p[B]) || p;
                } else {
                  g = p;
                }
              } else {
                g = g.parentNode;
              }
            }
            g = void 0;
          }
          bz();
          bz = !1;
          g ? f !== ma && (a.stopPropagation(), a.preventDefault(), f.blur(), ma.focus(), b()) : sa = f;
        }
      };
      wa = function(a, f) {
        var h;
        function g() {
          return 0 < a.offsetHeight * a.offsetWidth;
        }
        if (a.focus) {
          switch({A:f ? 0 : 1, INPUT:2, OBJECT:3, EMBED:3, IFRAME:3, TEXTAREA:3, BUTTON:3, SELECT:3}[Ka(a)]) {
            case 1:
              if (Za(a, "href") && g()) {
                return !0;
              }
              break;
            case 2:
              if ("hidden" !== Ha(a, "type") && g()) {
                return !0;
              }
              break;
            case 3:
              if (g()) {
                return !0;
              }
              break;
            default:
              if ((h = Ha(a, "tabindex")) && "-1" !== h && g()) {
                return !0;
              }
          }
        }
      };
      b = function(a) {
        ma && (sa = ma, ma = v, a || sa.focus());
      };
      d = function(a) {
        a = a.target;
        wa(a, !0) && (ma = a, b(!0));
      };
      r = function(a) {
        a.target === I && (ma = v);
      };
    }
    5.5 <= A && 8 > A && Ta && jc(function(a) {
      for (var f = mb(oa, "a"), g = f.length, h = 0; h < g; ++h) {
        f[h].hideFocus = !a;
      }
    });
    if (!kc && Ta) {
      C = function() {
        w = Pa(jb, "link", {type:"text/css", rel:"stylesheet", media:"screen", href:ta + "css/" + Lb + "hc/" + bc});
        (uc || 5.5 <= A && 9 > A && tc) && ob(oa, "js-canuse-css-rotate-when-forced-colors-mode");
        C = v;
      };
      jc(function(a) {
        a && !w ? C() : w && (a ? jb.appendChild(w) : Ba(w));
      });
    }
    zb(function(a) {
      if (a) {
        return xc(M, "web-doc-base", "mmmmmmmmmmlliiiiiiiii\ueab0", [1, ta + "iconfont/woff2.css", 2, ta + "iconfont/woff.css", 3, ta + "iconfont/ttf.css", 5, ta + "iconfont/eot.css", 6, ta + "iconfont/svg.css"], "js-myIconFont-testCssReady", U, S), M = v, !0;
      }
    });
    H = 8 <= V(8) && 9 > D;
    P = 9 <= A || Wa || 1.8 <= T || kb || 8 <= V(8) || 9 <= V(9) || 3 <= V(22) || Uc || 312.6 <= la && 312.7 >= la || 419.3 <= la || Da;
    U = "IE";
    S = "\ueadb";
    l = {YouTube:"\ud83d\udcfa", Windows:"\ud83e\ude9f", Twitter:"\ud83d\udd4a", Samsung:"\ud83e\ude90", Safari:"\ud83e\udded", Opera:"\ueade", Netscape:"\ue901", Linux:"\ud83d\udc27", IE:"\ueadb", Github:"\ueab0", Firefox:"\ud83e\udd8a", Edge:"\ueadc", Chrome:"\uead9", Browser:"\ud83c\udf10", Apple:"\ud83c\udf4e", Android:"\ud83e\udd16"};
  })();
  (function() {
    function M(k) {
      var t = b.length, G, E, X, y, Q, c, e;
      if (13 === (k.keyCode || k.Z) || k.type !== d) {
        for (; t;) {
          Q = b[--t];
          if (Q.B === this || Q.m === this) {
            t = Q.B;
            c = G = Q.m;
            if (Q.M) {
              if (Ua(t, "width", Q.X), t.src = Q.W, Rb(c, Q.R), t = Q.H) {
                Fb(t, Q.P), Mc(t, "js-captioned-thumbnail__large");
              }
            } else {
              if (E = Q.K) {
                delete Q.K;
                if (Q.J) {
                  for (; G = Oa(G);) {
                    if (!$a(G, "caption")) {
                      e = Ka(G);
                      if ("DIV" === e || "P" === e || "BLOCKQUOT" === e || "LI" === e || "DD" === e || "TD" === e || "TH" === e || "FORM" === e || "PRE" === e) {
                        break;
                      }
                    }
                  }
                  G = (G.offsetWidth | 0) - 4;
                  1600 < G && (G = 1600);
                  if (2 === Q.J) {
                    E = E.split("=");
                    e = E.length;
                    if (X = E[e - 1]) {
                      (y = cb(X.substr(1))) && X === "s" + y ? E[e - 1] = "w" + G : E[e] = "w" + G;
                    }
                    E = E.join("=");
                  } else {
                    E = E.split("/");
                    e = E.length;
                    if (X = E[e - 2]) {
                      (y = cb(X.substr(1))) && X === "s" + y ? E[e - 2] = "w" + G : E.splice(e - 1, 0, "w" + G);
                    }
                    E = E.join("/");
                  }
                }
                Q.U = E;
              }
              Q.R = Lc(c);
              ob(c, "js-pica-thumbnail__large");
              Ua(t, "width", "");
              t.src = Q.U;
              if (t = Q.H) {
                Fb(t, ""), ob(t, "js-captioned-thumbnail__large");
              }
            }
            Q.M = !Q.M;
            break;
          }
        }
        K(k);
      }
    }
    function K(k) {
      k.preventDefault();
      k.stopPropagation();
    }
    function J(k) {
      var t = B;
      if (Hb) {
        if (p && !t) {
          if (Na() < p) {
            return;
          }
          p = v;
        }
        7 === k ? F = 0 : (F && (F = xb(F)), h = ac());
        t ? (B = R(v, t[0], t[1])) || (p = Na() + 99) : R();
      } else {
        B = v;
      }
    }
    function R(k, t, G) {
      function E(bb) {
        var lc, Ib;
        c = bb;
        if (f) {
          e = f + ":translate" + (n ? "3D(0," : "(0,") + bb + (n ? "px,0)" : "px)") + ";-webkit-overflow-scrolling:touch";
        } else if (0 !== bb) {
          if (H || P) {
            lc = S.offsetWidth;
          }
          e = H ? "position:fixed;width:" + lc + "px;top:" + (bb - X + x) + "px" : U ? "top:" + bb + "px" : "position:absolute;top:" + bb + "px;left:0";
          if (P && e) {
            Ib = 8 > A ? " " : ",";
            e += ";clip:rect(" + (0 > bb ? -bb + "px" + Ib + lc + "px" + Ib + Ia : "0" + Ib + lc + "px" + Ib + (bb + Ia < Tb ? Ia : Tb - bb)) + "px" + Ib + "0)";
          }
        }
      }
      var X = h, y = l, Q = S.offsetTop === y.offsetTop, c = 0, e = "", q = !0, na, gb, Ia, Tb, pb, Ab, Ub, Vb, Rc, ad, Bb, Cb;
      if (Q) {
        for (var m = 0, x = 0, O = y; O && O !== oa;) {
          x += O.offsetTop, O = O.offsetParent;
        }
        c = g;
        na = 11 > A ? wb.offsetHeight : aa.innerHeight;
        gb = y.offsetHeight;
        Ia = a.offsetHeight;
        Tb = Ia < gb ? gb : Ia;
        pb = X;
        Ab = pb + na;
        Ub = x;
        Vb = Ub + Tb;
        Rc = x + c;
        ad = Rc + Ia;
        y = pb < Ub ? Ub : pb;
        O = Vb < Ab ? Vb : Ab;
        Bb = O - y;
        pb = Vb <= pb;
        Ab = Ab <= Ub;
        if (t !== v) {
          q = x + t;
          k = q + G;
          if (pb || Ab) {
            return na <= G ? Cb = x : Cb = pb ? Vb - G : x + G - na, p = v, aa.scroll(0, Cb), B;
          }
          Ia <= Bb ? m = 3 : G <= Bb ? Ia - t <= Bb ? m = 2 : y <= q && k <= O ? y < x + c && (m = 4) : m = y <= q && q <= O ? 5 : y <= k && k <= O ? 4 : k < y ? 4 : 5 : m = 4;
          q = !1;
        } else {
          k !== v ? Ia <= Bb ? (m = 7, q = !1) : (c -= 60 * k, m = O - x - Ia, Cb = y - x, c < m ? c = m : Cb < c && (c = Cb), m = 6) : gb <= Ia || (pb ? m = 1 : Ab || (Ia <= Bb ? m = 3 : y < Rc ? m = 3 : ad < O ? m = 2 : X < x + Ia - Bb || (m = 2)));
        }
        switch(m) {
          case 0:
            E(0);
            break;
          case 1:
            E(Tb - Ia);
            break;
          case 2:
            E(O - x - Ia);
            break;
          case 3:
            E(y - x);
            break;
          case 4:
            E(y - x - t);
            break;
          case 5:
            E(O - x - (t + G));
            break;
          case 6:
            E(c);
        }
      }
      Fb(a, e);
      g = c;
      return Q && q;
    }
    function N(k) {
      var t;
      if (Hb && (T && (h = ac()), this !== k.target)) {
        t = Yb(k.deltaY) ? k.deltaY : Yb(k.wheelDeltaY) ? k.wheelDeltaY / 120 : Yb(k.wheelDelta) ? k.wheelDelta / -120 : k.detail / ("MozMousePixelScroll" === k.type ? 45 : 1);
        t && R(9 >= t ? -9 >= t ? -3 : t : 3) && (k.preventDefault(), k.stopPropagation());
      }
    }
    function pa(k) {
      var t, G, E, X, y;
      if (Hb) {
        t = T && 0 > Ga.conpare(Ja, "0.9.4");
        G = k.target;
        k = a;
        E = 0;
        if (nb(k, G)) {
          if (f) {
            t = G.getBoundingClientRect();
            X = t.bottom - t.top;
            E = t.top - k.getBoundingClientRect().top | 0;
          } else {
            X = G.offsetHeight;
            y = G;
            if (t) {
              for (var Q = []; y && (T ? nb(k, y) : k !== y);) {
                for (; y.previousSibling;) {
                  y = y.previousSibling, y.tagName && Q.unshift(y.tagName + ":" + y.offsetTop);
                }
                y = y.offsetParent;
              }
              y = G;
            }
            for (; y && (T ? nb(k, y) : k !== y);) {
              if (t) {
                for (; y.previousSibling;) {
                  y = y.previousSibling, E += y.offsetHeight || 0;
                }
                y = y.parentNode;
              } else {
                E += y.offsetTop, y = y.offsetParent;
              }
            }
          }
          C ? (B = [E, X], F && xb(F), F = Y(J, 7, 1 > T || 536 > la || 14 > xa ? 500 : 0)) : (h = ac(), R(v, E, X));
        }
      }
    }
    function qa() {
      u.call(z);
    }
    function ja() {
      I.fullscreenElement || I.fullscreen || I.webkitIsFullscreen || I.msFullscreenElement || aa.fullScreen ? (fb(z, "id", "blog2slide-root"), ia[1].parentNode.insertBefore(L, ia[1]), ka(), I.onkeydown = va) : ea && (Ba(L), Ya(z, "id"), Ya(ea, "id"), ea = I.onkeydown = v);
    }
    function ka() {
      ea && Ya(ea, "id");
      za = 0 < za ? Fa < za ? Fa : za : 0;
      ea = ia[za];
      fb(ea, "id", "blog2slide-current");
    }
    function va(k) {
      if ("ArrowRight" === k.key || 39 === k.keyCode) {
        ++za, ka();
      } else if ("ArrowLeft" === k.key || 37 === k.keyCode) {
        --za, ka();
      }
    }
    Ac = function(k, t, G, E, X) {
      var y, Q, c;
      if (ca) {
        Y(t, !1);
      } else {
        if (E) {
          if (xa && E.href) {
            Q = E.cloneNode();
            E.parentNode.insertBefore(Q, E);
            Ba(E);
          } else {
            Q = E;
          }
        } else {
          Q = Pa(jb, "link", {type:"text/css", rel:"stylesheet"});
        }
        if (!ra) {
          (y = tb(G)) ? Ya(y, "id") : y = Pa(oa, "div", {"aria-hidden":"true", className:G});
          c = y.offsetWidth;
          fb(y, "id", G);
        }
        ma(Q, k, t, y, c, X || ya);
        return Q;
      }
    };
    var ya = 5E3, ca = T && 0 > Ga.conpare(Ja, "0.9.1"), ba = 11 <= A || Wa || 9 <= D && 9.5 > D, W = 11 > A, Z = 7.2 <= D && 7.5 > D, da = 9 > T && !ca || 19 > xa || 4.3 > Xa || 2 > Kb || 536 > la || 6 > Da || 7 <= D && 9 > D && !Z, ra = !ca && !ba && !W && !Z && !da, ma = ra ? function(k, t, G) {
      k.onload = bz;
      k.onerror = function() {
        k.onload = k.onerror = null;
        Y(G, !1);
      };
      k.href = t;
      function bz() {
        k.onload = k.onerror = null;
        Y(G, !0);
      }
      bz = !1;
    } : ba ? function(k, t, G, E, X) {
      k.onload = function() {
        Y(G, sa(E, X));
        Ba(E);
        k.onload = null;
        E = v;
      };
      k.href = t;
    } : W ? function(k, t, G, E, X) {
      k.onreadystatechange = function() {
        if ("loaded" === k.readyState || "complete" === k.readyState) {
          Y(G, sa(E, X)), Ba(E), E = v, k.onreadystatechange = Va;
        }
      };
      k.href = t;
    } : da || Z ? function(k, t, G, E, X, y) {
      function Q() {
        e && (q = xb(q), m = Na() + 999, Y(c, 0, 99), da ? e.onerror = null : e.removeEventListener("load", Q, !1), e = v);
      }
      function c() {
        sa(E, X) ? (Ba(E), Y(G, !0), E = G = v) : Na() < m ? Y(c, 0, 99) : (Ba(E), Y(G, !1), E = G = v);
      }
      var e = new Image(), q = Y(Q, 0, y), m;
      da ? e.onerror = Q : e.addEventListener("load", Q, !1);
      e.src = k.href = t;
    } : v, sa = !ra && !ca && function(k, t) {
      return k.offsetWidth !== t;
    }, ha, Ea, Ca, wa, b, d, r, w, C, H, P, U, S, l, a, f, g, h, n, B, p, F, u, z, L, ea, ia, za, Fa;
    zc = T && 0 >= Ga.conpare(Ja, "0.9");
    Mb = !(7.2 > D || zc);
    Nb = function(k, t) {
      ha ? I.write('<script src="' + k + '">\x3c/script>') : Sa || Ca.length ? Ca.push(k, t) : wa(k, t);
    };
    Ob = function() {
      ha || wa(Ca.shift(), Ca.shift());
    };
    ha = !Mb;
    Ea = Mb && 7.5 > D;
    if (!ha) {
      Ca = [];
      Ea && (yc = !0);
      Qa(function() {
        wa(Ca.shift(), Ca.shift());
      });
      wa = function(k, t) {
        k && (Ea ? mc[0].src = k : Pa(jb, "script", {src:k, async:!!t}));
      };
    }
    b = [];
    d = 5.5 <= A && 8 > A ? "keypress" : "keydown";
    if (!qc) {
      r = Ra.transition !== v || Ra["-o-transition"] !== v || Ra["-moz-transition"] !== v || Ra["-webkit-transition"] !== v;
      Gb(function(k) {
        var t, G, E, X, y, Q, c;
        if (k.D && qb) {
          k = k.C;
          t = Oa(k);
          G = "";
          if ("A" === Ka(t) && 1 === Hc(t).length) {
            X = Ha(t, "href");
            y = X.split("?")[0].split("#")[0].split(".");
            y = (y[y.length - 1] || "").toLowerCase();
            if ((E = 0 < X.indexOf("blogger.googleusercontent.com/img/")) || 0 <= ".jpg.png.gif.bmp.jpeg.webp.".indexOf("." + y + ".")) {
              fa(t, d, M);
              fa(k, "click", M);
              fa(t, "click", K);
              r && (G = k.naturalWidth + "px", Ua(k, "width", G));
              ob(t, "js-pica-thumbnail");
              for (y = t; y = Oa(y);) {
                if ($a(y, "caption")) {
                  ob(y, "js-captioned-thumbnail");
                  Q = y;
                  c = Nc(Q);
                  break;
                }
              }
              b.push({m:t, H:Q, P:c, W:k.src, X:G, K:X, B:k, J:E ? 0 < X.indexOf("/img/a/") ? 2 : 3 : 0 < X.indexOf(".bp.blogspot.com/") ? 1 : 0});
            }
          }
        }
      });
      vb(function(k, t) {
        for (k = -1; t = b[++k];) {
          La(t.m, d, M), La(t.B, "click", M), La(t.m, "click", K);
        }
      });
    }
    w = ["jsSidebarFixer1", "jsSidebarFixer2"];
    C = !(9 > A || D || 1 <= T && 1.3 > T || Bc);
    H = !(5 > Da || 2.2 > Xa || 6 > V(12) || Aa(32) && 534 > la || Aa(34) || 7 > A || 9 > D || 1 > T);
    P = H || 6 === A || 1 > T;
    U = 7.5 > D;
    f = $c && uc;
    g = 0;
    h = 0;
    Sc || qc || (zb(function(k) {
      var t;
      if (k) {
        if (!qb) {
          return !0;
        }
        k = -1;
        S = tb("jsSide");
        l = qb;
        if (!S) {
          return !0;
        }
        yb(J);
        ic(J);
        a = Qb(fc(S), "div", {id:"jsSidebarFixer"});
        for (Sb(a, pa); 1 < eb(S).length;) {
          a.appendChild(eb(S)[1]);
        }
        for (; t = w[++k];) {
          Pc(tb(t), N);
        }
        A || Wa || 2 > xa || (n = Ra.perspective !== v || Ra.MozPerspective !== v || Ra["-webkit-perspective"] !== v);
        J();
        return !0;
      }
    }), vb(function() {
      for (var k = -1, t; t = w[++k];) {
        Qc(tb(t), N);
      }
      Oc(a, pa);
    }));
    Qa(function() {
      function k(Q, c, e, q) {
        var m = q ? "div" : "cite";
        if (0 === c.indexOf("urn:isbn:")) {
          c = c.substr(9).toUpperCase().split("-").join("");
          if (13 === c.length) {
            c = c.toString().slice(3, -1);
            for (var x = 0, O = 0; 9 > O; O++) {
              x += (c.charAt(O) - 0) * (10 - O);
            }
            x = (11 - x % 11) % 11;
            x = 10 === x ? "X" : x.toString();
            c += x;
          }
          10 === c.length && (c = "//www.amazon.co.jp/exec/obidos/ASIN/" + c + "/itozyun-22/ref=nosim/");
        }
        e = q ? Qb(fc(G), m, {className:e}) : Pa(G, m, {className:e});
        Pa(e, "a", 0 === c.indexOf("http") || 0 === c.indexOf("//") ? {target:"_blank", rel:"nofollow noopener noreferrer", href:c} : {href:c}, Q);
      }
      if (qb) {
        for (var t = mb(qb, "blockquote"), G, E = -1, X, y; G = t[++E];) {
          X = Ha(G, "title"), y = Ha(G, "cite"), X && y ? (Ya(G, "title"), k(X, y, "js-generated-link-in-blockquote", !0)) : y && (Ya(G, "cite"), k(aa.decodeURI ? decodeURI(y) : y, y, "js-generated-cite-in-blockquote"));
        }
      }
    });
    Qa(function() {
      var k = tb("blog2slide-start"), t;
      if (k) {
        t = I.onfullscreenchange !== v ? "f" : I.onmozfullscreenchange !== v ? "mozF" : I.onwebkitfullscreenchange !== v ? "webkitF" : 0;
        u = k.requestFullscreen || k.webkitRequestFullscreen || k.mozRequestFullscreen || k.msRequestFullscreen;
        0 !== t || u ? (k.innerHTML = '<button class="btn">\u30b9\u30e9\u30a4\u30c9\u3092\u958b\u59cb\u3059\u308b</button>', fa(k.firstChild, "click", qa), k = Oa(k), z = Oa(k), ia = mb(k, "section"), L = I.createElement("h1"), L.innerHTML = mb(oa, "h1")[0].innerHTML, Fa = ia.length, ia.splice(0, 0, L), 0 !== t ? fa(I, t + "ullscreenchange", ja) : A ? fa(I, "MSFullscreenChange", ja, !1) : ic(ja)) : Ba(k);
      }
    });
  })();
  Wb = !oc || .9 > T || 8 > D || 5.5 > A;
  (function() {
    function M(l) {
      return l === "" + l;
    }
    function K(l, a) {
      return Wb ? new W(l, a) : new oc(l, a);
    }
    function J(l, a, f, g) {
      if (ba() - Z < sa && !g) {
        return l(a);
      }
      Y(R, {S:l, V:a});
    }
    function R(l) {
      Z = ba();
      l.S(l.V);
    }
    function N(l, a) {
      l && Db[l] || (l = ha.test(a) ? "default-markup" : "default-code");
      var f = !!Db[l];
      f && J(d, l, 0, !0);
      return f;
    }
    function pa() {
      function l(Fa, k, t) {
        k && (a.g = a.g || [], a.g.push({h:a, s:a.s, L:1, l:B, v:Fa, j:k, i:t, N:{}, o:0}));
      }
      var a = da, f = a.i, g = f[0], h = f[2], n = a.v, B = a.l, p = a.Y.shift(), F = a.N, u, z, L, ea, ia, za;
      if (p) {
        u = F[p];
        if (!(0 <= u)) {
          if (z = g[p.charAt(0)]) {
            L = p.match(z[1]);
            u = z[0];
          } else {
            for (u = 0, g = -1; z = h[++g];) {
              if (L = p.match(z[1])) {
                u = z[0];
                break;
              }
            }
          }
          !(z = M(u)) || L && M(L[1]) || (z = !1, u = 11);
          z || (F[p] = u);
        }
        h = a.o;
        F = p.length;
        a.o += F;
        if (z) {
          z = L[1];
          g = p.indexOf(z);
          ea = z.length;
          ia = g + ea;
          L[2] && (ia = F - L[2].length, g = ia - ea);
          l(n + h, p.substr(0, g), f);
          if (ea && N(u, z)) {
            l(n + h + g, z);
            za = !0;
          }
          l(n + h + ia, p.substr(ia), f);
          a.g && a.g.length && (da = a.g.shift());
          za || (da !== a ? J(wa, v, 2) : J(pa, v, 2));
        } else {
          B.push(n + h, u), J(pa, v, 2);
        }
      } else {
        a.h ? (da = a.h.g.shift()) ? J(wa, v, 2) : (da = a.h, J(pa, v, 2)) : J(C, v, 2);
      }
    }
    function qa(l) {
      var a, f;
      if (b.length) {
        a = b.shift();
        f = ya[a];
        if (f.pop) {
          ya[a] = K(f[0], f[1]);
        } else if (M(f)) {
          ya[a] = K(f);
        } else {
          return qa(l);
        }
        J(qa, l, 1);
      } else {
        J(d, l);
      }
    }
    function ja(l) {
      var g;
      for (var a, f = l.firstChild; f; f = f.nextSibling) {
        g = f.nodeType;
        a = 1 === g ? a ? l : f : 3 === g ? Ea.test(f.nodeValue) ? l : a : a;
      }
      return a === l ? v : a;
    }
    Db = {ts:[0, 3, [3, 4, 5, 6, 7, 8, 9, 0, 10, 11]], js:"ts", xsl:[1, 13, [12, 13, 14, 15, 16, 17, 18, 19, 20, 21]], xml:"xsl", htm:"xsl", css:[2, 25, [23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33]], mxml:"xsl", html:"xsl", json:[0, 37, [34, 7, 8, 9, 0, 10, 35]], xhtml:"xsl", regex:[1, 40, [36]], "in.tag":[3, 44, [39, 40, 41, 42, 43, 44, 45, 46, 47, 48]], "uq.val":[1, 40, [49]], typescript:"ts", javascript:"ts", "default-code":[4, 57, [52, 3, 4, 5, 53, 7, 8, 9, 0, 10, 11]], "default-markup":"xsl"};
    var ka = [{"'":1, '"':1, "\u00a0":2, "\t":2, "\n":2, "\r":2, " ":2, "-num":0}, {}, {"\f":22, "\n":22, "\r":22, "\t":22, " ":22}, {"\n":37, "\r":37, "\t":37, " ":37, "'":38, '"':38}, {"`":50, '"':50, "'":50, "#":51, "\u00a0":2, "\t":2, "\n":2, "\r":2, " ":2, "-num":0}], va = [[4, 0], [1, 1], [0, 2], [2, 4], [2, 5], ["regex", 6], [5, 7], [4, 8], [7, 9], [0, 10], [0, 11], [3, 12], [0, 14], [8, 15], [2, 16], ["", 17], ["", 18], [3, 19], ["", 20], ["js", 21], ["css", 22], ["in.tag", 23], [0, 24], 
    [1, 26], [1, 27], ["css-str", 28], [5, 29], ["css-kw", 30], [2, 31], [2, 32], [4, 33], [4, 34], [0, 35], [3, 36], [5, 38], [3, 39], [1, 41], [0, 42], [6, 43], [9, 45], [10, 46], ["uq.val", 47], [3, 48], ["js", 49], ["js", 50], ["js", 51], ["css", 52], ["css", 53], ["css", 54], [6, 41], [1, 55], [2, 56], [1, 58], [5, 59]], ya = [["^(?:0x[a-f0-9]+|(?:\\d(?:_\\d+)*\\d*(?:\\.\\d*)?|\\.\\d\\+)(?:e[+\\-]?\\d+)?)[a-z]*", "i"], "^(?:\\'(?:[^\\\\\\'\\r\\n]|\\\\.)*(?:\\'|$)|\\\"(?:[^\\\\\\\"\\r\\n]|\\\\.)*(?:\\\"|$))", 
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
    ca = "pln str com pun lit kwd atv typ dec tag atn src".split(" "), ba = Jb.now || function() {
      return +new Jb();
    }, W, Z, da, ra, ma, sa = 5 > A ? 60 : 5.5 > A ? 0 : Wb ? 20 : 10, ha, Ea, Ca, wa, b, d, r, w, C, H, P, U, S;
    hb = [function(l) {
      aa.RegExpCompat = W = l;
    }, function() {
      ha = K("^\\s*<");
      Ea = K("\\S");
    }];
    Wb || (hb[1](), hb = v);
    Ca = function() {
      var l = da, a = l.T, f = r(l.s, l.L), g = l.j = f.j;
      l.F = f.F;
      N(a, g) || (da = v, J(S, v, 0, !0));
    };
    wa = function() {
      var l = da;
      l.Y = l.j.match(l.i[1]) || [];
      l.l.push(l.v, 0);
      J(pa, v, 2);
    };
    b = [];
    d = function(l) {
      function a(u) {
        var z = u;
        0 <= u && (z = va[u]);
        0 <= z[1] && (z[1] = f(z[1]));
        return z;
      }
      function f(u) {
        var z = u;
        return 0 <= u && (z = ya[u], !z.exec) ? (b.push(u), u) : z;
      }
      var g = da, h = Db[l], n, B;
      M(h) && (h = Db[l] = Db[h]);
      n = h[0];
      if (0 <= n) {
        n = ka[n];
        if (0 <= n["-num"]) {
          B = n["-num"];
          delete n["-num"];
          for (var p = -1; 9 > p;) {
            n["" + ++p] = B;
          }
        }
        h[0] = n;
      }
      for (var F in n) {
        n[F] = a(n[F]);
      }
      h[1] = f(h[1]);
      n = h[2];
      p = 0;
      for (B = n.length; p < B; ++p) {
        n[p] = a(n[p]);
      }
      b.length ? J(qa, l, 2) : (g.i ? g.h && (g.h.g[0].i = h) : g.i = h, J(wa, v, 1));
    };
    r = function(l, a) {
      function f(F) {
        var u = F.nodeType;
        if (1 === u) {
          if (!$a(F, "nocode")) {
            for (u = F.firstChild; u; u = u.nextSibling) {
              f(u);
            }
            u = Ka(F);
            if ("BR" === u || "LI" === u) {
              g[B] = "\n", n[B << 1] = h++, n[B++ << 1 | 1] = F;
            }
          }
        } else if (3 === u || 4 === u) {
          if (u = F.nodeValue) {
            u = a ? u.split("\r\n").join("\n").split("\r").join("\n") : u.split("\t").join(" ").split("\r").join(" ").split("\n").join(" "), g[B] = u, n[B << 1] = h, h += u.length, n[B++ << 1 | 1] = F;
          }
        }
      }
      var g = [], h = 0, n = [], B = 0, p;
      f(l);
      p = g.join("");
      "\n" === p.charAt(p.length - 1) && (p = p.substr(0, p.length - 1));
      return {j:p, F:n};
    };
    w = function(l, a, f) {
      var F;
      function g(u) {
        var z = u.nodeType, L, ea, ia;
        if (1 === z && !$a(u, "nocode")) {
          if ("BR" === Ka(u)) {
            h(u), u.parentNode && Ba(u);
          } else {
            for (u = u.firstChild; u; u = u.nextSibling) {
              g(u);
            }
          }
        } else if ((3 === z || 4 === z) && f) {
          L = u.nodeValue;
          ea = L.indexOf("\r\n");
          ia = 2;
          -1 === ea && (ea = L.indexOf("\n"), ia = 1);
          -1 === ea && (ea = L.indexOf("\r"));
          -1 !== ea && (z = L.substr(0, ea), u.nodeValue = z, (L = L.substr(ea + ia)) && gc(u, L), h(u), z || Ba(u));
        }
      }
      function h(u) {
        function z(ea, ia) {
          var za = ia ? ea.cloneNode(!1) : ea, Fa = ea.parentNode, k;
          if (Fa) {
            Fa = z(Fa, 1);
            k = ea.nextSibling;
            Fa.appendChild(za);
            for (var t = k; t; t = k) {
              k = t.nextSibling, Fa.appendChild(t);
            }
          }
          return za;
        }
        for (; !u.nextSibling;) {
          if (u = u.parentNode, !u) {
            return;
          }
        }
        u = z(u.nextSibling, 0);
        for (var L; (L = u.parentNode) && 1 === L.nodeType;) {
          u = L;
        }
        B.push(u);
      }
      for (var n = I.createElement("li"); l.firstChild;) {
        n.appendChild(l.firstChild);
      }
      for (var B = [n], p = 0; p < B.length; ++p) {
        g(B[p]);
      }
      if (a === (a | 0)) {
        if (10 <= a && 7.2 > D) {
          F = I.createElement("ol");
          F.innerHTML = '<li value="' + a + '">' + n.innerHTML + "</li>";
          B[0] = F.firstChild;
        } else {
          fb(n, "value", a);
        }
      }
      F = Pa(l, "ol", {className:"linenums"});
      l = Math.max(0, a - 1 | 0) || 0;
      p = 0;
      for (a = B.length; p < a; ++p) {
        n = B[p], Rb(n, "L" + (p + l) % 10), n.firstChild || Ic(n, "\u00a0"), F.appendChild(n);
      }
    };
    C = function() {
      var l = da, a = l.j, f = a.length, g = 0, h = l.F, n = h.length, B = 0, p = l.l, F = p.length, u = 0, z, L, ea, ia, za, Fa;
      p[F] = f;
      for (L = z = 0; L < F;) {
        p[L] !== p[L + 2] ? (p[z++] = p[L++], p[z++] = p[L++]) : L += 2;
      }
      F = z;
      for (L = z = 0; L < F;) {
        ea = p[L];
        ia = p[L + 1];
        for (L += 2; L + 2 <= F && p[L + 1] === ia;) {
          L += 2;
        }
        p[z++] = ea;
        p[z++] = ia;
      }
      p.length = z;
      l = l.s;
      F = "";
      l && (F = l.style.display, Ua(l, "display", "none"));
      for (; B < n;) {
        z = h[B + 2] || f;
        ea = p[u + 2] || f;
        L = Math.min(z, ea);
        ia = h[B + 1];
        if (1 !== ia.nodeType && (za = a.substring(g, L))) {
          9 > A && (za = za.split("\n").join("\r"));
          Fa = Qb(ia, "span", {className:ca[p[u + 1]]}, za);
          Ba(ia);
          g < z && (h[B + 1] = gc(Fa, a.substring(L, z)));
        }
        g = L;
        g >= z && (B += 2);
        g >= ea && (u += 2);
      }
      l && Ua(l, "display", F);
      da = v;
      J(S, v, 3, !0);
    };
    H = [];
    zb(function(l) {
      if (l) {
        l = [ub("pre"), ub("code"), ub("xmp")];
        for (var a = 0; a < l.length; ++a) {
          for (var f = 0, g = l[a].length; f < g; ++f) {
            U(l[a][f]);
          }
        }
        return !0;
      }
    });
    U = function(l) {
      H.push(l);
      P = H.length;
      1 === P && (nc ? Y(nc, S) : hb ? hb.push(function() {
        Y(S);
      }) : Y(S));
    };
    S = function() {
      var a, h, n;
      function l(B, p) {
        return (B.split(p)[1] || "").split(" ")[0];
      }
      if (!da) {
        P !== H.length && ma && ma(P - H.length, P);
        a = H.shift();
        if (a) {
          if ($a(a, "prettyprint") && !$a(a, "prettyprinted")) {
            for (var f = !1, g = a.parentNode; g !== oa; g = g.parentNode) {
              h = Ka(g);
              if (("PRE" === h || "XMP" === h || "CODE" === h) && $a(g, "prettyprint")) {
                f = !0;
                break;
              }
            }
            if (!f) {
              f = a.className;
              ob(a, "prettyprinted");
              g = !1;
              if (!g) {
                g = l(f, "lang-") || l(f, "language-");
                !g && (n = ja(a)) && "CODE" === Ka(n) && (g = l(n.className, "lang-") || l(n.className, "language-"));
              }
              h = Ka(a);
              "PRE" === h || "XMP" === h ? h = 1 : (h = a.currentStyle, n = I.defaultView, h = (h = h ? h.whiteSpace : n && n.getComputedStyle ? n.getComputedStyle(a, null).getPropertyValue("white-space") : 0) && "pre" === h.substr(0, 3));
              n = !1;
              (n = "true" === n || +n) || (n = l(f, "linenums:") || $a(a, "linenums"), n = n.length ? +n : n);
              n && w(a, n, h);
              da = {T:g, s:a, $:n, L:h, v:0, o:0, N:{}, l:[]};
              J(Ca);
              return;
            }
          }
          J(S, v, 0, !0);
        } else {
          ra && ra();
        }
      }
    };
    aa.PR = {RegExpProxy:K, prettifyElement:U, registerCompleteHandler:function(l, a) {
      ra = l;
      ma = a;
    }};
  })();
  mc = I.scripts || ub("script");
  hc = I.currentScript || mc[mc.length - 1];
  if ("SCRIPT" === hc.tagName) {
    ta = hc.src.split("/");
    --ta.length;
    "js" === ta[ta.length - 1] && --ta.length;
    (ta = ta.join("/")) && (ta += "/");
  } else {
    ta = "";
  }
  Sc = Yc || "1" === Ha(oa, "mob");
  Lb = (Sc ? "mb" : "pc") + "/";
  6.1 > Da && (yb ? yb(dc) : fa(aa, "scroll", dc));
  vb(Dc);
  6.1 > Da && (yb ? yb(ec) : fa(aa, "scroll", ec));
  vb(Ec);
  10 > A || (9 > D || T && 0 > Ga.conpare(Ja, "0.9.6") || !rb && !aa.addEventListener ? I.write('<link href="' + ta + "css/" + Lb + bc + '" rel="stylesheet"' + (8 > D ? "" : ' media="screen,handheld,projection,print"') + ">") : 419.13 > la && Qa(function() {
    Pa(jb, "link", {href:ta + "css/" + Lb + bc, rel:"stylesheet", media:"screen,handheld,projection,tv,print"});
  }));
  if (Wb) {
    if (Mb) {
      nc = function(M) {
        aa.RegExpCompat = bz;
        nc = v;
        Nb(ta + "js/regexpcompat.js");
        function bz(K) {
          for (var J; J = hb.shift();) {
            J(K);
          }
          hb = v;
          Y(M);
          Ob(ta + "js/regexpcompat.js");
        }
        bz = !1;
      };
    } else {
      aa.RegExpCompat = function(M) {
        for (var K; K = hb.shift();) {
          K(M);
        }
        hb = v;
        Ob(ta + "js/regexpcompat.js");
      }, Nb(ta + "js/regexpcompat.js");
    }
  }
})(ua, this, function() {
}, this.RegExp, document, navigator, Function, Date, parseFloat, isFinite, setTimeout, clearTimeout, setInterval, void 0);

