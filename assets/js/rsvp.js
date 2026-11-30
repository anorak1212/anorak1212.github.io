(function(y,v){typeof exports=="object"&&typeof module!="undefined"?v(exports):typeof define=="function"&&define.amd?define(["exports"],v):(y=typeof globalThis!="undefined"?globalThis:y||self,v(y.modernScreenshot={}))})(this,function(y){"use strict";var rr=Object.defineProperty,nr=Object.defineProperties;var or=Object.getOwnPropertyDescriptors;var Z=Object.getOwnPropertySymbols;var xe=Object.prototype.hasOwnProperty,Me=Object.prototype.propertyIsEnumerable;var Oe=Math.pow,Le=(y,v,N)=>v in y?rr(y,v,{enumerable:!0,configurable:!0,writable:!0,value:N}):y[v]=N,D=(y,v)=>{for(var N in v||(v={}))xe.call(v,N)&&Le(y,N,v[N]);if(Z)for(var N of Z(v))Me.call(v,N)&&Le(y,N,v[N]);return y},M=(y,v)=>nr(y,or(v));var je=(y,v)=>{var N={};for(var R in y)xe.call(y,R)&&v.indexOf(R)<0&&(N[R]=y[R]);if(y!=null&&Z)for(var R of Z(y))v.indexOf(R)<0&&Me.call(y,R)&&(N[R]=y[R]);return N};var C=(y,v,N)=>new Promise((R,O)=>{var X=P=>{try{q(N.next(P))}catch(W){O(W)}},j=P=>{try{q(N.throw(P))}catch(W){O(W)}},q=P=>P.done?R(P.value):Promise.resolve(P.value).then(X,j);q((N=N.apply(y,v)).next())});var Be;function v(e,t){return e[13]=1,e[14]=t>>8,e[15]=t&255,e[16]=t>>8,e[17]=t&255,e}const N=112,R=72,O=89,X=115;let j;function q(){const e=new Int32Array(256);for(let t=0;t<256;t++){let r=t;for(let n=0;n<8;n++)r=r&1?3988292384^r>>>1:r>>>1;e[t]=r}return e}function P(e){let t=-1;j||(j=q());for(let r=0;r<e.length;r++)t=j[(t^e[r])&255]^t>>>8;return t^-1}function W(e){const t=e.length-1;for(let r=t;r>=4;r--)if(e[r-4]===9&&e[r-3]===N&&e[r-2]===R&&e[r-1]===O&&e[r]===X)return r-3;return 0}function ae(e,t,r=!1){const n=new Uint8Array(13);t*=39.3701,n[0]=N,n[1]=R,n[2]=O,n[3]=X,n[4]=t>>>24,n[5]=t>>>16,n[6]=t>>>8,n[7]=t&255,n[8]=n[4],n[9]=n[5],n[10]=n[6],n[11]=n[7],n[12]=1;const i=P(n),a=new Uint8Array(4);if(a[0]=i>>>24,a[1]=i>>>16,a[2]=i>>>8,a[3]=i&255,r){const s=W(e);return e.set(n,s),e.set(a,s+13),e}else{const s=new Uint8Array(4);s[0]=0,s[1]=0,s[2]=0,s[3]=9;const o=new Uint8Array(54);return o.set(e,0),o.set(s,33),o.set(n,37),o.set(a,50),o}}const qe="AAlwSFlz",We="AAAJcEhZ",He="AAAACXBI";function Ve(e){let t=e.indexOf(qe);return t===-1&&(t=e.indexOf(We)),t===-1&&(t=e.indexOf(He)),t}const se="[modern-screenshot]",U=typeof window!="undefined",ze=U&&"Worker"in window,ie=U&&"atob"in window,Xe=U&&"btoa"in window,ee=U?(Be=window.navigator)==null?void 0:Be.userAgent:"",le=ee.includes("Chrome"),G=ee.includes("AppleWebKit")&&!le,te=ee.includes("Firefox"),Ge=e=>e&&"__CONTEXT__"in e,Ye=e=>e.constructor.name==="CSSFontFaceRule",Je=e=>e.constructor.name==="CSSImportRule",Ke=e=>e.constructor.name==="CSSLayerBlockRule",I=e=>e.nodeType===1,H=e=>typeof e.className=="object",ce=e=>e.tagName==="image",Qe=e=>e.tagName==="use",V=e=>I(e)&&typeof e.style!="undefined"&&!H(e),Ze=e=>e.nodeType===8,et=e=>e.nodeType===3,$=e=>e.tagName==="IMG",Y=e=>e.tagName==="VIDEO",tt=e=>e.tagName==="CANVAS",rt=e=>e.tagName==="TEXTAREA",nt=e=>e.tagName==="INPUT",ot=e=>e.tagName==="STYLE",at=e=>e.tagName==="SCRIPT",st=e=>e.tagName==="SELECT",it=e=>e.tagName==="SLOT",lt=e=>e.tagName==="IFRAME",ct=(...e)=>console.warn(se,...e);function ut(e){var r;const t=(r=e==null?void 0:e.createElement)==null?void 0:r.call(e,"canvas");return t&&(t.height=t.width=1),!!t&&"toDataURL"in t&&!!t.toDataURL("image/webp").includes("image/webp")}const re=e=>e.startsWith("data:");function ue(e,t){if(e.match(/^[a-z]+:\/\//i))return e;if(U&&e.match(/^\/\//))return window.location.protocol+e;if(e.match(/^[a-z]+:/i)||!U)return e;const r=J().implementation.createHTMLDocument(),n=r.createElement("base"),i=r.createElement("a");return r.head.appendChild(n),r.body.appendChild(i),t&&(n.href=t),i.href=e,i.href}function J(e){var t;return(t=e&&I(e)?e==null?void 0:e.ownerDocument:e)!=null?t:window.document}const K="http://www.w3.org/2000/svg";function fe(e,t,r){const n=J(r).createElementNS(K,"svg");return n.setAttributeNS(null,"width",e.toString()),n.setAttributeNS(null,"height",t.toString()),n.setAttributeNS(null,"viewBox",`0 0 ${e} ${t}`),n}function de(e,t){let r=new XMLSerializer().serializeToString(e);return t&&(r=r.replace(/[\u0000-\u0008\v\f\u000E-\u001F\uD800-\uDFFF\uFFFE\uFFFF]/gu,"")),`data:image/svg+xml;charset=utf-8,${encodeURIComponent(r)}`}function ft(e,t="image/png",r=1){return C(this,null,function*(){try{return yield new Promise((n,i)=>{e.toBlob(a=>{a?n(a):i(new Error("Blob is null"))},t,r)})}catch(n){if(ie)return dt(e.toDataURL(t,r));throw n}})}function dt(e){var o,c;const[t,r]=e.split(","),n=(c=(o=t.match(/data:(.+);/))==null?void 0:o[1])!=null?c:void 0,i=window.atob(r),a=i.length,s=new Uint8Array(a);for(let u=0;u<a;u+=1)s[u]=i.charCodeAt(u);return new Blob([s],{type:n})}function ge(e,t){return new Promise((r,n)=>{const i=new FileReader;i.onload=()=>r(i.result),i.onerror=()=>n(i.error),i.onabort=()=>n(new Error(`Failed read blob to ${t}`)),t==="dataUrl"?i.readAsDataURL(e):t==="arrayBuffer"&&i.readAsArrayBuffer(e)})}const gt=e=>ge(e,"dataUrl"),mt=e=>ge(e,"arrayBuffer");function _(e,t){const r=J(t).createElement("img");return r.decoding="sync",r.loading="eager",r.src=e,r}function L(e,t){return new Promise(r=>{const{timeout:n,ownerDocument:i,onError:a,onWarn:s}=t!=null?t:{},o=typeof e=="string"?_(e,J(i)):e;let c=null,u=null;function l(){r(o),c&&clearTimeout(c),u==null||u()}if(n&&(c=setTimeout(l,n)),Y(o)){const d=o.currentSrc||o.src;if(!d)return o.poster?L(o.poster,t).then(r):l();if(o.readyState>=2)return l();const m=l,f=h=>{s==null||s("Failed video load",d,h),a==null||a(h),l()};u=()=>{o.removeEventListener("loadeddata",m),o.removeEventListener("error",f)},o.addEventListener("loadeddata",m,{once:!0}),o.addEventListener("error",f,{once:!0})}else{const d=ce(o)?o.href.baseVal:o.currentSrc||o.src;if(!d)return l();const m=()=>C(this,null,function*(){if($(o)&&"decode"in o)try{yield o.decode()}catch(h){s==null||s("Failed to decode image, trying to render anyway",o.dataset.originalSrc||d,h)}l()}),f=h=>{s==null||s("Failed image load",o.dataset.originalSrc||d,h),l()};if($(o)&&o.complete)return m();u=()=>{o.removeEventListener("load",m),o.removeEventListener("error",f)},o.addEventListener("load",m,{once:!0}),o.addEventListener("error",f,{once:!0})}})}function me(e,t){return C(this,null,function*(){V(e)&&($(e)||Y(e)?yield L(e,t):yield Promise.all(["img","video"].flatMap(r=>Array.from(e.querySelectorAll(r)).map(n=>L(n,t)))))})}const he=function(){let t=0;const r=()=>`0000${(Math.random()*Oe(36,4)<<0).toString(36)}`.slice(-4);return()=>(t+=1,`u${r()}${t}`)}();function we(e){return e==null?void 0:e.split(",").map(t=>t.trim().replace(/"|'/g,"").toLowerCase()).filter(Boolean)}let pe=0;function ht(e){const t=`${se}[#${pe}]`;return pe++,{time:r=>e&&console.time(`${t} ${r}`),timeEnd:r=>e&&console.timeEnd(`${t} ${r}`),warn:(...r)=>e&&ct(...r)}}function wt(e){return{cache:e?"no-cache":"force-cache"}}function k(e,t){return C(this,null,function*(){return Ge(e)?e:ye(e,M(D({},t),{autoDestruct:!0}))})}function ye(e,t){return C(this,null,function*(){var f,h,g,p,E;const{scale:r=1,workerUrl:n,workerNumber:i=1}=t||{},a=!!(t!=null&&t.debug),s=(f=t==null?void 0:t.features)!=null?f:!0,o=(h=e.ownerDocument)!=null?h:U?window.document:void 0,c=(p=(g=e.ownerDocument)==null?void 0:g.defaultView)!=null?p:U?window:void 0,u=new Map,l=M(D({width:0,height:0,quality:1,type:"image/png",scale:r,backgroundColor:null,style:null,filter:null,maximumCanvasSize:0,timeout:3e4,progress:null,debug:a,fetch:D({requestInit:wt((E=t==null?void 0:t.fetch)==null?void 0:E.bypassingCache),placeholderImage:"data:image/png;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",bypassingCache:!1},t==null?void 0:t.fetch),fetchFn:null,font:{},drawImageInterval:100,workerUrl:null,workerNumber:i,onCloneEachNode:null,onCloneNode:null,onEmbedNode:null,onCreateForeignObjectSvg:null,includeStyleProperties:null,autoDestruct:!1},t),{__CONTEXT__:!0,log:ht(a),node:e,ownerDocument:o,ownerWindow:c,dpi:r===1?null:96*r,svgStyleElement:be(o),svgDefsElement:o==null?void 0:o.createElementNS(K,"defs"),svgStyles:new Map,defaultComputedStyles:new Map,workers:[...Array.from({length:ze&&n&&i?i:0})].map(()=>{try{const b=new Worker(n);return b.onmessage=w=>C(this,null,function*(){var A,F,B,$e;const{url:S,result:T}=w.data;T?(F=(A=u.get(S))==null?void 0:A.resolve)==null||F.call(A,T):($e=(B=u.get(S))==null?void 0:B.reject)==null||$e.call(B,new Error(`Error receiving message from worker: ${S}`))}),b.onmessageerror=w=>{var T,A;const{url:S}=w.data;(A=(T=u.get(S))==null?void 0:T.reject)==null||A.call(T,new Error(`Error receiving message from worker: ${S}`))},b}catch(b){return l.log.warn("Failed to new Worker",b),null}}).filter(Boolean),fontFamilies:new Map,fontCssTexts:new Map,acceptOfImage:`${[ut(o)&&"image/webp","image/svg+xml","image/*","*/*"].filter(Boolean).join(",")};q=0.8`,requests:u,drawImageCount:0,tasks:[],features:s,isEnable:b=>{var w,S;return b==="restoreScrollPosition"?typeof s=="boolean"?!1:(w=s[b])!=null?w:!1:typeof s=="boolean"?s:(S=s[b])!=null?S:!0},shadowRoots:[]});l.log.time("wait until load"),yield me(e,{timeout:l.timeout,onWarn:l.log.warn}),l.log.timeEnd("wait until load");const{width:d,height:m}=pt(e,l);return l.width=d,l.height=m,l})}function be(e){if(!e)return;const t=e.createElement("style"),r=t.ownerDocument.createTextNode(`
.______background-clip--text {
  background-clip: text;
  -webkit-background-clip: text;
}
`);return t.appendChild(r),t}function pt(e,t){let{width:r,height:n}=t;if(I(e)&&(!r||!n)){const i=e.getBoundingClientRect();r=r||i.width||Number(e.getAttribute("width"))||0,n=n||i.height||Number(e.getAttribute("height"))||0}return{width:r,height:n}}function yt(e,t){return C(this,null,function*(){const{log:r,timeout:n,drawImageCount:i,drawImageInterval:a}=t;r.time("image to canvas");const s=yield L(e,{timeout:n,onWarn:t.log.warn}),{canvas:o,context2d:c}=bt(e.ownerDocument,t),u=()=>{try{c==null||c.drawImage(s,0,0,o.width,o.height)}catch(l){t.log.warn("Failed to drawImage",l)}};if(u(),t.isEnable("fixSvgXmlDecode"))for(let l=0;l<i;l++)yield new Promise(d=>{setTimeout(()=>{c==null||c.clearRect(0,0,o.width,o.height),u(),d()},l+a)});return t.drawImageCount=0,r.timeEnd("image to canvas"),o})}function bt(e,t){const{width:r,height:n,scale:i,backgroundColor:a,maximumCanvasSize:s}=t,o=e.createElement("canvas");o.width=Math.floor(r*i),o.height=Math.floor(n*i),o.style.width=`${r}px`,o.style.height=`${n}px`,s&&(o.width>s||o.height>s)&&(o.width>s&&o.height>s?o.width>o.height?(o.height*=s/o.width,o.width=s):(o.width*=s/o.height,o.height=s):o.width>s?(o.height*=s/o.width,o.width=s):(o.width*=s/o.height,o.height=s));const c=o.getContext("2d");return c&&a&&(c.fillStyle=a,c.fillRect(0,0,o.width,o.height)),{canvas:o,context2d:c}}function Se(e,t){if(e.ownerDocument)try{const a=e.toDataURL();if(a!=="data:,")return _(a,e.ownerDocument)}catch(a){t.log.warn("Failed to clone canvas",a)}const r=e.cloneNode(!1),n=e.getContext("2d"),i=r.getContext("2d");try{return n&&i&&i.putImageData(n.getImageData(0,0,e.width,e.height),0,0),r}catch(a){t.log.warn("Failed to clone canvas",a)}return r}function St(e,t){var r;try{if((r=e==null?void 0:e.contentDocument)!=null&&r.documentElement)return ne(e.contentDocument.documentElement,t)}catch(n){t.log.warn("Failed to clone iframe",n)}return e.cloneNode(!1)}function Et(e){const t=e.cloneNode(!1);return e.currentSrc&&e.currentSrc!==e.src&&(t.src=e.currentSrc,t.srcset=""),t.loading==="lazy"&&(t.loading="eager"),t}function Ct(e,t){return C(this,null,function*(){if(e.ownerDocument&&!e.currentSrc&&e.poster)return _(e.poster,e.ownerDocument);const r=e.cloneNode(!1);r.crossOrigin="anonymous",e.currentSrc&&e.currentSrc!==e.src&&(r.src=e.currentSrc);const n=r.ownerDocument;if(n){let i=!0;if(yield L(r,{onError:()=>i=!1,onWarn:t.log.warn}),!i)return e.poster?_(e.poster,e.ownerDocument):r;r.currentTime=e.currentTime,yield new Promise(s=>{r.addEventListener("seeked",s,{once:!0})});const a=n.createElement("canvas");a.width=e.offsetWidth,a.height=e.offsetHeight;try{const s=a.getContext("2d");s&&s.drawImage(r,0,0,a.width,a.height)}catch(s){return t.log.warn("Failed to clone video",s),e.poster?_(e.poster,e.ownerDocument):r}return Se(a,t)}return r})}function Tt(e,t){return tt(e)?Se(e,t):lt(e)?St(e,t):$(e)?Et(e):Y(e)?Ct(e,t):e.cloneNode(!1)}function vt(e){let t=e.sandbox;if(!t){const{ownerDocument:r}=e;try{r&&(t=r.createElement("iframe"),t.id=`__SANDBOX__${he()}`,t.width="0",t.height="0",t.style.visibility="hidden",t.style.position="fixed",r.body.appendChild(t),t.srcdoc='<!DOCTYPE html><meta charset="UTF-8"><title></title><body>',e.sandbox=t)}catch(n){e.log.warn("Failed to getSandBox",n)}}return t}const At=["width","height","-webkit-text-fill-color"],Nt=["stroke","fill"];function Ee(e,t,r){const{defaultComputedStyles:n}=r,i=e.nodeName.toLowerCase(),a=H(e)&&i!=="svg",s=a?Nt.map(g=>[g,e.getAttribute(g)]).filter(([,g])=>g!==null):[],o=[a&&"svg",i,s.map((g,p)=>`${g}=${p}`).join(","),t].filter(Boolean).join(":");if(n.has(o))return n.get(o);const c=vt(r),u=c==null?void 0:c.contentWindow;if(!u)return new Map;const l=u==null?void 0:u.document;let d,m;a?(d=l.createElementNS(K,"svg"),m=d.ownerDocument.createElementNS(d.namespaceURI,i),s.forEach(([g,p])=>{m.setAttributeNS(null,g,p)}),d.appendChild(m)):d=m=l.createElement(i),m.textContent=" ",l.body.appendChild(d);const f=u.getComputedStyle(m,t),h=new Map;for(let g=f.length,p=0;p<g;p++){const E=f.item(p);At.includes(E)||h.set(E,f.getPropertyValue(E))}return l.body.removeChild(d),n.set(o,h),h}function Ce(e,t,r){var o;const n=new Map,i=[],a=new Map;if(r)for(const c of r)s(c);else for(let c=e.length,u=0;u<c;u++){const l=e.item(u);s(l)}for(let c=i.length,u=0;u<c;u++)(o=a.get(i[u]))==null||o.forEach((l,d)=>n.set(d,l));function s(c){const u=e.getPropertyValue(c),l=e.getPropertyPriority(c),d=c.lastIndexOf("-"),m=d>-1?c.substring(0,d):void 0;if(m){let f=a.get(m);f||(f=new Map,a.set(m,f)),f.set(c,[u,l])}t.get(c)===u&&!l||(m?i.push(m):n.set(c,[u,l]))}return n}function Rt(e,t,r,n){var d,m,f,h;const{ownerWindow:i,includeStyleProperties:a,currentParentNodeStyle:s}=n,o=t.style,c=i.getComputedStyle(e),u=Ee(e,null,n);s==null||s.forEach((g,p)=>{u.delete(p)});const l=Ce(c,u,a);l.delete("transition-property"),l.delete("all"),l.delete("d"),l.delete("content"),r&&(l.delete("position"),l.delete("margin-top"),l.delete("margin-right"),l.delete("margin-bottom"),l.delete("margin-left"),l.delete("margin-block-start"),l.delete("margin-block-end"),l.delete("margin-inline-start"),l.delete("margin-inline-end"),l.set("box-sizing",["border-box",""])),((d=l.get("background-clip"))==null?void 0:d[0])==="text"&&t.classList.add("______background-clip--text"),le&&(l.has("font-kerning")||l.set("font-kerning",["normal",""]),(((m=l.get("overflow-x"))==null?void 0:m[0])==="hidden"||((f=l.get("overflow-y"))==null?void 0:f[0])==="hidden")&&((h=l.get("text-overflow"))==null?void 0:h[0])==="ellipsis"&&e.scrollWidth===e.clientWidth&&l.set("text-overflow",["clip",""]));for(let g=o.length,p=0;p<g;p++)o.removeProperty(o.item(p));return l.forEach(([g,p],E)=>{o.setProperty(E,g,p)}),l}function It(e,t){(rt(e)||nt(e)||st(e))&&t.setAttribute("value",e.value)}const kt=["::before","::after"],Dt=["::-webkit-scrollbar","::-webkit-scrollbar-button","::-webkit-scrollbar-thumb","::-webkit-scrollbar-track","::-webkit-scrollbar-track-piece","::-webkit-scrollbar-corner","::-webkit-resizer"];function Pt(e,t,r,n,i){const{ownerWindow:a,svgStyleElement:s,svgStyles:o,currentNodeStyle:c}=n;if(!s||!a)return;function u(l){var w;const d=a.getComputedStyle(e,l);let m=d.getPropertyValue("content");if(!m||m==="none")return;i==null||i(m),m=m.replace(/(')|(")|(counter\(.+\))/g,"");const f=[he()],h=Ee(e,l,n);c==null||c.forEach((S,T)=>{h.delete(T)});const g=Ce(d,h,n.includeStyleProperties);g.delete("content"),g.delete("-webkit-locale"),((w=g.get("background-clip"))==null?void 0:w[0])==="text"&&t.classList.add("______background-clip--text");const p=[`content: '${m}';`];if(g.forEach(([S,T],A)=>{p.push(`${A}: ${S}${T?" !important":""};`)}),p.length===1)return;try{t.className=[t.className,...f].join(" ")}catch(S){n.log.warn("Failed to copyPseudoClass",S);return}const E=p.join(`
  `);let b=o.get(E);b||(b=[],o.set(E,b)),b.push(`.${f[0]}${l}`)}kt.forEach(u),r&&Dt.forEach(u)}const Te=new Set(["symbol"]);function ve(e,t,r,n,i){return C(this,null,function*(){if(I(r)&&(ot(r)||at(r))||n.filter&&!n.filter(r))return;Te.has(t.nodeName)||Te.has(r.nodeName)?n.currentParentNodeStyle=void 0:n.currentParentNodeStyle=n.currentNodeStyle;const a=yield ne(r,n,!1,i);n.isEnable("restoreScrollPosition")&&Ut(e,a),t.appendChild(a)})}function Ae(e,t,r,n){return C(this,null,function*(){var a;let i=e.firstChild;I(e)&&e.shadowRoot&&(i=(a=e.shadowRoot)==null?void 0:a.firstChild,r.shadowRoots.push(e.shadowRoot));for(let s=i;s;s=s.nextSibling)if(!Ze(s))if(I(s)&&it(s)&&typeof s.assignedNodes=="function"){const o=s.assignedNodes();for(let c=0;c<o.length;c++)yield ve(e,t,o[c],r,n)}else yield ve(e,t,s,r,n)})}function Ut(e,t){if(!V(e)||!V(t))return;const{scrollTop:r,scrollLeft:n}=e;if(!r&&!n)return;const{transform:i}=t.style,a=new DOMMatrix(i),{a:s,b:o,c,d:u}=a;a.a=1,a.b=0,a.c=0,a.d=1,a.translateSelf(-n,-r),a.a=s,a.b=o,a.c=c,a.d=u,t.style.transform=a.toString()}function _t(e,t){const{backgroundColor:r,width:n,height:i,style:a}=t,s=e.style;if(r&&s.setProperty("background-color",r,"important"),n&&s.setProperty("width",`${n}px`,"important"),i&&s.setProperty("height",`${i}px`,"important"),a)for(const o in a)s[o]=a[o]}const Ft=/^[\w-:]+$/;function ne(e,t,r=!1,n){return C(this,null,function*(){var u,l,d,m;const{ownerDocument:i,ownerWindow:a,fontFamilies:s,onCloneEachNode:o}=t;if(i&&et(e))return n&&/\S/.test(e.data)&&n(e.data),i.createTextNode(e.data);if(i&&a&&I(e)&&(V(e)||H(e))){const f=yield Tt(e,t);if(t.isEnable("removeAbnormalAttributes")){const w=f.getAttributeNames();for(let S=w.length,T=0;T<S;T++){const A=w[T];Ft.test(A)||f.removeAttribute(A)}}const h=t.currentNodeStyle=Rt(e,f,r,t);r&&_t(f,t);let g=!1;if(t.isEnable("copyScrollbar")){const w=[(u=h.get("overflow-x"))==null?void 0:u[0],(l=h.get("overflow-y"))==null?void 0:l[0]];g=w.includes("scroll")||(w.includes("auto")||w.includes("overlay"))&&(e.scrollHeight>e.clientHeight||e.scrollWidth>e.clientWidth)}const p=(d=h.get("text-transform"))==null?void 0:d[0],E=we((m=h.get("font-family"))==null?void 0:m[0]),b=E?w=>{p==="uppercase"?w=w.toUpperCase():p==="lowercase"?w=w.toLowerCase():p==="capitalize"&&(w=w[0].toUpperCase()+w.substring(1)),E.forEach(S=>{let T=s.get(S);T||s.set(S,T=new Set),w.split("").forEach(A=>T.add(A))})}:void 0;return Pt(e,f,g,t,b),It(e,f),Y(e)||(yield Ae(e,f,t,b)),yield o==null?void 0:o(f),f}const c=e.cloneNode(!1);return yield Ae(e,c,t),yield o==null?void 0:o(c),c})}function Ne(e){if(e.ownerDocument=void 0,e.ownerWindow=void 0,e.svgStyleElement=void 0,e.svgDefsElement=void 0,e.svgStyles.clear(),e.defaultComputedStyles.clear(),e.sandbox){try{e.sandbox.remove()}catch(t){e.log.warn("Failed to destroyContext",t)}e.sandbox=void 0}e.workers=[],e.fontFamilies.clear(),e.fontCssTexts.clear(),e.requests.clear(),e.tasks=[],e.shadowRoots=[]}function Bt(e){const o=e,{url:t,timeout:r,responseType:n}=o,i=je(o,["url","timeout","responseType"]),a=new AbortController,s=r?setTimeout(()=>a.abort(),r):void 0;return fetch(t,D({signal:a.signal},i)).then(c=>{if(!c.ok)throw new Error("Failed fetch, not 2xx response",{cause:c});switch(n){case"arrayBuffer":return c.arrayBuffer();case"dataUrl":return c.blob().then(gt);case"text":default:return c.text()}}).finally(()=>clearTimeout(s))}function z(e,t){const{url:r,requestType:n="text",responseType:i="text",imageDom:a}=t;let s=r;const{timeout:o,acceptOfImage:c,requests:u,fetchFn:l,fetch:{requestInit:d,bypassingCache:m,placeholderImage:f},font:h,workers:g,fontFamilies:p}=e;n==="image"&&(G||te)&&e.drawImageCount++;let E=u.get(r);if(!E){m&&m instanceof RegExp&&m.test(s)&&(s+=(/\?/.test(s)?"&":"?")+new Date().getTime());const b=n.startsWith("font")&&h&&h.minify,w=new Set;b&&n.split(";")[1].split(",").forEach(F=>{p.has(F)&&p.get(F).forEach(B=>w.add(B))});const S=b&&w.size,T=D({url:s,timeout:o,responseType:S?"arrayBuffer":i,headers:n==="image"?{accept:c}:void 0},d);E={type:n,resolve:void 0,reject:void 0,response:null},E.response=C(this,null,function*(){if(l&&n==="image"){const A=yield l(r);if(A)return A}return!G&&r.startsWith("http")&&g.length?new Promise((A,F)=>{g[u.size&g.length-1].postMessage(D({rawUrl:r},T)),E.resolve=A,E.reject=F}):Bt(T)}).catch(A=>{if(u.delete(r),n==="image"&&f)return e.log.warn("Failed to fetch image base64, trying to use placeholder image",s),typeof f=="string"?f:f(a);throw A}),u.set(r,E)}return E.response}function Re(e,t,r,n){return C(this,null,function*(){if(!Ie(e))return e;for(const[i,a]of $t(e,t))try{const s=yield z(r,{url:a,requestType:n?"image":"text",responseType:"dataUrl"});e=e.replace(Lt(i),`$1${s}$3`)}catch(s){r.log.warn("Failed to fetch css data url",i,s)}return e})}function Ie(e){return/url\((['"]?)([^'"]+?)\1\)/.test(e)}const ke=/url\((['"]?)([^'"]+?)\1\)/g;function $t(e,t){const r=[];return e.replace(ke,(n,i,a)=>(r.push([a,ue(a,t)]),n)),r.filter(([n])=>!re(n))}function Lt(e){const t=e.replace(/([.*+?^${}()|\[\]\/\\])/g,"\\$1");return new RegExp(`(url\\(['"]?)(${t})(['"]?\\))`,"g")}const xt=["background-image","border-image-source","-webkit-border-image","-webkit-mask-image","list-style-image"];function Mt(e,t){return xt.map(r=>{const n=e.getPropertyValue(r);return!n||n==="none"?null:((G||te)&&t.drawImageCount++,Re(n,null,t,!0).then(i=>{!i||n===i||e.setProperty(r,i,e.getPropertyPriority(r))}))}).filter(Boolean)}function Ot(e,t){if($(e)){const r=e.currentSrc||e.src;if(!re(r))return[z(t,{url:r,imageDom:e,requestType:"image",responseType:"dataUrl"}).then(n=>{n&&(e.srcset="",e.dataset.originalSrc=r,e.src=n||"")})];(G||te)&&t.drawImageCount++}else if(H(e)&&!re(e.href.baseVal)){const r=e.href.baseVal;return[z(t,{url:r,imageDom:e,requestType:"image",responseType:"dataUrl"}).then(n=>{n&&(e.dataset.originalSrc=r,e.href.baseVal=n||"")})]}return[]}function jt(e,t){var o;const{ownerDocument:r,svgDefsElement:n}=t,i=(o=e.getAttribute("href"))!=null?o:e.getAttribute("xlink:href");if(!i)return[];const[a,s]=i.split("#");if(s){const c=`#${s}`,u=t.shadowRoots.reduce((l,d)=>l!=null?l:d.querySelector(`svg ${c}`),r==null?void 0:r.querySelector(`svg ${c}`));if(a&&e.setAttribute("href",c),n!=null&&n.querySelector(c))return[];if(u)return n==null||n.appendChild(u.cloneNode(!0)),[];if(a)return[z(t,{url:a,responseType:"text"}).then(l=>{n==null||n.insertAdjacentHTML("beforeend",l)})]}return[]}function De(e,t){const{tasks:r}=t;I(e)&&(($(e)||ce(e))&&r.push(...Ot(e,t)),Qe(e)&&r.push(...jt(e,t))),V(e)&&r.push(...Mt(e.style,t)),e.childNodes.forEach(n=>{De(n,t)})}function qt(e,t){return C(this,null,function*(){const{ownerDocument:r,svgStyleElement:n,fontFamilies:i,fontCssTexts:a,tasks:s,font:o}=t;if(!(!r||!n||!i.size))if(o&&o.cssText){const c=Ue(o.cssText,t);n.appendChild(r.createTextNode(`${c}
`))}else{const c=Array.from(r.styleSheets).filter(f=>{try{return"cssRules"in f&&!!f.cssRules.length}catch(h){return t.log.warn(`Error while reading CSS rules from ${f.href}`,h),!1}}),u=r.implementation.createHTMLDocument(""),l=u.createElement("style");u.head.appendChild(l);const d=l.sheet;yield Promise.all(c.flatMap(f=>Array.from(f.cssRules).map(h=>C(this,null,function*(){if(Je(h)){const g=h.href;let p="";try{p=yield z(t,{url:g,requestType:"text",responseType:"text"})}catch(b){t.log.warn(`Error fetch remote css import from ${g}`,b)}const E=p.replace(ke,(b,w,S)=>b.replace(S,ue(S,g)));for(const b of Ht(E))try{d.insertRule(b,d.cssRules.length)}catch(w){t.log.warn("Error inserting rule from remote css import",{rule:b,error:w})}}})))),d.cssRules.length&&c.push(d);const m=[];c.forEach(f=>{oe(f.cssRules,m)}),m.filter(f=>{var h;return Ye(f)&&Ie(f.style.getPropertyValue("src"))&&((h=we(f.style.getPropertyValue("font-family")))==null?void 0:h.some(g=>i.has(g)))}).forEach(f=>{const h=f,g=a.get(h.cssText);g?n.appendChild(r.createTextNode(`${g}
`)):s.push(Re(h.cssText,h.parentStyleSheet?h.parentStyleSheet.href:null,t).then(p=>{p=Ue(p,t),a.set(h.cssText,p),n.appendChild(r.createTextNode(`${p}
`))}))})}})}const Wt=/(\/\*[\s\S]*?\*\/)/g,Pe=/((@.*?keyframes [\s\S]*?){([\s\S]*?}\s*?)})/gi;function Ht(e){if(e==null)return[];const t=[];let r=e.replace(Wt,"");for(;;){const a=Pe.exec(r);if(!a)break;t.push(a[0])}r=r.replace(Pe,"");const n=/@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi,i=new RegExp("((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})","gi");for(;;){let a=n.exec(r);if(a)i.lastIndex=n.lastIndex;else if(a=i.exec(r),a)n.lastIndex=i.lastIndex;else break;t.push(a[0])}return t}const Vt=/url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g,zt=/src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;function Ue(e,t){const{font:r}=t,n=r?r==null?void 0:r.preferredFormat:void 0;return n?e.replace(zt,i=>{for(;;){const[a,,s]=Vt.exec(i)||[];if(!s)return"";if(s===n)return`src: ${a};`}}):e}function oe(e,t=[]){for(const r of Array.from(e))Ke(r)?t.push(...oe(r.cssRules)):"cssRules"in r?oe(r.cssRules,t):t.push(r);return t}const Xt=/\bx?link:?href\s*=\s*["'](?!data:)[^"']+["']/i;function Gt(e){return Xt.test(e.innerHTML)}function _e(e,t){return C(this,null,function*(){const r=yield k(e,t);if(I(r.node)&&H(r.node)&&!Gt(r.node))return r.node;const{ownerDocument:n,log:i,tasks:a,svgStyleElement:s,svgDefsElement:o,svgStyles:c,font:u,progress:l,autoDestruct:d,onCloneNode:m,onEmbedNode:f,onCreateForeignObjectSvg:h}=r;i.time("clone node");const g=yield ne(r.node,r,!0);if(s&&n){let S="";c.forEach((T,A)=>{S+=`${T.join(`,
`)} {
  ${A}
}
`}),s.appendChild(n.createTextNode(S))}i.timeEnd("clone node"),yield m==null?void 0:m(g),u!==!1&&I(g)&&(i.time("embed web font"),yield qt(g,r),i.timeEnd("embed web font")),i.time("embed node"),De(g,r);const p=a.length;let E=0;const b=()=>C(this,null,function*(){for(;;){const S=a.pop();if(!S)break;try{yield S}catch(T){r.log.warn("Failed to run task",T)}l==null||l(++E,p)}});l==null||l(E,p),yield Promise.all([...Array.from({length:4})].map(b)),i.timeEnd("embed node"),yield f==null?void 0:f(g);const w=Yt(g,r);return o&&w.insertBefore(o,w.children[0]),s&&w.insertBefore(s,w.children[0]),d&&Ne(r),yield h==null?void 0:h(w),w})}function Yt(e,t){const{width:r,height:n}=t,i=fe(r,n,e.ownerDocument),a=i.ownerDocument.createElementNS(i.namespaceURI,"foreignObject");return a.setAttributeNS(null,"x","0%"),a.setAttributeNS(null,"y","0%"),a.setAttributeNS(null,"width","100%"),a.setAttributeNS(null,"height","100%"),a.append(e),i.appendChild(a),i}function Q(e,t){return C(this,null,function*(){var s;const r=yield k(e,t),n=yield _e(r),i=de(n,r.isEnable("removeControlCharacter"));r.autoDestruct||(r.svgStyleElement=be(r.ownerDocument),r.svgDefsElement=(s=r.ownerDocument)==null?void 0:s.createElementNS(K,"defs"),r.svgStyles.clear());const a=_(i,n.ownerDocument);return yield yt(a,r)})}function Jt(e,t){return C(this,null,function*(){const r=yield k(e,t),{log:n,type:i,quality:a,dpi:s}=r,o=yield Q(r);n.time("canvas to blob");const c=yield ft(o,i,a);if(["image/png","image/jpeg"].includes(i)&&s){const u=yield mt(c.slice(0,33));let l=new Uint8Array(u);return i==="image/png"?l=ae(l,s):i==="image/jpeg"&&(l=v(l,s)),n.timeEnd("canvas to blob"),new Blob([l,c.slice(33)],{type:i})}return n.timeEnd("canvas to blob"),c})}function x(e,t){return C(this,null,function*(){const r=yield k(e,t),{log:n,quality:i,type:a,dpi:s}=r,o=yield Q(r);n.time("canvas to data url");let c=o.toDataURL(a,i);if(["image/png","image/jpeg"].includes(a)&&s&&ie&&Xe){const[u,l]=c.split(",");let d=0,m=!1;if(a==="image/png"){const w=Ve(l);w>=0?(d=Math.ceil((w+28)/3)*4,m=!0):d=33/3*4}else a==="image/jpeg"&&(d=18/3*4);const f=l.substring(0,d),h=l.substring(d),g=window.atob(f),p=new Uint8Array(g.length);for(let w=0;w<p.length;w++)p[w]=g.charCodeAt(w);const E=a==="image/png"?ae(p,s,m):v(p,s),b=window.btoa(String.fromCharCode(...E));c=[u,",",b,h].join("")}return n.timeEnd("canvas to data url"),c})}function Fe(e,t){return C(this,null,function*(){const r=yield k(e,t),{width:n,height:i,ownerDocument:a}=r,s=yield x(r),o=fe(n,i,a),c=o.ownerDocument.createElementNS(o.namespaceURI,"image");return c.setAttributeNS(null,"href",s),c.setAttributeNS(null,"height","100%"),c.setAttributeNS(null,"width","100%"),o.appendChild(c),de(o,r.isEnable("removeControlCharacter"))})}function Kt(e,t){return C(this,null,function*(){const r=yield k(e,t),{ownerDocument:n,width:i,height:a,scale:s,type:o}=r,c=o==="image/svg+xml"?yield Fe(r):yield x(r),u=_(c,n);return u.width=Math.floor(i*s),u.height=Math.floor(a*s),u.style.width=`${i}px`,u.style.height=`${a}px`,u})}function Qt(e,t){return C(this,null,function*(){return x(yield k(e,M(D({},t),{type:"image/jpeg"})))})}function Zt(e,t){return C(this,null,function*(){const r=yield k(e,t),n=yield Q(r);return n.getContext("2d").getImageData(0,0,n.width,n.height).data})}function er(e,t){return C(this,null,function*(){return x(yield k(e,M(D({},t),{type:"image/png"})))})}function tr(e,t){return C(this,null,function*(){return x(yield k(e,M(D({},t),{type:"image/webp"})))})}y.createContext=ye,y.destroyContext=Ne,y.domToBlob=Jt,y.domToCanvas=Q,y.domToDataUrl=x,y.domToForeignObjectSvg=_e,y.domToImage=Kt,y.domToJpeg=Qt,y.domToPixel=Zt,y.domToPng=er,y.domToSvg=Fe,y.domToWebp=tr,y.loadMedia=L,y.waitUntilLoad=me,Object.defineProperty(y,Symbol.toStringTag,{value:"Module"})});

(function () {
  var C = (window.INV && window.INV.CONFIG) || {};
  var NF = window.INV && window.INV.nameFilter;
  var $ = function (id) { return document.getElementById(id); };
  var rsvp = $("rsvp"), panel = $("rsvpPanel"), backdrop = $("rsvpBackdrop"), closeBtn = $("rsvpClose"),
      doneClose = $("rsvpDoneClose"), form = $("rsvpForm"), receipt = $("rsvpReceipt"), input = $("rsvpName"),
      surname = $("rsvpSurname"), errorBox = $("rsvpError"), submitBtn = $("rsvpSubmit"), nameDisplay = $("rsvpNameDisplay"), sub = $("rsvpSub"),
      idBox = $("rsvpId"), preview = $("rsvpPreview"), imgNote = $("rsvpImgNote"), download = $("rsvpDownload"), hp = $("rsvpWebsite");
  if (!(rsvp && panel && backdrop && closeBtn && doneClose && form && receipt && input && surname && errorBox && submitBtn && NF)) return;

  var STORE = "invitacion_rsvp_confirmado", NAME_STORE = "invitacion_rsvp_nombre", ID_STORE = "invitacion_rsvp_id", CID_STORE = "invitacion_rsvp_cid";
  var SUBMIT_LABEL = submitBtn.textContent, lastFocus = null, busy = false, blobUrl = "", memCid = "";
  var MSG_NO_ENDPOINT = "La confirmación todavía no está disponible. Inténtalo más tarde.";
  var MSG_NET = "No hay conexión con el servidor. Revisa tu internet e inténtalo otra vez.";
  var MSG_GENERIC = "No se pudo registrar. Intenta otra vez.";

  function lsGet(k) { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function confirmed() { return lsGet(STORE) === "1" && !!lsGet(ID_STORE) && !!lsGet(NAME_STORE); }

  // clientId: se conserva para que un reintento no duplique el registro.
  function newId() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    var b = new Uint8Array(16); (window.crypto || window.msCrypto).getRandomValues(b);
    return Array.prototype.map.call(b, function (x) { return ("0" + x.toString(16)).slice(-2); }).join("");
  }
  function clientId() {
    var v = lsGet(CID_STORE) || memCid;
    if (!/^[A-Za-z0-9-]{16,64}$/.test(v)) { v = newId(); }
    memCid = v; lsSet(CID_STORE, v); return v;
  }
  function endpoint() {
    var u = String(C.rsvpEndpoint || "").trim();
    return /^https:\/\//.test(u) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//.test(u) ? u : "";
  }

  function paintButton() {
    if (!confirmed()) return;
    rsvp.classList.add("is-confirmed");
    rsvp.textContent = "Asistencia confirmada";
    rsvp.setAttribute("aria-label", "Asistencia confirmada. Pulsa para ver tu invitación.");
  }
  function showError(msg, field) {
    errorBox.textContent = msg; errorBox.hidden = false;
    (field || input).setAttribute("aria-invalid", "true");
  }
  function clearError() {
    errorBox.hidden = true; errorBox.textContent = "";
    input.removeAttribute("aria-invalid"); surname.removeAttribute("aria-invalid");
  }
  function setBusy(on) {
    busy = on; submitBtn.disabled = on; input.readOnly = on; surname.readOnly = on;
    submitBtn.setAttribute("aria-busy", on ? "true" : "false");
    submitBtn.textContent = on ? "Enviando…" : SUBMIT_LABEL;
  }

  function revokePreview() {
    if (blobUrl) { URL.revokeObjectURL(blobUrl); blobUrl = ""; }
    preview.removeAttribute("src"); preview.hidden = true; download.hidden = true; download.onclick = null;
    imgNote.hidden = true; imgNote.textContent = "";
  }
  function slug(n) { return String(n).replace(/[^A-Z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "INVITADO"; }

  /* ---------- PNG 1000×560, DOM real capturado a 2.5x con modern-screenshot ---------- */
  function cssVar(n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); }
  function fontsReady() {
    if (!document.fonts) return Promise.reject(new Error("FontFaceSet no disponible"));
    return document.fonts.ready.then(function () {
      return Promise.all([document.fonts.load("400 48px DTMF"), document.fonts.load("700 34px Caveat")]);
    }).then(function () {
      if (!document.fonts.check("400 48px DTMF") || !document.fonts.check("700 34px Caveat")) throw new Error("Faltan DTMF o Caveat");
      return true;
    });
  }
  var cardAssets = null;
  function loadImage(src) {
    return new Promise(function (ok) {
      var im = new Image();
      im.onload = function () { ok(true); };
      im.onerror = function () { ok(false); };
      im.src = src;
    });
  }
  function loadCardAssets() {
    if (!cardAssets) {
      cardAssets = Promise.all([
        loadImage("assets/img/card/card-camaras.png"),
        loadImage("assets/img/card/card-tortuga.png"),
        loadImage("assets/img/card/card-tiburon.png"),
        loadImage("assets/img/card/card-pulpo.png"),
        loadImage("assets/img/card/card-medusa.png"),
        loadImage("assets/img/card/card-snoopy.png"),
        loadImage("assets/img/estrella-amarilla.png"),
        loadImage("assets/img/palmera-recortada.png")
      ]).then(function (loaded) {
        if (loaded.some(function (one) { return !one; })) throw new Error("Falta algún sticker del comprobante");
        return loaded;
      });
    }
    return cardAssets;
  }
  function sticker(src, style) {
    var im = document.createElement("img");
    im.src = src; im.alt = ""; im.setAttribute("aria-hidden", "true");
    im.style.cssText = "position:absolute;pointer-events:none;object-fit:contain;" + style;
    return im;
  }
  function dataUrlToBlob(dataUrl) {
    var comma = dataUrl.indexOf(","), meta = dataUrl.slice(0, comma), mime = /data:([^;]+)/.exec(meta);
    var binary = atob(dataUrl.slice(comma + 1)), bytes = new Uint8Array(binary.length);
    for (var i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return new Blob([bytes], { type: mime ? mime[1] : "image/png" });
  }
  var fontCssTextPromise = null;
  function fontCssTextReady() {
    if (!fontCssTextPromise) {
      function inlineFont(url, family, mime, format, weight) {
        return fetch(url).then(function (r) {
          if (!r.ok) throw new Error("No se pudo leer " + family);
          return r.arrayBuffer();
        }).then(function (buffer) {
          var bytes = new Uint8Array(buffer), binary = "", chunk = 32768;
          for (var i = 0; i < bytes.length; i += chunk) binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
          return "@font-face{font-family:'" + family + "';src:url(data:font/" + mime + ";base64," + btoa(binary) + ") format('" + format + "');font-weight:" + weight + ";font-display:swap}";
        });
      }
      fontCssTextPromise = Promise.all([
        inlineFont("assets/fonts/DtMF-Regular.ttf", "DTMF", "ttf", "truetype", 400),
        inlineFont("assets/fonts/caveat-latin.woff2", "Caveat", "woff2", "woff2", 700)
      ]).then(function (faces) { return faces.join(""); });
    }
    return fontCssTextPromise;
  }
  function exportarComprobantePNG(nodo, nombreInvitado) {
    var m = window.modernScreenshot;
    if (!m || typeof m.domToPng !== "function") return Promise.reject(new Error("modern-screenshot no disponible"));
    var ready = document.fonts ? document.fonts.ready : Promise.resolve();
    return Promise.all([ready, fontCssTextReady()]).then(function (r) {
      return m.domToPng(nodo, { scale: 2.5, quality: 1, font: { cssText: r[1] } });
    }).then(function (dataUrl) {
      var name = String(nombreInvitado || "invitado").toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
      return { dataUrl: dataUrl, fileName: "pase-" + (name || "invitado") + ".png" };
    });
  }
  function buildReceiptNode(name) {
    var blue = cssVar("--blue"), red = cssVar("--red"), cream = cssVar("--cream"),
        lime = cssVar("--lime"), navy = cssVar("--navy"), black = cssVar("--black"), body = cssVar("--f-body");
    var node = document.createElement("div");
    node.id = "comprobante-tarjeta";
    node.setAttribute("aria-hidden", "true");
    node.style.cssText = "position:fixed;left:-100000px;top:0;width:1000px;height:560px;overflow:hidden;user-select:none;background:" + blue + ";font-family:" + body + ";";

    var texture = document.createElement("div");
    texture.style.cssText = "position:absolute;inset:0;z-index:0;background-image:radial-gradient(rgba(16,45,59,.14) 1.2px,transparent 1.2px),radial-gradient(rgba(254,245,219,.12) 1.2px,transparent 1.2px);background-size:7px 7px,11px 11px;background-position:0 0,3px 4px;";
    node.appendChild(texture);

    var scatter = document.createElement("div");
    scatter.style.cssText = "position:absolute;inset:0;z-index:1;pointer-events:none;";
    var stickers = [
      ["assets/img/card/card-camaras.png", "top:62px;left:54px;width:68px;transform:rotate(-8deg);opacity:.85"],
      ["assets/img/card/card-tiburon.png", "top:165px;left:95px;width:72px;transform:rotate(5deg);opacity:.8"],
      ["assets/img/card/card-pulpo.png", "top:280px;left:48px;width:78px;transform:rotate(10deg);opacity:.85"],
      ["assets/img/card/card-snoopy.png", "bottom:95px;left:225px;width:68px;transform:rotate(-14deg);opacity:.85"],
      ["assets/img/card/card-medusa.png", "bottom:34px;left:190px;width:72px;transform:rotate(6deg);opacity:.8"],
      ["assets/img/card/card-tortuga.png", "top:64px;right:240px;width:66px;transform:rotate(-10deg);opacity:.8"],
      ["assets/img/card/card-camaras.png", "top:60px;right:56px;width:68px;transform:rotate(7deg);opacity:.85"],
      ["assets/img/card/card-tiburon.png", "top:160px;right:90px;width:74px;transform:rotate(-6deg);opacity:.8"],
      ["assets/img/card/card-pulpo.png", "top:230px;right:46px;width:76px;transform:rotate(-12deg);opacity:.85"],
      ["assets/img/card/card-snoopy.png", "bottom:140px;right:120px;width:68px;transform:rotate(11deg);opacity:.85"],
      ["assets/img/card/card-medusa.png", "bottom:42px;right:115px;width:70px;transform:rotate(-8deg);opacity:.8"]
    ];
    for (var i = 0; i < stickers.length; i++) scatter.appendChild(sticker(stickers[i][0], stickers[i][1]));
    node.appendChild(scatter);

    var veil = document.createElement("div");
    veil.style.cssText = "position:absolute;inset:0;z-index:2;pointer-events:none;background:rgba(16,45,59,.14);";
    node.appendChild(veil);

    var frame = document.createElement("div");
    frame.style.cssText = "position:absolute;left:18px;right:18px;top:46px;bottom:16px;z-index:15;pointer-events:none;";
    frame.innerHTML = '<svg width="100%" height="100%" viewBox="0 0 964 498" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '<path d="M22 3 H942 C942 14 950 22 961 22 V476 C950 476 942 484 942 495 H22 C22 484 14 476 3 476 V22 C14 22 22 14 22 3 Z" stroke="' + cream + '" stroke-width="3.5"/>' +
      '<path d="M30 10 H934 C934 19 945 30 954 30 V468 C945 468 934 479 934 488 H30 C30 479 19 468 10 468 V30 C19 30 30 19 30 10 Z" stroke="' + cream + '" stroke-opacity="0.45" stroke-width="1.5"/>' +
      '</svg>';
    node.appendChild(frame);

    var center = document.createElement("div");
    center.style.cssText = "position:relative;z-index:10;width:100%;height:505px;margin-top:55px;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0 48px;";
    var stage = document.createElement("div");
    stage.className = "stage";
    stage.style.cssText = "position:relative;width:520px;height:300px;margin:0;flex:0 0 auto;";

    var burst = document.createElement("div");
    burst.className = "burst";
    burst.style.cssText = "left:50%;top:50%;right:auto;bottom:auto;width:410px;height:410px;transform:translate(-50%,-50%) rotate(-4deg);background:var(--yellow,#FAEB2C);clip-path:var(--star);filter:drop-shadow(8px 8px 0 var(--navy,#102D3B));";
    stage.appendChild(burst);

    var palmL = document.createElement("div");
    palmL.className = "palm palm-l"; palmL.setAttribute("aria-hidden", "true");
    palmL.style.cssText = "z-index:3;left:-6%;top:-24%;width:48%;transform:rotate(-8deg);";
    var palmR = document.createElement("div");
    palmR.className = "palm palm-r"; palmR.setAttribute("aria-hidden", "true");
    palmR.style.cssText = "z-index:3;right:-6%;top:-18%;width:48%;transform:scaleX(-1) rotate(-4deg);";
    stage.appendChild(palmL); stage.appendChild(palmR);

    var person = String(name || "").toUpperCase();
    var nameSize = person.length > 18 ? 46 : person.length > 14 ? 56 : person.length > 10 ? 64 : 72;
    var front = document.createElement("div");
    front.style.cssText = "position:relative;z-index:10;display:flex;flex-direction:column;align-items:center;text-align:center;margin-top:42px;";
    var introScript = document.createElement("div");
    introScript.textContent = "estás invitado";
    introScript.style.cssText = "margin-bottom:8px;font-family:var(--f-script);font-weight:700;font-size:34px;line-height:1;color:" + cream + ";text-shadow:4px 5px 0 var(--navy,#102D3B);transform:rotate(-3deg);white-space:nowrap;";
    front.appendChild(introScript);
    var nameBox = document.createElement("div");
    nameBox.style.cssText = "box-sizing:border-box;min-width:560px;background:" + navy + ";border:4px solid " + cream + ";padding:16px 40px;box-shadow:8px 8px 0 " + black + ";transform:rotate(-1deg);";
    var title = document.createElement("h1");
    title.textContent = person;
    title.style.cssText = "margin:0;font-family:var(--f-display);font-weight:400;font-size:" + nameSize + "px;line-height:.95;letter-spacing:.08em;text-transform:uppercase;color:" + cream + ";white-space:nowrap;";
    nameBox.appendChild(title);
    front.appendChild(nameBox);

    var sep = document.createElement("div");
    sep.style.cssText = "width:120px;height:4px;background:" + red + ";margin:14px 0;box-shadow:2px 2px 0 " + black + ";";
    front.appendChild(sep);

    var date = document.createElement("p");
    date.textContent = String(C.whenText || "").toUpperCase();
    date.style.cssText = "margin:0;display:inline-block;width:auto;max-width:none;white-space:nowrap;font-family:var(--f-display);font-weight:400;font-size:26px;line-height:1;letter-spacing:.05em;text-transform:uppercase;color:" + cream + ";background:" + navy + ";border:3px solid " + cream + ";padding:8px 24px;box-shadow:6px 6px 0 " + black + ";transform:rotate(1deg);";
    front.appendChild(date);
    stage.appendChild(front);
    center.appendChild(stage);

    node.appendChild(center);

    var ribbon = document.createElement("div");
    ribbon.className = "strip";
    ribbon.setAttribute("aria-hidden", "true");
    ribbon.style.cssText = "position:absolute;left:0;top:0;z-index:20;width:100%;display:flex;justify-content:center;";
    var ribbonText = document.createElement("span");
    ribbonText.textContent = "★ FIESTA DE CUMPLEAÑOS ★ FIESTA DE CUMPLEAÑOS ★";
    ribbonText.style.cssText = "display:block;white-space:nowrap;letter-spacing:0;text-transform:uppercase;";
    ribbon.appendChild(ribbonText);
    node.appendChild(ribbon);

    var stamp = document.createElement("div");
    stamp.style.cssText = "position:absolute;right:48px;bottom:38px;z-index:16;font-family:var(--f-display);font-weight:400;font-size:22px;line-height:.82;letter-spacing:.02em;text-align:right;color:" + lime + ";-webkit-text-stroke:1px " + navy + ";paint-order:stroke fill;text-shadow:4px 4px 0 " + black + ";transform:rotate(-4deg);";
    stamp.innerHTML = "<span>eL</span><br><span>úlTimO</span><br><span>BailE</span>";
    node.appendChild(stamp);

    var seal = document.createElement("div");
    seal.style.cssText = "position:absolute;left:42px;bottom:38px;z-index:16;box-sizing:border-box;width:116px;height:116px;border-radius:50%;background:" + lime + ";border:4px solid " + navy + ";box-shadow:0 0 0 4px " + lime + ",0 0 0 8px " + navy + ",6px 6px 0 " + black + ";display:flex;align-items:center;justify-content:center;text-align:center;font-family:var(--f-display);font-size:10px;line-height:1;letter-spacing:.02em;white-space:nowrap;color:" + navy + ";transform:rotate(-6deg);";
    seal.textContent = "PASE OFICIAL";
    node.appendChild(seal);

    return node;
  }
  function drawCard(name, id, dtmf, assets) {
    var node = buildReceiptNode(name);
    document.body.appendChild(node);
    function cleanup() { if (node && node.parentNode) node.parentNode.removeChild(node); }
    return exportarComprobantePNG(node, name).then(function (result) {
      return { blob: dataUrlToBlob(result.dataUrl), fileName: result.fileName };
    }).then(function (result) { cleanup(); return result; }, function (error) { cleanup(); throw error; });
  }
  function buildPreview(name, id) {
    revokePreview();
    return Promise.all([fontsReady(), loadCardAssets()]).then(function () { return drawCard(name, id, true, null); }).then(function (result) {
      if (panel.hidden || receipt.hidden) return;
      blobUrl = URL.createObjectURL(result.blob);
      preview.alt = "Invitación de cumpleaños para " + name;
      preview.src = blobUrl; preview.hidden = false; download.hidden = false;
      var triggerDownload = function () {
        var a = document.createElement("a"); a.href = blobUrl; a.download = result.fileName;
        document.body.appendChild(a); a.click(); a.remove();
      };
      download.onclick = triggerDownload;
      triggerDownload();
    }).catch(function (e) {
      console.error(e);
      imgNote.textContent = "Tu asistencia quedó registrada, pero no se pudo crear la imagen. Cierra y vuelve a abrir esta ventana para intentarlo otra vez.";
      imgNote.hidden = false;
    });
  }

  /* ---------- panel ---------- */
  function showForm() {
    revokePreview(); form.hidden = false; receipt.hidden = true;
    panel.setAttribute("aria-labelledby", "rsvpTitle"); clearError(); input.value = ""; surname.value = ""; setBusy(false);
    window.requestAnimationFrame(function () { input.focus(); });
  }
  function showReceipt(name, id) {
    form.hidden = true; receipt.hidden = false;
    panel.setAttribute("aria-labelledby", "rsvpReceiptTitle");
    nameDisplay.textContent = name; sub.textContent = C.whenText || ""; idBox.textContent = "ID de registro: " + id;
    window.requestAnimationFrame(function () { doneClose.focus(); });
    return buildPreview(name, id);
  }
  function openPanel(ev) {
    if (ev) ev.preventDefault();
    lastFocus = rsvp; panel.hidden = false; backdrop.hidden = false; document.body.classList.add("rsvp-open");
    if (confirmed()) showReceipt(lsGet(NAME_STORE), lsGet(ID_STORE)); else showForm();
  }
  function closePanel() {
    panel.hidden = true; backdrop.hidden = true; document.body.classList.remove("rsvp-open");
    revokePreview();
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function apiMessage(status, data) {
    if (data && typeof data.error === "string" && data.error) return data.error;
    if (status === 429) return "Demasiados intentos. Intenta de nuevo en unos minutos.";
    if (status === 400) return "Revisa tu nombre y apellido e inténtalo otra vez.";
    return MSG_GENERIC;
  }
  function submit(ev) {
    if (ev) ev.preventDefault();
    if (busy) return;
    clearError();
    var problem = NF.validate(input.value);
    if (problem) { showError(problem, input); input.focus(); return; }
    problem = NF.validate(surname.value, "apellido");
    if (problem) { showError(problem, surname); surname.focus(); return; }
    var url = endpoint();
    if (!url) { showError(MSG_NO_ENDPOINT, input); return; }
    setBusy(true);
    var ctl = new AbortController(), timer = setTimeout(function () { ctl.abort(); }, 12000);
    fetch(url, {
      method: "POST", headers: { "Content-Type": "application/json" }, signal: ctl.signal, credentials: "omit", referrerPolicy: "no-referrer",
      body: JSON.stringify({ name: NF.display(input.value), surname: NF.display(surname.value), clientId: clientId(), whenText: C.whenText || "", ts: Date.now(), website: hp ? hp.value : "" })
    }).then(function (res) {
      return res.json().catch(function () { return null; }).then(function (data) { return { status: res.status, data: data }; });
    }).then(function (r) {
      var d = r.data;
      if ((r.status === 200 || r.status === 201) && d && d.ok === true && typeof d.id === "string" && typeof d.name === "string" && typeof d.surname === "string") {
        var full = d.name + " " + d.surname;
        lsSet(NAME_STORE, full); lsSet(ID_STORE, d.id); lsSet(STORE, "1");
        paintButton(); setBusy(false);
        if (!panel.hidden) showReceipt(full, d.id);
      } else {
        setBusy(false); showError(apiMessage(r.status, d), input); input.focus();
      }
    }).catch(function () {
      setBusy(false); showError(MSG_NET, input); input.focus();
    }).then(function () { clearTimeout(timer); });
  }

  function trapFocus(ev) {
    if (panel.hidden) return;
    if (ev.key === "Escape") { closePanel(); return; }
    if (ev.key !== "Tab") return;
    var items = [closeBtn, input, surname, submitBtn, download, doneClose].filter(function (el) { return el && !el.hidden && !el.disabled && el.offsetParent !== null; });
    if (!items.length) return;
    var first = items[0], last = items[items.length - 1];
    if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); last.focus(); }
    else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
  }

  paintButton();
  rsvp.addEventListener("click", openPanel);
  submitBtn.addEventListener("click", submit);
  input.addEventListener("keydown", function (ev) { if (ev.key === "Enter") submit(ev); });
  surname.addEventListener("keydown", function (ev) { if (ev.key === "Enter") submit(ev); });
  closeBtn.addEventListener("click", closePanel);
  doneClose.addEventListener("click", closePanel);
  backdrop.addEventListener("click", closePanel);
  document.addEventListener("keydown", trapFocus);
})();
