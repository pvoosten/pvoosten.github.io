(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const Ph=!1;var To=Array.isArray,Lp=Array.prototype.indexOf,vs=Array.prototype.includes,Ao=Array.from,Dh=Object.defineProperty,dr=Object.getOwnPropertyDescriptor,Lh=Object.getOwnPropertyDescriptors,Up=Object.prototype,Ip=Array.prototype,qc=Object.getPrototypeOf,Ou=Object.isExtensible;const Np=()=>{};function Fp(n){return n()}function Fl(n){for(var e=0;e<n.length;e++)n[e]()}function kp(){var n,e,t=new Promise((i,r)=>{n=i,e=r});return{promise:t,resolve:n,reject:e}}function Ds(n,e){if(Array.isArray(n))return n;if(!(Symbol.iterator in Object(n))){const i=Math.min(e,n.length);return Array.from({length:i},(r,s)=>n[s])}const t=[];for(const i of n)if(t.push(i),t.length===e)break;return t}const st=2,br=4,Ro=8,Op=1<<24,Zn=16,pn=32,In=64,Uh=128,$c=256,Wt=512,Nn=1024,Ht=2048,Ln=4096,$t=8192,Vt=16384,Zi=32768,Hs=1<<25,is=65536,ro=1<<17,Bp=1<<18,Js=1<<19,sn=1<<25,rs=1<<21,Wi=1<<22,Tn=1<<23,zp=1<<27,zn=1<<26,ji=Symbol("$state"),Ih=Symbol("component"),Nh=Symbol("attributes"),kl=Symbol("class"),Ol=Symbol("style"),Bl=Symbol("text"),Wa=Symbol("form reset"),zw=Symbol("hmr anchor"),Hp=1,Vp=2,Fh=4,Gp=8,Wp=16,Xp=1,kh={},tn=Symbol("uninitialized"),jp="http://www.w3.org/1999/xhtml";function qp(){console.warn("https://svelte.dev/e/derived_inert")}function $p(){console.warn("https://svelte.dev/e/select_multiple_invalid_value")}function Yp(){console.warn("https://svelte.dev/e/svelte_boundary_reset_noop")}function Oh(n){return n===this.v}function Kp(n,e){return n!=n?e==e:n!==e||n!==null&&typeof n=="object"||typeof n=="function"}function Bh(n){return!Kp(n,this.v)}function Zp(n){throw new Error("https://svelte.dev/e/lifecycle_outside_component")}function Jp(n,e,t){throw new Error("https://svelte.dev/e/each_key_duplicate")}function Qp(n){throw new Error("https://svelte.dev/e/effect_in_teardown")}function em(){throw new Error("https://svelte.dev/e/effect_in_unowned_derived")}function tm(n){throw new Error("https://svelte.dev/e/effect_orphan")}function nm(){throw new Error("https://svelte.dev/e/effect_update_depth_exceeded")}function zh(){throw new Error("https://svelte.dev/e/invalid_bundler_config")}function im(){throw new Error("https://svelte.dev/e/state_descriptors_fixed")}function rm(){throw new Error("https://svelte.dev/e/state_prototype_fixed")}function sm(){throw new Error("https://svelte.dev/e/state_unsafe_mutation")}function am(){throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror")}let Hh=!1,Qs=!1,om=!1,Yc=!1;function lm(){Qs=!0}let pr=[];function Vh(){var n=pr;pr=[],Fl(n)}function Kc(n){if(pr.length===0&&!Fs){var e=pr;queueMicrotask(()=>{e===pr&&Vh()})}pr.push(n)}function cm(){for(;pr.length>0;)Vh()}const um=-7169;function dn(n,e){n.f=n.f&um|e}function ea(n){n.f&Wt||n.edges===null?dn(n,Nn):dn(n,Ln)}let Pt=null;function so(n){Pt=n}function Zt(n,e=!1,t){Pt={p:Pt,i:!1,c:null,e:null,s:n,x:null,r:xt,l:Qs&&!e?{s:null,u:null,$:[]}:null}}function Jt(n){var e=Pt,t=e.e;if(t!==null){e.e=null;for(var i of t)of(i)}return e.i=!0,Pt=e.p,Zc(n)}function Zc(n={}){return Dh(n,Ih,{value:!0}),n}function ta(){return!Qs||Pt!==null&&Pt.l===null}let Gh=null;function dm(n,e,t,i){var r=e.map(ta()?Co:Wh);{i(r);return}}function hm(n){for(;n.merged!==null;)n=n.merged;return n}function Co(n){var e=st|Ht;return xt!==null&&(xt.f|=Js),{ctx:Pt,deps:null,dv:null,edges:null,effects:null,equals:Oh,f:e,fn:n,reactions:null,rv:0,v:tn,wv:0,parent:xt,ac:null}}const Bu=Symbol("obsolete");function bt(n){const e=Co(n);return _f(e),e}function Wh(n){const e=Co(n);return e.equals=Bh,e}function fm(n){var e=n.effects;if(e!==null){n.effects=null;for(var t=0;t<e.length;t+=1)Jn(e[t])}}function Po(n){var e=xt,t=n.parent;if(!Di&&t!==null&&n.v!==tn&&t.f&(Vt|$t))return qp(),ea(n),n.v;Qi(t);try{return fm(n),Sf(n)}finally{Qi(e)}}function Vs(n){var e=n;if(ru(e)){var t=Yt?.records,i=t?.get(e);i!==void 0&&fo(i.deps,i.dv)?(t.delete(e),wf(e,i)):Po(e)}}function ao(n){var e=mr,t=e.get(n);if(t!==void 0||On!==null&&!(n.f&Wt)&&(t=Qm(n),t!==void 0))return t;var i=js,r=Yt,s=St.get(n),a=s??n,o=s===void 0?(n.f&zn)!==0:s.assigned,l=r.get_record(n);return o&&!iu((l??n).deps,a.wv)?t=a:l!==void 0&&fo(l.deps,l.dv)?t=l:s===void 0&&!o&&n.dv!==null&&fo(n.deps,n.dv)?t=n:(Po(n),t=r.records?.get(n)??n),n.f&Wt?e.set(n,t):On!==null&&ev(n,t,i),t}function pm(n){if(n.effects!==null)for(const e of n.effects)(e.teardown||e.f&zp)&&(e.teardown?.(),e.fn!==null&&(e.teardown=Np),su(e),Qc(e))}function Xh(n){if(n.effects!==null)for(const e of n.effects)e.teardown&&e.fn!==null&&qs(e)}let qi=null,Tr=null,Et=null,ua=null,Dt=null;function zl(n){Dt=n}function oo(n){var e=Dt={reverted_values:new Map(Dt?.reverted_values),derived_cache:new Map,parent:Dt};for(const[t,i]of n??[])e.reverted_values.set(t,i);return e}function jh(n){for(var e=Dt;e!==null;e=e.parent)e.reverted_values.delete(n),e.derived_cache.clear()}let St=null,mr=null,Yt=null,Hl=null;var Wo=new Set;let Fs=!1,ks=null,Xa=null;var zu=0,ir=null,Xo=0;let mm=1,jo=null,Hu=0;const Vl=[],lo=[];function vm(n){for(let e=lo.length-1;e>=0;e--)n.wv>=lo[e]&&Vl[e].push(n)}class hi{id=mm++;started=!1;linked=!0;prev=null;next=null;async_deriveds=new Map;current=new Map;previous=new Map;records=null;folded=[];#n=null;#o=null;#e=new Map;#i=[];#r=null;#s=new Map;#t=[];#a=new Set;#c=new Set;is_fork=!1;merged=null;merge_requests=new Set;#w=!1;#u=!1;constructor(){Tr===null?qi=Tr=this:(Tr.next=this,this.prev=Tr),Tr=this}#p(){return!1}#h(e){return this.#a.has(e)||(e.f&sn)!==0&&!this.#c.has(e)}is_skipped(e){for(var t=e;t!==null;t=t.parent)if(this.#h(t))return!0;return!1}is_blocked_by(e,t=null){return!1}is_boundary_ready(e){return!0}skip_effect(e){this.#a.add(e),this.#c.delete(e)}unskip_effect(e){(this.#a.delete(e)||!this.#c.has(e)&&(e.f&sn||this.folded.some(t=>t.#a.has(e))))&&this.revalidate_branch(e),this.#c.add(e)}get has_skipped_branches(){return this.#a.size>0}unskip_new_effect(e){this.#c.add(e)}revalidate_branch(e){for(var t=e.first;t!==null;t=t.next){var i=t.f;!(i&(Vt|$t))&&!this.#h(t)&&(!(i&(pn|In|ro))&&t.fn!==null&&this.schedule(t,Ln),this.revalidate_branch(t))}}#m(e){var t=[];for(const a of this.#t)if(!(a.f&(Vt|$t)||!(a.f&(Ht|Ln)))){for(var i=a,r=!1;i.parent!==null;){i=i.parent;var s=i.f;if(s&(In|pn)){if(i.wv===e){r=!0;break}i.wv=e}}r||t.push(i)}return this.#t=[],t}#d(){for(var e=this;e!==null;)e=e.#M()}#M(){if(Et=ua=this,this.#i.length>0){for(const E of this.#i){var e=this.#e.get(E)??0;e<=1?this.#e.delete(E):this.#e.set(E,e-1)}this.#i.length=0}if(Dt?.derived_cache.clear(),this.started=!0,jo=this.id,this.#s.size>0){for(const[E,y]of this.#s)this.#x(E,y);this.#s.clear()}this.activate();for(var t=ks=[],i=[],r=Xa=[],s=Hu+1;this.#t.length>0;){zu++>1e3&&(this.#f(),Mm());var a=++Hu,o=this.#m(a);Vl.push(o),lo.push(a);try{for(let E=0;E<o.length;E++){var l=o[E];l.f&Vt||this.#g(l,t,i,a)}}catch(E){const y=this.#p();if(y)this.#l(i),this.#l(t),this.#l(this.#t),this.#l(r);else{for(const M of this.#t)dn(M,Nn);for(const M of r)dn(M,Nn)}this.#t=[];for(const M of o)Gl(M,0);throw y||this.discard(),E}finally{Vl.pop(),lo.pop()}if(this.#t.length>0){for(const E of i)this.#t.push(E);for(const E of t)this.#t.push(E);i.length=0,t.length=0}}if(Et=null,r.length>0){var c=hi.ensure();for(const E of r)E.f&Nn||c.schedule(E,Ln)}if(ks=null,Xa=null,this.merge_requests.size>0){const E=Array.from(this.merge_requests,hm).filter(y=>y!==this&&y.linked&&!y.is_fork).sort((y,M)=>y.id-M.id);if(this.merge_requests.clear(),E.length>0){this.#l(i),this.#l(t);for(var u=this,d=E.length;d--;){var p=E[d];p!==u&&(p.#S(u),u=p)}return u}}if(this.#p()){this.#l(i),this.#l(t);for(const E of this.#a)Gl(E,s);return r.length>0?Et:null}const m=this.#b();if(m)return this.#l(i),this.#l(t),m.#S(this),m;this.#E(!0),this.#y(this.#n);var g=da,_=$r;try{da=!0;var f=Vu(i);Vu(t,f)}finally{da=g,$r=_}this.#r?.resolve();var h=Et;if(this.#e.size===0&&(this.#t.length===0||h!==null)&&this.#f(),h!==null&&Dt!==null)for(const[E,y]of Dt.reverted_values)h.previous.get(E)?.wv!==y.wv&&Dt.reverted_values.delete(E);return h}#v(e){}#g(e,t,i,r){e.wv=r-1;for(var s=e.first;s!==null;){var a=s.f,o=(a&(pn|In))!==0,l=o&&s.wv<r,c=l||(a&($t|ro))!==0||this.#h(s);if(!c&&s.fn!==null){o?a&In&&(s.wv=r-1):a&br?t.push(s):ru(s)&&qs(s);var u=s.first;if(u!==null){s=u;continue}}for(;s!==null;){var d=s.next;if(d!==null){s=d;break}s=s.parent}}}#b(){for(var e=this.prev;e!==null;e=e.prev)if(!e.is_fork&&this.#T(e))return e;return null}#T(e){for(const t of this.current.keys())if(e.current.has(t))return!0;return!1}#S(e){for(const i of e.merge_requests)this.merge_requests.add(i);e.merge_requests.clear();for(const[i,r]of e.current){if(!this.previous.has(i)){const s=e.previous.get(i);s&&this.previous.set(i,s)}this.current.set(i,r)}for(const[i,r]of e.async_deriveds){const s=this.async_deriveds.get(i);s&&s!==r&&r.promise.then(s.resolve,s.reject),this.async_deriveds.set(i,r)}for(const[i,r]of e.records??[])i.f&Zn||(this.records?.get(i),(this.records??=new Map).set(i,r),e.records?.delete(i));if(e.async_deriveds.clear(),e.#e.size>0){for(const[i,r]of e.#e)this.#e.set(i,(this.#e.get(i)??0)+r);e.#e.clear()}if(e.#i.length>0){for(const i of e.#i)this.#i.push(i);e.#i.length=0}if(e.#s.size>0){for(const[i,r]of e.#s)this.#_(i,r);e.#s.clear()}const t=()=>e.discard();this.oncommit(t),this.ondiscard(t),e.merged=this,e.#f()}#_(e,t){(t===Ht||this.#s.get(e)!==Ht)&&this.#s.set(e,t)}#l(e){for(var t=0;t<e.length;t+=1){var i=e[t],r=i.f&(Ht|Ln);r!==0&&(this.#_(i,i.dv===null?Ln:r),dn(i,Nn))}}capture(e,t,i,r=!1,s=null){var a=this.previous.get(e),o=Sm(this,e);a===void 0&&(a=o?.previous.get(e),a===void 0&&(e.v!==tn||!(e.f&(st|Wi)))&&(a={v:e.v,wv:e.wv,e:(e.f&Tn)!==0,assigned:(e.f&zn)!==0}),a!==void 0&&this.previous.set(e,a)),Di?jh(e):a!==void 0&&(Dt?.reverted_values.set(e,a),Dt?.derived_cache.clear());var l={v:t,wv:i?e.wv:nu(),e:r,assigned:(e.f&st)!==0,async:(e.f&Wi)!==0};this.current.set(e,l),da&&($r??=new Set).add(e),St?.set(e,l),i&&tu(),mr?.delete(e),!this.is_fork&&o!==null&&o.previous.set(e,l),!this.is_fork&&!i&&o===null&&ym(e,l),i||(ir=null,Xo=0,this.mark(e,Ht,s),ir=null)}deactivate(){Et=ua=St=mr=Yt=null}flush(){var e=oo(this.previous);try{if(this.#d(),Wo.size>0)for(const t of Wo)Wo.delete(t),t.linked&&!t.#u&&t.#d()}finally{zu=0,Hl=null,ks=null,Xa=null,Dt=e.parent,this.deactivate()}}discard(){this.#y(this.#o);for(const e of this.async_deriveds.values())e.reject(Bu);this.#f(),this.#r?.resolve()}#A(){}commit_writes(){}increment(e){}decrement(e){}oncommit(e){(this.#n??=new Map).set(e,Xi?.size?Xi:null)}ondiscard(e){(this.#o??=new Map).set(e,Xi?.size?Xi:null)}#y(e){e===null||e.size===0||(ia(()=>{for(const[i,r]of e){if(r===null){i(this);continue}var t=oo();for(const[s,a]of r)t.reverted_values.has(s)&&t.reverted_values.set(s,a);try{i(this)}finally{Dt=t.parent}}}),e.clear())}settled(){return(this.#r??=kp()).promise}static ensure(){if(Et===null){const e=Et=new hi;ua===null&&!Fs&&Kc(()=>{e.started||e.flush()})}return Et}activate(){Et=this,Yt=this,jo!==this.id&&(jo=null);{St=mr=null;return}}get_record(e){for(var t=this.records?.get(e),i=this.folded.length;t===void 0&&i--;)t=this.folded[i].records?.get(e);return t}mark(e,t,i=null){var r=e.reactions;if(r!==null){var s=ta(),a=r.length;if(Xo+=a,Xo>1e5&&ir===null&&(ir=new Set),ir!==null){if(ir.has(e))return;ir.add(e)}for(var o=0;o<a;o++){var l=r[o],c=l.f;if(!(!s&&l===xt)){var u=(c&Ht)===0;if(c&st){u&&dn(l,t);var d=l;mr?.delete(d),this.mark(d,Ln,i)}else if(u){var p=l;c&Zn&&yi!==null&&(dn(p,t),yi.add(p)),i!==null?(dn(p,t),i.push(p)):this.schedule(p,t)}}}}}schedule(e,t){if(Hl=e,ua===this||!this.started&&!this.is_fork&&e===lt){this.#x(e,t);return}if(!this.started&&!this.is_fork&&this.prev===null&&this.next===null&&Yt===null){this.#x(e,t);return}e.f&rs||(t=Ln),this.#_(e,t)}#x(e,t){e.f&Ht||dn(e,t),this.#t.push(e)}#E(e=!1){var t=this.records;if(t!==null){this.records=null;for(const[r,s]of t)if(!(r.f&(st|Vt))){var i=(r.f&Wi)!==0&&Yu(s)&&!Yu(r);if(e&&!i&&(wf(r,s),r.f&Wi))for(let a=qi;a!==null;a=a.next)a!==this&&!a.records?.has(r)&&a.async_deriveds.get(r)?.reject(Bu);sv(r)}}}#R(){}#f(){if(this.linked){var e=this.prev,t=this.next;e===null?qi=t:e.next=t,t===null?Tr=e:t.prev=e,this.linked=!1,this.#E()}}}let gm=null;function _m(n){return xm(n)}function xm(n){var e=Fs,t=Yt!==Et?Yt:null;Fs=!0;try{for(var i;;){if(cm(),Et===null)return i;Et.flush()}}finally{Fs=e,Yt=t}}function Mm(){try{nm()}catch(n){Uo(n,Hl)}}var da=!1,$r=null;let yi=null,Xi=null;function bm(n){if((n.f&(br|Zi))!==br)return!1;for(var e=n.b;e!==null;e=e.parent)if(e.is_pending)return e.defer_effect(n),!0;return!1}function Vu(n,e=null){var t=n.length;if(t===0)return e;for(var i=0;i<t;){var r=n[i++];if(!(r.f&(Vt|$t))&&!Et?.is_skipped(r)&&!bm(r)&&ru(r)){yi=new Set;var s=Xs;if(qs(r),r.edges===null&&r.first===null&&r.nodes===null&&r.teardown===null&&r.ac===null&&eu(r),yi?.size>0){var a=Dt;e!==null&&oo(e);var o=Xi;Xi=new Map(e);try{for(const c of yi){if(c.f&(Vt|$t)||Et?.is_skipped(c))continue;const u=[c];let d=c.parent;for(;d!==null;)yi.has(d)&&(yi.delete(d),u.push(d)),d=d.parent;for(let p=u.length-1;p>=0;p--){const m=u[p];m.f&(Vt|$t)||Et?.is_skipped(m)||qs(m)}}}finally{Xi=o,yi?.clear(),Dt=a}}if(Xs!==s&&Et!==null&&$r!==null)for(const c of $r){var l=Et.current.get(c);l!==void 0&&l.wv>s&&(e??=new Map).set(c,l)}}$r?.clear()}return yi=null,e}function Sm(n,e){for(var t=n.next;t!==null&&(t.is_fork||!t.current.has(e));)t=t.next;return t}function ym(n,e){tu(),n.v=e.v,n.wv=e.wv,n.f=e.e?n.f|Tn:n.f&~Tn,n.f&st&&(n.f|=zn,ea(n))}function Gl(n,e){if(!(e!==0&&n.f&pn&&n.wv<e)){dn(n,Nn);for(var t=n.first;t!==null;)Gl(t,e),t=t.next}}function Gs(n,e){var t={f:0,v:n,reactions:null,equals:Oh,rv:0,wv:0};return t}function _t(n,e){const t=Gs(n);return _f(t),t}function Em(n,e=!1,t=!0){const i=Gs(n);return e||(i.equals=Bh),Qs&&t&&Pt!==null&&Pt.l!==null&&(Pt.l.s??=[]).push(i),i}function ja(n){lt!==null&&(!$n||lt.f&ro)&&ta()&&lt.f&(st|Zn|Wi|ro)&&(ci===null||!ci.has(n))&&sm()}function nt(n,e,t=!1){return ja(n),Vi(n,e,t)}function Vi(n,e,t=!1){let i=t?En(e):e;return Wl(n,i,Xa)}function Wl(n,e,t=null){var i=n.equals(e)&&(n.f&Tn)===0,r=St?.get(n);if(!i||r!==void 0&&(r.e||!n.equals.call(r,e))){var s=hi.ensure();(n.f&(st|Ht|zn))===(st|Ht)&&Po(n),s.capture(n,e,i,!1,t),ta()&&xt!==null&&xt.f&Nn&&!(xt.f&(pn|In))&&(Dn===null?Zm([n]):Dn.push(n))}else Di&&jh(n);return e}function Gu(n){Vi(n,n.v+1)}function qo(n){return(St?.get(n)??n).v}function Wu(n){var e=Di&&n.wv<=Io?Dt?.reverted_values.get(n):void 0;return(e??St?.get(n)??n).v}function En(n){if(typeof n!="object"||n===null||ji in n||Ih in n)return n;const e=qc(n);if(e!==Up&&e!==Ip)return n;var t=new Map,i=To(n),r=_t(0),s=xr,a=l=>{if(xr===s)return l();var c=lt,u=xr;fi(null),$u(s);var d=l();return fi(c),$u(u),d};i&&t.set("length",_t(n.length));var o=(l,c)=>a(()=>{var u=c?.writable?c.value:tn,d=_t(u);try{d.v=En(u)}catch{}return d});return new Proxy(n,{defineProperty(l,c,u){(!("value"in u)||u.configurable===!1||u.enumerable===!1||u.writable===!1)&&im(),ja(r);var d=t.get(c);return d===void 0?a(()=>{var p=_t(u.value);return t.set(c,p),p}):Vi(d,u.value,!0),!0},deleteProperty(l,c){ja(r);var u=t.get(c);return u===void 0&&c in l&&(u=o(c,dr(l,c)),t.set(c,u)),u!==void 0&&(Vi(u,tn),Gu(r)),!0},get(l,c,u){if(c===ji)return n;var d=t.get(c),p=c in l;if(d===void 0&&(!p||dr(l,c)?.writable)&&(d=a(()=>{var g=En(p?l[c]:tn),_=_t(g);return _}),t.set(c,d)),d!==void 0){var m=w(d);return m===tn?void 0:m}return Reflect.get(l,c,u)},getOwnPropertyDescriptor(l,c){this.has?.(l,c);var u=Reflect.getOwnPropertyDescriptor(l,c),d=t.get(c);if(d!==void 0){var p=w(d);if(p===tn)return;if(u&&"value"in u)u.value=p;else return{enumerable:!0,configurable:!0,value:p,writable:!0}}return u},has(l,c){if(c===ji)return!0;var u=t.get(c),d=u===void 0&&Reflect.has(l,c);if(u!==void 0||(xt!==null||lt!==null)&&(!d||dr(l,c)?.writable)){u===void 0&&(u=a(()=>{var m=d?En(l[c]):tn,g=_t(m);return g}),t.set(c,u));var p=w(u);return p!==tn}return d},set(l,c,u,d){ja(r);var p=t.get(c),m=c in l;if(i&&c==="length")for(var g=u;g<qo(p);g+=1){var _=t.get(g+"");_===void 0&&g in l&&(_=o(g+"",dr(l,g)),t.set(g+"",_)),_!==void 0&&Vi(_,tn)}var f=dr(l,c);if(p===void 0)(!m||f?.writable)&&(p=o(c,f),Vi(p,En(u)),t.set(c,p));else{m=qo(p)!==tn;var h=a(()=>En(u));Vi(p,h)}if(f?.set&&f.set.call(d,u),!m){if(i&&typeof c=="string"){var E=t.get("length"),y=Number(c);Number.isInteger(y)&&y>=qo(E)&&Vi(E,y+1)}Gu(r)}return!0},ownKeys(l){w(r);var c=Reflect.ownKeys(l).filter(p=>{var m=t.get(p);return m===void 0||Wu(m)!==tn});for(var[u,d]of t)Wu(d)!==tn&&!(u in l)&&c.push(u);return c},setPrototypeOf(){rm()}})}function Xu(n){try{if(n!==null&&typeof n=="object"&&ji in n)return n[ji]}catch{}return n}function qh(n,e){return Object.is(Xu(n),Xu(e))}var co,$h=zh,Yh=zh;function wm(){if(co===void 0){co=window;var n=Element.prototype,e=Node.prototype,t=Text.prototype;$h=dr(e,"firstChild").get,Yh=dr(e,"nextSibling").get,Ou(n)&&(n[kl]=void 0,n[Nh]=null,n[Ol]=void 0,n.__e=void 0),Ou(t)&&(t[Bl]=void 0)}}function ss(){return document.createTextNode("")}function Ws(n){return $h.call(n)}function na(n){return Yh.call(n)}function ae(n,e){return Ws(n)}function Lt(n,e=!1){{var t=Ws(n);return Cm(t)&&nf(t)===""?na(t):t}}function ge(n,e=!1){return Ws(n)}function D(n,e=1,t=!1){let i=n;for(;e--;)i=na(i);return i}function Tm(n){n.textContent=""}function Kh(){if(Xi===null)return!1;var n=xt.f;return(n&Zi)!==0}function Am(n,e,t){return t?document.createElement(n,{is:t}):document.createElement(n)}function uo(){return document.createDocumentFragment()}function Rm(n=""){return document.createComment(n)}function Zh(n,e,t=""){if(e.startsWith("xlink:")){n.setAttributeNS("http://www.w3.org/1999/xlink",e,t);return}return n.setAttribute(e,t)}function Cm(n){return n instanceof Comment}function Jh(n){return n.nodeName}function Qh(n){return n.lastChild}function ef(n){return n.parentNode}function Ji(n,e){return n.appendChild(e)}function Do(n,e){n.before(e)}function tf(n){n.remove()}function Pm(n,e){return n.removeChild(e)}function Dm(n,e){n.nodeValue=e}function nf(n){return n.nodeValue}function Lm(n,e){n.value=e??""}function Um(n,e){n.checked=e}function Im(n,e){return n.getAttribute(e)}function Lo(n,e){n.removeAttribute(e)}function Nm(n,e){return n.hasAttribute(e)}function Fm(n,e){n.innerHTML=e}function km(n,e){return document.importNode(n,e)}function rf(n,e,t,i){n.addEventListener(e,t,i)}function Om(n,e,t,i){n.removeEventListener(e,t,i)}function Bm(n,e,t,i){n.style.setProperty(e,t,i)}function zm(n,e){n.style.removeProperty(e)}function Hm(n,e){n.style.cssText=e}function Vm(n,e,t){n.classList.toggle(e,t)}function Gm(n){var e=xt;if(e===null)return n;if(!(e.f&Zi)&&!(e.f&br))throw n;Uo(n,e)}function Uo(n,e){if(n===kh)throw n;if(!(e!==null&&e.f&Vt)){for(;e!==null;){if(e.f&Uh&&!(e.f&(Vt|Hs))){if(!(e.f&Zi))throw n;try{e.b.error(n);return}catch(t){n=t}}e=e.parent}throw n}}function sf(n){xt===null&&(lt===null&&tm(),em()),Di&&Qp()}function Wm(n,e){var t=e.last;t===null?e.last=e.first=n:(t.next=n,n.prev=t,e.last=n)}function Pi(n,e){var t=xt;t!==null&&t.f&$t&&(n|=$t);var i={ctx:Pt,deps:null,dv:null,edges:null,nodes:null,f:n|Ht|Wt,first:null,fn:e,last:null,next:null,parent:t,b:t&&t.b,prev:null,teardown:null,wv:0,ac:null,r:Gh},r=i;if(n&br)ks!==null?ks.push(i):hi.ensure().schedule(i,Ht);else if(e!==null){try{qs(i)}catch(a){throw Jn(i),a}r.edges===null&&r.teardown===null&&r.nodes===null&&r.first===r.last&&!(r.f&Js)&&(r=r.first,n&Zn&&n&is&&r!==null&&(r.f|=is))}if(r!==null&&(r.parent=t,t!==null&&Wm(r,t),lt!==null&&lt.f&st&&!(n&In))){var s=lt;(s.effects??=[]).push(r)}return i}function Xm(){return lt!==null&&!$n}function af(n){const e=Pi(Ro,null);return dn(e,Nn),e.teardown=n,e}function as(n){sf();var e=xt.f,t=!lt&&(e&pn)!==0&&Pt!==null&&!Pt.i;if(t){var i=Pt;(i.e??=[]).push(n)}else return of(n)}function of(n){return Pi(br,n)}function jm(n){return sf(),Pi(Ro,n)}function qm(n){hi.ensure();const e=Pi(In|Js,n);return(t={})=>new Promise(i=>{t.outro?os(e,()=>{Jn(e),i(void 0)}):(Jn(e),i(void 0))})}function lf(n){return Pi(br,n)}function cf(n,e=0){return Pi(Ro|e,n)}function Re(n,e=[],t=[],i=[]){dm(i,e,t,r=>{Pi(Ro,()=>{n(...r.map(w))})})}function Jc(n,e=0){var t=Pi(Zn|e,n);return t}function $i(n){return Pi(pn|Js,n)}function uf(n){var e=n.teardown;if(e!==null){n.teardown=null;const t=Di,i=Io,r=Dt,s=lt;qu(!0),fi(null);try{e.call(null)}catch(a){Uo(a,n.parent)}finally{qu(t,i),zl(r),fi(s)}}}function Qc(n,e=!1){var t=n.first;for(n.first=n.last=null;t!==null;){var i=t.next;t.f&In?df(t):Jn(t,e),t=i}}function $m(n){for(var e=n.first;e!==null;){var t=e.next;e.f&In?(eu(e),df(e)):e.f&pn||Jn(e),e=t}}function df(n){n.parent=n.prev=n.next=null,vm(n)}function Jn(n,e=!0){var t=!1;try{(e||n.f&Bp)&&n.nodes!==null&&n.nodes.end!==null&&(Ym(n.nodes.start,n.nodes.end),t=!0),n.f|=Hs,Qc(n,e&&!t),su(n);var i=n.nodes&&n.nodes.t;if(i!==null)for(const s of i)s.stop();uf(n)}finally{}n.f^=Hs,n.f|=Vt;var r=n.parent;r!==null&&r.first!==null&&eu(n),n.next=n.prev=n.teardown=n.ctx=n.deps=n.dv=n.edges=n.fn=n.nodes=n.ac=n.b=n.r=null}function Ym(n,e){for(;n!==null;){var t=n===e?null:na(n);tf(n),n=t}}function eu(n){var e=n.parent,t=n.prev,i=n.next;t!==null&&(t.next=i),i!==null&&(i.prev=t),e!==null&&(e.first===n&&(e.first=i),e.last===n&&(e.last=t))}function os(n,e,t=!0){var i=[];n.f|=$c,hf(n,i,!0);var r=()=>{t&&Jn(n),e&&e()},s=i.length;if(s>0){var a=Dt,o=()=>{if(!--s){var c=Dt;try{a&&(a.derived_cache.clear(),zl(a)),r()}finally{a&&zl(c)}}};for(var l of i)l.out(o)}else r()}function hf(n,e,t){if(!(n.f&$t)){n.f^=$t;var i=n.nodes&&n.nodes.t;if(i!==null)for(const o of i)(o.is_global||t)&&e.push(o);for(var r=n.first;r!==null;){var s=r.next;if(!(r.f&In)){var a=(r.f&is)!==0||(r.f&pn)!==0&&(n.f&Zn)!==0;hf(r,e,a?t:!1)}r=s}}}function ho(n){n.f&=~$c,ff(n,!0)}function ff(n,e){if(!(n.f&$c)&&n.f&$t){n.f^=$t;var t=Hh;(!(n.f&Nn)||t)&&hi.ensure().schedule(n,Ln);for(var i=n.first;i!==null;){var r=i.next,s=(i.f&is)!==0||(i.f&pn)!==0;ff(i,s?e:!1),i=r}var a=n.nodes&&n.nodes.t;if(a!==null)for(const o of a)(o.is_global||e)&&o.in()}}function pf(n,e){if(n.nodes)try{for(var t=n.nodes.start,i=n.nodes.end;t!==null;){var r=t===i?null:na(t);Ji(e,t),t=r}}finally{}}let ju=!1;function Km(){ju||(ju=!0,rf(document,"reset",n=>{Promise.resolve().then(()=>{if(!n.defaultPrevented)for(const e of n.target.elements)e[Wa]?.()})},{capture:!0}))}function mf(n){var e=lt,t=xt;fi(null),Qi(null);try{return n()}finally{fi(e),Qi(t)}}function vf(n,e,t,i=t){n.addEventListener(e,()=>mf(t));const r=n[Wa];r?n[Wa]=()=>{r(),i(!0)}:n[Wa]=()=>i(!0),Km()}let Di=!1,Io=0;function qu(n,e=Xs){Di=n,Io=e}let gf={v:void 0,wv:0,e:!1,assigned:!1},lt=null,$n=!1;function fi(n){lt=n}let xt=null;function Qi(n){xt=n}let ci=null;function _f(n){lt!==null&&(lt.f&rs||lt.f&st)&&(ci??=new Set).add(n)}let Ut=null,wn=0,Yr=null,Dn=null;function Zm(n){Dn=n}let Xs=1,vr=0,xr=vr;function $u(n){xr=n}let ui=0,On=null,js=0;function tu(){ui!==0&&(On?.clear(),js++)}function Jm(){ui=0,On=null}function Qm(n){if(On!==null){var e=On.get(n);if(e&&e.entry.wv===e.wv)return e.entry}}function ev(n,e,t){On!==null&&t===js&&On.set(n,{entry:e,wv:e.wv})}function nu(n=!1){return n||tu(),++Xs}function xf(n){return St===null?(Vs(n),n.wv):n.f&st?ao(n).wv:(St.get(n)??n).wv}function fo(n,e){if(n!==null){ui!==0&&St!==null&&(ui+=e.length,ui>1e5&&(On??=new Map));for(var t=0;t<e.length;t++)if(xf(n[t])!==e[t])return!1}return!0}function iu(n,e,t=null){if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];if(!(r.f&st)){if(xf(r)>e)return!0;continue}var s=r;if(St===null?Vs(r):s=ao(r),s.wv>e){var a=s===r?(r.f&zn)!==0:!("dv"in s);if(a)return!0;if(t===null)t=new Set;else if(t.has(s))continue;if(iu(s.deps,e,t))return!0;t.add(s)}}return!1}function Mf(n){return(n.f&(Zn|Wi))!==0&&Yt?.get_record(n)||n}function ru(n){var e=n.f;if(!(e&(Ht|Ln)))return!1;if(e&zn){if(iu(n.deps,n.wv))return!0}else{if(e&Ht)return!0;var t=Mf(n),i=t.deps,r=t.dv;if(r===null)return!0;if(St===null){var s=ui!==0,a=js;if(s&&(ui+=r.length,ui>1e5&&(On??=new Map,!(e&Wt)&&On.get(n)===null)))return!1;for(var o=0,l=r.length;o<l;o++){var c=i[o];if(Vs(c),c.wv!==r[o])return!0}s&&(e&(Wt|st))===st&&a===js&&On?.set(n,null)}else if(!fo(i,r))return!0}return e&Wt&&dn(n,Nn),!1}function bf(n,e,t){var i=n.reactions;if(i!==null&&!(ci!==null&&ci.has(n)))for(var r=t===void 0?Ht:Ln,s=0;s<i.length;s++){var a=i[s];if(a.f&st){var o=a;if(t??=new Set,t.has(o))continue;t.add(o),bf(o,e,t)}else e===a&&hi.ensure().schedule(e,r)}}let Wr=null;function Yu({deps:n,dv:e}){return e===null||e.some((t,i)=>n[i].wv!==t)}function tv(n){return!(n&Wi)&&(n&(Zn|Zi))!==(Zn|Zi)?!1:Yt!==null&&Yt===Et}function Sf(n){var e=Ut,t=wn,i=Yr,r=Dn,s=lt,a=ci,o=Pt,l=$n,c=xr,u=n.f;Ut=null,wn=0,Yr=null,Dn=null,lt=u&(pn|In)?null:n,ci=null,so(n.ctx),$n=!1,xr=++vr;var d=Wr;Wr=null;try{n.f|=rs;var p=n.fn,m=p();if(n.f|=Zi,Ku(n,u,m,!1),ta()&&Dn!==null&&!$n&&(Ut!==null||wn>0)&&!(n.f&(st|Ln|Ht)))for(var g=0;g<Dn.length;g++)bf(Dn[g],n);if(s!==null&&s!==n){if(vr++,s.deps!==null)for(let f=0;f<t;f+=1)s.deps[f].rv=vr;if(e!==null)for(const f of e)f.rv=vr;Dn!==null&&(r===null?r=Dn:r.push(...Dn))}return m}catch(f){var _=f;try{_=Gm(f)}finally{Ku(n,u,_,_===f)}return _}finally{Wr?.signal,n.f^=rs,Ut=e,wn=t,Yr=i,Dn=r,lt=s,ci=a,so(o),$n=l,xr=c,Wr=d}}function Ku(n,e,t,i){var r=n.deps,s=wn+(Ut===null?0:Ut.length),a=n.dv;if(!(n.f&Vt)){if(e&st&&Di){for(var o=0,l=0;l<s;l++){var c=l<wn?r[l]:Ut[l-wn];o=Math.max(o,Pf(c))}gf={v:t,wv:o,e:i,assigned:(e&zn)!==0};return}if(e&st&&St===null&&qi!==null&&qi.next!==null&&Ef(n,e),Ut===null&&St===null&&a!==null&&s===r?.length&&n.edges===r&&!(e&(Zn|Wi))){for(var u=0;u<s;u++)a[u]=r[u].wv;a.length!==s&&(a.length=s),e&st&&yf(n,t,i);return}nv(n,e,s,t,i)}}function yf(n,e,t){var i=n.f&~zn;(t||i&Tn||!n.equals(e))&&(n.v=e,n.wv=nu(!0),i=t?i|Tn:i&~Tn),n.f=i,ea(n)}function nv(n,e,t,i,r){var s=tv(e);if(St!==null&&e&st){var a=St.get(n);a!==void 0&&a.wv!==n.wv&&(s=!0)}var o=n.deps,l=o;(Ut!==null||wn!==o?.length)&&(l=wn===0?Ut:o.slice(0,wn).concat(Ut??[]));for(var c=!s&&St===null&&n.dv!==null?n.dv:[],u=0;u<t;u++){var d=l[u];c[u]=iv(d),St!==null&&e&st&&(c[u]!==d.wv||(d.f&(st|Nn))===st)&&(s=!0)}c.length!==t&&(c.length=t),!s&&St!==null&&e&st&&Ef(n,e);var p=s||Tf(n),m=Xm()&&(n.f&Wt)!==0,g=n.edges;if(s&&g!==null){if(Ut!==null){n.edges=g=g.slice();for(d of Ut)vs.call(g,d)||(g.push(d),m&&(d.reactions??=[]).push(n))}}else if(!p&&g===o){if(g!==null)for(u=wn;u<g.length;u++)po(n,g[u]);if(m&&Ut!==null)for(d of Ut)(d.reactions??=[]).push(n);n.edges=l}else{var _=new Set(l);if(p)for(var f=qi;f!==null;f=f.next)for(d of f.records?.get(n)?.deps??[])_.add(d);var h=p?Array.from(_):l;for(d of g??[])_.delete(d)||po(n,d);if(m)for(d of _)(d.reactions??=[]).push(n);n.edges=h}if(s){var E=Yt;(E.records??=new Map).set(n,e&st?{deps:l,dv:c,v:i,e:r,wv:rv(n,E,i,r),ac:Wr}:{deps:l,dv:c,ac:Wr})}else n.deps=l,n.dv=c,e&st&&(yf(n,i,r),Yt?.records?.delete(n))}function Ef(n,e){var t=n.dv;if(!(t===null||t.length===0||e&zn))for(var i,r=qi;r!==null;r=r.next)r!==Yt&&!r.records?.has(n)&&(i??={deps:n.deps,dv:t.slice(),v:n.v,wv:n.wv,e:(e&Tn)!==0},(r.records??=new Map).set(n,i))}function iv(n){if(St===null)return n.wv;if(n.f&st){var e=mr,t=e.get(n);return t!==void 0?t.wv:Yr?.get(n)??-1}return(St.get(n)??n).wv}function rv(n,e,t,i){if(!i){var r=e.get_record(n);if(r!==void 0&&!r.e&&n.equals.call(r,t))return r.wv;if(!(n.f&Tn)&&n.equals(t))return n.wv}return nu(!0)}function wf(n,e){if(n.deps=e.deps,n.dv=n.f&st?e.dv.slice():e.dv,n.f&st){var t=n;t.v=e.v,t.wv=e.wv,t.f=(e.e?t.f|Tn:t.f&~Tn)&~zn,ea(t)}n.ac=e.ac??null,e.ac=null}function Tf(n){for(var e=qi;e!==null;e=e.next)if(e.records?.has(n))return!0;return!1}function sv(n){var e=n.edges,t=n.deps;if(!(e===t||Tf(n))){for(var i of e)(t===null||!vs.call(t,i))&&po(n,i);n.edges=t}}function Af(n,e){var t=n.reactions??=[];vs.call(t,e)||t.push(e)}function po(n,e){let t=e.reactions;if(t!==null){var i=Lp.call(t,n);if(i!==-1){var r=t.length-1;r===0?t=e.reactions=null:(t[i]=t[r],t.pop())}}if(t===null&&e.f&st&&(Ut===null||!vs.call(Ut,e))){var s=e;s.f&Wt&&(s.f^=Wt,mr?.delete(s)),s.v!==tn&&ea(s),pm(s),su(s)}}function su(n){var e=n.edges;if(e!==null)for(var t=0;t<e.length;t++)po(n,e[t])}function qs(n){var e=n.f;if(!(e&Vt)){dn(n,Nn);var t=xt;xt=n;try{if(e&(Zn|Op)?$m(n):Qc(n),uf(n),n.f&Vt)return;var i=Sf(n);n.teardown=typeof i=="function"?i:null,e&(pn|In)||(n.wv=Xs);var r;Ph&&om&&n.f&Ht&&n.edges}finally{xt=t}}}async function av(){await Promise.resolve(),_m()}function w(n){var e=n.f,t=(e&st)!==0,i=!1,r=null;if(lt!==null&&!$n){var s=xt!==null&&(xt.f&Vt)!==0;if(!s&&(ci===null||!ci.has(n))){i=t&&(n.f&Wt)===0&&(lt.f&Wt)!==0;var a=lt.deps;if(lt.f&rs)n.rv<vr&&(n.rv=vr,Ut===null&&a!==null&&a[wn]===n?wn++:Ut===null?Ut=[n]:Ut.push(n));else{r=lt;var o=lt.edges;(o===null||!vs.call(o,n))&&(lt.edges=o===null?[n]:[...o,n]),Af(n,lt)}}}if(Di){var l=Cf(n);if(l!==void 0){if(l.e)throw l.v;return l.v}}var c;if(t){var u=n,d=(u.f&Zi)===0;if(i&&(u.f|=Wt),!(e&Wt)&&!d&&ui===0){ui=1;try{St===null?Vs(u):c=ao(u)}finally{Jm()}}else St===null?Vs(u):c=ao(u);if(c!==void 0&&!(u.f&Wt)&&lt!==null&&!$n&&lt.f&rs){var p=(Yr??=new Map).get(u);Yr.set(u,p===void 0||p===c.wv?c.wv:-1)}i&&!d&&(Xh(u),Rf(u))}else St!==null&&(c=St.get(n));if(r!==null&&ov(r,n,c===void 0?n.wv:c.wv),c!==void 0&&c!==n){if(c.e)throw c.v;return c.v}if(n.f&Tn)throw n.v;return n.v}function ov(n,e,t){var i=Mf(n),r=i.deps;i.dv!==null&&(r===null||!vs.call(r,e))&&(i.deps=r===null?[e]:[...r,e],i.dv.push(t))}function Rf(n){if(n.f|=Wt,n.edges!==null)for(const e of n.edges)Af(e,n),e.f&st&&!(e.f&Wt)&&(Xh(e),Rf(e))}function Cf(n){var e=n.wv>Io?void 0:Dt?.reverted_values.get(n);if(!(n.f&st))return e;var t=n,i=(Dt??oo()).derived_cache,r=i.get(t);if(r!==void 0)return r;var s=e??St?.get(t),a=s===void 0?(t.f&zn)!==0:s.assigned,o=s===void 0&&!a?t.dv:null,l=t.deps??[],c=a||o!==null,u=o?.length??l.length;s??={v:t.v,wv:t.wv,e:(t.f&Tn)!==0,assigned:(t.f&zn)!==0};for(var d=0;c&&d<u;d++){var p=Pf(l[d]);c=o===null?p<=s.wv:p===o[d]}return c?r=s:(Po(t),r=gf,s.wv<r.wv&&!s.e&&!r.e&&t.equals.call(s,r.v)&&(r.wv=s.wv)),i.set(t,r),r}function Pf(n){return(Cf(n)??St?.get(n)??n).wv}function ia(n){var e=$n;try{return $n=!0,n()}finally{$n=e}}function lv(n){if(!(typeof n!="object"||!n||n instanceof EventTarget)){if(ji in n)Xl(n);else if(!Array.isArray(n))for(let e in n){const t=n[e];typeof t=="object"&&t&&ji in t&&Xl(t)}}}function Xl(n,e=new Set){if(typeof n=="object"&&n!==null&&!(n instanceof EventTarget)&&!e.has(n)){e.add(n),n instanceof Date&&n.getTime();for(let i in n)try{Xl(n[i],e)}catch{}const t=qc(n);if(t!==Object.prototype&&t!==Array.prototype&&t!==Map.prototype&&t!==Set.prototype&&t!==Date.prototype){const i=Lh(t);for(let r in i){const s=i[r].get;if(s)try{s.call(n)}catch{}}}}}const cv=["touchstart","touchmove"];function uv(n){return cv.includes(n)}const Ls=Symbol("events"),qa=Symbol("propagation stopped at"),Df=new Set,jl=new Set;function dv(n,e,t,i={}){function r(...s){var a=s[0];if(i.capture||ql.call(e,a),i.capture||a[qa]!==e)return mf(()=>t?.call(this,a))}return rf(e,n,r,i),r}function $a(n,e,t,i,r){var s={capture:i,passive:r},a=dv(n,e,t,s);(e===document.body||e===window||e===document||e instanceof HTMLMediaElement)&&af(()=>{Om(e,n,a,s)})}function se(n,e,t){(e[Ls]??={})[n]=t}function vn(n){for(var e=0;e<n.length;e++)Df.add(n[e]);for(var t of jl)t(n)}const ha=new Map;function hv(n){var e=new Set,t=i=>{for(var r=0;r<i.length;r++){var s=i[r];if(!e.has(s)){e.add(s);var a=uv(s);for(const c of[n,document]){var o=ha.get(c);o===void 0&&(o=new Map,ha.set(c,o));var l=o.get(s);l===void 0?(c.addEventListener(s,ql,{passive:a}),o.set(s,1)):o.set(s,l+1)}}}};return t(Ao(Df)),jl.add(t),()=>{for(var i of e)for(const a of[n,document]){var r=ha.get(a),s=r.get(i);--s==0?(a.removeEventListener(i,ql),r.delete(i),r.size===0&&ha.delete(a)):r.set(i,s)}jl.delete(t)}}let $o=null,Yo=!1;function ql(n){var e=this,t=n.cancelBubble;if(!(t&&n[qa]===e)){t||delete n[qa];var i=e.ownerDocument,r=n.type,s=n.composedPath?.()||[],a=s[0]||n.target;$o=n,Yo||(Yo=!0,setTimeout(()=>{Yo=!1,$o=null}));var o=0,l=$o===n&&n[Ls];if(l){var c=s.indexOf(l);if(c!==-1&&(e===document||e===window)){n[Ls]=e;return}var u=s.indexOf(e);if(u===-1)return;c<=u&&(o=c)}if(a=s[o]||n.target,a!==e){Dh(n,"currentTarget",{configurable:!0,get(){return a||i}});var d=lt,p=xt;fi(null),Qi(null);try{for(var m,g=[];a!==null&&a!==e;){try{var _=a[Ls]?.[r];_!=null&&(!a.disabled||n.target===a)&&_.call(a,n)}catch(f){m?g.push(f):m=f}if(n.cancelBubble){t||(n[qa]=e);break}o++,a=o<s.length?s[o]:null}if(m){for(let f of g)queueMicrotask(()=>{throw f});throw m}}finally{a=null,n[Ls]=e,delete n.currentTarget,fi(d),Qi(p)}}}}const fv=globalThis?.window?.trustedTypes&&globalThis.window.trustedTypes.createPolicy("svelte-trusted-html",{createHTML:n=>n});function pv(n){return fv?.createHTML(n)??n}function mv(n){var e=Am("template");return Fm(e,pv(n.replaceAll("<!>","<!---->"))),e.content}function $l(n,e){var t=xt;t.nodes===null&&(t.nodes={start:n,end:e,a:null,t:null})}function xe(n,e){var t=(e&Xp)!==0,i,r=!n.startsWith("<!>");return()=>{i===void 0&&(i=mv(r?n:"<!>"+n),t||(i=Ws(i)));var s=km(i,!0);if(t){var a=Ws(s),o=Qh(s);$l(a,o)}else $l(s,s);return s}}function vv(){var n=uo(),e=Rm(""),t=ss();return Ji(n,e),Ji(n,t),$l(e,t),n}function me(n,e){n!==null&&Do(n,e)}var gv=is|Js;class _v{parent;is_pending=!1;transform_error;#n;#o=null;#e;#i;#r;#s=null;#t=null;#a=null;#c=null;local_pending_count=0;#w=!1;#u=[];effect_pending=null;effect_pending_subscriber=null;constructor(e,t,i,r){this.#n=e,this.#e=t,this.#i=s=>{var a=xt;a.b=this,a.f|=Uh,i(s)},this.parent=xt.b,this.transform_error=r??this.parent?.transform_error??(s=>s),this.#r=Jc(()=>{this.#v()},gv)}#p(){try{this.#s=$i(()=>this.#i(this.#n))}catch(e){this.error(e)}}#h(e){const t=this.#e.failed,{reset:i,invoke_onerror:r}=this.#m(e);Kc(r),t&&(this.#a=$i(()=>{t(this.#n,()=>e,()=>i)}))}#m(e){var t=!1,i=!1;const r=()=>{if(!this.#d()){if(t){Yp();return}t=!0,i&&am(),this.#a!==null&&os(this.#a,()=>{this.#a=null}),this.#g(()=>{this.#v()})}};return{reset:r,invoke_onerror:()=>{if(!this.#d())try{i=!0,this.#e.onerror?.(e,r),i=!1}catch(a){Uo(a,this.#r&&this.#r.parent)}}}}#d(){return(this.#r.f&(Vt|Hs))!==0}#M(){this.#e.pending}#v(){try{this.local_pending_count=0,this.#s=$i(()=>{this.#i(this.#n)});const i=Hh?this.#e.pending:void 0;var e=hi.ensure(),t;i&&this.is_ready(e)}catch(i){this.error(i)}}defer_effect(e){this.#u.push(e)}#g(e){var t=xt,i=lt,r=Pt;Qi(this.#r),fi(this.#r),so(this.#r.ctx);try{return hi.ensure(),e()}finally{Qi(t),fi(i),so(r)}}is_ready(e){return e.is_boundary_ready(this.#s)}reveal(){if(this.is_pending=!1,this.#t&&os(this.#t,()=>{this.#t=null}),this.#c)try{Do(this.#n,this.#c),this.#c=null}finally{}}queue_effects(e){for(const t of this.#u)dn(t,Ht),e.push(t);this.#u.length=0}update_effect_pending(e){}error(e){throw e}#b(e){}}function pe(n,e){var t=e==null?"":typeof e=="object"?`${e}`:e;t!==(n[Bl]??=nf(n))&&(n[Bl]=t,Dm(n,`${t}`))}function xv(n,e){return Mv(n,e)}function Mv(n,e){return bv(n,e)}function bv(n,{target:e,anchor:t,props:i={},events:r,context:s,intro:a=!0,transformError:o,renderer:l}){var c=void 0,u=qm(()=>{var d=t??Ji(e,ss());new _v(d,{pending:()=>{}},m=>{Zt({});var g=Pt;s&&(g.c=s),r&&(i.$$events=r),c=n(m,i)||Zc(),Jt()},o);var p=l?null:hv(e);return()=>{if(p?.(),d!==t){var m=ef(d);m&&Pm(m,d)}}});return Sv.set(c,u),c}let Sv=new WeakMap;class yv{anchor;#n=new Map;#o=new Map;#e=new Map;#i=new Set;#r=!0;#s=null;constructor(e,t=!0){this.anchor=e,this.#r=t,this.#s=Gh}#t=e=>{if(this.#n.has(e))try{var t=this.#n.get(e),i=this.#o.get(t);if(i)ho(i),this.#i.delete(t);else{var r=this.#e.get(t);r&&(ho(r.effect),this.#o.set(t,r.effect),this.#e.delete(t),tf(Qh(r.fragment)),Do(this.anchor,r.fragment),i=r.effect,i.f&=~sn)}this.#a(e);for(const[s,a]of this.#o){if(s===t||this.#i.has(s))continue;const o=()=>{if(Array.from(this.#n.values()).includes(s)){var c=uo();pf(a,c),Ji(c,ss()),this.#e.set(s,{effect:a,fragment:c})}else Jn(a);this.#i.delete(s),this.#o.delete(s)};this.#r||!i?(this.#i.add(s),os(a,o,!1)):o()}}finally{}};#a=e=>{for(const i of this.#n.keys())(i===e||!i.linked)&&this.#n.delete(i);const t=Array.from(this.#n.values());for(const[i,r]of this.#e)t.includes(i)||(Jn(r.effect),this.#e.delete(i))};ensure(e,t){var i=Et,r=Kh();if(t&&!this.#o.has(e)&&!this.#e.has(e))if(r){var s=uo(),a=ss();Ji(s,a);var o=$i(()=>t(a));o.f|=sn,i.unskip_new_effect(o),this.#e.set(e,{effect:o,fragment:s})}else this.#o.set(e,$i(()=>t(this.anchor)));if(this.#n.set(i,e),r){for(const[c,u]of this.#o)c===e?i.unskip_effect(u):i.skip_effect(u);for(const[c,u]of this.#e)c===e?i.unskip_effect(u.effect):i.skip_effect(u.effect);i.oncommit(this.#t),i.ondiscard(this.#a)}else if(this.#t(i),i!==null&&i.has_skipped_branches){var l=this.#o.get(e);l!==void 0&&i.unskip_effect(l)}}}function qe(n,e,t=!1){var i=new yv(n),r=t?is:0;function s(a,o){i.ensure(a,o)}Jc(()=>{var a=!1;e((o,l=0)=>{a=!0,s(l,o)}),a||s(-1,null)},r)}function Lf(n){var e,t,i="";if(typeof n=="string"||typeof n=="number")i+=n;else if(typeof n=="object")if(Array.isArray(n)){var r=n.length;for(e=0;e<r;e++)n[e]&&(t=Lf(n[e]))&&(i&&(i+=" "),i+=t)}else for(t in n)n[t]&&(i&&(i+=" "),i+=t);return i}function Ev(){for(var n,e,t=0,i="",r=arguments.length;t<r;t++)(n=arguments[t])&&(e=Lf(n))&&(i&&(i+=" "),i+=e);return i}function wv(n){return typeof n=="object"?Ev(n):n??""}const Zu=[...` 	
\r\f \v\uFEFF`];function Tv(n,e,t){var i=n==null?"":""+n;if(e&&(i=i?i+" "+e:e),t){for(var r of Object.keys(t))if(t[r])i=i?i+" "+r:r;else if(i.length)for(var s=r.length,a=0;(a=i.indexOf(r,a))>=0;){var o=a+s;(a===0||Zu.includes(i[a-1]))&&(o===i.length||Zu.includes(i[o]))?i=(a===0?"":i.substring(0,a))+i.substring(o+1):a=o}}return i===""?null:i}function Ju(n,e=!1){var t=e?" !important;":";",i="";for(var r of Object.keys(n)){var s=n[r];s!=null&&s!==""&&(i+=" "+r+": "+s+t)}return i}function Av(n,e){if(e){var t="",i,r;return Array.isArray(e)?(i=e[0],r=e[1]):i=e,i&&(t+=Ju(i)),r&&(t+=Ju(r,!0)),t=t.trim(),t===""?null:t}return String(n)}function $s(n,e){return e}function Rv(n,e,t){for(var i=[],r=e.length,s,a=0;a<r;a++){let u=e[a];os(u,()=>{if(s){if(s.pending.delete(u),s.done.add(u),s.pending.size===0){var d=n.outrogroups;Yl(n,Ao(s.done)),d.delete(s),d.size===0&&(n.outrogroups=null)}}else i.push(u)},!1)}if(i.length===r){var o=t!==null&&n.pending.size===0;if(o){var l=t,c=ef(l);Tm(c),Ji(c,l),n.items.clear()}Yl(n,e,!o)}else{s={pending:new Set(e),done:new Set(i)};for(const u of i)s.pending.delete(u);(n.outrogroups??=new Set).add(s)}}function Uf(n){var e=new Set;for(const t of n.pending.values())for(const i of t)e.add(n.items.get(i).e);return e}function Yl(n,e,t=!0){for(var i=n.pending.size>0?Uf(n):void 0,r=0;r<e.length;r++){var s=e[r];if(i?.has(s)){s.f|=sn;const a=uo();pf(s,a),s!==n.effect.last&&(qn(n,s.prev,s.next),qn(n,n.effect.last,s),qn(n,s,null))}else Jn(e[r],t)}}function Cv(n,e){if(n.outrogroups!==null){for(const t of n.outrogroups)if(t.pending.has(e)||t.done.has(e))return!0}return!1}var Qu=new WeakMap,ed={};function td(){var n=Qu.get(ed);if(n)return n;var e=ss();return Qu.set(ed,e),e}function Rt(n,e,t,i,r,s=null){var a=n,o=new Map,l=(e&Fh)!==0;if(l){var c=n;a=Ji(c,ss())}var u=null,d=Wh(()=>{var y=t();return To(y)?y:y==null?[]:Ao(y)}),p=new Map,m=!0;function g(y){if(!(E.effect.f&Vt)){try{E.pending.delete(y);var M=w(d);E.fallback=u,Pv(E,M,a,e,i),u!==null&&(M.length===0?u.f&sn?(u.f^=sn,Us(u,null,a)):ho(u):os(u,()=>{u=null}))}finally{}f()}}function _(y){E.pending.delete(y),E.effect.f&Vt||f()}function f(){for(var y,M=E.effect.last;M!==null;){var k=M.prev;if(M.f&pn&&M!==u){if(!(M.f&sn))break;y??=Uf(E),!y.has(M)&&!Cv(E,M)&&Jn(M)}M=k}}var h=Jc(()=>{for(var y=w(d),M=y.length,k=new Set,L=Et,A=Kh(),U=0;U<M;U+=1){var x=y[U],b=i(x,U),C=m?null:o.get(b);C?(C.v&&Wl(C.v,x),C.i&&Wl(C.i,U),A&&L.unskip_effect(C.e)):(C=Dv(o,m?a:td(),x,b,U,r,e,t),m||(C.e.f|=sn,A&&L.unskip_new_effect(C.e)),o.set(b,C)),k.add(b)}if(M===0&&s&&!u&&(m?u=$i(()=>s(a)):(u=$i(()=>s(td())),u.f|=sn,A&&L.unskip_new_effect(u))),A&&u!==null&&(M===0?L.unskip_effect(u):L.skip_effect(u)),M>k.size&&Jp(),!m){if(p.set(L,k),A){for(const[I,W]of o)k.has(I)||L.skip_effect(W.e);L.oncommit(g),L.ondiscard(_)}else if(g(L),L!==null&&L.has_skipped_branches){for(const I of k){var G=o.get(I);G!==void 0&&L.unskip_effect(G.e)}M===0&&u!==null&&L.unskip_effect(u)}}w(d)}),E={effect:h,flags:e,items:o,pending:p,outrogroups:null,fallback:u};m=!1}function ys(n){for(;n!==null&&!(n.f&pn);)n=n.next;return n}function Pv(n,e,t,i,r){var s=(i&Gp)!==0,a=e.length,o=n.items,l=ys(n.effect.first),c,u=null,d,p=[],m=[],g,_,f,h;if(s)for(h=0;h<a;h+=1)g=e[h],_=r(g,h),f=o.get(_).e,f.f&sn||(f.nodes?.a?.measure(),(d??=new Set).add(f));for(h=0;h<a;h+=1){if(g=e[h],_=r(g,h),f=o.get(_).e,n.outrogroups!==null)for(const C of n.outrogroups)C.pending.delete(f),C.done.delete(f);if(f.f&$t&&(ho(f),s&&(f.nodes?.a?.unfix(),(d??=new Set).delete(f))),f.f&sn)if(f.f^=sn,f===l)Us(f,null,t);else{var E=u?u.next:l;f===n.effect.last&&(n.effect.last=f.prev),f.prev&&(f.prev.next=f.next),f.next&&(f.next.prev=f.prev),qn(n,u,f),qn(n,f,E),Us(f,E,t),u=f,p=[],m=[],l=ys(u.next);continue}if(f!==l){if(c!==void 0&&c.has(f)){if(p.length<m.length){var y=m[0],M;u=y.prev;var k=p[0],L=p[p.length-1];for(M=0;M<p.length;M+=1)Us(p[M],y,t);for(M=0;M<m.length;M+=1)c.delete(m[M]);qn(n,k.prev,L.next),qn(n,u,k),qn(n,L,y),l=y,u=L,h-=1,p=[],m=[]}else c.delete(f),Us(f,l,t),qn(n,f.prev,f.next),qn(n,f,u===null?n.effect.first:u.next),qn(n,u,f),u=f;continue}for(p=[],m=[];l!==null&&l!==f;)(c??=new Set).add(l),m.push(l),l=ys(l.next);if(l===null)continue}f.f&sn||p.push(f),u=f,l=ys(f.next)}if(n.outrogroups!==null){for(const C of n.outrogroups)C.pending.size===0&&(Yl(n,Ao(C.done)),n.outrogroups?.delete(C));n.outrogroups.size===0&&(n.outrogroups=null)}if(l!==null||c!==void 0){var A=[];if(c!==void 0)for(f of c)f.f&$t||A.push(f);for(;l!==null;)!(l.f&$t)&&l!==n.fallback&&A.push(l),l=ys(l.next);var U=A.length;if(U>0){var x=i&Fh&&a===0?t:null;if(s){for(h=0;h<U;h+=1){var b=A[h].nodes?.a;b?.measure(),b?.capture_size()}for(h=0;h<U;h+=1)A[h].nodes?.a?.set_position();for(h=0;h<U;h+=1)A[h].nodes?.a?.set_transform()}Rv(n,A,x)}}s&&Kc(()=>{if(d!==void 0)for(f of d)f.nodes?.a?.apply()})}function Dv(n,e,t,i,r,s,a,o){var l=a&Hp?a&Wp?Gs(t):Em(t,!1,!1):null,c=a&Vp?Gs(r):null;return{v:l,i:c,e:$i(()=>(s(e,l??t,c??r,o),()=>{n.delete(i)}))}}function Us(n,e,t){if(n.nodes)for(var i=n.nodes.start,r=n.nodes.end,s=e&&!(e.f&sn)?e.nodes.start:t;i!==null;){var a=na(i);if(Do(s,i),i===r)return;i=a}}function qn(n,e,t){e===null?n.effect.first=t:e.next=t,t===null?n.effect.last=e:t.prev=e}function Bn(n,e,t,i,r,s){var a=n[kl];if(a!==t||a===void 0||Yc){var o=Tv(t,i,s);o==null?Lo(n,"class"):n.className=o,n[kl]=t}else if(s&&r!==s)for(var l in s){var c=!!s[l];(r==null||c!==!!r[l])&&Vm(n,l,c)}return s}function Ko(n,e={},t,i){for(var r in t){var s=t[r];e[r]!==s&&(t[r]==null?zm(n,r):Bm(n,r,s,i))}}function If(n,e,t,i){var r=n[Ol];if(r!==e||Yc){var s=Av(e,i);s==null?Lo(n,"style"):Hm(n,s),n[Ol]=e}else i&&(Array.isArray(i)?(Ko(n,t?.[0],i[0]),Ko(n,t?.[1],i[1],"important")):Ko(n,t,i));return i}function Lv(n,e){e?Nm(n,"selected")||Zh(n,"selected",""):Lo(n,"selected")}function Uv(n,e){var t=n.__defaultValue,i=n.multiple,r=i?t??[]:null;if(!(i&&!To(r))){n.selectedIndex;for(var s of n.options){var a=Zr(s);Lv(s,i?r.includes(a):qh(a,t))}}}function ri(n,e,t=!1){if(n.multiple){if(e==null)return;if(!To(e))return $p();for(var i of n.options)i.selected=e.includes(Zr(i));return}for(i of n.options){var r=Zr(i);if(qh(r,e)){i.selected=!0;return}}(!t||e!==void 0)&&(n.selectedIndex=-1)}function hn(n){var e=new MutationObserver(t=>{t.every(Iv)||("__defaultValue"in n&&Uv(n),"__value"in n&&ri(n,n.__value))});e.observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["value"]}),af(()=>{e.disconnect()})}function Kr(n,e,t=e){var i=new WeakSet,r=!0;vf(n,"change",s=>{var a=s?"[selected]":":checked",o;if(n.multiple)o=[].map.call(n.querySelectorAll(a),Zr);else{var l=n.querySelector(a)??n.querySelector("option:not([disabled])");o=l&&Zr(l)}t(o),n.__value=o,Et!==null&&i.add(Et)}),lf(()=>{var s=e();if(!(n===document.activeElement&&i.has(Yt))){if(ri(n,s,r),r&&s===void 0){var a=n.querySelector(":checked");a!==null&&(s=Zr(a),t(s))}n.__value=s,r=!1}})}function Zr(n){return"__value"in n?n.__value:n.value}function Iv(n){if(n.target.closest("selectedcontent")!==null)return!0;if(n.type==="childList"){var e=[...n.addedNodes,...n.removedNodes];return e.length>0&&e.every(t=>t.nodeName==="SELECTEDCONTENT")}return!1}const Nv=Symbol("is custom element"),Fv=Symbol("is html");function At(n,e){var t=au(n);t.value===(t.value=e??void 0)||typeof e=="string"&&n.value===e||Lm(n,e)}function mo(n,e){var t=au(n);t.checked!==(t.checked=e??void 0)&&Um(n,e)}function rt(n,e,t,i){var r=au(n),s=r[e];s!==(r[e]=t)&&(t==null?Lo(n,e):typeof t!="string"&&kv(n).has(e)?n[e]=t:Zh(n,e,t))}function au(n){return n[Nh]??={[Nv]:Jh(n).includes("-"),[Fv]:n.namespaceURI===jp}}var nd=new Map;function kv(n){var e=Im(n,"is"),t=e||Jh(n),i=nd.get(t);if(i)return i;i=new Set,(!customElements||!(e||t.includes("-"))||customElements.get(e||t.toLowerCase()))&&nd.set(t,i);for(var r,s=n,a=Element.prototype;a!==s;){r=Lh(s);for(var o in r)r[o].set&&o!=="innerHTML"&&o!=="textContent"&&o!=="innerText"&&i.add(o);s=qc(s)}return i}function ls(n,e,t=e){var i=new WeakSet;vf(n,"input",async r=>{var s=r?n.defaultValue:n.value;if(s=Zo(n)?Jo(s):s,t(s),Et!==null&&i.add(Et),await av(),s!==(s=e())){var a=n.selectionStart,o=n.selectionEnd,l=n.value.length;if(n.value=s??"",o!==null){var c=n.value.length;a===o&&o===l&&c>l?(n.selectionStart=c,n.selectionEnd=c):(n.selectionStart=a,n.selectionEnd=Math.min(o,c))}}}),ia(e)==null&&n.value&&(t(Zo(n)?Jo(n.value):n.value),Et!==null&&i.add(Et)),cf(()=>{var r=e();n===document.activeElement&&i.has(Yt)||Zo(n)&&r===Jo(n.value)||n.type==="date"&&!r&&!n.value||r!==n.value&&(n.value=r??"")})}function Zo(n){var e=n.type;return e==="number"||e==="range"}function Jo(n){return n===""?null:+n}function Qo(n,e){return n===e||n?.[ji]===e}function vo(n=Zc(),e,t,i){var r=Pt.r,s=xt;return lf(()=>{var a,o;return cf(()=>{a=o,o=[],ia(()=>{Qo(t(...o),n)||(e(n,...o),a&&Qo(t(...a),n)&&e(null,...a))})}),()=>{let l=s;for(;l!==r&&l.parent!==null&&l.parent.f&Hs;)l=l.parent;const c=()=>{o&&Qo(t(...o),n)&&e(null,...o)},u=l.teardown;l.teardown=()=>{c(),u?.()}}}),n}function No(n=!1){const e=Pt,t=e.l.u;if(!t)return;let i=()=>lv(e.s);if(n){let r=0,s={};const a=Co(()=>{let o=!1;const l=e.s;for(const c in l)l[c]!==s[c]&&(s[c]=l[c],o=!0);return o&&r++,r});i=()=>w(a)}t.b.length&&jm(()=>{id(e,i),Fl(t.b)}),as(()=>{const r=ia(()=>t.m.map(Fp));return()=>{for(const s of r)typeof s=="function"&&s()}}),t.a.length&&as(()=>{id(e,i),Fl(t.a)})}function id(n,e){if(n.l.s)for(const t of n.l.s)w(t);e()}function Fo(n){var e=Gs(0);return function(){return arguments.length===1?(nt(e,w(e)+1),arguments[0]):(w(e),n())}}function ou(n){Pt===null&&Zp(),Qs&&Pt.l!==null?Ov(Pt).m.push(n):as(()=>{const e=ia(n);if(typeof e=="function")return e})}function Ov(n){var e=n.l;return e.u??={a:[],b:[],m:[]}}wm();const Bv="5";typeof window<"u"&&((globalThis.__svelte??={}).v??=new Set).add(Bv);class lu{constructor(e,t){this.api=e,this.ready=t}interopBytes=0;static async start(){const e=new URL("./_framework/dotnet.js",document.baseURI).href,{dotnet:t}=await import(e),s=(await(await t.create()).getAssemblyExports("Kloarte.Web.dll")).Kloarte.Web.KloarteApi,a=await(await fetch(new URL("./data/fixture_catalog.json",document.baseURI))).text();return new lu(s,s.Start(a))}openDemo(){const e=this.api.OpenDemo();return this.interopBytes+=e.length*2,JSON.parse(e)}openProject(e){this.api.ClearProject();for(const i of e)this.interopBytes+=(i.path.length+i.text.length)*2,this.api.WriteProjectFile(i.path,i.text);const t=this.api.OpenProject();return this.interopBytes+=t.length*2,JSON.parse(t)}levelsAfter(e){const t=this.api.LevelsAfter(e);return this.interopBytes+=8+t.length*8,Float32Array.from(t)}looksAfter(e){const t=this.api.LooksAfter(e);return this.interopBytes+=8+t.length*8,Float32Array.from(t)}stageAfter(e){const t=this.api.StageAfter(e);return this.interopBytes+=t.length*2,JSON.parse(t)}setCueText(e,t){return this.api.SetCueText(e,t)}setCueFade(e,t){return this.api.SetCueFade(e,t)}setLevel(e,t,i){return this.api.SetLevel(e,t,i??Number.NaN)}ownLevel(e,t){const i=this.api.OwnLevel(e,t);return Number.isNaN(i)?null:i}addCueAfter(e){return this.api.AddCueAfter(e)}addCueBefore(e){return this.api.AddCueBefore(e)}deleteCue(e){return this.api.DeleteCue(e)}setCueNumber(e,t){return this.api.SetCueNumber(e,t)}undo(){return this.api.Undo()}redo(){return this.api.Redo()}setCurrentStep(e){this.api.SetCurrentStep(e)}currentStep(){return this.api.CurrentStep()}cues(){return JSON.parse(this.api.Cues())}editState(){return JSON.parse(this.api.EditState())}unsavedFiles(){return JSON.parse(this.api.UnsavedFiles())}projectFiles(e){return JSON.parse(this.api.ProjectFiles(e))}markSaved(){this.api.MarkSaved()}useLicence(e){return JSON.parse(this.api.UseLicence(e,Date.now()))}grants(e){return this.api.Grants(e)}lampDetails(e,t){return JSON.parse(this.api.LampDetails(e,t))}moverControls(e,t){return JSON.parse(this.api.MoverControls(e,t))}setMoverColour(e,t,i){return this.api.SetMoverColour(e,t,i)}aimMovers(e,t,i){return this.api.AimMovers(e,t,i[0],i[1],i[2])}setMoverAngles(e,t,i,r){return this.api.SetMoverAngles(e,t,i,r)}setMoverZoom(e,t,i){return this.api.SetMoverZoom(e,t,i)}trackMover(e,t,i){return this.api.TrackMover(e,t,i)}paperwork(e){return JSON.parse(this.api.Paperwork(e))}notes(){return JSON.parse(this.api.Notes())}addNote(e){return this.api.AddNote(JSON.stringify(e))}setNoteDone(e,t){return this.api.SetNoteDone(e,t)}deleteNote(e){return this.api.DeleteNote(e)}sightlines(e,t,i){const r=JSON.parse(this.api.Sightlines(e,t,i));return r.seats?r:null}sightlinesOverCues(e,t){const i=JSON.parse(this.api.SightlinesOverCues(e,t));return i.problems?i:null}blockingAt(e){const t=this.api.BlockingAt(e);return this.interopBytes+=t.length*2,JSON.parse(t)}addActor(e,t,i){return this.api.AddActor(JSON.stringify(e),t,i)}updateActor(e,t){return this.api.UpdateActor(e,JSON.stringify(t))}removeActor(e){return this.api.RemoveActor(e)}moveActor(e,t,i){return this.api.MoveActor(e,t,JSON.stringify(i))}trackActor(e,t){return this.api.TrackActor(e,t)}addPiece(e){return this.api.AddPiece(JSON.stringify(e))}updatePiece(e,t){return this.api.UpdatePiece(e,JSON.stringify(t))}removePiece(e){return this.api.RemovePiece(e)}setPieceInCue(e,t,i){return this.api.SetPieceInCue(e,t,i===null?-1:i?1:0)}}const Sn=9,mt={Level:0,Red:1,Green:2,Blue:3,DirX:4,DirY:5,DirZ:6,Field:7,Candela:8};function zv(n,e,t,i,r){const s=i*Sn;for(const M of[mt.Level,mt.Red,mt.Green,mt.Blue,mt.Field,mt.Candela])r[s+M]=n[s+M]+(e[s+M]-n[s+M])*t;const a=n[s+mt.DirX],o=n[s+mt.DirY],l=n[s+mt.DirZ],c=e[s+mt.DirX],u=e[s+mt.DirY],d=e[s+mt.DirZ],p=Math.max(-1,Math.min(1,a*c+o*u+l*d)),m=Math.acos(p);let g=1-t,_=t;if(m>1e-4&&Math.PI-m>.001){const M=Math.sin(m);g=Math.sin((1-t)*m)/M,_=Math.sin(t*m)/M}let f=a*g+c*_,h=o*g+u*_,E=l*g+d*_;Math.hypot(f,h,E)<1e-6&&(f=a,h=o,E=l);const y=Math.hypot(f,h,E)||1;r[s+mt.DirX]=f/y,r[s+mt.DirY]=h/y,r[s+mt.DirZ]=E/y}class Hv{constructor(e,t,i){this.looksAfter=e,this.fadeOf=t,this.cueCount=i,this.from=e(-1),this.to=this.from,this.mixed=new Float32Array(this.from.length)}step=-1;from;to;start=0;duration=0;mixed;goTo(e,t){this.from=Float32Array.from(this.looks(t)),this.step=Math.max(-1,Math.min(this.cueCount-1,e)),this.to=this.looksAfter(this.step),this.start=t,this.duration=this.step<0?0:this.fadeOf(this.step)*1e3}refresh(e){this.to=this.looksAfter(this.step),this.from=this.to,this.start=e,this.duration=0}fading(e){return e<this.start+this.duration}looks(e){if(!this.fading(e))return this.to;const t=Math.max(0,(e-this.start)/this.duration);this.mixed.length!==this.to.length&&(this.mixed=new Float32Array(this.to.length));for(let i=0;i<this.to.length/Sn;i++)zv(this.from,this.to,t,i,this.mixed);return this.mixed}levels(e){const t=this.looks(e),i=new Float32Array(t.length/Sn);for(let r=0;r<i.length;r++)i[r]=t[r*Sn+mt.Level];return i}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const cu="170",Jr={ROTATE:0,DOLLY:1,PAN:2},Xr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Vv=0,rd=1,Gv=2,Nf=1,Wv=2,Si=3,er=0,an=1,si=2,Yi=0,Qr=1,Kl=2,sd=3,ad=4,Xv=5,hr=100,jv=101,qv=102,$v=103,Yv=104,Kv=200,Zv=201,Jv=202,Qv=203,Zl=204,Jl=205,eg=206,tg=207,ng=208,ig=209,rg=210,sg=211,ag=212,og=213,lg=214,Ql=0,ec=1,tc=2,cs=3,nc=4,ic=5,rc=6,sc=7,Ff=0,cg=1,ug=2,Ki=0,dg=1,hg=2,fg=3,pg=4,mg=5,vg=6,gg=7,kf=300,us=301,ds=302,ac=303,oc=304,ko=306,lc=1e3,gr=1001,cc=1002,Kt=1003,_g=1004,fa=1005,li=1006,el=1007,_r=1008,Ri=1009,Of=1010,Bf=1011,Ys=1012,uu=1013,tr=1014,Yn=1015,Sr=1016,du=1017,hu=1018,hs=1020,zf=35902,Hf=1021,Vf=1022,Fn=1023,Gf=1024,Wf=1025,es=1026,fs=1027,fu=1028,pu=1029,Xf=1030,mu=1031,vu=1033,Ya=33776,Ka=33777,Za=33778,Ja=33779,uc=35840,dc=35841,hc=35842,fc=35843,pc=36196,mc=37492,vc=37496,gc=37808,_c=37809,xc=37810,Mc=37811,bc=37812,Sc=37813,yc=37814,Ec=37815,wc=37816,Tc=37817,Ac=37818,Rc=37819,Cc=37820,Pc=37821,Qa=36492,Dc=36494,Lc=36495,jf=36283,Uc=36284,Ic=36285,Nc=36286,xg=3200,Mg=3201,bg=0,Sg=1,Gi="",yn="srgb",gs="srgb-linear",Oo="linear",vt="srgb",Ar=7680,od=519,yg=512,Eg=513,wg=514,qf=515,Tg=516,Ag=517,Rg=518,Cg=519,ld=35044,jr="300 es",wi=2e3,go=2001;class Er{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let cd=1234567;const ts=Math.PI/180,Ks=180/Math.PI;function _s(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]).toLowerCase()}function qt(n,e,t){return Math.max(e,Math.min(t,n))}function gu(n,e){return(n%e+e)%e}function Pg(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Dg(n,e,t){return n!==e?(t-n)/(e-n):0}function Os(n,e,t){return(1-t)*n+t*e}function Lg(n,e,t,i){return Os(n,e,1-Math.exp(-t*i))}function Ug(n,e=1){return e-Math.abs(gu(n,e*2)-e)}function Ig(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Ng(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Fg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function kg(n,e){return n+Math.random()*(e-n)}function Og(n){return n*(.5-Math.random())}function Bg(n){n!==void 0&&(cd=n);let e=cd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function zg(n){return n*ts}function Hg(n){return n*Ks}function Vg(n){return(n&n-1)===0&&n!==0}function Gg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Wg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Xg(n,e,t,i,r){const s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),u=a((e+i)/2),d=s((e-i)/2),p=a((e-i)/2),m=s((i-e)/2),g=a((i-e)/2);switch(r){case"XYX":n.set(o*u,l*d,l*p,o*c);break;case"YZY":n.set(l*p,o*u,l*d,o*c);break;case"ZXZ":n.set(l*d,l*p,o*u,o*c);break;case"XZX":n.set(o*u,l*g,l*m,o*c);break;case"YXY":n.set(l*m,o*u,l*g,o*c);break;case"ZYZ":n.set(l*g,l*m,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Gr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Qt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const $f={DEG2RAD:ts,RAD2DEG:Ks,generateUUID:_s,clamp:qt,euclideanModulo:gu,mapLinear:Pg,inverseLerp:Dg,lerp:Os,damp:Lg,pingpong:Ug,smoothstep:Ig,smootherstep:Ng,randInt:Fg,randFloat:kg,randFloatSpread:Og,seededRandom:Bg,degToRad:zg,radToDeg:Hg,isPowerOfTwo:Vg,ceilPowerOfTwo:Gg,floorPowerOfTwo:Wg,setQuaternionFromProperEuler:Xg,normalize:Qt,denormalize:Gr};class et{constructor(e=0,t=0){et.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Qe{constructor(e,t,i,r,s,a,o,l,c){Qe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],p=i[2],m=i[5],g=i[8],_=r[0],f=r[3],h=r[6],E=r[1],y=r[4],M=r[7],k=r[2],L=r[5],A=r[8];return s[0]=a*_+o*E+l*k,s[3]=a*f+o*y+l*L,s[6]=a*h+o*M+l*A,s[1]=c*_+u*E+d*k,s[4]=c*f+u*y+d*L,s[7]=c*h+u*M+d*A,s[2]=p*_+m*E+g*k,s[5]=p*f+m*y+g*L,s[8]=p*h+m*M+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,p=o*l-u*s,m=c*s-a*l,g=t*d+i*p+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=d*_,e[1]=(r*c-u*i)*_,e[2]=(o*i-r*a)*_,e[3]=p*_,e[4]=(u*t-r*l)*_,e[5]=(r*s-o*t)*_,e[6]=m*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(tl.makeScale(e,t)),this}rotate(e){return this.premultiply(tl.makeRotation(-e)),this}translate(e,t){return this.premultiply(tl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const tl=new Qe;function Yf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function _o(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function jg(){const n=_o("canvas");return n.style.display="block",n}const ud={};function Is(n){n in ud||(ud[n]=!0,console.warn(n))}function qg(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function $g(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Yg(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const ot={enabled:!0,workingColorSpace:gs,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===vt&&(n.r=Ai(n.r),n.g=Ai(n.g),n.b=Ai(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===vt&&(n.r=ns(n.r),n.g=ns(n.g),n.b=ns(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Gi?Oo:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ai(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ns(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const dd=[.64,.33,.3,.6,.15,.06],hd=[.2126,.7152,.0722],fd=[.3127,.329],pd=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),md=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ot.define({[gs]:{primaries:dd,whitePoint:fd,transfer:Oo,toXYZ:pd,fromXYZ:md,luminanceCoefficients:hd,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:dd,whitePoint:fd,transfer:vt,toXYZ:pd,fromXYZ:md,luminanceCoefficients:hd,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}});let Rr;class Kg{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Rr===void 0&&(Rr=_o("canvas")),Rr.width=e.width,Rr.height=e.height;const i=Rr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Rr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=_o("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ai(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ai(t[i]/255)*255):t[i]=Ai(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Zg=0;class Kf{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=_s(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(nl(r[a].image)):s.push(nl(r[a]))}else s=nl(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function nl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Kg.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Jg=0;class on extends Er{constructor(e=on.DEFAULT_IMAGE,t=on.DEFAULT_MAPPING,i=gr,r=gr,s=li,a=_r,o=Fn,l=Ri,c=on.DEFAULT_ANISOTROPY,u=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=_s(),this.name="",this.source=new Kf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lc:e.x=e.x-Math.floor(e.x);break;case gr:e.x=e.x<0?0:1;break;case cc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case lc:e.y=e.y-Math.floor(e.y);break;case gr:e.y=e.y<0?0:1;break;case cc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=kf;on.DEFAULT_ANISOTROPY=1;class It{constructor(e=0,t=0,i=0,r=1){It.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],d=l[8],p=l[1],m=l[5],g=l[9],_=l[2],f=l[6],h=l[10];if(Math.abs(u-p)<.01&&Math.abs(d-_)<.01&&Math.abs(g-f)<.01){if(Math.abs(u+p)<.1&&Math.abs(d+_)<.1&&Math.abs(g+f)<.1&&Math.abs(c+m+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,M=(m+1)/2,k=(h+1)/2,L=(u+p)/4,A=(d+_)/4,U=(g+f)/4;return y>M&&y>k?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=L/i,s=A/i):M>k?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=L/r,s=U/r):k<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(k),i=A/s,r=U/s),this.set(i,r,s,t),this}let E=Math.sqrt((f-g)*(f-g)+(d-_)*(d-_)+(p-u)*(p-u));return Math.abs(E)<.001&&(E=1),this.x=(f-g)/E,this.y=(d-_)/E,this.z=(p-u)/E,this.w=Math.acos((c+m+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Qg extends Er{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new on(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Kf(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class di extends Qg{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Zf extends on{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class e_ extends on{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class yr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3];const p=s[a+0],m=s[a+1],g=s[a+2],_=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(o===1){e[t+0]=p,e[t+1]=m,e[t+2]=g,e[t+3]=_;return}if(d!==_||l!==p||c!==m||u!==g){let f=1-o;const h=l*p+c*m+u*g+d*_,E=h>=0?1:-1,y=1-h*h;if(y>Number.EPSILON){const k=Math.sqrt(y),L=Math.atan2(k,h*E);f=Math.sin(f*L)/k,o=Math.sin(o*L)/k}const M=o*E;if(l=l*f+p*M,c=c*f+m*M,u=u*f+g*M,d=d*f+_*M,f===1-o){const k=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=k,c*=k,u*=k,d*=k}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[a],p=s[a+1],m=s[a+2],g=s[a+3];return e[t]=o*g+u*d+l*m-c*p,e[t+1]=l*g+u*p+c*d-o*m,e[t+2]=c*g+u*m+o*p-l*d,e[t+3]=u*g-o*d-l*p-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),d=o(s/2),p=l(i/2),m=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=p*u*d+c*m*g,this._y=c*m*d-p*u*g,this._z=c*u*g+p*m*d,this._w=c*u*d-p*m*g;break;case"YXZ":this._x=p*u*d+c*m*g,this._y=c*m*d-p*u*g,this._z=c*u*g-p*m*d,this._w=c*u*d+p*m*g;break;case"ZXY":this._x=p*u*d-c*m*g,this._y=c*m*d+p*u*g,this._z=c*u*g+p*m*d,this._w=c*u*d-p*m*g;break;case"ZYX":this._x=p*u*d-c*m*g,this._y=c*m*d+p*u*g,this._z=c*u*g-p*m*d,this._w=c*u*d+p*m*g;break;case"YZX":this._x=p*u*d+c*m*g,this._y=c*m*d+p*u*g,this._z=c*u*g-p*m*d,this._w=c*u*d-p*m*g;break;case"XZY":this._x=p*u*d-c*m*g,this._y=c*m*d-p*u*g,this._z=c*u*g+p*m*d,this._w=c*u*d+p*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],p=i+o+d;if(p>0){const m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(u-l)*m,this._y=(s-c)*m,this._z=(a-r)*m}else if(i>o&&i>d){const m=2*Math.sqrt(1+i-o-d);this._w=(u-l)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+c)/m}else if(o>d){const m=2*Math.sqrt(1+o-i-d);this._w=(s-c)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+d-i-o);this._w=(a-r)/m,this._x=(s+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-t;return this._w=m*a+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),d=Math.sin((1-t)*u)/c,p=Math.sin(t*u)/c;return this._w=a*d+this._w*p,this._x=i*d+this._x*p,this._y=r*d+this._y*p,this._z=s*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(e=0,t=0,i=0){z.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*t-s*r),d=2*(s*i-a*t);return this.x=t+l*c+a*d-o*u,this.y=i+l*u+o*c-s*d,this.z=r+l*d+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return il.copy(this).projectOnVector(e),this.sub(il)}reflect(e){return this.sub(il.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const il=new z,vd=new yr;class ai{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Gn):Gn.fromBufferAttribute(s,a),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),pa.copy(i.boundingBox)),pa.applyMatrix4(e.matrixWorld),this.union(pa)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Es),ma.subVectors(this.max,Es),Cr.subVectors(e.a,Es),Pr.subVectors(e.b,Es),Dr.subVectors(e.c,Es),Ni.subVectors(Pr,Cr),Fi.subVectors(Dr,Pr),rr.subVectors(Cr,Dr);let t=[0,-Ni.z,Ni.y,0,-Fi.z,Fi.y,0,-rr.z,rr.y,Ni.z,0,-Ni.x,Fi.z,0,-Fi.x,rr.z,0,-rr.x,-Ni.y,Ni.x,0,-Fi.y,Fi.x,0,-rr.y,rr.x,0];return!rl(t,Cr,Pr,Dr,ma)||(t=[1,0,0,0,1,0,0,0,1],!rl(t,Cr,Pr,Dr,ma))?!1:(va.crossVectors(Ni,Fi),t=[va.x,va.y,va.z],rl(t,Cr,Pr,Dr,ma))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const gi=[new z,new z,new z,new z,new z,new z,new z,new z],Gn=new z,pa=new ai,Cr=new z,Pr=new z,Dr=new z,Ni=new z,Fi=new z,rr=new z,Es=new z,ma=new z,va=new z,sr=new z;function rl(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){sr.fromArray(n,s);const o=r.x*Math.abs(sr.x)+r.y*Math.abs(sr.y)+r.z*Math.abs(sr.z),l=e.dot(sr),c=t.dot(sr),u=i.dot(sr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const t_=new ai,ws=new z,sl=new z;class Bo{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):t_.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ws.subVectors(e,this.center);const t=ws.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ws,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ws.copy(e.center).add(sl)),this.expandByPoint(ws.copy(e.center).sub(sl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const _i=new z,al=new z,ga=new z,ki=new z,ol=new z,_a=new z,ll=new z;class zo{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=_i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_i.copy(this.origin).addScaledVector(this.direction,t),_i.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){al.copy(e).add(t).multiplyScalar(.5),ga.copy(t).sub(e).normalize(),ki.copy(this.origin).sub(al);const s=e.distanceTo(t)*.5,a=-this.direction.dot(ga),o=ki.dot(this.direction),l=-ki.dot(ga),c=ki.lengthSq(),u=Math.abs(1-a*a);let d,p,m,g;if(u>0)if(d=a*l-o,p=a*o-l,g=s*u,d>=0)if(p>=-g)if(p<=g){const _=1/u;d*=_,p*=_,m=d*(d+a*p+2*o)+p*(a*d+p+2*l)+c}else p=s,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*l)+c;else p=-s,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*l)+c;else p<=-g?(d=Math.max(0,-(-a*s+o)),p=d>0?-s:Math.min(Math.max(-s,-l),s),m=-d*d+p*(p+2*l)+c):p<=g?(d=0,p=Math.min(Math.max(-s,-l),s),m=p*(p+2*l)+c):(d=Math.max(0,-(a*s+o)),p=d>0?s:Math.min(Math.max(-s,-l),s),m=-d*d+p*(p+2*l)+c);else p=a>0?-s:s,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(al).addScaledVector(ga,p),m}intersectSphere(e,t){_i.subVectors(e.center,this.origin);const i=_i.dot(this.direction),r=_i.dot(_i)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,r=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,r=(e.min.x-p.x)*c),u>=0?(s=(e.min.y-p.y)*u,a=(e.max.y-p.y)*u):(s=(e.max.y-p.y)*u,a=(e.min.y-p.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-p.z)*d,l=(e.max.z-p.z)*d):(o=(e.max.z-p.z)*d,l=(e.min.z-p.z)*d),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,_i)!==null}intersectTriangle(e,t,i,r,s){ol.subVectors(t,e),_a.subVectors(i,e),ll.crossVectors(ol,_a);let a=this.direction.dot(ll),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ki.subVectors(this.origin,e);const l=o*this.direction.dot(_a.crossVectors(ki,_a));if(l<0)return null;const c=o*this.direction.dot(ol.cross(ki));if(c<0||l+c>a)return null;const u=-o*ki.dot(ll);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ct{constructor(e,t,i,r,s,a,o,l,c,u,d,p,m,g,_,f){Ct.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,u,d,p,m,g,_,f)}set(e,t,i,r,s,a,o,l,c,u,d,p,m,g,_,f){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=s,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=u,h[10]=d,h[14]=p,h[3]=m,h[7]=g,h[11]=_,h[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ct().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Lr.setFromMatrixColumn(e,0).length(),s=1/Lr.setFromMatrixColumn(e,1).length(),a=1/Lr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const p=a*u,m=a*d,g=o*u,_=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=m+g*c,t[5]=p-_*c,t[9]=-o*l,t[2]=_-p*c,t[6]=g+m*c,t[10]=a*l}else if(e.order==="YXZ"){const p=l*u,m=l*d,g=c*u,_=c*d;t[0]=p+_*o,t[4]=g*o-m,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=m*o-g,t[6]=_+p*o,t[10]=a*l}else if(e.order==="ZXY"){const p=l*u,m=l*d,g=c*u,_=c*d;t[0]=p-_*o,t[4]=-a*d,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*u,t[9]=_-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const p=a*u,m=a*d,g=o*u,_=o*d;t[0]=l*u,t[4]=g*c-m,t[8]=p*c+_,t[1]=l*d,t[5]=_*c+p,t[9]=m*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const p=a*l,m=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=_-p*d,t[8]=g*d+m,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=m*d+g,t[10]=p-_*d}else if(e.order==="XZY"){const p=a*l,m=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=p*d+_,t[5]=a*u,t[9]=m*d-g,t[2]=g*d-m,t[6]=o*u,t[10]=_*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(n_,e,i_)}lookAt(e,t,i){const r=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Oi.crossVectors(i,_n),Oi.lengthSq()===0&&(Math.abs(i.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Oi.crossVectors(i,_n)),Oi.normalize(),xa.crossVectors(_n,Oi),r[0]=Oi.x,r[4]=xa.x,r[8]=_n.x,r[1]=Oi.y,r[5]=xa.y,r[9]=_n.y,r[2]=Oi.z,r[6]=xa.z,r[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],p=i[9],m=i[13],g=i[2],_=i[6],f=i[10],h=i[14],E=i[3],y=i[7],M=i[11],k=i[15],L=r[0],A=r[4],U=r[8],x=r[12],b=r[1],C=r[5],G=r[9],I=r[13],W=r[2],j=r[6],X=r[10],$=r[14],V=r[3],ce=r[7],de=r[11],te=r[15];return s[0]=a*L+o*b+l*W+c*V,s[4]=a*A+o*C+l*j+c*ce,s[8]=a*U+o*G+l*X+c*de,s[12]=a*x+o*I+l*$+c*te,s[1]=u*L+d*b+p*W+m*V,s[5]=u*A+d*C+p*j+m*ce,s[9]=u*U+d*G+p*X+m*de,s[13]=u*x+d*I+p*$+m*te,s[2]=g*L+_*b+f*W+h*V,s[6]=g*A+_*C+f*j+h*ce,s[10]=g*U+_*G+f*X+h*de,s[14]=g*x+_*I+f*$+h*te,s[3]=E*L+y*b+M*W+k*V,s[7]=E*A+y*C+M*j+k*ce,s[11]=E*U+y*G+M*X+k*de,s[15]=E*x+y*I+M*$+k*te,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],p=e[10],m=e[14],g=e[3],_=e[7],f=e[11],h=e[15];return g*(+s*l*d-r*c*d-s*o*p+i*c*p+r*o*m-i*l*m)+_*(+t*l*m-t*c*p+s*a*p-r*a*m+r*c*u-s*l*u)+f*(+t*c*d-t*o*m-s*a*d+i*a*m+s*o*u-i*c*u)+h*(-r*o*u-t*l*d+t*o*p+r*a*d-i*a*p+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],p=e[10],m=e[11],g=e[12],_=e[13],f=e[14],h=e[15],E=d*f*c-_*p*c+_*l*m-o*f*m-d*l*h+o*p*h,y=g*p*c-u*f*c-g*l*m+a*f*m+u*l*h-a*p*h,M=u*_*c-g*d*c+g*o*m-a*_*m-u*o*h+a*d*h,k=g*d*l-u*_*l-g*o*p+a*_*p+u*o*f-a*d*f,L=t*E+i*y+r*M+s*k;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/L;return e[0]=E*A,e[1]=(_*p*s-d*f*s-_*r*m+i*f*m+d*r*h-i*p*h)*A,e[2]=(o*f*s-_*l*s+_*r*c-i*f*c-o*r*h+i*l*h)*A,e[3]=(d*l*s-o*p*s-d*r*c+i*p*c+o*r*m-i*l*m)*A,e[4]=y*A,e[5]=(u*f*s-g*p*s+g*r*m-t*f*m-u*r*h+t*p*h)*A,e[6]=(g*l*s-a*f*s-g*r*c+t*f*c+a*r*h-t*l*h)*A,e[7]=(a*p*s-u*l*s+u*r*c-t*p*c-a*r*m+t*l*m)*A,e[8]=M*A,e[9]=(g*d*s-u*_*s-g*i*m+t*_*m+u*i*h-t*d*h)*A,e[10]=(a*_*s-g*o*s+g*i*c-t*_*c-a*i*h+t*o*h)*A,e[11]=(u*o*s-a*d*s-u*i*c+t*d*c+a*i*m-t*o*m)*A,e[12]=k*A,e[13]=(u*_*r-g*d*r+g*i*p-t*_*p-u*i*f+t*d*f)*A,e[14]=(g*o*r-a*_*r-g*i*l+t*_*l+a*i*f-t*o*f)*A,e[15]=(a*d*r-u*o*r+u*i*l-t*d*l-a*i*p+t*o*p)*A,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,d=o+o,p=s*c,m=s*u,g=s*d,_=a*u,f=a*d,h=o*d,E=l*c,y=l*u,M=l*d,k=i.x,L=i.y,A=i.z;return r[0]=(1-(_+h))*k,r[1]=(m+M)*k,r[2]=(g-y)*k,r[3]=0,r[4]=(m-M)*L,r[5]=(1-(p+h))*L,r[6]=(f+E)*L,r[7]=0,r[8]=(g+y)*A,r[9]=(f-E)*A,r[10]=(1-(p+_))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Lr.set(r[0],r[1],r[2]).length();const a=Lr.set(r[4],r[5],r[6]).length(),o=Lr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Wn.copy(this);const c=1/s,u=1/a,d=1/o;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=u,Wn.elements[5]*=u,Wn.elements[6]*=u,Wn.elements[8]*=d,Wn.elements[9]*=d,Wn.elements[10]*=d,t.setFromRotationMatrix(Wn),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=wi){const l=this.elements,c=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r);let m,g;if(o===wi)m=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===go)m=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=wi){const l=this.elements,c=1/(t-e),u=1/(i-r),d=1/(a-s),p=(t+e)*c,m=(i+r)*u;let g,_;if(o===wi)g=(a+s)*d,_=-2*d;else if(o===go)g=s*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Lr=new z,Wn=new Ct,n_=new z(0,0,0),i_=new z(1,1,1),Oi=new z,xa=new z,_n=new z,gd=new Ct,_d=new yr;class Ci{constructor(e=0,t=0,i=0,r=Ci.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],d=r[2],p=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(qt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-qt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return gd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _d.setFromEuler(this),this.setFromQuaternion(_d,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ci.DEFAULT_ORDER="XYZ";class _u{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let r_=0;const xd=new z,Ur=new yr,xi=new Ct,Ma=new z,Ts=new z,s_=new z,a_=new yr,Md=new z(1,0,0),bd=new z(0,1,0),Sd=new z(0,0,1),yd={type:"added"},o_={type:"removed"},Ir={type:"childadded",child:null},cl={type:"childremoved",child:null};class mn extends Er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:r_++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=mn.DEFAULT_UP.clone();const e=new z,t=new Ci,i=new yr,r=new z(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ct},normalMatrix:{value:new Qe}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=mn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _u,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ur.setFromAxisAngle(e,t),this.quaternion.multiply(Ur),this}rotateOnWorldAxis(e,t){return Ur.setFromAxisAngle(e,t),this.quaternion.premultiply(Ur),this}rotateX(e){return this.rotateOnAxis(Md,e)}rotateY(e){return this.rotateOnAxis(bd,e)}rotateZ(e){return this.rotateOnAxis(Sd,e)}translateOnAxis(e,t){return xd.copy(e).applyQuaternion(this.quaternion),this.position.add(xd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Md,e)}translateY(e){return this.translateOnAxis(bd,e)}translateZ(e){return this.translateOnAxis(Sd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ma.copy(e):Ma.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Ts,Ma,this.up):xi.lookAt(Ma,Ts,this.up),this.quaternion.setFromRotationMatrix(xi),r&&(xi.extractRotation(r.matrixWorld),Ur.setFromRotationMatrix(xi),this.quaternion.premultiply(Ur.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yd),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(o_),cl.child=e,this.dispatchEvent(cl),cl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yd),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,e,s_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,a_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),p=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),p.length>0&&(i.skeletons=p),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}mn.DEFAULT_UP=new z(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Xn=new z,Mi=new z,ul=new z,bi=new z,Nr=new z,Fr=new z,Ed=new z,dl=new z,hl=new z,fl=new z,pl=new It,ml=new It,vl=new It;class Un{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Xn.subVectors(e,t),r.cross(Xn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Xn.subVectors(r,t),Mi.subVectors(i,t),ul.subVectors(e,t);const a=Xn.dot(Xn),o=Xn.dot(Mi),l=Xn.dot(ul),c=Mi.dot(Mi),u=Mi.dot(ul),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;const p=1/d,m=(c*l-o*u)*p,g=(a*u-o*l)*p;return s.set(1-m-g,g,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,bi.x),l.addScaledVector(a,bi.y),l.addScaledVector(o,bi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return pl.setScalar(0),ml.setScalar(0),vl.setScalar(0),pl.fromBufferAttribute(e,t),ml.fromBufferAttribute(e,i),vl.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(pl,s.x),a.addScaledVector(ml,s.y),a.addScaledVector(vl,s.z),a}static isFrontFacing(e,t,i,r){return Xn.subVectors(i,t),Mi.subVectors(e,t),Xn.cross(Mi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Xn.cross(Mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Un.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Un.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Un.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Un.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Un.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;Nr.subVectors(r,i),Fr.subVectors(s,i),dl.subVectors(e,i);const l=Nr.dot(dl),c=Fr.dot(dl);if(l<=0&&c<=0)return t.copy(i);hl.subVectors(e,r);const u=Nr.dot(hl),d=Fr.dot(hl);if(u>=0&&d<=u)return t.copy(r);const p=l*d-u*c;if(p<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(Nr,a);fl.subVectors(e,s);const m=Nr.dot(fl),g=Fr.dot(fl);if(g>=0&&m<=g)return t.copy(s);const _=m*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Fr,o);const f=u*g-m*d;if(f<=0&&d-u>=0&&m-g>=0)return Ed.subVectors(s,r),o=(d-u)/(d-u+(m-g)),t.copy(r).addScaledVector(Ed,o);const h=1/(f+_+p);return a=_*h,o=p*h,t.copy(i).addScaledVector(Nr,a).addScaledVector(Fr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Jf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},ba={h:0,s:0,l:0};function gl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class at{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=ot.workingColorSpace){if(e=gu(e,1),t=qt(t,0,1),i=qt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=gl(a,s,e+1/3),this.g=gl(a,s,e),this.b=gl(a,s,e-1/3)}return ot.toWorkingColorSpace(this,r),this}setStyle(e,t=yn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yn){const i=Jf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ai(e.r),this.g=Ai(e.g),this.b=Ai(e.b),this}copyLinearToSRGB(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yn){return ot.fromWorkingColorSpace(jt.copy(this),e),Math.round(qt(jt.r*255,0,255))*65536+Math.round(qt(jt.g*255,0,255))*256+Math.round(qt(jt.b*255,0,255))}getHexString(e=yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.fromWorkingColorSpace(jt.copy(this),t);const i=jt.r,r=jt.g,s=jt.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.fromWorkingColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=yn){ot.fromWorkingColorSpace(jt.copy(this),e);const t=jt.r,i=jt.g,r=jt.b;return e!==yn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Bi),this.setHSL(Bi.h+e,Bi.s+t,Bi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Bi),e.getHSL(ba);const i=Os(Bi.h,ba.h,t),r=Os(Bi.s,ba.s,t),s=Os(Bi.l,ba.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const jt=new at;at.NAMES=Jf;let l_=0;class ra extends Er{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:l_++}),this.uuid=_s(),this.name="",this.blending=Qr,this.side=er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zl,this.blendDst=Jl,this.blendEquation=hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=od,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ar,this.stencilZFail=Ar,this.stencilZPass=Ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Qr&&(i.blending=this.blending),this.side!==er&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Zl&&(i.blendSrc=this.blendSrc),this.blendDst!==Jl&&(i.blendDst=this.blendDst),this.blendEquation!==hr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==cs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==od&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ar&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ar&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ar&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class xu extends ra{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=Ff,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Nt=new z,Sa=new et;class An{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ld,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix3(e),this.setXY(t,Sa.x,Sa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Gr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Qt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),i=Qt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),i=Qt(i,this.array),r=Qt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),i=Qt(i,this.array),r=Qt(r,this.array),s=Qt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ld&&(e.usage=this.usage),e}}class Qf extends An{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class ep extends An{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Kn extends An{constructor(e,t,i){super(new Float32Array(e),t,i)}}let c_=0;const Cn=new Ct,_l=new mn,kr=new z,xn=new ai,As=new ai,zt=new z;class Qn extends Er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:c_++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yf(e)?ep:Qf)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Qe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,i){return Cn.makeTranslation(e,t,i),this.applyMatrix4(Cn),this}scale(e,t,i){return Cn.makeScale(e,t,i),this.applyMatrix4(Cn),this}lookAt(e){return _l.lookAt(e),_l.updateMatrix(),this.applyMatrix4(_l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(kr).negate(),this.translate(kr.x,kr.y,kr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kn(i,3))}else{for(let i=0,r=t.count;i<r;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];xn.setFromBufferAttribute(s),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const i=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];As.setFromBufferAttribute(o),this.morphTargetsRelative?(zt.addVectors(xn.min,As.min),xn.expandByPoint(zt),zt.addVectors(xn.max,As.max),xn.expandByPoint(zt)):(xn.expandByPoint(As.min),xn.expandByPoint(As.max))}xn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)zt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(zt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)zt.fromBufferAttribute(o,c),l&&(kr.fromBufferAttribute(e,c),zt.add(kr)),r=Math.max(r,i.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new An(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<i.count;U++)o[U]=new z,l[U]=new z;const c=new z,u=new z,d=new z,p=new et,m=new et,g=new et,_=new z,f=new z;function h(U,x,b){c.fromBufferAttribute(i,U),u.fromBufferAttribute(i,x),d.fromBufferAttribute(i,b),p.fromBufferAttribute(s,U),m.fromBufferAttribute(s,x),g.fromBufferAttribute(s,b),u.sub(c),d.sub(c),m.sub(p),g.sub(p);const C=1/(m.x*g.y-g.x*m.y);isFinite(C)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(d,-m.y).multiplyScalar(C),f.copy(d).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(C),o[U].add(_),o[x].add(_),o[b].add(_),l[U].add(f),l[x].add(f),l[b].add(f))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let U=0,x=E.length;U<x;++U){const b=E[U],C=b.start,G=b.count;for(let I=C,W=C+G;I<W;I+=3)h(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const y=new z,M=new z,k=new z,L=new z;function A(U){k.fromBufferAttribute(r,U),L.copy(k);const x=o[U];y.copy(x),y.sub(k.multiplyScalar(k.dot(x))).normalize(),M.crossVectors(L,x);const C=M.dot(l[U])<0?-1:1;a.setXYZW(U,y.x,y.y,y.z,C)}for(let U=0,x=E.length;U<x;++U){const b=E[U],C=b.start,G=b.count;for(let I=C,W=C+G;I<W;I+=3)A(e.getX(I+0)),A(e.getX(I+1)),A(e.getX(I+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new An(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,m=i.count;p<m;p++)i.setXYZ(p,0,0,0);const r=new z,s=new z,a=new z,o=new z,l=new z,c=new z,u=new z,d=new z;if(e)for(let p=0,m=e.count;p<m;p+=3){const g=e.getX(p+0),_=e.getX(p+1),f=e.getX(p+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,f),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,f),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let p=0,m=t.count;p<m;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,p=new c.constructor(l.length*u);let m=0,g=0;for(let _=0,f=l.length;_<f;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*u;for(let h=0;h<u;h++)p[g++]=c[m++]}return new An(p,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Qn,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,d=c.length;u<d;u++){const p=c[u],m=e(p,i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,p=c.length;d<p;d++){const m=c[d];u.push(m.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],d=s[c];for(let p=0,m=d.length;p<m;p++)u.push(d[p].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const wd=new Ct,ar=new zo,ya=new Bo,Td=new z,Ea=new z,wa=new z,Ta=new z,xl=new z,Aa=new z,Ad=new z,Ra=new z;class Gt extends mn{constructor(e=new Qn,t=new xu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Aa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],d=s[l];u!==0&&(xl.fromBufferAttribute(d,e),a?Aa.addScaledVector(xl,u):Aa.addScaledVector(xl.sub(t),u))}t.add(Aa)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ya.copy(i.boundingSphere),ya.applyMatrix4(s),ar.copy(e.ray).recast(e.near),!(ya.containsPoint(ar.origin)===!1&&(ar.intersectSphere(ya,Td)===null||ar.origin.distanceToSquared(Td)>(e.far-e.near)**2))&&(wd.copy(s).invert(),ar.copy(e.ray).applyMatrix4(wd),!(i.boundingBox!==null&&ar.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ar)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,p=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){const f=p[g],h=a[f.materialIndex],E=Math.max(f.start,m.start),y=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let M=E,k=y;M<k;M+=3){const L=o.getX(M),A=o.getX(M+1),U=o.getX(M+2);r=Ca(this,h,e,i,c,u,d,L,A,U),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=f.materialIndex,t.push(r))}}else{const g=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let f=g,h=_;f<h;f+=3){const E=o.getX(f),y=o.getX(f+1),M=o.getX(f+2);r=Ca(this,a,e,i,c,u,d,E,y,M),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){const f=p[g],h=a[f.materialIndex],E=Math.max(f.start,m.start),y=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let M=E,k=y;M<k;M+=3){const L=M,A=M+1,U=M+2;r=Ca(this,h,e,i,c,u,d,L,A,U),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=f.materialIndex,t.push(r))}}else{const g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let f=g,h=_;f<h;f+=3){const E=f,y=f+1,M=f+2;r=Ca(this,a,e,i,c,u,d,E,y,M),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}}}}function u_(n,e,t,i,r,s,a,o){let l;if(e.side===an?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===er,o),l===null)return null;Ra.copy(o),Ra.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Ra);return c<t.near||c>t.far?null:{distance:c,point:Ra.clone(),object:n}}function Ca(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,Ea),n.getVertexPosition(l,wa),n.getVertexPosition(c,Ta);const u=u_(n,e,t,i,Ea,wa,Ta,Ad);if(u){const d=new z;Un.getBarycoord(Ad,Ea,wa,Ta,d),r&&(u.uv=Un.getInterpolatedAttribute(r,o,l,c,d,new et)),s&&(u.uv1=Un.getInterpolatedAttribute(s,o,l,c,d,new et)),a&&(u.normal=Un.getInterpolatedAttribute(a,o,l,c,d,new z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const p={a:o,b:l,c,normal:new z,materialIndex:0};Un.getNormal(Ea,wa,Ta,p.normal),u.face=p,u.barycoord=d}return u}class oi extends Qn{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],d=[];let p=0,m=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Kn(c,3)),this.setAttribute("normal",new Kn(u,3)),this.setAttribute("uv",new Kn(d,2));function g(_,f,h,E,y,M,k,L,A,U,x){const b=M/A,C=k/U,G=M/2,I=k/2,W=L/2,j=A+1,X=U+1;let $=0,V=0;const ce=new z;for(let de=0;de<X;de++){const te=de*C-I;for(let he=0;he<j;he++){const Ce=he*b-G;ce[_]=Ce*E,ce[f]=te*y,ce[h]=W,c.push(ce.x,ce.y,ce.z),ce[_]=0,ce[f]=0,ce[h]=L>0?1:-1,u.push(ce.x,ce.y,ce.z),d.push(he/A),d.push(1-de/U),$+=1}}for(let de=0;de<U;de++)for(let te=0;te<A;te++){const he=p+te+j*de,Ce=p+te+j*(de+1),q=p+(te+1)+j*(de+1),ie=p+(te+1)+j*de;l.push(he,Ce,ie),l.push(Ce,q,ie),V+=6}o.addGroup(m,V,x),m+=V,p+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ps(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function en(n){const e={};for(let t=0;t<n.length;t++){const i=ps(n[t]);for(const r in i)e[r]=i[r]}return e}function d_(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function tp(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}const h_={clone:ps,merge:en};var f_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,p_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kn extends ra{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=f_,this.fragmentShader=p_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ps(e.uniforms),this.uniformsGroups=d_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class np extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=wi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const zi=new z,Rd=new et,Cd=new et;class fn extends np{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ts*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ks*2*Math.atan(Math.tan(ts*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,t){return this.getViewBounds(e,Rd,Cd),t.subVectors(Cd,Rd)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ts*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Or=-90,Br=1;class m_ extends mn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new fn(Or,Br,e,t);r.layers=this.layers,this.add(r);const s=new fn(Or,Br,e,t);s.layers=this.layers,this.add(s);const a=new fn(Or,Br,e,t);a.layers=this.layers,this.add(a);const o=new fn(Or,Br,e,t);o.layers=this.layers,this.add(o);const l=new fn(Or,Br,e,t);l.layers=this.layers,this.add(l);const c=new fn(Or,Br,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===wi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===go)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(d,p,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class ip extends on{constructor(e,t,i,r,s,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:us,super(e,t,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class v_ extends di{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ip(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:li}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new oi(5,5,5),s=new kn({name:"CubemapFromEquirect",uniforms:ps(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:an,blending:Yi});s.uniforms.tEquirect.value=t;const a=new Gt(r,s),o=t.minFilter;return t.minFilter===_r&&(t.minFilter=li),new m_(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}const Ml=new z,g_=new z,__=new Qe;class ni{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Ml.subVectors(i,t).cross(g_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Ml),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||__.getNormalMatrix(e),r=this.coplanarPoint(Ml).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const or=new Bo,Pa=new z;class Mu{constructor(e=new ni,t=new ni,i=new ni,r=new ni,s=new ni,a=new ni){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=wi){const i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],u=r[5],d=r[6],p=r[7],m=r[8],g=r[9],_=r[10],f=r[11],h=r[12],E=r[13],y=r[14],M=r[15];if(i[0].setComponents(l-s,p-c,f-m,M-h).normalize(),i[1].setComponents(l+s,p+c,f+m,M+h).normalize(),i[2].setComponents(l+a,p+u,f+g,M+E).normalize(),i[3].setComponents(l-a,p-u,f-g,M-E).normalize(),i[4].setComponents(l-o,p-d,f-_,M-y).normalize(),t===wi)i[5].setComponents(l+o,p+d,f+_,M+y).normalize();else if(t===go)i[5].setComponents(o,d,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),or.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),or.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(or)}intersectsSprite(e){return or.center.set(0,0,0),or.radius=.7071067811865476,or.applyMatrix4(e.matrixWorld),this.intersectsSphere(or)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Pa.x=r.normal.x>0?e.max.x:e.min.x,Pa.y=r.normal.y>0?e.max.y:e.min.y,Pa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Pa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function rp(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function x_(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,d=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,u),o.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const u=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,u);else{d.sort((m,g)=>m.start-g.start);let p=0;for(let m=1;m<d.length;m++){const g=d[p],_=d[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++p,d[p]=_)}d.length=p+1;for(let m=0,g=d.length;m<g;m++){const _=d[m];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}class sa extends Qn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,d=e/o,p=t/l,m=[],g=[],_=[],f=[];for(let h=0;h<u;h++){const E=h*p-a;for(let y=0;y<c;y++){const M=y*d-s;g.push(M,-E,0),_.push(0,0,1),f.push(y/o),f.push(1-h/l)}}for(let h=0;h<l;h++)for(let E=0;E<o;E++){const y=E+c*h,M=E+c*(h+1),k=E+1+c*(h+1),L=E+1+c*h;m.push(y,M,L),m.push(M,k,L)}this.setIndex(m),this.setAttribute("position",new Kn(g,3)),this.setAttribute("normal",new Kn(_,3)),this.setAttribute("uv",new Kn(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sa(e.width,e.height,e.widthSegments,e.heightSegments)}}var M_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,b_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,S_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,y_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,w_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,A_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,R_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,C_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,P_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,D_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,L_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,U_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,I_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,N_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,F_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,k_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,O_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,B_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,z_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,H_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,V_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,G_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,W_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,X_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,j_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,q_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Y_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,K_="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,J_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Q_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,e0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,t0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,n0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,i0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,o0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,l0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,c0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,u0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,d0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,h0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,f0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,p0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,m0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,_0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,x0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,M0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,b0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,S0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,T0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,C0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,P0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,U0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,I0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,F0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,O0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,B0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,V0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,G0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,W0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,X0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Y0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,K0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,J0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ex=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,nx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ix=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,rx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,sx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ax=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ox=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,cx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ux=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,fx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,px=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,_x=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const xx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ex=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Tx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ax=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Rx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Px=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Lx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ux=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ix=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ox=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,zx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Hx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Wx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,$x=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Yx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Kx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Zx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Jx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,tt={alphahash_fragment:M_,alphahash_pars_fragment:b_,alphamap_fragment:S_,alphamap_pars_fragment:y_,alphatest_fragment:E_,alphatest_pars_fragment:w_,aomap_fragment:T_,aomap_pars_fragment:A_,batching_pars_vertex:R_,batching_vertex:C_,begin_vertex:P_,beginnormal_vertex:D_,bsdfs:L_,iridescence_fragment:U_,bumpmap_pars_fragment:I_,clipping_planes_fragment:N_,clipping_planes_pars_fragment:F_,clipping_planes_pars_vertex:k_,clipping_planes_vertex:O_,color_fragment:B_,color_pars_fragment:z_,color_pars_vertex:H_,color_vertex:V_,common:G_,cube_uv_reflection_fragment:W_,defaultnormal_vertex:X_,displacementmap_pars_vertex:j_,displacementmap_vertex:q_,emissivemap_fragment:$_,emissivemap_pars_fragment:Y_,colorspace_fragment:K_,colorspace_pars_fragment:Z_,envmap_fragment:J_,envmap_common_pars_fragment:Q_,envmap_pars_fragment:e0,envmap_pars_vertex:t0,envmap_physical_pars_fragment:h0,envmap_vertex:n0,fog_vertex:i0,fog_pars_vertex:r0,fog_fragment:s0,fog_pars_fragment:a0,gradientmap_pars_fragment:o0,lightmap_pars_fragment:l0,lights_lambert_fragment:c0,lights_lambert_pars_fragment:u0,lights_pars_begin:d0,lights_toon_fragment:f0,lights_toon_pars_fragment:p0,lights_phong_fragment:m0,lights_phong_pars_fragment:v0,lights_physical_fragment:g0,lights_physical_pars_fragment:_0,lights_fragment_begin:x0,lights_fragment_maps:M0,lights_fragment_end:b0,logdepthbuf_fragment:S0,logdepthbuf_pars_fragment:y0,logdepthbuf_pars_vertex:E0,logdepthbuf_vertex:w0,map_fragment:T0,map_pars_fragment:A0,map_particle_fragment:R0,map_particle_pars_fragment:C0,metalnessmap_fragment:P0,metalnessmap_pars_fragment:D0,morphinstance_vertex:L0,morphcolor_vertex:U0,morphnormal_vertex:I0,morphtarget_pars_vertex:N0,morphtarget_vertex:F0,normal_fragment_begin:k0,normal_fragment_maps:O0,normal_pars_fragment:B0,normal_pars_vertex:z0,normal_vertex:H0,normalmap_pars_fragment:V0,clearcoat_normal_fragment_begin:G0,clearcoat_normal_fragment_maps:W0,clearcoat_pars_fragment:X0,iridescence_pars_fragment:j0,opaque_fragment:q0,packing:$0,premultiplied_alpha_fragment:Y0,project_vertex:K0,dithering_fragment:Z0,dithering_pars_fragment:J0,roughnessmap_fragment:Q0,roughnessmap_pars_fragment:ex,shadowmap_pars_fragment:tx,shadowmap_pars_vertex:nx,shadowmap_vertex:ix,shadowmask_pars_fragment:rx,skinbase_vertex:sx,skinning_pars_vertex:ax,skinning_vertex:ox,skinnormal_vertex:lx,specularmap_fragment:cx,specularmap_pars_fragment:ux,tonemapping_fragment:dx,tonemapping_pars_fragment:hx,transmission_fragment:fx,transmission_pars_fragment:px,uv_pars_fragment:mx,uv_pars_vertex:vx,uv_vertex:gx,worldpos_vertex:_x,background_vert:xx,background_frag:Mx,backgroundCube_vert:bx,backgroundCube_frag:Sx,cube_vert:yx,cube_frag:Ex,depth_vert:wx,depth_frag:Tx,distanceRGBA_vert:Ax,distanceRGBA_frag:Rx,equirect_vert:Cx,equirect_frag:Px,linedashed_vert:Dx,linedashed_frag:Lx,meshbasic_vert:Ux,meshbasic_frag:Ix,meshlambert_vert:Nx,meshlambert_frag:Fx,meshmatcap_vert:kx,meshmatcap_frag:Ox,meshnormal_vert:Bx,meshnormal_frag:zx,meshphong_vert:Hx,meshphong_frag:Vx,meshphysical_vert:Gx,meshphysical_frag:Wx,meshtoon_vert:Xx,meshtoon_frag:jx,points_vert:qx,points_frag:$x,shadow_vert:Yx,shadow_frag:Kx,sprite_vert:Zx,sprite_frag:Jx},we={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},ii={basic:{uniforms:en([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:en([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new at(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:en([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:en([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:en([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new at(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:en([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:en([we.points,we.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:en([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:en([we.common,we.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:en([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:en([we.sprite,we.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:en([we.common,we.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:en([we.lights,we.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};ii.physical={uniforms:en([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};const Da={r:0,b:0,g:0},lr=new Ci,Qx=new Ct;function eM(n,e,t,i,r,s,a){const o=new at(0);let l=s===!0?0:1,c,u,d=null,p=0,m=null;function g(E){let y=E.isScene===!0?E.background:null;return y&&y.isTexture&&(y=(E.backgroundBlurriness>0?t:e).get(y)),y}function _(E){let y=!1;const M=g(E);M===null?h(o,l):M&&M.isColor&&(h(M,1),y=!0);const k=n.xr.getEnvironmentBlendMode();k==="additive"?i.buffers.color.setClear(0,0,0,1,a):k==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function f(E,y){const M=g(y);M&&(M.isCubeTexture||M.mapping===ko)?(u===void 0&&(u=new Gt(new oi(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:ps(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(k,L,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),lr.copy(y.backgroundRotation),lr.x*=-1,lr.y*=-1,lr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Qx.makeRotationFromEuler(lr)),u.material.toneMapped=ot.getTransfer(M.colorSpace)!==vt,(d!==M||p!==M.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,d=M,p=M.version,m=n.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Gt(new sa(2,2),new kn({name:"BackgroundMaterial",uniforms:ps(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:er,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ot.getTransfer(M.colorSpace)!==vt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||p!==M.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,d=M,p=M.version,m=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function h(E,y){E.getRGB(Da,tp(n)),i.buffers.color.setClear(Da.r,Da.g,Da.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(E,y=1){o.set(E),l=y,h(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,h(o,l)},render:_,addToRenderList:f}}function tM(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=p(null);let s=r,a=!1;function o(b,C,G,I,W){let j=!1;const X=d(I,G,C);s!==X&&(s=X,c(s.object)),j=m(b,I,G,W),j&&g(b,I,G,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,M(b,C,G,I),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function d(b,C,G){const I=G.wireframe===!0;let W=i[b.id];W===void 0&&(W={},i[b.id]=W);let j=W[C.id];j===void 0&&(j={},W[C.id]=j);let X=j[I];return X===void 0&&(X=p(l()),j[I]=X),X}function p(b){const C=[],G=[],I=[];for(let W=0;W<t;W++)C[W]=0,G[W]=0,I[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:G,attributeDivisors:I,object:b,attributes:{},index:null}}function m(b,C,G,I){const W=s.attributes,j=C.attributes;let X=0;const $=G.getAttributes();for(const V in $)if($[V].location>=0){const de=W[V];let te=j[V];if(te===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(te=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(te=b.instanceColor)),de===void 0||de.attribute!==te||te&&de.data!==te.data)return!0;X++}return s.attributesNum!==X||s.index!==I}function g(b,C,G,I){const W={},j=C.attributes;let X=0;const $=G.getAttributes();for(const V in $)if($[V].location>=0){let de=j[V];de===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(de=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(de=b.instanceColor));const te={};te.attribute=de,de&&de.data&&(te.data=de.data),W[V]=te,X++}s.attributes=W,s.attributesNum=X,s.index=I}function _(){const b=s.newAttributes;for(let C=0,G=b.length;C<G;C++)b[C]=0}function f(b){h(b,0)}function h(b,C){const G=s.newAttributes,I=s.enabledAttributes,W=s.attributeDivisors;G[b]=1,I[b]===0&&(n.enableVertexAttribArray(b),I[b]=1),W[b]!==C&&(n.vertexAttribDivisor(b,C),W[b]=C)}function E(){const b=s.newAttributes,C=s.enabledAttributes;for(let G=0,I=C.length;G<I;G++)C[G]!==b[G]&&(n.disableVertexAttribArray(G),C[G]=0)}function y(b,C,G,I,W,j,X){X===!0?n.vertexAttribIPointer(b,C,G,W,j):n.vertexAttribPointer(b,C,G,I,W,j)}function M(b,C,G,I){_();const W=I.attributes,j=G.getAttributes(),X=C.defaultAttributeValues;for(const $ in j){const V=j[$];if(V.location>=0){let ce=W[$];if(ce===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(ce=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(ce=b.instanceColor)),ce!==void 0){const de=ce.normalized,te=ce.itemSize,he=e.get(ce);if(he===void 0)continue;const Ce=he.buffer,q=he.type,ie=he.bytesPerElement,ye=q===n.INT||q===n.UNSIGNED_INT||ce.gpuType===uu;if(ce.isInterleavedBufferAttribute){const ve=ce.data,Ue=ve.stride,Be=ce.offset;if(ve.isInstancedInterleavedBuffer){for(let fe=0;fe<V.locationSize;fe++)h(V.location+fe,ve.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let fe=0;fe<V.locationSize;fe++)f(V.location+fe);n.bindBuffer(n.ARRAY_BUFFER,Ce);for(let fe=0;fe<V.locationSize;fe++)y(V.location+fe,te/V.locationSize,q,de,Ue*ie,(Be+te/V.locationSize*fe)*ie,ye)}else{if(ce.isInstancedBufferAttribute){for(let ve=0;ve<V.locationSize;ve++)h(V.location+ve,ce.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let ve=0;ve<V.locationSize;ve++)f(V.location+ve);n.bindBuffer(n.ARRAY_BUFFER,Ce);for(let ve=0;ve<V.locationSize;ve++)y(V.location+ve,te/V.locationSize,q,de,te*ie,te/V.locationSize*ve*ie,ye)}}else if(X!==void 0){const de=X[$];if(de!==void 0)switch(de.length){case 2:n.vertexAttrib2fv(V.location,de);break;case 3:n.vertexAttrib3fv(V.location,de);break;case 4:n.vertexAttrib4fv(V.location,de);break;default:n.vertexAttrib1fv(V.location,de)}}}}E()}function k(){U();for(const b in i){const C=i[b];for(const G in C){const I=C[G];for(const W in I)u(I[W].object),delete I[W];delete C[G]}delete i[b]}}function L(b){if(i[b.id]===void 0)return;const C=i[b.id];for(const G in C){const I=C[G];for(const W in I)u(I[W].object),delete I[W];delete C[G]}delete i[b.id]}function A(b){for(const C in i){const G=i[C];if(G[b.id]===void 0)continue;const I=G[b.id];for(const W in I)u(I[W].object),delete I[W];delete G[b.id]}}function U(){x(),a=!0,s!==r&&(s=r,c(s.object))}function x(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:U,resetDefaultState:x,dispose:k,releaseStatesOfGeometry:L,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:f,disableUnusedAttributes:E}}function nM(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function a(c,u,d){d!==0&&(n.drawArraysInstanced(i,c,u,d),t.update(u,i,d))}function o(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let m=0;for(let g=0;g<d;g++)m+=u[g];t.update(m,i,1)}function l(c,u,d,p){if(d===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)a(c[g],u[g],p[g]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,u,0,p,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_]*p[_];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function iM(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(A){return!(A!==Fn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const U=A===Sr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Ri&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Yn&&!U)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),k=g>0,L=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:f,maxAttributes:h,maxVertexUniforms:E,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:k,maxSamples:L}}function rM(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new ni,o=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){const m=d.length!==0||p||i!==0||r;return r=p,i=d.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,p){t=u(d,p,0)},this.setState=function(d,p,m){const g=d.clippingPlanes,_=d.clipIntersection,f=d.clipShadows,h=n.get(d);if(!r||g===null||g.length===0||s&&!f)s?u(null):c();else{const E=s?0:i,y=E*4;let M=h.clippingState||null;l.value=M,M=u(g,p,y,m);for(let k=0;k!==y;++k)M[k]=t[k];h.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,p,m,g){const _=d!==null?d.length:0;let f=null;if(_!==0){if(f=l.value,g!==!0||f===null){const h=m+_*4,E=p.matrixWorldInverse;o.getNormalMatrix(E),(f===null||f.length<h)&&(f=new Float32Array(h));for(let y=0,M=m;y!==_;++y,M+=4)a.copy(d[y]).applyMatrix4(E,o),a.normal.toArray(f,M),f[M+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,f}}function sM(n){let e=new WeakMap;function t(a,o){return o===ac?a.mapping=us:o===oc&&(a.mapping=ds),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===ac||o===oc)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new v_(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class sp extends np{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const qr=4,Pd=[.125,.215,.35,.446,.526,.582],fr=20,bl=new sp,Dd=new at;let Sl=null,yl=0,El=0,wl=!1;const ur=(1+Math.sqrt(5))/2,zr=1/ur,Ld=[new z(-ur,zr,0),new z(ur,zr,0),new z(-zr,0,ur),new z(zr,0,ur),new z(0,ur,-zr),new z(0,ur,zr),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)];class Ud{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Sl=this._renderer.getRenderTarget(),yl=this._renderer.getActiveCubeFace(),El=this._renderer.getActiveMipmapLevel(),wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Sl,yl,El),this._renderer.xr.enabled=wl,e.scissorTest=!1,La(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===us||e.mapping===ds?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Sl=this._renderer.getRenderTarget(),yl=this._renderer.getActiveCubeFace(),El=this._renderer.getActiveMipmapLevel(),wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:li,minFilter:li,generateMipmaps:!1,type:Sr,format:Fn,colorSpace:gs,depthBuffer:!1},r=Id(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Id(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=aM(s)),this._blurMaterial=oM(s,e,t)}return r}_compileMaterial(e){const t=new Gt(this._lodPlanes[0],e);this._renderer.compile(t,bl)}_sceneToCubeUV(e,t,i,r){const o=new fn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(Dd),u.toneMapping=Ki,u.autoClear=!1;const m=new xu({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),g=new Gt(new oi,m);let _=!1;const f=e.background;f?f.isColor&&(m.color.copy(f),e.background=null,_=!0):(m.color.copy(Dd),_=!0);for(let h=0;h<6;h++){const E=h%3;E===0?(o.up.set(0,l[h],0),o.lookAt(c[h],0,0)):E===1?(o.up.set(0,0,l[h]),o.lookAt(0,c[h],0)):(o.up.set(0,l[h],0),o.lookAt(0,0,c[h]));const y=this._cubeSize;La(r,E*y,h>2?y:0,y,y),u.setRenderTarget(r),_&&u.render(g,o),u.render(e,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=f}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===us||e.mapping===ds;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nd());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Gt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;La(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,bl)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Ld[(r-s-1)%Ld.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new Gt(this._lodPlanes[r],c),p=c.uniforms,m=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*fr-1),_=s/g,f=isFinite(s)?1+Math.floor(u*_):fr;f>fr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${fr}`);const h=[];let E=0;for(let A=0;A<fr;++A){const U=A/_,x=Math.exp(-U*U/2);h.push(x),A===0?E+=x:A<f&&(E+=2*x)}for(let A=0;A<h.length;A++)h[A]=h[A]/E;p.envMap.value=e.texture,p.samples.value=f,p.weights.value=h,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:y}=this;p.dTheta.value=g,p.mipInt.value=y-i;const M=this._sizeLods[r],k=3*M*(r>y-qr?r-y+qr:0),L=4*(this._cubeSize-M);La(t,k,L,3*M,2*M),l.setRenderTarget(t),l.render(d,bl)}}function aM(n){const e=[],t=[],i=[];let r=n;const s=n-qr+1+Pd.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let l=1/o;a>n-qr?l=Pd[a-n+qr-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,d=1+c,p=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,g=6,_=3,f=2,h=1,E=new Float32Array(_*g*m),y=new Float32Array(f*g*m),M=new Float32Array(h*g*m);for(let L=0;L<m;L++){const A=L%3*2/3-1,U=L>2?0:-1,x=[A,U,0,A+2/3,U,0,A+2/3,U+1,0,A,U,0,A+2/3,U+1,0,A,U+1,0];E.set(x,_*g*L),y.set(p,f*g*L);const b=[L,L,L,L,L,L];M.set(b,h*g*L)}const k=new Qn;k.setAttribute("position",new An(E,_)),k.setAttribute("uv",new An(y,f)),k.setAttribute("faceIndex",new An(M,h)),e.push(k),r>qr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Id(n,e,t){const i=new di(n,e,t);return i.texture.mapping=ko,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function La(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function oM(n,e,t){const i=new Float32Array(fr),r=new z(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:fr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:bu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Nd(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Fd(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function bu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function lM(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===ac||l===oc,u=l===us||l===ds;if(c||u){let d=e.get(o);const p=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new Ud(n)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const m=o.image;return c&&m&&m.height>0||u&&m&&r(m)?(t===null&&(t=new Ud(n)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function r(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function cM(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Is("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function uM(n,e,t,i){const r={},s=new WeakMap;function a(d){const p=d.target;p.index!==null&&e.remove(p.index);for(const g in p.attributes)e.remove(p.attributes[g]);for(const g in p.morphAttributes){const _=p.morphAttributes[g];for(let f=0,h=_.length;f<h;f++)e.remove(_[f])}p.removeEventListener("dispose",a),delete r[p.id];const m=s.get(p);m&&(e.remove(m),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(d,p){return r[p.id]===!0||(p.addEventListener("dispose",a),r[p.id]=!0,t.memory.geometries++),p}function l(d){const p=d.attributes;for(const g in p)e.update(p[g],n.ARRAY_BUFFER);const m=d.morphAttributes;for(const g in m){const _=m[g];for(let f=0,h=_.length;f<h;f++)e.update(_[f],n.ARRAY_BUFFER)}}function c(d){const p=[],m=d.index,g=d.attributes.position;let _=0;if(m!==null){const E=m.array;_=m.version;for(let y=0,M=E.length;y<M;y+=3){const k=E[y+0],L=E[y+1],A=E[y+2];p.push(k,L,L,A,A,k)}}else if(g!==void 0){const E=g.array;_=g.version;for(let y=0,M=E.length/3-1;y<M;y+=3){const k=y+0,L=y+1,A=y+2;p.push(k,L,L,A,A,k)}}else return;const f=new(Yf(p)?ep:Qf)(p,1);f.version=_;const h=s.get(d);h&&e.remove(h),s.set(d,f)}function u(d){const p=s.get(d);if(p){const m=d.index;m!==null&&p.version<m.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function dM(n,e,t){let i;function r(p){i=p}let s,a;function o(p){s=p.type,a=p.bytesPerElement}function l(p,m){n.drawElements(i,m,s,p*a),t.update(m,i,1)}function c(p,m,g){g!==0&&(n.drawElementsInstanced(i,m,s,p*a,g),t.update(m,i,g))}function u(p,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,p,0,g);let f=0;for(let h=0;h<g;h++)f+=m[h];t.update(f,i,1)}function d(p,m,g,_){if(g===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let h=0;h<p.length;h++)c(p[h]/a,m[h],_[h]);else{f.multiDrawElementsInstancedWEBGL(i,m,0,s,p,0,_,0,g);let h=0;for(let E=0;E<g;E++)h+=m[E]*_[E];t.update(h,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function hM(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function fM(n,e,t){const i=new WeakMap,r=new It;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let p=i.get(o);if(p===void 0||p.count!==d){let b=function(){U.dispose(),i.delete(o),o.removeEventListener("dispose",b)};var m=b;p!==void 0&&p.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],E=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),f===!0&&(M=3);let k=o.attributes.position.count*M,L=1;k>e.maxTextureSize&&(L=Math.ceil(k/e.maxTextureSize),k=e.maxTextureSize);const A=new Float32Array(k*L*4*d),U=new Zf(A,k,L,d);U.type=Yn,U.needsUpdate=!0;const x=M*4;for(let C=0;C<d;C++){const G=h[C],I=E[C],W=y[C],j=k*L*4*C;for(let X=0;X<G.count;X++){const $=X*x;g===!0&&(r.fromBufferAttribute(G,X),A[j+$+0]=r.x,A[j+$+1]=r.y,A[j+$+2]=r.z,A[j+$+3]=0),_===!0&&(r.fromBufferAttribute(I,X),A[j+$+4]=r.x,A[j+$+5]=r.y,A[j+$+6]=r.z,A[j+$+7]=0),f===!0&&(r.fromBufferAttribute(W,X),A[j+$+8]=r.x,A[j+$+9]=r.y,A[j+$+10]=r.z,A[j+$+11]=W.itemSize===4?r.w:1)}}p={count:d,texture:U,size:new et(k,L)},i.set(o,p),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let f=0;f<c.length;f++)g+=c[f];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:s}}function pM(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return d}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}class Su extends on{constructor(e,t,i,r,s,a,o,l,c,u=es){if(u!==es&&u!==fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===es&&(i=tr),i===void 0&&u===fs&&(i=hs),super(null,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Kt,this.minFilter=l!==void 0?l:Kt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const ap=new on,kd=new Su(1,1),op=new Zf,lp=new e_,cp=new ip,Od=[],Bd=[],zd=new Float32Array(16),Hd=new Float32Array(9),Vd=new Float32Array(4);function xs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Od[r];if(s===void 0&&(s=new Float32Array(r),Od[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ot(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ho(n,e){let t=Bd[e];t===void 0&&(t=new Int32Array(e),Bd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function mM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function vM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2fv(this.addr,e),Ot(t,e)}}function gM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;n.uniform3fv(this.addr,e),Ot(t,e)}}function _M(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4fv(this.addr,e),Ot(t,e)}}function xM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(kt(t,i))return;Vd.set(i),n.uniformMatrix2fv(this.addr,!1,Vd),Ot(t,i)}}function MM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(kt(t,i))return;Hd.set(i),n.uniformMatrix3fv(this.addr,!1,Hd),Ot(t,i)}}function bM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(kt(t,i))return;zd.set(i),n.uniformMatrix4fv(this.addr,!1,zd),Ot(t,i)}}function SM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function yM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2iv(this.addr,e),Ot(t,e)}}function EM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3iv(this.addr,e),Ot(t,e)}}function wM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4iv(this.addr,e),Ot(t,e)}}function TM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function AM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2uiv(this.addr,e),Ot(t,e)}}function RM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3uiv(this.addr,e),Ot(t,e)}}function CM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4uiv(this.addr,e),Ot(t,e)}}function PM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(kd.compareFunction=qf,s=kd):s=ap,t.setTexture2D(e||s,r)}function DM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||lp,r)}function LM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||cp,r)}function UM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||op,r)}function IM(n){switch(n){case 5126:return mM;case 35664:return vM;case 35665:return gM;case 35666:return _M;case 35674:return xM;case 35675:return MM;case 35676:return bM;case 5124:case 35670:return SM;case 35667:case 35671:return yM;case 35668:case 35672:return EM;case 35669:case 35673:return wM;case 5125:return TM;case 36294:return AM;case 36295:return RM;case 36296:return CM;case 35678:case 36198:case 36298:case 36306:case 35682:return PM;case 35679:case 36299:case 36307:return DM;case 35680:case 36300:case 36308:case 36293:return LM;case 36289:case 36303:case 36311:case 36292:return UM}}function NM(n,e){n.uniform1fv(this.addr,e)}function FM(n,e){const t=xs(e,this.size,2);n.uniform2fv(this.addr,t)}function kM(n,e){const t=xs(e,this.size,3);n.uniform3fv(this.addr,t)}function OM(n,e){const t=xs(e,this.size,4);n.uniform4fv(this.addr,t)}function BM(n,e){const t=xs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function zM(n,e){const t=xs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function HM(n,e){const t=xs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function VM(n,e){n.uniform1iv(this.addr,e)}function GM(n,e){n.uniform2iv(this.addr,e)}function WM(n,e){n.uniform3iv(this.addr,e)}function XM(n,e){n.uniform4iv(this.addr,e)}function jM(n,e){n.uniform1uiv(this.addr,e)}function qM(n,e){n.uniform2uiv(this.addr,e)}function $M(n,e){n.uniform3uiv(this.addr,e)}function YM(n,e){n.uniform4uiv(this.addr,e)}function KM(n,e,t){const i=this.cache,r=e.length,s=Ho(t,r);kt(i,s)||(n.uniform1iv(this.addr,s),Ot(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||ap,s[a])}function ZM(n,e,t){const i=this.cache,r=e.length,s=Ho(t,r);kt(i,s)||(n.uniform1iv(this.addr,s),Ot(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||lp,s[a])}function JM(n,e,t){const i=this.cache,r=e.length,s=Ho(t,r);kt(i,s)||(n.uniform1iv(this.addr,s),Ot(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||cp,s[a])}function QM(n,e,t){const i=this.cache,r=e.length,s=Ho(t,r);kt(i,s)||(n.uniform1iv(this.addr,s),Ot(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||op,s[a])}function eb(n){switch(n){case 5126:return NM;case 35664:return FM;case 35665:return kM;case 35666:return OM;case 35674:return BM;case 35675:return zM;case 35676:return HM;case 5124:case 35670:return VM;case 35667:case 35671:return GM;case 35668:case 35672:return WM;case 35669:case 35673:return XM;case 5125:return jM;case 36294:return qM;case 36295:return $M;case 36296:return YM;case 35678:case 36198:case 36298:case 36306:case 35682:return KM;case 35679:case 36299:case 36307:return ZM;case 35680:case 36300:case 36308:case 36293:return JM;case 36289:case 36303:case 36311:case 36292:return QM}}class tb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=IM(t.type)}}class nb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=eb(t.type)}}class ib{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const Tl=/(\w+)(\])?(\[|\.)?/g;function Gd(n,e){n.seq.push(e),n.map[e.id]=e}function rb(n,e,t){const i=n.name,r=i.length;for(Tl.lastIndex=0;;){const s=Tl.exec(i),a=Tl.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Gd(t,c===void 0?new tb(o,n,e):new nb(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new ib(o),Gd(t,d)),t=d}}}class eo{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);rb(s,a,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function Wd(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const sb=37297;let ab=0;function ob(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Xd=new Qe;function lb(n){ot._getMatrix(Xd,ot.workingColorSpace,n);const e=`mat3( ${Xd.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(n)){case Oo:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function jd(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+ob(n.getShaderSource(e),a)}else return r}function cb(n,e){const t=lb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ub(n,e){let t;switch(e){case dg:t="Linear";break;case hg:t="Reinhard";break;case fg:t="Cineon";break;case pg:t="ACESFilmic";break;case vg:t="AgX";break;case gg:t="Neutral";break;case mg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ua=new z;function db(){ot.getLuminanceCoefficients(Ua);const n=Ua.x.toFixed(4),e=Ua.y.toFixed(4),t=Ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ns).join(`
`)}function fb(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function pb(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ns(n){return n!==""}function qd(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $d(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const mb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fc(n){return n.replace(mb,gb)}const vb=new Map;function gb(n,e){let t=tt[e];if(t===void 0){const i=vb.get(e);if(i!==void 0)t=tt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Fc(t)}const _b=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yd(n){return n.replace(_b,xb)}function xb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Kd(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Mb(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Nf?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Wv?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Si&&(e="SHADOWMAP_TYPE_VSM"),e}function bb(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case us:case ds:e="ENVMAP_TYPE_CUBE";break;case ko:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Sb(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ds:e="ENVMAP_MODE_REFRACTION";break}return e}function yb(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ff:e="ENVMAP_BLENDING_MULTIPLY";break;case cg:e="ENVMAP_BLENDING_MIX";break;case ug:e="ENVMAP_BLENDING_ADD";break}return e}function Eb(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function wb(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Mb(t),c=bb(t),u=Sb(t),d=yb(t),p=Eb(t),m=hb(t),g=fb(s),_=r.createProgram();let f,h,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ns).join(`
`),f.length>0&&(f+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ns).join(`
`),h.length>0&&(h+=`
`)):(f=[Kd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ns).join(`
`),h=[Kd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ki?"#define TONE_MAPPING":"",t.toneMapping!==Ki?tt.tonemapping_pars_fragment:"",t.toneMapping!==Ki?ub("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,cb("linearToOutputTexel",t.outputColorSpace),db(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ns).join(`
`)),a=Fc(a),a=qd(a,t),a=$d(a,t),o=Fc(o),o=qd(o,t),o=$d(o,t),a=Yd(a),o=Yd(o),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,h=["#define varying in",t.glslVersion===jr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const y=E+f+a,M=E+h+o,k=Wd(r,r.VERTEX_SHADER,y),L=Wd(r,r.FRAGMENT_SHADER,M);r.attachShader(_,k),r.attachShader(_,L),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function A(C){if(n.debug.checkShaderErrors){const G=r.getProgramInfoLog(_).trim(),I=r.getShaderInfoLog(k).trim(),W=r.getShaderInfoLog(L).trim();let j=!0,X=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,k,L);else{const $=jd(r,k,"vertex"),V=jd(r,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+G+`
`+$+`
`+V)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(I===""||W==="")&&(X=!1);X&&(C.diagnostics={runnable:j,programLog:G,vertexShader:{log:I,prefix:f},fragmentShader:{log:W,prefix:h}})}r.deleteShader(k),r.deleteShader(L),U=new eo(r,_),x=pb(r,_)}let U;this.getUniforms=function(){return U===void 0&&A(this),U};let x;this.getAttributes=function(){return x===void 0&&A(this),x};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(_,sb)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ab++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=k,this.fragmentShader=L,this}let Tb=0;class Ab{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Rb(e),t.set(e,i)),i}}class Rb{constructor(e){this.id=Tb++,this.code=e,this.usedTimes=0}}function Cb(n,e,t,i,r,s,a){const o=new _u,l=new Ab,c=new Set,u=[],d=r.logarithmicDepthBuffer,p=r.vertexTextures;let m=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return c.add(x),x===0?"uv":`uv${x}`}function f(x,b,C,G,I){const W=G.fog,j=I.geometry,X=x.isMeshStandardMaterial?G.environment:null,$=(x.isMeshStandardMaterial?t:e).get(x.envMap||X),V=$&&$.mapping===ko?$.image.height:null,ce=g[x.type];x.precision!==null&&(m=r.getMaxPrecision(x.precision),m!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",m,"instead."));const de=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,te=de!==void 0?de.length:0;let he=0;j.morphAttributes.position!==void 0&&(he=1),j.morphAttributes.normal!==void 0&&(he=2),j.morphAttributes.color!==void 0&&(he=3);let Ce,q,ie,ye;if(ce){const pt=ii[ce];Ce=pt.vertexShader,q=pt.fragmentShader}else Ce=x.vertexShader,q=x.fragmentShader,l.update(x),ie=l.getVertexShaderID(x),ye=l.getFragmentShaderID(x);const ve=n.getRenderTarget(),Ue=n.state.buffers.depth.getReversed(),Be=I.isInstancedMesh===!0,fe=I.isBatchedMesh===!0,Te=!!x.map,Pe=!!x.matcap,ke=!!$,N=!!x.aoMap,dt=!!x.lightMap,je=!!x.bumpMap,Xe=!!x.normalMap,Oe=!!x.displacementMap,Ze=!!x.emissiveMap,Fe=!!x.metalnessMap,R=!!x.roughnessMap,S=x.anisotropy>0,H=x.clearcoat>0,re=x.dispersion>0,le=x.iridescence>0,ee=x.sheen>0,De=x.transmission>0,Q=S&&!!x.anisotropyMap,Z=H&&!!x.clearcoatMap,Ne=H&&!!x.clearcoatNormalMap,oe=H&&!!x.clearcoatRoughnessMap,Me=le&&!!x.iridescenceMap,Le=le&&!!x.iridescenceThicknessMap,Ie=ee&&!!x.sheenColorMap,Ee=ee&&!!x.sheenRoughnessMap,We=!!x.specularMap,Ye=!!x.specularColorMap,ct=!!x.specularIntensityMap,F=De&&!!x.transmissionMap,be=De&&!!x.thicknessMap,J=!!x.gradientMap,ue=!!x.alphaMap,ne=x.alphaTest>0,Se=!!x.alphaHash,$e=!!x.extensions;let Mt=Ki;x.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(Mt=n.toneMapping);const Bt={shaderID:ce,shaderType:x.type,shaderName:x.name,vertexShader:Ce,fragmentShader:q,defines:x.defines,customVertexShaderID:ie,customFragmentShaderID:ye,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:m,batching:fe,batchingColor:fe&&I._colorsTexture!==null,instancing:Be,instancingColor:Be&&I.instanceColor!==null,instancingMorph:Be&&I.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ve===null?n.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:gs,alphaToCoverage:!!x.alphaToCoverage,map:Te,matcap:Pe,envMap:ke,envMapMode:ke&&$.mapping,envMapCubeUVHeight:V,aoMap:N,lightMap:dt,bumpMap:je,normalMap:Xe,displacementMap:p&&Oe,emissiveMap:Ze,normalMapObjectSpace:Xe&&x.normalMapType===Sg,normalMapTangentSpace:Xe&&x.normalMapType===bg,metalnessMap:Fe,roughnessMap:R,anisotropy:S,anisotropyMap:Q,clearcoat:H,clearcoatMap:Z,clearcoatNormalMap:Ne,clearcoatRoughnessMap:oe,dispersion:re,iridescence:le,iridescenceMap:Me,iridescenceThicknessMap:Le,sheen:ee,sheenColorMap:Ie,sheenRoughnessMap:Ee,specularMap:We,specularColorMap:Ye,specularIntensityMap:ct,transmission:De,transmissionMap:F,thicknessMap:be,gradientMap:J,opaque:x.transparent===!1&&x.blending===Qr&&x.alphaToCoverage===!1,alphaMap:ue,alphaTest:ne,alphaHash:Se,combine:x.combine,mapUv:Te&&_(x.map.channel),aoMapUv:N&&_(x.aoMap.channel),lightMapUv:dt&&_(x.lightMap.channel),bumpMapUv:je&&_(x.bumpMap.channel),normalMapUv:Xe&&_(x.normalMap.channel),displacementMapUv:Oe&&_(x.displacementMap.channel),emissiveMapUv:Ze&&_(x.emissiveMap.channel),metalnessMapUv:Fe&&_(x.metalnessMap.channel),roughnessMapUv:R&&_(x.roughnessMap.channel),anisotropyMapUv:Q&&_(x.anisotropyMap.channel),clearcoatMapUv:Z&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:Ne&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&_(x.sheenRoughnessMap.channel),specularMapUv:We&&_(x.specularMap.channel),specularColorMapUv:Ye&&_(x.specularColorMap.channel),specularIntensityMapUv:ct&&_(x.specularIntensityMap.channel),transmissionMapUv:F&&_(x.transmissionMap.channel),thicknessMapUv:be&&_(x.thicknessMap.channel),alphaMapUv:ue&&_(x.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Xe||S),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!j.attributes.uv&&(Te||ue),fog:!!W,useFog:x.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ue,skinning:I.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:he,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Mt,decodeVideoTexture:Te&&x.map.isVideoTexture===!0&&ot.getTransfer(x.map.colorSpace)===vt,decodeVideoTextureEmissive:Ze&&x.emissiveMap.isVideoTexture===!0&&ot.getTransfer(x.emissiveMap.colorSpace)===vt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===si,flipSided:x.side===an,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:$e&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&x.extensions.multiDraw===!0||fe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Bt.vertexUv1s=c.has(1),Bt.vertexUv2s=c.has(2),Bt.vertexUv3s=c.has(3),c.clear(),Bt}function h(x){const b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(const C in x.defines)b.push(C),b.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(E(b,x),y(b,x),b.push(n.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function E(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapCubeUVHeight),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.morphAttributeCount),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function y(x,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),x.push(o.mask)}function M(x){const b=g[x.type];let C;if(b){const G=ii[b];C=h_.clone(G.uniforms)}else C=x.uniforms;return C}function k(x,b){let C;for(let G=0,I=u.length;G<I;G++){const W=u[G];if(W.cacheKey===b){C=W,++C.usedTimes;break}}return C===void 0&&(C=new wb(n,b,x,s),u.push(C)),C}function L(x){if(--x.usedTimes===0){const b=u.indexOf(x);u[b]=u[u.length-1],u.pop(),x.destroy()}}function A(x){l.remove(x)}function U(){l.dispose()}return{getParameters:f,getProgramCacheKey:h,getUniforms:M,acquireProgram:k,releaseProgram:L,releaseShaderCache:A,programs:u,dispose:U}}function Pb(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Db(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Zd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Jd(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(d,p,m,g,_,f){let h=n[e];return h===void 0?(h={id:d.id,object:d,geometry:p,material:m,groupOrder:g,renderOrder:d.renderOrder,z:_,group:f},n[e]=h):(h.id=d.id,h.object=d,h.geometry=p,h.material=m,h.groupOrder=g,h.renderOrder=d.renderOrder,h.z=_,h.group=f),e++,h}function o(d,p,m,g,_,f){const h=a(d,p,m,g,_,f);m.transmission>0?i.push(h):m.transparent===!0?r.push(h):t.push(h)}function l(d,p,m,g,_,f){const h=a(d,p,m,g,_,f);m.transmission>0?i.unshift(h):m.transparent===!0?r.unshift(h):t.unshift(h)}function c(d,p){t.length>1&&t.sort(d||Db),i.length>1&&i.sort(p||Zd),r.length>1&&r.sort(p||Zd)}function u(){for(let d=e,p=n.length;d<p;d++){const m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function Lb(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new Jd,n.set(i,[a])):r>=s.length?(a=new Jd,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ub(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new at};break;case"SpotLight":t={position:new z,direction:new z,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new at,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new at,groundColor:new at};break;case"RectAreaLight":t={color:new at,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function Ib(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Nb=0;function Fb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function kb(n){const e=new Ub,t=Ib(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);const r=new z,s=new Ct,a=new Ct;function o(c){let u=0,d=0,p=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let m=0,g=0,_=0,f=0,h=0,E=0,y=0,M=0,k=0,L=0,A=0;c.sort(Fb);for(let x=0,b=c.length;x<b;x++){const C=c[x],G=C.color,I=C.intensity,W=C.distance,j=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=G.r*I,d+=G.g*I,p+=G.b*I;else if(C.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(C.sh.coefficients[X],I);A++}else if(C.isDirectionalLight){const X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const $=C.shadow,V=t.get(C);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,i.directionalShadow[m]=V,i.directionalShadowMap[m]=j,i.directionalShadowMatrix[m]=C.shadow.matrix,E++}i.directional[m]=X,m++}else if(C.isSpotLight){const X=e.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(G).multiplyScalar(I),X.distance=W,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,i.spot[_]=X;const $=C.shadow;if(C.map&&(i.spotLightMap[k]=C.map,k++,$.updateMatrices(C),C.castShadow&&L++),i.spotLightMatrix[_]=$.matrix,C.castShadow){const V=t.get(C);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,i.spotShadow[_]=V,i.spotShadowMap[_]=j,M++}_++}else if(C.isRectAreaLight){const X=e.get(C);X.color.copy(G).multiplyScalar(I),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),i.rectArea[f]=X,f++}else if(C.isPointLight){const X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){const $=C.shadow,V=t.get(C);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,V.shadowCameraNear=$.camera.near,V.shadowCameraFar=$.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=j,i.pointShadowMatrix[g]=C.shadow.matrix,y++}i.point[g]=X,g++}else if(C.isHemisphereLight){const X=e.get(C);X.skyColor.copy(C.color).multiplyScalar(I),X.groundColor.copy(C.groundColor).multiplyScalar(I),i.hemi[h]=X,h++}}f>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=p;const U=i.hash;(U.directionalLength!==m||U.pointLength!==g||U.spotLength!==_||U.rectAreaLength!==f||U.hemiLength!==h||U.numDirectionalShadows!==E||U.numPointShadows!==y||U.numSpotShadows!==M||U.numSpotMaps!==k||U.numLightProbes!==A)&&(i.directional.length=m,i.spot.length=_,i.rectArea.length=f,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=M+k-L,i.spotLightMap.length=k,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=A,U.directionalLength=m,U.pointLength=g,U.spotLength=_,U.rectAreaLength=f,U.hemiLength=h,U.numDirectionalShadows=E,U.numPointShadows=y,U.numSpotShadows=M,U.numSpotMaps=k,U.numLightProbes=A,i.version=Nb++)}function l(c,u){let d=0,p=0,m=0,g=0,_=0;const f=u.matrixWorldInverse;for(let h=0,E=c.length;h<E;h++){const y=c[h];if(y.isDirectionalLight){const M=i.directional[d];M.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(f),d++}else if(y.isSpotLight){const M=i.spot[m];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(f),M.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(f),m++}else if(y.isRectAreaLight){const M=i.rectArea[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(f),a.identity(),s.copy(y.matrixWorld),s.premultiply(f),a.extractRotation(s),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const M=i.point[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(f),p++}else if(y.isHemisphereLight){const M=i.hemi[_];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(f),_++}}}return{setup:o,setupView:l,state:i}}function Qd(n){const e=new kb(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Ob(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Qd(n),e.set(r,[o])):s>=a.length?(o=new Qd(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}class Bb extends ra{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=xg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class zb extends ra{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Hb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Gb(n,e,t){let i=new Mu;const r=new et,s=new et,a=new It,o=new Bb({depthPacking:Mg}),l=new zb,c={},u=t.maxTextureSize,d={[er]:an,[an]:er,[si]:si},p=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:Hb,fragmentShader:Vb}),m=p.clone();m.defines.HORIZONTAL_PASS=1;const g=new Qn;g.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Gt(g,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nf;let h=this.type;this.render=function(L,A,U){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||L.length===0)return;const x=n.getRenderTarget(),b=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),G=n.state;G.setBlending(Yi),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const I=h!==Si&&this.type===Si,W=h===Si&&this.type!==Si;for(let j=0,X=L.length;j<X;j++){const $=L[j],V=$.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);const ce=V.getFrameExtents();if(r.multiply(ce),s.copy(V.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ce.x),r.x=s.x*ce.x,V.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ce.y),r.y=s.y*ce.y,V.mapSize.y=s.y)),V.map===null||I===!0||W===!0){const te=this.type!==Si?{minFilter:Kt,magFilter:Kt}:{};V.map!==null&&V.map.dispose(),V.map=new di(r.x,r.y,te),V.map.texture.name=$.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();const de=V.getViewportCount();for(let te=0;te<de;te++){const he=V.getViewport(te);a.set(s.x*he.x,s.y*he.y,s.x*he.z,s.y*he.w),G.viewport(a),V.updateMatrices($,te),i=V.getFrustum(),M(A,U,V.camera,$,this.type)}V.isPointLightShadow!==!0&&this.type===Si&&E(V,U),V.needsUpdate=!1}h=this.type,f.needsUpdate=!1,n.setRenderTarget(x,b,C)};function E(L,A){const U=e.update(_);p.defines.VSM_SAMPLES!==L.blurSamples&&(p.defines.VSM_SAMPLES=L.blurSamples,m.defines.VSM_SAMPLES=L.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new di(r.x,r.y)),p.uniforms.shadow_pass.value=L.map.texture,p.uniforms.resolution.value=L.mapSize,p.uniforms.radius.value=L.radius,n.setRenderTarget(L.mapPass),n.clear(),n.renderBufferDirect(A,null,U,p,_,null),m.uniforms.shadow_pass.value=L.mapPass.texture,m.uniforms.resolution.value=L.mapSize,m.uniforms.radius.value=L.radius,n.setRenderTarget(L.map),n.clear(),n.renderBufferDirect(A,null,U,m,_,null)}function y(L,A,U,x){let b=null;const C=U.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(C!==void 0)b=C;else if(b=U.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const G=b.uuid,I=A.uuid;let W=c[G];W===void 0&&(W={},c[G]=W);let j=W[I];j===void 0&&(j=b.clone(),W[I]=j,A.addEventListener("dispose",k)),b=j}if(b.visible=A.visible,b.wireframe=A.wireframe,x===Si?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:d[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,U.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const G=n.properties.get(b);G.light=U}return b}function M(L,A,U,x,b){if(L.visible===!1)return;if(L.layers.test(A.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&b===Si)&&(!L.frustumCulled||i.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,L.matrixWorld);const I=e.update(L),W=L.material;if(Array.isArray(W)){const j=I.groups;for(let X=0,$=j.length;X<$;X++){const V=j[X],ce=W[V.materialIndex];if(ce&&ce.visible){const de=y(L,ce,x,b);L.onBeforeShadow(n,L,A,U,I,de,V),n.renderBufferDirect(U,null,I,de,L,V),L.onAfterShadow(n,L,A,U,I,de,V)}}}else if(W.visible){const j=y(L,W,x,b);L.onBeforeShadow(n,L,A,U,I,j,null),n.renderBufferDirect(U,null,I,j,L,null),L.onAfterShadow(n,L,A,U,I,j,null)}}const G=L.children;for(let I=0,W=G.length;I<W;I++)M(G[I],A,U,x,b)}function k(L){L.target.removeEventListener("dispose",k);for(const U in c){const x=c[U],b=L.target.uuid;b in x&&(x[b].dispose(),delete x[b])}}}const Wb={[Ql]:ec,[tc]:rc,[nc]:sc,[cs]:ic,[ec]:Ql,[rc]:tc,[sc]:nc,[ic]:cs};function Xb(n,e){function t(){let F=!1;const be=new It;let J=null;const ue=new It(0,0,0,0);return{setMask:function(ne){J!==ne&&!F&&(n.colorMask(ne,ne,ne,ne),J=ne)},setLocked:function(ne){F=ne},setClear:function(ne,Se,$e,Mt,Bt){Bt===!0&&(ne*=Mt,Se*=Mt,$e*=Mt),be.set(ne,Se,$e,Mt),ue.equals(be)===!1&&(n.clearColor(ne,Se,$e,Mt),ue.copy(be))},reset:function(){F=!1,J=null,ue.set(-1,0,0,0)}}}function i(){let F=!1,be=!1,J=null,ue=null,ne=null;return{setReversed:function(Se){if(be!==Se){const $e=e.get("EXT_clip_control");be?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT);const Mt=ne;ne=null,this.setClear(Mt)}be=Se},getReversed:function(){return be},setTest:function(Se){Se?ve(n.DEPTH_TEST):Ue(n.DEPTH_TEST)},setMask:function(Se){J!==Se&&!F&&(n.depthMask(Se),J=Se)},setFunc:function(Se){if(be&&(Se=Wb[Se]),ue!==Se){switch(Se){case Ql:n.depthFunc(n.NEVER);break;case ec:n.depthFunc(n.ALWAYS);break;case tc:n.depthFunc(n.LESS);break;case cs:n.depthFunc(n.LEQUAL);break;case nc:n.depthFunc(n.EQUAL);break;case ic:n.depthFunc(n.GEQUAL);break;case rc:n.depthFunc(n.GREATER);break;case sc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=Se}},setLocked:function(Se){F=Se},setClear:function(Se){ne!==Se&&(be&&(Se=1-Se),n.clearDepth(Se),ne=Se)},reset:function(){F=!1,J=null,ue=null,ne=null,be=!1}}}function r(){let F=!1,be=null,J=null,ue=null,ne=null,Se=null,$e=null,Mt=null,Bt=null;return{setTest:function(pt){F||(pt?ve(n.STENCIL_TEST):Ue(n.STENCIL_TEST))},setMask:function(pt){be!==pt&&!F&&(n.stencilMask(pt),be=pt)},setFunc:function(pt,Hn,mi){(J!==pt||ue!==Hn||ne!==mi)&&(n.stencilFunc(pt,Hn,mi),J=pt,ue=Hn,ne=mi)},setOp:function(pt,Hn,mi){(Se!==pt||$e!==Hn||Mt!==mi)&&(n.stencilOp(pt,Hn,mi),Se=pt,$e=Hn,Mt=mi)},setLocked:function(pt){F=pt},setClear:function(pt){Bt!==pt&&(n.clearStencil(pt),Bt=pt)},reset:function(){F=!1,be=null,J=null,ue=null,ne=null,Se=null,$e=null,Mt=null,Bt=null}}}const s=new t,a=new i,o=new r,l=new WeakMap,c=new WeakMap;let u={},d={},p=new WeakMap,m=[],g=null,_=!1,f=null,h=null,E=null,y=null,M=null,k=null,L=null,A=new at(0,0,0),U=0,x=!1,b=null,C=null,G=null,I=null,W=null;const j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,$=0;const V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(V)[1]),X=$>=1):V.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),X=$>=2);let ce=null,de={};const te=n.getParameter(n.SCISSOR_BOX),he=n.getParameter(n.VIEWPORT),Ce=new It().fromArray(te),q=new It().fromArray(he);function ie(F,be,J,ue){const ne=new Uint8Array(4),Se=n.createTexture();n.bindTexture(F,Se),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $e=0;$e<J;$e++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(be,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,ne):n.texImage2D(be+$e,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ne);return Se}const ye={};ye[n.TEXTURE_2D]=ie(n.TEXTURE_2D,n.TEXTURE_2D,1),ye[n.TEXTURE_CUBE_MAP]=ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[n.TEXTURE_2D_ARRAY]=ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ye[n.TEXTURE_3D]=ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(n.DEPTH_TEST),a.setFunc(cs),je(!1),Xe(rd),ve(n.CULL_FACE),N(Yi);function ve(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function Ue(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function Be(F,be){return d[F]!==be?(n.bindFramebuffer(F,be),d[F]=be,F===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=be),F===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=be),!0):!1}function fe(F,be){let J=m,ue=!1;if(F){J=p.get(be),J===void 0&&(J=[],p.set(be,J));const ne=F.textures;if(J.length!==ne.length||J[0]!==n.COLOR_ATTACHMENT0){for(let Se=0,$e=ne.length;Se<$e;Se++)J[Se]=n.COLOR_ATTACHMENT0+Se;J.length=ne.length,ue=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,ue=!0);ue&&n.drawBuffers(J)}function Te(F){return g!==F?(n.useProgram(F),g=F,!0):!1}const Pe={[hr]:n.FUNC_ADD,[jv]:n.FUNC_SUBTRACT,[qv]:n.FUNC_REVERSE_SUBTRACT};Pe[$v]=n.MIN,Pe[Yv]=n.MAX;const ke={[Kv]:n.ZERO,[Zv]:n.ONE,[Jv]:n.SRC_COLOR,[Zl]:n.SRC_ALPHA,[rg]:n.SRC_ALPHA_SATURATE,[ng]:n.DST_COLOR,[eg]:n.DST_ALPHA,[Qv]:n.ONE_MINUS_SRC_COLOR,[Jl]:n.ONE_MINUS_SRC_ALPHA,[ig]:n.ONE_MINUS_DST_COLOR,[tg]:n.ONE_MINUS_DST_ALPHA,[sg]:n.CONSTANT_COLOR,[ag]:n.ONE_MINUS_CONSTANT_COLOR,[og]:n.CONSTANT_ALPHA,[lg]:n.ONE_MINUS_CONSTANT_ALPHA};function N(F,be,J,ue,ne,Se,$e,Mt,Bt,pt){if(F===Yi){_===!0&&(Ue(n.BLEND),_=!1);return}if(_===!1&&(ve(n.BLEND),_=!0),F!==Xv){if(F!==f||pt!==x){if((h!==hr||M!==hr)&&(n.blendEquation(n.FUNC_ADD),h=hr,M=hr),pt)switch(F){case Qr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kl:n.blendFunc(n.ONE,n.ONE);break;case sd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ad:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Qr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kl:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case sd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ad:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}E=null,y=null,k=null,L=null,A.set(0,0,0),U=0,f=F,x=pt}return}ne=ne||be,Se=Se||J,$e=$e||ue,(be!==h||ne!==M)&&(n.blendEquationSeparate(Pe[be],Pe[ne]),h=be,M=ne),(J!==E||ue!==y||Se!==k||$e!==L)&&(n.blendFuncSeparate(ke[J],ke[ue],ke[Se],ke[$e]),E=J,y=ue,k=Se,L=$e),(Mt.equals(A)===!1||Bt!==U)&&(n.blendColor(Mt.r,Mt.g,Mt.b,Bt),A.copy(Mt),U=Bt),f=F,x=!1}function dt(F,be){F.side===si?Ue(n.CULL_FACE):ve(n.CULL_FACE);let J=F.side===an;be&&(J=!J),je(J),F.blending===Qr&&F.transparent===!1?N(Yi):N(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),s.setMask(F.colorWrite);const ue=F.stencilWrite;o.setTest(ue),ue&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ze(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ve(n.SAMPLE_ALPHA_TO_COVERAGE):Ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function je(F){b!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),b=F)}function Xe(F){F!==Vv?(ve(n.CULL_FACE),F!==C&&(F===rd?n.cullFace(n.BACK):F===Gv?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ue(n.CULL_FACE),C=F}function Oe(F){F!==G&&(X&&n.lineWidth(F),G=F)}function Ze(F,be,J){F?(ve(n.POLYGON_OFFSET_FILL),(I!==be||W!==J)&&(n.polygonOffset(be,J),I=be,W=J)):Ue(n.POLYGON_OFFSET_FILL)}function Fe(F){F?ve(n.SCISSOR_TEST):Ue(n.SCISSOR_TEST)}function R(F){F===void 0&&(F=n.TEXTURE0+j-1),ce!==F&&(n.activeTexture(F),ce=F)}function S(F,be,J){J===void 0&&(ce===null?J=n.TEXTURE0+j-1:J=ce);let ue=de[J];ue===void 0&&(ue={type:void 0,texture:void 0},de[J]=ue),(ue.type!==F||ue.texture!==be)&&(ce!==J&&(n.activeTexture(J),ce=J),n.bindTexture(F,be||ye[F]),ue.type=F,ue.texture=be)}function H(){const F=de[ce];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function re(){try{n.compressedTexImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function le(){try{n.compressedTexImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ee(){try{n.texSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function De(){try{n.texSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ne(){try{n.texStorage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function oe(){try{n.texStorage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Me(){try{n.texImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Le(){try{n.texImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ie(F){Ce.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Ce.copy(F))}function Ee(F){q.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),q.copy(F))}function We(F,be){let J=c.get(be);J===void 0&&(J=new WeakMap,c.set(be,J));let ue=J.get(F);ue===void 0&&(ue=n.getUniformBlockIndex(be,F.name),J.set(F,ue))}function Ye(F,be){const ue=c.get(be).get(F);l.get(be)!==ue&&(n.uniformBlockBinding(be,ue,F.__bindingPointIndex),l.set(be,ue))}function ct(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ce=null,de={},d={},p=new WeakMap,m=[],g=null,_=!1,f=null,h=null,E=null,y=null,M=null,k=null,L=null,A=new at(0,0,0),U=0,x=!1,b=null,C=null,G=null,I=null,W=null,Ce.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ve,disable:Ue,bindFramebuffer:Be,drawBuffers:fe,useProgram:Te,setBlending:N,setMaterial:dt,setFlipSided:je,setCullFace:Xe,setLineWidth:Oe,setPolygonOffset:Ze,setScissorTest:Fe,activeTexture:R,bindTexture:S,unbindTexture:H,compressedTexImage2D:re,compressedTexImage3D:le,texImage2D:Me,texImage3D:Le,updateUBOMapping:We,uniformBlockBinding:Ye,texStorage2D:Ne,texStorage3D:oe,texSubImage2D:ee,texSubImage3D:De,compressedTexSubImage2D:Q,compressedTexSubImage3D:Z,scissor:Ie,viewport:Ee,reset:ct}}function eh(n,e,t,i){const r=jb(i);switch(t){case Hf:return n*e;case Gf:return n*e;case Wf:return n*e*2;case fu:return n*e/r.components*r.byteLength;case pu:return n*e/r.components*r.byteLength;case Xf:return n*e*2/r.components*r.byteLength;case mu:return n*e*2/r.components*r.byteLength;case Vf:return n*e*3/r.components*r.byteLength;case Fn:return n*e*4/r.components*r.byteLength;case vu:return n*e*4/r.components*r.byteLength;case Ya:case Ka:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Za:case Ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dc:case fc:return Math.max(n,16)*Math.max(e,8)/4;case uc:case hc:return Math.max(n,8)*Math.max(e,8)/2;case pc:case mc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case vc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _c:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case xc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case bc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Sc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case yc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ec:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case wc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ac:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Rc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Cc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Pc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Qa:case Dc:case Lc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case jf:case Uc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ic:case Nc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function jb(n){switch(n){case Ri:case Of:return{byteLength:1,components:1};case Ys:case Bf:case Sr:return{byteLength:2,components:1};case du:case hu:return{byteLength:2,components:4};case tr:case uu:case Yn:return{byteLength:4,components:1};case zf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function qb(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new et,u=new WeakMap;let d;const p=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return m?new OffscreenCanvas(R,S):_o("canvas")}function _(R,S,H){let re=1;const le=Fe(R);if((le.width>H||le.height>H)&&(re=H/Math.max(le.width,le.height)),re<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const ee=Math.floor(re*le.width),De=Math.floor(re*le.height);d===void 0&&(d=g(ee,De));const Q=S?g(ee,De):d;return Q.width=ee,Q.height=De,Q.getContext("2d").drawImage(R,0,0,ee,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+ee+"x"+De+")."),Q}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),R;return R}function f(R){return R.generateMipmaps}function h(R){n.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(R,S,H,re,le=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ee=S;if(S===n.RED&&(H===n.FLOAT&&(ee=n.R32F),H===n.HALF_FLOAT&&(ee=n.R16F),H===n.UNSIGNED_BYTE&&(ee=n.R8)),S===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(ee=n.R8UI),H===n.UNSIGNED_SHORT&&(ee=n.R16UI),H===n.UNSIGNED_INT&&(ee=n.R32UI),H===n.BYTE&&(ee=n.R8I),H===n.SHORT&&(ee=n.R16I),H===n.INT&&(ee=n.R32I)),S===n.RG&&(H===n.FLOAT&&(ee=n.RG32F),H===n.HALF_FLOAT&&(ee=n.RG16F),H===n.UNSIGNED_BYTE&&(ee=n.RG8)),S===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(ee=n.RG8UI),H===n.UNSIGNED_SHORT&&(ee=n.RG16UI),H===n.UNSIGNED_INT&&(ee=n.RG32UI),H===n.BYTE&&(ee=n.RG8I),H===n.SHORT&&(ee=n.RG16I),H===n.INT&&(ee=n.RG32I)),S===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),H===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),H===n.UNSIGNED_INT&&(ee=n.RGB32UI),H===n.BYTE&&(ee=n.RGB8I),H===n.SHORT&&(ee=n.RGB16I),H===n.INT&&(ee=n.RGB32I)),S===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),H===n.UNSIGNED_INT&&(ee=n.RGBA32UI),H===n.BYTE&&(ee=n.RGBA8I),H===n.SHORT&&(ee=n.RGBA16I),H===n.INT&&(ee=n.RGBA32I)),S===n.RGB&&H===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),S===n.RGBA){const De=le?Oo:ot.getTransfer(re);H===n.FLOAT&&(ee=n.RGBA32F),H===n.HALF_FLOAT&&(ee=n.RGBA16F),H===n.UNSIGNED_BYTE&&(ee=De===vt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function M(R,S){let H;return R?S===null||S===tr||S===hs?H=n.DEPTH24_STENCIL8:S===Yn?H=n.DEPTH32F_STENCIL8:S===Ys&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===tr||S===hs?H=n.DEPTH_COMPONENT24:S===Yn?H=n.DEPTH_COMPONENT32F:S===Ys&&(H=n.DEPTH_COMPONENT16),H}function k(R,S){return f(R)===!0||R.isFramebufferTexture&&R.minFilter!==Kt&&R.minFilter!==li?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function L(R){const S=R.target;S.removeEventListener("dispose",L),U(S),S.isVideoTexture&&u.delete(S)}function A(R){const S=R.target;S.removeEventListener("dispose",A),b(S)}function U(R){const S=i.get(R);if(S.__webglInit===void 0)return;const H=R.source,re=p.get(H);if(re){const le=re[S.__cacheKey];le.usedTimes--,le.usedTimes===0&&x(R),Object.keys(re).length===0&&p.delete(H)}i.remove(R)}function x(R){const S=i.get(R);n.deleteTexture(S.__webglTexture);const H=R.source,re=p.get(H);delete re[S.__cacheKey],a.memory.textures--}function b(R){const S=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(S.__webglFramebuffer[re]))for(let le=0;le<S.__webglFramebuffer[re].length;le++)n.deleteFramebuffer(S.__webglFramebuffer[re][le]);else n.deleteFramebuffer(S.__webglFramebuffer[re]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[re])}else{if(Array.isArray(S.__webglFramebuffer))for(let re=0;re<S.__webglFramebuffer.length;re++)n.deleteFramebuffer(S.__webglFramebuffer[re]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let re=0;re<S.__webglColorRenderbuffer.length;re++)S.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[re]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const H=R.textures;for(let re=0,le=H.length;re<le;re++){const ee=i.get(H[re]);ee.__webglTexture&&(n.deleteTexture(ee.__webglTexture),a.memory.textures--),i.remove(H[re])}i.remove(R)}let C=0;function G(){C=0}function I(){const R=C;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),C+=1,R}function W(R){const S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function j(R,S){const H=i.get(R);if(R.isVideoTexture&&Oe(R),R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){const re=R.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(H,R,S);return}}t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+S)}function X(R,S){const H=i.get(R);if(R.version>0&&H.__version!==R.version){q(H,R,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+S)}function $(R,S){const H=i.get(R);if(R.version>0&&H.__version!==R.version){q(H,R,S);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+S)}function V(R,S){const H=i.get(R);if(R.version>0&&H.__version!==R.version){ie(H,R,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+S)}const ce={[lc]:n.REPEAT,[gr]:n.CLAMP_TO_EDGE,[cc]:n.MIRRORED_REPEAT},de={[Kt]:n.NEAREST,[_g]:n.NEAREST_MIPMAP_NEAREST,[fa]:n.NEAREST_MIPMAP_LINEAR,[li]:n.LINEAR,[el]:n.LINEAR_MIPMAP_NEAREST,[_r]:n.LINEAR_MIPMAP_LINEAR},te={[yg]:n.NEVER,[Cg]:n.ALWAYS,[Eg]:n.LESS,[qf]:n.LEQUAL,[wg]:n.EQUAL,[Rg]:n.GEQUAL,[Tg]:n.GREATER,[Ag]:n.NOTEQUAL};function he(R,S){if(S.type===Yn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===li||S.magFilter===el||S.magFilter===fa||S.magFilter===_r||S.minFilter===li||S.minFilter===el||S.minFilter===fa||S.minFilter===_r)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,ce[S.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,ce[S.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,ce[S.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,de[S.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,de[S.minFilter]),S.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,te[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Kt||S.minFilter!==fa&&S.minFilter!==_r||S.type===Yn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Ce(R,S){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",L));const re=S.source;let le=p.get(re);le===void 0&&(le={},p.set(re,le));const ee=W(S);if(ee!==R.__cacheKey){le[ee]===void 0&&(le[ee]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),le[ee].usedTimes++;const De=le[R.__cacheKey];De!==void 0&&(le[R.__cacheKey].usedTimes--,De.usedTimes===0&&x(S)),R.__cacheKey=ee,R.__webglTexture=le[ee].texture}return H}function q(R,S,H){let re=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(re=n.TEXTURE_3D);const le=Ce(R,S),ee=S.source;t.bindTexture(re,R.__webglTexture,n.TEXTURE0+H);const De=i.get(ee);if(ee.version!==De.__version||le===!0){t.activeTexture(n.TEXTURE0+H);const Q=ot.getPrimaries(ot.workingColorSpace),Z=S.colorSpace===Gi?null:ot.getPrimaries(S.colorSpace),Ne=S.colorSpace===Gi||Q===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let oe=_(S.image,!1,r.maxTextureSize);oe=Ze(S,oe);const Me=s.convert(S.format,S.colorSpace),Le=s.convert(S.type);let Ie=y(S.internalFormat,Me,Le,S.colorSpace,S.isVideoTexture);he(re,S);let Ee;const We=S.mipmaps,Ye=S.isVideoTexture!==!0,ct=De.__version===void 0||le===!0,F=ee.dataReady,be=k(S,oe);if(S.isDepthTexture)Ie=M(S.format===fs,S.type),ct&&(Ye?t.texStorage2D(n.TEXTURE_2D,1,Ie,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,Ie,oe.width,oe.height,0,Me,Le,null));else if(S.isDataTexture)if(We.length>0){Ye&&ct&&t.texStorage2D(n.TEXTURE_2D,be,Ie,We[0].width,We[0].height);for(let J=0,ue=We.length;J<ue;J++)Ee=We[J],Ye?F&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,Ee.width,Ee.height,Me,Le,Ee.data):t.texImage2D(n.TEXTURE_2D,J,Ie,Ee.width,Ee.height,0,Me,Le,Ee.data);S.generateMipmaps=!1}else Ye?(ct&&t.texStorage2D(n.TEXTURE_2D,be,Ie,oe.width,oe.height),F&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,oe.width,oe.height,Me,Le,oe.data)):t.texImage2D(n.TEXTURE_2D,0,Ie,oe.width,oe.height,0,Me,Le,oe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ye&&ct&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,Ie,We[0].width,We[0].height,oe.depth);for(let J=0,ue=We.length;J<ue;J++)if(Ee=We[J],S.format!==Fn)if(Me!==null)if(Ye){if(F)if(S.layerUpdates.size>0){const ne=eh(Ee.width,Ee.height,S.format,S.type);for(const Se of S.layerUpdates){const $e=Ee.data.subarray(Se*ne/Ee.data.BYTES_PER_ELEMENT,(Se+1)*ne/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,Se,Ee.width,Ee.height,1,Me,$e)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,Ee.width,Ee.height,oe.depth,Me,Ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,Ie,Ee.width,Ee.height,oe.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ye?F&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,Ee.width,Ee.height,oe.depth,Me,Le,Ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,J,Ie,Ee.width,Ee.height,oe.depth,0,Me,Le,Ee.data)}else{Ye&&ct&&t.texStorage2D(n.TEXTURE_2D,be,Ie,We[0].width,We[0].height);for(let J=0,ue=We.length;J<ue;J++)Ee=We[J],S.format!==Fn?Me!==null?Ye?F&&t.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,Ee.width,Ee.height,Me,Ee.data):t.compressedTexImage2D(n.TEXTURE_2D,J,Ie,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?F&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,Ee.width,Ee.height,Me,Le,Ee.data):t.texImage2D(n.TEXTURE_2D,J,Ie,Ee.width,Ee.height,0,Me,Le,Ee.data)}else if(S.isDataArrayTexture)if(Ye){if(ct&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,Ie,oe.width,oe.height,oe.depth),F)if(S.layerUpdates.size>0){const J=eh(oe.width,oe.height,S.format,S.type);for(const ue of S.layerUpdates){const ne=oe.data.subarray(ue*J/oe.data.BYTES_PER_ELEMENT,(ue+1)*J/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ue,oe.width,oe.height,1,Me,Le,ne)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Me,Le,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ie,oe.width,oe.height,oe.depth,0,Me,Le,oe.data);else if(S.isData3DTexture)Ye?(ct&&t.texStorage3D(n.TEXTURE_3D,be,Ie,oe.width,oe.height,oe.depth),F&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Me,Le,oe.data)):t.texImage3D(n.TEXTURE_3D,0,Ie,oe.width,oe.height,oe.depth,0,Me,Le,oe.data);else if(S.isFramebufferTexture){if(ct)if(Ye)t.texStorage2D(n.TEXTURE_2D,be,Ie,oe.width,oe.height);else{let J=oe.width,ue=oe.height;for(let ne=0;ne<be;ne++)t.texImage2D(n.TEXTURE_2D,ne,Ie,J,ue,0,Me,Le,null),J>>=1,ue>>=1}}else if(We.length>0){if(Ye&&ct){const J=Fe(We[0]);t.texStorage2D(n.TEXTURE_2D,be,Ie,J.width,J.height)}for(let J=0,ue=We.length;J<ue;J++)Ee=We[J],Ye?F&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,Me,Le,Ee):t.texImage2D(n.TEXTURE_2D,J,Ie,Me,Le,Ee);S.generateMipmaps=!1}else if(Ye){if(ct){const J=Fe(oe);t.texStorage2D(n.TEXTURE_2D,be,Ie,J.width,J.height)}F&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,Le,oe)}else t.texImage2D(n.TEXTURE_2D,0,Ie,Me,Le,oe);f(S)&&h(re),De.__version=ee.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ie(R,S,H){if(S.image.length!==6)return;const re=Ce(R,S),le=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+H);const ee=i.get(le);if(le.version!==ee.__version||re===!0){t.activeTexture(n.TEXTURE0+H);const De=ot.getPrimaries(ot.workingColorSpace),Q=S.colorSpace===Gi?null:ot.getPrimaries(S.colorSpace),Z=S.colorSpace===Gi||De===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);const Ne=S.isCompressedTexture||S.image[0].isCompressedTexture,oe=S.image[0]&&S.image[0].isDataTexture,Me=[];for(let ue=0;ue<6;ue++)!Ne&&!oe?Me[ue]=_(S.image[ue],!0,r.maxCubemapSize):Me[ue]=oe?S.image[ue].image:S.image[ue],Me[ue]=Ze(S,Me[ue]);const Le=Me[0],Ie=s.convert(S.format,S.colorSpace),Ee=s.convert(S.type),We=y(S.internalFormat,Ie,Ee,S.colorSpace),Ye=S.isVideoTexture!==!0,ct=ee.__version===void 0||re===!0,F=le.dataReady;let be=k(S,Le);he(n.TEXTURE_CUBE_MAP,S);let J;if(Ne){Ye&&ct&&t.texStorage2D(n.TEXTURE_CUBE_MAP,be,We,Le.width,Le.height);for(let ue=0;ue<6;ue++){J=Me[ue].mipmaps;for(let ne=0;ne<J.length;ne++){const Se=J[ne];S.format!==Fn?Ie!==null?Ye?F&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ne,0,0,Se.width,Se.height,Ie,Se.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ne,We,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ne,0,0,Se.width,Se.height,Ie,Ee,Se.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ne,We,Se.width,Se.height,0,Ie,Ee,Se.data)}}}else{if(J=S.mipmaps,Ye&&ct){J.length>0&&be++;const ue=Fe(Me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,be,We,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(oe){Ye?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Me[ue].width,Me[ue].height,Ie,Ee,Me[ue].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,We,Me[ue].width,Me[ue].height,0,Ie,Ee,Me[ue].data);for(let ne=0;ne<J.length;ne++){const $e=J[ne].image[ue].image;Ye?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ne+1,0,0,$e.width,$e.height,Ie,Ee,$e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ne+1,We,$e.width,$e.height,0,Ie,Ee,$e.data)}}else{Ye?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Ie,Ee,Me[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,We,Ie,Ee,Me[ue]);for(let ne=0;ne<J.length;ne++){const Se=J[ne];Ye?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ne+1,0,0,Ie,Ee,Se.image[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ne+1,We,Ie,Ee,Se.image[ue])}}}f(S)&&h(n.TEXTURE_CUBE_MAP),ee.__version=le.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ye(R,S,H,re,le,ee){const De=s.convert(H.format,H.colorSpace),Q=s.convert(H.type),Z=y(H.internalFormat,De,Q,H.colorSpace),Ne=i.get(S),oe=i.get(H);if(oe.__renderTarget=S,!Ne.__hasExternalTextures){const Me=Math.max(1,S.width>>ee),Le=Math.max(1,S.height>>ee);le===n.TEXTURE_3D||le===n.TEXTURE_2D_ARRAY?t.texImage3D(le,ee,Z,Me,Le,S.depth,0,De,Q,null):t.texImage2D(le,ee,Z,Me,Le,0,De,Q,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Xe(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,le,oe.__webglTexture,0,je(S)):(le===n.TEXTURE_2D||le>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,le,oe.__webglTexture,ee),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ve(R,S,H){if(n.bindRenderbuffer(n.RENDERBUFFER,R),S.depthBuffer){const re=S.depthTexture,le=re&&re.isDepthTexture?re.type:null,ee=M(S.stencilBuffer,le),De=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=je(S);Xe(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Q,ee,S.width,S.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,ee,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ee,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,De,n.RENDERBUFFER,R)}else{const re=S.textures;for(let le=0;le<re.length;le++){const ee=re[le],De=s.convert(ee.format,ee.colorSpace),Q=s.convert(ee.type),Z=y(ee.internalFormat,De,Q,ee.colorSpace),Ne=je(S);H&&Xe(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne,Z,S.width,S.height):Xe(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ne,Z,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Z,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ue(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const re=i.get(S.depthTexture);re.__renderTarget=S,(!re.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),j(S.depthTexture,0);const le=re.__webglTexture,ee=je(S);if(S.depthTexture.format===es)Xe(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,le,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,le,0);else if(S.depthTexture.format===fs)Xe(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,le,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function Be(R){const S=i.get(R),H=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){const re=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),re){const le=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,re.removeEventListener("dispose",le)};re.addEventListener("dispose",le),S.__depthDisposeCallback=le}S.__boundDepthTexture=re}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Ue(S.__webglFramebuffer,R)}else if(H){S.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[re]),S.__webglDepthbuffer[re]===void 0)S.__webglDepthbuffer[re]=n.createRenderbuffer(),ve(S.__webglDepthbuffer[re],R,!1);else{const le=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=S.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,ee)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),ve(S.__webglDepthbuffer,R,!1);else{const re=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,le)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function fe(R,S,H){const re=i.get(R);S!==void 0&&ye(re.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Be(R)}function Te(R){const S=R.texture,H=i.get(R),re=i.get(S);R.addEventListener("dispose",A);const le=R.textures,ee=R.isWebGLCubeRenderTarget===!0,De=le.length>1;if(De||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=S.version,a.memory.textures++),ee){H.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer[Q]=[];for(let Z=0;Z<S.mipmaps.length;Z++)H.__webglFramebuffer[Q][Z]=n.createFramebuffer()}else H.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer=[];for(let Q=0;Q<S.mipmaps.length;Q++)H.__webglFramebuffer[Q]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(De)for(let Q=0,Z=le.length;Q<Z;Q++){const Ne=i.get(le[Q]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&Xe(R)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Q=0;Q<le.length;Q++){const Z=le[Q];H.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[Q]);const Ne=s.convert(Z.format,Z.colorSpace),oe=s.convert(Z.type),Me=y(Z.internalFormat,Ne,oe,Z.colorSpace,R.isXRRenderTarget===!0),Le=je(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,Me,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,H.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),ve(H.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ee){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),he(n.TEXTURE_CUBE_MAP,S);for(let Q=0;Q<6;Q++)if(S.mipmaps&&S.mipmaps.length>0)for(let Z=0;Z<S.mipmaps.length;Z++)ye(H.__webglFramebuffer[Q][Z],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Z);else ye(H.__webglFramebuffer[Q],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);f(S)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let Q=0,Z=le.length;Q<Z;Q++){const Ne=le[Q],oe=i.get(Ne);t.bindTexture(n.TEXTURE_2D,oe.__webglTexture),he(n.TEXTURE_2D,Ne),ye(H.__webglFramebuffer,R,Ne,n.COLOR_ATTACHMENT0+Q,n.TEXTURE_2D,0),f(Ne)&&h(n.TEXTURE_2D)}t.unbindTexture()}else{let Q=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,re.__webglTexture),he(Q,S),S.mipmaps&&S.mipmaps.length>0)for(let Z=0;Z<S.mipmaps.length;Z++)ye(H.__webglFramebuffer[Z],R,S,n.COLOR_ATTACHMENT0,Q,Z);else ye(H.__webglFramebuffer,R,S,n.COLOR_ATTACHMENT0,Q,0);f(S)&&h(Q),t.unbindTexture()}R.depthBuffer&&Be(R)}function Pe(R){const S=R.textures;for(let H=0,re=S.length;H<re;H++){const le=S[H];if(f(le)){const ee=E(R),De=i.get(le).__webglTexture;t.bindTexture(ee,De),h(ee),t.unbindTexture()}}}const ke=[],N=[];function dt(R){if(R.samples>0){if(Xe(R)===!1){const S=R.textures,H=R.width,re=R.height;let le=n.COLOR_BUFFER_BIT;const ee=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,De=i.get(R),Q=S.length>1;if(Q)for(let Z=0;Z<S.length;Z++)t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Z=0;Z<S.length;Z++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(le|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(le|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,De.__webglColorRenderbuffer[Z]);const Ne=i.get(S[Z]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ne,0)}n.blitFramebuffer(0,0,H,re,0,0,H,re,le,n.NEAREST),l===!0&&(ke.length=0,N.length=0,ke.push(n.COLOR_ATTACHMENT0+Z),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ke.push(ee),N.push(ee),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ke))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let Z=0;Z<S.length;Z++){t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,De.__webglColorRenderbuffer[Z]);const Ne=i.get(S[Z]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.TEXTURE_2D,Ne,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const S=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function je(R){return Math.min(r.maxSamples,R.samples)}function Xe(R){const S=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Oe(R){const S=a.render.frame;u.get(R)!==S&&(u.set(R,S),R.update())}function Ze(R,S){const H=R.colorSpace,re=R.format,le=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==gs&&H!==Gi&&(ot.getTransfer(H)===vt?(re!==Fn||le!==Ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),S}function Fe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=G,this.setTexture2D=j,this.setTexture2DArray=X,this.setTexture3D=$,this.setTextureCube=V,this.rebindTextures=fe,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=Pe,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Xe}function $b(n,e){function t(i,r=Gi){let s;const a=ot.getTransfer(r);if(i===Ri)return n.UNSIGNED_BYTE;if(i===du)return n.UNSIGNED_SHORT_4_4_4_4;if(i===hu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===zf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Of)return n.BYTE;if(i===Bf)return n.SHORT;if(i===Ys)return n.UNSIGNED_SHORT;if(i===uu)return n.INT;if(i===tr)return n.UNSIGNED_INT;if(i===Yn)return n.FLOAT;if(i===Sr)return n.HALF_FLOAT;if(i===Hf)return n.ALPHA;if(i===Vf)return n.RGB;if(i===Fn)return n.RGBA;if(i===Gf)return n.LUMINANCE;if(i===Wf)return n.LUMINANCE_ALPHA;if(i===es)return n.DEPTH_COMPONENT;if(i===fs)return n.DEPTH_STENCIL;if(i===fu)return n.RED;if(i===pu)return n.RED_INTEGER;if(i===Xf)return n.RG;if(i===mu)return n.RG_INTEGER;if(i===vu)return n.RGBA_INTEGER;if(i===Ya||i===Ka||i===Za||i===Ja)if(a===vt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ya)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ka)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Za)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ja)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ya)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ka)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Za)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ja)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===uc||i===dc||i===hc||i===fc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===uc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===dc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===hc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===pc||i===mc||i===vc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===pc||i===mc)return a===vt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===vc)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===gc||i===_c||i===xc||i===Mc||i===bc||i===Sc||i===yc||i===Ec||i===wc||i===Tc||i===Ac||i===Rc||i===Cc||i===Pc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===gc)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_c)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===xc)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Mc)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bc)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sc)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yc)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ec)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wc)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Tc)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ac)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Rc)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Cc)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Pc)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Qa||i===Dc||i===Lc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Qa)return a===vt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Dc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Lc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jf||i===Uc||i===Ic||i===Nc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Qa)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Uc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ic)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===hs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class Yb extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Ia extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Kb={type:"move"};class Al{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ia,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ia,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ia,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const f=t.getJointPose(_,i),h=this._getHandJoint(c,_);f!==null&&(h.matrix.fromArray(f.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=f.radius),h.visible=f!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=u.position.distanceTo(d.position),m=.02,g=.005;c.inputState.pinching&&p>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Kb)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Ia;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Zb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Qb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new on,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new kn({vertexShader:Zb,fragmentShader:Jb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Gt(new sa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class eS extends Er{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,p=null,m=null,g=null;const _=new Qb,f=t.getContextAttributes();let h=null,E=null;const y=[],M=[],k=new et;let L=null;const A=new fn;A.viewport=new It;const U=new fn;U.viewport=new It;const x=[A,U],b=new Yb;let C=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ie=y[q];return ie===void 0&&(ie=new Al,y[q]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(q){let ie=y[q];return ie===void 0&&(ie=new Al,y[q]=ie),ie.getGripSpace()},this.getHand=function(q){let ie=y[q];return ie===void 0&&(ie=new Al,y[q]=ie),ie.getHandSpace()};function I(q){const ie=M.indexOf(q.inputSource);if(ie===-1)return;const ye=y[ie];ye!==void 0&&(ye.update(q.inputSource,q.frame,c||a),ye.dispatchEvent({type:q.type,data:q.inputSource}))}function W(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",j);for(let q=0;q<y.length;q++){const ie=M[q];ie!==null&&(M[q]=null,y[q].disconnect(ie))}C=null,G=null,_.reset(),e.setRenderTarget(h),m=null,p=null,d=null,r=null,E=null,Ce.stop(),i.isPresenting=!1,e.setPixelRatio(L),e.setSize(k.width,k.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(h=e.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",W),r.addEventListener("inputsourceschange",j),f.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(k),r.renderState.layers===void 0){const ie={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,ie),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new di(m.framebufferWidth,m.framebufferHeight,{format:Fn,type:Ri,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil})}else{let ie=null,ye=null,ve=null;f.depth&&(ve=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=f.stencil?fs:es,ye=f.stencil?hs:tr);const Ue={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:s};d=new XRWebGLBinding(r,t),p=d.createProjectionLayer(Ue),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),E=new di(p.textureWidth,p.textureHeight,{format:Fn,type:Ri,depthTexture:new Su(p.textureWidth,p.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Ce.setContext(r),Ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function j(q){for(let ie=0;ie<q.removed.length;ie++){const ye=q.removed[ie],ve=M.indexOf(ye);ve>=0&&(M[ve]=null,y[ve].disconnect(ye))}for(let ie=0;ie<q.added.length;ie++){const ye=q.added[ie];let ve=M.indexOf(ye);if(ve===-1){for(let Be=0;Be<y.length;Be++)if(Be>=M.length){M.push(ye),ve=Be;break}else if(M[Be]===null){M[Be]=ye,ve=Be;break}if(ve===-1)break}const Ue=y[ve];Ue&&Ue.connect(ye)}}const X=new z,$=new z;function V(q,ie,ye){X.setFromMatrixPosition(ie.matrixWorld),$.setFromMatrixPosition(ye.matrixWorld);const ve=X.distanceTo($),Ue=ie.projectionMatrix.elements,Be=ye.projectionMatrix.elements,fe=Ue[14]/(Ue[10]-1),Te=Ue[14]/(Ue[10]+1),Pe=(Ue[9]+1)/Ue[5],ke=(Ue[9]-1)/Ue[5],N=(Ue[8]-1)/Ue[0],dt=(Be[8]+1)/Be[0],je=fe*N,Xe=fe*dt,Oe=ve/(-N+dt),Ze=Oe*-N;if(ie.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ze),q.translateZ(Oe),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ue[10]===-1)q.projectionMatrix.copy(ie.projectionMatrix),q.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const Fe=fe+Oe,R=Te+Oe,S=je-Ze,H=Xe+(ve-Ze),re=Pe*Te/R*Fe,le=ke*Te/R*Fe;q.projectionMatrix.makePerspective(S,H,re,le,Fe,R),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ce(q,ie){ie===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ie.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let ie=q.near,ye=q.far;_.texture!==null&&(_.depthNear>0&&(ie=_.depthNear),_.depthFar>0&&(ye=_.depthFar)),b.near=U.near=A.near=ie,b.far=U.far=A.far=ye,(C!==b.near||G!==b.far)&&(r.updateRenderState({depthNear:b.near,depthFar:b.far}),C=b.near,G=b.far),A.layers.mask=q.layers.mask|2,U.layers.mask=q.layers.mask|4,b.layers.mask=A.layers.mask|U.layers.mask;const ve=q.parent,Ue=b.cameras;ce(b,ve);for(let Be=0;Be<Ue.length;Be++)ce(Ue[Be],ve);Ue.length===2?V(b,A,U):b.projectionMatrix.copy(A.projectionMatrix),de(q,b,ve)};function de(q,ie,ye){ye===null?q.matrix.copy(ie.matrixWorld):(q.matrix.copy(ye.matrixWorld),q.matrix.invert(),q.matrix.multiply(ie.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ie.projectionMatrix),q.projectionMatrixInverse.copy(ie.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ks*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(q){l=q,p!==null&&(p.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let te=null;function he(q,ie){if(u=ie.getViewerPose(c||a),g=ie,u!==null){const ye=u.views;m!==null&&(e.setRenderTargetFramebuffer(E,m.framebuffer),e.setRenderTarget(E));let ve=!1;ye.length!==b.cameras.length&&(b.cameras.length=0,ve=!0);for(let Be=0;Be<ye.length;Be++){const fe=ye[Be];let Te=null;if(m!==null)Te=m.getViewport(fe);else{const ke=d.getViewSubImage(p,fe);Te=ke.viewport,Be===0&&(e.setRenderTargetTextures(E,ke.colorTexture,p.ignoreDepthValues?void 0:ke.depthStencilTexture),e.setRenderTarget(E))}let Pe=x[Be];Pe===void 0&&(Pe=new fn,Pe.layers.enable(Be),Pe.viewport=new It,x[Be]=Pe),Pe.matrix.fromArray(fe.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(fe.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(Te.x,Te.y,Te.width,Te.height),Be===0&&(b.matrix.copy(Pe.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ve===!0&&b.cameras.push(Pe)}const Ue=r.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")){const Be=d.getDepthInformation(ye[0]);Be&&Be.isValid&&Be.texture&&_.init(e,Be,r.renderState)}}for(let ye=0;ye<y.length;ye++){const ve=M[ye],Ue=y[ye];ve!==null&&Ue!==void 0&&Ue.update(ve,ie,c||a)}te&&te(q,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),g=null}const Ce=new rp;Ce.setAnimationLoop(he),this.setAnimationLoop=function(q){te=q},this.dispose=function(){}}}const cr=new Ci,tS=new Ct;function nS(n,e){function t(f,h){f.matrixAutoUpdate===!0&&f.updateMatrix(),h.value.copy(f.matrix)}function i(f,h){h.color.getRGB(f.fogColor.value,tp(n)),h.isFog?(f.fogNear.value=h.near,f.fogFar.value=h.far):h.isFogExp2&&(f.fogDensity.value=h.density)}function r(f,h,E,y,M){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(f,h):h.isMeshToonMaterial?(s(f,h),d(f,h)):h.isMeshPhongMaterial?(s(f,h),u(f,h)):h.isMeshStandardMaterial?(s(f,h),p(f,h),h.isMeshPhysicalMaterial&&m(f,h,M)):h.isMeshMatcapMaterial?(s(f,h),g(f,h)):h.isMeshDepthMaterial?s(f,h):h.isMeshDistanceMaterial?(s(f,h),_(f,h)):h.isMeshNormalMaterial?s(f,h):h.isLineBasicMaterial?(a(f,h),h.isLineDashedMaterial&&o(f,h)):h.isPointsMaterial?l(f,h,E,y):h.isSpriteMaterial?c(f,h):h.isShadowMaterial?(f.color.value.copy(h.color),f.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(f,h){f.opacity.value=h.opacity,h.color&&f.diffuse.value.copy(h.color),h.emissive&&f.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(f.map.value=h.map,t(h.map,f.mapTransform)),h.alphaMap&&(f.alphaMap.value=h.alphaMap,t(h.alphaMap,f.alphaMapTransform)),h.bumpMap&&(f.bumpMap.value=h.bumpMap,t(h.bumpMap,f.bumpMapTransform),f.bumpScale.value=h.bumpScale,h.side===an&&(f.bumpScale.value*=-1)),h.normalMap&&(f.normalMap.value=h.normalMap,t(h.normalMap,f.normalMapTransform),f.normalScale.value.copy(h.normalScale),h.side===an&&f.normalScale.value.negate()),h.displacementMap&&(f.displacementMap.value=h.displacementMap,t(h.displacementMap,f.displacementMapTransform),f.displacementScale.value=h.displacementScale,f.displacementBias.value=h.displacementBias),h.emissiveMap&&(f.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,f.emissiveMapTransform)),h.specularMap&&(f.specularMap.value=h.specularMap,t(h.specularMap,f.specularMapTransform)),h.alphaTest>0&&(f.alphaTest.value=h.alphaTest);const E=e.get(h),y=E.envMap,M=E.envMapRotation;y&&(f.envMap.value=y,cr.copy(M),cr.x*=-1,cr.y*=-1,cr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(cr.y*=-1,cr.z*=-1),f.envMapRotation.value.setFromMatrix4(tS.makeRotationFromEuler(cr)),f.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=h.reflectivity,f.ior.value=h.ior,f.refractionRatio.value=h.refractionRatio),h.lightMap&&(f.lightMap.value=h.lightMap,f.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,f.lightMapTransform)),h.aoMap&&(f.aoMap.value=h.aoMap,f.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,f.aoMapTransform))}function a(f,h){f.diffuse.value.copy(h.color),f.opacity.value=h.opacity,h.map&&(f.map.value=h.map,t(h.map,f.mapTransform))}function o(f,h){f.dashSize.value=h.dashSize,f.totalSize.value=h.dashSize+h.gapSize,f.scale.value=h.scale}function l(f,h,E,y){f.diffuse.value.copy(h.color),f.opacity.value=h.opacity,f.size.value=h.size*E,f.scale.value=y*.5,h.map&&(f.map.value=h.map,t(h.map,f.uvTransform)),h.alphaMap&&(f.alphaMap.value=h.alphaMap,t(h.alphaMap,f.alphaMapTransform)),h.alphaTest>0&&(f.alphaTest.value=h.alphaTest)}function c(f,h){f.diffuse.value.copy(h.color),f.opacity.value=h.opacity,f.rotation.value=h.rotation,h.map&&(f.map.value=h.map,t(h.map,f.mapTransform)),h.alphaMap&&(f.alphaMap.value=h.alphaMap,t(h.alphaMap,f.alphaMapTransform)),h.alphaTest>0&&(f.alphaTest.value=h.alphaTest)}function u(f,h){f.specular.value.copy(h.specular),f.shininess.value=Math.max(h.shininess,1e-4)}function d(f,h){h.gradientMap&&(f.gradientMap.value=h.gradientMap)}function p(f,h){f.metalness.value=h.metalness,h.metalnessMap&&(f.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,f.metalnessMapTransform)),f.roughness.value=h.roughness,h.roughnessMap&&(f.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,f.roughnessMapTransform)),h.envMap&&(f.envMapIntensity.value=h.envMapIntensity)}function m(f,h,E){f.ior.value=h.ior,h.sheen>0&&(f.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),f.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(f.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,f.sheenColorMapTransform)),h.sheenRoughnessMap&&(f.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,f.sheenRoughnessMapTransform))),h.clearcoat>0&&(f.clearcoat.value=h.clearcoat,f.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(f.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,f.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(f.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===an&&f.clearcoatNormalScale.value.negate())),h.dispersion>0&&(f.dispersion.value=h.dispersion),h.iridescence>0&&(f.iridescence.value=h.iridescence,f.iridescenceIOR.value=h.iridescenceIOR,f.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(f.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,f.iridescenceMapTransform)),h.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),h.transmission>0&&(f.transmission.value=h.transmission,f.transmissionSamplerMap.value=E.texture,f.transmissionSamplerSize.value.set(E.width,E.height),h.transmissionMap&&(f.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,f.transmissionMapTransform)),f.thickness.value=h.thickness,h.thicknessMap&&(f.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=h.attenuationDistance,f.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(f.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(f.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=h.specularIntensity,f.specularColor.value.copy(h.specularColor),h.specularColorMap&&(f.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,f.specularColorMapTransform)),h.specularIntensityMap&&(f.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,h){h.matcap&&(f.matcap.value=h.matcap)}function _(f,h){const E=e.get(h).light;f.referencePosition.value.setFromMatrixPosition(E.matrixWorld),f.nearDistance.value=E.shadow.camera.near,f.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function iS(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,y){const M=y.program;i.uniformBlockBinding(E,M)}function c(E,y){let M=r[E.id];M===void 0&&(g(E),M=u(E),r[E.id]=M,E.addEventListener("dispose",f));const k=y.program;i.updateUBOMapping(E,k);const L=e.render.frame;s[E.id]!==L&&(p(E),s[E.id]=L)}function u(E){const y=d();E.__bindingPointIndex=y;const M=n.createBuffer(),k=E.__size,L=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,k,L),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,M),M}function d(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(E){const y=r[E.id],M=E.uniforms,k=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let L=0,A=M.length;L<A;L++){const U=Array.isArray(M[L])?M[L]:[M[L]];for(let x=0,b=U.length;x<b;x++){const C=U[x];if(m(C,L,x,k)===!0){const G=C.__offset,I=Array.isArray(C.value)?C.value:[C.value];let W=0;for(let j=0;j<I.length;j++){const X=I[j],$=_(X);typeof X=="number"||typeof X=="boolean"?(C.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,G+W,C.__data)):X.isMatrix3?(C.__data[0]=X.elements[0],C.__data[1]=X.elements[1],C.__data[2]=X.elements[2],C.__data[3]=0,C.__data[4]=X.elements[3],C.__data[5]=X.elements[4],C.__data[6]=X.elements[5],C.__data[7]=0,C.__data[8]=X.elements[6],C.__data[9]=X.elements[7],C.__data[10]=X.elements[8],C.__data[11]=0):(X.toArray(C.__data,W),W+=$.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,G,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(E,y,M,k){const L=E.value,A=y+"_"+M;if(k[A]===void 0)return typeof L=="number"||typeof L=="boolean"?k[A]=L:k[A]=L.clone(),!0;{const U=k[A];if(typeof L=="number"||typeof L=="boolean"){if(U!==L)return k[A]=L,!0}else if(U.equals(L)===!1)return U.copy(L),!0}return!1}function g(E){const y=E.uniforms;let M=0;const k=16;for(let A=0,U=y.length;A<U;A++){const x=Array.isArray(y[A])?y[A]:[y[A]];for(let b=0,C=x.length;b<C;b++){const G=x[b],I=Array.isArray(G.value)?G.value:[G.value];for(let W=0,j=I.length;W<j;W++){const X=I[W],$=_(X),V=M%k,ce=V%$.boundary,de=V+ce;M+=ce,de!==0&&k-de<$.storage&&(M+=k-de),G.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=M,M+=$.storage}}}const L=M%k;return L>0&&(M+=k-L),E.__size=M,E.__cache={},this}function _(E){const y={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(y.boundary=4,y.storage=4):E.isVector2?(y.boundary=8,y.storage=8):E.isVector3||E.isColor?(y.boundary=16,y.storage=12):E.isVector4?(y.boundary=16,y.storage=16):E.isMatrix3?(y.boundary=48,y.storage=48):E.isMatrix4?(y.boundary=64,y.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),y}function f(E){const y=E.target;y.removeEventListener("dispose",f);const M=a.indexOf(y.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function h(){for(const E in r)n.deleteBuffer(r[E]);a=[],r={},s={}}return{bind:l,update:c,dispose:h}}class rS{constructor(e={}){const{canvas:t=jg(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const g=new Uint32Array(4),_=new Int32Array(4);let f=null,h=null;const E=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=yn,this.toneMapping=Ki,this.toneMappingExposure=1;const M=this;let k=!1,L=0,A=0,U=null,x=-1,b=null;const C=new It,G=new It;let I=null;const W=new at(0);let j=0,X=t.width,$=t.height,V=1,ce=null,de=null;const te=new It(0,0,X,$),he=new It(0,0,X,$);let Ce=!1;const q=new Mu;let ie=!1,ye=!1;const ve=new Ct,Ue=new Ct,Be=new z,fe=new It,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Pe=!1;function ke(){return U===null?V:1}let N=i;function dt(T,O){return t.getContext(T,O)}try{const T={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${cu}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",ne,!1),t.addEventListener("webglcontextcreationerror",Se,!1),N===null){const O="webgl2";if(N=dt(O,T),N===null)throw dt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let je,Xe,Oe,Ze,Fe,R,S,H,re,le,ee,De,Q,Z,Ne,oe,Me,Le,Ie,Ee,We,Ye,ct,F;function be(){je=new cM(N),je.init(),Ye=new $b(N,je),Xe=new iM(N,je,e,Ye),Oe=new Xb(N,je),Xe.reverseDepthBuffer&&p&&Oe.buffers.depth.setReversed(!0),Ze=new hM(N),Fe=new Pb,R=new qb(N,je,Oe,Fe,Xe,Ye,Ze),S=new sM(M),H=new lM(M),re=new x_(N),ct=new tM(N,re),le=new uM(N,re,Ze,ct),ee=new pM(N,le,re,Ze),Ie=new fM(N,Xe,R),oe=new rM(Fe),De=new Cb(M,S,H,je,Xe,ct,oe),Q=new nS(M,Fe),Z=new Lb,Ne=new Ob(je),Le=new eM(M,S,H,Oe,ee,m,l),Me=new Gb(M,ee,Xe),F=new iS(N,Ze,Xe,Oe),Ee=new nM(N,je,Ze),We=new dM(N,je,Ze),Ze.programs=De.programs,M.capabilities=Xe,M.extensions=je,M.properties=Fe,M.renderLists=Z,M.shadowMap=Me,M.state=Oe,M.info=Ze}be();const J=new eS(M,N);this.xr=J,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const T=je.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=je.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(T){T!==void 0&&(V=T,this.setSize(X,$,!1))},this.getSize=function(T){return T.set(X,$)},this.setSize=function(T,O,Y=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=T,$=O,t.width=Math.floor(T*V),t.height=Math.floor(O*V),Y===!0&&(t.style.width=T+"px",t.style.height=O+"px"),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(X*V,$*V).floor()},this.setDrawingBufferSize=function(T,O,Y){X=T,$=O,V=Y,t.width=Math.floor(T*Y),t.height=Math.floor(O*Y),this.setViewport(0,0,T,O)},this.getCurrentViewport=function(T){return T.copy(C)},this.getViewport=function(T){return T.copy(te)},this.setViewport=function(T,O,Y,K){T.isVector4?te.set(T.x,T.y,T.z,T.w):te.set(T,O,Y,K),Oe.viewport(C.copy(te).multiplyScalar(V).round())},this.getScissor=function(T){return T.copy(he)},this.setScissor=function(T,O,Y,K){T.isVector4?he.set(T.x,T.y,T.z,T.w):he.set(T,O,Y,K),Oe.scissor(G.copy(he).multiplyScalar(V).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(T){Oe.setScissorTest(Ce=T)},this.setOpaqueSort=function(T){ce=T},this.setTransparentSort=function(T){de=T},this.getClearColor=function(T){return T.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor.apply(Le,arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha.apply(Le,arguments)},this.clear=function(T=!0,O=!0,Y=!0){let K=0;if(T){let B=!1;if(U!==null){const _e=U.texture.format;B=_e===vu||_e===mu||_e===pu}if(B){const _e=U.texture.type,Ae=_e===Ri||_e===tr||_e===Ys||_e===hs||_e===du||_e===hu,ze=Le.getClearColor(),He=Le.getClearAlpha(),Ke=ze.r,Je=ze.g,Ve=ze.b;Ae?(g[0]=Ke,g[1]=Je,g[2]=Ve,g[3]=He,N.clearBufferuiv(N.COLOR,0,g)):(_[0]=Ke,_[1]=Je,_[2]=Ve,_[3]=He,N.clearBufferiv(N.COLOR,0,_))}else K|=N.COLOR_BUFFER_BIT}O&&(K|=N.DEPTH_BUFFER_BIT),Y&&(K|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",ne,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),Z.dispose(),Ne.dispose(),Fe.dispose(),S.dispose(),H.dispose(),ee.dispose(),ct.dispose(),F.dispose(),De.dispose(),J.dispose(),J.removeEventListener("sessionstart",Pu),J.removeEventListener("sessionend",Du),nr.stop()};function ue(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),k=!0}function ne(){console.log("THREE.WebGLRenderer: Context Restored."),k=!1;const T=Ze.autoReset,O=Me.enabled,Y=Me.autoUpdate,K=Me.needsUpdate,B=Me.type;be(),Ze.autoReset=T,Me.enabled=O,Me.autoUpdate=Y,Me.needsUpdate=K,Me.type=B}function Se(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function $e(T){const O=T.target;O.removeEventListener("dispose",$e),Mt(O)}function Mt(T){Bt(T),Fe.remove(T)}function Bt(T){const O=Fe.get(T).programs;O!==void 0&&(O.forEach(function(Y){De.releaseProgram(Y)}),T.isShaderMaterial&&De.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,Y,K,B,_e){O===null&&(O=Te);const Ae=B.isMesh&&B.matrixWorld.determinant()<0,ze=Cp(T,O,Y,K,B);Oe.setMaterial(K,Ae);let He=Y.index,Ke=1;if(K.wireframe===!0){if(He=le.getWireframeAttribute(Y),He===void 0)return;Ke=2}const Je=Y.drawRange,Ve=Y.attributes.position;let ut=Je.start*Ke,yt=(Je.start+Je.count)*Ke;_e!==null&&(ut=Math.max(ut,_e.start*Ke),yt=Math.min(yt,(_e.start+_e.count)*Ke)),He!==null?(ut=Math.max(ut,0),yt=Math.min(yt,He.count)):Ve!=null&&(ut=Math.max(ut,0),yt=Math.min(yt,Ve.count));const wt=yt-ut;if(wt<0||wt===1/0)return;ct.setup(B,K,ze,Y,He);let ln,ht=Ee;if(He!==null&&(ln=re.get(He),ht=We,ht.setIndex(ln)),B.isMesh)K.wireframe===!0?(Oe.setLineWidth(K.wireframeLinewidth*ke()),ht.setMode(N.LINES)):ht.setMode(N.TRIANGLES);else if(B.isLine){let Ge=K.linewidth;Ge===void 0&&(Ge=1),Oe.setLineWidth(Ge*ke()),B.isLineSegments?ht.setMode(N.LINES):B.isLineLoop?ht.setMode(N.LINE_LOOP):ht.setMode(N.LINE_STRIP)}else B.isPoints?ht.setMode(N.POINTS):B.isSprite&&ht.setMode(N.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)ht.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(je.get("WEBGL_multi_draw"))ht.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Ge=B._multiDrawStarts,vi=B._multiDrawCounts,ft=B._multiDrawCount,Vn=He?re.get(He).bytesPerElement:1,wr=Fe.get(K).currentProgram.getUniforms();for(let gn=0;gn<ft;gn++)wr.setValue(N,"_gl_DrawID",gn),ht.render(Ge[gn]/Vn,vi[gn])}else if(B.isInstancedMesh)ht.renderInstances(ut,wt,B.count);else if(Y.isInstancedBufferGeometry){const Ge=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,vi=Math.min(Y.instanceCount,Ge);ht.renderInstances(ut,wt,vi)}else ht.render(ut,wt)};function pt(T,O,Y){T.transparent===!0&&T.side===si&&T.forceSinglePass===!1?(T.side=an,T.needsUpdate=!0,ca(T,O,Y),T.side=er,T.needsUpdate=!0,ca(T,O,Y),T.side=si):ca(T,O,Y)}this.compile=function(T,O,Y=null){Y===null&&(Y=T),h=Ne.get(Y),h.init(O),y.push(h),Y.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(h.pushLight(B),B.castShadow&&h.pushShadow(B))}),T!==Y&&T.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(h.pushLight(B),B.castShadow&&h.pushShadow(B))}),h.setupLights();const K=new Set;return T.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const _e=B.material;if(_e)if(Array.isArray(_e))for(let Ae=0;Ae<_e.length;Ae++){const ze=_e[Ae];pt(ze,Y,B),K.add(ze)}else pt(_e,Y,B),K.add(_e)}),y.pop(),h=null,K},this.compileAsync=function(T,O,Y=null){const K=this.compile(T,O,Y);return new Promise(B=>{function _e(){if(K.forEach(function(Ae){Fe.get(Ae).currentProgram.isReady()&&K.delete(Ae)}),K.size===0){B(T);return}setTimeout(_e,10)}je.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Hn=null;function mi(T){Hn&&Hn(T)}function Pu(){nr.stop()}function Du(){nr.start()}const nr=new rp;nr.setAnimationLoop(mi),typeof self<"u"&&nr.setContext(self),this.setAnimationLoop=function(T){Hn=T,J.setAnimationLoop(T),T===null?nr.stop():nr.start()},J.addEventListener("sessionstart",Pu),J.addEventListener("sessionend",Du),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(O),O=J.getCamera()),T.isScene===!0&&T.onBeforeRender(M,T,O,U),h=Ne.get(T,y.length),h.init(O),y.push(h),Ue.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),q.setFromProjectionMatrix(Ue),ye=this.localClippingEnabled,ie=oe.init(this.clippingPlanes,ye),f=Z.get(T,E.length),f.init(),E.push(f),J.enabled===!0&&J.isPresenting===!0){const _e=M.xr.getDepthSensingMesh();_e!==null&&Go(_e,O,-1/0,M.sortObjects)}Go(T,O,0,M.sortObjects),f.finish(),M.sortObjects===!0&&f.sort(ce,de),Pe=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Pe&&Le.addToRenderList(f,T),this.info.render.frame++,ie===!0&&oe.beginShadows();const Y=h.state.shadowsArray;Me.render(Y,T,O),ie===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=f.opaque,B=f.transmissive;if(h.setupLights(),O.isArrayCamera){const _e=O.cameras;if(B.length>0)for(let Ae=0,ze=_e.length;Ae<ze;Ae++){const He=_e[Ae];Uu(K,B,T,He)}Pe&&Le.render(T);for(let Ae=0,ze=_e.length;Ae<ze;Ae++){const He=_e[Ae];Lu(f,T,He,He.viewport)}}else B.length>0&&Uu(K,B,T,O),Pe&&Le.render(T),Lu(f,T,O);U!==null&&(R.updateMultisampleRenderTarget(U),R.updateRenderTargetMipmap(U)),T.isScene===!0&&T.onAfterRender(M,T,O),ct.resetDefaultState(),x=-1,b=null,y.pop(),y.length>0?(h=y[y.length-1],ie===!0&&oe.setGlobalState(M.clippingPlanes,h.state.camera)):h=null,E.pop(),E.length>0?f=E[E.length-1]:f=null};function Go(T,O,Y,K){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)h.pushLight(T),T.castShadow&&h.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||q.intersectsSprite(T)){K&&fe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ue);const Ae=ee.update(T),ze=T.material;ze.visible&&f.push(T,Ae,ze,Y,fe.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||q.intersectsObject(T))){const Ae=ee.update(T),ze=T.material;if(K&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),fe.copy(T.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),fe.copy(Ae.boundingSphere.center)),fe.applyMatrix4(T.matrixWorld).applyMatrix4(Ue)),Array.isArray(ze)){const He=Ae.groups;for(let Ke=0,Je=He.length;Ke<Je;Ke++){const Ve=He[Ke],ut=ze[Ve.materialIndex];ut&&ut.visible&&f.push(T,Ae,ut,Y,fe.z,Ve)}}else ze.visible&&f.push(T,Ae,ze,Y,fe.z,null)}}const _e=T.children;for(let Ae=0,ze=_e.length;Ae<ze;Ae++)Go(_e[Ae],O,Y,K)}function Lu(T,O,Y,K){const B=T.opaque,_e=T.transmissive,Ae=T.transparent;h.setupLightsView(Y),ie===!0&&oe.setGlobalState(M.clippingPlanes,Y),K&&Oe.viewport(C.copy(K)),B.length>0&&la(B,O,Y),_e.length>0&&la(_e,O,Y),Ae.length>0&&la(Ae,O,Y),Oe.buffers.depth.setTest(!0),Oe.buffers.depth.setMask(!0),Oe.buffers.color.setMask(!0),Oe.setPolygonOffset(!1)}function Uu(T,O,Y,K){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[K.id]===void 0&&(h.state.transmissionRenderTarget[K.id]=new di(1,1,{generateMipmaps:!0,type:je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float")?Sr:Ri,minFilter:_r,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));const _e=h.state.transmissionRenderTarget[K.id],Ae=K.viewport||C;_e.setSize(Ae.z,Ae.w);const ze=M.getRenderTarget();M.setRenderTarget(_e),M.getClearColor(W),j=M.getClearAlpha(),j<1&&M.setClearColor(16777215,.5),M.clear(),Pe&&Le.render(Y);const He=M.toneMapping;M.toneMapping=Ki;const Ke=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),h.setupLightsView(K),ie===!0&&oe.setGlobalState(M.clippingPlanes,K),la(T,Y,K),R.updateMultisampleRenderTarget(_e),R.updateRenderTargetMipmap(_e),je.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let Ve=0,ut=O.length;Ve<ut;Ve++){const yt=O[Ve],wt=yt.object,ln=yt.geometry,ht=yt.material,Ge=yt.group;if(ht.side===si&&wt.layers.test(K.layers)){const vi=ht.side;ht.side=an,ht.needsUpdate=!0,Iu(wt,Y,K,ln,ht,Ge),ht.side=vi,ht.needsUpdate=!0,Je=!0}}Je===!0&&(R.updateMultisampleRenderTarget(_e),R.updateRenderTargetMipmap(_e))}M.setRenderTarget(ze),M.setClearColor(W,j),Ke!==void 0&&(K.viewport=Ke),M.toneMapping=He}function la(T,O,Y){const K=O.isScene===!0?O.overrideMaterial:null;for(let B=0,_e=T.length;B<_e;B++){const Ae=T[B],ze=Ae.object,He=Ae.geometry,Ke=K===null?Ae.material:K,Je=Ae.group;ze.layers.test(Y.layers)&&Iu(ze,O,Y,He,Ke,Je)}}function Iu(T,O,Y,K,B,_e){T.onBeforeRender(M,O,Y,K,B,_e),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(M,O,Y,K,T,_e),B.transparent===!0&&B.side===si&&B.forceSinglePass===!1?(B.side=an,B.needsUpdate=!0,M.renderBufferDirect(Y,O,K,B,T,_e),B.side=er,B.needsUpdate=!0,M.renderBufferDirect(Y,O,K,B,T,_e),B.side=si):M.renderBufferDirect(Y,O,K,B,T,_e),T.onAfterRender(M,O,Y,K,B,_e)}function ca(T,O,Y){O.isScene!==!0&&(O=Te);const K=Fe.get(T),B=h.state.lights,_e=h.state.shadowsArray,Ae=B.state.version,ze=De.getParameters(T,B.state,_e,O,Y),He=De.getProgramCacheKey(ze);let Ke=K.programs;K.environment=T.isMeshStandardMaterial?O.environment:null,K.fog=O.fog,K.envMap=(T.isMeshStandardMaterial?H:S).get(T.envMap||K.environment),K.envMapRotation=K.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Ke===void 0&&(T.addEventListener("dispose",$e),Ke=new Map,K.programs=Ke);let Je=Ke.get(He);if(Je!==void 0){if(K.currentProgram===Je&&K.lightsStateVersion===Ae)return Fu(T,ze),Je}else ze.uniforms=De.getUniforms(T),T.onBeforeCompile(ze,M),Je=De.acquireProgram(ze,He),Ke.set(He,Je),K.uniforms=ze.uniforms;const Ve=K.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ve.clippingPlanes=oe.uniform),Fu(T,ze),K.needsLights=Dp(T),K.lightsStateVersion=Ae,K.needsLights&&(Ve.ambientLightColor.value=B.state.ambient,Ve.lightProbe.value=B.state.probe,Ve.directionalLights.value=B.state.directional,Ve.directionalLightShadows.value=B.state.directionalShadow,Ve.spotLights.value=B.state.spot,Ve.spotLightShadows.value=B.state.spotShadow,Ve.rectAreaLights.value=B.state.rectArea,Ve.ltc_1.value=B.state.rectAreaLTC1,Ve.ltc_2.value=B.state.rectAreaLTC2,Ve.pointLights.value=B.state.point,Ve.pointLightShadows.value=B.state.pointShadow,Ve.hemisphereLights.value=B.state.hemi,Ve.directionalShadowMap.value=B.state.directionalShadowMap,Ve.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ve.spotShadowMap.value=B.state.spotShadowMap,Ve.spotLightMatrix.value=B.state.spotLightMatrix,Ve.spotLightMap.value=B.state.spotLightMap,Ve.pointShadowMap.value=B.state.pointShadowMap,Ve.pointShadowMatrix.value=B.state.pointShadowMatrix),K.currentProgram=Je,K.uniformsList=null,Je}function Nu(T){if(T.uniformsList===null){const O=T.currentProgram.getUniforms();T.uniformsList=eo.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Fu(T,O){const Y=Fe.get(T);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function Cp(T,O,Y,K,B){O.isScene!==!0&&(O=Te),R.resetTextureUnits();const _e=O.fog,Ae=K.isMeshStandardMaterial?O.environment:null,ze=U===null?M.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:gs,He=(K.isMeshStandardMaterial?H:S).get(K.envMap||Ae),Ke=K.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Je=!!Y.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ve=!!Y.morphAttributes.position,ut=!!Y.morphAttributes.normal,yt=!!Y.morphAttributes.color;let wt=Ki;K.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(wt=M.toneMapping);const ln=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ht=ln!==void 0?ln.length:0,Ge=Fe.get(K),vi=h.state.lights;if(ie===!0&&(ye===!0||T!==b)){const Rn=T===b&&K.id===x;oe.setState(K,T,Rn)}let ft=!1;K.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==vi.state.version||Ge.outputColorSpace!==ze||B.isBatchedMesh&&Ge.batching===!1||!B.isBatchedMesh&&Ge.batching===!0||B.isBatchedMesh&&Ge.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ge.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ge.instancing===!1||!B.isInstancedMesh&&Ge.instancing===!0||B.isSkinnedMesh&&Ge.skinning===!1||!B.isSkinnedMesh&&Ge.skinning===!0||B.isInstancedMesh&&Ge.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ge.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ge.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ge.instancingMorph===!1&&B.morphTexture!==null||Ge.envMap!==He||K.fog===!0&&Ge.fog!==_e||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==oe.numPlanes||Ge.numIntersection!==oe.numIntersection)||Ge.vertexAlphas!==Ke||Ge.vertexTangents!==Je||Ge.morphTargets!==Ve||Ge.morphNormals!==ut||Ge.morphColors!==yt||Ge.toneMapping!==wt||Ge.morphTargetsCount!==ht)&&(ft=!0):(ft=!0,Ge.__version=K.version);let Vn=Ge.currentProgram;ft===!0&&(Vn=ca(K,O,B));let wr=!1,gn=!1,bs=!1;const Tt=Vn.getUniforms(),ei=Ge.uniforms;if(Oe.useProgram(Vn.program)&&(wr=!0,gn=!0,bs=!0),K.id!==x&&(x=K.id,gn=!0),wr||b!==T){Oe.buffers.depth.getReversed()?(ve.copy(T.projectionMatrix),$g(ve),Yg(ve),Tt.setValue(N,"projectionMatrix",ve)):Tt.setValue(N,"projectionMatrix",T.projectionMatrix),Tt.setValue(N,"viewMatrix",T.matrixWorldInverse);const Ui=Tt.map.cameraPosition;Ui!==void 0&&Ui.setValue(N,Be.setFromMatrixPosition(T.matrixWorld)),Xe.logarithmicDepthBuffer&&Tt.setValue(N,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Tt.setValue(N,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,gn=!0,bs=!0)}if(B.isSkinnedMesh){Tt.setOptional(N,B,"bindMatrix"),Tt.setOptional(N,B,"bindMatrixInverse");const Rn=B.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),Tt.setValue(N,"boneTexture",Rn.boneTexture,R))}B.isBatchedMesh&&(Tt.setOptional(N,B,"batchingTexture"),Tt.setValue(N,"batchingTexture",B._matricesTexture,R),Tt.setOptional(N,B,"batchingIdTexture"),Tt.setValue(N,"batchingIdTexture",B._indirectTexture,R),Tt.setOptional(N,B,"batchingColorTexture"),B._colorsTexture!==null&&Tt.setValue(N,"batchingColorTexture",B._colorsTexture,R));const Ss=Y.morphAttributes;if((Ss.position!==void 0||Ss.normal!==void 0||Ss.color!==void 0)&&Ie.update(B,Y,Vn),(gn||Ge.receiveShadow!==B.receiveShadow)&&(Ge.receiveShadow=B.receiveShadow,Tt.setValue(N,"receiveShadow",B.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(ei.envMap.value=He,ei.flipEnvMap.value=He.isCubeTexture&&He.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&O.environment!==null&&(ei.envMapIntensity.value=O.environmentIntensity),gn&&(Tt.setValue(N,"toneMappingExposure",M.toneMappingExposure),Ge.needsLights&&Pp(ei,bs),_e&&K.fog===!0&&Q.refreshFogUniforms(ei,_e),Q.refreshMaterialUniforms(ei,K,V,$,h.state.transmissionRenderTarget[T.id]),eo.upload(N,Nu(Ge),ei,R)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(eo.upload(N,Nu(Ge),ei,R),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Tt.setValue(N,"center",B.center),Tt.setValue(N,"modelViewMatrix",B.modelViewMatrix),Tt.setValue(N,"normalMatrix",B.normalMatrix),Tt.setValue(N,"modelMatrix",B.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const Rn=K.uniformsGroups;for(let Ui=0,Ii=Rn.length;Ui<Ii;Ui++){const ku=Rn[Ui];F.update(ku,Vn),F.bind(ku,Vn)}}return Vn}function Pp(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Dp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(T,O,Y){Fe.get(T.texture).__webglTexture=O,Fe.get(T.depthTexture).__webglTexture=Y;const K=Fe.get(T);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=Y===void 0,K.__autoAllocateDepthBuffer||je.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,O){const Y=Fe.get(T);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,Y=0){U=T,L=O,A=Y;let K=!0,B=null,_e=!1,Ae=!1;if(T){const He=Fe.get(T);if(He.__useDefaultFramebuffer!==void 0)Oe.bindFramebuffer(N.FRAMEBUFFER,null),K=!1;else if(He.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(He.__hasExternalTextures)R.rebindTextures(T,Fe.get(T.texture).__webglTexture,Fe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ve=T.depthTexture;if(He.__boundDepthTexture!==Ve){if(Ve!==null&&Fe.has(Ve)&&(T.width!==Ve.image.width||T.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}const Ke=T.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(Ae=!0);const Je=Fe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Je[O])?B=Je[O][Y]:B=Je[O],_e=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?B=Fe.get(T).__webglMultisampledFramebuffer:Array.isArray(Je)?B=Je[Y]:B=Je,C.copy(T.viewport),G.copy(T.scissor),I=T.scissorTest}else C.copy(te).multiplyScalar(V).floor(),G.copy(he).multiplyScalar(V).floor(),I=Ce;if(Oe.bindFramebuffer(N.FRAMEBUFFER,B)&&K&&Oe.drawBuffers(T,B),Oe.viewport(C),Oe.scissor(G),Oe.setScissorTest(I),_e){const He=Fe.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+O,He.__webglTexture,Y)}else if(Ae){const He=Fe.get(T.texture),Ke=O||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,He.__webglTexture,Y||0,Ke)}x=-1},this.readRenderTargetPixels=function(T,O,Y,K,B,_e,Ae){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=Fe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ae!==void 0&&(ze=ze[Ae]),ze){Oe.bindFramebuffer(N.FRAMEBUFFER,ze);try{const He=T.texture,Ke=He.format,Je=He.type;if(!Xe.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xe.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-K&&Y>=0&&Y<=T.height-B&&N.readPixels(O,Y,K,B,Ye.convert(Ke),Ye.convert(Je),_e)}finally{const He=U!==null?Fe.get(U).__webglFramebuffer:null;Oe.bindFramebuffer(N.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(T,O,Y,K,B,_e,Ae){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=Fe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ae!==void 0&&(ze=ze[Ae]),ze){const He=T.texture,Ke=He.format,Je=He.type;if(!Xe.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xe.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=T.width-K&&Y>=0&&Y<=T.height-B){Oe.bindFramebuffer(N.FRAMEBUFFER,ze);const Ve=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ve),N.bufferData(N.PIXEL_PACK_BUFFER,_e.byteLength,N.STREAM_READ),N.readPixels(O,Y,K,B,Ye.convert(Ke),Ye.convert(Je),0);const ut=U!==null?Fe.get(U).__webglFramebuffer:null;Oe.bindFramebuffer(N.FRAMEBUFFER,ut);const yt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await qg(N,yt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ve),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,_e),N.deleteBuffer(Ve),N.deleteSync(yt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,O=null,Y=0){T.isTexture!==!0&&(Is("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,T=arguments[1]);const K=Math.pow(2,-Y),B=Math.floor(T.image.width*K),_e=Math.floor(T.image.height*K),Ae=O!==null?O.x:0,ze=O!==null?O.y:0;R.setTexture2D(T,0),N.copyTexSubImage2D(N.TEXTURE_2D,Y,0,0,Ae,ze,B,_e),Oe.unbindTexture()},this.copyTextureToTexture=function(T,O,Y=null,K=null,B=0){T.isTexture!==!0&&(Is("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,T=arguments[1],O=arguments[2],B=arguments[3]||0,Y=null);let _e,Ae,ze,He,Ke,Je,Ve,ut,yt;const wt=T.isCompressedTexture?T.mipmaps[B]:T.image;Y!==null?(_e=Y.max.x-Y.min.x,Ae=Y.max.y-Y.min.y,ze=Y.isBox3?Y.max.z-Y.min.z:1,He=Y.min.x,Ke=Y.min.y,Je=Y.isBox3?Y.min.z:0):(_e=wt.width,Ae=wt.height,ze=wt.depth||1,He=0,Ke=0,Je=0),K!==null?(Ve=K.x,ut=K.y,yt=K.z):(Ve=0,ut=0,yt=0);const ln=Ye.convert(O.format),ht=Ye.convert(O.type);let Ge;O.isData3DTexture?(R.setTexture3D(O,0),Ge=N.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(R.setTexture2DArray(O,0),Ge=N.TEXTURE_2D_ARRAY):(R.setTexture2D(O,0),Ge=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,O.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,O.unpackAlignment);const vi=N.getParameter(N.UNPACK_ROW_LENGTH),ft=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Vn=N.getParameter(N.UNPACK_SKIP_PIXELS),wr=N.getParameter(N.UNPACK_SKIP_ROWS),gn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,wt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,wt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,He),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ke),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Je);const bs=T.isDataArrayTexture||T.isData3DTexture,Tt=O.isDataArrayTexture||O.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const ei=Fe.get(T),Ss=Fe.get(O),Rn=Fe.get(ei.__renderTarget),Ui=Fe.get(Ss.__renderTarget);Oe.bindFramebuffer(N.READ_FRAMEBUFFER,Rn.__webglFramebuffer),Oe.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ui.__webglFramebuffer);for(let Ii=0;Ii<ze;Ii++)bs&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Fe.get(T).__webglTexture,B,Je+Ii),T.isDepthTexture?(Tt&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Fe.get(O).__webglTexture,B,yt+Ii),N.blitFramebuffer(He,Ke,_e,Ae,Ve,ut,_e,Ae,N.DEPTH_BUFFER_BIT,N.NEAREST)):Tt?N.copyTexSubImage3D(Ge,B,Ve,ut,yt+Ii,He,Ke,_e,Ae):N.copyTexSubImage2D(Ge,B,Ve,ut,yt+Ii,He,Ke,_e,Ae);Oe.bindFramebuffer(N.READ_FRAMEBUFFER,null),Oe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Tt?T.isDataTexture||T.isData3DTexture?N.texSubImage3D(Ge,B,Ve,ut,yt,_e,Ae,ze,ln,ht,wt.data):O.isCompressedArrayTexture?N.compressedTexSubImage3D(Ge,B,Ve,ut,yt,_e,Ae,ze,ln,wt.data):N.texSubImage3D(Ge,B,Ve,ut,yt,_e,Ae,ze,ln,ht,wt):T.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,B,Ve,ut,_e,Ae,ln,ht,wt.data):T.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,B,Ve,ut,wt.width,wt.height,ln,wt.data):N.texSubImage2D(N.TEXTURE_2D,B,Ve,ut,_e,Ae,ln,ht,wt);N.pixelStorei(N.UNPACK_ROW_LENGTH,vi),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ft),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Vn),N.pixelStorei(N.UNPACK_SKIP_ROWS,wr),N.pixelStorei(N.UNPACK_SKIP_IMAGES,gn),B===0&&O.generateMipmaps&&N.generateMipmap(Ge),Oe.unbindTexture()},this.copyTextureToTexture3D=function(T,O,Y=null,K=null,B=0){return T.isTexture!==!0&&(Is("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,K=arguments[1]||null,T=arguments[2],O=arguments[3],B=arguments[4]||0),Is('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,O,Y,K,B)},this.initRenderTarget=function(T){Fe.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),Oe.unbindTexture()},this.resetState=function(){L=0,A=0,U=null,Oe.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}}class Na extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class sS extends on{constructor(e=null,t=1,i=1,r,s,a,o,l,c=Kt,u=Kt,d,p){super(null,a,o,l,c,u,r,s,d,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xo extends ra{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new at(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Mo=new z,bo=new z,th=new Ct,Rs=new zo,Fa=new Bo,Rl=new z,nh=new z;class aS extends mn{constructor(e=new Qn,t=new xo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Mo.fromBufferAttribute(t,r-1),bo.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Mo.distanceTo(bo);e.setAttribute("lineDistance",new Kn(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fa.copy(i.boundingSphere),Fa.applyMatrix4(r),Fa.radius+=s,e.ray.intersectsSphere(Fa)===!1)return;th.copy(r).invert(),Rs.copy(e.ray).applyMatrix4(th);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,p=i.attributes.position;if(u!==null){const m=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=m,f=g-1;_<f;_+=c){const h=u.getX(_),E=u.getX(_+1),y=ka(this,e,Rs,l,h,E);y&&t.push(y)}if(this.isLineLoop){const _=u.getX(g-1),f=u.getX(m),h=ka(this,e,Rs,l,_,f);h&&t.push(h)}}else{const m=Math.max(0,a.start),g=Math.min(p.count,a.start+a.count);for(let _=m,f=g-1;_<f;_+=c){const h=ka(this,e,Rs,l,_,_+1);h&&t.push(h)}if(this.isLineLoop){const _=ka(this,e,Rs,l,g-1,m);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function ka(n,e,t,i,r,s){const a=n.geometry.attributes.position;if(Mo.fromBufferAttribute(a,r),bo.fromBufferAttribute(a,s),t.distanceSqToSegment(Mo,bo,Rl,nh)>i)return;Rl.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Rl);if(!(l<e.near||l>e.far))return{distance:l,point:nh.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const ih=new z,rh=new z;class kc extends aS{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)ih.fromBufferAttribute(t,r),rh.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+ih.distanceTo(rh);e.setAttribute("lineDistance",new Kn(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}const Oa=new z,Ba=new z,Cl=new z,za=new Un;class oS extends Qn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const r=Math.pow(10,4),s=Math.cos(ts*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],u=["a","b","c"],d=new Array(3),p={},m=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:_,b:f,c:h}=za;if(_.fromBufferAttribute(o,c[0]),f.fromBufferAttribute(o,c[1]),h.fromBufferAttribute(o,c[2]),za.getNormal(Cl),d[0]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,d[1]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,d[2]=`${Math.round(h.x*r)},${Math.round(h.y*r)},${Math.round(h.z*r)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let E=0;E<3;E++){const y=(E+1)%3,M=d[E],k=d[y],L=za[u[E]],A=za[u[y]],U=`${M}_${k}`,x=`${k}_${M}`;x in p&&p[x]?(Cl.dot(p[x].normal)<=s&&(m.push(L.x,L.y,L.z),m.push(A.x,A.y,A.z)),p[x]=null):U in p||(p[U]={index0:c[E],index1:c[y],normal:Cl.clone()})}}for(const g in p)if(p[g]){const{index0:_,index1:f}=p[g];Oa.fromBufferAttribute(o,_),Ba.fromBufferAttribute(o,f),m.push(Oa.x,Oa.y,Oa.z),m.push(Ba.x,Ba.y,Ba.z)}this.setAttribute("position",new Kn(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}const sh=new Ct;class ah{constructor(e,t,i=0,r=1/0){this.ray=new zo(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new _u,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return sh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sh),this}intersectObject(e,t=!0,i=[]){return Oc(e,this,i,t),i.sort(oh),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Oc(e[r],this,i,t);return i.sort(oh),i}}function oh(n,e){return n.distance-e.distance}function Oc(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let a=0,o=s.length;a<o;a++)Oc(s[a],e,t,!0)}}class lh{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(qt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class lS extends kc{constructor(e,t=16776960){const i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],s=new Qn;s.setIndex(new An(i,1)),s.setAttribute("position",new Kn(r,3)),super(s,new xo({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){const t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}}class cS extends Er{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:cu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=cu);const ch={type:"change"},yu={type:"start"},up={type:"end"},Ha=new zo,uh=new ni,uS=Math.cos(70*$f.DEG2RAD),Ft=new z,cn=2*Math.PI,gt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Pl=1e-6;class dS extends cS{constructor(e,t=null){super(e,t),this.state=gt.NONE,this.enabled=!0,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Jr.ROTATE,MIDDLE:Jr.DOLLY,RIGHT:Jr.PAN},this.touches={ONE:Xr.ROTATE,TWO:Xr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new yr,this._lastTargetPosition=new z,this._quat=new yr().setFromUnitVectors(e.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new lh,this._sphericalDelta=new lh,this._scale=1,this._panOffset=new z,this._rotateStart=new et,this._rotateEnd=new et,this._rotateDelta=new et,this._panStart=new et,this._panEnd=new et,this._panDelta=new et,this._dollyStart=new et,this._dollyEnd=new et,this._dollyDelta=new et,this._dollyDirection=new z,this._mouse=new et,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=fS.bind(this),this._onPointerDown=hS.bind(this),this._onPointerUp=pS.bind(this),this._onContextMenu=bS.bind(this),this._onMouseWheel=gS.bind(this),this._onKeyDown=_S.bind(this),this._onTouchStart=xS.bind(this),this._onTouchMove=MS.bind(this),this._onMouseDown=mS.bind(this),this._onMouseMove=vS.bind(this),this._interceptControlDown=SS.bind(this),this._interceptControlUp=yS.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ch),this.update(),this.state=gt.NONE}update(e=null){const t=this.object.position;Ft.copy(t).sub(this.target),Ft.applyQuaternion(this._quat),this._spherical.setFromVector3(Ft),this.autoRotate&&this.state===gt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=cn:i>Math.PI&&(i-=cn),r<-Math.PI?r+=cn:r>Math.PI&&(r-=cn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Ft.setFromSpherical(this._spherical),Ft.applyQuaternion(this._quatInverse),t.copy(this.target).add(Ft),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Ft.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const o=new z(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new z(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Ft.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Ha.origin.copy(this.object.position),Ha.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ha.direction))<uS?this.object.lookAt(this.target):(uh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ha.intersectPlane(uh,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Pl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Pl||this._lastTargetPosition.distanceToSquared(this.target)>Pl?(this.dispatchEvent(ch),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?cn/60*this.autoRotateSpeed*e:cn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Ft.setFromMatrixColumn(t,0),Ft.multiplyScalar(-e),this._panOffset.add(Ft)}_panUp(e,t){this.screenSpacePanning===!0?Ft.setFromMatrixColumn(t,1):(Ft.setFromMatrixColumn(t,0),Ft.crossVectors(this.object.up,Ft)),Ft.multiplyScalar(e),this._panOffset.add(Ft)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;Ft.copy(r).sub(this.target);let s=Ft.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=e-i.left,s=t-i.top,a=i.width,o=i.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(cn*this._rotateDelta.x/t.clientHeight),this._rotateUp(cn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(cn*this._rotateDelta.x/t.clientHeight),this._rotateUp(cn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new et,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function hS(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function fS(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function pS(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(up),this.state=gt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function mS(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Jr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=gt.DOLLY;break;case Jr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=gt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=gt.ROTATE}break;case Jr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=gt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=gt.PAN}break;default:this.state=gt.NONE}this.state!==gt.NONE&&this.dispatchEvent(yu)}function vS(n){switch(this.state){case gt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case gt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case gt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function gS(n){this.enabled===!1||this.enableZoom===!1||this.state!==gt.NONE||(n.preventDefault(),this.dispatchEvent(yu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(up))}function _S(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function xS(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Xr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=gt.TOUCH_ROTATE;break;case Xr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=gt.TOUCH_PAN;break;default:this.state=gt.NONE}break;case 2:switch(this.touches.TWO){case Xr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=gt.TOUCH_DOLLY_PAN;break;case Xr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=gt.TOUCH_DOLLY_ROTATE;break;default:this.state=gt.NONE}break;default:this.state=gt.NONE}this.state!==gt.NONE&&this.dispatchEvent(yu)}function MS(n){switch(this._trackPointer(n),this.state){case gt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case gt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case gt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case gt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=gt.NONE}}function bS(n){this.enabled!==!1&&n.preventDefault()}function SS(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function yS(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const it={Position:0,Direction:1,Right:2,Up:3,Light:4,ShutterDepth:5,ShutterAngle:6,Barndoor:7,Extra:8},ti=9,bn=16,to=1.1,dh=`
uniform highp sampler2D lampData;
uniform int lampCount;
uniform highp sampler2D occlusionAtlas;

vec4 lampAt(int i, int column) { return texelFetch(lampData, ivec2(column, i), 0); }

vec2 rot2(vec2 v, float deg) {
  float a = radians(deg);
  float c = cos(a), s = sin(a);
  return vec2(c * v.x - s * v.y, s * v.x + c * v.y);
}

// 1 = light passes, 0 = blocked by the blade that enters from direction dir.
float blade(vec2 p, vec2 dir, float depth, float angle, float soft) {
  vec2 n = rot2(dir, angle);
  float d = dot(p - dir * (1.0 - depth), n);
  return 1.0 - smoothstep(-soft, soft, d);
}

const float BARNDOOR_SOFT = 0.22;

// One lamp's table row, read once per lamp (not per raymarch step).
struct Lamp {
  vec4 pos;    // xyz, tan half field
  vec4 dir;    // axis, softness
  vec4 right;  // right, falloff
  vec4 up;     // up, iris
  vec4 light;  // rgb, has shutters
  vec4 depth;  // shutter depths
  vec4 angle;  // shutter angles
  vec4 door;   // barndoors
  vec4 extra;  // shutter rotation, barndoor rotation, tile, range
};

Lamp loadLamp(int i) {
  Lamp l;
  l.pos = lampAt(i, ${it.Position});
  l.dir = lampAt(i, ${it.Direction});
  l.right = lampAt(i, ${it.Right});
  l.up = lampAt(i, ${it.Up});
  l.light = lampAt(i, ${it.Light});
  l.depth = lampAt(i, ${it.ShutterDepth});
  l.angle = lampAt(i, ${it.ShutterAngle});
  l.door = lampAt(i, ${it.Barndoor});
  l.extra = lampAt(i, ${it.Extra});
  return l;
}

// The beam mask at p (beam axis = 0, length 1 = the field edge, +x right, +y top seen from behind the lamp).
float lampMask(Lamp l, vec2 p) {
  float soft = max(l.dir.w, 0.002);
  float r = length(p);
  float t = 1.0 - smoothstep(1.0 - soft, 1.0 + soft, r);
  if (t <= 0.0) return 0.0;
  t *= 1.0 - smoothstep(l.up.w - soft, l.up.w + soft, r);
  if (l.light.w > 0.5) {
    vec2 ps = rot2(p, -l.extra.x);
    t *= blade(ps, vec2(0.0, 1.0), l.depth.x, l.angle.x, soft);
    t *= blade(ps, vec2(1.0, 0.0), l.depth.y, l.angle.y, soft);
    t *= blade(ps, vec2(0.0, -1.0), l.depth.z, l.angle.z, soft);
    t *= blade(ps, vec2(-1.0, 0.0), l.depth.w, l.angle.w, soft);
  }
  if (dot(l.door, l.door) > 0.0) {
    vec2 pb = rot2(p, -l.extra.y);
    vec4 d = l.door * 2.0 * (1.0 + BARNDOOR_SOFT) - BARNDOOR_SOFT;
    t *= blade(pb, vec2(0.0, 1.0), d.x, 0.0, BARNDOOR_SOFT);
    t *= blade(pb, vec2(1.0, 0.0), d.y, 0.0, BARNDOOR_SOFT);
    t *= blade(pb, vec2(0.0, -1.0), d.z, 0.0, BARNDOOR_SOFT);
    t *= blade(pb, vec2(-1.0, 0.0), d.w, 0.0, BARNDOOR_SOFT);
  }
  return t * mix(1.0, l.right.w, r * r);
}

// 1 = lit, 0 = behind scenery, for a point at depth z along the beam axis and mask position p.
float lampOcclusion(Lamp l, vec2 p, float z) {
  float tile = l.extra.z;
  if (tile < 0.0) return 1.0;
  vec2 uv = p / ${to.toFixed(2)} * 0.5 + 0.5;
  if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) return 1.0;
  vec2 cell = vec2(mod(tile, ${bn}.0), floor(tile / ${bn}.0));
  float stored = textureLod(occlusionAtlas, (cell + uv) / ${bn}.0, 0.0).r * l.extra.w;
  return z <= stored + 0.03 + 0.01 * z ? 1.0 : 0.0;
}

// A world point in the lamp's beam space: xy = mask position (field edge = 1), z = depth along the axis.
vec3 lampSpace(Lamp l, vec3 world) {
  vec3 v = world - l.pos.xyz;
  float z = dot(v, l.dir.xyz);
  vec2 q = vec2(dot(v, l.right.xyz), dot(v, l.up.xyz));
  return vec3(q / max(z * l.pos.w, 1e-4), z);
}
`,Eu=[{kind:"hall",label:"Zaal",title:"Vanuit de zaal, achter het publiek (toets 1)"},{kind:"top",label:"Bovenaanzicht",title:"Recht van boven, zoals het plan: publiek onderaan (toets 2)"},{kind:"side",label:"Zijaanzicht",title:"Van opzij, vanaf jardin (links vanuit de zaal), publiek rechts (toets 3)"},{kind:"seat",label:"Vanaf een stoel",title:"Wat een toeschouwer op een stoel ziet (toets 4)"}];function dp(n){return Eu.some(e=>e.kind===n)}const hp=[{quality:"low",label:"laag"},{quality:"normal",label:"normaal"},{quality:"high",label:"hoog"}];function Bc(n){return hp.some(e=>e.quality===n)}function ES(n){return n.mobile||n.cores!==void 0&&n.cores<=4||n.memoryGb!==void 0&&n.memoryGb<=4||!n.floatTargets?"low":"normal"}function wS(n,e,t){return Bc(n)?n:Bc(e)?e:ES(t())}const TS={low:{pixelRatioCap:1,beamDivisor:4,beamSteps:8,tileSize:128},normal:{pixelRatioCap:2,beamDivisor:2,beamSteps:16,tileSize:256},high:{pixelRatioCap:2,beamDivisor:1,beamSteps:32,tileSize:256}},zc={position:[0,3.2,17],target:[0,1.6,-3],fov:45},hh=30,AS=45;function fp(n){const e={minX:-7,maxX:7,minZ:-9,maxZ:2,maxY:8},t=n.boxes.filter(i=>!i.piece);t.length>0&&(e.minX=Math.min(...t.map(i=>i.center[0]-i.size[0]/2)),e.maxX=Math.max(...t.map(i=>i.center[0]+i.size[0]/2)),e.minZ=Math.min(...t.map(i=>i.center[2]-i.size[2]/2)),e.maxZ=Math.max(...t.map(i=>i.center[2]+i.size[2]/2)),e.maxY=Math.max(...t.map(i=>i.center[1]+i.size[1]/2)));for(const i of n.lamps)e.maxY=Math.max(e.maxY,i.position[1]);return e}function fh(n,e,t,i){const r=Math.tan(t*Math.PI/360);return Math.max(e/r,n/(r*i))*1.08}function pp(n){if(n.seats&&n.seats.length>0)return n.seats;const e=fp(n),t=e.maxZ,i=[0,1.2,Math.min(0,e.minZ)*.4],r=o=>t+.5+o+.5,s=o=>-1+o*.27+1.2,a=Math.min(e.maxX-e.minX,13)/2-.26;return[{name:"Eerste rij midden",eye:[0,s(0),r(0)],lookAt:i,fromVenue:!1},{name:"Laatste rij midden",eye:[0,s(14),r(14)],lookAt:i,fromVenue:!1},{name:"Eerste rij uiterst links",eye:[-a,s(0),r(0)],lookAt:i,fromVenue:!1},{name:"Eerste rij uiterst rechts",eye:[a,s(0),r(0)],lookAt:i,fromVenue:!1}]}function mp(n,e,t,i=0){const r=fp(e),s=(r.minX+r.maxX)/2,a=(r.minZ+r.maxZ)/2;switch(n){case"top":{const o=Math.max(fh((r.maxX-r.minX)/2,(r.maxZ-r.minZ)/2,hh,t),r.maxY+2);return{position:[s,o,a+o*.001],target:[s,0,a],fov:hh}}case"side":{const o=zc.fov,l=fh((r.maxZ-r.minZ)/2,r.maxY/2,o,t);return{position:[r.minX-l,r.maxY/2,a],target:[s,r.maxY/2,a],fov:o}}case"seat":{const o=pp(e),l=o[Math.min(Math.max(0,i),o.length-1)];return{position:[...l.eye],target:[...l.lookAt],fov:AS}}default:return zc}}const ph=1/2e3,RS=.6,CS=4;function PS(n){const e=parseInt(n.replace("#","").slice(0,6),16);return Number.isNaN(e)?[1,1,1]:[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255]}const DS=450;function LS(n,e,t){const i=Math.asin($f.clamp(e.y,-1,1))+t;return i>=-.02||n.y<=0?40:Math.min(40,n.y/-Math.sin(i)*Math.cos(t)+.5)}class jn{constructor(e,t,i={}){this.host=e,this.lamps=t.lamps,this.looks=new Float32Array(this.lamps.length*Sn),this.lamps.forEach((a,o)=>{const l=o*Sn,c=new z(...a.focus).sub(new z(...a.position)).normalize();this.looks.set([0,...PS(a.color),c.x,c.y,c.z,a.fieldAngle,a.candela],l)}),this.quality=i.quality??"normal",this.settings=TS[this.quality],this.renderer=new rS({antialias:!1,preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(i.pixelRatio??Math.min(window.devicePixelRatio,this.settings.pixelRatioCap)),this.renderer.info.autoReset=!1,this.renderer.autoClear=!1,e.appendChild(this.renderer.domElement),this.camera=new fn(45,16/9,.1,100),this.controls=new dS(this.camera,this.renderer.domElement),this.placeCamera(i.view??zc),this.controls.addEventListener("change",()=>this.stale=!0),this.controls.addEventListener("start",()=>this.move=null);const r=Math.max(1,this.lamps.length);this.lampData=new Float32Array(ti*r*4),this.lampTable=new sS(this.lampData,ti,r,Fn,Yn),this.lampTable.minFilter=this.lampTable.magFilter=Kt;const s=this.settings.tileSize;this.occlusion=new di(s*bn,s*bn,{type:Yn,format:fu,minFilter:Kt,magFilter:Kt,depthBuffer:!0}),this.occlusionMaterial=new kn({glslVersion:jr,uniforms:{range:{value:30}},vertexShader:`
        out float viewDepth;
        void main() {
          vec4 view = modelViewMatrix * vec4(position, 1.0);
          viewDepth = -view.z;
          gl_Position = projectionMatrix * view;
        }`,fragmentShader:`
        uniform float range;
        in float viewDepth;
        out vec4 color;
        void main() { color = vec4(viewDepth / range, 0.0, 0.0, 1.0); }`,side:si}),this.sceneTarget=this.makeSceneTarget(1,1),this.beamTarget=this.makeBeamTarget(1,1),this.composite=new Gt(new sa(2,2),this.compositeMaterial()),this.compositeScene.add(this.composite),this.fillLampTable(),this.buildStage(t),this.buildBeams(),this.lamps.forEach((a,o)=>this.dirtyOcclusion.add(o)),this.resize(),this.observer=new ResizeObserver(()=>this.resize()),this.observer.observe(e)}stats={frames:0,drawCalls:0,occlusionRenders:0,maskRenders:0,tableUploads:0,cpuMs:0};renderer;camera;controls;world=new Na;occluders=new Na;beams=new Na;lampTable;lampData;occlusion;occlusionMaterial;sceneTarget;beamTarget;composite;compositeScene=new Na;screenCamera=new sp(-1,1,1,-1,0,1);surfaceMaterials=[];beamMaterials=[];bodies=[];marker=new kc(new oS(new oi(.45,.45,.6)),new xo({color:5088255}));sightRays=null;pieces=new Map;pieceBoxes=new Map;actors=new Map;figure=new oi(1,1,1).translate(0,.5,0);blockingMarker=new lS(new ai,5227511);blockingSelected=null;beamMeshes=[];lamps;looks;staleAim=new Set;dirtyOcclusion=new Set;levelsDirty=!0;haze=.4;stale=!0;quality;settings;move=null;observer;dispose(){this.setSightRays([]),this.observer.disconnect(),this.controls.dispose();for(const e of[this.world,this.occluders,this.beams,this.compositeScene])e.traverse(t=>{t instanceof Gt&&(t.geometry.dispose(),(Array.isArray(t.material)?t.material:[t.material]).forEach(i=>i.dispose()))});this.lampTable.dispose(),this.occlusion.dispose(),this.sceneTarget.dispose(),this.beamTarget.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}setHaze(e){this.haze=e,this.stale=!0;for(const t of this.beamMaterials)t.uniforms.haze.value=e}setLevels(e){const t=Float32Array.from(this.looks);for(let i=0;i<this.lamps.length;i++)t[i*Sn+mt.Level]=e[i]??0;this.setLooks(t)}setLooks(e,t=!0){const i=new at;for(let s=0;s<this.lamps.length;s++){const a=s*Sn;let o=!1,l=!1;for(let c=0;c<Sn;c++){const u=e[a+c]??this.looks[a+c];this.looks[a+c]!==u&&(this.looks[a+c]=u,c>=mt.DirX&&c<=mt.Field&&(l=!0),c!==mt.Field&&(o=!0))}if(o){i.setRGB(this.looks[a+mt.Red],this.looks[a+mt.Green],this.looks[a+mt.Blue],yn);const c=this.looks[a+mt.Candela]*this.looks[a+mt.Level];this.beamMeshes[s]&&(this.beamMeshes[s].visible=c>0),this.lampData.set([i.r*c,i.g*c,i.b*c],(s*ti+it.Light)*4),this.levelsDirty=!0}l&&(this.writeGeometry(s),this.placeBeam(s),this.staleAim.add(s),this.lampData[(s*ti+it.Extra)*4+2]=-1,this.levelsDirty=!0)}let r=t?1/0:CS;for(const s of this.staleAim){if(r--<=0)break;this.staleAim.delete(s),this.dirtyOcclusion.add(s)}}lookOf(e){return Array.from(this.looks.subarray(e*Sn,(e+1)*Sn))}get view(){const e=this.camera.position,t=this.controls.target;return{position:[e.x,e.y,e.z],target:[t.x,t.y,t.z],fov:this.camera.fov}}get aspect(){return this.camera.aspect}setView(e,t=!0){this.move=t?{from:this.view,to:e,start:performance.now()}:null,t||this.placeCamera(e),this.stale=!0}get moving(){return this.move!==null}placeCamera(e){this.camera.position.set(...e.position),this.controls.target.set(...e.target),this.camera.fov!==e.fov&&(this.camera.fov=e.fov,this.camera.updateProjectionMatrix()),this.controls.update(),this.stale=!0}stepMove(e){if(!this.move)return;const{from:t,to:i,start:r}=this.move,s=Math.min(1,(e-r)/DS),a=s*s*(3-2*s),o=(l,c)=>l.map((u,d)=>u+(c[d]-u)*a);this.placeCamera({position:o(t.position,i.position),target:o(t.target,i.target),fov:t.fov+(i.fov-t.fov)*a}),s>=1&&(this.move=null)}renderIfStale(){return this.stepMove(performance.now()),!this.stale&&!this.levelsDirty&&this.dirtyOcclusion.size===0?!1:(this.render(),!0)}render(){this.stale=!1;const e=performance.now();this.renderer.info.reset(),this.stats.tableUploads=0,this.levelsDirty&&(this.lampTable.needsUpdate=!0,this.levelsDirty=!1,this.stats.tableUploads=1),this.renderOcclusion(),this.renderer.setRenderTarget(this.sceneTarget),this.renderer.setClearColor(0,1),this.renderer.clear(),this.renderer.render(this.world,this.camera);for(const t of this.beamMaterials)t.uniforms.sceneDepth.value=this.sceneTarget.depthTexture,t.uniforms.inverseProjection.value.copy(this.camera.projectionMatrixInverse),t.uniforms.cameraWorld.value.copy(this.camera.matrixWorld);this.renderer.setRenderTarget(this.beamTarget),this.renderer.setClearColor(0,0),this.renderer.clear(),this.haze>0&&this.renderer.render(this.beams,this.camera),this.renderer.setRenderTarget(null),this.renderer.clear(),this.renderer.render(this.compositeScene,this.screenCamera),this.stats.drawCalls=this.renderer.info.render.calls,this.stats.frames++,this.stats.cpuMs=performance.now()-e}pick(e,t){const i=this.renderer.domElement.getBoundingClientRect(),r=new et((e-i.left)/i.width*2-1,-((t-i.top)/i.height)*2+1),s=new ah;s.setFromCamera(r,this.camera);let a=null,o=1/0;const l=new ai,c=new z;for(const u of this.bodies)if(l.setFromObject(u).expandByScalar(.2),s.ray.intersectBox(l,c)){const d=c.distanceTo(this.camera.position);d<o&&(o=d,a=u.userData.lamp)}return a}select(e){const t=e===null?void 0:this.bodies[e];this.marker.visible=!!t,t&&(this.marker.position.copy(t.position),this.marker.quaternion.copy(t.quaternion)),this.stale=!0}setStage(e){const t=[];for(const[i,r]of this.pieces){const s=e.pieces?.[i]??!0;if(r[0].visible===s)continue;const a=jn.boundsOf(r)??(r[0].updateMatrixWorld(),new ai().setFromObject(r[0]));t.push(a);for(const o of r)o.visible=s}for(const i of e.actors??[]){const r=this.actors.get(i.id);if(!r)continue;const[s,a,o]=i.pose==="lying"?[.45,.3,r.height]:i.pose==="seated"?[.45,r.height*.72,.6]:[.45,r.height,.3],l=jn.boundsOf(r.meshes);let c=!1;for(const d of r.meshes){const p=d.matrix.clone(),m=d.visible;d.visible=i.visible,d.position.set(...i.position),d.rotation.y=i.facing*Math.PI/180,d.scale.set(s,a,o),d.updateMatrix(),d.updateMatrixWorld(),(m!==d.visible||!p.equals(d.matrix))&&(c=!0)}if(!c)continue;l&&t.push(l);const u=jn.boundsOf(r.meshes);u&&t.push(u)}this.dirtyLampsSeeing(t),this.updateBlockingMarker()}setSightRays(e){if(this.sightRays&&(this.world.remove(this.sightRays),this.sightRays.geometry.dispose(),this.sightRays.material.dispose(),this.sightRays=null,this.stale=!0),e.length===0)return;const t=new Float32Array(e.length*6),i=new Float32Array(e.length*6);e.forEach((a,o)=>{t.set([...a.from,...a.to],o*6);const l=new at(a.color);i.set([l.r,l.g,l.b,l.r,l.g,l.b],o*6)});const r=new Qn;r.setAttribute("position",new An(t,3)),r.setAttribute("color",new An(i,3));const s=new xo({vertexColors:!0,depthTest:!1,transparent:!0,opacity:.9});this.sightRays=new kc(r,s),this.sightRays.renderOrder=10,this.world.add(this.sightRays),this.stale=!0}get sightRayCount(){return this.sightRays?this.sightRays.geometry.getAttribute("position").count/2:0}occludersChanged(){this.lamps.forEach((e,t)=>this.dirtyOcclusion.add(t)),this.stale=!0}addBox(e){const t=new oi(...e.size),i=new Gt(t,this.surfaceMaterial(new at(e.color)));i.position.set(...e.center),i.rotation.y=e.rotationY*Math.PI/180,i.updateMatrixWorld(),this.world.add(i);const r=[i];if(e.occluder){const s=new Gt(t,this.occlusionMaterial);s.position.copy(i.position),s.rotation.copy(i.rotation),s.updateMatrixWorld(),this.occluders.add(s),r.push(s)}e.piece&&(i.userData.piece=e.piece,this.pieces.set(e.piece,r),this.pieceBoxes.set(e.piece,JSON.stringify(e)))}addFigure(e){const t=new Gt(this.figure,this.surfaceMaterial(new at(e.color))),i=new Gt(this.figure,this.occlusionMaterial);t.visible=i.visible=!1,t.userData.actor=e.id,this.world.add(t),this.occluders.add(i),this.actors.set(e.id,{height:e.height,color:e.color,meshes:[t,i]})}removeMeshes(e,t){for(const i of e)i.removeFromParent(),i.material!==this.occlusionMaterial&&i.material.dispose();t&&e[0]?.geometry.dispose()}static boundsOf(e){const t=e[0];return t?.visible?(t.updateMatrixWorld(),new ai().setFromObject(t)):null}syncBlocking(e,t){const i=[],r=new Set(e.map(a=>a.piece));for(const[a,o]of[...this.pieces]){if(r.has(a))continue;const l=jn.boundsOf(o);l&&i.push(l),this.removeMeshes(o,!0),this.pieces.delete(a),this.pieceBoxes.delete(a)}for(const a of e){if(!a.piece||this.pieceBoxes.get(a.piece)===JSON.stringify(a))continue;const o=this.pieces.get(a.piece);let l=!0;if(o){l=o[0].visible;const d=jn.boundsOf(o);d&&i.push(d),this.removeMeshes(o,!0)}this.addBox(a);const c=this.pieces.get(a.piece);for(const d of c)d.visible=l;const u=jn.boundsOf(c);u&&i.push(u)}const s=new Set(t.map(a=>a.id));for(const[a,o]of[...this.actors]){if(s.has(a))continue;const l=jn.boundsOf(o.meshes);l&&i.push(l),this.removeMeshes(o.meshes,!1),this.actors.delete(a)}for(const a of t){const o=this.actors.get(a.id);if(!o)this.addFigure(a);else{if(o.color!==a.color){const l=new at(a.color);o.meshes[0].material.uniforms.albedo.value.set(l.r,l.g,l.b),o.color=a.color}o.height=a.height}}this.dirtyLampsSeeing(i),this.updateBlockingMarker(),this.stale=!0}pickBlocking(e,t){const i=this.rayAt(e,t),r=[...[...this.actors.values()].map(o=>o.meshes[0]),...[...this.pieces.values()].map(o=>o[0])].filter(o=>o.visible),s=i.intersectObjects(r,!1)[0];if(!s)return null;const a=s.object.userData;return a.actor?{kind:"actor",id:a.actor,distance:s.distance}:{kind:"piece",id:a.piece,distance:s.distance}}floorPoint(e,t){const i=new z;return this.rayAt(e,t).ray.intersectPlane(new ni(new z(0,1,0),0),i)?[i.x,i.z]:null}aimPoint(e,t){const i=this.rayAt(e,t),r=[...[...this.actors.values()].flatMap(o=>o.meshes),...[...this.pieces.values()].flat()].filter(o=>o.visible),s=i.intersectObjects(r,!1)[0];if(s)return[s.point.x,s.point.y,s.point.z];const a=new z;return i.ray.intersectPlane(new ni(new z(0,1,0),0),a)?[a.x,0,a.z]:null}lampDistance(e,t,i){const r=this.bodies[i],s=new z;return!r||!this.rayAt(e,t).ray.intersectBox(new ai().setFromObject(r),s)?1/0:s.distanceTo(this.camera.position)}dragTo(e,t,i){const r=e.kind==="actor"?this.actors.get(e.id)?.meshes:this.pieces.get(e.id);if(!r)return;const s=[],a=jn.boundsOf(r);a&&s.push(a);for(const l of r)l.position.x=t,l.position.z=i,l.updateMatrix(),l.updateMatrixWorld();const o=jn.boundsOf(r);o&&s.push(o),this.dirtyLampsSeeing(s),this.updateBlockingMarker(),this.stale=!0}set cameraControls(e){this.controls.enabled=e}selectBlocking(e){this.blockingSelected=e,this.updateBlockingMarker(),this.stale=!0}updateBlockingMarker(){const e=this.blockingSelected,t=e?e.kind==="actor"?this.actors.get(e.id)?.meshes[0]:this.pieces.get(e.id)?.[0]:void 0;this.blockingMarker.visible=!!t?.visible,t?.visible&&(t.updateMatrixWorld(),this.blockingMarker.box.setFromObject(t).expandByScalar(.03))}rayAt(e,t){const i=this.renderer.domElement.getBoundingClientRect(),r=new et((e-i.left)/i.width*2-1,-((t-i.top)/i.height)*2+1),s=new ah;return s.setFromCamera(r,this.camera),s}dirtyLampsSeeing(e){if(e.length===0)return;const t=new fn(90,1,.05,40),i=new Mu,r=new Ct;this.lamps.forEach((s,a)=>{this.dirtyOcclusion.has(a)||(this.occlusionCamera(a,t),i.setFromProjectionMatrix(r.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),e.some(o=>i.intersectsBox(o))&&this.dirtyOcclusion.add(a))}),this.stale=!0}occlusionCamera(e,t){const i=e*ti*4,r=this.lampData[i+it.Position*4+3],s=this.lampData[i+it.Extra*4+3],a=this.lamps[e];return t.fov=2*Math.atan(r*to)*180/Math.PI,t.far=s,t.position.set(...a.position),t.up.set(this.lampData[i+it.Up*4],this.lampData[i+it.Up*4+1],this.lampData[i+it.Up*4+2]),t.lookAt(new z(...a.position).add(this.direction(e))),t.updateProjectionMatrix(),t.updateMatrixWorld(),s}resize(){const e=Math.max(1,this.host.clientWidth),t=Math.max(1,this.host.clientHeight);this.renderer.setSize(e,t,!0),this.camera.aspect=e/t,this.camera.updateProjectionMatrix();const i=this.renderer.getPixelRatio();this.sceneTarget.dispose(),this.beamTarget.dispose(),this.sceneTarget=this.makeSceneTarget(Math.round(e*i),Math.round(t*i));const r=this.settings.beamDivisor;this.beamTarget=this.makeBeamTarget(Math.max(1,Math.round(e*i/r)),Math.max(1,Math.round(t*i/r)));const s=this.composite.material;s.uniforms.sceneColor.value=this.sceneTarget.texture,s.uniforms.beamColor.value=this.beamTarget.texture;for(const a of this.beamMaterials)a.uniforms.screenSize.value.set(e*i,t*i);this.stale=!0}makeSceneTarget(e,t){const i=new di(e,t,{type:Sr});return i.depthTexture=new Su(e,t,tr),i}makeBeamTarget(e,t){return new di(e,t,{type:Sr,depthBuffer:!1})}fillLampTable(){this.lamps.forEach((e,t)=>{const i=e.shutters,r=e.barndoors,s=(a,o)=>this.lampData.set(o,(t*ti+a)*4);s(it.Right,[0,0,0,e.falloff]),s(it.Up,[0,0,0,e.iris]),s(it.Light,[0,0,0,i?1:0]),s(it.ShutterDepth,i?[i[0],i[2],i[4],i[6]]:[0,0,0,0]),s(it.ShutterAngle,i?[i[1],i[3],i[5],i[7]]:[0,0,0,0]),s(it.Barndoor,r?[r[0],r[1],r[2],r[3]]:[0,0,0,0]),s(it.Extra,[i?i[8]:0,r?r[4]:0,t<bn*bn?t:-1,0]),this.writeGeometry(t)}),this.lampTable.needsUpdate=!0}direction(e){const t=e*Sn;return new z(this.looks[t+mt.DirX],this.looks[t+mt.DirY],this.looks[t+mt.DirZ]).normalize()}writeGeometry(e){const t=this.lamps[e],i=new z(0,1,0),r=new z(...t.position),s=this.direction(e),a=this.looks[e*Sn+mt.Field],o=new z().crossVectors(s,Math.abs(s.y)>.999?new z(0,0,-1):i).normalize(),l=new z().crossVectors(o,s).normalize(),c=Math.tan(a/2*Math.PI/180),u=LS(r,s,a*Math.PI/360),d=e*ti*4;this.lampData.set([r.x,r.y,r.z,c],d+it.Position*4),this.lampData.set([s.x,s.y,s.z,t.softness],d+it.Direction*4),this.lampData.set([o.x,o.y,o.z],d+it.Right*4),this.lampData.set([l.x,l.y,l.z],d+it.Up*4),this.lampData[d+it.Extra*4+3]=u}placeBeam(e){const t=e*ti*4,i=this.lampData[t+it.Position*4+3],r=this.lampData[t+it.Extra*4+3],s=new z(...this.lamps[e].position).add(this.direction(e)),a=this.beamMeshes[e];if(a){a.lookAt(s);const o=i*to*r;a.scale.set(o,o,r)}this.bodies[e]?.lookAt(s)}buildStage(e){for(const r of e.boxes)this.addBox(r);for(const r of e.actors??[])this.addFigure(r);this.blockingMarker.visible=!1,this.world.add(this.blockingMarker);const t=new oi(.25,.25,.4),i=new xu({color:723723});this.lamps.forEach((r,s)=>{const a=new Gt(t,i);a.position.set(...r.position),a.lookAt(new z(...r.position).add(this.direction(s))),a.userData.lamp=s,this.bodies.push(a),this.world.add(a)}),this.marker.visible=!1,this.world.add(this.marker)}surfaceMaterial(e){const t=new kn({glslVersion:jr,uniforms:{lampData:{value:this.lampTable},lampCount:{value:this.lamps.length},occlusionAtlas:{value:this.occlusion.texture},albedo:{value:new z(e.r,e.g,e.b)},exposure:{value:ph}},vertexShader:`
        out vec3 worldPos;
        out vec3 worldNormal;
        void main() {
          vec4 w = modelMatrix * vec4(position, 1.0);
          worldPos = w.xyz;
          worldNormal = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,fragmentShader:`
        precision highp float;
        ${dh}
        uniform vec3 albedo;
        uniform float exposure;
        in vec3 worldPos;
        in vec3 worldNormal;
        out vec4 color;
        void main() {
          vec3 n = normalize(worldNormal);
          vec3 lux = vec3(0.0);
          for (int i = 0; i < lampCount; i++) {
            vec4 light = lampAt(i, ${it.Light});
            if (light.r + light.g + light.b <= 0.0) continue;
            Lamp l = loadLamp(i);
            vec3 s = lampSpace(l, worldPos);
            if (s.z < 0.05 || dot(s.xy, s.xy) > 1.4) continue;
            float m = lampMask(l, s.xy);
            if (m <= 0.0) continue;
            vec3 v = worldPos - l.pos.xyz;
            float d2 = max(dot(v, v), 0.01);
            float ndl = max(dot(n, -v * inversesqrt(d2)), 0.0);
            if (ndl <= 0.0) continue;
            lux += l.light.rgb * (m * ndl * lampOcclusion(l, s.xy, s.z) / d2);
          }
          color = vec4(albedo * (lux * exposure + 0.002), 1.0);
        }`});return this.surfaceMaterials.push(t),t}buildBeams(){const e=new oi(2,2,1);e.translate(0,0,.5),this.lamps.forEach((t,i)=>{const r=i*ti*4,s=this.lampData[r+it.Position*4+3],a=this.lampData[r+it.Extra*4+3],o=this.beamMaterial(i),l=new Gt(e,o);l.position.set(...t.position),l.lookAt(new z(...t.position).add(this.direction(i)));const c=s*to*a;l.scale.set(c,c,a),l.frustumCulled=!1,l.visible=!1,this.beamMeshes.push(l),this.beams.add(l)})}beamMaterial(e){const t=new kn({glslVersion:jr,uniforms:{lampData:{value:this.lampTable},lampCount:{value:this.lamps.length},occlusionAtlas:{value:this.occlusion.texture},lampIndex:{value:e},haze:{value:this.haze},gain:{value:RS},sceneDepth:{value:null},screenSize:{value:new et(1,1)},inverseProjection:{value:new Ct},cameraWorld:{value:new Ct}},vertexShader:`
        out vec3 worldPos;
        void main() {
          vec4 w = modelMatrix * vec4(position, 1.0);
          worldPos = w.xyz;
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,fragmentShader:`
        precision highp float;
        ${dh}
        uniform int lampIndex;
        uniform float haze;
        uniform float gain;
        uniform highp sampler2D sceneDepth;
        uniform vec2 screenSize;
        uniform mat4 inverseProjection;
        uniform mat4 cameraWorld;
        in vec3 worldPos;
        out vec4 color;

        // Restrict [t0, t1] to the half-space dot(n, o + t d) <= c.
        void clipPlane(vec3 n, float c, vec3 o, vec3 d, inout float t0, inout float t1) {
          float dn = dot(n, d);
          float num = c - dot(n, o);
          if (abs(dn) < 1e-6) { if (num < 0.0) t1 = -1.0; }
          else if (dn < 0.0) t0 = max(t0, num / dn);
          else t1 = min(t1, num / dn);
        }

        float henyeyGreenstein(float cosTheta, float g) {
          float g2 = g * g;
          return (1.0 - g2) / (12.566 * pow(1.0 + g2 - 2.0 * g * cosTheta, 1.5));
        }

        void main() {
          Lamp l = loadLamp(lampIndex);
          vec4 light = l.light;
          if (light.r + light.g + light.b <= 0.0 || haze <= 0.0) discard;
          vec2 uv = gl_FragCoord.xy * ${this.settings.beamDivisor.toFixed(1)} / screenSize;
          float depth = texture(sceneDepth, uv).r;
          vec4 view = inverseProjection * vec4(uv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
          vec3 scene = (cameraWorld * vec4(view.xyz / view.w, 1.0)).xyz;
          vec3 eye = cameraPosition;
          vec3 toScene = scene - eye;
          float sceneT = length(toScene);
          vec3 rayDir = normalize(worldPos - eye);

          vec4 pos = l.pos;
          vec3 dir = l.dir.xyz;
          vec3 right = l.right.xyz;
          vec3 up = l.up.xyz;
          float range = l.extra.w;
          vec3 rel = eye - pos.xyz;
          vec3 o = vec3(dot(rel, right), dot(rel, up), dot(rel, dir));
          vec3 d = vec3(dot(rayDir, right), dot(rayDir, up), dot(rayDir, dir));
          float tanHalf = pos.w;
          float t0 = 0.0, t1 = sceneT;
          clipPlane(vec3(1.0, 0.0, -tanHalf), 0.0, o, d, t0, t1);
          clipPlane(vec3(-1.0, 0.0, -tanHalf), 0.0, o, d, t0, t1);
          clipPlane(vec3(0.0, 1.0, -tanHalf), 0.0, o, d, t0, t1);
          clipPlane(vec3(0.0, -1.0, -tanHalf), 0.0, o, d, t0, t1);
          clipPlane(vec3(0.0, 0.0, -1.0), -0.05, o, d, t0, t1);
          clipPlane(vec3(0.0, 0.0, 1.0), range, o, d, t0, t1);
          if (t1 <= t0) discard;

          const int STEPS = ${this.settings.beamSteps};
          float jitter = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
          float dt = (t1 - t0) / float(STEPS);
          float sum = 0.0;
          for (int k = 0; k < STEPS; k++) {
            vec3 p = o + d * (t0 + (float(k) + jitter) * dt);
            vec2 q = p.xy / (p.z * tanHalf);
            float m = lampMask(l, q);
            if (m <= 0.0) continue;
            m *= lampOcclusion(l, q, p.z);
            float r2 = max(dot(p, p), 0.01);
            sum += m * henyeyGreenstein(dot(p, -d) * inversesqrt(r2), 0.6) / r2;
          }
          color = vec4(light.rgb * (haze * gain * sum * dt), 1.0);
        }`,side:an,transparent:!0,depthTest:!1,depthWrite:!1,blending:Kl});return this.beamMaterials.push(t),t}compositeMaterial(){return new kn({glslVersion:jr,uniforms:{sceneColor:{value:null},beamColor:{value:null},exposure:{value:ph}},vertexShader:`
        out vec2 screenUv;
        void main() { screenUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
        precision highp float;
        uniform sampler2D sceneColor;
        uniform sampler2D beamColor;
        uniform float exposure;
        in vec2 screenUv;
        out vec4 color;
        vec3 aces(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
        void main() {
          vec3 hdr = texture(sceneColor, screenUv).rgb + texture(beamColor, screenUv).rgb * exposure;
          color = vec4(pow(aces(hdr), vec3(1.0 / 2.2)), 1.0);
        }`,depthTest:!1,depthWrite:!1})}renderOcclusion(){if(this.dirtyOcclusion.size===0)return;const e=new fn(90,1,.05,40),t=this.settings.tileSize;this.renderer.setRenderTarget(this.occlusion),this.occlusion.scissorTest=!0;for(const i of this.dirtyOcclusion){if(i>=bn*bn)continue;const r=i*ti*4,s=this.occlusionCamera(i,e);this.occlusionMaterial.uniforms.range.value=s;const a=i%bn*t,o=Math.floor(i/bn)*t;this.occlusion.viewport.set(a,o,t,t),this.occlusion.scissor.set(a,o,t,t),this.renderer.setRenderTarget(this.occlusion),this.renderer.setClearColor(16777215,1),this.renderer.clear(!0,!0,!1),this.renderer.render(this.occluders,e),this.stats.occlusionRenders++,this.lampData[r+it.Extra*4+2]!==i&&(this.lampData[r+it.Extra*4+2]=i,this.lampTable.needsUpdate=!0)}this.occlusion.scissorTest=!1,this.occlusion.viewport.set(0,0,t*bn,t*bn),this.dirtyOcclusion.clear()}}const US="kloarte",IS=1,NS=/magicq|\.shw$|\.xhw$|status\.dat$/i;let mh;function FS(){return mh??=new Promise((n,e)=>{const t=indexedDB.open(US,IS);t.onupgradeneeded=()=>{const i=t.result;i.createObjectStore("projects",{keyPath:"name"}),i.createObjectStore("files",{keyPath:["project","path"]}).createIndex("project","project")},t.onsuccess=()=>n(t.result),t.onerror=()=>e(t.error)}),mh}async function aa(n,e){const t=await FS();return new Promise((i,r)=>{const s=t.transaction(["projects","files"],n),a=e(s.objectStore("projects"),s.objectStore("files"));s.oncomplete=()=>i(a),s.onerror=()=>r(s.error),s.onabort=()=>r(s.error??new Error("Transaction aborted"))})}function vp(n){return{get result(){return n.result}}}let vh=!1;async function gp(){if(!vh){vh=!0;try{await navigator.storage?.persist?.()}catch{}}}function Hc(n,e){if(!n.trim()||/[\\/]/.test(n))throw new Error(`Not a project name: ${n}`);if(e!==void 0&&(NS.test(e)||e.startsWith("/")||e.split("/").includes("..")))throw new Error(`Kloarte keeps no ${e}`)}async function kS(){return[...(await aa("readonly",e=>vp(e.getAll()))).result].sort((e,t)=>e.name.localeCompare(t.name))}async function OS(n){return(await aa("readonly",(t,i)=>vp(i.index("project").getAll(IDBKeyRange.only(n))))).result}async function gh(n,e){Hc(n),e.forEach(t=>Hc(n,t.path)),await gp(),await aa("readwrite",(t,i)=>{const r=i.index("project").getAllKeys(IDBKeyRange.only(n));r.onsuccess=()=>{for(const s of r.result)i.delete(s);for(const s of e)i.put(_p(n,s.path,s.content));t.put({name:n,saved:new Date().toISOString(),files:e.length})}})}async function BS(n,e,t){Hc(n,e),await gp(),await aa("readwrite",(i,r)=>{r.put(_p(n,e,t));const s=r.index("project").count(IDBKeyRange.only(n));s.onsuccess=()=>i.put({name:n,saved:new Date().toISOString(),files:s.result})})}async function zS(n){await aa("readwrite",(e,t)=>{const i=t.index("project").getAllKeys(IDBKeyRange.only(n));i.onsuccess=()=>i.result.forEach(r=>t.delete(r)),e.delete(n)})}function _p(n,e,t){return typeof t=="string"?{project:n,path:e,text:t}:{project:n,path:e,blob:t}}const xp=/\.(ya?ml|json)$/i,wu=/(^|\/)(\.git|\.vscode|node_modules)(\/|$)|magicq|\.shw$|\.xhw$|status\.dat$/i,HS=8*1024*1024;function Tu(n,e){return xp.test(n)&&!wu.test(n)&&e<=HS}const VS=typeof window<"u"&&typeof window.showDirectoryPicker=="function";async function Vc(n,e,t){for await(const[i,r]of n.entries()){const s=e+i;if(r.kind==="directory")wu.test(s+"/")||await Vc(r,s+"/",t);else{const a=await r.getFile();Tu(s,a.size)&&t.push({path:s,text:await a.text()})}}}async function GS(n,e){const t=e.split("/");try{let i=n;for(const s of t.slice(0,-1))i=await i.getDirectoryHandle(s);return await(await(await i.getFileHandle(t[t.length-1])).getFile()).text()}catch(i){if(i.name==="NotFoundError")return;throw i}}async function WS(n,e,t){if(wu.test(e)||!xp.test(e))throw new Error(`Kloarte writes no ${e}`);const i=e.split("/");let r=n;for(const o of i.slice(0,-1))r=await r.getDirectoryHandle(o,{create:!0});const a=await(await r.getFileHandle(i[i.length-1],{create:!0})).createWritable();await a.write(t),await a.close()}async function XS(){if(VS)try{const n=await window.showDirectoryPicker({id:"kloarte-project",mode:"readwrite"}),e=[];return await Vc(n,"",e),{name:n.name,files:e,write:(t,i)=>WS(n,t,i),read:t=>GS(n,t),reread:async()=>{const t=[];return await Vc(n,"",t),t}}}catch(n){if(n.name==="AbortError")return null;throw n}return new Promise(n=>{const e=document.createElement("input");e.type="file",e.webkitdirectory=!0,e.addEventListener("change",async()=>{const t=[...e.files??[]];if(t.length===0)return n(null);const i=t[0].webkitRelativePath.split("/")[0],r=[];for(const s of t){const a=s.webkitRelativePath.split("/").slice(1).join("/");Tu(a,s.size)&&r.push({path:a,text:await s.text()})}n({name:i,files:r})}),e.addEventListener("cancel",()=>n(null)),e.click()})}const jS=(()=>{const n=new Uint32Array(256);for(let e=0;e<256;e++){let t=e;for(let i=0;i<8;i++)t=t&1?3988292384^t>>>1:t>>>1;n[e]=t>>>0}return n})();function qS(n){let e=4294967295;for(let t=0;t<n.length;t++)e=jS[(e^n[t])&255]^e>>>8;return(e^4294967295)>>>0}function $S(n){const e=n.getHours()<<11|n.getMinutes()<<5|n.getSeconds()>>1,t=Math.max(1980,n.getFullYear())-1980<<9|n.getMonth()+1<<5|n.getDate();return[e,t]}function YS(n,e,t=new Date){const i=new TextEncoder,[r,s]=$S(t),a=[],o=[];let l=0;for(const p of e){const m=i.encode(`${n}/${p.path}`),g=i.encode(p.text),_=qS(g),f=new Uint8Array(30+m.length),h=new DataView(f.buffer);h.setUint32(0,67324752,!0),h.setUint16(4,20,!0),h.setUint16(6,2048,!0),h.setUint16(8,0,!0),h.setUint16(10,r,!0),h.setUint16(12,s,!0),h.setUint32(14,_,!0),h.setUint32(18,g.length,!0),h.setUint32(22,g.length,!0),h.setUint16(26,m.length,!0),f.set(m,30);const E=new Uint8Array(46+m.length),y=new DataView(E.buffer);y.setUint32(0,33639248,!0),y.setUint16(4,20,!0),y.setUint16(6,20,!0),y.setUint16(8,2048,!0),y.setUint16(10,0,!0),y.setUint16(12,r,!0),y.setUint16(14,s,!0),y.setUint32(16,_,!0),y.setUint32(20,g.length,!0),y.setUint32(24,g.length,!0),y.setUint16(28,m.length,!0),y.setUint32(42,l,!0),E.set(m,46),a.push(f,g),o.push(E),l+=f.length+g.length}const c=o.reduce((p,m)=>p+m.length,0),u=new Uint8Array(22),d=new DataView(u.buffer);return d.setUint32(0,101010256,!0),d.setUint16(8,e.length,!0),d.setUint16(10,e.length,!0),d.setUint32(12,c,!0),d.setUint32(16,l,!0),new Blob([...a,...o,u],{type:"application/zip"})}async function KS(n){const e=new Blob([n]).stream().pipeThrough(new DecompressionStream("deflate-raw"));return new Uint8Array(await new Response(e).arrayBuffer())}async function ZS(n){const e=new Uint8Array(await n.arrayBuffer()),t=new DataView(e.buffer);let i=e.length-22;for(;i>=0&&t.getUint32(i,!0)!==101010256;)i--;if(i<0)throw new Error("Dit is geen zip-bestand.");const r=t.getUint16(i+10,!0);let s=t.getUint32(i+16,!0);const a=new TextDecoder,o=[];for(let u=0;u<r;u++){if(t.getUint32(s,!0)!==33639248)throw new Error("Het zip-bestand is beschadigd.");const d=t.getUint16(s+10,!0),p=t.getUint32(s+20,!0),m=t.getUint32(s+24,!0),g=t.getUint16(s+28,!0),_=t.getUint16(s+30,!0),f=t.getUint16(s+32,!0),h=t.getUint32(s+42,!0),E=a.decode(e.subarray(s+46,s+46+g)).replace(/\\/g,"/");if(s+=46+g+_+f,E.endsWith("/")||!Tu(E,m))continue;const y=h+30+t.getUint16(h+26,!0)+t.getUint16(h+28,!0),M=e.subarray(y,y+p);d!==0&&d!==8||o.push({path:E,text:a.decode(d===8?await KS(M):M)})}const l=new Set(o.map(u=>u.path.includes("/")?u.path.split("/")[0]:""));if(l.size===1&&!l.has("")){const[u]=l;return{name:u,files:o.map(d=>({path:d.path.slice(u.length+1),text:d.text}))}}const c=o.find(u=>!u.path.includes("/")&&u.path.endsWith(".kloarte.yaml"));return{name:c?c.path.replace(/\.kloarte\.yaml$/,""):"Project",files:o}}function Gc(n,e){const t=URL.createObjectURL(n),i=document.createElement("a");i.href=t,i.download=e,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(t),1e4)}class JS{constructor(e){this.target=e}handler;get active(){return!!this.handler}update(e){e&&!this.handler?(this.handler=t=>{t.preventDefault(),t.returnValue=""},this.target.addEventListener("beforeunload",this.handler)):!e&&this.handler&&(this.target.removeEventListener("beforeunload",this.handler),this.handler=void 0)}}const QS={set:(n,e)=>setTimeout(n,e),clear:n=>clearTimeout(n)};class ey{constructor(e,t=()=>{},i=1e3,r=QS){this.save=e,this.changed=t,this.delay=i,this.timers=r}timer;running;again=!1;state="idle";schedule(){this.stopTimer(),this.timer=this.timers.set(()=>{this.timer=void 0,this.flush()},this.delay),this.running||this.set("pending")}flush(){return this.stopTimer(),this.running?(this.again=!0,this.running):(this.set("saving"),this.running=(async()=>{let e=!1;do{this.again=!1;try{await this.save(),e=!1}catch{e=!0}}while(this.again);this.running=void 0,this.set(e?"failed":this.timer!==void 0?"pending":"idle")})(),this.running)}cancel(){this.stopTimer(),this.running||this.set("idle")}stopTimer(){this.timer!==void 0&&this.timers.clear(this.timer),this.timer=void 0}set(e){e!==this.state&&(this.state=e,this.changed(e))}}class ty{constructor(e,t){this.folder=e;for(const i of t)this.known.set(i.path,i.text)}known=new Map;async changedOutside(e){const t=[];for(const i of e){const r=await this.folder.read(i);r!==void 0&&r!==this.known.get(i)&&t.push(i)}return t}async write(e,t){await this.folder.write(e,t),this.known.set(e,t)}}async function ny(n){const e=await n?.persisted?.().catch(()=>{}),t=await n?.estimate?.().catch(()=>{});return{persisted:e,usage:t?.usage,quota:t?.quota}}function _h(n){return n<1024*1024?`${Math.max(0,Math.round(n/1024))} kB`:n<1024**3?`${(n/1024**2).toFixed(1).replace(".",",")} MB`:`${(n/1024**3).toFixed(1).replace(".",",")} GB`}function iy(n){const e=n.usage!==void 0&&n.quota?` Gebruikt: ${_h(n.usage)} van ${_h(n.quota)}.`:"";return n.persisted===!0?`De browser bewaart deze projecten blijvend (niet gewist bij plaatsgebrek).${e}`:`${n.persisted===!1?"De browser gaf geen blijvende opslag":"Deze browser zegt niet of de opslag blijvend is"}: bij plaatsgebrek of na een tijd niet gebruiken kan hij deze projecten wissen.${e} Download geregeld een zip als reservekopie.`}const v=En({project:"",cues:[],step:-1,lamps:[],selected:null,ownLevel:null,details:null,mover:null,aiming:!1,haze:40,licence:"Geen licentie (alleen bekijken)",licenceState:"none",licenceInfo:void 0,edit:{canUndo:!1,canRedo:!1,canSave:!1,unsaved:[]},writable:!1,autosave:!1,saveState:"idle",saveAsk:!1,conflicts:[],storage:"",place:"demo",canEdit:!0,stored:[],dialog:"",presenting:!1,screens:[],notes:[],canNote:!0,noteAreas:[],canReview:!0,blocking:null,picked:null,canBlock:!0,canScenery:!0,view:"hall",seat:0,seats:[],sightlines:!1,contextLost:!1,quality:"normal",message:"",stats:""}),Wc=[{value:"direction",label:"Regie"},{value:"acting",label:"Spel"},{value:"lighting",label:"Licht"},{value:"scenery",label:"Decor"},{value:"sightline",label:"Zichtlijnen"},{value:"venue",label:"Zaal en techniek"},{value:"accessSafety",label:"Veiligheid en toegang"},{value:"other",label:"Overig"}],ry={rigging:"Ophanging",dimmingPower:"Dimmers en stroom",console:"Lichttafel",artNetSacn:"Art-Net / sACN",networking:"Netwerk",stageGeometry:"Podium"},Mp=[{value:"info",label:"Info"},{value:"medium",label:"Te doen"},{value:"high",label:"Veiligheid / dringend"}];function Mr(n){return Wc.find(e=>e.value===n)?.label??ry[n]??n}function Au(n){return Mp.find(e=>e.value===n)?.label??(n==="low"?"Laag":n)}function Ru(n){return{hall:"zaal",top:"bovenaanzicht",side:"zijaanzicht",seat:"stoel"}[n??""]??n??""}function sy(n,e){return e?"lighting":n==="seat"?"sightline":n==="top"||n==="side"?"scenery":"direction"}const ay=["direction","acting","lighting","scenery","sightline","venue"];function no(n){return["direction","acting","lighting","scenery","sightline"].includes(n)?n:"venue"}function oy(n,e){const t=e.search.toLowerCase().split(/\s+/).filter(Boolean);return n.filter(i=>{if(e.category&&i.category!==e.category||e.status==="open"&&i.done||e.status==="done"&&!i.done||e.author&&(i.author??"")!==e.author)return!1;const r=[i.title,i.text,i.author,i.cueNumber&&`cue ${i.cueNumber}`,i.lampName,i.seat,Mr(i.category)].filter(Boolean).join(" ").toLowerCase();return t.every(s=>r.includes(s))})}function bp(n){const e=[];return n.cueNumber?e.push(n.cueGone?`cue ${n.cueNumber} (verwijderd)`:`cue ${n.cueNumber}`):e.push("voor de eerste cue"),n.lampName&&e.push(`lamp ${n.lampName}`),n.camera==="seat"&&n.seat?e.push(`stoel ${n.seat}`):n.camera&&e.push(Ru(n.camera)),e.join(", ")}function Sp(n){if(!n)return"";const e=new Date(n);return Number.isNaN(e.getTime())?n:e.toLocaleString("nl-BE",{dateStyle:"short",timeStyle:"short"})}const ly={direction:"regie: maak er een lijst van voor de regisseur, per scène / cue; licht verander je hier niet voor.",acting:"spel: maak er een lijst van voor de spelers en de regie; ga na of de blocking (acteurs per cue) moet veranderen.",lighting:"licht: stel per notitie de wijziging van cuewaarden, focus of mechaniek van de lamp voor.",scenery:"decor: stel de wijziging van decorstukken of van wat ze per cue doen voor.",sightline:"zichtlijnen: controleer het zicht vanaf de genoemde stoelen (review_sightlines) en stel een oplossing voor.",venue:"zaal en techniek: maak er een technische actielijst van voor de zaaltechnicus.",accessSafety:"veiligheid: zet deze bovenaan; stel geen oplossing voor zonder ze uitdrukkelijk te laten bevestigen."};function cy(n,e,t){const i=[...new Set(e.map(s=>s.category))],r=[`Verwerk de notities van het Kloarte-project "${n}" (${e.length} notities, ${t}).`,"Kloarte is een lichtvisualisatie voor theater; het open project is bereikbaar via de Kloarte-MCP-server (list_venue_records, update_venue_record, cuetools).","","Werkwijze:","1. Groepeer de notities per categorie en per cue, met de dringende (veiligheid) eerst.","2. Stel per notitie een concrete actie voor. Per categorie:",...i.map(s=>`   - ${ly[s]??`${Mr(s)}: stel een actie voor.`}`),'3. Staat er "veranderd sinds de notitie" bij een cue, ga dan eerst na of de notitie nog geldt.',"4. Verander niets in het project en bewaar niets (save_project) zonder mijn bevestiging; zet een notitie pas op afgehandeld (status resolved) als ik dat zeg.","5. Eindig met een korte lijst van open vragen.","","Notities:"];for(const s of e){const a=[Mr(s.category),Au(s.severity),s.done?"afgehandeld":"open",bp(s)+(s.changed?" (cue veranderd sinds de notitie)":""),[s.author,Sp(s.occurredAt)].filter(Boolean).join(", ")].filter(Boolean);r.push(`- [${s.id}] ${a.join(" | ")}`);for(const o of s.text.split(`
`))r.push(`  ${o}`)}return r.join(`
`)+`
`}function uy(n){const e=n??"";return/[",\r\n]/.test(e)?`"${e.replace(/"/g,'""')}"`:e}function dy(n){const e=["id","categorie","ernst","status","cue","veranderd","lamp","zicht","stoel","auteur","datum","titel","tekst"],t=n.map(i=>[i.id,Mr(i.category),Au(i.severity),i.done?"afgehandeld":"open",i.cueNumber??"",i.changed?"ja":"",i.lampName??"",Ru(i.camera),i.seat??"",i.author??"",i.occurredAt??"",i.title,i.text]);return[e,...t].map(i=>i.map(uy).join(",")).join(`\r
`)+`\r
`}function hy(n){const e=[];let t=[],i="",r=!1;for(let s=0;s<n.length;s++){const a=n[s];r?a==='"'&&n[s+1]==='"'?(i+='"',s++):a==='"'?r=!1:i+=a:a==='"'?r=!0:a===","?(t.push(i),i=""):a===`
`||a==="\r"?(a==="\r"&&n[s+1]===`
`&&s++,t.push(i),e.push(t),t=[],i=""):i+=a}return(i||t.length)&&(t.push(i),e.push(t)),e}function fy(n,e){document.getElementById("print-view")?.remove();const[t=[],...i]=hy(e),r=document.createElement("div");r.id="print-view";const s=document.createElement("h1");s.textContent=n;const a=document.createElement("table"),o=a.createTHead().insertRow();for(const u of t){const d=document.createElement("th");d.textContent=u,o.appendChild(d)}const l=a.createTBody();for(const u of i){const d=l.insertRow();for(const p of u)d.insertCell().textContent=p}r.append(s,a),document.body.appendChild(r),document.body.classList.add("printing");const c=()=>{document.body.classList.remove("printing"),r.remove(),window.removeEventListener("afterprint",c)};window.addEventListener("afterprint",c),window.print()}const yp="kloarte",py="kloarte-present";function my(n){const e=t=>Math.round(t*1e3)/1e3;return{position:n.position.map(e),target:n.target.map(e),fov:Math.round(n.fov*100)/100}}function vy(n,e,t){return n>0?e-Math.max(0,t-n):e-1e9}class gy{constructor(e,t,i=new BroadcastChannel(yp)){this.source=e,this.window=t,this.channel=i,this.channel.onmessage=r=>this.receive(r.data)}channel;last="";projectTimer;connected=!1;get open(){return this.channel!==null}tick(e){if(!this.channel)return;if(this.window?.closed){this.close(!1);return}if(!this.connected)return;const t=JSON.stringify(e);t!==this.last&&(this.last=t,this.post({type:"state",state:e}))}projectChanged(){!this.channel||!this.connected||this.projectTimer!==void 0||(this.projectTimer=setTimeout(()=>{this.projectTimer=void 0,this.sendProject()},300))}close(e=!0){this.channel&&(e&&this.post({type:"bye",from:"main"}),clearTimeout(this.projectTimer),this.projectTimer=void 0,this.channel.onmessage=null,this.channel.close(),this.channel=null,this.connected=!1,e&&this.window&&!this.window.closed&&this.window.close(),this.window=null,this.source.ended())}receive(e){e.type==="hello"?(this.connected=!0,this.last="",this.sendProject()):e.type==="bye"&&e.from==="present"&&this.close(!1)}sendProject(){const e=this.source.project();e&&this.post({type:"project",...e}),this.last=""}post(e){this.channel?.postMessage(e)}}function _y(n,e=new BroadcastChannel(yp),t=window){let i,r=!0;const s=o=>{r&&(r=!1,o&&e.postMessage({type:"bye",from:"present"}),e.onmessage=null,e.close(),t.removeEventListener("pagehide",a))},a=()=>s(!0);return e.onmessage=o=>{const l=o.data;l.type==="project"?(n.openProject(l.name,l.files),i&&n.applyState(i)):l.type==="state"?(i=l.state,n.applyState(i)):l.type==="bye"&&l.from==="main"&&(s(!1),n.ended())},t.addEventListener("pagehide",a),e.postMessage({type:"hello"}),()=>s(!0)}async function xy(n=4e3){const e=window;if(typeof e.getScreenDetails!="function")return[];try{const t=await Promise.race([e.getScreenDetails(),new Promise((i,r)=>setTimeout(()=>r(new Error("timeout")),n))]);return t.screens.filter(i=>i!==t.currentScreen)}catch{return[]}}function My(n){const e=new URLSearchParams(n.search),t=new URLSearchParams;for(const i of["dpr","nosw"])e.has(i)&&t.set(i,e.get(i));return t.set("present","1"),`${n.pathname}?${t.toString()}`}function by(n){return window.open(n,py,"popup,width=960,height=540")}function xh(n,e){try{n.moveTo(e.availLeft,e.availTop),n.resizeTo(e.availWidth,e.availHeight)}catch{}}const Sy=.05,Pn=15;let nn=null;function Mh(n,e=!1){const t=e?.01:Sy;return Math.round(Math.round(n/t)*t*100)/100}function pi(n,e=!1){const t=n==="actor"?v.canBlock:v.canScenery;return!t&&!e&&(v.message=n==="actor"?"Je licentie laat de blokkering niet toe (claim blocking:edit).":"Je licentie laat het decor bewerken niet toe (claim scenery:edit)."),t}function Vo(){if(!P.core)return;const n=P.core.blockingAt(v.step);n.actors&&(v.blocking=n,v.picked&&!(v.picked.kind==="actor"?n.actors:n.pieces).some(e=>e.id===v.picked.id)&&(v.picked=null),P.renderer?.syncBlocking(n.boxes,n.figures),P.renderer?.setStage(P.core.stageAfter(v.step)),P.renderer?.selectBlocking(v.picked),P.scene&&(P.scene.boxes=[...P.scene.boxes.filter(e=>!e.piece),...n.boxes],P.scene.actors=n.figures))}function oa(n){v.picked=n,n&&v.selected!==null&&P.select(null),P.renderer?.selectBlocking(n)}function Li(n,e="Die waarde kan niet (buiten bereik of ongeldig)."){return n?rn():(v.message=e,Vo()),n}function Hi(n,e){return!!P.core&&pi("actor")&&Li(P.core.moveActor(v.step,n,e))}function yy(n){return!!P.core&&v.step>=0&&pi("actor")&&Li(P.core.trackActor(v.step,n))}function Ey(n){if(!P.core||!pi("actor"))return"";const e=P.core.addActor({name:n.trim()||`Acteur ${(v.blocking?.actors.length??0)+1}`},0,0);return Li(!!e,"Een acteur heeft een naam nodig.")&&(oa({kind:"actor",id:e}),v.message=`Acteur toegevoegd (id ${e}); hij staat vanaf het begin op het toneel.`),e}function Va(n,e){return!!P.core&&pi("actor")&&Li(P.core.updateActor(n,e))}function wy(n){if(!P.core||!pi("actor"))return!1;const e=Li(P.core.removeActor(n));return e&&(v.message="Acteur verwijderd (ongedaan maken brengt hem terug)."),e}function Ty(n){if(!P.core||!pi("piece"))return"";const e=P.core.addPiece({shape:n});return Li(!!e)&&(oa({kind:"piece",id:e}),v.message=`Decorstuk toegevoegd (id ${e}).`),e}function un(n,e){return!!P.core&&pi("piece")&&Li(P.core.updatePiece(n,e))}function Ay(n){if(!P.core||!pi("piece"))return!1;const e=Li(P.core.removePiece(n));return e&&(v.message="Decorstuk verwijderd (ongedaan maken brengt het terug)."),e}function Ry(n,e){return!!P.core&&v.step>=0&&pi("piece")&&Li(P.core.setPieceInCue(v.step,n,e))}function Cy(n){if(n.kind==="actor"){const t=v.blocking?.actors.find(i=>i.id===n.id)?.place.position;return t?[t[0],t[2]]:null}const e=v.blocking?.pieces.find(t=>t.id===n.id)?.position;return e?[e[0],e[2]]:null}function Py(n){const e=P.renderer;if(!e||n.button!==0)return!1;const t=e.pickBlocking(n.clientX,n.clientY);if(!t)return!1;const i=e.pick(n.clientX,n.clientY);if(i!==null&&e.lampDistance(n.clientX,n.clientY,i)<t.distance)return!1;const r={kind:t.kind,id:t.id};oa(r);const s=e.floorPoint(n.clientX,n.clientY),a=Cy(r);return!s||!a||!pi(r.kind,!0)||(e.cameraControls=!1,nn={pick:r,offset:[a[0]-s[0],a[1]-s[1]],at:a,start:a,moved:!1},n.currentTarget?.setPointerCapture?.(n.pointerId)),!0}function Dy(n){if(!nn||!P.renderer)return;const e=P.renderer.floorPoint(n.clientX,n.clientY);if(!e)return;const t=[Mh(e[0]+nn.offset[0],n.shiftKey),Mh(e[1]+nn.offset[1],n.shiftKey)];t[0]===nn.at[0]&&t[1]===nn.at[1]||(nn.at=t,nn.moved=t[0]!==nn.start[0]||t[1]!==nn.start[1],P.renderer.dragTo(nn.pick,t[0],t[1]),v.message=`${nn.pick.kind==="actor"?"Acteur":"Decorstuk"} naar x ${t[0].toFixed(2)} m, z ${t[1].toFixed(2)} m${n.shiftKey?"":" (Shift: vrij)"}`)}function Ly(){if(!nn)return!1;const{pick:n,at:e,moved:t}=nn;return nn=null,P.renderer&&(P.renderer.cameraControls=!0),t&&((n.kind==="actor"?Hi(n.id,{x:e[0],z:e[1]}):un(n.id,{x:e[0],z:e[1]}))||rn()),!0}const Uy=14;function Ga(n){return n?new Date(n).toISOString().slice(0,10):"?"}const Iy=[[/^not a licence token/,()=>"geen licentiecode (drie delen gescheiden door punten verwacht)"],[/^the token is damaged/,()=>"de code is beschadigd"],[/^not signed with Ed25519/,()=>"niet ondertekend met Ed25519"],[/^signed with an unknown key \((.*)\)$/,n=>`ondertekend met een onbekende sleutel (${n[1]==="no key id"?"geen sleutel-id":n[1]})`],[/^the signature is wrong/,()=>"de handtekening klopt niet (de licentie werd veranderd of niet door Kloarte gemaakt)"],[/^not a Kloarte licence/,()=>"geen Kloarte-licentie"],[/^the licence misses a field/,()=>"er ontbreekt een veld in de licentie"],[/^this build has no licence key yet/,()=>"deze versie heeft nog geen licentiesleutel"]];function Ny(n){for(const[e,t]of Iy){const i=n.match(e);if(i)return t(i)}return n}function Xc(n){if(n.state==="Invalid")return`Licentie niet geldig: ${Ny(n.message.replace(/^Licence not valid:\s*/,""))}.`;if(!n.checkActive)return"Deze versie controleert geen licenties: alles is toegestaan.";const e=n.name??"onbekend";switch(n.state){case"None":return"Geen licentie: alleen bekijken.";case"Valid":return`Licentie van ${e} tot ${Ga(n.expiresAt)}.`;case"Grace":{const t=n.expiresAt?new Date(new Date(n.expiresAt).getTime()+Uy*864e5).toISOString():void 0;return`De licentie van ${e} verviel op ${Ga(n.expiresAt)}; ze werkt nog tot ${Ga(t)}. Vraag een nieuwe.`}case"Expired":return`De licentie van ${e} verviel op ${Ga(n.expiresAt)}: alleen bekijken. Vraag een nieuwe.`;default:return n.message}}const So="kloarte.licence",Ep="kloarte.quality",Dl="kloarte.author",wp="kloarte.view",Ti=new URLSearchParams(location.search),Zs=Ti.has("present");let Cu=0,yo,ms;const Fy=new JS(window),Eo=new ey(async()=>{try{await io(!0)}catch(n){throw v.message=`Automatisch bewaren in de browser mislukt: ${n instanceof Error?n.message:String(n)}. Download een zip (Project > Projecten).`,n}finally{zs()}},n=>v.saveState=n);async function io(n=!1,e=[]){const t=P.core,i=yo,r=t.unsavedFiles().filter(a=>!e.includes(a.path));if(ms&&!n){const a=await ms.guard.changedOutside(r.map(o=>o.path));if(a.length)return v.conflicts=a,v.dialog="conflict",v.message=`Niet opgeslagen: ${a.join(", ")} veranderde buiten Kloarte.`,null}for(const a of r)await i(a.path,a.text);const s=t.unsavedFiles();return e.length===0&&s.length===r.length&&s.every((a,o)=>a.path===r[o].path&&a.text===r[o].text)&&t.markSaved(),r.map(a=>a.path)}function bh(n,e){const t=n.write&&n.read?new ty({read:n.read,write:n.write},e):void 0,i=P.openFiles(e,t?(r,s)=>t.write(r,s):n.write);return!i&&t&&(ms={picked:n,guard:t}),i}function ky(){P.refreshStored(),v.saveAsk=!0,v.dialog="projects"}const P={ready:!1,go:()=>P.goTo((P.playback?.step??-1)+1),back:()=>P.goTo((P.playback?.step??0)-1),goTo:n=>{!P.playback||!P.core||(P.playback.goTo(n,performance.now()),P.renderer?.setStage(P.core.stageAfter(P.playback.step)),v.step=P.playback.step,P.core.setCurrentStep(v.step),Cu=Date.now(),Vo(),wo())},openFiles:()=>"not started",openFolder:async()=>{try{const n=await XS();if(!n)return;v.message=`${n.name} openen (${n.files.length} bestanden)...`;const e=bh(n,n.files);e?v.message=`${n.name} opent niet: ${e}`:v.place=n.write?`map ${n.name}`:`map ${n.name} (alleen lezen)`}catch(n){v.message=`Map openen mislukt: ${n instanceof Error?n.message:String(n)}`}},save:async()=>{if(!(!P.core||!Ul())){if(!yo)return ky();if(v.autosave)return Eo.flush();try{const n=await io();n&&(v.message=n.length?`Opgeslagen: ${n.join(", ")}`:"Niets te bewaren")}catch(n){v.message=`Opslaan mislukt: ${n instanceof Error?n.message:String(n)}`}zs()}},takeFromDisk:async()=>{const n=v.conflicts;if(v.dialog="",v.conflicts=[],!P.core||!ms?.picked.reread)return;const e=ms.picked;try{await io(!0,n);const t=v.step,i=bh(e,await e.reread());if(i){v.message=`Van de schijf nemen lukt niet (${i}); je wijzigingen staan nog open.`;return}v.place=`map ${e.name}`,t>=0&&P.goTo(Math.min(t,v.cues.length-1)),v.message=`Van de schijf genomen: ${n.join(", ")}. Je andere wijzigingen zijn opgeslagen.`}catch(t){v.message=`Opslaan mislukt: ${t instanceof Error?t.message:String(t)}`,zs()}},keepMine:async()=>{const n=v.conflicts;if(v.dialog="",v.conflicts=[],!(!P.core||!yo)){try{const e=await io(!0);v.message=`Opgeslagen: ${e.join(", ")} (${n.join(", ")} overschreven).`}catch(e){v.message=`Opslaan mislukt: ${e instanceof Error?e.message:String(e)}`}zs()}},undo:()=>Ul()&&P.core?.undo()&&rn(P.core.currentStep()),redo:()=>Ul()&&P.core?.redo()&&rn(P.core.currentStep()),select:n=>{v.selected=n,n!==null&&v.picked&&(v.picked=null,P.renderer?.selectBlocking(null)),P.renderer?.select(n),wo()},setHaze:n=>{v.haze=n,P.renderer?.setHaze(n/100)},setView:(n,e)=>{v.view=n,e!==void 0&&(v.seat=Math.max(0,Math.min(e,Math.max(0,v.seats.length-1)))),Oy(),P.renderer&&P.scene&&P.renderer.setView(mp(n,P.scene,P.renderer.aspect,v.seat))},setQuality:(n,e=!0)=>{if(n!==v.quality){v.quality=n;try{e&&localStorage.setItem(Ep,n)}catch{}Ap()}},setCueText:(n,e)=>Ei()&&P.core?.setCueText(n,e)&&rn(),setCueFade:(n,e)=>Ei()&&P.core?.setCueFade(n,e)&&rn(),addCue:n=>{if(!P.core||!Ei())return;const e=n?P.core.addCueBefore(Math.max(0,v.step)):P.core.addCueAfter(v.step);if(e<0){v.message="Geen vrij cuenummer meer op die plaats (3 decimalen).";return}rn(e),v.message=`Cue ${v.cues[e]?.number} toegevoegd (volgt de cue ervoor).`},deleteCue:()=>{if(!P.core||v.step<0||!Ei())return;const n=v.cues[v.step]?.number;P.core.deleteCue(v.step)&&(rn(v.step-1),v.message=`Cue ${n} verwijderd (ongedaan maken brengt ze terug).`)},setCueNumber:n=>{if(!P.core||v.step<0||!Ei())return;const e=P.core.setCueNumber(v.step,n);if(e<0){v.message=`"${n}" kan dit cuenummer niet zijn (geen getal, meer dan 3 decimalen of al in gebruik).`;return}rn(e)},setLevel:n=>{const e=v.selected===null?void 0:P.scene?.lamps[v.selected];!e||v.step<0||!Ei()||P.core?.setLevel(v.step,e.head,n)&&rn()},useLicence:n=>{if(!P.core)return;const e=P.core.useLicence(n);return e.state!=="Invalid"&&n.trim()&&localStorage.setItem(So,n.trim()),jc(e),e},forgetLicence:()=>{localStorage.removeItem(So),P.core&&jc(P.core.useLicence(""))},refreshStored:async()=>{try{v.stored=await kS(),v.stored.length>0&&(v.storage=iy(await ny(navigator.storage)))}catch(n){v.message=`De browseropslag is niet beschikbaar: ${n instanceof Error?n.message:String(n)}`}},saveToBrowser:async n=>{if(!P.core||!Ei())return;n=n.trim();const e=P.core.projectFiles(n);if(e.length===0){v.message=`"${n}" kan geen projectnaam zijn.`;return}try{await gh(n,e.map(i=>({path:i.path,content:i.text})));const t=v.step;await P.openFromBrowser(n),t>=0&&P.goTo(t),v.message=`${n} bewaard in deze browser (${e.length} bestanden).`}catch(t){v.message=`Bewaren in de browser mislukt: ${t instanceof Error?t.message:String(t)}`}await P.refreshStored()},openFromBrowser:async n=>{const t=(await OS(n)).filter(r=>r.text!==void 0).map(r=>({path:r.path,text:r.text})),i=P.openFiles(t,(r,s)=>BS(n,r,s));i?v.message=`${n} opent niet: ${i}`:(v.autosave=!0,v.place="browser",v.dialog="")},deleteFromBrowser:async n=>{await zS(n),await P.refreshStored()},downloadZip:()=>{if(!P.core||!P.scene)return;const n=P.scene.name,e=P.core.projectFiles(n);Gc(YS(n,e),`${n}.zip`),v.message=`${n}.zip: ${e.length} bestanden.`},openZip:async n=>{try{const{name:e,files:t}=await ZS(n);if(!t.some(i=>i.path.endsWith(".kloarte.yaml"))){v.message="In dit zip-bestand zit geen Kloarte-project (geen .kloarte.yaml).";return}await gh(e,t.map(i=>({path:i.path,content:i.text}))),await P.refreshStored(),await P.openFromBrowser(e),v.message=`${e} uit het zip-bestand geopend en in deze browser bewaard (${t.length} bestanden).`}catch(e){v.message=`Zip openen mislukt: ${e instanceof Error?e.message:String(e)}`}},downloadPaperwork:n=>{const e=P.core?.paperwork(n);e?.name&&(Gc(new Blob([e.text],{type:"text/csv;charset=utf-8"}),e.name),v.message=e.movingHeads?`${e.name}: ${e.movingHeads} bewegende koppen niet opgenomen (hun focus staat per cue).`:`${e.name} gedownload.`)},printPaperwork:n=>{const e=P.core?.paperwork(n);e?.name&&fy(e.name.replace(/\.csv$/,""),e.text)},newNote:()=>{if(!v.canNote){v.message="Je licentie laat geen notities toe (claim notes:write).";return}v.dialog="note"},addNote:(n,e,t,i)=>{if(!P.core||!n.trim())return!1;if(!(P.core.grants(`notes:write=${no(e)}`)??!0))return v.message="Je licentie laat geen notities in deze categorie toe.",!1;i=i.trim();try{i?localStorage.setItem(Dl,i):localStorage.removeItem(Dl)}catch{}const r=P.renderer?.view,s=v.selected===null?void 0:P.scene?.lamps[v.selected];return P.core.addNote({text:n,category:e,severity:t,author:i,step:v.step,camera:v.view,seat:v.view==="seat"?v.seats[v.seat]??null:null,lamp:s?.id??null,position:r?[...r.position]:null,target:r?[...r.target]:null,occurredAt:new Date().toISOString()})?(Bs(),v.message="Notitie toegevoegd (ongedaan maken haalt ze weg; Opslaan bewaart ze in venue/records.yaml).",!0):(v.message="De notitie kon niet bewaard worden.",!1)},noteAuthor:()=>{try{return localStorage.getItem(Dl)??""}catch{return""}},setNoteDone:(n,e)=>{if(!v.canReview){v.message="Je licentie laat niet toe notities af te handelen (claim notes:review).";return}P.core?.setNoteDone(n,e)&&Bs()},deleteNote:n=>{const e=v.notes.find(i=>i.id===n),t=!!e?.author&&e.author===P.noteAuthor()&&v.canNote;if(!v.canReview&&!t){v.message="Je licentie laat niet toe notities van anderen te verwijderen (claim notes:review).";return}P.core?.deleteNote(n)&&(Bs(),v.message="Notitie verwijderd (ongedaan maken brengt ze terug).")},present:async()=>{if(P.presentation){P.presentation.close();return}const n=by(My(location));if(!n){v.message="De browser hield het presentatievenster tegen: sta pop-ups toe voor deze pagina.";return}P.presentation=new gy({project:()=>P.core&&P.scene?{name:P.scene.name,files:P.core.projectFiles(P.scene.name)}:void 0,ended:()=>{P.presentation=void 0,v.presenting=!1,v.screens=[],v.dialog==="screens"&&(v.dialog="")}},n),v.presenting=!0,v.message="Presentatievenster geopend.";const e=await xy();if(!P.presentation||e.length===0){P.presentation&&(v.message="Presentatievenster geopend: sleep het naar het scherm en druk F11.");return}e.length===1?(xh(n,e[0]),v.message=`Presentatievenster op ${Ll(e[0],0)}.`):(Sh=e,v.screens=e.map(Ll),v.dialog="screens")},presentOn:n=>{const e=Sh[n],t=P.presentation?.window;e&&t&&(xh(t,e),v.message=`Presentatievenster op ${Ll(e,n)}.`),v.dialog=""},goToNote:n=>{if(n.step>=0?P.goTo(n.step):n.cueGone||P.goTo(-1),n.camera&&dp(n.camera)){const e=n.seat?v.seats.indexOf(n.seat):-1;P.setView(n.camera,e>=0?e:void 0),n.position&&n.target&&P.renderer&&P.renderer.setView({position:n.position,target:n.target,fov:P.renderer.view.fov})}P.select(n.lamp??null),v.dialog="",v.message=n.cueGone?`De cue van deze notitie (${n.cueNumber??"?"}) bestaat niet meer.`:n.changed?`Deze cue is veranderd sinds de notitie: ${n.title}`:`Notitie: ${n.title}`}};window.kloarte=P;let Sh=[];function Ll(n,e){return`${n.label||`Scherm ${e+1}`} (${n.availWidth}×${n.availHeight})`}function Oy(){const n=new URLSearchParams(location.search);v.view==="hall"?n.delete("view"):n.set("view",v.view),v.view==="seat"?n.set("seat",String(v.seat)):n.delete("seat");const e=n.toString();history.replaceState(history.state,"",location.pathname+(e?`?${e}`:"")+location.hash);try{localStorage.setItem(wp,JSON.stringify({view:v.view,seat:v.seat}))}catch{}}function By(){const n=navigator,e=matchMedia("(pointer: coarse) and (hover: none)").matches||/Mobi|Android|iPhone|iPad/i.test(n.userAgent);let t=!1;try{const i=document.createElement("canvas").getContext("webgl2");t=!!i?.getExtension("EXT_color_buffer_float"),i?.getExtension("WEBGL_lose_context")?.loseContext()}catch{}return{mobile:e,cores:n.hardwareConcurrency||void 0,memoryGb:n.deviceMemory,floatTargets:t}}function zy(){let n={},e=null;try{n=JSON.parse(localStorage.getItem(wp)??"{}"),e=localStorage.getItem(Ep)}catch{}v.quality=wS(e,Ti.get("quality"),By),v.quality==="low"&&e===null&&!Ti.has("quality")&&!Zs&&(v.message="Kwaliteit automatisch op laag (dit toestel lijkt licht); kies zelf hoger in de lijst Kwaliteit.");const t=Ti.get("view")??n.view;dp(t)&&(v.view=t);const i=Number(Ti.get("seat")??n.seat??0);v.seat=Number.isInteger(i)&&i>=0?i:0}function Tp(n,e,t){const i=Ti.has("dpr")?Number(Ti.get("dpr")):void 0,r=Math.max(1,n.clientWidth)/Math.max(1,n.clientHeight),s=new jn(n,e,{pixelRatio:i,quality:v.quality,view:t??mp(v.view,e,r,v.seat)});return Hy(s),s}function Ap(){if(!P.renderer||!P.scene||!P.core||!P.playback)return;const n=P.renderer.view,e=P.renderer.renderer.domElement.parentElement;P.renderer.dispose(),P.renderer=Tp(e,P.scene,n),P.renderer.setHaze(v.haze/100),P.renderer.setStage(P.core.stageAfter(P.playback.step)),P.renderer.select(v.selected),P.renderer.selectBlocking(v.picked)}function Hy(n){const e=n.renderer.domElement;e.addEventListener("webglcontextlost",t=>{t.preventDefault(),P.renderer===n&&(v.contextLost=!0)}),e.addEventListener("webglcontextrestored",()=>{P.renderer===n&&(v.contextLost=!1,Ap())})}function Ul(){return v.canEdit||v.canNote||v.canBlock||v.canScenery||Ei()}function Ei(){return v.canEdit?!0:(v.message="Je licentie laat bewerken niet toe (alleen bekijken). Open het licentievenster om er een te plakken.",!1)}function jc(n){P.licence=v.licenceInfo=n,v.canEdit=P.core?.grants("cues:edit")??!0,v.noteAreas=ay.filter(e=>P.core?.grants(`notes:write=${e}`)??!0),v.canNote=v.noteAreas.length>0,v.canReview=P.core?.grants("notes:review")??!0,v.canBlock=P.core?.grants("blocking:edit")??!0,v.canScenery=P.core?.grants("scenery:edit")??!0,v.licenceState=n.checkActive?n.state.toLowerCase():"off",v.licence=n.checkActive?n.state==="None"?"Geen licentie (alleen bekijken)":Xc(n):"Licentiecontrole nog niet actief"}function rn(n){const e=P.core;v.cues=e.cues(),P.scene&&(P.scene.cues=v.cues);const t=P.playback;t&&(t.cueCount=v.cues.length,t.step=Math.max(-1,Math.min(v.cues.length-1,n??t.step)),v.step=t.step,e.setCurrentStep(v.step),Cu=0,t.refresh(performance.now()),P.renderer?.setStage(e.stageAfter(t.step))),Vo(),wo(),Bs(),P.presentation?.projectChanged()}function Bs(){P.core&&(zs(),v.notes=P.core.notes(),v.autosave&&v.edit.unsaved.length>0&&Eo.schedule())}function zs(){P.core&&(v.edit=P.core.editState(),Zs||Fy.update(v.edit.unsaved.length>0))}function wo(){const n=v.selected===null?void 0:P.scene?.lamps[v.selected];v.ownLevel=n&&P.core&&v.step>=0?P.core.ownLevel(v.step,n.head):null,v.details=n&&P.core?P.core.lampDetails(v.selected,v.step):null,v.mover=n&&P.core&&v.step>=0?P.core.moverControls(v.selected,v.step):null,v.mover?.hasAim||(v.aiming=!1)}function Vy(n){const e=/[#&]license=([^&]+)/.exec(location.hash);e&&(localStorage.setItem(So,decodeURIComponent(e[1])),history.replaceState(null,"",location.pathname+location.search)),jc(n.useLicence(localStorage.getItem(So)??""))}function yh(n,e,t,i){P.renderer?.dispose(),P.scene=t,P.firstFrameAt=void 0,v.project=`${t.name}: ${t.lamps.length} lampen, ${t.cues.length} cues`,v.cues=t.cues,v.lamps=t.lamps,v.step=-1,v.selected=null,v.picked=null,v.seats=pp(t).map(s=>s.name),v.seat>=v.seats.length&&(v.seat=0);const r=Tp(e,t);P.renderer=r,P.playback=new Hv(s=>n.looksAfter(s),s=>P.scene?.cues[s]?.fadeIn??0,t.cues.length),i!==void 0&&(v.haze=Math.round(i*100)),r.setHaze(v.haze/100),r.setStage(n.stageAfter(-1)),Vo(),wo(),Bs()}async function Gy(n){try{zy();const e=await lu.start();P.core=e,P.openFiles=(r,s)=>{const a=e.openProject(r);if(!a.scene)return a.error??"Het project opent niet.";ms=void 0,v.autosave=!1,Eo.cancel(),yo=s,v.writable=!!s,yh(e,n,a.scene,a.haze),P.presentation?.projectChanged(),v.message=a.warnings.length?`${a.warnings.length} waarschuwing(en): ${a.warnings[0]}`:s?"":"Deze map is alleen gelezen: opslaan kan in Chrome of Edge (map openen met schrijfrechten)."},Vy(e),yh(e,n,e.openDemo()),Zs?Wy(e):(P.refreshStored(),Ti.has("cue")&&P.goTo(Number(Ti.get("cue"))),addEventListener("pagehide",()=>P.presentation?.close()),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&v.autosave&&v.edit.unsaved.length>0&&Eo.flush()}));let t=0;const i=()=>{const r=performance.now(),s=P.renderer,a=P.playback;if(s.setLooks(a.looks(r),!a.fading(r)),!v.contextLost&&s.renderIfStale()&&(P.firstFrameAt??=performance.now()),P.presentation?.tick({step:a.step,goAt:Cu,haze:v.haze,view:v.view,seat:v.seat,quality:v.quality,camera:my(s.view)}),r-t>500){t=r;const o=s.stats;v.stats=`${o.cpuMs.toFixed(1)} ms cpu, ${o.drawCalls} draw calls, ${o.occlusionRenders} schaduwkaarten`}requestAnimationFrame(i)};requestAnimationFrame(i),P.ready=!0}catch(e){P.error=String(e instanceof Error?e.stack??e.message:e),v.message=`Fout: ${P.error}`,console.error(e)}}function Wy(n){let e={step:-1,goAt:0};v.message="Wachten op het hoofdvenster...",_y({openProject:(t,i)=>{const r=P.openFiles(i);v.message=r?`${t} opent niet: ${r}`:"",e={step:-2,goAt:-1}},applyState:t=>{t.quality!==v.quality&&P.setQuality(t.quality,!1),t.haze!==v.haze&&P.setHaze(t.haze),v.view=t.view,v.seat=t.seat,P.playback&&(t.step!==e.step||t.goAt!==e.goAt)&&(e={step:t.step,goAt:t.goAt},P.playback.goTo(t.step,vy(t.goAt,performance.now(),Date.now())),P.renderer?.setStage(n.stageAfter(P.playback.step)),v.step=P.playback.step),t.camera&&P.renderer?.setView(t.camera,!1)},ended:()=>{v.message="Het hoofdvenster stopte de presentatie.",window.close()}})}lm();var Cs=Fo(()=>v),Xy=xe("<button> </button>"),jy=xe('<div class="backdrop" role="presentation"><div id="screen-dialog" class="dialog" role="dialog" aria-label="Scherm kiezen"><h2>Op welk scherm presenteren?</h2> <!> <div class="buttons"><button>Hier laten</button></div></div></div>');function qy(n,e){Zt(e,!1),No();var t=jy(),i=ae(t),r=D(ae(i),2);Rt(r,1,()=>Cs().screens,$s,(o,l,c)=>{var u=Xy(),d=ge(u,!0);Re(()=>pe(d,w(l))),se("click",u,()=>P.presentOn(c)),me(o,u)});var s=D(r,2),a=ge(s);se("click",t,o=>o.target===o.currentTarget&&Cs(Cs().dialog="")),se("click",a,()=>Cs(Cs().dialog="")),me(n,t),Jt()}vn(["click"]);var $y=xe('<input class="number svelte-2avlhp" aria-label="Cuenummer"/> <input class="text" aria-label="Tekst van de cue"/> <input class="fade" aria-label="Fadetijd (s)" type="number" min="0" step="0.1"/> s',1),Yy=xe('<button class="cue"><span class="n"> </span> </button>'),Ky=xe("<li><!></li>"),Zy=xe('<div class="cue-tools svelte-2avlhp"><button id="cue-add" title="Nieuwe cue na de huidige (zonder eigen waarden: ze volgt de cue ervoor)" class="svelte-2avlhp">Cue toevoegen</button> <button id="cue-insert" title="Nieuwe cue vóór de huidige (zonder eigen waarden)" class="svelte-2avlhp">Invoegen vóór</button> <button id="cue-delete"> </button></div> <ol id="cues" class="svelte-2avlhp"></ol>',1);function Jy(n,e){Zt(e,!0);let t=_t(!1),i;function r(){if(clearTimeout(i),!w(t)){nt(t,!0),i=setTimeout(()=>nt(t,!1),3e3);return}nt(t,!1),P.deleteCue()}as(()=>{v.step,nt(t,!1),clearTimeout(i)});var s=Zy(),a=Lt(s),o=ae(a),l=D(o,2),c=D(l,2);let u;var d=ge(c,!0),p=D(a,2);Rt(p,21,()=>v.cues,$s,(m,g,_)=>{var f=Ky();let h;var E=ae(f);{var y=k=>{var L=$y(),A=Lt(L),U=D(A,2),x=D(U,2);Re(()=>{At(A,w(g).number),A.readOnly=!v.canEdit,At(U,w(g).text),U.readOnly=!v.canEdit,At(x,w(g).fadeIn),x.readOnly=!v.canEdit}),se("change",A,b=>{const C=b.currentTarget;P.setCueNumber(C.value),C.value=v.cues[_]?.number??C.value}),se("change",U,b=>P.setCueText(_,b.currentTarget.value)),se("change",x,b=>P.setCueFade(_,Number(b.currentTarget.value))),me(k,L)},M=k=>{var L=Yy(),A=ae(L),U=ge(A,!0),x=D(A);Re(()=>{pe(U,w(g).number),pe(x,`${w(g).text??""} (${w(g).fadeIn??""} s)`)}),se("click",L,()=>P.goTo(_)),me(k,L)};qe(E,k=>{_===v.step?k(y):k(M,-1)})}Re(()=>{rt(f,"title",`Naar cue ${w(g).number}`),h=Bn(f,1,"",null,h,{current:_===v.step})}),me(m,f)}),Re(()=>{o.disabled=!v.canEdit,l.disabled=!v.canEdit||v.step<0,rt(c,"title",w(t)?"Klik nog eens om de huidige cue te verwijderen":"De huidige cue verwijderen (met wat ze op de scène doet)"),c.disabled=!v.canEdit||v.step<0,u=Bn(c,1,"svelte-2avlhp",null,u,{confirm:w(t)}),pe(d,w(t)?"Echt verwijderen?":"Cue verwijderen")}),se("click",o,()=>P.addCue()),se("click",l,()=>P.addCue(!0)),se("click",c,r),me(n,s),Jt()}vn(["click","change"]);var Qy=xe('<p id="projects-ask" class="ask">Bewaar dit project in de browser of download het als zip.</p>'),eE=xe('<p id="projects-empty">Nog geen projecten bewaard.</p>'),tE=xe('<tr><td> </td><td class="when"> </td><td><button>Openen</button></td><td><button>Verwijderen</button></td></tr>'),nE=xe('<table id="projects"><tbody></tbody></table>'),iE=xe('<p id="projects-storage" class="hint"> </p>'),rE=xe(`<div class="backdrop" role="presentation"><div id="projects-dialog" class="dialog" role="dialog" aria-label="Projecten in deze browser"><h2>Projecten</h2> <!> <p class="note">Alleen op dit toestel en in deze browser, zonder cloud. Wis je de browsergegevens, dan zijn ze weg.</p> <!> <label for="projects-name">Het open project bewaren als</label> <input id="projects-name"/> <div class="buttons"><button id="projects-keep"> </button> <button id="projects-zip" title="Het open project als één zip-bestand downloaden (voor kloarte-export of een kopie)">Downloaden (.zip)</button> <label class="button" title="Een project uit een zip-bestand openen en in deze browser bewaren">Zip openen<input id="projects-unzip" type="file" accept=".zip,application/zip" hidden=""/></label> <button id="projects-close">Sluiten</button></div> <!> <p id="projects-cli" class="hint">Een project in de browser wordt na elke wijziging vanzelf bewaard. Voor MagicQ of MVR: download de zip, pak hem uit op
      de pc en gebruik <code>kloarte-export &lt;map&gt; &lt;bestand&gt;.shw</code> (met <code>--source &lt;basisshow&gt;.shw</code>,
      bv. een lege show) of <code>kloarte-export &lt;map&gt; &lt;bestand&gt;.mvr</code>.</p></div></div>`);function sE(n,e){Zt(e,!0);let t=_t(En(P.scene?.name??""));const i=bt(()=>v.stored.some(x=>x.name===w(t).trim()));async function r(){if(w(i)&&!w(s)){nt(s,!0);return}nt(s,!1),await P.saveToBrowser(w(t))}let s=_t(!1),a=_t(void 0);const o=v.saveAsk;ou(()=>{o&&(w(a)?.focus(),w(a)?.select())});var l=rE(),c=ae(l),u=D(ae(c),2);{var d=x=>{var b=Qy();me(x,b)};qe(u,x=>{o&&x(d)})}var p=D(u,4);{var m=x=>{var b=eE();me(x,b)},g=x=>{var b=nE(),C=ae(b);Rt(C,21,()=>v.stored,G=>G.name,(G,I)=>{var W=tE(),j=ae(W),X=ge(j,!0),$=D(j),V=ge($,!0),ce=D($),de=ge(ce),te=D(ce),he=ge(te);Re(Ce=>{pe(X,w(I).name),pe(V,Ce),rt(de,"title",`${w(I).name} openen`),rt(he,"title",`${w(I).name} verwijderen`)},[()=>new Date(w(I).saved).toLocaleString()]),se("click",de,()=>P.openFromBrowser(w(I).name)),se("click",he,()=>P.deleteFromBrowser(w(I).name)),me(G,W)}),me(x,b)};qe(p,x=>{v.stored.length===0?x(m):x(g,-1)})}var _=D(p,4);vo(_,x=>nt(a,x),()=>w(a));var f=D(_,2),h=ae(f),E=ge(h,!0),y=D(h,2),M=D(y,2),k=D(ae(M)),L=D(M,2),A=D(f,2);{var U=x=>{var b=iE(),C=ge(b,!0);Re(()=>pe(C,v.storage)),me(x,b)};qe(A,x=>{v.storage&&x(U)})}Re((x,b)=>{h.disabled=x,pe(E,b)},[()=>!w(t).trim()||!v.canEdit,()=>w(s)?`${w(t).trim()} vervangen`:"In de browser bewaren"]),se("click",l,x=>x.target===x.currentTarget&&(v.dialog="")),se("keydown",_,x=>x.key==="Enter"&&w(t).trim()&&v.canEdit&&r()),se("input",_,()=>nt(s,!1)),ls(_,()=>w(t),x=>nt(t,x)),se("click",h,r),se("click",y,()=>P.downloadZip()),se("change",k,x=>{const b=x.currentTarget.files?.[0];b&&P.openZip(b),x.currentTarget.value=""}),se("click",L,()=>v.dialog=""),me(n,l),Jt()}vn(["click","keydown","input","change"]);var Hr=Fo(()=>v),aE=xe("<li><code> </code></li>"),oE=xe('<div class="backdrop" role="presentation"><div id="conflict-dialog" class="dialog" role="dialog" aria-label="Bestand buiten Kloarte gewijzigd"><h2>Buiten Kloarte gewijzigd</h2> <p> </p> <ul id="conflict-files"></ul> <p class="hint"><em>Neem die van de schijf</em> <em>Bewaar de mijne</em>: Kloarte schrijft over wat buiten Kloarte veranderde.</p> <div class="buttons"><button id="conflict-take">Neem die van de schijf</button> <button id="conflict-mine">Bewaar de mijne</button> <button id="conflict-cancel" title="Niets opslaan (je wijzigingen blijven open)">Annuleren</button></div></div></div>');function lE(n,e){Zt(e,!1),No();var t=oE(),i=ae(t),r=D(ae(i),2),s=ge(r),a=D(r,2);Rt(a,5,()=>Hr().conflicts,m=>m,(m,g)=>{var _=aE(),f=ae(_),h=ge(f,!0);Re(()=>pe(h,w(g))),me(m,_)});var o=D(a,2),l=D(ae(o)),c=D(o,2),u=ae(c),d=D(u,2),p=D(d,2);Re(()=>{pe(s,`${Hr().conflicts.length===1?"Dit bestand is":"Deze bestanden zijn"} op de schijf veranderd sinds Kloarte
      ${Hr().conflicts.length===1?"het":"ze"} las. Er is nog niets opgeslagen.`),pe(l,`: je wijzigingen in ${Hr().conflicts.length===1?"dit bestand":"deze bestanden"} vervallen, je
      andere wijzigingen worden opgeslagen. `)}),se("click",u,()=>void P.takeFromDisk()),se("click",d,()=>void P.keepMine()),se("click",p,()=>Hr(Hr().dialog="")),me(n,t),Jt()}vn(["click"]);var Vr=xe("<option> </option>"),cE=xe('<button title="Haal de acteur uit deze cue: hij volgt de cues ervoor">Laten volgen</button>'),uE=xe('<div class="fields" aria-label="Acteur"><label>Naam <input aria-label="Naam van de acteur"/></label> <label>Lengte (m) <input aria-label="Lengte" type="number" step="0.01" min="0.5" max="2.5"/></label> <label>Shirt <input aria-label="Shirtkleur" type="color"/></label> <label class="check"><input type="checkbox"/> Vrouw</label></div> <h4> <span class="own"> </span></h4> <div class="fields"><label>x (m) <input aria-label="Positie x" type="number" step="0.05"/></label> <label>z (m) <input aria-label="Positie z" type="number" step="0.05"/></label> <label>Kijkt (°) <span class="turn"><button>⟲</button><input aria-label="Kijkrichting" type="number"/><button>⟳</button></span></label> <label>Houding <select aria-label="Houding"></select></label> <label class="check"><input aria-label="Op het toneel" type="checkbox"/> Op het toneel</label></div> <div class="actions"><!> <button class="danger"> </button></div>',1),dE=xe('<label>Diepte (m) <input aria-label="Diepte" type="number" step="0.05" min="0.01" max="50"/></label>'),hE=xe('<h4> <span class="own"> </span></h4> <label class="incue">Deze cue <select aria-label="Decor in deze cue"><option>volgt</option><option>komt op</option><option>gaat af</option></select></label>',1),fE=xe('<p class="hint">Voor de eerste cue staat elk decorstuk op het toneel; ga naar een cue om het op of af te laten gaan.</p>'),pE=xe('<div class="fields" aria-label="Decorstuk"><label>Naam <input aria-label="Naam van het decorstuk"/></label> <label>Vorm <select aria-label="Vorm"></select></label> <label>x (m) <input aria-label="Decor x" type="number" step="0.05"/></label> <label>z (m) <input aria-label="Decor z" type="number" step="0.05"/></label> <label>Hoogte boven vloer (m) <input aria-label="Decor y" type="number" step="0.05" min="0"/></label> <label>Draaiing (°) <span class="turn"><button>⟲</button><input aria-label="Draaiing" type="number"/><button>⟳</button></span></label> <label>Breedte (m) <input aria-label="Breedte" type="number" step="0.05" min="0.01" max="50"/></label> <!> <label>Hoogte (m) <input aria-label="Hoogte" type="number" step="0.05" min="0.01" max="30"/></label> <label>Kleur <input aria-label="Kleur" type="color"/></label> <label>Materiaal <select aria-label="Materiaal"></select></label></div> <!> <div class="actions"><button class="danger"> </button></div>',1),mE=xe('<p class="hint">Sleep een acteur of decorstuk over de vloer (Bovenaanzicht werkt het best); het rooster is 5 cm, Shift = vrij.</p>'),vE=xe('<section id="blocking" aria-label="Blokkering"><h3>Blokkering</h3> <select aria-label="Acteur of decorstuk kiezen"><option>(klik een acteur of decorstuk op het toneel)</option><optgroup label="Acteurs"></optgroup><optgroup label="Decor"></optgroup></select> <div class="add"><button id="add-actor" title="Een acteur toevoegen (midden op het toneel, vanaf het begin)">+ Acteur</button> <select aria-label="Vorm van het nieuwe decorstuk"></select> <button id="add-piece" title="Een decorstuk van deze vorm toevoegen (midden op het toneel)">+ Decor</button></div> <!></section>');function gE(n,e){Zt(e,!0);const t=[["block","Blok"],["pyramid","Piramide"],["table","Tafel"],["curtain","Doek"]],i=[["painted","Geschilderd"],["wood","Hout"],["molton","Molton"],["metal","Metaal"],["gauze","Gaas"]],r=[["standing","Staand"],["seated","Zittend"],["lying","Liggend"]],s=bt(()=>v.picked?.kind==="actor"?v.blocking?.actors.find(I=>I.id===v.picked.id):void 0),a=bt(()=>v.picked?.kind==="piece"?v.blocking?.pieces.find(I=>I.id===v.picked.id):void 0),o=bt(()=>v.step>=0?`cue ${v.cues[v.step]?.number}`:"het begin");let l=_t("");as(()=>{v.picked,nt(l,"")});let c=_t("block");const u=I=>Number(I.currentTarget.value.replace(",",".")),d=bt(()=>v.picked?`${v.picked.kind}:${v.picked.id}`:"");function p(I){const[W,...j]=I.split(":");oa(I?{kind:W,id:j.join(":")}:null)}function m(I,W,j){W||(I.currentTarget.value=j)}const g=(I,W)=>Math.round((I+W)/Pn)*Pn;var _=vE(),f=D(ae(_),2),h=ae(f);h.value=h.__value="";var E=D(h);Rt(E,21,()=>v.blocking?.actors??[],I=>I.id,(I,W)=>{var j=Vr(),X=ge(j,!0),$={};Re(()=>{pe(X,w(W).name),$!==($=`actor:${w(W).id}`)&&(j.value=j.__value=$)}),me(I,j)});var y=D(E);Rt(y,21,()=>v.blocking?.pieces??[],I=>I.id,(I,W)=>{var j=Vr(),X=ge(j,!0),$={};Re(()=>{pe(X,w(W).name),$!==($=`piece:${w(W).id}`)&&(j.value=j.__value=$)}),me(I,j)});var M;hn(f);var k=D(f,2),L=ae(k),A=D(L,2);Rt(A,21,()=>t,([I,W])=>I,(I,W)=>{var j=bt(()=>Ds(w(W),2));let X=()=>w(j)[0],$=()=>w(j)[1];var V=Vr(),ce=ge(V,!0),de={};Re(()=>{pe(ce,$()),de!==(de=X())&&(V.value=(V.__value=de)??"")}),me(I,V)}),hn(A);var U=D(A,2),x=D(k,2);{var b=I=>{var W=uE(),j=Lt(W),X=ae(j),$=D(ae(X)),V=D(X,2),ce=D(ae(V)),de=D(V,2),te=D(ae(de)),he=D(de,2),Ce=ae(he),q=D(j,2),ie=ae(q),ye=D(ie),ve=ge(ye,!0),Ue=D(q,2),Be=ae(Ue),fe=D(ae(Be)),Te=D(Be,2),Pe=D(ae(Te)),ke=D(Te,2),N=D(ae(ke)),dt=ae(N),je=D(dt),Xe=D(je),Oe=D(ke,2),Ze=D(ae(Oe));Rt(Ze,21,()=>r,([Q,Z])=>Q,(Q,Z)=>{var Ne=bt(()=>Ds(w(Z),2));let oe=()=>w(Ne)[0],Me=()=>w(Ne)[1];var Le=Vr(),Ie=ge(Le,!0),Ee={};Re(()=>{pe(Ie,Me()),Ee!==(Ee=oe())&&(Le.value=(Le.__value=Ee)??"")}),me(Q,Le)});var Fe;hn(Ze);var R=D(Oe,2),S=ae(R),H=D(Ue,2),re=ae(H);{var le=Q=>{var Z=cE();Re(()=>Z.disabled=!w(s).own||!v.canBlock),se("click",Z,()=>yy(w(s).id)),me(Q,Z)};qe(re,Q=>{v.step>=0&&Q(le)})}var ee=D(re,2),De=ge(ee,!0);Re((Q,Z,Ne,oe)=>{At($,w(s).name),$.disabled=!v.canBlock,At(ce,Q),ce.disabled=!v.canBlock,At(te,w(s).shirtColor),te.disabled=!v.canBlock,mo(Ce,w(s).female),Ce.disabled=!v.canBlock,pe(ie,`In ${w(o)??""} `),pe(ve,w(s).own?v.step<0?"":"gezet in deze cue":"volgt"),At(fe,Z),fe.disabled=!v.canBlock,At(Pe,Ne),Pe.disabled=!v.canBlock,rt(dt,"title",`${Pn}° naar links`),dt.disabled=!v.canBlock,rt(je,"step",Pn),At(je,oe),je.disabled=!v.canBlock,rt(Xe,"title",`${Pn}° naar rechts`),Xe.disabled=!v.canBlock,Ze.disabled=!v.canBlock,Fe!==(Fe=w(s).place.pose)&&(Ze.value=(Ze.__value=Fe)??"",ri(Ze,Fe)),mo(S,w(s).place.visible),S.disabled=!v.canBlock,ee.disabled=!v.canBlock,pe(De,w(l)===w(s).id?"Echt verwijderen?":"Acteur verwijderen")},[()=>w(s).height.toFixed(2),()=>w(s).place.position[0].toFixed(2),()=>w(s).place.position[2].toFixed(2),()=>w(s).place.facing.toFixed(0)]),se("change",$,Q=>m(Q,Va(w(s).id,{name:Q.currentTarget.value}),w(s).name)),se("change",ce,Q=>m(Q,Va(w(s).id,{height:u(Q)}),w(s).height.toFixed(2))),se("change",te,Q=>m(Q,Va(w(s).id,{shirtColor:Q.currentTarget.value}),w(s).shirtColor)),se("change",Ce,Q=>Va(w(s).id,{female:Q.currentTarget.checked})),se("change",fe,Q=>m(Q,Hi(w(s).id,{x:u(Q)}),w(s).place.position[0].toFixed(2))),se("change",Pe,Q=>m(Q,Hi(w(s).id,{z:u(Q)}),w(s).place.position[2].toFixed(2))),se("click",dt,()=>Hi(w(s).id,{facing:g(w(s).place.facing,-Pn)})),se("change",je,Q=>m(Q,Hi(w(s).id,{facing:u(Q)}),w(s).place.facing.toFixed(0))),se("click",Xe,()=>Hi(w(s).id,{facing:g(w(s).place.facing,Pn)})),se("change",Ze,Q=>Hi(w(s).id,{pose:Q.currentTarget.value})),se("change",S,Q=>Hi(w(s).id,{visible:Q.currentTarget.checked})),se("click",ee,()=>w(l)===w(s).id?wy(w(s).id):nt(l,w(s).id,!0)),me(I,W)},C=I=>{var W=pE(),j=Lt(W),X=ae(j),$=D(ae(X)),V=D(X,2),ce=D(ae(V));Rt(ce,21,()=>t,([Z,Ne])=>Z,(Z,Ne)=>{var oe=bt(()=>Ds(w(Ne),2));let Me=()=>w(oe)[0],Le=()=>w(oe)[1];var Ie=Vr(),Ee=ge(Ie,!0),We={};Re(()=>{pe(Ee,Le()),We!==(We=Me())&&(Ie.value=(Ie.__value=We)??"")}),me(Z,Ie)});var de;hn(ce);var te=D(V,2),he=D(ae(te)),Ce=D(te,2),q=D(ae(Ce)),ie=D(Ce,2),ye=D(ae(ie)),ve=D(ie,2),Ue=D(ae(ve)),Be=ae(Ue),fe=D(Be),Te=D(fe),Pe=D(ve,2),ke=D(ae(Pe)),N=D(Pe,2);{var dt=Z=>{var Ne=dE(),oe=D(ae(Ne));Re(Me=>{At(oe,Me),oe.disabled=!v.canScenery},[()=>w(a).depth.toFixed(2)]),se("change",oe,Me=>m(Me,un(w(a).id,{depth:u(Me)}),w(a).depth.toFixed(2))),me(Z,Ne)};qe(N,Z=>{w(a).shape!=="curtain"&&Z(dt)})}var je=D(N,2),Xe=D(ae(je)),Oe=D(je,2),Ze=D(ae(Oe)),Fe=D(Oe,2),R=D(ae(Fe));Rt(R,21,()=>i,([Z,Ne])=>Z,(Z,Ne)=>{var oe=bt(()=>Ds(w(Ne),2));let Me=()=>w(oe)[0],Le=()=>w(oe)[1];var Ie=Vr(),Ee=ge(Ie,!0),We={};Re(()=>{pe(Ee,Le()),We!==(We=Me())&&(Ie.value=(Ie.__value=We)??"")}),me(Z,Ie)});var S;hn(R);var H=D(j,2);{var re=Z=>{var Ne=hE(),oe=Lt(Ne),Me=ae(oe),Le=D(Me),Ie=ge(Le,!0),Ee=D(oe,2),We=D(ae(Ee)),Ye=ae(We);Ye.value=Ye.__value="";var ct=D(Ye);ct.value=ct.__value="in";var F=D(ct);F.value=F.__value="out";var be;hn(We),Re(()=>{pe(Me,`In ${w(o)??""} `),pe(Ie,w(a).visible?"op het toneel":"weg"),We.disabled=!v.canScenery,be!==(be=w(a).own===void 0||w(a).own===null?"":w(a).own?"in":"out")&&(We.value=We.__value=be,ri(We,be))}),se("change",We,J=>Ry(w(a).id,J.currentTarget.value===""?null:J.currentTarget.value==="in")),me(Z,Ne)},le=Z=>{var Ne=fE();me(Z,Ne)};qe(H,Z=>{v.step>=0?Z(re):Z(le,-1)})}var ee=D(H,2),De=ae(ee),Q=ge(De,!0);Re((Z,Ne,oe,Me,Le,Ie)=>{At($,w(a).name),$.disabled=!v.canScenery,ce.disabled=!v.canScenery,de!==(de=w(a).shape)&&(ce.value=(ce.__value=de)??"",ri(ce,de)),At(he,Z),he.disabled=!v.canScenery,At(q,Ne),q.disabled=!v.canScenery,At(ye,oe),ye.disabled=!v.canScenery,rt(Be,"title",`${Pn}° tegen de klok in`),Be.disabled=!v.canScenery,rt(fe,"step",Pn),At(fe,Me),fe.disabled=!v.canScenery,rt(Te,"title",`${Pn}° met de klok mee`),Te.disabled=!v.canScenery,At(ke,Le),ke.disabled=!v.canScenery,At(Xe,Ie),Xe.disabled=!v.canScenery,At(Ze,w(a).color),Ze.disabled=!v.canScenery,R.disabled=!v.canScenery,S!==(S=w(a).material)&&(R.value=(R.__value=S)??"",ri(R,S)),De.disabled=!v.canScenery,pe(Q,w(l)===w(a).id?"Echt verwijderen?":"Decorstuk verwijderen")},[()=>w(a).position[0].toFixed(2),()=>w(a).position[2].toFixed(2),()=>w(a).position[1].toFixed(2),()=>w(a).rotation.toFixed(0),()=>w(a).width.toFixed(2),()=>w(a).height.toFixed(2)]),se("change",$,Z=>m(Z,un(w(a).id,{name:Z.currentTarget.value}),w(a).name)),se("change",ce,Z=>m(Z,un(w(a).id,{shape:Z.currentTarget.value}),w(a).shape)),se("change",he,Z=>m(Z,un(w(a).id,{x:u(Z)}),w(a).position[0].toFixed(2))),se("change",q,Z=>m(Z,un(w(a).id,{z:u(Z)}),w(a).position[2].toFixed(2))),se("change",ye,Z=>m(Z,un(w(a).id,{y:u(Z)}),w(a).position[1].toFixed(2))),se("click",Be,()=>un(w(a).id,{rotation:g(w(a).rotation,Pn)})),se("change",fe,Z=>m(Z,un(w(a).id,{rotation:u(Z)}),w(a).rotation.toFixed(0))),se("click",Te,()=>un(w(a).id,{rotation:g(w(a).rotation,-Pn)})),se("change",ke,Z=>m(Z,un(w(a).id,{width:u(Z)}),w(a).width.toFixed(2))),se("change",Xe,Z=>m(Z,un(w(a).id,{height:u(Z)}),w(a).height.toFixed(2))),se("change",Ze,Z=>m(Z,un(w(a).id,{color:Z.currentTarget.value}),w(a).color)),se("change",R,Z=>m(Z,un(w(a).id,{material:Z.currentTarget.value}),w(a).material)),se("click",De,()=>w(l)===w(a).id?Ay(w(a).id):nt(l,w(a).id,!0)),me(I,W)},G=I=>{var W=mE();me(I,W)};qe(x,I=>{w(s)?I(b):w(a)?I(C,1):I(G,-1)})}Re(()=>{M!==(M=w(d))&&(f.value=(f.__value=M)??"",ri(f,M)),L.disabled=!v.canBlock,A.disabled=!v.canScenery,U.disabled=!v.canScenery}),se("change",f,I=>p(I.currentTarget.value)),se("click",L,()=>Ey("")),Kr(A,()=>w(c),I=>nt(c,I)),se("click",U,()=>Ty(w(c))),me(n,_),Jt()}vn(["change","click"]);const _E=[["Wit","#ffffff"],["Warm wit","#ffd9a8"],["Amber","#ff9a1f"],["Rood","#ff0000"],["Magenta","#ff00c8"],["Lavendel","#b48cff"],["Blauw","#1a40ff"],["Cyaan","#00e5ff"],["Groen","#00ff40"]];function Ms(){return!v.mover||v.step<0||!P.core||!Ei()?null:[v.mover.head]}function Eh(n){const e=Ms();e&&P.core.setMoverColour(v.step,e,n)&&rn()}function xE(n){const e=Ms();e&&P.core.setMoverZoom(v.step,e,n)&&rn()}function wh(n,e){const t=Ms();t&&P.core.setMoverAngles(v.step,t[0],n,e)&&rn()}function Il(n){const e=Ms();e&&P.core.trackMover(v.step,e,n)&&rn()}function ME(){!v.aiming&&!Ms()||(v.aiming=!v.aiming,v.message=v.aiming?"Klik op het toneel (vloer, acteur of decor) om de lamp daarop te richten (Esc: stoppen).":"")}function bE(n,e){if(!v.aiming)return!1;const t=P.renderer?.aimPoint(n,e),i=Ms();return!t||!i||(v.aiming=!1,P.core.aimMovers(v.step,i,t)&&(rn(),v.message=`Gericht op x ${t[0].toFixed(2)} m, y ${t[1].toFixed(2)} m, z ${t[2].toFixed(2)} m.`)),!0}const SE={profile:"profiel",fresnel:"fresnel",pc:"PC",flood:"flood",par:"PAR",moving:"bewegende kop",ledbar:"ledbalk",ledbeam:"ledbeam"};function yE(n){return SE[n]??n}function EE(n){const e=n.name.trim();return e===""||n.model!==""&&new RegExp(`^\\d+\\s+${n.model.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}$`).test(e)}function Rp(n){const e=EE(n)?String(n.head||n.id):n.name.trim(),t=n.modelName||n.model,i=yE(n.kind);return[e,t].filter(r=>r).join(" · ")+(i?` (${i})`:"")}function Th(n,e){const t=e.toLowerCase().split(/\s+/).filter(r=>r),i=`${Rp(n)} ${n.name} ${n.model} ${n.kind}`.toLowerCase();return t.every(r=>i.includes(r))}var wE=xe("<dt>Persoonlijkheid</dt><dd> </dd>",1),TE=xe("<dt>Montage</dt><dd> </dd>",1),AE=xe('<dt>Messen</dt><dd id="lamp-shutters"> </dd>',1),RE=xe('<dt>Flappen</dt><dd id="lamp-barndoors"> </dd>',1),CE=xe('<dt>Iris</dt><dd id="lamp-iris"> </dd>',1),PE=xe("<dt>Gobo</dt><dd> </dd>",1),DE=xe('<dt>Frost</dt><dd id="lamp-diffusion"> </dd>',1),LE=xe("<dt>PAR-lamp</dt><dd> </dd>",1),UE=xe('<dl class="details" aria-label="Lampgegevens"><dt>Kop</dt><dd id="lamp-head"> </dd> <dt>Type</dt><dd id="lamp-type"> <span class="dim"> </span></dd> <!> <dt>DMX</dt><dd id="lamp-dmx"> </dd> <dt>Hangt</dt><dd id="lamp-position"> </dd> <!> <dt>Focus</dt><dd id="lamp-focus"> </dd> <dt>Bundel</dt><dd id="lamp-beam"> </dd> <dt>Kleur</dt><dd id="lamp-colour"><span class="swatch"></span> </dd> <!> <!> <!> <!> <!> <!> <dt>Stand</dt><dd id="lamp-level"> </dd></dl>');function IE(n,e){Zt(e,!0);const t={profile:"profiel",fresnel:"fresnel",pc:"PC",flood:"flood",par:"PAR",moving:"bewegende kop",led:"LED"},i=(fe,Te=2,Pe=0)=>fe.toLocaleString("nl-BE",{minimumFractionDigits:Pe,maximumFractionDigits:Te}),r=fe=>fe.map(Te=>i(Math.abs(Te)<.005?0:Te,2,2)).join(" / ");function s(fe,Te){const Pe=["boven","rechts","onder","links"],ke=[];for(let dt=0;dt<4;dt++){const je=Te?fe[dt*2]:fe[dt],Xe=Te?fe[dt*2+1]:0;je>0&&ke.push(`${Pe[dt]} ${i(je)}${Xe?` (${i(Xe,1)}°)`:""}`)}const N=fe[Te?8:4];return ke.length&&N&&ke.push(`gedraaid ${i(N,1)}°`),ke.join("; ")}const a={point:"focuspunt",rig:"richting in de rig",default:"richting in de rig (geen lampbestand)",cue:"per cue (bewegende kop)"},o=bt(()=>e.lamp.shutters?s(e.lamp.shutters,!0)||"open":e.lamp.kind==="profile"?"open":""),l=bt(()=>e.lamp.barndoors?s(e.lamp.barndoors,!1)||"open":"");var c=UE(),u=D(ae(c)),d=ge(u,!0),p=D(u,3),m=ae(p),g=D(m),_=ge(g),f=D(p,2);{var h=fe=>{var Te=wE(),Pe=D(Lt(Te)),ke=ge(Pe);Re(()=>pe(ke,`${e.details.type??""}${e.details.mode?`, ${e.details.mode}`:""}`)),me(fe,Te)};qe(f,fe=>{e.details.type&&fe(h)})}var E=D(f,3),y=ge(E),M=D(E,3),k=ge(M),L=D(M,2);{var A=fe=>{var Te=TE(),Pe=D(Lt(Te)),ke=ge(Pe,!0);Re(N=>pe(ke,N),[()=>[e.details.mounting,e.details.turned?"180° gedraaid":""].filter(Boolean).join(", ")]),me(fe,Te)};qe(L,fe=>{(e.details.mounting||e.details.turned)&&fe(A)})}var U=D(L,3),x=ge(U),b=D(U,3),C=ge(b),G=D(b,3),I=ae(G);let W;var j=D(I,1,!0),X=D(G,2);{var $=fe=>{var Te=AE(),Pe=D(Lt(Te)),ke=ge(Pe,!0);Re(()=>pe(ke,w(o))),me(fe,Te)};qe(X,fe=>{w(o)&&fe($)})}var V=D(X,2);{var ce=fe=>{var Te=RE(),Pe=D(Lt(Te)),ke=ge(Pe,!0);Re(()=>pe(ke,w(l))),me(fe,Te)};qe(V,fe=>{w(l)&&fe(ce)})}var de=D(V,2);{var te=fe=>{var Te=CE(),Pe=D(Lt(Te)),ke=ge(Pe);Re(N=>pe(ke,`${N??""} % open`),[()=>Math.round(e.lamp.iris*100)]),me(fe,Te)};qe(de,fe=>{e.lamp.iris<1&&fe(te)})}var he=D(de,2);{var Ce=fe=>{var Te=PE(),Pe=D(Lt(Te)),ke=ge(Pe);Re(N=>pe(ke,`${e.details.gobo??""}${N??""}`),[()=>e.details.goboRotation?`, ${i(e.details.goboRotation,1)}°`:""]),me(fe,Te)};qe(he,fe=>{e.details.gobo&&fe(Ce)})}var q=D(he,2);{var ie=fe=>{var Te=DE(),Pe=D(Lt(Te)),ke=ge(Pe,!0);Re(()=>pe(ke,e.details.diffusion)),me(fe,Te)};qe(q,fe=>{e.details.diffusion&&fe(ie)})}var ye=D(q,2);{var ve=fe=>{var Te=LE(),Pe=D(Lt(Te)),ke=ge(Pe,!0);Re(()=>pe(ke,e.details.parLamp)),me(fe,Te)};qe(ye,fe=>{e.details.parLamp&&fe(ve)})}var Ue=D(ye,3),Be=ge(Ue);Re((fe,Te,Pe,ke,N)=>{pe(d,e.lamp.head||"-"),pe(m,`${(e.details.modelName||e.lamp.model||"-")??""} `),pe(_,`(${t[e.lamp.kind]??e.lamp.kind??""})`),pe(y,`${e.details.universe?`${e.details.universe}/${e.details.channel}`:"niet gepatcht"}${e.details.channels>1?` (${e.details.channels} kanalen)`:""}`),pe(k,`${fe??""} m${e.details.support?`, ${e.details.support}`:""}`),pe(x,`${Te??""}${e.details.moving?"":` (${a[e.details.focusFrom]})`}`),pe(C,`${Pe??""}°, rand ${ke??""}`),W=If(I,"",W,{background:e.lamp.color}),pe(j,e.details.gel||"open wit"),pe(Be,`${N??""} %`)},[()=>r(e.lamp.position),()=>e.details.moving?a.cue:`${r(e.lamp.focus)} m`,()=>i(e.lamp.fieldAngle,1),()=>i(e.lamp.softness),()=>i(e.details.level,1)]),me(n,c),Jt()}var NE=xe('<button class="swatch svelte-1a7lhw2"></button>'),FE=xe('<fieldset class="svelte-1a7lhw2"><legend> </legend> <div class="row svelte-1a7lhw2"><input id="mover-colour" type="color" aria-label="Kleur van de bewegende kop"/> <!></div> <button id="mover-track-colour" title="Haal de kleur uit deze cue: ze volgt de cues ervoor">Laten volgen</button></fieldset>'),kE=xe('<fieldset class="svelte-1a7lhw2"><legend> </legend> <button id="mover-aim" title="Klik daarna op het toneel (vloer, acteur of decor) om de lamp daarop te richten">Richt op punt</button> <div class="row svelte-1a7lhw2"><label>Pan <input id="mover-pan" type="number" step="0.5" class="svelte-1a7lhw2"/>°</label> <label>Tilt <input id="mover-tilt" type="number" step="0.5" class="svelte-1a7lhw2"/>°</label></div> <button id="mover-track-position" title="Haal pan en tilt uit deze cue: ze volgen de cues ervoor">Laten volgen</button></fieldset>'),OE=xe('<fieldset class="svelte-1a7lhw2"><legend> </legend> <div class="row svelte-1a7lhw2"><input id="mover-zoom" type="range" aria-label="Zoom (bundelhoek)" step="0.1"/> <span> </span></div> <button id="mover-track-zoom" title="Haal de zoom uit deze cue: hij volgt de cues ervoor">Laten volgen</button></fieldset>'),BE=xe('<div id="mover" class="mover svelte-1a7lhw2"><!> <!> <!></div>');function zE(n,e){Zt(e,!0);const t=u=>Math.round(u*10)/10;var i=BE(),r=ae(i);{var s=u=>{var d=FE(),p=ae(d),m=ge(p),g=D(p,2),_=ae(g),f=D(_,2);Rt(f,17,()=>_E,([E,y])=>y,(E,y)=>{var M=bt(()=>Ds(w(y),2));let k=()=>w(M)[0],L=()=>w(M)[1];var A=NE();let U;Re(()=>{rt(A,"title",k()),rt(A,"aria-label",`Kleur ${k()}`),A.disabled=!v.canEdit,U=If(A,"",U,{background:L()})}),se("click",A,()=>Eh(L())),me(E,A)});var h=D(g,2);Re(()=>{pe(m,`Kleur ${e.mover.ownColour?"":"(volgt)"}`),At(_,e.mover.colour),_.disabled=!v.canEdit,h.disabled=!e.mover.ownColour||!v.canEdit}),se("change",_,E=>Eh(E.currentTarget.value)),se("click",h,()=>Il("colour")),me(u,d)};qe(r,u=>{e.mover.hasColour&&u(s)})}var a=D(r,2);{var o=u=>{var d=kE(),p=ae(d),m=ge(p),g=D(p,2);let _;var f=D(g,2),h=ae(f),E=D(ae(h)),y=D(h,2),M=D(ae(y)),k=D(f,2);Re((L,A)=>{pe(m,`Positie ${e.mover.ownAim?"":"(volgt)"}`),rt(g,"aria-pressed",v.aiming),g.disabled=!v.canEdit,_=Bn(g,1,"svelte-1a7lhw2",null,_,{active:v.aiming}),rt(E,"min",e.mover.panMin),rt(E,"max",e.mover.panMax),At(E,L),E.disabled=!v.canEdit,rt(M,"min",e.mover.tiltMin),rt(M,"max",e.mover.tiltMax),At(M,A),M.disabled=!v.canEdit,k.disabled=!e.mover.ownAim||!v.canEdit},[()=>t(e.mover.pan),()=>t(e.mover.tilt)]),se("click",g,function(...L){ME?.apply(this,L)}),se("change",E,L=>wh(Number(L.currentTarget.value),e.mover.tilt)),se("change",M,L=>wh(e.mover.pan,Number(L.currentTarget.value))),se("click",k,()=>Il("position")),me(u,d)};qe(a,u=>{e.mover.hasAim&&u(o)})}var l=D(a,2);{var c=u=>{var d=OE(),p=ae(d),m=ge(p),g=D(p,2),_=ae(g),f=D(_,2),h=ge(f),E=D(g,2);Re((y,M,k)=>{pe(m,`Zoom ${e.mover.ownZoom?"":"(volgt)"}`),rt(_,"min",y),rt(_,"max",M),At(_,e.mover.zoom),_.disabled=!v.canEdit,pe(h,`${k??""}°`),E.disabled=!e.mover.ownZoom||!v.canEdit},[()=>t(e.mover.zoomMin),()=>t(e.mover.zoomMax),()=>t(e.mover.zoom)]),se("change",_,y=>xE(Number(y.currentTarget.value))),se("click",E,()=>Il("zoom")),me(u,d)};qe(l,u=>{e.mover.hasZoom&&u(c)})}me(n,i),Jt()}vn(["change","click"]);var HE=xe("<option> </option>"),VE=xe('<p class="what"> </p>'),GE=xe('<p class="hint">Ga naar een cue om de stand van deze lamp te zetten.</p>'),WE=xe('<label class="level"> <input id="level" type="range" min="0" max="100"/> <span> </span></label> <button id="track" title="Haal de stand uit deze cue: hij volgt de cues ervoor">Laten volgen</button> <!>',1),XE=xe("<!> <!>",1),jE=xe('<section id="inspector"><h3>Lamp</h3> <input type="search" class="lamp-search" aria-label="Lamp zoeken" placeholder="Zoeken: nummer, type of naam" title="Toont alleen de lampen die passen; Enter kiest de enige die past"/> <select aria-label="Lamp kiezen"><option> </option><!></select> <!></section>');function qE(n,e){Zt(e,!0);const t=bt(()=>v.selected===null?void 0:v.lamps[v.selected]);let i=_t("");const r=bt(()=>v.lamps.map((_,f)=>({i:f,label:Rp(_),fits:Th(_,w(i))})).filter(_=>_.fits||_.i===v.selected));function s(_){if(_.key!=="Enter")return;const f=w(r).filter(h=>h.i!==v.selected||Th(v.lamps[h.i],w(i)));f.length===1&&P.select(f[0].i)}var a=jE(),o=D(ae(a),2),l=D(o,2),c=ae(l),u=ge(c,!0);c.value=c.__value="";var d=D(c);Rt(d,17,()=>w(r),_=>_.i,(_,f)=>{var h=HE(),E=ge(h,!0),y={};Re(()=>{pe(E,w(f).label),y!==(y=w(f).i)&&(h.value=(h.__value=y)??"")}),me(_,h)});var p;hn(l);var m=D(l,2);{var g=_=>{var f=XE(),h=Lt(f);{var E=A=>{IE(A,{get lamp(){return w(t)},get details(){return v.details}})},y=A=>{var U=VE(),x=ge(U);Re(b=>pe(x,`${w(t).kind??""}, ${w(t).model??""}, ${b??""}°`),[()=>w(t).fieldAngle.toFixed(0)]),me(A,U)};qe(h,A=>{v.details?A(E):A(y,-1)})}var M=D(h,2);{var k=A=>{var U=GE();me(A,U)},L=A=>{var U=WE(),x=Lt(U),b=ae(x),C=D(b),G=D(C,2),I=ge(G,!0),W=D(x,2),j=D(W,2);{var X=$=>{zE($,{get mover(){return v.mover}})};qe(j,$=>{v.mover&&$(X)})}Re(()=>{pe(b,`Stand in cue ${v.cues[v.step]?.number??""} `),At(C,v.ownLevel??0),C.disabled=!v.canEdit,pe(I,v.ownLevel===null?"volgt":`${v.ownLevel} %`),W.disabled=v.ownLevel===null||!v.canEdit}),se("change",C,$=>P.setLevel(Number($.currentTarget.value))),se("click",W,()=>P.setLevel(null)),me(A,U)};qe(M,A=>{v.step<0?A(k):A(L,-1)})}me(_,f)};qe(m,_=>{w(t)&&_(g)})}Re(_=>{pe(u,_),p!==(p=v.selected??"")&&(l.value=(l.__value=p)??"",ri(l,p))},[()=>w(i).trim()?`(${w(r).length} van ${v.lamps.length} lampen passen)`:"(klik een lamp op het toneel)"]),se("keydown",o,s),ls(o,()=>w(i),_=>nt(i,_)),se("change",l,_=>P.select(_.currentTarget.value===""?null:Number(_.currentTarget.value))),me(n,a),Jt()}vn(["keydown","change","click"]);var $E=xe('<p class="note">Deze versie controleert nog geen licenties (er zit nog geen publieke sleutel in): alles is toegestaan.</p>'),YE=xe('<dl><dt>Toestand</dt><dd id="licence-state"> </dd> <dt>Naam</dt><dd id="licence-name"> </dd> <dt>E-mail</dt><dd> </dd> <dt>Rollen</dt><dd> </dd> <dt>Rechten</dt><dd id="licence-claims"> </dd> <dt>Uitgegeven</dt><dd> </dd> <dt>Vervalt</dt><dd> </dd> <dt>Nummer</dt><dd> </dd> <dt>Bewerken</dt><dd id="licence-edit"> </dd></dl>'),KE=xe('<p id="licence-answer"> </p>'),ZE=xe('<div class="backdrop" role="presentation"><div id="licence-dialog" class="dialog" role="dialog" aria-label="Licentie"><h2>Licentie</h2> <!> <!> <label for="licence-token">Licentiecode plakken</label> <textarea id="licence-token" rows="4" placeholder="eyJ..."></textarea> <!> <div class="buttons"><button id="licence-use">Licentie gebruiken</button> <button id="licence-forget">Licentie verwijderen</button> <button id="licence-close">Sluiten</button></div></div></div>');function JE(n,e){Zt(e,!0);let t=_t(""),i=_t("");const r=y=>y?new Date(y).toLocaleString():"-";function s(){const y=P.useLicence(w(t));nt(i,y?Xc(y):"",!0),y&&y.state!=="Invalid"&&nt(t,"")}var a=ZE(),o=ae(a),l=D(ae(o),2);{var c=y=>{var M=$E();me(y,M)};qe(l,y=>{v.licenceInfo&&!v.licenceInfo.checkActive&&y(c)})}var u=D(l,2);{var d=y=>{var M=YE(),k=D(ae(M)),L=ge(k,!0),A=D(k,3),U=ge(A,!0),x=D(A,3),b=ge(x,!0),C=D(x,3),G=ge(C,!0),I=D(C,3),W=ge(I,!0),j=D(I,3),X=ge(j,!0),$=D(j,3),V=ge($,!0),ce=D($,3),de=ge(ce,!0),te=D(ce,3),he=ge(te,!0);Re((Ce,q,ie,ye,ve)=>{pe(L,Ce),pe(U,v.licenceInfo.name??"-"),pe(b,v.licenceInfo.email??"-"),pe(G,q),pe(W,ie),pe(X,ye),pe(V,ve),pe(de,v.licenceInfo.id??"-"),pe(he,v.canEdit?"toegestaan":"niet toegestaan (alleen bekijken)")},[()=>Xc(v.licenceInfo),()=>v.licenceInfo.roles.join(", ")||"-",()=>v.licenceInfo.claims.join(", ")||"-",()=>r(v.licenceInfo.issuedAt),()=>r(v.licenceInfo.expiresAt)]),me(y,M)};qe(u,y=>{v.licenceInfo&&y(d)})}var p=D(u,4),m=D(p,2);{var g=y=>{var M=KE(),k=ge(M,!0);Re(()=>pe(k,w(i))),me(y,M)};qe(m,y=>{w(i)&&y(g)})}var _=D(m,2),f=ae(_),h=D(f,2),E=D(h,2);Re(y=>{f.disabled=y,h.disabled=!v.licenceInfo||v.licenceInfo.state==="None"},[()=>!w(t).trim()]),se("click",a,y=>y.target===y.currentTarget&&(v.dialog="")),ls(p,()=>w(t),y=>nt(t,y)),se("click",f,s),se("click",h,()=>P.forgetLicence()),se("click",E,()=>v.dialog=""),me(n,a),Jt()}vn(["click"]);var Ah=xe("<option> </option>"),QE=xe('<div class="backdrop" role="presentation"><div id="note-dialog" class="dialog" role="dialog" tabindex="-1" aria-label="Nieuwe notitie"><h2>Nieuwe notitie</h2> <p class="dim"> </p> <textarea id="note-text" rows="5" placeholder="Wat moet er gebeuren? De eerste regel is de titel."></textarea> <div class="fields"><label>Categorie <select id="note-category"></select></label> <label>Ernst <select id="note-severity"></select></label> <label title="Wordt bij de notitie bewaard en in deze browser onthouden">Jouw naam <input id="note-author" placeholder="bv. regie, Janne"/></label></div> <div class="buttons"><button id="note-cancel">Annuleren</button> <button id="note-save" title="Notitie bewaren (Ctrl+Enter)">Bewaren</button></div></div></div>');function ew(n,e){Zt(e,!0);const t=v.selected===null?void 0:v.lamps[v.selected];let i=_t("");function r(){const C=sy(v.view,t!==void 0);return v.noteAreas.includes(no(C))?C:Wc.find(G=>v.noteAreas.includes(no(G.value)))?.value??C}let s=_t(En(r())),a=_t("info"),o=_t(En(P.noteAuthor())),l;const c=[v.step>=0?`cue ${v.cues[v.step]?.number}`:"voor de eerste cue",t?`lamp ${t.name}`:"",v.view==="seat"&&v.seats[v.seat]?`stoel ${v.seats[v.seat]}`:Ru(v.view)].filter(Boolean).join(", ");ou(()=>l.focus());function u(){P.addNote(w(i),w(s),w(a),w(o))&&(v.dialog="")}function d(C){C.key==="Enter"&&(C.ctrlKey||C.metaKey)&&(C.preventDefault(),u())}var p=QE(),m=ae(p),g=D(ae(m),2),_=ge(g),f=D(g,2);vo(f,C=>l=C,()=>l);var h=D(f,2),E=ae(h),y=D(ae(E));Rt(y,21,()=>Wc,C=>C.value,(C,G)=>{var I=Ah(),W=ge(I,!0),j={};Re(X=>{I.disabled=X,pe(W,w(G).label),j!==(j=w(G).value)&&(I.value=(I.__value=j)??"")},[()=>!v.noteAreas.includes(no(w(G).value))]),me(C,I)}),hn(y);var M=D(E,2),k=D(ae(M));Rt(k,21,()=>Mp,C=>C.value,(C,G)=>{var I=Ah(),W=ge(I,!0),j={};Re(()=>{pe(W,w(G).label),j!==(j=w(G).value)&&(I.value=(I.__value=j)??"")}),me(C,I)}),hn(k);var L=D(M,2),A=D(ae(L)),U=D(h,2),x=ae(U),b=D(x,2);Re(C=>{pe(_,`Bij ${c??""}. "Ga naar" in de notities brengt je hier terug.`),b.disabled=C},[()=>!w(i).trim()]),se("click",p,C=>C.target===C.currentTarget&&(v.dialog="")),se("keydown",m,d),ls(f,()=>w(i),C=>nt(i,C)),Kr(y,()=>w(s),C=>nt(s,C)),Kr(k,()=>w(a),C=>nt(a,C)),ls(A,()=>w(o),C=>nt(o,C)),se("click",x,()=>v.dialog=""),se("click",b,u),me(n,p),Jt()}vn(["click","keydown"]);var Rh=xe("<option> </option>"),tw=xe('<span class="tag sev"> </span>'),nw=xe('<div class="text"> </div>'),iw=xe('<div class="changed">Deze cue is veranderd sinds de notitie.</div>'),rw=xe('<div class="changed">De cue van deze notitie bestaat niet meer.</div>'),sw=xe('<li><div class="head"><strong> </strong> <span class="tag"> </span> <!></div> <!> <div class="meta"> </div> <!> <!> <div class="actions"><button class="goto" title="Naar de cue, het standpunt en de lamp van deze notitie">Ga naar</button> <button class="toggle"> </button> <button> </button></div></li>'),aw=xe('<li class="dim empty"> </li>'),ow=xe('<p class="dim">Het klembord is niet beschikbaar: kopieer de prompt hieronder zelf.</p> <textarea id="notes-prompt" rows="6" readonly=""></textarea>',1),lw=xe('<div class="backdrop" role="presentation"><div id="notes-dialog" class="dialog" role="dialog" aria-label="Notities"><h2>Notities <span class="dim"> </span></h2> <div class="filters"><input id="notes-search" type="search" placeholder="Zoeken in tekst, cue, lamp, auteur"/> <select id="notes-category" title="Categorie"><option>Alle categorieën</option><!></select> <select id="notes-status" title="Status"><option>Open</option><option>Afgehandeld</option><option>Alle</option></select> <select id="notes-author" title="Auteur"><option>Alle auteurs</option><!></select></div> <ul class="notelist"></ul> <!> <div class="buttons"><button id="notes-prompt-copy" title="Een prompt voor Claude om deze (gefilterde) notities te verwerken">Kopieer als prompt</button> <button id="notes-csv" title="Deze (gefilterde) notities als CSV downloaden">CSV</button> <button id="notes-close">Sluiten</button></div></div></div>');function cw(n,e){Zt(e,!0);let t=En({search:"",category:"",status:"open",author:""}),i=_t(""),r=_t("");const s=bt(()=>oy(v.notes,t)),a=bt(()=>[...new Set(v.notes.map(te=>te.category))]),o=bt(()=>[...new Set(v.notes.map(te=>te.author??"").filter(Boolean))].sort()),l=bt(()=>v.project.split(":")[0]);function c(){const te=[t.category?`categorie ${Mr(t.category)}`:"alle categorieën",t.status==="open"?"alleen open":t.status==="done"?"alleen afgehandeld":"open en afgehandeld"];return t.author&&te.push(`van ${t.author}`),t.search.trim()&&te.push(`zoekterm "${t.search.trim()}"`),te.join(", ")}async function u(){const te=cy(w(l),w(s),c());try{await navigator.clipboard.writeText(te),nt(r,""),v.message=`Prompt met ${w(s).length} notities gekopieerd: plak hem in Claude (met de Kloarte-MCP-server).`}catch{nt(r,te,!0)}}function d(){Gc(new Blob([dy(w(s))],{type:"text/csv;charset=utf-8"}),`${w(l)} notities.csv`),v.message=`${w(l)} notities.csv: ${w(s).length} notities.`}function p(te){if(w(i)!==te){nt(i,te,!0),setTimeout(()=>w(i)===te&&nt(i,""),4e3);return}nt(i,""),P.deleteNote(te)}var m=lw(),g=ae(m),_=ae(g),f=D(ae(_)),h=ge(f),E=D(_,2),y=ae(E),M=D(y,2),k=ae(M);k.value=k.__value="";var L=D(k);Rt(L,16,()=>w(a),te=>te,(te,he)=>{var Ce=Rh(),q=ge(Ce,!0),ie={};Re(ye=>{pe(q,ye),ie!==(ie=he)&&(Ce.value=(Ce.__value=ie)??"")},[()=>Mr(he)]),me(te,Ce)}),hn(M);var A=D(M,2),U=ae(A);U.value=U.__value="open";var x=D(U);x.value=x.__value="done";var b=D(x);b.value=b.__value="",hn(A);var C=D(A,2),G=ae(C);G.value=G.__value="";var I=D(G);Rt(I,16,()=>w(o),te=>te,(te,he)=>{var Ce=Rh(),q=ge(Ce,!0),ie={};Re(()=>{pe(q,he),ie!==(ie=he)&&(Ce.value=(Ce.__value=ie)??"")}),me(te,Ce)}),hn(C);var W=D(E,2);Rt(W,21,()=>w(s),te=>te.id,(te,he)=>{const Ce=bt(()=>w(he).text.startsWith(w(he).title)?w(he).text.slice(w(he).title.length).trim():w(he).text);var q=sw();let ie;var ye=ae(q),ve=ae(ye),Ue=ge(ve,!0),Be=D(ve,2),fe=ge(Be,!0),Te=D(Be,2);{var Pe=Q=>{var Z=tw(),Ne=ge(Z,!0);Re(oe=>pe(Ne,oe),[()=>Au(w(he).severity)]),me(Q,Z)};qe(Te,Q=>{w(he).severity!=="info"&&Q(Pe)})}var ke=D(ye,2);{var N=Q=>{var Z=nw(),Ne=ge(Z,!0);Re(()=>pe(Ne,w(Ce))),me(Q,Z)};qe(ke,Q=>{w(Ce)&&Q(N)})}var dt=D(ke,2),je=ge(dt),Xe=D(dt,2);{var Oe=Q=>{var Z=iw();me(Q,Z)};qe(Xe,Q=>{w(he).changed&&Q(Oe)})}var Ze=D(Xe,2);{var Fe=Q=>{var Z=rw();me(Q,Z)};qe(Ze,Q=>{w(he).cueGone&&Q(Fe)})}var R=D(Ze,2),S=ae(R),H=D(S,2),re=ge(H,!0),le=D(H,2);let ee;var De=ge(le,!0);Re((Q,Z,Ne)=>{ie=Bn(q,1,"noteitem",null,ie,{done:w(he).done,urgent:w(he).severity==="high"}),rt(q,"data-id",w(he).id),pe(Ue,w(he).title),pe(fe,Q),pe(je,`${Z??""}${w(he).author?` · ${w(he).author}`:""}${Ne??""}`),H.disabled=!v.canReview,pe(re,w(he).done?"Heropenen":"Afgehandeld"),ee=Bn(le,1,"remove",null,ee,{confirm:w(i)===w(he).id}),pe(De,w(i)===w(he).id?"Echt verwijderen?":"Verwijderen")},[()=>Mr(w(he).category),()=>bp(w(he)),()=>w(he).occurredAt?` · ${Sp(w(he).occurredAt)}`:""]),se("click",S,()=>P.goToNote(w(he))),se("click",H,()=>P.setNoteDone(w(he).id,!w(he).done)),se("click",le,()=>p(w(he).id)),me(te,q)},te=>{var he=aw(),Ce=ge(he,!0);Re(()=>pe(Ce,v.notes.length?"Geen notities met deze filter.":'Nog geen notities: druk N of "Notitie" om er een te maken.')),me(te,he)});var j=D(W,2);{var X=te=>{var he=ow(),Ce=D(Lt(he),2);Re(()=>At(Ce,w(r))),$a("focus",Ce,q=>q.currentTarget.select()),me(te,he)};qe(j,te=>{w(r)&&te(X)})}var $=D(j,2),V=ae($),ce=D(V,2),de=D(ce,2);Re(()=>{pe(h,`(${w(s).length??""} van ${v.notes.length??""})`),V.disabled=w(s).length===0,ce.disabled=w(s).length===0}),se("click",m,te=>te.target===te.currentTarget&&(v.dialog="")),ls(y,()=>t.search,te=>t.search=te),Kr(M,()=>t.category,te=>t.category=te),Kr(A,()=>t.status,te=>t.status=te),Kr(C,()=>t.author,te=>t.author=te),se("click",V,u),se("click",ce,d),se("click",de,()=>v.dialog=""),me(n,m),Jt()}vn(["click"]);var Ps=Fo(()=>v),uw=xe('<div class="row"><span> <small> </small></span> <button>CSV</button> <button>Afdrukken</button></div>'),dw=xe('<div class="backdrop" role="presentation"><div id="paperwork-dialog" class="dialog" role="dialog" aria-label="Papierwerk"><h2>Papierwerk</h2> <p class="dim"> </p> <!> <div class="buttons"><button id="paperwork-close">Sluiten</button></div></div></div>');function hw(n,e){Zt(e,!1);const t=[{kind:"hookup",title:"Hookup",about:"Per kop: naam, type, DMX-adres (universe / kanaal), gel, positie."},{kind:"focus",title:"Focuskaart",about:"Per lamp: focuspunt, bundel, iris, messen, flappen, gobo, frost (geen bewegende koppen)."},{kind:"cues",title:"Cuelijst",about:"Per cue: tekst, tijden, standen, paletten, rook, decor en acteurs."}];No();var i=dw(),r=ae(i),s=D(ae(r),2),a=ge(s),o=D(s,2);Rt(o,1,()=>t,u=>u.kind,(u,d)=>{var p=uw(),m=ae(p),g=ae(m),_=D(g),f=ge(_,!0),h=D(m,2),E=D(h,2);Re(()=>{pe(g,w(d).title),pe(f,w(d).about),rt(h,"id",`paperwork-${w(d).kind??""}`),rt(h,"title",`${w(d).title??""} als CSV downloaden`),rt(E,"id",`print-${w(d).kind??""}`),rt(E,"title",`${w(d).title??""} afdrukken`)}),se("click",h,()=>P.downloadPaperwork(w(d).kind)),se("click",E,()=>P.printPaperwork(w(d).kind)),me(u,p)});var l=D(o,2),c=ge(l);Re(u=>pe(a,`Lijsten van ${u??""} als CSV (te openen in Excel of LibreOffice), dezelfde als kloarte-export.`),[()=>Ps().project.split(":")[0]]),se("click",i,u=>u.target===u.currentTarget&&Ps(Ps().dialog="")),se("click",c,()=>Ps(Ps().dialog="")),me(n,i),Jt()}vn(["click"]);function fw(n){switch(n){case"visible":return 4116314;case"hidden":return 14696512;default:return 15769648}}function Nl(n){switch(n){case"visible":return"zichtbaar";case"partly":return"deels";case"gauze":return"door gaas";default:return"verborgen"}}function pw(n,e){const t=n?.seats.find(i=>i.seat===e);return t?t.actors.flatMap(i=>i.rays.map(r=>({from:t.eye,to:r.to,color:fw(r.status)}))):[]}var mw=xe("<span> </span>"),vw=xe('<span class="muted">geen acteurs op scène</span>'),gw=xe('<li><button class="link" title="Naar deze stoel"> </button> <span class="actors"></span></li>'),_w=xe("<li> </li>"),xw=xe('<ul class="lines"></ul>'),Mw=xe('<p class="muted">Iedereen is overal te zien.</p>'),bw=xe('<ul class="seats"></ul> <!>',1),Sw=xe('<li><button class="link" title="Naar deze cue en stoel"> </button></li>'),yw=xe('<ul class="lines pass"></ul>'),Ew=xe('<p id="sightlines-pass-result" class="muted"> </p> <!>',1),ww=xe(`<details><summary class="muted">Wat telt mee</summary> <p class="muted">Een geometrische zichtlijn vanaf ooghoogte, geen camerabeeld. Telt: decorstukken, voorkant podium, de afstopping van de rig
        (manteaux, fries, poten) en met de schakelaar de acteurs. Gaas is doorschijnend: of je erdoor kijkt, hangt van het licht af.</p></details>`),Tw=xe('<section id="sightlines" aria-label="Zichtlijnen"><h2> <button id="sightlines-close" class="link" title="Zichtlijnen sluiten">✕</button></h2> <div class="options"><label title="Alleen de gekozen stoel, of elke stoel van de lijst (met de uiterste stoelen)"><input id="sightlines-all" type="checkbox"/> Alle stoelen</label> <label title="Acteurs verbergen wat achter hen staat (als blokken van hun lichaam)"><input id="sightlines-actors" type="checkbox"/> Acteurs verbergen elkaar</label> <button id="sightlines-pass" title="Elke cue nakijken vanaf dezelfde stoel(en)">Alle cues</button></div> <!> <!> <!></section>');function Aw(n,e){Zt(e,!0);let t=_t(!1),i=_t(!1);const r=bt(()=>{const x=v.step,b=v.seat;return v.cues,v.seats,v.quality,P.core?.sightlines(x,w(t)?-1:b,w(i))??null});let s=_t(null);as(()=>(P.renderer?.setSightRays(pw(w(r),v.seat)),()=>P.renderer?.setSightRays([])));function a(x){x(),nt(s,null)}function o(x){P.setView("seat",x)}function l(x,b){P.goTo(x),o(b)}var c=Tw(),u=ae(c),d=ae(u),p=D(d),m=D(u,2),g=ae(m),_=ae(g),f=D(g,2),h=ae(f),E=D(f,2),y=D(m,2);{var M=x=>{var b=bw(),C=Lt(b);Rt(C,21,()=>w(r).seats,X=>X.seat,(X,$)=>{var V=gw();let ce;var de=ae(V),te=ge(de,!0),he=D(de,2);Rt(he,21,()=>w($).actors,Ce=>Ce.id,(Ce,q)=>{var ie=mw(),ye=ge(ie);Re((ve,Ue,Be)=>{Bn(ie,1,`chip ${w(q).verdict??""}`),rt(ie,"title",ve),pe(ye,`${w(q).name??""}: ${Ue??""}${Be??""}`)},[()=>w(q).blockedBy.length?`${Nl(w(q).verdict)}: ${w(q).blockedBy.join(", ")}`:Nl(w(q).verdict),()=>Nl(w(q).verdict),()=>w(q).blockedBy.length?` (${w(q).blockedBy.join(", ")})`:""]),me(Ce,ie)},Ce=>{var q=vw();me(Ce,q)}),Re(()=>{ce=Bn(V,1,"seat",null,ce,{current:w($).seat===v.seat}),pe(te,w($).name)}),se("click",de,()=>o(w($).seat)),me(X,V)});var G=D(C,2);{var I=X=>{var $=xw();Rt($,21,()=>w(r).lines,$s,(V,ce)=>{var de=_w(),te=ge(de,!0);Re(()=>pe(te,w(ce))),me(V,de)}),me(X,$)},W=X=>{var $=Mw();me(X,$)},j=bt(()=>w(r).seats.some(X=>X.actors.length>0));qe(G,X=>{w(r).lines.length>0?X(I):w(j)&&X(W,1)})}me(x,b)};qe(y,x=>{w(r)&&x(M)})}var k=D(y,2);{var L=x=>{var b=Ew(),C=Lt(b),G=ge(C),I=D(C,2);{var W=j=>{var X=yw();Rt(X,21,()=>w(s).problems,$s,($,V)=>{var ce=Sw(),de=ae(ce),te=ge(de,!0);Re(()=>pe(te,w(V).line)),se("click",de,()=>l(w(V).step,w(V).seat)),me($,ce)}),me(j,X)};qe(I,j=>{w(s).problems.length>0&&j(W)})}Re(()=>pe(G,`${w(s).cuesChecked??""} cues nagekeken, ${w(s).cuesClear??""} zonder probleem${w(s).problems.length?":":"."}`)),me(x,b)};qe(k,x=>{w(s)&&x(L)})}var A=D(k,2);{var U=x=>{var b=ww();me(x,b)};qe(A,x=>{w(r)&&x(U)})}Re(()=>{pe(d,`Zichtlijnen ${w(r)?w(r).cue?`na cue ${w(r).cue}`:"voor de eerste cue":""} `),mo(_,w(t)),mo(h,w(i))}),se("click",p,()=>v.sightlines=!1),se("change",_,x=>a(()=>nt(t,x.currentTarget.checked,!0))),se("change",h,x=>a(()=>nt(i,x.currentTarget.checked,!0))),se("click",E,()=>nt(s,P.core?.sightlinesOverCues(w(t)?-1:v.seat,w(i))??null,!0)),me(n,c),Jt()}vn(["click","change"]);var Mn=Fo(()=>v),Rw=xe("<button> </button>"),Ch=xe("<option> </option>"),Cw=xe('<select id="seat" title="Welke stoel"></select>'),Pw=xe('<div id="viewbar" role="toolbar" aria-label="Camerastandpunt"><!> <!> <button id="sightlines-toggle" title="Zichtlijnen: welke stoelen de acteurs niet (helemaal) zien, en waardoor; de zichtlijnen in beeld">Zichtlijnen</button> <label title="Laag: minder werk voor de grafische kaart (laptop). Hoog: scherpere bundels in de haze (presentatie).">Kwaliteit <select id="quality"></select></label></div> <!>',1);function Dw(n,e){Zt(e,!1),No();var t=Pw(),i=Lt(t),r=ae(i);Rt(r,1,()=>Eu,g=>g.kind,(g,_)=>{var f=Rw();let h;var E=ge(f,!0);Re(()=>{rt(f,"aria-pressed",Mn().view===w(_).kind),rt(f,"title",w(_).title),h=Bn(f,1,"",null,h,{active:Mn().view===w(_).kind}),pe(E,w(_).label)}),se("click",f,()=>P.setView(w(_).kind)),me(g,f)});var s=D(r,2);{var a=g=>{var _=Cw();Rt(_,5,()=>Mn().seats,$s,(h,E,y)=>{var M=Ch(),k=ge(M,!0);M.value=M.__value=y,Re(()=>pe(k,w(E))),me(h,M)});var f;hn(_),Re(()=>{f!==(f=Mn().seat)&&(_.value=(_.__value=f)??"",ri(_,f))}),se("change",_,h=>P.setView("seat",Number(h.currentTarget.value))),me(g,_)};qe(s,g=>{Mn().view==="seat"&&Mn().seats.length>0&&g(a)})}var o=D(s,2);let l;var c=D(o,2),u=D(ae(c));Rt(u,5,()=>hp,g=>g.quality,(g,_)=>{var f=Ch(),h=ge(f,!0),E={};Re(()=>{pe(h,w(_).label),E!==(E=w(_).quality)&&(f.value=(f.__value=E)??"")}),me(g,f)});var d;hn(u);var p=D(i,2);{var m=g=>{Aw(g,{})};qe(p,g=>{Mn().sightlines&&g(m)})}Re(()=>{rt(o,"aria-pressed",Mn().sightlines),l=Bn(o,1,"",null,l,{active:Mn().sightlines}),d!==(d=Mn().quality)&&(u.value=(u.__value=d)??"",ri(u,d))}),se("click",o,()=>Mn(Mn().sightlines=!Mn().sightlines)),se("change",u,g=>{const _=g.currentTarget.value;Bc(_)&&P.setQuality(_)}),me(n,t),Jt()}vn(["click","change"]);var Lw=xe('<div id="present-hint" role="note"> </div>'),Uw=xe('<div id="present-stage" role="presentation"></div> <!>',1),Iw=xe('<div class="menu-list" role="menu" aria-label="Project"><button id="open" role="menuitem" title="Een Kloarte-projectmap openen (YAML-bestanden)">Map openen</button> <button id="browser" role="menuitem" title="Projecten in deze browser bewaren en openen, als zip downloaden of openen">Projecten (browser, zip)</button> <button id="paperwork" role="menuitem" title="Hookup, focuskaart en cuelijst downloaden of afdrukken">Papierwerk</button></div>'),Nw=xe('<div id="context-lost" role="alert"><button class="link" title="De pagina opnieuw laden">Het 3D-beeld is weggevallen (te weinig geheugen?). Klik om opnieuw te laden of zet de kwaliteit op laag.</button> <button title="Kwaliteit laag kiezen en de pagina opnieuw laden">Kwaliteit laag</button></div>'),Fw=xe('<span class="debug"> </span>'),kw=xe('<div id="app"><header><strong class="brand">Kloarte</strong> <span id="project"> </span> <div class="menu"><button id="project-menu" aria-haspopup="menu" title="Project openen, bewaren, papierwerk">Project ▾</button> <!></div> <button id="note" title="Een notitie bij deze cue, dit standpunt en de gekozen lamp (N)">Notitie</button> <button id="notes" title="Alle notities: zoeken, filteren, ernaar teruggaan, afhandelen, als prompt voor Claude"> </button> <span class="edit"><button id="undo" title="Ongedaan maken (Ctrl+Z)">Ongedaan</button> <button id="redo" title="Opnieuw (Ctrl+Y)">Opnieuw</button> <button id="save"> </button></span> <button id="present"> </button> <button id="licence"> </button></header> <main><div class="stagewrap"><!> <div id="stage" role="presentation"></div> <!></div> <aside><div class="controls"><button id="go" title="Volgende cue (spatie)">GO</button> <button id="back" title="Vorige cue">Terug</button> <label>Haze <input id="haze" type="range" min="0" max="100"/></label></div> <!> <!> <!></aside></main> <!> <!> <!> <!> <!> <!> <!> <footer id="status"> <!></footer></div>');function Ow(n,e){Zt(e,!0);let t=_t(void 0),i=null;ou(()=>{Gy(w(t))});let r=_t(!1),s=_t(En("getScreenDetails"in window?"Klik voor volledig scherm (of druk F11).":"Sleep dit venster naar het grote scherm en druk F11 (of klik hier)."));function a(A){nt(r,!1),A()}function o(A){w(r)&&!(A.target instanceof Element&&A.target.closest(".menu"))&&nt(r,!1)}function l(){nt(s,""),document.fullscreenElement||document.documentElement.requestFullscreen?.().catch(()=>{})}const c=bt(()=>({valid:"Licentie",grace:"Licentie (respijt)",expired:"Licentie verlopen",invalid:"Licentie ongeldig",none:"Alleen bekijken",off:"Geen licentiecontrole"})[v.licenceState]??v.licence);let u=_t(En(new URLSearchParams(location.search).has("debug")));const d=bt(()=>{if(!v.project)return"";const A=v.step<0?"voor de eerste cue":`cue ${v.cues[v.step]?.number??v.step+1}${v.cues[v.step]?.text?` (${v.cues[v.step].text})`:""}`,U=v.edit.unsaved.length,x=U===0?"alles bewaard":`${U} ${U===1?"bestand":"bestanden"} niet bewaard`;return`${v.project.replace(/: \d+ lampen, \d+ cues$/,"")} · ${A} · ${x}`}),p=bt(()=>v.canEdit||v.canNote||v.canBlock||v.canScenery),m=bt(()=>v.edit.unsaved.length),g=bt(()=>v.autosave&&v.saveState!=="failed"?w(m)?"Bewaren…":"Bewaard":`Opslaan${w(m)?` (${w(m)})`:""}`),_=bt(()=>v.writable?(v.autosave?"Wordt na elke wijziging vanzelf in deze browser bewaard (Ctrl+S bewaart meteen)":`Gewijzigde bestanden bewaren in ${v.place} (Ctrl+S)`)+(w(m)?`. Niet bewaard: ${v.edit.unsaved.join(", ")}`:""):"Bewaar dit project in de browser of download het als zip (Ctrl+S)");function f(A){if(A.key==="Escape"&&v.aiming&&!v.dialog){v.aiming=!1,v.message="";return}if(A.key==="Escape"&&(v.dialog||w(r))){v.dialog="",nt(r,!1);return}const U=A.target instanceof HTMLInputElement||A.target instanceof HTMLTextAreaElement||A.target instanceof HTMLSelectElement,x=A.ctrlKey||A.metaKey;if(x&&A.key.toLowerCase()==="s")A.preventDefault(),P.save();else{if(U)return;!x&&!A.altKey&&/^(Digit|Numpad)[1-4]$/.test(A.code)&&!v.dialog?(A.preventDefault(),document.activeElement instanceof HTMLElement&&document.activeElement.closest("#viewbar")&&document.activeElement.blur(),P.setView(Eu[Number(A.code.slice(-1))-1].kind)):!x&&!A.altKey&&A.key.toLowerCase()==="n"&&!v.dialog?(A.preventDefault(),P.newNote()):A.code==="Space"?(A.preventDefault(),P.go()):x&&(A.key.toLowerCase()==="y"||A.shiftKey&&A.key.toLowerCase()==="z")?(A.preventDefault(),P.redo()):x&&A.key.toLowerCase()==="z"&&(A.preventDefault(),P.undo())}}function h(A){i={x:A.clientX,y:A.clientY,picked:!v.aiming&&Py(A)}}function E(A){if(!Ly()&&i&&!i.picked&&Math.hypot(A.clientX-i.x,A.clientY-i.y)<4&&!bE(A.clientX,A.clientY)){const x=P.renderer?.pick(A.clientX,A.clientY)??null;P.select(x),x===null&&oa(null)}i=null}var y=vv();$a("keydown",co,function(...A){(Zs?void 0:f)?.apply(this,A)}),$a("pointerdown",co,o);var M=Lt(y);{var k=A=>{var U=Uw(),x=Lt(U);vo(x,G=>nt(t,G),()=>w(t));var b=D(x,2);{var C=G=>{var I=Lw(),W=ge(I,!0);Re(()=>pe(W,v.message||w(s))),me(G,I)};qe(b,G=>{w(s)&&G(C)})}se("click",x,l),me(A,U)},L=A=>{var U=kw(),x=ae(U),b=D(ae(x),2),C=ge(b,!0),G=D(b,2),I=ae(G),W=D(I,2);{var j=ne=>{var Se=Iw(),$e=ae(Se),Mt=D($e,2),Bt=D(Mt,2);se("click",$e,()=>a(()=>P.openFolder())),se("click",Mt,()=>a(()=>{P.refreshStored(),v.saveAsk=!1,v.dialog="projects"})),se("click",Bt,()=>a(()=>v.dialog="paperwork")),me(ne,Se)};qe(W,ne=>{w(r)&&ne(j)})}var X=D(G,2),$=D(X,2),V=ge($),ce=D($,2),de=ae(ce),te=D(de,2),he=D(te,2);let Ce;var q=ge(he,!0),ie=D(ce,2);let ye;var ve=ge(ie,!0),Ue=D(ie,2),Be=ge(Ue,!0),fe=D(x,2),Te=ae(fe),Pe=ae(Te);Dw(Pe,{});var ke=D(Pe,2);vo(ke,ne=>nt(t,ne),()=>w(t));var N=D(ke,2);{var dt=ne=>{var Se=Nw(),$e=ae(Se),Mt=D($e,2);se("click",$e,()=>location.reload()),se("click",Mt,()=>(P.setQuality("low"),location.reload())),me(ne,Se)};qe(N,ne=>{v.contextLost&&ne(dt)})}var je=D(Te,2),Xe=ae(je),Oe=ae(Xe),Ze=D(Oe,2),Fe=D(Ze,2),R=D(ae(Fe)),S=D(Xe,2);Jy(S,{});var H=D(S,2);qE(H,{});var re=D(H,2);gE(re,{});var le=D(fe,2);{var ee=ne=>{JE(ne,{})};qe(le,ne=>{v.dialog==="licence"&&ne(ee)})}var De=D(le,2);{var Q=ne=>{sE(ne,{})};qe(De,ne=>{v.dialog==="projects"&&ne(Q)})}var Z=D(De,2);{var Ne=ne=>{lE(ne,{})};qe(Z,ne=>{v.dialog==="conflict"&&ne(Ne)})}var oe=D(Z,2);{var Me=ne=>{hw(ne,{})};qe(oe,ne=>{v.dialog==="paperwork"&&ne(Me)})}var Le=D(oe,2);{var Ie=ne=>{ew(ne,{})};qe(Le,ne=>{v.dialog==="note"&&ne(Ie)})}var Ee=D(Le,2);{var We=ne=>{cw(ne,{})};qe(Ee,ne=>{v.dialog==="notes"&&ne(We)})}var Ye=D(Ee,2);{var ct=ne=>{qy(ne,{})};qe(Ye,ne=>{v.dialog==="screens"&&ne(ct)})}var F=D(Ye,2),be=ae(F),J=D(be);{var ue=ne=>{var Se=Fw(),$e=ge(Se);Re(()=>pe($e,`· ${v.stats??""}`)),me(ne,Se)};qe(J,ne=>{w(u)&&v.stats&&ne(ue)})}Re(ne=>{rt(b,"title",v.project),pe(C,v.project),rt(I,"aria-expanded",w(r)),X.disabled=!v.canNote,pe(V,`Notities${ne??""}`),de.disabled=!v.edit.canUndo||!w(p),te.disabled=!v.edit.canRedo||!w(p),rt(he,"title",w(_)),he.disabled=!w(p)||v.writable&&w(m)===0,Ce=Bn(he,1,"",null,Ce,{dirty:w(m)>0&&!(v.autosave&&v.saveState!=="failed")}),pe(q,w(g)),rt(ie,"aria-pressed",v.presenting),rt(ie,"title",v.presenting?"Het presentatievenster sluiten":"Alleen het podium in een tweede venster, voor een groot scherm of projector"),ye=Bn(ie,1,"",null,ye,{active:v.presenting}),pe(ve,v.presenting?"Stop presentatie":"Presenteren"),Bn(Ue,1,wv(v.licenceState)),rt(Ue,"title",`${v.licence} (licentie bekijken of plakken)`),pe(Be,w(c)),At(R,v.haze),rt(F,"title",`${v.stats} (dubbelklik: deze cijfers op de statusbalk aan / uit)`),pe(be,v.message||w(d)||"Kloarte laden...")},[()=>v.notes.some(ne=>!ne.done)?` (${v.notes.filter(ne=>!ne.done).length})`:""]),se("click",I,()=>nt(r,!w(r))),se("click",X,()=>P.newNote()),se("click",$,()=>v.dialog="notes"),se("click",de,()=>P.undo()),se("click",te,()=>P.redo()),se("click",he,()=>P.save()),se("click",ie,()=>void P.present()),se("click",Ue,()=>v.dialog="licence"),$a("pointerdown",ke,h,!0),se("pointermove",ke,function(...ne){Dy?.apply(this,ne)}),se("pointerup",ke,E),se("click",Oe,()=>P.go()),se("click",Ze,()=>P.back()),se("input",R,ne=>P.setHaze(Number(ne.currentTarget.value))),se("dblclick",F,()=>nt(u,!w(u))),me(A,U)};qe(M,A=>{Zs?A(k):A(L,-1)})}me(n,y),Jt()}vn(["click","pointermove","pointerup","input","dblclick"]);const Bw=new URLSearchParams(location.search);"serviceWorker"in navigator&&!Bw.has("nosw")&&navigator.serviceWorker.register("./sw.js").catch(n=>console.warn("No offline cache:",n));xv(Ow,{target:document.getElementById("root")});
