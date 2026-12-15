(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const ap=!1;var dl=Array.isArray,yv=Array.prototype.indexOf,Js=Array.prototype.includes,hl=Array.from,op=Object.defineProperty,Ir=Object.getOwnPropertyDescriptor,lp=Object.getOwnPropertyDescriptors,Mv=Object.prototype,Sv=Array.prototype,Ku=Object.getPrototypeOf,Gd=Object.isExtensible;const Nr=()=>{};function wv(n){return n()}function Uc(n){for(var e=0;e<n.length;e++)n[e]()}function Ev(){var n,e,t=new Promise((i,r)=>{n=i,e=r});return{promise:t,resolve:n,reject:e}}function Tv(n,e,t=!1){return n===void 0?t?e():e:n}function zr(n,e){if(Array.isArray(n))return n;if(!(Symbol.iterator in Object(n))){const i=Math.min(e,n.length);return Array.from({length:i},(r,s)=>n[s])}const t=[];for(const i of n)if(t.push(i),t.length===e)break;return t}const vt=2,Zr=4,fl=8,Av=1<<24,ui=16,An=32,qn=64,cp=128,Zu=256,tn=512,Yn=1024,Zt=2048,Xn=4096,on=8192,Jt=16384,xr=32768,Aa=1<<25,zs=65536,jo=1<<17,Cv=1<<18,Ia=1<<19,vn=1<<25,Bs=1<<21,cr=1<<22,On=1<<23,Rv=1<<27,ei=1<<26,hr=Symbol("$state"),up=Symbol("component"),dp=Symbol("attributes"),Ic=Symbol("class"),Oc=Symbol("style"),Fc=Symbol("text"),ko=Symbol("form reset"),VC=Symbol("hmr anchor"),Pv=1,Dv=2,hp=4,Lv=8,kv=16,Nv=1,fp={},pn=Symbol("uninitialized"),pp="http://www.w3.org/1999/xhtml",Uv="http://www.w3.org/2000/svg",Iv="http://www.w3.org/1998/Math/MathML";function Ov(){console.warn("https://svelte.dev/e/derived_inert")}function Fv(){console.warn("https://svelte.dev/e/select_multiple_invalid_value")}function zv(){console.warn("https://svelte.dev/e/svelte_boundary_reset_noop")}function mp(n){return n===this.v}function vp(n,e){return n!=n?e==e:n!==e||n!==null&&typeof n=="object"||typeof n=="function"}function gp(n){return!vp(n,this.v)}function _p(n){throw new Error("https://svelte.dev/e/lifecycle_outside_component")}function Bv(n,e,t){throw new Error("https://svelte.dev/e/each_key_duplicate")}function Hv(n){throw new Error("https://svelte.dev/e/effect_in_teardown")}function Vv(){throw new Error("https://svelte.dev/e/effect_in_unowned_derived")}function Gv(n){throw new Error("https://svelte.dev/e/effect_orphan")}function Wv(){throw new Error("https://svelte.dev/e/effect_update_depth_exceeded")}function xp(){throw new Error("https://svelte.dev/e/invalid_bundler_config")}function Xv(){throw new Error("https://svelte.dev/e/state_descriptors_fixed")}function jv(){throw new Error("https://svelte.dev/e/state_prototype_fixed")}function $v(){throw new Error("https://svelte.dev/e/state_unsafe_mutation")}function qv(){throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror")}let bp=!1,Oa=!1,Yv=!1,Ju=!1;function Kv(){Oa=!0}let Br=[];function yp(){var n=Br;Br=[],Uc(n)}function Qu(n){if(Br.length===0&&!_a){var e=Br;queueMicrotask(()=>{e===Br&&yp()})}Br.push(n)}function Zv(){for(;Br.length>0;)yp()}const Jv=-7169;function wn(n,e){n.f=n.f&Jv|e}function Fa(n){n.f&tn||n.edges===null?wn(n,Yn):wn(n,Xn)}let kt=null;function $o(n){kt=n}function Vt(n,e=!1,t){kt={p:kt,i:!1,c:null,e:null,s:n,x:null,r:St,l:Oa&&!e?{s:null,u:null,$:[]}:null}}function Gt(n){var e=kt,t=e.e;if(t!==null){e.e=null;for(var i of t)Fp(i)}return e.i=!0,kt=e.p,ed(n)}function ed(n={}){return op(n,up,{value:!0}),n}function za(){return!Oa||kt!==null&&kt.l===null}let Mp=null;function Qv(n,e,t,i){var r=e.map(za()?pl:td);{i(r);return}}function eg(n){for(;n.merged!==null;)n=n.merged;return n}function pl(n){var e=vt|Zt;return St!==null&&(St.f|=Ia),{ctx:kt,deps:null,dv:null,edges:null,effects:null,equals:mp,f:e,fn:n,reactions:null,rv:0,v:pn,wv:0,parent:St,ac:null}}const Wd=Symbol("obsolete");function nt(n){const e=pl(n);return $p(e),e}function td(n){const e=pl(n);return e.equals=gp,e}function tg(n){var e=n.effects;if(e!==null){n.effects=null;for(var t=0;t<e.length;t+=1)di(e[t])}}function ml(n){var e=St,t=n.parent;if(!Ki&&t!==null&&n.v!==pn&&t.f&(Jt|on))return Ov(),Fa(n),n.v;yr(t);try{return tg(n),Zp(n)}finally{yr(e)}}function Ca(n){var e=n;if(cd(e)){var t=ln?.records,i=t?.get(e);i!==void 0&&nl(i.deps,i.dv)?(t.delete(e),em(e,i)):ml(e)}}function qo(n){var e=Hr,t=e.get(n);if(t!==void 0||Qn!==null&&!(n.f&tn)&&(t=Hg(n),t!==void 0))return t;var i=Da,r=ln,s=At.get(n),a=s??n,o=s===void 0?(n.f&ei)!==0:s.assigned,l=r.get_record(n);return o&&!ld((l??n).deps,a.wv)?t=a:l!==void 0&&nl(l.deps,l.dv)?t=l:s===void 0&&!o&&n.dv!==null&&nl(n.deps,n.dv)?t=n:(ml(n),t=r.records?.get(n)??n),n.f&tn?e.set(n,t):Qn!==null&&Vg(n,t,i),t}function ng(n){if(n.effects!==null)for(const e of n.effects)(e.teardown||e.f&Rv)&&(e.teardown?.(),e.fn!==null&&(e.teardown=Nr),ud(e),id(e))}function Sp(n){if(n.effects!==null)for(const e of n.effects)e.teardown&&e.fn!==null&&La(e)}let fr=null,rs=null,Ct=null,Ya=null,It=null;function zc(n){It=n}function Yo(n){var e=It={reverted_values:new Map(It?.reverted_values),derived_cache:new Map,parent:It};for(const[t,i]of n??[])e.reverted_values.set(t,i);return e}function wp(n){for(var e=It;e!==null;e=e.parent)e.reverted_values.delete(n),e.derived_cache.clear()}let At=null,Hr=null,ln=null,Bc=null;var Dl=new Set;let _a=!1,xa=null,ba=null;var Xd=0,Ar=null,Ll=0;let ig=1,kl=null,jd=0;const Hc=[],Ko=[];function rg(n){for(let e=Ko.length-1;e>=0;e--)n.wv>=Ko[e]&&Hc[e].push(n)}class Ei{id=ig++;started=!1;linked=!0;prev=null;next=null;async_deriveds=new Map;current=new Map;previous=new Map;records=null;folded=[];#t=null;#r=null;#e=new Map;#n=[];#s=null;#a=new Map;#i=[];#o=new Set;#c=new Set;is_fork=!1;merged=null;merge_requests=new Set;#E=!1;#u=!1;constructor(){rs===null?fr=rs=this:(rs.next=this,this.prev=rs),rs=this}#p(){return!1}#h(e){return this.#o.has(e)||(e.f&vn)!==0&&!this.#c.has(e)}is_skipped(e){for(var t=e;t!==null;t=t.parent)if(this.#h(t))return!0;return!1}is_blocked_by(e,t=null){return!1}is_boundary_ready(e){return!0}skip_effect(e){this.#o.add(e),this.#c.delete(e)}unskip_effect(e){(this.#o.delete(e)||!this.#c.has(e)&&(e.f&vn||this.folded.some(t=>t.#o.has(e))))&&this.revalidate_branch(e),this.#c.add(e)}get has_skipped_branches(){return this.#o.size>0}unskip_new_effect(e){this.#c.add(e)}revalidate_branch(e){for(var t=e.first;t!==null;t=t.next){var i=t.f;!(i&(Jt|on))&&!this.#h(t)&&(!(i&(An|qn|jo))&&t.fn!==null&&this.schedule(t,Xn),this.revalidate_branch(t))}}#m(e){var t=[];for(const a of this.#i)if(!(a.f&(Jt|on)||!(a.f&(Zt|Xn)))){for(var i=a,r=!1;i.parent!==null;){i=i.parent;var s=i.f;if(s&(qn|An)){if(i.wv===e){r=!0;break}i.wv=e}}r||t.push(i)}return this.#i=[],t}#d(){for(var e=this;e!==null;)e=e.#b()}#b(){if(Ct=Ya=this,this.#n.length>0){for(const E of this.#n){var e=this.#e.get(E)??0;e<=1?this.#e.delete(E):this.#e.set(E,e-1)}this.#n.length=0}if(It?.derived_cache.clear(),this.started=!0,kl=this.id,this.#a.size>0){for(const[E,w]of this.#a)this.#x(E,w);this.#a.clear()}this.activate();for(var t=xa=[],i=[],r=ba=[],s=jd+1;this.#i.length>0;){Xd++>1e3&&(this.#f(),lg());var a=++jd,o=this.#m(a);Hc.push(o),Ko.push(a);try{for(let E=0;E<o.length;E++){var l=o[E];l.f&Jt||this.#g(l,t,i,a)}}catch(E){const w=this.#p();if(w)this.#l(i),this.#l(t),this.#l(this.#i),this.#l(r);else{for(const S of this.#i)wn(S,Yn);for(const S of r)wn(S,Yn)}this.#i=[];for(const S of o)Vc(S,0);throw w||this.discard(),E}finally{Hc.pop(),Ko.pop()}if(this.#i.length>0){for(const E of i)this.#i.push(E);for(const E of t)this.#i.push(E);i.length=0,t.length=0}}if(Ct=null,r.length>0){var c=Ei.ensure();for(const E of r)E.f&Yn||c.schedule(E,Xn)}if(xa=null,ba=null,this.merge_requests.size>0){const E=Array.from(this.merge_requests,eg).filter(w=>w!==this&&w.linked&&!w.is_fork).sort((w,S)=>w.id-S.id);if(this.merge_requests.clear(),E.length>0){this.#l(i),this.#l(t);for(var u=this,d=E.length;d--;){var f=E[d];f!==u&&(f.#M(u),u=f)}return u}}if(this.#p()){this.#l(i),this.#l(t);for(const E of this.#o)Vc(E,s);return r.length>0?Ct:null}const p=this.#y();if(p)return this.#l(i),this.#l(t),p.#M(this),p;this.#w(!0),this.#S(this.#t);var _=Ka,x=Ps;try{Ka=!0;var v=$d(i);$d(t,v)}finally{Ka=_,Ps=x}this.#s?.resolve();var m=Ct;if(this.#e.size===0&&(this.#i.length===0||m!==null)&&this.#f(),m!==null&&It!==null)for(const[E,w]of It.reverted_values)m.previous.get(E)?.wv!==w.wv&&It.reverted_values.delete(E);return m}#v(e){}#g(e,t,i,r){e.wv=r-1;for(var s=e.first;s!==null;){var a=s.f,o=(a&(An|qn))!==0,l=o&&s.wv<r,c=l||(a&(on|jo))!==0||this.#h(s);if(!c&&s.fn!==null){o?a&qn&&(s.wv=r-1):a&Zr?t.push(s):cd(s)&&La(s);var u=s.first;if(u!==null){s=u;continue}}for(;s!==null;){var d=s.next;if(d!==null){s=d;break}s=s.parent}}}#y(){for(var e=this.prev;e!==null;e=e.prev)if(!e.is_fork&&this.#T(e))return e;return null}#T(e){for(const t of this.current.keys())if(e.current.has(t))return!0;return!1}#M(e){for(const i of e.merge_requests)this.merge_requests.add(i);e.merge_requests.clear();for(const[i,r]of e.current){if(!this.previous.has(i)){const s=e.previous.get(i);s&&this.previous.set(i,s)}this.current.set(i,r)}for(const[i,r]of e.async_deriveds){const s=this.async_deriveds.get(i);s&&s!==r&&r.promise.then(s.resolve,s.reject),this.async_deriveds.set(i,r)}for(const[i,r]of e.records??[])i.f&ui||(this.records?.get(i),(this.records??=new Map).set(i,r),e.records?.delete(i));if(e.async_deriveds.clear(),e.#e.size>0){for(const[i,r]of e.#e)this.#e.set(i,(this.#e.get(i)??0)+r);e.#e.clear()}if(e.#n.length>0){for(const i of e.#n)this.#n.push(i);e.#n.length=0}if(e.#a.size>0){for(const[i,r]of e.#a)this.#_(i,r);e.#a.clear()}const t=()=>e.discard();this.oncommit(t),this.ondiscard(t),e.merged=this,e.#f()}#_(e,t){(t===Zt||this.#a.get(e)!==Zt)&&this.#a.set(e,t)}#l(e){for(var t=0;t<e.length;t+=1){var i=e[t],r=i.f&(Zt|Xn);r!==0&&(this.#_(i,i.dv===null?Xn:r),wn(i,Yn))}}capture(e,t,i,r=!1,s=null){var a=this.previous.get(e),o=ug(this,e);a===void 0&&(a=o?.previous.get(e),a===void 0&&(e.v!==pn||!(e.f&(vt|cr)))&&(a={v:e.v,wv:e.wv,e:(e.f&On)!==0,assigned:(e.f&ei)!==0}),a!==void 0&&this.previous.set(e,a)),Ki?wp(e):a!==void 0&&(It?.reverted_values.set(e,a),It?.derived_cache.clear());var l={v:t,wv:i?e.wv:od(),e:r,assigned:(e.f&vt)!==0,async:(e.f&cr)!==0};this.current.set(e,l),Ka&&(Ps??=new Set).add(e),At?.set(e,l),i&&ad(),Hr?.delete(e),!this.is_fork&&o!==null&&o.previous.set(e,l),!this.is_fork&&!i&&o===null&&dg(e,l),i||(Ar=null,Ll=0,this.mark(e,Zt,s),Ar=null)}deactivate(){Ct=Ya=At=Hr=ln=null}flush(){var e=Yo(this.previous);try{if(this.#d(),Dl.size>0)for(const t of Dl)Dl.delete(t),t.linked&&!t.#u&&t.#d()}finally{Xd=0,Bc=null,xa=null,ba=null,It=e.parent,this.deactivate()}}discard(){this.#S(this.#r);for(const e of this.async_deriveds.values())e.reject(Wd);this.#f(),this.#s?.resolve()}#A(){}commit_writes(){}increment(e){}decrement(e){}oncommit(e){(this.#t??=new Map).set(e,ur?.size?ur:null)}ondiscard(e){(this.#r??=new Map).set(e,ur?.size?ur:null)}#S(e){e===null||e.size===0||(Zi(()=>{for(const[i,r]of e){if(r===null){i(this);continue}var t=Yo();for(const[s,a]of r)t.reverted_values.has(s)&&t.reverted_values.set(s,a);try{i(this)}finally{It=t.parent}}}),e.clear())}settled(){return(this.#s??=Ev()).promise}static ensure(){if(Ct===null){const e=Ct=new Ei;Ya===null&&!_a&&Qu(()=>{e.started||e.flush()})}return Ct}activate(){Ct=this,ln=this,kl!==this.id&&(kl=null);{At=Hr=null;return}}get_record(e){for(var t=this.records?.get(e),i=this.folded.length;t===void 0&&i--;)t=this.folded[i].records?.get(e);return t}mark(e,t,i=null){var r=e.reactions;if(r!==null){var s=za(),a=r.length;if(Ll+=a,Ll>1e5&&Ar===null&&(Ar=new Set),Ar!==null){if(Ar.has(e))return;Ar.add(e)}for(var o=0;o<a;o++){var l=r[o],c=l.f;if(!(!s&&l===St)){var u=(c&Zt)===0;if(c&vt){u&&wn(l,t);var d=l;Hr?.delete(d),this.mark(d,Xn,i)}else if(u){var f=l;c&ui&&Hi!==null&&(wn(f,t),Hi.add(f)),i!==null?(wn(f,t),i.push(f)):this.schedule(f,t)}}}}}schedule(e,t){if(Bc=e,Ya===this||!this.started&&!this.is_fork&&e===_t){this.#x(e,t);return}if(!this.started&&!this.is_fork&&this.prev===null&&this.next===null&&ln===null){this.#x(e,t);return}e.f&Bs||(t=Xn),this.#_(e,t)}#x(e,t){e.f&Zt||wn(e,t),this.#i.push(e)}#w(e=!1){var t=this.records;if(t!==null){this.records=null;for(const[r,s]of t)if(!(r.f&(vt|Jt))){var i=(r.f&cr)!==0&&eh(s)&&!eh(r);if(e&&!i&&(em(r,s),r.f&cr))for(let a=fr;a!==null;a=a.next)a!==this&&!a.records?.has(r)&&a.async_deriveds.get(r)?.reject(Wd);$g(r)}}}#C(){}#f(){if(this.linked){var e=this.prev,t=this.next;e===null?fr=t:e.next=t,t===null?rs=e:t.prev=e,this.linked=!1,this.#w()}}}let sg=null;function ag(n){return og(n)}function og(n){var e=_a,t=ln!==Ct?ln:null;_a=!0;try{for(var i;;){if(Zv(),Ct===null)return i;Ct.flush()}}finally{_a=e,ln=t}}function lg(){try{Wv()}catch(n){gl(n,Bc)}}var Ka=!1,Ps=null;let Hi=null,ur=null;function cg(n){if((n.f&(Zr|xr))!==Zr)return!1;for(var e=n.b;e!==null;e=e.parent)if(e.is_pending)return e.defer_effect(n),!0;return!1}function $d(n,e=null){var t=n.length;if(t===0)return e;for(var i=0;i<t;){var r=n[i++];if(!(r.f&(Jt|on))&&!Ct?.is_skipped(r)&&!cg(r)&&cd(r)){Hi=new Set;var s=Pa;if(La(r),r.edges===null&&r.first===null&&r.nodes===null&&r.teardown===null&&r.ac===null&&rd(r),Hi?.size>0){var a=It;e!==null&&Yo(e);var o=ur;ur=new Map(e);try{for(const c of Hi){if(c.f&(Jt|on)||Ct?.is_skipped(c))continue;const u=[c];let d=c.parent;for(;d!==null;)Hi.has(d)&&(Hi.delete(d),u.push(d)),d=d.parent;for(let f=u.length-1;f>=0;f--){const p=u[f];p.f&(Jt|on)||Ct?.is_skipped(p)||La(p)}}}finally{ur=o,Hi?.clear(),It=a}}if(Pa!==s&&Ct!==null&&Ps!==null)for(const c of Ps){var l=Ct.current.get(c);l!==void 0&&l.wv>s&&(e??=new Map).set(c,l)}}Ps?.clear()}return Hi=null,e}function ug(n,e){for(var t=n.next;t!==null&&(t.is_fork||!t.current.has(e));)t=t.next;return t}function dg(n,e){ad(),n.v=e.v,n.wv=e.wv,n.f=e.e?n.f|On:n.f&~On,n.f&vt&&(n.f|=ei,Fa(n))}function Vc(n,e){if(!(e!==0&&n.f&An&&n.wv<e)){wn(n,Yn);for(var t=n.first;t!==null;)Vc(t,e),t=t.next}}function Ra(n,e){var t={f:0,v:n,reactions:null,equals:mp,rv:0,wv:0};return t}function st(n,e){const t=Ra(n);return $p(t),t}function hg(n,e=!1,t=!0){const i=Ra(n);return e||(i.equals=gp),Oa&&t&&kt!==null&&kt.l!==null&&(kt.l.s??=[]).push(i),i}function ya(n){_t!==null&&(!oi||_t.f&jo)&&za()&&_t.f&(vt|ui|cr|jo)&&(Mi===null||!Mi.has(n))&&$v()}function Ye(n,e,t=!1){return ya(n),or(n,e,t)}function or(n,e,t=!1){let i=t?an(e):e;return Zo(n,i,ba)}function fg(n,e){return ya(n),Zo(n,e,ba)}function Zo(n,e,t=null){var i=n.equals(e)&&(n.f&On)===0,r=At?.get(n);if(!i||r!==void 0&&(r.e||!n.equals.call(r,e))){var s=Ei.ensure();(n.f&(vt|Zt|ei))===(vt|Zt)&&ml(n),s.capture(n,e,i,!1,t),za()&&St!==null&&St.f&Yn&&!(St.f&(An|qn))&&(Wn===null?zg([n]):Wn.push(n))}else Ki&&wp(n);return e}function pg(n,e=1){var t=g(n),i=e===1?t++:t--;return fg(n,t),i}function qd(n){or(n,n.v+1)}function Nl(n){return(At?.get(n)??n).v}function Yd(n){var e=Ki&&n.wv<=bl?It?.reverted_values.get(n):void 0;return(e??At?.get(n)??n).v}function an(n){if(typeof n!="object"||n===null||hr in n||up in n)return n;const e=Ku(n);if(e!==Mv&&e!==Sv)return n;var t=new Map,i=dl(n),r=st(0),s=qr,a=l=>{if(qr===s)return l();var c=_t,u=qr;Ti(null),Qd(s);var d=l();return Ti(c),Qd(u),d};i&&t.set("length",st(n.length));var o=(l,c)=>a(()=>{var u=c?.writable?c.value:pn,d=st(u);try{d.v=an(u)}catch{}return d});return new Proxy(n,{defineProperty(l,c,u){(!("value"in u)||u.configurable===!1||u.enumerable===!1||u.writable===!1)&&Xv(),ya(r);var d=t.get(c);return d===void 0?a(()=>{var f=st(u.value);return t.set(c,f),f}):or(d,u.value,!0),!0},deleteProperty(l,c){ya(r);var u=t.get(c);return u===void 0&&c in l&&(u=o(c,Ir(l,c)),t.set(c,u)),u!==void 0&&(or(u,pn),qd(r)),!0},get(l,c,u){if(c===hr)return n;var d=t.get(c),f=c in l;if(d===void 0&&(!f||Ir(l,c)?.writable)&&(d=a(()=>{var _=an(f?l[c]:pn),x=st(_);return x}),t.set(c,d)),d!==void 0){var p=g(d);return p===pn?void 0:p}return Reflect.get(l,c,u)},getOwnPropertyDescriptor(l,c){this.has?.(l,c);var u=Reflect.getOwnPropertyDescriptor(l,c),d=t.get(c);if(d!==void 0){var f=g(d);if(f===pn)return;if(u&&"value"in u)u.value=f;else return{enumerable:!0,configurable:!0,value:f,writable:!0}}return u},has(l,c){if(c===hr)return!0;var u=t.get(c),d=u===void 0&&Reflect.has(l,c);if(u!==void 0||(St!==null||_t!==null)&&(!d||Ir(l,c)?.writable)){u===void 0&&(u=a(()=>{var p=d?an(l[c]):pn,_=st(p);return _}),t.set(c,u));var f=g(u);return f!==pn}return d},set(l,c,u,d){ya(r);var f=t.get(c),p=c in l;if(i&&c==="length")for(var _=u;_<Nl(f);_+=1){var x=t.get(_+"");x===void 0&&_ in l&&(x=o(_+"",Ir(l,_)),t.set(_+"",x)),x!==void 0&&or(x,pn)}var v=Ir(l,c);if(f===void 0)(!p||v?.writable)&&(f=o(c,v),or(f,an(u)),t.set(c,f));else{p=Nl(f)!==pn;var m=a(()=>an(u));or(f,m)}if(v?.set&&v.set.call(d,u),!p){if(i&&typeof c=="string"){var E=t.get("length"),w=Number(c);Number.isInteger(w)&&w>=Nl(E)&&or(E,w+1)}qd(r)}return!0},ownKeys(l){g(r);var c=Reflect.ownKeys(l).filter(f=>{var p=t.get(f);return p===void 0||Yd(p)!==pn});for(var[u,d]of t)Yd(d)!==pn&&!(u in l)&&c.push(u);return c},setPrototypeOf(){jv()}})}function Kd(n){try{if(n!==null&&typeof n=="object"&&hr in n)return n[hr]}catch{}return n}function Ep(n,e){return Object.is(Kd(n),Kd(e))}var Jo,Tp=xp,Ap=xp;function mg(){if(Jo===void 0){Jo=window;var n=Element.prototype,e=Node.prototype,t=Text.prototype;Tp=Ir(e,"firstChild").get,Ap=Ir(e,"nextSibling").get,Gd(n)&&(n[Ic]=void 0,n[dp]=null,n[Oc]=void 0,n.__e=void 0),Gd(t)&&(t[Fc]=void 0)}}function vg(n){return document.createTextNode(n)}function Hs(){return document.createTextNode("")}function Vi(n){return Tp.call(n)}function Ba(n){return Ap.call(n)}function J(n,e){return Vi(n)}function xt(n,e=!1){{var t=Vi(n);return xg(t)&&Np(t)===""?Ba(t):t}}function me(n,e=!1){return Vi(n)}function A(n,e=1,t=!1){let i=n;for(;e--;)i=Ba(i);return i}function gg(n){n.textContent=""}function Cp(){if(ur===null)return!1;var n=St.f;return(n&xr)!==0}function Rp(n,e,t){return e==null||e===pp?t?document.createElement(n,{is:t}):document.createElement(n):t?document.createElementNS(e,n,{is:t}):document.createElementNS(e,n)}function Qo(){return document.createDocumentFragment()}function _g(n=""){return document.createComment(n)}function Pp(n,e,t=""){if(e.startsWith("xlink:")){n.setAttributeNS("http://www.w3.org/1999/xlink",e,t);return}return n.setAttribute(e,t)}function xg(n){return n instanceof Comment}function Dp(n){return n.nodeName}function el(n){return n.lastChild}function Lp(n){return n.parentNode}function br(n,e){return n.appendChild(e)}function Vs(n,e){n.before(e)}function kp(n){n.remove()}function bg(n,e){return n.removeChild(e)}function yg(n,e){n.nodeValue=e}function Np(n){return n.nodeValue}function Mg(n,e){n.value=e??""}function Sg(n,e){n.checked=e}function wg(n,e){return n.getAttribute(e)}function vl(n,e){n.removeAttribute(e)}function Eg(n,e){return n.hasAttribute(e)}function Gc(n,e){n.innerHTML=e}function Tg(n,e){return document.importNode(n,e)}function Up(n,e,t,i){n.addEventListener(e,t,i)}function Ag(n,e,t,i){n.removeEventListener(e,t,i)}function Cg(n,e,t,i){n.style.setProperty(e,t,i)}function Rg(n,e){n.style.removeProperty(e)}function Pg(n,e){n.style.cssText=e}function Dg(n,e,t){n.classList.toggle(e,t)}function Lg(n){var e=St;if(e===null)return n;if(!(e.f&xr)&&!(e.f&Zr))throw n;gl(n,e)}function gl(n,e){if(n===fp)throw n;if(!(e!==null&&e.f&Jt)){for(;e!==null;){if(e.f&cp&&!(e.f&(Jt|Aa))){if(!(e.f&xr))throw n;try{e.b.error(n);return}catch(t){n=t}}e=e.parent}throw n}}function Ip(n){St===null&&(_t===null&&Gv(),Vv()),Ki&&Hv()}function kg(n,e){var t=e.last;t===null?e.last=e.first=n:(t.next=n,n.prev=t,e.last=n)}function Yi(n,e){var t=St;t!==null&&t.f&on&&(n|=on);var i={ctx:kt,deps:null,dv:null,edges:null,nodes:null,f:n|Zt|tn,first:null,fn:e,last:null,next:null,parent:t,b:t&&t.b,prev:null,teardown:null,wv:0,ac:null,r:Mp},r=i;if(n&Zr)xa!==null?xa.push(i):Ei.ensure().schedule(i,Zt);else if(e!==null){try{La(i)}catch(a){throw di(i),a}r.edges===null&&r.teardown===null&&r.nodes===null&&r.first===r.last&&!(r.f&Ia)&&(r=r.first,n&ui&&n&zs&&r!==null&&(r.f|=zs))}if(r!==null&&(r.parent=t,t!==null&&kg(r,t),_t!==null&&_t.f&vt&&!(n&qn))){var s=_t;(s.effects??=[]).push(r)}return i}function Ng(){return _t!==null&&!oi}function Op(n){const e=Yi(fl,null);return wn(e,Yn),e.teardown=n,e}function Fn(n){Ip();var e=St.f,t=!_t&&(e&An)!==0&&kt!==null&&!kt.i;if(t){var i=kt;(i.e??=[]).push(n)}else return Fp(n)}function Fp(n){return Yi(Zr,n)}function Ug(n){return Ip(),Yi(fl,n)}function Ig(n){Ei.ensure();const e=Yi(qn|Ia,n);return(t={})=>new Promise(i=>{t.outro?Gs(e,()=>{di(e),i(void 0)}):(di(e),i(void 0))})}function _l(n){return Yi(Zr,n)}function xl(n,e=0){return Yi(fl|e,n)}function xe(n,e=[],t=[],i=[]){Qv(i,e,t,r=>{Yi(fl,()=>{n(...r.map(g))})})}function nd(n,e=0){var t=Yi(ui|e,n);return t}function pr(n){return Yi(An|Ia,n)}function zp(n){var e=n.teardown;if(e!==null){n.teardown=null;const t=Ki,i=bl,r=It,s=_t;Jd(!0),Ti(null);try{e.call(null)}catch(a){gl(a,n.parent)}finally{Jd(t,i),zc(r),Ti(s)}}}function id(n,e=!1){var t=n.first;for(n.first=n.last=null;t!==null;){var i=t.next;t.f&qn?Bp(t):di(t,e),t=i}}function Og(n){for(var e=n.first;e!==null;){var t=e.next;e.f&qn?(rd(e),Bp(e)):e.f&An||di(e),e=t}}function Bp(n){n.parent=n.prev=n.next=null,rg(n)}function di(n,e=!0){var t=!1;try{(e||n.f&Cv)&&n.nodes!==null&&n.nodes.end!==null&&(Hp(n.nodes.start,n.nodes.end),t=!0),n.f|=Aa,id(n,e&&!t),ud(n);var i=n.nodes&&n.nodes.t;if(i!==null)for(const s of i)s.stop();zp(n)}finally{}n.f^=Aa,n.f|=Jt;var r=n.parent;r!==null&&r.first!==null&&rd(n),n.next=n.prev=n.teardown=n.ctx=n.deps=n.dv=n.edges=n.fn=n.nodes=n.ac=n.b=n.r=null}function Hp(n,e){for(;n!==null;){var t=n===e?null:Ba(n);kp(n),n=t}}function rd(n){var e=n.parent,t=n.prev,i=n.next;t!==null&&(t.next=i),i!==null&&(i.prev=t),e!==null&&(e.first===n&&(e.first=i),e.last===n&&(e.last=t))}function Gs(n,e,t=!0){var i=[];n.f|=Zu,Vp(n,i,!0);var r=()=>{t&&di(n),e&&e()},s=i.length;if(s>0){var a=It,o=()=>{if(!--s){var c=It;try{a&&(a.derived_cache.clear(),zc(a)),r()}finally{a&&zc(c)}}};for(var l of i)l.out(o)}else r()}function Vp(n,e,t){if(!(n.f&on)){n.f^=on;var i=n.nodes&&n.nodes.t;if(i!==null)for(const o of i)(o.is_global||t)&&e.push(o);for(var r=n.first;r!==null;){var s=r.next;if(!(r.f&qn)){var a=(r.f&zs)!==0||(r.f&An)!==0&&(n.f&ui)!==0;Vp(r,e,a?t:!1)}r=s}}}function tl(n){n.f&=~Zu,Gp(n,!0)}function Gp(n,e){if(!(n.f&Zu)&&n.f&on){n.f^=on;var t=bp;(!(n.f&Yn)||t)&&Ei.ensure().schedule(n,Xn);for(var i=n.first;i!==null;){var r=i.next,s=(i.f&zs)!==0||(i.f&An)!==0;Gp(i,s?e:!1),i=r}var a=n.nodes&&n.nodes.t;if(a!==null)for(const o of a)(o.is_global||e)&&o.in()}}function Wp(n,e){if(n.nodes)try{for(var t=n.nodes.start,i=n.nodes.end;t!==null;){var r=t===i?null:Ba(t);br(e,t),t=r}}finally{}}let Zd=!1;function Fg(){Zd||(Zd=!0,Up(document,"reset",n=>{Promise.resolve().then(()=>{if(!n.defaultPrevented)for(const e of n.target.elements)e[ko]?.()})},{capture:!0}))}function Xp(n){var e=_t,t=St;Ti(null),yr(null);try{return n()}finally{Ti(e),yr(t)}}function sd(n,e,t,i=t){n.addEventListener(e,()=>Xp(t));const r=n[ko];r?n[ko]=()=>{r(),i(!0)}:n[ko]=()=>i(!0),Fg()}let Ki=!1,bl=0;function Jd(n,e=Pa){Ki=n,bl=e}let jp={v:void 0,wv:0,e:!1,assigned:!1},_t=null,oi=!1;function Ti(n){_t=n}let St=null;function yr(n){St=n}let Mi=null;function $p(n){_t!==null&&(_t.f&Bs||_t.f&vt)&&(Mi??=new Set).add(n)}let Ot=null,In=0,Ds=null,Wn=null;function zg(n){Wn=n}let Pa=1,Vr=0,qr=Vr;function Qd(n){qr=n}let Si=0,Qn=null,Da=0;function ad(){Si!==0&&(Qn?.clear(),Da++)}function Bg(){Si=0,Qn=null}function Hg(n){if(Qn!==null){var e=Qn.get(n);if(e&&e.entry.wv===e.wv)return e.entry}}function Vg(n,e,t){Qn!==null&&t===Da&&Qn.set(n,{entry:e,wv:e.wv})}function od(n=!1){return n||ad(),++Pa}function qp(n){return At===null?(Ca(n),n.wv):n.f&vt?qo(n).wv:(At.get(n)??n).wv}function nl(n,e){if(n!==null){Si!==0&&At!==null&&(Si+=e.length,Si>1e5&&(Qn??=new Map));for(var t=0;t<e.length;t++)if(qp(n[t])!==e[t])return!1}return!0}function ld(n,e,t=null){if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];if(!(r.f&vt)){if(qp(r)>e)return!0;continue}var s=r;if(At===null?Ca(r):s=qo(r),s.wv>e){var a=s===r?(r.f&ei)!==0:!("dv"in s);if(a)return!0;if(t===null)t=new Set;else if(t.has(s))continue;if(ld(s.deps,e,t))return!0;t.add(s)}}return!1}function Yp(n){return(n.f&(ui|cr))!==0&&ln?.get_record(n)||n}function cd(n){var e=n.f;if(!(e&(Zt|Xn)))return!1;if(e&ei){if(ld(n.deps,n.wv))return!0}else{if(e&Zt)return!0;var t=Yp(n),i=t.deps,r=t.dv;if(r===null)return!0;if(At===null){var s=Si!==0,a=Da;if(s&&(Si+=r.length,Si>1e5&&(Qn??=new Map,!(e&tn)&&Qn.get(n)===null)))return!1;for(var o=0,l=r.length;o<l;o++){var c=i[o];if(Ca(c),c.wv!==r[o])return!0}s&&(e&(tn|vt))===vt&&a===Da&&Qn?.set(n,null)}else if(!nl(i,r))return!0}return e&tn&&wn(n,Yn),!1}function Kp(n,e,t){var i=n.reactions;if(i!==null&&!(Mi!==null&&Mi.has(n)))for(var r=t===void 0?Zt:Xn,s=0;s<i.length;s++){var a=i[s];if(a.f&vt){var o=a;if(t??=new Set,t.has(o))continue;t.add(o),Kp(o,e,t)}else e===a&&Ei.ensure().schedule(e,r)}}let Ss=null;function eh({deps:n,dv:e}){return e===null||e.some((t,i)=>n[i].wv!==t)}function Gg(n){return!(n&cr)&&(n&(ui|xr))!==(ui|xr)?!1:ln!==null&&ln===Ct}function Zp(n){var e=Ot,t=In,i=Ds,r=Wn,s=_t,a=Mi,o=kt,l=oi,c=qr,u=n.f;Ot=null,In=0,Ds=null,Wn=null,_t=u&(An|qn)?null:n,Mi=null,$o(n.ctx),oi=!1,qr=++Vr;var d=Ss;Ss=null;try{n.f|=Bs;var f=n.fn,p=f();if(n.f|=xr,th(n,u,p,!1),za()&&Wn!==null&&!oi&&(Ot!==null||In>0)&&!(n.f&(vt|Xn|Zt)))for(var _=0;_<Wn.length;_++)Kp(Wn[_],n);if(s!==null&&s!==n){if(Vr++,s.deps!==null)for(let v=0;v<t;v+=1)s.deps[v].rv=Vr;if(e!==null)for(const v of e)v.rv=Vr;Wn!==null&&(r===null?r=Wn:r.push(...Wn))}return p}catch(v){var x=v;try{x=Lg(v)}finally{th(n,u,x,x===v)}return x}finally{Ss?.signal,n.f^=Bs,Ot=e,In=t,Ds=i,Wn=r,_t=s,Mi=a,$o(o),oi=l,qr=c,Ss=d}}function th(n,e,t,i){var r=n.deps,s=In+(Ot===null?0:Ot.length),a=n.dv;if(!(n.f&Jt)){if(e&vt&&Ki){for(var o=0,l=0;l<s;l++){var c=l<In?r[l]:Ot[l-In];o=Math.max(o,sm(c))}jp={v:t,wv:o,e:i,assigned:(e&ei)!==0};return}if(e&vt&&At===null&&fr!==null&&fr.next!==null&&Qp(n,e),Ot===null&&At===null&&a!==null&&s===r?.length&&n.edges===r&&!(e&(ui|cr))){for(var u=0;u<s;u++)a[u]=r[u].wv;a.length!==s&&(a.length=s),e&vt&&Jp(n,t,i);return}Wg(n,e,s,t,i)}}function Jp(n,e,t){var i=n.f&~ei;(t||i&On||!n.equals(e))&&(n.v=e,n.wv=od(!0),i=t?i|On:i&~On),n.f=i,Fa(n)}function Wg(n,e,t,i,r){var s=Gg(e);if(At!==null&&e&vt){var a=At.get(n);a!==void 0&&a.wv!==n.wv&&(s=!0)}var o=n.deps,l=o;(Ot!==null||In!==o?.length)&&(l=In===0?Ot:o.slice(0,In).concat(Ot??[]));for(var c=!s&&At===null&&n.dv!==null?n.dv:[],u=0;u<t;u++){var d=l[u];c[u]=Xg(d),At!==null&&e&vt&&(c[u]!==d.wv||(d.f&(vt|Yn))===vt)&&(s=!0)}c.length!==t&&(c.length=t),!s&&At!==null&&e&vt&&Qp(n,e);var f=s||tm(n),p=Ng()&&(n.f&tn)!==0,_=n.edges;if(s&&_!==null){if(Ot!==null){n.edges=_=_.slice();for(d of Ot)Js.call(_,d)||(_.push(d),p&&(d.reactions??=[]).push(n))}}else if(!f&&_===o){if(_!==null)for(u=In;u<_.length;u++)il(n,_[u]);if(p&&Ot!==null)for(d of Ot)(d.reactions??=[]).push(n);n.edges=l}else{var x=new Set(l);if(f)for(var v=fr;v!==null;v=v.next)for(d of v.records?.get(n)?.deps??[])x.add(d);var m=f?Array.from(x):l;for(d of _??[])x.delete(d)||il(n,d);if(p)for(d of x)(d.reactions??=[]).push(n);n.edges=m}if(s){var E=ln;(E.records??=new Map).set(n,e&vt?{deps:l,dv:c,v:i,e:r,wv:jg(n,E,i,r),ac:Ss}:{deps:l,dv:c,ac:Ss})}else n.deps=l,n.dv=c,e&vt&&(Jp(n,i,r),ln?.records?.delete(n))}function Qp(n,e){var t=n.dv;if(!(t===null||t.length===0||e&ei))for(var i,r=fr;r!==null;r=r.next)r!==ln&&!r.records?.has(n)&&(i??={deps:n.deps,dv:t.slice(),v:n.v,wv:n.wv,e:(e&On)!==0},(r.records??=new Map).set(n,i))}function Xg(n){if(At===null)return n.wv;if(n.f&vt){var e=Hr,t=e.get(n);return t!==void 0?t.wv:Ds?.get(n)??-1}return(At.get(n)??n).wv}function jg(n,e,t,i){if(!i){var r=e.get_record(n);if(r!==void 0&&!r.e&&n.equals.call(r,t))return r.wv;if(!(n.f&On)&&n.equals(t))return n.wv}return od(!0)}function em(n,e){if(n.deps=e.deps,n.dv=n.f&vt?e.dv.slice():e.dv,n.f&vt){var t=n;t.v=e.v,t.wv=e.wv,t.f=(e.e?t.f|On:t.f&~On)&~ei,Fa(t)}n.ac=e.ac??null,e.ac=null}function tm(n){for(var e=fr;e!==null;e=e.next)if(e.records?.has(n))return!0;return!1}function $g(n){var e=n.edges,t=n.deps;if(!(e===t||tm(n))){for(var i of e)(t===null||!Js.call(t,i))&&il(n,i);n.edges=t}}function nm(n,e){var t=n.reactions??=[];Js.call(t,e)||t.push(e)}function il(n,e){let t=e.reactions;if(t!==null){var i=yv.call(t,n);if(i!==-1){var r=t.length-1;r===0?t=e.reactions=null:(t[i]=t[r],t.pop())}}if(t===null&&e.f&vt&&(Ot===null||!Js.call(Ot,e))){var s=e;s.f&tn&&(s.f^=tn,Hr?.delete(s)),s.v!==pn&&Fa(s),ng(s),ud(s)}}function ud(n){var e=n.edges;if(e!==null)for(var t=0;t<e.length;t++)il(n,e[t])}function La(n){var e=n.f;if(!(e&Jt)){wn(n,Yn);var t=St;St=n;try{if(e&(ui|Av)?Og(n):id(n),zp(n),n.f&Jt)return;var i=Zp(n);n.teardown=typeof i=="function"?i:null,e&(An|qn)||(n.wv=Pa);var r;ap&&Yv&&n.f&Zt&&n.edges}finally{St=t}}}async function Wc(){await Promise.resolve(),ag()}function g(n){var e=n.f,t=(e&vt)!==0,i=!1,r=null;if(_t!==null&&!oi){var s=St!==null&&(St.f&Jt)!==0;if(!s&&(Mi===null||!Mi.has(n))){i=t&&(n.f&tn)===0&&(_t.f&tn)!==0;var a=_t.deps;if(_t.f&Bs)n.rv<Vr&&(n.rv=Vr,Ot===null&&a!==null&&a[In]===n?In++:Ot===null?Ot=[n]:Ot.push(n));else{r=_t;var o=_t.edges;(o===null||!Js.call(o,n))&&(_t.edges=o===null?[n]:[...o,n]),nm(n,_t)}}}if(Ki){var l=rm(n);if(l!==void 0){if(l.e)throw l.v;return l.v}}var c;if(t){var u=n,d=(u.f&xr)===0;if(i&&(u.f|=tn),!(e&tn)&&!d&&Si===0){Si=1;try{At===null?Ca(u):c=qo(u)}finally{Bg()}}else At===null?Ca(u):c=qo(u);if(c!==void 0&&!(u.f&tn)&&_t!==null&&!oi&&_t.f&Bs){var f=(Ds??=new Map).get(u);Ds.set(u,f===void 0||f===c.wv?c.wv:-1)}i&&!d&&(Sp(u),im(u))}else At!==null&&(c=At.get(n));if(r!==null&&qg(r,n,c===void 0?n.wv:c.wv),c!==void 0&&c!==n){if(c.e)throw c.v;return c.v}if(n.f&On)throw n.v;return n.v}function qg(n,e,t){var i=Yp(n),r=i.deps;i.dv!==null&&(r===null||!Js.call(r,e))&&(i.deps=r===null?[e]:[...r,e],i.dv.push(t))}function im(n){if(n.f|=tn,n.edges!==null)for(const e of n.edges)nm(e,n),e.f&vt&&!(e.f&tn)&&(Sp(e),im(e))}function rm(n){var e=n.wv>bl?void 0:It?.reverted_values.get(n);if(!(n.f&vt))return e;var t=n,i=(It??Yo()).derived_cache,r=i.get(t);if(r!==void 0)return r;var s=e??At?.get(t),a=s===void 0?(t.f&ei)!==0:s.assigned,o=s===void 0&&!a?t.dv:null,l=t.deps??[],c=a||o!==null,u=o?.length??l.length;s??={v:t.v,wv:t.wv,e:(t.f&On)!==0,assigned:(t.f&ei)!==0};for(var d=0;c&&d<u;d++){var f=sm(l[d]);c=o===null?f<=s.wv:f===o[d]}return c?r=s:(ml(t),r=jp,s.wv<r.wv&&!s.e&&!r.e&&t.equals.call(s,r.v)&&(r.wv=s.wv)),i.set(t,r),r}function sm(n){return(rm(n)??At?.get(n)??n).wv}function Zi(n){var e=oi;try{return oi=!0,n()}finally{oi=e}}function am(n){if(!(typeof n!="object"||!n||n instanceof EventTarget)){if(hr in n)Xc(n);else if(!Array.isArray(n))for(let e in n){const t=n[e];typeof t=="object"&&t&&hr in t&&Xc(t)}}}function Xc(n,e=new Set){if(typeof n=="object"&&n!==null&&!(n instanceof EventTarget)&&!e.has(n)){e.add(n),n instanceof Date&&n.getTime();for(let i in n)try{Xc(n[i],e)}catch{}const t=Ku(n);if(t!==Object.prototype&&t!==Array.prototype&&t!==Map.prototype&&t!==Set.prototype&&t!==Date.prototype){const i=lp(t);for(let r in i){const s=i[r].get;if(s)try{s.call(n)}catch{}}}}}const Yg=["touchstart","touchmove"];function Kg(n){return Yg.includes(n)}const pa=Symbol("events"),No=Symbol("propagation stopped at"),om=new Set,jc=new Set;function Zg(n,e,t,i={}){function r(...s){var a=s[0];if(i.capture||$c.call(e,a),i.capture||a[No]!==e)return Xp(()=>t?.call(this,a))}return Up(e,n,r,i),r}function mr(n,e,t,i,r){var s={capture:i,passive:r},a=Zg(n,e,t,s);(e===document.body||e===window||e===document||e instanceof HTMLMediaElement)&&Op(()=>{Ag(e,n,a,s)})}function Z(n,e,t){(e[pa]??={})[n]=t}function en(n){for(var e=0;e<n.length;e++)om.add(n[e]);for(var t of jc)t(n)}const Za=new Map;function Jg(n){var e=new Set,t=i=>{for(var r=0;r<i.length;r++){var s=i[r];if(!e.has(s)){e.add(s);var a=Kg(s);for(const c of[n,document]){var o=Za.get(c);o===void 0&&(o=new Map,Za.set(c,o));var l=o.get(s);l===void 0?(c.addEventListener(s,$c,{passive:a}),o.set(s,1)):o.set(s,l+1)}}}};return t(hl(om)),jc.add(t),()=>{for(var i of e)for(const a of[n,document]){var r=Za.get(a),s=r.get(i);--s==0?(a.removeEventListener(i,$c),r.delete(i),r.size===0&&Za.delete(a)):r.set(i,s)}jc.delete(t)}}let Ul=null,Il=!1;function $c(n){var e=this,t=n.cancelBubble;if(!(t&&n[No]===e)){t||delete n[No];var i=e.ownerDocument,r=n.type,s=n.composedPath?.()||[],a=s[0]||n.target;Ul=n,Il||(Il=!0,setTimeout(()=>{Il=!1,Ul=null}));var o=0,l=Ul===n&&n[pa];if(l){var c=s.indexOf(l);if(c!==-1&&(e===document||e===window)){n[pa]=e;return}var u=s.indexOf(e);if(u===-1)return;c<=u&&(o=c)}if(a=s[o]||n.target,a!==e){op(n,"currentTarget",{configurable:!0,get(){return a||i}});var d=_t,f=St;Ti(null),yr(null);try{for(var p,_=[];a!==null&&a!==e;){try{var x=a[pa]?.[r];x!=null&&(!a.disabled||n.target===a)&&x.call(a,n)}catch(v){p?_.push(v):p=v}if(n.cancelBubble){t||(n[No]=e);break}o++,a=o<s.length?s[o]:null}if(p){for(let v of _)queueMicrotask(()=>{throw v});throw p}}finally{a=null,n[pa]=e,delete n.currentTarget,Ti(d),yr(f)}}}}const Qg=globalThis?.window?.trustedTypes&&globalThis.window.trustedTypes.createPolicy("svelte-trusted-html",{createHTML:n=>n});function e_(n){return Qg?.createHTML(n)??n}function t_(n){var e=Rp("template");return Gc(e,e_(n.replaceAll("<!>","<!---->"))),e.content}function Ws(n,e){var t=St;t.nodes===null&&(t.nodes={start:n,end:e,a:null,t:null})}function ae(n,e){var t=(e&Nv)!==0,i,r=!n.startsWith("<!>");return()=>{i===void 0&&(i=t_(r?n:"<!>"+n),t||(i=Vi(i)));var s=Tg(i,!0);if(t){var a=Vi(s),o=el(s);Ws(a,o)}else Ws(s,s);return s}}function n_(n=""){{var e=vg(n+"");return Ws(e,e),e}}function lm(){var n=Qo(),e=_g(""),t=Hs();return br(n,e),br(n,t),Ws(e,t),n}function ne(n,e){n!==null&&Vs(n,e)}var i_=zs|Ia;class r_{parent;is_pending=!1;transform_error;#t;#r=null;#e;#n;#s;#a=null;#i=null;#o=null;#c=null;local_pending_count=0;#E=!1;#u=[];effect_pending=null;effect_pending_subscriber=null;constructor(e,t,i,r){this.#t=e,this.#e=t,this.#n=s=>{var a=St;a.b=this,a.f|=cp,i(s)},this.parent=St.b,this.transform_error=r??this.parent?.transform_error??(s=>s),this.#s=nd(()=>{this.#v()},i_)}#p(){try{this.#a=pr(()=>this.#n(this.#t))}catch(e){this.error(e)}}#h(e){const t=this.#e.failed,{reset:i,invoke_onerror:r}=this.#m(e);Qu(r),t&&(this.#o=pr(()=>{t(this.#t,()=>e,()=>i)}))}#m(e){var t=!1,i=!1;const r=()=>{if(!this.#d()){if(t){zv();return}t=!0,i&&qv(),this.#o!==null&&Gs(this.#o,()=>{this.#o=null}),this.#g(()=>{this.#v()})}};return{reset:r,invoke_onerror:()=>{if(!this.#d())try{i=!0,this.#e.onerror?.(e,r),i=!1}catch(a){gl(a,this.#s&&this.#s.parent)}}}}#d(){return(this.#s.f&(Jt|Aa))!==0}#b(){this.#e.pending}#v(){try{this.local_pending_count=0,this.#a=pr(()=>{this.#n(this.#t)});const i=bp?this.#e.pending:void 0;var e=Ei.ensure(),t;i&&this.is_ready(e)}catch(i){this.error(i)}}defer_effect(e){this.#u.push(e)}#g(e){var t=St,i=_t,r=kt;yr(this.#s),Ti(this.#s),$o(this.#s.ctx);try{return Ei.ensure(),e()}finally{yr(t),Ti(i),$o(r)}}is_ready(e){return e.is_boundary_ready(this.#a)}reveal(){if(this.is_pending=!1,this.#i&&Gs(this.#i,()=>{this.#i=null}),this.#c)try{Vs(this.#t,this.#c),this.#c=null}finally{}}queue_effects(e){for(const t of this.#u)wn(t,Zt),e.push(t);this.#u.length=0}update_effect_pending(e){}error(e){throw e}#y(e){}}function fe(n,e){var t=e==null?"":typeof e=="object"?`${e}`:e;t!==(n[Fc]??=Np(n))&&(n[Fc]=t,yg(n,`${t}`))}function s_(n,e){return a_(n,e)}function a_(n,e){return o_(n,e)}function o_(n,{target:e,anchor:t,props:i={},events:r,context:s,intro:a=!0,transformError:o,renderer:l}){var c=void 0,u=Ig(()=>{var d=t??br(e,Hs());new r_(d,{pending:()=>{}},p=>{Vt({});var _=kt;s&&(_.c=s),r&&(i.$$events=r),c=n(p,i)||ed(),Gt()},o);var f=l?null:Jg(e);return()=>{if(f?.(),d!==t){var p=Lp(d);p&&bg(p,d)}}});return l_.set(c,u),c}let l_=new WeakMap;class c_{anchor;#t=new Map;#r=new Map;#e=new Map;#n=new Set;#s=!0;#a=null;constructor(e,t=!0){this.anchor=e,this.#s=t,this.#a=Mp}#i=e=>{if(this.#t.has(e))try{var t=this.#t.get(e),i=this.#r.get(t);if(i)tl(i),this.#n.delete(t);else{var r=this.#e.get(t);r&&(tl(r.effect),this.#r.set(t,r.effect),this.#e.delete(t),kp(el(r.fragment)),Vs(this.anchor,r.fragment),i=r.effect,i.f&=~vn)}this.#o(e);for(const[s,a]of this.#r){if(s===t||this.#n.has(s))continue;const o=()=>{if(Array.from(this.#t.values()).includes(s)){var c=Qo();Wp(a,c),br(c,Hs()),this.#e.set(s,{effect:a,fragment:c})}else di(a);this.#n.delete(s),this.#r.delete(s)};this.#s||!i?(this.#n.add(s),Gs(a,o,!1)):o()}}finally{}};#o=e=>{for(const i of this.#t.keys())(i===e||!i.linked)&&this.#t.delete(i);const t=Array.from(this.#t.values());for(const[i,r]of this.#e)t.includes(i)||(di(r.effect),this.#e.delete(i))};ensure(e,t){var i=Ct,r=Cp();if(t&&!this.#r.has(e)&&!this.#e.has(e))if(r){var s=Qo(),a=Hs();br(s,a);var o=pr(()=>t(a));o.f|=vn,i.unskip_new_effect(o),this.#e.set(e,{effect:o,fragment:s})}else this.#r.set(e,pr(()=>t(this.anchor)));if(this.#t.set(i,e),r){for(const[c,u]of this.#r)c===e?i.unskip_effect(u):i.skip_effect(u);for(const[c,u]of this.#e)c===e?i.unskip_effect(u.effect):i.skip_effect(u.effect);i.oncommit(this.#i),i.ondiscard(this.#o)}else if(this.#i(i),i!==null&&i.has_skipped_branches){var l=this.#r.get(e);l!==void 0&&i.unskip_effect(l)}}}function Te(n,e,t=!1){var i=new c_(n),r=t?zs:0;function s(a,o){i.ensure(a,o)}nd(()=>{var a=!1;e((o,l=0)=>{a=!0,s(l,o)}),a||s(-1,null)},r)}function cm(n){var e,t,i="";if(typeof n=="string"||typeof n=="number")i+=n;else if(typeof n=="object")if(Array.isArray(n)){var r=n.length;for(e=0;e<r;e++)n[e]&&(t=cm(n[e]))&&(i&&(i+=" "),i+=t)}else for(t in n)n[t]&&(i&&(i+=" "),i+=t);return i}function u_(){for(var n,e,t=0,i="",r=arguments.length;t<r;t++)(n=arguments[t])&&(e=cm(n))&&(i&&(i+=" "),i+=e);return i}function d_(n){return typeof n=="object"?u_(n):n??""}const nh=[...` 	
\r\f \v\uFEFF`];function h_(n,e,t){var i=n==null?"":""+n;if(e&&(i=i?i+" "+e:e),t){for(var r of Object.keys(t))if(t[r])i=i?i+" "+r:r;else if(i.length)for(var s=r.length,a=0;(a=i.indexOf(r,a))>=0;){var o=a+s;(a===0||nh.includes(i[a-1]))&&(o===i.length||nh.includes(i[o]))?i=(a===0?"":i.substring(0,a))+i.substring(o+1):a=o}}return i===""?null:i}function ih(n,e=!1){var t=e?" !important;":";",i="";for(var r of Object.keys(n)){var s=n[r];s!=null&&s!==""&&(i+=" "+r+": "+s+t)}return i}function f_(n,e){if(e){var t="",i,r;return Array.isArray(e)?(i=e[0],r=e[1]):i=e,i&&(t+=ih(i)),r&&(t+=ih(r,!0)),t=t.trim(),t===""?null:t}return String(n)}function Gr(n,e){return e}function p_(n,e,t){for(var i=[],r=e.length,s,a=0;a<r;a++){let u=e[a];Gs(u,()=>{if(s){if(s.pending.delete(u),s.done.add(u),s.pending.size===0){var d=n.outrogroups;qc(n,hl(s.done)),d.delete(s),d.size===0&&(n.outrogroups=null)}}else i.push(u)},!1)}if(i.length===r){var o=t!==null&&n.pending.size===0;if(o){var l=t,c=Lp(l);gg(c),br(c,l),n.items.clear()}qc(n,e,!o)}else{s={pending:new Set(e),done:new Set(i)};for(const u of i)s.pending.delete(u);(n.outrogroups??=new Set).add(s)}}function um(n){var e=new Set;for(const t of n.pending.values())for(const i of t)e.add(n.items.get(i).e);return e}function qc(n,e,t=!0){for(var i=n.pending.size>0?um(n):void 0,r=0;r<e.length;r++){var s=e[r];if(i?.has(s)){s.f|=vn;const a=Qo();Wp(s,a),s!==n.effect.last&&(si(n,s.prev,s.next),si(n,n.effect.last,s),si(n,s,null))}else di(e[r],t)}}function m_(n,e){if(n.outrogroups!==null){for(const t of n.outrogroups)if(t.pending.has(e)||t.done.has(e))return!0}return!1}var rh=new WeakMap,sh={};function ah(){var n=rh.get(sh);if(n)return n;var e=Hs();return rh.set(sh,e),e}function ht(n,e,t,i,r,s=null){var a=n,o=new Map,l=(e&hp)!==0;if(l){var c=n;a=br(c,Hs())}var u=null,d=td(()=>{var w=t();return dl(w)?w:w==null?[]:hl(w)}),f=new Map,p=!0;function _(w){if(!(E.effect.f&Jt)){try{E.pending.delete(w);var S=g(d);E.fallback=u,v_(E,S,a,e,i),u!==null&&(S.length===0?u.f&vn?(u.f^=vn,ma(u,null,a)):tl(u):Gs(u,()=>{u=null}))}finally{}v()}}function x(w){E.pending.delete(w),E.effect.f&Jt||v()}function v(){for(var w,S=E.effect.last;S!==null;){var U=S.prev;if(S.f&An&&S!==u){if(!(S.f&vn))break;w??=um(E),!w.has(S)&&!m_(E,S)&&di(S)}S=U}}var m=nd(()=>{for(var w=g(d),S=w.length,U=new Set,L=Ct,D=Cp(),I=0;I<S;I+=1){var b=w[I],M=i(b,I),C=p?null:o.get(M);C?(C.v&&Zo(C.v,b),C.i&&Zo(C.i,I),D&&L.unskip_effect(C.e)):(C=g_(o,p?a:ah(),b,M,I,r,e,t),p||(C.e.f|=vn,D&&L.unskip_new_effect(C.e)),o.set(M,C)),U.add(M)}if(S===0&&s&&!u&&(p?u=pr(()=>s(a)):(u=pr(()=>s(ah())),u.f|=vn,D&&L.unskip_new_effect(u))),D&&u!==null&&(S===0?L.unskip_effect(u):L.skip_effect(u)),S>U.size&&Bv(),!p){if(f.set(L,U),D){for(const[V,k]of o)U.has(V)||L.skip_effect(k.e);L.oncommit(_),L.ondiscard(x)}else if(_(L),L!==null&&L.has_skipped_branches){for(const V of U){var H=o.get(V);H!==void 0&&L.unskip_effect(H.e)}S===0&&u!==null&&L.unskip_effect(u)}}g(d)}),E={effect:m,flags:e,items:o,pending:f,outrogroups:null,fallback:u};p=!1}function aa(n){for(;n!==null&&!(n.f&An);)n=n.next;return n}function v_(n,e,t,i,r){var s=(i&Lv)!==0,a=e.length,o=n.items,l=aa(n.effect.first),c,u=null,d,f=[],p=[],_,x,v,m;if(s)for(m=0;m<a;m+=1)_=e[m],x=r(_,m),v=o.get(x).e,v.f&vn||(v.nodes?.a?.measure(),(d??=new Set).add(v));for(m=0;m<a;m+=1){if(_=e[m],x=r(_,m),v=o.get(x).e,n.outrogroups!==null)for(const C of n.outrogroups)C.pending.delete(v),C.done.delete(v);if(v.f&on&&(tl(v),s&&(v.nodes?.a?.unfix(),(d??=new Set).delete(v))),v.f&vn)if(v.f^=vn,v===l)ma(v,null,t);else{var E=u?u.next:l;v===n.effect.last&&(n.effect.last=v.prev),v.prev&&(v.prev.next=v.next),v.next&&(v.next.prev=v.prev),si(n,u,v),si(n,v,E),ma(v,E,t),u=v,f=[],p=[],l=aa(u.next);continue}if(v!==l){if(c!==void 0&&c.has(v)){if(f.length<p.length){var w=p[0],S;u=w.prev;var U=f[0],L=f[f.length-1];for(S=0;S<f.length;S+=1)ma(f[S],w,t);for(S=0;S<p.length;S+=1)c.delete(p[S]);si(n,U.prev,L.next),si(n,u,U),si(n,L,w),l=w,u=L,m-=1,f=[],p=[]}else c.delete(v),ma(v,l,t),si(n,v.prev,v.next),si(n,v,u===null?n.effect.first:u.next),si(n,u,v),u=v;continue}for(f=[],p=[];l!==null&&l!==v;)(c??=new Set).add(l),p.push(l),l=aa(l.next);if(l===null)continue}v.f&vn||f.push(v),u=v,l=aa(v.next)}if(n.outrogroups!==null){for(const C of n.outrogroups)C.pending.size===0&&(qc(n,hl(C.done)),n.outrogroups?.delete(C));n.outrogroups.size===0&&(n.outrogroups=null)}if(l!==null||c!==void 0){var D=[];if(c!==void 0)for(v of c)v.f&on||D.push(v);for(;l!==null;)!(l.f&on)&&l!==n.fallback&&D.push(l),l=aa(l.next);var I=D.length;if(I>0){var b=i&hp&&a===0?t:null;if(s){for(m=0;m<I;m+=1){var M=D[m].nodes?.a;M?.measure(),M?.capture_size()}for(m=0;m<I;m+=1)D[m].nodes?.a?.set_position();for(m=0;m<I;m+=1)D[m].nodes?.a?.set_transform()}p_(n,D,b)}}s&&Qu(()=>{if(d!==void 0)for(v of d)v.nodes?.a?.apply()})}function g_(n,e,t,i,r,s,a,o){var l=a&Pv?a&kv?Ra(t):hg(t,!1,!1):null,c=a&Dv?Ra(r):null;return{v:l,i:c,e:pr(()=>(s(e,l??t,c??r,o),()=>{n.delete(i)}))}}function ma(n,e,t){if(n.nodes)for(var i=n.nodes.start,r=n.nodes.end,s=e&&!(e.f&vn)?e.nodes.start:t;i!==null;){var a=Ba(i);if(Vs(s,i),i===r)return;i=a}}function si(n,e,t){e===null?n.effect.first=t:e.next=t,t===null?n.effect.last=e:t.prev=e}function __(n,e,t=!1,i=!1,r=!1,s=!1,a){var o=n,l="";if(t)var c=n;xe(()=>{var u=St;if(l!==(l=e()??"")){if(t){u.nodes=null,Gc(c,l),l!==""&&Ws(Vi(c),el(c));return}if(u.nodes!==null&&(Hp(u.nodes.start,u.nodes.end),u.nodes=null),l!==""){var d=i?Uv:r?Iv:void 0,f=Rp(i?"svg":r?"math":"template",d);Gc(f,l);var p=i||r?f:f.content;if(Ws(Vi(p),el(p)),i||r)for(;Vi(p);)Vs(o,Vi(p));else Vs(o,p)}}})}function Er(n,e,t){_l(()=>{var i=Zi(()=>e(n,t?.())||{});if(t&&i?.update){var r=!1,s={};xl(()=>{var a=t();am(a),r&&vp(s,a)&&(s=a,i.update(a))}),r=!0}if(i?.destroy)return()=>i.destroy()})}function $t(n,e,t,i,r,s){var a=n[Ic];if(a!==t||a===void 0||Ju){var o=h_(t,i,s);o==null?vl(n,"class"):n.className=o,n[Ic]=t}else if(s&&r!==s)for(var l in s){var c=!!s[l];(r==null||c!==!!r[l])&&Dg(n,l,c)}return s}function Ol(n,e={},t,i){for(var r in t){var s=t[r];e[r]!==s&&(t[r]==null?Rg(n,r):Cg(n,r,s,i))}}function Gn(n,e,t,i){var r=n[Oc];if(r!==e||Ju){var s=f_(e,i);s==null?vl(n,"style"):Pg(n,s),n[Oc]=e}else i&&(Array.isArray(i)?(Ol(n,t?.[0],i[0]),Ol(n,t?.[1],i[1],"important")):Ol(n,t,i));return i}function x_(n,e){e?Eg(n,"selected")||Pp(n,"selected",""):vl(n,"selected")}function b_(n,e){var t=n.__defaultValue,i=n.multiple,r=i?t??[]:null;if(!(i&&!dl(r))){n.selectedIndex;for(var s of n.options){var a=Ls(s);x_(s,i?r.includes(a):Ep(a,t))}}}function xi(n,e,t=!1){if(n.multiple){if(e==null)return;if(!dl(e))return Fv();for(var i of n.options)i.selected=e.includes(Ls(i));return}for(i of n.options){var r=Ls(i);if(Ep(r,e)){i.selected=!0;return}}(!t||e!==void 0)&&(n.selectedIndex=-1)}function sn(n){var e=new MutationObserver(t=>{t.every(y_)||("__defaultValue"in n&&b_(n),"__value"in n&&xi(n,n.__value))});e.observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["value"]}),Op(()=>{e.disconnect()})}function vr(n,e,t=e){var i=new WeakSet,r=!0;sd(n,"change",s=>{var a=s?"[selected]":":checked",o;if(n.multiple)o=[].map.call(n.querySelectorAll(a),Ls);else{var l=n.querySelector(a)??n.querySelector("option:not([disabled])");o=l&&Ls(l)}t(o),n.__value=o,Ct!==null&&i.add(Ct)}),_l(()=>{var s=e();if(!(n===document.activeElement&&i.has(ln))){if(xi(n,s,r),r&&s===void 0){var a=n.querySelector(":checked");a!==null&&(s=Ls(a),t(s))}n.__value=s,r=!1}})}function Ls(n){return"__value"in n?n.__value:n.value}function y_(n){if(n.target.closest("selectedcontent")!==null)return!0;if(n.type==="childList"){var e=[...n.addedNodes,...n.removedNodes];return e.length>0&&e.every(t=>t.nodeName==="SELECTEDCONTENT")}return!1}const M_=Symbol("is custom element"),S_=Symbol("is html");function pt(n,e){var t=dd(n);t.value===(t.value=e??void 0)||typeof e=="string"&&n.value===e||Mg(n,e)}function Wr(n,e){var t=dd(n);t.checked!==(t.checked=e??void 0)&&Sg(n,e)}function We(n,e,t,i){var r=dd(n),s=r[e];s!==(r[e]=t)&&(t==null?vl(n,e):typeof t!="string"&&w_(n).has(e)?n[e]=t:Pp(n,e,t))}function dd(n){return n[dp]??={[M_]:Dp(n).includes("-"),[S_]:n.namespaceURI===pp}}var oh=new Map;function w_(n){var e=wg(n,"is"),t=e||Dp(n),i=oh.get(t);if(i)return i;i=new Set,(!customElements||!(e||t.includes("-"))||customElements.get(e||t.toLowerCase()))&&oh.set(t,i);for(var r,s=n,a=Element.prototype;a!==s;){r=lp(s);for(var o in r)r[o].set&&o!=="innerHTML"&&o!=="textContent"&&o!=="innerText"&&i.add(o);s=Ku(s)}return i}function Mr(n,e,t=e){var i=new WeakSet;sd(n,"input",async r=>{var s=r?n.defaultValue:n.value;if(s=Fl(n)?zl(s):s,t(s),Ct!==null&&i.add(Ct),await Wc(),s!==(s=e())){var a=n.selectionStart,o=n.selectionEnd,l=n.value.length;if(n.value=s??"",o!==null){var c=n.value.length;a===o&&o===l&&c>l?(n.selectionStart=c,n.selectionEnd=c):(n.selectionStart=a,n.selectionEnd=Math.min(o,c))}}}),Zi(e)==null&&n.value&&(t(Fl(n)?zl(n.value):n.value),Ct!==null&&i.add(Ct)),xl(()=>{var r=e();n===document.activeElement&&i.has(ln)||Fl(n)&&r===zl(n.value)||n.type==="date"&&!r&&!n.value||r!==n.value&&(n.value=r??"")})}function E_(n,e,t=e){sd(n,"change",i=>{var r=i?n.defaultChecked:n.checked;t(r)}),Zi(e)==null&&t(n.checked),xl(()=>{var i=e();n.checked=!!i})}function Fl(n){var e=n.type;return e==="number"||e==="range"}function zl(n){return n===""?null:+n}class hd{#t=new WeakMap;#r;#e;static entries=new WeakMap;constructor(e){this.#e=e}observe(e,t){var i=this.#t.get(e)||new Set;return i.add(t),this.#t.set(e,i),this.#n().observe(e,this.#e),()=>{var r=this.#t.get(e);r.delete(t),r.size===0&&(this.#t.delete(e),this.#r.unobserve(e))}}#n(){return this.#r??(this.#r=new ResizeObserver(e=>{for(var t of e){hd.entries.set(t.target,t);for(var i of this.#t.get(t.target)||[])i(t)}}))}}var T_=new hd({box:"border-box"});function lh(n,e,t){var i=T_.observe(n,()=>t(n[e]));_l(()=>(Zi(()=>t(n[e])),i))}function Bl(n,e){return n===e||n?.[hr]===e}function Jr(n=ed(),e,t,i){var r=kt.r,s=St;return _l(()=>{var a,o;return xl(()=>{a=o,o=[],Zi(()=>{Bl(t(...o),n)||(e(n,...o),a&&Bl(t(...a),n)&&e(null,...a))})}),()=>{let l=s;for(;l!==r&&l.parent!==null&&l.parent.f&Aa;)l=l.parent;const c=()=>{o&&Bl(t(...o),n)&&e(null,...o)},u=l.teardown;l.teardown=()=>{c(),u?.()}}}),n}function Ha(n=!1){const e=kt,t=e.l.u;if(!t)return;let i=()=>am(e.s);if(n){let r=0,s={};const a=pl(()=>{let o=!1;const l=e.s;for(const c in l)l[c]!==s[c]&&(s[c]=l[c],o=!0);return o&&r++,r});i=()=>g(a)}t.b.length&&Ug(()=>{ch(e,i),Uc(t.b)}),Fn(()=>{const r=Zi(()=>t.m.map(wv));return()=>{for(const s of r)typeof s=="function"&&s()}}),t.a.length&&Fn(()=>{ch(e,i),Uc(t.a)})}function ch(n,e){if(n.l.s)for(const t of n.l.s)g(t);e()}function Va(n){var e=Ra(0);return function(){return arguments.length===1?(Ye(e,g(e)+1),arguments[0]):(g(e),n())}}function A_(n,e,t,i){var r=i,s=!0,a=()=>(s&&(s=!1,r=i),r),o;o=n[e],o===void 0&&i!==void 0&&(o=a());var l;return l=()=>{var c=n[e];return c===void 0?a():(s=!0,c)},l}function yl(n){kt===null&&_p(),Oa&&kt.l!==null?R_(kt).m.push(n):Fn(()=>{const e=Zi(n);if(typeof e=="function")return e})}function C_(n){kt===null&&_p(),yl(()=>()=>Zi(n))}function R_(n){var e=n.l;return e.u??={a:[],b:[],m:[]}}mg();const P_="5";typeof window<"u"&&((globalThis.__svelte??={}).v??=new Set).add(P_);var uh={br:2249776,gz:2716240,raw:6844653};const Yc={br:"brotli",gz:"gzip"};function dh(n){if(typeof DecompressionStream>"u")return!1;try{return new DecompressionStream(n),!0}catch{return!1}}function D_(){const n=new URLSearchParams(location.search).get("dotnet");return n==="raw"||n==="gz"||n==="br"?n:dh(Yc.br)?"br":dh(Yc.gz)?"gz":"raw"}async function hh(n,e,t){const i=n.headers.get("content-encoding")?Number(n.headers.get("content-length")):NaN,r=Number.isNaN(i)||i<=0,s=n.body.getReader(),a=[];let o=0;for(;;){const{done:u,value:d}=await s.read();if(u)break;a.push(d),o+=d.length,r&&(e.loaded+=d.length,t())}r||(e.loaded+=i,t());const l=new Uint8Array(o);let c=0;for(const u of a)l.set(u,c),c+=u.length;return l}async function L_(n,e){const t=new Blob([n]).stream().pipeThrough(new DecompressionStream(Yc[e]));return new Uint8Array(await new Response(t).arrayBuffer())}async function k_(n,e){const t=/^sha(256|384|512)-(.+)$/.exec(e??"");if(!t||!crypto?.subtle)return!0;const i=new Uint8Array(await crypto.subtle.digest(`SHA-${t[1]}`,n));let r="";for(const s of i)r+=String.fromCharCode(s);return btoa(r)===t[2]}function N_(n){const e=D_(),i={loaded:0,total:(typeof uh>"u"?{br:0,gz:0,raw:0}:uh)[e]},r=()=>n(i),s=async(a,o,l)=>{const c=a==="dotnetwasm"?"application/wasm":"application/octet-stream";let u;if(e!=="raw"){const d=await fetch(`${o}.${e}`).catch(()=>{});if(d?.ok){const f=await hh(d,i,r);u=d.headers.get("content-encoding")!==null||e==="gz"&&f[0]!==31?f:await L_(f,e).catch(()=>{}),u&&!await k_(u,l)&&(u=void 0)}}if(!u){const d=await fetch(o,l?{integrity:l}:{});if(!d.ok)throw new Error(`${o}: ${d.status} ${d.statusText}`);u=await hh(d,i,r)}return new Response(u,{headers:{"content-type":c}})};return{encoding:e,progress:i,loader:(a,o,l,c)=>a==="assembly"||a==="dotnetwasm"?s(a,l,c):void 0}}class ka{constructor(e,t){this.api=e,this.ready=t}interopBytes=0;static async start(e=()=>{}){const t=fetch(new URL("./data/fixture_catalog.json",document.baseURI)).then(c=>c.text()),i=new URL("./_framework/dotnet.js",document.baseURI).href,{dotnet:r}=await import(i),s=N_(e);ka.download=s;const l=(await(await r.withResourceLoader(s.loader).create()).getAssemblyExports("Kloarte.Web.dll")).Kloarte.Web.KloarteApi;return new ka(l,l.Start(await t))}static download;openDemo(){const e=this.api.OpenDemo();return this.interopBytes+=e.length*2,JSON.parse(e)}openProject(e){this.api.ClearProject();for(const i of e)this.interopBytes+=(i.path.length+i.text.length)*2,this.api.WriteProjectFile(i.path,i.text);const t=this.api.OpenProject();return this.interopBytes+=t.length*2,JSON.parse(t)}levelsAfter(e){const t=this.api.LevelsAfter(e);return this.interopBytes+=8+t.length*8,Float32Array.from(t)}looksAfter(e){const t=this.api.LooksAfter(e);return this.interopBytes+=8+t.length*8,Float32Array.from(t)}stageAfter(e){const t=this.api.StageAfter(e);return this.interopBytes+=t.length*2,JSON.parse(t)}setCueText(e,t){return this.api.SetCueText(e,t)}setCueFade(e,t){return this.api.SetCueFade(e,t)}setCueTime(e,t,i){return this.api.SetCueTime(e,t,i??Number.NaN)}cueTable(){const e=this.api.CueTable();return this.interopBytes+=e.length*2,JSON.parse(e)}setLevel(e,t,i){return this.api.SetLevel(e,t,i??Number.NaN)}setLevels(e,t,i){return this.api.SetLevels(e,t,i??Number.NaN)}ownLevel(e,t){const i=this.api.OwnLevel(e,t);return Number.isNaN(i)?null:i}addCueAfter(e){return this.api.AddCueAfter(e)}addCueBefore(e){return this.api.AddCueBefore(e)}deleteCue(e){return this.api.DeleteCue(e)}setCueNumber(e,t){return this.api.SetCueNumber(e,t)}undo(){return this.api.Undo()}redo(){return this.api.Redo()}setCurrentStep(e){this.api.SetCurrentStep(e)}currentStep(){return this.api.CurrentStep()}cues(){return JSON.parse(this.api.Cues())}editState(){return JSON.parse(this.api.EditState())}unsavedFiles(){return JSON.parse(this.api.UnsavedFiles())}projectFiles(e){return JSON.parse(this.api.ProjectFiles(e))}markSaved(){this.api.MarkSaved()}useLicence(e){return JSON.parse(this.api.UseLicence(e,Date.now()))}grants(e){return this.api.Grants(e)}useMode(e){return this.api.UseMode(e)}lampDetails(e,t){return JSON.parse(this.api.LampDetails(e,t))}moverControls(e,t){return JSON.parse(this.api.MoverControls(e,t))}lampMechanics(e){return JSON.parse(this.api.LampMechanics(e))}setMechanic(e,t,i){return this.api.SetMechanic(e,t,i)}setDiffusion(e,t){return this.api.SetDiffusion(e,t)}setFocusPoint(e,t){return t?this.api.SetFocusPoint(e,t[0],t[1],t[2]):this.api.ClearFocusPoint(e)}lampRevision(){return this.api.LampRevision()}lamps(){return JSON.parse(this.api.Lamps())}setMoverColour(e,t,i){return this.api.SetMoverColour(e,t,i)}aimMovers(e,t,i){return this.api.AimMovers(e,t,i[0],i[1],i[2])}setMoverAngles(e,t,i,r){return this.api.SetMoverAngles(e,t,i,r)}setMoverZoom(e,t,i){return this.api.SetMoverZoom(e,t,i)}trackMover(e,t,i){return this.api.TrackMover(e,t,i)}paperwork(e){return JSON.parse(this.api.Paperwork(e))}plan(e,t,i){const r=this.api.Plan(e,t,i);return this.interopBytes+=r.length*2,JSON.parse(r)}planPdf(e,t){const i=this.api.PlanPdf(e,t);return this.interopBytes+=i.length,i instanceof Uint8Array?i:Uint8Array.from(i)}notes(){return JSON.parse(this.api.Notes())}addNote(e){return this.api.AddNote(JSON.stringify(e))}setNoteDone(e,t){return this.api.SetNoteDone(e,t)}editNote(e,t,i,r){return this.api.EditNote(e,t,i,r)}deleteNote(e){return this.api.DeleteNote(e)}sightlines(e,t,i){const r=JSON.parse(this.api.Sightlines(e,t,i));return r.seats?r:null}sightlinesOverCues(e,t,i=!1){const r=JSON.parse(this.api.SightlinesOverCues(e,t,i));return r.problems?r:null}sightlinesDuring(e,t,i){const r=JSON.parse(this.api.SightlinesDuring(e,t,i));return r.seats?r:null}sightlinesAtFocus(e,t){const i=JSON.parse(this.api.SightlinesAtFocus(e,t));return i.points?i:null}blockingAt(e){const t=this.api.BlockingAt(e);return this.interopBytes+=t.length*2,JSON.parse(t)}addActor(e,t,i){return this.api.AddActor(JSON.stringify(e),t,i)}updateActor(e,t){return this.api.UpdateActor(e,JSON.stringify(t))}removeActor(e){return this.api.RemoveActor(e)}moveActor(e,t,i){return this.api.MoveActor(e,t,JSON.stringify(i))}trackActor(e,t){return this.api.TrackActor(e,t)}addPiece(e){return this.api.AddPiece(JSON.stringify(e))}updatePiece(e,t){return this.api.UpdatePiece(e,JSON.stringify(t))}removePiece(e){return this.api.RemovePiece(e)}setPieceInCue(e,t,i){return this.api.SetPieceInCue(e,t,i===null?-1:i?1:0)}setCurtainInCue(e,t,i,r=null){return this.api.SetCurtainInCue(e,t,i??-1,r??-1)}}const Nn=9,Mt={Level:0,Red:1,Green:2,Blue:3,DirX:4,DirY:5,DirZ:6,Field:7,Candela:8};function U_(n,e,t,i,r){const s=i*Nn;for(const S of[Mt.Level,Mt.Red,Mt.Green,Mt.Blue,Mt.Field,Mt.Candela])r[s+S]=n[s+S]+(e[s+S]-n[s+S])*t;const a=n[s+Mt.DirX],o=n[s+Mt.DirY],l=n[s+Mt.DirZ],c=e[s+Mt.DirX],u=e[s+Mt.DirY],d=e[s+Mt.DirZ],f=Math.max(-1,Math.min(1,a*c+o*u+l*d)),p=Math.acos(f);let _=1-t,x=t;if(p>1e-4&&Math.PI-p>.001){const S=Math.sin(p);_=Math.sin((1-t)*p)/S,x=Math.sin(t*p)/S}let v=a*_+c*x,m=o*_+u*x,E=l*_+d*x;Math.hypot(v,m,E)<1e-6&&(v=a,m=o,E=l);const w=Math.hypot(v,m,E)||1;r[s+Mt.DirX]=v/w,r[s+Mt.DirY]=m/w,r[s+Mt.DirZ]=E/w}class I_{constructor(e,t,i){this.looksAfter=e,this.fadeOf=t,this.cueCount=i,this.from=e(-1),this.to=this.from,this.mixed=new Float32Array(this.from.length)}step=-1;from;to;start=0;duration=0;mixed;goTo(e,t){this.from=Float32Array.from(this.looks(t)),this.step=Math.max(-1,Math.min(this.cueCount-1,e)),this.to=this.looksAfter(this.step),this.start=t,this.duration=this.step<0?0:this.fadeOf(this.step)*1e3}refresh(e){this.to=this.looksAfter(this.step),this.from=this.to,this.start=e,this.duration=0}fading(e){return e<this.start+this.duration}looks(e){if(!this.fading(e))return this.to;const t=Math.max(0,(e-this.start)/this.duration);this.mixed.length!==this.to.length&&(this.mixed=new Float32Array(this.to.length));for(let i=0;i<this.to.length/Nn;i++)U_(this.from,this.to,t,i,this.mixed);return this.mixed}levels(e){const t=this.looks(e),i=new Float32Array(t.length/Nn);for(let r=0;r<i.length;r++)i[r]=t[r*Nn+Mt.Level];return i}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const fd="170",ks={ROTATE:0,DOLLY:1,PAN:2},ws={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},O_=0,fh=1,F_=2,dm=1,z_=2,Bi=3,ji=0,gn=1,ai=2,gr=0,Ns=1,Kc=2,ph=3,mh=4,B_=5,Or=100,H_=101,V_=102,G_=103,W_=104,X_=200,j_=201,$_=202,q_=203,Zc=204,Jc=205,Y_=206,K_=207,Z_=208,J_=209,Q_=210,e0=211,t0=212,n0=213,i0=214,Qc=0,eu=1,tu=2,Xs=3,nu=4,iu=5,ru=6,su=7,hm=0,r0=1,s0=2,_r=0,a0=1,o0=2,l0=3,c0=4,u0=5,d0=6,h0=7,fm=300,js=301,$s=302,au=303,ou=304,Ml=306,lu=1e3,Xr=1001,cu=1002,cn=1003,f0=1004,Ja=1005,yi=1006,Hl=1007,jr=1008,$i=1009,pm=1010,mm=1011,Na=1012,pd=1013,Sr=1014,li=1015,Qr=1016,md=1017,vd=1018,qs=1020,vm=35902,gm=1021,_m=1022,Kn=1023,xm=1024,bm=1025,Us=1026,Ys=1027,gd=1028,_d=1029,ym=1030,xd=1031,bd=1033,Uo=33776,Io=33777,Oo=33778,Fo=33779,uu=35840,du=35841,hu=35842,fu=35843,pu=36196,mu=37492,vu=37496,gu=37808,_u=37809,xu=37810,bu=37811,yu=37812,Mu=37813,Su=37814,wu=37815,Eu=37816,Tu=37817,Au=37818,Cu=37819,Ru=37820,Pu=37821,zo=36492,Du=36494,Lu=36495,Mm=36283,ku=36284,Nu=36285,Uu=36286,p0=3200,m0=3201,v0=0,g0=1,lr="",Un="srgb",Qs="srgb-linear",Sl="linear",Et="srgb",ss=7680,vh=519,_0=512,x0=513,b0=514,Sm=515,y0=516,M0=517,S0=518,w0=519,gh=35044,Es="300 es",Gi=2e3,rl=2001;class es{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let _h=1234567;const Is=Math.PI/180,Ua=180/Math.PI;function ea(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]).toLowerCase()}function jt(n,e,t){return Math.max(e,Math.min(t,n))}function yd(n,e){return(n%e+e)%e}function E0(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function T0(n,e,t){return n!==e?(t-n)/(e-n):0}function Ma(n,e,t){return(1-t)*n+t*e}function A0(n,e,t,i){return Ma(n,e,1-Math.exp(-t*i))}function C0(n,e=1){return e-Math.abs(yd(n,e*2)-e)}function R0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function P0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function D0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function L0(n,e){return n+Math.random()*(e-n)}function k0(n){return n*(.5-Math.random())}function N0(n){n!==void 0&&(_h=n);let e=_h+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function U0(n){return n*Is}function I0(n){return n*Ua}function O0(n){return(n&n-1)===0&&n!==0}function F0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function z0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function B0(n,e,t,i,r){const s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),u=a((e+i)/2),d=s((e-i)/2),f=a((e-i)/2),p=s((i-e)/2),_=a((i-e)/2);switch(r){case"XYX":n.set(o*u,l*d,l*f,o*c);break;case"YZY":n.set(l*f,o*u,l*d,o*c);break;case"ZXZ":n.set(l*d,l*f,o*u,o*c);break;case"XZX":n.set(o*u,l*_,l*p,o*c);break;case"YXY":n.set(l*p,o*u,l*_,o*c);break;case"ZYZ":n.set(l*_,l*p,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ms(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function dn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const wm={DEG2RAD:Is,RAD2DEG:Ua,generateUUID:ea,clamp:jt,euclideanModulo:yd,mapLinear:E0,inverseLerp:T0,lerp:Ma,damp:A0,pingpong:C0,smoothstep:R0,smootherstep:P0,randInt:D0,randFloat:L0,randFloatSpread:k0,seededRandom:N0,degToRad:U0,radToDeg:I0,isPowerOfTwo:O0,ceilPowerOfTwo:F0,floorPowerOfTwo:z0,setQuaternionFromProperEuler:B0,normalize:dn,denormalize:Ms};class $e{constructor(e=0,t=0){$e.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(jt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ct{constructor(e,t,i,r,s,a,o,l,c){ct.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],p=i[5],_=i[8],x=r[0],v=r[3],m=r[6],E=r[1],w=r[4],S=r[7],U=r[2],L=r[5],D=r[8];return s[0]=a*x+o*E+l*U,s[3]=a*v+o*w+l*L,s[6]=a*m+o*S+l*D,s[1]=c*x+u*E+d*U,s[4]=c*v+u*w+d*L,s[7]=c*m+u*S+d*D,s[2]=f*x+p*E+_*U,s[5]=f*v+p*w+_*L,s[8]=f*m+p*S+_*D,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,f=o*l-u*s,p=c*s-a*l,_=t*d+i*f+r*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return e[0]=d*x,e[1]=(r*c-u*i)*x,e[2]=(o*i-r*a)*x,e[3]=f*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Vl.makeScale(e,t)),this}rotate(e){return this.premultiply(Vl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Vl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Vl=new ct;function Em(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function sl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function H0(){const n=sl("canvas");return n.style.display="block",n}const xh={};function va(n){n in xh||(xh[n]=!0,console.warn(n))}function V0(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function G0(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function W0(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const gt={enabled:!0,workingColorSpace:Qs,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Et&&(n.r=Xi(n.r),n.g=Xi(n.g),n.b=Xi(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Et&&(n.r=Os(n.r),n.g=Os(n.g),n.b=Os(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===lr?Sl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Xi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Os(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const bh=[.64,.33,.3,.6,.15,.06],yh=[.2126,.7152,.0722],Mh=[.3127,.329],Sh=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wh=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);gt.define({[Qs]:{primaries:bh,whitePoint:Mh,transfer:Sl,toXYZ:Sh,fromXYZ:wh,luminanceCoefficients:yh,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:bh,whitePoint:Mh,transfer:Et,toXYZ:Sh,fromXYZ:wh,luminanceCoefficients:yh,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}});let as;class X0{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{as===void 0&&(as=sl("canvas")),as.width=e.width,as.height=e.height;const i=as.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=as}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=sl("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Xi(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Xi(t[i]/255)*255):t[i]=Xi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let j0=0;class Tm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=ea(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Gl(r[a].image)):s.push(Gl(r[a]))}else s=Gl(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Gl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?X0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let $0=0;class _n extends es{constructor(e=_n.DEFAULT_IMAGE,t=_n.DEFAULT_MAPPING,i=Xr,r=Xr,s=yi,a=jr,o=Kn,l=$i,c=_n.DEFAULT_ANISOTROPY,u=lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=ea(),this.name="",this.source=new Tm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lu:e.x=e.x-Math.floor(e.x);break;case Xr:e.x=e.x<0?0:1;break;case cu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case lu:e.y=e.y-Math.floor(e.y);break;case Xr:e.y=e.y<0?0:1;break;case cu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=fm;_n.DEFAULT_ANISOTROPY=1;class Ft{constructor(e=0,t=0,i=0,r=1){Ft.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],p=l[5],_=l[9],x=l[2],v=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-x)<.01&&Math.abs(_-v)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+x)<.1&&Math.abs(_+v)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(c+1)/2,S=(p+1)/2,U=(m+1)/2,L=(u+f)/4,D=(d+x)/4,I=(_+v)/4;return w>S&&w>U?w<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(w),r=L/i,s=D/i):S>U?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=L/r,s=I/r):U<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(U),i=D/s,r=I/s),this.set(i,r,s,t),this}let E=Math.sqrt((v-_)*(v-_)+(d-x)*(d-x)+(f-u)*(f-u));return Math.abs(E)<.001&&(E=1),this.x=(v-_)/E,this.y=(d-x)/E,this.z=(f-u)/E,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class q0 extends es{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new _n(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Tm(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wi extends q0{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Am extends _n{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=cn,this.minFilter=cn,this.wrapR=Xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Y0 extends _n{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=cn,this.minFilter=cn,this.wrapR=Xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class wr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3];const f=s[a+0],p=s[a+1],_=s[a+2],x=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=_,e[t+3]=x;return}if(d!==x||l!==f||c!==p||u!==_){let v=1-o;const m=l*f+c*p+u*_+d*x,E=m>=0?1:-1,w=1-m*m;if(w>Number.EPSILON){const U=Math.sqrt(w),L=Math.atan2(U,m*E);v=Math.sin(v*L)/U,o=Math.sin(o*L)/U}const S=o*E;if(l=l*v+f*S,c=c*v+p*S,u=u*v+_*S,d=d*v+x*S,v===1-o){const U=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=U,c*=U,u*=U,d*=U}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[a],f=s[a+1],p=s[a+2],_=s[a+3];return e[t]=o*_+u*d+l*p-c*f,e[t+1]=l*_+u*f+c*d-o*p,e[t+2]=c*_+u*p+o*f-l*d,e[t+3]=u*_-o*d-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),d=o(s/2),f=l(i/2),p=l(r/2),_=l(s/2);switch(a){case"XYZ":this._x=f*u*d+c*p*_,this._y=c*p*d-f*u*_,this._z=c*u*_+f*p*d,this._w=c*u*d-f*p*_;break;case"YXZ":this._x=f*u*d+c*p*_,this._y=c*p*d-f*u*_,this._z=c*u*_-f*p*d,this._w=c*u*d+f*p*_;break;case"ZXY":this._x=f*u*d-c*p*_,this._y=c*p*d+f*u*_,this._z=c*u*_+f*p*d,this._w=c*u*d-f*p*_;break;case"ZYX":this._x=f*u*d-c*p*_,this._y=c*p*d+f*u*_,this._z=c*u*_-f*p*d,this._w=c*u*d+f*p*_;break;case"YZX":this._x=f*u*d+c*p*_,this._y=c*p*d+f*u*_,this._z=c*u*_-f*p*d,this._w=c*u*d-f*p*_;break;case"XZY":this._x=f*u*d-c*p*_,this._y=c*p*d-f*u*_,this._z=c*u*_+f*p*d,this._w=c*u*d+f*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=i+o+d;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(i>o&&i>d){const p=2*Math.sqrt(1+i-o-d);this._w=(u-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>d){const p=2*Math.sqrt(1+o-i-d);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+d-i-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(jt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),d=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=a*d+this._w*f,this._x=i*d+this._x*f,this._y=r*d+this._y*f,this._z=s*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(e=0,t=0,i=0){z.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Eh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Eh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*t-s*r),d=2*(s*i-a*t);return this.x=t+l*c+a*d-o*u,this.y=i+l*u+o*c-s*d,this.z=r+l*d+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Wl.copy(this).projectOnVector(e),this.sub(Wl)}reflect(e){return this.sub(Wl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(jt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Wl=new z,Eh=new wr;class bi{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ni):ni.fromBufferAttribute(s,a),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qa.copy(i.boundingBox)),Qa.applyMatrix4(e.matrixWorld),this.union(Qa)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(oa),eo.subVectors(this.max,oa),os.subVectors(e.a,oa),ls.subVectors(e.b,oa),cs.subVectors(e.c,oa),er.subVectors(ls,os),tr.subVectors(cs,ls),Cr.subVectors(os,cs);let t=[0,-er.z,er.y,0,-tr.z,tr.y,0,-Cr.z,Cr.y,er.z,0,-er.x,tr.z,0,-tr.x,Cr.z,0,-Cr.x,-er.y,er.x,0,-tr.y,tr.x,0,-Cr.y,Cr.x,0];return!Xl(t,os,ls,cs,eo)||(t=[1,0,0,0,1,0,0,0,1],!Xl(t,os,ls,cs,eo))?!1:(to.crossVectors(er,tr),t=[to.x,to.y,to.z],Xl(t,os,ls,cs,eo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ni=[new z,new z,new z,new z,new z,new z,new z,new z],ni=new z,Qa=new bi,os=new z,ls=new z,cs=new z,er=new z,tr=new z,Cr=new z,oa=new z,eo=new z,to=new z,Rr=new z;function Xl(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Rr.fromArray(n,s);const o=r.x*Math.abs(Rr.x)+r.y*Math.abs(Rr.y)+r.z*Math.abs(Rr.z),l=e.dot(Rr),c=t.dot(Rr),u=i.dot(Rr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const K0=new bi,la=new z,jl=new z;class wl{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):K0.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;la.subVectors(e,this.center);const t=la.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(la,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(la.copy(e.center).add(jl)),this.expandByPoint(la.copy(e.center).sub(jl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ui=new z,$l=new z,no=new z,nr=new z,ql=new z,io=new z,Yl=new z;class El{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){$l.copy(e).add(t).multiplyScalar(.5),no.copy(t).sub(e).normalize(),nr.copy(this.origin).sub($l);const s=e.distanceTo(t)*.5,a=-this.direction.dot(no),o=nr.dot(this.direction),l=-nr.dot(no),c=nr.lengthSq(),u=Math.abs(1-a*a);let d,f,p,_;if(u>0)if(d=a*l-o,f=a*o-l,_=s*u,d>=0)if(f>=-_)if(f<=_){const x=1/u;d*=x,f*=x,p=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=s,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f<=-_?(d=Math.max(0,-(-a*s+o)),f=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+f*(f+2*l)+c):f<=_?(d=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(d=Math.max(0,-(a*s+o)),f=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+f*(f+2*l)+c);else f=a>0?-s:s,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy($l).addScaledVector(no,f),p}intersectSphere(e,t){Ui.subVectors(e.center,this.origin);const i=Ui.dot(this.direction),r=Ui.dot(Ui)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,i,r,s){ql.subVectors(t,e),io.subVectors(i,e),Yl.crossVectors(ql,io);let a=this.direction.dot(Yl),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;nr.subVectors(this.origin,e);const l=o*this.direction.dot(io.crossVectors(nr,io));if(l<0)return null;const c=o*this.direction.dot(ql.cross(nr));if(c<0||l+c>a)return null;const u=-o*nr.dot(Yl);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Rt{constructor(e,t,i,r,s,a,o,l,c,u,d,f,p,_,x,v){Rt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,u,d,f,p,_,x,v)}set(e,t,i,r,s,a,o,l,c,u,d,f,p,_,x,v){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=f,m[3]=p,m[7]=_,m[11]=x,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Rt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/us.setFromMatrixColumn(e,0).length(),s=1/us.setFromMatrixColumn(e,1).length(),a=1/us.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const f=a*u,p=a*d,_=o*u,x=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=p+_*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=_+p*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*u,p=l*d,_=c*u,x=c*d;t[0]=f+x*o,t[4]=_*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=p*o-_,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*u,p=l*d,_=c*u,x=c*d;t[0]=f-x*o,t[4]=-a*d,t[8]=_+p*o,t[1]=p+_*o,t[5]=a*u,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*u,p=a*d,_=o*u,x=o*d;t[0]=l*u,t[4]=_*c-p,t[8]=f*c+x,t[1]=l*d,t[5]=x*c+f,t[9]=p*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,p=a*c,_=o*l,x=o*c;t[0]=l*u,t[4]=x-f*d,t[8]=_*d+p,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*d+_,t[10]=f-x*d}else if(e.order==="XZY"){const f=a*l,p=a*c,_=o*l,x=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+x,t[5]=a*u,t[9]=p*d-_,t[2]=_*d-p,t[6]=o*u,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Z0,e,J0)}lookAt(e,t,i){const r=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),ir.crossVectors(i,Pn),ir.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),ir.crossVectors(i,Pn)),ir.normalize(),ro.crossVectors(Pn,ir),r[0]=ir.x,r[4]=ro.x,r[8]=Pn.x,r[1]=ir.y,r[5]=ro.y,r[9]=Pn.y,r[2]=ir.z,r[6]=ro.z,r[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],p=i[13],_=i[2],x=i[6],v=i[10],m=i[14],E=i[3],w=i[7],S=i[11],U=i[15],L=r[0],D=r[4],I=r[8],b=r[12],M=r[1],C=r[5],H=r[9],V=r[13],k=r[2],O=r[6],G=r[10],Q=r[14],X=r[3],de=r[7],ue=r[11],W=r[15];return s[0]=a*L+o*M+l*k+c*X,s[4]=a*D+o*C+l*O+c*de,s[8]=a*I+o*H+l*G+c*ue,s[12]=a*b+o*V+l*Q+c*W,s[1]=u*L+d*M+f*k+p*X,s[5]=u*D+d*C+f*O+p*de,s[9]=u*I+d*H+f*G+p*ue,s[13]=u*b+d*V+f*Q+p*W,s[2]=_*L+x*M+v*k+m*X,s[6]=_*D+x*C+v*O+m*de,s[10]=_*I+x*H+v*G+m*ue,s[14]=_*b+x*V+v*Q+m*W,s[3]=E*L+w*M+S*k+U*X,s[7]=E*D+w*C+S*O+U*de,s[11]=E*I+w*H+S*G+U*ue,s[15]=E*b+w*V+S*Q+U*W,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],p=e[14],_=e[3],x=e[7],v=e[11],m=e[15];return _*(+s*l*d-r*c*d-s*o*f+i*c*f+r*o*p-i*l*p)+x*(+t*l*p-t*c*f+s*a*f-r*a*p+r*c*u-s*l*u)+v*(+t*c*d-t*o*p-s*a*d+i*a*p+s*o*u-i*c*u)+m*(-r*o*u-t*l*d+t*o*f+r*a*d-i*a*f+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],p=e[11],_=e[12],x=e[13],v=e[14],m=e[15],E=d*v*c-x*f*c+x*l*p-o*v*p-d*l*m+o*f*m,w=_*f*c-u*v*c-_*l*p+a*v*p+u*l*m-a*f*m,S=u*x*c-_*d*c+_*o*p-a*x*p-u*o*m+a*d*m,U=_*d*l-u*x*l-_*o*f+a*x*f+u*o*v-a*d*v,L=t*E+i*w+r*S+s*U;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/L;return e[0]=E*D,e[1]=(x*f*s-d*v*s-x*r*p+i*v*p+d*r*m-i*f*m)*D,e[2]=(o*v*s-x*l*s+x*r*c-i*v*c-o*r*m+i*l*m)*D,e[3]=(d*l*s-o*f*s-d*r*c+i*f*c+o*r*p-i*l*p)*D,e[4]=w*D,e[5]=(u*v*s-_*f*s+_*r*p-t*v*p-u*r*m+t*f*m)*D,e[6]=(_*l*s-a*v*s-_*r*c+t*v*c+a*r*m-t*l*m)*D,e[7]=(a*f*s-u*l*s+u*r*c-t*f*c-a*r*p+t*l*p)*D,e[8]=S*D,e[9]=(_*d*s-u*x*s-_*i*p+t*x*p+u*i*m-t*d*m)*D,e[10]=(a*x*s-_*o*s+_*i*c-t*x*c-a*i*m+t*o*m)*D,e[11]=(u*o*s-a*d*s-u*i*c+t*d*c+a*i*p-t*o*p)*D,e[12]=U*D,e[13]=(u*x*r-_*d*r+_*i*f-t*x*f-u*i*v+t*d*v)*D,e[14]=(_*o*r-a*x*r-_*i*l+t*x*l+a*i*v-t*o*v)*D,e[15]=(a*d*r-u*o*r+u*i*l-t*d*l-a*i*f+t*o*f)*D,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,d=o+o,f=s*c,p=s*u,_=s*d,x=a*u,v=a*d,m=o*d,E=l*c,w=l*u,S=l*d,U=i.x,L=i.y,D=i.z;return r[0]=(1-(x+m))*U,r[1]=(p+S)*U,r[2]=(_-w)*U,r[3]=0,r[4]=(p-S)*L,r[5]=(1-(f+m))*L,r[6]=(v+E)*L,r[7]=0,r[8]=(_+w)*D,r[9]=(v-E)*D,r[10]=(1-(f+x))*D,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=us.set(r[0],r[1],r[2]).length();const a=us.set(r[4],r[5],r[6]).length(),o=us.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ii.copy(this);const c=1/s,u=1/a,d=1/o;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=u,ii.elements[5]*=u,ii.elements[6]*=u,ii.elements[8]*=d,ii.elements[9]*=d,ii.elements[10]*=d,t.setFromRotationMatrix(ii),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=Gi){const l=this.elements,c=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),f=(i+r)/(i-r);let p,_;if(o===Gi)p=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===rl)p=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Gi){const l=this.elements,c=1/(t-e),u=1/(i-r),d=1/(a-s),f=(t+e)*c,p=(i+r)*u;let _,x;if(o===Gi)_=(a+s)*d,x=-2*d;else if(o===rl)_=s*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const us=new z,ii=new Rt,Z0=new z(0,0,0),J0=new z(1,1,1),ir=new z,ro=new z,Pn=new z,Th=new Rt,Ah=new wr;class qi{constructor(e=0,t=0,i=0,r=qi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],d=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-jt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Th.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Th,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ah.setFromEuler(this),this.setFromQuaternion(Ah,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qi.DEFAULT_ORDER="XYZ";class Md{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Q0=0;const Ch=new z,ds=new wr,Ii=new Rt,so=new z,ca=new z,ex=new z,tx=new wr,Rh=new z(1,0,0),Ph=new z(0,1,0),Dh=new z(0,0,1),Lh={type:"added"},nx={type:"removed"},hs={type:"childadded",child:null},Kl={type:"childremoved",child:null};class Cn extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=ea(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Cn.DEFAULT_UP.clone();const e=new z,t=new qi,i=new wr,r=new z(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Rt},normalMatrix:{value:new ct}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=Cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Md,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.multiply(ds),this}rotateOnWorldAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.premultiply(ds),this}rotateX(e){return this.rotateOnAxis(Rh,e)}rotateY(e){return this.rotateOnAxis(Ph,e)}rotateZ(e){return this.rotateOnAxis(Dh,e)}translateOnAxis(e,t){return Ch.copy(e).applyQuaternion(this.quaternion),this.position.add(Ch.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rh,e)}translateY(e){return this.translateOnAxis(Ph,e)}translateZ(e){return this.translateOnAxis(Dh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?so.copy(e):so.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(ca,so,this.up):Ii.lookAt(so,ca,this.up),this.quaternion.setFromRotationMatrix(Ii),r&&(Ii.extractRotation(r.matrixWorld),ds.setFromRotationMatrix(Ii),this.quaternion.premultiply(ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lh),hs.child=e,this.dispatchEvent(hs),hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nx),Kl.child=e,this.dispatchEvent(Kl),Kl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lh),hs.child=e,this.dispatchEvent(hs),hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,e,ex),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,tx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),f=a(e.skeletons),p=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=r,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Cn.DEFAULT_UP=new z(0,1,0);Cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ri=new z,Oi=new z,Zl=new z,Fi=new z,fs=new z,ps=new z,kh=new z,Jl=new z,Ql=new z,ec=new z,tc=new Ft,nc=new Ft,ic=new Ft;class $n{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ri.subVectors(e,t),r.cross(ri);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){ri.subVectors(r,t),Oi.subVectors(i,t),Zl.subVectors(e,t);const a=ri.dot(ri),o=ri.dot(Oi),l=ri.dot(Zl),c=Oi.dot(Oi),u=Oi.dot(Zl),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;const f=1/d,p=(c*l-o*u)*f,_=(a*u-o*l)*f;return s.set(1-p-_,_,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,Fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Fi.x),l.addScaledVector(a,Fi.y),l.addScaledVector(o,Fi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return tc.setScalar(0),nc.setScalar(0),ic.setScalar(0),tc.fromBufferAttribute(e,t),nc.fromBufferAttribute(e,i),ic.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(tc,s.x),a.addScaledVector(nc,s.y),a.addScaledVector(ic,s.z),a}static isFrontFacing(e,t,i,r){return ri.subVectors(i,t),Oi.subVectors(e,t),ri.cross(Oi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),ri.cross(Oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return $n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return $n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return $n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return $n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return $n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;fs.subVectors(r,i),ps.subVectors(s,i),Jl.subVectors(e,i);const l=fs.dot(Jl),c=ps.dot(Jl);if(l<=0&&c<=0)return t.copy(i);Ql.subVectors(e,r);const u=fs.dot(Ql),d=ps.dot(Ql);if(u>=0&&d<=u)return t.copy(r);const f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(fs,a);ec.subVectors(e,s);const p=fs.dot(ec),_=ps.dot(ec);if(_>=0&&p<=_)return t.copy(s);const x=p*c-l*_;if(x<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(i).addScaledVector(ps,o);const v=u*_-p*d;if(v<=0&&d-u>=0&&p-_>=0)return kh.subVectors(s,r),o=(d-u)/(d-u+(p-_)),t.copy(r).addScaledVector(kh,o);const m=1/(v+x+f);return a=x*m,o=f*m,t.copy(i).addScaledVector(fs,a).addScaledVector(ps,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Cm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rr={h:0,s:0,l:0},ao={h:0,s:0,l:0};function rc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class mt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=gt.workingColorSpace){return this.r=e,this.g=t,this.b=i,gt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=gt.workingColorSpace){if(e=yd(e,1),t=jt(t,0,1),i=jt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=rc(a,s,e+1/3),this.g=rc(a,s,e),this.b=rc(a,s,e-1/3)}return gt.toWorkingColorSpace(this,r),this}setStyle(e,t=Un){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Un){const i=Cm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}copyLinearToSRGB(e){return this.r=Os(e.r),this.g=Os(e.g),this.b=Os(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Un){return gt.fromWorkingColorSpace(rn.copy(this),e),Math.round(jt(rn.r*255,0,255))*65536+Math.round(jt(rn.g*255,0,255))*256+Math.round(jt(rn.b*255,0,255))}getHexString(e=Un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.fromWorkingColorSpace(rn.copy(this),t);const i=rn.r,r=rn.g,s=rn.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=gt.workingColorSpace){return gt.fromWorkingColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=Un){gt.fromWorkingColorSpace(rn.copy(this),e);const t=rn.r,i=rn.g,r=rn.b;return e!==Un?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(rr),this.setHSL(rr.h+e,rr.s+t,rr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(rr),e.getHSL(ao);const i=Ma(rr.h,ao.h,t),r=Ma(rr.s,ao.s,t),s=Ma(rr.l,ao.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const rn=new mt;mt.NAMES=Cm;let ix=0;class Ga extends es{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ix++}),this.uuid=ea(),this.name="",this.blending=Ns,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zc,this.blendDst=Jc,this.blendEquation=Or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ss,this.stencilZFail=ss,this.stencilZPass=ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ns&&(i.blending=this.blending),this.side!==ji&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Zc&&(i.blendSrc=this.blendSrc),this.blendDst!==Jc&&(i.blendDst=this.blendDst),this.blendEquation!==Or&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Xs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ss&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ss&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ss&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Sd extends Ga{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=hm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const zt=new z,oo=new $e;class xn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=gh,this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix3(e),this.setXY(t,oo.x,oo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ms(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=dn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ms(t,this.array)),t}setX(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ms(t,this.array)),t}setY(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ms(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ms(t,this.array)),t}setW(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),i=dn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),i=dn(i,this.array),r=dn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),i=dn(i,this.array),r=dn(r,this.array),s=dn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==gh&&(e.usage=this.usage),e}}class Rm extends xn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Pm extends xn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Qt extends xn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let rx=0;const Hn=new Rt,sc=new Cn,ms=new z,Dn=new bi,ua=new bi,Kt=new z;class un extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rx++}),this.uuid=ea(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Em(e)?Pm:Rm)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new ct().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,i){return Hn.makeTranslation(e,t,i),this.applyMatrix4(Hn),this}scale(e,t,i){return Hn.makeScale(e,t,i),this.applyMatrix4(Hn),this}lookAt(e){return sc.lookAt(e),sc.updateMatrix(),this.applyMatrix4(sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qt(i,3))}else{for(let i=0,r=t.count;i<r;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Dn.setFromBufferAttribute(s),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const i=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];ua.setFromBufferAttribute(o),this.morphTargetsRelative?(Kt.addVectors(Dn.min,ua.min),Dn.expandByPoint(Kt),Kt.addVectors(Dn.max,ua.max),Dn.expandByPoint(Kt)):(Dn.expandByPoint(ua.min),Dn.expandByPoint(ua.max))}Dn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Kt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Kt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Kt.fromBufferAttribute(o,c),l&&(ms.fromBufferAttribute(e,c),Kt.add(ms)),r=Math.max(r,i.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<i.count;I++)o[I]=new z,l[I]=new z;const c=new z,u=new z,d=new z,f=new $e,p=new $e,_=new $e,x=new z,v=new z;function m(I,b,M){c.fromBufferAttribute(i,I),u.fromBufferAttribute(i,b),d.fromBufferAttribute(i,M),f.fromBufferAttribute(s,I),p.fromBufferAttribute(s,b),_.fromBufferAttribute(s,M),u.sub(c),d.sub(c),p.sub(f),_.sub(f);const C=1/(p.x*_.y-_.x*p.y);isFinite(C)&&(x.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(C),v.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(C),o[I].add(x),o[b].add(x),o[M].add(x),l[I].add(v),l[b].add(v),l[M].add(v))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let I=0,b=E.length;I<b;++I){const M=E[I],C=M.start,H=M.count;for(let V=C,k=C+H;V<k;V+=3)m(e.getX(V+0),e.getX(V+1),e.getX(V+2))}const w=new z,S=new z,U=new z,L=new z;function D(I){U.fromBufferAttribute(r,I),L.copy(U);const b=o[I];w.copy(b),w.sub(U.multiplyScalar(U.dot(b))).normalize(),S.crossVectors(L,b);const C=S.dot(l[I])<0?-1:1;a.setXYZW(I,w.x,w.y,w.z,C)}for(let I=0,b=E.length;I<b;++I){const M=E[I],C=M.start,H=M.count;for(let V=C,k=C+H;V<k;V+=3)D(e.getX(V+0)),D(e.getX(V+1)),D(e.getX(V+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new xn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const r=new z,s=new z,a=new z,o=new z,l=new z,c=new z,u=new z,d=new z;if(e)for(let f=0,p=e.count;f<p;f+=3){const _=e.getX(f+0),x=e.getX(f+1),v=e.getX(f+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,v),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,v),o.add(u),l.add(u),c.add(u),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u);let p=0,_=0;for(let x=0,v=l.length;x<v;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*u;for(let m=0;m<u;m++)f[_++]=c[p++]}return new xn(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new un,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,d=c.length;u<d;u++){const f=c[u],p=e(f,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){const p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],d=s[c];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Nh=new Rt,Pr=new El,lo=new wl,Uh=new z,co=new z,uo=new z,ho=new z,ac=new z,fo=new z,Ih=new z,po=new z;class Ht extends Cn{constructor(e=new un,t=new Sd){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){fo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],d=s[l];u!==0&&(ac.fromBufferAttribute(d,e),a?fo.addScaledVector(ac,u):fo.addScaledVector(ac.sub(t),u))}t.add(fo)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),lo.copy(i.boundingSphere),lo.applyMatrix4(s),Pr.copy(e.ray).recast(e.near),!(lo.containsPoint(Pr.origin)===!1&&(Pr.intersectSphere(lo,Uh)===null||Pr.origin.distanceToSquared(Uh)>(e.far-e.near)**2))&&(Nh.copy(s).invert(),Pr.copy(e.ray).applyMatrix4(Nh),!(i.boundingBox!==null&&Pr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Pr)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,x=f.length;_<x;_++){const v=f[_],m=a[v.materialIndex],E=Math.max(v.start,p.start),w=Math.min(o.count,Math.min(v.start+v.count,p.start+p.count));for(let S=E,U=w;S<U;S+=3){const L=o.getX(S),D=o.getX(S+1),I=o.getX(S+2);r=mo(this,m,e,i,c,u,d,L,D,I),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const _=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let v=_,m=x;v<m;v+=3){const E=o.getX(v),w=o.getX(v+1),S=o.getX(v+2);r=mo(this,a,e,i,c,u,d,E,w,S),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,x=f.length;_<x;_++){const v=f[_],m=a[v.materialIndex],E=Math.max(v.start,p.start),w=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let S=E,U=w;S<U;S+=3){const L=S,D=S+1,I=S+2;r=mo(this,m,e,i,c,u,d,L,D,I),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const _=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let v=_,m=x;v<m;v+=3){const E=v,w=v+1,S=v+2;r=mo(this,a,e,i,c,u,d,E,w,S),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}}function sx(n,e,t,i,r,s,a,o){let l;if(e.side===gn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===ji,o),l===null)return null;po.copy(o),po.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(po);return c<t.near||c>t.far?null:{distance:c,point:po.clone(),object:n}}function mo(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,co),n.getVertexPosition(l,uo),n.getVertexPosition(c,ho);const u=sx(n,e,t,i,co,uo,ho,Ih);if(u){const d=new z;$n.getBarycoord(Ih,co,uo,ho,d),r&&(u.uv=$n.getInterpolatedAttribute(r,o,l,c,d,new $e)),s&&(u.uv1=$n.getInterpolatedAttribute(s,o,l,c,d,new $e)),a&&(u.normal=$n.getInterpolatedAttribute(a,o,l,c,d,new z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new z,materialIndex:0};$n.getNormal(co,uo,ho,f.normal),u.face=f,u.barycoord=d}return u}class Zn extends un{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],d=[];let f=0,p=0;_("z","y","x",-1,-1,i,t,e,a,s,0),_("z","y","x",1,-1,i,t,-e,a,s,1),_("x","z","y",1,1,e,i,t,r,a,2),_("x","z","y",1,-1,e,i,-t,r,a,3),_("x","y","z",1,-1,e,t,i,r,s,4),_("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(d,2));function _(x,v,m,E,w,S,U,L,D,I,b){const M=S/D,C=U/I,H=S/2,V=U/2,k=L/2,O=D+1,G=I+1;let Q=0,X=0;const de=new z;for(let ue=0;ue<G;ue++){const W=ue*C-V;for(let re=0;re<O;re++){const Ae=re*M-H;de[x]=Ae*E,de[v]=W*w,de[m]=k,c.push(de.x,de.y,de.z),de[x]=0,de[v]=0,de[m]=L>0?1:-1,u.push(de.x,de.y,de.z),d.push(re/D),d.push(1-ue/I),Q+=1}}for(let ue=0;ue<I;ue++)for(let W=0;W<D;W++){const re=f+W+O*ue,Ae=f+W+O*(ue+1),ee=f+(W+1)+O*(ue+1),oe=f+(W+1)+O*ue;l.push(re,Ae,oe),l.push(Ae,ee,oe),X+=6}o.addGroup(p,X,b),p+=X,f+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ks(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function hn(n){const e={};for(let t=0;t<n.length;t++){const i=Ks(n[t]);for(const r in i)e[r]=i[r]}return e}function ax(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Dm(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}const ox={clone:Ks,merge:hn};var lx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Jn extends Ga{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lx,this.fragmentShader=cx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ks(e.uniforms),this.uniformsGroups=ax(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Lm extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=Gi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const sr=new z,Oh=new $e,Fh=new $e;class En extends Lm{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ua*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Is*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ua*2*Math.atan(Math.tan(Is*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(sr.x,sr.y).multiplyScalar(-e/sr.z),sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(sr.x,sr.y).multiplyScalar(-e/sr.z)}getViewSize(e,t){return this.getViewBounds(e,Oh,Fh),t.subVectors(Fh,Oh)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Is*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const vs=-90,gs=1;class ux extends Cn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new En(vs,gs,e,t);r.layers=this.layers,this.add(r);const s=new En(vs,gs,e,t);s.layers=this.layers,this.add(s);const a=new En(vs,gs,e,t);a.layers=this.layers,this.add(a);const o=new En(vs,gs,e,t);o.layers=this.layers,this.add(o);const l=new En(vs,gs,e,t);l.layers=this.layers,this.add(l);const c=new En(vs,gs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Gi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===rl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(d,f,p),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class km extends _n{constructor(e,t,i,r,s,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:js,super(e,t,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class dx extends wi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new km(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:yi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Zn(5,5,5),s=new Jn({name:"CubemapFromEquirect",uniforms:Ks(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gn,blending:gr});s.uniforms.tEquirect.value=t;const a=new Ht(r,s),o=t.minFilter;return t.minFilter===jr&&(t.minFilter=yi),new ux(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}const oc=new z,hx=new z,fx=new ct;class vi{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=oc.subVectors(i,t).cross(hx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(oc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||fx.getNormalMatrix(e),r=this.coplanarPoint(oc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Dr=new wl,vo=new z;class wd{constructor(e=new vi,t=new vi,i=new vi,r=new vi,s=new vi,a=new vi){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Gi){const i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],u=r[5],d=r[6],f=r[7],p=r[8],_=r[9],x=r[10],v=r[11],m=r[12],E=r[13],w=r[14],S=r[15];if(i[0].setComponents(l-s,f-c,v-p,S-m).normalize(),i[1].setComponents(l+s,f+c,v+p,S+m).normalize(),i[2].setComponents(l+a,f+u,v+_,S+E).normalize(),i[3].setComponents(l-a,f-u,v-_,S-E).normalize(),i[4].setComponents(l-o,f-d,v-x,S-w).normalize(),t===Gi)i[5].setComponents(l+o,f+d,v+x,S+w).normalize();else if(t===rl)i[5].setComponents(o,d,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Dr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Dr)}intersectsSprite(e){return Dr.center.set(0,0,0),Dr.radius=.7071067811865476,Dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Dr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(vo.x=r.normal.x>0?e.max.x:e.min.x,vo.y=r.normal.y>0?e.max.y:e.min.y,vo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(vo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Nm(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function px(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const u=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,u);else{d.sort((p,_)=>p.start-_.start);let f=0;for(let p=1;p<d.length;p++){const _=d[f],x=d[p];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++f,d[f]=x)}d.length=f+1;for(let p=0,_=d.length;p<_;p++){const x=d[p];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}class Wa extends un{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,d=e/o,f=t/l,p=[],_=[],x=[],v=[];for(let m=0;m<u;m++){const E=m*f-a;for(let w=0;w<c;w++){const S=w*d-s;_.push(S,-E,0),x.push(0,0,1),v.push(w/o),v.push(1-m/l)}}for(let m=0;m<l;m++)for(let E=0;E<o;E++){const w=E+c*m,S=E+c*(m+1),U=E+1+c*(m+1),L=E+1+c*m;p.push(w,S,L),p.push(S,U,L)}this.setIndex(p),this.setAttribute("position",new Qt(_,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wa(e.width,e.height,e.widthSegments,e.heightSegments)}}var mx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vx=`#ifdef USE_ALPHAHASH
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
#endif`,gx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_x=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yx=`#ifdef USE_AOMAP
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
#endif`,Mx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sx=`#ifdef USE_BATCHING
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
#endif`,wx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ex=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ax=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cx=`#ifdef USE_IRIDESCENCE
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
#endif`,Rx=`#ifdef USE_BUMPMAP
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
#endif`,Px=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ux=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ix=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ox=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Fx=`#define PI 3.141592653589793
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
} // validated`,zx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bx=`vec3 transformedNormal = objectNormal;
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
#endif`,Hx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xx="gl_FragColor = linearToOutputTexel( gl_FragColor );",jx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$x=`#ifdef USE_ENVMAP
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
#endif`,qx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yx=`#ifdef USE_ENVMAP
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
#endif`,Kx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nb=`#ifdef USE_GRADIENTMAP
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
}`,ib=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ab=`uniform bool receiveShadow;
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
#endif`,ob=`#ifdef USE_ENVMAP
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
#endif`,lb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ub=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,db=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hb=`PhysicalMaterial material;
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
#endif`,fb=`struct PhysicalMaterial {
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
}`,pb=`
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
#endif`,mb=`#if defined( RE_IndirectDiffuse )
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
#endif`,vb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_b=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xb=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bb=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wb=`#if defined( USE_POINTS_UV )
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
#endif`,Eb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ab=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pb=`#ifdef USE_MORPHTARGETS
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
#endif`,Db=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Nb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ub=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ib=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ob=`#ifdef USE_NORMALMAP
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
#endif`,Fb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$b=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qb=`float getShadowMask() {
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
}`,ey=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ty=`#ifdef USE_SKINNING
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
#endif`,ny=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,iy=`#ifdef USE_SKINNING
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
#endif`,ry=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ay=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,oy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ly=`#ifdef USE_TRANSMISSION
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
#endif`,cy=`#ifdef USE_TRANSMISSION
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
#endif`,uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const py=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,my=`uniform sampler2D t2D;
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
}`,vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,by=`#include <common>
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
}`,yy=`#if DEPTH_PACKING == 3200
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
}`,My=`#define DISTANCE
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
}`,Sy=`#define DISTANCE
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
}`,wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ey=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ty=`uniform float scale;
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
}`,Ay=`uniform vec3 diffuse;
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
}`,Cy=`#include <common>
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
}`,Ry=`uniform vec3 diffuse;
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
}`,Py=`#define LAMBERT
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
}`,Dy=`#define LAMBERT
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
}`,Ly=`#define MATCAP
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
}`,ky=`#define MATCAP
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
}`,Ny=`#define NORMAL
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
}`,Uy=`#define NORMAL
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
}`,Iy=`#define PHONG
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
}`,Oy=`#define PHONG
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
}`,Fy=`#define STANDARD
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
}`,zy=`#define STANDARD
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
}`,By=`#define TOON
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
}`,Hy=`#define TOON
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
}`,Vy=`uniform float size;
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
}`,Gy=`uniform vec3 diffuse;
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
}`,Wy=`#include <common>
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
}`,Xy=`uniform vec3 color;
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
}`,jy=`uniform float rotation;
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
}`,$y=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:mx,alphahash_pars_fragment:vx,alphamap_fragment:gx,alphamap_pars_fragment:_x,alphatest_fragment:xx,alphatest_pars_fragment:bx,aomap_fragment:yx,aomap_pars_fragment:Mx,batching_pars_vertex:Sx,batching_vertex:wx,begin_vertex:Ex,beginnormal_vertex:Tx,bsdfs:Ax,iridescence_fragment:Cx,bumpmap_pars_fragment:Rx,clipping_planes_fragment:Px,clipping_planes_pars_fragment:Dx,clipping_planes_pars_vertex:Lx,clipping_planes_vertex:kx,color_fragment:Nx,color_pars_fragment:Ux,color_pars_vertex:Ix,color_vertex:Ox,common:Fx,cube_uv_reflection_fragment:zx,defaultnormal_vertex:Bx,displacementmap_pars_vertex:Hx,displacementmap_vertex:Vx,emissivemap_fragment:Gx,emissivemap_pars_fragment:Wx,colorspace_fragment:Xx,colorspace_pars_fragment:jx,envmap_fragment:$x,envmap_common_pars_fragment:qx,envmap_pars_fragment:Yx,envmap_pars_vertex:Kx,envmap_physical_pars_fragment:ob,envmap_vertex:Zx,fog_vertex:Jx,fog_pars_vertex:Qx,fog_fragment:eb,fog_pars_fragment:tb,gradientmap_pars_fragment:nb,lightmap_pars_fragment:ib,lights_lambert_fragment:rb,lights_lambert_pars_fragment:sb,lights_pars_begin:ab,lights_toon_fragment:lb,lights_toon_pars_fragment:cb,lights_phong_fragment:ub,lights_phong_pars_fragment:db,lights_physical_fragment:hb,lights_physical_pars_fragment:fb,lights_fragment_begin:pb,lights_fragment_maps:mb,lights_fragment_end:vb,logdepthbuf_fragment:gb,logdepthbuf_pars_fragment:_b,logdepthbuf_pars_vertex:xb,logdepthbuf_vertex:bb,map_fragment:yb,map_pars_fragment:Mb,map_particle_fragment:Sb,map_particle_pars_fragment:wb,metalnessmap_fragment:Eb,metalnessmap_pars_fragment:Tb,morphinstance_vertex:Ab,morphcolor_vertex:Cb,morphnormal_vertex:Rb,morphtarget_pars_vertex:Pb,morphtarget_vertex:Db,normal_fragment_begin:Lb,normal_fragment_maps:kb,normal_pars_fragment:Nb,normal_pars_vertex:Ub,normal_vertex:Ib,normalmap_pars_fragment:Ob,clearcoat_normal_fragment_begin:Fb,clearcoat_normal_fragment_maps:zb,clearcoat_pars_fragment:Bb,iridescence_pars_fragment:Hb,opaque_fragment:Vb,packing:Gb,premultiplied_alpha_fragment:Wb,project_vertex:Xb,dithering_fragment:jb,dithering_pars_fragment:$b,roughnessmap_fragment:qb,roughnessmap_pars_fragment:Yb,shadowmap_pars_fragment:Kb,shadowmap_pars_vertex:Zb,shadowmap_vertex:Jb,shadowmask_pars_fragment:Qb,skinbase_vertex:ey,skinning_pars_vertex:ty,skinning_vertex:ny,skinnormal_vertex:iy,specularmap_fragment:ry,specularmap_pars_fragment:sy,tonemapping_fragment:ay,tonemapping_pars_fragment:oy,transmission_fragment:ly,transmission_pars_fragment:cy,uv_pars_fragment:uy,uv_pars_vertex:dy,uv_vertex:hy,worldpos_vertex:fy,background_vert:py,background_frag:my,backgroundCube_vert:vy,backgroundCube_frag:gy,cube_vert:_y,cube_frag:xy,depth_vert:by,depth_frag:yy,distanceRGBA_vert:My,distanceRGBA_frag:Sy,equirect_vert:wy,equirect_frag:Ey,linedashed_vert:Ty,linedashed_frag:Ay,meshbasic_vert:Cy,meshbasic_frag:Ry,meshlambert_vert:Py,meshlambert_frag:Dy,meshmatcap_vert:Ly,meshmatcap_frag:ky,meshnormal_vert:Ny,meshnormal_frag:Uy,meshphong_vert:Iy,meshphong_frag:Oy,meshphysical_vert:Fy,meshphysical_frag:zy,meshtoon_vert:By,meshtoon_frag:Hy,points_vert:Vy,points_frag:Gy,shadow_vert:Wy,shadow_frag:Xy,sprite_vert:jy,sprite_frag:$y},Oe={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},gi={basic:{uniforms:hn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:hn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new mt(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:hn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:hn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:hn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new mt(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:hn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:hn([Oe.points,Oe.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:hn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:hn([Oe.common,Oe.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:hn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:hn([Oe.sprite,Oe.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:hn([Oe.common,Oe.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:hn([Oe.lights,Oe.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};gi.physical={uniforms:hn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};const go={r:0,b:0,g:0},Lr=new qi,qy=new Rt;function Yy(n,e,t,i,r,s,a){const o=new mt(0);let l=s===!0?0:1,c,u,d=null,f=0,p=null;function _(E){let w=E.isScene===!0?E.background:null;return w&&w.isTexture&&(w=(E.backgroundBlurriness>0?t:e).get(w)),w}function x(E){let w=!1;const S=_(E);S===null?m(o,l):S&&S.isColor&&(m(S,1),w=!0);const U=n.xr.getEnvironmentBlendMode();U==="additive"?i.buffers.color.setClear(0,0,0,1,a):U==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(E,w){const S=_(w);S&&(S.isCubeTexture||S.mapping===Ml)?(u===void 0&&(u=new Ht(new Zn(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:Ks(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(U,L,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Lr.copy(w.backgroundRotation),Lr.x*=-1,Lr.y*=-1,Lr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Lr.y*=-1,Lr.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(qy.makeRotationFromEuler(Lr)),u.material.toneMapped=gt.getTransfer(S.colorSpace)!==Et,(d!==S||f!==S.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,d=S,f=S.version,p=n.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Ht(new Wa(2,2),new Jn({name:"BackgroundMaterial",uniforms:Ks(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=gt.getTransfer(S.colorSpace)!==Et,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||f!==S.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,d=S,f=S.version,p=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function m(E,w){E.getRGB(go,Dm(n)),i.buffers.color.setClear(go.r,go.g,go.b,w,a)}return{getClearColor:function(){return o},setClearColor:function(E,w=1){o.set(E),l=w,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,m(o,l)},render:x,addToRenderList:v}}function Ky(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,a=!1;function o(M,C,H,V,k){let O=!1;const G=d(V,H,C);s!==G&&(s=G,c(s.object)),O=p(M,V,H,k),O&&_(M,V,H,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,S(M,C,H,V),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function d(M,C,H){const V=H.wireframe===!0;let k=i[M.id];k===void 0&&(k={},i[M.id]=k);let O=k[C.id];O===void 0&&(O={},k[C.id]=O);let G=O[V];return G===void 0&&(G=f(l()),O[V]=G),G}function f(M){const C=[],H=[],V=[];for(let k=0;k<t;k++)C[k]=0,H[k]=0,V[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:H,attributeDivisors:V,object:M,attributes:{},index:null}}function p(M,C,H,V){const k=s.attributes,O=C.attributes;let G=0;const Q=H.getAttributes();for(const X in Q)if(Q[X].location>=0){const ue=k[X];let W=O[X];if(W===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(W=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(W=M.instanceColor)),ue===void 0||ue.attribute!==W||W&&ue.data!==W.data)return!0;G++}return s.attributesNum!==G||s.index!==V}function _(M,C,H,V){const k={},O=C.attributes;let G=0;const Q=H.getAttributes();for(const X in Q)if(Q[X].location>=0){let ue=O[X];ue===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(ue=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(ue=M.instanceColor));const W={};W.attribute=ue,ue&&ue.data&&(W.data=ue.data),k[X]=W,G++}s.attributes=k,s.attributesNum=G,s.index=V}function x(){const M=s.newAttributes;for(let C=0,H=M.length;C<H;C++)M[C]=0}function v(M){m(M,0)}function m(M,C){const H=s.newAttributes,V=s.enabledAttributes,k=s.attributeDivisors;H[M]=1,V[M]===0&&(n.enableVertexAttribArray(M),V[M]=1),k[M]!==C&&(n.vertexAttribDivisor(M,C),k[M]=C)}function E(){const M=s.newAttributes,C=s.enabledAttributes;for(let H=0,V=C.length;H<V;H++)C[H]!==M[H]&&(n.disableVertexAttribArray(H),C[H]=0)}function w(M,C,H,V,k,O,G){G===!0?n.vertexAttribIPointer(M,C,H,k,O):n.vertexAttribPointer(M,C,H,V,k,O)}function S(M,C,H,V){x();const k=V.attributes,O=H.getAttributes(),G=C.defaultAttributeValues;for(const Q in O){const X=O[Q];if(X.location>=0){let de=k[Q];if(de===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(de=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(de=M.instanceColor)),de!==void 0){const ue=de.normalized,W=de.itemSize,re=e.get(de);if(re===void 0)continue;const Ae=re.buffer,ee=re.type,oe=re.bytesPerElement,Ce=ee===n.INT||ee===n.UNSIGNED_INT||de.gpuType===pd;if(de.isInterleavedBufferAttribute){const ce=de.data,we=ce.stride,De=de.offset;if(ce.isInstancedInterleavedBuffer){for(let He=0;He<X.locationSize;He++)m(X.location+He,ce.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let He=0;He<X.locationSize;He++)v(X.location+He);n.bindBuffer(n.ARRAY_BUFFER,Ae);for(let He=0;He<X.locationSize;He++)w(X.location+He,W/X.locationSize,ee,ue,we*oe,(De+W/X.locationSize*He)*oe,Ce)}else{if(de.isInstancedBufferAttribute){for(let ce=0;ce<X.locationSize;ce++)m(X.location+ce,de.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let ce=0;ce<X.locationSize;ce++)v(X.location+ce);n.bindBuffer(n.ARRAY_BUFFER,Ae);for(let ce=0;ce<X.locationSize;ce++)w(X.location+ce,W/X.locationSize,ee,ue,W*oe,W/X.locationSize*ce*oe,Ce)}}else if(G!==void 0){const ue=G[Q];if(ue!==void 0)switch(ue.length){case 2:n.vertexAttrib2fv(X.location,ue);break;case 3:n.vertexAttrib3fv(X.location,ue);break;case 4:n.vertexAttrib4fv(X.location,ue);break;default:n.vertexAttrib1fv(X.location,ue)}}}}E()}function U(){I();for(const M in i){const C=i[M];for(const H in C){const V=C[H];for(const k in V)u(V[k].object),delete V[k];delete C[H]}delete i[M]}}function L(M){if(i[M.id]===void 0)return;const C=i[M.id];for(const H in C){const V=C[H];for(const k in V)u(V[k].object),delete V[k];delete C[H]}delete i[M.id]}function D(M){for(const C in i){const H=i[C];if(H[M.id]===void 0)continue;const V=H[M.id];for(const k in V)u(V[k].object),delete V[k];delete H[M.id]}}function I(){b(),a=!0,s!==r&&(s=r,c(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:I,resetDefaultState:b,dispose:U,releaseStatesOfGeometry:L,releaseStatesOfProgram:D,initAttributes:x,enableAttribute:v,disableUnusedAttributes:E}}function Zy(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function a(c,u,d){d!==0&&(n.drawArraysInstanced(i,c,u,d),t.update(u,i,d))}function o(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let p=0;for(let _=0;_<d;_++)p+=u[_];t.update(p,i,1)}function l(c,u,d,f){if(d===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<c.length;_++)a(c[_],u[_],f[_]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,d);let _=0;for(let x=0;x<d;x++)_+=u[x]*f[x];t.update(_,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Jy(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const D=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(D){return!(D!==Kn&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(D){const I=D===Qr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==$i&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==li&&!I)}function l(D){if(D==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),U=_>0,L=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:E,maxVaryings:w,maxFragmentUniforms:S,vertexTextures:U,maxSamples:L}}function Qy(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new vi,o=new ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const p=d.length!==0||f||i!==0||r;return r=f,i=d.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,p){const _=d.clippingPlanes,x=d.clipIntersection,v=d.clipShadows,m=n.get(d);if(!r||_===null||_.length===0||s&&!v)s?u(null):c();else{const E=s?0:i,w=E*4;let S=m.clippingState||null;l.value=S,S=u(_,f,w,p);for(let U=0;U!==w;++U)S[U]=t[U];m.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,p,_){const x=d!==null?d.length:0;let v=null;if(x!==0){if(v=l.value,_!==!0||v===null){const m=p+x*4,E=f.matrixWorldInverse;o.getNormalMatrix(E),(v===null||v.length<m)&&(v=new Float32Array(m));for(let w=0,S=p;w!==x;++w,S+=4)a.copy(d[w]).applyMatrix4(E,o),a.normal.toArray(v,S),v[S+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,v}}function eM(n){let e=new WeakMap;function t(a,o){return o===au?a.mapping=js:o===ou&&(a.mapping=$s),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===au||o===ou)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new dx(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class Um extends Lm{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ts=4,zh=[.125,.215,.35,.446,.526,.582],Fr=20,lc=new Um,Bh=new mt;let cc=null,uc=0,dc=0,hc=!1;const Ur=(1+Math.sqrt(5))/2,_s=1/Ur,Hh=[new z(-Ur,_s,0),new z(Ur,_s,0),new z(-_s,0,Ur),new z(_s,0,Ur),new z(0,Ur,-_s),new z(0,Ur,_s),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)];class Vh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){cc=this._renderer.getRenderTarget(),uc=this._renderer.getActiveCubeFace(),dc=this._renderer.getActiveMipmapLevel(),hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(cc,uc,dc),this._renderer.xr.enabled=hc,e.scissorTest=!1,_o(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===js||e.mapping===$s?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),cc=this._renderer.getRenderTarget(),uc=this._renderer.getActiveCubeFace(),dc=this._renderer.getActiveMipmapLevel(),hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:yi,minFilter:yi,generateMipmaps:!1,type:Qr,format:Kn,colorSpace:Qs,depthBuffer:!1},r=Gh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gh(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tM(s)),this._blurMaterial=nM(s,e,t)}return r}_compileMaterial(e){const t=new Ht(this._lodPlanes[0],e);this._renderer.compile(t,lc)}_sceneToCubeUV(e,t,i,r){const o=new En(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Bh),u.toneMapping=_r,u.autoClear=!1;const p=new Sd({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),_=new Ht(new Zn,p);let x=!1;const v=e.background;v?v.isColor&&(p.color.copy(v),e.background=null,x=!0):(p.color.copy(Bh),x=!0);for(let m=0;m<6;m++){const E=m%3;E===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):E===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));const w=this._cubeSize;_o(r,E*w,m>2?w:0,w,w),u.setRenderTarget(r),x&&u.render(_,o),u.render(e,o)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=v}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===js||e.mapping===$s;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wh());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Ht(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;_o(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,lc)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Hh[(r-s-1)%Hh.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new Ht(this._lodPlanes[r],c),f=c.uniforms,p=this._sizeLods[i]-1,_=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Fr-1),x=s/_,v=isFinite(s)?1+Math.floor(u*x):Fr;v>Fr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Fr}`);const m=[];let E=0;for(let D=0;D<Fr;++D){const I=D/x,b=Math.exp(-I*I/2);m.push(b),D===0?E+=b:D<v&&(E+=2*b)}for(let D=0;D<m.length;D++)m[D]=m[D]/E;f.envMap.value=e.texture,f.samples.value=v,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:w}=this;f.dTheta.value=_,f.mipInt.value=w-i;const S=this._sizeLods[r],U=3*S*(r>w-Ts?r-w+Ts:0),L=4*(this._cubeSize-S);_o(t,U,L,3*S,2*S),l.setRenderTarget(t),l.render(d,lc)}}function tM(n){const e=[],t=[],i=[];let r=n;const s=n-Ts+1+zh.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let l=1/o;a>n-Ts?l=zh[a-n+Ts-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,_=6,x=3,v=2,m=1,E=new Float32Array(x*_*p),w=new Float32Array(v*_*p),S=new Float32Array(m*_*p);for(let L=0;L<p;L++){const D=L%3*2/3-1,I=L>2?0:-1,b=[D,I,0,D+2/3,I,0,D+2/3,I+1,0,D,I,0,D+2/3,I+1,0,D,I+1,0];E.set(b,x*_*L),w.set(f,v*_*L);const M=[L,L,L,L,L,L];S.set(M,m*_*L)}const U=new un;U.setAttribute("position",new xn(E,x)),U.setAttribute("uv",new xn(w,v)),U.setAttribute("faceIndex",new xn(S,m)),e.push(U),r>Ts&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Gh(n,e,t){const i=new wi(n,e,t);return i.texture.mapping=Ml,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function _o(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function nM(n,e,t){const i=new Float32Array(Fr),r=new z(0,1,0);return new Jn({name:"SphericalGaussianBlur",defines:{n:Fr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ed(),fragmentShader:`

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
		`,blending:gr,depthTest:!1,depthWrite:!1})}function Wh(){return new Jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ed(),fragmentShader:`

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
		`,blending:gr,depthTest:!1,depthWrite:!1})}function Xh(){return new Jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ed(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gr,depthTest:!1,depthWrite:!1})}function Ed(){return`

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
	`}function iM(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===au||l===ou,u=l===js||l===$s;if(c||u){let d=e.get(o);const f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Vh(n)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const p=o.image;return c&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new Vh(n)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function r(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function rM(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&va("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function sM(n,e,t,i){const r={},s=new WeakMap;function a(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const _ in f.attributes)e.remove(f.attributes[_]);for(const _ in f.morphAttributes){const x=f.morphAttributes[_];for(let v=0,m=x.length;v<m;v++)e.remove(x[v])}f.removeEventListener("dispose",a),delete r[f.id];const p=s.get(f);p&&(e.remove(p),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function l(d){const f=d.attributes;for(const _ in f)e.update(f[_],n.ARRAY_BUFFER);const p=d.morphAttributes;for(const _ in p){const x=p[_];for(let v=0,m=x.length;v<m;v++)e.update(x[v],n.ARRAY_BUFFER)}}function c(d){const f=[],p=d.index,_=d.attributes.position;let x=0;if(p!==null){const E=p.array;x=p.version;for(let w=0,S=E.length;w<S;w+=3){const U=E[w+0],L=E[w+1],D=E[w+2];f.push(U,L,L,D,D,U)}}else if(_!==void 0){const E=_.array;x=_.version;for(let w=0,S=E.length/3-1;w<S;w+=3){const U=w+0,L=w+1,D=w+2;f.push(U,L,L,D,D,U)}}else return;const v=new(Em(f)?Pm:Rm)(f,1);v.version=x;const m=s.get(d);m&&e.remove(m),s.set(d,v)}function u(d){const f=s.get(d);if(f){const p=d.index;p!==null&&f.version<p.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function aM(n,e,t){let i;function r(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,p){n.drawElements(i,p,s,f*a),t.update(p,i,1)}function c(f,p,_){_!==0&&(n.drawElementsInstanced(i,p,s,f*a,_),t.update(p,i,_))}function u(f,p,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,f,0,_);let v=0;for(let m=0;m<_;m++)v+=p[m];t.update(v,i,1)}function d(f,p,_,x){if(_===0)return;const v=e.get("WEBGL_multi_draw");if(v===null)for(let m=0;m<f.length;m++)c(f[m]/a,p[m],x[m]);else{v.multiDrawElementsInstancedWEBGL(i,p,0,s,f,0,x,0,_);let m=0;for(let E=0;E<_;E++)m+=p[E]*x[E];t.update(m,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function oM(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function lM(n,e,t){const i=new WeakMap,r=new Ft;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let f=i.get(o);if(f===void 0||f.count!==d){let M=function(){I.dispose(),i.delete(o),o.removeEventListener("dispose",M)};var p=M;f!==void 0&&f.texture.dispose();const _=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],E=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let S=0;_===!0&&(S=1),x===!0&&(S=2),v===!0&&(S=3);let U=o.attributes.position.count*S,L=1;U>e.maxTextureSize&&(L=Math.ceil(U/e.maxTextureSize),U=e.maxTextureSize);const D=new Float32Array(U*L*4*d),I=new Am(D,U,L,d);I.type=li,I.needsUpdate=!0;const b=S*4;for(let C=0;C<d;C++){const H=m[C],V=E[C],k=w[C],O=U*L*4*C;for(let G=0;G<H.count;G++){const Q=G*b;_===!0&&(r.fromBufferAttribute(H,G),D[O+Q+0]=r.x,D[O+Q+1]=r.y,D[O+Q+2]=r.z,D[O+Q+3]=0),x===!0&&(r.fromBufferAttribute(V,G),D[O+Q+4]=r.x,D[O+Q+5]=r.y,D[O+Q+6]=r.z,D[O+Q+7]=0),v===!0&&(r.fromBufferAttribute(k,G),D[O+Q+8]=r.x,D[O+Q+9]=r.y,D[O+Q+10]=r.z,D[O+Q+11]=k.itemSize===4?r.w:1)}}f={count:d,texture:I,size:new $e(U,L)},i.set(o,f),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let _=0;for(let v=0;v<c.length;v++)_+=c[v];const x=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function cM(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return d}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}class Td extends _n{constructor(e,t,i,r,s,a,o,l,c,u=Us){if(u!==Us&&u!==Ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Us&&(i=Sr),i===void 0&&u===Ys&&(i=qs),super(null,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:cn,this.minFilter=l!==void 0?l:cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Im=new _n,jh=new Td(1,1),Om=new Am,Fm=new Y0,zm=new km,$h=[],qh=[],Yh=new Float32Array(16),Kh=new Float32Array(9),Zh=new Float32Array(4);function ta(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=$h[r];if(s===void 0&&(s=new Float32Array(r),$h[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Yt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Tl(n,e){let t=qh[e];t===void 0&&(t=new Int32Array(e),qh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function uM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function dM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2fv(this.addr,e),Yt(t,e)}}function hM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;n.uniform3fv(this.addr,e),Yt(t,e)}}function fM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4fv(this.addr,e),Yt(t,e)}}function pM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;Zh.set(i),n.uniformMatrix2fv(this.addr,!1,Zh),Yt(t,i)}}function mM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;Kh.set(i),n.uniformMatrix3fv(this.addr,!1,Kh),Yt(t,i)}}function vM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;Yh.set(i),n.uniformMatrix4fv(this.addr,!1,Yh),Yt(t,i)}}function gM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function _M(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2iv(this.addr,e),Yt(t,e)}}function xM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3iv(this.addr,e),Yt(t,e)}}function bM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4iv(this.addr,e),Yt(t,e)}}function yM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function MM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2uiv(this.addr,e),Yt(t,e)}}function SM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3uiv(this.addr,e),Yt(t,e)}}function wM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4uiv(this.addr,e),Yt(t,e)}}function EM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(jh.compareFunction=Sm,s=jh):s=Im,t.setTexture2D(e||s,r)}function TM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Fm,r)}function AM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||zm,r)}function CM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Om,r)}function RM(n){switch(n){case 5126:return uM;case 35664:return dM;case 35665:return hM;case 35666:return fM;case 35674:return pM;case 35675:return mM;case 35676:return vM;case 5124:case 35670:return gM;case 35667:case 35671:return _M;case 35668:case 35672:return xM;case 35669:case 35673:return bM;case 5125:return yM;case 36294:return MM;case 36295:return SM;case 36296:return wM;case 35678:case 36198:case 36298:case 36306:case 35682:return EM;case 35679:case 36299:case 36307:return TM;case 35680:case 36300:case 36308:case 36293:return AM;case 36289:case 36303:case 36311:case 36292:return CM}}function PM(n,e){n.uniform1fv(this.addr,e)}function DM(n,e){const t=ta(e,this.size,2);n.uniform2fv(this.addr,t)}function LM(n,e){const t=ta(e,this.size,3);n.uniform3fv(this.addr,t)}function kM(n,e){const t=ta(e,this.size,4);n.uniform4fv(this.addr,t)}function NM(n,e){const t=ta(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function UM(n,e){const t=ta(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function IM(n,e){const t=ta(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function OM(n,e){n.uniform1iv(this.addr,e)}function FM(n,e){n.uniform2iv(this.addr,e)}function zM(n,e){n.uniform3iv(this.addr,e)}function BM(n,e){n.uniform4iv(this.addr,e)}function HM(n,e){n.uniform1uiv(this.addr,e)}function VM(n,e){n.uniform2uiv(this.addr,e)}function GM(n,e){n.uniform3uiv(this.addr,e)}function WM(n,e){n.uniform4uiv(this.addr,e)}function XM(n,e,t){const i=this.cache,r=e.length,s=Tl(t,r);qt(i,s)||(n.uniform1iv(this.addr,s),Yt(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Im,s[a])}function jM(n,e,t){const i=this.cache,r=e.length,s=Tl(t,r);qt(i,s)||(n.uniform1iv(this.addr,s),Yt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Fm,s[a])}function $M(n,e,t){const i=this.cache,r=e.length,s=Tl(t,r);qt(i,s)||(n.uniform1iv(this.addr,s),Yt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||zm,s[a])}function qM(n,e,t){const i=this.cache,r=e.length,s=Tl(t,r);qt(i,s)||(n.uniform1iv(this.addr,s),Yt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Om,s[a])}function YM(n){switch(n){case 5126:return PM;case 35664:return DM;case 35665:return LM;case 35666:return kM;case 35674:return NM;case 35675:return UM;case 35676:return IM;case 5124:case 35670:return OM;case 35667:case 35671:return FM;case 35668:case 35672:return zM;case 35669:case 35673:return BM;case 5125:return HM;case 36294:return VM;case 36295:return GM;case 36296:return WM;case 35678:case 36198:case 36298:case 36306:case 35682:return XM;case 35679:case 36299:case 36307:return jM;case 35680:case 36300:case 36308:case 36293:return $M;case 36289:case 36303:case 36311:case 36292:return qM}}class KM{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=RM(t.type)}}class ZM{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=YM(t.type)}}class JM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const fc=/(\w+)(\])?(\[|\.)?/g;function Jh(n,e){n.seq.push(e),n.map[e.id]=e}function QM(n,e,t){const i=n.name,r=i.length;for(fc.lastIndex=0;;){const s=fc.exec(i),a=fc.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Jh(t,c===void 0?new KM(o,n,e):new ZM(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new JM(o),Jh(t,d)),t=d}}}class Bo{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);QM(s,a,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function Qh(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const eS=37297;let tS=0;function nS(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const ef=new ct;function iS(n){gt._getMatrix(ef,gt.workingColorSpace,n);const e=`mat3( ${ef.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(n)){case Sl:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function tf(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+nS(n.getShaderSource(e),a)}else return r}function rS(n,e){const t=iS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function sS(n,e){let t;switch(e){case a0:t="Linear";break;case o0:t="Reinhard";break;case l0:t="Cineon";break;case c0:t="ACESFilmic";break;case d0:t="AgX";break;case h0:t="Neutral";break;case u0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const xo=new z;function aS(){gt.getLuminanceCoefficients(xo);const n=xo.x.toFixed(4),e=xo.y.toFixed(4),t=xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function lS(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function cS(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ga(n){return n!==""}function nf(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function rf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const uS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Iu(n){return n.replace(uS,hS)}const dS=new Map;function hS(n,e){let t=dt[e];if(t===void 0){const i=dS.get(e);if(i!==void 0)t=dt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Iu(t)}const fS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sf(n){return n.replace(fS,pS)}function pS(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function af(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function mS(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===dm?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===z_?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Bi&&(e="SHADOWMAP_TYPE_VSM"),e}function vS(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case js:case $s:e="ENVMAP_TYPE_CUBE";break;case Ml:e="ENVMAP_TYPE_CUBE_UV";break}return e}function gS(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case $s:e="ENVMAP_MODE_REFRACTION";break}return e}function _S(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case hm:e="ENVMAP_BLENDING_MULTIPLY";break;case r0:e="ENVMAP_BLENDING_MIX";break;case s0:e="ENVMAP_BLENDING_ADD";break}return e}function xS(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function bS(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=mS(t),c=vS(t),u=gS(t),d=_S(t),f=xS(t),p=oS(t),_=lS(s),x=r.createProgram();let v,m,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ga).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ga).join(`
`),m.length>0&&(m+=`
`)):(v=[af(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),m=[af(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_r?"#define TONE_MAPPING":"",t.toneMapping!==_r?dt.tonemapping_pars_fragment:"",t.toneMapping!==_r?sS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,rS("linearToOutputTexel",t.outputColorSpace),aS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ga).join(`
`)),a=Iu(a),a=nf(a,t),a=rf(a,t),o=Iu(o),o=nf(o,t),o=rf(o,t),a=sf(a),o=sf(o),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Es?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Es?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const w=E+v+a,S=E+m+o,U=Qh(r,r.VERTEX_SHADER,w),L=Qh(r,r.FRAGMENT_SHADER,S);r.attachShader(x,U),r.attachShader(x,L),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function D(C){if(n.debug.checkShaderErrors){const H=r.getProgramInfoLog(x).trim(),V=r.getShaderInfoLog(U).trim(),k=r.getShaderInfoLog(L).trim();let O=!0,G=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,U,L);else{const Q=tf(r,U,"vertex"),X=tf(r,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+H+`
`+Q+`
`+X)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(V===""||k==="")&&(G=!1);G&&(C.diagnostics={runnable:O,programLog:H,vertexShader:{log:V,prefix:v},fragmentShader:{log:k,prefix:m}})}r.deleteShader(U),r.deleteShader(L),I=new Bo(r,x),b=cS(r,x)}let I;this.getUniforms=function(){return I===void 0&&D(this),I};let b;this.getAttributes=function(){return b===void 0&&D(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(x,eS)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tS++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=U,this.fragmentShader=L,this}let yS=0;class MS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new SS(e),t.set(e,i)),i}}class SS{constructor(e){this.id=yS++,this.code=e,this.usedTimes=0}}function wS(n,e,t,i,r,s,a){const o=new Md,l=new MS,c=new Set,u=[],d=r.logarithmicDepthBuffer,f=r.vertexTextures;let p=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function v(b,M,C,H,V){const k=H.fog,O=V.geometry,G=b.isMeshStandardMaterial?H.environment:null,Q=(b.isMeshStandardMaterial?t:e).get(b.envMap||G),X=Q&&Q.mapping===Ml?Q.image.height:null,de=_[b.type];b.precision!==null&&(p=r.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));const ue=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,W=ue!==void 0?ue.length:0;let re=0;O.morphAttributes.position!==void 0&&(re=1),O.morphAttributes.normal!==void 0&&(re=2),O.morphAttributes.color!==void 0&&(re=3);let Ae,ee,oe,Ce;if(de){const it=gi[de];Ae=it.vertexShader,ee=it.fragmentShader}else Ae=b.vertexShader,ee=b.fragmentShader,l.update(b),oe=l.getVertexShaderID(b),Ce=l.getFragmentShaderID(b);const ce=n.getRenderTarget(),we=n.state.buffers.depth.getReversed(),De=V.isInstancedMesh===!0,He=V.isBatchedMesh===!0,be=!!b.map,ye=!!b.matcap,ze=!!Q,F=!!b.aoMap,tt=!!b.lightMap,qe=!!b.bumpMap,Ze=!!b.normalMap,Xe=!!b.displacementMap,at=!!b.emissiveMap,Ve=!!b.metalnessMap,P=!!b.roughnessMap,T=b.anisotropy>0,q=b.clearcoat>0,pe=b.dispersion>0,ve=b.iridescence>0,le=b.sheen>0,Be=b.transmission>0,ke=T&&!!b.anisotropyMap,he=q&&!!b.clearcoatMap,$=q&&!!b.clearcoatNormalMap,te=q&&!!b.clearcoatRoughnessMap,ge=ve&&!!b.iridescenceMap,Ee=ve&&!!b.iridescenceThicknessMap,Ne=le&&!!b.sheenColorMap,Le=le&&!!b.sheenRoughnessMap,_e=!!b.specularMap,Ie=!!b.specularColorMap,Ke=!!b.specularIntensityMap,N=Be&&!!b.transmissionMap,Se=Be&&!!b.thicknessMap,Y=!!b.gradientMap,se=!!b.alphaMap,Me=b.alphaTest>0,Re=!!b.alphaHash,Qe=!!b.extensions;let ot=_r;b.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(ot=n.toneMapping);const ut={shaderID:de,shaderType:b.type,shaderName:b.name,vertexShader:Ae,fragmentShader:ee,defines:b.defines,customVertexShaderID:oe,customFragmentShaderID:Ce,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:He,batchingColor:He&&V._colorsTexture!==null,instancing:De,instancingColor:De&&V.instanceColor!==null,instancingMorph:De&&V.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ce===null?n.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Qs,alphaToCoverage:!!b.alphaToCoverage,map:be,matcap:ye,envMap:ze,envMapMode:ze&&Q.mapping,envMapCubeUVHeight:X,aoMap:F,lightMap:tt,bumpMap:qe,normalMap:Ze,displacementMap:f&&Xe,emissiveMap:at,normalMapObjectSpace:Ze&&b.normalMapType===g0,normalMapTangentSpace:Ze&&b.normalMapType===v0,metalnessMap:Ve,roughnessMap:P,anisotropy:T,anisotropyMap:ke,clearcoat:q,clearcoatMap:he,clearcoatNormalMap:$,clearcoatRoughnessMap:te,dispersion:pe,iridescence:ve,iridescenceMap:ge,iridescenceThicknessMap:Ee,sheen:le,sheenColorMap:Ne,sheenRoughnessMap:Le,specularMap:_e,specularColorMap:Ie,specularIntensityMap:Ke,transmission:Be,transmissionMap:N,thicknessMap:Se,gradientMap:Y,opaque:b.transparent===!1&&b.blending===Ns&&b.alphaToCoverage===!1,alphaMap:se,alphaTest:Me,alphaHash:Re,combine:b.combine,mapUv:be&&x(b.map.channel),aoMapUv:F&&x(b.aoMap.channel),lightMapUv:tt&&x(b.lightMap.channel),bumpMapUv:qe&&x(b.bumpMap.channel),normalMapUv:Ze&&x(b.normalMap.channel),displacementMapUv:Xe&&x(b.displacementMap.channel),emissiveMapUv:at&&x(b.emissiveMap.channel),metalnessMapUv:Ve&&x(b.metalnessMap.channel),roughnessMapUv:P&&x(b.roughnessMap.channel),anisotropyMapUv:ke&&x(b.anisotropyMap.channel),clearcoatMapUv:he&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:$&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Le&&x(b.sheenRoughnessMap.channel),specularMapUv:_e&&x(b.specularMap.channel),specularColorMapUv:Ie&&x(b.specularColorMap.channel),specularIntensityMapUv:Ke&&x(b.specularIntensityMap.channel),transmissionMapUv:N&&x(b.transmissionMap.channel),thicknessMapUv:Se&&x(b.thicknessMap.channel),alphaMapUv:se&&x(b.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Ze||T),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!O.attributes.uv&&(be||se),fog:!!k,useFog:b.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:we,skinning:V.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:re,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:ot,decodeVideoTexture:be&&b.map.isVideoTexture===!0&&gt.getTransfer(b.map.colorSpace)===Et,decodeVideoTextureEmissive:at&&b.emissiveMap.isVideoTexture===!0&&gt.getTransfer(b.emissiveMap.colorSpace)===Et,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ai,flipSided:b.side===gn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Qe&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&b.extensions.multiDraw===!0||He)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut}function m(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const C in b.defines)M.push(C),M.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(E(M,b),w(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function E(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function w(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function S(b){const M=_[b.type];let C;if(M){const H=gi[M];C=ox.clone(H.uniforms)}else C=b.uniforms;return C}function U(b,M){let C;for(let H=0,V=u.length;H<V;H++){const k=u[H];if(k.cacheKey===M){C=k,++C.usedTimes;break}}return C===void 0&&(C=new bS(n,M,b,s),u.push(C)),C}function L(b){if(--b.usedTimes===0){const M=u.indexOf(b);u[M]=u[u.length-1],u.pop(),b.destroy()}}function D(b){l.remove(b)}function I(){l.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:S,acquireProgram:U,releaseProgram:L,releaseShaderCache:D,programs:u,dispose:I}}function ES(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function TS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function of(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function lf(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(d,f,p,_,x,v){let m=n[e];return m===void 0?(m={id:d.id,object:d,geometry:f,material:p,groupOrder:_,renderOrder:d.renderOrder,z:x,group:v},n[e]=m):(m.id=d.id,m.object=d,m.geometry=f,m.material=p,m.groupOrder=_,m.renderOrder=d.renderOrder,m.z=x,m.group=v),e++,m}function o(d,f,p,_,x,v){const m=a(d,f,p,_,x,v);p.transmission>0?i.push(m):p.transparent===!0?r.push(m):t.push(m)}function l(d,f,p,_,x,v){const m=a(d,f,p,_,x,v);p.transmission>0?i.unshift(m):p.transparent===!0?r.unshift(m):t.unshift(m)}function c(d,f){t.length>1&&t.sort(d||TS),i.length>1&&i.sort(f||of),r.length>1&&r.sort(f||of)}function u(){for(let d=e,f=n.length;d<f;d++){const p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function AS(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new lf,n.set(i,[a])):r>=s.length?(a=new lf,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function CS(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new mt};break;case"SpotLight":t={position:new z,direction:new z,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":t={color:new mt,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function RS(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let PS=0;function DS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function LS(n){const e=new CS,t=RS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);const r=new z,s=new Rt,a=new Rt;function o(c){let u=0,d=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,_=0,x=0,v=0,m=0,E=0,w=0,S=0,U=0,L=0,D=0;c.sort(DS);for(let b=0,M=c.length;b<M;b++){const C=c[b],H=C.color,V=C.intensity,k=C.distance,O=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=H.r*V,d+=H.g*V,f+=H.b*V;else if(C.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(C.sh.coefficients[G],V);D++}else if(C.isDirectionalLight){const G=e.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const Q=C.shadow,X=t.get(C);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,i.directionalShadow[p]=X,i.directionalShadowMap[p]=O,i.directionalShadowMatrix[p]=C.shadow.matrix,E++}i.directional[p]=G,p++}else if(C.isSpotLight){const G=e.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(H).multiplyScalar(V),G.distance=k,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,i.spot[x]=G;const Q=C.shadow;if(C.map&&(i.spotLightMap[U]=C.map,U++,Q.updateMatrices(C),C.castShadow&&L++),i.spotLightMatrix[x]=Q.matrix,C.castShadow){const X=t.get(C);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,i.spotShadow[x]=X,i.spotShadowMap[x]=O,S++}x++}else if(C.isRectAreaLight){const G=e.get(C);G.color.copy(H).multiplyScalar(V),G.halfWidth.set(C.width*.5,0,0),G.halfHeight.set(0,C.height*.5,0),i.rectArea[v]=G,v++}else if(C.isPointLight){const G=e.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),G.distance=C.distance,G.decay=C.decay,C.castShadow){const Q=C.shadow,X=t.get(C);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,X.shadowCameraNear=Q.camera.near,X.shadowCameraFar=Q.camera.far,i.pointShadow[_]=X,i.pointShadowMap[_]=O,i.pointShadowMatrix[_]=C.shadow.matrix,w++}i.point[_]=G,_++}else if(C.isHemisphereLight){const G=e.get(C);G.skyColor.copy(C.color).multiplyScalar(V),G.groundColor.copy(C.groundColor).multiplyScalar(V),i.hemi[m]=G,m++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Oe.LTC_FLOAT_1,i.rectAreaLTC2=Oe.LTC_FLOAT_2):(i.rectAreaLTC1=Oe.LTC_HALF_1,i.rectAreaLTC2=Oe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;const I=i.hash;(I.directionalLength!==p||I.pointLength!==_||I.spotLength!==x||I.rectAreaLength!==v||I.hemiLength!==m||I.numDirectionalShadows!==E||I.numPointShadows!==w||I.numSpotShadows!==S||I.numSpotMaps!==U||I.numLightProbes!==D)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=v,i.point.length=_,i.hemi.length=m,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=S+U-L,i.spotLightMap.length=U,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=D,I.directionalLength=p,I.pointLength=_,I.spotLength=x,I.rectAreaLength=v,I.hemiLength=m,I.numDirectionalShadows=E,I.numPointShadows=w,I.numSpotShadows=S,I.numSpotMaps=U,I.numLightProbes=D,i.version=PS++)}function l(c,u){let d=0,f=0,p=0,_=0,x=0;const v=u.matrixWorldInverse;for(let m=0,E=c.length;m<E;m++){const w=c[m];if(w.isDirectionalLight){const S=i.directional[d];S.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(v),d++}else if(w.isSpotLight){const S=i.spot[p];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(v),S.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(v),p++}else if(w.isRectAreaLight){const S=i.rectArea[_];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(v),a.identity(),s.copy(w.matrixWorld),s.premultiply(v),a.extractRotation(s),S.halfWidth.set(w.width*.5,0,0),S.halfHeight.set(0,w.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),_++}else if(w.isPointLight){const S=i.point[f];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(v),f++}else if(w.isHemisphereLight){const S=i.hemi[x];S.direction.setFromMatrixPosition(w.matrixWorld),S.direction.transformDirection(v),x++}}}return{setup:o,setupView:l,state:i}}function cf(n){const e=new LS(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function kS(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new cf(n),e.set(r,[o])):s>=a.length?(o=new cf(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}class NS extends Ga{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=p0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class US extends Ga{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const IS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,OS=`uniform sampler2D shadow_pass;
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
}`;function FS(n,e,t){let i=new wd;const r=new $e,s=new $e,a=new Ft,o=new NS({depthPacking:m0}),l=new US,c={},u=t.maxTextureSize,d={[ji]:gn,[gn]:ji,[ai]:ai},f=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:IS,fragmentShader:OS}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const _=new un;_.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ht(_,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dm;let m=this.type;this.render=function(L,D,I){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||L.length===0)return;const b=n.getRenderTarget(),M=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),H=n.state;H.setBlending(gr),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const V=m!==Bi&&this.type===Bi,k=m===Bi&&this.type!==Bi;for(let O=0,G=L.length;O<G;O++){const Q=L[O],X=Q.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;r.copy(X.mapSize);const de=X.getFrameExtents();if(r.multiply(de),s.copy(X.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/de.x),r.x=s.x*de.x,X.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/de.y),r.y=s.y*de.y,X.mapSize.y=s.y)),X.map===null||V===!0||k===!0){const W=this.type!==Bi?{minFilter:cn,magFilter:cn}:{};X.map!==null&&X.map.dispose(),X.map=new wi(r.x,r.y,W),X.map.texture.name=Q.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();const ue=X.getViewportCount();for(let W=0;W<ue;W++){const re=X.getViewport(W);a.set(s.x*re.x,s.y*re.y,s.x*re.z,s.y*re.w),H.viewport(a),X.updateMatrices(Q,W),i=X.getFrustum(),S(D,I,X.camera,Q,this.type)}X.isPointLightShadow!==!0&&this.type===Bi&&E(X,I),X.needsUpdate=!1}m=this.type,v.needsUpdate=!1,n.setRenderTarget(b,M,C)};function E(L,D){const I=e.update(x);f.defines.VSM_SAMPLES!==L.blurSamples&&(f.defines.VSM_SAMPLES=L.blurSamples,p.defines.VSM_SAMPLES=L.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new wi(r.x,r.y)),f.uniforms.shadow_pass.value=L.map.texture,f.uniforms.resolution.value=L.mapSize,f.uniforms.radius.value=L.radius,n.setRenderTarget(L.mapPass),n.clear(),n.renderBufferDirect(D,null,I,f,x,null),p.uniforms.shadow_pass.value=L.mapPass.texture,p.uniforms.resolution.value=L.mapSize,p.uniforms.radius.value=L.radius,n.setRenderTarget(L.map),n.clear(),n.renderBufferDirect(D,null,I,p,x,null)}function w(L,D,I,b){let M=null;const C=I.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(C!==void 0)M=C;else if(M=I.isPointLight===!0?l:o,n.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){const H=M.uuid,V=D.uuid;let k=c[H];k===void 0&&(k={},c[H]=k);let O=k[V];O===void 0&&(O=M.clone(),k[V]=O,D.addEventListener("dispose",U)),M=O}if(M.visible=D.visible,M.wireframe=D.wireframe,b===Bi?M.side=D.shadowSide!==null?D.shadowSide:D.side:M.side=D.shadowSide!==null?D.shadowSide:d[D.side],M.alphaMap=D.alphaMap,M.alphaTest=D.alphaTest,M.map=D.map,M.clipShadows=D.clipShadows,M.clippingPlanes=D.clippingPlanes,M.clipIntersection=D.clipIntersection,M.displacementMap=D.displacementMap,M.displacementScale=D.displacementScale,M.displacementBias=D.displacementBias,M.wireframeLinewidth=D.wireframeLinewidth,M.linewidth=D.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const H=n.properties.get(M);H.light=I}return M}function S(L,D,I,b,M){if(L.visible===!1)return;if(L.layers.test(D.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&M===Bi)&&(!L.frustumCulled||i.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,L.matrixWorld);const V=e.update(L),k=L.material;if(Array.isArray(k)){const O=V.groups;for(let G=0,Q=O.length;G<Q;G++){const X=O[G],de=k[X.materialIndex];if(de&&de.visible){const ue=w(L,de,b,M);L.onBeforeShadow(n,L,D,I,V,ue,X),n.renderBufferDirect(I,null,V,ue,L,X),L.onAfterShadow(n,L,D,I,V,ue,X)}}}else if(k.visible){const O=w(L,k,b,M);L.onBeforeShadow(n,L,D,I,V,O,null),n.renderBufferDirect(I,null,V,O,L,null),L.onAfterShadow(n,L,D,I,V,O,null)}}const H=L.children;for(let V=0,k=H.length;V<k;V++)S(H[V],D,I,b,M)}function U(L){L.target.removeEventListener("dispose",U);for(const I in c){const b=c[I],M=L.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const zS={[Qc]:eu,[tu]:ru,[nu]:su,[Xs]:iu,[eu]:Qc,[ru]:tu,[su]:nu,[iu]:Xs};function BS(n,e){function t(){let N=!1;const Se=new Ft;let Y=null;const se=new Ft(0,0,0,0);return{setMask:function(Me){Y!==Me&&!N&&(n.colorMask(Me,Me,Me,Me),Y=Me)},setLocked:function(Me){N=Me},setClear:function(Me,Re,Qe,ot,ut){ut===!0&&(Me*=ot,Re*=ot,Qe*=ot),Se.set(Me,Re,Qe,ot),se.equals(Se)===!1&&(n.clearColor(Me,Re,Qe,ot),se.copy(Se))},reset:function(){N=!1,Y=null,se.set(-1,0,0,0)}}}function i(){let N=!1,Se=!1,Y=null,se=null,Me=null;return{setReversed:function(Re){if(Se!==Re){const Qe=e.get("EXT_clip_control");Se?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT);const ot=Me;Me=null,this.setClear(ot)}Se=Re},getReversed:function(){return Se},setTest:function(Re){Re?ce(n.DEPTH_TEST):we(n.DEPTH_TEST)},setMask:function(Re){Y!==Re&&!N&&(n.depthMask(Re),Y=Re)},setFunc:function(Re){if(Se&&(Re=zS[Re]),se!==Re){switch(Re){case Qc:n.depthFunc(n.NEVER);break;case eu:n.depthFunc(n.ALWAYS);break;case tu:n.depthFunc(n.LESS);break;case Xs:n.depthFunc(n.LEQUAL);break;case nu:n.depthFunc(n.EQUAL);break;case iu:n.depthFunc(n.GEQUAL);break;case ru:n.depthFunc(n.GREATER);break;case su:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}se=Re}},setLocked:function(Re){N=Re},setClear:function(Re){Me!==Re&&(Se&&(Re=1-Re),n.clearDepth(Re),Me=Re)},reset:function(){N=!1,Y=null,se=null,Me=null,Se=!1}}}function r(){let N=!1,Se=null,Y=null,se=null,Me=null,Re=null,Qe=null,ot=null,ut=null;return{setTest:function(it){N||(it?ce(n.STENCIL_TEST):we(n.STENCIL_TEST))},setMask:function(it){Se!==it&&!N&&(n.stencilMask(it),Se=it)},setFunc:function(it,Pt,Nt){(Y!==it||se!==Pt||Me!==Nt)&&(n.stencilFunc(it,Pt,Nt),Y=it,se=Pt,Me=Nt)},setOp:function(it,Pt,Nt){(Re!==it||Qe!==Pt||ot!==Nt)&&(n.stencilOp(it,Pt,Nt),Re=it,Qe=Pt,ot=Nt)},setLocked:function(it){N=it},setClear:function(it){ut!==it&&(n.clearStencil(it),ut=it)},reset:function(){N=!1,Se=null,Y=null,se=null,Me=null,Re=null,Qe=null,ot=null,ut=null}}}const s=new t,a=new i,o=new r,l=new WeakMap,c=new WeakMap;let u={},d={},f=new WeakMap,p=[],_=null,x=!1,v=null,m=null,E=null,w=null,S=null,U=null,L=null,D=new mt(0,0,0),I=0,b=!1,M=null,C=null,H=null,V=null,k=null;const O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,Q=0;const X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=Q>=1):X.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=Q>=2);let de=null,ue={};const W=n.getParameter(n.SCISSOR_BOX),re=n.getParameter(n.VIEWPORT),Ae=new Ft().fromArray(W),ee=new Ft().fromArray(re);function oe(N,Se,Y,se){const Me=new Uint8Array(4),Re=n.createTexture();n.bindTexture(N,Re),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qe=0;Qe<Y;Qe++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(Se,0,n.RGBA,1,1,se,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(Se+Qe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return Re}const Ce={};Ce[n.TEXTURE_2D]=oe(n.TEXTURE_2D,n.TEXTURE_2D,1),Ce[n.TEXTURE_CUBE_MAP]=oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[n.TEXTURE_2D_ARRAY]=oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ce[n.TEXTURE_3D]=oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(n.DEPTH_TEST),a.setFunc(Xs),qe(!1),Ze(fh),ce(n.CULL_FACE),F(gr);function ce(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function we(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function De(N,Se){return d[N]!==Se?(n.bindFramebuffer(N,Se),d[N]=Se,N===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Se),N===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Se),!0):!1}function He(N,Se){let Y=p,se=!1;if(N){Y=f.get(Se),Y===void 0&&(Y=[],f.set(Se,Y));const Me=N.textures;if(Y.length!==Me.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let Re=0,Qe=Me.length;Re<Qe;Re++)Y[Re]=n.COLOR_ATTACHMENT0+Re;Y.length=Me.length,se=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,se=!0);se&&n.drawBuffers(Y)}function be(N){return _!==N?(n.useProgram(N),_=N,!0):!1}const ye={[Or]:n.FUNC_ADD,[H_]:n.FUNC_SUBTRACT,[V_]:n.FUNC_REVERSE_SUBTRACT};ye[G_]=n.MIN,ye[W_]=n.MAX;const ze={[X_]:n.ZERO,[j_]:n.ONE,[$_]:n.SRC_COLOR,[Zc]:n.SRC_ALPHA,[Q_]:n.SRC_ALPHA_SATURATE,[Z_]:n.DST_COLOR,[Y_]:n.DST_ALPHA,[q_]:n.ONE_MINUS_SRC_COLOR,[Jc]:n.ONE_MINUS_SRC_ALPHA,[J_]:n.ONE_MINUS_DST_COLOR,[K_]:n.ONE_MINUS_DST_ALPHA,[e0]:n.CONSTANT_COLOR,[t0]:n.ONE_MINUS_CONSTANT_COLOR,[n0]:n.CONSTANT_ALPHA,[i0]:n.ONE_MINUS_CONSTANT_ALPHA};function F(N,Se,Y,se,Me,Re,Qe,ot,ut,it){if(N===gr){x===!0&&(we(n.BLEND),x=!1);return}if(x===!1&&(ce(n.BLEND),x=!0),N!==B_){if(N!==v||it!==b){if((m!==Or||S!==Or)&&(n.blendEquation(n.FUNC_ADD),m=Or,S=Or),it)switch(N){case Ns:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kc:n.blendFunc(n.ONE,n.ONE);break;case ph:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ns:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ph:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}E=null,w=null,U=null,L=null,D.set(0,0,0),I=0,v=N,b=it}return}Me=Me||Se,Re=Re||Y,Qe=Qe||se,(Se!==m||Me!==S)&&(n.blendEquationSeparate(ye[Se],ye[Me]),m=Se,S=Me),(Y!==E||se!==w||Re!==U||Qe!==L)&&(n.blendFuncSeparate(ze[Y],ze[se],ze[Re],ze[Qe]),E=Y,w=se,U=Re,L=Qe),(ot.equals(D)===!1||ut!==I)&&(n.blendColor(ot.r,ot.g,ot.b,ut),D.copy(ot),I=ut),v=N,b=!1}function tt(N,Se){N.side===ai?we(n.CULL_FACE):ce(n.CULL_FACE);let Y=N.side===gn;Se&&(Y=!Y),qe(Y),N.blending===Ns&&N.transparent===!1?F(gr):F(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);const se=N.stencilWrite;o.setTest(se),se&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),at(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ce(n.SAMPLE_ALPHA_TO_COVERAGE):we(n.SAMPLE_ALPHA_TO_COVERAGE)}function qe(N){M!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),M=N)}function Ze(N){N!==O_?(ce(n.CULL_FACE),N!==C&&(N===fh?n.cullFace(n.BACK):N===F_?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):we(n.CULL_FACE),C=N}function Xe(N){N!==H&&(G&&n.lineWidth(N),H=N)}function at(N,Se,Y){N?(ce(n.POLYGON_OFFSET_FILL),(V!==Se||k!==Y)&&(n.polygonOffset(Se,Y),V=Se,k=Y)):we(n.POLYGON_OFFSET_FILL)}function Ve(N){N?ce(n.SCISSOR_TEST):we(n.SCISSOR_TEST)}function P(N){N===void 0&&(N=n.TEXTURE0+O-1),de!==N&&(n.activeTexture(N),de=N)}function T(N,Se,Y){Y===void 0&&(de===null?Y=n.TEXTURE0+O-1:Y=de);let se=ue[Y];se===void 0&&(se={type:void 0,texture:void 0},ue[Y]=se),(se.type!==N||se.texture!==Se)&&(de!==Y&&(n.activeTexture(Y),de=Y),n.bindTexture(N,Se||Ce[N]),se.type=N,se.texture=Se)}function q(){const N=ue[de];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function pe(){try{n.compressedTexImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ve(){try{n.compressedTexImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function le(){try{n.texSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Be(){try{n.texSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ke(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function he(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{n.texStorage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function te(){try{n.texStorage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ge(){try{n.texImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ee(){try{n.texImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ne(N){Ae.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Ae.copy(N))}function Le(N){ee.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),ee.copy(N))}function _e(N,Se){let Y=c.get(Se);Y===void 0&&(Y=new WeakMap,c.set(Se,Y));let se=Y.get(N);se===void 0&&(se=n.getUniformBlockIndex(Se,N.name),Y.set(N,se))}function Ie(N,Se){const se=c.get(Se).get(N);l.get(Se)!==se&&(n.uniformBlockBinding(Se,se,N.__bindingPointIndex),l.set(Se,se))}function Ke(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},de=null,ue={},d={},f=new WeakMap,p=[],_=null,x=!1,v=null,m=null,E=null,w=null,S=null,U=null,L=null,D=new mt(0,0,0),I=0,b=!1,M=null,C=null,H=null,V=null,k=null,Ae.set(0,0,n.canvas.width,n.canvas.height),ee.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ce,disable:we,bindFramebuffer:De,drawBuffers:He,useProgram:be,setBlending:F,setMaterial:tt,setFlipSided:qe,setCullFace:Ze,setLineWidth:Xe,setPolygonOffset:at,setScissorTest:Ve,activeTexture:P,bindTexture:T,unbindTexture:q,compressedTexImage2D:pe,compressedTexImage3D:ve,texImage2D:ge,texImage3D:Ee,updateUBOMapping:_e,uniformBlockBinding:Ie,texStorage2D:$,texStorage3D:te,texSubImage2D:le,texSubImage3D:Be,compressedTexSubImage2D:ke,compressedTexSubImage3D:he,scissor:Ne,viewport:Le,reset:Ke}}function uf(n,e,t,i){const r=HS(i);switch(t){case gm:return n*e;case xm:return n*e;case bm:return n*e*2;case gd:return n*e/r.components*r.byteLength;case _d:return n*e/r.components*r.byteLength;case ym:return n*e*2/r.components*r.byteLength;case xd:return n*e*2/r.components*r.byteLength;case _m:return n*e*3/r.components*r.byteLength;case Kn:return n*e*4/r.components*r.byteLength;case bd:return n*e*4/r.components*r.byteLength;case Uo:case Io:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Oo:case Fo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case du:case fu:return Math.max(n,16)*Math.max(e,8)/4;case uu:case hu:return Math.max(n,8)*Math.max(e,8)/2;case pu:case mu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case vu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _u:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case xu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case bu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case yu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Mu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Su:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case wu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Eu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Tu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Au:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Cu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ru:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Pu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case zo:case Du:case Lu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Mm:case ku:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Nu:case Uu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function HS(n){switch(n){case $i:case pm:return{byteLength:1,components:1};case Na:case mm:case Qr:return{byteLength:2,components:1};case md:case vd:return{byteLength:2,components:4};case Sr:case pd:case li:return{byteLength:4,components:1};case vm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function VS(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $e,u=new WeakMap;let d;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,T){return p?new OffscreenCanvas(P,T):sl("canvas")}function x(P,T,q){let pe=1;const ve=Ve(P);if((ve.width>q||ve.height>q)&&(pe=q/Math.max(ve.width,ve.height)),pe<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const le=Math.floor(pe*ve.width),Be=Math.floor(pe*ve.height);d===void 0&&(d=_(le,Be));const ke=T?_(le,Be):d;return ke.width=le,ke.height=Be,ke.getContext("2d").drawImage(P,0,0,le,Be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+le+"x"+Be+")."),ke}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),P;return P}function v(P){return P.generateMipmaps}function m(P){n.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(P,T,q,pe,ve=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let le=T;if(T===n.RED&&(q===n.FLOAT&&(le=n.R32F),q===n.HALF_FLOAT&&(le=n.R16F),q===n.UNSIGNED_BYTE&&(le=n.R8)),T===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(le=n.R8UI),q===n.UNSIGNED_SHORT&&(le=n.R16UI),q===n.UNSIGNED_INT&&(le=n.R32UI),q===n.BYTE&&(le=n.R8I),q===n.SHORT&&(le=n.R16I),q===n.INT&&(le=n.R32I)),T===n.RG&&(q===n.FLOAT&&(le=n.RG32F),q===n.HALF_FLOAT&&(le=n.RG16F),q===n.UNSIGNED_BYTE&&(le=n.RG8)),T===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(le=n.RG8UI),q===n.UNSIGNED_SHORT&&(le=n.RG16UI),q===n.UNSIGNED_INT&&(le=n.RG32UI),q===n.BYTE&&(le=n.RG8I),q===n.SHORT&&(le=n.RG16I),q===n.INT&&(le=n.RG32I)),T===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(le=n.RGB8UI),q===n.UNSIGNED_SHORT&&(le=n.RGB16UI),q===n.UNSIGNED_INT&&(le=n.RGB32UI),q===n.BYTE&&(le=n.RGB8I),q===n.SHORT&&(le=n.RGB16I),q===n.INT&&(le=n.RGB32I)),T===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(le=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(le=n.RGBA16UI),q===n.UNSIGNED_INT&&(le=n.RGBA32UI),q===n.BYTE&&(le=n.RGBA8I),q===n.SHORT&&(le=n.RGBA16I),q===n.INT&&(le=n.RGBA32I)),T===n.RGB&&q===n.UNSIGNED_INT_5_9_9_9_REV&&(le=n.RGB9_E5),T===n.RGBA){const Be=ve?Sl:gt.getTransfer(pe);q===n.FLOAT&&(le=n.RGBA32F),q===n.HALF_FLOAT&&(le=n.RGBA16F),q===n.UNSIGNED_BYTE&&(le=Be===Et?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(le=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(le=n.RGB5_A1)}return(le===n.R16F||le===n.R32F||le===n.RG16F||le===n.RG32F||le===n.RGBA16F||le===n.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function S(P,T){let q;return P?T===null||T===Sr||T===qs?q=n.DEPTH24_STENCIL8:T===li?q=n.DEPTH32F_STENCIL8:T===Na&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Sr||T===qs?q=n.DEPTH_COMPONENT24:T===li?q=n.DEPTH_COMPONENT32F:T===Na&&(q=n.DEPTH_COMPONENT16),q}function U(P,T){return v(P)===!0||P.isFramebufferTexture&&P.minFilter!==cn&&P.minFilter!==yi?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function L(P){const T=P.target;T.removeEventListener("dispose",L),I(T),T.isVideoTexture&&u.delete(T)}function D(P){const T=P.target;T.removeEventListener("dispose",D),M(T)}function I(P){const T=i.get(P);if(T.__webglInit===void 0)return;const q=P.source,pe=f.get(q);if(pe){const ve=pe[T.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&b(P),Object.keys(pe).length===0&&f.delete(q)}i.remove(P)}function b(P){const T=i.get(P);n.deleteTexture(T.__webglTexture);const q=P.source,pe=f.get(q);delete pe[T.__cacheKey],a.memory.textures--}function M(P){const T=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(T.__webglFramebuffer[pe]))for(let ve=0;ve<T.__webglFramebuffer[pe].length;ve++)n.deleteFramebuffer(T.__webglFramebuffer[pe][ve]);else n.deleteFramebuffer(T.__webglFramebuffer[pe]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[pe])}else{if(Array.isArray(T.__webglFramebuffer))for(let pe=0;pe<T.__webglFramebuffer.length;pe++)n.deleteFramebuffer(T.__webglFramebuffer[pe]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let pe=0;pe<T.__webglColorRenderbuffer.length;pe++)T.__webglColorRenderbuffer[pe]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[pe]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const q=P.textures;for(let pe=0,ve=q.length;pe<ve;pe++){const le=i.get(q[pe]);le.__webglTexture&&(n.deleteTexture(le.__webglTexture),a.memory.textures--),i.remove(q[pe])}i.remove(P)}let C=0;function H(){C=0}function V(){const P=C;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),C+=1,P}function k(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function O(P,T){const q=i.get(P);if(P.isVideoTexture&&Xe(P),P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){const pe=P.image;if(pe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(q,P,T);return}}t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+T)}function G(P,T){const q=i.get(P);if(P.version>0&&q.__version!==P.version){ee(q,P,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+T)}function Q(P,T){const q=i.get(P);if(P.version>0&&q.__version!==P.version){ee(q,P,T);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+T)}function X(P,T){const q=i.get(P);if(P.version>0&&q.__version!==P.version){oe(q,P,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+T)}const de={[lu]:n.REPEAT,[Xr]:n.CLAMP_TO_EDGE,[cu]:n.MIRRORED_REPEAT},ue={[cn]:n.NEAREST,[f0]:n.NEAREST_MIPMAP_NEAREST,[Ja]:n.NEAREST_MIPMAP_LINEAR,[yi]:n.LINEAR,[Hl]:n.LINEAR_MIPMAP_NEAREST,[jr]:n.LINEAR_MIPMAP_LINEAR},W={[_0]:n.NEVER,[w0]:n.ALWAYS,[x0]:n.LESS,[Sm]:n.LEQUAL,[b0]:n.EQUAL,[S0]:n.GEQUAL,[y0]:n.GREATER,[M0]:n.NOTEQUAL};function re(P,T){if(T.type===li&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===yi||T.magFilter===Hl||T.magFilter===Ja||T.magFilter===jr||T.minFilter===yi||T.minFilter===Hl||T.minFilter===Ja||T.minFilter===jr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,de[T.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,de[T.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,de[T.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,ue[T.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,ue[T.minFilter]),T.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,W[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===cn||T.minFilter!==Ja&&T.minFilter!==jr||T.type===li&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ae(P,T){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",L));const pe=T.source;let ve=f.get(pe);ve===void 0&&(ve={},f.set(pe,ve));const le=k(T);if(le!==P.__cacheKey){ve[le]===void 0&&(ve[le]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),ve[le].usedTimes++;const Be=ve[P.__cacheKey];Be!==void 0&&(ve[P.__cacheKey].usedTimes--,Be.usedTimes===0&&b(T)),P.__cacheKey=le,P.__webglTexture=ve[le].texture}return q}function ee(P,T,q){let pe=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(pe=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(pe=n.TEXTURE_3D);const ve=Ae(P,T),le=T.source;t.bindTexture(pe,P.__webglTexture,n.TEXTURE0+q);const Be=i.get(le);if(le.version!==Be.__version||ve===!0){t.activeTexture(n.TEXTURE0+q);const ke=gt.getPrimaries(gt.workingColorSpace),he=T.colorSpace===lr?null:gt.getPrimaries(T.colorSpace),$=T.colorSpace===lr||ke===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let te=x(T.image,!1,r.maxTextureSize);te=at(T,te);const ge=s.convert(T.format,T.colorSpace),Ee=s.convert(T.type);let Ne=w(T.internalFormat,ge,Ee,T.colorSpace,T.isVideoTexture);re(pe,T);let Le;const _e=T.mipmaps,Ie=T.isVideoTexture!==!0,Ke=Be.__version===void 0||ve===!0,N=le.dataReady,Se=U(T,te);if(T.isDepthTexture)Ne=S(T.format===Ys,T.type),Ke&&(Ie?t.texStorage2D(n.TEXTURE_2D,1,Ne,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,Ne,te.width,te.height,0,ge,Ee,null));else if(T.isDataTexture)if(_e.length>0){Ie&&Ke&&t.texStorage2D(n.TEXTURE_2D,Se,Ne,_e[0].width,_e[0].height);for(let Y=0,se=_e.length;Y<se;Y++)Le=_e[Y],Ie?N&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,Le.width,Le.height,ge,Ee,Le.data):t.texImage2D(n.TEXTURE_2D,Y,Ne,Le.width,Le.height,0,ge,Ee,Le.data);T.generateMipmaps=!1}else Ie?(Ke&&t.texStorage2D(n.TEXTURE_2D,Se,Ne,te.width,te.height),N&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,te.width,te.height,ge,Ee,te.data)):t.texImage2D(n.TEXTURE_2D,0,Ne,te.width,te.height,0,ge,Ee,te.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ie&&Ke&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,Ne,_e[0].width,_e[0].height,te.depth);for(let Y=0,se=_e.length;Y<se;Y++)if(Le=_e[Y],T.format!==Kn)if(ge!==null)if(Ie){if(N)if(T.layerUpdates.size>0){const Me=uf(Le.width,Le.height,T.format,T.type);for(const Re of T.layerUpdates){const Qe=Le.data.subarray(Re*Me/Le.data.BYTES_PER_ELEMENT,(Re+1)*Me/Le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,Re,Le.width,Le.height,1,ge,Qe)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,Le.width,Le.height,te.depth,ge,Le.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,Ne,Le.width,Le.height,te.depth,0,Le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?N&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,Le.width,Le.height,te.depth,ge,Ee,Le.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Y,Ne,Le.width,Le.height,te.depth,0,ge,Ee,Le.data)}else{Ie&&Ke&&t.texStorage2D(n.TEXTURE_2D,Se,Ne,_e[0].width,_e[0].height);for(let Y=0,se=_e.length;Y<se;Y++)Le=_e[Y],T.format!==Kn?ge!==null?Ie?N&&t.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,Le.width,Le.height,ge,Le.data):t.compressedTexImage2D(n.TEXTURE_2D,Y,Ne,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?N&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,Le.width,Le.height,ge,Ee,Le.data):t.texImage2D(n.TEXTURE_2D,Y,Ne,Le.width,Le.height,0,ge,Ee,Le.data)}else if(T.isDataArrayTexture)if(Ie){if(Ke&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,Ne,te.width,te.height,te.depth),N)if(T.layerUpdates.size>0){const Y=uf(te.width,te.height,T.format,T.type);for(const se of T.layerUpdates){const Me=te.data.subarray(se*Y/te.data.BYTES_PER_ELEMENT,(se+1)*Y/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,se,te.width,te.height,1,ge,Ee,Me)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ge,Ee,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ne,te.width,te.height,te.depth,0,ge,Ee,te.data);else if(T.isData3DTexture)Ie?(Ke&&t.texStorage3D(n.TEXTURE_3D,Se,Ne,te.width,te.height,te.depth),N&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ge,Ee,te.data)):t.texImage3D(n.TEXTURE_3D,0,Ne,te.width,te.height,te.depth,0,ge,Ee,te.data);else if(T.isFramebufferTexture){if(Ke)if(Ie)t.texStorage2D(n.TEXTURE_2D,Se,Ne,te.width,te.height);else{let Y=te.width,se=te.height;for(let Me=0;Me<Se;Me++)t.texImage2D(n.TEXTURE_2D,Me,Ne,Y,se,0,ge,Ee,null),Y>>=1,se>>=1}}else if(_e.length>0){if(Ie&&Ke){const Y=Ve(_e[0]);t.texStorage2D(n.TEXTURE_2D,Se,Ne,Y.width,Y.height)}for(let Y=0,se=_e.length;Y<se;Y++)Le=_e[Y],Ie?N&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,ge,Ee,Le):t.texImage2D(n.TEXTURE_2D,Y,Ne,ge,Ee,Le);T.generateMipmaps=!1}else if(Ie){if(Ke){const Y=Ve(te);t.texStorage2D(n.TEXTURE_2D,Se,Ne,Y.width,Y.height)}N&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,Ee,te)}else t.texImage2D(n.TEXTURE_2D,0,Ne,ge,Ee,te);v(T)&&m(pe),Be.__version=le.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function oe(P,T,q){if(T.image.length!==6)return;const pe=Ae(P,T),ve=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+q);const le=i.get(ve);if(ve.version!==le.__version||pe===!0){t.activeTexture(n.TEXTURE0+q);const Be=gt.getPrimaries(gt.workingColorSpace),ke=T.colorSpace===lr?null:gt.getPrimaries(T.colorSpace),he=T.colorSpace===lr||Be===ke?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);const $=T.isCompressedTexture||T.image[0].isCompressedTexture,te=T.image[0]&&T.image[0].isDataTexture,ge=[];for(let se=0;se<6;se++)!$&&!te?ge[se]=x(T.image[se],!0,r.maxCubemapSize):ge[se]=te?T.image[se].image:T.image[se],ge[se]=at(T,ge[se]);const Ee=ge[0],Ne=s.convert(T.format,T.colorSpace),Le=s.convert(T.type),_e=w(T.internalFormat,Ne,Le,T.colorSpace),Ie=T.isVideoTexture!==!0,Ke=le.__version===void 0||pe===!0,N=ve.dataReady;let Se=U(T,Ee);re(n.TEXTURE_CUBE_MAP,T);let Y;if($){Ie&&Ke&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,_e,Ee.width,Ee.height);for(let se=0;se<6;se++){Y=ge[se].mipmaps;for(let Me=0;Me<Y.length;Me++){const Re=Y[Me];T.format!==Kn?Ne!==null?Ie?N&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Me,0,0,Re.width,Re.height,Ne,Re.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Me,_e,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Me,0,0,Re.width,Re.height,Ne,Le,Re.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Me,_e,Re.width,Re.height,0,Ne,Le,Re.data)}}}else{if(Y=T.mipmaps,Ie&&Ke){Y.length>0&&Se++;const se=Ve(ge[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,_e,se.width,se.height)}for(let se=0;se<6;se++)if(te){Ie?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,ge[se].width,ge[se].height,Ne,Le,ge[se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,_e,ge[se].width,ge[se].height,0,Ne,Le,ge[se].data);for(let Me=0;Me<Y.length;Me++){const Qe=Y[Me].image[se].image;Ie?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Me+1,0,0,Qe.width,Qe.height,Ne,Le,Qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Me+1,_e,Qe.width,Qe.height,0,Ne,Le,Qe.data)}}else{Ie?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Ne,Le,ge[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,_e,Ne,Le,ge[se]);for(let Me=0;Me<Y.length;Me++){const Re=Y[Me];Ie?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Me+1,0,0,Ne,Le,Re.image[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Me+1,_e,Ne,Le,Re.image[se])}}}v(T)&&m(n.TEXTURE_CUBE_MAP),le.__version=ve.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Ce(P,T,q,pe,ve,le){const Be=s.convert(q.format,q.colorSpace),ke=s.convert(q.type),he=w(q.internalFormat,Be,ke,q.colorSpace),$=i.get(T),te=i.get(q);if(te.__renderTarget=T,!$.__hasExternalTextures){const ge=Math.max(1,T.width>>le),Ee=Math.max(1,T.height>>le);ve===n.TEXTURE_3D||ve===n.TEXTURE_2D_ARRAY?t.texImage3D(ve,le,he,ge,Ee,T.depth,0,Be,ke,null):t.texImage2D(ve,le,he,ge,Ee,0,Be,ke,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),Ze(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,ve,te.__webglTexture,0,qe(T)):(ve===n.TEXTURE_2D||ve>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,pe,ve,te.__webglTexture,le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(P,T,q){if(n.bindRenderbuffer(n.RENDERBUFFER,P),T.depthBuffer){const pe=T.depthTexture,ve=pe&&pe.isDepthTexture?pe.type:null,le=S(T.stencilBuffer,ve),Be=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ke=qe(T);Ze(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ke,le,T.width,T.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,ke,le,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,le,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Be,n.RENDERBUFFER,P)}else{const pe=T.textures;for(let ve=0;ve<pe.length;ve++){const le=pe[ve],Be=s.convert(le.format,le.colorSpace),ke=s.convert(le.type),he=w(le.internalFormat,Be,ke,le.colorSpace),$=qe(T);q&&Ze(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,$,he,T.width,T.height):Ze(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$,he,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,he,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function we(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const pe=i.get(T.depthTexture);pe.__renderTarget=T,(!pe.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),O(T.depthTexture,0);const ve=pe.__webglTexture,le=qe(T);if(T.depthTexture.format===Us)Ze(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ve,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ve,0);else if(T.depthTexture.format===Ys)Ze(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ve,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ve,0);else throw new Error("Unknown depthTexture format")}function De(P){const T=i.get(P),q=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const pe=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),pe){const ve=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,pe.removeEventListener("dispose",ve)};pe.addEventListener("dispose",ve),T.__depthDisposeCallback=ve}T.__boundDepthTexture=pe}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");we(T.__webglFramebuffer,P)}else if(q){T.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[pe]),T.__webglDepthbuffer[pe]===void 0)T.__webglDepthbuffer[pe]=n.createRenderbuffer(),ce(T.__webglDepthbuffer[pe],P,!1);else{const ve=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=T.__webglDepthbuffer[pe];n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,le)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ce(T.__webglDepthbuffer,P,!1);else{const pe=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ve),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,ve)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function He(P,T,q){const pe=i.get(P);T!==void 0&&Ce(pe.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&De(P)}function be(P){const T=P.texture,q=i.get(P),pe=i.get(T);P.addEventListener("dispose",D);const ve=P.textures,le=P.isWebGLCubeRenderTarget===!0,Be=ve.length>1;if(Be||(pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture()),pe.__version=T.version,a.memory.textures++),le){q.__webglFramebuffer=[];for(let ke=0;ke<6;ke++)if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer[ke]=[];for(let he=0;he<T.mipmaps.length;he++)q.__webglFramebuffer[ke][he]=n.createFramebuffer()}else q.__webglFramebuffer[ke]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer=[];for(let ke=0;ke<T.mipmaps.length;ke++)q.__webglFramebuffer[ke]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Be)for(let ke=0,he=ve.length;ke<he;ke++){const $=i.get(ve[ke]);$.__webglTexture===void 0&&($.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&Ze(P)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ke=0;ke<ve.length;ke++){const he=ve[ke];q.__webglColorRenderbuffer[ke]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[ke]);const $=s.convert(he.format,he.colorSpace),te=s.convert(he.type),ge=w(he.internalFormat,$,te,he.colorSpace,P.isXRRenderTarget===!0),Ee=qe(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee,ge,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.RENDERBUFFER,q.__webglColorRenderbuffer[ke])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),ce(q.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(le){t.bindTexture(n.TEXTURE_CUBE_MAP,pe.__webglTexture),re(n.TEXTURE_CUBE_MAP,T);for(let ke=0;ke<6;ke++)if(T.mipmaps&&T.mipmaps.length>0)for(let he=0;he<T.mipmaps.length;he++)Ce(q.__webglFramebuffer[ke][he],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,he);else Ce(q.__webglFramebuffer[ke],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0);v(T)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Be){for(let ke=0,he=ve.length;ke<he;ke++){const $=ve[ke],te=i.get($);t.bindTexture(n.TEXTURE_2D,te.__webglTexture),re(n.TEXTURE_2D,$),Ce(q.__webglFramebuffer,P,$,n.COLOR_ATTACHMENT0+ke,n.TEXTURE_2D,0),v($)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let ke=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ke=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ke,pe.__webglTexture),re(ke,T),T.mipmaps&&T.mipmaps.length>0)for(let he=0;he<T.mipmaps.length;he++)Ce(q.__webglFramebuffer[he],P,T,n.COLOR_ATTACHMENT0,ke,he);else Ce(q.__webglFramebuffer,P,T,n.COLOR_ATTACHMENT0,ke,0);v(T)&&m(ke),t.unbindTexture()}P.depthBuffer&&De(P)}function ye(P){const T=P.textures;for(let q=0,pe=T.length;q<pe;q++){const ve=T[q];if(v(ve)){const le=E(P),Be=i.get(ve).__webglTexture;t.bindTexture(le,Be),m(le),t.unbindTexture()}}}const ze=[],F=[];function tt(P){if(P.samples>0){if(Ze(P)===!1){const T=P.textures,q=P.width,pe=P.height;let ve=n.COLOR_BUFFER_BIT;const le=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Be=i.get(P),ke=T.length>1;if(ke)for(let he=0;he<T.length;he++)t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let he=0;he<T.length;he++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ve|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ve|=n.STENCIL_BUFFER_BIT)),ke){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Be.__webglColorRenderbuffer[he]);const $=i.get(T[he]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,$,0)}n.blitFramebuffer(0,0,q,pe,0,0,q,pe,ve,n.NEAREST),l===!0&&(ze.length=0,F.length=0,ze.push(n.COLOR_ATTACHMENT0+he),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ze.push(le),F.push(le),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,F)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ze))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ke)for(let he=0;he<T.length;he++){t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,Be.__webglColorRenderbuffer[he]);const $=i.get(T[he]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,$,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const T=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function qe(P){return Math.min(r.maxSamples,P.samples)}function Ze(P){const T=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Xe(P){const T=a.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function at(P,T){const q=P.colorSpace,pe=P.format,ve=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==Qs&&q!==lr&&(gt.getTransfer(q)===Et?(pe!==Kn||ve!==$i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),T}function Ve(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=H,this.setTexture2D=O,this.setTexture2DArray=G,this.setTexture3D=Q,this.setTextureCube=X,this.rebindTextures=He,this.setupRenderTarget=be,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=Ze}function GS(n,e){function t(i,r=lr){let s;const a=gt.getTransfer(r);if(i===$i)return n.UNSIGNED_BYTE;if(i===md)return n.UNSIGNED_SHORT_4_4_4_4;if(i===vd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===vm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===pm)return n.BYTE;if(i===mm)return n.SHORT;if(i===Na)return n.UNSIGNED_SHORT;if(i===pd)return n.INT;if(i===Sr)return n.UNSIGNED_INT;if(i===li)return n.FLOAT;if(i===Qr)return n.HALF_FLOAT;if(i===gm)return n.ALPHA;if(i===_m)return n.RGB;if(i===Kn)return n.RGBA;if(i===xm)return n.LUMINANCE;if(i===bm)return n.LUMINANCE_ALPHA;if(i===Us)return n.DEPTH_COMPONENT;if(i===Ys)return n.DEPTH_STENCIL;if(i===gd)return n.RED;if(i===_d)return n.RED_INTEGER;if(i===ym)return n.RG;if(i===xd)return n.RG_INTEGER;if(i===bd)return n.RGBA_INTEGER;if(i===Uo||i===Io||i===Oo||i===Fo)if(a===Et)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Uo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Oo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Uo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Io)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Oo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===uu||i===du||i===hu||i===fu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===uu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===du)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===hu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===pu||i===mu||i===vu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===pu||i===mu)return a===Et?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===vu)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===gu||i===_u||i===xu||i===bu||i===yu||i===Mu||i===Su||i===wu||i===Eu||i===Tu||i===Au||i===Cu||i===Ru||i===Pu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===gu)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_u)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===xu)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===bu)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yu)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Mu)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Su)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===wu)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Eu)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Tu)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Au)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Cu)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ru)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Pu)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zo||i===Du||i===Lu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===zo)return a===Et?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Du)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Lu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Mm||i===ku||i===Nu||i===Uu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===zo)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ku)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Uu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===qs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class WS extends En{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class As extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const XS={type:"move"};class pc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new As,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new As,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new As,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const v=t.getJointPose(x,i),m=this._getHandJoint(c,x);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,_=.005;c.inputState.pinching&&f>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(XS)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new As;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const jS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$S=`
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

}`;class qS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new _n,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Jn({vertexShader:jS,fragmentShader:$S,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ht(new Wa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class YS extends es{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,f=null,p=null,_=null;const x=new qS,v=t.getContextAttributes();let m=null,E=null;const w=[],S=[],U=new $e;let L=null;const D=new En;D.viewport=new Ft;const I=new En;I.viewport=new Ft;const b=[D,I],M=new WS;let C=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let oe=w[ee];return oe===void 0&&(oe=new pc,w[ee]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(ee){let oe=w[ee];return oe===void 0&&(oe=new pc,w[ee]=oe),oe.getGripSpace()},this.getHand=function(ee){let oe=w[ee];return oe===void 0&&(oe=new pc,w[ee]=oe),oe.getHandSpace()};function V(ee){const oe=S.indexOf(ee.inputSource);if(oe===-1)return;const Ce=w[oe];Ce!==void 0&&(Ce.update(ee.inputSource,ee.frame,c||a),Ce.dispatchEvent({type:ee.type,data:ee.inputSource}))}function k(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",O);for(let ee=0;ee<w.length;ee++){const oe=S[ee];oe!==null&&(S[ee]=null,w[ee].disconnect(oe))}C=null,H=null,x.reset(),e.setRenderTarget(m),p=null,f=null,d=null,r=null,E=null,Ae.stop(),i.isPresenting=!1,e.setPixelRatio(L),e.setSize(U.width,U.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){s=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(ee){if(r=ee,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",k),r.addEventListener("inputsourceschange",O),v.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(U),r.renderState.layers===void 0){const oe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,oe),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new wi(p.framebufferWidth,p.framebufferHeight,{format:Kn,type:$i,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let oe=null,Ce=null,ce=null;v.depth&&(ce=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=v.stencil?Ys:Us,Ce=v.stencil?qs:Sr);const we={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:s};d=new XRWebGLBinding(r,t),f=d.createProjectionLayer(we),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),E=new wi(f.textureWidth,f.textureHeight,{format:Kn,type:$i,depthTexture:new Td(f.textureWidth,f.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Ae.setContext(r),Ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function O(ee){for(let oe=0;oe<ee.removed.length;oe++){const Ce=ee.removed[oe],ce=S.indexOf(Ce);ce>=0&&(S[ce]=null,w[ce].disconnect(Ce))}for(let oe=0;oe<ee.added.length;oe++){const Ce=ee.added[oe];let ce=S.indexOf(Ce);if(ce===-1){for(let De=0;De<w.length;De++)if(De>=S.length){S.push(Ce),ce=De;break}else if(S[De]===null){S[De]=Ce,ce=De;break}if(ce===-1)break}const we=w[ce];we&&we.connect(Ce)}}const G=new z,Q=new z;function X(ee,oe,Ce){G.setFromMatrixPosition(oe.matrixWorld),Q.setFromMatrixPosition(Ce.matrixWorld);const ce=G.distanceTo(Q),we=oe.projectionMatrix.elements,De=Ce.projectionMatrix.elements,He=we[14]/(we[10]-1),be=we[14]/(we[10]+1),ye=(we[9]+1)/we[5],ze=(we[9]-1)/we[5],F=(we[8]-1)/we[0],tt=(De[8]+1)/De[0],qe=He*F,Ze=He*tt,Xe=ce/(-F+tt),at=Xe*-F;if(oe.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(at),ee.translateZ(Xe),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),we[10]===-1)ee.projectionMatrix.copy(oe.projectionMatrix),ee.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{const Ve=He+Xe,P=be+Xe,T=qe-at,q=Ze+(ce-at),pe=ye*be/P*Ve,ve=ze*be/P*Ve;ee.projectionMatrix.makePerspective(T,q,pe,ve,Ve,P),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function de(ee,oe){oe===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(oe.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;let oe=ee.near,Ce=ee.far;x.texture!==null&&(x.depthNear>0&&(oe=x.depthNear),x.depthFar>0&&(Ce=x.depthFar)),M.near=I.near=D.near=oe,M.far=I.far=D.far=Ce,(C!==M.near||H!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,H=M.far),D.layers.mask=ee.layers.mask|2,I.layers.mask=ee.layers.mask|4,M.layers.mask=D.layers.mask|I.layers.mask;const ce=ee.parent,we=M.cameras;de(M,ce);for(let De=0;De<we.length;De++)de(we[De],ce);we.length===2?X(M,D,I):M.projectionMatrix.copy(D.projectionMatrix),ue(ee,M,ce)};function ue(ee,oe,Ce){Ce===null?ee.matrix.copy(oe.matrixWorld):(ee.matrix.copy(Ce.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(oe.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(oe.projectionMatrix),ee.projectionMatrixInverse.copy(oe.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Ua*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(ee){l=ee,f!==null&&(f.fixedFoveation=ee),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ee)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let W=null;function re(ee,oe){if(u=oe.getViewerPose(c||a),_=oe,u!==null){const Ce=u.views;p!==null&&(e.setRenderTargetFramebuffer(E,p.framebuffer),e.setRenderTarget(E));let ce=!1;Ce.length!==M.cameras.length&&(M.cameras.length=0,ce=!0);for(let De=0;De<Ce.length;De++){const He=Ce[De];let be=null;if(p!==null)be=p.getViewport(He);else{const ze=d.getViewSubImage(f,He);be=ze.viewport,De===0&&(e.setRenderTargetTextures(E,ze.colorTexture,f.ignoreDepthValues?void 0:ze.depthStencilTexture),e.setRenderTarget(E))}let ye=b[De];ye===void 0&&(ye=new En,ye.layers.enable(De),ye.viewport=new Ft,b[De]=ye),ye.matrix.fromArray(He.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(He.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(be.x,be.y,be.width,be.height),De===0&&(M.matrix.copy(ye.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ce===!0&&M.cameras.push(ye)}const we=r.enabledFeatures;if(we&&we.includes("depth-sensing")){const De=d.getDepthInformation(Ce[0]);De&&De.isValid&&De.texture&&x.init(e,De,r.renderState)}}for(let Ce=0;Ce<w.length;Ce++){const ce=S[Ce],we=w[Ce];ce!==null&&we!==void 0&&we.update(ce,oe,c||a)}W&&W(ee,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),_=null}const Ae=new Nm;Ae.setAnimationLoop(re),this.setAnimationLoop=function(ee){W=ee},this.dispose=function(){}}}const kr=new qi,KS=new Rt;function ZS(n,e){function t(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function i(v,m){m.color.getRGB(v.fogColor.value,Dm(n)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function r(v,m,E,w,S){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(v,m):m.isMeshToonMaterial?(s(v,m),d(v,m)):m.isMeshPhongMaterial?(s(v,m),u(v,m)):m.isMeshStandardMaterial?(s(v,m),f(v,m),m.isMeshPhysicalMaterial&&p(v,m,S)):m.isMeshMatcapMaterial?(s(v,m),_(v,m)):m.isMeshDepthMaterial?s(v,m):m.isMeshDistanceMaterial?(s(v,m),x(v,m)):m.isMeshNormalMaterial?s(v,m):m.isLineBasicMaterial?(a(v,m),m.isLineDashedMaterial&&o(v,m)):m.isPointsMaterial?l(v,m,E,w):m.isSpriteMaterial?c(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,t(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===gn&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,t(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===gn&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,t(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,t(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);const E=e.get(m),w=E.envMap,S=E.envMapRotation;w&&(v.envMap.value=w,kr.copy(S),kr.x*=-1,kr.y*=-1,kr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(kr.y*=-1,kr.z*=-1),v.envMapRotation.value.setFromMatrix4(KS.makeRotationFromEuler(kr)),v.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap&&(v.lightMap.value=m.lightMap,v.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,v.lightMapTransform)),m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,v.aoMapTransform))}function a(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform))}function o(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function l(v,m,E,w){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*E,v.scale.value=w*.5,m.map&&(v.map.value=m.map,t(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function c(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function u(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function d(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function f(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,v.roughnessMapTransform)),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function p(v,m,E){v.ior.value=m.ior,m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===gn&&v.clearcoatNormalScale.value.negate())),m.dispersion>0&&(v.dispersion.value=m.dispersion),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=E.texture,v.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,v.specularIntensityMapTransform))}function _(v,m){m.matcap&&(v.matcap.value=m.matcap)}function x(v,m){const E=e.get(m).light;v.referencePosition.value.setFromMatrixPosition(E.matrixWorld),v.nearDistance.value=E.shadow.camera.near,v.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function JS(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,w){const S=w.program;i.uniformBlockBinding(E,S)}function c(E,w){let S=r[E.id];S===void 0&&(_(E),S=u(E),r[E.id]=S,E.addEventListener("dispose",v));const U=w.program;i.updateUBOMapping(E,U);const L=e.render.frame;s[E.id]!==L&&(f(E),s[E.id]=L)}function u(E){const w=d();E.__bindingPointIndex=w;const S=n.createBuffer(),U=E.__size,L=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,U,L),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,S),S}function d(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){const w=r[E.id],S=E.uniforms,U=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let L=0,D=S.length;L<D;L++){const I=Array.isArray(S[L])?S[L]:[S[L]];for(let b=0,M=I.length;b<M;b++){const C=I[b];if(p(C,L,b,U)===!0){const H=C.__offset,V=Array.isArray(C.value)?C.value:[C.value];let k=0;for(let O=0;O<V.length;O++){const G=V[O],Q=x(G);typeof G=="number"||typeof G=="boolean"?(C.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,H+k,C.__data)):G.isMatrix3?(C.__data[0]=G.elements[0],C.__data[1]=G.elements[1],C.__data[2]=G.elements[2],C.__data[3]=0,C.__data[4]=G.elements[3],C.__data[5]=G.elements[4],C.__data[6]=G.elements[5],C.__data[7]=0,C.__data[8]=G.elements[6],C.__data[9]=G.elements[7],C.__data[10]=G.elements[8],C.__data[11]=0):(G.toArray(C.__data,k),k+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(E,w,S,U){const L=E.value,D=w+"_"+S;if(U[D]===void 0)return typeof L=="number"||typeof L=="boolean"?U[D]=L:U[D]=L.clone(),!0;{const I=U[D];if(typeof L=="number"||typeof L=="boolean"){if(I!==L)return U[D]=L,!0}else if(I.equals(L)===!1)return I.copy(L),!0}return!1}function _(E){const w=E.uniforms;let S=0;const U=16;for(let D=0,I=w.length;D<I;D++){const b=Array.isArray(w[D])?w[D]:[w[D]];for(let M=0,C=b.length;M<C;M++){const H=b[M],V=Array.isArray(H.value)?H.value:[H.value];for(let k=0,O=V.length;k<O;k++){const G=V[k],Q=x(G),X=S%U,de=X%Q.boundary,ue=X+de;S+=de,ue!==0&&U-ue<Q.storage&&(S+=U-ue),H.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=S,S+=Q.storage}}}const L=S%U;return L>0&&(S+=U-L),E.__size=S,E.__cache={},this}function x(E){const w={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(w.boundary=4,w.storage=4):E.isVector2?(w.boundary=8,w.storage=8):E.isVector3||E.isColor?(w.boundary=16,w.storage=12):E.isVector4?(w.boundary=16,w.storage=16):E.isMatrix3?(w.boundary=48,w.storage=48):E.isMatrix4?(w.boundary=64,w.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),w}function v(E){const w=E.target;w.removeEventListener("dispose",v);const S=a.indexOf(w.__bindingPointIndex);a.splice(S,1),n.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function m(){for(const E in r)n.deleteBuffer(r[E]);a=[],r={},s={}}return{bind:l,update:c,dispose:m}}class QS{constructor(e={}){const{canvas:t=H0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const _=new Uint32Array(4),x=new Int32Array(4);let v=null,m=null;const E=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Un,this.toneMapping=_r,this.toneMappingExposure=1;const S=this;let U=!1,L=0,D=0,I=null,b=-1,M=null;const C=new Ft,H=new Ft;let V=null;const k=new mt(0);let O=0,G=t.width,Q=t.height,X=1,de=null,ue=null;const W=new Ft(0,0,G,Q),re=new Ft(0,0,G,Q);let Ae=!1;const ee=new wd;let oe=!1,Ce=!1;const ce=new Rt,we=new Rt,De=new z,He=new Ft,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ye=!1;function ze(){return I===null?X:1}let F=i;function tt(y,B){return t.getContext(y,B)}try{const y={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${fd}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",Re,!1),F===null){const B="webgl2";if(F=tt(B,y),F===null)throw tt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let qe,Ze,Xe,at,Ve,P,T,q,pe,ve,le,Be,ke,he,$,te,ge,Ee,Ne,Le,_e,Ie,Ke,N;function Se(){qe=new rM(F),qe.init(),Ie=new GS(F,qe),Ze=new Jy(F,qe,e,Ie),Xe=new BS(F,qe),Ze.reverseDepthBuffer&&f&&Xe.buffers.depth.setReversed(!0),at=new oM(F),Ve=new ES,P=new VS(F,qe,Xe,Ve,Ze,Ie,at),T=new eM(S),q=new iM(S),pe=new px(F),Ke=new Ky(F,pe),ve=new sM(F,pe,at,Ke),le=new cM(F,ve,pe,at),Ne=new lM(F,Ze,P),te=new Qy(Ve),Be=new wS(S,T,q,qe,Ze,Ke,te),ke=new ZS(S,Ve),he=new AS,$=new kS(qe),Ee=new Yy(S,T,q,Xe,le,p,l),ge=new FS(S,le,Ze),N=new JS(F,at,Ze,Xe),Le=new Zy(F,qe,at),_e=new aM(F,qe,at),at.programs=Be.programs,S.capabilities=Ze,S.extensions=qe,S.properties=Ve,S.renderLists=he,S.shadowMap=ge,S.state=Xe,S.info=at}Se();const Y=new YS(S,F);this.xr=Y,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const y=qe.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=qe.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(y){y!==void 0&&(X=y,this.setSize(G,Q,!1))},this.getSize=function(y){return y.set(G,Q)},this.setSize=function(y,B,K=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=y,Q=B,t.width=Math.floor(y*X),t.height=Math.floor(B*X),K===!0&&(t.style.width=y+"px",t.style.height=B+"px"),this.setViewport(0,0,y,B)},this.getDrawingBufferSize=function(y){return y.set(G*X,Q*X).floor()},this.setDrawingBufferSize=function(y,B,K){G=y,Q=B,X=K,t.width=Math.floor(y*K),t.height=Math.floor(B*K),this.setViewport(0,0,y,B)},this.getCurrentViewport=function(y){return y.copy(C)},this.getViewport=function(y){return y.copy(W)},this.setViewport=function(y,B,K,ie){y.isVector4?W.set(y.x,y.y,y.z,y.w):W.set(y,B,K,ie),Xe.viewport(C.copy(W).multiplyScalar(X).round())},this.getScissor=function(y){return y.copy(re)},this.setScissor=function(y,B,K,ie){y.isVector4?re.set(y.x,y.y,y.z,y.w):re.set(y,B,K,ie),Xe.scissor(H.copy(re).multiplyScalar(X).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(y){Xe.setScissorTest(Ae=y)},this.setOpaqueSort=function(y){de=y},this.setTransparentSort=function(y){ue=y},this.getClearColor=function(y){return y.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor.apply(Ee,arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha.apply(Ee,arguments)},this.clear=function(y=!0,B=!0,K=!0){let ie=0;if(y){let j=!1;if(I!==null){const Pe=I.texture.format;j=Pe===bd||Pe===xd||Pe===_d}if(j){const Pe=I.texture.type,Ue=Pe===$i||Pe===Sr||Pe===Na||Pe===qs||Pe===md||Pe===vd,je=Ee.getClearColor(),Ge=Ee.getClearAlpha(),et=je.r,rt=je.g,Fe=je.b;Ue?(_[0]=et,_[1]=rt,_[2]=Fe,_[3]=Ge,F.clearBufferuiv(F.COLOR,0,_)):(x[0]=et,x[1]=rt,x[2]=Fe,x[3]=Ge,F.clearBufferiv(F.COLOR,0,x))}else ie|=F.COLOR_BUFFER_BIT}B&&(ie|=F.DEPTH_BUFFER_BIT),K&&(ie|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),he.dispose(),$.dispose(),Ve.dispose(),T.dispose(),q.dispose(),le.dispose(),Ke.dispose(),N.dispose(),Be.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",fi),Y.removeEventListener("sessionend",pi),Wt.stop()};function se(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const y=at.autoReset,B=ge.enabled,K=ge.autoUpdate,ie=ge.needsUpdate,j=ge.type;Se(),at.autoReset=y,ge.enabled=B,ge.autoUpdate=K,ge.needsUpdate=ie,ge.type=j}function Re(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Qe(y){const B=y.target;B.removeEventListener("dispose",Qe),ot(B)}function ot(y){ut(y),Ve.remove(y)}function ut(y){const B=Ve.get(y).programs;B!==void 0&&(B.forEach(function(K){Be.releaseProgram(K)}),y.isShaderMaterial&&Be.releaseShaderCache(y))}this.renderBufferDirect=function(y,B,K,ie,j,Pe){B===null&&(B=be);const Ue=j.isMesh&&j.matrixWorld.determinant()<0,je=qa(y,B,K,ie,j);Xe.setMaterial(ie,Ue);let Ge=K.index,et=1;if(ie.wireframe===!0){if(Ge=ve.getWireframeAttribute(K),Ge===void 0)return;et=2}const rt=K.drawRange,Fe=K.attributes.position;let lt=rt.start*et,wt=(rt.start+rt.count)*et;Pe!==null&&(lt=Math.max(lt,Pe.start*et),wt=Math.min(wt,(Pe.start+Pe.count)*et)),Ge!==null?(lt=Math.max(lt,0),wt=Math.min(wt,Ge.count)):Fe!=null&&(lt=Math.max(lt,0),wt=Math.min(wt,Fe.count));const Dt=wt-lt;if(Dt<0||Dt===1/0)return;Ke.setup(j,ie,je,K,Ge);let bn,bt=Le;if(Ge!==null&&(bn=pe.get(Ge),bt=_e,bt.setIndex(bn)),j.isMesh)ie.wireframe===!0?(Xe.setLineWidth(ie.wireframeLinewidth*ze()),bt.setMode(F.LINES)):bt.setMode(F.TRIANGLES);else if(j.isLine){let Je=ie.linewidth;Je===void 0&&(Je=1),Xe.setLineWidth(Je*ze()),j.isLineSegments?bt.setMode(F.LINES):j.isLineLoop?bt.setMode(F.LINE_LOOP):bt.setMode(F.LINE_STRIP)}else j.isPoints?bt.setMode(F.POINTS):j.isSprite&&bt.setMode(F.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)bt.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(qe.get("WEBGL_multi_draw"))bt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const Je=j._multiDrawStarts,ki=j._multiDrawCounts,yt=j._multiDrawCount,ti=Ge?pe.get(Ge).bytesPerElement:1,is=Ve.get(ie).currentProgram.getUniforms();for(let Rn=0;Rn<yt;Rn++)is.setValue(F,"_gl_DrawID",Rn),bt.render(Je[Rn]/ti,ki[Rn])}else if(j.isInstancedMesh)bt.renderInstances(lt,Dt,j.count);else if(K.isInstancedBufferGeometry){const Je=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,ki=Math.min(K.instanceCount,Je);bt.renderInstances(lt,Dt,ki)}else bt.render(lt,Dt)};function it(y,B,K){y.transparent===!0&&y.side===ai&&y.forceSinglePass===!1?(y.side=gn,y.needsUpdate=!0,Li(y,B,K),y.side=ji,y.needsUpdate=!0,Li(y,B,K),y.side=ai):Li(y,B,K)}this.compile=function(y,B,K=null){K===null&&(K=y),m=$.get(K),m.init(B),w.push(m),K.traverseVisible(function(j){j.isLight&&j.layers.test(B.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))}),y!==K&&y.traverseVisible(function(j){j.isLight&&j.layers.test(B.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))}),m.setupLights();const ie=new Set;return y.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const Pe=j.material;if(Pe)if(Array.isArray(Pe))for(let Ue=0;Ue<Pe.length;Ue++){const je=Pe[Ue];it(je,K,j),ie.add(je)}else it(Pe,K,j),ie.add(Pe)}),w.pop(),m=null,ie},this.compileAsync=function(y,B,K=null){const ie=this.compile(y,B,K);return new Promise(j=>{function Pe(){if(ie.forEach(function(Ue){Ve.get(Ue).currentProgram.isReady()&&ie.delete(Ue)}),ie.size===0){j(y);return}setTimeout(Pe,10)}qe.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Pt=null;function Nt(y){Pt&&Pt(y)}function fi(){Wt.stop()}function pi(){Wt.start()}const Wt=new Nm;Wt.setAnimationLoop(Nt),typeof self<"u"&&Wt.setContext(self),this.setAnimationLoop=function(y){Pt=y,Y.setAnimationLoop(y),y===null?Wt.stop():Wt.start()},Y.addEventListener("sessionstart",fi),Y.addEventListener("sessionend",pi),this.render=function(y,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(B),B=Y.getCamera()),y.isScene===!0&&y.onBeforeRender(S,y,B,I),m=$.get(y,w.length),m.init(B),w.push(m),we.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),ee.setFromProjectionMatrix(we),Ce=this.localClippingEnabled,oe=te.init(this.clippingPlanes,Ce),v=he.get(y,E.length),v.init(),E.push(v),Y.enabled===!0&&Y.isPresenting===!0){const Pe=S.xr.getDepthSensingMesh();Pe!==null&&Ri(Pe,B,-1/0,S.sortObjects)}Ri(y,B,0,S.sortObjects),v.finish(),S.sortObjects===!0&&v.sort(de,ue),ye=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,ye&&Ee.addToRenderList(v,y),this.info.render.frame++,oe===!0&&te.beginShadows();const K=m.state.shadowsArray;ge.render(K,y,B),oe===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset();const ie=v.opaque,j=v.transmissive;if(m.setupLights(),B.isArrayCamera){const Pe=B.cameras;if(j.length>0)for(let Ue=0,je=Pe.length;Ue<je;Ue++){const Ge=Pe[Ue];zn(ie,j,y,Ge)}ye&&Ee.render(y);for(let Ue=0,je=Pe.length;Ue<je;Ue++){const Ge=Pe[Ue];Pi(v,y,Ge,Ge.viewport)}}else j.length>0&&zn(ie,j,y,B),ye&&Ee.render(y),Pi(v,y,B);I!==null&&(P.updateMultisampleRenderTarget(I),P.updateRenderTargetMipmap(I)),y.isScene===!0&&y.onAfterRender(S,y,B),Ke.resetDefaultState(),b=-1,M=null,w.pop(),w.length>0?(m=w[w.length-1],oe===!0&&te.setGlobalState(S.clippingPlanes,m.state.camera)):m=null,E.pop(),E.length>0?v=E[E.length-1]:v=null};function Ri(y,B,K,ie){if(y.visible===!1)return;if(y.layers.test(B.layers)){if(y.isGroup)K=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(B);else if(y.isLight)m.pushLight(y),y.castShadow&&m.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||ee.intersectsSprite(y)){ie&&He.setFromMatrixPosition(y.matrixWorld).applyMatrix4(we);const Ue=le.update(y),je=y.material;je.visible&&v.push(y,Ue,je,K,He.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||ee.intersectsObject(y))){const Ue=le.update(y),je=y.material;if(ie&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),He.copy(y.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),He.copy(Ue.boundingSphere.center)),He.applyMatrix4(y.matrixWorld).applyMatrix4(we)),Array.isArray(je)){const Ge=Ue.groups;for(let et=0,rt=Ge.length;et<rt;et++){const Fe=Ge[et],lt=je[Fe.materialIndex];lt&&lt.visible&&v.push(y,Ue,lt,K,He.z,Fe)}}else je.visible&&v.push(y,Ue,je,K,He.z,null)}}const Pe=y.children;for(let Ue=0,je=Pe.length;Ue<je;Ue++)Ri(Pe[Ue],B,K,ie)}function Pi(y,B,K,ie){const j=y.opaque,Pe=y.transmissive,Ue=y.transparent;m.setupLightsView(K),oe===!0&&te.setGlobalState(S.clippingPlanes,K),ie&&Xe.viewport(C.copy(ie)),j.length>0&&Di(j,B,K),Pe.length>0&&Di(Pe,B,K),Ue.length>0&&Di(Ue,B,K),Xe.buffers.depth.setTest(!0),Xe.buffers.depth.setMask(!0),Xe.buffers.color.setMask(!0),Xe.setPolygonOffset(!1)}function zn(y,B,K,ie){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ie.id]===void 0&&(m.state.transmissionRenderTarget[ie.id]=new wi(1,1,{generateMipmaps:!0,type:qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float")?Qr:$i,minFilter:jr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));const Pe=m.state.transmissionRenderTarget[ie.id],Ue=ie.viewport||C;Pe.setSize(Ue.z,Ue.w);const je=S.getRenderTarget();S.setRenderTarget(Pe),S.getClearColor(k),O=S.getClearAlpha(),O<1&&S.setClearColor(16777215,.5),S.clear(),ye&&Ee.render(K);const Ge=S.toneMapping;S.toneMapping=_r;const et=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),m.setupLightsView(ie),oe===!0&&te.setGlobalState(S.clippingPlanes,ie),Di(y,K,ie),P.updateMultisampleRenderTarget(Pe),P.updateRenderTargetMipmap(Pe),qe.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let Fe=0,lt=B.length;Fe<lt;Fe++){const wt=B[Fe],Dt=wt.object,bn=wt.geometry,bt=wt.material,Je=wt.group;if(bt.side===ai&&Dt.layers.test(ie.layers)){const ki=bt.side;bt.side=gn,bt.needsUpdate=!0,ts(Dt,K,ie,bn,bt,Je),bt.side=ki,bt.needsUpdate=!0,rt=!0}}rt===!0&&(P.updateMultisampleRenderTarget(Pe),P.updateRenderTargetMipmap(Pe))}S.setRenderTarget(je),S.setClearColor(k,O),et!==void 0&&(ie.viewport=et),S.toneMapping=Ge}function Di(y,B,K){const ie=B.isScene===!0?B.overrideMaterial:null;for(let j=0,Pe=y.length;j<Pe;j++){const Ue=y[j],je=Ue.object,Ge=Ue.geometry,et=ie===null?Ue.material:ie,rt=Ue.group;je.layers.test(K.layers)&&ts(je,B,K,Ge,et,rt)}}function ts(y,B,K,ie,j,Pe){y.onBeforeRender(S,B,K,ie,j,Pe),y.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),j.onBeforeRender(S,B,K,ie,y,Pe),j.transparent===!0&&j.side===ai&&j.forceSinglePass===!1?(j.side=gn,j.needsUpdate=!0,S.renderBufferDirect(K,B,ie,j,y,Pe),j.side=ji,j.needsUpdate=!0,S.renderBufferDirect(K,B,ie,j,y,Pe),j.side=ai):S.renderBufferDirect(K,B,ie,j,y,Pe),y.onAfterRender(S,B,K,ie,j,Pe)}function Li(y,B,K){B.isScene!==!0&&(B=be);const ie=Ve.get(y),j=m.state.lights,Pe=m.state.shadowsArray,Ue=j.state.version,je=Be.getParameters(y,j.state,Pe,B,K),Ge=Be.getProgramCacheKey(je);let et=ie.programs;ie.environment=y.isMeshStandardMaterial?B.environment:null,ie.fog=B.fog,ie.envMap=(y.isMeshStandardMaterial?q:T).get(y.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&y.envMap===null?B.environmentRotation:y.envMapRotation,et===void 0&&(y.addEventListener("dispose",Qe),et=new Map,ie.programs=et);let rt=et.get(Ge);if(rt!==void 0){if(ie.currentProgram===rt&&ie.lightsStateVersion===Ue)return ns(y,je),rt}else je.uniforms=Be.getUniforms(y),y.onBeforeCompile(je,S),rt=Be.acquireProgram(je,Ge),et.set(Ge,rt),ie.uniforms=je.uniforms;const Fe=ie.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Fe.clippingPlanes=te.uniform),ns(y,je),ie.needsLights=Pl(y),ie.lightsStateVersion=Ue,ie.needsLights&&(Fe.ambientLightColor.value=j.state.ambient,Fe.lightProbe.value=j.state.probe,Fe.directionalLights.value=j.state.directional,Fe.directionalLightShadows.value=j.state.directionalShadow,Fe.spotLights.value=j.state.spot,Fe.spotLightShadows.value=j.state.spotShadow,Fe.rectAreaLights.value=j.state.rectArea,Fe.ltc_1.value=j.state.rectAreaLTC1,Fe.ltc_2.value=j.state.rectAreaLTC2,Fe.pointLights.value=j.state.point,Fe.pointLightShadows.value=j.state.pointShadow,Fe.hemisphereLights.value=j.state.hemi,Fe.directionalShadowMap.value=j.state.directionalShadowMap,Fe.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Fe.spotShadowMap.value=j.state.spotShadowMap,Fe.spotLightMatrix.value=j.state.spotLightMatrix,Fe.spotLightMap.value=j.state.spotLightMap,Fe.pointShadowMap.value=j.state.pointShadowMap,Fe.pointShadowMatrix.value=j.state.pointShadowMatrix),ie.currentProgram=rt,ie.uniformsList=null,rt}function $a(y){if(y.uniformsList===null){const B=y.currentProgram.getUniforms();y.uniformsList=Bo.seqWithValue(B.seq,y.uniforms)}return y.uniformsList}function ns(y,B){const K=Ve.get(y);K.outputColorSpace=B.outputColorSpace,K.batching=B.batching,K.batchingColor=B.batchingColor,K.instancing=B.instancing,K.instancingColor=B.instancingColor,K.instancingMorph=B.instancingMorph,K.skinning=B.skinning,K.morphTargets=B.morphTargets,K.morphNormals=B.morphNormals,K.morphColors=B.morphColors,K.morphTargetsCount=B.morphTargetsCount,K.numClippingPlanes=B.numClippingPlanes,K.numIntersection=B.numClipIntersection,K.vertexAlphas=B.vertexAlphas,K.vertexTangents=B.vertexTangents,K.toneMapping=B.toneMapping}function qa(y,B,K,ie,j){B.isScene!==!0&&(B=be),P.resetTextureUnits();const Pe=B.fog,Ue=ie.isMeshStandardMaterial?B.environment:null,je=I===null?S.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Qs,Ge=(ie.isMeshStandardMaterial?q:T).get(ie.envMap||Ue),et=ie.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,rt=!!K.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Fe=!!K.morphAttributes.position,lt=!!K.morphAttributes.normal,wt=!!K.morphAttributes.color;let Dt=_r;ie.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Dt=S.toneMapping);const bn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,bt=bn!==void 0?bn.length:0,Je=Ve.get(ie),ki=m.state.lights;if(oe===!0&&(Ce===!0||y!==M)){const Bn=y===M&&ie.id===b;te.setState(ie,y,Bn)}let yt=!1;ie.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==ki.state.version||Je.outputColorSpace!==je||j.isBatchedMesh&&Je.batching===!1||!j.isBatchedMesh&&Je.batching===!0||j.isBatchedMesh&&Je.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Je.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Je.instancing===!1||!j.isInstancedMesh&&Je.instancing===!0||j.isSkinnedMesh&&Je.skinning===!1||!j.isSkinnedMesh&&Je.skinning===!0||j.isInstancedMesh&&Je.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Je.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Je.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Je.instancingMorph===!1&&j.morphTexture!==null||Je.envMap!==Ge||ie.fog===!0&&Je.fog!==Pe||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==te.numPlanes||Je.numIntersection!==te.numIntersection)||Je.vertexAlphas!==et||Je.vertexTangents!==rt||Je.morphTargets!==Fe||Je.morphNormals!==lt||Je.morphColors!==wt||Je.toneMapping!==Dt||Je.morphTargetsCount!==bt)&&(yt=!0):(yt=!0,Je.__version=ie.version);let ti=Je.currentProgram;yt===!0&&(ti=Li(ie,B,j));let is=!1,Rn=!1,ra=!1;const Lt=ti.getUniforms(),mi=Je.uniforms;if(Xe.useProgram(ti.program)&&(is=!0,Rn=!0,ra=!0),ie.id!==b&&(b=ie.id,Rn=!0),is||M!==y){Xe.buffers.depth.getReversed()?(ce.copy(y.projectionMatrix),G0(ce),W0(ce),Lt.setValue(F,"projectionMatrix",ce)):Lt.setValue(F,"projectionMatrix",y.projectionMatrix),Lt.setValue(F,"viewMatrix",y.matrixWorldInverse);const Ji=Lt.map.cameraPosition;Ji!==void 0&&Ji.setValue(F,De.setFromMatrixPosition(y.matrixWorld)),Ze.logarithmicDepthBuffer&&Lt.setValue(F,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Lt.setValue(F,"isOrthographic",y.isOrthographicCamera===!0),M!==y&&(M=y,Rn=!0,ra=!0)}if(j.isSkinnedMesh){Lt.setOptional(F,j,"bindMatrix"),Lt.setOptional(F,j,"bindMatrixInverse");const Bn=j.skeleton;Bn&&(Bn.boneTexture===null&&Bn.computeBoneTexture(),Lt.setValue(F,"boneTexture",Bn.boneTexture,P))}j.isBatchedMesh&&(Lt.setOptional(F,j,"batchingTexture"),Lt.setValue(F,"batchingTexture",j._matricesTexture,P),Lt.setOptional(F,j,"batchingIdTexture"),Lt.setValue(F,"batchingIdTexture",j._indirectTexture,P),Lt.setOptional(F,j,"batchingColorTexture"),j._colorsTexture!==null&&Lt.setValue(F,"batchingColorTexture",j._colorsTexture,P));const sa=K.morphAttributes;if((sa.position!==void 0||sa.normal!==void 0||sa.color!==void 0)&&Ne.update(j,K,ti),(Rn||Je.receiveShadow!==j.receiveShadow)&&(Je.receiveShadow=j.receiveShadow,Lt.setValue(F,"receiveShadow",j.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(mi.envMap.value=Ge,mi.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&B.environment!==null&&(mi.envMapIntensity.value=B.environmentIntensity),Rn&&(Lt.setValue(F,"toneMappingExposure",S.toneMappingExposure),Je.needsLights&&Rl(mi,ra),Pe&&ie.fog===!0&&ke.refreshFogUniforms(mi,Pe),ke.refreshMaterialUniforms(mi,ie,X,Q,m.state.transmissionRenderTarget[y.id]),Bo.upload(F,$a(Je),mi,P)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(Bo.upload(F,$a(Je),mi,P),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Lt.setValue(F,"center",j.center),Lt.setValue(F,"modelViewMatrix",j.modelViewMatrix),Lt.setValue(F,"normalMatrix",j.normalMatrix),Lt.setValue(F,"modelMatrix",j.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){const Bn=ie.uniformsGroups;for(let Ji=0,Qi=Bn.length;Ji<Qi;Ji++){const Vd=Bn[Ji];N.update(Vd,ti),N.bind(Vd,ti)}}return ti}function Rl(y,B){y.ambientLightColor.needsUpdate=B,y.lightProbe.needsUpdate=B,y.directionalLights.needsUpdate=B,y.directionalLightShadows.needsUpdate=B,y.pointLights.needsUpdate=B,y.pointLightShadows.needsUpdate=B,y.spotLights.needsUpdate=B,y.spotLightShadows.needsUpdate=B,y.rectAreaLights.needsUpdate=B,y.hemisphereLights.needsUpdate=B}function Pl(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(y,B,K){Ve.get(y.texture).__webglTexture=B,Ve.get(y.depthTexture).__webglTexture=K;const ie=Ve.get(y);ie.__hasExternalTextures=!0,ie.__autoAllocateDepthBuffer=K===void 0,ie.__autoAllocateDepthBuffer||qe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ie.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(y,B){const K=Ve.get(y);K.__webglFramebuffer=B,K.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(y,B=0,K=0){I=y,L=B,D=K;let ie=!0,j=null,Pe=!1,Ue=!1;if(y){const Ge=Ve.get(y);if(Ge.__useDefaultFramebuffer!==void 0)Xe.bindFramebuffer(F.FRAMEBUFFER,null),ie=!1;else if(Ge.__webglFramebuffer===void 0)P.setupRenderTarget(y);else if(Ge.__hasExternalTextures)P.rebindTextures(y,Ve.get(y.texture).__webglTexture,Ve.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Fe=y.depthTexture;if(Ge.__boundDepthTexture!==Fe){if(Fe!==null&&Ve.has(Fe)&&(y.width!==Fe.image.width||y.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(y)}}const et=y.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(Ue=!0);const rt=Ve.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(rt[B])?j=rt[B][K]:j=rt[B],Pe=!0):y.samples>0&&P.useMultisampledRTT(y)===!1?j=Ve.get(y).__webglMultisampledFramebuffer:Array.isArray(rt)?j=rt[K]:j=rt,C.copy(y.viewport),H.copy(y.scissor),V=y.scissorTest}else C.copy(W).multiplyScalar(X).floor(),H.copy(re).multiplyScalar(X).floor(),V=Ae;if(Xe.bindFramebuffer(F.FRAMEBUFFER,j)&&ie&&Xe.drawBuffers(y,j),Xe.viewport(C),Xe.scissor(H),Xe.setScissorTest(V),Pe){const Ge=Ve.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ge.__webglTexture,K)}else if(Ue){const Ge=Ve.get(y.texture),et=B||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ge.__webglTexture,K||0,et)}b=-1},this.readRenderTargetPixels=function(y,B,K,ie,j,Pe,Ue){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let je=Ve.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ue!==void 0&&(je=je[Ue]),je){Xe.bindFramebuffer(F.FRAMEBUFFER,je);try{const Ge=y.texture,et=Ge.format,rt=Ge.type;if(!Ze.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ze.textureTypeReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=y.width-ie&&K>=0&&K<=y.height-j&&F.readPixels(B,K,ie,j,Ie.convert(et),Ie.convert(rt),Pe)}finally{const Ge=I!==null?Ve.get(I).__webglFramebuffer:null;Xe.bindFramebuffer(F.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(y,B,K,ie,j,Pe,Ue){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let je=Ve.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ue!==void 0&&(je=je[Ue]),je){const Ge=y.texture,et=Ge.format,rt=Ge.type;if(!Ze.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ze.textureTypeReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=y.width-ie&&K>=0&&K<=y.height-j){Xe.bindFramebuffer(F.FRAMEBUFFER,je);const Fe=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Fe),F.bufferData(F.PIXEL_PACK_BUFFER,Pe.byteLength,F.STREAM_READ),F.readPixels(B,K,ie,j,Ie.convert(et),Ie.convert(rt),0);const lt=I!==null?Ve.get(I).__webglFramebuffer:null;Xe.bindFramebuffer(F.FRAMEBUFFER,lt);const wt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await V0(F,wt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Fe),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Pe),F.deleteBuffer(Fe),F.deleteSync(wt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(y,B=null,K=0){y.isTexture!==!0&&(va("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,y=arguments[1]);const ie=Math.pow(2,-K),j=Math.floor(y.image.width*ie),Pe=Math.floor(y.image.height*ie),Ue=B!==null?B.x:0,je=B!==null?B.y:0;P.setTexture2D(y,0),F.copyTexSubImage2D(F.TEXTURE_2D,K,0,0,Ue,je,j,Pe),Xe.unbindTexture()},this.copyTextureToTexture=function(y,B,K=null,ie=null,j=0){y.isTexture!==!0&&(va("WebGLRenderer: copyTextureToTexture function signature has changed."),ie=arguments[0]||null,y=arguments[1],B=arguments[2],j=arguments[3]||0,K=null);let Pe,Ue,je,Ge,et,rt,Fe,lt,wt;const Dt=y.isCompressedTexture?y.mipmaps[j]:y.image;K!==null?(Pe=K.max.x-K.min.x,Ue=K.max.y-K.min.y,je=K.isBox3?K.max.z-K.min.z:1,Ge=K.min.x,et=K.min.y,rt=K.isBox3?K.min.z:0):(Pe=Dt.width,Ue=Dt.height,je=Dt.depth||1,Ge=0,et=0,rt=0),ie!==null?(Fe=ie.x,lt=ie.y,wt=ie.z):(Fe=0,lt=0,wt=0);const bn=Ie.convert(B.format),bt=Ie.convert(B.type);let Je;B.isData3DTexture?(P.setTexture3D(B,0),Je=F.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(P.setTexture2DArray(B,0),Je=F.TEXTURE_2D_ARRAY):(P.setTexture2D(B,0),Je=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,B.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,B.unpackAlignment);const ki=F.getParameter(F.UNPACK_ROW_LENGTH),yt=F.getParameter(F.UNPACK_IMAGE_HEIGHT),ti=F.getParameter(F.UNPACK_SKIP_PIXELS),is=F.getParameter(F.UNPACK_SKIP_ROWS),Rn=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Dt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Dt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ge),F.pixelStorei(F.UNPACK_SKIP_ROWS,et),F.pixelStorei(F.UNPACK_SKIP_IMAGES,rt);const ra=y.isDataArrayTexture||y.isData3DTexture,Lt=B.isDataArrayTexture||B.isData3DTexture;if(y.isRenderTargetTexture||y.isDepthTexture){const mi=Ve.get(y),sa=Ve.get(B),Bn=Ve.get(mi.__renderTarget),Ji=Ve.get(sa.__renderTarget);Xe.bindFramebuffer(F.READ_FRAMEBUFFER,Bn.__webglFramebuffer),Xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ji.__webglFramebuffer);for(let Qi=0;Qi<je;Qi++)ra&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ve.get(y).__webglTexture,j,rt+Qi),y.isDepthTexture?(Lt&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ve.get(B).__webglTexture,j,wt+Qi),F.blitFramebuffer(Ge,et,Pe,Ue,Fe,lt,Pe,Ue,F.DEPTH_BUFFER_BIT,F.NEAREST)):Lt?F.copyTexSubImage3D(Je,j,Fe,lt,wt+Qi,Ge,et,Pe,Ue):F.copyTexSubImage2D(Je,j,Fe,lt,wt+Qi,Ge,et,Pe,Ue);Xe.bindFramebuffer(F.READ_FRAMEBUFFER,null),Xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Lt?y.isDataTexture||y.isData3DTexture?F.texSubImage3D(Je,j,Fe,lt,wt,Pe,Ue,je,bn,bt,Dt.data):B.isCompressedArrayTexture?F.compressedTexSubImage3D(Je,j,Fe,lt,wt,Pe,Ue,je,bn,Dt.data):F.texSubImage3D(Je,j,Fe,lt,wt,Pe,Ue,je,bn,bt,Dt):y.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,j,Fe,lt,Pe,Ue,bn,bt,Dt.data):y.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,j,Fe,lt,Dt.width,Dt.height,bn,Dt.data):F.texSubImage2D(F.TEXTURE_2D,j,Fe,lt,Pe,Ue,bn,bt,Dt);F.pixelStorei(F.UNPACK_ROW_LENGTH,ki),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,yt),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ti),F.pixelStorei(F.UNPACK_SKIP_ROWS,is),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Rn),j===0&&B.generateMipmaps&&F.generateMipmap(Je),Xe.unbindTexture()},this.copyTextureToTexture3D=function(y,B,K=null,ie=null,j=0){return y.isTexture!==!0&&(va("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,ie=arguments[1]||null,y=arguments[2],B=arguments[3],j=arguments[4]||0),va('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,B,K,ie,j)},this.initRenderTarget=function(y){Ve.get(y).__webglFramebuffer===void 0&&P.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?P.setTextureCube(y,0):y.isData3DTexture?P.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?P.setTexture2DArray(y,0):P.setTexture2D(y,0),Xe.unbindTexture()},this.resetState=function(){L=0,D=0,I=null,Xe.reset(),Ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}}class bo extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qi,this.environmentIntensity=1,this.environmentRotation=new qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class ew extends _n{constructor(e=null,t=1,i=1,r,s,a,o,l,c=cn,u=cn,d,f){super(null,a,o,l,c,u,r,s,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class al extends Ga{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ol=new z,ll=new z,df=new Rt,da=new El,yo=new wl,mc=new z,hf=new z;class tw extends Cn{constructor(e=new un,t=new al){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)ol.fromBufferAttribute(t,r-1),ll.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=ol.distanceTo(ll);e.setAttribute("lineDistance",new Qt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),yo.copy(i.boundingSphere),yo.applyMatrix4(r),yo.radius+=s,e.ray.intersectsSphere(yo)===!1)return;df.copy(r).invert(),da.copy(e.ray).applyMatrix4(df);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const p=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let x=p,v=_-1;x<v;x+=c){const m=u.getX(x),E=u.getX(x+1),w=Mo(this,e,da,l,m,E);w&&t.push(w)}if(this.isLineLoop){const x=u.getX(_-1),v=u.getX(p),m=Mo(this,e,da,l,x,v);m&&t.push(m)}}else{const p=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count);for(let x=p,v=_-1;x<v;x+=c){const m=Mo(this,e,da,l,x,x+1);m&&t.push(m)}if(this.isLineLoop){const x=Mo(this,e,da,l,_-1,p);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Mo(n,e,t,i,r,s){const a=n.geometry.attributes.position;if(ol.fromBufferAttribute(a,r),ll.fromBufferAttribute(a,s),t.distanceSqToSegment(ol,ll,mc,hf)>i)return;mc.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(mc);if(!(l<e.near||l>e.far))return{distance:l,point:hf.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const ff=new z,pf=new z;class Ho extends tw{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)ff.fromBufferAttribute(t,r),pf.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+ff.distanceTo(pf);e.setAttribute("lineDistance",new Qt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ai{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let r=0;const s=i.length;let a;t?a=t:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);const u=i[r],f=i[r+1]-u,p=(a-u)/f;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new $e:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new z,r=[],s=[],a=[],o=new z,l=new Rt;for(let p=0;p<=e;p++){const _=p/e;r[p]=this.getTangentAt(_,new z)}s[0]=new z,a[0]=new z;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),d=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();const _=Math.acos(jt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,_))}a[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(jt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let _=1;_<=e;_++)s[_].applyMatrix4(l.makeRotationAxis(r[_],p*_)),a[_].crossVectors(r[_],s[_])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ad extends Ai{constructor(e=0,t=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new $e){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*d+this.aX,c=f*d+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class nw extends Ad{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Cd(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,d){let f=(a-s)/c-(o-s)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+d)+(l-o)/d;f*=u,p*=u,r(a,o,f,p)},calc:function(s){const a=s*s,o=a*s;return n+e*s+t*a+i*o}}}const So=new z,vc=new Cd,gc=new Cd,_c=new Cd;class iw extends Ai{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new z){const i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(So.subVectors(r[0],r[1]).add(r[0]),c=So);const d=r[o%s],f=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(So.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=So),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(f),p),v=Math.pow(f.distanceToSquared(u),p);x<1e-4&&(x=1),_<1e-4&&(_=x),v<1e-4&&(v=x),vc.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,_,x,v),gc.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,_,x,v),_c.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,_,x,v)}else this.curveType==="catmullrom"&&(vc.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),gc.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),_c.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return i.set(vc.calc(l),gc.calc(l),_c.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new z().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function mf(n,e,t,i,r){const s=(i-e)*.5,a=(r-t)*.5,o=n*n,l=n*o;return(2*t-2*i+s+a)*l+(-3*t+3*i-2*s-a)*o+s*n+t}function rw(n,e){const t=1-n;return t*t*e}function sw(n,e){return 2*(1-n)*n*e}function aw(n,e){return n*n*e}function Sa(n,e,t,i){return rw(n,e)+sw(n,t)+aw(n,i)}function ow(n,e){const t=1-n;return t*t*t*e}function lw(n,e){const t=1-n;return 3*t*t*n*e}function cw(n,e){return 3*(1-n)*n*n*e}function uw(n,e){return n*n*n*e}function wa(n,e,t,i,r){return ow(n,e)+lw(n,t)+cw(n,i)+uw(n,r)}class Bm extends Ai{constructor(e=new $e,t=new $e,i=new $e,r=new $e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new $e){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(wa(e,r.x,s.x,a.x,o.x),wa(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class dw extends Ai{constructor(e=new z,t=new z,i=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new z){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(wa(e,r.x,s.x,a.x,o.x),wa(e,r.y,s.y,a.y,o.y),wa(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Hm extends Ai{constructor(e=new $e,t=new $e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new $e){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new $e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hw extends Ai{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Vm extends Ai{constructor(e=new $e,t=new $e,i=new $e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new $e){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Sa(e,r.x,s.x,a.x),Sa(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class fw extends Ai{constructor(e=new z,t=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new z){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Sa(e,r.x,s.x,a.x),Sa(e,r.y,s.y,a.y),Sa(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Gm extends Ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new $e){const i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return i.set(mf(o,l.x,c.x,u.x,d.x),mf(o,l.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new $e().fromArray(r))}return this}}var vf=Object.freeze({__proto__:null,ArcCurve:nw,CatmullRomCurve3:iw,CubicBezierCurve:Bm,CubicBezierCurve3:dw,EllipseCurve:Ad,LineCurve:Hm,LineCurve3:hw,QuadraticBezierCurve:Vm,QuadraticBezierCurve3:fw,SplineCurve:Gm});class pw extends Ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vf[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new vf[r.type]().fromJSON(r))}return this}}class mw extends pw{constructor(e){super(),this.type="Path",this.currentPoint=new $e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Hm(this.currentPoint.clone(),new $e(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new Vm(this.currentPoint.clone(),new $e(e,t),new $e(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){const o=new Bm(this.currentPoint.clone(),new $e(e,t),new $e(i,r),new $e(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Gm(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,a,o,l),this}absellipse(e,t,i,r,s,a,o,l){const c=new Ad(e,t,i,r,s,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Rd extends un{constructor(e=[new $e(0,-.5),new $e(.5,0),new $e(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=jt(r,0,Math.PI*2);const s=[],a=[],o=[],l=[],c=[],u=1/t,d=new z,f=new $e,p=new z,_=new z,x=new z;let v=0,m=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:v=e[E+1].x-e[E].x,m=e[E+1].y-e[E].y,p.x=m*1,p.y=-v,p.z=m*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:v=e[E+1].x-e[E].x,m=e[E+1].y-e[E].y,p.x=m*1,p.y=-v,p.z=m*0,_.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(_)}for(let E=0;E<=t;E++){const w=i+E*u*r,S=Math.sin(w),U=Math.cos(w);for(let L=0;L<=e.length-1;L++){d.x=e[L].x*S,d.y=e[L].y,d.z=e[L].x*U,a.push(d.x,d.y,d.z),f.x=E/t,f.y=L/(e.length-1),o.push(f.x,f.y);const D=l[3*L+0]*S,I=l[3*L+1],b=l[3*L+0]*U;c.push(D,I,b)}}for(let E=0;E<t;E++)for(let w=0;w<e.length-1;w++){const S=w+E*e.length,U=S,L=S+e.length,D=S+e.length+1,I=S+1;s.push(U,L,I),s.push(D,I,L)}this.setIndex(s),this.setAttribute("position",new Qt(a,3)),this.setAttribute("uv",new Qt(o,2)),this.setAttribute("normal",new Qt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rd(e.points,e.segments,e.phiStart,e.phiLength)}}class Pd extends Rd{constructor(e=1,t=1,i=4,r=8){const s=new mw;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new Pd(e.radius,e.length,e.capSegments,e.radialSegments)}}const wo=new z,Eo=new z,xc=new z,To=new $n;class vw extends un{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const r=Math.pow(10,4),s=Math.cos(Is*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],u=["a","b","c"],d=new Array(3),f={},p=[];for(let _=0;_<l;_+=3){a?(c[0]=a.getX(_),c[1]=a.getX(_+1),c[2]=a.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);const{a:x,b:v,c:m}=To;if(x.fromBufferAttribute(o,c[0]),v.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),To.getNormal(xc),d[0]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,d[1]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,d[2]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let E=0;E<3;E++){const w=(E+1)%3,S=d[E],U=d[w],L=To[u[E]],D=To[u[w]],I=`${S}_${U}`,b=`${U}_${S}`;b in f&&f[b]?(xc.dot(f[b].normal)<=s&&(p.push(L.x,L.y,L.z),p.push(D.x,D.y,D.z)),f[b]=null):I in f||(f[I]={index0:c[E],index1:c[w],normal:xc.clone()})}}for(const _ in f)if(f[_]){const{index0:x,index1:v}=f[_];wo.fromBufferAttribute(o,x),Eo.fromBufferAttribute(o,v),p.push(wo.x,wo.y,wo.z),p.push(Eo.x,Eo.y,Eo.z)}this.setAttribute("position",new Qt(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Dd extends un{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],d=new z,f=new z,p=[],_=[],x=[],v=[];for(let m=0;m<=i;m++){const E=[],w=m/i;let S=0;m===0&&a===0?S=.5/t:m===i&&l===Math.PI&&(S=-.5/t);for(let U=0;U<=t;U++){const L=U/t;d.x=-e*Math.cos(r+L*s)*Math.sin(a+w*o),d.y=e*Math.cos(a+w*o),d.z=e*Math.sin(r+L*s)*Math.sin(a+w*o),_.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),v.push(L+S,1-w),E.push(c++)}u.push(E)}for(let m=0;m<i;m++)for(let E=0;E<t;E++){const w=u[m][E+1],S=u[m][E],U=u[m+1][E],L=u[m+1][E+1];(m!==0||a>0)&&p.push(w,S,L),(m!==i-1||l<Math.PI)&&p.push(S,U,L)}this.setIndex(p),this.setAttribute("position",new Qt(_,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dd(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}const gf=new Rt;class _f{constructor(e,t,i=0,r=1/0){this.ray=new El(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Md,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return gf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gf),this}intersectObject(e,t=!0,i=[]){return Ou(e,this,i,t),i.sort(xf),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Ou(e[r],this,i,t);return i.sort(xf),i}}function xf(n,e){return n.distance-e.distance}function Ou(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let a=0,o=s.length;a<o;a++)Ou(s[a],e,t,!0)}}class bf{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(jt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class gw extends Ho{constructor(e,t=16776960){const i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],s=new un;s.setIndex(new xn(i,1)),s.setAttribute("position",new Qt(r,3)),super(s,new al({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){const t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}}class _w extends es{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fd);const yf={type:"change"},Ld={type:"start"},Wm={type:"end"},Ao=new El,Mf=new vi,xw=Math.cos(70*wm.DEG2RAD),Xt=new z,yn=2*Math.PI,Tt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},bc=1e-6;class bw extends _w{constructor(e,t=null){super(e,t),this.state=Tt.NONE,this.enabled=!0,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ks.ROTATE,MIDDLE:ks.DOLLY,RIGHT:ks.PAN},this.touches={ONE:ws.ROTATE,TWO:ws.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new wr,this._lastTargetPosition=new z,this._quat=new wr().setFromUnitVectors(e.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new bf,this._sphericalDelta=new bf,this._scale=1,this._panOffset=new z,this._rotateStart=new $e,this._rotateEnd=new $e,this._rotateDelta=new $e,this._panStart=new $e,this._panEnd=new $e,this._panDelta=new $e,this._dollyStart=new $e,this._dollyEnd=new $e,this._dollyDelta=new $e,this._dollyDirection=new z,this._mouse=new $e,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Mw.bind(this),this._onPointerDown=yw.bind(this),this._onPointerUp=Sw.bind(this),this._onContextMenu=Pw.bind(this),this._onMouseWheel=Tw.bind(this),this._onKeyDown=Aw.bind(this),this._onTouchStart=Cw.bind(this),this._onTouchMove=Rw.bind(this),this._onMouseDown=ww.bind(this),this._onMouseMove=Ew.bind(this),this._interceptControlDown=Dw.bind(this),this._interceptControlUp=Lw.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(yf),this.update(),this.state=Tt.NONE}update(e=null){const t=this.object.position;Xt.copy(t).sub(this.target),Xt.applyQuaternion(this._quat),this._spherical.setFromVector3(Xt),this.autoRotate&&this.state===Tt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=yn:i>Math.PI&&(i-=yn),r<-Math.PI?r+=yn:r>Math.PI&&(r-=yn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Xt.setFromSpherical(this._spherical),Xt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Xt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Xt.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const o=new z(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new z(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Xt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Ao.origin.copy(this.object.position),Ao.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ao.direction))<xw?this.object.lookAt(this.target):(Mf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ao.intersectPlane(Mf,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>bc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>bc||this._lastTargetPosition.distanceToSquared(this.target)>bc?(this.dispatchEvent(yf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?yn/60*this.autoRotateSpeed*e:yn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Xt.setFromMatrixColumn(t,0),Xt.multiplyScalar(-e),this._panOffset.add(Xt)}_panUp(e,t){this.screenSpacePanning===!0?Xt.setFromMatrixColumn(t,1):(Xt.setFromMatrixColumn(t,0),Xt.crossVectors(this.object.up,Xt)),Xt.multiplyScalar(e),this._panOffset.add(Xt)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;Xt.copy(r).sub(this.target);let s=Xt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=e-i.left,s=t-i.top,a=i.width,o=i.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(yn*this._rotateDelta.x/t.clientHeight),this._rotateUp(yn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(yn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-yn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(yn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-yn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(yn*this._rotateDelta.x/t.clientHeight),this._rotateUp(yn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new $e,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function yw(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function Mw(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Sw(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Wm),this.state=Tt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function ww(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ks.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Tt.DOLLY;break;case ks.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Tt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Tt.ROTATE}break;case ks.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Tt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Tt.PAN}break;default:this.state=Tt.NONE}this.state!==Tt.NONE&&this.dispatchEvent(Ld)}function Ew(n){switch(this.state){case Tt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Tt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Tt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Tw(n){this.enabled===!1||this.enableZoom===!1||this.state!==Tt.NONE||(n.preventDefault(),this.dispatchEvent(Ld),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Wm))}function Aw(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function Cw(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ws.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Tt.TOUCH_ROTATE;break;case ws.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Tt.TOUCH_PAN;break;default:this.state=Tt.NONE}break;case 2:switch(this.touches.TWO){case ws.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Tt.TOUCH_DOLLY_PAN;break;case ws.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Tt.TOUCH_DOLLY_ROTATE;break;default:this.state=Tt.NONE}break;default:this.state=Tt.NONE}this.state!==Tt.NONE&&this.dispatchEvent(Ld)}function Rw(n){switch(this._trackPointer(n),this.state){case Tt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Tt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Tt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Tt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Tt.NONE}}function Pw(n){this.enabled!==!1&&n.preventDefault()}function Dw(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Lw(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const ft={Position:0,Direction:1,Right:2,Up:3,Light:4,ShutterDepth:5,ShutterAngle:6,Barndoor:7,Extra:8},Mn=9,Ln=16,Vo=1.1,Sf=`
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
  l.pos = lampAt(i, ${ft.Position});
  l.dir = lampAt(i, ${ft.Direction});
  l.right = lampAt(i, ${ft.Right});
  l.up = lampAt(i, ${ft.Up});
  l.light = lampAt(i, ${ft.Light});
  l.depth = lampAt(i, ${ft.ShutterDepth});
  l.angle = lampAt(i, ${ft.ShutterAngle});
  l.door = lampAt(i, ${ft.Barndoor});
  l.extra = lampAt(i, ${ft.Extra});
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
  vec2 uv = p / ${Vo.toFixed(2)} * 0.5 + 0.5;
  if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) return 1.0;
  vec2 cell = vec2(mod(tile, ${Ln}.0), floor(tile / ${Ln}.0));
  float stored = textureLod(occlusionAtlas, (cell + uv) / ${Ln}.0, 0.0).r * l.extra.w;
  return z <= stored + 0.03 + 0.01 * z ? 1.0 : 0.0;
}

// A world point in the lamp's beam space: xy = mask position (field edge = 1), z = depth along the axis.
vec3 lampSpace(Lamp l, vec3 world) {
  vec3 v = world - l.pos.xyz;
  float z = dot(v, l.dir.xyz);
  vec2 q = vec2(dot(v, l.right.xyz), dot(v, l.up.xyz));
  return vec3(q / max(z * l.pos.w, 1e-4), z);
}
`;function Xm(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,l=new un;let c=0;for(let u=0;u<n.length;++u){const d=n[u];let f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p])}if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0;const d=[];for(let f=0;f<n.length;++f){const p=n[f].index;for(let _=0;_<p.count;++_)d.push(p.getX(_)+u);u+=n[f].attributes.position.count}l.setIndex(d)}for(const u in s){const d=wf(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(const u in a){const d=a[u][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<d;++f){const p=[];for(let x=0;x<a[u].length;++x)p.push(a[u][x][f]);const _=wf(p);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(_)}}return l}function wf(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const a=new e(s),o=new xn(a,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const d=l/t;for(let f=0,p=u.count;f<p;f++)for(let _=0;_<t;_++){const x=u.getComponent(f,_);o.setComponent(f+d,_,x)}}else a.set(u.array,l);l+=u.count*t}return r!==void 0&&(o.gpuType=r),o}function Tn(n,e,t,i=1){return{from:n,to:e,radius:t,widthScale:i}}function jm(n,e){return[Tn([0,.935+n,.005],[0,.935+n,.005],.062),Tn([0,.84+n,0],[0,.875+n,0],e?.026:.03),Tn([0,.62+n,0],[0,.77+n,0],e?.068:.075,e?1.45:1.55),Tn([0,.5+n,0],[0,.56+n,0],e?.075:.07,e?1.55:1.4)]}function $m(n){return n?.13:.145}function qm(n){const e=jm(0,n),t=$m(n);for(const i of[-1,1])e.push(Tn([i*t,.79,0],[i*(t+.015),.47,.01],n?.03:.034)),e.push(Tn([i*.06,.05,0],[i*.055,.48,0],.048)),e.push(Tn([i*.06,.025,-.02],[i*.065,.025,.085],.025));return e}function kw(n){const t=jm(-.23,n),i=$m(n),r=.5+-.23;for(const s of[-1,1])t.push(Tn([s*i,.79+-.23,0],[s*(i+.01),.6+-.23,.01],n?.03:.034)),t.push(Tn([s*(i+.01),.6+-.23,.01],[s*.12,.33,.19],n?.027:.03)),t.push(Tn([s*.06,r,0],[s*.065,r,.24],.05)),t.push(Tn([s*.065,r,.24],[s*.065,.05,.25],.045)),t.push(Tn([s*.065,.025,.23],[s*.07,.025,.335],.025));return t}function Nw(n){const e=([o,l,c])=>[o,c,-l],t=qm(n).map(o=>Tn(e(o.from),e(o.to),o.radius,o.widthScale)),i=Iw(t),r=-i.min[1],s=-(i.min[2]+i.max[2])/2,a=([o,l,c])=>[o,l+r,c+s];return t.map(o=>Tn(a(o.from),a(o.to),o.radius,o.widthScale))}function Uw(n,e=!1){return n==="seated"?kw(e):n==="lying"?Nw(e):qm(e)}function Iw(n){const e=[1/0,1/0,1/0],t=[-1/0,-1/0,-1/0];for(const i of n)for(const r of[i.from,i.to])for(let s=0;s<3;s++){const a=s===0?i.radius*i.widthScale:i.radius;e[s]=Math.min(e[s],r[s]-a),t[s]=Math.max(t[s],r[s]+a)}return{min:e,max:t}}const yc=10,Ow=3;function Fw(n){const e=new z(...n.from),t=new z(...n.to).sub(e),i=t.length(),r=i<1e-6?new Dd(n.radius,yc,yc/2+2):new Pd(n.radius,i,Ow,yc);r.scale(n.widthScale,1,1),i>=1e-6&&r.applyQuaternion(new wr().setFromUnitVectors(new z(0,1,0),t.normalize()));const s=new z(...n.from).add(new z(...n.to)).multiplyScalar(.5);return r.translate(s.x,s.y,s.z),r}function xs(n,e){const t=Uw(n,e).map(Fw),i=Xm(t);for(const r of t)r.dispose();return i.computeBoundingBox(),i.computeBoundingSphere(),i}const zw=16;function Bw(n,e){const i=2*Math.PI/e;let r=0;for(let s=0;s<64;s++){const a=n*i*Math.cos(i*(s+.5)*e/64);r+=Math.sqrt(1+a*a)}return r/64}function Hw(n,e){if(n<=0)return 0;let t=0,i=e*8;for(let r=0;r<40;r++){const s=(t+i)/2;Bw(s,e)<1+n?t=s:i=s}return t}function Fu(n,e){return Math.max(1,Math.round(n/e))}function Ef(n,e,t,i){const r=(1+t)*n/e;if(r<=1.0001)return 0;const s=e/Fu(n,i);return Hw(r-1,i)*s/i}function Ym(n,e){const t=Math.max(n.width,.01),i=Math.max(n.fullness,0)/100,r=n.pleatSpacing;if(!n.split)return[{x0:-t/2,width:t,periods:Fu(t,r),amplitude:Ef(t,t,i,r),fromLeft:!0}];const s=t/2,a=Math.min(100,Math.max(0,e))/100,o=s*(1-(1-n.gatheredWidth)*a),l=Ef(s,o,i,r),c=Fu(s,r);return[{x0:-s,width:o,periods:c,amplitude:l,fromLeft:!0},{x0:s-o,width:o,periods:c,amplitude:l,fromLeft:!1}]}function Vw(n,e){return e||n.amplitude>0?n.periods*zw+1:2}function Gw(n,e,t,i){const r=2*Math.PI*t.periods/t.width;for(let s=0;s<e;s++){const a=s/(e-1),o=t.x0+a*t.width,l=r*(t.fromLeft?o-t.x0:t.x0+t.width-o),c=t.amplitude*Math.sin(l);n.set([o,0,c,o,i,c],s*6)}}function Ww(n){const e=[];for(let t=0;t<n-1;t++){const i=2*t,r=i+1,s=i+2,a=i+3;e.push(i,s,a,i,a,r)}return e}function Xw(n){const e=Math.max(0,n.width/2-n.legThickness/2),t=Math.max(0,n.depth/2-n.legThickness/2);return[[-e,-t],[e,-t],[e,t],[-e,t]]}const _i=.005;function jw(n,e,t){const i=n/2,r=e/2,s=[-i,0,-r],a=[i,0,-r],o=[i,0,r],l=[-i,0,r],c=[0,t,0],u=[o,a,c,a,s,c,s,l,c,l,o,c,s,a,o,s,o,l],d=new un;return d.setAttribute("position",new Qt(u.flat(),3)),d.computeVertexNormals(),d}function $w(n){const e=Math.max(n.width,_i),t=Math.max(n.depth,_i),i=Math.max(n.height,_i),r=Math.min(Math.max(n.topThickness,_i),i),s=Math.max(n.legThickness,_i),a=Math.max(i-r,_i),o=[new Zn(e,r,t).translate(0,i-r/2,0)];for(const[c,u]of Xw(n))o.push(new Zn(s,a,s).translate(c,a/2,u));const l=Xm(o);for(const c of o)c.dispose();return l}function qw(n){const e=new un;return e.setAttribute("position",new xn(new Float32Array(n*6),3)),e.setIndex(Ww(n)),e}function Yw(n,e){const t=Math.max(n.width,_i),i=Math.max(n.depth,_i),r=Math.max(n.height,_i);switch(n.shape){case"pyramid":return{geometries:[jw(t,i,r)],cloths:[]};case"table":return{geometries:[$w(n)],cloths:[]};case"curtain":{const s=Ym(n,e).map(a=>{const o=Vw(a,n.split);return{geometry:qw(o),columns:o}});return zu(s,n,e),{geometries:s.map(a=>a.geometry),cloths:s}}default:return{geometries:[new Zn(t,r,i).translate(0,r/2,0)],cloths:[]}}}function zu(n,e,t){const i=Ym(e,t),r=Math.max(e.height,_i);n.forEach((s,a)=>{const o=s.geometry.getAttribute("position");Gw(o.array,s.columns,i[a],r),o.needsUpdate=!0,s.geometry.computeVertexNormals(),s.geometry.computeBoundingBox(),s.geometry.computeBoundingSphere()})}function Tf(n,e){const t=Math.PI/180;n.position.set(...e.position),n.rotation.set(e.rotationX*t,e.rotation*t,e.rotationZ*t,"YXZ"),n.updateMatrixWorld(!0)}const kd=[{kind:"hall",label:"Zaal",title:"Vanuit de zaal, achter het publiek (toets 1)"},{kind:"top",label:"Bovenaanzicht",title:"Recht van boven, zoals het plan: publiek onderaan (toets 2)"},{kind:"side",label:"Zijaanzicht",title:"Van opzij, vanaf jardin (links vanuit de zaal), publiek rechts (toets 3)"},{kind:"seat",label:"Vanaf een stoel",title:"Wat een toeschouwer op een stoel ziet (toets 4)"}];function Km(n){return kd.some(e=>e.kind===n)}const Zm=[{quality:"low",label:"laag"},{quality:"normal",label:"normaal"},{quality:"high",label:"hoog"}];function Bu(n){return Zm.some(e=>e.quality===n)}function Kw(n){return n.mobile||n.cores!==void 0&&n.cores<=4||n.memoryGb!==void 0&&n.memoryGb<=4||!n.floatTargets?"low":"normal"}function Zw(n,e,t){return Bu(n)?n:Bu(e)?e:Kw(t())}const Jw={low:{pixelRatioCap:1,beamDivisor:4,beamSteps:8,tileSize:128},normal:{pixelRatioCap:2,beamDivisor:2,beamSteps:16,tileSize:256},high:{pixelRatioCap:2,beamDivisor:1,beamSteps:32,tileSize:256}},Hu={position:[0,3.2,17],target:[0,1.6,-3],fov:45},Af=30,Qw=45;function Jm(n){const e={minX:-7,maxX:7,minZ:-9,maxZ:2,maxY:8},t=n.boxes.filter(i=>!i.piece);t.length>0&&(e.minX=Math.min(...t.map(i=>i.center[0]-i.size[0]/2)),e.maxX=Math.max(...t.map(i=>i.center[0]+i.size[0]/2)),e.minZ=Math.min(...t.map(i=>i.center[2]-i.size[2]/2)),e.maxZ=Math.max(...t.map(i=>i.center[2]+i.size[2]/2)),e.maxY=Math.max(...t.map(i=>i.center[1]+i.size[1]/2)));for(const i of n.lamps)e.maxY=Math.max(e.maxY,i.position[1]);return e}function Cf(n,e,t,i){const r=Math.tan(t*Math.PI/360);return Math.max(e/r,n/(r*i))*1.08}function Qm(n){if(n.seats&&n.seats.length>0)return n.seats;const e=Jm(n),t=e.maxZ,i=[0,1.2,Math.min(0,e.minZ)*.4],r=o=>t+.5+o+.5,s=o=>-1+o*.27+1.2,a=Math.min(e.maxX-e.minX,13)/2-.26;return[{name:"Eerste rij midden",eye:[0,s(0),r(0)],lookAt:i,fromVenue:!1},{name:"Laatste rij midden",eye:[0,s(14),r(14)],lookAt:i,fromVenue:!1},{name:"Eerste rij uiterst links",eye:[-a,s(0),r(0)],lookAt:i,fromVenue:!1},{name:"Eerste rij uiterst rechts",eye:[a,s(0),r(0)],lookAt:i,fromVenue:!1}]}function ev(n,e,t,i=0){const r=Jm(e),s=(r.minX+r.maxX)/2,a=(r.minZ+r.maxZ)/2;switch(n){case"top":{const o=Math.max(Cf((r.maxX-r.minX)/2,(r.maxZ-r.minZ)/2,Af,t),r.maxY+2);return{position:[s,o,a+o*.001],target:[s,0,a],fov:Af}}case"side":{const o=Hu.fov,l=Cf((r.maxZ-r.minZ)/2,r.maxY/2,o,t);return{position:[r.minX-l,r.maxY/2,a],target:[s,r.maxY/2,a],fov:o}}case"seat":{const o=Qm(e),l=o[Math.min(Math.max(0,i),o.length-1)];return{position:[...l.eye],target:[...l.lookAt],fov:Qw}}default:return Hu}}const Rf=1/2e3,eE=.6,Pf=4;function tE(n){const e=parseInt(n.replace("#","").slice(0,6),16);return Number.isNaN(e)?[1,1,1]:[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255]}const nE=450;function iE(n,e,t){const i=Math.asin(wm.clamp(e.y,-1,1))+t;return i>=-.02||n.y<=0?40:Math.min(40,n.y/-Math.sin(i)*Math.cos(t)+.5)}class fn{constructor(e,t,i={}){this.host=e,this.lamps=t.lamps,this.looks=new Float32Array(this.lamps.length*Nn),this.lamps.forEach((a,o)=>{const l=o*Nn,c=new z(...a.focus).sub(new z(...a.position)).normalize();this.looks.set([0,...tE(a.color),c.x,c.y,c.z,a.fieldAngle,a.candela],l)}),this.quality=i.quality??"normal",this.settings=Jw[this.quality],this.renderer=new QS({antialias:!1,preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(i.pixelRatio??Math.min(window.devicePixelRatio,this.settings.pixelRatioCap)),this.renderer.info.autoReset=!1,this.renderer.autoClear=!1,e.appendChild(this.renderer.domElement),this.camera=new En(45,16/9,.1,100),this.controls=new bw(this.camera,this.renderer.domElement),this.placeCamera(i.view??Hu),this.controls.addEventListener("change",()=>this.stale=!0),this.controls.addEventListener("start",()=>this.move=null);const r=Math.max(1,this.lamps.length);this.lampData=new Float32Array(Mn*r*4),this.lampTable=new ew(this.lampData,Mn,r,Kn,li),this.lampTable.minFilter=this.lampTable.magFilter=cn;const s=this.settings.tileSize;this.occlusion=new wi(s*Ln,s*Ln,{type:li,format:gd,minFilter:cn,magFilter:cn,depthBuffer:!0}),this.occlusionMaterial=new Jn({glslVersion:Es,uniforms:{range:{value:30}},vertexShader:`
        out float viewDepth;
        void main() {
          vec4 view = modelViewMatrix * vec4(position, 1.0);
          viewDepth = -view.z;
          gl_Position = projectionMatrix * view;
        }`,fragmentShader:`
        uniform float range;
        in float viewDepth;
        out vec4 color;
        void main() { color = vec4(viewDepth / range, 0.0, 0.0, 1.0); }`,side:ai}),this.sceneTarget=this.makeSceneTarget(1,1),this.beamTarget=this.makeBeamTarget(1,1),this.composite=new Ht(new Wa(2,2),this.compositeMaterial()),this.compositeScene.add(this.composite),this.fillLampTable(),this.buildStage(t),this.buildBeams(),this.lamps.forEach((a,o)=>this.dirtyOcclusion.add(o)),this.resize(),this.observer=new ResizeObserver(()=>this.resize()),this.observer.observe(e)}stats={frames:0,drawCalls:0,occlusionRenders:0,maskRenders:0,tableUploads:0,cpuMs:0};renderer;camera;controls;world=new bo;occluders=new bo;beams=new bo;lampTable;lampData;occlusion;occlusionMaterial;sceneTarget;beamTarget;composite;compositeScene=new bo;screenCamera=new Um(-1,1,1,-1,0,1);surfaceMaterials=[];beamMaterials=[];bodies=[];marker=new Ho(new vw(new Zn(.45,.45,.6)),new al({color:5088255}));groupMarkers=[];sightRays=null;pieces=new Map;curtains=new Map;staleScenery=new Set;pieceBoxes=new Map;actors=new Map;figures={male:{standing:xs("standing",!1),seated:xs("seated",!1),lying:xs("lying",!1)},female:{standing:xs("standing",!0),seated:xs("seated",!0),lying:xs("lying",!0)}};blockingMarker=new gw(new bi,5227511);blockingSelected=null;beamMeshes=[];lamps;looks;staleAim=new Set;dirtyOcclusion=new Set;levelsDirty=!0;haze=.4;stale=!0;quality;settings;move=null;observer;dispose(){this.setSightRays([]),this.observer.disconnect(),this.controls.dispose();for(const e of[this.world,this.occluders,this.beams,this.compositeScene])e.traverse(t=>{t instanceof Ht&&(t.geometry.dispose(),(Array.isArray(t.material)?t.material:[t.material]).forEach(i=>i.dispose()))});this.lampTable.dispose(),this.occlusion.dispose(),this.sceneTarget.dispose(),this.beamTarget.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}setHaze(e){this.haze=e,this.stale=!0;for(const t of this.beamMaterials)t.uniforms.haze.value=e}setLevels(e){const t=Float32Array.from(this.looks);for(let i=0;i<this.lamps.length;i++)t[i*Nn+Mt.Level]=e[i]??0;this.setLooks(t)}setLooks(e,t=!0){const i=new mt;for(let s=0;s<this.lamps.length;s++){const a=s*Nn;let o=!1,l=!1;for(let c=0;c<Nn;c++){const u=e[a+c]??this.looks[a+c];this.looks[a+c]!==u&&(this.looks[a+c]=u,c>=Mt.DirX&&c<=Mt.Field&&(l=!0),c!==Mt.Field&&(o=!0))}if(o){i.setRGB(this.looks[a+Mt.Red],this.looks[a+Mt.Green],this.looks[a+Mt.Blue],Un);const c=this.looks[a+Mt.Candela]*this.looks[a+Mt.Level];this.beamMeshes[s]&&(this.beamMeshes[s].visible=c>0),this.lampData.set([i.r*c,i.g*c,i.b*c],(s*Mn+ft.Light)*4),this.levelsDirty=!0}l&&(this.writeGeometry(s),this.placeBeam(s),this.staleAim.add(s),this.lampData[(s*Mn+ft.Extra)*4+2]=-1,this.levelsDirty=!0)}let r=t?1/0:Pf;for(const s of this.staleAim){if(r--<=0)break;this.staleAim.delete(s),this.dirtyOcclusion.add(s)}}lookOf(e){return Array.from(this.looks.subarray(e*Nn,(e+1)*Nn))}get view(){const e=this.camera.position,t=this.controls.target;return{position:[e.x,e.y,e.z],target:[t.x,t.y,t.z],fov:this.camera.fov}}get aspect(){return this.camera.aspect}setView(e,t=!0){this.move=t?{from:this.view,to:e,start:performance.now()}:null,t||this.placeCamera(e),this.stale=!0}get moving(){return this.move!==null}placeCamera(e){this.camera.position.set(...e.position),this.controls.target.set(...e.target),this.camera.fov!==e.fov&&(this.camera.fov=e.fov,this.camera.updateProjectionMatrix()),this.controls.update(),this.stale=!0}stepMove(e){if(!this.move)return;const{from:t,to:i,start:r}=this.move,s=Math.min(1,(e-r)/nE),a=s*s*(3-2*s),o=(l,c)=>l.map((u,d)=>u+(c[d]-u)*a);this.placeCamera({position:o(t.position,i.position),target:o(t.target,i.target),fov:t.fov+(i.fov-t.fov)*a}),s>=1&&(this.move=null)}curtainOpen(e){return this.curtains.get(e)?.open}get curtainsMoving(){return[...this.curtains.values()].some(e=>e.duration>0)}stepCurtains(e){let t=!1;for(const[r,s]of this.curtains){if(s.duration<=0)continue;const a=Math.min(1,Math.max(0,(e-s.start)/s.duration)),o=a>=1?s.to:s.from+(s.to-s.from)*a*a*(3-2*a);if(a>=1?s.duration=0:t=!0,o===s.open)continue;const l=this.pieces.get(r),c=[fn.boundsOf(l)];s.open=o,zu(s.cloths,s.shape,o),c.push(fn.boundsOf(l)),this.dirtyLampsSeeing(c.filter(u=>!!u),this.staleScenery),this.stale=!0,this.blockingSelected?.id===r&&this.updateBlockingMarker()}let i=t?Pf:1/0;for(const r of this.staleScenery){if(i--<=0)break;this.staleScenery.delete(r),this.dirtyOcclusion.add(r)}}renderIfStale(){return this.stepMove(performance.now()),this.curtains.size>0&&this.stepCurtains(performance.now()),!this.stale&&!this.levelsDirty&&this.dirtyOcclusion.size===0?!1:(this.render(),!0)}render(){this.stale=!1;const e=performance.now();this.renderer.info.reset(),this.stats.tableUploads=0,this.levelsDirty&&(this.lampTable.needsUpdate=!0,this.levelsDirty=!1,this.stats.tableUploads=1),this.renderOcclusion(),this.renderer.setRenderTarget(this.sceneTarget),this.renderer.setClearColor(0,1),this.renderer.clear(),this.renderer.render(this.world,this.camera);for(const t of this.beamMaterials)t.uniforms.sceneDepth.value=this.sceneTarget.depthTexture,t.uniforms.inverseProjection.value.copy(this.camera.projectionMatrixInverse),t.uniforms.cameraWorld.value.copy(this.camera.matrixWorld);this.renderer.setRenderTarget(this.beamTarget),this.renderer.setClearColor(0,0),this.renderer.clear(),this.haze>0&&this.renderer.render(this.beams,this.camera),this.renderer.setRenderTarget(null),this.renderer.clear(),this.renderer.render(this.compositeScene,this.screenCamera),this.stats.drawCalls=this.renderer.info.render.calls,this.stats.frames++,this.stats.cpuMs=performance.now()-e}pick(e,t){const i=this.renderer.domElement.getBoundingClientRect(),r=new $e((e-i.left)/i.width*2-1,-((t-i.top)/i.height)*2+1),s=new _f;s.setFromCamera(r,this.camera);let a=null,o=1/0;const l=new bi,c=new z;for(const u of this.bodies)if(l.setFromObject(u).expandByScalar(.2),s.ray.intersectBox(l,c)){const d=c.distanceTo(this.camera.position);d<o&&(o=d,a=u.userData.lamp)}return a}select(e,t=[]){const i=e===null?void 0:this.bodies[e];this.marker.visible=!!i,i&&(this.marker.position.copy(i.position),this.marker.quaternion.copy(i.quaternion));for(const r of this.groupMarkers)this.world.remove(r);this.groupMarkers=t.filter(r=>r!==e&&this.bodies[r]).map(r=>{const s=new Ho(this.marker.geometry,this.marker.material);return s.position.copy(this.bodies[r].position),s.quaternion.copy(this.bodies[r].quaternion),s.userData.groupMarker=r,this.world.add(s),s}),this.stale=!0}get groupOutlined(){return this.groupMarkers.length}setStage(e,t=!1,i=performance.now()){const r=[];for(const[s,a]of this.curtains){const o=e.opens?.[s];if(o===void 0)continue;const l=t?e.openTimes?.[s]??0:0;if(l>0&&o!==a.open){Object.assign(a,{from:a.open,to:o,start:i,duration:l*1e3}),this.stale=!0;continue}if(a.duration>0&&a.to===o||(a.duration=0,a.to=o,a.open===o))continue;const c=fn.boundsOf(this.pieces.get(s));c&&r.push(c),a.open=o,zu(a.cloths,a.shape,o);const u=fn.boundsOf(this.pieces.get(s));u&&r.push(u),this.stale=!0}for(const[s,a]of this.pieces){const o=e.pieces?.[s]??!0;if(a[0].visible===o)continue;const l=fn.boundsOf(a)??(a[0].updateMatrixWorld(),new bi().setFromObject(a[0]));r.push(l);for(const c of a)c.visible=o}for(const s of e.actors??[]){const a=this.actors.get(s.id);if(!a)continue;const o=this.figures[a.female?"female":"male"],l=o[s.pose]??o.standing,c=fn.boundsOf(a.meshes);let u=!1;for(const f of a.meshes){const p=f.matrix.clone(),_=f.visible,x=f.geometry;f.visible=s.visible,f.geometry=l,f.position.set(...s.position),f.rotation.y=s.facing*Math.PI/180,f.scale.setScalar(a.height),f.updateMatrix(),f.updateMatrixWorld(),(_!==f.visible||x!==l||!p.equals(f.matrix))&&(u=!0)}if(!u)continue;c&&r.push(c);const d=fn.boundsOf(a.meshes);d&&r.push(d)}this.dirtyLampsSeeing(r),this.updateBlockingMarker()}setSightRays(e){if(this.sightRays&&(this.world.remove(this.sightRays),this.sightRays.geometry.dispose(),this.sightRays.material.dispose(),this.sightRays=null,this.stale=!0),e.length===0)return;const t=new Float32Array(e.length*6),i=new Float32Array(e.length*6);e.forEach((a,o)=>{t.set([...a.from,...a.to],o*6);const l=new mt(a.color);i.set([l.r,l.g,l.b,l.r,l.g,l.b],o*6)});const r=new un;r.setAttribute("position",new xn(t,3)),r.setAttribute("color",new xn(i,3));const s=new al({vertexColors:!0,depthTest:!1,transparent:!0,opacity:.9});this.sightRays=new Ho(r,s),this.sightRays.renderOrder=10,this.world.add(this.sightRays),this.stale=!0}get sightRayCount(){return this.sightRays?this.sightRays.geometry.getAttribute("position").count/2:0}occludersChanged(){this.lamps.forEach((e,t)=>this.dirtyOcclusion.add(t)),this.stale=!0}addPiece(e,t,i){const{geometries:r,cloths:s}=Yw(t,i),a=t.shape==="curtain",o=this.surfaceMaterial(new mt(e.color),t.opacity,a),l=new As;for(const u of r){const d=new Ht(u,o);d.userData.piece=e.piece,l.add(d)}Tf(l,t),this.world.add(l);const c=[l];if(e.occluder){const u=new As;for(const d of r)u.add(new Ht(d,this.occlusionMaterial));Tf(u,t),this.occluders.add(u),c.push(u)}this.pieces.set(e.piece,c),this.pieceBoxes.set(e.piece,JSON.stringify(e)),t.split?this.curtains.set(e.piece,{shape:t,cloths:s,open:i,from:i,to:i,start:0,duration:0}):this.curtains.delete(e.piece)}addBox(e,t=0){if(e.piece&&e.shape){this.addPiece(e,e.shape,t);return}const i=new Zn(...e.size),r=new Ht(i,this.surfaceMaterial(new mt(e.color)));r.position.set(...e.center),r.rotation.y=e.rotationY*Math.PI/180,r.updateMatrixWorld(),this.world.add(r);const s=[r];if(e.occluder){const a=new Ht(i,this.occlusionMaterial);a.position.copy(r.position),a.rotation.copy(r.rotation),a.updateMatrixWorld(),this.occluders.add(a),s.push(a)}e.piece&&(r.userData.piece=e.piece,this.pieces.set(e.piece,s),this.pieceBoxes.set(e.piece,JSON.stringify(e)))}addFigure(e){const t=this.figures[e.female?"female":"male"].standing,i=new Ht(t,this.surfaceMaterial(new mt(e.color))),r=new Ht(t,this.occlusionMaterial);i.visible=r.visible=!1,i.userData.actor=e.id,this.world.add(i),this.occluders.add(r),this.actors.set(e.id,{height:e.height,color:e.color,female:e.female??!1,meshes:[i,r]})}removeMeshes(e,t){for(const i of e)i.removeFromParent(),i.traverse(r=>{r instanceof Ht&&(r.material!==this.occlusionMaterial&&r.material.dispose(),t&&r.geometry.dispose())})}static boundsOf(e){const t=e[0];return t?.visible?(t.updateMatrixWorld(),new bi().setFromObject(t)):null}syncBlocking(e,t){const i=[],r=new Set(e.map(a=>a.piece));for(const[a,o]of[...this.pieces]){if(r.has(a))continue;const l=fn.boundsOf(o);l&&i.push(l),this.removeMeshes(o,!0),this.pieces.delete(a),this.pieceBoxes.delete(a),this.curtains.delete(a)}for(const a of e){if(!a.piece||this.pieceBoxes.get(a.piece)===JSON.stringify(a))continue;const o=this.pieces.get(a.piece);let l=!0;const c=this.curtains.get(a.piece)?.to??0;if(o){l=o[0].visible;const f=fn.boundsOf(o);f&&i.push(f),this.removeMeshes(o,!0)}this.addBox(a,c);const u=this.pieces.get(a.piece);for(const f of u)f.visible=l;const d=fn.boundsOf(u);d&&i.push(d)}const s=new Set(t.map(a=>a.id));for(const[a,o]of[...this.actors]){if(s.has(a))continue;const l=fn.boundsOf(o.meshes);l&&i.push(l),this.removeMeshes(o.meshes,!1),this.actors.delete(a)}for(const a of t){const o=this.actors.get(a.id);if(!o)this.addFigure(a);else{if(o.color!==a.color){const l=new mt(a.color);o.meshes[0].material.uniforms.albedo.value.set(l.r,l.g,l.b),o.color=a.color}o.height=a.height,o.female=a.female??!1}}this.dirtyLampsSeeing(i),this.updateBlockingMarker(),this.stale=!0}pickBlocking(e,t){const i=this.rayAt(e,t),r=[...[...this.actors.values()].map(o=>o.meshes[0]),...[...this.pieces.values()].map(o=>o[0])].filter(o=>o.visible),s=i.intersectObjects(r,!0)[0];if(!s)return null;const a=s.object.userData;return a.actor?{kind:"actor",id:a.actor,distance:s.distance}:{kind:"piece",id:a.piece,distance:s.distance}}floorPoint(e,t){const i=new z;return this.rayAt(e,t).ray.intersectPlane(new vi(new z(0,1,0),0),i)?[i.x,i.z]:null}aimPoint(e,t){const i=this.rayAt(e,t),r=[...[...this.actors.values()].map(o=>o.meshes[0]),...[...this.pieces.values()].map(o=>o[0])].filter(o=>o.visible),s=i.intersectObjects(r,!0)[0];if(s)return[s.point.x,s.point.y,s.point.z];const a=new z;return i.ray.intersectPlane(new vi(new z(0,1,0),0),a)?[a.x,0,a.z]:null}lampDistance(e,t,i){const r=this.bodies[i],s=new z;return!r||!this.rayAt(e,t).ray.intersectBox(new bi().setFromObject(r),s)?1/0:s.distanceTo(this.camera.position)}dragTo(e,t,i){const r=e.kind==="actor"?this.actors.get(e.id)?.meshes:this.pieces.get(e.id);if(!r)return;const s=[],a=fn.boundsOf(r);a&&s.push(a);for(const l of r)l.position.x=t,l.position.z=i,l.updateMatrix(),l.updateMatrixWorld();const o=fn.boundsOf(r);o&&s.push(o),this.dirtyLampsSeeing(s),this.updateBlockingMarker(),this.stale=!0}set cameraControls(e){this.controls.enabled=e}selectBlocking(e){this.blockingSelected=e,this.updateBlockingMarker(),this.stale=!0}updateBlockingMarker(){const e=this.blockingSelected,t=e?e.kind==="actor"?this.actors.get(e.id)?.meshes[0]:this.pieces.get(e.id)?.[0]:void 0;this.blockingMarker.visible=!!t?.visible,t?.visible&&(t.updateMatrixWorld(),this.blockingMarker.box.setFromObject(t).expandByScalar(.03))}rayAt(e,t){const i=this.renderer.domElement.getBoundingClientRect(),r=new $e((e-i.left)/i.width*2-1,-((t-i.top)/i.height)*2+1),s=new _f;return s.setFromCamera(r,this.camera),s}dirtyLampsSeeing(e,t=this.dirtyOcclusion){if(e.length===0)return;const i=new En(90,1,.05,40),r=new wd,s=new Rt;this.lamps.forEach((a,o)=>{this.dirtyOcclusion.has(o)||t.has(o)||(this.occlusionCamera(o,i),r.setFromProjectionMatrix(s.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse)),e.some(l=>r.intersectsBox(l))&&t.add(o))}),this.stale=!0}occlusionCamera(e,t){const i=e*Mn*4,r=this.lampData[i+ft.Position*4+3],s=this.lampData[i+ft.Extra*4+3],a=this.lamps[e];return t.fov=2*Math.atan(r*Vo)*180/Math.PI,t.far=s,t.position.set(...a.position),t.up.set(this.lampData[i+ft.Up*4],this.lampData[i+ft.Up*4+1],this.lampData[i+ft.Up*4+2]),t.lookAt(new z(...a.position).add(this.direction(e))),t.updateProjectionMatrix(),t.updateMatrixWorld(),s}resize(){const e=Math.max(1,this.host.clientWidth),t=Math.max(1,this.host.clientHeight);this.renderer.setSize(e,t,!0),this.camera.aspect=e/t,this.camera.updateProjectionMatrix();const i=this.renderer.getPixelRatio();this.sceneTarget.dispose(),this.beamTarget.dispose(),this.sceneTarget=this.makeSceneTarget(Math.round(e*i),Math.round(t*i));const r=this.settings.beamDivisor;this.beamTarget=this.makeBeamTarget(Math.max(1,Math.round(e*i/r)),Math.max(1,Math.round(t*i/r)));const s=this.composite.material;s.uniforms.sceneColor.value=this.sceneTarget.texture,s.uniforms.beamColor.value=this.beamTarget.texture;for(const a of this.beamMaterials)a.uniforms.screenSize.value.set(e*i,t*i);this.stale=!0}makeSceneTarget(e,t){const i=new wi(e,t,{type:Qr});return i.depthTexture=new Td(e,t,Sr),i}makeBeamTarget(e,t){return new wi(e,t,{type:Qr,depthBuffer:!1})}fillLampTable(){this.lamps.forEach((e,t)=>this.writeMechanics(t)),this.lampTable.needsUpdate=!0}updateLamp(e,t){if(e<0||e>=this.lamps.length)return;this.lamps[e]=t;const i=(e*Mn+ft.Light)*4,r=Array.from(this.lampData.subarray(i,i+3)),s=(e*Mn+ft.Extra)*4+2,a=this.lampData[s];this.writeMechanics(e),this.lampData.set(r,i),this.lampData[s]=a,this.levelsDirty=!0,this.stale=!0}writeMechanics(e){const t=this.lamps[e],i=t.shutters,r=t.barndoors,s=(a,o)=>this.lampData.set(o,(e*Mn+a)*4);s(ft.Right,[0,0,0,t.falloff]),s(ft.Up,[0,0,0,t.iris]),s(ft.Light,[0,0,0,i?1:0]),s(ft.ShutterDepth,i?[i[0],i[2],i[4],i[6]]:[0,0,0,0]),s(ft.ShutterAngle,i?[i[1],i[3],i[5],i[7]]:[0,0,0,0]),s(ft.Barndoor,r?[r[0],r[1],r[2],r[3]]:[0,0,0,0]),s(ft.Extra,[i?i[8]:0,r?r[4]:0,e<Ln*Ln?e:-1,0]),this.writeGeometry(e)}lampRow(e){return Array.from(this.lampData.subarray(e*Mn*4,(e+1)*Mn*4))}direction(e){const t=e*Nn;return new z(this.looks[t+Mt.DirX],this.looks[t+Mt.DirY],this.looks[t+Mt.DirZ]).normalize()}writeGeometry(e){const t=this.lamps[e],i=new z(0,1,0),r=new z(...t.position),s=this.direction(e),a=this.looks[e*Nn+Mt.Field],o=new z().crossVectors(s,Math.abs(s.y)>.999?new z(0,0,-1):i).normalize(),l=new z().crossVectors(o,s).normalize(),c=Math.tan(a/2*Math.PI/180),u=iE(r,s,a*Math.PI/360),d=e*Mn*4;this.lampData.set([r.x,r.y,r.z,c],d+ft.Position*4),this.lampData.set([s.x,s.y,s.z,t.softness],d+ft.Direction*4),this.lampData.set([o.x,o.y,o.z],d+ft.Right*4),this.lampData.set([l.x,l.y,l.z],d+ft.Up*4),this.lampData[d+ft.Extra*4+3]=u}placeBeam(e){const t=e*Mn*4,i=this.lampData[t+ft.Position*4+3],r=this.lampData[t+ft.Extra*4+3],s=new z(...this.lamps[e].position).add(this.direction(e)),a=this.beamMeshes[e];if(a){a.lookAt(s);const o=i*Vo*r;a.scale.set(o,o,r)}this.bodies[e]?.lookAt(s)}buildStage(e){for(const r of e.boxes)this.addBox(r);for(const r of e.actors??[])this.addFigure(r);this.blockingMarker.visible=!1,this.world.add(this.blockingMarker);const t=new Zn(.25,.25,.4),i=new Sd({color:723723});this.lamps.forEach((r,s)=>{const a=new Ht(t,i);a.position.set(...r.position),a.lookAt(new z(...r.position).add(this.direction(s))),a.userData.lamp=s,this.bodies.push(a),this.world.add(a)}),this.marker.visible=!1,this.world.add(this.marker)}surfaceMaterial(e,t=1,i=!1){const r=new Jn({glslVersion:Es,side:i?ai:ji,transparent:t<1,depthWrite:t>=1,uniforms:{lampData:{value:this.lampTable},lampCount:{value:this.lamps.length},occlusionAtlas:{value:this.occlusion.texture},albedo:{value:new z(e.r,e.g,e.b)},exposure:{value:Rf},opacity:{value:t}},vertexShader:`
        out vec3 worldPos;
        out vec3 worldNormal;
        void main() {
          vec4 w = modelMatrix * vec4(position, 1.0);
          worldPos = w.xyz;
          worldNormal = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,fragmentShader:`
        precision highp float;
        ${Sf}
        uniform vec3 albedo;
        uniform float exposure;
        uniform float opacity;
        in vec3 worldPos;
        in vec3 worldNormal;
        out vec4 color;
        void main() {
          vec3 n = normalize(worldNormal);
          if (!gl_FrontFacing) n = -n;
          vec3 lux = vec3(0.0);
          for (int i = 0; i < lampCount; i++) {
            vec4 light = lampAt(i, ${ft.Light});
            if (light.r + light.g + light.b <= 0.0) continue;
            Lamp l = loadLamp(i);
            vec3 s = lampSpace(l, worldPos);
            if (s.z < 0.05 || dot(s.xy, s.xy) > 1.4) continue;
            float m = lampMask(l, s.xy);
            if (m <= 0.0) continue;
            vec3 v = worldPos - l.pos.xyz;
            float d2 = max(dot(v, v), 0.01);
            float ndl = dot(n, -v * inversesqrt(d2));
            // Gauze glows lit from behind too.
            if (opacity < 1.0) ndl = abs(ndl);
            ndl = max(ndl, 0.0);
            if (ndl <= 0.0) continue;
            lux += l.light.rgb * (m * ndl * lampOcclusion(l, s.xy, s.z) / d2);
          }
          color = vec4(albedo * (lux * exposure + 0.002), opacity);
        }`});return this.surfaceMaterials.push(r),r}buildBeams(){const e=new Zn(2,2,1);e.translate(0,0,.5),this.lamps.forEach((t,i)=>{const r=i*Mn*4,s=this.lampData[r+ft.Position*4+3],a=this.lampData[r+ft.Extra*4+3],o=this.beamMaterial(i),l=new Ht(e,o);l.position.set(...t.position),l.lookAt(new z(...t.position).add(this.direction(i)));const c=s*Vo*a;l.scale.set(c,c,a),l.frustumCulled=!1,l.visible=!1,this.beamMeshes.push(l),this.beams.add(l)})}beamMaterial(e){const t=new Jn({glslVersion:Es,uniforms:{lampData:{value:this.lampTable},lampCount:{value:this.lamps.length},occlusionAtlas:{value:this.occlusion.texture},lampIndex:{value:e},haze:{value:this.haze},gain:{value:eE},sceneDepth:{value:null},screenSize:{value:new $e(1,1)},inverseProjection:{value:new Rt},cameraWorld:{value:new Rt}},vertexShader:`
        out vec3 worldPos;
        void main() {
          vec4 w = modelMatrix * vec4(position, 1.0);
          worldPos = w.xyz;
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,fragmentShader:`
        precision highp float;
        ${Sf}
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
        }`,side:gn,transparent:!0,depthTest:!1,depthWrite:!1,blending:Kc});return this.beamMaterials.push(t),t}compositeMaterial(){return new Jn({glslVersion:Es,uniforms:{sceneColor:{value:null},beamColor:{value:null},exposure:{value:Rf}},vertexShader:`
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
        }`,depthTest:!1,depthWrite:!1})}renderOcclusion(){if(this.dirtyOcclusion.size===0)return;const e=new En(90,1,.05,40),t=this.settings.tileSize;this.renderer.setRenderTarget(this.occlusion),this.occlusion.scissorTest=!0;for(const i of this.dirtyOcclusion){if(i>=Ln*Ln)continue;const r=i*Mn*4,s=this.occlusionCamera(i,e);this.occlusionMaterial.uniforms.range.value=s;const a=i%Ln*t,o=Math.floor(i/Ln)*t;this.occlusion.viewport.set(a,o,t,t),this.occlusion.scissor.set(a,o,t,t),this.renderer.setRenderTarget(this.occlusion),this.renderer.setClearColor(16777215,1),this.renderer.clear(!0,!0,!1),this.renderer.render(this.occluders,e),this.stats.occlusionRenders++,this.lampData[r+ft.Extra*4+2]!==i&&(this.lampData[r+ft.Extra*4+2]=i,this.lampTable.needsUpdate=!0)}this.occlusion.scissorTest=!1,this.occlusion.viewport.set(0,0,t*Ln,t*Ln),this.dirtyOcclusion.clear()}}const rE="kloarte",sE=1,aE=/magicq|\.shw$|\.xhw$|status\.dat$/i;let Mc;function oE(){return Mc??=new Promise((n,e)=>{const t=indexedDB.open(rE,sE);t.onupgradeneeded=()=>{const i=t.result;i.createObjectStore("projects",{keyPath:"name"}),i.createObjectStore("files",{keyPath:["project","path"]}).createIndex("project","project")},t.onsuccess=()=>{t.result.onversionchange=()=>{t.result.close(),Mc=void 0},n(t.result)},t.onerror=()=>e(t.error)}),Mc}async function Xa(n,e){const t=await oE();return new Promise((i,r)=>{const s=t.transaction(["projects","files"],n),a=e(s.objectStore("projects"),s.objectStore("files"));s.oncomplete=()=>i(a),s.onerror=()=>r(s.error),s.onabort=()=>r(s.error??new Error("Transaction aborted"))})}function tv(n){return{get result(){return n.result}}}let Df=!1;async function nv(){if(!Df){Df=!0;try{await navigator.storage?.persist?.()}catch{}}}function Vu(n,e){if(!n.trim()||/[\\/]/.test(n))throw new Error(`Not a project name: ${n}`);if(e!==void 0&&(aE.test(e)||e.startsWith("/")||e.split("/").includes("..")))throw new Error(`Kloarte keeps no ${e}`)}async function lE(){return[...(await Xa("readonly",e=>tv(e.getAll()))).result].sort((e,t)=>e.name.localeCompare(t.name))}async function cE(n){return(await Xa("readonly",(t,i)=>tv(i.index("project").getAll(IDBKeyRange.only(n))))).result}async function Lf(n,e){Vu(n),e.forEach(t=>Vu(n,t.path)),await nv(),await Xa("readwrite",(t,i)=>{const r=i.index("project").getAllKeys(IDBKeyRange.only(n));r.onsuccess=()=>{for(const s of r.result)i.delete(s);for(const s of e)i.put(iv(n,s.path,s.content));t.put({name:n,saved:new Date().toISOString(),files:e.length})}})}async function uE(n,e,t){Vu(n,e),await nv(),await Xa("readwrite",(i,r)=>{r.put(iv(n,e,t));const s=r.index("project").count(IDBKeyRange.only(n));s.onsuccess=()=>i.put({name:n,saved:new Date().toISOString(),files:s.result})})}async function dE(n){await Xa("readwrite",(e,t)=>{const i=t.index("project").getAllKeys(IDBKeyRange.only(n));i.onsuccess=()=>i.result.forEach(r=>t.delete(r)),e.delete(n)})}function iv(n,e,t){return typeof t=="string"?{project:n,path:e,text:t}:{project:n,path:e,blob:t}}const rv=/\.(ya?ml|json)$/i,Nd=/(^|\/)(\.git|\.vscode|node_modules)(\/|$)|magicq|\.shw$|\.xhw$|status\.dat$/i,hE=8*1024*1024;function Ud(n,e){return rv.test(n)&&!Nd.test(n)&&e<=hE}const fE=typeof window<"u"&&typeof window.showDirectoryPicker=="function";async function Gu(n,e,t){for await(const[i,r]of n.entries()){const s=e+i;if(r.kind==="directory")Nd.test(s+"/")||await Gu(r,s+"/",t);else{const a=await r.getFile();Ud(s,a.size)&&t.push({path:s,text:await a.text()})}}}async function pE(n,e){const t=e.split("/");try{let i=n;for(const s of t.slice(0,-1))i=await i.getDirectoryHandle(s);return await(await(await i.getFileHandle(t[t.length-1])).getFile()).text()}catch(i){if(i.name==="NotFoundError")return;throw i}}async function mE(n,e,t){if(Nd.test(e)||!rv.test(e))throw new Error(`Kloarte writes no ${e}`);const i=e.split("/");let r=n;for(const o of i.slice(0,-1))r=await r.getDirectoryHandle(o,{create:!0});const a=await(await r.getFileHandle(i[i.length-1],{create:!0})).createWritable();await a.write(t),await a.close()}async function vE(){if(fE)try{const n=await window.showDirectoryPicker({id:"kloarte-project",mode:"readwrite"}),e=[];return await Gu(n,"",e),{name:n.name,files:e,write:(t,i)=>mE(n,t,i),read:t=>pE(n,t),reread:async()=>{const t=[];return await Gu(n,"",t),t}}}catch(n){if(n.name==="AbortError")return null;throw n}return new Promise(n=>{const e=document.createElement("input");e.type="file",e.webkitdirectory=!0,e.addEventListener("change",async()=>{const t=[...e.files??[]];if(t.length===0)return n(null);const i=t[0].webkitRelativePath.split("/")[0],r=[];for(const s of t){const a=s.webkitRelativePath.split("/").slice(1).join("/");Ud(a,s.size)&&r.push({path:a,text:await s.text()})}n({name:i,files:r})}),e.addEventListener("cancel",()=>n(null)),e.click()})}const gE=(()=>{const n=new Uint32Array(256);for(let e=0;e<256;e++){let t=e;for(let i=0;i<8;i++)t=t&1?3988292384^t>>>1:t>>>1;n[e]=t>>>0}return n})();function _E(n){let e=4294967295;for(let t=0;t<n.length;t++)e=gE[(e^n[t])&255]^e>>>8;return(e^4294967295)>>>0}function xE(n){const e=n.getHours()<<11|n.getMinutes()<<5|n.getSeconds()>>1,t=Math.max(1980,n.getFullYear())-1980<<9|n.getMonth()+1<<5|n.getDate();return[e,t]}function bE(n,e,t=new Date){const i=new TextEncoder,[r,s]=xE(t),a=[],o=[];let l=0;for(const f of e){const p=i.encode(`${n}/${f.path}`),_=i.encode(f.text),x=_E(_),v=new Uint8Array(30+p.length),m=new DataView(v.buffer);m.setUint32(0,67324752,!0),m.setUint16(4,20,!0),m.setUint16(6,2048,!0),m.setUint16(8,0,!0),m.setUint16(10,r,!0),m.setUint16(12,s,!0),m.setUint32(14,x,!0),m.setUint32(18,_.length,!0),m.setUint32(22,_.length,!0),m.setUint16(26,p.length,!0),v.set(p,30);const E=new Uint8Array(46+p.length),w=new DataView(E.buffer);w.setUint32(0,33639248,!0),w.setUint16(4,20,!0),w.setUint16(6,20,!0),w.setUint16(8,2048,!0),w.setUint16(10,0,!0),w.setUint16(12,r,!0),w.setUint16(14,s,!0),w.setUint32(16,x,!0),w.setUint32(20,_.length,!0),w.setUint32(24,_.length,!0),w.setUint16(28,p.length,!0),w.setUint32(42,l,!0),E.set(p,46),a.push(v,_),o.push(E),l+=v.length+_.length}const c=o.reduce((f,p)=>f+p.length,0),u=new Uint8Array(22),d=new DataView(u.buffer);return d.setUint32(0,101010256,!0),d.setUint16(8,e.length,!0),d.setUint16(10,e.length,!0),d.setUint32(12,c,!0),d.setUint32(16,l,!0),new Blob([...a,...o,u],{type:"application/zip"})}async function yE(n){const e=new Blob([n]).stream().pipeThrough(new DecompressionStream("deflate-raw"));return new Uint8Array(await new Response(e).arrayBuffer())}async function ME(n){const e=new Uint8Array(await n.arrayBuffer()),t=new DataView(e.buffer);let i=e.length-22;for(;i>=0&&t.getUint32(i,!0)!==101010256;)i--;if(i<0)throw new Error("Dit is geen zip-bestand.");const r=t.getUint16(i+10,!0);let s=t.getUint32(i+16,!0);const a=new TextDecoder,o=[];for(let u=0;u<r;u++){if(t.getUint32(s,!0)!==33639248)throw new Error("Het zip-bestand is beschadigd.");const d=t.getUint16(s+10,!0),f=t.getUint32(s+20,!0),p=t.getUint32(s+24,!0),_=t.getUint16(s+28,!0),x=t.getUint16(s+30,!0),v=t.getUint16(s+32,!0),m=t.getUint32(s+42,!0),E=a.decode(e.subarray(s+46,s+46+_)).replace(/\\/g,"/");if(s+=46+_+x+v,E.endsWith("/")||!Ud(E,p))continue;const w=m+30+t.getUint16(m+26,!0)+t.getUint16(m+28,!0),S=e.subarray(w,w+f);d!==0&&d!==8||o.push({path:E,text:a.decode(d===8?await yE(S):S)})}const l=new Set(o.map(u=>u.path.includes("/")?u.path.split("/")[0]:""));if(l.size===1&&!l.has("")){const[u]=l;return{name:u,files:o.map(d=>({path:d.path.slice(u.length+1),text:d.text}))}}const c=o.find(u=>!u.path.includes("/")&&u.path.endsWith(".kloarte.yaml"));return{name:c?c.path.replace(/\.kloarte\.yaml$/,""):"Project",files:o}}function Go(n,e){const t=URL.createObjectURL(n),i=document.createElement("a");i.href=t,i.download=e,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(t),1e4)}class SE{constructor(e){this.target=e}handler;get active(){return!!this.handler}update(e){e&&!this.handler?(this.handler=t=>{t.preventDefault(),t.returnValue=""},this.target.addEventListener("beforeunload",this.handler)):!e&&this.handler&&(this.target.removeEventListener("beforeunload",this.handler),this.handler=void 0)}}const wE={set:(n,e)=>setTimeout(n,e),clear:n=>clearTimeout(n)};class EE{constructor(e,t=()=>{},i=1e3,r=wE){this.save=e,this.changed=t,this.delay=i,this.timers=r}timer;running;again=!1;state="idle";schedule(){this.stopTimer(),this.timer=this.timers.set(()=>{this.timer=void 0,this.flush()},this.delay),this.running||this.set("pending")}flush(){return this.stopTimer(),this.running?(this.again=!0,this.running):(this.set("saving"),this.running=(async()=>{let e=!1;do{this.again=!1;try{await this.save(),e=!1}catch{e=!0}}while(this.again);this.running=void 0,this.set(e?"failed":this.timer!==void 0?"pending":"idle")})(),this.running)}cancel(){this.stopTimer(),this.again=!1,this.running||this.set("idle")}async idle(){for(;this.running;)await this.running}stopTimer(){this.timer!==void 0&&this.timers.clear(this.timer),this.timer=void 0}set(e){e!==this.state&&(this.state=e,this.changed(e))}}class TE{constructor(e,t){this.folder=e;for(const i of t)this.known.set(i.path,i.text)}known=new Map;async changedOutside(e){const t=[];for(const i of e){const r=await this.folder.read(i);r!==void 0&&r!==this.known.get(i)&&t.push(i)}return t}async write(e,t){await this.folder.write(e,t),this.known.set(e,t)}}async function AE(n){const e=await n?.persisted?.().catch(()=>{}),t=await n?.estimate?.().catch(()=>{});return{persisted:e,usage:t?.usage,quota:t?.quota}}function kf(n){return n<1024*1024?`${Math.max(0,Math.round(n/1024))} kB`:n<1024**3?`${(n/1024**2).toFixed(1).replace(".",",")} MB`:`${(n/1024**3).toFixed(1).replace(".",",")} GB`}function CE(n){const e=n.usage!==void 0&&n.quota?` Gebruikt: ${kf(n.usage)} van ${kf(n.quota)}.`:"";return n.persisted===!0?`De browser bewaart deze projecten blijvend (niet gewist bij plaatsgebrek).${e}`:`${n.persisted===!1?"De browser gaf geen blijvende opslag":"Deze browser zegt niet of de opslag blijvend is"}: bij plaatsgebrek of na een tijd niet gebruiken kan hij deze projecten wissen.${e} Download geregeld een zip als reservekopie.`}function Nf(n){return`kloarte-project:${n}`}class RE{constructor(e,t){this.locks=e,this.lost=t}held;waiting;get project(){return this.held?.project}get awaited(){return this.waiting?.project}async acquire(e,t){if(!this.locks)return this.release(),this.held={project:e,release:()=>{},abort:new AbortController},!0;if(this.held?.project===e)return!0;this.stopWaiting();let i;const r=new Promise(o=>i=o),s={project:e,release:i,abort:new AbortController};t==="wait"&&(this.waiting=s);const a=t==="try"?{ifAvailable:!0}:t==="steal"?{steal:!0}:{signal:s.abort.signal};return new Promise(o=>{this.locks.request(Nf(e),a,l=>{if(!l||s.abort.signal.aborted){o(!1);return}return this.waiting===s&&(this.waiting=void 0),this.dropHeld(),this.held=s,o(!0),r}).catch(()=>{this.waiting===s&&(this.waiting=void 0),this.held===s&&(this.held=void 0,this.lost(e)),o(!1)})})}async heldElsewhere(e){return!this.locks?.query||this.held?.project===e?!1:!!(await this.locks.query().catch(()=>{}))?.held?.some(i=>i.name===Nf(e))}release(){this.stopWaiting(),this.dropHeld()}dropHeld(){const e=this.held;this.held=void 0,e?.release()}stopWaiting(){const e=this.waiting;this.waiting=void 0,e?.abort.abort()}}const PE="kloarte-projects";class DE{channel;constructor(e,t){this.channel=e?.(),this.channel&&(this.channel.onmessage=i=>{const r=i.data;r&&typeof r.saved=="string"&&t(r.saved)})}saved(e){this.channel?.postMessage({saved:e})}close(){this.channel?.close()}}const h=an({project:"",cues:[],step:-1,lamps:[],selected:null,group:[],groupMixed:!1,groupOwn:!1,movers:[],ownLevel:null,details:null,mover:null,mechanics:null,focusing:!1,canMechanics:!0,aiming:!1,haze:40,licence:"Geen licentie (alleen bekijken)",licenceState:"none",licenceInfo:void 0,mode:"",modes:[],edit:{canUndo:!1,canRedo:!1,canSave:!1,unsaved:[]},writable:!1,autosave:!1,saveState:"idle",saveAsk:!1,conflicts:[],storage:"",place:"demo",canEdit:!0,stored:[],dialog:"",newVersion:!1,viewOnly:!1,editNote:"",presenting:!1,screens:[],notes:[],canNote:!0,noteAreas:[],canReview:!0,blocking:null,picked:null,canBlock:!0,canScenery:!0,view:"hall",seat:0,seats:[],cueTable:!1,plan:!1,planA3:!0,sightlines:!1,contextLost:!1,quality:"normal",message:"",stats:""}),Wu=[{value:"direction",label:"Regie"},{value:"acting",label:"Spel"},{value:"lighting",label:"Licht"},{value:"scenery",label:"Decor"},{value:"sightline",label:"Zichtlijnen"},{value:"venue",label:"Zaal en techniek"},{value:"accessSafety",label:"Veiligheid en toegang"},{value:"other",label:"Overig"}],LE={rigging:"Ophanging",dimmingPower:"Dimmers en stroom",console:"Lichttafel",artNetSacn:"Art-Net / sACN",networking:"Netwerk",stageGeometry:"Podium"},sv=[{value:"info",label:"Info"},{value:"medium",label:"Te doen"},{value:"high",label:"Veiligheid / dringend"}];function Yr(n){return Wu.find(e=>e.value===n)?.label??LE[n]??n}function Id(n){return sv.find(e=>e.value===n)?.label??(n==="low"?"Laag":n)}function Od(n){return{hall:"zaal",top:"bovenaanzicht",side:"zijaanzicht",seat:"stoel"}[n??""]??n??""}function kE(n,e){return e?"lighting":n==="seat"?"sightline":n==="top"||n==="side"?"scenery":"direction"}const NE=["direction","acting","lighting","scenery","sightline","venue"];function Fs(n){return["direction","acting","lighting","scenery","sightline"].includes(n)?n:"venue"}function UE(n,e){const t=e.search.toLowerCase().split(/\s+/).filter(Boolean);return n.filter(i=>{if(e.category&&i.category!==e.category||e.status==="open"&&i.done||e.status==="done"&&!i.done||e.author&&(i.author??"")!==e.author)return!1;const r=[i.title,i.text,i.author,i.cueNumber&&`cue ${i.cueNumber}`,i.lampName,i.seat,Yr(i.category)].filter(Boolean).join(" ").toLowerCase();return t.every(s=>r.includes(s))})}function Fd(n){const e=[];return n.cueNumber?e.push(n.cueGone?`cue ${n.cueNumber} (verwijderd)`:`cue ${n.cueNumber}`):e.push("voor de eerste cue"),n.lampName&&e.push(`lamp ${n.lampName}`),n.camera==="seat"&&n.seat?e.push(`stoel ${n.seat}`):n.camera&&e.push(Od(n.camera)),e.join(", ")}function av(n){if(!n)return"";const e=new Date(n);return Number.isNaN(e.getTime())?n:e.toLocaleString("nl-BE",{dateStyle:"short",timeStyle:"short"})}const IE={direction:"regie: maak er een lijst van voor de regisseur, per scène / cue; licht verander je hier niet voor.",acting:"spel: maak er een lijst van voor de spelers en de regie; ga na of de blocking (acteurs per cue) moet veranderen.",lighting:"licht: stel per notitie de wijziging van cuewaarden, focus of mechaniek van de lamp voor.",scenery:"decor: stel de wijziging van decorstukken of van wat ze per cue doen voor.",sightline:"zichtlijnen: controleer het zicht vanaf de genoemde stoelen (review_sightlines) en stel een oplossing voor.",venue:"zaal en techniek: maak er een technische actielijst van voor de zaaltechnicus.",accessSafety:"veiligheid: zet deze bovenaan; stel geen oplossing voor zonder ze uitdrukkelijk te laten bevestigen."};function OE(n,e,t){const i=[...new Set(e.map(s=>s.category))],r=[`Verwerk de notities van het Kloarte-project "${n}" (${e.length} notities, ${t}).`,"Kloarte is een lichtvisualisatie voor theater; het open project is bereikbaar via de Kloarte-MCP-server (list_venue_records, update_venue_record, cuetools).","","Werkwijze:","1. Groepeer de notities per categorie en per cue, met de dringende (veiligheid) eerst.","2. Stel per notitie een concrete actie voor. Per categorie:",...i.map(s=>`   - ${IE[s]??`${Yr(s)}: stel een actie voor.`}`),'3. Staat er "veranderd sinds de notitie" bij een cue, ga dan eerst na of de notitie nog geldt.',"4. Verander niets in het project en bewaar niets (save_project) zonder mijn bevestiging; zet een notitie pas op afgehandeld (status resolved) als ik dat zeg.","5. Eindig met een korte lijst van open vragen.","","Notities:"];for(const s of e){const a=[Yr(s.category),Id(s.severity),s.done?"afgehandeld":"open",Fd(s)+(s.changed?" (cue veranderd sinds de notitie)":""),[s.author,av(s.occurredAt)].filter(Boolean).join(", ")].filter(Boolean);r.push(`- [${s.id}] ${a.join(" | ")}`);for(const o of s.text.split(`
`))r.push(`  ${o}`)}return r.join(`
`)+`
`}function FE(n){const e=n??"";return/[",\r\n]/.test(e)?`"${e.replace(/"/g,'""')}"`:e}function zE(n){const e=["id","categorie","ernst","status","cue","veranderd","lamp","zicht","stoel","auteur","datum","titel","tekst"],t=n.map(i=>[i.id,Yr(i.category),Id(i.severity),i.done?"afgehandeld":"open",i.cueNumber??"",i.changed?"ja":"",i.lampName??"",Od(i.camera),i.seat??"",i.author??"",i.occurredAt??"",i.title,i.text]);return[e,...t].map(i=>i.map(FE).join(",")).join(`\r
`)+`\r
`}function BE(n,e){const t=(n??"").trim().toLowerCase();return t!==""&&t===e.name.trim().toLowerCase()}function Sc(n,e,t,i=e){return t.review?"":BE(n,t)?!t.areas.includes(Fs(e))||!t.areas.includes(Fs(i))?"Je licentie laat geen notities in deze categorie toe.":"":"Je licentie laat niet toe notities van anderen te veranderen (claim notes:review)."}function HE(n){const e=[];let t=[],i="",r=!1;for(let s=0;s<n.length;s++){const a=n[s];r?a==='"'&&n[s+1]==='"'?(i+='"',s++):a==='"'?r=!1:i+=a:a==='"'?r=!0:a===","?(t.push(i),i=""):a===`
`||a==="\r"?(a==="\r"&&n[s+1]===`
`&&s++,t.push(i),e.push(t),t=[],i=""):i+=a}return(i||t.length)&&(t.push(i),e.push(t)),e}function VE(n,e){document.getElementById("print-view")?.remove();const[t=[],...i]=HE(e),r=document.createElement("div");r.id="print-view";const s=document.createElement("h1");s.textContent=n;const a=document.createElement("table"),o=a.createTHead().insertRow();for(const u of t){const d=document.createElement("th");d.textContent=u,o.appendChild(d)}const l=a.createTBody();for(const u of i){const d=l.insertRow();for(const f of u)d.insertCell().textContent=f}r.append(s,a),document.body.appendChild(r),document.body.classList.add("printing");const c=()=>{document.body.classList.remove("printing"),r.remove(),window.removeEventListener("afterprint",c)};window.addEventListener("afterprint",c),window.print()}const Uf={in:20,out:4};function GE(n){return`${Co(n.x)} ${Co(n.y)} ${Co(n.width)} ${Co(n.height)}`}function Co(n){return Math.round(n*100)/100}function WE(n,e,t){if(!(e>0&&t>0)||!(n.width>0&&n.height>0))return{...n};const i=e/t;if(n.width/n.height>i){const s=n.width/i;return{x:n.x,y:n.y-(s-n.height)/2,width:n.width,height:s}}const r=n.height*i;return{x:n.x-(r-n.width)/2,y:n.y,width:r,height:n.height}}function XE(n,e,t,i,r){const s=r.width/Uf.in,a=r.width*Uf.out,o=Math.min(a,Math.max(s,n.width/e)),l=o/n.width,c=n.height*l,u=n.x+t*n.width,d=n.y+i*n.height;return{x:u-t*o,y:d-i*c,width:o,height:c}}function jE(n,e,t,i){const r=i>0?n.width/i:0;return{...n,x:n.x-e*r,y:n.y-t*r}}function $E(n){return n<0?1.2:n>0?1/1.2:1}function qE(n){const e=n?.closest("[data-lamp]")?.getAttribute("data-lamp");return e==null||!/^\d+$/.test(e)?null:Number(e)}function YE(n,e){return`${n.replace(/[\\/:*?"<>|]+/g,"_").trim()||"Kloarte"} lichtplan ${e?"A3":"A4"}.pdf`}const ov="kloarte",KE="kloarte-present";function ZE(n){const e=t=>Math.round(t*1e3)/1e3;return{position:n.position.map(e),target:n.target.map(e),fov:Math.round(n.fov*100)/100}}function JE(n,e,t){return n>0?e-Math.max(0,t-n):e-1e9}class QE{constructor(e,t,i=new BroadcastChannel(ov)){this.source=e,this.window=t,this.channel=i,this.channel.onmessage=r=>this.receive(r.data)}channel;last="";projectTimer;connected=!1;get open(){return this.channel!==null}tick(e){if(!this.channel)return;if(this.window?.closed){this.close(!1);return}if(!this.connected)return;const t=JSON.stringify(e);t!==this.last&&(this.last=t,this.post({type:"state",state:e}))}projectChanged(){!this.channel||!this.connected||this.projectTimer!==void 0||(this.projectTimer=setTimeout(()=>{this.projectTimer=void 0,this.sendProject()},300))}close(e=!0){this.channel&&(e&&this.post({type:"bye",from:"main"}),clearTimeout(this.projectTimer),this.projectTimer=void 0,this.channel.onmessage=null,this.channel.close(),this.channel=null,this.connected=!1,e&&this.window&&!this.window.closed&&this.window.close(),this.window=null,this.source.ended())}receive(e){e.type==="hello"?(this.connected=!0,this.last="",this.sendProject()):e.type==="bye"&&e.from==="present"&&this.close(!1)}sendProject(){const e=this.source.project();e&&this.post({type:"project",...e}),this.last=""}post(e){this.channel?.postMessage(e)}}function eT(n,e=new BroadcastChannel(ov),t=window){let i,r=!0;const s=o=>{r&&(r=!1,o&&e.postMessage({type:"bye",from:"present"}),e.onmessage=null,e.close(),t.removeEventListener("pagehide",a))},a=()=>s(!0);return e.onmessage=o=>{const l=o.data;l.type==="project"?(n.openProject(l.name,l.files),i&&n.applyState(i)):l.type==="state"?(i=l.state,n.applyState(i)):l.type==="bye"&&l.from==="main"&&(s(!1),n.ended())},t.addEventListener("pagehide",a),e.postMessage({type:"hello"}),()=>s(!0)}async function tT(n=4e3){const e=window;if(typeof e.getScreenDetails!="function")return[];try{const t=await Promise.race([e.getScreenDetails(),new Promise((i,r)=>setTimeout(()=>r(new Error("timeout")),n))]);return t.screens.filter(i=>i!==t.currentScreen)}catch{return[]}}function nT(n){const e=new URLSearchParams(n.search),t=new URLSearchParams;for(const i of["dpr","nosw"])e.has(i)&&t.set(i,e.get(i));return t.set("present","1"),`${n.pathname}?${t.toString()}`}function iT(n){return window.open(n,KE,"popup,width=960,height=540")}function If(n,e){try{n.moveTo(e.availLeft,e.availTop),n.resizeTo(e.availWidth,e.availHeight)}catch{}}const rT=.05,Vn=15;let mn=null;function Of(n,e=!1){const t=e?.01:rT;return Math.round(Math.round(n/t)*t*100)/100}function hi(n,e=!1){const t=n==="actor"?h.canBlock:h.canScenery;return!t&&!e&&(h.message=n==="actor"?"Je licentie laat de blokkering niet toe (claim blocking:edit).":"Je licentie laat het decor bewerken niet toe (claim scenery:edit)."),t}function Al(){if(!R.core)return;const n=R.core.blockingAt(h.step);n.actors&&(h.blocking=n,h.picked&&!(h.picked.kind==="actor"?n.actors:n.pieces).some(e=>e.id===h.picked.id)&&(h.picked=null),R.renderer?.syncBlocking(n.boxes,n.figures),R.renderer?.setStage(R.core.stageAfter(h.step)),R.renderer?.selectBlocking(h.picked),R.scene&&(R.scene.boxes=[...R.scene.boxes.filter(e=>!e.piece),...n.boxes],R.scene.actors=n.figures))}function na(n){h.picked=n,n&&h.selected!==null&&R.select(null),R.renderer?.selectBlocking(n)}function Ci(n,e="Die waarde kan niet (buiten bereik of ongeldig)."){return n?Ut():(h.message=e,Al()),n}function ar(n,e){return!!R.core&&hi("actor")&&Ci(R.core.moveActor(h.step,n,e))}function sT(n){return!!R.core&&h.step>=0&&hi("actor")&&Ci(R.core.trackActor(h.step,n))}function aT(n){if(!R.core||!hi("actor"))return"";const e=R.core.addActor({name:n.trim()||`Acteur ${(h.blocking?.actors.length??0)+1}`},0,0);return Ci(!!e,"Een acteur heeft een naam nodig.")&&(na({kind:"actor",id:e}),h.message=`Acteur toegevoegd (id ${e}); hij staat vanaf het begin op het toneel.`),e}function Ro(n,e){return!!R.core&&hi("actor")&&Ci(R.core.updateActor(n,e))}function oT(n){if(!R.core||!hi("actor"))return!1;const e=Ci(R.core.removeActor(n));return e&&(h.message="Acteur verwijderd (ongedaan maken brengt hem terug)."),e}function lT(n){if(!R.core||!hi("piece"))return"";const e=R.core.addPiece({shape:n});return Ci(!!e)&&(na({kind:"piece",id:e}),h.message=`Decorstuk toegevoegd (id ${e}).`),e}function Bt(n,e){return!!R.core&&hi("piece")&&Ci(R.core.updatePiece(n,e))}function cT(n){if(!R.core||!hi("piece"))return!1;const e=Ci(R.core.removePiece(n));return e&&(h.message="Decorstuk verwijderd (ongedaan maken brengt het terug)."),e}function uT(n,e){return!!R.core&&h.step>=0&&hi("piece")&&Ci(R.core.setPieceInCue(h.step,n,e))}function Ff(n,e,t=null){return!!R.core&&h.step>=0&&hi("piece")&&Ci(R.core.setCurtainInCue(h.step,n,e,t))}function dT(n){if(n.kind==="actor"){const t=h.blocking?.actors.find(i=>i.id===n.id)?.place.position;return t?[t[0],t[2]]:null}const e=h.blocking?.pieces.find(t=>t.id===n.id)?.position;return e?[e[0],e[2]]:null}function hT(n){const e=R.renderer;if(!e||n.button!==0)return!1;const t=e.pickBlocking(n.clientX,n.clientY);if(!t)return!1;const i=e.pick(n.clientX,n.clientY);if(i!==null&&e.lampDistance(n.clientX,n.clientY,i)<t.distance)return!1;const r={kind:t.kind,id:t.id};na(r);const s=e.floorPoint(n.clientX,n.clientY),a=dT(r);return!s||!a||!hi(r.kind,!0)||(e.cameraControls=!1,mn={pick:r,offset:[a[0]-s[0],a[1]-s[1]],at:a,start:a,moved:!1},n.currentTarget?.setPointerCapture?.(n.pointerId)),!0}function fT(n){if(!mn||!R.renderer)return;const e=R.renderer.floorPoint(n.clientX,n.clientY);if(!e)return;const t=[Of(e[0]+mn.offset[0],n.shiftKey),Of(e[1]+mn.offset[1],n.shiftKey)];t[0]===mn.at[0]&&t[1]===mn.at[1]||(mn.at=t,mn.moved=t[0]!==mn.start[0]||t[1]!==mn.start[1],R.renderer.dragTo(mn.pick,t[0],t[1]),h.message=`${mn.pick.kind==="actor"?"Acteur":"Decorstuk"} naar x ${t[0].toFixed(2)} m, z ${t[1].toFixed(2)} m${n.shiftKey?"":" (Shift: vrij)"}`)}function pT(){if(!mn)return!1;const{pick:n,at:e,moved:t}=mn;return mn=null,R.renderer&&(R.renderer.cameraControls=!0),t&&((n.kind==="actor"?ar(n.id,{x:e[0],z:e[1]}):Bt(n.id,{x:e[0],z:e[1]}))||Ut()),!0}const wc={"":"Alles",director:"Regisseur","lighting-designer":"Lichtontwerper","set-designer":"Scenograaf",technician:"Technicus"},Po={"":"Alle panelen en alles wat je licentie toelaat",director:"Cues afspelen, standpunten, notities, blokkering en zichtlijnen; het licht verandert niet als je op het toneel klikt","lighting-designer":"Lampen, cues, cuetabel, lichtplan, papierwerk en (bekijken) blokkering","set-designer":"Decor en acteurs, zichtlijnen, lichtplan en notities",technician:"Lampgegevens (DMX, focus), cuetabel, lichtplan, papierwerk en notities over zaal en techniek"},lv={lamps:!0,blocking:!0,cueTable:!0,plan:!0,paperwork:!0,sightlines:!0},cv={"":lv,director:{lamps:!1,blocking:!0,cueTable:!1,plan:!1,paperwork:!1,sightlines:!0},"lighting-designer":{lamps:!0,blocking:!0,cueTable:!0,plan:!0,paperwork:!0,sightlines:!0},"set-designer":{lamps:!1,blocking:!0,cueTable:!1,plan:!0,paperwork:!1,sightlines:!0},technician:{lamps:!0,blocking:!1,cueTable:!0,plan:!0,paperwork:!0,sightlines:!1}};function Cl(n){return cv[n]??lv}function Xu(n){return n in cv}function mT(n,e){return n.length===1&&Xu(n[0])?n[0]:e&&n.includes(e)&&Xu(e)?e:""}const Ec={"":"",director:"Regisseursmodus: een klik op het toneel verandert geen licht.","lighting-designer":"Lichtontwerp: klik een lamp om ze te kiezen en te richten.","set-designer":"Scenograaf: klik of sleep een acteur of decorstuk; een klik verandert geen licht.",technician:"Technicus: klik een lamp voor DMX, focus en patch."},vT=14;function Do(n){return n?new Date(n).toISOString().slice(0,10):"?"}const gT=[[/^not a licence token/,()=>"geen licentiecode (drie delen gescheiden door punten verwacht)"],[/^the token is damaged/,()=>"de code is beschadigd"],[/^not signed with Ed25519/,()=>"niet ondertekend met Ed25519"],[/^signed with an unknown key \((.*)\)$/,n=>`ondertekend met een onbekende sleutel (${n[1]==="no key id"?"geen sleutel-id":n[1]})`],[/^the signature is wrong/,()=>"de handtekening klopt niet (de licentie werd veranderd of niet door Kloarte gemaakt)"],[/^not a Kloarte licence/,()=>"geen Kloarte-licentie"],[/^the licence misses a field/,()=>"er ontbreekt een veld in de licentie"],[/^this build has no licence key yet/,()=>"deze versie heeft nog geen licentiesleutel"]];function _T(n){for(const[e,t]of gT){const i=n.match(e);if(i)return t(i)}return n}function ju(n){if(n.state==="Invalid")return`Licentie niet geldig: ${_T(n.message.replace(/^Licence not valid:\s*/,""))}.`;if(!n.checkActive)return"Deze versie controleert geen licenties: alles is toegestaan.";const e=n.name??"onbekend";switch(n.state){case"None":return"Geen licentie: alleen bekijken.";case"Valid":return`Licentie van ${e} tot ${Do(n.expiresAt)}.`;case"Grace":{const t=n.expiresAt?new Date(new Date(n.expiresAt).getTime()+vT*864e5).toISOString():void 0;return`De licentie van ${e} verviel op ${Do(n.expiresAt)}; ze werkt nog tot ${Do(t)}. Vraag een nieuwe.`}case"Expired":return`De licentie van ${e} verviel op ${Do(n.expiresAt)}: alleen bekijken. Vraag een nieuwe.`;default:return n.message}}function xT(n){const e=/^([^\s:]+\.(?:ya?ml|json))(?::(\d+):(\d+))?: (warning: )?([\s\S]*)$/.exec(n.trim());return e?{place:e[2]?`${e[1]}:${e[2]}:${e[3]}`:e[1],warning:!!e[4],message:e[5]}:{place:"",warning:!1,message:n.trim()}}const bT=[[/^No Kloarte project document \(\*([^)]+)\) in (.*?)\.?$/,n=>`geen Kloarte-projectbestand (*${n[1]}) in ${n[2]}`],[/^Could not find (?:a part of the path|file) '(.*)'\.?$/,n=>`bestand ontbreekt: ${n[1]}`],[/^(.*) is not a native Kloarte project \(its show is (.*)\): make one with kloarte-import first\.?$/,n=>`${n[1]} is nog geen eigen Kloarte-project (de show is ${n[2]}): maak er eerst een met kloarte-import`],[/^the file is empty$/,()=>"het bestand is leeg"],[/^the file can't be read: (.*)$/,n=>`het bestand is niet te lezen: ${n[1]}`],[/^unknown key '(.*)' \(ignored; known here: (.*)\)$/,n=>`onbekende sleutel '${n[1]}' (genegeerd; hier bekend: ${n[2]})`],[/^(\S+) (\S+) is outside (.*)$/,n=>`${n[1]} ${n[2]} ligt buiten ${n[3]}`],[/^(\S+) '(.*)' is not one of (.*)$/,n=>`${n[1]} '${n[2]}' is niet een van ${n[3]}`],[/^(\S+) '(.*)' is not valid: (.*)$/,n=>`${n[1]} '${n[2]}' is niet geldig: ${n[3]}`],[/^two files have lamp (.*) \(neither is applied\)$/,n=>`twee bestanden hebben lamp ${n[1]} (geen van beide toegepast)`],[/^no lamp (.*) in the show \(not applied\)$/,n=>`geen lamp ${n[1]} in de show (niet toegepast)`],[/^(.*) \(left out\)$/,n=>`${n[1]} (weggelaten)`]],yT=/^(While (?:scanning|parsing)|Did not find expected|Mapping values are not allowed|found (?:character|unexpected)|Expected|Invalid|Duplicate key)/i;function uv(n){const{place:e,warning:t,message:i}=xT(n),r=e?`${e}: `:"",s=t?"waarschuwing: ":"";for(const[a,o]of bT){const l=i.match(a);if(l)return`${r}${s}${o(l)}`}if(yT.test(i)){const a=/:(\d+):(\d+)$/.exec(e),o=a?` op regel ${a[1]}, kolom ${a[2]}`:"";return`${r}YAML-fout${o} (${i})`}return`${r}${t?"waarschuwing (Engels): ":"probleem (Engels): "}${i}`}function MT(n){if(n.length===0)return"";const e=uv(n[0]);return n.length===1?`1 waarschuwing: ${e}`:`${n.length} waarschuwingen, de eerste: ${e}`}const ST=60*60*1e3;function wT(n,e){let t=n.controller!==null&&n.controller!==void 0;return n.addEventListener("controllerchange",()=>{t&&e(),t=!0}),i=>void i?.update().catch(()=>{})}function ET(n,e){return n===0?"reload":e?"save-then-reload":"save-first"}const cl="kloarte.licence",dv="kloarte.mode",hv="kloarte.quality",Tc="kloarte.author",fv="kloarte.view",Wi=new URLSearchParams(location.search),Kr=Wi.has("present");let zd=0,Ea,Zs;const TT=new SE(window),pv='Dit project is open in een ander tabblad: alleen bekijken. "Overnemen" laat je het hier bewerken.';let ci,$u=!1;const jn=new RE(navigator.locks,n=>{ci===n&&(h.autosave=!1,dr.cancel(),$r(n,"view",!0).then(()=>{h.message="Een ander tabblad nam dit project over: hier alleen bekijken."}))}),qu=new DE(typeof BroadcastChannel>"u"||Kr?void 0:()=>new BroadcastChannel(PE),n=>{ci===n&&h.viewOnly&&$r(n,"view",!0,!0)});async function $r(n,e,t=!1,i=!1){const r=e==="held"||e!=="view"&&await jn.acquire(n,e),s=h.step,o=(await cE(n)).filter(u=>u.text!==void 0).map(u=>({path:u.path,text:u.text})),l=h.message;$u=!0;const c=R.openFiles(o,r?(u,d)=>uE(n,u,d):void 0);return $u=!1,c?(h.message=`${n} opent niet: ${c}`,!1):(ci=n,h.place="browser",t&&s>=0&&(R.goTo(s),R.playback?.refresh(performance.now())),Bd(!r),r?h.autosave=!0:(jn.project!==void 0&&jn.release(),h.message=i?l:pv,jn.awaited!==n&&jn.acquire(n,"wait").then(async u=>{if(u){if(ci!==n){jn.release();return}await $r(n,"held",!0)&&(h.message="Het andere tabblad sloot dit project: je kunt het hier nu bewerken.")}})),!0)}function Bd(n){h.viewOnly!==n&&(h.viewOnly=n,R.licence&&Ta(R.licence))}const dr=new EE(async()=>{try{(await Wo(!0))?.length&&ci&&qu.saved(ci)}catch(n){throw h.message=`Automatisch bewaren in de browser mislukt: ${n instanceof Error?n.message:String(n)}. Download een zip (Project > Projecten).`,n}finally{Rs()}},n=>h.saveState=n);async function Wo(n=!1,e=[]){const t=R.core,i=Ea,r=t.unsavedFiles().filter(a=>!e.includes(a.path));if(Zs&&!n){const a=await Zs.guard.changedOutside(r.map(o=>o.path));if(a.length)return h.conflicts=a,h.dialog="conflict",h.message=`Niet opgeslagen: ${a.join(", ")} veranderde buiten Kloarte.`,null}for(const a of r)await i(a.path,a.text);const s=t.unsavedFiles();return e.length===0&&s.length===r.length&&s.every((a,o)=>a.path===r[o].path&&a.text===r[o].text)&&t.markSaved(),r.map(a=>a.path)}function zf(n,e){jn.release();const t=n.write&&n.read?new TE({read:n.read,write:n.write},e):void 0,i=R.openFiles(e,t?(r,s)=>t.write(r,s):n.write);return!i&&t&&(Zs={picked:n,guard:t}),i}function Ac(){return{name:R.noteAuthor(),areas:h.noteAreas,review:h.canReview}}function AT(){R.refreshStored(),h.saveAsk=!0,h.dialog="projects"}const R={ready:!1,go:()=>R.goTo((R.playback?.step??-1)+1),back:()=>R.goTo((R.playback?.step??0)-1),goTo:n=>{if(!R.playback||!R.core)return;const e=R.playback.step,t=performance.now();R.playback.goTo(n,t),R.renderer?.setStage(R.core.stageAfter(R.playback.step),R.playback.step===e+1,t),h.step=R.playback.step,R.core.setCurrentStep(h.step),zd=Date.now(),Al(),ul()},openFiles:()=>"not started",openFolder:async()=>{try{const n=await vE();if(!n)return;h.message=`${n.name} openen (${n.files.length} bestanden)...`;const e=zf(n,n.files);e?h.message=`${n.name} opent niet: ${e}`:h.place=n.write?`map ${n.name}`:`map ${n.name} (alleen lezen)`}catch(n){h.message=`Map openen mislukt: ${n instanceof Error?n.message:String(n)}`}},save:async()=>{if(!(!R.core||!Rc())){if(!Ea)return AT();if(h.autosave)return dr.flush();try{const n=await Wo();n&&(h.message=n.length?`Opgeslagen: ${n.join(", ")}`:"Niets te bewaren")}catch(n){h.message=`Opslaan mislukt: ${n instanceof Error?n.message:String(n)}`}Rs()}},takeFromDisk:async()=>{const n=h.conflicts;if(h.dialog="",h.conflicts=[],!R.core||!Zs?.picked.reread)return;const e=Zs.picked;try{await Wo(!0,n);const t=h.step,i=zf(e,await e.reread());if(i){h.message=`Van de schijf nemen lukt niet (${i}); je wijzigingen staan nog open.`;return}h.place=`map ${e.name}`,t>=0&&R.goTo(Math.min(t,h.cues.length-1)),h.message=`Van de schijf genomen: ${n.join(", ")}. Je andere wijzigingen zijn opgeslagen.`}catch(t){h.message=`Opslaan mislukt: ${t instanceof Error?t.message:String(t)}`,Rs()}},keepMine:async()=>{const n=h.conflicts;if(h.dialog="",h.conflicts=[],!(!R.core||!Ea)){try{const e=await Wo(!0);h.message=`Opgeslagen: ${e.join(", ")} (${n.join(", ")} overschreven).`}catch(e){h.message=`Opslaan mislukt: ${e instanceof Error?e.message:String(e)}`}Rs()}},undo:()=>Rc()&&R.core?.undo()&&Ut(R.core.currentStep()),redo:()=>Rc()&&R.core?.redo()&&Ut(R.core.currentStep()),select:(n,e=!1)=>{if(!e||n===null){R.selectGroup(n===null?[]:[n],n);return}const t=h.group.includes(n)?h.group.filter(i=>i!==n):[...h.group,n];R.selectGroup(t,t.includes(n)?n:h.selected!==n?h.selected:t.at(-1)??null)},selectGroup:(n,e)=>{const t=[...new Set(n)].filter(r=>r>=0&&r<h.lamps.length),i=e!==null&&t.includes(e)?e:t.at(-1)??null;h.group=t,h.selected=i,i!==null&&h.picked&&(h.picked=null,R.renderer?.selectBlocking(null)),R.renderer?.select(i,t),ul()},setHaze:n=>{h.haze=n,R.renderer?.setHaze(n/100)},setView:(n,e)=>{h.view=n,e!==void 0&&(h.seat=Math.max(0,Math.min(e,Math.max(0,h.seats.length-1)))),CT(),R.renderer&&R.scene&&R.renderer.setView(ev(n,R.scene,R.renderer.aspect,h.seat))},setQuality:(n,e=!0)=>{if(n!==h.quality){h.quality=n;try{e&&localStorage.setItem(hv,n)}catch{}vv()}},setCueText:(n,e)=>kn()&&R.core?.setCueText(n,e)&&Ut(),setCueFade:(n,e)=>kn()&&R.core?.setCueFade(n,e)&&Ut(),addCue:n=>{if(!R.core||!kn())return;const e=n?R.core.addCueBefore(Math.max(0,h.step)):R.core.addCueAfter(h.step);if(e<0){h.message="Geen vrij cuenummer meer op die plaats (3 decimalen).";return}Ut(e),h.message=`Cue ${h.cues[e]?.number} toegevoegd (volgt de cue ervoor).`},deleteCue:()=>{if(!R.core||h.step<0||!kn())return;const n=h.cues[h.step]?.number;R.core.deleteCue(h.step)&&(Ut(h.step-1),h.message=`Cue ${n} verwijderd (ongedaan maken brengt ze terug).`)},setCueLevels:(n,e,t)=>!R.core||e.length===0||!kn()||!R.core.setLevels(n,e,t)?!1:(Ut(),!0),setCueTime:(n,e,t)=>!R.core||!kn()||!R.core.setCueTime(n,e,t)?!1:(Ut(),!0),renumberCue:(n,e)=>{if(!R.core||!kn())return-1;const t=R.core.setCueNumber(n,e);return t<0?(h.message=`"${e}" kan dit cuenummer niet zijn (geen getal, meer dan 3 decimalen of al in gebruik).`,-1):(Ut(R.core.currentStep()),t)},setCueNumber:n=>{if(!R.core||h.step<0||!kn())return;const e=R.core.setCueNumber(h.step,n);if(e<0){h.message=`"${n}" kan dit cuenummer niet zijn (geen getal, meer dan 3 decimalen of al in gebruik).`;return}Ut(e)},setLevel:n=>{const e=h.selected===null?void 0:R.scene?.lamps[h.selected];if(!e||h.step<0||!kn())return;const t=h.group.length>1?h.group.map(i=>R.scene.lamps[i].head):[e.head];R.core?.setLevels(h.step,t,n)&&Ut()},useLicence:n=>{if(!R.core)return;const e=R.core.useLicence(n);return e.state!=="Invalid"&&n.trim()&&localStorage.setItem(cl,n.trim()),Ta(e),e},forgetLicence:()=>{localStorage.removeItem(cl),R.core&&Ta(R.core.useLicence(""))},setMode:n=>{!R.core||!R.licence||n!==""&&!h.modes.includes(n)||(localStorage.setItem(dv,n),Ta(R.licence))},refreshStored:async()=>{try{h.stored=await lE(),h.stored.length>0&&(h.storage=CE(await AE(navigator.storage)))}catch(n){h.message=`De browseropslag is niet beschikbaar: ${n instanceof Error?n.message:String(n)}`}},saveToBrowser:async n=>{if(!R.core||!kn())return;n=n.trim();const e=R.core.projectFiles(n);if(e.length===0){h.message=`"${n}" kan geen projectnaam zijn.`;return}try{if(!await jn.acquire(n,"try")){h.message=`${n} is open in een ander tabblad: kies een andere naam (of neem het daar over).`;return}await Lf(n,e.map(t=>({path:t.path,content:t.text}))),qu.saved(n),await $r(n,"held",!0)&&(h.dialog="",h.message=`${n} bewaard in deze browser (${e.length} bestanden).`)}catch(t){h.message=`Bewaren in de browser mislukt: ${t instanceof Error?t.message:String(t)}`}await R.refreshStored()},openFromBrowser:async n=>{await $r(n,"try")&&(h.dialog="")},refreshVersion:async()=>{const n=ET(h.edit.unsaved.length,h.autosave);if(n==="save-first"){h.message="Er zijn wijzigingen die nog niet bewaard zijn: bewaar ze eerst (Opslaan), dan Vernieuwen.";return}if(n==="save-then-reload"&&(await dr.flush(),h.edit.unsaved.length>0)){h.message="Bewaren mislukte: de pagina is niet vernieuwd.";return}location.reload()},takeOver:async()=>{!ci||!h.viewOnly||await $r(ci,"steal",!0)&&(h.message="Overgenomen: je bewerkt dit project hier; het andere tabblad kan het nu alleen bekijken.")},deleteFromBrowser:async n=>{if(await jn.heldElsewhere(n)){h.message=`${n} is open in een ander tabblad: sluit het daar eerst.`;return}h.place==="browser"&&ci===n&&(h.autosave=!1,dr.cancel(),await dr.idle(),Ea=void 0,h.writable=!1,h.place="demo",ci=void 0,jn.release(),Bd(!1),Rs()),await dE(n),await R.refreshStored()},downloadZip:()=>{if(!R.core||!R.scene)return;const n=R.scene.name,e=R.core.projectFiles(n);Go(bE(n,e),`${n}.zip`),h.message=`${n}.zip: ${e.length} bestanden.`},openZip:async n=>{try{const{name:e,files:t}=await ME(n);if(!t.some(i=>i.path.endsWith(".kloarte.yaml"))){h.message="In dit zip-bestand zit geen Kloarte-project (geen .kloarte.yaml).";return}if(!await jn.acquire(e,"try")){h.message=`${e} is open in een ander tabblad: sluit het daar eerst of geef het zip-bestand een andere naam.`;return}if(await Lf(e,t.map(i=>({path:i.path,content:i.text}))),qu.saved(e),await R.refreshStored(),!await $r(e,"held"))return;h.dialog="",h.message=`${e} uit het zip-bestand geopend en in deze browser bewaard (${t.length} bestanden).`}catch(e){h.message=`Zip openen mislukt: ${e instanceof Error?e.message:String(e)}`}},downloadPaperwork:n=>{const e=R.core?.paperwork(n);e?.name&&(Go(new Blob([e.text],{type:"text/csv;charset=utf-8"}),e.name),h.message=e.movingHeads?`${e.name}: ${e.movingHeads} bewegende koppen niet opgenomen (hun focus staat per cue).`:`${e.name} gedownload.`)},printPaperwork:n=>{const e=R.core?.paperwork(n);e?.name&&VE(e.name.replace(/\.csv$/,""),e.text)},togglePlan:n=>{h.plan=(n??!h.plan)&&Cl(h.mode).plan},downloadPlanPdf:n=>{const e=R.core?.planPdf(h.step,n);if(!e?.length)return;const t=YE(R.scene?.name??"",n);Go(new Blob([e],{type:"application/pdf"}),t),h.message=`${t} gedownload.`},newNote:()=>{if(!h.canNote){h.message="Je licentie laat geen notities toe (claim notes:write).";return}h.dialog="note"},addNote:(n,e,t,i)=>{if(!R.core||!n.trim())return!1;if(!(R.core.grants(`notes:write=${Fs(e)}`)??!0))return h.message="Je licentie laat geen notities in deze categorie toe.",!1;i=i.trim();try{i?localStorage.setItem(Tc,i):localStorage.removeItem(Tc)}catch{}const r=R.renderer?.view,s=h.selected===null?void 0:R.scene?.lamps[h.selected];return R.core.addNote({text:n,category:e,severity:t,author:i,step:h.step,camera:h.view,seat:h.view==="seat"?h.seats[h.seat]??null:null,lamp:s?.id??null,position:r?[...r.position]:null,target:r?[...r.target]:null,occurredAt:new Date().toISOString()})?(Cs(),h.message="Notitie toegevoegd (ongedaan maken haalt ze weg; Opslaan bewaart ze in venue/records.yaml).",!0):(h.message="De notitie kon niet bewaard worden.",!1)},noteAuthor:()=>{try{return localStorage.getItem(Tc)??""}catch{return""}},setNoteDone:(n,e)=>{if(!h.canReview){h.message="Je licentie laat niet toe notities af te handelen (claim notes:review).";return}R.core?.setNoteDone(n,e)&&Cs()},deleteNote:n=>{const e=h.notes.find(i=>i.id===n),t=e?Sc(e.author,e.category,Ac()):"";if(t){h.message=t;return}R.core?.deleteNote(n)&&(Cs(),h.message="Notitie verwijderd (ongedaan maken brengt ze terug).")},startEditNote:n=>{const e=h.notes.find(i=>i.id===n),t=e?Sc(e.author,e.category,Ac()):"Die notitie bestaat niet meer.";if(t){h.message=t;return}h.editNote=n,h.dialog="note"},editNote:(n,e,t,i)=>{const r=h.notes.find(a=>a.id===n);if(!R.core||!r||!e.trim())return!1;const s=Sc(r.author,r.category,Ac(),t);return s?(h.message=s,!1):R.core.editNote(n,e,t,i)?(Cs(),h.message="Notitie veranderd (ongedaan maken zet ze terug).",!0):(h.message="De notitie kon niet veranderd worden.",!1)},present:async()=>{if(R.presentation){R.presentation.close();return}const n=iT(nT(location));if(!n){h.message="De browser hield het presentatievenster tegen: sta pop-ups toe voor deze pagina.";return}R.presentation=new QE({project:()=>R.core&&R.scene?{name:R.scene.name,files:R.core.projectFiles(R.scene.name)}:void 0,ended:()=>{R.presentation=void 0,h.presenting=!1,h.screens=[],h.dialog==="screens"&&(h.dialog="")}},n),h.presenting=!0,h.message="Presentatievenster geopend.";const e=await tT();if(!R.presentation||e.length===0){R.presentation&&(h.message="Presentatievenster geopend: sleep het naar het scherm en druk F11.");return}e.length===1?(If(n,e[0]),h.message=`Presentatievenster op ${Cc(e[0],0)}.`):(Bf=e,h.screens=e.map(Cc),h.dialog="screens")},presentOn:n=>{const e=Bf[n],t=R.presentation?.window;e&&t&&(If(t,e),h.message=`Presentatievenster op ${Cc(e,n)}.`),h.dialog=""},goToNote:n=>{if(n.step>=0?R.goTo(n.step):n.cueGone||R.goTo(-1),n.camera&&Km(n.camera)){const e=n.seat?h.seats.indexOf(n.seat):-1;R.setView(n.camera,e>=0?e:void 0),n.position&&n.target&&R.renderer&&R.renderer.setView({position:n.position,target:n.target,fov:R.renderer.view.fov})}R.select(n.lamp??null),h.dialog="",h.message=n.cueGone?`De cue van deze notitie (${n.cueNumber??"?"}) bestaat niet meer.`:n.changed?`Deze cue is veranderd sinds de notitie: ${n.title}`:`Notitie: ${n.title}`}};window.kloarte=R;let Bf=[];function Cc(n,e){return`${n.label||`Scherm ${e+1}`} (${n.availWidth}×${n.availHeight})`}function CT(){const n=new URLSearchParams(location.search);h.view==="hall"?n.delete("view"):n.set("view",h.view),h.view==="seat"?n.set("seat",String(h.seat)):n.delete("seat");const e=n.toString();history.replaceState(history.state,"",location.pathname+(e?`?${e}`:"")+location.hash);try{localStorage.setItem(fv,JSON.stringify({view:h.view,seat:h.seat}))}catch{}}function RT(){const n=navigator,e=matchMedia("(pointer: coarse) and (hover: none)").matches||/Mobi|Android|iPhone|iPad/i.test(n.userAgent);let t=!1;try{const i=document.createElement("canvas").getContext("webgl2");t=!!i?.getExtension("EXT_color_buffer_float"),i?.getExtension("WEBGL_lose_context")?.loseContext()}catch{}return{mobile:e,cores:n.hardwareConcurrency||void 0,memoryGb:n.deviceMemory,floatTargets:t}}function PT(){let n={},e=null;try{n=JSON.parse(localStorage.getItem(fv)??"{}"),e=localStorage.getItem(hv)}catch{}h.quality=Zw(e,Wi.get("quality"),RT),h.quality==="low"&&e===null&&!Wi.has("quality")&&!Kr&&(h.message="Kwaliteit automatisch op laag (dit toestel lijkt licht); kies zelf hoger in de lijst Kwaliteit.");const t=Wi.get("view")??n.view;Km(t)&&(h.view=t);const i=Number(Wi.get("seat")??n.seat??0);h.seat=Number.isInteger(i)&&i>=0?i:0}function mv(n,e,t){const i=Wi.has("dpr")?Number(Wi.get("dpr")):void 0,r=Math.max(1,n.clientWidth)/Math.max(1,n.clientHeight),s=new fn(n,e,{pixelRatio:i,quality:h.quality,view:t??ev(h.view,e,r,h.seat)});return DT(s),s}function vv(){if(!R.renderer||!R.scene||!R.core||!R.playback)return;const n=R.renderer.view,e=R.renderer.renderer.domElement.parentElement;R.renderer.dispose(),R.renderer=mv(e,R.scene,n),R.renderer.setHaze(h.haze/100),R.renderer.setStage(R.core.stageAfter(R.playback.step)),R.renderer.select(h.selected,h.group),R.renderer.selectBlocking(h.picked)}function DT(n){const e=n.renderer.domElement;e.addEventListener("webglcontextlost",t=>{t.preventDefault(),R.renderer===n&&(h.contextLost=!0)}),e.addEventListener("webglcontextrestored",()=>{R.renderer===n&&(h.contextLost=!1,vv())})}function Rc(){return h.canEdit||h.canNote||h.canBlock||h.canScenery||h.canMechanics||kn()}function LT(){return h.canMechanics?!0:(h.message="Je licentie laat het bewerken van lampen (messen, flappen, iris, frost, focus) niet toe (claim mechanics:edit).",!1)}function kn(){return h.canEdit?!0:h.viewOnly?(h.message=pv,!1):(h.message="Je licentie laat bewerken niet toe (alleen bekijken). Open het licentievenster om er een te plakken.",!1)}function Ta(n){R.licence=h.licenceInfo=n,h.modes=(n.modes??[]).filter(Xu),h.mode=mT(h.modes,localStorage.getItem(dv)),R.core?.useMode(h.mode);const e=Cl(h.mode);e.cueTable||(h.cueTable=!1),!e.plan&&h.plan&&R.togglePlan(!1),e.sightlines||(h.sightlines=!1),e.lamps||(h.aiming=h.focusing=!1,h.selected!==null&&R.select(null)),e.blocking||na(null),h.canEdit=R.core?.grants("cues:edit")??!0,h.noteAreas=NE.filter(t=>R.core?.grants(`notes:write=${t}`)??!0),h.canNote=h.noteAreas.length>0,h.canReview=R.core?.grants("notes:review")??!0,h.canBlock=R.core?.grants("blocking:edit")??!0,h.canScenery=R.core?.grants("scenery:edit")??!0,h.canMechanics=R.core?.grants("mechanics:edit")??!0,h.viewOnly&&(h.canEdit=h.canNote=h.canReview=h.canBlock=h.canScenery=h.canMechanics=!1,h.noteAreas=[]),h.licenceState=n.checkActive?n.state.toLowerCase():"off",h.licence=n.checkActive?n.state==="None"?"Geen licentie (alleen bekijken)":ju(n):"Licentiecontrole nog niet actief"}function Ut(n){const e=R.core;kT(),h.cues=e.cues(),R.scene&&(R.scene.cues=h.cues);const t=R.playback;t&&(t.cueCount=h.cues.length,t.step=Math.max(-1,Math.min(h.cues.length-1,n??t.step)),h.step=t.step,e.setCurrentStep(h.step),zd=0,t.refresh(performance.now()),R.renderer?.setStage(e.stageAfter(t.step))),Al(),ul(),Cs(),R.presentation?.projectChanged()}let Yu=0;function kT(){const n=R.core,e=R.scene;if(!n||!e)return;const t=n.lampRevision();t!==Yu&&(Yu=t,n.lamps().forEach((i,r)=>{r>=e.lamps.length||JSON.stringify(i)===JSON.stringify(e.lamps[r])||(e.lamps[r]=i,R.renderer?.updateLamp(r,i))}),h.lamps=[...e.lamps])}function Cs(){R.core&&(Rs(),h.notes=R.core.notes(),h.autosave&&h.edit.unsaved.length>0&&dr.schedule())}function Rs(){R.core&&(h.edit=R.core.editState(),Kr||TT.update(h.edit.unsaved.length>0))}function ul(){const n=h.selected===null?void 0:R.scene?.lamps[h.selected],e=R.core,t=!!n&&!!e&&h.step>=0;h.ownLevel=t?e.ownLevel(h.step,n.head):null,h.details=n&&e?e.lampDetails(h.selected,h.step):null;const i=h.group.length>1?h.group:h.selected===null?[]:[h.selected],r=t?i.map(o=>e.ownLevel(h.step,R.scene.lamps[o].head)):[];h.groupMixed=r.some(o=>o!==r[0]),h.groupOwn=r.some(o=>o!==null);const s=new Map(t?i.map(o=>[o,e.moverControls(o,h.step)]):[]),a=[...s.values()].filter(o=>o!==null);h.movers=a.map(o=>o.head),h.mover=t?s.get(h.selected)??a[0]??null:null,h.mover?.hasAim||(h.aiming=!1),h.mechanics=n&&e?e.lampMechanics(h.selected):null,h.mechanics||(h.focusing=!1)}function NT(n){const e=/[#&]license=([^&]+)/.exec(location.hash);e&&(localStorage.setItem(cl,decodeURIComponent(e[1])),history.replaceState(null,"",location.pathname+location.search)),Ta(n.useLicence(localStorage.getItem(cl)??""))}function Hf(n,e,t,i){R.renderer?.dispose(),R.scene=t,Yu=n.lampRevision(),R.firstFrameAt=void 0,h.project=`${t.name}: ${t.lamps.length} lampen, ${t.cues.length} cues`,h.cues=t.cues,h.lamps=t.lamps,h.step=-1,h.selected=null,h.group=[],h.picked=null,h.seats=Qm(t).map(s=>s.name),h.seat>=h.seats.length&&(h.seat=0);const r=mv(e,t);R.renderer=r,R.playback=new I_(s=>n.looksAfter(s),s=>R.scene?.cues[s]?.fadeIn??0,t.cues.length),i!==void 0&&(h.haze=Math.round(i*100)),r.setHaze(h.haze/100),r.setStage(n.stageAfter(-1)),Al(),ul(),Cs()}async function UT(n){try{PT();const e=h.message,t=await ka.start(s=>{const a=o=>(o/1e6).toFixed(o<1e7?1:0);h.message=s.total>0?`Kloarte laden… ${a(Math.min(s.loaded,s.total))} / ${a(s.total)} MB`:`Kloarte laden… ${a(s.loaded)} MB`});h.message=e,R.download=ka.download,R.core=t,R.openFiles=(s,a)=>{const o=t.openProject(s);if(!o.scene)return o.error?uv(o.error):"Het project opent niet.";Zs=void 0,$u||(ci=void 0,jn.release(),Bd(!1)),h.autosave=!1,dr.cancel(),Ea=a,h.writable=!!a,Hf(t,n,o.scene,o.haze),R.presentation?.projectChanged(),h.message=o.warnings.length?MT(o.warnings):a?"":"Deze map is alleen gelezen: opslaan kan in Chrome of Edge (map openen met schrijfrechten)."},NT(t),Hf(t,n,t.openDemo()),Kr?IT(t):(R.refreshStored(),Wi.has("cue")&&R.goTo(Number(Wi.get("cue"))),addEventListener("pagehide",()=>R.presentation?.close()),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&h.autosave&&h.edit.unsaved.length>0&&dr.flush()}));let i=0;const r=()=>{const s=performance.now(),a=R.renderer,o=R.playback;if(a.setLooks(o.looks(s),!o.fading(s)),!h.contextLost&&a.renderIfStale()&&(R.firstFrameAt??=performance.now()),R.presentation?.tick({step:o.step,goAt:zd,haze:h.haze,view:h.view,seat:h.seat,quality:h.quality,camera:ZE(a.view)}),s-i>500){i=s;const l=a.stats;h.stats=`${l.cpuMs.toFixed(1)} ms cpu, ${l.drawCalls} draw calls, ${l.occlusionRenders} schaduwkaarten`}requestAnimationFrame(r)};requestAnimationFrame(r),R.ready=!0}catch(e){R.error=String(e instanceof Error?e.stack??e.message:e),h.message=`Fout: ${R.error}`,console.error(e)}}function IT(n){let e={step:-1,goAt:0};h.message="Wachten op het hoofdvenster...",eT({openProject:(t,i)=>{const r=R.openFiles(i);h.message=r?`${t} opent niet: ${r}`:"",e={step:-2,goAt:-1}},applyState:t=>{if(t.quality!==h.quality&&R.setQuality(t.quality,!1),t.haze!==h.haze&&R.setHaze(t.haze),h.view=t.view,h.seat=t.seat,R.playback&&(t.step!==e.step||t.goAt!==e.goAt)){const i=t.step===e.step+1;e={step:t.step,goAt:t.goAt};const r=JE(t.goAt,performance.now(),Date.now());R.playback.goTo(t.step,r),R.renderer?.setStage(n.stageAfter(R.playback.step),i,r),h.step=R.playback.step}t.camera&&R.renderer?.setView(t.camera,!1)},ended:()=>{h.message="Het hoofdvenster stopte de presentatie.",window.close()}})}Kv();const OT='a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';function gv(n){return[...n.querySelectorAll(OT)].filter(e=>!e.closest("[hidden]")&&e.getAttribute("aria-hidden")!=="true")}function FT(n,e,t){const i=gv(n);if(i.length===0)return n;const r=i[0],s=i[i.length-1];return!(e instanceof HTMLElement&&n.contains(e))||e===n?t?s:r:t&&e===r?s:!t&&e===s?r:null}function Tr(n,e={}){const t=document.activeElement instanceof HTMLElement&&document.activeElement!==document.body?document.activeElement:null;n.setAttribute("aria-modal","true"),n.hasAttribute("tabindex")||n.setAttribute("tabindex","-1"),n.contains(document.activeElement)||(n.querySelector("[autofocus], [data-autofocus]")??gv(n)[0]??n).focus();const i=r=>{if(r.key!=="Tab")return;const s=FT(n,document.activeElement,r.shiftKey);s&&(r.preventDefault(),s.focus())};return document.addEventListener("keydown",i),{destroy(){document.removeEventListener("keydown",i),(t?.isConnected?t:e.fallback?document.querySelector(e.fallback):null)?.focus()}}}var ha=Va(()=>h),zT=ae("<button> </button>"),BT=ae('<div class="backdrop" role="presentation"><div id="screen-dialog" class="dialog" role="dialog" aria-label="Scherm kiezen"><h2>Op welk scherm presenteren?</h2> <!> <div class="buttons"><button>Hier laten</button></div></div></div>');function HT(n,e){Vt(e,!1),Ha();var t=BT(),i=J(t),r=A(J(i),2);ht(r,1,()=>ha().screens,Gr,(o,l,c)=>{var u=zT(),d=me(u,!0);xe(()=>fe(d,g(l))),Z("click",u,()=>R.presentOn(c)),ne(o,u)});var s=A(r,2),a=me(s);Er(i,(o,l)=>Tr?.(o,l),()=>({fallback:"#present"})),Z("click",t,o=>o.target===o.currentTarget&&ha(ha().dialog="")),Z("click",a,()=>ha(ha().dialog="")),ne(n,t),Gt()}en(["click"]);const VT=[{title:"Afspelen en beeld",items:[{keys:"Spatie",does:"GO: de volgende cue"},{keys:"1 / 2 / 3 / 4",does:"Camera: zaal, boven, zij, vanaf een stoel"},{keys:"F11",does:"Volledig scherm (presentatievenster)"},{keys:"F9",does:"Cuetabel tonen of verbergen"},{keys:"P",does:"Lichtplan tonen of verbergen (Esc sluit het)"}]},{title:"Bewerken",items:[{keys:"Ctrl+Z",does:"Ongedaan maken"},{keys:"Ctrl+Y of Ctrl+Shift+Z",does:"Opnieuw"},{keys:"Ctrl+S",does:"Bewaren"},{keys:"N",does:"Nieuwe notitie bij deze cue en de gekozen lamp"},{keys:"Ctrl+Enter",does:"De notitie bewaren (in het notitievenster)"},{keys:"Shift (slepen)",does:"Acteur of decorstuk op de centimeter slepen in plaats van per 5 cm"}]},{title:"Lampen kiezen",items:[{keys:"Ctrl+klik",does:"Lamp erbij of eraf (lijst of toneel)"},{keys:"Shift+klik",does:"Een reeks lampen in de lijst"},{keys:"Enter",does:"In het zoekveld: de eerste lamp die past (kanaal, DMX 1.101, trek, type)"},{keys:"Esc",does:"Geen lamp gekozen; stopt richten of focussen; sluit een venster"}]},{title:"Hulp",items:[{keys:"?",does:"Deze lijst met sneltoetsen"},{keys:"F1",does:"De handleiding in een nieuw tabblad"}]}];function GT(n){return n.key==="?"&&!n.ctrlKey&&!n.metaKey&&!n.altKey}var Lo=Va(()=>h),WT=ae("<dt><kbd> </kbd></dt><dd> </dd>",1),XT=ae("<h3> </h3> <dl></dl>",1),jT=ae('<div class="backdrop" role="presentation"><div id="shortcuts-dialog" class="dialog" role="dialog" aria-label="Sneltoetsen"><h2>Sneltoetsen</h2> <!> <p class="hint">Niet terwijl je in een veld typt. Op een Mac: Cmd in plaats van Ctrl.</p> <div class="buttons"><button id="shortcuts-close">Sluiten</button></div></div></div>');function $T(n,e){Vt(e,!1),Ha();var t=jT(),i=J(t),r=A(J(i),2);ht(r,1,()=>VT,o=>o.title,(o,l)=>{var c=XT(),u=xt(c),d=me(u,!0),f=A(u,2);ht(f,5,()=>g(l).items,p=>p.keys,(p,_)=>{var x=WT(),v=xt(x),m=J(v),E=me(m,!0),w=A(v),S=me(w,!0);xe(()=>{fe(E,g(_).keys),fe(S,g(_).does)}),ne(p,x)}),xe(()=>fe(d,g(l).title)),ne(o,c)});var s=A(r,4),a=me(s);Er(i,(o,l)=>Tr?.(o,l),()=>({fallback:"#shortcuts"})),Z("click",t,o=>o.target===o.currentTarget&&Lo(Lo().dialog="")),Z("click",a,()=>Lo(Lo().dialog="")),ne(n,t),Gt()}en(["click"]);var qT=ae('<div class="cue-tools svelte-2avlhp"><button id="cue-add" title="Nieuwe cue na de huidige (zonder eigen waarden: ze volgt de cue ervoor)" class="svelte-2avlhp">Cue toevoegen</button> <button id="cue-insert" title="Nieuwe cue vóór de huidige (zonder eigen waarden)" class="svelte-2avlhp">Invoegen vóór</button> <button id="cue-delete"> </button></div>'),YT=ae('<input class="number svelte-2avlhp" aria-label="Cuenummer"/> <input class="text" aria-label="Tekst van de cue"/> <input class="fade" aria-label="Fadetijd (s)" type="number" min="0" step="0.1"/> s',1),KT=ae('<button class="cue"><span class="n"> </span> </button>'),ZT=ae("<li><!></li>"),JT=ae('<!> <ol id="cues" class="svelte-2avlhp"></ol>',1);function QT(n,e){Vt(e,!0);let t=st(!1),i;function r(){if(clearTimeout(i),!g(t)){Ye(t,!0),i=setTimeout(()=>Ye(t,!1),3e3);return}Ye(t,!1),R.deleteCue()}Fn(()=>{h.step,Ye(t,!1),clearTimeout(i)});var s=JT(),a=xt(s);{var o=c=>{var u=qT(),d=J(u),f=A(d,2),p=A(f,2);let _;var x=me(p,!0);xe(()=>{d.disabled=!h.canEdit,f.disabled=!h.canEdit||h.step<0,We(p,"title",g(t)?"Klik nog eens om de huidige cue te verwijderen":"De huidige cue verwijderen (met wat ze op de scène doet)"),p.disabled=!h.canEdit||h.step<0,_=$t(p,1,"svelte-2avlhp",null,_,{confirm:g(t)}),fe(x,g(t)?"Echt verwijderen?":"Cue verwijderen")}),Z("click",d,()=>R.addCue()),Z("click",f,()=>R.addCue(!0)),Z("click",p,r),ne(c,u)};Te(a,c=>{(!h.mode||h.canEdit)&&c(o)})}var l=A(a,2);ht(l,21,()=>h.cues,Gr,(c,u,d)=>{var f=ZT();let p;var _=J(f);{var x=m=>{var E=YT(),w=xt(E),S=A(w,2),U=A(S,2);xe(()=>{pt(w,g(u).number),w.readOnly=!h.canEdit,pt(S,g(u).text),S.readOnly=!h.canEdit,pt(U,g(u).fadeIn),U.readOnly=!h.canEdit}),Z("change",w,L=>{const D=L.currentTarget;R.setCueNumber(D.value),D.value=h.cues[d]?.number??D.value}),Z("change",S,L=>R.setCueText(d,L.currentTarget.value)),Z("change",U,L=>R.setCueFade(d,Number(L.currentTarget.value))),ne(m,E)},v=m=>{var E=KT(),w=J(E),S=me(w,!0),U=A(w);xe(()=>{fe(S,g(u).number),fe(U,`${g(u).text??""} (${g(u).fadeIn??""} s)`)}),Z("click",E,()=>R.goTo(d)),ne(m,E)};Te(_,m=>{d===h.step?m(x):m(v,-1)})}xe(()=>{We(f,"title",`Naar cue ${g(u).number}`),p=$t(f,1,"",null,p,{current:d===h.step})}),ne(c,f)}),ne(n,s),Gt()}en(["click","change"]);const zi=[{key:"number",title:"Cue",tip:"Cuenummer (klik: naar deze cue; Enter: nummer wijzigen)"},{key:"text",title:"Tekst",tip:"De tekst van de cue"},{key:"in",title:"In",tip:"In-tijd (s): standen die stijgen"},{key:"out",title:"Uit",tip:"Uit-tijd (s): standen die dalen (leeg = de in-tijd)"},{key:"delay",title:"Wacht",tip:"Wachttijd (s) voor de fades beginnen"}];function e1(n,e,t){const i=new Map(n.columns.map((s,a)=>[s.head,a]));if(e==="groups")return n.groups.map(s=>{const a=s.heads.map(l=>i.get(l)).filter(l=>l!==void 0),o=a.filter(l=>n.columns[l].dimmable);return{key:`g${s.number}`,title:s.name||`Groep ${s.number}`,tip:`Groep ${s.number} ${s.name} (${a.length} ${a.length===1?"lamp":"lampen"})`,heads:o.map(l=>n.columns[l].head),indices:o,lamps:a.map(l=>n.columns[l].lamp).filter(l=>l>=0),dimmable:o.length>0}});let r=n.columns.map((s,a)=>a);if(e.startsWith("group:")){const s=new Set(n.groups.find(a=>`group:${a.number}`===e)?.heads??[]);r=r.filter(a=>s.has(n.columns[a].head))}if(t){const s=new Set(n.rows.flatMap(a=>a.own));r=r.filter(a=>s.has(a))}return r.map(s=>{const a=n.columns[s];return{key:`h${a.head}`,title:String(a.head),tip:`Kop ${a.head}${a.name?` ${a.name}`:""}${a.dimmable?"":" (geen intensiteit)"}`,heads:a.dimmable?[a.head]:[],indices:[s],lamps:a.lamp>=0?[a.lamp]:[],dimmable:a.dimmable}})}function Pc(n){return n<0?"":Number.isInteger(n)?String(n):n.toFixed(1)}function Vf(n,e){const t=new Set(n.own),i=e.indices.map(p=>n.levels[p]).filter(p=>p>=0),r=e.indices.filter(p=>t.has(p)),s=r.some(p=>n.palette.includes(p)),a=e.indices.some(p=>n.others.includes(p)),o=Math.min(...i),l=Math.max(...i),c=i.length===0?"":o===l?Pc(o):`${Pc(o)}–${Pc(l)}`,u=r.length>0?s?"palette":"own":i.length>0?"tracked":"none",d=e.indices.length>1;let f=u==="none"?"Nog geen stand":u==="tracked"?"Volgt een cue ervoor":d&&r.length<e.indices.length?`In deze cue gezet voor ${r.length} van de ${e.indices.length} lampen`:s?"Uit een palet, in deze cue gezet":"In deze cue gezet";return a&&(f+="; de cue zet ook andere waarden (positie, kleur, bundel)"),{text:c,state:u,others:a,tip:f}}function Gf(n,e){switch(e){case"number":return n.number;case"text":return n.text;case"in":return Dc(n.fadeIn);case"out":return Dc(n.fadeOut);default:return Dc(n.delay)}}function Dc(n){return n==null?"":String(Math.round(n*100)/100)}function _v(n){const e=n.trim().replace(",",".");return/^[+-]?(\d+\.?\d*|\.\d+)$/.test(e)?Number(e):Number.NaN}function t1(n){const e=n.trim().toLowerCase().replace(/%$/,"").trim();if(e===""||e==="-")return null;if(["fl","full","vol","ff"].includes(e))return 100;if(["uit","off"].includes(e))return 0;const t=_v(e);return Number.isNaN(t)||t<0||t>100?void 0:t}function n1(n){const e=n.trim().replace(/s$/i,"").trim();if(e==="")return null;const t=e.split(":");if(t.length>2)return;const i=t.map(_v);if(i.some(s=>Number.isNaN(s)||s<0))return;const r=i.length===2?i[0]*60+i[1]:i[0];return r>3600?void 0:r}const i1=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Home","End","PageUp","PageDown","Tab"]);function Wf(n,e,t,i,r,s={}){if(!i1.has(e)||t===0||i===0)return;let{row:a,col:o}=n;switch(e){case"ArrowUp":a--;break;case"ArrowDown":a++;break;case"ArrowLeft":o--;break;case"ArrowRight":o++;break;case"Tab":o+=s.shift?-1:1;break;case"PageUp":a-=Math.max(1,r);break;case"PageDown":a+=Math.max(1,r);break;case"Home":s.ctrl?a=0:o=0;break;default:s.ctrl?a=t-1:o=i-1}return{row:Math.max(0,Math.min(t-1,a)),col:Math.max(0,Math.min(i-1,o))}}function r1(n,e,t,i,r=8){const s=Math.min(i,Math.max(0,Math.floor(n/t)-r)),a=Math.min(i,Math.ceil((n+e)/t)+r);return{first:s,last:Math.max(s,a)}}function s1(n,e,t,i){const r=n*i;return r<e?r:r+i>e+t?r+i-t:e}var a1=ae("<option> </option>"),o1=ae("<col/>"),Xf=ae('<th role="columnheader"> </th>'),jf=ae('<tr class="spacer svelte-a7ixe1"><td class="svelte-a7ixe1"></td></tr>'),$f=ae('<input id="ct-edit" class="svelte-a7ixe1"/>'),qf=ae('<td role="gridcell"><!></td>'),l1=ae('<span class="dot svelte-a7ixe1">•</span>'),c1=ae(" <!>",1),u1=ae("<tr><!><!></tr>"),d1=ae('<p class="ct-empty svelte-a7ixe1">Dit project heeft nog geen cues.</p>'),h1=ae('<section id="cue-table" aria-label="Cuetabel" class="svelte-a7ixe1"><div class="ct-bar svelte-a7ixe1"><strong>Cuetabel</strong> <label class="svelte-a7ixe1"><span class="ct-wide svelte-a7ixe1">Kolommen</span> <select aria-label="Kolommen" title="Een kolom per lamp, per groep, of de lampen van één groep"><option>Alle lampen</option><option>Groepen</option><!></select></label> <label title="Alleen de lampen die een cue een stand geeft" class="svelte-a7ixe1"><input type="checkbox"/> Alleen gebruikte</label> <span class="ct-hint svelte-a7ixe1"> </span> <button id="cue-table-close" title="De cuetabel sluiten (F9)">Sluiten</button></div> <div class="ct-scroll svelte-a7ixe1" role="grid" tabindex="0" aria-label="Cues en standen"><table class="svelte-a7ixe1"><colgroup><col/><col/><col/><col/><col/><!></colgroup><thead class="svelte-a7ixe1"><tr><!><!></tr></thead><tbody><!><!><!></tbody></table> <!></div></section>');function f1(n,e){Vt(e,!0);const t=22;let i=st("lamps"),r=st(!1),s=st(an({row:Math.max(0,h.step),col:0})),a=st(null),o=st(void 0),l=st(0),c=st(300),u=st(t),d=h.step;const f=nt(()=>(h.cues,R.core?.cueTable()??{columns:[],groups:[],rows:[]})),p=nt(()=>e1(g(f),g(i),g(r))),_=nt(()=>zi.length+g(p).length),x=nt(()=>r1(g(l),Math.max(0,g(c)-g(u)),t,g(f).rows.length)),v=nt(()=>Math.max(1,Math.floor((g(c)-g(u))/t)-1));Fn(()=>{g(i).startsWith("group:")&&!g(f).groups.some($=>`group:${$.number}`===g(i))&&Ye(i,"lamps")}),Fn(()=>{const $=h.step;$!==d&&(d=$,$>=0&&S({row:$,col:g(s).col}))}),Fn(()=>{const $=g(f).rows.length;(g(s).row>=$||g(s).col>=g(_))&&Ye(s,{row:Math.max(0,Math.min(g(s).row,$-1)),col:Math.max(0,Math.min(g(s).col,g(_)-1))},!0)});function m($){return $>=zi.length?g(p)[$-zi.length]:void 0}function E($){return h.canEdit&&($<zi.length||!!m($)?.dimmable)}function w($,te){const ge=g(f).rows[$];if(!ge)return"";const Ee=m(te);return Ee?Vf(ge,Ee).text:Gf(ge,zi[te].key)}async function S($){Ye(s,$,!0),g(o)&&(g(o).scrollTop=s1($.row,g(o).scrollTop,Math.max(t,g(c)-g(u)),t),Ye(l,g(o).scrollTop,!0),await Wc(),document.getElementById(U($.row,$.col))?.scrollIntoView({block:"nearest",inline:"nearest"}))}function U($,te){return`ct-${$}-${te}`}async function L($){const{row:te,col:ge}=g(s);if(!g(f).rows[te]||!E(ge))return;const Ee=w(te,ge);Ye(a,{row:te,col:ge,text:$??(Ee.includes("–")?"":Ee)},!0),await Wc();const Ne=document.getElementById("ct-edit");Ne?.focus(),$===void 0&&Ne?.select()}function D(){Ye(a,null),g(o)?.focus()}function I($,te=!1,ge=!0){if(!g(a))return;const{row:Ee,col:Ne,text:Le}=g(a),_e=m(Ne);let Ie=g(s);if(Le.trim()!==w(Ee,Ne))if(_e){const N=t1(Le);if(N===void 0){h.message=`"${Le}" is geen stand: een getal van 0 tot 100, FL, uit, of leeg (volgen).`;return}R.setCueLevels(Ee,_e.heads,N)}else if(Ne===0){const N=R.renumberCue(Ee,Le.trim());if(N<0)return;d=h.step,Ie={row:N,col:Ne}}else if(Ne===1)R.setCueText(Ee,Le);else{const N=n1(Le);if(N===void 0){h.message=`"${Le}" is geen tijd: seconden (2,5) of minuten:seconden (1:30), hoogstens een uur.`;return}R.setCueTime(Ee,zi[Ne].key,N)}if(Ye(a,null),!ge)return;g(o)?.focus();const Ke=$?Wf(Ie,$,g(f).rows.length,g(_),g(v),{shift:te}):Ie;S(Ke??Ie)}function b(){kn()&&m(g(s).col)&&(h.message=`${m(g(s).col).tip}: geen stand in te stellen.`)}function M(){const{row:$,col:te}=g(s);if(!(!g(f).rows[$]||te===0)){if(!E(te))return b();Ye(a,{row:$,col:te,text:""},!0),I()}}function C($){if(g(a)||$.altKey)return;const te=$.ctrlKey||$.metaKey,ge=Wf(g(s),$.key,g(f).rows.length,g(_),g(v),{ctrl:te,shift:$.shiftKey});let Ee=!0;ge&&(!te||$.key==="Home"||$.key==="End")?S(ge):te?Ee=!1:$.key==="Enter"||$.key==="F2"?E(g(s).col)?L():g(s).col===0?R.goTo(g(s).row):b():$.key==="Delete"||$.key==="Backspace"?M():$.key==="Escape"?h.cueTable=!1:$.key.length===1&&$.key!==" "?E(g(s).col)?L($.key):b():Ee=!1,Ee&&($.preventDefault(),$.stopPropagation())}function H($){$.stopPropagation(),$.key==="Enter"?($.preventDefault(),I("ArrowDown")):$.key==="Tab"?($.preventDefault(),I("Tab",$.shiftKey)):$.key==="Escape"&&($.preventDefault(),D())}function V($,te){g(a)&&(g(a).row!==$||g(a).col!==te)&&I(),Ye(s,{row:$,col:te},!0),g(o)?.focus(),te===0&&R.goTo($)}function k($){$.lamps.length>0&&R.selectGroup($.lamps,$.lamps[0])}var O=h1(),G=J(O),Q=A(J(G),2),X=A(J(Q),2),de=J(X);de.value=de.__value="lamps";var ue=A(de);ue.value=ue.__value="groups";var W=A(ue);ht(W,17,()=>g(f).groups,$=>$.number,($,te)=>{var ge=a1(),Ee=me(ge),Ne={};xe(()=>{fe(Ee,`Groep ${(g(te).name||g(te).number)??""}`),Ne!==(Ne=`group:${g(te).number}`)&&(ge.value=ge.__value=Ne)}),ne($,ge)}),sn(X);var re=A(Q,2),Ae=J(re),ee=A(re,2),oe=me(ee,!0),Ce=A(ee,2),ce=A(G,2);let we;var De=J(ce);let He;var be=J(De),ye=J(be);Gn(ye,"",{},{width:"52px"});var ze=A(ye);Gn(ze,"",{},{width:"228px"});var F=A(ze);Gn(F,"",{},{width:"44px"});var tt=A(F);Gn(tt,"",{},{width:"44px"});var qe=A(tt);Gn(qe,"",{},{width:"44px"});var Ze=A(qe);ht(Ze,17,()=>g(p),$=>$.key,($,te)=>{var ge=o1();Gn(ge,"",{},{width:"42px"}),ne($,ge)});var Xe=A(be),at=J(Xe);We(at,"aria-rowindex",1);var Ve=J(at);ht(Ve,19,()=>zi,$=>$.key,($,te,ge)=>{var Ee=Xf();let Ne;var Le=me(Ee,!0);xe(()=>{Ne=$t(Ee,1,`f${g(ge)??""}`,"svelte-a7ixe1",Ne,{sticky:g(ge)<2}),We(Ee,"title",g(te).tip),fe(Le,g(te).title)}),ne($,Ee)});var P=A(Ve);ht(P,17,()=>g(p),$=>$.key,($,te)=>{var ge=Xf();let Ee;var Ne=me(ge,!0);xe(()=>{We(ge,"title",`${g(te).tip} (klik: kiezen)`),Ee=$t(ge,1,"svelte-a7ixe1",null,Ee,{dim:!g(te).dimmable}),fe(Ne,g(te).title)}),Z("click",ge,()=>k(g(te))),ne($,ge)});var T=A(Xe),q=J(T);{var pe=$=>{var te=jf();let ge;var Ee=me(te);xe(()=>{ge=Gn(te,"",ge,{height:`${g(x).first*t}px`}),We(Ee,"colspan",g(_))}),ne($,te)};Te(q,$=>{g(x).first>0&&$(pe)})}var ve=A(q);ht(ve,19,()=>g(f).rows.slice(g(x).first,g(x).last),($,te)=>g(x).first+te,($,te,ge)=>{const Ee=nt(()=>g(x).first+g(ge));var Ne=u1();let Le;var _e=J(Ne);ht(_e,19,()=>zi,Ke=>Ke.key,(Ke,N,Se)=>{var Y=qf();let se;var Me=J(Y);{var Re=ot=>{var ut=$f();xe(()=>We(ut,"aria-label",g(N).tip)),Z("keydown",ut,H),mr("blur",ut,()=>I(void 0,!1,!1)),Mr(ut,()=>g(a).text,it=>g(a).text=it),ne(ot,ut)},Qe=ot=>{var ut=n_();xe(it=>fe(ut,it),[()=>Gf(g(te),g(N).key)]),ne(ot,ut)};Te(Me,ot=>{g(a)&&g(a).row===g(Ee)&&g(a).col===g(Se)?ot(Re):ot(Qe,-1)})}xe(ot=>{We(Y,"id",ot),se=$t(Y,1,`f${g(Se)??""}`,"svelte-a7ixe1",se,{sticky:g(Se)<2,cursor:g(s).row===g(Ee)&&g(s).col===g(Se)}),We(Y,"aria-selected",g(s).row===g(Ee)&&g(s).col===g(Se)),We(Y,"title",g(Se)===0?`Naar cue ${g(te).number}`:void 0)},[()=>U(g(Ee),g(Se))]),Z("click",Y,()=>V(g(Ee),g(Se))),Z("dblclick",Y,()=>void L()),ne(Ke,Y)});var Ie=A(_e);ht(Ie,19,()=>g(p),Ke=>Ke.key,(Ke,N,Se)=>{const Y=nt(()=>zi.length+g(Se)),se=nt(()=>Vf(g(te),g(N)));var Me=qf();let Re;var Qe=J(Me);{var ot=it=>{var Pt=$f();xe(()=>We(Pt,"aria-label",`Stand van ${g(N).title} in cue ${g(te).number}`)),Z("keydown",Pt,H),mr("blur",Pt,()=>I(void 0,!1,!1)),Mr(Pt,()=>g(a).text,Nt=>g(a).text=Nt),ne(it,Pt)},ut=it=>{var Pt=c1(),Nt=xt(Pt,!0),fi=A(Nt);{var pi=Wt=>{var Ri=l1();ne(Wt,Ri)};Te(fi,Wt=>{g(se).others&&Wt(pi)})}xe(()=>fe(Nt,g(se).text)),ne(it,Pt)};Te(Qe,it=>{g(a)&&g(a).row===g(Ee)&&g(a).col===g(Y)?it(ot):it(ut,-1)})}xe(it=>{We(Me,"id",it),Re=$t(Me,1,`level ${g(se).state??""}`,"svelte-a7ixe1",Re,{cursor:g(s).row===g(Ee)&&g(s).col===g(Y)}),We(Me,"aria-selected",g(s).row===g(Ee)&&g(s).col===g(Y)),We(Me,"title",`Cue ${g(te).number}, ${g(N).tip}: ${g(se).tip}`)},[()=>U(g(Ee),g(Y))]),Z("click",Me,()=>V(g(Ee),g(Y))),Z("dblclick",Me,()=>void L()),ne(Ke,Me)}),xe(()=>{We(Ne,"aria-rowindex",g(Ee)+2),Le=$t(Ne,1,"svelte-a7ixe1",null,Le,{current:g(Ee)===h.step})}),ne($,Ne)});var le=A(ve);{var Be=$=>{var te=jf();let ge;var Ee=me(te);xe(()=>{ge=Gn(te,"",ge,{height:`${(g(f).rows.length-g(x).last)*t}px`}),We(Ee,"colspan",g(_))}),ne($,te)};Te(le,$=>{g(x).last<g(f).rows.length&&$(Be)})}var ke=A(De,2);{var he=$=>{var te=d1();ne($,te)};Te(ke,$=>{g(f).rows.length===0&&$(he)})}Jr(ce,$=>Ye(o,$),()=>g(o)),xe($=>{We(ee,"title",h.canEdit?"Pijltjes: kiezen · Enter of typen: wijzigen · Esc: annuleren · Del: volgen · klik een cuenummer: naar die cue":void 0),fe(oe,h.canEdit?"Pijltjes: kiezen · Enter of typen: wijzigen · Del: volgen · klik een cuenummer: naar die cue":"Alleen bekijken: je licentie laat bewerken niet toe (claim cues:edit)."),We(ce,"aria-rowcount",g(f).rows.length+1),We(ce,"aria-colcount",g(_)),We(ce,"aria-readonly",!h.canEdit),We(ce,"aria-activedescendant",$),we=Gn(ce,"",we,{"scroll-padding-top":`${g(u)??""}px`}),He=Gn(De,"",He,{width:`${280+44*3+42*g(p).length}px`})},[()=>g(f).rows.length?U(g(s).row,g(s).col):void 0]),vr(X,()=>g(i),$=>Ye(i,$)),E_(Ae,()=>g(r),$=>Ye(r,$)),Z("click",Ce,()=>h.cueTable=!1),mr("scroll",ce,$=>Ye(l,$.currentTarget.scrollTop,!0)),Z("keydown",ce,C),lh(Xe,"clientHeight",$=>Ye(u,$)),lh(ce,"clientHeight",$=>Ye(c,$)),ne(n,O),Gt()}en(["click","keydown","dblclick"]);var p1=ae('<p id="projects-ask" class="ask">Bewaar dit project in de browser of download het als zip.</p>'),m1=ae('<p id="projects-empty">Nog geen projecten bewaard.</p>'),v1=ae('<tr><td> </td><td class="when"> </td><td><button>Openen</button></td><td><button>Verwijderen</button></td></tr>'),g1=ae('<table id="projects"><tbody></tbody></table>'),_1=ae('<p id="projects-storage" class="hint"> </p>'),x1=ae(`<div class="backdrop" role="presentation"><div id="projects-dialog" class="dialog" role="dialog" aria-label="Projecten in deze browser"><h2>Projecten</h2> <!> <p class="note">Alleen op dit toestel en in deze browser, zonder cloud. Wis je de browsergegevens, dan zijn ze weg.</p> <!> <label for="projects-name">Het open project bewaren als</label> <input id="projects-name"/> <div class="buttons"><button id="projects-keep"> </button> <button id="projects-zip" title="Het open project als één zip-bestand downloaden (voor kloarte-export of een kopie)">Downloaden (.zip)</button> <label class="button" title="Een project uit een zip-bestand openen en in deze browser bewaren">Zip openen<input id="projects-unzip" type="file" accept=".zip,application/zip" hidden=""/></label> <button id="projects-close">Sluiten</button></div> <!> <p id="projects-cli" class="hint">Een project in de browser wordt na elke wijziging vanzelf bewaard. Voor MagicQ of MVR: download de zip, pak hem uit op
      de pc en gebruik <code>kloarte-export &lt;map&gt; &lt;bestand&gt;.shw</code> (met <code>--source &lt;basisshow&gt;.shw</code>,
      bv. een lege show) of <code>kloarte-export &lt;map&gt; &lt;bestand&gt;.mvr</code>.</p></div></div>`);function b1(n,e){Vt(e,!0);let t=st(an(R.scene?.name??""));const i=nt(()=>h.stored.some(b=>b.name===g(t).trim()));async function r(){if(g(i)&&!g(s)){Ye(s,!0);return}Ye(s,!1),await R.saveToBrowser(g(t))}let s=st(!1),a=st(void 0);const o=h.saveAsk;yl(()=>{o&&(g(a)?.focus(),g(a)?.select())});var l=x1(),c=J(l),u=A(J(c),2);{var d=b=>{var M=p1();ne(b,M)};Te(u,b=>{o&&b(d)})}var f=A(u,4);{var p=b=>{var M=m1();ne(b,M)},_=b=>{var M=g1(),C=J(M);ht(C,21,()=>h.stored,H=>H.name,(H,V)=>{var k=v1(),O=J(k),G=me(O,!0),Q=A(O),X=me(Q,!0),de=A(Q),ue=me(de),W=A(de),re=me(W);xe(Ae=>{fe(G,g(V).name),fe(X,Ae),We(ue,"title",`${g(V).name} openen`),We(re,"title",`${g(V).name} verwijderen`)},[()=>new Date(g(V).saved).toLocaleString()]),Z("click",ue,()=>R.openFromBrowser(g(V).name)),Z("click",re,()=>R.deleteFromBrowser(g(V).name)),ne(H,k)}),ne(b,M)};Te(f,b=>{h.stored.length===0?b(p):b(_,-1)})}var x=A(f,4);Jr(x,b=>Ye(a,b),()=>g(a));var v=A(x,2),m=J(v),E=me(m,!0),w=A(m,2),S=A(w,2),U=A(J(S)),L=A(S,2),D=A(v,2);{var I=b=>{var M=_1(),C=me(M,!0);xe(()=>fe(C,h.storage)),ne(b,M)};Te(D,b=>{h.storage&&b(I)})}Er(c,(b,M)=>Tr?.(b,M),()=>({fallback:"#project-menu"})),xe((b,M)=>{m.disabled=b,fe(E,M)},[()=>!g(t).trim()||!h.canEdit,()=>g(s)?`${g(t).trim()} vervangen`:"In de browser bewaren"]),Z("click",l,b=>b.target===b.currentTarget&&(h.dialog="")),Z("keydown",x,b=>b.key==="Enter"&&g(t).trim()&&h.canEdit&&r()),Z("input",x,()=>Ye(s,!1)),Mr(x,()=>g(t),b=>Ye(t,b)),Z("click",m,r),Z("click",w,()=>R.downloadZip()),Z("change",U,b=>{const M=b.currentTarget.files?.[0];M&&R.openZip(M),b.currentTarget.value=""}),Z("click",L,()=>h.dialog=""),ne(n,l),Gt()}en(["click","keydown","input","change"]);var bs=Va(()=>h),y1=ae("<li><code> </code></li>"),M1=ae('<div class="backdrop" role="presentation"><div id="conflict-dialog" class="dialog" role="dialog" aria-label="Bestand buiten Kloarte gewijzigd"><h2>Buiten Kloarte gewijzigd</h2> <p> </p> <ul id="conflict-files"></ul> <p class="hint"><em>Neem die van de schijf</em> <em>Bewaar de mijne</em>: Kloarte schrijft over wat buiten Kloarte veranderde.</p> <div class="buttons"><button id="conflict-take">Neem die van de schijf</button> <button id="conflict-mine">Bewaar de mijne</button> <button id="conflict-cancel" title="Niets opslaan (je wijzigingen blijven open)">Annuleren</button></div></div></div>');function S1(n,e){Vt(e,!1),Ha();var t=M1(),i=J(t),r=A(J(i),2),s=me(r),a=A(r,2);ht(a,5,()=>bs().conflicts,p=>p,(p,_)=>{var x=y1(),v=J(x),m=me(v,!0);xe(()=>fe(m,g(_))),ne(p,x)});var o=A(a,2),l=A(J(o)),c=A(o,2),u=J(c),d=A(u,2),f=A(d,2);Er(i,(p,_)=>Tr?.(p,_),()=>({fallback:"#save"})),xe(()=>{fe(s,`${bs().conflicts.length===1?"Dit bestand is":"Deze bestanden zijn"} op de schijf veranderd sinds Kloarte
      ${bs().conflicts.length===1?"het":"ze"} las. Er is nog niets opgeslagen.`),fe(l,`: je wijzigingen in ${bs().conflicts.length===1?"dit bestand":"deze bestanden"} vervallen, je
      andere wijzigingen worden opgeslagen. `)}),Z("click",u,()=>void R.takeFromDisk()),Z("click",d,()=>void R.keepMine()),Z("click",f,()=>bs(bs().dialog="")),ne(n,t),Gt()}en(["click"]);var ys=ae("<option> </option>"),w1=ae('<button title="Haal de acteur uit deze cue: hij volgt de cues ervoor">Laten volgen</button>'),E1=ae('<div class="fields" aria-label="Acteur"><label>Naam <input aria-label="Naam van de acteur"/></label> <label>Lengte (m) <input aria-label="Lengte" type="number" step="0.01" min="0.5" max="2.5"/></label> <label>Shirt <input aria-label="Shirtkleur" type="color"/></label> <label class="check"><input type="checkbox"/> Vrouw</label></div> <h4> <span class="own"> </span></h4> <div class="fields"><label>x (m) <input aria-label="Positie x" type="number" step="0.05"/></label> <label>z (m) <input aria-label="Positie z" type="number" step="0.05"/></label> <label>Kijkt (°) <span class="turn"><button>⟲</button><input aria-label="Kijkrichting" type="number"/><button>⟳</button></span></label> <label>Houding <select aria-label="Houding"></select></label> <label class="check"><input aria-label="Op het toneel" type="checkbox"/> Op het toneel</label></div> <div class="actions"><!> <button class="danger"> </button></div>',1),T1=ae('<label>Diepte (m) <input aria-label="Diepte" type="number" step="0.05" min="0.01" max="50"/></label>'),A1=ae('<label>Bladdikte (m) <input aria-label="Bladdikte" type="number" step="0.005" min="0.005" max="1"/></label> <label>Pootdikte (m) <input aria-label="Pootdikte" type="number" step="0.005" min="0.005" max="1"/></label>',1),C1=ae('<label title="Hoe ver het doek open is voor de eerste cue">Open bij begin (%) <input aria-label="Open bij begin" type="number" step="5" min="0" max="100"/></label>'),R1=ae('<label title="Extra doek in de plooien: 0 = vlak, 100 = twee keer de breedte aan doek">Volheid (%) <input aria-label="Volheid" type="number" step="5" min="0" max="300"/></label> <label class="check" title="Twee helften die naar de zijkanten opengaan"><input aria-label="Gesplitst" type="checkbox"/> Gesplitst</label> <!>',1),P1=ae('<label title="Het deel van het licht dat de molton terugkaatst (standaard 2 %)">Reflectie (%) <input aria-label="Reflectie" type="number" step="0.5" min="0.1" max="20"/></label>'),D1=ae('<div class="fields" aria-label="Doek in deze cue"><label>Opent tot (%) <input aria-label="Opening in deze cue" type="number" step="5" min="0" max="100"/></label> <label title="Hoe lang het openen of sluiten duurt na de GO (standaard 5 s)">In (s) <input aria-label="Openingstijd" type="number" step="0.5" min="0" max="600"/></label></div>'),L1=ae('<h4> <span class="own"> </span></h4> <label class="incue">Deze cue <select aria-label="Decor in deze cue"><option>volgt</option><option>komt op</option><option>gaat af</option></select></label> <!>',1),k1=ae('<p class="hint">Voor de eerste cue staat elk decorstuk op het toneel; ga naar een cue om het op of af te laten gaan.</p>'),N1=ae('<div class="fields" aria-label="Decorstuk"><label>Naam <input aria-label="Naam van het decorstuk"/></label> <label>Vorm <select aria-label="Vorm"></select></label> <label>x (m) <input aria-label="Decor x" type="number" step="0.05"/></label> <label>z (m) <input aria-label="Decor z" type="number" step="0.05"/></label> <label>Hoogte boven vloer (m) <input aria-label="Decor y" type="number" step="0.05" min="0"/></label> <label>Draaiing (°) <span class="turn"><button>⟲</button><input aria-label="Draaiing" type="number"/><button>⟳</button></span></label> <label>Breedte (m) <input aria-label="Breedte" type="number" step="0.05" min="0.01" max="50"/></label> <!> <label>Hoogte (m) <input aria-label="Hoogte" type="number" step="0.05" min="0.01" max="30"/></label> <!> <!> <label>Kleur <input aria-label="Kleur" type="color"/></label> <label>Materiaal <select aria-label="Materiaal"></select></label> <!></div> <!> <div class="actions"><button class="danger"> </button></div>',1),U1=ae('<p class="hint">Sleep een acteur of decorstuk over de vloer (Bovenaanzicht werkt het best); het rooster is 5 cm, Shift = vrij.</p>'),I1=ae('<section id="blocking" aria-label="Blokkering"><h3>Blokkering</h3> <select aria-label="Acteur of decorstuk kiezen"><option>(klik een acteur of decorstuk op het toneel)</option><optgroup label="Acteurs"></optgroup><optgroup label="Decor"></optgroup></select> <div class="add"><button id="add-actor" title="Een acteur toevoegen (midden op het toneel, vanaf het begin)">+ Acteur</button> <select aria-label="Vorm van het nieuwe decorstuk"></select> <button id="add-piece" title="Een decorstuk van deze vorm toevoegen (midden op het toneel)">+ Decor</button></div> <!></section>');function O1(n,e){Vt(e,!0);const t=[["block","Blok"],["pyramid","Piramide"],["table","Tafel"],["curtain","Doek"]],i=[["painted","Geschilderd"],["wood","Hout"],["molton","Molton"],["metal","Metaal"],["gauze","Gaas"]],r=[["standing","Staand"],["seated","Zittend"],["lying","Liggend"]],s=nt(()=>h.picked?.kind==="actor"?h.blocking?.actors.find(k=>k.id===h.picked.id):void 0),a=nt(()=>h.picked?.kind==="piece"?h.blocking?.pieces.find(k=>k.id===h.picked.id):void 0),o=nt(()=>h.step>=0?`cue ${h.cues[h.step]?.number}`:"het begin");let l=st("");Fn(()=>{h.picked,Ye(l,"")});let c=st("block");const u=k=>Number(k.currentTarget.value.replace(",",".")),d=nt(()=>h.picked?`${h.picked.kind}:${h.picked.id}`:"");function f(k){const[O,...G]=k.split(":");na(k?{kind:O,id:G.join(":")}:null)}function p(k,O,G){O||(k.currentTarget.value=G)}const _=k=>k.currentTarget.value.trim()===""?null:u(k),x=(k,O)=>Math.round((k+O)/Vn)*Vn;var v=I1(),m=A(J(v),2),E=J(m);E.value=E.__value="";var w=A(E);ht(w,21,()=>h.blocking?.actors??[],k=>k.id,(k,O)=>{var G=ys(),Q=me(G,!0),X={};xe(()=>{fe(Q,g(O).name),X!==(X=`actor:${g(O).id}`)&&(G.value=G.__value=X)}),ne(k,G)});var S=A(w);ht(S,21,()=>h.blocking?.pieces??[],k=>k.id,(k,O)=>{var G=ys(),Q=me(G,!0),X={};xe(()=>{fe(Q,g(O).name),X!==(X=`piece:${g(O).id}`)&&(G.value=G.__value=X)}),ne(k,G)});var U;sn(m);var L=A(m,2),D=J(L),I=A(D,2);ht(I,21,()=>t,([k,O])=>k,(k,O)=>{var G=nt(()=>zr(g(O),2));let Q=()=>g(G)[0],X=()=>g(G)[1];var de=ys(),ue=me(de,!0),W={};xe(()=>{fe(ue,X()),W!==(W=Q())&&(de.value=(de.__value=W)??"")}),ne(k,de)}),sn(I);var b=A(I,2),M=A(L,2);{var C=k=>{var O=E1(),G=xt(O),Q=J(G),X=A(J(Q)),de=A(Q,2),ue=A(J(de)),W=A(de,2),re=A(J(W)),Ae=A(W,2),ee=J(Ae),oe=A(G,2),Ce=J(oe),ce=A(Ce),we=me(ce,!0),De=A(oe,2),He=J(De),be=A(J(He)),ye=A(He,2),ze=A(J(ye)),F=A(ye,2),tt=A(J(F)),qe=J(tt),Ze=A(qe),Xe=A(Ze),at=A(F,2),Ve=A(J(at));ht(Ve,21,()=>r,([he,$])=>he,(he,$)=>{var te=nt(()=>zr(g($),2));let ge=()=>g(te)[0],Ee=()=>g(te)[1];var Ne=ys(),Le=me(Ne,!0),_e={};xe(()=>{fe(Le,Ee()),_e!==(_e=ge())&&(Ne.value=(Ne.__value=_e)??"")}),ne(he,Ne)});var P;sn(Ve);var T=A(at,2),q=J(T),pe=A(De,2),ve=J(pe);{var le=he=>{var $=w1();xe(()=>$.disabled=!g(s).own||!h.canBlock),Z("click",$,()=>sT(g(s).id)),ne(he,$)};Te(ve,he=>{h.step>=0&&he(le)})}var Be=A(ve,2),ke=me(Be,!0);xe((he,$,te,ge)=>{pt(X,g(s).name),X.disabled=!h.canBlock,pt(ue,he),ue.disabled=!h.canBlock,pt(re,g(s).shirtColor),re.disabled=!h.canBlock,Wr(ee,g(s).female),ee.disabled=!h.canBlock,fe(Ce,`In ${g(o)??""} `),fe(we,g(s).own?h.step<0?"":"gezet in deze cue":"volgt"),pt(be,$),be.disabled=!h.canBlock,pt(ze,te),ze.disabled=!h.canBlock,We(qe,"title",`${Vn}° naar links`),qe.disabled=!h.canBlock,We(Ze,"step",Vn),pt(Ze,ge),Ze.disabled=!h.canBlock,We(Xe,"title",`${Vn}° naar rechts`),Xe.disabled=!h.canBlock,Ve.disabled=!h.canBlock,P!==(P=g(s).place.pose)&&(Ve.value=(Ve.__value=P)??"",xi(Ve,P)),Wr(q,g(s).place.visible),q.disabled=!h.canBlock,Be.disabled=!h.canBlock,fe(ke,g(l)===g(s).id?"Echt verwijderen?":"Acteur verwijderen")},[()=>g(s).height.toFixed(2),()=>g(s).place.position[0].toFixed(2),()=>g(s).place.position[2].toFixed(2),()=>g(s).place.facing.toFixed(0)]),Z("change",X,he=>p(he,Ro(g(s).id,{name:he.currentTarget.value}),g(s).name)),Z("change",ue,he=>p(he,Ro(g(s).id,{height:u(he)}),g(s).height.toFixed(2))),Z("change",re,he=>p(he,Ro(g(s).id,{shirtColor:he.currentTarget.value}),g(s).shirtColor)),Z("change",ee,he=>Ro(g(s).id,{female:he.currentTarget.checked})),Z("change",be,he=>p(he,ar(g(s).id,{x:u(he)}),g(s).place.position[0].toFixed(2))),Z("change",ze,he=>p(he,ar(g(s).id,{z:u(he)}),g(s).place.position[2].toFixed(2))),Z("click",qe,()=>ar(g(s).id,{facing:x(g(s).place.facing,-Vn)})),Z("change",Ze,he=>p(he,ar(g(s).id,{facing:u(he)}),g(s).place.facing.toFixed(0))),Z("click",Xe,()=>ar(g(s).id,{facing:x(g(s).place.facing,Vn)})),Z("change",Ve,he=>ar(g(s).id,{pose:he.currentTarget.value})),Z("change",q,he=>ar(g(s).id,{visible:he.currentTarget.checked})),Z("click",Be,()=>g(l)===g(s).id?oT(g(s).id):Ye(l,g(s).id,!0)),ne(k,O)},H=k=>{var O=N1(),G=xt(O),Q=J(G),X=A(J(Q)),de=A(Q,2),ue=A(J(de));ht(ue,21,()=>t,([_e,Ie])=>_e,(_e,Ie)=>{var Ke=nt(()=>zr(g(Ie),2));let N=()=>g(Ke)[0],Se=()=>g(Ke)[1];var Y=ys(),se=me(Y,!0),Me={};xe(()=>{fe(se,Se()),Me!==(Me=N())&&(Y.value=(Y.__value=Me)??"")}),ne(_e,Y)});var W;sn(ue);var re=A(de,2),Ae=A(J(re)),ee=A(re,2),oe=A(J(ee)),Ce=A(ee,2),ce=A(J(Ce)),we=A(Ce,2),De=A(J(we)),He=J(De),be=A(He),ye=A(be),ze=A(we,2),F=A(J(ze)),tt=A(ze,2);{var qe=_e=>{var Ie=T1(),Ke=A(J(Ie));xe(N=>{pt(Ke,N),Ke.disabled=!h.canScenery},[()=>g(a).depth.toFixed(2)]),Z("change",Ke,N=>p(N,Bt(g(a).id,{depth:u(N)}),g(a).depth.toFixed(2))),ne(_e,Ie)};Te(tt,_e=>{g(a).shape!=="curtain"&&_e(qe)})}var Ze=A(tt,2),Xe=A(J(Ze)),at=A(Ze,2);{var Ve=_e=>{var Ie=A1(),Ke=xt(Ie),N=A(J(Ke)),Se=A(Ke,2),Y=A(J(Se));xe((se,Me)=>{pt(N,se),N.disabled=!h.canScenery,pt(Y,Me),Y.disabled=!h.canScenery},[()=>g(a).topThickness.toFixed(3),()=>g(a).legThickness.toFixed(3)]),Z("change",N,se=>p(se,Bt(g(a).id,{topThickness:u(se)}),g(a).topThickness.toFixed(3))),Z("change",Y,se=>p(se,Bt(g(a).id,{legThickness:u(se)}),g(a).legThickness.toFixed(3))),ne(_e,Ie)};Te(at,_e=>{g(a).shape==="table"&&_e(Ve)})}var P=A(at,2);{var T=_e=>{var Ie=R1(),Ke=xt(Ie),N=A(J(Ke)),Se=A(Ke,2),Y=J(Se),se=A(Se,2);{var Me=Re=>{var Qe=C1(),ot=A(J(Qe));xe(ut=>{pt(ot,ut),ot.disabled=!h.canScenery},[()=>g(a).startOpen.toFixed(0)]),Z("change",ot,ut=>p(ut,Bt(g(a).id,{open:u(ut)}),g(a).startOpen.toFixed(0))),ne(Re,Qe)};Te(se,Re=>{g(a).split&&Re(Me)})}xe(Re=>{pt(N,Re),N.disabled=!h.canScenery,Wr(Y,g(a).split),Y.disabled=!h.canScenery},[()=>g(a).fullness.toFixed(0)]),Z("change",N,Re=>p(Re,Bt(g(a).id,{fullness:u(Re)}),g(a).fullness.toFixed(0))),Z("change",Y,Re=>Bt(g(a).id,{split:Re.currentTarget.checked})),ne(_e,Ie)};Te(P,_e=>{g(a).shape==="curtain"&&_e(T)})}var q=A(P,2),pe=A(J(q)),ve=A(q,2),le=A(J(ve));ht(le,21,()=>i,([_e,Ie])=>_e,(_e,Ie)=>{var Ke=nt(()=>zr(g(Ie),2));let N=()=>g(Ke)[0],Se=()=>g(Ke)[1];var Y=ys(),se=me(Y,!0),Me={};xe(()=>{fe(se,Se()),Me!==(Me=N())&&(Y.value=(Y.__value=Me)??"")}),ne(_e,Y)});var Be;sn(le);var ke=A(ve,2);{var he=_e=>{var Ie=P1(),Ke=A(J(Ie));xe(N=>{pt(Ke,N),Ke.disabled=!h.canScenery},[()=>g(a).reflectance.toFixed(1)]),Z("change",Ke,N=>p(N,Bt(g(a).id,{reflectance:u(N)}),g(a).reflectance.toFixed(1))),ne(_e,Ie)};Te(ke,_e=>{g(a).material==="molton"&&_e(he)})}var $=A(G,2);{var te=_e=>{var Ie=L1(),Ke=xt(Ie),N=J(Ke),Se=A(N),Y=me(Se,!0),se=A(Ke,2),Me=A(J(se)),Re=J(Me);Re.value=Re.__value="";var Qe=A(Re);Qe.value=Qe.__value="in";var ot=A(Qe);ot.value=ot.__value="out";var ut;sn(Me);var it=A(se,2);{var Pt=Nt=>{var fi=D1(),pi=J(fi),Wt=A(J(pi)),Ri=A(pi,2),Pi=A(J(Ri));xe((zn,Di,ts,Li)=>{We(pi,"title",`Leeg = het doek volgt de cues ervoor (nu ${zn??""} % open)`),We(Wt,"placeholder",`volgt (${Di??""})`),pt(Wt,ts),Wt.disabled=!h.canScenery,pt(Pi,Li),Pi.disabled=!h.canScenery||g(a).ownOpen===void 0||g(a).ownOpen===null},[()=>g(a).open.toFixed(0),()=>g(a).open.toFixed(0),()=>g(a).ownOpen===void 0||g(a).ownOpen===null?"":g(a).ownOpen.toFixed(0),()=>g(a).ownTime?.toFixed(1)??""]),Z("change",Wt,zn=>p(zn,Ff(g(a).id,_(zn),g(a).ownTime??null),g(a).ownOpen?.toFixed(0)??"")),Z("change",Pi,zn=>p(zn,Ff(g(a).id,g(a).ownOpen??g(a).open,_(zn)),g(a).ownTime?.toFixed(1)??"")),ne(Nt,fi)};Te(it,Nt=>{g(a).shape==="curtain"&&g(a).split&&Nt(Pt)})}xe(()=>{fe(N,`In ${g(o)??""} `),fe(Y,g(a).visible?"op het toneel":"weg"),Me.disabled=!h.canScenery,ut!==(ut=g(a).own===void 0||g(a).own===null?"":g(a).own?"in":"out")&&(Me.value=Me.__value=ut,xi(Me,ut))}),Z("change",Me,Nt=>uT(g(a).id,Nt.currentTarget.value===""?null:Nt.currentTarget.value==="in")),ne(_e,Ie)},ge=_e=>{var Ie=k1();ne(_e,Ie)};Te($,_e=>{h.step>=0?_e(te):_e(ge,-1)})}var Ee=A($,2),Ne=J(Ee),Le=me(Ne,!0);xe((_e,Ie,Ke,N,Se,Y)=>{pt(X,g(a).name),X.disabled=!h.canScenery,ue.disabled=!h.canScenery,W!==(W=g(a).shape)&&(ue.value=(ue.__value=W)??"",xi(ue,W)),pt(Ae,_e),Ae.disabled=!h.canScenery,pt(oe,Ie),oe.disabled=!h.canScenery,pt(ce,Ke),ce.disabled=!h.canScenery,We(He,"title",`${Vn}° tegen de klok in`),He.disabled=!h.canScenery,We(be,"step",Vn),pt(be,N),be.disabled=!h.canScenery,We(ye,"title",`${Vn}° met de klok mee`),ye.disabled=!h.canScenery,pt(F,Se),F.disabled=!h.canScenery,pt(Xe,Y),Xe.disabled=!h.canScenery,pt(pe,g(a).color),pe.disabled=!h.canScenery,le.disabled=!h.canScenery,Be!==(Be=g(a).material)&&(le.value=(le.__value=Be)??"",xi(le,Be)),Ne.disabled=!h.canScenery,fe(Le,g(l)===g(a).id?"Echt verwijderen?":"Decorstuk verwijderen")},[()=>g(a).position[0].toFixed(2),()=>g(a).position[2].toFixed(2),()=>g(a).position[1].toFixed(2),()=>g(a).rotation.toFixed(0),()=>g(a).width.toFixed(2),()=>g(a).height.toFixed(2)]),Z("change",X,_e=>p(_e,Bt(g(a).id,{name:_e.currentTarget.value}),g(a).name)),Z("change",ue,_e=>p(_e,Bt(g(a).id,{shape:_e.currentTarget.value}),g(a).shape)),Z("change",Ae,_e=>p(_e,Bt(g(a).id,{x:u(_e)}),g(a).position[0].toFixed(2))),Z("change",oe,_e=>p(_e,Bt(g(a).id,{z:u(_e)}),g(a).position[2].toFixed(2))),Z("change",ce,_e=>p(_e,Bt(g(a).id,{y:u(_e)}),g(a).position[1].toFixed(2))),Z("click",He,()=>Bt(g(a).id,{rotation:x(g(a).rotation,Vn)})),Z("change",be,_e=>p(_e,Bt(g(a).id,{rotation:u(_e)}),g(a).rotation.toFixed(0))),Z("click",ye,()=>Bt(g(a).id,{rotation:x(g(a).rotation,-Vn)})),Z("change",F,_e=>p(_e,Bt(g(a).id,{width:u(_e)}),g(a).width.toFixed(2))),Z("change",Xe,_e=>p(_e,Bt(g(a).id,{height:u(_e)}),g(a).height.toFixed(2))),Z("change",pe,_e=>p(_e,Bt(g(a).id,{color:_e.currentTarget.value}),g(a).color)),Z("change",le,_e=>p(_e,Bt(g(a).id,{material:_e.currentTarget.value}),g(a).material)),Z("click",Ne,()=>g(l)===g(a).id?cT(g(a).id):Ye(l,g(a).id,!0)),ne(k,O)},V=k=>{var O=U1();ne(k,O)};Te(M,k=>{g(s)?k(C):g(a)?k(H,1):k(V,-1)})}xe(()=>{U!==(U=g(d))&&(m.value=(m.__value=U)??"",xi(m,U)),D.disabled=!h.canBlock,I.disabled=!h.canScenery,b.disabled=!h.canScenery}),Z("change",m,k=>f(k.currentTarget.value)),Z("click",D,()=>aT("")),vr(I,()=>g(c),k=>Ye(c,k)),Z("click",b,()=>lT(g(c))),ne(n,v),Gt()}en(["change","click"]);const F1=[["Wit","#ffffff"],["Warm wit","#ffd9a8"],["Amber","#ff9a1f"],["Rood","#ff0000"],["Magenta","#ff00c8"],["Lavendel","#b48cff"],["Blauw","#1a40ff"],["Cyaan","#00e5ff"],["Groen","#00ff40"]];function ia(){return!h.mover||h.step<0||!R.core||!kn()?null:h.movers.length>0?h.movers:[h.mover.head]}function Yf(n){const e=ia();e&&R.core.setMoverColour(h.step,e,n)&&Ut()}function z1(n){const e=ia();e&&R.core.setMoverZoom(h.step,e,n)&&Ut()}function Kf(n,e){ia()&&R.core.setMoverAngles(h.step,h.mover.head,n,e)&&Ut()}function Lc(n){const e=ia();e&&R.core.trackMover(h.step,e,n)&&Ut()}function B1(){!h.aiming&&!ia()||(h.aiming=!h.aiming,h.focusing=!1,h.message=h.aiming?"Klik op het toneel (vloer, acteur of decor) om de lamp daarop te richten (Esc: stoppen).":"")}function H1(n,e){if(!h.aiming)return!1;const t=R.renderer?.aimPoint(n,e),i=ia();return!t||!i||(h.aiming=!1,R.core.aimMovers(h.step,i,t)&&(Ut(),h.message=`${i.length>1?`${i.length} koppen gericht`:"Gericht"} op x ${t[0].toFixed(2)} m, y ${t[1].toFixed(2)} m, z ${t[2].toFixed(2)} m.`)),!0}function ja(){return!h.mechanics||!R.core||!LT()?null:h.group.length>1?[...h.group]:[h.mechanics.index]}function Zf(n,e){const t=ja();t&&(R.core.setMechanic(t,n,e)?Ut():h.message=`${e} kan niet voor ${n} (buiten bereik, of de lamp heeft dat niet).`)}function V1(n){const e=ja();e&&(R.core.setDiffusion(e,n.split(" ")[0]??"")?Ut():h.message=`${n} is geen Lee- of Rosco-code (bv. L220, R119).`)}function G1(){const n=ja();n&&R.core.setFocusPoint(n,null)&&Ut()}function W1(){!h.focusing&&!ja()||(h.focusing=!h.focusing,h.aiming=!1,h.message=h.focusing?"Klik op het toneel (vloer, acteur of decor) om de lamp daarop te focussen (Esc: stoppen).":"")}function X1(n,e){if(!h.focusing)return!1;const t=R.renderer?.aimPoint(n,e),i=ja();return!t||!i||(h.focusing=!1,R.core.setFocusPoint(i,t)?(Ut(),h.message=`${i.length>1?`${i.length} lampen gefocust`:"Gefocust"} op x ${t[0].toFixed(2)} m, y ${t[1].toFixed(2)} m, z ${t[2].toFixed(2)} m.`):h.message="Dat punt ligt buiten bereik."),!0}const j1={profile:"profiel",fresnel:"fresnel",pc:"PC",flood:"flood",par:"PAR",moving:"bewegende kop",ledbar:"ledbalk",ledbeam:"ledbeam"};function $1(n){return j1[n]??n}function Hd(n){return!n||n<1?"":`${Math.floor((n-1)/512)+1}.${(n-1)%512+1}`}function q1(n){const e=n.name.trim();return e===""||n.model!==""&&new RegExp(`^\\d+\\s+${n.model.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}$`).test(e)}function Y1(n){if(q1(n))return String(n.head||n.id);const e=n.name.trim();return n.head&&!new RegExp(`^${n.head}\\b`).test(e)?`${n.head} ${e}`:e}function Xo(n){const e=n.modelName||n.model,t=$1(n.kind);return[[Y1(n),e].filter(r=>r).join(" · ")+(t?` (${t})`:""),n.support?.trim()??"",Hd(n.address)].filter(r=>r).join(" · ")}function K1(n,e){const t=Hd(n.address),i=/^(\d+)[./](\d+)$/.exec(e);if(i)return t===`${Number(i[1])}.${Number(i[2])}`;const r=Number(e);return r>0&&(n.head===r||n.address===r)||t!==""&&t.endsWith(`.${r}`)}function Z1(n){return`${n.name} ${n.modelName??""} ${n.support??""}`.toLowerCase().split(/[^\p{L}\p{N}]+/u)}function xv(n,e){const t=e.toLowerCase().split(/\s+/).filter(r=>r),i=`${Xo(n)} ${n.name} ${n.model} ${n.kind}`.toLowerCase();return t.every(r=>/^\d+([./]\d+)?$/.test(r)?K1(n,r)||Z1(n).includes(r):i.includes(r))}function J1(n,e){if(!e.trim())return null;const t=n.flatMap((i,r)=>xv(i,e)?[r]:[]);return t.length?{index:t[0],count:t.length}:{index:-1,count:0}}function Q1(n,e){return n===0?"Geen lamp past bij de zoekopdracht.":n===1?"":`${n} lampen passen; de eerste is gekozen: ${e}. Typ meer om te verfijnen.`}var eA=ae("<dt>Persoonlijkheid</dt><dd> </dd>",1),tA=ae("<dt>Montage</dt><dd> </dd>",1),nA=ae('<dt>Messen</dt><dd id="lamp-shutters"> </dd>',1),iA=ae('<dt>Flappen</dt><dd id="lamp-barndoors"> </dd>',1),rA=ae('<dt>Iris</dt><dd id="lamp-iris"> </dd>',1),sA=ae("<dt>Gobo</dt><dd> </dd>",1),aA=ae('<dt>Frost</dt><dd id="lamp-diffusion"> </dd>',1),oA=ae("<dt>PAR-lamp</dt><dd> </dd>",1),lA=ae('<dt>Stand</dt><dd id="lamp-level"> </dd>',1),cA=ae('<dl class="details" aria-label="Lampgegevens"><dt>Kop</dt><dd id="lamp-head"> </dd> <dt>Type</dt><dd id="lamp-type"> <span class="dim"> </span></dd> <!> <dt>DMX</dt><dd id="lamp-dmx"> </dd> <dt>Hangt</dt><dd id="lamp-position"> </dd> <!> <dt>Focus</dt><dd id="lamp-focus"> </dd> <dt>Bundel</dt><dd id="lamp-beam"> </dd> <dt>Kleur</dt><dd id="lamp-colour"><span class="swatch"></span> </dd> <!> <!> <!> <!> <!> <!> <!></dl>');function uA(n,e){Vt(e,!0);let t=A_(e,"showLevel",3,!0);const i={profile:"profiel",fresnel:"fresnel",pc:"PC",flood:"flood",par:"PAR",moving:"bewegende kop",led:"LED"},r=(be,ye=2,ze=0)=>be.toLocaleString("nl-BE",{minimumFractionDigits:ze,maximumFractionDigits:ye}),s=be=>be.map(ye=>r(Math.abs(ye)<.005?0:ye,2,2)).join(" / ");function a(be,ye){const ze=["boven","rechts","onder","links"],F=[];for(let qe=0;qe<4;qe++){const Ze=ye?be[qe*2]:be[qe],Xe=ye?be[qe*2+1]:0;Ze>0&&F.push(`${ze[qe]} ${r(Ze)}${Xe?` (${r(Xe,1)}°)`:""}`)}const tt=be[ye?8:4];return F.length&&tt&&F.push(`gedraaid ${r(tt,1)}°`),F.join("; ")}const o={point:"focuspunt",rig:"richting in de rig",default:"richting in de rig (geen lampbestand)",cue:"per cue (bewegende kop)"},l=nt(()=>e.lamp.shutters?a(e.lamp.shutters,!0)||"open":e.lamp.kind==="profile"?"open":""),c=nt(()=>e.lamp.barndoors?a(e.lamp.barndoors,!1)||"open":"");var u=cA(),d=A(J(u)),f=me(d,!0),p=A(d,3),_=J(p),x=A(_),v=me(x),m=A(p,2);{var E=be=>{var ye=eA(),ze=A(xt(ye)),F=me(ze);xe(()=>fe(F,`${e.details.type??""}${e.details.mode?`, ${e.details.mode}`:""}`)),ne(be,ye)};Te(m,be=>{e.details.type&&be(E)})}var w=A(m,3),S=me(w),U=A(w,3),L=me(U),D=A(U,2);{var I=be=>{var ye=tA(),ze=A(xt(ye)),F=me(ze,!0);xe(tt=>fe(F,tt),[()=>[e.details.mounting,e.details.turned?"180° gedraaid":""].filter(Boolean).join(", ")]),ne(be,ye)};Te(D,be=>{(e.details.mounting||e.details.turned)&&be(I)})}var b=A(D,3),M=me(b),C=A(b,3),H=me(C),V=A(C,3),k=J(V);let O;var G=A(k,1,!0),Q=A(V,2);{var X=be=>{var ye=nA(),ze=A(xt(ye)),F=me(ze,!0);xe(()=>fe(F,g(l))),ne(be,ye)};Te(Q,be=>{g(l)&&be(X)})}var de=A(Q,2);{var ue=be=>{var ye=iA(),ze=A(xt(ye)),F=me(ze,!0);xe(()=>fe(F,g(c))),ne(be,ye)};Te(de,be=>{g(c)&&be(ue)})}var W=A(de,2);{var re=be=>{var ye=rA(),ze=A(xt(ye)),F=me(ze);xe(tt=>fe(F,`${tt??""} % open`),[()=>Math.round(e.lamp.iris*100)]),ne(be,ye)};Te(W,be=>{e.lamp.iris<1&&be(re)})}var Ae=A(W,2);{var ee=be=>{var ye=sA(),ze=A(xt(ye)),F=me(ze);xe(tt=>fe(F,`${e.details.gobo??""}${tt??""}`),[()=>e.details.goboRotation?`, ${r(e.details.goboRotation,1)}°`:""]),ne(be,ye)};Te(Ae,be=>{e.details.gobo&&be(ee)})}var oe=A(Ae,2);{var Ce=be=>{var ye=aA(),ze=A(xt(ye)),F=me(ze,!0);xe(()=>fe(F,e.details.diffusion)),ne(be,ye)};Te(oe,be=>{e.details.diffusion&&be(Ce)})}var ce=A(oe,2);{var we=be=>{var ye=oA(),ze=A(xt(ye)),F=me(ze,!0);xe(()=>fe(F,e.details.parLamp)),ne(be,ye)};Te(ce,be=>{e.details.parLamp&&be(we)})}var De=A(ce,2);{var He=be=>{var ye=lA(),ze=A(xt(ye)),F=me(ze);xe(tt=>fe(F,`${tt??""} %`),[()=>r(e.details.level,1)]),ne(be,ye)};Te(De,be=>{t()&&be(He)})}xe((be,ye,ze,F,tt)=>{fe(f,e.lamp.head||"-"),fe(_,`${(e.details.modelName||e.lamp.model||"-")??""} `),fe(v,`(${i[e.lamp.kind]??e.lamp.kind??""})`),fe(S,`${be??""}${e.details.channels>1?` (${e.details.channels} kanalen)`:""}`),fe(L,`${ye??""} m${e.details.support?`, ${e.details.support}`:""}`),fe(M,`${ze??""}${e.details.moving?"":` (${o[e.details.focusFrom]})`}`),fe(H,`${F??""}°, rand ${tt??""}`),O=Gn(k,"",O,{background:e.lamp.color}),fe(G,e.details.gel||"open wit")},[()=>e.details.universe?Hd((e.details.universe-1)*512+e.details.channel):"niet gepatcht",()=>s(e.lamp.position),()=>e.details.moving?o.cue:`${s(e.lamp.focus)} m`,()=>r(e.lamp.fieldAngle,1),()=>r(e.lamp.softness)]),ne(n,u),Gt()}var dA=ae('<label class="slider svelte-ltzqd4"><span class="name svelte-ltzqd4"> </span> <input type="range" class="svelte-ltzqd4"/> <input type="number" class="num svelte-ltzqd4"/> </label>'),Jf=ae("<!> <!>",1),hA=ae('<fieldset class="svelte-ltzqd4"><legend>Messen</legend> <!> <!></fieldset>'),fA=ae('<fieldset class="svelte-ltzqd4"><legend>Flappen</legend> <!> <!></fieldset>'),pA=ae('<fieldset class="svelte-ltzqd4"><legend>Bundel</legend> <!> <!> <!> <!></fieldset>'),mA=ae("<option></option>"),vA=ae('<div id="mechanics" class="mechanics svelte-ltzqd4"><p class="hint"> </p> <!> <!> <!> <fieldset class="svelte-ltzqd4"><legend>Frost en focus</legend> <label class="slider svelte-ltzqd4"><span class="name svelte-ltzqd4">Frost</span> <input id="mech-frost" list="mech-frosts" aria-label="Frost (Lee / Rosco)" placeholder="geen (bv. L220)" title="Diffusiefilter in het kleurraam, Lee- of Rosco-code; leeg = geen. Alleen Kloarte (op het plan), niet naar MagicQ"/></label> <datalist id="mech-frosts"></datalist> <p class="row svelte-ltzqd4">Focuspunt: <span id="mech-focus-point"> </span></p> <div class="row svelte-ltzqd4"><button id="mech-focus" title="Klik daarna op het toneel (vloer, acteur of decor) om de lamp daarop te focussen">Focus op punt</button> <button id="mech-focus-clear" title="Geen focuspunt: de lamp wijst zoals hij in de rig hangt">Rig-richting</button></div></fieldset></div>');function gA(n,e){Vt(e,!0);const t=(M,C=Nr,H=Nr,V=Nr,k=Nr,O=Nr,G=Nr,Q)=>{let X=td(()=>Tv(Q?.(),""));var de=dA(),ue=J(de),W=me(ue,!0),re=A(ue,2),Ae=A(re,2),ee=A(Ae,1,!0);xe((oe,Ce)=>{fe(W,H()),We(re,"id",oe),We(re,"aria-label",H()),We(re,"min",k()),We(re,"max",O()),We(re,"step",G()),pt(re,V()),re.disabled=!h.canMechanics,We(Ae,"aria-label",`${H()} (getal)`),We(Ae,"min",k()),We(Ae,"max",O()),We(Ae,"step",G()),pt(Ae,Ce),Ae.disabled=!h.canMechanics,fe(ee,g(X))},[()=>`mech-${C().replaceAll(".","-")}`,()=>r(V())]),Z("change",re,oe=>Zf(C(),Number(oe.currentTarget.value))),Z("change",Ae,oe=>Zf(C(),Number(oe.currentTarget.value))),ne(M,de)},i=[["top","Boven"],["right","Rechts"],["bottom","Onder"],["left","Links"]],r=(M,C=2)=>Math.round(M*10**C)/10**C,s=nt(()=>e.mechanics.focusPoint?e.mechanics.focusPoint.map(M=>M.toFixed(2)).join(" / ")+" m":"rig-richting");var a=vA(),o=J(a),l=me(o),c=A(o,2);{var u=M=>{var C=hA(),H=A(J(C),2);ht(H,19,()=>i,([k,O])=>k,(k,O,G)=>{var Q=nt(()=>zr(g(O),2));let X=()=>g(Q)[0],de=()=>g(Q)[1];var ue=Jf(),W=xt(ue);{let Ae=nt(()=>`Mes ${de().toLowerCase()}`);t(W,()=>`shutters.${X()}.depth`,()=>g(Ae),()=>e.mechanics.shutters[g(G)*2],()=>0,()=>2,()=>.01)}var re=A(W,2);{let Ae=nt(()=>`Hoek ${de().toLowerCase()}`);t(re,()=>`shutters.${X()}.angle`,()=>g(Ae),()=>e.mechanics.shutters[g(G)*2+1],()=>-45,()=>45,()=>.5,()=>"°")}ne(k,ue)});var V=A(H,2);t(V,()=>"shutters.rotation",()=>"Draaiing messen",()=>e.mechanics.shutters[8],()=>-45,()=>45,()=>.5,()=>"°"),ne(M,C)};Te(c,M=>{e.mechanics.hasShutters&&M(u)})}var d=A(c,2);{var f=M=>{var C=fA(),H=A(J(C),2);ht(H,19,()=>i,([k,O])=>k,(k,O,G)=>{var Q=nt(()=>zr(g(O),2));let X=()=>g(Q)[0],de=()=>g(Q)[1];{let ue=nt(()=>`Flap ${de().toLowerCase()}`);t(k,()=>`barndoors.${X()}`,()=>g(ue),()=>e.mechanics.barndoors[g(G)],()=>0,()=>1,()=>.01)}});var V=A(H,2);t(V,()=>"barndoors.rotation",()=>"Draaiing flappen",()=>e.mechanics.barndoors[4],()=>-90,()=>90,()=>.5,()=>"°"),ne(M,C)};Te(d,M=>{e.mechanics.hasBarndoors&&M(f)})}var p=A(d,2);{var _=M=>{var C=pA(),H=A(J(C),2);{var V=ue=>{t(ue,()=>"iris",()=>"Iris (1 = open)",()=>e.mechanics.iris,()=>0,()=>1,()=>.01)};Te(H,ue=>{e.mechanics.hasIris&&ue(V)})}var k=A(H,2);{var O=ue=>{t(ue,()=>"softness",()=>"Rand (0 = scherp)",()=>e.mechanics.softness,()=>0,()=>.3,()=>.001)};Te(k,ue=>{e.mechanics.hasFocus&&ue(O)})}var G=A(k,2);{var Q=ue=>{t(ue,()=>"fieldAngle",()=>"Bundelhoek",()=>e.mechanics.fieldAngle,()=>e.mechanics.zoomMin,()=>e.mechanics.zoomMax,()=>1,()=>"°")};Te(G,ue=>{e.mechanics.hasZoom&&ue(Q)})}var X=A(G,2);{var de=ue=>{var W=Jf(),re=xt(W);t(re,()=>"gobo.rotation",()=>"Gobo draaiing",()=>e.mechanics.goboRotation,()=>-180,()=>180,()=>1,()=>"°");var Ae=A(re,2);t(Ae,()=>"gobo.size",()=>"Gobo grootte",()=>e.mechanics.goboSize,()=>.2,()=>2,()=>.01),ne(ue,W)};Te(X,ue=>{e.mechanics.hasGobo&&ue(de)})}ne(M,C)};Te(p,M=>{(e.mechanics.hasIris||e.mechanics.hasFocus||e.mechanics.hasZoom||e.mechanics.hasGobo)&&M(_)})}var x=A(p,2),v=A(J(x),2),m=A(J(v),2),E=A(v,2);ht(E,20,()=>e.mechanics.diffusions,M=>M,(M,C)=>{var H=mA(),V={};xe(()=>{V!==(V=C)&&(H.value=(H.__value=V)??"")}),ne(M,H)});var w=A(E,2),S=A(J(w)),U=me(S,!0),L=A(w,2),D=J(L);let I;var b=A(D,2);xe(()=>{fe(l,`Mechaniek van de lamp: voor de hele voorstelling (niet per cue)${h.group.length>1?`, voor de ${h.group.length} lampen die het hebben`:""}.`),pt(m,e.mechanics.diffusion),m.disabled=!h.canMechanics,fe(U,g(s)),We(D,"aria-pressed",h.focusing),D.disabled=!h.canMechanics,I=$t(D,1,"svelte-ltzqd4",null,I,{active:h.focusing}),b.disabled=!e.mechanics.focusPoint||!h.canMechanics}),Z("change",m,M=>V1(M.currentTarget.value.trim())),Z("click",D,function(...M){W1?.apply(this,M)}),Z("click",b,function(...M){G1?.apply(this,M)}),ne(n,a),Gt()}en(["change","click"]);var _A=ae('<p class="hint" id="mover-group"> </p>'),xA=ae('<button class="swatch svelte-1a7lhw2"></button>'),bA=ae('<fieldset class="svelte-1a7lhw2"><legend> </legend> <div class="row svelte-1a7lhw2"><input id="mover-colour" type="color" aria-label="Kleur van de bewegende kop"/> <!></div> <button id="mover-track-colour" title="Haal de kleur uit deze cue: ze volgt de cues ervoor">Laten volgen</button></fieldset>'),yA=ae('<div class="row svelte-1a7lhw2"><label>Pan <input id="mover-pan" type="number" step="0.5" class="svelte-1a7lhw2"/>°</label> <label>Tilt <input id="mover-tilt" type="number" step="0.5" class="svelte-1a7lhw2"/>°</label></div>'),MA=ae('<fieldset class="svelte-1a7lhw2"><legend> </legend> <button id="mover-aim" title="Klik daarna op het toneel (vloer, acteur of decor) om de lamp daarop te richten">Richt op punt</button> <!> <button id="mover-track-position" title="Haal pan en tilt uit deze cue: ze volgen de cues ervoor">Laten volgen</button></fieldset>'),SA=ae('<fieldset class="svelte-1a7lhw2"><legend> </legend> <div class="row svelte-1a7lhw2"><input id="mover-zoom" type="range" aria-label="Zoom (bundelhoek)" step="0.1"/> <span> </span></div> <button id="mover-track-zoom" title="Haal de zoom uit deze cue: hij volgt de cues ervoor">Laten volgen</button></fieldset>'),wA=ae('<div id="mover" class="mover svelte-1a7lhw2"><!> <!> <!> <!></div>');function EA(n,e){Vt(e,!0);const t=f=>Math.round(f*10)/10;var i=wA(),r=J(i);{var s=f=>{var p=_A(),_=me(p);xe(()=>fe(_,`${h.movers.length??""} bewegende koppen: kleur, richten en zoom gelden voor allemaal.`)),ne(f,p)};Te(r,f=>{h.movers.length>1&&f(s)})}var a=A(r,2);{var o=f=>{var p=bA(),_=J(p),x=me(_),v=A(_,2),m=J(v),E=A(m,2);ht(E,17,()=>F1,([S,U])=>U,(S,U)=>{var L=nt(()=>zr(g(U),2));let D=()=>g(L)[0],I=()=>g(L)[1];var b=xA();let M;xe(()=>{We(b,"title",D()),We(b,"aria-label",`Kleur ${D()}`),b.disabled=!h.canEdit,M=Gn(b,"",M,{background:I()})}),Z("click",b,()=>Yf(I())),ne(S,b)});var w=A(v,2);xe(()=>{fe(x,`Kleur ${e.mover.ownColour?"":"(volgt)"}`),pt(m,e.mover.colour),m.disabled=!h.canEdit,w.disabled=!e.mover.ownColour||!h.canEdit}),Z("change",m,S=>Yf(S.currentTarget.value)),Z("click",w,()=>Lc("colour")),ne(f,p)};Te(a,f=>{e.mover.hasColour&&f(o)})}var l=A(a,2);{var c=f=>{var p=MA(),_=J(p),x=me(_),v=A(_,2);let m;var E=A(v,2);{var w=U=>{var L=yA(),D=J(L),I=A(J(D)),b=A(D,2),M=A(J(b));xe((C,H)=>{We(I,"min",e.mover.panMin),We(I,"max",e.mover.panMax),pt(I,C),I.disabled=!h.canEdit,We(M,"min",e.mover.tiltMin),We(M,"max",e.mover.tiltMax),pt(M,H),M.disabled=!h.canEdit},[()=>t(e.mover.pan),()=>t(e.mover.tilt)]),Z("change",I,C=>Kf(Number(C.currentTarget.value),e.mover.tilt)),Z("change",M,C=>Kf(e.mover.pan,Number(C.currentTarget.value))),ne(U,L)};Te(E,U=>{h.movers.length<=1&&U(w)})}var S=A(E,2);xe(()=>{fe(x,`Positie ${e.mover.ownAim?"":"(volgt)"}`),We(v,"aria-pressed",h.aiming),v.disabled=!h.canEdit,m=$t(v,1,"svelte-1a7lhw2",null,m,{active:h.aiming}),S.disabled=!e.mover.ownAim||!h.canEdit}),Z("click",v,function(...U){B1?.apply(this,U)}),Z("click",S,()=>Lc("position")),ne(f,p)};Te(l,f=>{e.mover.hasAim&&f(c)})}var u=A(l,2);{var d=f=>{var p=SA(),_=J(p),x=me(_),v=A(_,2),m=J(v),E=A(m,2),w=me(E),S=A(v,2);xe((U,L,D)=>{fe(x,`Zoom ${e.mover.ownZoom?"":"(volgt)"}`),We(m,"min",U),We(m,"max",L),pt(m,e.mover.zoom),m.disabled=!h.canEdit,fe(w,`${D??""}°`),S.disabled=!e.mover.ownZoom||!h.canEdit},[()=>t(e.mover.zoomMin),()=>t(e.mover.zoomMax),()=>t(e.mover.zoom)]),Z("change",m,U=>z1(Number(U.currentTarget.value))),Z("click",S,()=>Lc("zoom")),ne(f,p)};Te(u,f=>{e.mover.hasZoom&&f(d)})}ne(n,i),Gt()}en(["change","click"]);var TA=ae('<p class="hint" id="search-feedback" role="status"> </p>'),AA=ae("<option> </option>"),CA=ae('<p class="what" id="group-hint"> </p>'),RA=ae('<p class="what"> </p>'),PA=ae('<p class="hint">Ga naar een cue om de stand van deze lamp te zetten.</p>'),DA=ae('<label class="level"> <input id="level" type="range" min="0" max="100"/> <span id="level-text"> </span></label> <button id="track" title="Haal de stand uit deze cue: hij volgt de cues ervoor">Laten volgen</button> <!>',1),LA=ae("<!> <!> <!>",1),kA=ae('<section id="inspector"><h3 id="selection-title"> </h3> <input type="search" class="lamp-search" aria-label="Lamp zoeken" placeholder="Zoeken: kanaal, DMX (1.101), trek, type of naam" title="Toont alleen de lampen die passen (kanaal, DMX-adres zoals 1.101 of 101, trek, type, naam); Enter kiest de eerste die past"/> <!> <select aria-label="Lamp kiezen" multiple="" size="6" title="Ctrl / Cmd-klik: lamp erbij of eraf; Shift-klik: een reeks; Esc: niets gekozen"><option> </option><!></select> <!> <!></section>');function NA(n,e){Vt(e,!0);const t=nt(()=>h.selected===null?void 0:h.lamps[h.selected]);let i=st("");const r=nt(()=>h.lamps.map((C,H)=>({i:H,label:Xo(C),fits:xv(C,g(i))})).filter(C=>C.fits||h.group.includes(C.i)||C.i===h.selected)),s=C=>`${C.toLocaleString("nl-BE",{maximumFractionDigits:1})} %`,a=nt(()=>h.group.length>1);let o=st(void 0);Fn(()=>{const C=new Set(h.group);if(g(r),!!g(o))for(const H of g(o).options)H.selected=H.value!==""&&C.has(Number(H.value))});let l=null;function c(C){const H=C.target.closest("option");l=H&&H.value!==""?Number(H.value):null}function u(C){const H=[...C.selectedOptions].map(G=>G.value);if(H.includes("")||H.length===0){R.select(null);return}const V=H.map(Number),k=V.filter(G=>!h.group.includes(G)),O=l!==null&&V.includes(l)?l:k.at(-1)??h.selected;l=null,R.selectGroup(V,O)}let d=st("");function f(C){if(C.key!=="Enter")return;C.preventDefault();const H=J1(h.lamps,g(i));if(!H){Ye(d,"");return}H.index>=0&&R.select(H.index),Ye(d,Q1(H.count,H.index>=0?Xo(h.lamps[H.index]):""),!0)}var p=kA(),_=J(p),x=me(_,!0),v=A(_,2),m=A(v,2);{var E=C=>{var H=TA(),V=me(H,!0);xe(()=>fe(V,g(d))),ne(C,H)};Te(m,C=>{g(d)&&C(E)})}var w=A(m,2),S=J(w),U=me(S,!0);S.value=S.__value="";var L=A(S);ht(L,17,()=>g(r),C=>C.i,(C,H)=>{var V=AA(),k=me(V,!0),O={};xe(()=>{fe(k,g(H).label),O!==(O=g(H).i)&&(V.value=(V.__value=O)??"")}),ne(C,V)}),Jr(w,C=>Ye(o,C),()=>g(o));var D=A(w,2);{var I=C=>{var H=CA(),V=me(H);xe(k=>fe(V,`Stand${h.movers.length>0?", kleur, richten en zoom":""} gelden voor alle ${h.group.length??""} lampen. Details hieronder: ${k??""}.`),[()=>g(t)?Xo(g(t)):""]),ne(C,H)};Te(D,C=>{g(a)&&C(I)})}var b=A(D,2);{var M=C=>{var H=LA(),V=xt(H);{var k=W=>{{let re=nt(()=>h.step<0);uA(W,{get lamp(){return g(t)},get details(){return h.details},get showLevel(){return g(re)}})}},O=W=>{var re=RA(),Ae=me(re);xe(ee=>fe(Ae,`${g(t).kind??""}, ${g(t).model??""}, ${ee??""}°`),[()=>g(t).fieldAngle.toFixed(0)]),ne(W,re)};Te(V,W=>{h.details?W(k):W(O,-1)})}var G=A(V,2);{var Q=W=>{var re=PA();ne(W,re)},X=W=>{var re=DA(),Ae=xt(re),ee=J(Ae),oe=A(ee),Ce=A(oe,2),ce=me(Ce,!0),we=A(Ae,2),De=A(we,2);{var He=be=>{EA(be,{get mover(){return h.mover}})};Te(De,be=>{h.mover&&be(He)})}xe(be=>{fe(ee,`Stand in cue ${h.cues[h.step]?.number??""}${g(a)?` (${h.group.length} lampen)`:""} `),pt(oe,h.ownLevel??0),oe.disabled=!h.canEdit,fe(ce,be),we.disabled=(g(a)?!h.groupOwn:h.ownLevel===null)||!h.canEdit},[()=>g(a)&&h.groupMixed?"gemengd":h.ownLevel===null?`volgt${h.details&&!g(a)?` (${s(h.details.level)})`:""}`:`${h.ownLevel} %`]),Z("change",oe,be=>R.setLevel(Number(be.currentTarget.value))),Z("click",we,()=>R.setLevel(null)),ne(W,re)};Te(G,W=>{h.step<0?W(Q):W(X,-1)})}var de=A(G,2);{var ue=W=>{gA(W,{get mechanics(){return h.mechanics}})};Te(de,W=>{h.mechanics&&W(ue)})}ne(C,H)};Te(b,C=>{g(t)&&C(M)})}xe(C=>{fe(x,g(a)?`${h.group.length} lampen`:"Lamp"),fe(U,C)},[()=>g(i).trim()?`(${g(r).length} van ${h.lamps.length} lampen passen)`:"(klik een lamp op het toneel)"]),Z("input",v,()=>Ye(d,"")),Z("keydown",v,f),Mr(v,()=>g(i),C=>Ye(i,C)),Z("mousedown",w,c),Z("change",w,C=>u(C.currentTarget)),ne(n,p),Gt()}en(["input","keydown","mousedown","change","click"]);var UA=ae('<p class="note">Deze versie controleert nog geen licenties (er zit nog geen publieke sleutel in): alles is toegestaan.</p>'),IA=ae('<dl><dt>Toestand</dt><dd id="licence-state"> </dd> <dt>Naam</dt><dd id="licence-name"> </dd> <dt>E-mail</dt><dd> </dd> <dt>Rollen</dt><dd> </dd> <dt>Rechten</dt><dd id="licence-claims"> </dd> <dt>Uitgegeven</dt><dd> </dd> <dt>Vervalt</dt><dd> </dd> <dt>Nummer</dt><dd> </dd> <dt>Bewerken</dt><dd id="licence-edit"> </dd></dl>'),OA=ae('<p id="licence-answer"> </p>'),FA=ae('<div class="backdrop" role="presentation"><div id="licence-dialog" class="dialog" role="dialog" aria-label="Licentie"><h2>Licentie</h2> <!> <!> <label for="licence-token">Licentiecode plakken</label> <textarea id="licence-token" rows="4" placeholder="eyJ..."></textarea> <!> <div class="buttons"><button id="licence-use">Licentie gebruiken</button> <button id="licence-forget">Licentie verwijderen</button> <button id="licence-close">Sluiten</button></div></div></div>');function zA(n,e){Vt(e,!0);let t=st(""),i=st("");const r=w=>w?new Date(w).toLocaleString():"-";function s(){const w=R.useLicence(g(t));Ye(i,w?ju(w):"",!0),w&&w.state!=="Invalid"&&Ye(t,"")}var a=FA(),o=J(a),l=A(J(o),2);{var c=w=>{var S=UA();ne(w,S)};Te(l,w=>{h.licenceInfo&&!h.licenceInfo.checkActive&&w(c)})}var u=A(l,2);{var d=w=>{var S=IA(),U=A(J(S)),L=me(U,!0),D=A(U,3),I=me(D,!0),b=A(D,3),M=me(b,!0),C=A(b,3),H=me(C,!0),V=A(C,3),k=me(V,!0),O=A(V,3),G=me(O,!0),Q=A(O,3),X=me(Q,!0),de=A(Q,3),ue=me(de,!0),W=A(de,3),re=me(W,!0);xe((Ae,ee,oe,Ce,ce)=>{fe(L,Ae),fe(I,h.licenceInfo.name??"-"),fe(M,h.licenceInfo.email??"-"),fe(H,ee),fe(k,oe),fe(G,Ce),fe(X,ce),fe(ue,h.licenceInfo.id??"-"),fe(re,h.canEdit?"toegestaan":"niet toegestaan (alleen bekijken)")},[()=>ju(h.licenceInfo),()=>h.licenceInfo.roles.join(", ")||"-",()=>h.licenceInfo.claims.join(", ")||"-",()=>r(h.licenceInfo.issuedAt),()=>r(h.licenceInfo.expiresAt)]),ne(w,S)};Te(u,w=>{h.licenceInfo&&w(d)})}var f=A(u,4),p=A(f,2);{var _=w=>{var S=OA(),U=me(S,!0);xe(()=>fe(U,g(i))),ne(w,S)};Te(p,w=>{g(i)&&w(_)})}var x=A(p,2),v=J(x),m=A(v,2),E=A(m,2);Er(o,(w,S)=>Tr?.(w,S),()=>({fallback:"#licence"})),xe(w=>{v.disabled=w,m.disabled=!h.licenceInfo||h.licenceInfo.state==="None"},[()=>!g(t).trim()]),Z("click",a,w=>w.target===w.currentTarget&&(h.dialog="")),Mr(f,()=>g(t),w=>Ye(t,w)),Z("click",v,s),Z("click",m,()=>R.forgetLicence()),Z("click",E,()=>h.dialog=""),ne(n,a),Gt()}en(["click"]);var Qf=ae("<option> </option>"),BA=ae('<label title="Wordt bij de notitie bewaard en in deze browser onthouden">Jouw naam <input id="note-author" placeholder="bv. regie, Janne"/></label>'),HA=ae('<div class="backdrop" role="presentation"><div id="note-dialog" class="dialog" role="dialog" tabindex="-1"><h2> </h2> <p class="dim"> </p> <textarea id="note-text" rows="5" placeholder="Wat moet er gebeuren? De eerste regel is de titel."></textarea> <div class="fields"><label>Categorie <select id="note-category"></select></label> <label>Ernst <select id="note-severity"></select></label> <!></div> <div class="buttons"><button id="note-cancel">Annuleren</button> <button id="note-save" title="Notitie bewaren (Ctrl+Enter)">Bewaren</button></div></div></div>');function VA(n,e){Vt(e,!0);const t=h.notes.find(O=>O.id===h.editNote),i=h.selected===null?void 0:h.lamps[h.selected];let r=st(an(t?.text??""));function s(){const O=kE(h.view,i!==void 0);return h.noteAreas.includes(Fs(O))?O:Wu.find(G=>h.noteAreas.includes(Fs(G.value)))?.value??O}let a=st(an(t?.category??s())),o=st(an(t?.severity??"info")),l=st(an(R.noteAuthor())),c;const u=t?Fd(t):[h.step>=0?`cue ${h.cues[h.step]?.number}`:"voor de eerste cue",i?`lamp ${i.name}`:"",h.view==="seat"&&h.seats[h.seat]?`stoel ${h.seats[h.seat]}`:Od(h.view)].filter(Boolean).join(", ");yl(()=>c.focus()),C_(()=>h.editNote="");function d(){h.dialog=t?"notes":""}function f(){(t?R.editNote(t.id,g(r),g(a),g(o)):R.addNote(g(r),g(a),g(o),g(l)))&&d()}function p(O){O.key==="Enter"&&(O.ctrlKey||O.metaKey)&&(O.preventDefault(),f())}var _=HA(),x=J(_),v=J(x),m=me(v,!0),E=A(v,2),w=me(E),S=A(E,2);Jr(S,O=>c=O,()=>c);var U=A(S,2),L=J(U),D=A(J(L));ht(D,21,()=>Wu,O=>O.value,(O,G)=>{var Q=Qf(),X=me(Q,!0),de={};xe(ue=>{Q.disabled=ue,fe(X,g(G).label),de!==(de=g(G).value)&&(Q.value=(Q.__value=de)??"")},[()=>!h.canReview&&!h.noteAreas.includes(Fs(g(G).value))&&g(G).value!==t?.category]),ne(O,Q)}),sn(D);var I=A(L,2),b=A(J(I));ht(b,21,()=>sv,O=>O.value,(O,G)=>{var Q=Qf(),X=me(Q,!0),de={};xe(()=>{fe(X,g(G).label),de!==(de=g(G).value)&&(Q.value=(Q.__value=de)??"")}),ne(O,Q)}),sn(b);var M=A(I,2);{var C=O=>{var G=BA(),Q=A(J(G));Mr(Q,()=>g(l),X=>Ye(l,X)),ne(O,G)};Te(M,O=>{t||O(C)})}var H=A(U,2),V=J(H),k=A(V,2);Er(x,(O,G)=>Tr?.(O,G),()=>({fallback:"#note"})),xe(O=>{We(x,"aria-label",t?"Notitie bewerken":"Nieuwe notitie"),fe(m,t?"Notitie bewerken":"Nieuwe notitie"),fe(w,`Bij ${u??""}. "Ga naar" in de notities brengt je hier terug.`),k.disabled=O},[()=>!g(r).trim()]),Z("click",_,O=>O.target===O.currentTarget&&d()),Z("keydown",x,p),Mr(S,()=>g(r),O=>Ye(r,O)),vr(D,()=>g(a),O=>Ye(a,O)),vr(b,()=>g(o),O=>Ye(o,O)),Z("click",V,d),Z("click",k,f),ne(n,_),Gt()}en(["click","keydown"]);var ep=ae("<option> </option>"),GA=ae('<span class="tag sev"> </span>'),WA=ae('<div class="text"> </div>'),XA=ae('<div class="changed">Deze cue is veranderd sinds de notitie.</div>'),jA=ae('<div class="changed">De cue van deze notitie bestaat niet meer.</div>'),$A=ae('<li><div class="head"><strong> </strong> <span class="tag"> </span> <!></div> <!> <div class="meta"> </div> <!> <!> <div class="actions"><button class="goto" title="Naar de cue, het standpunt en de lamp van deze notitie">Ga naar</button> <button class="toggle"> </button> <button class="edit" title="Tekst, categorie en ernst van deze notitie veranderen">Bewerken</button> <button> </button></div></li>'),qA=ae('<li class="dim empty"> </li>'),YA=ae('<p class="dim">Het klembord is niet beschikbaar: kopieer de prompt hieronder zelf.</p> <textarea id="notes-prompt" rows="6" readonly=""></textarea>',1),KA=ae('<div class="backdrop" role="presentation"><div id="notes-dialog" class="dialog" role="dialog" aria-label="Notities"><h2>Notities <span class="dim"> </span></h2> <div class="filters"><input id="notes-search" type="search" placeholder="Zoeken in tekst, cue, lamp, auteur"/> <select id="notes-category" title="Categorie"><option>Alle categorieën</option><!></select> <select id="notes-status" title="Status"><option>Open</option><option>Afgehandeld</option><option>Alle</option></select> <select id="notes-author" title="Auteur"><option>Alle auteurs</option><!></select></div> <ul class="notelist"></ul> <!> <div class="buttons"><button id="notes-prompt-copy" title="Een prompt voor Claude om deze (gefilterde) notities te verwerken">Kopieer als prompt</button> <button id="notes-csv" title="Deze (gefilterde) notities als CSV downloaden">CSV</button> <button id="notes-close">Sluiten</button></div></div></div>');function ZA(n,e){Vt(e,!0);let t=an({search:"",category:"",status:"open",author:""}),i=st(""),r=st("");const s=nt(()=>UE(h.notes,t)),a=nt(()=>[...new Set(h.notes.map(W=>W.category))]),o=nt(()=>[...new Set(h.notes.map(W=>W.author??"").filter(Boolean))].sort()),l=nt(()=>h.project.split(":")[0]);function c(){const W=[t.category?`categorie ${Yr(t.category)}`:"alle categorieën",t.status==="open"?"alleen open":t.status==="done"?"alleen afgehandeld":"open en afgehandeld"];return t.author&&W.push(`van ${t.author}`),t.search.trim()&&W.push(`zoekterm "${t.search.trim()}"`),W.join(", ")}async function u(){const W=OE(g(l),g(s),c());try{await navigator.clipboard.writeText(W),Ye(r,""),h.message=`Prompt met ${g(s).length} notities gekopieerd: plak hem in Claude (met de Kloarte-MCP-server).`}catch{Ye(r,W,!0)}}function d(){Go(new Blob([zE(g(s))],{type:"text/csv;charset=utf-8"}),`${g(l)} notities.csv`),h.message=`${g(l)} notities.csv: ${g(s).length} notities.`}function f(W){if(g(i)!==W){Ye(i,W,!0),setTimeout(()=>g(i)===W&&Ye(i,""),4e3);return}Ye(i,""),R.deleteNote(W)}var p=KA(),_=J(p),x=J(_),v=A(J(x)),m=me(v),E=A(x,2),w=J(E),S=A(w,2),U=J(S);U.value=U.__value="";var L=A(U);ht(L,16,()=>g(a),W=>W,(W,re)=>{var Ae=ep(),ee=me(Ae,!0),oe={};xe(Ce=>{fe(ee,Ce),oe!==(oe=re)&&(Ae.value=(Ae.__value=oe)??"")},[()=>Yr(re)]),ne(W,Ae)}),sn(S);var D=A(S,2),I=J(D);I.value=I.__value="open";var b=A(I);b.value=b.__value="done";var M=A(b);M.value=M.__value="",sn(D);var C=A(D,2),H=J(C);H.value=H.__value="";var V=A(H);ht(V,16,()=>g(o),W=>W,(W,re)=>{var Ae=ep(),ee=me(Ae,!0),oe={};xe(()=>{fe(ee,re),oe!==(oe=re)&&(Ae.value=(Ae.__value=oe)??"")}),ne(W,Ae)}),sn(C);var k=A(E,2);ht(k,21,()=>g(s),W=>W.id,(W,re)=>{const Ae=nt(()=>g(re).text.startsWith(g(re).title)?g(re).text.slice(g(re).title.length).trim():g(re).text);var ee=$A();let oe;var Ce=J(ee),ce=J(Ce),we=me(ce,!0),De=A(ce,2),He=me(De,!0),be=A(De,2);{var ye=he=>{var $=GA(),te=me($,!0);xe(ge=>fe(te,ge),[()=>Id(g(re).severity)]),ne(he,$)};Te(be,he=>{g(re).severity!=="info"&&he(ye)})}var ze=A(Ce,2);{var F=he=>{var $=WA(),te=me($,!0);xe(()=>fe(te,g(Ae))),ne(he,$)};Te(ze,he=>{g(Ae)&&he(F)})}var tt=A(ze,2),qe=me(tt),Ze=A(tt,2);{var Xe=he=>{var $=XA();ne(he,$)};Te(Ze,he=>{g(re).changed&&he(Xe)})}var at=A(Ze,2);{var Ve=he=>{var $=jA();ne(he,$)};Te(at,he=>{g(re).cueGone&&he(Ve)})}var P=A(at,2),T=J(P),q=A(T,2),pe=me(q,!0),ve=A(q,2),le=A(ve,2);let Be;var ke=me(le,!0);xe((he,$,te)=>{oe=$t(ee,1,"noteitem",null,oe,{done:g(re).done,urgent:g(re).severity==="high"}),We(ee,"data-id",g(re).id),fe(we,g(re).title),fe(He,he),fe(qe,`${$??""}${g(re).author?` · ${g(re).author}`:""}${te??""}`),q.disabled=!h.canReview,fe(pe,g(re).done?"Heropenen":"Afgehandeld"),Be=$t(le,1,"remove",null,Be,{confirm:g(i)===g(re).id}),fe(ke,g(i)===g(re).id?"Echt verwijderen?":"Verwijderen")},[()=>Yr(g(re).category),()=>Fd(g(re)),()=>g(re).occurredAt?` · ${av(g(re).occurredAt)}`:""]),Z("click",T,()=>R.goToNote(g(re))),Z("click",q,()=>R.setNoteDone(g(re).id,!g(re).done)),Z("click",ve,()=>R.startEditNote(g(re).id)),Z("click",le,()=>f(g(re).id)),ne(W,ee)},W=>{var re=qA(),Ae=me(re,!0);xe(()=>fe(Ae,h.notes.length?"Geen notities met deze filter.":'Nog geen notities: druk N of "Notitie" om er een te maken.')),ne(W,re)});var O=A(k,2);{var G=W=>{var re=YA(),Ae=A(xt(re),2);xe(()=>pt(Ae,g(r))),mr("focus",Ae,ee=>ee.currentTarget.select()),ne(W,re)};Te(O,W=>{g(r)&&W(G)})}var Q=A(O,2),X=J(Q),de=A(X,2),ue=A(de,2);Er(_,(W,re)=>Tr?.(W,re),()=>({fallback:"#notes"})),xe(()=>{fe(m,`(${g(s).length??""} van ${h.notes.length??""})`),X.disabled=g(s).length===0,de.disabled=g(s).length===0}),Z("click",p,W=>W.target===W.currentTarget&&(h.dialog="")),Mr(w,()=>t.search,W=>t.search=W),vr(S,()=>t.category,W=>t.category=W),vr(D,()=>t.status,W=>t.status=W),vr(C,()=>t.author,W=>t.author=W),Z("click",X,u),Z("click",de,d),Z("click",ue,()=>h.dialog=""),ne(n,p),Gt()}en(["click"]);var fa=Va(()=>h),JA=ae('<div class="row"><span> <small> </small></span> <button>CSV</button> <button>Afdrukken</button></div>'),QA=ae('<div class="backdrop" role="presentation"><div id="paperwork-dialog" class="dialog" role="dialog" aria-label="Papierwerk"><h2>Papierwerk</h2> <p class="dim"> </p> <!> <div class="buttons"><button id="paperwork-close">Sluiten</button></div></div></div>');function eC(n,e){Vt(e,!1);const t=[{kind:"hookup",title:"Hookup",about:"Per kop: naam, type, DMX-adres (universe / kanaal), gel, positie."},{kind:"focus",title:"Focuskaart",about:"Per lamp: focuspunt, bundel, iris, messen, flappen, gobo, frost (geen bewegende koppen)."},{kind:"cues",title:"Cuelijst",about:"Per cue: tekst, tijden, standen, paletten, rook, decor en acteurs."}];Ha();var i=QA(),r=J(i),s=A(J(r),2),a=me(s),o=A(s,2);ht(o,1,()=>t,u=>u.kind,(u,d)=>{var f=JA(),p=J(f),_=J(p),x=A(_),v=me(x,!0),m=A(p,2),E=A(m,2);xe(()=>{fe(_,g(d).title),fe(v,g(d).about),We(m,"id",`paperwork-${g(d).kind??""}`),We(m,"title",`${g(d).title??""} als CSV downloaden`),We(E,"id",`print-${g(d).kind??""}`),We(E,"title",`${g(d).title??""} afdrukken`)}),Z("click",m,()=>R.downloadPaperwork(g(d).kind)),Z("click",E,()=>R.printPaperwork(g(d).kind)),ne(u,f)});var l=A(o,2),c=me(l);Er(r,(u,d)=>Tr?.(u,d),()=>({fallback:"#project-menu"})),xe(u=>fe(a,`Lijsten van ${u??""} als CSV (te openen in Excel of LibreOffice), dezelfde als kloarte-export.`),[()=>fa().project.split(":")[0]]),Z("click",i,u=>u.target===u.currentTarget&&fa(fa().dialog="")),Z("click",c,()=>fa(fa().dialog="")),ne(n,i),Gt()}en(["click"]);var tC=ae('<p class="dim">Geen project open.</p>'),nC=ae('<section id="plan" aria-label="Lichtplan"><div class="planbar"><strong>Lichtplan</strong> <span class="dim"> </span> <button id="plan-zoom-in" title="Inzoomen (of scrollen)">+</button> <button id="plan-zoom-out" title="Uitzoomen (of scrollen)">−</button> <button id="plan-fit" title="Het hele plan tonen">Passend</button> <select id="plan-paper" aria-label="Papierformaat" title="Papierformaat van de PDF (liggend)"><option>A3</option><option>A4</option></select> <button id="plan-pdf" title="Lichtplan als PDF downloaden (na de huidige cue, met legende en schaal)">Lichtplan als PDF</button> <button id="plan-close" title="Het lichtplan sluiten (P of Esc)">Sluiten</button></div> <div class="plancanvas" role="presentation"><!></div></section>');function iC(n,e){Vt(e,!0);let t=st(void 0),i=st(null),r=st(null),s="",a=null;Fn(()=>{h.step,h.group,h.lamps,h.picked,h.blocking,h.edit;const k=h.picked?.kind==="piece"?h.picked.id:"";Ye(i,R.core?.plan(h.step,[...h.group],k)??null,!0),s!==h.project&&(s=h.project,Ye(r,null))});function o(){const k=g(i)?{x:g(i).x,y:g(i).y,width:g(i).width,height:g(i).height}:{x:0,y:0,width:1,height:1};return WE(k,g(t)?.clientWidth??0,g(t)?.clientHeight??0)}let l=st(0);Fn(()=>{if(!g(t)||typeof ResizeObserver>"u")return;const k=new ResizeObserver(()=>pg(l));return k.observe(g(t)),()=>k.disconnect()}),Fn(()=>{g(i),g(l),g(t)?.querySelector("svg")?.setAttribute("viewBox",GE(g(r)??o()))});function c(k,O=.5,G=.5){Ye(r,XE(g(r)??o(),k,O,G,o()),!0)}function u(k){k.preventDefault();const O=g(t).getBoundingClientRect();c($E(k.deltaY),(k.clientX-O.left)/O.width,(k.clientY-O.top)/O.height)}function d(k){k.button===0&&(a={x:k.clientX,y:k.clientY,box:g(r)??o(),dragged:!1},g(t)?.setPointerCapture?.(k.pointerId))}function f(k){if(!a)return;const O=k.clientX-a.x,G=k.clientY-a.y;!a.dragged&&Math.hypot(O,G)<4||(a.dragged=!0,Ye(r,jE(a.box,O,G,g(t).clientWidth),!0))}function p(k){const O=a;if(a=null,!O||O.dragged)return;const G=document.elementFromPoint(k.clientX,k.clientY),Q=qE(G),X=k.ctrlKey||k.metaKey;X&&Q===null||R.select(Q,X)}var _=nC(),x=J(_),v=A(J(x),2),m=me(v,!0),E=A(v,2),w=A(E,2),S=A(w,2),U=A(S,2),L=J(U);L.value=L.__value=!0;var D=A(L);D.value=D.__value=!1,sn(U);var I=A(U,2),b=A(I,2),M=A(x,2),C=J(M);{var H=k=>{var O=lm(),G=xt(O);__(G,()=>g(i).svg),ne(k,O)},V=k=>{var O=tC();ne(k,O)};Te(C,k=>{g(i)?k(H):k(V,-1)})}Jr(M,k=>Ye(t,k),()=>g(t)),xe(()=>{fe(m,g(i)?`${g(i).lamps} lampen, na ${h.step<0?"de start":`cue ${h.cues[h.step]?.number??h.step+1}`}`:""),I.disabled=!g(i)}),Z("click",E,()=>c(1.5)),Z("click",w,()=>c(1/1.5)),Z("click",S,()=>Ye(r,null)),vr(U,()=>h.planA3,k=>h.planA3=k),Z("click",I,()=>R.downloadPlanPdf(h.planA3)),Z("click",b,()=>R.togglePlan(!1)),mr("wheel",M,u),Z("pointerdown",M,d),Z("pointermove",M,f),Z("pointerup",M,p),ne(n,_),Gt()}en(["click","pointerdown","pointermove","pointerup"]);function bv(n){switch(n){case"visible":return 4116314;case"hidden":return 14696512;default:return 15769648}}function kc(n){switch(n){case"visible":return"zichtbaar";case"partly":return"deels";case"gauze":return"door gaas";default:return"verborgen"}}function rC(n,e){const t=n?.seats.find(i=>i.seat===e);return t?t.actors.flatMap(i=>i.rays.map(r=>({from:t.eye,to:r.to,color:bv(r.status)}))):[]}function sC(n,e,t){const i=n?.seats.find(r=>r.seat===t)?.eye;return!i||!e?[]:e.points.flatMap(r=>{const s=r.seats.find(a=>a.seat===t);return s?[{from:i,to:r.point,color:bv(s.verdict)}]:[]})}var aC=ae("<span> </span>"),oC=ae('<span class="muted">geen acteurs op scène</span>'),lC=ae('<li><button class="link" title="Naar deze stoel"> </button> <span class="actors"></span></li>'),Nc=ae("<li> </li>"),tp=ae('<ul class="lines"></ul>'),cC=ae('<p class="muted">Iedereen is overal te zien.</p>'),uC=ae('<ul class="seats"></ul> <!>',1),dC=ae('<p class="muted">Deze cue beweegt niets.</p>'),np=ae('<p class="muted"> </p>'),hC=ae('<p class="muted"> </p> <ul class="lines"></ul>',1),fC=ae('<div id="sightlines-during-result"><h3>Tijdens de overgang</h3> <!></div>'),pC=ae('<p class="muted">Geen lamp brandt in deze cue.</p>'),mC=ae('<div id="sightlines-focus-result"><h3>Focuspunten</h3> <!></div>'),vC=ae('<li><button class="link" title="Naar deze cue en stoel"> </button></li>'),gC=ae('<ul class="lines pass"></ul>'),_C=ae('<p id="sightlines-pass-result" class="muted"> </p> <!>',1),xC=ae(`<details><summary class="muted">Wat telt mee</summary> <p class="muted">Een geometrische zichtlijn vanaf ooghoogte, geen camerabeeld. Telt: decorstukken, voorkant podium, de afstopping van de rig
        (manteaux, fries, poten) en met de schakelaar de acteurs. Gaas is doorschijnend: of je erdoor kijkt, hangt van het licht af.</p></details>`),bC=ae('<section id="sightlines" aria-label="Zichtlijnen"><h2> <button id="sightlines-close" class="link" title="Zichtlijnen sluiten">✕</button></h2> <div class="options"><label title="Alleen de gekozen stoel, of elke stoel van de lijst (met de uiterste stoelen)"><input id="sightlines-all" type="checkbox"/> Alle stoelen</label> <label title="Acteurs verbergen wat achter hen staat (als blokken van hun lichaam)"><input id="sightlines-actors" type="checkbox"/> Acteurs verbergen elkaar</label> <label title="Ook momenten tijdens de beweging van de cue nakijken (acteurs die wandelen, decor dat op of af gaat, een gordijn dat opengaat); het ergste moment telt"><input id="sightlines-during" type="checkbox"/> Ook tijdens de overgang</label> <label title="Zijn de focuspunten van de lampen die in deze cue branden te zien (de vloer en een gezicht erboven)?"><input id="sightlines-focus" type="checkbox"/> Focuspunten</label> <button id="sightlines-pass" title="Elke cue nakijken vanaf dezelfde stoel(en)">Alle cues</button></div> <!> <!> <!> <!> <!></section>');function yC(n,e){Vt(e,!0);let t=st(!1),i=st(!1);const r=nt(()=>{const W=h.step,re=h.seat;return h.cues,h.seats,h.quality,R.core?.sightlines(W,g(t)?-1:re,g(i))??null});let s=st(!1),a=st(!1);const o=nt(()=>{if(!g(s))return null;const W=h.step,re=h.seat;return h.cues,h.quality,R.core?.sightlinesDuring(W,g(t)?-1:re,g(i))??null}),l=nt(()=>{if(!g(a))return null;const W=h.step,re=h.seat;return h.cues,h.quality,R.core?.sightlinesAtFocus(W,g(t)?-1:re)??null});let c=st(null);Fn(()=>(R.renderer?.setSightRays([...rC(g(r),h.seat),...sC(g(r),g(l),h.seat)]),()=>R.renderer?.setSightRays([])));function u(W){W(),Ye(c,null)}function d(W){R.setView("seat",W)}function f(W,re){R.goTo(W),d(re)}var p=bC(),_=J(p),x=J(_),v=A(x),m=A(_,2),E=J(m),w=J(E),S=A(E,2),U=J(S),L=A(S,2),D=J(L),I=A(L,2),b=J(I),M=A(I,2),C=A(m,2);{var H=W=>{var re=uC(),Ae=xt(re);ht(Ae,21,()=>g(r).seats,we=>we.seat,(we,De)=>{var He=lC();let be;var ye=J(He),ze=me(ye,!0),F=A(ye,2);ht(F,21,()=>g(De).actors,tt=>tt.id,(tt,qe)=>{var Ze=aC(),Xe=me(Ze);xe((at,Ve,P)=>{$t(Ze,1,`chip ${g(qe).verdict??""}`),We(Ze,"title",at),fe(Xe,`${g(qe).name??""}: ${Ve??""}${P??""}`)},[()=>g(qe).blockedBy.length?`${kc(g(qe).verdict)}: ${g(qe).blockedBy.join(", ")}`:kc(g(qe).verdict),()=>kc(g(qe).verdict),()=>g(qe).blockedBy.length?` (${g(qe).blockedBy.join(", ")})`:""]),ne(tt,Ze)},tt=>{var qe=oC();ne(tt,qe)}),xe(()=>{be=$t(He,1,"seat",null,be,{current:g(De).seat===h.seat}),fe(ze,g(De).name)}),Z("click",ye,()=>d(g(De).seat)),ne(we,He)});var ee=A(Ae,2);{var oe=we=>{var De=tp();ht(De,21,()=>g(r).lines,Gr,(He,be)=>{var ye=Nc(),ze=me(ye,!0);xe(()=>fe(ze,g(be))),ne(He,ye)}),ne(we,De)},Ce=we=>{var De=cC();ne(we,De)},ce=nt(()=>g(r).seats.some(we=>we.actors.length>0));Te(ee,we=>{g(r).lines.length>0?we(oe):g(ce)&&we(Ce,1)})}ne(W,re)};Te(C,W=>{g(r)&&W(H)})}var V=A(C,2);{var k=W=>{var re=fC(),Ae=A(J(re),2);{var ee=ce=>{var we=dC();ne(ce,we)},oe=ce=>{var we=np(),De=me(we);xe(()=>fe(De,`${g(o).moments??""} momenten nagekeken: iedereen is de hele overgang te zien.`)),ne(ce,we)},Ce=ce=>{var we=hC(),De=xt(we),He=me(De),be=A(De,2);ht(be,21,()=>g(o).lines,Gr,(ye,ze)=>{var F=Nc(),tt=me(F,!0);xe(()=>fe(tt,g(ze))),ne(ye,F)}),xe(ye=>fe(He,`${g(o).moments??""} momenten nagekeken; het ergste ${ye??""} s na de GO:`),[()=>g(o).time.toFixed(1)]),ne(ce,we)};Te(Ae,ce=>{g(o).moments===0?ce(ee):g(o).lines.length===0?ce(oe,1):ce(Ce,-1)})}ne(W,re)};Te(V,W=>{g(o)&&W(k)})}var O=A(V,2);{var G=W=>{var re=mC(),Ae=A(J(re),2);{var ee=ce=>{var we=pC();ne(ce,we)},oe=ce=>{var we=np(),De=me(we);xe(()=>fe(De,`Alle ${g(l).points.length??""} focuspunten zijn te zien.`)),ne(ce,we)},Ce=ce=>{var we=tp();ht(we,21,()=>g(l).lines,Gr,(De,He)=>{var be=Nc(),ye=me(be,!0);xe(()=>fe(ye,g(He))),ne(De,be)}),ne(ce,we)};Te(Ae,ce=>{g(l).points.length===0?ce(ee):g(l).lines.length===0?ce(oe,1):ce(Ce,-1)})}ne(W,re)};Te(O,W=>{g(l)&&W(G)})}var Q=A(O,2);{var X=W=>{var re=_C(),Ae=xt(re),ee=me(Ae),oe=A(Ae,2);{var Ce=ce=>{var we=gC();ht(we,21,()=>g(c).problems,Gr,(De,He)=>{var be=vC(),ye=J(be),ze=me(ye,!0);xe(()=>fe(ze,g(He).line)),Z("click",ye,()=>f(g(He).step,g(He).seat)),ne(De,be)}),ne(ce,we)};Te(oe,ce=>{g(c).problems.length>0&&ce(Ce)})}xe(()=>fe(ee,`${g(c).cuesChecked??""} cues nagekeken, ${g(c).cuesClear??""} zonder probleem${g(c).problems.length?":":"."}`)),ne(W,re)};Te(Q,W=>{g(c)&&W(X)})}var de=A(Q,2);{var ue=W=>{var re=xC();ne(W,re)};Te(de,W=>{g(r)&&W(ue)})}xe(()=>{fe(x,`Zichtlijnen ${g(r)?g(r).cue?`na cue ${g(r).cue}`:"voor de eerste cue":""} `),Wr(w,g(t)),Wr(U,g(i)),Wr(D,g(s)),Wr(b,g(a))}),Z("click",v,()=>h.sightlines=!1),Z("change",w,W=>u(()=>Ye(t,W.currentTarget.checked,!0))),Z("change",U,W=>u(()=>Ye(i,W.currentTarget.checked,!0))),Z("change",D,W=>u(()=>Ye(s,W.currentTarget.checked,!0))),Z("change",b,W=>Ye(a,W.currentTarget.checked,!0)),Z("click",M,()=>Ye(c,R.core?.sightlinesOverCues(g(t)?-1:h.seat,g(i),g(s))??null,!0)),ne(n,p),Gt()}en(["click","change"]);var Sn=Va(()=>h),MC=ae("<button> </button>"),ip=ae("<option> </option>"),SC=ae('<select id="seat" title="Welke stoel"></select>'),wC=ae('<button id="sightlines-toggle" title="Zichtlijnen: welke stoelen de acteurs niet (helemaal) zien, en waardoor; de zichtlijnen in beeld">Zichtlijnen</button>'),EC=ae('<div id="viewbar" role="toolbar" aria-label="Camerastandpunt"><!> <!> <!> <label title="Laag: minder werk voor de grafische kaart (laptop). Hoog: scherpere bundels in de haze (presentatie).">Kwaliteit <select id="quality"></select></label></div> <!>',1);function TC(n,e){Vt(e,!1),Ha();var t=EC(),i=xt(t),r=J(i);ht(r,1,()=>kd,x=>x.kind,(x,v)=>{var m=MC();let E;var w=me(m,!0);xe(()=>{We(m,"aria-pressed",Sn().view===g(v).kind),We(m,"title",g(v).title),E=$t(m,1,"",null,E,{active:Sn().view===g(v).kind}),fe(w,g(v).label)}),Z("click",m,()=>R.setView(g(v).kind)),ne(x,m)});var s=A(r,2);{var a=x=>{var v=SC();ht(v,5,()=>Sn().seats,Gr,(E,w,S)=>{var U=ip(),L=me(U,!0);U.value=U.__value=S,xe(()=>fe(L,g(w))),ne(E,U)});var m;sn(v),xe(()=>{m!==(m=Sn().seat)&&(v.value=(v.__value=m)??"",xi(v,m))}),Z("change",v,E=>R.setView("seat",Number(E.currentTarget.value))),ne(x,v)};Te(s,x=>{Sn().view==="seat"&&Sn().seats.length>0&&x(a)})}var o=A(s,2);{var l=x=>{var v=wC();let m;xe(()=>{We(v,"aria-pressed",Sn().sightlines),m=$t(v,1,"",null,m,{active:Sn().sightlines})}),Z("click",v,()=>Sn(Sn().sightlines=!Sn().sightlines)),ne(x,v)},c=nt(()=>Cl(Sn().mode).sightlines);Te(o,x=>{g(c)&&x(l)})}var u=A(o,2),d=A(J(u));ht(d,5,()=>Zm,x=>x.quality,(x,v)=>{var m=ip(),E=me(m,!0),w={};xe(()=>{fe(E,g(v).label),w!==(w=g(v).quality)&&(m.value=(m.__value=w)??"")}),ne(x,m)});var f;sn(d);var p=A(i,2);{var _=x=>{yC(x,{})};Te(p,x=>{Sn().sightlines&&x(_)})}xe(()=>{f!==(f=Sn().quality)&&(d.value=(d.__value=f)??"",xi(d,f))}),Z("change",d,x=>{const v=x.currentTarget.value;Bu(v)&&R.setQuality(v)}),ne(n,t),Gt()}en(["click","change"]);var AC=ae('<div id="present-hint" role="note"> </div>'),CC=ae('<div id="present-stage" role="presentation"></div> <!>',1),rp=ae("<option> </option>"),RC=ae('<label id="mode-picker"><span class="word">Modus</span> <select id="mode" aria-label="Modus"><!><!></select></label>'),PC=ae('<button id="cue-table-menu" role="menuitem" title="Alle cues met de stand van elke lamp; bewerken in de tabel (F9)"> </button>'),DC=ae('<button id="paperwork" role="menuitem" title="Hookup, focuskaart en cuelijst downloaden of afdrukken">Papierwerk</button>'),LC=ae('<button id="plan-menu" role="menuitem" title="Het lichtplan van boven, met lampen, nummers en adressen; als PDF te downloaden (P)">Lichtplan</button>'),kC=ae('<div class="menu-list" role="menu" aria-label="Project"><button id="open" role="menuitem" title="Een Kloarte-projectmap openen (YAML-bestanden)">Map openen</button> <button id="browser" role="menuitem" title="Projecten in deze browser bewaren en openen, als zip downloaden of openen">Projecten (browser, zip)</button> <!> <!> <!> <button id="help" role="menuitem" title="De handleiding in een nieuw tabblad (F1)">Help</button></div>'),NC=ae('<div id="view-only" class="notice" role="status">Dit project is open in een ander tabblad: alleen bekijken. <button id="take-over" title="Dit project hier bewerken; het andere tabblad kan het dan alleen nog bekijken">Overnemen</button></div>'),UC=ae('<div id="new-version" class="notice" role="status">Er is een nieuwe versie van Kloarte. <button id="refresh-version" title="De pagina opnieuw laden met de nieuwe versie (je werk wordt eerst bewaard)">Vernieuwen</button> <button id="refresh-later" title="Later: de nieuwe versie komt bij het volgende bezoek">Later</button></div>'),IC=ae('<div id="stage-hint" role="note"> </div>'),OC=ae('<div id="empty-stage" role="note"><strong>Dit project heeft nog geen lampen.</strong> <span>Open een project met een rig (Project ▸ Map openen of Projecten), of maak de rig in Kloarte op de pc of met kloarte-import (MVR) en open die map hier.</span></div>'),FC=ae('<div id="context-lost" role="alert"><button class="link" title="De pagina opnieuw laden">Het 3D-beeld is weggevallen (te weinig geheugen?). Klik om opnieuw te laden of zet de kwaliteit op laag.</button> <button title="Kwaliteit laag kiezen en de pagina opnieuw laden">Kwaliteit laag</button></div>'),zC=ae('<span class="debug"> </span>'),BC=ae('<div id="app"><header><strong class="brand">Kloarte</strong> <!> <span id="project"> </span> <div class="menu"><button id="project-menu" aria-haspopup="menu" title="Project openen, bewaren, cuetabel, papierwerk, help">Project ▾</button> <!></div> <button id="note" title="Een notitie bij deze cue, dit standpunt en de gekozen lamp (N)">Notitie</button> <button id="notes" title="Alle notities: zoeken, filteren, ernaar teruggaan, afhandelen, als prompt voor Claude"> </button> <span class="edit"><button id="undo" title="Ongedaan maken (Ctrl+Z)">Ongedaan</button> <button id="redo" title="Opnieuw (Ctrl+Y)">Opnieuw</button> <button id="save"> </button></span> <button id="present"> </button> <button id="shortcuts" title="Sneltoetsen (?)" aria-label="Sneltoetsen">?</button> <button id="licence"> </button> <!> <!></header> <main><div><!> <div id="stage" role="presentation"></div> <!> <!> <!> <!> <!></div> <aside><div class="controls"><button id="go" title="Volgende cue (spatie)">GO</button> <button id="back" title="Vorige cue">Terug</button> <label>Haze <input id="haze" type="range" min="0" max="100"/></label></div> <!> <!> <!></aside></main> <!> <!> <!> <!> <!> <!> <!> <!> <footer id="status"> <!></footer></div>');function HC(n,e){Vt(e,!0);let t=st(void 0);const i=nt(()=>Cl(h.mode));let r=null;yl(()=>{UT(g(t))});let s=st(!1),a=st(an("getScreenDetails"in window?"Klik voor volledig scherm (of druk F11).":"Sleep dit venster naar het grote scherm en druk F11 (of klik hier)."));function o(b){Ye(s,!1),b()}function l(b){g(s)&&!(b.target instanceof Element&&b.target.closest(".menu"))&&Ye(s,!1)}function c(){Ye(a,""),document.fullscreenElement||document.documentElement.requestFullscreen?.().catch(()=>{})}const u=nt(()=>({valid:"Licentie",grace:"Licentie (respijt)",expired:"Licentie verlopen",invalid:"Licentie ongeldig",none:"Alleen bekijken",off:"Geen licentiecontrole"})[h.licenceState]??h.licence);let d=st(an(new URLSearchParams(location.search).has("debug")));const f=nt(()=>{if(!h.project)return"";const b=h.step<0?"voor de eerste cue":`cue ${h.cues[h.step]?.number??h.step+1}${h.cues[h.step]?.text?` (${h.cues[h.step].text})`:""}`,M=h.edit.unsaved.length,C=M===0?"alles bewaard":`${M} ${M===1?"bestand":"bestanden"} niet bewaard`;return`${h.mode?`Modus: ${wc[h.mode]} · `:""}${h.project.replace(/: \d+ lampen, \d+ cues$/,"")} · ${b} · ${C}`}),p=nt(()=>h.canEdit||h.canNote||h.canBlock||h.canScenery),_=nt(()=>h.edit.unsaved.length),x=nt(()=>h.autosave&&h.saveState!=="failed"?g(_)?"Bewaren…":"Bewaard":`Opslaan${g(_)?` (${g(_)})`:""}`),v=nt(()=>h.writable?(h.autosave?"Wordt na elke wijziging vanzelf in deze browser bewaard (Ctrl+S bewaart meteen)":`Gewijzigde bestanden bewaren in ${h.place} (Ctrl+S)`)+(g(_)?`. Niet bewaard: ${h.edit.unsaved.join(", ")}`:""):"Bewaar dit project in de browser of download het als zip (Ctrl+S)");function m(){window.open("./help.html","_blank","noopener")}function E(b){if(b.key==="Escape"&&(h.aiming||h.focusing)&&!h.dialog){h.aiming=!1,h.focusing=!1,h.message="";return}if(b.key==="Escape"&&(h.dialog||g(s))){h.dialog="",Ye(s,!1);return}if(b.key==="F9"&&!Kr){b.preventDefault(),h.cueTable=!h.cueTable&&g(i).cueTable;return}if(b.key==="Escape"&&h.plan){R.togglePlan(!1);return}if(b.key==="F1"){b.preventDefault(),m();return}if(b.key==="Escape"&&h.selected!==null&&!(b.target instanceof HTMLInputElement||b.target instanceof HTMLTextAreaElement)){R.select(null);return}const M=b.target instanceof HTMLInputElement||b.target instanceof HTMLTextAreaElement||b.target instanceof HTMLSelectElement,C=b.ctrlKey||b.metaKey;if(C&&b.key.toLowerCase()==="s")b.preventDefault(),R.save();else{if(M)return;GT(b)&&!h.dialog?(b.preventDefault(),Ye(s,!1),h.dialog="keys"):!C&&!b.altKey&&/^(Digit|Numpad)[1-4]$/.test(b.code)&&!h.dialog?(b.preventDefault(),document.activeElement instanceof HTMLElement&&document.activeElement.closest("#viewbar")&&document.activeElement.blur(),R.setView(kd[Number(b.code.slice(-1))-1].kind)):!C&&!b.altKey&&b.key.toLowerCase()==="p"&&!h.dialog?(b.preventDefault(),R.togglePlan()):!C&&!b.altKey&&b.key.toLowerCase()==="n"&&!h.dialog?(b.preventDefault(),R.newNote()):b.code==="Space"?(b.preventDefault(),R.go()):C&&(b.key.toLowerCase()==="y"||b.shiftKey&&b.key.toLowerCase()==="z")?(b.preventDefault(),R.redo()):C&&b.key.toLowerCase()==="z"&&(b.preventDefault(),R.undo())}}function w(b){r={x:b.clientX,y:b.clientY,picked:!h.aiming&&!h.focusing&&g(i).blocking&&hT(b)}}function S(b){if(!pT()&&r&&!r.picked&&Math.hypot(b.clientX-r.x,b.clientY-r.y)<4&&!H1(b.clientX,b.clientY)&&!X1(b.clientX,b.clientY)){const C=g(i).lamps?R.renderer?.pick(b.clientX,b.clientY)??null:null,H=b.ctrlKey||b.metaKey;if(H&&C===null){r=null;return}R.select(C,H),C===null&&na(null)}r=null}var U=lm();mr("keydown",Jo,function(...b){(Kr?void 0:E)?.apply(this,b)}),mr("pointerdown",Jo,l);var L=xt(U);{var D=b=>{var M=CC(),C=xt(M);Jr(C,k=>Ye(t,k),()=>g(t));var H=A(C,2);{var V=k=>{var O=AC(),G=me(O,!0);xe(()=>fe(G,h.message||g(a))),ne(k,O)};Te(H,k=>{g(a)&&k(V)})}Z("click",C,c),ne(b,M)},I=b=>{var M=BC(),C=J(M),H=A(J(C),2);{var V=y=>{var B=RC(),K=A(J(B),2),ie=J(K);{var j=je=>{var Ge=rp(),et=me(Ge,!0);Ge.value=Ge.__value="",xe(()=>{We(Ge,"title",Po[""]),fe(et,wc[""])}),ne(je,Ge)};Te(ie,je=>{h.modes.length>1&&je(j)})}var Pe=A(ie);ht(Pe,16,()=>h.modes,je=>je,(je,Ge)=>{var et=rp(),rt=me(et,!0),Fe={};xe(()=>{We(et,"title",Po[Ge]),fe(rt,wc[Ge]),Fe!==(Fe=Ge)&&(et.value=(et.__value=Fe)??"")}),ne(je,et)});var Ue;sn(K),xe(()=>{We(B,"title",h.modes.length>1?`Werkmodus: ${Po[h.mode]}`:`Werkmodus uit je licentie (de enige): ${Po[h.mode]}`),K.disabled=h.modes.length<2,Ue!==(Ue=h.mode)&&(K.value=(K.__value=Ue)??"",xi(K,Ue))}),Z("change",K,je=>R.setMode(je.currentTarget.value)),ne(y,B)};Te(H,y=>{h.modes.length>0&&y(V)})}var k=A(H,2),O=me(k,!0),G=A(k,2),Q=J(G),X=A(Q,2);{var de=y=>{var B=kC(),K=J(B),ie=A(K,2),j=A(ie,2);{var Pe=Fe=>{var lt=PC(),wt=me(lt);xe(()=>fe(wt,`${h.cueTable?"Cuetabel sluiten":"Cuetabel"} (F9)`)),Z("click",lt,()=>o(()=>h.cueTable=!h.cueTable)),ne(Fe,lt)};Te(j,Fe=>{g(i).cueTable&&Fe(Pe)})}var Ue=A(j,2);{var je=Fe=>{var lt=DC();Z("click",lt,()=>o(()=>h.dialog="paperwork")),ne(Fe,lt)};Te(Ue,Fe=>{g(i).paperwork&&Fe(je)})}var Ge=A(Ue,2);{var et=Fe=>{var lt=LC();Z("click",lt,()=>o(()=>R.togglePlan(!0))),ne(Fe,lt)};Te(Ge,Fe=>{g(i).plan&&Fe(et)})}var rt=A(Ge,2);Z("click",K,()=>o(()=>R.openFolder())),Z("click",ie,()=>o(()=>{R.refreshStored(),h.saveAsk=!1,h.dialog="projects"})),Z("click",rt,()=>o(m)),ne(y,B)};Te(X,y=>{g(s)&&y(de)})}var ue=A(G,2),W=A(ue,2),re=me(W),Ae=A(W,2),ee=J(Ae),oe=A(ee,2),Ce=A(oe,2);let ce;var we=me(Ce,!0),De=A(Ae,2);let He;var be=me(De,!0),ye=A(De,2),ze=A(ye,2),F=me(ze,!0),tt=A(ze,2);{var qe=y=>{var B=NC(),K=A(J(B));Z("click",K,()=>void R.takeOver()),ne(y,B)};Te(tt,y=>{h.viewOnly&&y(qe)})}var Ze=A(tt,2);{var Xe=y=>{var B=UC(),K=A(J(B)),ie=A(K,2);Z("click",K,()=>void R.refreshVersion()),Z("click",ie,()=>h.newVersion=!1),ne(y,B)};Te(Ze,y=>{h.newVersion&&y(Xe)})}var at=A(C,2),Ve=J(at);let P;var T=J(Ve);TC(T,{});var q=A(T,2);Jr(q,y=>Ye(t,y),()=>g(t));var pe=A(q,2);{var ve=y=>{var B=IC(),K=me(B,!0);xe(()=>fe(K,Ec[h.mode])),ne(y,B)};Te(pe,y=>{Ec[h.mode]&&h.mode!=="lighting-designer"&&y(ve)})}var le=A(pe,2);{var Be=y=>{var B=OC();ne(y,B)};Te(le,y=>{h.project&&h.lamps.length===0&&y(Be)})}var ke=A(le,2);{var he=y=>{f1(y,{})};Te(ke,y=>{h.cueTable&&y(he)})}var $=A(ke,2);{var te=y=>{iC(y,{})};Te($,y=>{h.plan&&y(te)})}var ge=A($,2);{var Ee=y=>{var B=FC(),K=J(B),ie=A(K,2);Z("click",K,()=>location.reload()),Z("click",ie,()=>(R.setQuality("low"),location.reload())),ne(y,B)};Te(ge,y=>{h.contextLost&&y(Ee)})}var Ne=A(Ve,2),Le=J(Ne),_e=J(Le),Ie=A(_e,2),Ke=A(Ie,2),N=A(J(Ke)),Se=A(Le,2);QT(Se,{});var Y=A(Se,2);{var se=y=>{NA(y,{})};Te(Y,y=>{g(i).lamps&&y(se)})}var Me=A(Y,2);{var Re=y=>{O1(y,{})};Te(Me,y=>{g(i).blocking&&y(Re)})}var Qe=A(at,2);{var ot=y=>{zA(y,{})};Te(Qe,y=>{h.dialog==="licence"&&y(ot)})}var ut=A(Qe,2);{var it=y=>{b1(y,{})};Te(ut,y=>{h.dialog==="projects"&&y(it)})}var Pt=A(ut,2);{var Nt=y=>{S1(y,{})};Te(Pt,y=>{h.dialog==="conflict"&&y(Nt)})}var fi=A(Pt,2);{var pi=y=>{eC(y,{})};Te(fi,y=>{h.dialog==="paperwork"&&y(pi)})}var Wt=A(fi,2);{var Ri=y=>{VA(y,{})};Te(Wt,y=>{h.dialog==="note"&&y(Ri)})}var Pi=A(Wt,2);{var zn=y=>{ZA(y,{})};Te(Pi,y=>{h.dialog==="notes"&&y(zn)})}var Di=A(Pi,2);{var ts=y=>{HT(y,{})};Te(Di,y=>{h.dialog==="screens"&&y(ts)})}var Li=A(Di,2);{var $a=y=>{$T(y,{})};Te(Li,y=>{h.dialog==="keys"&&y($a)})}var ns=A(Li,2),qa=J(ns),Rl=A(qa);{var Pl=y=>{var B=zC(),K=me(B);xe(()=>fe(K,`· ${h.stats??""}`)),ne(y,B)};Te(Rl,y=>{g(d)&&h.stats&&y(Pl)})}xe(y=>{We(k,"title",h.project),fe(O,h.project),We(Q,"aria-expanded",g(s)),ue.disabled=!h.canNote,fe(re,`Notities${y??""}`),ee.disabled=!h.edit.canUndo||!g(p),oe.disabled=!h.edit.canRedo||!g(p),We(Ce,"title",g(v)),Ce.disabled=!g(p)||h.writable&&g(_)===0,ce=$t(Ce,1,"",null,ce,{dirty:g(_)>0&&!(h.autosave&&h.saveState!=="failed")}),fe(we,g(x)),We(De,"aria-pressed",h.presenting),We(De,"title",h.presenting?"Het presentatievenster sluiten":"Alleen het podium in een tweede venster, voor een groot scherm of projector"),He=$t(De,1,"",null,He,{active:h.presenting}),fe(be,h.presenting?"Stop presentatie":"Presenteren"),$t(ze,1,d_(h.licenceState)),We(ze,"title",`${h.licence} (licentie bekijken of plakken)`),fe(F,g(u)),P=$t(Ve,1,"stagewrap",null,P,{"with-table":h.cueTable}),We(q,"title",Ec[h.mode]||void 0),pt(N,h.haze),We(ns,"title",`${h.stats} (dubbelklik: deze cijfers op de statusbalk aan / uit)`),fe(qa,h.message||g(f)||"Kloarte laden...")},[()=>h.notes.some(y=>!y.done)?` (${h.notes.filter(y=>!y.done).length})`:""]),Z("click",Q,()=>Ye(s,!g(s))),Z("click",ue,()=>R.newNote()),Z("click",W,()=>h.dialog="notes"),Z("click",ee,()=>R.undo()),Z("click",oe,()=>R.redo()),Z("click",Ce,()=>R.save()),Z("click",De,()=>void R.present()),Z("click",ye,()=>h.dialog="keys"),Z("click",ze,()=>h.dialog="licence"),mr("pointerdown",q,w,!0),Z("pointermove",q,function(...y){fT?.apply(this,y)}),Z("pointerup",q,S),Z("click",_e,()=>R.go()),Z("click",Ie,()=>R.back()),Z("input",N,y=>R.setHaze(Number(y.currentTarget.value))),Z("dblclick",ns,()=>Ye(d,!g(d))),ne(b,M)};Te(L,b=>{Kr?b(D):b(I,-1)})}ne(n,U),Gt()}en(["click","change","pointermove","pointerup","input","dblclick"]);const sp=new URLSearchParams(location.search);if("serviceWorker"in navigator&&!sp.has("nosw")){const n=wT(navigator.serviceWorker,()=>h.newVersion=!sp.has("present"));navigator.serviceWorker.register("./sw.js").then(e=>{setInterval(()=>n(e),ST),document.addEventListener("visibilitychange",()=>document.visibilityState==="visible"&&n(e))}).catch(e=>console.warn("No offline cache:",e))}s_(HC,{target:document.getElementById("root")});
