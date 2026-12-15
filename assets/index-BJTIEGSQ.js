(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const ep=!1;var dl=Array.isArray,hv=Array.prototype.indexOf,Qs=Array.prototype.includes,hl=Array.from,tp=Object.defineProperty,zr=Object.getOwnPropertyDescriptor,np=Object.getOwnPropertyDescriptors,fv=Object.prototype,pv=Array.prototype,Xu=Object.getPrototypeOf,Fd=Object.isExtensible;const Or=()=>{};function mv(n){return n()}function Dc(n){for(var e=0;e<n.length;e++)n[e]()}function vv(){var n,e,t=new Promise((i,r)=>{n=i,e=r});return{promise:t,resolve:n,reject:e}}function gv(n,e,t=!1){return n===void 0?t?e():e:n}function Vr(n,e){if(Array.isArray(n))return n;if(!(Symbol.iterator in Object(n))){const i=Math.min(e,n.length);return Array.from({length:i},(r,s)=>n[s])}const t=[];for(const i of n)if(t.push(i),t.length===e)break;return t}const vt=2,es=4,fl=8,_v=1<<24,mi=16,Rn=32,Zn=64,ip=128,ju=256,rn=512,Jn=1024,Qt=2048,qn=4096,ln=8192,en=16384,Mr=32768,Aa=1<<25,Bs=65536,Xo=1<<17,xv=1<<18,Ia=1<<19,xn=1<<25,Hs=1<<21,hr=1<<22,Bn=1<<23,bv=1<<27,ii=1<<26,mr=Symbol("$state"),rp=Symbol("component"),sp=Symbol("attributes"),Lc=Symbol("class"),Nc=Symbol("style"),kc=Symbol("text"),Lo=Symbol("form reset"),EC=Symbol("hmr anchor"),yv=1,Mv=2,ap=4,Sv=8,wv=16,Ev=1,op={},vn=Symbol("uninitialized"),lp="http://www.w3.org/1999/xhtml",Tv="http://www.w3.org/2000/svg",Av="http://www.w3.org/1998/Math/MathML";function Cv(){console.warn("https://svelte.dev/e/derived_inert")}function Rv(){console.warn("https://svelte.dev/e/select_multiple_invalid_value")}function Pv(){console.warn("https://svelte.dev/e/svelte_boundary_reset_noop")}function cp(n){return n===this.v}function up(n,e){return n!=n?e==e:n!==e||n!==null&&typeof n=="object"||typeof n=="function"}function dp(n){return!up(n,this.v)}function hp(n){throw new Error("https://svelte.dev/e/lifecycle_outside_component")}function Dv(n,e,t){throw new Error("https://svelte.dev/e/each_key_duplicate")}function Lv(n){throw new Error("https://svelte.dev/e/effect_in_teardown")}function Nv(){throw new Error("https://svelte.dev/e/effect_in_unowned_derived")}function kv(n){throw new Error("https://svelte.dev/e/effect_orphan")}function Uv(){throw new Error("https://svelte.dev/e/effect_update_depth_exceeded")}function fp(){throw new Error("https://svelte.dev/e/invalid_bundler_config")}function Iv(){throw new Error("https://svelte.dev/e/state_descriptors_fixed")}function Ov(){throw new Error("https://svelte.dev/e/state_prototype_fixed")}function Fv(){throw new Error("https://svelte.dev/e/state_unsafe_mutation")}function zv(){throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror")}let pp=!1,Oa=!1,Bv=!1,$u=!1;function Hv(){Oa=!0}let Gr=[];function mp(){var n=Gr;Gr=[],Dc(n)}function qu(n){if(Gr.length===0&&!xa){var e=Gr;queueMicrotask(()=>{e===Gr&&mp()})}Gr.push(n)}function Vv(){for(;Gr.length>0;)mp()}const Gv=-7169;function Tn(n,e){n.f=n.f&Gv|e}function Fa(n){n.f&rn||n.edges===null?Tn(n,Jn):Tn(n,qn)}let Ut=null;function jo(n){Ut=n}function Wt(n,e=!1,t){Ut={p:Ut,i:!1,c:null,e:null,s:n,x:null,r:wt,l:Oa&&!e?{s:null,u:null,$:[]}:null}}function Xt(n){var e=Ut,t=e.e;if(t!==null){e.e=null;for(var i of t)Lp(i)}return e.i=!0,Ut=e.p,Yu(n)}function Yu(n={}){return tp(n,rp,{value:!0}),n}function za(){return!Oa||Ut!==null&&Ut.l===null}let vp=null;function Wv(n,e,t,i){var r=e.map(za()?pl:Ku);{i(r);return}}function Xv(n){for(;n.merged!==null;)n=n.merged;return n}function pl(n){var e=vt|Qt;return wt!==null&&(wt.f|=Ia),{ctx:Ut,deps:null,dv:null,edges:null,effects:null,equals:cp,f:e,fn:n,reactions:null,rv:0,v:vn,wv:0,parent:wt,ac:null}}const zd=Symbol("obsolete");function it(n){const e=pl(n);return Hp(e),e}function Ku(n){const e=pl(n);return e.equals=dp,e}function jv(n){var e=n.effects;if(e!==null){n.effects=null;for(var t=0;t<e.length;t+=1)vi(e[t])}}function ml(n){var e=wt,t=n.parent;if(!Ji&&t!==null&&n.v!==vn&&t.f&(en|ln))return Cv(),Fa(n),n.v;wr(t);try{return jv(n),Xp(n)}finally{wr(e)}}function Ca(n){var e=n;if(rd(e)){var t=cn?.records,i=t?.get(e);i!==void 0&&tl(i.deps,i.dv)?(t.delete(e),qp(e,i)):ml(e)}}function $o(n){var e=Wr,t=e.get(n);if(t!==void 0||ni!==null&&!(n.f&rn)&&(t=Lg(n),t!==void 0))return t;var i=Da,r=cn,s=At.get(n),a=s??n,o=s===void 0?(n.f&ii)!==0:s.assigned,l=r.get_record(n);return o&&!id((l??n).deps,a.wv)?t=a:l!==void 0&&tl(l.deps,l.dv)?t=l:s===void 0&&!o&&n.dv!==null&&tl(n.deps,n.dv)?t=n:(ml(n),t=r.records?.get(n)??n),n.f&rn?e.set(n,t):ni!==null&&Ng(n,t,i),t}function $v(n){if(n.effects!==null)for(const e of n.effects)(e.teardown||e.f&bv)&&(e.teardown?.(),e.fn!==null&&(e.teardown=Or),sd(e),Ju(e))}function gp(n){if(n.effects!==null)for(const e of n.effects)e.teardown&&e.fn!==null&&La(e)}let vr=null,ss=null,Rt=null,Ya=null,Ft=null;function Uc(n){Ft=n}function qo(n){var e=Ft={reverted_values:new Map(Ft?.reverted_values),derived_cache:new Map,parent:Ft};for(const[t,i]of n??[])e.reverted_values.set(t,i);return e}function _p(n){for(var e=Ft;e!==null;e=e.parent)e.reverted_values.delete(n),e.derived_cache.clear()}let At=null,Wr=null,cn=null,Ic=null;var Rl=new Set;let xa=!1,ba=null,ya=null;var Bd=0,Pr=null,Pl=0;let qv=1,Dl=null,Hd=0;const Oc=[],Yo=[];function Yv(n){for(let e=Yo.length-1;e>=0;e--)n.wv>=Yo[e]&&Oc[e].push(n)}class Ai{id=qv++;started=!1;linked=!0;prev=null;next=null;async_deriveds=new Map;current=new Map;previous=new Map;records=null;folded=[];#t=null;#r=null;#e=new Map;#n=[];#s=null;#a=new Map;#i=[];#o=new Set;#c=new Set;is_fork=!1;merged=null;merge_requests=new Set;#E=!1;#u=!1;constructor(){ss===null?vr=ss=this:(ss.next=this,this.prev=ss),ss=this}#p(){return!1}#h(e){return this.#o.has(e)||(e.f&xn)!==0&&!this.#c.has(e)}is_skipped(e){for(var t=e;t!==null;t=t.parent)if(this.#h(t))return!0;return!1}is_blocked_by(e,t=null){return!1}is_boundary_ready(e){return!0}skip_effect(e){this.#o.add(e),this.#c.delete(e)}unskip_effect(e){(this.#o.delete(e)||!this.#c.has(e)&&(e.f&xn||this.folded.some(t=>t.#o.has(e))))&&this.revalidate_branch(e),this.#c.add(e)}get has_skipped_branches(){return this.#o.size>0}unskip_new_effect(e){this.#c.add(e)}revalidate_branch(e){for(var t=e.first;t!==null;t=t.next){var i=t.f;!(i&(en|ln))&&!this.#h(t)&&(!(i&(Rn|Zn|Xo))&&t.fn!==null&&this.schedule(t,qn),this.revalidate_branch(t))}}#m(e){var t=[];for(const a of this.#i)if(!(a.f&(en|ln)||!(a.f&(Qt|qn)))){for(var i=a,r=!1;i.parent!==null;){i=i.parent;var s=i.f;if(s&(Zn|Rn)){if(i.wv===e){r=!0;break}i.wv=e}}r||t.push(i)}return this.#i=[],t}#d(){for(var e=this;e!==null;)e=e.#b()}#b(){if(Rt=Ya=this,this.#n.length>0){for(const w of this.#n){var e=this.#e.get(w)??0;e<=1?this.#e.delete(w):this.#e.set(w,e-1)}this.#n.length=0}if(Ft?.derived_cache.clear(),this.started=!0,Dl=this.id,this.#a.size>0){for(const[w,M]of this.#a)this.#x(w,M);this.#a.clear()}this.activate();for(var t=ba=[],i=[],r=ya=[],s=Hd+1;this.#i.length>0;){Bd++>1e3&&(this.#f(),Qv());var a=++Hd,o=this.#m(a);Oc.push(o),Yo.push(a);try{for(let w=0;w<o.length;w++){var l=o[w];l.f&en||this.#g(l,t,i,a)}}catch(w){const M=this.#p();if(M)this.#l(i),this.#l(t),this.#l(this.#i),this.#l(r);else{for(const y of this.#i)Tn(y,Jn);for(const y of r)Tn(y,Jn)}this.#i=[];for(const y of o)Fc(y,0);throw M||this.discard(),w}finally{Oc.pop(),Yo.pop()}if(this.#i.length>0){for(const w of i)this.#i.push(w);for(const w of t)this.#i.push(w);i.length=0,t.length=0}}if(Rt=null,r.length>0){var c=Ai.ensure();for(const w of r)w.f&Jn||c.schedule(w,qn)}if(ba=null,ya=null,this.merge_requests.size>0){const w=Array.from(this.merge_requests,Xv).filter(M=>M!==this&&M.linked&&!M.is_fork).sort((M,y)=>M.id-y.id);if(this.merge_requests.clear(),w.length>0){this.#l(i),this.#l(t);for(var u=this,d=w.length;d--;){var f=w[d];f!==u&&(f.#M(u),u=f)}return u}}if(this.#p()){this.#l(i),this.#l(t);for(const w of this.#o)Fc(w,s);return r.length>0?Rt:null}const p=this.#y();if(p)return this.#l(i),this.#l(t),p.#M(this),p;this.#w(!0),this.#S(this.#t);var _=Ka,x=Ds;try{Ka=!0;var v=Vd(i);Vd(t,v)}finally{Ka=_,Ds=x}this.#s?.resolve();var m=Rt;if(this.#e.size===0&&(this.#i.length===0||m!==null)&&this.#f(),m!==null&&Ft!==null)for(const[w,M]of Ft.reverted_values)m.previous.get(w)?.wv!==M.wv&&Ft.reverted_values.delete(w);return m}#v(e){}#g(e,t,i,r){e.wv=r-1;for(var s=e.first;s!==null;){var a=s.f,o=(a&(Rn|Zn))!==0,l=o&&s.wv<r,c=l||(a&(ln|Xo))!==0||this.#h(s);if(!c&&s.fn!==null){o?a&Zn&&(s.wv=r-1):a&es?t.push(s):rd(s)&&La(s);var u=s.first;if(u!==null){s=u;continue}}for(;s!==null;){var d=s.next;if(d!==null){s=d;break}s=s.parent}}}#y(){for(var e=this.prev;e!==null;e=e.prev)if(!e.is_fork&&this.#T(e))return e;return null}#T(e){for(const t of this.current.keys())if(e.current.has(t))return!0;return!1}#M(e){for(const i of e.merge_requests)this.merge_requests.add(i);e.merge_requests.clear();for(const[i,r]of e.current){if(!this.previous.has(i)){const s=e.previous.get(i);s&&this.previous.set(i,s)}this.current.set(i,r)}for(const[i,r]of e.async_deriveds){const s=this.async_deriveds.get(i);s&&s!==r&&r.promise.then(s.resolve,s.reject),this.async_deriveds.set(i,r)}for(const[i,r]of e.records??[])i.f&mi||(this.records?.get(i),(this.records??=new Map).set(i,r),e.records?.delete(i));if(e.async_deriveds.clear(),e.#e.size>0){for(const[i,r]of e.#e)this.#e.set(i,(this.#e.get(i)??0)+r);e.#e.clear()}if(e.#n.length>0){for(const i of e.#n)this.#n.push(i);e.#n.length=0}if(e.#a.size>0){for(const[i,r]of e.#a)this.#_(i,r);e.#a.clear()}const t=()=>e.discard();this.oncommit(t),this.ondiscard(t),e.merged=this,e.#f()}#_(e,t){(t===Qt||this.#a.get(e)!==Qt)&&this.#a.set(e,t)}#l(e){for(var t=0;t<e.length;t+=1){var i=e[t],r=i.f&(Qt|qn);r!==0&&(this.#_(i,i.dv===null?qn:r),Tn(i,Jn))}}capture(e,t,i,r=!1,s=null){var a=this.previous.get(e),o=tg(this,e);a===void 0&&(a=o?.previous.get(e),a===void 0&&(e.v!==vn||!(e.f&(vt|hr)))&&(a={v:e.v,wv:e.wv,e:(e.f&Bn)!==0,assigned:(e.f&ii)!==0}),a!==void 0&&this.previous.set(e,a)),Ji?_p(e):a!==void 0&&(Ft?.reverted_values.set(e,a),Ft?.derived_cache.clear());var l={v:t,wv:i?e.wv:nd(),e:r,assigned:(e.f&vt)!==0,async:(e.f&hr)!==0};this.current.set(e,l),Ka&&(Ds??=new Set).add(e),At?.set(e,l),i&&td(),Wr?.delete(e),!this.is_fork&&o!==null&&o.previous.set(e,l),!this.is_fork&&!i&&o===null&&ng(e,l),i||(Pr=null,Pl=0,this.mark(e,Qt,s),Pr=null)}deactivate(){Rt=Ya=At=Wr=cn=null}flush(){var e=qo(this.previous);try{if(this.#d(),Rl.size>0)for(const t of Rl)Rl.delete(t),t.linked&&!t.#u&&t.#d()}finally{Bd=0,Ic=null,ba=null,ya=null,Ft=e.parent,this.deactivate()}}discard(){this.#S(this.#r);for(const e of this.async_deriveds.values())e.reject(zd);this.#f(),this.#s?.resolve()}#A(){}commit_writes(){}increment(e){}decrement(e){}oncommit(e){(this.#t??=new Map).set(e,fr?.size?fr:null)}ondiscard(e){(this.#r??=new Map).set(e,fr?.size?fr:null)}#S(e){e===null||e.size===0||(Qi(()=>{for(const[i,r]of e){if(r===null){i(this);continue}var t=qo();for(const[s,a]of r)t.reverted_values.has(s)&&t.reverted_values.set(s,a);try{i(this)}finally{Ft=t.parent}}}),e.clear())}settled(){return(this.#s??=vv()).promise}static ensure(){if(Rt===null){const e=Rt=new Ai;Ya===null&&!xa&&qu(()=>{e.started||e.flush()})}return Rt}activate(){Rt=this,cn=this,Dl!==this.id&&(Dl=null);{At=Wr=null;return}}get_record(e){for(var t=this.records?.get(e),i=this.folded.length;t===void 0&&i--;)t=this.folded[i].records?.get(e);return t}mark(e,t,i=null){var r=e.reactions;if(r!==null){var s=za(),a=r.length;if(Pl+=a,Pl>1e5&&Pr===null&&(Pr=new Set),Pr!==null){if(Pr.has(e))return;Pr.add(e)}for(var o=0;o<a;o++){var l=r[o],c=l.f;if(!(!s&&l===wt)){var u=(c&Qt)===0;if(c&vt){u&&Tn(l,t);var d=l;Wr?.delete(d),this.mark(d,qn,i)}else if(u){var f=l;c&mi&&Vi!==null&&(Tn(f,t),Vi.add(f)),i!==null?(Tn(f,t),i.push(f)):this.schedule(f,t)}}}}}schedule(e,t){if(Ic=e,Ya===this||!this.started&&!this.is_fork&&e===_t){this.#x(e,t);return}if(!this.started&&!this.is_fork&&this.prev===null&&this.next===null&&cn===null){this.#x(e,t);return}e.f&Hs||(t=qn),this.#_(e,t)}#x(e,t){e.f&Qt||Tn(e,t),this.#i.push(e)}#w(e=!1){var t=this.records;if(t!==null){this.records=null;for(const[r,s]of t)if(!(r.f&(vt|en))){var i=(r.f&hr)!==0&&Yd(s)&&!Yd(r);if(e&&!i&&(qp(r,s),r.f&hr))for(let a=vr;a!==null;a=a.next)a!==this&&!a.records?.has(r)&&a.async_deriveds.get(r)?.reject(zd);Fg(r)}}}#C(){}#f(){if(this.linked){var e=this.prev,t=this.next;e===null?vr=t:e.next=t,t===null?ss=e:t.prev=e,this.linked=!1,this.#w()}}}let Kv=null;function Zv(n){return Jv(n)}function Jv(n){var e=xa,t=cn!==Rt?cn:null;xa=!0;try{for(var i;;){if(Vv(),Rt===null)return i;Rt.flush()}}finally{xa=e,cn=t}}function Qv(){try{Uv()}catch(n){gl(n,Ic)}}var Ka=!1,Ds=null;let Vi=null,fr=null;function eg(n){if((n.f&(es|Mr))!==es)return!1;for(var e=n.b;e!==null;e=e.parent)if(e.is_pending)return e.defer_effect(n),!0;return!1}function Vd(n,e=null){var t=n.length;if(t===0)return e;for(var i=0;i<t;){var r=n[i++];if(!(r.f&(en|ln))&&!Rt?.is_skipped(r)&&!eg(r)&&rd(r)){Vi=new Set;var s=Pa;if(La(r),r.edges===null&&r.first===null&&r.nodes===null&&r.teardown===null&&r.ac===null&&Qu(r),Vi?.size>0){var a=Ft;e!==null&&qo(e);var o=fr;fr=new Map(e);try{for(const c of Vi){if(c.f&(en|ln)||Rt?.is_skipped(c))continue;const u=[c];let d=c.parent;for(;d!==null;)Vi.has(d)&&(Vi.delete(d),u.push(d)),d=d.parent;for(let f=u.length-1;f>=0;f--){const p=u[f];p.f&(en|ln)||Rt?.is_skipped(p)||La(p)}}}finally{fr=o,Vi?.clear(),Ft=a}}if(Pa!==s&&Rt!==null&&Ds!==null)for(const c of Ds){var l=Rt.current.get(c);l!==void 0&&l.wv>s&&(e??=new Map).set(c,l)}}Ds?.clear()}return Vi=null,e}function tg(n,e){for(var t=n.next;t!==null&&(t.is_fork||!t.current.has(e));)t=t.next;return t}function ng(n,e){td(),n.v=e.v,n.wv=e.wv,n.f=e.e?n.f|Bn:n.f&~Bn,n.f&vt&&(n.f|=ii,Fa(n))}function Fc(n,e){if(!(e!==0&&n.f&Rn&&n.wv<e)){Tn(n,Jn);for(var t=n.first;t!==null;)Fc(t,e),t=t.next}}function Ra(n,e){var t={f:0,v:n,reactions:null,equals:cp,rv:0,wv:0};return t}function st(n,e){const t=Ra(n);return Hp(t),t}function ig(n,e=!1,t=!0){const i=Ra(n);return e||(i.equals=dp),Oa&&t&&Ut!==null&&Ut.l!==null&&(Ut.l.s??=[]).push(i),i}function Ma(n){_t!==null&&(!hi||_t.f&Xo)&&za()&&_t.f&(vt|mi|hr|Xo)&&(wi===null||!wi.has(n))&&Fv()}function $e(n,e,t=!1){return Ma(n),ur(n,e,t)}function ur(n,e,t=!1){let i=t?on(e):e;return Ko(n,i,ya)}function rg(n,e){return Ma(n),Ko(n,e,ya)}function Ko(n,e,t=null){var i=n.equals(e)&&(n.f&Bn)===0,r=At?.get(n);if(!i||r!==void 0&&(r.e||!n.equals.call(r,e))){var s=Ai.ensure();(n.f&(vt|Qt|ii))===(vt|Qt)&&ml(n),s.capture(n,e,i,!1,t),za()&&wt!==null&&wt.f&Jn&&!(wt.f&(Rn|Zn))&&($n===null?Pg([n]):$n.push(n))}else Ji&&_p(n);return e}function sg(n,e=1){var t=g(n),i=e===1?t++:t--;return rg(n,t),i}function Gd(n){ur(n,n.v+1)}function Ll(n){return(At?.get(n)??n).v}function Wd(n){var e=Ji&&n.wv<=bl?Ft?.reverted_values.get(n):void 0;return(e??At?.get(n)??n).v}function on(n){if(typeof n!="object"||n===null||mr in n||rp in n)return n;const e=Xu(n);if(e!==fv&&e!==pv)return n;var t=new Map,i=dl(n),r=st(0),s=Zr,a=l=>{if(Zr===s)return l();var c=_t,u=Zr;Ci(null),qd(s);var d=l();return Ci(c),qd(u),d};i&&t.set("length",st(n.length));var o=(l,c)=>a(()=>{var u=c?.writable?c.value:vn,d=st(u);try{d.v=on(u)}catch{}return d});return new Proxy(n,{defineProperty(l,c,u){(!("value"in u)||u.configurable===!1||u.enumerable===!1||u.writable===!1)&&Iv(),Ma(r);var d=t.get(c);return d===void 0?a(()=>{var f=st(u.value);return t.set(c,f),f}):ur(d,u.value,!0),!0},deleteProperty(l,c){Ma(r);var u=t.get(c);return u===void 0&&c in l&&(u=o(c,zr(l,c)),t.set(c,u)),u!==void 0&&(ur(u,vn),Gd(r)),!0},get(l,c,u){if(c===mr)return n;var d=t.get(c),f=c in l;if(d===void 0&&(!f||zr(l,c)?.writable)&&(d=a(()=>{var _=on(f?l[c]:vn),x=st(_);return x}),t.set(c,d)),d!==void 0){var p=g(d);return p===vn?void 0:p}return Reflect.get(l,c,u)},getOwnPropertyDescriptor(l,c){this.has?.(l,c);var u=Reflect.getOwnPropertyDescriptor(l,c),d=t.get(c);if(d!==void 0){var f=g(d);if(f===vn)return;if(u&&"value"in u)u.value=f;else return{enumerable:!0,configurable:!0,value:f,writable:!0}}return u},has(l,c){if(c===mr)return!0;var u=t.get(c),d=u===void 0&&Reflect.has(l,c);if(u!==void 0||(wt!==null||_t!==null)&&(!d||zr(l,c)?.writable)){u===void 0&&(u=a(()=>{var p=d?on(l[c]):vn,_=st(p);return _}),t.set(c,u));var f=g(u);return f!==vn}return d},set(l,c,u,d){Ma(r);var f=t.get(c),p=c in l;if(i&&c==="length")for(var _=u;_<Ll(f);_+=1){var x=t.get(_+"");x===void 0&&_ in l&&(x=o(_+"",zr(l,_)),t.set(_+"",x)),x!==void 0&&ur(x,vn)}var v=zr(l,c);if(f===void 0)(!p||v?.writable)&&(f=o(c,v),ur(f,on(u)),t.set(c,f));else{p=Ll(f)!==vn;var m=a(()=>on(u));ur(f,m)}if(v?.set&&v.set.call(d,u),!p){if(i&&typeof c=="string"){var w=t.get("length"),M=Number(c);Number.isInteger(M)&&M>=Ll(w)&&ur(w,M+1)}Gd(r)}return!0},ownKeys(l){g(r);var c=Reflect.ownKeys(l).filter(f=>{var p=t.get(f);return p===void 0||Wd(p)!==vn});for(var[u,d]of t)Wd(d)!==vn&&!(u in l)&&c.push(u);return c},setPrototypeOf(){Ov()}})}function Xd(n){try{if(n!==null&&typeof n=="object"&&mr in n)return n[mr]}catch{}return n}function xp(n,e){return Object.is(Xd(n),Xd(e))}var Zo,bp=fp,yp=fp;function ag(){if(Zo===void 0){Zo=window;var n=Element.prototype,e=Node.prototype,t=Text.prototype;bp=zr(e,"firstChild").get,yp=zr(e,"nextSibling").get,Fd(n)&&(n[Lc]=void 0,n[sp]=null,n[Nc]=void 0,n.__e=void 0),Fd(t)&&(t[kc]=void 0)}}function og(n){return document.createTextNode(n)}function Vs(){return document.createTextNode("")}function Wi(n){return bp.call(n)}function Ba(n){return yp.call(n)}function J(n,e){return Wi(n)}function bt(n,e=!1){{var t=Wi(n);return ug(t)&&Cp(t)===""?Ba(t):t}}function ge(n,e=!1){return Wi(n)}function T(n,e=1,t=!1){let i=n;for(;e--;)i=Ba(i);return i}function lg(n){n.textContent=""}function Mp(){if(fr===null)return!1;var n=wt.f;return(n&Mr)!==0}function Sp(n,e,t){return e==null||e===lp?t?document.createElement(n,{is:t}):document.createElement(n):t?document.createElementNS(e,n,{is:t}):document.createElementNS(e,n)}function Jo(){return document.createDocumentFragment()}function cg(n=""){return document.createComment(n)}function wp(n,e,t=""){if(e.startsWith("xlink:")){n.setAttributeNS("http://www.w3.org/1999/xlink",e,t);return}return n.setAttribute(e,t)}function ug(n){return n instanceof Comment}function Ep(n){return n.nodeName}function Qo(n){return n.lastChild}function Tp(n){return n.parentNode}function Sr(n,e){return n.appendChild(e)}function Gs(n,e){n.before(e)}function Ap(n){n.remove()}function dg(n,e){return n.removeChild(e)}function hg(n,e){n.nodeValue=e}function Cp(n){return n.nodeValue}function fg(n,e){n.value=e??""}function pg(n,e){n.checked=e}function mg(n,e){return n.getAttribute(e)}function vl(n,e){n.removeAttribute(e)}function vg(n,e){return n.hasAttribute(e)}function zc(n,e){n.innerHTML=e}function gg(n,e){return document.importNode(n,e)}function Rp(n,e,t,i){n.addEventListener(e,t,i)}function _g(n,e,t,i){n.removeEventListener(e,t,i)}function xg(n,e,t,i){n.style.setProperty(e,t,i)}function bg(n,e){n.style.removeProperty(e)}function yg(n,e){n.style.cssText=e}function Mg(n,e,t){n.classList.toggle(e,t)}function Sg(n){var e=wt;if(e===null)return n;if(!(e.f&Mr)&&!(e.f&es))throw n;gl(n,e)}function gl(n,e){if(n===op)throw n;if(!(e!==null&&e.f&en)){for(;e!==null;){if(e.f&ip&&!(e.f&(en|Aa))){if(!(e.f&Mr))throw n;try{e.b.error(n);return}catch(t){n=t}}e=e.parent}throw n}}function Pp(n){wt===null&&(_t===null&&kv(),Nv()),Ji&&Lv()}function wg(n,e){var t=e.last;t===null?e.last=e.first=n:(t.next=n,n.prev=t,e.last=n)}function Zi(n,e){var t=wt;t!==null&&t.f&ln&&(n|=ln);var i={ctx:Ut,deps:null,dv:null,edges:null,nodes:null,f:n|Qt|rn,first:null,fn:e,last:null,next:null,parent:t,b:t&&t.b,prev:null,teardown:null,wv:0,ac:null,r:vp},r=i;if(n&es)ba!==null?ba.push(i):Ai.ensure().schedule(i,Qt);else if(e!==null){try{La(i)}catch(a){throw vi(i),a}r.edges===null&&r.teardown===null&&r.nodes===null&&r.first===r.last&&!(r.f&Ia)&&(r=r.first,n&mi&&n&Bs&&r!==null&&(r.f|=Bs))}if(r!==null&&(r.parent=t,t!==null&&wg(r,t),_t!==null&&_t.f&vt&&!(n&Zn))){var s=_t;(s.effects??=[]).push(r)}return i}function Eg(){return _t!==null&&!hi}function Dp(n){const e=Zi(fl,null);return Tn(e,Jn),e.teardown=n,e}function Hn(n){Pp();var e=wt.f,t=!_t&&(e&Rn)!==0&&Ut!==null&&!Ut.i;if(t){var i=Ut;(i.e??=[]).push(n)}else return Lp(n)}function Lp(n){return Zi(es,n)}function Tg(n){return Pp(),Zi(fl,n)}function Ag(n){Ai.ensure();const e=Zi(Zn|Ia,n);return(t={})=>new Promise(i=>{t.outro?Ws(e,()=>{vi(e),i(void 0)}):(vi(e),i(void 0))})}function _l(n){return Zi(es,n)}function xl(n,e=0){return Zi(fl|e,n)}function be(n,e=[],t=[],i=[]){Wv(i,e,t,r=>{Zi(fl,()=>{n(...r.map(g))})})}function Zu(n,e=0){var t=Zi(mi|e,n);return t}function gr(n){return Zi(Rn|Ia,n)}function Np(n){var e=n.teardown;if(e!==null){n.teardown=null;const t=Ji,i=bl,r=Ft,s=_t;$d(!0),Ci(null);try{e.call(null)}catch(a){gl(a,n.parent)}finally{$d(t,i),Uc(r),Ci(s)}}}function Ju(n,e=!1){var t=n.first;for(n.first=n.last=null;t!==null;){var i=t.next;t.f&Zn?kp(t):vi(t,e),t=i}}function Cg(n){for(var e=n.first;e!==null;){var t=e.next;e.f&Zn?(Qu(e),kp(e)):e.f&Rn||vi(e),e=t}}function kp(n){n.parent=n.prev=n.next=null,Yv(n)}function vi(n,e=!0){var t=!1;try{(e||n.f&xv)&&n.nodes!==null&&n.nodes.end!==null&&(Up(n.nodes.start,n.nodes.end),t=!0),n.f|=Aa,Ju(n,e&&!t),sd(n);var i=n.nodes&&n.nodes.t;if(i!==null)for(const s of i)s.stop();Np(n)}finally{}n.f^=Aa,n.f|=en;var r=n.parent;r!==null&&r.first!==null&&Qu(n),n.next=n.prev=n.teardown=n.ctx=n.deps=n.dv=n.edges=n.fn=n.nodes=n.ac=n.b=n.r=null}function Up(n,e){for(;n!==null;){var t=n===e?null:Ba(n);Ap(n),n=t}}function Qu(n){var e=n.parent,t=n.prev,i=n.next;t!==null&&(t.next=i),i!==null&&(i.prev=t),e!==null&&(e.first===n&&(e.first=i),e.last===n&&(e.last=t))}function Ws(n,e,t=!0){var i=[];n.f|=ju,Ip(n,i,!0);var r=()=>{t&&vi(n),e&&e()},s=i.length;if(s>0){var a=Ft,o=()=>{if(!--s){var c=Ft;try{a&&(a.derived_cache.clear(),Uc(a)),r()}finally{a&&Uc(c)}}};for(var l of i)l.out(o)}else r()}function Ip(n,e,t){if(!(n.f&ln)){n.f^=ln;var i=n.nodes&&n.nodes.t;if(i!==null)for(const o of i)(o.is_global||t)&&e.push(o);for(var r=n.first;r!==null;){var s=r.next;if(!(r.f&Zn)){var a=(r.f&Bs)!==0||(r.f&Rn)!==0&&(n.f&mi)!==0;Ip(r,e,a?t:!1)}r=s}}}function el(n){n.f&=~ju,Op(n,!0)}function Op(n,e){if(!(n.f&ju)&&n.f&ln){n.f^=ln;var t=pp;(!(n.f&Jn)||t)&&Ai.ensure().schedule(n,qn);for(var i=n.first;i!==null;){var r=i.next,s=(i.f&Bs)!==0||(i.f&Rn)!==0;Op(i,s?e:!1),i=r}var a=n.nodes&&n.nodes.t;if(a!==null)for(const o of a)(o.is_global||e)&&o.in()}}function Fp(n,e){if(n.nodes)try{for(var t=n.nodes.start,i=n.nodes.end;t!==null;){var r=t===i?null:Ba(t);Sr(e,t),t=r}}finally{}}let jd=!1;function Rg(){jd||(jd=!0,Rp(document,"reset",n=>{Promise.resolve().then(()=>{if(!n.defaultPrevented)for(const e of n.target.elements)e[Lo]?.()})},{capture:!0}))}function zp(n){var e=_t,t=wt;Ci(null),wr(null);try{return n()}finally{Ci(e),wr(t)}}function ed(n,e,t,i=t){n.addEventListener(e,()=>zp(t));const r=n[Lo];r?n[Lo]=()=>{r(),i(!0)}:n[Lo]=()=>i(!0),Rg()}let Ji=!1,bl=0;function $d(n,e=Pa){Ji=n,bl=e}let Bp={v:void 0,wv:0,e:!1,assigned:!1},_t=null,hi=!1;function Ci(n){_t=n}let wt=null;function wr(n){wt=n}let wi=null;function Hp(n){_t!==null&&(_t.f&Hs||_t.f&vt)&&(wi??=new Set).add(n)}let zt=null,zn=0,Ls=null,$n=null;function Pg(n){$n=n}let Pa=1,Xr=0,Zr=Xr;function qd(n){Zr=n}let Ei=0,ni=null,Da=0;function td(){Ei!==0&&(ni?.clear(),Da++)}function Dg(){Ei=0,ni=null}function Lg(n){if(ni!==null){var e=ni.get(n);if(e&&e.entry.wv===e.wv)return e.entry}}function Ng(n,e,t){ni!==null&&t===Da&&ni.set(n,{entry:e,wv:e.wv})}function nd(n=!1){return n||td(),++Pa}function Vp(n){return At===null?(Ca(n),n.wv):n.f&vt?$o(n).wv:(At.get(n)??n).wv}function tl(n,e){if(n!==null){Ei!==0&&At!==null&&(Ei+=e.length,Ei>1e5&&(ni??=new Map));for(var t=0;t<e.length;t++)if(Vp(n[t])!==e[t])return!1}return!0}function id(n,e,t=null){if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];if(!(r.f&vt)){if(Vp(r)>e)return!0;continue}var s=r;if(At===null?Ca(r):s=$o(r),s.wv>e){var a=s===r?(r.f&ii)!==0:!("dv"in s);if(a)return!0;if(t===null)t=new Set;else if(t.has(s))continue;if(id(s.deps,e,t))return!0;t.add(s)}}return!1}function Gp(n){return(n.f&(mi|hr))!==0&&cn?.get_record(n)||n}function rd(n){var e=n.f;if(!(e&(Qt|qn)))return!1;if(e&ii){if(id(n.deps,n.wv))return!0}else{if(e&Qt)return!0;var t=Gp(n),i=t.deps,r=t.dv;if(r===null)return!0;if(At===null){var s=Ei!==0,a=Da;if(s&&(Ei+=r.length,Ei>1e5&&(ni??=new Map,!(e&rn)&&ni.get(n)===null)))return!1;for(var o=0,l=r.length;o<l;o++){var c=i[o];if(Ca(c),c.wv!==r[o])return!0}s&&(e&(rn|vt))===vt&&a===Da&&ni?.set(n,null)}else if(!tl(i,r))return!0}return e&rn&&Tn(n,Jn),!1}function Wp(n,e,t){var i=n.reactions;if(i!==null&&!(wi!==null&&wi.has(n)))for(var r=t===void 0?Qt:qn,s=0;s<i.length;s++){var a=i[s];if(a.f&vt){var o=a;if(t??=new Set,t.has(o))continue;t.add(o),Wp(o,e,t)}else e===a&&Ai.ensure().schedule(e,r)}}let ws=null;function Yd({deps:n,dv:e}){return e===null||e.some((t,i)=>n[i].wv!==t)}function kg(n){return!(n&hr)&&(n&(mi|Mr))!==(mi|Mr)?!1:cn!==null&&cn===Rt}function Xp(n){var e=zt,t=zn,i=Ls,r=$n,s=_t,a=wi,o=Ut,l=hi,c=Zr,u=n.f;zt=null,zn=0,Ls=null,$n=null,_t=u&(Rn|Zn)?null:n,wi=null,jo(n.ctx),hi=!1,Zr=++Xr;var d=ws;ws=null;try{n.f|=Hs;var f=n.fn,p=f();if(n.f|=Mr,Kd(n,u,p,!1),za()&&$n!==null&&!hi&&(zt!==null||zn>0)&&!(n.f&(vt|qn|Qt)))for(var _=0;_<$n.length;_++)Wp($n[_],n);if(s!==null&&s!==n){if(Xr++,s.deps!==null)for(let v=0;v<t;v+=1)s.deps[v].rv=Xr;if(e!==null)for(const v of e)v.rv=Xr;$n!==null&&(r===null?r=$n:r.push(...$n))}return p}catch(v){var x=v;try{x=Sg(v)}finally{Kd(n,u,x,x===v)}return x}finally{ws?.signal,n.f^=Hs,zt=e,zn=t,Ls=i,$n=r,_t=s,wi=a,jo(o),hi=l,Zr=c,ws=d}}function Kd(n,e,t,i){var r=n.deps,s=zn+(zt===null?0:zt.length),a=n.dv;if(!(n.f&en)){if(e&vt&&Ji){for(var o=0,l=0;l<s;l++){var c=l<zn?r[l]:zt[l-zn];o=Math.max(o,Qp(c))}Bp={v:t,wv:o,e:i,assigned:(e&ii)!==0};return}if(e&vt&&At===null&&vr!==null&&vr.next!==null&&$p(n,e),zt===null&&At===null&&a!==null&&s===r?.length&&n.edges===r&&!(e&(mi|hr))){for(var u=0;u<s;u++)a[u]=r[u].wv;a.length!==s&&(a.length=s),e&vt&&jp(n,t,i);return}Ug(n,e,s,t,i)}}function jp(n,e,t){var i=n.f&~ii;(t||i&Bn||!n.equals(e))&&(n.v=e,n.wv=nd(!0),i=t?i|Bn:i&~Bn),n.f=i,Fa(n)}function Ug(n,e,t,i,r){var s=kg(e);if(At!==null&&e&vt){var a=At.get(n);a!==void 0&&a.wv!==n.wv&&(s=!0)}var o=n.deps,l=o;(zt!==null||zn!==o?.length)&&(l=zn===0?zt:o.slice(0,zn).concat(zt??[]));for(var c=!s&&At===null&&n.dv!==null?n.dv:[],u=0;u<t;u++){var d=l[u];c[u]=Ig(d),At!==null&&e&vt&&(c[u]!==d.wv||(d.f&(vt|Jn))===vt)&&(s=!0)}c.length!==t&&(c.length=t),!s&&At!==null&&e&vt&&$p(n,e);var f=s||Yp(n),p=Eg()&&(n.f&rn)!==0,_=n.edges;if(s&&_!==null){if(zt!==null){n.edges=_=_.slice();for(d of zt)Qs.call(_,d)||(_.push(d),p&&(d.reactions??=[]).push(n))}}else if(!f&&_===o){if(_!==null)for(u=zn;u<_.length;u++)nl(n,_[u]);if(p&&zt!==null)for(d of zt)(d.reactions??=[]).push(n);n.edges=l}else{var x=new Set(l);if(f)for(var v=vr;v!==null;v=v.next)for(d of v.records?.get(n)?.deps??[])x.add(d);var m=f?Array.from(x):l;for(d of _??[])x.delete(d)||nl(n,d);if(p)for(d of x)(d.reactions??=[]).push(n);n.edges=m}if(s){var w=cn;(w.records??=new Map).set(n,e&vt?{deps:l,dv:c,v:i,e:r,wv:Og(n,w,i,r),ac:ws}:{deps:l,dv:c,ac:ws})}else n.deps=l,n.dv=c,e&vt&&(jp(n,i,r),cn?.records?.delete(n))}function $p(n,e){var t=n.dv;if(!(t===null||t.length===0||e&ii))for(var i,r=vr;r!==null;r=r.next)r!==cn&&!r.records?.has(n)&&(i??={deps:n.deps,dv:t.slice(),v:n.v,wv:n.wv,e:(e&Bn)!==0},(r.records??=new Map).set(n,i))}function Ig(n){if(At===null)return n.wv;if(n.f&vt){var e=Wr,t=e.get(n);return t!==void 0?t.wv:Ls?.get(n)??-1}return(At.get(n)??n).wv}function Og(n,e,t,i){if(!i){var r=e.get_record(n);if(r!==void 0&&!r.e&&n.equals.call(r,t))return r.wv;if(!(n.f&Bn)&&n.equals(t))return n.wv}return nd(!0)}function qp(n,e){if(n.deps=e.deps,n.dv=n.f&vt?e.dv.slice():e.dv,n.f&vt){var t=n;t.v=e.v,t.wv=e.wv,t.f=(e.e?t.f|Bn:t.f&~Bn)&~ii,Fa(t)}n.ac=e.ac??null,e.ac=null}function Yp(n){for(var e=vr;e!==null;e=e.next)if(e.records?.has(n))return!0;return!1}function Fg(n){var e=n.edges,t=n.deps;if(!(e===t||Yp(n))){for(var i of e)(t===null||!Qs.call(t,i))&&nl(n,i);n.edges=t}}function Kp(n,e){var t=n.reactions??=[];Qs.call(t,e)||t.push(e)}function nl(n,e){let t=e.reactions;if(t!==null){var i=hv.call(t,n);if(i!==-1){var r=t.length-1;r===0?t=e.reactions=null:(t[i]=t[r],t.pop())}}if(t===null&&e.f&vt&&(zt===null||!Qs.call(zt,e))){var s=e;s.f&rn&&(s.f^=rn,Wr?.delete(s)),s.v!==vn&&Fa(s),$v(s),sd(s)}}function sd(n){var e=n.edges;if(e!==null)for(var t=0;t<e.length;t++)nl(n,e[t])}function La(n){var e=n.f;if(!(e&en)){Tn(n,Jn);var t=wt;wt=n;try{if(e&(mi|_v)?Cg(n):Ju(n),Np(n),n.f&en)return;var i=Xp(n);n.teardown=typeof i=="function"?i:null,e&(Rn|Zn)||(n.wv=Pa);var r;ep&&Bv&&n.f&Qt&&n.edges}finally{wt=t}}}async function Bc(){await Promise.resolve(),Zv()}function g(n){var e=n.f,t=(e&vt)!==0,i=!1,r=null;if(_t!==null&&!hi){var s=wt!==null&&(wt.f&en)!==0;if(!s&&(wi===null||!wi.has(n))){i=t&&(n.f&rn)===0&&(_t.f&rn)!==0;var a=_t.deps;if(_t.f&Hs)n.rv<Xr&&(n.rv=Xr,zt===null&&a!==null&&a[zn]===n?zn++:zt===null?zt=[n]:zt.push(n));else{r=_t;var o=_t.edges;(o===null||!Qs.call(o,n))&&(_t.edges=o===null?[n]:[...o,n]),Kp(n,_t)}}}if(Ji){var l=Jp(n);if(l!==void 0){if(l.e)throw l.v;return l.v}}var c;if(t){var u=n,d=(u.f&Mr)===0;if(i&&(u.f|=rn),!(e&rn)&&!d&&Ei===0){Ei=1;try{At===null?Ca(u):c=$o(u)}finally{Dg()}}else At===null?Ca(u):c=$o(u);if(c!==void 0&&!(u.f&rn)&&_t!==null&&!hi&&_t.f&Hs){var f=(Ls??=new Map).get(u);Ls.set(u,f===void 0||f===c.wv?c.wv:-1)}i&&!d&&(gp(u),Zp(u))}else At!==null&&(c=At.get(n));if(r!==null&&zg(r,n,c===void 0?n.wv:c.wv),c!==void 0&&c!==n){if(c.e)throw c.v;return c.v}if(n.f&Bn)throw n.v;return n.v}function zg(n,e,t){var i=Gp(n),r=i.deps;i.dv!==null&&(r===null||!Qs.call(r,e))&&(i.deps=r===null?[e]:[...r,e],i.dv.push(t))}function Zp(n){if(n.f|=rn,n.edges!==null)for(const e of n.edges)Kp(e,n),e.f&vt&&!(e.f&rn)&&(gp(e),Zp(e))}function Jp(n){var e=n.wv>bl?void 0:Ft?.reverted_values.get(n);if(!(n.f&vt))return e;var t=n,i=(Ft??qo()).derived_cache,r=i.get(t);if(r!==void 0)return r;var s=e??At?.get(t),a=s===void 0?(t.f&ii)!==0:s.assigned,o=s===void 0&&!a?t.dv:null,l=t.deps??[],c=a||o!==null,u=o?.length??l.length;s??={v:t.v,wv:t.wv,e:(t.f&Bn)!==0,assigned:(t.f&ii)!==0};for(var d=0;c&&d<u;d++){var f=Qp(l[d]);c=o===null?f<=s.wv:f===o[d]}return c?r=s:(ml(t),r=Bp,s.wv<r.wv&&!s.e&&!r.e&&t.equals.call(s,r.v)&&(r.wv=s.wv)),i.set(t,r),r}function Qp(n){return(Jp(n)??At?.get(n)??n).wv}function Qi(n){var e=hi;try{return hi=!0,n()}finally{hi=e}}function em(n){if(!(typeof n!="object"||!n||n instanceof EventTarget)){if(mr in n)Hc(n);else if(!Array.isArray(n))for(let e in n){const t=n[e];typeof t=="object"&&t&&mr in t&&Hc(t)}}}function Hc(n,e=new Set){if(typeof n=="object"&&n!==null&&!(n instanceof EventTarget)&&!e.has(n)){e.add(n),n instanceof Date&&n.getTime();for(let i in n)try{Hc(n[i],e)}catch{}const t=Xu(n);if(t!==Object.prototype&&t!==Array.prototype&&t!==Map.prototype&&t!==Set.prototype&&t!==Date.prototype){const i=np(t);for(let r in i){const s=i[r].get;if(s)try{s.call(n)}catch{}}}}}const Bg=["touchstart","touchmove"];function Hg(n){return Bg.includes(n)}const ma=Symbol("events"),No=Symbol("propagation stopped at"),tm=new Set,Vc=new Set;function Vg(n,e,t,i={}){function r(...s){var a=s[0];if(i.capture||Gc.call(e,a),i.capture||a[No]!==e)return zp(()=>t?.call(this,a))}return Rp(e,n,r,i),r}function _r(n,e,t,i,r){var s={capture:i,passive:r},a=Vg(n,e,t,s);(e===document.body||e===window||e===document||e instanceof HTMLMediaElement)&&Dp(()=>{_g(e,n,a,s)})}function K(n,e,t){(e[ma]??={})[n]=t}function nn(n){for(var e=0;e<n.length;e++)tm.add(n[e]);for(var t of Vc)t(n)}const Za=new Map;function Gg(n){var e=new Set,t=i=>{for(var r=0;r<i.length;r++){var s=i[r];if(!e.has(s)){e.add(s);var a=Hg(s);for(const c of[n,document]){var o=Za.get(c);o===void 0&&(o=new Map,Za.set(c,o));var l=o.get(s);l===void 0?(c.addEventListener(s,Gc,{passive:a}),o.set(s,1)):o.set(s,l+1)}}}};return t(hl(tm)),Vc.add(t),()=>{for(var i of e)for(const a of[n,document]){var r=Za.get(a),s=r.get(i);--s==0?(a.removeEventListener(i,Gc),r.delete(i),r.size===0&&Za.delete(a)):r.set(i,s)}Vc.delete(t)}}let Nl=null,kl=!1;function Gc(n){var e=this,t=n.cancelBubble;if(!(t&&n[No]===e)){t||delete n[No];var i=e.ownerDocument,r=n.type,s=n.composedPath?.()||[],a=s[0]||n.target;Nl=n,kl||(kl=!0,setTimeout(()=>{kl=!1,Nl=null}));var o=0,l=Nl===n&&n[ma];if(l){var c=s.indexOf(l);if(c!==-1&&(e===document||e===window)){n[ma]=e;return}var u=s.indexOf(e);if(u===-1)return;c<=u&&(o=c)}if(a=s[o]||n.target,a!==e){tp(n,"currentTarget",{configurable:!0,get(){return a||i}});var d=_t,f=wt;Ci(null),wr(null);try{for(var p,_=[];a!==null&&a!==e;){try{var x=a[ma]?.[r];x!=null&&(!a.disabled||n.target===a)&&x.call(a,n)}catch(v){p?_.push(v):p=v}if(n.cancelBubble){t||(n[No]=e);break}o++,a=o<s.length?s[o]:null}if(p){for(let v of _)queueMicrotask(()=>{throw v});throw p}}finally{a=null,n[ma]=e,delete n.currentTarget,Ci(d),wr(f)}}}}const Wg=globalThis?.window?.trustedTypes&&globalThis.window.trustedTypes.createPolicy("svelte-trusted-html",{createHTML:n=>n});function Xg(n){return Wg?.createHTML(n)??n}function jg(n){var e=Sp("template");return zc(e,Xg(n.replaceAll("<!>","<!---->"))),e.content}function Xs(n,e){var t=wt;t.nodes===null&&(t.nodes={start:n,end:e,a:null,t:null})}function ce(n,e){var t=(e&Ev)!==0,i,r=!n.startsWith("<!>");return()=>{i===void 0&&(i=jg(r?n:"<!>"+n),t||(i=Wi(i)));var s=gg(i,!0);if(t){var a=Wi(s),o=Qo(s);Xs(a,o)}else Xs(s,s);return s}}function $g(n=""){{var e=og(n+"");return Xs(e,e),e}}function nm(){var n=Jo(),e=cg(""),t=Vs();return Sr(n,e),Sr(n,t),Xs(e,t),n}function ne(n,e){n!==null&&Gs(n,e)}var qg=Bs|Ia;class Yg{parent;is_pending=!1;transform_error;#t;#r=null;#e;#n;#s;#a=null;#i=null;#o=null;#c=null;local_pending_count=0;#E=!1;#u=[];effect_pending=null;effect_pending_subscriber=null;constructor(e,t,i,r){this.#t=e,this.#e=t,this.#n=s=>{var a=wt;a.b=this,a.f|=ip,i(s)},this.parent=wt.b,this.transform_error=r??this.parent?.transform_error??(s=>s),this.#s=Zu(()=>{this.#v()},qg)}#p(){try{this.#a=gr(()=>this.#n(this.#t))}catch(e){this.error(e)}}#h(e){const t=this.#e.failed,{reset:i,invoke_onerror:r}=this.#m(e);qu(r),t&&(this.#o=gr(()=>{t(this.#t,()=>e,()=>i)}))}#m(e){var t=!1,i=!1;const r=()=>{if(!this.#d()){if(t){Pv();return}t=!0,i&&zv(),this.#o!==null&&Ws(this.#o,()=>{this.#o=null}),this.#g(()=>{this.#v()})}};return{reset:r,invoke_onerror:()=>{if(!this.#d())try{i=!0,this.#e.onerror?.(e,r),i=!1}catch(a){gl(a,this.#s&&this.#s.parent)}}}}#d(){return(this.#s.f&(en|Aa))!==0}#b(){this.#e.pending}#v(){try{this.local_pending_count=0,this.#a=gr(()=>{this.#n(this.#t)});const i=pp?this.#e.pending:void 0;var e=Ai.ensure(),t;i&&this.is_ready(e)}catch(i){this.error(i)}}defer_effect(e){this.#u.push(e)}#g(e){var t=wt,i=_t,r=Ut;wr(this.#s),Ci(this.#s),jo(this.#s.ctx);try{return Ai.ensure(),e()}finally{wr(t),Ci(i),jo(r)}}is_ready(e){return e.is_boundary_ready(this.#a)}reveal(){if(this.is_pending=!1,this.#i&&Ws(this.#i,()=>{this.#i=null}),this.#c)try{Gs(this.#t,this.#c),this.#c=null}finally{}}queue_effects(e){for(const t of this.#u)Tn(t,Qt),e.push(t);this.#u.length=0}update_effect_pending(e){}error(e){throw e}#y(e){}}function pe(n,e){var t=e==null?"":typeof e=="object"?`${e}`:e;t!==(n[kc]??=Cp(n))&&(n[kc]=t,hg(n,`${t}`))}function Kg(n,e){return Zg(n,e)}function Zg(n,e){return Jg(n,e)}function Jg(n,{target:e,anchor:t,props:i={},events:r,context:s,intro:a=!0,transformError:o,renderer:l}){var c=void 0,u=Ag(()=>{var d=t??Sr(e,Vs());new Yg(d,{pending:()=>{}},p=>{Wt({});var _=Ut;s&&(_.c=s),r&&(i.$$events=r),c=n(p,i)||Yu(),Xt()},o);var f=l?null:Gg(e);return()=>{if(f?.(),d!==t){var p=Tp(d);p&&dg(p,d)}}});return Qg.set(c,u),c}let Qg=new WeakMap;class e_{anchor;#t=new Map;#r=new Map;#e=new Map;#n=new Set;#s=!0;#a=null;constructor(e,t=!0){this.anchor=e,this.#s=t,this.#a=vp}#i=e=>{if(this.#t.has(e))try{var t=this.#t.get(e),i=this.#r.get(t);if(i)el(i),this.#n.delete(t);else{var r=this.#e.get(t);r&&(el(r.effect),this.#r.set(t,r.effect),this.#e.delete(t),Ap(Qo(r.fragment)),Gs(this.anchor,r.fragment),i=r.effect,i.f&=~xn)}this.#o(e);for(const[s,a]of this.#r){if(s===t||this.#n.has(s))continue;const o=()=>{if(Array.from(this.#t.values()).includes(s)){var c=Jo();Fp(a,c),Sr(c,Vs()),this.#e.set(s,{effect:a,fragment:c})}else vi(a);this.#n.delete(s),this.#r.delete(s)};this.#s||!i?(this.#n.add(s),Ws(a,o,!1)):o()}}finally{}};#o=e=>{for(const i of this.#t.keys())(i===e||!i.linked)&&this.#t.delete(i);const t=Array.from(this.#t.values());for(const[i,r]of this.#e)t.includes(i)||(vi(r.effect),this.#e.delete(i))};ensure(e,t){var i=Rt,r=Mp();if(t&&!this.#r.has(e)&&!this.#e.has(e))if(r){var s=Jo(),a=Vs();Sr(s,a);var o=gr(()=>t(a));o.f|=xn,i.unskip_new_effect(o),this.#e.set(e,{effect:o,fragment:s})}else this.#r.set(e,gr(()=>t(this.anchor)));if(this.#t.set(i,e),r){for(const[c,u]of this.#r)c===e?i.unskip_effect(u):i.skip_effect(u);for(const[c,u]of this.#e)c===e?i.unskip_effect(u.effect):i.skip_effect(u.effect);i.oncommit(this.#i),i.ondiscard(this.#o)}else if(this.#i(i),i!==null&&i.has_skipped_branches){var l=this.#r.get(e);l!==void 0&&i.unskip_effect(l)}}}function Re(n,e,t=!1){var i=new e_(n),r=t?Bs:0;function s(a,o){i.ensure(a,o)}Zu(()=>{var a=!1;e((o,l=0)=>{a=!0,s(l,o)}),a||s(-1,null)},r)}function im(n){var e,t,i="";if(typeof n=="string"||typeof n=="number")i+=n;else if(typeof n=="object")if(Array.isArray(n)){var r=n.length;for(e=0;e<r;e++)n[e]&&(t=im(n[e]))&&(i&&(i+=" "),i+=t)}else for(t in n)n[t]&&(i&&(i+=" "),i+=t);return i}function t_(){for(var n,e,t=0,i="",r=arguments.length;t<r;t++)(n=arguments[t])&&(e=im(n))&&(i&&(i+=" "),i+=e);return i}function n_(n){return typeof n=="object"?t_(n):n??""}const Zd=[...` 	
\r\f \v\uFEFF`];function i_(n,e,t){var i=n==null?"":""+n;if(e&&(i=i?i+" "+e:e),t){for(var r of Object.keys(t))if(t[r])i=i?i+" "+r:r;else if(i.length)for(var s=r.length,a=0;(a=i.indexOf(r,a))>=0;){var o=a+s;(a===0||Zd.includes(i[a-1]))&&(o===i.length||Zd.includes(i[o]))?i=(a===0?"":i.substring(0,a))+i.substring(o+1):a=o}}return i===""?null:i}function Jd(n,e=!1){var t=e?" !important;":";",i="";for(var r of Object.keys(n)){var s=n[r];s!=null&&s!==""&&(i+=" "+r+": "+s+t)}return i}function r_(n,e){if(e){var t="",i,r;return Array.isArray(e)?(i=e[0],r=e[1]):i=e,i&&(t+=Jd(i)),r&&(t+=Jd(r,!0)),t=t.trim(),t===""?null:t}return String(n)}function jr(n,e){return e}function s_(n,e,t){for(var i=[],r=e.length,s,a=0;a<r;a++){let u=e[a];Ws(u,()=>{if(s){if(s.pending.delete(u),s.done.add(u),s.pending.size===0){var d=n.outrogroups;Wc(n,hl(s.done)),d.delete(s),d.size===0&&(n.outrogroups=null)}}else i.push(u)},!1)}if(i.length===r){var o=t!==null&&n.pending.size===0;if(o){var l=t,c=Tp(l);lg(c),Sr(c,l),n.items.clear()}Wc(n,e,!o)}else{s={pending:new Set(e),done:new Set(i)};for(const u of i)s.pending.delete(u);(n.outrogroups??=new Set).add(s)}}function rm(n){var e=new Set;for(const t of n.pending.values())for(const i of t)e.add(n.items.get(i).e);return e}function Wc(n,e,t=!0){for(var i=n.pending.size>0?rm(n):void 0,r=0;r<e.length;r++){var s=e[r];if(i?.has(s)){s.f|=xn;const a=Jo();Fp(s,a),s!==n.effect.last&&(ui(n,s.prev,s.next),ui(n,n.effect.last,s),ui(n,s,null))}else vi(e[r],t)}}function a_(n,e){if(n.outrogroups!==null){for(const t of n.outrogroups)if(t.pending.has(e)||t.done.has(e))return!0}return!1}var Qd=new WeakMap,eh={};function th(){var n=Qd.get(eh);if(n)return n;var e=Vs();return Qd.set(eh,e),e}function ht(n,e,t,i,r,s=null){var a=n,o=new Map,l=(e&ap)!==0;if(l){var c=n;a=Sr(c,Vs())}var u=null,d=Ku(()=>{var M=t();return dl(M)?M:M==null?[]:hl(M)}),f=new Map,p=!0;function _(M){if(!(w.effect.f&en)){try{w.pending.delete(M);var y=g(d);w.fallback=u,o_(w,y,a,e,i),u!==null&&(y.length===0?u.f&xn?(u.f^=xn,va(u,null,a)):el(u):Ws(u,()=>{u=null}))}finally{}v()}}function x(M){w.pending.delete(M),w.effect.f&en||v()}function v(){for(var M,y=w.effect.last;y!==null;){var I=y.prev;if(y.f&Rn&&y!==u){if(!(y.f&xn))break;M??=rm(w),!M.has(y)&&!a_(w,y)&&vi(y)}y=I}}var m=Zu(()=>{for(var M=g(d),y=M.length,I=new Set,N=Rt,L=Mp(),P=0;P<y;P+=1){var S=M[P],b=i(S,P),C=p?null:o.get(b);C?(C.v&&Ko(C.v,S),C.i&&Ko(C.i,P),L&&N.unskip_effect(C.e)):(C=l_(o,p?a:th(),S,b,P,r,e,t),p||(C.e.f|=xn,L&&N.unskip_new_effect(C.e)),o.set(b,C)),I.add(b)}if(y===0&&s&&!u&&(p?u=gr(()=>s(a)):(u=gr(()=>s(th())),u.f|=xn,L&&N.unskip_new_effect(u))),L&&u!==null&&(y===0?N.unskip_effect(u):N.skip_effect(u)),y>I.size&&Dv(),!p){if(f.set(N,I),L){for(const[B,k]of o)I.has(B)||N.skip_effect(k.e);N.oncommit(_),N.ondiscard(x)}else if(_(N),N!==null&&N.has_skipped_branches){for(const B of I){var H=o.get(B);H!==void 0&&N.unskip_effect(H.e)}y===0&&u!==null&&N.unskip_effect(u)}}g(d)}),w={effect:m,flags:e,items:o,pending:f,outrogroups:null,fallback:u};p=!1}function oa(n){for(;n!==null&&!(n.f&Rn);)n=n.next;return n}function o_(n,e,t,i,r){var s=(i&Sv)!==0,a=e.length,o=n.items,l=oa(n.effect.first),c,u=null,d,f=[],p=[],_,x,v,m;if(s)for(m=0;m<a;m+=1)_=e[m],x=r(_,m),v=o.get(x).e,v.f&xn||(v.nodes?.a?.measure(),(d??=new Set).add(v));for(m=0;m<a;m+=1){if(_=e[m],x=r(_,m),v=o.get(x).e,n.outrogroups!==null)for(const C of n.outrogroups)C.pending.delete(v),C.done.delete(v);if(v.f&ln&&(el(v),s&&(v.nodes?.a?.unfix(),(d??=new Set).delete(v))),v.f&xn)if(v.f^=xn,v===l)va(v,null,t);else{var w=u?u.next:l;v===n.effect.last&&(n.effect.last=v.prev),v.prev&&(v.prev.next=v.next),v.next&&(v.next.prev=v.prev),ui(n,u,v),ui(n,v,w),va(v,w,t),u=v,f=[],p=[],l=oa(u.next);continue}if(v!==l){if(c!==void 0&&c.has(v)){if(f.length<p.length){var M=p[0],y;u=M.prev;var I=f[0],N=f[f.length-1];for(y=0;y<f.length;y+=1)va(f[y],M,t);for(y=0;y<p.length;y+=1)c.delete(p[y]);ui(n,I.prev,N.next),ui(n,u,I),ui(n,N,M),l=M,u=N,m-=1,f=[],p=[]}else c.delete(v),va(v,l,t),ui(n,v.prev,v.next),ui(n,v,u===null?n.effect.first:u.next),ui(n,u,v),u=v;continue}for(f=[],p=[];l!==null&&l!==v;)(c??=new Set).add(l),p.push(l),l=oa(l.next);if(l===null)continue}v.f&xn||f.push(v),u=v,l=oa(v.next)}if(n.outrogroups!==null){for(const C of n.outrogroups)C.pending.size===0&&(Wc(n,hl(C.done)),n.outrogroups?.delete(C));n.outrogroups.size===0&&(n.outrogroups=null)}if(l!==null||c!==void 0){var L=[];if(c!==void 0)for(v of c)v.f&ln||L.push(v);for(;l!==null;)!(l.f&ln)&&l!==n.fallback&&L.push(l),l=oa(l.next);var P=L.length;if(P>0){var S=i&ap&&a===0?t:null;if(s){for(m=0;m<P;m+=1){var b=L[m].nodes?.a;b?.measure(),b?.capture_size()}for(m=0;m<P;m+=1)L[m].nodes?.a?.set_position();for(m=0;m<P;m+=1)L[m].nodes?.a?.set_transform()}s_(n,L,S)}}s&&qu(()=>{if(d!==void 0)for(v of d)v.nodes?.a?.apply()})}function l_(n,e,t,i,r,s,a,o){var l=a&yv?a&wv?Ra(t):ig(t,!1,!1):null,c=a&Mv?Ra(r):null;return{v:l,i:c,e:gr(()=>(s(e,l??t,c??r,o),()=>{n.delete(i)}))}}function va(n,e,t){if(n.nodes)for(var i=n.nodes.start,r=n.nodes.end,s=e&&!(e.f&xn)?e.nodes.start:t;i!==null;){var a=Ba(i);if(Gs(s,i),i===r)return;i=a}}function ui(n,e,t){e===null?n.effect.first=t:e.next=t,t===null?n.effect.last=e:t.prev=e}function c_(n,e,t=!1,i=!1,r=!1,s=!1,a){var o=n,l="";if(t)var c=n;be(()=>{var u=wt;if(l!==(l=e()??"")){if(t){u.nodes=null,zc(c,l),l!==""&&Xs(Wi(c),Qo(c));return}if(u.nodes!==null&&(Up(u.nodes.start,u.nodes.end),u.nodes=null),l!==""){var d=i?Tv:r?Av:void 0,f=Sp(i?"svg":r?"math":"template",d);zc(f,l);var p=i||r?f:f.content;if(Xs(Wi(p),Qo(p)),i||r)for(;Wi(p);)Gs(o,Wi(p));else Gs(o,p)}}})}function Cr(n,e,t){_l(()=>{var i=Qi(()=>e(n,t?.())||{});if(t&&i?.update){var r=!1,s={};xl(()=>{var a=t();em(a),r&&up(s,a)&&(s=a,i.update(a))}),r=!0}if(i?.destroy)return()=>i.destroy()})}function qt(n,e,t,i,r,s){var a=n[Lc];if(a!==t||a===void 0||$u){var o=i_(t,i,s);o==null?vl(n,"class"):n.className=o,n[Lc]=t}else if(s&&r!==s)for(var l in s){var c=!!s[l];(r==null||c!==!!r[l])&&Mg(n,l,c)}return s}function Ul(n,e={},t,i){for(var r in t){var s=t[r];e[r]!==s&&(t[r]==null?bg(n,r):xg(n,r,s,i))}}function jn(n,e,t,i){var r=n[Nc];if(r!==e||$u){var s=r_(e,i);s==null?vl(n,"style"):yg(n,s),n[Nc]=e}else i&&(Array.isArray(i)?(Ul(n,t?.[0],i[0]),Ul(n,t?.[1],i[1],"important")):Ul(n,t,i));return i}function u_(n,e){e?vg(n,"selected")||wp(n,"selected",""):vl(n,"selected")}function d_(n,e){var t=n.__defaultValue,i=n.multiple,r=i?t??[]:null;if(!(i&&!dl(r))){n.selectedIndex;for(var s of n.options){var a=Ns(s);u_(s,i?r.includes(a):xp(a,t))}}}function Gi(n,e,t=!1){if(n.multiple){if(e==null)return;if(!dl(e))return Rv();for(var i of n.options)i.selected=e.includes(Ns(i));return}for(i of n.options){var r=Ns(i);if(xp(r,e)){i.selected=!0;return}}(!t||e!==void 0)&&(n.selectedIndex=-1)}function _n(n){var e=new MutationObserver(t=>{t.every(h_)||("__defaultValue"in n&&d_(n),"__value"in n&&Gi(n,n.__value))});e.observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["value"]}),Dp(()=>{e.disconnect()})}function xr(n,e,t=e){var i=new WeakSet,r=!0;ed(n,"change",s=>{var a=s?"[selected]":":checked",o;if(n.multiple)o=[].map.call(n.querySelectorAll(a),Ns);else{var l=n.querySelector(a)??n.querySelector("option:not([disabled])");o=l&&Ns(l)}t(o),n.__value=o,Rt!==null&&i.add(Rt)}),_l(()=>{var s=e();if(!(n===document.activeElement&&i.has(cn))){if(Gi(n,s,r),r&&s===void 0){var a=n.querySelector(":checked");a!==null&&(s=Ns(a),t(s))}n.__value=s,r=!1}})}function Ns(n){return"__value"in n?n.__value:n.value}function h_(n){if(n.target.closest("selectedcontent")!==null)return!0;if(n.type==="childList"){var e=[...n.addedNodes,...n.removedNodes];return e.length>0&&e.every(t=>t.nodeName==="SELECTEDCONTENT")}return!1}const f_=Symbol("is custom element"),p_=Symbol("is html");function pt(n,e){var t=ad(n);t.value===(t.value=e??void 0)||typeof e=="string"&&n.value===e||fg(n,e)}function $r(n,e){var t=ad(n);t.checked!==(t.checked=e??void 0)&&pg(n,e)}function je(n,e,t,i){var r=ad(n),s=r[e];s!==(r[e]=t)&&(t==null?vl(n,e):typeof t!="string"&&m_(n).has(e)?n[e]=t:wp(n,e,t))}function ad(n){return n[sp]??={[f_]:Ep(n).includes("-"),[p_]:n.namespaceURI===lp}}var nh=new Map;function m_(n){var e=mg(n,"is"),t=e||Ep(n),i=nh.get(t);if(i)return i;i=new Set,(!customElements||!(e||t.includes("-"))||customElements.get(e||t.toLowerCase()))&&nh.set(t,i);for(var r,s=n,a=Element.prototype;a!==s;){r=np(s);for(var o in r)r[o].set&&o!=="innerHTML"&&o!=="textContent"&&o!=="innerText"&&i.add(o);s=Xu(s)}return i}function Er(n,e,t=e){var i=new WeakSet;ed(n,"input",async r=>{var s=r?n.defaultValue:n.value;if(s=Il(n)?Ol(s):s,t(s),Rt!==null&&i.add(Rt),await Bc(),s!==(s=e())){var a=n.selectionStart,o=n.selectionEnd,l=n.value.length;if(n.value=s??"",o!==null){var c=n.value.length;a===o&&o===l&&c>l?(n.selectionStart=c,n.selectionEnd=c):(n.selectionStart=a,n.selectionEnd=Math.min(o,c))}}}),Qi(e)==null&&n.value&&(t(Il(n)?Ol(n.value):n.value),Rt!==null&&i.add(Rt)),xl(()=>{var r=e();n===document.activeElement&&i.has(cn)||Il(n)&&r===Ol(n.value)||n.type==="date"&&!r&&!n.value||r!==n.value&&(n.value=r??"")})}function v_(n,e,t=e){ed(n,"change",i=>{var r=i?n.defaultChecked:n.checked;t(r)}),Qi(e)==null&&t(n.checked),xl(()=>{var i=e();n.checked=!!i})}function Il(n){var e=n.type;return e==="number"||e==="range"}function Ol(n){return n===""?null:+n}class od{#t=new WeakMap;#r;#e;static entries=new WeakMap;constructor(e){this.#e=e}observe(e,t){var i=this.#t.get(e)||new Set;return i.add(t),this.#t.set(e,i),this.#n().observe(e,this.#e),()=>{var r=this.#t.get(e);r.delete(t),r.size===0&&(this.#t.delete(e),this.#r.unobserve(e))}}#n(){return this.#r??(this.#r=new ResizeObserver(e=>{for(var t of e){od.entries.set(t.target,t);for(var i of this.#t.get(t.target)||[])i(t)}}))}}var g_=new od({box:"border-box"});function ih(n,e,t){var i=g_.observe(n,()=>t(n[e]));_l(()=>(Qi(()=>t(n[e])),i))}function Fl(n,e){return n===e||n?.[mr]===e}function ts(n=Yu(),e,t,i){var r=Ut.r,s=wt;return _l(()=>{var a,o;return xl(()=>{a=o,o=[],Qi(()=>{Fl(t(...o),n)||(e(n,...o),a&&Fl(t(...a),n)&&e(null,...a))})}),()=>{let l=s;for(;l!==r&&l.parent!==null&&l.parent.f&Aa;)l=l.parent;const c=()=>{o&&Fl(t(...o),n)&&e(null,...o)},u=l.teardown;l.teardown=()=>{c(),u?.()}}}),n}function Ha(n=!1){const e=Ut,t=e.l.u;if(!t)return;let i=()=>em(e.s);if(n){let r=0,s={};const a=pl(()=>{let o=!1;const l=e.s;for(const c in l)l[c]!==s[c]&&(s[c]=l[c],o=!0);return o&&r++,r});i=()=>g(a)}t.b.length&&Tg(()=>{rh(e,i),Dc(t.b)}),Hn(()=>{const r=Qi(()=>t.m.map(mv));return()=>{for(const s of r)typeof s=="function"&&s()}}),t.a.length&&Hn(()=>{rh(e,i),Dc(t.a)})}function rh(n,e){if(n.l.s)for(const t of n.l.s)g(t);e()}function Va(n){var e=Ra(0);return function(){return arguments.length===1?($e(e,g(e)+1),arguments[0]):(g(e),n())}}function __(n,e,t,i){var r=i,s=!0,a=()=>(s&&(s=!1,r=i),r),o;o=n[e],o===void 0&&i!==void 0&&(o=a());var l;return l=()=>{var c=n[e];return c===void 0?a():(s=!0,c)},l}function yl(n){Ut===null&&hp(),Oa&&Ut.l!==null?b_(Ut).m.push(n):Hn(()=>{const e=Qi(n);if(typeof e=="function")return e})}function x_(n){Ut===null&&hp(),yl(()=>()=>Qi(n))}function b_(n){var e=n.l;return e.u??={a:[],b:[],m:[]}}ag();const y_="5";typeof window<"u"&&((globalThis.__svelte??={}).v??=new Set).add(y_);var sh={br:2249379,gz:2714955,raw:6841581};const Xc={br:"brotli",gz:"gzip"};function ah(n){if(typeof DecompressionStream>"u")return!1;try{return new DecompressionStream(n),!0}catch{return!1}}function M_(){const n=new URLSearchParams(location.search).get("dotnet");return n==="raw"||n==="gz"||n==="br"?n:ah(Xc.br)?"br":ah(Xc.gz)?"gz":"raw"}async function oh(n,e,t){const i=n.headers.get("content-encoding")?Number(n.headers.get("content-length")):NaN,r=Number.isNaN(i)||i<=0,s=n.body.getReader(),a=[];let o=0;for(;;){const{done:u,value:d}=await s.read();if(u)break;a.push(d),o+=d.length,r&&(e.loaded+=d.length,t())}r||(e.loaded+=i,t());const l=new Uint8Array(o);let c=0;for(const u of a)l.set(u,c),c+=u.length;return l}async function S_(n,e){const t=new Blob([n]).stream().pipeThrough(new DecompressionStream(Xc[e]));return new Uint8Array(await new Response(t).arrayBuffer())}async function w_(n,e){const t=/^sha(256|384|512)-(.+)$/.exec(e??"");if(!t||!crypto?.subtle)return!0;const i=new Uint8Array(await crypto.subtle.digest(`SHA-${t[1]}`,n));let r="";for(const s of i)r+=String.fromCharCode(s);return btoa(r)===t[2]}function E_(n){const e=M_(),i={loaded:0,total:(typeof sh>"u"?{br:0,gz:0,raw:0}:sh)[e]},r=()=>n(i),s=async(a,o,l)=>{const c=a==="dotnetwasm"?"application/wasm":"application/octet-stream";let u;if(e!=="raw"){const d=await fetch(`${o}.${e}`).catch(()=>{});if(d?.ok){const f=await oh(d,i,r);u=d.headers.get("content-encoding")!==null||e==="gz"&&f[0]!==31?f:await S_(f,e).catch(()=>{}),u&&!await w_(u,l)&&(u=void 0)}}if(!u){const d=await fetch(o,l?{integrity:l}:{});if(!d.ok)throw new Error(`${o}: ${d.status} ${d.statusText}`);u=await oh(d,i,r)}return new Response(u,{headers:{"content-type":c}})};return{encoding:e,progress:i,loader:(a,o,l,c)=>a==="assembly"||a==="dotnetwasm"?s(a,l,c):void 0}}class Na{constructor(e,t){this.api=e,this.ready=t}interopBytes=0;static async start(e=()=>{}){const t=fetch(new URL("./data/fixture_catalog.json",document.baseURI)).then(c=>c.text()),i=new URL("./_framework/dotnet.js",document.baseURI).href,{dotnet:r}=await import(i),s=E_(e);Na.download=s;const l=(await(await r.withResourceLoader(s.loader).create()).getAssemblyExports("Kloarte.Web.dll")).Kloarte.Web.KloarteApi;return new Na(l,l.Start(await t))}static download;openDemo(){const e=this.api.OpenDemo();return this.interopBytes+=e.length*2,JSON.parse(e)}openProject(e){this.api.ClearProject();for(const i of e)this.interopBytes+=(i.path.length+i.text.length)*2,this.api.WriteProjectFile(i.path,i.text);const t=this.api.OpenProject();return this.interopBytes+=t.length*2,JSON.parse(t)}levelsAfter(e){const t=this.api.LevelsAfter(e);return this.interopBytes+=8+t.length*8,Float32Array.from(t)}looksAfter(e){const t=this.api.LooksAfter(e);return this.interopBytes+=8+t.length*8,Float32Array.from(t)}stageAfter(e){const t=this.api.StageAfter(e);return this.interopBytes+=t.length*2,JSON.parse(t)}setCueText(e,t){return this.api.SetCueText(e,t)}setCueFade(e,t){return this.api.SetCueFade(e,t)}setCueTime(e,t,i){return this.api.SetCueTime(e,t,i??Number.NaN)}cueTable(){const e=this.api.CueTable();return this.interopBytes+=e.length*2,JSON.parse(e)}setLevel(e,t,i){return this.api.SetLevel(e,t,i??Number.NaN)}setLevels(e,t,i){return this.api.SetLevels(e,t,i??Number.NaN)}ownLevel(e,t){const i=this.api.OwnLevel(e,t);return Number.isNaN(i)?null:i}addCueAfter(e){return this.api.AddCueAfter(e)}addCueBefore(e){return this.api.AddCueBefore(e)}deleteCue(e){return this.api.DeleteCue(e)}setCueNumber(e,t){return this.api.SetCueNumber(e,t)}undo(){return this.api.Undo()}redo(){return this.api.Redo()}setCurrentStep(e){this.api.SetCurrentStep(e)}currentStep(){return this.api.CurrentStep()}cues(){return JSON.parse(this.api.Cues())}editState(){return JSON.parse(this.api.EditState())}unsavedFiles(){return JSON.parse(this.api.UnsavedFiles())}projectFiles(e){return JSON.parse(this.api.ProjectFiles(e))}markSaved(){this.api.MarkSaved()}useLicence(e){return JSON.parse(this.api.UseLicence(e,Date.now()))}grants(e){return this.api.Grants(e)}lampDetails(e,t){return JSON.parse(this.api.LampDetails(e,t))}moverControls(e,t){return JSON.parse(this.api.MoverControls(e,t))}lampMechanics(e){return JSON.parse(this.api.LampMechanics(e))}setMechanic(e,t,i){return this.api.SetMechanic(e,t,i)}setDiffusion(e,t){return this.api.SetDiffusion(e,t)}setFocusPoint(e,t){return t?this.api.SetFocusPoint(e,t[0],t[1],t[2]):this.api.ClearFocusPoint(e)}lampRevision(){return this.api.LampRevision()}lamps(){return JSON.parse(this.api.Lamps())}setMoverColour(e,t,i){return this.api.SetMoverColour(e,t,i)}aimMovers(e,t,i){return this.api.AimMovers(e,t,i[0],i[1],i[2])}setMoverAngles(e,t,i,r){return this.api.SetMoverAngles(e,t,i,r)}setMoverZoom(e,t,i){return this.api.SetMoverZoom(e,t,i)}trackMover(e,t,i){return this.api.TrackMover(e,t,i)}paperwork(e){return JSON.parse(this.api.Paperwork(e))}plan(e,t,i){const r=this.api.Plan(e,t,i);return this.interopBytes+=r.length*2,JSON.parse(r)}planPdf(e,t){const i=this.api.PlanPdf(e,t);return this.interopBytes+=i.length,i instanceof Uint8Array?i:Uint8Array.from(i)}notes(){return JSON.parse(this.api.Notes())}addNote(e){return this.api.AddNote(JSON.stringify(e))}setNoteDone(e,t){return this.api.SetNoteDone(e,t)}editNote(e,t,i,r){return this.api.EditNote(e,t,i,r)}deleteNote(e){return this.api.DeleteNote(e)}sightlines(e,t,i){const r=JSON.parse(this.api.Sightlines(e,t,i));return r.seats?r:null}sightlinesOverCues(e,t,i=!1){const r=JSON.parse(this.api.SightlinesOverCues(e,t,i));return r.problems?r:null}sightlinesDuring(e,t,i){const r=JSON.parse(this.api.SightlinesDuring(e,t,i));return r.seats?r:null}sightlinesAtFocus(e,t){const i=JSON.parse(this.api.SightlinesAtFocus(e,t));return i.points?i:null}blockingAt(e){const t=this.api.BlockingAt(e);return this.interopBytes+=t.length*2,JSON.parse(t)}addActor(e,t,i){return this.api.AddActor(JSON.stringify(e),t,i)}updateActor(e,t){return this.api.UpdateActor(e,JSON.stringify(t))}removeActor(e){return this.api.RemoveActor(e)}moveActor(e,t,i){return this.api.MoveActor(e,t,JSON.stringify(i))}trackActor(e,t){return this.api.TrackActor(e,t)}addPiece(e){return this.api.AddPiece(JSON.stringify(e))}updatePiece(e,t){return this.api.UpdatePiece(e,JSON.stringify(t))}removePiece(e){return this.api.RemovePiece(e)}setPieceInCue(e,t,i){return this.api.SetPieceInCue(e,t,i===null?-1:i?1:0)}setCurtainInCue(e,t,i,r=null){return this.api.SetCurtainInCue(e,t,i??-1,r??-1)}}const On=9,St={Level:0,Red:1,Green:2,Blue:3,DirX:4,DirY:5,DirZ:6,Field:7,Candela:8};function T_(n,e,t,i,r){const s=i*On;for(const y of[St.Level,St.Red,St.Green,St.Blue,St.Field,St.Candela])r[s+y]=n[s+y]+(e[s+y]-n[s+y])*t;const a=n[s+St.DirX],o=n[s+St.DirY],l=n[s+St.DirZ],c=e[s+St.DirX],u=e[s+St.DirY],d=e[s+St.DirZ],f=Math.max(-1,Math.min(1,a*c+o*u+l*d)),p=Math.acos(f);let _=1-t,x=t;if(p>1e-4&&Math.PI-p>.001){const y=Math.sin(p);_=Math.sin((1-t)*p)/y,x=Math.sin(t*p)/y}let v=a*_+c*x,m=o*_+u*x,w=l*_+d*x;Math.hypot(v,m,w)<1e-6&&(v=a,m=o,w=l);const M=Math.hypot(v,m,w)||1;r[s+St.DirX]=v/M,r[s+St.DirY]=m/M,r[s+St.DirZ]=w/M}class A_{constructor(e,t,i){this.looksAfter=e,this.fadeOf=t,this.cueCount=i,this.from=e(-1),this.to=this.from,this.mixed=new Float32Array(this.from.length)}step=-1;from;to;start=0;duration=0;mixed;goTo(e,t){this.from=Float32Array.from(this.looks(t)),this.step=Math.max(-1,Math.min(this.cueCount-1,e)),this.to=this.looksAfter(this.step),this.start=t,this.duration=this.step<0?0:this.fadeOf(this.step)*1e3}refresh(e){this.to=this.looksAfter(this.step),this.from=this.to,this.start=e,this.duration=0}fading(e){return e<this.start+this.duration}looks(e){if(!this.fading(e))return this.to;const t=Math.max(0,(e-this.start)/this.duration);this.mixed.length!==this.to.length&&(this.mixed=new Float32Array(this.to.length));for(let i=0;i<this.to.length/On;i++)T_(this.from,this.to,t,i,this.mixed);return this.mixed}levels(e){const t=this.looks(e),i=new Float32Array(t.length/On);for(let r=0;r<i.length;r++)i[r]=t[r*On+St.Level];return i}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ld="170",ks={ROTATE:0,DOLLY:1,PAN:2},Es={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},C_=0,lh=1,R_=2,sm=1,P_=2,Hi=3,qi=0,bn=1,di=2,br=0,Us=1,jc=2,ch=3,uh=4,D_=5,Br=100,L_=101,N_=102,k_=103,U_=104,I_=200,O_=201,F_=202,z_=203,$c=204,qc=205,B_=206,H_=207,V_=208,G_=209,W_=210,X_=211,j_=212,$_=213,q_=214,Yc=0,Kc=1,Zc=2,js=3,Jc=4,Qc=5,eu=6,tu=7,am=0,Y_=1,K_=2,yr=0,Z_=1,J_=2,Q_=3,e0=4,t0=5,n0=6,i0=7,om=300,$s=301,qs=302,nu=303,iu=304,Ml=306,ru=1e3,qr=1001,su=1002,un=1003,r0=1004,Ja=1005,Si=1006,zl=1007,Yr=1008,Yi=1009,lm=1010,cm=1011,ka=1012,cd=1013,Tr=1014,fi=1015,ns=1016,ud=1017,dd=1018,Ys=1020,um=35902,dm=1021,hm=1022,Qn=1023,fm=1024,pm=1025,Is=1026,Ks=1027,hd=1028,fd=1029,mm=1030,pd=1031,md=1033,ko=33776,Uo=33777,Io=33778,Oo=33779,au=35840,ou=35841,lu=35842,cu=35843,uu=36196,du=37492,hu=37496,fu=37808,pu=37809,mu=37810,vu=37811,gu=37812,_u=37813,xu=37814,bu=37815,yu=37816,Mu=37817,Su=37818,wu=37819,Eu=37820,Tu=37821,Fo=36492,Au=36494,Cu=36495,vm=36283,Ru=36284,Pu=36285,Du=36286,s0=3200,a0=3201,o0=0,l0=1,dr="",Fn="srgb",ea="srgb-linear",Sl="linear",Et="srgb",as=7680,dh=519,c0=512,u0=513,d0=514,gm=515,h0=516,f0=517,p0=518,m0=519,hh=35044,Ts="300 es",Xi=2e3,il=2001;class is{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let fh=1234567;const Os=Math.PI/180,Ua=180/Math.PI;function ta(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]).toLowerCase()}function $t(n,e,t){return Math.max(e,Math.min(t,n))}function vd(n,e){return(n%e+e)%e}function v0(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function g0(n,e,t){return n!==e?(t-n)/(e-n):0}function Sa(n,e,t){return(1-t)*n+t*e}function _0(n,e,t,i){return Sa(n,e,1-Math.exp(-t*i))}function x0(n,e=1){return e-Math.abs(vd(n,e*2)-e)}function b0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function y0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function M0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function S0(n,e){return n+Math.random()*(e-n)}function w0(n){return n*(.5-Math.random())}function E0(n){n!==void 0&&(fh=n);let e=fh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function T0(n){return n*Os}function A0(n){return n*Ua}function C0(n){return(n&n-1)===0&&n!==0}function R0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function P0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function D0(n,e,t,i,r){const s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),u=a((e+i)/2),d=s((e-i)/2),f=a((e-i)/2),p=s((i-e)/2),_=a((i-e)/2);switch(r){case"XYX":n.set(o*u,l*d,l*f,o*c);break;case"YZY":n.set(l*f,o*u,l*d,o*c);break;case"ZXZ":n.set(l*d,l*f,o*u,o*c);break;case"XZX":n.set(o*u,l*_,l*p,o*c);break;case"YXY":n.set(l*p,o*u,l*_,o*c);break;case"ZYZ":n.set(l*_,l*p,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ss(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function fn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const _m={DEG2RAD:Os,RAD2DEG:Ua,generateUUID:ta,clamp:$t,euclideanModulo:vd,mapLinear:v0,inverseLerp:g0,lerp:Sa,damp:_0,pingpong:x0,smoothstep:b0,smootherstep:y0,randInt:M0,randFloat:S0,randFloatSpread:w0,seededRandom:E0,degToRad:T0,radToDeg:A0,isPowerOfTwo:C0,ceilPowerOfTwo:R0,floorPowerOfTwo:P0,setQuaternionFromProperEuler:D0,normalize:fn,denormalize:Ss};class Ge{constructor(e=0,t=0){Ge.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos($t(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ct{constructor(e,t,i,r,s,a,o,l,c){ct.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],p=i[5],_=i[8],x=r[0],v=r[3],m=r[6],w=r[1],M=r[4],y=r[7],I=r[2],N=r[5],L=r[8];return s[0]=a*x+o*w+l*I,s[3]=a*v+o*M+l*N,s[6]=a*m+o*y+l*L,s[1]=c*x+u*w+d*I,s[4]=c*v+u*M+d*N,s[7]=c*m+u*y+d*L,s[2]=f*x+p*w+_*I,s[5]=f*v+p*M+_*N,s[8]=f*m+p*y+_*L,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,f=o*l-u*s,p=c*s-a*l,_=t*d+i*f+r*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return e[0]=d*x,e[1]=(r*c-u*i)*x,e[2]=(o*i-r*a)*x,e[3]=f*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Bl.makeScale(e,t)),this}rotate(e){return this.premultiply(Bl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Bl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Bl=new ct;function xm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function rl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function L0(){const n=rl("canvas");return n.style.display="block",n}const ph={};function ga(n){n in ph||(ph[n]=!0,console.warn(n))}function N0(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function k0(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function U0(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const gt={enabled:!0,workingColorSpace:ea,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Et&&(n.r=$i(n.r),n.g=$i(n.g),n.b=$i(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Et&&(n.r=Fs(n.r),n.g=Fs(n.g),n.b=Fs(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===dr?Sl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function $i(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Fs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const mh=[.64,.33,.3,.6,.15,.06],vh=[.2126,.7152,.0722],gh=[.3127,.329],_h=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xh=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);gt.define({[ea]:{primaries:mh,whitePoint:gh,transfer:Sl,toXYZ:_h,fromXYZ:xh,luminanceCoefficients:vh,workingColorSpaceConfig:{unpackColorSpace:Fn},outputColorSpaceConfig:{drawingBufferColorSpace:Fn}},[Fn]:{primaries:mh,whitePoint:gh,transfer:Et,toXYZ:_h,fromXYZ:xh,luminanceCoefficients:vh,outputColorSpaceConfig:{drawingBufferColorSpace:Fn}}});let os;class I0{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{os===void 0&&(os=rl("canvas")),os.width=e.width,os.height=e.height;const i=os.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=os}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=rl("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=$i(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor($i(t[i]/255)*255):t[i]=$i(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let O0=0;class bm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=ta(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Hl(r[a].image)):s.push(Hl(r[a]))}else s=Hl(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Hl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?I0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let F0=0;class yn extends is{constructor(e=yn.DEFAULT_IMAGE,t=yn.DEFAULT_MAPPING,i=qr,r=qr,s=Si,a=Yr,o=Qn,l=Yi,c=yn.DEFAULT_ANISOTROPY,u=dr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=ta(),this.name="",this.source=new bm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==om)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ru:e.x=e.x-Math.floor(e.x);break;case qr:e.x=e.x<0?0:1;break;case su:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ru:e.y=e.y-Math.floor(e.y);break;case qr:e.y=e.y<0?0:1;break;case su:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=om;yn.DEFAULT_ANISOTROPY=1;class Bt{constructor(e=0,t=0,i=0,r=1){Bt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],p=l[5],_=l[9],x=l[2],v=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-x)<.01&&Math.abs(_-v)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+x)<.1&&Math.abs(_+v)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,y=(p+1)/2,I=(m+1)/2,N=(u+f)/4,L=(d+x)/4,P=(_+v)/4;return M>y&&M>I?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=N/i,s=L/i):y>I?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=N/r,s=P/r):I<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(I),i=L/s,r=P/s),this.set(i,r,s,t),this}let w=Math.sqrt((v-_)*(v-_)+(d-x)*(d-x)+(f-u)*(f-u));return Math.abs(w)<.001&&(w=1),this.x=(v-_)/w,this.y=(d-x)/w,this.z=(f-u)/w,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class z0 extends is{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Bt(0,0,e,t),this.scissorTest=!1,this.viewport=new Bt(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new yn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new bm(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ti extends z0{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class ym extends yn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class B0 extends yn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ar{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3];const f=s[a+0],p=s[a+1],_=s[a+2],x=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=_,e[t+3]=x;return}if(d!==x||l!==f||c!==p||u!==_){let v=1-o;const m=l*f+c*p+u*_+d*x,w=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){const I=Math.sqrt(M),N=Math.atan2(I,m*w);v=Math.sin(v*N)/I,o=Math.sin(o*N)/I}const y=o*w;if(l=l*v+f*y,c=c*v+p*y,u=u*v+_*y,d=d*v+x*y,v===1-o){const I=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=I,c*=I,u*=I,d*=I}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[a],f=s[a+1],p=s[a+2],_=s[a+3];return e[t]=o*_+u*d+l*p-c*f,e[t+1]=l*_+u*f+c*d-o*p,e[t+2]=c*_+u*p+o*f-l*d,e[t+3]=u*_-o*d-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),d=o(s/2),f=l(i/2),p=l(r/2),_=l(s/2);switch(a){case"XYZ":this._x=f*u*d+c*p*_,this._y=c*p*d-f*u*_,this._z=c*u*_+f*p*d,this._w=c*u*d-f*p*_;break;case"YXZ":this._x=f*u*d+c*p*_,this._y=c*p*d-f*u*_,this._z=c*u*_-f*p*d,this._w=c*u*d+f*p*_;break;case"ZXY":this._x=f*u*d-c*p*_,this._y=c*p*d+f*u*_,this._z=c*u*_+f*p*d,this._w=c*u*d-f*p*_;break;case"ZYX":this._x=f*u*d-c*p*_,this._y=c*p*d+f*u*_,this._z=c*u*_-f*p*d,this._w=c*u*d+f*p*_;break;case"YZX":this._x=f*u*d+c*p*_,this._y=c*p*d+f*u*_,this._z=c*u*_-f*p*d,this._w=c*u*d-f*p*_;break;case"XZY":this._x=f*u*d-c*p*_,this._y=c*p*d-f*u*_,this._z=c*u*_+f*p*d,this._w=c*u*d+f*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=i+o+d;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(i>o&&i>d){const p=2*Math.sqrt(1+i-o-d);this._w=(u-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>d){const p=2*Math.sqrt(1+o-i-d);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+d-i-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($t(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),d=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=a*d+this._w*f,this._x=i*d+this._x*f,this._y=r*d+this._y*f,this._z=s*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(e=0,t=0,i=0){z.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*t-s*r),d=2*(s*i-a*t);return this.x=t+l*c+a*d-o*u,this.y=i+l*u+o*c-s*d,this.z=r+l*d+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Vl.copy(this).projectOnVector(e),this.sub(Vl)}reflect(e){return this.sub(Vl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos($t(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Vl=new z,bh=new Ar;class Mi{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,oi):oi.fromBufferAttribute(s,a),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qa.copy(i.boundingBox)),Qa.applyMatrix4(e.matrixWorld),this.union(Qa)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(la),eo.subVectors(this.max,la),ls.subVectors(e.a,la),cs.subVectors(e.b,la),us.subVectors(e.c,la),ir.subVectors(cs,ls),rr.subVectors(us,cs),Dr.subVectors(ls,us);let t=[0,-ir.z,ir.y,0,-rr.z,rr.y,0,-Dr.z,Dr.y,ir.z,0,-ir.x,rr.z,0,-rr.x,Dr.z,0,-Dr.x,-ir.y,ir.x,0,-rr.y,rr.x,0,-Dr.y,Dr.x,0];return!Gl(t,ls,cs,us,eo)||(t=[1,0,0,0,1,0,0,0,1],!Gl(t,ls,cs,us,eo))?!1:(to.crossVectors(ir,rr),t=[to.x,to.y,to.z],Gl(t,ls,cs,us,eo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ui=[new z,new z,new z,new z,new z,new z,new z,new z],oi=new z,Qa=new Mi,ls=new z,cs=new z,us=new z,ir=new z,rr=new z,Dr=new z,la=new z,eo=new z,to=new z,Lr=new z;function Gl(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Lr.fromArray(n,s);const o=r.x*Math.abs(Lr.x)+r.y*Math.abs(Lr.y)+r.z*Math.abs(Lr.z),l=e.dot(Lr),c=t.dot(Lr),u=i.dot(Lr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const H0=new Mi,ca=new z,Wl=new z;class wl{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):H0.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ca.subVectors(e,this.center);const t=ca.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ca,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ca.copy(e.center).add(Wl)),this.expandByPoint(ca.copy(e.center).sub(Wl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ii=new z,Xl=new z,no=new z,sr=new z,jl=new z,io=new z,$l=new z;class El{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Xl.copy(e).add(t).multiplyScalar(.5),no.copy(t).sub(e).normalize(),sr.copy(this.origin).sub(Xl);const s=e.distanceTo(t)*.5,a=-this.direction.dot(no),o=sr.dot(this.direction),l=-sr.dot(no),c=sr.lengthSq(),u=Math.abs(1-a*a);let d,f,p,_;if(u>0)if(d=a*l-o,f=a*o-l,_=s*u,d>=0)if(f>=-_)if(f<=_){const x=1/u;d*=x,f*=x,p=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=s,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f<=-_?(d=Math.max(0,-(-a*s+o)),f=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+f*(f+2*l)+c):f<=_?(d=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(d=Math.max(0,-(a*s+o)),f=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+f*(f+2*l)+c);else f=a>0?-s:s,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Xl).addScaledVector(no,f),p}intersectSphere(e,t){Ii.subVectors(e.center,this.origin);const i=Ii.dot(this.direction),r=Ii.dot(Ii)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,i,r,s){jl.subVectors(t,e),io.subVectors(i,e),$l.crossVectors(jl,io);let a=this.direction.dot($l),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;sr.subVectors(this.origin,e);const l=o*this.direction.dot(io.crossVectors(sr,io));if(l<0)return null;const c=o*this.direction.dot(jl.cross(sr));if(c<0||l+c>a)return null;const u=-o*sr.dot($l);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Pt{constructor(e,t,i,r,s,a,o,l,c,u,d,f,p,_,x,v){Pt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,u,d,f,p,_,x,v)}set(e,t,i,r,s,a,o,l,c,u,d,f,p,_,x,v){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=f,m[3]=p,m[7]=_,m[11]=x,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/ds.setFromMatrixColumn(e,0).length(),s=1/ds.setFromMatrixColumn(e,1).length(),a=1/ds.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const f=a*u,p=a*d,_=o*u,x=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=p+_*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=_+p*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*u,p=l*d,_=c*u,x=c*d;t[0]=f+x*o,t[4]=_*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=p*o-_,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*u,p=l*d,_=c*u,x=c*d;t[0]=f-x*o,t[4]=-a*d,t[8]=_+p*o,t[1]=p+_*o,t[5]=a*u,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*u,p=a*d,_=o*u,x=o*d;t[0]=l*u,t[4]=_*c-p,t[8]=f*c+x,t[1]=l*d,t[5]=x*c+f,t[9]=p*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,p=a*c,_=o*l,x=o*c;t[0]=l*u,t[4]=x-f*d,t[8]=_*d+p,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*d+_,t[10]=f-x*d}else if(e.order==="XZY"){const f=a*l,p=a*c,_=o*l,x=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+x,t[5]=a*u,t[9]=p*d-_,t[2]=_*d-p,t[6]=o*u,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(V0,e,G0)}lookAt(e,t,i){const r=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),ar.crossVectors(i,Ln),ar.lengthSq()===0&&(Math.abs(i.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),ar.crossVectors(i,Ln)),ar.normalize(),ro.crossVectors(Ln,ar),r[0]=ar.x,r[4]=ro.x,r[8]=Ln.x,r[1]=ar.y,r[5]=ro.y,r[9]=Ln.y,r[2]=ar.z,r[6]=ro.z,r[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],p=i[13],_=i[2],x=i[6],v=i[10],m=i[14],w=i[3],M=i[7],y=i[11],I=i[15],N=r[0],L=r[4],P=r[8],S=r[12],b=r[1],C=r[5],H=r[9],B=r[13],k=r[2],O=r[6],G=r[10],Z=r[14],W=r[3],de=r[7],ue=r[11],V=r[15];return s[0]=a*N+o*b+l*k+c*W,s[4]=a*L+o*C+l*O+c*de,s[8]=a*P+o*H+l*G+c*ue,s[12]=a*S+o*B+l*Z+c*V,s[1]=u*N+d*b+f*k+p*W,s[5]=u*L+d*C+f*O+p*de,s[9]=u*P+d*H+f*G+p*ue,s[13]=u*S+d*B+f*Z+p*V,s[2]=_*N+x*b+v*k+m*W,s[6]=_*L+x*C+v*O+m*de,s[10]=_*P+x*H+v*G+m*ue,s[14]=_*S+x*B+v*Z+m*V,s[3]=w*N+M*b+y*k+I*W,s[7]=w*L+M*C+y*O+I*de,s[11]=w*P+M*H+y*G+I*ue,s[15]=w*S+M*B+y*Z+I*V,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],p=e[14],_=e[3],x=e[7],v=e[11],m=e[15];return _*(+s*l*d-r*c*d-s*o*f+i*c*f+r*o*p-i*l*p)+x*(+t*l*p-t*c*f+s*a*f-r*a*p+r*c*u-s*l*u)+v*(+t*c*d-t*o*p-s*a*d+i*a*p+s*o*u-i*c*u)+m*(-r*o*u-t*l*d+t*o*f+r*a*d-i*a*f+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],p=e[11],_=e[12],x=e[13],v=e[14],m=e[15],w=d*v*c-x*f*c+x*l*p-o*v*p-d*l*m+o*f*m,M=_*f*c-u*v*c-_*l*p+a*v*p+u*l*m-a*f*m,y=u*x*c-_*d*c+_*o*p-a*x*p-u*o*m+a*d*m,I=_*d*l-u*x*l-_*o*f+a*x*f+u*o*v-a*d*v,N=t*w+i*M+r*y+s*I;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/N;return e[0]=w*L,e[1]=(x*f*s-d*v*s-x*r*p+i*v*p+d*r*m-i*f*m)*L,e[2]=(o*v*s-x*l*s+x*r*c-i*v*c-o*r*m+i*l*m)*L,e[3]=(d*l*s-o*f*s-d*r*c+i*f*c+o*r*p-i*l*p)*L,e[4]=M*L,e[5]=(u*v*s-_*f*s+_*r*p-t*v*p-u*r*m+t*f*m)*L,e[6]=(_*l*s-a*v*s-_*r*c+t*v*c+a*r*m-t*l*m)*L,e[7]=(a*f*s-u*l*s+u*r*c-t*f*c-a*r*p+t*l*p)*L,e[8]=y*L,e[9]=(_*d*s-u*x*s-_*i*p+t*x*p+u*i*m-t*d*m)*L,e[10]=(a*x*s-_*o*s+_*i*c-t*x*c-a*i*m+t*o*m)*L,e[11]=(u*o*s-a*d*s-u*i*c+t*d*c+a*i*p-t*o*p)*L,e[12]=I*L,e[13]=(u*x*r-_*d*r+_*i*f-t*x*f-u*i*v+t*d*v)*L,e[14]=(_*o*r-a*x*r-_*i*l+t*x*l+a*i*v-t*o*v)*L,e[15]=(a*d*r-u*o*r+u*i*l-t*d*l-a*i*f+t*o*f)*L,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,d=o+o,f=s*c,p=s*u,_=s*d,x=a*u,v=a*d,m=o*d,w=l*c,M=l*u,y=l*d,I=i.x,N=i.y,L=i.z;return r[0]=(1-(x+m))*I,r[1]=(p+y)*I,r[2]=(_-M)*I,r[3]=0,r[4]=(p-y)*N,r[5]=(1-(f+m))*N,r[6]=(v+w)*N,r[7]=0,r[8]=(_+M)*L,r[9]=(v-w)*L,r[10]=(1-(f+x))*L,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=ds.set(r[0],r[1],r[2]).length();const a=ds.set(r[4],r[5],r[6]).length(),o=ds.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],li.copy(this);const c=1/s,u=1/a,d=1/o;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=u,li.elements[5]*=u,li.elements[6]*=u,li.elements[8]*=d,li.elements[9]*=d,li.elements[10]*=d,t.setFromRotationMatrix(li),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=Xi){const l=this.elements,c=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),f=(i+r)/(i-r);let p,_;if(o===Xi)p=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===il)p=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Xi){const l=this.elements,c=1/(t-e),u=1/(i-r),d=1/(a-s),f=(t+e)*c,p=(i+r)*u;let _,x;if(o===Xi)_=(a+s)*d,x=-2*d;else if(o===il)_=s*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ds=new z,li=new Pt,V0=new z(0,0,0),G0=new z(1,1,1),ar=new z,ro=new z,Ln=new z,yh=new Pt,Mh=new Ar;class Ki{constructor(e=0,t=0,i=0,r=Ki.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],d=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin($t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-$t(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return yh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mh.setFromEuler(this),this.setFromQuaternion(Mh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ki.DEFAULT_ORDER="XYZ";class gd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let W0=0;const Sh=new z,hs=new Ar,Oi=new Pt,so=new z,ua=new z,X0=new z,j0=new Ar,wh=new z(1,0,0),Eh=new z(0,1,0),Th=new z(0,0,1),Ah={type:"added"},$0={type:"removed"},fs={type:"childadded",child:null},ql={type:"childremoved",child:null};class Pn extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=ta(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pn.DEFAULT_UP.clone();const e=new z,t=new Ki,i=new Ar,r=new z(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Pt},normalMatrix:{value:new ct}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=Pn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hs.setFromAxisAngle(e,t),this.quaternion.multiply(hs),this}rotateOnWorldAxis(e,t){return hs.setFromAxisAngle(e,t),this.quaternion.premultiply(hs),this}rotateX(e){return this.rotateOnAxis(wh,e)}rotateY(e){return this.rotateOnAxis(Eh,e)}rotateZ(e){return this.rotateOnAxis(Th,e)}translateOnAxis(e,t){return Sh.copy(e).applyQuaternion(this.quaternion),this.position.add(Sh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wh,e)}translateY(e){return this.translateOnAxis(Eh,e)}translateZ(e){return this.translateOnAxis(Th,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?so.copy(e):so.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(ua,so,this.up):Oi.lookAt(so,ua,this.up),this.quaternion.setFromRotationMatrix(Oi),r&&(Oi.extractRotation(r.matrixWorld),hs.setFromRotationMatrix(Oi),this.quaternion.premultiply(hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ah),fs.child=e,this.dispatchEvent(fs),fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($0),ql.child=e,this.dispatchEvent(ql),ql.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ah),fs.child=e,this.dispatchEvent(fs),fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,e,X0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,j0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),f=a(e.skeletons),p=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=r,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Pn.DEFAULT_UP=new z(0,1,0);Pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ci=new z,Fi=new z,Yl=new z,zi=new z,ps=new z,ms=new z,Ch=new z,Kl=new z,Zl=new z,Jl=new z,Ql=new Bt,ec=new Bt,tc=new Bt;class Kn{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ci.subVectors(e,t),r.cross(ci);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){ci.subVectors(r,t),Fi.subVectors(i,t),Yl.subVectors(e,t);const a=ci.dot(ci),o=ci.dot(Fi),l=ci.dot(Yl),c=Fi.dot(Fi),u=Fi.dot(Yl),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;const f=1/d,p=(c*l-o*u)*f,_=(a*u-o*l)*f;return s.set(1-p-_,_,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,zi.x),l.addScaledVector(a,zi.y),l.addScaledVector(o,zi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return Ql.setScalar(0),ec.setScalar(0),tc.setScalar(0),Ql.fromBufferAttribute(e,t),ec.fromBufferAttribute(e,i),tc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ql,s.x),a.addScaledVector(ec,s.y),a.addScaledVector(tc,s.z),a}static isFrontFacing(e,t,i,r){return ci.subVectors(i,t),Fi.subVectors(e,t),ci.cross(Fi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ci.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),ci.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Kn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Kn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Kn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Kn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Kn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;ps.subVectors(r,i),ms.subVectors(s,i),Kl.subVectors(e,i);const l=ps.dot(Kl),c=ms.dot(Kl);if(l<=0&&c<=0)return t.copy(i);Zl.subVectors(e,r);const u=ps.dot(Zl),d=ms.dot(Zl);if(u>=0&&d<=u)return t.copy(r);const f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(ps,a);Jl.subVectors(e,s);const p=ps.dot(Jl),_=ms.dot(Jl);if(_>=0&&p<=_)return t.copy(s);const x=p*c-l*_;if(x<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(i).addScaledVector(ms,o);const v=u*_-p*d;if(v<=0&&d-u>=0&&p-_>=0)return Ch.subVectors(s,r),o=(d-u)/(d-u+(p-_)),t.copy(r).addScaledVector(Ch,o);const m=1/(v+x+f);return a=x*m,o=f*m,t.copy(i).addScaledVector(ps,a).addScaledVector(ms,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Mm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},or={h:0,s:0,l:0},ao={h:0,s:0,l:0};function nc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class mt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=gt.workingColorSpace){return this.r=e,this.g=t,this.b=i,gt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=gt.workingColorSpace){if(e=vd(e,1),t=$t(t,0,1),i=$t(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=nc(a,s,e+1/3),this.g=nc(a,s,e),this.b=nc(a,s,e-1/3)}return gt.toWorkingColorSpace(this,r),this}setStyle(e,t=Fn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Fn){const i=Mm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=Fs(e.r),this.g=Fs(e.g),this.b=Fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Fn){return gt.fromWorkingColorSpace(an.copy(this),e),Math.round($t(an.r*255,0,255))*65536+Math.round($t(an.g*255,0,255))*256+Math.round($t(an.b*255,0,255))}getHexString(e=Fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.fromWorkingColorSpace(an.copy(this),t);const i=an.r,r=an.g,s=an.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=gt.workingColorSpace){return gt.fromWorkingColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=Fn){gt.fromWorkingColorSpace(an.copy(this),e);const t=an.r,i=an.g,r=an.b;return e!==Fn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(or),this.setHSL(or.h+e,or.s+t,or.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(or),e.getHSL(ao);const i=Sa(or.h,ao.h,t),r=Sa(or.s,ao.s,t),s=Sa(or.l,ao.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const an=new mt;mt.NAMES=Mm;let q0=0;class Ga extends is{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=ta(),this.name="",this.blending=Us,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$c,this.blendDst=qc,this.blendEquation=Br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=as,this.stencilZFail=as,this.stencilZPass=as,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(i.blending=this.blending),this.side!==qi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==$c&&(i.blendSrc=this.blendSrc),this.blendDst!==qc&&(i.blendDst=this.blendDst),this.blendEquation!==Br&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==js&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==as&&(i.stencilFail=this.stencilFail),this.stencilZFail!==as&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==as&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class _d extends Ga{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.combine=am,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ht=new z,oo=new Ge;class Mn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=hh,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix3(e),this.setXY(t,oo.x,oo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ss(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=fn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ss(t,this.array)),t}setX(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ss(t,this.array)),t}setY(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ss(t,this.array)),t}setZ(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ss(t,this.array)),t}setW(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),i=fn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),i=fn(i,this.array),r=fn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),i=fn(i,this.array),r=fn(r,this.array),s=fn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==hh&&(e.usage=this.usage),e}}class Sm extends Mn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class wm extends Mn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class tn extends Mn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Y0=0;const Wn=new Pt,ic=new Pn,vs=new z,Nn=new Mi,da=new Mi,Jt=new z;class dn extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=ta(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xm(e)?wm:Sm)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new ct().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,i){return Wn.makeTranslation(e,t,i),this.applyMatrix4(Wn),this}scale(e,t,i){return Wn.makeScale(e,t,i),this.applyMatrix4(Wn),this}lookAt(e){return ic.lookAt(e),ic.updateMatrix(),this.applyMatrix4(ic.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tn(i,3))}else{for(let i=0,r=t.count;i<r;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Nn.setFromBufferAttribute(s),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];da.setFromBufferAttribute(o),this.morphTargetsRelative?(Jt.addVectors(Nn.min,da.min),Nn.expandByPoint(Jt),Jt.addVectors(Nn.max,da.max),Nn.expandByPoint(Jt)):(Nn.expandByPoint(da.min),Nn.expandByPoint(da.max))}Nn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Jt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Jt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Jt.fromBufferAttribute(o,c),l&&(vs.fromBufferAttribute(e,c),Jt.add(vs)),r=Math.max(r,i.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<i.count;P++)o[P]=new z,l[P]=new z;const c=new z,u=new z,d=new z,f=new Ge,p=new Ge,_=new Ge,x=new z,v=new z;function m(P,S,b){c.fromBufferAttribute(i,P),u.fromBufferAttribute(i,S),d.fromBufferAttribute(i,b),f.fromBufferAttribute(s,P),p.fromBufferAttribute(s,S),_.fromBufferAttribute(s,b),u.sub(c),d.sub(c),p.sub(f),_.sub(f);const C=1/(p.x*_.y-_.x*p.y);isFinite(C)&&(x.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(C),v.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(C),o[P].add(x),o[S].add(x),o[b].add(x),l[P].add(v),l[S].add(v),l[b].add(v))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let P=0,S=w.length;P<S;++P){const b=w[P],C=b.start,H=b.count;for(let B=C,k=C+H;B<k;B+=3)m(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const M=new z,y=new z,I=new z,N=new z;function L(P){I.fromBufferAttribute(r,P),N.copy(I);const S=o[P];M.copy(S),M.sub(I.multiplyScalar(I.dot(S))).normalize(),y.crossVectors(N,S);const C=y.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,C)}for(let P=0,S=w.length;P<S;++P){const b=w[P],C=b.start,H=b.count;for(let B=C,k=C+H;B<k;B+=3)L(e.getX(B+0)),L(e.getX(B+1)),L(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Mn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const r=new z,s=new z,a=new z,o=new z,l=new z,c=new z,u=new z,d=new z;if(e)for(let f=0,p=e.count;f<p;f+=3){const _=e.getX(f+0),x=e.getX(f+1),v=e.getX(f+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,v),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,v),o.add(u),l.add(u),c.add(u),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u);let p=0,_=0;for(let x=0,v=l.length;x<v;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*u;for(let m=0;m<u;m++)f[_++]=c[p++]}return new Mn(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new dn,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,d=c.length;u<d;u++){const f=c[u],p=e(f,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){const p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],d=s[c];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Rh=new Pt,Nr=new El,lo=new wl,Ph=new z,co=new z,uo=new z,ho=new z,rc=new z,fo=new z,Dh=new z,po=new z;class Gt extends Pn{constructor(e=new dn,t=new _d){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){fo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],d=s[l];u!==0&&(rc.fromBufferAttribute(d,e),a?fo.addScaledVector(rc,u):fo.addScaledVector(rc.sub(t),u))}t.add(fo)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),lo.copy(i.boundingSphere),lo.applyMatrix4(s),Nr.copy(e.ray).recast(e.near),!(lo.containsPoint(Nr.origin)===!1&&(Nr.intersectSphere(lo,Ph)===null||Nr.origin.distanceToSquared(Ph)>(e.far-e.near)**2))&&(Rh.copy(s).invert(),Nr.copy(e.ray).applyMatrix4(Rh),!(i.boundingBox!==null&&Nr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Nr)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,x=f.length;_<x;_++){const v=f[_],m=a[v.materialIndex],w=Math.max(v.start,p.start),M=Math.min(o.count,Math.min(v.start+v.count,p.start+p.count));for(let y=w,I=M;y<I;y+=3){const N=o.getX(y),L=o.getX(y+1),P=o.getX(y+2);r=mo(this,m,e,i,c,u,d,N,L,P),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const _=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let v=_,m=x;v<m;v+=3){const w=o.getX(v),M=o.getX(v+1),y=o.getX(v+2);r=mo(this,a,e,i,c,u,d,w,M,y),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,x=f.length;_<x;_++){const v=f[_],m=a[v.materialIndex],w=Math.max(v.start,p.start),M=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let y=w,I=M;y<I;y+=3){const N=y,L=y+1,P=y+2;r=mo(this,m,e,i,c,u,d,N,L,P),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const _=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let v=_,m=x;v<m;v+=3){const w=v,M=v+1,y=v+2;r=mo(this,a,e,i,c,u,d,w,M,y),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}}function K0(n,e,t,i,r,s,a,o){let l;if(e.side===bn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===qi,o),l===null)return null;po.copy(o),po.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(po);return c<t.near||c>t.far?null:{distance:c,point:po.clone(),object:n}}function mo(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,co),n.getVertexPosition(l,uo),n.getVertexPosition(c,ho);const u=K0(n,e,t,i,co,uo,ho,Dh);if(u){const d=new z;Kn.getBarycoord(Dh,co,uo,ho,d),r&&(u.uv=Kn.getInterpolatedAttribute(r,o,l,c,d,new Ge)),s&&(u.uv1=Kn.getInterpolatedAttribute(s,o,l,c,d,new Ge)),a&&(u.normal=Kn.getInterpolatedAttribute(a,o,l,c,d,new z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new z,materialIndex:0};Kn.getNormal(co,uo,ho,f.normal),u.face=f,u.barycoord=d}return u}class ei extends dn{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],d=[];let f=0,p=0;_("z","y","x",-1,-1,i,t,e,a,s,0),_("z","y","x",1,-1,i,t,-e,a,s,1),_("x","z","y",1,1,e,i,t,r,a,2),_("x","z","y",1,-1,e,i,-t,r,a,3),_("x","y","z",1,-1,e,t,i,r,s,4),_("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new tn(c,3)),this.setAttribute("normal",new tn(u,3)),this.setAttribute("uv",new tn(d,2));function _(x,v,m,w,M,y,I,N,L,P,S){const b=y/L,C=I/P,H=y/2,B=I/2,k=N/2,O=L+1,G=P+1;let Z=0,W=0;const de=new z;for(let ue=0;ue<G;ue++){const V=ue*C-B;for(let te=0;te<O;te++){const Te=te*b-H;de[x]=Te*w,de[v]=V*M,de[m]=k,c.push(de.x,de.y,de.z),de[x]=0,de[v]=0,de[m]=N>0?1:-1,u.push(de.x,de.y,de.z),d.push(te/L),d.push(1-ue/P),Z+=1}}for(let ue=0;ue<P;ue++)for(let V=0;V<L;V++){const te=f+V+O*ue,Te=f+V+O*(ue+1),ee=f+(V+1)+O*(ue+1),oe=f+(V+1)+O*ue;l.push(te,Te,oe),l.push(Te,ee,oe),W+=6}o.addGroup(p,W,S),p+=W,f+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ei(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Zs(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function pn(n){const e={};for(let t=0;t<n.length;t++){const i=Zs(n[t]);for(const r in i)e[r]=i[r]}return e}function Z0(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Em(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}const J0={clone:Zs,merge:pn};var Q0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ex=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ti extends Ga{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Q0,this.fragmentShader=ex,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zs(e.uniforms),this.uniformsGroups=Z0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Tm extends Pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=Xi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const lr=new z,Lh=new Ge,Nh=new Ge;class An extends Tm{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ua*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Os*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ua*2*Math.atan(Math.tan(Os*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(lr.x,lr.y).multiplyScalar(-e/lr.z),lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(lr.x,lr.y).multiplyScalar(-e/lr.z)}getViewSize(e,t){return this.getViewBounds(e,Lh,Nh),t.subVectors(Nh,Lh)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Os*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const gs=-90,_s=1;class tx extends Pn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new An(gs,_s,e,t);r.layers=this.layers,this.add(r);const s=new An(gs,_s,e,t);s.layers=this.layers,this.add(s);const a=new An(gs,_s,e,t);a.layers=this.layers,this.add(a);const o=new An(gs,_s,e,t);o.layers=this.layers,this.add(o);const l=new An(gs,_s,e,t);l.layers=this.layers,this.add(l);const c=new An(gs,_s,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Xi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===il)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(d,f,p),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class Am extends yn{constructor(e,t,i,r,s,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:$s,super(e,t,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class nx extends Ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Am(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Si}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ei(5,5,5),s=new ti({name:"CubemapFromEquirect",uniforms:Zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bn,blending:br});s.uniforms.tEquirect.value=t;const a=new Gt(r,s),o=t.minFilter;return t.minFilter===Yr&&(t.minFilter=Si),new tx(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}const sc=new z,ix=new z,rx=new ct;class xi{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=sc.subVectors(i,t).cross(ix.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(sc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||rx.getNormalMatrix(e),r=this.coplanarPoint(sc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const kr=new wl,vo=new z;class xd{constructor(e=new xi,t=new xi,i=new xi,r=new xi,s=new xi,a=new xi){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Xi){const i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],u=r[5],d=r[6],f=r[7],p=r[8],_=r[9],x=r[10],v=r[11],m=r[12],w=r[13],M=r[14],y=r[15];if(i[0].setComponents(l-s,f-c,v-p,y-m).normalize(),i[1].setComponents(l+s,f+c,v+p,y+m).normalize(),i[2].setComponents(l+a,f+u,v+_,y+w).normalize(),i[3].setComponents(l-a,f-u,v-_,y-w).normalize(),i[4].setComponents(l-o,f-d,v-x,y-M).normalize(),t===Xi)i[5].setComponents(l+o,f+d,v+x,y+M).normalize();else if(t===il)i[5].setComponents(o,d,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),kr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),kr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(kr)}intersectsSprite(e){return kr.center.set(0,0,0),kr.radius=.7071067811865476,kr.applyMatrix4(e.matrixWorld),this.intersectsSphere(kr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(vo.x=r.normal.x>0?e.max.x:e.min.x,vo.y=r.normal.y>0?e.max.y:e.min.y,vo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(vo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Cm(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function sx(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const u=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,u);else{d.sort((p,_)=>p.start-_.start);let f=0;for(let p=1;p<d.length;p++){const _=d[f],x=d[p];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++f,d[f]=x)}d.length=f+1;for(let p=0,_=d.length;p<_;p++){const x=d[p];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}class Wa extends dn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,d=e/o,f=t/l,p=[],_=[],x=[],v=[];for(let m=0;m<u;m++){const w=m*f-a;for(let M=0;M<c;M++){const y=M*d-s;_.push(y,-w,0),x.push(0,0,1),v.push(M/o),v.push(1-m/l)}}for(let m=0;m<l;m++)for(let w=0;w<o;w++){const M=w+c*m,y=w+c*(m+1),I=w+1+c*(m+1),N=w+1+c*m;p.push(M,y,N),p.push(y,I,N)}this.setIndex(p),this.setAttribute("position",new tn(_,3)),this.setAttribute("normal",new tn(x,3)),this.setAttribute("uv",new tn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wa(e.width,e.height,e.widthSegments,e.heightSegments)}}var ax=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ox=`#ifdef USE_ALPHAHASH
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
#endif`,lx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ux=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hx=`#ifdef USE_AOMAP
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
#endif`,fx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,px=`#ifdef USE_BATCHING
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
#endif`,mx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_x=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xx=`#ifdef USE_IRIDESCENCE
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
#endif`,bx=`#ifdef USE_BUMPMAP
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
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ex=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ax=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Rx=`#define PI 3.141592653589793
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
} // validated`,Px=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Dx=`vec3 transformedNormal = objectNormal;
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
#endif`,Lx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ux=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ix="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ox=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fx=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bx=`#ifdef USE_ENVMAP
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
#endif`,Hx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vx=`#ifdef USE_ENVMAP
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
#endif`,Gx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$x=`#ifdef USE_GRADIENTMAP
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
}`,qx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zx=`uniform bool receiveShadow;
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
#endif`,Jx=`#ifdef USE_ENVMAP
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
#endif`,Qx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ib=`PhysicalMaterial material;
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
#endif`,rb=`struct PhysicalMaterial {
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
}`,sb=`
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
#endif`,ab=`#if defined( RE_IndirectDiffuse )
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
#endif`,ob=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cb=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ub=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,db=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mb=`#if defined( USE_POINTS_UV )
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
#endif`,vb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_b=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yb=`#ifdef USE_MORPHTARGETS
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
#endif`,Mb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Eb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ab=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cb=`#ifdef USE_NORMALMAP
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
#endif`,Rb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Db=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ub=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ib=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ob=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wb=`float getShadowMask() {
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
}`,Xb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jb=`#ifdef USE_SKINNING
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
#endif`,$b=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qb=`#ifdef USE_SKINNING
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
#endif`,Yb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qb=`#ifdef USE_TRANSMISSION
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
#endif`,ey=`#ifdef USE_TRANSMISSION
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
#endif`,ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ry=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const sy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ay=`uniform sampler2D t2D;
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
}`,oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ly=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dy=`#include <common>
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
}`,hy=`#if DEPTH_PACKING == 3200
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
}`,fy=`#define DISTANCE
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
}`,py=`#define DISTANCE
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
}`,my=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gy=`uniform float scale;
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
}`,_y=`uniform vec3 diffuse;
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
}`,xy=`#include <common>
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
}`,by=`uniform vec3 diffuse;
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
}`,yy=`#define LAMBERT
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
}`,My=`#define LAMBERT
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
}`,Sy=`#define MATCAP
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
}`,wy=`#define MATCAP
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
}`,Ey=`#define NORMAL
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
}`,Ty=`#define NORMAL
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
}`,Ay=`#define PHONG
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
}`,Cy=`#define PHONG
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
}`,Ry=`#define STANDARD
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
}`,Py=`#define STANDARD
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
}`,Dy=`#define TOON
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
}`,Ly=`#define TOON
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
}`,Ny=`uniform float size;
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
}`,ky=`uniform vec3 diffuse;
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
}`,Uy=`#include <common>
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
}`,Iy=`uniform vec3 color;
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
}`,Oy=`uniform float rotation;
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
}`,Fy=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:ax,alphahash_pars_fragment:ox,alphamap_fragment:lx,alphamap_pars_fragment:cx,alphatest_fragment:ux,alphatest_pars_fragment:dx,aomap_fragment:hx,aomap_pars_fragment:fx,batching_pars_vertex:px,batching_vertex:mx,begin_vertex:vx,beginnormal_vertex:gx,bsdfs:_x,iridescence_fragment:xx,bumpmap_pars_fragment:bx,clipping_planes_fragment:yx,clipping_planes_pars_fragment:Mx,clipping_planes_pars_vertex:Sx,clipping_planes_vertex:wx,color_fragment:Ex,color_pars_fragment:Tx,color_pars_vertex:Ax,color_vertex:Cx,common:Rx,cube_uv_reflection_fragment:Px,defaultnormal_vertex:Dx,displacementmap_pars_vertex:Lx,displacementmap_vertex:Nx,emissivemap_fragment:kx,emissivemap_pars_fragment:Ux,colorspace_fragment:Ix,colorspace_pars_fragment:Ox,envmap_fragment:Fx,envmap_common_pars_fragment:zx,envmap_pars_fragment:Bx,envmap_pars_vertex:Hx,envmap_physical_pars_fragment:Jx,envmap_vertex:Vx,fog_vertex:Gx,fog_pars_vertex:Wx,fog_fragment:Xx,fog_pars_fragment:jx,gradientmap_pars_fragment:$x,lightmap_pars_fragment:qx,lights_lambert_fragment:Yx,lights_lambert_pars_fragment:Kx,lights_pars_begin:Zx,lights_toon_fragment:Qx,lights_toon_pars_fragment:eb,lights_phong_fragment:tb,lights_phong_pars_fragment:nb,lights_physical_fragment:ib,lights_physical_pars_fragment:rb,lights_fragment_begin:sb,lights_fragment_maps:ab,lights_fragment_end:ob,logdepthbuf_fragment:lb,logdepthbuf_pars_fragment:cb,logdepthbuf_pars_vertex:ub,logdepthbuf_vertex:db,map_fragment:hb,map_pars_fragment:fb,map_particle_fragment:pb,map_particle_pars_fragment:mb,metalnessmap_fragment:vb,metalnessmap_pars_fragment:gb,morphinstance_vertex:_b,morphcolor_vertex:xb,morphnormal_vertex:bb,morphtarget_pars_vertex:yb,morphtarget_vertex:Mb,normal_fragment_begin:Sb,normal_fragment_maps:wb,normal_pars_fragment:Eb,normal_pars_vertex:Tb,normal_vertex:Ab,normalmap_pars_fragment:Cb,clearcoat_normal_fragment_begin:Rb,clearcoat_normal_fragment_maps:Pb,clearcoat_pars_fragment:Db,iridescence_pars_fragment:Lb,opaque_fragment:Nb,packing:kb,premultiplied_alpha_fragment:Ub,project_vertex:Ib,dithering_fragment:Ob,dithering_pars_fragment:Fb,roughnessmap_fragment:zb,roughnessmap_pars_fragment:Bb,shadowmap_pars_fragment:Hb,shadowmap_pars_vertex:Vb,shadowmap_vertex:Gb,shadowmask_pars_fragment:Wb,skinbase_vertex:Xb,skinning_pars_vertex:jb,skinning_vertex:$b,skinnormal_vertex:qb,specularmap_fragment:Yb,specularmap_pars_fragment:Kb,tonemapping_fragment:Zb,tonemapping_pars_fragment:Jb,transmission_fragment:Qb,transmission_pars_fragment:ey,uv_pars_fragment:ty,uv_pars_vertex:ny,uv_vertex:iy,worldpos_vertex:ry,background_vert:sy,background_frag:ay,backgroundCube_vert:oy,backgroundCube_frag:ly,cube_vert:cy,cube_frag:uy,depth_vert:dy,depth_frag:hy,distanceRGBA_vert:fy,distanceRGBA_frag:py,equirect_vert:my,equirect_frag:vy,linedashed_vert:gy,linedashed_frag:_y,meshbasic_vert:xy,meshbasic_frag:by,meshlambert_vert:yy,meshlambert_frag:My,meshmatcap_vert:Sy,meshmatcap_frag:wy,meshnormal_vert:Ey,meshnormal_frag:Ty,meshphong_vert:Ay,meshphong_frag:Cy,meshphysical_vert:Ry,meshphysical_frag:Py,meshtoon_vert:Dy,meshtoon_frag:Ly,points_vert:Ny,points_frag:ky,shadow_vert:Uy,shadow_frag:Iy,sprite_vert:Oy,sprite_frag:Fy},Ie={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},bi={basic:{uniforms:pn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:pn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new mt(0)}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:pn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:pn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:pn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new mt(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:pn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:pn([Ie.points,Ie.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:pn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:pn([Ie.common,Ie.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:pn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:pn([Ie.sprite,Ie.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distanceRGBA:{uniforms:pn([Ie.common,Ie.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distanceRGBA_vert,fragmentShader:ut.distanceRGBA_frag},shadow:{uniforms:pn([Ie.lights,Ie.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};bi.physical={uniforms:pn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};const go={r:0,b:0,g:0},Ur=new Ki,zy=new Pt;function By(n,e,t,i,r,s,a){const o=new mt(0);let l=s===!0?0:1,c,u,d=null,f=0,p=null;function _(w){let M=w.isScene===!0?w.background:null;return M&&M.isTexture&&(M=(w.backgroundBlurriness>0?t:e).get(M)),M}function x(w){let M=!1;const y=_(w);y===null?m(o,l):y&&y.isColor&&(m(y,1),M=!0);const I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(w,M){const y=_(M);y&&(y.isCubeTexture||y.mapping===Ml)?(u===void 0&&(u=new Gt(new ei(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:Zs(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(I,N,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Ur.copy(M.backgroundRotation),Ur.x*=-1,Ur.y*=-1,Ur.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ur.y*=-1,Ur.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(zy.makeRotationFromEuler(Ur)),u.material.toneMapped=gt.getTransfer(y.colorSpace)!==Et,(d!==y||f!==y.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,d=y,f=y.version,p=n.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Gt(new Wa(2,2),new ti({name:"BackgroundMaterial",uniforms:Zs(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=gt.getTransfer(y.colorSpace)!==Et,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||f!==y.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,d=y,f=y.version,p=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function m(w,M){w.getRGB(go,Em(n)),i.buffers.color.setClear(go.r,go.g,go.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(w,M=1){o.set(w),l=M,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,m(o,l)},render:x,addToRenderList:v}}function Hy(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,a=!1;function o(b,C,H,B,k){let O=!1;const G=d(B,H,C);s!==G&&(s=G,c(s.object)),O=p(b,B,H,k),O&&_(b,B,H,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,y(b,C,H,B),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function d(b,C,H){const B=H.wireframe===!0;let k=i[b.id];k===void 0&&(k={},i[b.id]=k);let O=k[C.id];O===void 0&&(O={},k[C.id]=O);let G=O[B];return G===void 0&&(G=f(l()),O[B]=G),G}function f(b){const C=[],H=[],B=[];for(let k=0;k<t;k++)C[k]=0,H[k]=0,B[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:H,attributeDivisors:B,object:b,attributes:{},index:null}}function p(b,C,H,B){const k=s.attributes,O=C.attributes;let G=0;const Z=H.getAttributes();for(const W in Z)if(Z[W].location>=0){const ue=k[W];let V=O[W];if(V===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(V=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(V=b.instanceColor)),ue===void 0||ue.attribute!==V||V&&ue.data!==V.data)return!0;G++}return s.attributesNum!==G||s.index!==B}function _(b,C,H,B){const k={},O=C.attributes;let G=0;const Z=H.getAttributes();for(const W in Z)if(Z[W].location>=0){let ue=O[W];ue===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(ue=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(ue=b.instanceColor));const V={};V.attribute=ue,ue&&ue.data&&(V.data=ue.data),k[W]=V,G++}s.attributes=k,s.attributesNum=G,s.index=B}function x(){const b=s.newAttributes;for(let C=0,H=b.length;C<H;C++)b[C]=0}function v(b){m(b,0)}function m(b,C){const H=s.newAttributes,B=s.enabledAttributes,k=s.attributeDivisors;H[b]=1,B[b]===0&&(n.enableVertexAttribArray(b),B[b]=1),k[b]!==C&&(n.vertexAttribDivisor(b,C),k[b]=C)}function w(){const b=s.newAttributes,C=s.enabledAttributes;for(let H=0,B=C.length;H<B;H++)C[H]!==b[H]&&(n.disableVertexAttribArray(H),C[H]=0)}function M(b,C,H,B,k,O,G){G===!0?n.vertexAttribIPointer(b,C,H,k,O):n.vertexAttribPointer(b,C,H,B,k,O)}function y(b,C,H,B){x();const k=B.attributes,O=H.getAttributes(),G=C.defaultAttributeValues;for(const Z in O){const W=O[Z];if(W.location>=0){let de=k[Z];if(de===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(de=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(de=b.instanceColor)),de!==void 0){const ue=de.normalized,V=de.itemSize,te=e.get(de);if(te===void 0)continue;const Te=te.buffer,ee=te.type,oe=te.bytesPerElement,Ae=ee===n.INT||ee===n.UNSIGNED_INT||de.gpuType===cd;if(de.isInterleavedBufferAttribute){const le=de.data,we=le.stride,Le=de.offset;if(le.isInstancedInterleavedBuffer){for(let Oe=0;Oe<W.locationSize;Oe++)m(W.location+Oe,le.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Oe=0;Oe<W.locationSize;Oe++)v(W.location+Oe);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let Oe=0;Oe<W.locationSize;Oe++)M(W.location+Oe,V/W.locationSize,ee,ue,we*oe,(Le+V/W.locationSize*Oe)*oe,Ae)}else{if(de.isInstancedBufferAttribute){for(let le=0;le<W.locationSize;le++)m(W.location+le,de.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let le=0;le<W.locationSize;le++)v(W.location+le);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let le=0;le<W.locationSize;le++)M(W.location+le,V/W.locationSize,ee,ue,V*oe,V/W.locationSize*le*oe,Ae)}}else if(G!==void 0){const ue=G[Z];if(ue!==void 0)switch(ue.length){case 2:n.vertexAttrib2fv(W.location,ue);break;case 3:n.vertexAttrib3fv(W.location,ue);break;case 4:n.vertexAttrib4fv(W.location,ue);break;default:n.vertexAttrib1fv(W.location,ue)}}}}w()}function I(){P();for(const b in i){const C=i[b];for(const H in C){const B=C[H];for(const k in B)u(B[k].object),delete B[k];delete C[H]}delete i[b]}}function N(b){if(i[b.id]===void 0)return;const C=i[b.id];for(const H in C){const B=C[H];for(const k in B)u(B[k].object),delete B[k];delete C[H]}delete i[b.id]}function L(b){for(const C in i){const H=i[C];if(H[b.id]===void 0)continue;const B=H[b.id];for(const k in B)u(B[k].object),delete B[k];delete H[b.id]}}function P(){S(),a=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:S,dispose:I,releaseStatesOfGeometry:N,releaseStatesOfProgram:L,initAttributes:x,enableAttribute:v,disableUnusedAttributes:w}}function Vy(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function a(c,u,d){d!==0&&(n.drawArraysInstanced(i,c,u,d),t.update(u,i,d))}function o(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let p=0;for(let _=0;_<d;_++)p+=u[_];t.update(p,i,1)}function l(c,u,d,f){if(d===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<c.length;_++)a(c[_],u[_],f[_]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,d);let _=0;for(let x=0;x<d;x++)_+=u[x]*f[x];t.update(_,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Gy(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(L){return!(L!==Qn&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){const P=L===ns&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==Yi&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==fi&&!P)}function l(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=_>0,N=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:I,maxSamples:N}}function Wy(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new xi,o=new ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const p=d.length!==0||f||i!==0||r;return r=f,i=d.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,p){const _=d.clippingPlanes,x=d.clipIntersection,v=d.clipShadows,m=n.get(d);if(!r||_===null||_.length===0||s&&!v)s?u(null):c();else{const w=s?0:i,M=w*4;let y=m.clippingState||null;l.value=y,y=u(_,f,M,p);for(let I=0;I!==M;++I)y[I]=t[I];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,p,_){const x=d!==null?d.length:0;let v=null;if(x!==0){if(v=l.value,_!==!0||v===null){const m=p+x*4,w=f.matrixWorldInverse;o.getNormalMatrix(w),(v===null||v.length<m)&&(v=new Float32Array(m));for(let M=0,y=p;M!==x;++M,y+=4)a.copy(d[M]).applyMatrix4(w,o),a.normal.toArray(v,y),v[y+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,v}}function Xy(n){let e=new WeakMap;function t(a,o){return o===nu?a.mapping=$s:o===iu&&(a.mapping=qs),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===nu||o===iu)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new nx(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class Rm extends Tm{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const As=4,kh=[.125,.215,.35,.446,.526,.582],Hr=20,ac=new Rm,Uh=new mt;let oc=null,lc=0,cc=0,uc=!1;const Fr=(1+Math.sqrt(5))/2,xs=1/Fr,Ih=[new z(-Fr,xs,0),new z(Fr,xs,0),new z(-xs,0,Fr),new z(xs,0,Fr),new z(0,Fr,-xs),new z(0,Fr,xs),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)];class Oh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){oc=this._renderer.getRenderTarget(),lc=this._renderer.getActiveCubeFace(),cc=this._renderer.getActiveMipmapLevel(),uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(oc,lc,cc),this._renderer.xr.enabled=uc,e.scissorTest=!1,_o(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$s||e.mapping===qs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),oc=this._renderer.getRenderTarget(),lc=this._renderer.getActiveCubeFace(),cc=this._renderer.getActiveMipmapLevel(),uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Si,minFilter:Si,generateMipmaps:!1,type:ns,format:Qn,colorSpace:ea,depthBuffer:!1},r=Fh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fh(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jy(s)),this._blurMaterial=$y(s,e,t)}return r}_compileMaterial(e){const t=new Gt(this._lodPlanes[0],e);this._renderer.compile(t,ac)}_sceneToCubeUV(e,t,i,r){const o=new An(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Uh),u.toneMapping=yr,u.autoClear=!1;const p=new _d({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1}),_=new Gt(new ei,p);let x=!1;const v=e.background;v?v.isColor&&(p.color.copy(v),e.background=null,x=!0):(p.color.copy(Uh),x=!0);for(let m=0;m<6;m++){const w=m%3;w===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):w===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));const M=this._cubeSize;_o(r,w*M,m>2?M:0,M,M),u.setRenderTarget(r),x&&u.render(_,o),u.render(e,o)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=v}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===$s||e.mapping===qs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zh());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Gt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;_o(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,ac)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Ih[(r-s-1)%Ih.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new Gt(this._lodPlanes[r],c),f=c.uniforms,p=this._sizeLods[i]-1,_=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Hr-1),x=s/_,v=isFinite(s)?1+Math.floor(u*x):Hr;v>Hr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Hr}`);const m=[];let w=0;for(let L=0;L<Hr;++L){const P=L/x,S=Math.exp(-P*P/2);m.push(S),L===0?w+=S:L<v&&(w+=2*S)}for(let L=0;L<m.length;L++)m[L]=m[L]/w;f.envMap.value=e.texture,f.samples.value=v,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:M}=this;f.dTheta.value=_,f.mipInt.value=M-i;const y=this._sizeLods[r],I=3*y*(r>M-As?r-M+As:0),N=4*(this._cubeSize-y);_o(t,I,N,3*y,2*y),l.setRenderTarget(t),l.render(d,ac)}}function jy(n){const e=[],t=[],i=[];let r=n;const s=n-As+1+kh.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let l=1/o;a>n-As?l=kh[a-n+As-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,_=6,x=3,v=2,m=1,w=new Float32Array(x*_*p),M=new Float32Array(v*_*p),y=new Float32Array(m*_*p);for(let N=0;N<p;N++){const L=N%3*2/3-1,P=N>2?0:-1,S=[L,P,0,L+2/3,P,0,L+2/3,P+1,0,L,P,0,L+2/3,P+1,0,L,P+1,0];w.set(S,x*_*N),M.set(f,v*_*N);const b=[N,N,N,N,N,N];y.set(b,m*_*N)}const I=new dn;I.setAttribute("position",new Mn(w,x)),I.setAttribute("uv",new Mn(M,v)),I.setAttribute("faceIndex",new Mn(y,m)),e.push(I),r>As&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Fh(n,e,t){const i=new Ti(n,e,t);return i.texture.mapping=Ml,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function _o(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function $y(n,e,t){const i=new Float32Array(Hr),r=new z(0,1,0);return new ti({name:"SphericalGaussianBlur",defines:{n:Hr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:bd(),fragmentShader:`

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
		`,blending:br,depthTest:!1,depthWrite:!1})}function zh(){return new ti({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bd(),fragmentShader:`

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
		`,blending:br,depthTest:!1,depthWrite:!1})}function Bh(){return new ti({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:br,depthTest:!1,depthWrite:!1})}function bd(){return`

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
	`}function qy(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===nu||l===iu,u=l===$s||l===qs;if(c||u){let d=e.get(o);const f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Oh(n)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const p=o.image;return c&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new Oh(n)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function r(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Yy(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&ga("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Ky(n,e,t,i){const r={},s=new WeakMap;function a(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const _ in f.attributes)e.remove(f.attributes[_]);for(const _ in f.morphAttributes){const x=f.morphAttributes[_];for(let v=0,m=x.length;v<m;v++)e.remove(x[v])}f.removeEventListener("dispose",a),delete r[f.id];const p=s.get(f);p&&(e.remove(p),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function l(d){const f=d.attributes;for(const _ in f)e.update(f[_],n.ARRAY_BUFFER);const p=d.morphAttributes;for(const _ in p){const x=p[_];for(let v=0,m=x.length;v<m;v++)e.update(x[v],n.ARRAY_BUFFER)}}function c(d){const f=[],p=d.index,_=d.attributes.position;let x=0;if(p!==null){const w=p.array;x=p.version;for(let M=0,y=w.length;M<y;M+=3){const I=w[M+0],N=w[M+1],L=w[M+2];f.push(I,N,N,L,L,I)}}else if(_!==void 0){const w=_.array;x=_.version;for(let M=0,y=w.length/3-1;M<y;M+=3){const I=M+0,N=M+1,L=M+2;f.push(I,N,N,L,L,I)}}else return;const v=new(xm(f)?wm:Sm)(f,1);v.version=x;const m=s.get(d);m&&e.remove(m),s.set(d,v)}function u(d){const f=s.get(d);if(f){const p=d.index;p!==null&&f.version<p.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function Zy(n,e,t){let i;function r(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,p){n.drawElements(i,p,s,f*a),t.update(p,i,1)}function c(f,p,_){_!==0&&(n.drawElementsInstanced(i,p,s,f*a,_),t.update(p,i,_))}function u(f,p,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,f,0,_);let v=0;for(let m=0;m<_;m++)v+=p[m];t.update(v,i,1)}function d(f,p,_,x){if(_===0)return;const v=e.get("WEBGL_multi_draw");if(v===null)for(let m=0;m<f.length;m++)c(f[m]/a,p[m],x[m]);else{v.multiDrawElementsInstancedWEBGL(i,p,0,s,f,0,x,0,_);let m=0;for(let w=0;w<_;w++)m+=p[w]*x[w];t.update(m,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Jy(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Qy(n,e,t){const i=new WeakMap,r=new Bt;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let f=i.get(o);if(f===void 0||f.count!==d){let b=function(){P.dispose(),i.delete(o),o.removeEventListener("dispose",b)};var p=b;f!==void 0&&f.texture.dispose();const _=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],w=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let y=0;_===!0&&(y=1),x===!0&&(y=2),v===!0&&(y=3);let I=o.attributes.position.count*y,N=1;I>e.maxTextureSize&&(N=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);const L=new Float32Array(I*N*4*d),P=new ym(L,I,N,d);P.type=fi,P.needsUpdate=!0;const S=y*4;for(let C=0;C<d;C++){const H=m[C],B=w[C],k=M[C],O=I*N*4*C;for(let G=0;G<H.count;G++){const Z=G*S;_===!0&&(r.fromBufferAttribute(H,G),L[O+Z+0]=r.x,L[O+Z+1]=r.y,L[O+Z+2]=r.z,L[O+Z+3]=0),x===!0&&(r.fromBufferAttribute(B,G),L[O+Z+4]=r.x,L[O+Z+5]=r.y,L[O+Z+6]=r.z,L[O+Z+7]=0),v===!0&&(r.fromBufferAttribute(k,G),L[O+Z+8]=r.x,L[O+Z+9]=r.y,L[O+Z+10]=r.z,L[O+Z+11]=k.itemSize===4?r.w:1)}}f={count:d,texture:P,size:new Ge(I,N)},i.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let _=0;for(let v=0;v<c.length;v++)_+=c[v];const x=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function eM(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return d}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}class yd extends yn{constructor(e,t,i,r,s,a,o,l,c,u=Is){if(u!==Is&&u!==Ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Is&&(i=Tr),i===void 0&&u===Ks&&(i=Ys),super(null,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:un,this.minFilter=l!==void 0?l:un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Pm=new yn,Hh=new yd(1,1),Dm=new ym,Lm=new B0,Nm=new Am,Vh=[],Gh=[],Wh=new Float32Array(16),Xh=new Float32Array(9),jh=new Float32Array(4);function na(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Vh[r];if(s===void 0&&(s=new Float32Array(r),Vh[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Yt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Tl(n,e){let t=Gh[e];t===void 0&&(t=new Int32Array(e),Gh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function tM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function nM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2fv(this.addr,e),Kt(t,e)}}function iM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;n.uniform3fv(this.addr,e),Kt(t,e)}}function rM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4fv(this.addr,e),Kt(t,e)}}function sM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(Yt(t,i))return;jh.set(i),n.uniformMatrix2fv(this.addr,!1,jh),Kt(t,i)}}function aM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(Yt(t,i))return;Xh.set(i),n.uniformMatrix3fv(this.addr,!1,Xh),Kt(t,i)}}function oM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(Yt(t,i))return;Wh.set(i),n.uniformMatrix4fv(this.addr,!1,Wh),Kt(t,i)}}function lM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function cM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2iv(this.addr,e),Kt(t,e)}}function uM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3iv(this.addr,e),Kt(t,e)}}function dM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4iv(this.addr,e),Kt(t,e)}}function hM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function fM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2uiv(this.addr,e),Kt(t,e)}}function pM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3uiv(this.addr,e),Kt(t,e)}}function mM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4uiv(this.addr,e),Kt(t,e)}}function vM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Hh.compareFunction=gm,s=Hh):s=Pm,t.setTexture2D(e||s,r)}function gM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Lm,r)}function _M(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Nm,r)}function xM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Dm,r)}function bM(n){switch(n){case 5126:return tM;case 35664:return nM;case 35665:return iM;case 35666:return rM;case 35674:return sM;case 35675:return aM;case 35676:return oM;case 5124:case 35670:return lM;case 35667:case 35671:return cM;case 35668:case 35672:return uM;case 35669:case 35673:return dM;case 5125:return hM;case 36294:return fM;case 36295:return pM;case 36296:return mM;case 35678:case 36198:case 36298:case 36306:case 35682:return vM;case 35679:case 36299:case 36307:return gM;case 35680:case 36300:case 36308:case 36293:return _M;case 36289:case 36303:case 36311:case 36292:return xM}}function yM(n,e){n.uniform1fv(this.addr,e)}function MM(n,e){const t=na(e,this.size,2);n.uniform2fv(this.addr,t)}function SM(n,e){const t=na(e,this.size,3);n.uniform3fv(this.addr,t)}function wM(n,e){const t=na(e,this.size,4);n.uniform4fv(this.addr,t)}function EM(n,e){const t=na(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function TM(n,e){const t=na(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function AM(n,e){const t=na(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function CM(n,e){n.uniform1iv(this.addr,e)}function RM(n,e){n.uniform2iv(this.addr,e)}function PM(n,e){n.uniform3iv(this.addr,e)}function DM(n,e){n.uniform4iv(this.addr,e)}function LM(n,e){n.uniform1uiv(this.addr,e)}function NM(n,e){n.uniform2uiv(this.addr,e)}function kM(n,e){n.uniform3uiv(this.addr,e)}function UM(n,e){n.uniform4uiv(this.addr,e)}function IM(n,e,t){const i=this.cache,r=e.length,s=Tl(t,r);Yt(i,s)||(n.uniform1iv(this.addr,s),Kt(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Pm,s[a])}function OM(n,e,t){const i=this.cache,r=e.length,s=Tl(t,r);Yt(i,s)||(n.uniform1iv(this.addr,s),Kt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Lm,s[a])}function FM(n,e,t){const i=this.cache,r=e.length,s=Tl(t,r);Yt(i,s)||(n.uniform1iv(this.addr,s),Kt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Nm,s[a])}function zM(n,e,t){const i=this.cache,r=e.length,s=Tl(t,r);Yt(i,s)||(n.uniform1iv(this.addr,s),Kt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Dm,s[a])}function BM(n){switch(n){case 5126:return yM;case 35664:return MM;case 35665:return SM;case 35666:return wM;case 35674:return EM;case 35675:return TM;case 35676:return AM;case 5124:case 35670:return CM;case 35667:case 35671:return RM;case 35668:case 35672:return PM;case 35669:case 35673:return DM;case 5125:return LM;case 36294:return NM;case 36295:return kM;case 36296:return UM;case 35678:case 36198:case 36298:case 36306:case 35682:return IM;case 35679:case 36299:case 36307:return OM;case 35680:case 36300:case 36308:case 36293:return FM;case 36289:case 36303:case 36311:case 36292:return zM}}class HM{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=bM(t.type)}}class VM{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=BM(t.type)}}class GM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const dc=/(\w+)(\])?(\[|\.)?/g;function $h(n,e){n.seq.push(e),n.map[e.id]=e}function WM(n,e,t){const i=n.name,r=i.length;for(dc.lastIndex=0;;){const s=dc.exec(i),a=dc.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){$h(t,c===void 0?new HM(o,n,e):new VM(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new GM(o),$h(t,d)),t=d}}}class zo{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);WM(s,a,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function qh(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const XM=37297;let jM=0;function $M(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Yh=new ct;function qM(n){gt._getMatrix(Yh,gt.workingColorSpace,n);const e=`mat3( ${Yh.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(n)){case Sl:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Kh(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+$M(n.getShaderSource(e),a)}else return r}function YM(n,e){const t=qM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function KM(n,e){let t;switch(e){case Z_:t="Linear";break;case J_:t="Reinhard";break;case Q_:t="Cineon";break;case e0:t="ACESFilmic";break;case n0:t="AgX";break;case i0:t="Neutral";break;case t0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const xo=new z;function ZM(){gt.getLuminanceCoefficients(xo);const n=xo.x.toFixed(4),e=xo.y.toFixed(4),t=xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function JM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function QM(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function eS(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function _a(n){return n!==""}function Zh(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Jh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const tS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lu(n){return n.replace(tS,iS)}const nS=new Map;function iS(n,e){let t=ut[e];if(t===void 0){const i=nS.get(e);if(i!==void 0)t=ut[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Lu(t)}const rS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qh(n){return n.replace(rS,sS)}function sS(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ef(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function aS(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===sm?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===P_?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Hi&&(e="SHADOWMAP_TYPE_VSM"),e}function oS(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case $s:case qs:e="ENVMAP_TYPE_CUBE";break;case Ml:e="ENVMAP_TYPE_CUBE_UV";break}return e}function lS(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case qs:e="ENVMAP_MODE_REFRACTION";break}return e}function cS(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case am:e="ENVMAP_BLENDING_MULTIPLY";break;case Y_:e="ENVMAP_BLENDING_MIX";break;case K_:e="ENVMAP_BLENDING_ADD";break}return e}function uS(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function dS(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=aS(t),c=oS(t),u=lS(t),d=cS(t),f=uS(t),p=JM(t),_=QM(s),x=r.createProgram();let v,m,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(_a).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(_a).join(`
`),m.length>0&&(m+=`
`)):(v=[ef(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),m=[ef(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yr?"#define TONE_MAPPING":"",t.toneMapping!==yr?ut.tonemapping_pars_fragment:"",t.toneMapping!==yr?KM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,YM("linearToOutputTexel",t.outputColorSpace),ZM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_a).join(`
`)),a=Lu(a),a=Zh(a,t),a=Jh(a,t),o=Lu(o),o=Zh(o,t),o=Jh(o,t),a=Qh(a),o=Qh(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Ts?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ts?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=w+v+a,y=w+m+o,I=qh(r,r.VERTEX_SHADER,M),N=qh(r,r.FRAGMENT_SHADER,y);r.attachShader(x,I),r.attachShader(x,N),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function L(C){if(n.debug.checkShaderErrors){const H=r.getProgramInfoLog(x).trim(),B=r.getShaderInfoLog(I).trim(),k=r.getShaderInfoLog(N).trim();let O=!0,G=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,I,N);else{const Z=Kh(r,I,"vertex"),W=Kh(r,N,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+H+`
`+Z+`
`+W)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(B===""||k==="")&&(G=!1);G&&(C.diagnostics={runnable:O,programLog:H,vertexShader:{log:B,prefix:v},fragmentShader:{log:k,prefix:m}})}r.deleteShader(I),r.deleteShader(N),P=new zo(r,x),S=eS(r,x)}let P;this.getUniforms=function(){return P===void 0&&L(this),P};let S;this.getAttributes=function(){return S===void 0&&L(this),S};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(x,XM)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=N,this}let hS=0;class fS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new pS(e),t.set(e,i)),i}}class pS{constructor(e){this.id=hS++,this.code=e,this.usedTimes=0}}function mS(n,e,t,i,r,s,a){const o=new gd,l=new fS,c=new Set,u=[],d=r.logarithmicDepthBuffer,f=r.vertexTextures;let p=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function v(S,b,C,H,B){const k=H.fog,O=B.geometry,G=S.isMeshStandardMaterial?H.environment:null,Z=(S.isMeshStandardMaterial?t:e).get(S.envMap||G),W=Z&&Z.mapping===Ml?Z.image.height:null,de=_[S.type];S.precision!==null&&(p=r.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const ue=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,V=ue!==void 0?ue.length:0;let te=0;O.morphAttributes.position!==void 0&&(te=1),O.morphAttributes.normal!==void 0&&(te=2),O.morphAttributes.color!==void 0&&(te=3);let Te,ee,oe,Ae;if(de){const tt=bi[de];Te=tt.vertexShader,ee=tt.fragmentShader}else Te=S.vertexShader,ee=S.fragmentShader,l.update(S),oe=l.getVertexShaderID(S),Ae=l.getFragmentShaderID(S);const le=n.getRenderTarget(),we=n.state.buffers.depth.getReversed(),Le=B.isInstancedMesh===!0,Oe=B.isBatchedMesh===!0,xe=!!S.map,ye=!!S.matcap,We=!!Z,F=!!S.aoMap,nt=!!S.lightMap,Xe=!!S.bumpMap,Ye=!!S.normalMap,He=!!S.displacementMap,ot=!!S.emissiveMap,ze=!!S.metalnessMap,D=!!S.roughnessMap,E=S.anisotropy>0,q=S.clearcoat>0,fe=S.dispersion>0,me=S.iridescence>0,ae=S.sheen>0,Be=S.transmission>0,Ne=E&&!!S.anisotropyMap,he=q&&!!S.clearcoatMap,$=q&&!!S.clearcoatNormalMap,Q=q&&!!S.clearcoatRoughnessMap,ve=me&&!!S.iridescenceMap,Ee=me&&!!S.iridescenceThicknessMap,ke=ae&&!!S.sheenColorMap,De=ae&&!!S.sheenRoughnessMap,_e=!!S.specularMap,Fe=!!S.specularColorMap,qe=!!S.specularIntensityMap,U=Be&&!!S.transmissionMap,Se=Be&&!!S.thicknessMap,Y=!!S.gradientMap,se=!!S.alphaMap,Me=S.alphaTest>0,Ce=!!S.alphaHash,et=!!S.extensions;let at=yr;S.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(at=n.toneMapping);const dt={shaderID:de,shaderType:S.type,shaderName:S.name,vertexShader:Te,fragmentShader:ee,defines:S.defines,customVertexShaderID:oe,customFragmentShaderID:Ae,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Oe,batchingColor:Oe&&B._colorsTexture!==null,instancing:Le,instancingColor:Le&&B.instanceColor!==null,instancingMorph:Le&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:le===null?n.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:ea,alphaToCoverage:!!S.alphaToCoverage,map:xe,matcap:ye,envMap:We,envMapMode:We&&Z.mapping,envMapCubeUVHeight:W,aoMap:F,lightMap:nt,bumpMap:Xe,normalMap:Ye,displacementMap:f&&He,emissiveMap:ot,normalMapObjectSpace:Ye&&S.normalMapType===l0,normalMapTangentSpace:Ye&&S.normalMapType===o0,metalnessMap:ze,roughnessMap:D,anisotropy:E,anisotropyMap:Ne,clearcoat:q,clearcoatMap:he,clearcoatNormalMap:$,clearcoatRoughnessMap:Q,dispersion:fe,iridescence:me,iridescenceMap:ve,iridescenceThicknessMap:Ee,sheen:ae,sheenColorMap:ke,sheenRoughnessMap:De,specularMap:_e,specularColorMap:Fe,specularIntensityMap:qe,transmission:Be,transmissionMap:U,thicknessMap:Se,gradientMap:Y,opaque:S.transparent===!1&&S.blending===Us&&S.alphaToCoverage===!1,alphaMap:se,alphaTest:Me,alphaHash:Ce,combine:S.combine,mapUv:xe&&x(S.map.channel),aoMapUv:F&&x(S.aoMap.channel),lightMapUv:nt&&x(S.lightMap.channel),bumpMapUv:Xe&&x(S.bumpMap.channel),normalMapUv:Ye&&x(S.normalMap.channel),displacementMapUv:He&&x(S.displacementMap.channel),emissiveMapUv:ot&&x(S.emissiveMap.channel),metalnessMapUv:ze&&x(S.metalnessMap.channel),roughnessMapUv:D&&x(S.roughnessMap.channel),anisotropyMapUv:Ne&&x(S.anisotropyMap.channel),clearcoatMapUv:he&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:$&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:De&&x(S.sheenRoughnessMap.channel),specularMapUv:_e&&x(S.specularMap.channel),specularColorMapUv:Fe&&x(S.specularColorMap.channel),specularIntensityMapUv:qe&&x(S.specularIntensityMap.channel),transmissionMapUv:U&&x(S.transmissionMap.channel),thicknessMapUv:Se&&x(S.thicknessMap.channel),alphaMapUv:se&&x(S.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Ye||E),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!O.attributes.uv&&(xe||se),fog:!!k,useFog:S.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:we,skinning:B.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:te,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:at,decodeVideoTexture:xe&&S.map.isVideoTexture===!0&&gt.getTransfer(S.map.colorSpace)===Et,decodeVideoTextureEmissive:ot&&S.emissiveMap.isVideoTexture===!0&&gt.getTransfer(S.emissiveMap.colorSpace)===Et,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===di,flipSided:S.side===bn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:et&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&S.extensions.multiDraw===!0||Oe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt}function m(S){const b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)b.push(C),b.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(w(b,S),M(b,S),b.push(n.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function w(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function M(S,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),S.push(o.mask)}function y(S){const b=_[S.type];let C;if(b){const H=bi[b];C=J0.clone(H.uniforms)}else C=S.uniforms;return C}function I(S,b){let C;for(let H=0,B=u.length;H<B;H++){const k=u[H];if(k.cacheKey===b){C=k,++C.usedTimes;break}}return C===void 0&&(C=new dS(n,b,S,s),u.push(C)),C}function N(S){if(--S.usedTimes===0){const b=u.indexOf(S);u[b]=u[u.length-1],u.pop(),S.destroy()}}function L(S){l.remove(S)}function P(){l.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:y,acquireProgram:I,releaseProgram:N,releaseShaderCache:L,programs:u,dispose:P}}function vS(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function gS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function tf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function nf(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(d,f,p,_,x,v){let m=n[e];return m===void 0?(m={id:d.id,object:d,geometry:f,material:p,groupOrder:_,renderOrder:d.renderOrder,z:x,group:v},n[e]=m):(m.id=d.id,m.object=d,m.geometry=f,m.material=p,m.groupOrder=_,m.renderOrder=d.renderOrder,m.z=x,m.group=v),e++,m}function o(d,f,p,_,x,v){const m=a(d,f,p,_,x,v);p.transmission>0?i.push(m):p.transparent===!0?r.push(m):t.push(m)}function l(d,f,p,_,x,v){const m=a(d,f,p,_,x,v);p.transmission>0?i.unshift(m):p.transparent===!0?r.unshift(m):t.unshift(m)}function c(d,f){t.length>1&&t.sort(d||gS),i.length>1&&i.sort(f||tf),r.length>1&&r.sort(f||tf)}function u(){for(let d=e,f=n.length;d<f;d++){const p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function _S(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new nf,n.set(i,[a])):r>=s.length?(a=new nf,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function xS(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new mt};break;case"SpotLight":t={position:new z,direction:new z,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":t={color:new mt,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function bS(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let yS=0;function MS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function SS(n){const e=new xS,t=bS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);const r=new z,s=new Pt,a=new Pt;function o(c){let u=0,d=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,_=0,x=0,v=0,m=0,w=0,M=0,y=0,I=0,N=0,L=0;c.sort(MS);for(let S=0,b=c.length;S<b;S++){const C=c[S],H=C.color,B=C.intensity,k=C.distance,O=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=H.r*B,d+=H.g*B,f+=H.b*B;else if(C.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(C.sh.coefficients[G],B);L++}else if(C.isDirectionalLight){const G=e.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const Z=C.shadow,W=t.get(C);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,i.directionalShadow[p]=W,i.directionalShadowMap[p]=O,i.directionalShadowMatrix[p]=C.shadow.matrix,w++}i.directional[p]=G,p++}else if(C.isSpotLight){const G=e.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(H).multiplyScalar(B),G.distance=k,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,i.spot[x]=G;const Z=C.shadow;if(C.map&&(i.spotLightMap[I]=C.map,I++,Z.updateMatrices(C),C.castShadow&&N++),i.spotLightMatrix[x]=Z.matrix,C.castShadow){const W=t.get(C);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,i.spotShadow[x]=W,i.spotShadowMap[x]=O,y++}x++}else if(C.isRectAreaLight){const G=e.get(C);G.color.copy(H).multiplyScalar(B),G.halfWidth.set(C.width*.5,0,0),G.halfHeight.set(0,C.height*.5,0),i.rectArea[v]=G,v++}else if(C.isPointLight){const G=e.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),G.distance=C.distance,G.decay=C.decay,C.castShadow){const Z=C.shadow,W=t.get(C);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,W.shadowCameraNear=Z.camera.near,W.shadowCameraFar=Z.camera.far,i.pointShadow[_]=W,i.pointShadowMap[_]=O,i.pointShadowMatrix[_]=C.shadow.matrix,M++}i.point[_]=G,_++}else if(C.isHemisphereLight){const G=e.get(C);G.skyColor.copy(C.color).multiplyScalar(B),G.groundColor.copy(C.groundColor).multiplyScalar(B),i.hemi[m]=G,m++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ie.LTC_FLOAT_1,i.rectAreaLTC2=Ie.LTC_FLOAT_2):(i.rectAreaLTC1=Ie.LTC_HALF_1,i.rectAreaLTC2=Ie.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;const P=i.hash;(P.directionalLength!==p||P.pointLength!==_||P.spotLength!==x||P.rectAreaLength!==v||P.hemiLength!==m||P.numDirectionalShadows!==w||P.numPointShadows!==M||P.numSpotShadows!==y||P.numSpotMaps!==I||P.numLightProbes!==L)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=v,i.point.length=_,i.hemi.length=m,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=y+I-N,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=L,P.directionalLength=p,P.pointLength=_,P.spotLength=x,P.rectAreaLength=v,P.hemiLength=m,P.numDirectionalShadows=w,P.numPointShadows=M,P.numSpotShadows=y,P.numSpotMaps=I,P.numLightProbes=L,i.version=yS++)}function l(c,u){let d=0,f=0,p=0,_=0,x=0;const v=u.matrixWorldInverse;for(let m=0,w=c.length;m<w;m++){const M=c[m];if(M.isDirectionalLight){const y=i.directional[d];y.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(v),d++}else if(M.isSpotLight){const y=i.spot[p];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(v),y.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(v),p++}else if(M.isRectAreaLight){const y=i.rectArea[_];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(v),a.identity(),s.copy(M.matrixWorld),s.premultiply(v),a.extractRotation(s),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){const y=i.point[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(v),f++}else if(M.isHemisphereLight){const y=i.hemi[x];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(v),x++}}}return{setup:o,setupView:l,state:i}}function rf(n){const e=new SS(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function wS(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new rf(n),e.set(r,[o])):s>=a.length?(o=new rf(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}class ES extends Ga{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=s0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class TS extends Ga{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const AS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,CS=`uniform sampler2D shadow_pass;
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
}`;function RS(n,e,t){let i=new xd;const r=new Ge,s=new Ge,a=new Bt,o=new ES({depthPacking:a0}),l=new TS,c={},u=t.maxTextureSize,d={[qi]:bn,[bn]:qi,[di]:di},f=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:AS,fragmentShader:CS}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const _=new dn;_.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Gt(_,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sm;let m=this.type;this.render=function(N,L,P){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||N.length===0)return;const S=n.getRenderTarget(),b=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),H=n.state;H.setBlending(br),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const B=m!==Hi&&this.type===Hi,k=m===Hi&&this.type!==Hi;for(let O=0,G=N.length;O<G;O++){const Z=N[O],W=Z.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);const de=W.getFrameExtents();if(r.multiply(de),s.copy(W.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/de.x),r.x=s.x*de.x,W.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/de.y),r.y=s.y*de.y,W.mapSize.y=s.y)),W.map===null||B===!0||k===!0){const V=this.type!==Hi?{minFilter:un,magFilter:un}:{};W.map!==null&&W.map.dispose(),W.map=new Ti(r.x,r.y,V),W.map.texture.name=Z.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const ue=W.getViewportCount();for(let V=0;V<ue;V++){const te=W.getViewport(V);a.set(s.x*te.x,s.y*te.y,s.x*te.z,s.y*te.w),H.viewport(a),W.updateMatrices(Z,V),i=W.getFrustum(),y(L,P,W.camera,Z,this.type)}W.isPointLightShadow!==!0&&this.type===Hi&&w(W,P),W.needsUpdate=!1}m=this.type,v.needsUpdate=!1,n.setRenderTarget(S,b,C)};function w(N,L){const P=e.update(x);f.defines.VSM_SAMPLES!==N.blurSamples&&(f.defines.VSM_SAMPLES=N.blurSamples,p.defines.VSM_SAMPLES=N.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),N.mapPass===null&&(N.mapPass=new Ti(r.x,r.y)),f.uniforms.shadow_pass.value=N.map.texture,f.uniforms.resolution.value=N.mapSize,f.uniforms.radius.value=N.radius,n.setRenderTarget(N.mapPass),n.clear(),n.renderBufferDirect(L,null,P,f,x,null),p.uniforms.shadow_pass.value=N.mapPass.texture,p.uniforms.resolution.value=N.mapSize,p.uniforms.radius.value=N.radius,n.setRenderTarget(N.map),n.clear(),n.renderBufferDirect(L,null,P,p,x,null)}function M(N,L,P,S){let b=null;const C=P.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(C!==void 0)b=C;else if(b=P.isPointLight===!0?l:o,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){const H=b.uuid,B=L.uuid;let k=c[H];k===void 0&&(k={},c[H]=k);let O=k[B];O===void 0&&(O=b.clone(),k[B]=O,L.addEventListener("dispose",I)),b=O}if(b.visible=L.visible,b.wireframe=L.wireframe,S===Hi?b.side=L.shadowSide!==null?L.shadowSide:L.side:b.side=L.shadowSide!==null?L.shadowSide:d[L.side],b.alphaMap=L.alphaMap,b.alphaTest=L.alphaTest,b.map=L.map,b.clipShadows=L.clipShadows,b.clippingPlanes=L.clippingPlanes,b.clipIntersection=L.clipIntersection,b.displacementMap=L.displacementMap,b.displacementScale=L.displacementScale,b.displacementBias=L.displacementBias,b.wireframeLinewidth=L.wireframeLinewidth,b.linewidth=L.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const H=n.properties.get(b);H.light=P}return b}function y(N,L,P,S,b){if(N.visible===!1)return;if(N.layers.test(L.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&b===Hi)&&(!N.frustumCulled||i.intersectsObject(N))){N.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,N.matrixWorld);const B=e.update(N),k=N.material;if(Array.isArray(k)){const O=B.groups;for(let G=0,Z=O.length;G<Z;G++){const W=O[G],de=k[W.materialIndex];if(de&&de.visible){const ue=M(N,de,S,b);N.onBeforeShadow(n,N,L,P,B,ue,W),n.renderBufferDirect(P,null,B,ue,N,W),N.onAfterShadow(n,N,L,P,B,ue,W)}}}else if(k.visible){const O=M(N,k,S,b);N.onBeforeShadow(n,N,L,P,B,O,null),n.renderBufferDirect(P,null,B,O,N,null),N.onAfterShadow(n,N,L,P,B,O,null)}}const H=N.children;for(let B=0,k=H.length;B<k;B++)y(H[B],L,P,S,b)}function I(N){N.target.removeEventListener("dispose",I);for(const P in c){const S=c[P],b=N.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}const PS={[Yc]:Kc,[Zc]:eu,[Jc]:tu,[js]:Qc,[Kc]:Yc,[eu]:Zc,[tu]:Jc,[Qc]:js};function DS(n,e){function t(){let U=!1;const Se=new Bt;let Y=null;const se=new Bt(0,0,0,0);return{setMask:function(Me){Y!==Me&&!U&&(n.colorMask(Me,Me,Me,Me),Y=Me)},setLocked:function(Me){U=Me},setClear:function(Me,Ce,et,at,dt){dt===!0&&(Me*=at,Ce*=at,et*=at),Se.set(Me,Ce,et,at),se.equals(Se)===!1&&(n.clearColor(Me,Ce,et,at),se.copy(Se))},reset:function(){U=!1,Y=null,se.set(-1,0,0,0)}}}function i(){let U=!1,Se=!1,Y=null,se=null,Me=null;return{setReversed:function(Ce){if(Se!==Ce){const et=e.get("EXT_clip_control");Se?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT);const at=Me;Me=null,this.setClear(at)}Se=Ce},getReversed:function(){return Se},setTest:function(Ce){Ce?le(n.DEPTH_TEST):we(n.DEPTH_TEST)},setMask:function(Ce){Y!==Ce&&!U&&(n.depthMask(Ce),Y=Ce)},setFunc:function(Ce){if(Se&&(Ce=PS[Ce]),se!==Ce){switch(Ce){case Yc:n.depthFunc(n.NEVER);break;case Kc:n.depthFunc(n.ALWAYS);break;case Zc:n.depthFunc(n.LESS);break;case js:n.depthFunc(n.LEQUAL);break;case Jc:n.depthFunc(n.EQUAL);break;case Qc:n.depthFunc(n.GEQUAL);break;case eu:n.depthFunc(n.GREATER);break;case tu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}se=Ce}},setLocked:function(Ce){U=Ce},setClear:function(Ce){Me!==Ce&&(Se&&(Ce=1-Ce),n.clearDepth(Ce),Me=Ce)},reset:function(){U=!1,Y=null,se=null,Me=null,Se=!1}}}function r(){let U=!1,Se=null,Y=null,se=null,Me=null,Ce=null,et=null,at=null,dt=null;return{setTest:function(tt){U||(tt?le(n.STENCIL_TEST):we(n.STENCIL_TEST))},setMask:function(tt){Se!==tt&&!U&&(n.stencilMask(tt),Se=tt)},setFunc:function(tt,Nt,kt){(Y!==tt||se!==Nt||Me!==kt)&&(n.stencilFunc(tt,Nt,kt),Y=tt,se=Nt,Me=kt)},setOp:function(tt,Nt,kt){(Ce!==tt||et!==Nt||at!==kt)&&(n.stencilOp(tt,Nt,kt),Ce=tt,et=Nt,at=kt)},setLocked:function(tt){U=tt},setClear:function(tt){dt!==tt&&(n.clearStencil(tt),dt=tt)},reset:function(){U=!1,Se=null,Y=null,se=null,Me=null,Ce=null,et=null,at=null,dt=null}}}const s=new t,a=new i,o=new r,l=new WeakMap,c=new WeakMap;let u={},d={},f=new WeakMap,p=[],_=null,x=!1,v=null,m=null,w=null,M=null,y=null,I=null,N=null,L=new mt(0,0,0),P=0,S=!1,b=null,C=null,H=null,B=null,k=null;const O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,Z=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=Z>=1):W.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=Z>=2);let de=null,ue={};const V=n.getParameter(n.SCISSOR_BOX),te=n.getParameter(n.VIEWPORT),Te=new Bt().fromArray(V),ee=new Bt().fromArray(te);function oe(U,Se,Y,se){const Me=new Uint8Array(4),Ce=n.createTexture();n.bindTexture(U,Ce),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let et=0;et<Y;et++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(Se,0,n.RGBA,1,1,se,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(Se+et,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return Ce}const Ae={};Ae[n.TEXTURE_2D]=oe(n.TEXTURE_2D,n.TEXTURE_2D,1),Ae[n.TEXTURE_CUBE_MAP]=oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[n.TEXTURE_2D_ARRAY]=oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ae[n.TEXTURE_3D]=oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(n.DEPTH_TEST),a.setFunc(js),Xe(!1),Ye(lh),le(n.CULL_FACE),F(br);function le(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function we(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function Le(U,Se){return d[U]!==Se?(n.bindFramebuffer(U,Se),d[U]=Se,U===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Se),U===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Se),!0):!1}function Oe(U,Se){let Y=p,se=!1;if(U){Y=f.get(Se),Y===void 0&&(Y=[],f.set(Se,Y));const Me=U.textures;if(Y.length!==Me.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let Ce=0,et=Me.length;Ce<et;Ce++)Y[Ce]=n.COLOR_ATTACHMENT0+Ce;Y.length=Me.length,se=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,se=!0);se&&n.drawBuffers(Y)}function xe(U){return _!==U?(n.useProgram(U),_=U,!0):!1}const ye={[Br]:n.FUNC_ADD,[L_]:n.FUNC_SUBTRACT,[N_]:n.FUNC_REVERSE_SUBTRACT};ye[k_]=n.MIN,ye[U_]=n.MAX;const We={[I_]:n.ZERO,[O_]:n.ONE,[F_]:n.SRC_COLOR,[$c]:n.SRC_ALPHA,[W_]:n.SRC_ALPHA_SATURATE,[V_]:n.DST_COLOR,[B_]:n.DST_ALPHA,[z_]:n.ONE_MINUS_SRC_COLOR,[qc]:n.ONE_MINUS_SRC_ALPHA,[G_]:n.ONE_MINUS_DST_COLOR,[H_]:n.ONE_MINUS_DST_ALPHA,[X_]:n.CONSTANT_COLOR,[j_]:n.ONE_MINUS_CONSTANT_COLOR,[$_]:n.CONSTANT_ALPHA,[q_]:n.ONE_MINUS_CONSTANT_ALPHA};function F(U,Se,Y,se,Me,Ce,et,at,dt,tt){if(U===br){x===!0&&(we(n.BLEND),x=!1);return}if(x===!1&&(le(n.BLEND),x=!0),U!==D_){if(U!==v||tt!==S){if((m!==Br||y!==Br)&&(n.blendEquation(n.FUNC_ADD),m=Br,y=Br),tt)switch(U){case Us:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jc:n.blendFunc(n.ONE,n.ONE);break;case ch:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case uh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Us:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ch:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case uh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}w=null,M=null,I=null,N=null,L.set(0,0,0),P=0,v=U,S=tt}return}Me=Me||Se,Ce=Ce||Y,et=et||se,(Se!==m||Me!==y)&&(n.blendEquationSeparate(ye[Se],ye[Me]),m=Se,y=Me),(Y!==w||se!==M||Ce!==I||et!==N)&&(n.blendFuncSeparate(We[Y],We[se],We[Ce],We[et]),w=Y,M=se,I=Ce,N=et),(at.equals(L)===!1||dt!==P)&&(n.blendColor(at.r,at.g,at.b,dt),L.copy(at),P=dt),v=U,S=!1}function nt(U,Se){U.side===di?we(n.CULL_FACE):le(n.CULL_FACE);let Y=U.side===bn;Se&&(Y=!Y),Xe(Y),U.blending===Us&&U.transparent===!1?F(br):F(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);const se=U.stencilWrite;o.setTest(se),se&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ot(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?le(n.SAMPLE_ALPHA_TO_COVERAGE):we(n.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(U){b!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),b=U)}function Ye(U){U!==C_?(le(n.CULL_FACE),U!==C&&(U===lh?n.cullFace(n.BACK):U===R_?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):we(n.CULL_FACE),C=U}function He(U){U!==H&&(G&&n.lineWidth(U),H=U)}function ot(U,Se,Y){U?(le(n.POLYGON_OFFSET_FILL),(B!==Se||k!==Y)&&(n.polygonOffset(Se,Y),B=Se,k=Y)):we(n.POLYGON_OFFSET_FILL)}function ze(U){U?le(n.SCISSOR_TEST):we(n.SCISSOR_TEST)}function D(U){U===void 0&&(U=n.TEXTURE0+O-1),de!==U&&(n.activeTexture(U),de=U)}function E(U,Se,Y){Y===void 0&&(de===null?Y=n.TEXTURE0+O-1:Y=de);let se=ue[Y];se===void 0&&(se={type:void 0,texture:void 0},ue[Y]=se),(se.type!==U||se.texture!==Se)&&(de!==Y&&(n.activeTexture(Y),de=Y),n.bindTexture(U,Se||Ae[U]),se.type=U,se.texture=Se)}function q(){const U=ue[de];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function fe(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function me(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ae(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Be(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ne(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function he(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ve(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ke(U){Te.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Te.copy(U))}function De(U){ee.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),ee.copy(U))}function _e(U,Se){let Y=c.get(Se);Y===void 0&&(Y=new WeakMap,c.set(Se,Y));let se=Y.get(U);se===void 0&&(se=n.getUniformBlockIndex(Se,U.name),Y.set(U,se))}function Fe(U,Se){const se=c.get(Se).get(U);l.get(Se)!==se&&(n.uniformBlockBinding(Se,se,U.__bindingPointIndex),l.set(Se,se))}function qe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},de=null,ue={},d={},f=new WeakMap,p=[],_=null,x=!1,v=null,m=null,w=null,M=null,y=null,I=null,N=null,L=new mt(0,0,0),P=0,S=!1,b=null,C=null,H=null,B=null,k=null,Te.set(0,0,n.canvas.width,n.canvas.height),ee.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:le,disable:we,bindFramebuffer:Le,drawBuffers:Oe,useProgram:xe,setBlending:F,setMaterial:nt,setFlipSided:Xe,setCullFace:Ye,setLineWidth:He,setPolygonOffset:ot,setScissorTest:ze,activeTexture:D,bindTexture:E,unbindTexture:q,compressedTexImage2D:fe,compressedTexImage3D:me,texImage2D:ve,texImage3D:Ee,updateUBOMapping:_e,uniformBlockBinding:Fe,texStorage2D:$,texStorage3D:Q,texSubImage2D:ae,texSubImage3D:Be,compressedTexSubImage2D:Ne,compressedTexSubImage3D:he,scissor:ke,viewport:De,reset:qe}}function sf(n,e,t,i){const r=LS(i);switch(t){case dm:return n*e;case fm:return n*e;case pm:return n*e*2;case hd:return n*e/r.components*r.byteLength;case fd:return n*e/r.components*r.byteLength;case mm:return n*e*2/r.components*r.byteLength;case pd:return n*e*2/r.components*r.byteLength;case hm:return n*e*3/r.components*r.byteLength;case Qn:return n*e*4/r.components*r.byteLength;case md:return n*e*4/r.components*r.byteLength;case ko:case Uo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Io:case Oo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ou:case cu:return Math.max(n,16)*Math.max(e,8)/4;case au:case lu:return Math.max(n,8)*Math.max(e,8)/2;case uu:case du:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case hu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case mu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case vu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case gu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case _u:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case xu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case bu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case yu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Mu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Su:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case wu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Eu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Tu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Fo:case Au:case Cu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case vm:case Ru:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Pu:case Du:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function LS(n){switch(n){case Yi:case lm:return{byteLength:1,components:1};case ka:case cm:case ns:return{byteLength:2,components:1};case ud:case dd:return{byteLength:2,components:4};case Tr:case cd:case fi:return{byteLength:4,components:1};case um:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function NS(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ge,u=new WeakMap;let d;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(D,E){return p?new OffscreenCanvas(D,E):rl("canvas")}function x(D,E,q){let fe=1;const me=ze(D);if((me.width>q||me.height>q)&&(fe=q/Math.max(me.width,me.height)),fe<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const ae=Math.floor(fe*me.width),Be=Math.floor(fe*me.height);d===void 0&&(d=_(ae,Be));const Ne=E?_(ae,Be):d;return Ne.width=ae,Ne.height=Be,Ne.getContext("2d").drawImage(D,0,0,ae,Be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+ae+"x"+Be+")."),Ne}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),D;return D}function v(D){return D.generateMipmaps}function m(D){n.generateMipmap(D)}function w(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(D,E,q,fe,me=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ae=E;if(E===n.RED&&(q===n.FLOAT&&(ae=n.R32F),q===n.HALF_FLOAT&&(ae=n.R16F),q===n.UNSIGNED_BYTE&&(ae=n.R8)),E===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(ae=n.R8UI),q===n.UNSIGNED_SHORT&&(ae=n.R16UI),q===n.UNSIGNED_INT&&(ae=n.R32UI),q===n.BYTE&&(ae=n.R8I),q===n.SHORT&&(ae=n.R16I),q===n.INT&&(ae=n.R32I)),E===n.RG&&(q===n.FLOAT&&(ae=n.RG32F),q===n.HALF_FLOAT&&(ae=n.RG16F),q===n.UNSIGNED_BYTE&&(ae=n.RG8)),E===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(ae=n.RG8UI),q===n.UNSIGNED_SHORT&&(ae=n.RG16UI),q===n.UNSIGNED_INT&&(ae=n.RG32UI),q===n.BYTE&&(ae=n.RG8I),q===n.SHORT&&(ae=n.RG16I),q===n.INT&&(ae=n.RG32I)),E===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(ae=n.RGB8UI),q===n.UNSIGNED_SHORT&&(ae=n.RGB16UI),q===n.UNSIGNED_INT&&(ae=n.RGB32UI),q===n.BYTE&&(ae=n.RGB8I),q===n.SHORT&&(ae=n.RGB16I),q===n.INT&&(ae=n.RGB32I)),E===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(ae=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(ae=n.RGBA16UI),q===n.UNSIGNED_INT&&(ae=n.RGBA32UI),q===n.BYTE&&(ae=n.RGBA8I),q===n.SHORT&&(ae=n.RGBA16I),q===n.INT&&(ae=n.RGBA32I)),E===n.RGB&&q===n.UNSIGNED_INT_5_9_9_9_REV&&(ae=n.RGB9_E5),E===n.RGBA){const Be=me?Sl:gt.getTransfer(fe);q===n.FLOAT&&(ae=n.RGBA32F),q===n.HALF_FLOAT&&(ae=n.RGBA16F),q===n.UNSIGNED_BYTE&&(ae=Be===Et?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(ae=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(ae=n.RGB5_A1)}return(ae===n.R16F||ae===n.R32F||ae===n.RG16F||ae===n.RG32F||ae===n.RGBA16F||ae===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function y(D,E){let q;return D?E===null||E===Tr||E===Ys?q=n.DEPTH24_STENCIL8:E===fi?q=n.DEPTH32F_STENCIL8:E===ka&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Tr||E===Ys?q=n.DEPTH_COMPONENT24:E===fi?q=n.DEPTH_COMPONENT32F:E===ka&&(q=n.DEPTH_COMPONENT16),q}function I(D,E){return v(D)===!0||D.isFramebufferTexture&&D.minFilter!==un&&D.minFilter!==Si?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function N(D){const E=D.target;E.removeEventListener("dispose",N),P(E),E.isVideoTexture&&u.delete(E)}function L(D){const E=D.target;E.removeEventListener("dispose",L),b(E)}function P(D){const E=i.get(D);if(E.__webglInit===void 0)return;const q=D.source,fe=f.get(q);if(fe){const me=fe[E.__cacheKey];me.usedTimes--,me.usedTimes===0&&S(D),Object.keys(fe).length===0&&f.delete(q)}i.remove(D)}function S(D){const E=i.get(D);n.deleteTexture(E.__webglTexture);const q=D.source,fe=f.get(q);delete fe[E.__cacheKey],a.memory.textures--}function b(D){const E=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(E.__webglFramebuffer[fe]))for(let me=0;me<E.__webglFramebuffer[fe].length;me++)n.deleteFramebuffer(E.__webglFramebuffer[fe][me]);else n.deleteFramebuffer(E.__webglFramebuffer[fe]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[fe])}else{if(Array.isArray(E.__webglFramebuffer))for(let fe=0;fe<E.__webglFramebuffer.length;fe++)n.deleteFramebuffer(E.__webglFramebuffer[fe]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let fe=0;fe<E.__webglColorRenderbuffer.length;fe++)E.__webglColorRenderbuffer[fe]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[fe]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const q=D.textures;for(let fe=0,me=q.length;fe<me;fe++){const ae=i.get(q[fe]);ae.__webglTexture&&(n.deleteTexture(ae.__webglTexture),a.memory.textures--),i.remove(q[fe])}i.remove(D)}let C=0;function H(){C=0}function B(){const D=C;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),C+=1,D}function k(D){const E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function O(D,E){const q=i.get(D);if(D.isVideoTexture&&He(D),D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){const fe=D.image;if(fe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(q,D,E);return}}t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+E)}function G(D,E){const q=i.get(D);if(D.version>0&&q.__version!==D.version){ee(q,D,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+E)}function Z(D,E){const q=i.get(D);if(D.version>0&&q.__version!==D.version){ee(q,D,E);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+E)}function W(D,E){const q=i.get(D);if(D.version>0&&q.__version!==D.version){oe(q,D,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+E)}const de={[ru]:n.REPEAT,[qr]:n.CLAMP_TO_EDGE,[su]:n.MIRRORED_REPEAT},ue={[un]:n.NEAREST,[r0]:n.NEAREST_MIPMAP_NEAREST,[Ja]:n.NEAREST_MIPMAP_LINEAR,[Si]:n.LINEAR,[zl]:n.LINEAR_MIPMAP_NEAREST,[Yr]:n.LINEAR_MIPMAP_LINEAR},V={[c0]:n.NEVER,[m0]:n.ALWAYS,[u0]:n.LESS,[gm]:n.LEQUAL,[d0]:n.EQUAL,[p0]:n.GEQUAL,[h0]:n.GREATER,[f0]:n.NOTEQUAL};function te(D,E){if(E.type===fi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Si||E.magFilter===zl||E.magFilter===Ja||E.magFilter===Yr||E.minFilter===Si||E.minFilter===zl||E.minFilter===Ja||E.minFilter===Yr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,de[E.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,de[E.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,de[E.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,ue[E.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,ue[E.minFilter]),E.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,V[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===un||E.minFilter!==Ja&&E.minFilter!==Yr||E.type===fi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Te(D,E){let q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",N));const fe=E.source;let me=f.get(fe);me===void 0&&(me={},f.set(fe,me));const ae=k(E);if(ae!==D.__cacheKey){me[ae]===void 0&&(me[ae]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),me[ae].usedTimes++;const Be=me[D.__cacheKey];Be!==void 0&&(me[D.__cacheKey].usedTimes--,Be.usedTimes===0&&S(E)),D.__cacheKey=ae,D.__webglTexture=me[ae].texture}return q}function ee(D,E,q){let fe=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(fe=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(fe=n.TEXTURE_3D);const me=Te(D,E),ae=E.source;t.bindTexture(fe,D.__webglTexture,n.TEXTURE0+q);const Be=i.get(ae);if(ae.version!==Be.__version||me===!0){t.activeTexture(n.TEXTURE0+q);const Ne=gt.getPrimaries(gt.workingColorSpace),he=E.colorSpace===dr?null:gt.getPrimaries(E.colorSpace),$=E.colorSpace===dr||Ne===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let Q=x(E.image,!1,r.maxTextureSize);Q=ot(E,Q);const ve=s.convert(E.format,E.colorSpace),Ee=s.convert(E.type);let ke=M(E.internalFormat,ve,Ee,E.colorSpace,E.isVideoTexture);te(fe,E);let De;const _e=E.mipmaps,Fe=E.isVideoTexture!==!0,qe=Be.__version===void 0||me===!0,U=ae.dataReady,Se=I(E,Q);if(E.isDepthTexture)ke=y(E.format===Ks,E.type),qe&&(Fe?t.texStorage2D(n.TEXTURE_2D,1,ke,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,ke,Q.width,Q.height,0,ve,Ee,null));else if(E.isDataTexture)if(_e.length>0){Fe&&qe&&t.texStorage2D(n.TEXTURE_2D,Se,ke,_e[0].width,_e[0].height);for(let Y=0,se=_e.length;Y<se;Y++)De=_e[Y],Fe?U&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,De.width,De.height,ve,Ee,De.data):t.texImage2D(n.TEXTURE_2D,Y,ke,De.width,De.height,0,ve,Ee,De.data);E.generateMipmaps=!1}else Fe?(qe&&t.texStorage2D(n.TEXTURE_2D,Se,ke,Q.width,Q.height),U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Q.width,Q.height,ve,Ee,Q.data)):t.texImage2D(n.TEXTURE_2D,0,ke,Q.width,Q.height,0,ve,Ee,Q.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Fe&&qe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,ke,_e[0].width,_e[0].height,Q.depth);for(let Y=0,se=_e.length;Y<se;Y++)if(De=_e[Y],E.format!==Qn)if(ve!==null)if(Fe){if(U)if(E.layerUpdates.size>0){const Me=sf(De.width,De.height,E.format,E.type);for(const Ce of E.layerUpdates){const et=De.data.subarray(Ce*Me/De.data.BYTES_PER_ELEMENT,(Ce+1)*Me/De.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,Ce,De.width,De.height,1,ve,et)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,De.width,De.height,Q.depth,ve,De.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,ke,De.width,De.height,Q.depth,0,De.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?U&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,De.width,De.height,Q.depth,ve,Ee,De.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Y,ke,De.width,De.height,Q.depth,0,ve,Ee,De.data)}else{Fe&&qe&&t.texStorage2D(n.TEXTURE_2D,Se,ke,_e[0].width,_e[0].height);for(let Y=0,se=_e.length;Y<se;Y++)De=_e[Y],E.format!==Qn?ve!==null?Fe?U&&t.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,De.width,De.height,ve,De.data):t.compressedTexImage2D(n.TEXTURE_2D,Y,ke,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?U&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,De.width,De.height,ve,Ee,De.data):t.texImage2D(n.TEXTURE_2D,Y,ke,De.width,De.height,0,ve,Ee,De.data)}else if(E.isDataArrayTexture)if(Fe){if(qe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,ke,Q.width,Q.height,Q.depth),U)if(E.layerUpdates.size>0){const Y=sf(Q.width,Q.height,E.format,E.type);for(const se of E.layerUpdates){const Me=Q.data.subarray(se*Y/Q.data.BYTES_PER_ELEMENT,(se+1)*Y/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,se,Q.width,Q.height,1,ve,Ee,Me)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ve,Ee,Q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ke,Q.width,Q.height,Q.depth,0,ve,Ee,Q.data);else if(E.isData3DTexture)Fe?(qe&&t.texStorage3D(n.TEXTURE_3D,Se,ke,Q.width,Q.height,Q.depth),U&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ve,Ee,Q.data)):t.texImage3D(n.TEXTURE_3D,0,ke,Q.width,Q.height,Q.depth,0,ve,Ee,Q.data);else if(E.isFramebufferTexture){if(qe)if(Fe)t.texStorage2D(n.TEXTURE_2D,Se,ke,Q.width,Q.height);else{let Y=Q.width,se=Q.height;for(let Me=0;Me<Se;Me++)t.texImage2D(n.TEXTURE_2D,Me,ke,Y,se,0,ve,Ee,null),Y>>=1,se>>=1}}else if(_e.length>0){if(Fe&&qe){const Y=ze(_e[0]);t.texStorage2D(n.TEXTURE_2D,Se,ke,Y.width,Y.height)}for(let Y=0,se=_e.length;Y<se;Y++)De=_e[Y],Fe?U&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,ve,Ee,De):t.texImage2D(n.TEXTURE_2D,Y,ke,ve,Ee,De);E.generateMipmaps=!1}else if(Fe){if(qe){const Y=ze(Q);t.texStorage2D(n.TEXTURE_2D,Se,ke,Y.width,Y.height)}U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,Ee,Q)}else t.texImage2D(n.TEXTURE_2D,0,ke,ve,Ee,Q);v(E)&&m(fe),Be.__version=ae.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function oe(D,E,q){if(E.image.length!==6)return;const fe=Te(D,E),me=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+q);const ae=i.get(me);if(me.version!==ae.__version||fe===!0){t.activeTexture(n.TEXTURE0+q);const Be=gt.getPrimaries(gt.workingColorSpace),Ne=E.colorSpace===dr?null:gt.getPrimaries(E.colorSpace),he=E.colorSpace===dr||Be===Ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);const $=E.isCompressedTexture||E.image[0].isCompressedTexture,Q=E.image[0]&&E.image[0].isDataTexture,ve=[];for(let se=0;se<6;se++)!$&&!Q?ve[se]=x(E.image[se],!0,r.maxCubemapSize):ve[se]=Q?E.image[se].image:E.image[se],ve[se]=ot(E,ve[se]);const Ee=ve[0],ke=s.convert(E.format,E.colorSpace),De=s.convert(E.type),_e=M(E.internalFormat,ke,De,E.colorSpace),Fe=E.isVideoTexture!==!0,qe=ae.__version===void 0||fe===!0,U=me.dataReady;let Se=I(E,Ee);te(n.TEXTURE_CUBE_MAP,E);let Y;if($){Fe&&qe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,_e,Ee.width,Ee.height);for(let se=0;se<6;se++){Y=ve[se].mipmaps;for(let Me=0;Me<Y.length;Me++){const Ce=Y[Me];E.format!==Qn?ke!==null?Fe?U&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Me,0,0,Ce.width,Ce.height,ke,Ce.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Me,_e,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Me,0,0,Ce.width,Ce.height,ke,De,Ce.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Me,_e,Ce.width,Ce.height,0,ke,De,Ce.data)}}}else{if(Y=E.mipmaps,Fe&&qe){Y.length>0&&Se++;const se=ze(ve[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,_e,se.width,se.height)}for(let se=0;se<6;se++)if(Q){Fe?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,ve[se].width,ve[se].height,ke,De,ve[se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,_e,ve[se].width,ve[se].height,0,ke,De,ve[se].data);for(let Me=0;Me<Y.length;Me++){const et=Y[Me].image[se].image;Fe?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Me+1,0,0,et.width,et.height,ke,De,et.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Me+1,_e,et.width,et.height,0,ke,De,et.data)}}else{Fe?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,ke,De,ve[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,_e,ke,De,ve[se]);for(let Me=0;Me<Y.length;Me++){const Ce=Y[Me];Fe?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Me+1,0,0,ke,De,Ce.image[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Me+1,_e,ke,De,Ce.image[se])}}}v(E)&&m(n.TEXTURE_CUBE_MAP),ae.__version=me.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function Ae(D,E,q,fe,me,ae){const Be=s.convert(q.format,q.colorSpace),Ne=s.convert(q.type),he=M(q.internalFormat,Be,Ne,q.colorSpace),$=i.get(E),Q=i.get(q);if(Q.__renderTarget=E,!$.__hasExternalTextures){const ve=Math.max(1,E.width>>ae),Ee=Math.max(1,E.height>>ae);me===n.TEXTURE_3D||me===n.TEXTURE_2D_ARRAY?t.texImage3D(me,ae,he,ve,Ee,E.depth,0,Be,Ne,null):t.texImage2D(me,ae,he,ve,Ee,0,Be,Ne,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),Ye(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,me,Q.__webglTexture,0,Xe(E)):(me===n.TEXTURE_2D||me>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,fe,me,Q.__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function le(D,E,q){if(n.bindRenderbuffer(n.RENDERBUFFER,D),E.depthBuffer){const fe=E.depthTexture,me=fe&&fe.isDepthTexture?fe.type:null,ae=y(E.stencilBuffer,me),Be=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ne=Xe(E);Ye(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ne,ae,E.width,E.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne,ae,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ae,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Be,n.RENDERBUFFER,D)}else{const fe=E.textures;for(let me=0;me<fe.length;me++){const ae=fe[me],Be=s.convert(ae.format,ae.colorSpace),Ne=s.convert(ae.type),he=M(ae.internalFormat,Be,Ne,ae.colorSpace),$=Xe(E);q&&Ye(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,$,he,E.width,E.height):Ye(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$,he,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,he,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function we(D,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const fe=i.get(E.depthTexture);fe.__renderTarget=E,(!fe.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),O(E.depthTexture,0);const me=fe.__webglTexture,ae=Xe(E);if(E.depthTexture.format===Is)Ye(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,me,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,me,0);else if(E.depthTexture.format===Ks)Ye(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,me,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function Le(D){const E=i.get(D),q=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){const fe=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),fe){const me=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,fe.removeEventListener("dispose",me)};fe.addEventListener("dispose",me),E.__depthDisposeCallback=me}E.__boundDepthTexture=fe}if(D.depthTexture&&!E.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");we(E.__webglFramebuffer,D)}else if(q){E.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[fe]),E.__webglDepthbuffer[fe]===void 0)E.__webglDepthbuffer[fe]=n.createRenderbuffer(),le(E.__webglDepthbuffer[fe],D,!1);else{const me=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=E.__webglDepthbuffer[fe];n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,ae)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),le(E.__webglDepthbuffer,D,!1);else{const fe=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Oe(D,E,q){const fe=i.get(D);E!==void 0&&Ae(fe.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&Le(D)}function xe(D){const E=D.texture,q=i.get(D),fe=i.get(E);D.addEventListener("dispose",L);const me=D.textures,ae=D.isWebGLCubeRenderTarget===!0,Be=me.length>1;if(Be||(fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture()),fe.__version=E.version,a.memory.textures++),ae){q.__webglFramebuffer=[];for(let Ne=0;Ne<6;Ne++)if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer[Ne]=[];for(let he=0;he<E.mipmaps.length;he++)q.__webglFramebuffer[Ne][he]=n.createFramebuffer()}else q.__webglFramebuffer[Ne]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer=[];for(let Ne=0;Ne<E.mipmaps.length;Ne++)q.__webglFramebuffer[Ne]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Be)for(let Ne=0,he=me.length;Ne<he;Ne++){const $=i.get(me[Ne]);$.__webglTexture===void 0&&($.__webglTexture=n.createTexture(),a.memory.textures++)}if(D.samples>0&&Ye(D)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Ne=0;Ne<me.length;Ne++){const he=me[Ne];q.__webglColorRenderbuffer[Ne]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[Ne]);const $=s.convert(he.format,he.colorSpace),Q=s.convert(he.type),ve=M(he.internalFormat,$,Q,he.colorSpace,D.isXRRenderTarget===!0),Ee=Xe(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee,ve,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.RENDERBUFFER,q.__webglColorRenderbuffer[Ne])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),le(q.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ae){t.bindTexture(n.TEXTURE_CUBE_MAP,fe.__webglTexture),te(n.TEXTURE_CUBE_MAP,E);for(let Ne=0;Ne<6;Ne++)if(E.mipmaps&&E.mipmaps.length>0)for(let he=0;he<E.mipmaps.length;he++)Ae(q.__webglFramebuffer[Ne][he],D,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,he);else Ae(q.__webglFramebuffer[Ne],D,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0);v(E)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Be){for(let Ne=0,he=me.length;Ne<he;Ne++){const $=me[Ne],Q=i.get($);t.bindTexture(n.TEXTURE_2D,Q.__webglTexture),te(n.TEXTURE_2D,$),Ae(q.__webglFramebuffer,D,$,n.COLOR_ATTACHMENT0+Ne,n.TEXTURE_2D,0),v($)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let Ne=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Ne=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ne,fe.__webglTexture),te(Ne,E),E.mipmaps&&E.mipmaps.length>0)for(let he=0;he<E.mipmaps.length;he++)Ae(q.__webglFramebuffer[he],D,E,n.COLOR_ATTACHMENT0,Ne,he);else Ae(q.__webglFramebuffer,D,E,n.COLOR_ATTACHMENT0,Ne,0);v(E)&&m(Ne),t.unbindTexture()}D.depthBuffer&&Le(D)}function ye(D){const E=D.textures;for(let q=0,fe=E.length;q<fe;q++){const me=E[q];if(v(me)){const ae=w(D),Be=i.get(me).__webglTexture;t.bindTexture(ae,Be),m(ae),t.unbindTexture()}}}const We=[],F=[];function nt(D){if(D.samples>0){if(Ye(D)===!1){const E=D.textures,q=D.width,fe=D.height;let me=n.COLOR_BUFFER_BIT;const ae=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Be=i.get(D),Ne=E.length>1;if(Ne)for(let he=0;he<E.length;he++)t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let he=0;he<E.length;he++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(me|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(me|=n.STENCIL_BUFFER_BIT)),Ne){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Be.__webglColorRenderbuffer[he]);const $=i.get(E[he]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,$,0)}n.blitFramebuffer(0,0,q,fe,0,0,q,fe,me,n.NEAREST),l===!0&&(We.length=0,F.length=0,We.push(n.COLOR_ATTACHMENT0+he),D.depthBuffer&&D.resolveDepthBuffer===!1&&(We.push(ae),F.push(ae),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,F)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,We))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ne)for(let he=0;he<E.length;he++){t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,Be.__webglColorRenderbuffer[he]);const $=i.get(E[he]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,$,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const E=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Xe(D){return Math.min(r.maxSamples,D.samples)}function Ye(D){const E=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function He(D){const E=a.render.frame;u.get(D)!==E&&(u.set(D,E),D.update())}function ot(D,E){const q=D.colorSpace,fe=D.format,me=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||q!==ea&&q!==dr&&(gt.getTransfer(q)===Et?(fe!==Qn||me!==Yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),E}function ze(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=H,this.setTexture2D=O,this.setTexture2DArray=G,this.setTexture3D=Z,this.setTextureCube=W,this.rebindTextures=Oe,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=Ye}function kS(n,e){function t(i,r=dr){let s;const a=gt.getTransfer(r);if(i===Yi)return n.UNSIGNED_BYTE;if(i===ud)return n.UNSIGNED_SHORT_4_4_4_4;if(i===dd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===um)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===lm)return n.BYTE;if(i===cm)return n.SHORT;if(i===ka)return n.UNSIGNED_SHORT;if(i===cd)return n.INT;if(i===Tr)return n.UNSIGNED_INT;if(i===fi)return n.FLOAT;if(i===ns)return n.HALF_FLOAT;if(i===dm)return n.ALPHA;if(i===hm)return n.RGB;if(i===Qn)return n.RGBA;if(i===fm)return n.LUMINANCE;if(i===pm)return n.LUMINANCE_ALPHA;if(i===Is)return n.DEPTH_COMPONENT;if(i===Ks)return n.DEPTH_STENCIL;if(i===hd)return n.RED;if(i===fd)return n.RED_INTEGER;if(i===mm)return n.RG;if(i===pd)return n.RG_INTEGER;if(i===md)return n.RGBA_INTEGER;if(i===ko||i===Uo||i===Io||i===Oo)if(a===Et)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ko)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Uo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Oo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ko)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Uo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Io)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Oo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===au||i===ou||i===lu||i===cu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===au)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ou)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===lu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===cu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===uu||i===du||i===hu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===uu||i===du)return a===Et?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===hu)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===fu||i===pu||i===mu||i===vu||i===gu||i===_u||i===xu||i===bu||i===yu||i===Mu||i===Su||i===wu||i===Eu||i===Tu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===fu)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pu)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===mu)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vu)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gu)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_u)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xu)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===bu)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yu)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Mu)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Su)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wu)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Eu)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Tu)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fo||i===Au||i===Cu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Fo)return a===Et?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Au)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Cu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vm||i===Ru||i===Pu||i===Du)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Fo)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ru)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Pu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Du)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ys?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class US extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Cs extends Pn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const IS={type:"move"};class hc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const v=t.getJointPose(x,i),m=this._getHandJoint(c,x);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,_=.005;c.inputState.pinching&&f>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(IS)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Cs;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const OS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FS=`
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

}`;class zS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new yn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ti({vertexShader:OS,fragmentShader:FS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Gt(new Wa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class BS extends is{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,f=null,p=null,_=null;const x=new zS,v=t.getContextAttributes();let m=null,w=null;const M=[],y=[],I=new Ge;let N=null;const L=new An;L.viewport=new Bt;const P=new An;P.viewport=new Bt;const S=[L,P],b=new US;let C=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let oe=M[ee];return oe===void 0&&(oe=new hc,M[ee]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(ee){let oe=M[ee];return oe===void 0&&(oe=new hc,M[ee]=oe),oe.getGripSpace()},this.getHand=function(ee){let oe=M[ee];return oe===void 0&&(oe=new hc,M[ee]=oe),oe.getHandSpace()};function B(ee){const oe=y.indexOf(ee.inputSource);if(oe===-1)return;const Ae=M[oe];Ae!==void 0&&(Ae.update(ee.inputSource,ee.frame,c||a),Ae.dispatchEvent({type:ee.type,data:ee.inputSource}))}function k(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",O);for(let ee=0;ee<M.length;ee++){const oe=y[ee];oe!==null&&(y[ee]=null,M[ee].disconnect(oe))}C=null,H=null,x.reset(),e.setRenderTarget(m),p=null,f=null,d=null,r=null,w=null,Te.stop(),i.isPresenting=!1,e.setPixelRatio(N),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){s=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(ee){if(r=ee,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",k),r.addEventListener("inputsourceschange",O),v.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(I),r.renderState.layers===void 0){const oe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,oe),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new Ti(p.framebufferWidth,p.framebufferHeight,{format:Qn,type:Yi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let oe=null,Ae=null,le=null;v.depth&&(le=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=v.stencil?Ks:Is,Ae=v.stencil?Ys:Tr);const we={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:s};d=new XRWebGLBinding(r,t),f=d.createProjectionLayer(we),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new Ti(f.textureWidth,f.textureHeight,{format:Qn,type:Yi,depthTexture:new yd(f.textureWidth,f.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Te.setContext(r),Te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function O(ee){for(let oe=0;oe<ee.removed.length;oe++){const Ae=ee.removed[oe],le=y.indexOf(Ae);le>=0&&(y[le]=null,M[le].disconnect(Ae))}for(let oe=0;oe<ee.added.length;oe++){const Ae=ee.added[oe];let le=y.indexOf(Ae);if(le===-1){for(let Le=0;Le<M.length;Le++)if(Le>=y.length){y.push(Ae),le=Le;break}else if(y[Le]===null){y[Le]=Ae,le=Le;break}if(le===-1)break}const we=M[le];we&&we.connect(Ae)}}const G=new z,Z=new z;function W(ee,oe,Ae){G.setFromMatrixPosition(oe.matrixWorld),Z.setFromMatrixPosition(Ae.matrixWorld);const le=G.distanceTo(Z),we=oe.projectionMatrix.elements,Le=Ae.projectionMatrix.elements,Oe=we[14]/(we[10]-1),xe=we[14]/(we[10]+1),ye=(we[9]+1)/we[5],We=(we[9]-1)/we[5],F=(we[8]-1)/we[0],nt=(Le[8]+1)/Le[0],Xe=Oe*F,Ye=Oe*nt,He=le/(-F+nt),ot=He*-F;if(oe.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(ot),ee.translateZ(He),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),we[10]===-1)ee.projectionMatrix.copy(oe.projectionMatrix),ee.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{const ze=Oe+He,D=xe+He,E=Xe-ot,q=Ye+(le-ot),fe=ye*xe/D*ze,me=We*xe/D*ze;ee.projectionMatrix.makePerspective(E,q,fe,me,ze,D),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function de(ee,oe){oe===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(oe.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;let oe=ee.near,Ae=ee.far;x.texture!==null&&(x.depthNear>0&&(oe=x.depthNear),x.depthFar>0&&(Ae=x.depthFar)),b.near=P.near=L.near=oe,b.far=P.far=L.far=Ae,(C!==b.near||H!==b.far)&&(r.updateRenderState({depthNear:b.near,depthFar:b.far}),C=b.near,H=b.far),L.layers.mask=ee.layers.mask|2,P.layers.mask=ee.layers.mask|4,b.layers.mask=L.layers.mask|P.layers.mask;const le=ee.parent,we=b.cameras;de(b,le);for(let Le=0;Le<we.length;Le++)de(we[Le],le);we.length===2?W(b,L,P):b.projectionMatrix.copy(L.projectionMatrix),ue(ee,b,le)};function ue(ee,oe,Ae){Ae===null?ee.matrix.copy(oe.matrixWorld):(ee.matrix.copy(Ae.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(oe.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(oe.projectionMatrix),ee.projectionMatrixInverse.copy(oe.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Ua*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(ee){l=ee,f!==null&&(f.fixedFoveation=ee),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ee)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let V=null;function te(ee,oe){if(u=oe.getViewerPose(c||a),_=oe,u!==null){const Ae=u.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let le=!1;Ae.length!==b.cameras.length&&(b.cameras.length=0,le=!0);for(let Le=0;Le<Ae.length;Le++){const Oe=Ae[Le];let xe=null;if(p!==null)xe=p.getViewport(Oe);else{const We=d.getViewSubImage(f,Oe);xe=We.viewport,Le===0&&(e.setRenderTargetTextures(w,We.colorTexture,f.ignoreDepthValues?void 0:We.depthStencilTexture),e.setRenderTarget(w))}let ye=S[Le];ye===void 0&&(ye=new An,ye.layers.enable(Le),ye.viewport=new Bt,S[Le]=ye),ye.matrix.fromArray(Oe.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(Oe.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(xe.x,xe.y,xe.width,xe.height),Le===0&&(b.matrix.copy(ye.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),le===!0&&b.cameras.push(ye)}const we=r.enabledFeatures;if(we&&we.includes("depth-sensing")){const Le=d.getDepthInformation(Ae[0]);Le&&Le.isValid&&Le.texture&&x.init(e,Le,r.renderState)}}for(let Ae=0;Ae<M.length;Ae++){const le=y[Ae],we=M[Ae];le!==null&&we!==void 0&&we.update(le,oe,c||a)}V&&V(ee,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),_=null}const Te=new Cm;Te.setAnimationLoop(te),this.setAnimationLoop=function(ee){V=ee},this.dispose=function(){}}}const Ir=new Ki,HS=new Pt;function VS(n,e){function t(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function i(v,m){m.color.getRGB(v.fogColor.value,Em(n)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function r(v,m,w,M,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(v,m):m.isMeshToonMaterial?(s(v,m),d(v,m)):m.isMeshPhongMaterial?(s(v,m),u(v,m)):m.isMeshStandardMaterial?(s(v,m),f(v,m),m.isMeshPhysicalMaterial&&p(v,m,y)):m.isMeshMatcapMaterial?(s(v,m),_(v,m)):m.isMeshDepthMaterial?s(v,m):m.isMeshDistanceMaterial?(s(v,m),x(v,m)):m.isMeshNormalMaterial?s(v,m):m.isLineBasicMaterial?(a(v,m),m.isLineDashedMaterial&&o(v,m)):m.isPointsMaterial?l(v,m,w,M):m.isSpriteMaterial?c(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,t(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===bn&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,t(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===bn&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,t(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,t(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);const w=e.get(m),M=w.envMap,y=w.envMapRotation;M&&(v.envMap.value=M,Ir.copy(y),Ir.x*=-1,Ir.y*=-1,Ir.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ir.y*=-1,Ir.z*=-1),v.envMapRotation.value.setFromMatrix4(HS.makeRotationFromEuler(Ir)),v.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap&&(v.lightMap.value=m.lightMap,v.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,v.lightMapTransform)),m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,v.aoMapTransform))}function a(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform))}function o(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function l(v,m,w,M){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*w,v.scale.value=M*.5,m.map&&(v.map.value=m.map,t(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function c(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function u(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function d(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function f(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,v.roughnessMapTransform)),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function p(v,m,w){v.ior.value=m.ior,m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===bn&&v.clearcoatNormalScale.value.negate())),m.dispersion>0&&(v.dispersion.value=m.dispersion),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=w.texture,v.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,v.specularIntensityMapTransform))}function _(v,m){m.matcap&&(v.matcap.value=m.matcap)}function x(v,m){const w=e.get(m).light;v.referencePosition.value.setFromMatrixPosition(w.matrixWorld),v.nearDistance.value=w.shadow.camera.near,v.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function GS(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,M){const y=M.program;i.uniformBlockBinding(w,y)}function c(w,M){let y=r[w.id];y===void 0&&(_(w),y=u(w),r[w.id]=y,w.addEventListener("dispose",v));const I=M.program;i.updateUBOMapping(w,I);const N=e.render.frame;s[w.id]!==N&&(f(w),s[w.id]=N)}function u(w){const M=d();w.__bindingPointIndex=M;const y=n.createBuffer(),I=w.__size,N=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,I,N),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,y),y}function d(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){const M=r[w.id],y=w.uniforms,I=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let N=0,L=y.length;N<L;N++){const P=Array.isArray(y[N])?y[N]:[y[N]];for(let S=0,b=P.length;S<b;S++){const C=P[S];if(p(C,N,S,I)===!0){const H=C.__offset,B=Array.isArray(C.value)?C.value:[C.value];let k=0;for(let O=0;O<B.length;O++){const G=B[O],Z=x(G);typeof G=="number"||typeof G=="boolean"?(C.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,H+k,C.__data)):G.isMatrix3?(C.__data[0]=G.elements[0],C.__data[1]=G.elements[1],C.__data[2]=G.elements[2],C.__data[3]=0,C.__data[4]=G.elements[3],C.__data[5]=G.elements[4],C.__data[6]=G.elements[5],C.__data[7]=0,C.__data[8]=G.elements[6],C.__data[9]=G.elements[7],C.__data[10]=G.elements[8],C.__data[11]=0):(G.toArray(C.__data,k),k+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(w,M,y,I){const N=w.value,L=M+"_"+y;if(I[L]===void 0)return typeof N=="number"||typeof N=="boolean"?I[L]=N:I[L]=N.clone(),!0;{const P=I[L];if(typeof N=="number"||typeof N=="boolean"){if(P!==N)return I[L]=N,!0}else if(P.equals(N)===!1)return P.copy(N),!0}return!1}function _(w){const M=w.uniforms;let y=0;const I=16;for(let L=0,P=M.length;L<P;L++){const S=Array.isArray(M[L])?M[L]:[M[L]];for(let b=0,C=S.length;b<C;b++){const H=S[b],B=Array.isArray(H.value)?H.value:[H.value];for(let k=0,O=B.length;k<O;k++){const G=B[k],Z=x(G),W=y%I,de=W%Z.boundary,ue=W+de;y+=de,ue!==0&&I-ue<Z.storage&&(y+=I-ue),H.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=y,y+=Z.storage}}}const N=y%I;return N>0&&(y+=I-N),w.__size=y,w.__cache={},this}function x(w){const M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=48,M.storage=48):w.isMatrix4?(M.boundary=64,M.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),M}function v(w){const M=w.target;M.removeEventListener("dispose",v);const y=a.indexOf(M.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function m(){for(const w in r)n.deleteBuffer(r[w]);a=[],r={},s={}}return{bind:l,update:c,dispose:m}}class WS{constructor(e={}){const{canvas:t=L0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const _=new Uint32Array(4),x=new Int32Array(4);let v=null,m=null;const w=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Fn,this.toneMapping=yr,this.toneMappingExposure=1;const y=this;let I=!1,N=0,L=0,P=null,S=-1,b=null;const C=new Bt,H=new Bt;let B=null;const k=new mt(0);let O=0,G=t.width,Z=t.height,W=1,de=null,ue=null;const V=new Bt(0,0,G,Z),te=new Bt(0,0,G,Z);let Te=!1;const ee=new xd;let oe=!1,Ae=!1;const le=new Pt,we=new Pt,Le=new z,Oe=new Bt,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ye=!1;function We(){return P===null?W:1}let F=i;function nt(A,X){return t.getContext(A,X)}try{const A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ld}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),F===null){const X="webgl2";if(F=nt(X,A),F===null)throw nt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Xe,Ye,He,ot,ze,D,E,q,fe,me,ae,Be,Ne,he,$,Q,ve,Ee,ke,De,_e,Fe,qe,U;function Se(){Xe=new Yy(F),Xe.init(),Fe=new kS(F,Xe),Ye=new Gy(F,Xe,e,Fe),He=new DS(F,Xe),Ye.reverseDepthBuffer&&f&&He.buffers.depth.setReversed(!0),ot=new Jy(F),ze=new vS,D=new NS(F,Xe,He,ze,Ye,Fe,ot),E=new Xy(y),q=new qy(y),fe=new sx(F),qe=new Hy(F,fe),me=new Ky(F,fe,ot,qe),ae=new eM(F,me,fe,ot),ke=new Qy(F,Ye,D),Q=new Wy(ze),Be=new mS(y,E,q,Xe,Ye,qe,Q),Ne=new VS(y,ze),he=new _S,$=new wS(Xe),Ee=new By(y,E,q,He,ae,p,l),ve=new RS(y,ae,Ye),U=new GS(F,ot,Ye,He),De=new Vy(F,Xe,ot),_e=new Zy(F,Xe,ot),ot.programs=Be.programs,y.capabilities=Ye,y.extensions=Xe,y.properties=ze,y.renderLists=he,y.shadowMap=ve,y.state=He,y.info=ot}Se();const Y=new BS(y,F);this.xr=Y,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const A=Xe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Xe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(A){A!==void 0&&(W=A,this.setSize(G,Z,!1))},this.getSize=function(A){return A.set(G,Z)},this.setSize=function(A,X,ie=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=A,Z=X,t.width=Math.floor(A*W),t.height=Math.floor(X*W),ie===!0&&(t.style.width=A+"px",t.style.height=X+"px"),this.setViewport(0,0,A,X)},this.getDrawingBufferSize=function(A){return A.set(G*W,Z*W).floor()},this.setDrawingBufferSize=function(A,X,ie){G=A,Z=X,W=ie,t.width=Math.floor(A*ie),t.height=Math.floor(X*ie),this.setViewport(0,0,A,X)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(V)},this.setViewport=function(A,X,ie,re){A.isVector4?V.set(A.x,A.y,A.z,A.w):V.set(A,X,ie,re),He.viewport(C.copy(V).multiplyScalar(W).round())},this.getScissor=function(A){return A.copy(te)},this.setScissor=function(A,X,ie,re){A.isVector4?te.set(A.x,A.y,A.z,A.w):te.set(A,X,ie,re),He.scissor(H.copy(te).multiplyScalar(W).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(A){He.setScissorTest(Te=A)},this.setOpaqueSort=function(A){de=A},this.setTransparentSort=function(A){ue=A},this.getClearColor=function(A){return A.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor.apply(Ee,arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha.apply(Ee,arguments)},this.clear=function(A=!0,X=!0,ie=!0){let re=0;if(A){let j=!1;if(P!==null){const Pe=P.texture.format;j=Pe===md||Pe===pd||Pe===fd}if(j){const Pe=P.texture.type,Ve=Pe===Yi||Pe===Tr||Pe===ka||Pe===Ys||Pe===ud||Pe===dd,Ke=Ee.getClearColor(),Ze=Ee.getClearAlpha(),rt=Ke.r,lt=Ke.g,Je=Ke.b;Ve?(_[0]=rt,_[1]=lt,_[2]=Je,_[3]=Ze,F.clearBufferuiv(F.COLOR,0,_)):(x[0]=rt,x[1]=lt,x[2]=Je,x[3]=Ze,F.clearBufferiv(F.COLOR,0,x))}else re|=F.COLOR_BUFFER_BIT}X&&(re|=F.DEPTH_BUFFER_BIT),ie&&(re|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),he.dispose(),$.dispose(),ze.dispose(),E.dispose(),q.dispose(),ae.dispose(),qe.dispose(),U.dispose(),Be.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Di),Y.removeEventListener("sessionend",ri),Zt.stop()};function se(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const A=ot.autoReset,X=ve.enabled,ie=ve.autoUpdate,re=ve.needsUpdate,j=ve.type;Se(),ot.autoReset=A,ve.enabled=X,ve.autoUpdate=ie,ve.needsUpdate=re,ve.type=j}function Ce(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function et(A){const X=A.target;X.removeEventListener("dispose",et),at(X)}function at(A){dt(A),ze.remove(A)}function dt(A){const X=ze.get(A).programs;X!==void 0&&(X.forEach(function(ie){Be.releaseProgram(ie)}),A.isShaderMaterial&&Be.releaseShaderCache(A))}this.renderBufferDirect=function(A,X,ie,re,j,Pe){X===null&&(X=xe);const Ve=j.isMesh&&j.matrixWorld.determinant()<0,Ke=ra(A,X,ie,re,j);He.setMaterial(re,Ve);let Ze=ie.index,rt=1;if(re.wireframe===!0){if(Ze=me.getWireframeAttribute(ie),Ze===void 0)return;rt=2}const lt=ie.drawRange,Je=ie.attributes.position;let xt=lt.start*rt,Ct=(lt.start+lt.count)*rt;Pe!==null&&(xt=Math.max(xt,Pe.start*rt),Ct=Math.min(Ct,(Pe.start+Pe.count)*rt)),Ze!==null?(xt=Math.max(xt,0),Ct=Math.min(Ct,Ze.count)):Je!=null&&(xt=Math.max(xt,0),Ct=Math.min(Ct,Je.count));const Dt=Ct-xt;if(Dt<0||Dt===1/0)return;qe.setup(j,re,Ke,ie,Ze);let Sn,yt=De;if(Ze!==null&&(Sn=fe.get(Ze),yt=_e,yt.setIndex(Sn)),j.isMesh)re.wireframe===!0?(He.setLineWidth(re.wireframeLinewidth*We()),yt.setMode(F.LINES)):yt.setMode(F.TRIANGLES);else if(j.isLine){let Qe=re.linewidth;Qe===void 0&&(Qe=1),He.setLineWidth(Qe*We()),j.isLineSegments?yt.setMode(F.LINES):j.isLineLoop?yt.setMode(F.LINE_LOOP):yt.setMode(F.LINE_STRIP)}else j.isPoints?yt.setMode(F.POINTS):j.isSprite&&yt.setMode(F.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)yt.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(Xe.get("WEBGL_multi_draw"))yt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const Qe=j._multiDrawStarts,ki=j._multiDrawCounts,Mt=j._multiDrawCount,ai=Ze?fe.get(Ze).bytesPerElement:1,rs=ze.get(re).currentProgram.getUniforms();for(let Dn=0;Dn<Mt;Dn++)rs.setValue(F,"_gl_DrawID",Dn),yt.render(Qe[Dn]/ai,ki[Dn])}else if(j.isInstancedMesh)yt.renderInstances(xt,Dt,j.count);else if(ie.isInstancedBufferGeometry){const Qe=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,ki=Math.min(ie.instanceCount,Qe);yt.renderInstances(xt,Dt,ki)}else yt.render(xt,Dt)};function tt(A,X,ie){A.transparent===!0&&A.side===di&&A.forceSinglePass===!1?(A.side=bn,A.needsUpdate=!0,It(A,X,ie),A.side=qi,A.needsUpdate=!0,It(A,X,ie),A.side=di):It(A,X,ie)}this.compile=function(A,X,ie=null){ie===null&&(ie=A),m=$.get(ie),m.init(X),M.push(m),ie.traverseVisible(function(j){j.isLight&&j.layers.test(X.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))}),A!==ie&&A.traverseVisible(function(j){j.isLight&&j.layers.test(X.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))}),m.setupLights();const re=new Set;return A.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const Pe=j.material;if(Pe)if(Array.isArray(Pe))for(let Ve=0;Ve<Pe.length;Ve++){const Ke=Pe[Ve];tt(Ke,ie,j),re.add(Ke)}else tt(Pe,ie,j),re.add(Pe)}),M.pop(),m=null,re},this.compileAsync=function(A,X,ie=null){const re=this.compile(A,X,ie);return new Promise(j=>{function Pe(){if(re.forEach(function(Ve){ze.get(Ve).currentProgram.isReady()&&re.delete(Ve)}),re.size===0){j(A);return}setTimeout(Pe,10)}Xe.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Nt=null;function kt(A){Nt&&Nt(A)}function Di(){Zt.stop()}function ri(){Zt.start()}const Zt=new Cm;Zt.setAnimationLoop(kt),typeof self<"u"&&Zt.setContext(self),this.setAnimationLoop=function(A){Nt=A,Y.setAnimationLoop(A),A===null?Zt.stop():Zt.start()},Y.addEventListener("sessionstart",Di),Y.addEventListener("sessionend",ri),this.render=function(A,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(X),X=Y.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,X,P),m=$.get(A,M.length),m.init(X),M.push(m),we.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),ee.setFromProjectionMatrix(we),Ae=this.localClippingEnabled,oe=Q.init(this.clippingPlanes,Ae),v=he.get(A,w.length),v.init(),w.push(v),Y.enabled===!0&&Y.isPresenting===!0){const Pe=y.xr.getDepthSensingMesh();Pe!==null&&si(Pe,X,-1/0,y.sortObjects)}si(A,X,0,y.sortObjects),v.finish(),y.sortObjects===!0&&v.sort(de,ue),ye=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,ye&&Ee.addToRenderList(v,A),this.info.render.frame++,oe===!0&&Q.beginShadows();const ie=m.state.shadowsArray;ve.render(ie,A,X),oe===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();const re=v.opaque,j=v.transmissive;if(m.setupLights(),X.isArrayCamera){const Pe=X.cameras;if(j.length>0)for(let Ve=0,Ke=Pe.length;Ve<Ke;Ve++){const Ze=Pe[Ve];Vn(re,j,A,Ze)}ye&&Ee.render(A);for(let Ve=0,Ke=Pe.length;Ve<Ke;Ve++){const Ze=Pe[Ve];Li(v,A,Ze,Ze.viewport)}}else j.length>0&&Vn(re,j,A,X),ye&&Ee.render(A),Li(v,A,X);P!==null&&(D.updateMultisampleRenderTarget(P),D.updateRenderTargetMipmap(P)),A.isScene===!0&&A.onAfterRender(y,A,X),qe.resetDefaultState(),S=-1,b=null,M.pop(),M.length>0?(m=M[M.length-1],oe===!0&&Q.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,w.pop(),w.length>0?v=w[w.length-1]:v=null};function si(A,X,ie,re){if(A.visible===!1)return;if(A.layers.test(X.layers)){if(A.isGroup)ie=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(X);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ee.intersectsSprite(A)){re&&Oe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(we);const Ve=ae.update(A),Ke=A.material;Ke.visible&&v.push(A,Ve,Ke,ie,Oe.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ee.intersectsObject(A))){const Ve=ae.update(A),Ke=A.material;if(re&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Oe.copy(A.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),Oe.copy(Ve.boundingSphere.center)),Oe.applyMatrix4(A.matrixWorld).applyMatrix4(we)),Array.isArray(Ke)){const Ze=Ve.groups;for(let rt=0,lt=Ze.length;rt<lt;rt++){const Je=Ze[rt],xt=Ke[Je.materialIndex];xt&&xt.visible&&v.push(A,Ve,xt,ie,Oe.z,Je)}}else Ke.visible&&v.push(A,Ve,Ke,ie,Oe.z,null)}}const Pe=A.children;for(let Ve=0,Ke=Pe.length;Ve<Ke;Ve++)si(Pe[Ve],X,ie,re)}function Li(A,X,ie,re){const j=A.opaque,Pe=A.transmissive,Ve=A.transparent;m.setupLightsView(ie),oe===!0&&Q.setGlobalState(y.clippingPlanes,ie),re&&He.viewport(C.copy(re)),j.length>0&&er(j,X,ie),Pe.length>0&&er(Pe,X,ie),Ve.length>0&&er(Ve,X,ie),He.buffers.depth.setTest(!0),He.buffers.depth.setMask(!0),He.buffers.color.setMask(!0),He.setPolygonOffset(!1)}function Vn(A,X,ie,re){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[re.id]===void 0&&(m.state.transmissionRenderTarget[re.id]=new Ti(1,1,{generateMipmaps:!0,type:Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float")?ns:Yi,minFilter:Yr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));const Pe=m.state.transmissionRenderTarget[re.id],Ve=re.viewport||C;Pe.setSize(Ve.z,Ve.w);const Ke=y.getRenderTarget();y.setRenderTarget(Pe),y.getClearColor(k),O=y.getClearAlpha(),O<1&&y.setClearColor(16777215,.5),y.clear(),ye&&Ee.render(ie);const Ze=y.toneMapping;y.toneMapping=yr;const rt=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),m.setupLightsView(re),oe===!0&&Q.setGlobalState(y.clippingPlanes,re),er(A,ie,re),D.updateMultisampleRenderTarget(Pe),D.updateRenderTargetMipmap(Pe),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let Je=0,xt=X.length;Je<xt;Je++){const Ct=X[Je],Dt=Ct.object,Sn=Ct.geometry,yt=Ct.material,Qe=Ct.group;if(yt.side===di&&Dt.layers.test(re.layers)){const ki=yt.side;yt.side=bn,yt.needsUpdate=!0,Ue(Dt,ie,re,Sn,yt,Qe),yt.side=ki,yt.needsUpdate=!0,lt=!0}}lt===!0&&(D.updateMultisampleRenderTarget(Pe),D.updateRenderTargetMipmap(Pe))}y.setRenderTarget(Ke),y.setClearColor(k,O),rt!==void 0&&(re.viewport=rt),y.toneMapping=Ze}function er(A,X,ie){const re=X.isScene===!0?X.overrideMaterial:null;for(let j=0,Pe=A.length;j<Pe;j++){const Ve=A[j],Ke=Ve.object,Ze=Ve.geometry,rt=re===null?Ve.material:re,lt=Ve.group;Ke.layers.test(ie.layers)&&Ue(Ke,X,ie,Ze,rt,lt)}}function Ue(A,X,ie,re,j,Pe){A.onBeforeRender(y,X,ie,re,j,Pe),A.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),j.onBeforeRender(y,X,ie,re,A,Pe),j.transparent===!0&&j.side===di&&j.forceSinglePass===!1?(j.side=bn,j.needsUpdate=!0,y.renderBufferDirect(ie,X,re,j,A,Pe),j.side=qi,j.needsUpdate=!0,y.renderBufferDirect(ie,X,re,j,A,Pe),j.side=di):y.renderBufferDirect(ie,X,re,j,A,Pe),A.onAfterRender(y,X,ie,re,j,Pe)}function It(A,X,ie){X.isScene!==!0&&(X=xe);const re=ze.get(A),j=m.state.lights,Pe=m.state.shadowsArray,Ve=j.state.version,Ke=Be.getParameters(A,j.state,Pe,X,ie),Ze=Be.getProgramCacheKey(Ke);let rt=re.programs;re.environment=A.isMeshStandardMaterial?X.environment:null,re.fog=X.fog,re.envMap=(A.isMeshStandardMaterial?q:E).get(A.envMap||re.environment),re.envMapRotation=re.environment!==null&&A.envMap===null?X.environmentRotation:A.envMapRotation,rt===void 0&&(A.addEventListener("dispose",et),rt=new Map,re.programs=rt);let lt=rt.get(Ze);if(lt!==void 0){if(re.currentProgram===lt&&re.lightsStateVersion===Ve)return Ni(A,Ke),lt}else Ke.uniforms=Be.getUniforms(A),A.onBeforeCompile(Ke,y),lt=Be.acquireProgram(Ke,Ze),rt.set(Ze,lt),re.uniforms=Ke.uniforms;const Je=re.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Je.clippingPlanes=Q.uniform),Ni(A,Ke),re.needsLights=qa(A),re.lightsStateVersion=Ve,re.needsLights&&(Je.ambientLightColor.value=j.state.ambient,Je.lightProbe.value=j.state.probe,Je.directionalLights.value=j.state.directional,Je.directionalLightShadows.value=j.state.directionalShadow,Je.spotLights.value=j.state.spot,Je.spotLightShadows.value=j.state.spotShadow,Je.rectAreaLights.value=j.state.rectArea,Je.ltc_1.value=j.state.rectAreaLTC1,Je.ltc_2.value=j.state.rectAreaLTC2,Je.pointLights.value=j.state.point,Je.pointLightShadows.value=j.state.pointShadow,Je.hemisphereLights.value=j.state.hemi,Je.directionalShadowMap.value=j.state.directionalShadowMap,Je.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Je.spotShadowMap.value=j.state.spotShadowMap,Je.spotLightMatrix.value=j.state.spotLightMatrix,Je.spotLightMap.value=j.state.spotLightMap,Je.pointShadowMap.value=j.state.pointShadowMap,Je.pointShadowMatrix.value=j.state.pointShadowMatrix),re.currentProgram=lt,re.uniformsList=null,lt}function hn(A){if(A.uniformsList===null){const X=A.currentProgram.getUniforms();A.uniformsList=zo.seqWithValue(X.seq,A.uniforms)}return A.uniformsList}function Ni(A,X){const ie=ze.get(A);ie.outputColorSpace=X.outputColorSpace,ie.batching=X.batching,ie.batchingColor=X.batchingColor,ie.instancing=X.instancing,ie.instancingColor=X.instancingColor,ie.instancingMorph=X.instancingMorph,ie.skinning=X.skinning,ie.morphTargets=X.morphTargets,ie.morphNormals=X.morphNormals,ie.morphColors=X.morphColors,ie.morphTargetsCount=X.morphTargetsCount,ie.numClippingPlanes=X.numClippingPlanes,ie.numIntersection=X.numClipIntersection,ie.vertexAlphas=X.vertexAlphas,ie.vertexTangents=X.vertexTangents,ie.toneMapping=X.toneMapping}function ra(A,X,ie,re,j){X.isScene!==!0&&(X=xe),D.resetTextureUnits();const Pe=X.fog,Ve=re.isMeshStandardMaterial?X.environment:null,Ke=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ea,Ze=(re.isMeshStandardMaterial?q:E).get(re.envMap||Ve),rt=re.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,lt=!!ie.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),Je=!!ie.morphAttributes.position,xt=!!ie.morphAttributes.normal,Ct=!!ie.morphAttributes.color;let Dt=yr;re.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Dt=y.toneMapping);const Sn=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,yt=Sn!==void 0?Sn.length:0,Qe=ze.get(re),ki=m.state.lights;if(oe===!0&&(Ae===!0||A!==b)){const Gn=A===b&&re.id===S;Q.setState(re,A,Gn)}let Mt=!1;re.version===Qe.__version?(Qe.needsLights&&Qe.lightsStateVersion!==ki.state.version||Qe.outputColorSpace!==Ke||j.isBatchedMesh&&Qe.batching===!1||!j.isBatchedMesh&&Qe.batching===!0||j.isBatchedMesh&&Qe.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Qe.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Qe.instancing===!1||!j.isInstancedMesh&&Qe.instancing===!0||j.isSkinnedMesh&&Qe.skinning===!1||!j.isSkinnedMesh&&Qe.skinning===!0||j.isInstancedMesh&&Qe.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Qe.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Qe.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Qe.instancingMorph===!1&&j.morphTexture!==null||Qe.envMap!==Ze||re.fog===!0&&Qe.fog!==Pe||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==Q.numPlanes||Qe.numIntersection!==Q.numIntersection)||Qe.vertexAlphas!==rt||Qe.vertexTangents!==lt||Qe.morphTargets!==Je||Qe.morphNormals!==xt||Qe.morphColors!==Ct||Qe.toneMapping!==Dt||Qe.morphTargetsCount!==yt)&&(Mt=!0):(Mt=!0,Qe.__version=re.version);let ai=Qe.currentProgram;Mt===!0&&(ai=It(re,X,j));let rs=!1,Dn=!1,sa=!1;const Lt=ai.getUniforms(),_i=Qe.uniforms;if(He.useProgram(ai.program)&&(rs=!0,Dn=!0,sa=!0),re.id!==S&&(S=re.id,Dn=!0),rs||b!==A){He.buffers.depth.getReversed()?(le.copy(A.projectionMatrix),k0(le),U0(le),Lt.setValue(F,"projectionMatrix",le)):Lt.setValue(F,"projectionMatrix",A.projectionMatrix),Lt.setValue(F,"viewMatrix",A.matrixWorldInverse);const tr=Lt.map.cameraPosition;tr!==void 0&&tr.setValue(F,Le.setFromMatrixPosition(A.matrixWorld)),Ye.logarithmicDepthBuffer&&Lt.setValue(F,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&Lt.setValue(F,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,Dn=!0,sa=!0)}if(j.isSkinnedMesh){Lt.setOptional(F,j,"bindMatrix"),Lt.setOptional(F,j,"bindMatrixInverse");const Gn=j.skeleton;Gn&&(Gn.boneTexture===null&&Gn.computeBoneTexture(),Lt.setValue(F,"boneTexture",Gn.boneTexture,D))}j.isBatchedMesh&&(Lt.setOptional(F,j,"batchingTexture"),Lt.setValue(F,"batchingTexture",j._matricesTexture,D),Lt.setOptional(F,j,"batchingIdTexture"),Lt.setValue(F,"batchingIdTexture",j._indirectTexture,D),Lt.setOptional(F,j,"batchingColorTexture"),j._colorsTexture!==null&&Lt.setValue(F,"batchingColorTexture",j._colorsTexture,D));const aa=ie.morphAttributes;if((aa.position!==void 0||aa.normal!==void 0||aa.color!==void 0)&&ke.update(j,ie,ai),(Dn||Qe.receiveShadow!==j.receiveShadow)&&(Qe.receiveShadow=j.receiveShadow,Lt.setValue(F,"receiveShadow",j.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(_i.envMap.value=Ze,_i.flipEnvMap.value=Ze.isCubeTexture&&Ze.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&X.environment!==null&&(_i.envMapIntensity.value=X.environmentIntensity),Dn&&(Lt.setValue(F,"toneMappingExposure",y.toneMappingExposure),Qe.needsLights&&Cl(_i,sa),Pe&&re.fog===!0&&Ne.refreshFogUniforms(_i,Pe),Ne.refreshMaterialUniforms(_i,re,W,Z,m.state.transmissionRenderTarget[A.id]),zo.upload(F,hn(Qe),_i,D)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(zo.upload(F,hn(Qe),_i,D),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&Lt.setValue(F,"center",j.center),Lt.setValue(F,"modelViewMatrix",j.modelViewMatrix),Lt.setValue(F,"normalMatrix",j.normalMatrix),Lt.setValue(F,"modelMatrix",j.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){const Gn=re.uniformsGroups;for(let tr=0,nr=Gn.length;tr<nr;tr++){const Od=Gn[tr];U.update(Od,ai),U.bind(Od,ai)}}return ai}function Cl(A,X){A.ambientLightColor.needsUpdate=X,A.lightProbe.needsUpdate=X,A.directionalLights.needsUpdate=X,A.directionalLightShadows.needsUpdate=X,A.pointLights.needsUpdate=X,A.pointLightShadows.needsUpdate=X,A.spotLights.needsUpdate=X,A.spotLightShadows.needsUpdate=X,A.rectAreaLights.needsUpdate=X,A.hemisphereLights.needsUpdate=X}function qa(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(A,X,ie){ze.get(A.texture).__webglTexture=X,ze.get(A.depthTexture).__webglTexture=ie;const re=ze.get(A);re.__hasExternalTextures=!0,re.__autoAllocateDepthBuffer=ie===void 0,re.__autoAllocateDepthBuffer||Xe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),re.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,X){const ie=ze.get(A);ie.__webglFramebuffer=X,ie.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(A,X=0,ie=0){P=A,N=X,L=ie;let re=!0,j=null,Pe=!1,Ve=!1;if(A){const Ze=ze.get(A);if(Ze.__useDefaultFramebuffer!==void 0)He.bindFramebuffer(F.FRAMEBUFFER,null),re=!1;else if(Ze.__webglFramebuffer===void 0)D.setupRenderTarget(A);else if(Ze.__hasExternalTextures)D.rebindTextures(A,ze.get(A.texture).__webglTexture,ze.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Je=A.depthTexture;if(Ze.__boundDepthTexture!==Je){if(Je!==null&&ze.has(Je)&&(A.width!==Je.image.width||A.height!==Je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(A)}}const rt=A.texture;(rt.isData3DTexture||rt.isDataArrayTexture||rt.isCompressedArrayTexture)&&(Ve=!0);const lt=ze.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(lt[X])?j=lt[X][ie]:j=lt[X],Pe=!0):A.samples>0&&D.useMultisampledRTT(A)===!1?j=ze.get(A).__webglMultisampledFramebuffer:Array.isArray(lt)?j=lt[ie]:j=lt,C.copy(A.viewport),H.copy(A.scissor),B=A.scissorTest}else C.copy(V).multiplyScalar(W).floor(),H.copy(te).multiplyScalar(W).floor(),B=Te;if(He.bindFramebuffer(F.FRAMEBUFFER,j)&&re&&He.drawBuffers(A,j),He.viewport(C),He.scissor(H),He.setScissorTest(B),Pe){const Ze=ze.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ze.__webglTexture,ie)}else if(Ve){const Ze=ze.get(A.texture),rt=X||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ze.__webglTexture,ie||0,rt)}S=-1},this.readRenderTargetPixels=function(A,X,ie,re,j,Pe,Ve){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ke=ze.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ve!==void 0&&(Ke=Ke[Ve]),Ke){He.bindFramebuffer(F.FRAMEBUFFER,Ke);try{const Ze=A.texture,rt=Ze.format,lt=Ze.type;if(!Ye.textureFormatReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ye.textureTypeReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=A.width-re&&ie>=0&&ie<=A.height-j&&F.readPixels(X,ie,re,j,Fe.convert(rt),Fe.convert(lt),Pe)}finally{const Ze=P!==null?ze.get(P).__webglFramebuffer:null;He.bindFramebuffer(F.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(A,X,ie,re,j,Pe,Ve){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ke=ze.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ve!==void 0&&(Ke=Ke[Ve]),Ke){const Ze=A.texture,rt=Ze.format,lt=Ze.type;if(!Ye.textureFormatReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ye.textureTypeReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=A.width-re&&ie>=0&&ie<=A.height-j){He.bindFramebuffer(F.FRAMEBUFFER,Ke);const Je=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Je),F.bufferData(F.PIXEL_PACK_BUFFER,Pe.byteLength,F.STREAM_READ),F.readPixels(X,ie,re,j,Fe.convert(rt),Fe.convert(lt),0);const xt=P!==null?ze.get(P).__webglFramebuffer:null;He.bindFramebuffer(F.FRAMEBUFFER,xt);const Ct=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await N0(F,Ct,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Je),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Pe),F.deleteBuffer(Je),F.deleteSync(Ct),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,X=null,ie=0){A.isTexture!==!0&&(ga("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,A=arguments[1]);const re=Math.pow(2,-ie),j=Math.floor(A.image.width*re),Pe=Math.floor(A.image.height*re),Ve=X!==null?X.x:0,Ke=X!==null?X.y:0;D.setTexture2D(A,0),F.copyTexSubImage2D(F.TEXTURE_2D,ie,0,0,Ve,Ke,j,Pe),He.unbindTexture()},this.copyTextureToTexture=function(A,X,ie=null,re=null,j=0){A.isTexture!==!0&&(ga("WebGLRenderer: copyTextureToTexture function signature has changed."),re=arguments[0]||null,A=arguments[1],X=arguments[2],j=arguments[3]||0,ie=null);let Pe,Ve,Ke,Ze,rt,lt,Je,xt,Ct;const Dt=A.isCompressedTexture?A.mipmaps[j]:A.image;ie!==null?(Pe=ie.max.x-ie.min.x,Ve=ie.max.y-ie.min.y,Ke=ie.isBox3?ie.max.z-ie.min.z:1,Ze=ie.min.x,rt=ie.min.y,lt=ie.isBox3?ie.min.z:0):(Pe=Dt.width,Ve=Dt.height,Ke=Dt.depth||1,Ze=0,rt=0,lt=0),re!==null?(Je=re.x,xt=re.y,Ct=re.z):(Je=0,xt=0,Ct=0);const Sn=Fe.convert(X.format),yt=Fe.convert(X.type);let Qe;X.isData3DTexture?(D.setTexture3D(X,0),Qe=F.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(D.setTexture2DArray(X,0),Qe=F.TEXTURE_2D_ARRAY):(D.setTexture2D(X,0),Qe=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,X.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,X.unpackAlignment);const ki=F.getParameter(F.UNPACK_ROW_LENGTH),Mt=F.getParameter(F.UNPACK_IMAGE_HEIGHT),ai=F.getParameter(F.UNPACK_SKIP_PIXELS),rs=F.getParameter(F.UNPACK_SKIP_ROWS),Dn=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Dt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Dt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ze),F.pixelStorei(F.UNPACK_SKIP_ROWS,rt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,lt);const sa=A.isDataArrayTexture||A.isData3DTexture,Lt=X.isDataArrayTexture||X.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const _i=ze.get(A),aa=ze.get(X),Gn=ze.get(_i.__renderTarget),tr=ze.get(aa.__renderTarget);He.bindFramebuffer(F.READ_FRAMEBUFFER,Gn.__webglFramebuffer),He.bindFramebuffer(F.DRAW_FRAMEBUFFER,tr.__webglFramebuffer);for(let nr=0;nr<Ke;nr++)sa&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ze.get(A).__webglTexture,j,lt+nr),A.isDepthTexture?(Lt&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ze.get(X).__webglTexture,j,Ct+nr),F.blitFramebuffer(Ze,rt,Pe,Ve,Je,xt,Pe,Ve,F.DEPTH_BUFFER_BIT,F.NEAREST)):Lt?F.copyTexSubImage3D(Qe,j,Je,xt,Ct+nr,Ze,rt,Pe,Ve):F.copyTexSubImage2D(Qe,j,Je,xt,Ct+nr,Ze,rt,Pe,Ve);He.bindFramebuffer(F.READ_FRAMEBUFFER,null),He.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Lt?A.isDataTexture||A.isData3DTexture?F.texSubImage3D(Qe,j,Je,xt,Ct,Pe,Ve,Ke,Sn,yt,Dt.data):X.isCompressedArrayTexture?F.compressedTexSubImage3D(Qe,j,Je,xt,Ct,Pe,Ve,Ke,Sn,Dt.data):F.texSubImage3D(Qe,j,Je,xt,Ct,Pe,Ve,Ke,Sn,yt,Dt):A.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,j,Je,xt,Pe,Ve,Sn,yt,Dt.data):A.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,j,Je,xt,Dt.width,Dt.height,Sn,Dt.data):F.texSubImage2D(F.TEXTURE_2D,j,Je,xt,Pe,Ve,Sn,yt,Dt);F.pixelStorei(F.UNPACK_ROW_LENGTH,ki),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Mt),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ai),F.pixelStorei(F.UNPACK_SKIP_ROWS,rs),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Dn),j===0&&X.generateMipmaps&&F.generateMipmap(Qe),He.unbindTexture()},this.copyTextureToTexture3D=function(A,X,ie=null,re=null,j=0){return A.isTexture!==!0&&(ga("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ie=arguments[0]||null,re=arguments[1]||null,A=arguments[2],X=arguments[3],j=arguments[4]||0),ga('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,X,ie,re,j)},this.initRenderTarget=function(A){ze.get(A).__webglFramebuffer===void 0&&D.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?D.setTextureCube(A,0):A.isData3DTexture?D.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?D.setTexture2DArray(A,0):D.setTexture2D(A,0),He.unbindTexture()},this.resetState=function(){N=0,L=0,P=null,He.reset(),qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}}class bo extends Pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ki,this.environmentIntensity=1,this.environmentRotation=new Ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class XS extends yn{constructor(e=null,t=1,i=1,r,s,a,o,l,c=un,u=un,d,f){super(null,a,o,l,c,u,r,s,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class sl extends Ga{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const al=new z,ol=new z,af=new Pt,ha=new El,yo=new wl,fc=new z,of=new z;class jS extends Pn{constructor(e=new dn,t=new sl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)al.fromBufferAttribute(t,r-1),ol.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=al.distanceTo(ol);e.setAttribute("lineDistance",new tn(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),yo.copy(i.boundingSphere),yo.applyMatrix4(r),yo.radius+=s,e.ray.intersectsSphere(yo)===!1)return;af.copy(r).invert(),ha.copy(e.ray).applyMatrix4(af);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const p=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let x=p,v=_-1;x<v;x+=c){const m=u.getX(x),w=u.getX(x+1),M=Mo(this,e,ha,l,m,w);M&&t.push(M)}if(this.isLineLoop){const x=u.getX(_-1),v=u.getX(p),m=Mo(this,e,ha,l,x,v);m&&t.push(m)}}else{const p=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count);for(let x=p,v=_-1;x<v;x+=c){const m=Mo(this,e,ha,l,x,x+1);m&&t.push(m)}if(this.isLineLoop){const x=Mo(this,e,ha,l,_-1,p);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Mo(n,e,t,i,r,s){const a=n.geometry.attributes.position;if(al.fromBufferAttribute(a,r),ol.fromBufferAttribute(a,s),t.distanceSqToSegment(al,ol,fc,of)>i)return;fc.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(fc);if(!(l<e.near||l>e.far))return{distance:l,point:of.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const lf=new z,cf=new z;class Bo extends jS{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)lf.fromBufferAttribute(t,r),cf.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+lf.distanceTo(cf);e.setAttribute("lineDistance",new tn(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ri{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let r=0;const s=i.length;let a;t?a=t:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);const u=i[r],f=i[r+1]-u,p=(a-u)/f;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new Ge:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new z,r=[],s=[],a=[],o=new z,l=new Pt;for(let p=0;p<=e;p++){const _=p/e;r[p]=this.getTangentAt(_,new z)}s[0]=new z,a[0]=new z;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),d=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();const _=Math.acos($t(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,_))}a[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos($t(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let _=1;_<=e;_++)s[_].applyMatrix4(l.makeRotationAxis(r[_],p*_)),a[_].crossVectors(r[_],s[_])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Md extends Ri{constructor(e=0,t=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ge){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*d+this.aX,c=f*d+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class $S extends Md{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Sd(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,d){let f=(a-s)/c-(o-s)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+d)+(l-o)/d;f*=u,p*=u,r(a,o,f,p)},calc:function(s){const a=s*s,o=a*s;return n+e*s+t*a+i*o}}}const So=new z,pc=new Sd,mc=new Sd,vc=new Sd;class qS extends Ri{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new z){const i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(So.subVectors(r[0],r[1]).add(r[0]),c=So);const d=r[o%s],f=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(So.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=So),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(f),p),v=Math.pow(f.distanceToSquared(u),p);x<1e-4&&(x=1),_<1e-4&&(_=x),v<1e-4&&(v=x),pc.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,_,x,v),mc.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,_,x,v),vc.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,_,x,v)}else this.curveType==="catmullrom"&&(pc.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),mc.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),vc.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return i.set(pc.calc(l),mc.calc(l),vc.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new z().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function uf(n,e,t,i,r){const s=(i-e)*.5,a=(r-t)*.5,o=n*n,l=n*o;return(2*t-2*i+s+a)*l+(-3*t+3*i-2*s-a)*o+s*n+t}function YS(n,e){const t=1-n;return t*t*e}function KS(n,e){return 2*(1-n)*n*e}function ZS(n,e){return n*n*e}function wa(n,e,t,i){return YS(n,e)+KS(n,t)+ZS(n,i)}function JS(n,e){const t=1-n;return t*t*t*e}function QS(n,e){const t=1-n;return 3*t*t*n*e}function ew(n,e){return 3*(1-n)*n*n*e}function tw(n,e){return n*n*n*e}function Ea(n,e,t,i,r){return JS(n,e)+QS(n,t)+ew(n,i)+tw(n,r)}class km extends Ri{constructor(e=new Ge,t=new Ge,i=new Ge,r=new Ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Ge){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Ea(e,r.x,s.x,a.x,o.x),Ea(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class nw extends Ri{constructor(e=new z,t=new z,i=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new z){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Ea(e,r.x,s.x,a.x,o.x),Ea(e,r.y,s.y,a.y,o.y),Ea(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Um extends Ri{constructor(e=new Ge,t=new Ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ge){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class iw extends Ri{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Im extends Ri{constructor(e=new Ge,t=new Ge,i=new Ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ge){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(wa(e,r.x,s.x,a.x),wa(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class rw extends Ri{constructor(e=new z,t=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new z){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(wa(e,r.x,s.x,a.x),wa(e,r.y,s.y,a.y),wa(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Om extends Ri{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ge){const i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return i.set(uf(o,l.x,c.x,u.x,d.x),uf(o,l.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new Ge().fromArray(r))}return this}}var df=Object.freeze({__proto__:null,ArcCurve:$S,CatmullRomCurve3:qS,CubicBezierCurve:km,CubicBezierCurve3:nw,EllipseCurve:Md,LineCurve:Um,LineCurve3:iw,QuadraticBezierCurve:Im,QuadraticBezierCurve3:rw,SplineCurve:Om});class sw extends Ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new df[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new df[r.type]().fromJSON(r))}return this}}class aw extends sw{constructor(e){super(),this.type="Path",this.currentPoint=new Ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Um(this.currentPoint.clone(),new Ge(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new Im(this.currentPoint.clone(),new Ge(e,t),new Ge(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){const o=new km(this.currentPoint.clone(),new Ge(e,t),new Ge(i,r),new Ge(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Om(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,a,o,l),this}absellipse(e,t,i,r,s,a,o,l){const c=new Md(e,t,i,r,s,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class wd extends dn{constructor(e=[new Ge(0,-.5),new Ge(.5,0),new Ge(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=$t(r,0,Math.PI*2);const s=[],a=[],o=[],l=[],c=[],u=1/t,d=new z,f=new Ge,p=new z,_=new z,x=new z;let v=0,m=0;for(let w=0;w<=e.length-1;w++)switch(w){case 0:v=e[w+1].x-e[w].x,m=e[w+1].y-e[w].y,p.x=m*1,p.y=-v,p.z=m*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:v=e[w+1].x-e[w].x,m=e[w+1].y-e[w].y,p.x=m*1,p.y=-v,p.z=m*0,_.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(_)}for(let w=0;w<=t;w++){const M=i+w*u*r,y=Math.sin(M),I=Math.cos(M);for(let N=0;N<=e.length-1;N++){d.x=e[N].x*y,d.y=e[N].y,d.z=e[N].x*I,a.push(d.x,d.y,d.z),f.x=w/t,f.y=N/(e.length-1),o.push(f.x,f.y);const L=l[3*N+0]*y,P=l[3*N+1],S=l[3*N+0]*I;c.push(L,P,S)}}for(let w=0;w<t;w++)for(let M=0;M<e.length-1;M++){const y=M+w*e.length,I=y,N=y+e.length,L=y+e.length+1,P=y+1;s.push(I,N,P),s.push(L,P,N)}this.setIndex(s),this.setAttribute("position",new tn(a,3)),this.setAttribute("uv",new tn(o,2)),this.setAttribute("normal",new tn(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wd(e.points,e.segments,e.phiStart,e.phiLength)}}class Ed extends wd{constructor(e=1,t=1,i=4,r=8){const s=new aw;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new Ed(e.radius,e.length,e.capSegments,e.radialSegments)}}const wo=new z,Eo=new z,gc=new z,To=new Kn;class ow extends dn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const r=Math.pow(10,4),s=Math.cos(Os*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],u=["a","b","c"],d=new Array(3),f={},p=[];for(let _=0;_<l;_+=3){a?(c[0]=a.getX(_),c[1]=a.getX(_+1),c[2]=a.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);const{a:x,b:v,c:m}=To;if(x.fromBufferAttribute(o,c[0]),v.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),To.getNormal(gc),d[0]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,d[1]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,d[2]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let w=0;w<3;w++){const M=(w+1)%3,y=d[w],I=d[M],N=To[u[w]],L=To[u[M]],P=`${y}_${I}`,S=`${I}_${y}`;S in f&&f[S]?(gc.dot(f[S].normal)<=s&&(p.push(N.x,N.y,N.z),p.push(L.x,L.y,L.z)),f[S]=null):P in f||(f[P]={index0:c[w],index1:c[M],normal:gc.clone()})}}for(const _ in f)if(f[_]){const{index0:x,index1:v}=f[_];wo.fromBufferAttribute(o,x),Eo.fromBufferAttribute(o,v),p.push(wo.x,wo.y,wo.z),p.push(Eo.x,Eo.y,Eo.z)}this.setAttribute("position",new tn(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Td extends dn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],d=new z,f=new z,p=[],_=[],x=[],v=[];for(let m=0;m<=i;m++){const w=[],M=m/i;let y=0;m===0&&a===0?y=.5/t:m===i&&l===Math.PI&&(y=-.5/t);for(let I=0;I<=t;I++){const N=I/t;d.x=-e*Math.cos(r+N*s)*Math.sin(a+M*o),d.y=e*Math.cos(a+M*o),d.z=e*Math.sin(r+N*s)*Math.sin(a+M*o),_.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),v.push(N+y,1-M),w.push(c++)}u.push(w)}for(let m=0;m<i;m++)for(let w=0;w<t;w++){const M=u[m][w+1],y=u[m][w],I=u[m+1][w],N=u[m+1][w+1];(m!==0||a>0)&&p.push(M,y,N),(m!==i-1||l<Math.PI)&&p.push(y,I,N)}this.setIndex(p),this.setAttribute("position",new tn(_,3)),this.setAttribute("normal",new tn(x,3)),this.setAttribute("uv",new tn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Td(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}const hf=new Pt;class ff{constructor(e,t,i=0,r=1/0){this.ray=new El(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new gd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return hf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hf),this}intersectObject(e,t=!0,i=[]){return Nu(e,this,i,t),i.sort(pf),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Nu(e[r],this,i,t);return i.sort(pf),i}}function pf(n,e){return n.distance-e.distance}function Nu(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let a=0,o=s.length;a<o;a++)Nu(s[a],e,t,!0)}}class mf{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos($t(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class lw extends Bo{constructor(e,t=16776960){const i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],s=new dn;s.setIndex(new Mn(i,1)),s.setAttribute("position",new tn(r,3)),super(s,new sl({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){const t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}}class cw extends is{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ld}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ld);const vf={type:"change"},Ad={type:"start"},Fm={type:"end"},Ao=new El,gf=new xi,uw=Math.cos(70*_m.DEG2RAD),jt=new z,wn=2*Math.PI,Tt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},_c=1e-6;class dw extends cw{constructor(e,t=null){super(e,t),this.state=Tt.NONE,this.enabled=!0,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ks.ROTATE,MIDDLE:ks.DOLLY,RIGHT:ks.PAN},this.touches={ONE:Es.ROTATE,TWO:Es.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new Ar,this._lastTargetPosition=new z,this._quat=new Ar().setFromUnitVectors(e.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new mf,this._sphericalDelta=new mf,this._scale=1,this._panOffset=new z,this._rotateStart=new Ge,this._rotateEnd=new Ge,this._rotateDelta=new Ge,this._panStart=new Ge,this._panEnd=new Ge,this._panDelta=new Ge,this._dollyStart=new Ge,this._dollyEnd=new Ge,this._dollyDelta=new Ge,this._dollyDirection=new z,this._mouse=new Ge,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=fw.bind(this),this._onPointerDown=hw.bind(this),this._onPointerUp=pw.bind(this),this._onContextMenu=yw.bind(this),this._onMouseWheel=gw.bind(this),this._onKeyDown=_w.bind(this),this._onTouchStart=xw.bind(this),this._onTouchMove=bw.bind(this),this._onMouseDown=mw.bind(this),this._onMouseMove=vw.bind(this),this._interceptControlDown=Mw.bind(this),this._interceptControlUp=Sw.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(vf),this.update(),this.state=Tt.NONE}update(e=null){const t=this.object.position;jt.copy(t).sub(this.target),jt.applyQuaternion(this._quat),this._spherical.setFromVector3(jt),this.autoRotate&&this.state===Tt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=wn:i>Math.PI&&(i-=wn),r<-Math.PI?r+=wn:r>Math.PI&&(r-=wn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(jt.setFromSpherical(this._spherical),jt.applyQuaternion(this._quatInverse),t.copy(this.target).add(jt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=jt.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const o=new z(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new z(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=jt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Ao.origin.copy(this.object.position),Ao.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ao.direction))<uw?this.object.lookAt(this.target):(gf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ao.intersectPlane(gf,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>_c||8*(1-this._lastQuaternion.dot(this.object.quaternion))>_c||this._lastTargetPosition.distanceToSquared(this.target)>_c?(this.dispatchEvent(vf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?wn/60*this.autoRotateSpeed*e:wn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){jt.setFromMatrixColumn(t,0),jt.multiplyScalar(-e),this._panOffset.add(jt)}_panUp(e,t){this.screenSpacePanning===!0?jt.setFromMatrixColumn(t,1):(jt.setFromMatrixColumn(t,0),jt.crossVectors(this.object.up,jt)),jt.multiplyScalar(e),this._panOffset.add(jt)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;jt.copy(r).sub(this.target);let s=jt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=e-i.left,s=t-i.top,a=i.width,o=i.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/t.clientHeight),this._rotateUp(wn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(wn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-wn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(wn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-wn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/t.clientHeight),this._rotateUp(wn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ge,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function hw(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function fw(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function pw(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Fm),this.state=Tt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function mw(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ks.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Tt.DOLLY;break;case ks.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Tt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Tt.ROTATE}break;case ks.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Tt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Tt.PAN}break;default:this.state=Tt.NONE}this.state!==Tt.NONE&&this.dispatchEvent(Ad)}function vw(n){switch(this.state){case Tt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Tt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Tt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function gw(n){this.enabled===!1||this.enableZoom===!1||this.state!==Tt.NONE||(n.preventDefault(),this.dispatchEvent(Ad),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Fm))}function _w(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function xw(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Es.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Tt.TOUCH_ROTATE;break;case Es.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Tt.TOUCH_PAN;break;default:this.state=Tt.NONE}break;case 2:switch(this.touches.TWO){case Es.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Tt.TOUCH_DOLLY_PAN;break;case Es.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Tt.TOUCH_DOLLY_ROTATE;break;default:this.state=Tt.NONE}break;default:this.state=Tt.NONE}this.state!==Tt.NONE&&this.dispatchEvent(Ad)}function bw(n){switch(this._trackPointer(n),this.state){case Tt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Tt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Tt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Tt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Tt.NONE}}function yw(n){this.enabled!==!1&&n.preventDefault()}function Mw(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Sw(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const ft={Position:0,Direction:1,Right:2,Up:3,Light:4,ShutterDepth:5,ShutterAngle:6,Barndoor:7,Extra:8},En=9,Un=16,Ho=1.1,_f=`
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
  vec2 uv = p / ${Ho.toFixed(2)} * 0.5 + 0.5;
  if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) return 1.0;
  vec2 cell = vec2(mod(tile, ${Un}.0), floor(tile / ${Un}.0));
  float stored = textureLod(occlusionAtlas, (cell + uv) / ${Un}.0, 0.0).r * l.extra.w;
  return z <= stored + 0.03 + 0.01 * z ? 1.0 : 0.0;
}

// A world point in the lamp's beam space: xy = mask position (field edge = 1), z = depth along the axis.
vec3 lampSpace(Lamp l, vec3 world) {
  vec3 v = world - l.pos.xyz;
  float z = dot(v, l.dir.xyz);
  vec2 q = vec2(dot(v, l.right.xyz), dot(v, l.up.xyz));
  return vec3(q / max(z * l.pos.w, 1e-4), z);
}
`;function zm(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,l=new dn;let c=0;for(let u=0;u<n.length;++u){const d=n[u];let f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p])}if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0;const d=[];for(let f=0;f<n.length;++f){const p=n[f].index;for(let _=0;_<p.count;++_)d.push(p.getX(_)+u);u+=n[f].attributes.position.count}l.setIndex(d)}for(const u in s){const d=xf(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(const u in a){const d=a[u][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<d;++f){const p=[];for(let x=0;x<a[u].length;++x)p.push(a[u][x][f]);const _=xf(p);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(_)}}return l}function xf(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const a=new e(s),o=new Mn(a,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const d=l/t;for(let f=0,p=u.count;f<p;f++)for(let _=0;_<t;_++){const x=u.getComponent(f,_);o.setComponent(f+d,_,x)}}else a.set(u.array,l);l+=u.count*t}return r!==void 0&&(o.gpuType=r),o}function Cn(n,e,t,i=1){return{from:n,to:e,radius:t,widthScale:i}}function Bm(n,e){return[Cn([0,.935+n,.005],[0,.935+n,.005],.062),Cn([0,.84+n,0],[0,.875+n,0],e?.026:.03),Cn([0,.62+n,0],[0,.77+n,0],e?.068:.075,e?1.45:1.55),Cn([0,.5+n,0],[0,.56+n,0],e?.075:.07,e?1.55:1.4)]}function Hm(n){return n?.13:.145}function Vm(n){const e=Bm(0,n),t=Hm(n);for(const i of[-1,1])e.push(Cn([i*t,.79,0],[i*(t+.015),.47,.01],n?.03:.034)),e.push(Cn([i*.06,.05,0],[i*.055,.48,0],.048)),e.push(Cn([i*.06,.025,-.02],[i*.065,.025,.085],.025));return e}function ww(n){const t=Bm(-.23,n),i=Hm(n),r=.5+-.23;for(const s of[-1,1])t.push(Cn([s*i,.79+-.23,0],[s*(i+.01),.6+-.23,.01],n?.03:.034)),t.push(Cn([s*(i+.01),.6+-.23,.01],[s*.12,.33,.19],n?.027:.03)),t.push(Cn([s*.06,r,0],[s*.065,r,.24],.05)),t.push(Cn([s*.065,r,.24],[s*.065,.05,.25],.045)),t.push(Cn([s*.065,.025,.23],[s*.07,.025,.335],.025));return t}function Ew(n){const e=([o,l,c])=>[o,c,-l],t=Vm(n).map(o=>Cn(e(o.from),e(o.to),o.radius,o.widthScale)),i=Aw(t),r=-i.min[1],s=-(i.min[2]+i.max[2])/2,a=([o,l,c])=>[o,l+r,c+s];return t.map(o=>Cn(a(o.from),a(o.to),o.radius,o.widthScale))}function Tw(n,e=!1){return n==="seated"?ww(e):n==="lying"?Ew(e):Vm(e)}function Aw(n){const e=[1/0,1/0,1/0],t=[-1/0,-1/0,-1/0];for(const i of n)for(const r of[i.from,i.to])for(let s=0;s<3;s++){const a=s===0?i.radius*i.widthScale:i.radius;e[s]=Math.min(e[s],r[s]-a),t[s]=Math.max(t[s],r[s]+a)}return{min:e,max:t}}const xc=10,Cw=3;function Rw(n){const e=new z(...n.from),t=new z(...n.to).sub(e),i=t.length(),r=i<1e-6?new Td(n.radius,xc,xc/2+2):new Ed(n.radius,i,Cw,xc);r.scale(n.widthScale,1,1),i>=1e-6&&r.applyQuaternion(new Ar().setFromUnitVectors(new z(0,1,0),t.normalize()));const s=new z(...n.from).add(new z(...n.to)).multiplyScalar(.5);return r.translate(s.x,s.y,s.z),r}function bs(n,e){const t=Tw(n,e).map(Rw),i=zm(t);for(const r of t)r.dispose();return i.computeBoundingBox(),i.computeBoundingSphere(),i}const Pw=16;function Dw(n,e){const i=2*Math.PI/e;let r=0;for(let s=0;s<64;s++){const a=n*i*Math.cos(i*(s+.5)*e/64);r+=Math.sqrt(1+a*a)}return r/64}function Lw(n,e){if(n<=0)return 0;let t=0,i=e*8;for(let r=0;r<40;r++){const s=(t+i)/2;Dw(s,e)<1+n?t=s:i=s}return t}function ku(n,e){return Math.max(1,Math.round(n/e))}function bf(n,e,t,i){const r=(1+t)*n/e;if(r<=1.0001)return 0;const s=e/ku(n,i);return Lw(r-1,i)*s/i}function Gm(n,e){const t=Math.max(n.width,.01),i=Math.max(n.fullness,0)/100,r=n.pleatSpacing;if(!n.split)return[{x0:-t/2,width:t,periods:ku(t,r),amplitude:bf(t,t,i,r),fromLeft:!0}];const s=t/2,a=Math.min(100,Math.max(0,e))/100,o=s*(1-(1-n.gatheredWidth)*a),l=bf(s,o,i,r),c=ku(s,r);return[{x0:-s,width:o,periods:c,amplitude:l,fromLeft:!0},{x0:s-o,width:o,periods:c,amplitude:l,fromLeft:!1}]}function Nw(n,e){return e||n.amplitude>0?n.periods*Pw+1:2}function kw(n,e,t,i){const r=2*Math.PI*t.periods/t.width;for(let s=0;s<e;s++){const a=s/(e-1),o=t.x0+a*t.width,l=r*(t.fromLeft?o-t.x0:t.x0+t.width-o),c=t.amplitude*Math.sin(l);n.set([o,0,c,o,i,c],s*6)}}function Uw(n){const e=[];for(let t=0;t<n-1;t++){const i=2*t,r=i+1,s=i+2,a=i+3;e.push(i,s,a,i,a,r)}return e}function Iw(n){const e=Math.max(0,n.width/2-n.legThickness/2),t=Math.max(0,n.depth/2-n.legThickness/2);return[[-e,-t],[e,-t],[e,t],[-e,t]]}const yi=.005;function Ow(n,e,t){const i=n/2,r=e/2,s=[-i,0,-r],a=[i,0,-r],o=[i,0,r],l=[-i,0,r],c=[0,t,0],u=[o,a,c,a,s,c,s,l,c,l,o,c,s,a,o,s,o,l],d=new dn;return d.setAttribute("position",new tn(u.flat(),3)),d.computeVertexNormals(),d}function Fw(n){const e=Math.max(n.width,yi),t=Math.max(n.depth,yi),i=Math.max(n.height,yi),r=Math.min(Math.max(n.topThickness,yi),i),s=Math.max(n.legThickness,yi),a=Math.max(i-r,yi),o=[new ei(e,r,t).translate(0,i-r/2,0)];for(const[c,u]of Iw(n))o.push(new ei(s,a,s).translate(c,a/2,u));const l=zm(o);for(const c of o)c.dispose();return l}function zw(n){const e=new dn;return e.setAttribute("position",new Mn(new Float32Array(n*6),3)),e.setIndex(Uw(n)),e}function Bw(n,e){const t=Math.max(n.width,yi),i=Math.max(n.depth,yi),r=Math.max(n.height,yi);switch(n.shape){case"pyramid":return{geometries:[Ow(t,i,r)],cloths:[]};case"table":return{geometries:[Fw(n)],cloths:[]};case"curtain":{const s=Gm(n,e).map(a=>{const o=Nw(a,n.split);return{geometry:zw(o),columns:o}});return Uu(s,n,e),{geometries:s.map(a=>a.geometry),cloths:s}}default:return{geometries:[new ei(t,r,i).translate(0,r/2,0)],cloths:[]}}}function Uu(n,e,t){const i=Gm(e,t),r=Math.max(e.height,yi);n.forEach((s,a)=>{const o=s.geometry.getAttribute("position");kw(o.array,s.columns,i[a],r),o.needsUpdate=!0,s.geometry.computeVertexNormals(),s.geometry.computeBoundingBox(),s.geometry.computeBoundingSphere()})}function yf(n,e){const t=Math.PI/180;n.position.set(...e.position),n.rotation.set(e.rotationX*t,e.rotation*t,e.rotationZ*t,"YXZ"),n.updateMatrixWorld(!0)}const Cd=[{kind:"hall",label:"Zaal",title:"Vanuit de zaal, achter het publiek (toets 1)"},{kind:"top",label:"Bovenaanzicht",title:"Recht van boven, zoals het plan: publiek onderaan (toets 2)"},{kind:"side",label:"Zijaanzicht",title:"Van opzij, vanaf jardin (links vanuit de zaal), publiek rechts (toets 3)"},{kind:"seat",label:"Vanaf een stoel",title:"Wat een toeschouwer op een stoel ziet (toets 4)"}];function Wm(n){return Cd.some(e=>e.kind===n)}const Xm=[{quality:"low",label:"laag"},{quality:"normal",label:"normaal"},{quality:"high",label:"hoog"}];function Iu(n){return Xm.some(e=>e.quality===n)}function Hw(n){return n.mobile||n.cores!==void 0&&n.cores<=4||n.memoryGb!==void 0&&n.memoryGb<=4||!n.floatTargets?"low":"normal"}function Vw(n,e,t){return Iu(n)?n:Iu(e)?e:Hw(t())}const Gw={low:{pixelRatioCap:1,beamDivisor:4,beamSteps:8,tileSize:128},normal:{pixelRatioCap:2,beamDivisor:2,beamSteps:16,tileSize:256},high:{pixelRatioCap:2,beamDivisor:1,beamSteps:32,tileSize:256}},Ou={position:[0,3.2,17],target:[0,1.6,-3],fov:45},Mf=30,Ww=45;function jm(n){const e={minX:-7,maxX:7,minZ:-9,maxZ:2,maxY:8},t=n.boxes.filter(i=>!i.piece);t.length>0&&(e.minX=Math.min(...t.map(i=>i.center[0]-i.size[0]/2)),e.maxX=Math.max(...t.map(i=>i.center[0]+i.size[0]/2)),e.minZ=Math.min(...t.map(i=>i.center[2]-i.size[2]/2)),e.maxZ=Math.max(...t.map(i=>i.center[2]+i.size[2]/2)),e.maxY=Math.max(...t.map(i=>i.center[1]+i.size[1]/2)));for(const i of n.lamps)e.maxY=Math.max(e.maxY,i.position[1]);return e}function Sf(n,e,t,i){const r=Math.tan(t*Math.PI/360);return Math.max(e/r,n/(r*i))*1.08}function $m(n){if(n.seats&&n.seats.length>0)return n.seats;const e=jm(n),t=e.maxZ,i=[0,1.2,Math.min(0,e.minZ)*.4],r=o=>t+.5+o+.5,s=o=>-1+o*.27+1.2,a=Math.min(e.maxX-e.minX,13)/2-.26;return[{name:"Eerste rij midden",eye:[0,s(0),r(0)],lookAt:i,fromVenue:!1},{name:"Laatste rij midden",eye:[0,s(14),r(14)],lookAt:i,fromVenue:!1},{name:"Eerste rij uiterst links",eye:[-a,s(0),r(0)],lookAt:i,fromVenue:!1},{name:"Eerste rij uiterst rechts",eye:[a,s(0),r(0)],lookAt:i,fromVenue:!1}]}function qm(n,e,t,i=0){const r=jm(e),s=(r.minX+r.maxX)/2,a=(r.minZ+r.maxZ)/2;switch(n){case"top":{const o=Math.max(Sf((r.maxX-r.minX)/2,(r.maxZ-r.minZ)/2,Mf,t),r.maxY+2);return{position:[s,o,a+o*.001],target:[s,0,a],fov:Mf}}case"side":{const o=Ou.fov,l=Sf((r.maxZ-r.minZ)/2,r.maxY/2,o,t);return{position:[r.minX-l,r.maxY/2,a],target:[s,r.maxY/2,a],fov:o}}case"seat":{const o=$m(e),l=o[Math.min(Math.max(0,i),o.length-1)];return{position:[...l.eye],target:[...l.lookAt],fov:Ww}}default:return Ou}}const wf=1/2e3,Xw=.6,Ef=4;function jw(n){const e=parseInt(n.replace("#","").slice(0,6),16);return Number.isNaN(e)?[1,1,1]:[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255]}const $w=450;function qw(n,e,t){const i=Math.asin(_m.clamp(e.y,-1,1))+t;return i>=-.02||n.y<=0?40:Math.min(40,n.y/-Math.sin(i)*Math.cos(t)+.5)}class mn{constructor(e,t,i={}){this.host=e,this.lamps=t.lamps,this.looks=new Float32Array(this.lamps.length*On),this.lamps.forEach((a,o)=>{const l=o*On,c=new z(...a.focus).sub(new z(...a.position)).normalize();this.looks.set([0,...jw(a.color),c.x,c.y,c.z,a.fieldAngle,a.candela],l)}),this.quality=i.quality??"normal",this.settings=Gw[this.quality],this.renderer=new WS({antialias:!1,preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(i.pixelRatio??Math.min(window.devicePixelRatio,this.settings.pixelRatioCap)),this.renderer.info.autoReset=!1,this.renderer.autoClear=!1,e.appendChild(this.renderer.domElement),this.camera=new An(45,16/9,.1,100),this.controls=new dw(this.camera,this.renderer.domElement),this.placeCamera(i.view??Ou),this.controls.addEventListener("change",()=>this.stale=!0),this.controls.addEventListener("start",()=>this.move=null);const r=Math.max(1,this.lamps.length);this.lampData=new Float32Array(En*r*4),this.lampTable=new XS(this.lampData,En,r,Qn,fi),this.lampTable.minFilter=this.lampTable.magFilter=un;const s=this.settings.tileSize;this.occlusion=new Ti(s*Un,s*Un,{type:fi,format:hd,minFilter:un,magFilter:un,depthBuffer:!0}),this.occlusionMaterial=new ti({glslVersion:Ts,uniforms:{range:{value:30}},vertexShader:`
        out float viewDepth;
        void main() {
          vec4 view = modelViewMatrix * vec4(position, 1.0);
          viewDepth = -view.z;
          gl_Position = projectionMatrix * view;
        }`,fragmentShader:`
        uniform float range;
        in float viewDepth;
        out vec4 color;
        void main() { color = vec4(viewDepth / range, 0.0, 0.0, 1.0); }`,side:di}),this.sceneTarget=this.makeSceneTarget(1,1),this.beamTarget=this.makeBeamTarget(1,1),this.composite=new Gt(new Wa(2,2),this.compositeMaterial()),this.compositeScene.add(this.composite),this.fillLampTable(),this.buildStage(t),this.buildBeams(),this.lamps.forEach((a,o)=>this.dirtyOcclusion.add(o)),this.resize(),this.observer=new ResizeObserver(()=>this.resize()),this.observer.observe(e)}stats={frames:0,drawCalls:0,occlusionRenders:0,maskRenders:0,tableUploads:0,cpuMs:0};renderer;camera;controls;world=new bo;occluders=new bo;beams=new bo;lampTable;lampData;occlusion;occlusionMaterial;sceneTarget;beamTarget;composite;compositeScene=new bo;screenCamera=new Rm(-1,1,1,-1,0,1);surfaceMaterials=[];beamMaterials=[];bodies=[];marker=new Bo(new ow(new ei(.45,.45,.6)),new sl({color:5088255}));groupMarkers=[];sightRays=null;pieces=new Map;curtains=new Map;staleScenery=new Set;pieceBoxes=new Map;actors=new Map;figures={male:{standing:bs("standing",!1),seated:bs("seated",!1),lying:bs("lying",!1)},female:{standing:bs("standing",!0),seated:bs("seated",!0),lying:bs("lying",!0)}};blockingMarker=new lw(new Mi,5227511);blockingSelected=null;beamMeshes=[];lamps;looks;staleAim=new Set;dirtyOcclusion=new Set;levelsDirty=!0;haze=.4;stale=!0;quality;settings;move=null;observer;dispose(){this.setSightRays([]),this.observer.disconnect(),this.controls.dispose();for(const e of[this.world,this.occluders,this.beams,this.compositeScene])e.traverse(t=>{t instanceof Gt&&(t.geometry.dispose(),(Array.isArray(t.material)?t.material:[t.material]).forEach(i=>i.dispose()))});this.lampTable.dispose(),this.occlusion.dispose(),this.sceneTarget.dispose(),this.beamTarget.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}setHaze(e){this.haze=e,this.stale=!0;for(const t of this.beamMaterials)t.uniforms.haze.value=e}setLevels(e){const t=Float32Array.from(this.looks);for(let i=0;i<this.lamps.length;i++)t[i*On+St.Level]=e[i]??0;this.setLooks(t)}setLooks(e,t=!0){const i=new mt;for(let s=0;s<this.lamps.length;s++){const a=s*On;let o=!1,l=!1;for(let c=0;c<On;c++){const u=e[a+c]??this.looks[a+c];this.looks[a+c]!==u&&(this.looks[a+c]=u,c>=St.DirX&&c<=St.Field&&(l=!0),c!==St.Field&&(o=!0))}if(o){i.setRGB(this.looks[a+St.Red],this.looks[a+St.Green],this.looks[a+St.Blue],Fn);const c=this.looks[a+St.Candela]*this.looks[a+St.Level];this.beamMeshes[s]&&(this.beamMeshes[s].visible=c>0),this.lampData.set([i.r*c,i.g*c,i.b*c],(s*En+ft.Light)*4),this.levelsDirty=!0}l&&(this.writeGeometry(s),this.placeBeam(s),this.staleAim.add(s),this.lampData[(s*En+ft.Extra)*4+2]=-1,this.levelsDirty=!0)}let r=t?1/0:Ef;for(const s of this.staleAim){if(r--<=0)break;this.staleAim.delete(s),this.dirtyOcclusion.add(s)}}lookOf(e){return Array.from(this.looks.subarray(e*On,(e+1)*On))}get view(){const e=this.camera.position,t=this.controls.target;return{position:[e.x,e.y,e.z],target:[t.x,t.y,t.z],fov:this.camera.fov}}get aspect(){return this.camera.aspect}setView(e,t=!0){this.move=t?{from:this.view,to:e,start:performance.now()}:null,t||this.placeCamera(e),this.stale=!0}get moving(){return this.move!==null}placeCamera(e){this.camera.position.set(...e.position),this.controls.target.set(...e.target),this.camera.fov!==e.fov&&(this.camera.fov=e.fov,this.camera.updateProjectionMatrix()),this.controls.update(),this.stale=!0}stepMove(e){if(!this.move)return;const{from:t,to:i,start:r}=this.move,s=Math.min(1,(e-r)/$w),a=s*s*(3-2*s),o=(l,c)=>l.map((u,d)=>u+(c[d]-u)*a);this.placeCamera({position:o(t.position,i.position),target:o(t.target,i.target),fov:t.fov+(i.fov-t.fov)*a}),s>=1&&(this.move=null)}curtainOpen(e){return this.curtains.get(e)?.open}get curtainsMoving(){return[...this.curtains.values()].some(e=>e.duration>0)}stepCurtains(e){let t=!1;for(const[r,s]of this.curtains){if(s.duration<=0)continue;const a=Math.min(1,Math.max(0,(e-s.start)/s.duration)),o=a>=1?s.to:s.from+(s.to-s.from)*a*a*(3-2*a);if(a>=1?s.duration=0:t=!0,o===s.open)continue;const l=this.pieces.get(r),c=[mn.boundsOf(l)];s.open=o,Uu(s.cloths,s.shape,o),c.push(mn.boundsOf(l)),this.dirtyLampsSeeing(c.filter(u=>!!u),this.staleScenery),this.stale=!0,this.blockingSelected?.id===r&&this.updateBlockingMarker()}let i=t?Ef:1/0;for(const r of this.staleScenery){if(i--<=0)break;this.staleScenery.delete(r),this.dirtyOcclusion.add(r)}}renderIfStale(){return this.stepMove(performance.now()),this.curtains.size>0&&this.stepCurtains(performance.now()),!this.stale&&!this.levelsDirty&&this.dirtyOcclusion.size===0?!1:(this.render(),!0)}render(){this.stale=!1;const e=performance.now();this.renderer.info.reset(),this.stats.tableUploads=0,this.levelsDirty&&(this.lampTable.needsUpdate=!0,this.levelsDirty=!1,this.stats.tableUploads=1),this.renderOcclusion(),this.renderer.setRenderTarget(this.sceneTarget),this.renderer.setClearColor(0,1),this.renderer.clear(),this.renderer.render(this.world,this.camera);for(const t of this.beamMaterials)t.uniforms.sceneDepth.value=this.sceneTarget.depthTexture,t.uniforms.inverseProjection.value.copy(this.camera.projectionMatrixInverse),t.uniforms.cameraWorld.value.copy(this.camera.matrixWorld);this.renderer.setRenderTarget(this.beamTarget),this.renderer.setClearColor(0,0),this.renderer.clear(),this.haze>0&&this.renderer.render(this.beams,this.camera),this.renderer.setRenderTarget(null),this.renderer.clear(),this.renderer.render(this.compositeScene,this.screenCamera),this.stats.drawCalls=this.renderer.info.render.calls,this.stats.frames++,this.stats.cpuMs=performance.now()-e}pick(e,t){const i=this.renderer.domElement.getBoundingClientRect(),r=new Ge((e-i.left)/i.width*2-1,-((t-i.top)/i.height)*2+1),s=new ff;s.setFromCamera(r,this.camera);let a=null,o=1/0;const l=new Mi,c=new z;for(const u of this.bodies)if(l.setFromObject(u).expandByScalar(.2),s.ray.intersectBox(l,c)){const d=c.distanceTo(this.camera.position);d<o&&(o=d,a=u.userData.lamp)}return a}select(e,t=[]){const i=e===null?void 0:this.bodies[e];this.marker.visible=!!i,i&&(this.marker.position.copy(i.position),this.marker.quaternion.copy(i.quaternion));for(const r of this.groupMarkers)this.world.remove(r);this.groupMarkers=t.filter(r=>r!==e&&this.bodies[r]).map(r=>{const s=new Bo(this.marker.geometry,this.marker.material);return s.position.copy(this.bodies[r].position),s.quaternion.copy(this.bodies[r].quaternion),s.userData.groupMarker=r,this.world.add(s),s}),this.stale=!0}get groupOutlined(){return this.groupMarkers.length}setStage(e,t=!1,i=performance.now()){const r=[];for(const[s,a]of this.curtains){const o=e.opens?.[s];if(o===void 0)continue;const l=t?e.openTimes?.[s]??0:0;if(l>0&&o!==a.open){Object.assign(a,{from:a.open,to:o,start:i,duration:l*1e3}),this.stale=!0;continue}if(a.duration>0&&a.to===o||(a.duration=0,a.to=o,a.open===o))continue;const c=mn.boundsOf(this.pieces.get(s));c&&r.push(c),a.open=o,Uu(a.cloths,a.shape,o);const u=mn.boundsOf(this.pieces.get(s));u&&r.push(u),this.stale=!0}for(const[s,a]of this.pieces){const o=e.pieces?.[s]??!0;if(a[0].visible===o)continue;const l=mn.boundsOf(a)??(a[0].updateMatrixWorld(),new Mi().setFromObject(a[0]));r.push(l);for(const c of a)c.visible=o}for(const s of e.actors??[]){const a=this.actors.get(s.id);if(!a)continue;const o=this.figures[a.female?"female":"male"],l=o[s.pose]??o.standing,c=mn.boundsOf(a.meshes);let u=!1;for(const f of a.meshes){const p=f.matrix.clone(),_=f.visible,x=f.geometry;f.visible=s.visible,f.geometry=l,f.position.set(...s.position),f.rotation.y=s.facing*Math.PI/180,f.scale.setScalar(a.height),f.updateMatrix(),f.updateMatrixWorld(),(_!==f.visible||x!==l||!p.equals(f.matrix))&&(u=!0)}if(!u)continue;c&&r.push(c);const d=mn.boundsOf(a.meshes);d&&r.push(d)}this.dirtyLampsSeeing(r),this.updateBlockingMarker()}setSightRays(e){if(this.sightRays&&(this.world.remove(this.sightRays),this.sightRays.geometry.dispose(),this.sightRays.material.dispose(),this.sightRays=null,this.stale=!0),e.length===0)return;const t=new Float32Array(e.length*6),i=new Float32Array(e.length*6);e.forEach((a,o)=>{t.set([...a.from,...a.to],o*6);const l=new mt(a.color);i.set([l.r,l.g,l.b,l.r,l.g,l.b],o*6)});const r=new dn;r.setAttribute("position",new Mn(t,3)),r.setAttribute("color",new Mn(i,3));const s=new sl({vertexColors:!0,depthTest:!1,transparent:!0,opacity:.9});this.sightRays=new Bo(r,s),this.sightRays.renderOrder=10,this.world.add(this.sightRays),this.stale=!0}get sightRayCount(){return this.sightRays?this.sightRays.geometry.getAttribute("position").count/2:0}occludersChanged(){this.lamps.forEach((e,t)=>this.dirtyOcclusion.add(t)),this.stale=!0}addPiece(e,t,i){const{geometries:r,cloths:s}=Bw(t,i),a=t.shape==="curtain",o=this.surfaceMaterial(new mt(e.color),t.opacity,a),l=new Cs;for(const u of r){const d=new Gt(u,o);d.userData.piece=e.piece,l.add(d)}yf(l,t),this.world.add(l);const c=[l];if(e.occluder){const u=new Cs;for(const d of r)u.add(new Gt(d,this.occlusionMaterial));yf(u,t),this.occluders.add(u),c.push(u)}this.pieces.set(e.piece,c),this.pieceBoxes.set(e.piece,JSON.stringify(e)),t.split?this.curtains.set(e.piece,{shape:t,cloths:s,open:i,from:i,to:i,start:0,duration:0}):this.curtains.delete(e.piece)}addBox(e,t=0){if(e.piece&&e.shape){this.addPiece(e,e.shape,t);return}const i=new ei(...e.size),r=new Gt(i,this.surfaceMaterial(new mt(e.color)));r.position.set(...e.center),r.rotation.y=e.rotationY*Math.PI/180,r.updateMatrixWorld(),this.world.add(r);const s=[r];if(e.occluder){const a=new Gt(i,this.occlusionMaterial);a.position.copy(r.position),a.rotation.copy(r.rotation),a.updateMatrixWorld(),this.occluders.add(a),s.push(a)}e.piece&&(r.userData.piece=e.piece,this.pieces.set(e.piece,s),this.pieceBoxes.set(e.piece,JSON.stringify(e)))}addFigure(e){const t=this.figures[e.female?"female":"male"].standing,i=new Gt(t,this.surfaceMaterial(new mt(e.color))),r=new Gt(t,this.occlusionMaterial);i.visible=r.visible=!1,i.userData.actor=e.id,this.world.add(i),this.occluders.add(r),this.actors.set(e.id,{height:e.height,color:e.color,female:e.female??!1,meshes:[i,r]})}removeMeshes(e,t){for(const i of e)i.removeFromParent(),i.traverse(r=>{r instanceof Gt&&(r.material!==this.occlusionMaterial&&r.material.dispose(),t&&r.geometry.dispose())})}static boundsOf(e){const t=e[0];return t?.visible?(t.updateMatrixWorld(),new Mi().setFromObject(t)):null}syncBlocking(e,t){const i=[],r=new Set(e.map(a=>a.piece));for(const[a,o]of[...this.pieces]){if(r.has(a))continue;const l=mn.boundsOf(o);l&&i.push(l),this.removeMeshes(o,!0),this.pieces.delete(a),this.pieceBoxes.delete(a),this.curtains.delete(a)}for(const a of e){if(!a.piece||this.pieceBoxes.get(a.piece)===JSON.stringify(a))continue;const o=this.pieces.get(a.piece);let l=!0;const c=this.curtains.get(a.piece)?.to??0;if(o){l=o[0].visible;const f=mn.boundsOf(o);f&&i.push(f),this.removeMeshes(o,!0)}this.addBox(a,c);const u=this.pieces.get(a.piece);for(const f of u)f.visible=l;const d=mn.boundsOf(u);d&&i.push(d)}const s=new Set(t.map(a=>a.id));for(const[a,o]of[...this.actors]){if(s.has(a))continue;const l=mn.boundsOf(o.meshes);l&&i.push(l),this.removeMeshes(o.meshes,!1),this.actors.delete(a)}for(const a of t){const o=this.actors.get(a.id);if(!o)this.addFigure(a);else{if(o.color!==a.color){const l=new mt(a.color);o.meshes[0].material.uniforms.albedo.value.set(l.r,l.g,l.b),o.color=a.color}o.height=a.height,o.female=a.female??!1}}this.dirtyLampsSeeing(i),this.updateBlockingMarker(),this.stale=!0}pickBlocking(e,t){const i=this.rayAt(e,t),r=[...[...this.actors.values()].map(o=>o.meshes[0]),...[...this.pieces.values()].map(o=>o[0])].filter(o=>o.visible),s=i.intersectObjects(r,!0)[0];if(!s)return null;const a=s.object.userData;return a.actor?{kind:"actor",id:a.actor,distance:s.distance}:{kind:"piece",id:a.piece,distance:s.distance}}floorPoint(e,t){const i=new z;return this.rayAt(e,t).ray.intersectPlane(new xi(new z(0,1,0),0),i)?[i.x,i.z]:null}aimPoint(e,t){const i=this.rayAt(e,t),r=[...[...this.actors.values()].map(o=>o.meshes[0]),...[...this.pieces.values()].map(o=>o[0])].filter(o=>o.visible),s=i.intersectObjects(r,!0)[0];if(s)return[s.point.x,s.point.y,s.point.z];const a=new z;return i.ray.intersectPlane(new xi(new z(0,1,0),0),a)?[a.x,0,a.z]:null}lampDistance(e,t,i){const r=this.bodies[i],s=new z;return!r||!this.rayAt(e,t).ray.intersectBox(new Mi().setFromObject(r),s)?1/0:s.distanceTo(this.camera.position)}dragTo(e,t,i){const r=e.kind==="actor"?this.actors.get(e.id)?.meshes:this.pieces.get(e.id);if(!r)return;const s=[],a=mn.boundsOf(r);a&&s.push(a);for(const l of r)l.position.x=t,l.position.z=i,l.updateMatrix(),l.updateMatrixWorld();const o=mn.boundsOf(r);o&&s.push(o),this.dirtyLampsSeeing(s),this.updateBlockingMarker(),this.stale=!0}set cameraControls(e){this.controls.enabled=e}selectBlocking(e){this.blockingSelected=e,this.updateBlockingMarker(),this.stale=!0}updateBlockingMarker(){const e=this.blockingSelected,t=e?e.kind==="actor"?this.actors.get(e.id)?.meshes[0]:this.pieces.get(e.id)?.[0]:void 0;this.blockingMarker.visible=!!t?.visible,t?.visible&&(t.updateMatrixWorld(),this.blockingMarker.box.setFromObject(t).expandByScalar(.03))}rayAt(e,t){const i=this.renderer.domElement.getBoundingClientRect(),r=new Ge((e-i.left)/i.width*2-1,-((t-i.top)/i.height)*2+1),s=new ff;return s.setFromCamera(r,this.camera),s}dirtyLampsSeeing(e,t=this.dirtyOcclusion){if(e.length===0)return;const i=new An(90,1,.05,40),r=new xd,s=new Pt;this.lamps.forEach((a,o)=>{this.dirtyOcclusion.has(o)||t.has(o)||(this.occlusionCamera(o,i),r.setFromProjectionMatrix(s.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse)),e.some(l=>r.intersectsBox(l))&&t.add(o))}),this.stale=!0}occlusionCamera(e,t){const i=e*En*4,r=this.lampData[i+ft.Position*4+3],s=this.lampData[i+ft.Extra*4+3],a=this.lamps[e];return t.fov=2*Math.atan(r*Ho)*180/Math.PI,t.far=s,t.position.set(...a.position),t.up.set(this.lampData[i+ft.Up*4],this.lampData[i+ft.Up*4+1],this.lampData[i+ft.Up*4+2]),t.lookAt(new z(...a.position).add(this.direction(e))),t.updateProjectionMatrix(),t.updateMatrixWorld(),s}resize(){const e=Math.max(1,this.host.clientWidth),t=Math.max(1,this.host.clientHeight);this.renderer.setSize(e,t,!0),this.camera.aspect=e/t,this.camera.updateProjectionMatrix();const i=this.renderer.getPixelRatio();this.sceneTarget.dispose(),this.beamTarget.dispose(),this.sceneTarget=this.makeSceneTarget(Math.round(e*i),Math.round(t*i));const r=this.settings.beamDivisor;this.beamTarget=this.makeBeamTarget(Math.max(1,Math.round(e*i/r)),Math.max(1,Math.round(t*i/r)));const s=this.composite.material;s.uniforms.sceneColor.value=this.sceneTarget.texture,s.uniforms.beamColor.value=this.beamTarget.texture;for(const a of this.beamMaterials)a.uniforms.screenSize.value.set(e*i,t*i);this.stale=!0}makeSceneTarget(e,t){const i=new Ti(e,t,{type:ns});return i.depthTexture=new yd(e,t,Tr),i}makeBeamTarget(e,t){return new Ti(e,t,{type:ns,depthBuffer:!1})}fillLampTable(){this.lamps.forEach((e,t)=>this.writeMechanics(t)),this.lampTable.needsUpdate=!0}updateLamp(e,t){if(e<0||e>=this.lamps.length)return;this.lamps[e]=t;const i=(e*En+ft.Light)*4,r=Array.from(this.lampData.subarray(i,i+3)),s=(e*En+ft.Extra)*4+2,a=this.lampData[s];this.writeMechanics(e),this.lampData.set(r,i),this.lampData[s]=a,this.levelsDirty=!0,this.stale=!0}writeMechanics(e){const t=this.lamps[e],i=t.shutters,r=t.barndoors,s=(a,o)=>this.lampData.set(o,(e*En+a)*4);s(ft.Right,[0,0,0,t.falloff]),s(ft.Up,[0,0,0,t.iris]),s(ft.Light,[0,0,0,i?1:0]),s(ft.ShutterDepth,i?[i[0],i[2],i[4],i[6]]:[0,0,0,0]),s(ft.ShutterAngle,i?[i[1],i[3],i[5],i[7]]:[0,0,0,0]),s(ft.Barndoor,r?[r[0],r[1],r[2],r[3]]:[0,0,0,0]),s(ft.Extra,[i?i[8]:0,r?r[4]:0,e<Un*Un?e:-1,0]),this.writeGeometry(e)}lampRow(e){return Array.from(this.lampData.subarray(e*En*4,(e+1)*En*4))}direction(e){const t=e*On;return new z(this.looks[t+St.DirX],this.looks[t+St.DirY],this.looks[t+St.DirZ]).normalize()}writeGeometry(e){const t=this.lamps[e],i=new z(0,1,0),r=new z(...t.position),s=this.direction(e),a=this.looks[e*On+St.Field],o=new z().crossVectors(s,Math.abs(s.y)>.999?new z(0,0,-1):i).normalize(),l=new z().crossVectors(o,s).normalize(),c=Math.tan(a/2*Math.PI/180),u=qw(r,s,a*Math.PI/360),d=e*En*4;this.lampData.set([r.x,r.y,r.z,c],d+ft.Position*4),this.lampData.set([s.x,s.y,s.z,t.softness],d+ft.Direction*4),this.lampData.set([o.x,o.y,o.z],d+ft.Right*4),this.lampData.set([l.x,l.y,l.z],d+ft.Up*4),this.lampData[d+ft.Extra*4+3]=u}placeBeam(e){const t=e*En*4,i=this.lampData[t+ft.Position*4+3],r=this.lampData[t+ft.Extra*4+3],s=new z(...this.lamps[e].position).add(this.direction(e)),a=this.beamMeshes[e];if(a){a.lookAt(s);const o=i*Ho*r;a.scale.set(o,o,r)}this.bodies[e]?.lookAt(s)}buildStage(e){for(const r of e.boxes)this.addBox(r);for(const r of e.actors??[])this.addFigure(r);this.blockingMarker.visible=!1,this.world.add(this.blockingMarker);const t=new ei(.25,.25,.4),i=new _d({color:723723});this.lamps.forEach((r,s)=>{const a=new Gt(t,i);a.position.set(...r.position),a.lookAt(new z(...r.position).add(this.direction(s))),a.userData.lamp=s,this.bodies.push(a),this.world.add(a)}),this.marker.visible=!1,this.world.add(this.marker)}surfaceMaterial(e,t=1,i=!1){const r=new ti({glslVersion:Ts,side:i?di:qi,transparent:t<1,depthWrite:t>=1,uniforms:{lampData:{value:this.lampTable},lampCount:{value:this.lamps.length},occlusionAtlas:{value:this.occlusion.texture},albedo:{value:new z(e.r,e.g,e.b)},exposure:{value:wf},opacity:{value:t}},vertexShader:`
        out vec3 worldPos;
        out vec3 worldNormal;
        void main() {
          vec4 w = modelMatrix * vec4(position, 1.0);
          worldPos = w.xyz;
          worldNormal = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,fragmentShader:`
        precision highp float;
        ${_f}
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
        }`});return this.surfaceMaterials.push(r),r}buildBeams(){const e=new ei(2,2,1);e.translate(0,0,.5),this.lamps.forEach((t,i)=>{const r=i*En*4,s=this.lampData[r+ft.Position*4+3],a=this.lampData[r+ft.Extra*4+3],o=this.beamMaterial(i),l=new Gt(e,o);l.position.set(...t.position),l.lookAt(new z(...t.position).add(this.direction(i)));const c=s*Ho*a;l.scale.set(c,c,a),l.frustumCulled=!1,l.visible=!1,this.beamMeshes.push(l),this.beams.add(l)})}beamMaterial(e){const t=new ti({glslVersion:Ts,uniforms:{lampData:{value:this.lampTable},lampCount:{value:this.lamps.length},occlusionAtlas:{value:this.occlusion.texture},lampIndex:{value:e},haze:{value:this.haze},gain:{value:Xw},sceneDepth:{value:null},screenSize:{value:new Ge(1,1)},inverseProjection:{value:new Pt},cameraWorld:{value:new Pt}},vertexShader:`
        out vec3 worldPos;
        void main() {
          vec4 w = modelMatrix * vec4(position, 1.0);
          worldPos = w.xyz;
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,fragmentShader:`
        precision highp float;
        ${_f}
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
        }`,side:bn,transparent:!0,depthTest:!1,depthWrite:!1,blending:jc});return this.beamMaterials.push(t),t}compositeMaterial(){return new ti({glslVersion:Ts,uniforms:{sceneColor:{value:null},beamColor:{value:null},exposure:{value:wf}},vertexShader:`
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
        }`,depthTest:!1,depthWrite:!1})}renderOcclusion(){if(this.dirtyOcclusion.size===0)return;const e=new An(90,1,.05,40),t=this.settings.tileSize;this.renderer.setRenderTarget(this.occlusion),this.occlusion.scissorTest=!0;for(const i of this.dirtyOcclusion){if(i>=Un*Un)continue;const r=i*En*4,s=this.occlusionCamera(i,e);this.occlusionMaterial.uniforms.range.value=s;const a=i%Un*t,o=Math.floor(i/Un)*t;this.occlusion.viewport.set(a,o,t,t),this.occlusion.scissor.set(a,o,t,t),this.renderer.setRenderTarget(this.occlusion),this.renderer.setClearColor(16777215,1),this.renderer.clear(!0,!0,!1),this.renderer.render(this.occluders,e),this.stats.occlusionRenders++,this.lampData[r+ft.Extra*4+2]!==i&&(this.lampData[r+ft.Extra*4+2]=i,this.lampTable.needsUpdate=!0)}this.occlusion.scissorTest=!1,this.occlusion.viewport.set(0,0,t*Un,t*Un),this.dirtyOcclusion.clear()}}const Yw="kloarte",Kw=1,Zw=/magicq|\.shw$|\.xhw$|status\.dat$/i;let bc;function Jw(){return bc??=new Promise((n,e)=>{const t=indexedDB.open(Yw,Kw);t.onupgradeneeded=()=>{const i=t.result;i.createObjectStore("projects",{keyPath:"name"}),i.createObjectStore("files",{keyPath:["project","path"]}).createIndex("project","project")},t.onsuccess=()=>{t.result.onversionchange=()=>{t.result.close(),bc=void 0},n(t.result)},t.onerror=()=>e(t.error)}),bc}async function Xa(n,e){const t=await Jw();return new Promise((i,r)=>{const s=t.transaction(["projects","files"],n),a=e(s.objectStore("projects"),s.objectStore("files"));s.oncomplete=()=>i(a),s.onerror=()=>r(s.error),s.onabort=()=>r(s.error??new Error("Transaction aborted"))})}function Ym(n){return{get result(){return n.result}}}let Tf=!1;async function Km(){if(!Tf){Tf=!0;try{await navigator.storage?.persist?.()}catch{}}}function Fu(n,e){if(!n.trim()||/[\\/]/.test(n))throw new Error(`Not a project name: ${n}`);if(e!==void 0&&(Zw.test(e)||e.startsWith("/")||e.split("/").includes("..")))throw new Error(`Kloarte keeps no ${e}`)}async function Qw(){return[...(await Xa("readonly",e=>Ym(e.getAll()))).result].sort((e,t)=>e.name.localeCompare(t.name))}async function eE(n){return(await Xa("readonly",(t,i)=>Ym(i.index("project").getAll(IDBKeyRange.only(n))))).result}async function Af(n,e){Fu(n),e.forEach(t=>Fu(n,t.path)),await Km(),await Xa("readwrite",(t,i)=>{const r=i.index("project").getAllKeys(IDBKeyRange.only(n));r.onsuccess=()=>{for(const s of r.result)i.delete(s);for(const s of e)i.put(Zm(n,s.path,s.content));t.put({name:n,saved:new Date().toISOString(),files:e.length})}})}async function tE(n,e,t){Fu(n,e),await Km(),await Xa("readwrite",(i,r)=>{r.put(Zm(n,e,t));const s=r.index("project").count(IDBKeyRange.only(n));s.onsuccess=()=>i.put({name:n,saved:new Date().toISOString(),files:s.result})})}async function nE(n){await Xa("readwrite",(e,t)=>{const i=t.index("project").getAllKeys(IDBKeyRange.only(n));i.onsuccess=()=>i.result.forEach(r=>t.delete(r)),e.delete(n)})}function Zm(n,e,t){return typeof t=="string"?{project:n,path:e,text:t}:{project:n,path:e,blob:t}}const Jm=/\.(ya?ml|json)$/i,Rd=/(^|\/)(\.git|\.vscode|node_modules)(\/|$)|magicq|\.shw$|\.xhw$|status\.dat$/i,iE=8*1024*1024;function Pd(n,e){return Jm.test(n)&&!Rd.test(n)&&e<=iE}const rE=typeof window<"u"&&typeof window.showDirectoryPicker=="function";async function zu(n,e,t){for await(const[i,r]of n.entries()){const s=e+i;if(r.kind==="directory")Rd.test(s+"/")||await zu(r,s+"/",t);else{const a=await r.getFile();Pd(s,a.size)&&t.push({path:s,text:await a.text()})}}}async function sE(n,e){const t=e.split("/");try{let i=n;for(const s of t.slice(0,-1))i=await i.getDirectoryHandle(s);return await(await(await i.getFileHandle(t[t.length-1])).getFile()).text()}catch(i){if(i.name==="NotFoundError")return;throw i}}async function aE(n,e,t){if(Rd.test(e)||!Jm.test(e))throw new Error(`Kloarte writes no ${e}`);const i=e.split("/");let r=n;for(const o of i.slice(0,-1))r=await r.getDirectoryHandle(o,{create:!0});const a=await(await r.getFileHandle(i[i.length-1],{create:!0})).createWritable();await a.write(t),await a.close()}async function oE(){if(rE)try{const n=await window.showDirectoryPicker({id:"kloarte-project",mode:"readwrite"}),e=[];return await zu(n,"",e),{name:n.name,files:e,write:(t,i)=>aE(n,t,i),read:t=>sE(n,t),reread:async()=>{const t=[];return await zu(n,"",t),t}}}catch(n){if(n.name==="AbortError")return null;throw n}return new Promise(n=>{const e=document.createElement("input");e.type="file",e.webkitdirectory=!0,e.addEventListener("change",async()=>{const t=[...e.files??[]];if(t.length===0)return n(null);const i=t[0].webkitRelativePath.split("/")[0],r=[];for(const s of t){const a=s.webkitRelativePath.split("/").slice(1).join("/");Pd(a,s.size)&&r.push({path:a,text:await s.text()})}n({name:i,files:r})}),e.addEventListener("cancel",()=>n(null)),e.click()})}const lE=(()=>{const n=new Uint32Array(256);for(let e=0;e<256;e++){let t=e;for(let i=0;i<8;i++)t=t&1?3988292384^t>>>1:t>>>1;n[e]=t>>>0}return n})();function cE(n){let e=4294967295;for(let t=0;t<n.length;t++)e=lE[(e^n[t])&255]^e>>>8;return(e^4294967295)>>>0}function uE(n){const e=n.getHours()<<11|n.getMinutes()<<5|n.getSeconds()>>1,t=Math.max(1980,n.getFullYear())-1980<<9|n.getMonth()+1<<5|n.getDate();return[e,t]}function dE(n,e,t=new Date){const i=new TextEncoder,[r,s]=uE(t),a=[],o=[];let l=0;for(const f of e){const p=i.encode(`${n}/${f.path}`),_=i.encode(f.text),x=cE(_),v=new Uint8Array(30+p.length),m=new DataView(v.buffer);m.setUint32(0,67324752,!0),m.setUint16(4,20,!0),m.setUint16(6,2048,!0),m.setUint16(8,0,!0),m.setUint16(10,r,!0),m.setUint16(12,s,!0),m.setUint32(14,x,!0),m.setUint32(18,_.length,!0),m.setUint32(22,_.length,!0),m.setUint16(26,p.length,!0),v.set(p,30);const w=new Uint8Array(46+p.length),M=new DataView(w.buffer);M.setUint32(0,33639248,!0),M.setUint16(4,20,!0),M.setUint16(6,20,!0),M.setUint16(8,2048,!0),M.setUint16(10,0,!0),M.setUint16(12,r,!0),M.setUint16(14,s,!0),M.setUint32(16,x,!0),M.setUint32(20,_.length,!0),M.setUint32(24,_.length,!0),M.setUint16(28,p.length,!0),M.setUint32(42,l,!0),w.set(p,46),a.push(v,_),o.push(w),l+=v.length+_.length}const c=o.reduce((f,p)=>f+p.length,0),u=new Uint8Array(22),d=new DataView(u.buffer);return d.setUint32(0,101010256,!0),d.setUint16(8,e.length,!0),d.setUint16(10,e.length,!0),d.setUint32(12,c,!0),d.setUint32(16,l,!0),new Blob([...a,...o,u],{type:"application/zip"})}async function hE(n){const e=new Blob([n]).stream().pipeThrough(new DecompressionStream("deflate-raw"));return new Uint8Array(await new Response(e).arrayBuffer())}async function fE(n){const e=new Uint8Array(await n.arrayBuffer()),t=new DataView(e.buffer);let i=e.length-22;for(;i>=0&&t.getUint32(i,!0)!==101010256;)i--;if(i<0)throw new Error("Dit is geen zip-bestand.");const r=t.getUint16(i+10,!0);let s=t.getUint32(i+16,!0);const a=new TextDecoder,o=[];for(let u=0;u<r;u++){if(t.getUint32(s,!0)!==33639248)throw new Error("Het zip-bestand is beschadigd.");const d=t.getUint16(s+10,!0),f=t.getUint32(s+20,!0),p=t.getUint32(s+24,!0),_=t.getUint16(s+28,!0),x=t.getUint16(s+30,!0),v=t.getUint16(s+32,!0),m=t.getUint32(s+42,!0),w=a.decode(e.subarray(s+46,s+46+_)).replace(/\\/g,"/");if(s+=46+_+x+v,w.endsWith("/")||!Pd(w,p))continue;const M=m+30+t.getUint16(m+26,!0)+t.getUint16(m+28,!0),y=e.subarray(M,M+f);d!==0&&d!==8||o.push({path:w,text:a.decode(d===8?await hE(y):y)})}const l=new Set(o.map(u=>u.path.includes("/")?u.path.split("/")[0]:""));if(l.size===1&&!l.has("")){const[u]=l;return{name:u,files:o.map(d=>({path:d.path.slice(u.length+1),text:d.text}))}}const c=o.find(u=>!u.path.includes("/")&&u.path.endsWith(".kloarte.yaml"));return{name:c?c.path.replace(/\.kloarte\.yaml$/,""):"Project",files:o}}function Vo(n,e){const t=URL.createObjectURL(n),i=document.createElement("a");i.href=t,i.download=e,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(t),1e4)}class pE{constructor(e){this.target=e}handler;get active(){return!!this.handler}update(e){e&&!this.handler?(this.handler=t=>{t.preventDefault(),t.returnValue=""},this.target.addEventListener("beforeunload",this.handler)):!e&&this.handler&&(this.target.removeEventListener("beforeunload",this.handler),this.handler=void 0)}}const mE={set:(n,e)=>setTimeout(n,e),clear:n=>clearTimeout(n)};class vE{constructor(e,t=()=>{},i=1e3,r=mE){this.save=e,this.changed=t,this.delay=i,this.timers=r}timer;running;again=!1;state="idle";schedule(){this.stopTimer(),this.timer=this.timers.set(()=>{this.timer=void 0,this.flush()},this.delay),this.running||this.set("pending")}flush(){return this.stopTimer(),this.running?(this.again=!0,this.running):(this.set("saving"),this.running=(async()=>{let e=!1;do{this.again=!1;try{await this.save(),e=!1}catch{e=!0}}while(this.again);this.running=void 0,this.set(e?"failed":this.timer!==void 0?"pending":"idle")})(),this.running)}cancel(){this.stopTimer(),this.again=!1,this.running||this.set("idle")}async idle(){for(;this.running;)await this.running}stopTimer(){this.timer!==void 0&&this.timers.clear(this.timer),this.timer=void 0}set(e){e!==this.state&&(this.state=e,this.changed(e))}}class gE{constructor(e,t){this.folder=e;for(const i of t)this.known.set(i.path,i.text)}known=new Map;async changedOutside(e){const t=[];for(const i of e){const r=await this.folder.read(i);r!==void 0&&r!==this.known.get(i)&&t.push(i)}return t}async write(e,t){await this.folder.write(e,t),this.known.set(e,t)}}async function _E(n){const e=await n?.persisted?.().catch(()=>{}),t=await n?.estimate?.().catch(()=>{});return{persisted:e,usage:t?.usage,quota:t?.quota}}function Cf(n){return n<1024*1024?`${Math.max(0,Math.round(n/1024))} kB`:n<1024**3?`${(n/1024**2).toFixed(1).replace(".",",")} MB`:`${(n/1024**3).toFixed(1).replace(".",",")} GB`}function xE(n){const e=n.usage!==void 0&&n.quota?` Gebruikt: ${Cf(n.usage)} van ${Cf(n.quota)}.`:"";return n.persisted===!0?`De browser bewaart deze projecten blijvend (niet gewist bij plaatsgebrek).${e}`:`${n.persisted===!1?"De browser gaf geen blijvende opslag":"Deze browser zegt niet of de opslag blijvend is"}: bij plaatsgebrek of na een tijd niet gebruiken kan hij deze projecten wissen.${e} Download geregeld een zip als reservekopie.`}function Rf(n){return`kloarte-project:${n}`}class bE{constructor(e,t){this.locks=e,this.lost=t}held;waiting;get project(){return this.held?.project}get awaited(){return this.waiting?.project}async acquire(e,t){if(!this.locks)return this.release(),this.held={project:e,release:()=>{},abort:new AbortController},!0;if(this.held?.project===e)return!0;this.stopWaiting();let i;const r=new Promise(o=>i=o),s={project:e,release:i,abort:new AbortController};t==="wait"&&(this.waiting=s);const a=t==="try"?{ifAvailable:!0}:t==="steal"?{steal:!0}:{signal:s.abort.signal};return new Promise(o=>{this.locks.request(Rf(e),a,l=>{if(!l||s.abort.signal.aborted){o(!1);return}return this.waiting===s&&(this.waiting=void 0),this.dropHeld(),this.held=s,o(!0),r}).catch(()=>{this.waiting===s&&(this.waiting=void 0),this.held===s&&(this.held=void 0,this.lost(e)),o(!1)})})}async heldElsewhere(e){return!this.locks?.query||this.held?.project===e?!1:!!(await this.locks.query().catch(()=>{}))?.held?.some(i=>i.name===Rf(e))}release(){this.stopWaiting(),this.dropHeld()}dropHeld(){const e=this.held;this.held=void 0,e?.release()}stopWaiting(){const e=this.waiting;this.waiting=void 0,e?.abort.abort()}}const yE="kloarte-projects";class ME{channel;constructor(e,t){this.channel=e?.(),this.channel&&(this.channel.onmessage=i=>{const r=i.data;r&&typeof r.saved=="string"&&t(r.saved)})}saved(e){this.channel?.postMessage({saved:e})}close(){this.channel?.close()}}const h=on({project:"",cues:[],step:-1,lamps:[],selected:null,group:[],groupMixed:!1,groupOwn:!1,movers:[],ownLevel:null,details:null,mover:null,mechanics:null,focusing:!1,canMechanics:!0,aiming:!1,haze:40,licence:"Geen licentie (alleen bekijken)",licenceState:"none",licenceInfo:void 0,edit:{canUndo:!1,canRedo:!1,canSave:!1,unsaved:[]},writable:!1,autosave:!1,saveState:"idle",saveAsk:!1,conflicts:[],storage:"",place:"demo",canEdit:!0,stored:[],dialog:"",newVersion:!1,viewOnly:!1,editNote:"",presenting:!1,screens:[],notes:[],canNote:!0,noteAreas:[],canReview:!0,blocking:null,picked:null,canBlock:!0,canScenery:!0,view:"hall",seat:0,seats:[],cueTable:!1,plan:!1,planA3:!0,sightlines:!1,contextLost:!1,quality:"normal",message:"",stats:""}),Bu=[{value:"direction",label:"Regie"},{value:"acting",label:"Spel"},{value:"lighting",label:"Licht"},{value:"scenery",label:"Decor"},{value:"sightline",label:"Zichtlijnen"},{value:"venue",label:"Zaal en techniek"},{value:"accessSafety",label:"Veiligheid en toegang"},{value:"other",label:"Overig"}],SE={rigging:"Ophanging",dimmingPower:"Dimmers en stroom",console:"Lichttafel",artNetSacn:"Art-Net / sACN",networking:"Netwerk",stageGeometry:"Podium"},Qm=[{value:"info",label:"Info"},{value:"medium",label:"Te doen"},{value:"high",label:"Veiligheid / dringend"}];function Jr(n){return Bu.find(e=>e.value===n)?.label??SE[n]??n}function Dd(n){return Qm.find(e=>e.value===n)?.label??(n==="low"?"Laag":n)}function Ld(n){return{hall:"zaal",top:"bovenaanzicht",side:"zijaanzicht",seat:"stoel"}[n??""]??n??""}function wE(n,e){return e?"lighting":n==="seat"?"sightline":n==="top"||n==="side"?"scenery":"direction"}const EE=["direction","acting","lighting","scenery","sightline","venue"];function zs(n){return["direction","acting","lighting","scenery","sightline"].includes(n)?n:"venue"}function TE(n,e){const t=e.search.toLowerCase().split(/\s+/).filter(Boolean);return n.filter(i=>{if(e.category&&i.category!==e.category||e.status==="open"&&i.done||e.status==="done"&&!i.done||e.author&&(i.author??"")!==e.author)return!1;const r=[i.title,i.text,i.author,i.cueNumber&&`cue ${i.cueNumber}`,i.lampName,i.seat,Jr(i.category)].filter(Boolean).join(" ").toLowerCase();return t.every(s=>r.includes(s))})}function Nd(n){const e=[];return n.cueNumber?e.push(n.cueGone?`cue ${n.cueNumber} (verwijderd)`:`cue ${n.cueNumber}`):e.push("voor de eerste cue"),n.lampName&&e.push(`lamp ${n.lampName}`),n.camera==="seat"&&n.seat?e.push(`stoel ${n.seat}`):n.camera&&e.push(Ld(n.camera)),e.join(", ")}function ev(n){if(!n)return"";const e=new Date(n);return Number.isNaN(e.getTime())?n:e.toLocaleString("nl-BE",{dateStyle:"short",timeStyle:"short"})}const AE={direction:"regie: maak er een lijst van voor de regisseur, per scène / cue; licht verander je hier niet voor.",acting:"spel: maak er een lijst van voor de spelers en de regie; ga na of de blocking (acteurs per cue) moet veranderen.",lighting:"licht: stel per notitie de wijziging van cuewaarden, focus of mechaniek van de lamp voor.",scenery:"decor: stel de wijziging van decorstukken of van wat ze per cue doen voor.",sightline:"zichtlijnen: controleer het zicht vanaf de genoemde stoelen (review_sightlines) en stel een oplossing voor.",venue:"zaal en techniek: maak er een technische actielijst van voor de zaaltechnicus.",accessSafety:"veiligheid: zet deze bovenaan; stel geen oplossing voor zonder ze uitdrukkelijk te laten bevestigen."};function CE(n,e,t){const i=[...new Set(e.map(s=>s.category))],r=[`Verwerk de notities van het Kloarte-project "${n}" (${e.length} notities, ${t}).`,"Kloarte is een lichtvisualisatie voor theater; het open project is bereikbaar via de Kloarte-MCP-server (list_venue_records, update_venue_record, cuetools).","","Werkwijze:","1. Groepeer de notities per categorie en per cue, met de dringende (veiligheid) eerst.","2. Stel per notitie een concrete actie voor. Per categorie:",...i.map(s=>`   - ${AE[s]??`${Jr(s)}: stel een actie voor.`}`),'3. Staat er "veranderd sinds de notitie" bij een cue, ga dan eerst na of de notitie nog geldt.',"4. Verander niets in het project en bewaar niets (save_project) zonder mijn bevestiging; zet een notitie pas op afgehandeld (status resolved) als ik dat zeg.","5. Eindig met een korte lijst van open vragen.","","Notities:"];for(const s of e){const a=[Jr(s.category),Dd(s.severity),s.done?"afgehandeld":"open",Nd(s)+(s.changed?" (cue veranderd sinds de notitie)":""),[s.author,ev(s.occurredAt)].filter(Boolean).join(", ")].filter(Boolean);r.push(`- [${s.id}] ${a.join(" | ")}`);for(const o of s.text.split(`
`))r.push(`  ${o}`)}return r.join(`
`)+`
`}function RE(n){const e=n??"";return/[",\r\n]/.test(e)?`"${e.replace(/"/g,'""')}"`:e}function PE(n){const e=["id","categorie","ernst","status","cue","veranderd","lamp","zicht","stoel","auteur","datum","titel","tekst"],t=n.map(i=>[i.id,Jr(i.category),Dd(i.severity),i.done?"afgehandeld":"open",i.cueNumber??"",i.changed?"ja":"",i.lampName??"",Ld(i.camera),i.seat??"",i.author??"",i.occurredAt??"",i.title,i.text]);return[e,...t].map(i=>i.map(RE).join(",")).join(`\r
`)+`\r
`}function DE(n,e){const t=(n??"").trim().toLowerCase();return t!==""&&t===e.name.trim().toLowerCase()}function yc(n,e,t,i=e){return t.review?"":DE(n,t)?!t.areas.includes(zs(e))||!t.areas.includes(zs(i))?"Je licentie laat geen notities in deze categorie toe.":"":"Je licentie laat niet toe notities van anderen te veranderen (claim notes:review)."}function LE(n){const e=[];let t=[],i="",r=!1;for(let s=0;s<n.length;s++){const a=n[s];r?a==='"'&&n[s+1]==='"'?(i+='"',s++):a==='"'?r=!1:i+=a:a==='"'?r=!0:a===","?(t.push(i),i=""):a===`
`||a==="\r"?(a==="\r"&&n[s+1]===`
`&&s++,t.push(i),e.push(t),t=[],i=""):i+=a}return(i||t.length)&&(t.push(i),e.push(t)),e}function NE(n,e){document.getElementById("print-view")?.remove();const[t=[],...i]=LE(e),r=document.createElement("div");r.id="print-view";const s=document.createElement("h1");s.textContent=n;const a=document.createElement("table"),o=a.createTHead().insertRow();for(const u of t){const d=document.createElement("th");d.textContent=u,o.appendChild(d)}const l=a.createTBody();for(const u of i){const d=l.insertRow();for(const f of u)d.insertCell().textContent=f}r.append(s,a),document.body.appendChild(r),document.body.classList.add("printing");const c=()=>{document.body.classList.remove("printing"),r.remove(),window.removeEventListener("afterprint",c)};window.addEventListener("afterprint",c),window.print()}const Pf={in:20,out:4};function kE(n){return`${Co(n.x)} ${Co(n.y)} ${Co(n.width)} ${Co(n.height)}`}function Co(n){return Math.round(n*100)/100}function UE(n,e,t){if(!(e>0&&t>0)||!(n.width>0&&n.height>0))return{...n};const i=e/t;if(n.width/n.height>i){const s=n.width/i;return{x:n.x,y:n.y-(s-n.height)/2,width:n.width,height:s}}const r=n.height*i;return{x:n.x-(r-n.width)/2,y:n.y,width:r,height:n.height}}function IE(n,e,t,i,r){const s=r.width/Pf.in,a=r.width*Pf.out,o=Math.min(a,Math.max(s,n.width/e)),l=o/n.width,c=n.height*l,u=n.x+t*n.width,d=n.y+i*n.height;return{x:u-t*o,y:d-i*c,width:o,height:c}}function OE(n,e,t,i){const r=i>0?n.width/i:0;return{...n,x:n.x-e*r,y:n.y-t*r}}function FE(n){return n<0?1.2:n>0?1/1.2:1}function zE(n){const e=n?.closest("[data-lamp]")?.getAttribute("data-lamp");return e==null||!/^\d+$/.test(e)?null:Number(e)}function BE(n,e){return`${n.replace(/[\\/:*?"<>|]+/g,"_").trim()||"Kloarte"} lichtplan ${e?"A3":"A4"}.pdf`}const tv="kloarte",HE="kloarte-present";function VE(n){const e=t=>Math.round(t*1e3)/1e3;return{position:n.position.map(e),target:n.target.map(e),fov:Math.round(n.fov*100)/100}}function GE(n,e,t){return n>0?e-Math.max(0,t-n):e-1e9}class WE{constructor(e,t,i=new BroadcastChannel(tv)){this.source=e,this.window=t,this.channel=i,this.channel.onmessage=r=>this.receive(r.data)}channel;last="";projectTimer;connected=!1;get open(){return this.channel!==null}tick(e){if(!this.channel)return;if(this.window?.closed){this.close(!1);return}if(!this.connected)return;const t=JSON.stringify(e);t!==this.last&&(this.last=t,this.post({type:"state",state:e}))}projectChanged(){!this.channel||!this.connected||this.projectTimer!==void 0||(this.projectTimer=setTimeout(()=>{this.projectTimer=void 0,this.sendProject()},300))}close(e=!0){this.channel&&(e&&this.post({type:"bye",from:"main"}),clearTimeout(this.projectTimer),this.projectTimer=void 0,this.channel.onmessage=null,this.channel.close(),this.channel=null,this.connected=!1,e&&this.window&&!this.window.closed&&this.window.close(),this.window=null,this.source.ended())}receive(e){e.type==="hello"?(this.connected=!0,this.last="",this.sendProject()):e.type==="bye"&&e.from==="present"&&this.close(!1)}sendProject(){const e=this.source.project();e&&this.post({type:"project",...e}),this.last=""}post(e){this.channel?.postMessage(e)}}function XE(n,e=new BroadcastChannel(tv),t=window){let i,r=!0;const s=o=>{r&&(r=!1,o&&e.postMessage({type:"bye",from:"present"}),e.onmessage=null,e.close(),t.removeEventListener("pagehide",a))},a=()=>s(!0);return e.onmessage=o=>{const l=o.data;l.type==="project"?(n.openProject(l.name,l.files),i&&n.applyState(i)):l.type==="state"?(i=l.state,n.applyState(i)):l.type==="bye"&&l.from==="main"&&(s(!1),n.ended())},t.addEventListener("pagehide",a),e.postMessage({type:"hello"}),()=>s(!0)}async function jE(n=4e3){const e=window;if(typeof e.getScreenDetails!="function")return[];try{const t=await Promise.race([e.getScreenDetails(),new Promise((i,r)=>setTimeout(()=>r(new Error("timeout")),n))]);return t.screens.filter(i=>i!==t.currentScreen)}catch{return[]}}function $E(n){const e=new URLSearchParams(n.search),t=new URLSearchParams;for(const i of["dpr","nosw"])e.has(i)&&t.set(i,e.get(i));return t.set("present","1"),`${n.pathname}?${t.toString()}`}function qE(n){return window.open(n,HE,"popup,width=960,height=540")}function Df(n,e){try{n.moveTo(e.availLeft,e.availTop),n.resizeTo(e.availWidth,e.availHeight)}catch{}}const YE=.05,Xn=15;let gn=null;function Lf(n,e=!1){const t=e?.01:YE;return Math.round(Math.round(n/t)*t*100)/100}function gi(n,e=!1){const t=n==="actor"?h.canBlock:h.canScenery;return!t&&!e&&(h.message=n==="actor"?"Je licentie laat de blokkering niet toe (claim blocking:edit).":"Je licentie laat het decor bewerken niet toe (claim scenery:edit)."),t}function Al(){if(!R.core)return;const n=R.core.blockingAt(h.step);n.actors&&(h.blocking=n,h.picked&&!(h.picked.kind==="actor"?n.actors:n.pieces).some(e=>e.id===h.picked.id)&&(h.picked=null),R.renderer?.syncBlocking(n.boxes,n.figures),R.renderer?.setStage(R.core.stageAfter(h.step)),R.renderer?.selectBlocking(h.picked),R.scene&&(R.scene.boxes=[...R.scene.boxes.filter(e=>!e.piece),...n.boxes],R.scene.actors=n.figures))}function ja(n){h.picked=n,n&&h.selected!==null&&R.select(null),R.renderer?.selectBlocking(n)}function Pi(n,e="Die waarde kan niet (buiten bereik of ongeldig)."){return n?Ot():(h.message=e,Al()),n}function cr(n,e){return!!R.core&&gi("actor")&&Pi(R.core.moveActor(h.step,n,e))}function KE(n){return!!R.core&&h.step>=0&&gi("actor")&&Pi(R.core.trackActor(h.step,n))}function ZE(n){if(!R.core||!gi("actor"))return"";const e=R.core.addActor({name:n.trim()||`Acteur ${(h.blocking?.actors.length??0)+1}`},0,0);return Pi(!!e,"Een acteur heeft een naam nodig.")&&(ja({kind:"actor",id:e}),h.message=`Acteur toegevoegd (id ${e}); hij staat vanaf het begin op het toneel.`),e}function Ro(n,e){return!!R.core&&gi("actor")&&Pi(R.core.updateActor(n,e))}function JE(n){if(!R.core||!gi("actor"))return!1;const e=Pi(R.core.removeActor(n));return e&&(h.message="Acteur verwijderd (ongedaan maken brengt hem terug)."),e}function QE(n){if(!R.core||!gi("piece"))return"";const e=R.core.addPiece({shape:n});return Pi(!!e)&&(ja({kind:"piece",id:e}),h.message=`Decorstuk toegevoegd (id ${e}).`),e}function Vt(n,e){return!!R.core&&gi("piece")&&Pi(R.core.updatePiece(n,e))}function eT(n){if(!R.core||!gi("piece"))return!1;const e=Pi(R.core.removePiece(n));return e&&(h.message="Decorstuk verwijderd (ongedaan maken brengt het terug)."),e}function tT(n,e){return!!R.core&&h.step>=0&&gi("piece")&&Pi(R.core.setPieceInCue(h.step,n,e))}function Nf(n,e,t=null){return!!R.core&&h.step>=0&&gi("piece")&&Pi(R.core.setCurtainInCue(h.step,n,e,t))}function nT(n){if(n.kind==="actor"){const t=h.blocking?.actors.find(i=>i.id===n.id)?.place.position;return t?[t[0],t[2]]:null}const e=h.blocking?.pieces.find(t=>t.id===n.id)?.position;return e?[e[0],e[2]]:null}function iT(n){const e=R.renderer;if(!e||n.button!==0)return!1;const t=e.pickBlocking(n.clientX,n.clientY);if(!t)return!1;const i=e.pick(n.clientX,n.clientY);if(i!==null&&e.lampDistance(n.clientX,n.clientY,i)<t.distance)return!1;const r={kind:t.kind,id:t.id};ja(r);const s=e.floorPoint(n.clientX,n.clientY),a=nT(r);return!s||!a||!gi(r.kind,!0)||(e.cameraControls=!1,gn={pick:r,offset:[a[0]-s[0],a[1]-s[1]],at:a,start:a,moved:!1},n.currentTarget?.setPointerCapture?.(n.pointerId)),!0}function rT(n){if(!gn||!R.renderer)return;const e=R.renderer.floorPoint(n.clientX,n.clientY);if(!e)return;const t=[Lf(e[0]+gn.offset[0],n.shiftKey),Lf(e[1]+gn.offset[1],n.shiftKey)];t[0]===gn.at[0]&&t[1]===gn.at[1]||(gn.at=t,gn.moved=t[0]!==gn.start[0]||t[1]!==gn.start[1],R.renderer.dragTo(gn.pick,t[0],t[1]),h.message=`${gn.pick.kind==="actor"?"Acteur":"Decorstuk"} naar x ${t[0].toFixed(2)} m, z ${t[1].toFixed(2)} m${n.shiftKey?"":" (Shift: vrij)"}`)}function sT(){if(!gn)return!1;const{pick:n,at:e,moved:t}=gn;return gn=null,R.renderer&&(R.renderer.cameraControls=!0),t&&((n.kind==="actor"?cr(n.id,{x:e[0],z:e[1]}):Vt(n.id,{x:e[0],z:e[1]}))||Ot()),!0}const aT=14;function Po(n){return n?new Date(n).toISOString().slice(0,10):"?"}const oT=[[/^not a licence token/,()=>"geen licentiecode (drie delen gescheiden door punten verwacht)"],[/^the token is damaged/,()=>"de code is beschadigd"],[/^not signed with Ed25519/,()=>"niet ondertekend met Ed25519"],[/^signed with an unknown key \((.*)\)$/,n=>`ondertekend met een onbekende sleutel (${n[1]==="no key id"?"geen sleutel-id":n[1]})`],[/^the signature is wrong/,()=>"de handtekening klopt niet (de licentie werd veranderd of niet door Kloarte gemaakt)"],[/^not a Kloarte licence/,()=>"geen Kloarte-licentie"],[/^the licence misses a field/,()=>"er ontbreekt een veld in de licentie"],[/^this build has no licence key yet/,()=>"deze versie heeft nog geen licentiesleutel"]];function lT(n){for(const[e,t]of oT){const i=n.match(e);if(i)return t(i)}return n}function Hu(n){if(n.state==="Invalid")return`Licentie niet geldig: ${lT(n.message.replace(/^Licence not valid:\s*/,""))}.`;if(!n.checkActive)return"Deze versie controleert geen licenties: alles is toegestaan.";const e=n.name??"onbekend";switch(n.state){case"None":return"Geen licentie: alleen bekijken.";case"Valid":return`Licentie van ${e} tot ${Po(n.expiresAt)}.`;case"Grace":{const t=n.expiresAt?new Date(new Date(n.expiresAt).getTime()+aT*864e5).toISOString():void 0;return`De licentie van ${e} verviel op ${Po(n.expiresAt)}; ze werkt nog tot ${Po(t)}. Vraag een nieuwe.`}case"Expired":return`De licentie van ${e} verviel op ${Po(n.expiresAt)}: alleen bekijken. Vraag een nieuwe.`;default:return n.message}}function cT(n){const e=/^([^\s:]+\.(?:ya?ml|json))(?::(\d+):(\d+))?: (warning: )?([\s\S]*)$/.exec(n.trim());return e?{place:e[2]?`${e[1]}:${e[2]}:${e[3]}`:e[1],warning:!!e[4],message:e[5]}:{place:"",warning:!1,message:n.trim()}}const uT=[[/^No Kloarte project document \(\*([^)]+)\) in (.*?)\.?$/,n=>`geen Kloarte-projectbestand (*${n[1]}) in ${n[2]}`],[/^Could not find (?:a part of the path|file) '(.*)'\.?$/,n=>`bestand ontbreekt: ${n[1]}`],[/^(.*) is not a native Kloarte project \(its show is (.*)\): make one with kloarte-import first\.?$/,n=>`${n[1]} is nog geen eigen Kloarte-project (de show is ${n[2]}): maak er eerst een met kloarte-import`],[/^the file is empty$/,()=>"het bestand is leeg"],[/^the file can't be read: (.*)$/,n=>`het bestand is niet te lezen: ${n[1]}`],[/^unknown key '(.*)' \(ignored; known here: (.*)\)$/,n=>`onbekende sleutel '${n[1]}' (genegeerd; hier bekend: ${n[2]})`],[/^(\S+) (\S+) is outside (.*)$/,n=>`${n[1]} ${n[2]} ligt buiten ${n[3]}`],[/^(\S+) '(.*)' is not one of (.*)$/,n=>`${n[1]} '${n[2]}' is niet een van ${n[3]}`],[/^(\S+) '(.*)' is not valid: (.*)$/,n=>`${n[1]} '${n[2]}' is niet geldig: ${n[3]}`],[/^two files have lamp (.*) \(neither is applied\)$/,n=>`twee bestanden hebben lamp ${n[1]} (geen van beide toegepast)`],[/^no lamp (.*) in the show \(not applied\)$/,n=>`geen lamp ${n[1]} in de show (niet toegepast)`],[/^(.*) \(left out\)$/,n=>`${n[1]} (weggelaten)`]],dT=/^(While (?:scanning|parsing)|Did not find expected|Mapping values are not allowed|found (?:character|unexpected)|Expected|Invalid|Duplicate key)/i;function nv(n){const{place:e,warning:t,message:i}=cT(n),r=e?`${e}: `:"",s=t?"waarschuwing: ":"";for(const[a,o]of uT){const l=i.match(a);if(l)return`${r}${s}${o(l)}`}if(dT.test(i)){const a=/:(\d+):(\d+)$/.exec(e),o=a?` op regel ${a[1]}, kolom ${a[2]}`:"";return`${r}YAML-fout${o} (${i})`}return`${r}${t?"waarschuwing (Engels): ":"probleem (Engels): "}${i}`}function hT(n){if(n.length===0)return"";const e=nv(n[0]);return n.length===1?`1 waarschuwing: ${e}`:`${n.length} waarschuwingen, de eerste: ${e}`}const fT=60*60*1e3;function pT(n,e){let t=n.controller!==null&&n.controller!==void 0;return n.addEventListener("controllerchange",()=>{t&&e(),t=!0}),i=>void i?.update().catch(()=>{})}function mT(n,e){return n===0?"reload":e?"save-then-reload":"save-first"}const ll="kloarte.licence",iv="kloarte.quality",Mc="kloarte.author",rv="kloarte.view",ji=new URLSearchParams(location.search),Qr=ji.has("present");let kd=0,Ta,Js;const vT=new pE(window),sv='Dit project is open in een ander tabblad: alleen bekijken. "Overnemen" laat je het hier bewerken.';let pi,Vu=!1;const Yn=new bE(navigator.locks,n=>{pi===n&&(h.autosave=!1,pr.cancel(),Kr(n,"view",!0).then(()=>{h.message="Een ander tabblad nam dit project over: hier alleen bekijken."}))}),Gu=new ME(typeof BroadcastChannel>"u"||Qr?void 0:()=>new BroadcastChannel(yE),n=>{pi===n&&h.viewOnly&&Kr(n,"view",!0,!0)});async function Kr(n,e,t=!1,i=!1){const r=e==="held"||e!=="view"&&await Yn.acquire(n,e),s=h.step,o=(await eE(n)).filter(u=>u.text!==void 0).map(u=>({path:u.path,text:u.text})),l=h.message;Vu=!0;const c=R.openFiles(o,r?(u,d)=>tE(n,u,d):void 0);return Vu=!1,c?(h.message=`${n} opent niet: ${c}`,!1):(pi=n,h.place="browser",t&&s>=0&&(R.goTo(s),R.playback?.refresh(performance.now())),Ud(!r),r?h.autosave=!0:(Yn.project!==void 0&&Yn.release(),h.message=i?l:sv,Yn.awaited!==n&&Yn.acquire(n,"wait").then(async u=>{if(u){if(pi!==n){Yn.release();return}await Kr(n,"held",!0)&&(h.message="Het andere tabblad sloot dit project: je kunt het hier nu bewerken.")}})),!0)}function Ud(n){h.viewOnly!==n&&(h.viewOnly=n,R.licence&&cl(R.licence))}const pr=new vE(async()=>{try{(await Go(!0))?.length&&pi&&Gu.saved(pi)}catch(n){throw h.message=`Automatisch bewaren in de browser mislukt: ${n instanceof Error?n.message:String(n)}. Download een zip (Project > Projecten).`,n}finally{Ps()}},n=>h.saveState=n);async function Go(n=!1,e=[]){const t=R.core,i=Ta,r=t.unsavedFiles().filter(a=>!e.includes(a.path));if(Js&&!n){const a=await Js.guard.changedOutside(r.map(o=>o.path));if(a.length)return h.conflicts=a,h.dialog="conflict",h.message=`Niet opgeslagen: ${a.join(", ")} veranderde buiten Kloarte.`,null}for(const a of r)await i(a.path,a.text);const s=t.unsavedFiles();return e.length===0&&s.length===r.length&&s.every((a,o)=>a.path===r[o].path&&a.text===r[o].text)&&t.markSaved(),r.map(a=>a.path)}function kf(n,e){Yn.release();const t=n.write&&n.read?new gE({read:n.read,write:n.write},e):void 0,i=R.openFiles(e,t?(r,s)=>t.write(r,s):n.write);return!i&&t&&(Js={picked:n,guard:t}),i}function Sc(){return{name:R.noteAuthor(),areas:h.noteAreas,review:h.canReview}}function gT(){R.refreshStored(),h.saveAsk=!0,h.dialog="projects"}const R={ready:!1,go:()=>R.goTo((R.playback?.step??-1)+1),back:()=>R.goTo((R.playback?.step??0)-1),goTo:n=>{if(!R.playback||!R.core)return;const e=R.playback.step,t=performance.now();R.playback.goTo(n,t),R.renderer?.setStage(R.core.stageAfter(R.playback.step),R.playback.step===e+1,t),h.step=R.playback.step,R.core.setCurrentStep(h.step),kd=Date.now(),Al(),ul()},openFiles:()=>"not started",openFolder:async()=>{try{const n=await oE();if(!n)return;h.message=`${n.name} openen (${n.files.length} bestanden)...`;const e=kf(n,n.files);e?h.message=`${n.name} opent niet: ${e}`:h.place=n.write?`map ${n.name}`:`map ${n.name} (alleen lezen)`}catch(n){h.message=`Map openen mislukt: ${n instanceof Error?n.message:String(n)}`}},save:async()=>{if(!(!R.core||!Ec())){if(!Ta)return gT();if(h.autosave)return pr.flush();try{const n=await Go();n&&(h.message=n.length?`Opgeslagen: ${n.join(", ")}`:"Niets te bewaren")}catch(n){h.message=`Opslaan mislukt: ${n instanceof Error?n.message:String(n)}`}Ps()}},takeFromDisk:async()=>{const n=h.conflicts;if(h.dialog="",h.conflicts=[],!R.core||!Js?.picked.reread)return;const e=Js.picked;try{await Go(!0,n);const t=h.step,i=kf(e,await e.reread());if(i){h.message=`Van de schijf nemen lukt niet (${i}); je wijzigingen staan nog open.`;return}h.place=`map ${e.name}`,t>=0&&R.goTo(Math.min(t,h.cues.length-1)),h.message=`Van de schijf genomen: ${n.join(", ")}. Je andere wijzigingen zijn opgeslagen.`}catch(t){h.message=`Opslaan mislukt: ${t instanceof Error?t.message:String(t)}`,Ps()}},keepMine:async()=>{const n=h.conflicts;if(h.dialog="",h.conflicts=[],!(!R.core||!Ta)){try{const e=await Go(!0);h.message=`Opgeslagen: ${e.join(", ")} (${n.join(", ")} overschreven).`}catch(e){h.message=`Opslaan mislukt: ${e instanceof Error?e.message:String(e)}`}Ps()}},undo:()=>Ec()&&R.core?.undo()&&Ot(R.core.currentStep()),redo:()=>Ec()&&R.core?.redo()&&Ot(R.core.currentStep()),select:(n,e=!1)=>{if(!e||n===null){R.selectGroup(n===null?[]:[n],n);return}const t=h.group.includes(n)?h.group.filter(i=>i!==n):[...h.group,n];R.selectGroup(t,t.includes(n)?n:h.selected!==n?h.selected:t.at(-1)??null)},selectGroup:(n,e)=>{const t=[...new Set(n)].filter(r=>r>=0&&r<h.lamps.length),i=e!==null&&t.includes(e)?e:t.at(-1)??null;h.group=t,h.selected=i,i!==null&&h.picked&&(h.picked=null,R.renderer?.selectBlocking(null)),R.renderer?.select(i,t),ul()},setHaze:n=>{h.haze=n,R.renderer?.setHaze(n/100)},setView:(n,e)=>{h.view=n,e!==void 0&&(h.seat=Math.max(0,Math.min(e,Math.max(0,h.seats.length-1)))),_T(),R.renderer&&R.scene&&R.renderer.setView(qm(n,R.scene,R.renderer.aspect,h.seat))},setQuality:(n,e=!0)=>{if(n!==h.quality){h.quality=n;try{e&&localStorage.setItem(iv,n)}catch{}ov()}},setCueText:(n,e)=>In()&&R.core?.setCueText(n,e)&&Ot(),setCueFade:(n,e)=>In()&&R.core?.setCueFade(n,e)&&Ot(),addCue:n=>{if(!R.core||!In())return;const e=n?R.core.addCueBefore(Math.max(0,h.step)):R.core.addCueAfter(h.step);if(e<0){h.message="Geen vrij cuenummer meer op die plaats (3 decimalen).";return}Ot(e),h.message=`Cue ${h.cues[e]?.number} toegevoegd (volgt de cue ervoor).`},deleteCue:()=>{if(!R.core||h.step<0||!In())return;const n=h.cues[h.step]?.number;R.core.deleteCue(h.step)&&(Ot(h.step-1),h.message=`Cue ${n} verwijderd (ongedaan maken brengt ze terug).`)},setCueLevels:(n,e,t)=>!R.core||e.length===0||!In()||!R.core.setLevels(n,e,t)?!1:(Ot(),!0),setCueTime:(n,e,t)=>!R.core||!In()||!R.core.setCueTime(n,e,t)?!1:(Ot(),!0),renumberCue:(n,e)=>{if(!R.core||!In())return-1;const t=R.core.setCueNumber(n,e);return t<0?(h.message=`"${e}" kan dit cuenummer niet zijn (geen getal, meer dan 3 decimalen of al in gebruik).`,-1):(Ot(R.core.currentStep()),t)},setCueNumber:n=>{if(!R.core||h.step<0||!In())return;const e=R.core.setCueNumber(h.step,n);if(e<0){h.message=`"${n}" kan dit cuenummer niet zijn (geen getal, meer dan 3 decimalen of al in gebruik).`;return}Ot(e)},setLevel:n=>{const e=h.selected===null?void 0:R.scene?.lamps[h.selected];if(!e||h.step<0||!In())return;const t=h.group.length>1?h.group.map(i=>R.scene.lamps[i].head):[e.head];R.core?.setLevels(h.step,t,n)&&Ot()},useLicence:n=>{if(!R.core)return;const e=R.core.useLicence(n);return e.state!=="Invalid"&&n.trim()&&localStorage.setItem(ll,n.trim()),cl(e),e},forgetLicence:()=>{localStorage.removeItem(ll),R.core&&cl(R.core.useLicence(""))},refreshStored:async()=>{try{h.stored=await Qw(),h.stored.length>0&&(h.storage=xE(await _E(navigator.storage)))}catch(n){h.message=`De browseropslag is niet beschikbaar: ${n instanceof Error?n.message:String(n)}`}},saveToBrowser:async n=>{if(!R.core||!In())return;n=n.trim();const e=R.core.projectFiles(n);if(e.length===0){h.message=`"${n}" kan geen projectnaam zijn.`;return}try{if(!await Yn.acquire(n,"try")){h.message=`${n} is open in een ander tabblad: kies een andere naam (of neem het daar over).`;return}await Af(n,e.map(t=>({path:t.path,content:t.text}))),Gu.saved(n),await Kr(n,"held",!0)&&(h.dialog="",h.message=`${n} bewaard in deze browser (${e.length} bestanden).`)}catch(t){h.message=`Bewaren in de browser mislukt: ${t instanceof Error?t.message:String(t)}`}await R.refreshStored()},openFromBrowser:async n=>{await Kr(n,"try")&&(h.dialog="")},refreshVersion:async()=>{const n=mT(h.edit.unsaved.length,h.autosave);if(n==="save-first"){h.message="Er zijn wijzigingen die nog niet bewaard zijn: bewaar ze eerst (Opslaan), dan Vernieuwen.";return}if(n==="save-then-reload"&&(await pr.flush(),h.edit.unsaved.length>0)){h.message="Bewaren mislukte: de pagina is niet vernieuwd.";return}location.reload()},takeOver:async()=>{!pi||!h.viewOnly||await Kr(pi,"steal",!0)&&(h.message="Overgenomen: je bewerkt dit project hier; het andere tabblad kan het nu alleen bekijken.")},deleteFromBrowser:async n=>{if(await Yn.heldElsewhere(n)){h.message=`${n} is open in een ander tabblad: sluit het daar eerst.`;return}h.place==="browser"&&pi===n&&(h.autosave=!1,pr.cancel(),await pr.idle(),Ta=void 0,h.writable=!1,h.place="demo",pi=void 0,Yn.release(),Ud(!1),Ps()),await nE(n),await R.refreshStored()},downloadZip:()=>{if(!R.core||!R.scene)return;const n=R.scene.name,e=R.core.projectFiles(n);Vo(dE(n,e),`${n}.zip`),h.message=`${n}.zip: ${e.length} bestanden.`},openZip:async n=>{try{const{name:e,files:t}=await fE(n);if(!t.some(i=>i.path.endsWith(".kloarte.yaml"))){h.message="In dit zip-bestand zit geen Kloarte-project (geen .kloarte.yaml).";return}if(!await Yn.acquire(e,"try")){h.message=`${e} is open in een ander tabblad: sluit het daar eerst of geef het zip-bestand een andere naam.`;return}if(await Af(e,t.map(i=>({path:i.path,content:i.text}))),Gu.saved(e),await R.refreshStored(),!await Kr(e,"held"))return;h.dialog="",h.message=`${e} uit het zip-bestand geopend en in deze browser bewaard (${t.length} bestanden).`}catch(e){h.message=`Zip openen mislukt: ${e instanceof Error?e.message:String(e)}`}},downloadPaperwork:n=>{const e=R.core?.paperwork(n);e?.name&&(Vo(new Blob([e.text],{type:"text/csv;charset=utf-8"}),e.name),h.message=e.movingHeads?`${e.name}: ${e.movingHeads} bewegende koppen niet opgenomen (hun focus staat per cue).`:`${e.name} gedownload.`)},printPaperwork:n=>{const e=R.core?.paperwork(n);e?.name&&NE(e.name.replace(/\.csv$/,""),e.text)},togglePlan:n=>{h.plan=n??!h.plan},downloadPlanPdf:n=>{const e=R.core?.planPdf(h.step,n);if(!e?.length)return;const t=BE(R.scene?.name??"",n);Vo(new Blob([e],{type:"application/pdf"}),t),h.message=`${t} gedownload.`},newNote:()=>{if(!h.canNote){h.message="Je licentie laat geen notities toe (claim notes:write).";return}h.dialog="note"},addNote:(n,e,t,i)=>{if(!R.core||!n.trim())return!1;if(!(R.core.grants(`notes:write=${zs(e)}`)??!0))return h.message="Je licentie laat geen notities in deze categorie toe.",!1;i=i.trim();try{i?localStorage.setItem(Mc,i):localStorage.removeItem(Mc)}catch{}const r=R.renderer?.view,s=h.selected===null?void 0:R.scene?.lamps[h.selected];return R.core.addNote({text:n,category:e,severity:t,author:i,step:h.step,camera:h.view,seat:h.view==="seat"?h.seats[h.seat]??null:null,lamp:s?.id??null,position:r?[...r.position]:null,target:r?[...r.target]:null,occurredAt:new Date().toISOString()})?(Rs(),h.message="Notitie toegevoegd (ongedaan maken haalt ze weg; Opslaan bewaart ze in venue/records.yaml).",!0):(h.message="De notitie kon niet bewaard worden.",!1)},noteAuthor:()=>{try{return localStorage.getItem(Mc)??""}catch{return""}},setNoteDone:(n,e)=>{if(!h.canReview){h.message="Je licentie laat niet toe notities af te handelen (claim notes:review).";return}R.core?.setNoteDone(n,e)&&Rs()},deleteNote:n=>{const e=h.notes.find(i=>i.id===n),t=e?yc(e.author,e.category,Sc()):"";if(t){h.message=t;return}R.core?.deleteNote(n)&&(Rs(),h.message="Notitie verwijderd (ongedaan maken brengt ze terug).")},startEditNote:n=>{const e=h.notes.find(i=>i.id===n),t=e?yc(e.author,e.category,Sc()):"Die notitie bestaat niet meer.";if(t){h.message=t;return}h.editNote=n,h.dialog="note"},editNote:(n,e,t,i)=>{const r=h.notes.find(a=>a.id===n);if(!R.core||!r||!e.trim())return!1;const s=yc(r.author,r.category,Sc(),t);return s?(h.message=s,!1):R.core.editNote(n,e,t,i)?(Rs(),h.message="Notitie veranderd (ongedaan maken zet ze terug).",!0):(h.message="De notitie kon niet veranderd worden.",!1)},present:async()=>{if(R.presentation){R.presentation.close();return}const n=qE($E(location));if(!n){h.message="De browser hield het presentatievenster tegen: sta pop-ups toe voor deze pagina.";return}R.presentation=new WE({project:()=>R.core&&R.scene?{name:R.scene.name,files:R.core.projectFiles(R.scene.name)}:void 0,ended:()=>{R.presentation=void 0,h.presenting=!1,h.screens=[],h.dialog==="screens"&&(h.dialog="")}},n),h.presenting=!0,h.message="Presentatievenster geopend.";const e=await jE();if(!R.presentation||e.length===0){R.presentation&&(h.message="Presentatievenster geopend: sleep het naar het scherm en druk F11.");return}e.length===1?(Df(n,e[0]),h.message=`Presentatievenster op ${wc(e[0],0)}.`):(Uf=e,h.screens=e.map(wc),h.dialog="screens")},presentOn:n=>{const e=Uf[n],t=R.presentation?.window;e&&t&&(Df(t,e),h.message=`Presentatievenster op ${wc(e,n)}.`),h.dialog=""},goToNote:n=>{if(n.step>=0?R.goTo(n.step):n.cueGone||R.goTo(-1),n.camera&&Wm(n.camera)){const e=n.seat?h.seats.indexOf(n.seat):-1;R.setView(n.camera,e>=0?e:void 0),n.position&&n.target&&R.renderer&&R.renderer.setView({position:n.position,target:n.target,fov:R.renderer.view.fov})}R.select(n.lamp??null),h.dialog="",h.message=n.cueGone?`De cue van deze notitie (${n.cueNumber??"?"}) bestaat niet meer.`:n.changed?`Deze cue is veranderd sinds de notitie: ${n.title}`:`Notitie: ${n.title}`}};window.kloarte=R;let Uf=[];function wc(n,e){return`${n.label||`Scherm ${e+1}`} (${n.availWidth}×${n.availHeight})`}function _T(){const n=new URLSearchParams(location.search);h.view==="hall"?n.delete("view"):n.set("view",h.view),h.view==="seat"?n.set("seat",String(h.seat)):n.delete("seat");const e=n.toString();history.replaceState(history.state,"",location.pathname+(e?`?${e}`:"")+location.hash);try{localStorage.setItem(rv,JSON.stringify({view:h.view,seat:h.seat}))}catch{}}function xT(){const n=navigator,e=matchMedia("(pointer: coarse) and (hover: none)").matches||/Mobi|Android|iPhone|iPad/i.test(n.userAgent);let t=!1;try{const i=document.createElement("canvas").getContext("webgl2");t=!!i?.getExtension("EXT_color_buffer_float"),i?.getExtension("WEBGL_lose_context")?.loseContext()}catch{}return{mobile:e,cores:n.hardwareConcurrency||void 0,memoryGb:n.deviceMemory,floatTargets:t}}function bT(){let n={},e=null;try{n=JSON.parse(localStorage.getItem(rv)??"{}"),e=localStorage.getItem(iv)}catch{}h.quality=Vw(e,ji.get("quality"),xT),h.quality==="low"&&e===null&&!ji.has("quality")&&!Qr&&(h.message="Kwaliteit automatisch op laag (dit toestel lijkt licht); kies zelf hoger in de lijst Kwaliteit.");const t=ji.get("view")??n.view;Wm(t)&&(h.view=t);const i=Number(ji.get("seat")??n.seat??0);h.seat=Number.isInteger(i)&&i>=0?i:0}function av(n,e,t){const i=ji.has("dpr")?Number(ji.get("dpr")):void 0,r=Math.max(1,n.clientWidth)/Math.max(1,n.clientHeight),s=new mn(n,e,{pixelRatio:i,quality:h.quality,view:t??qm(h.view,e,r,h.seat)});return yT(s),s}function ov(){if(!R.renderer||!R.scene||!R.core||!R.playback)return;const n=R.renderer.view,e=R.renderer.renderer.domElement.parentElement;R.renderer.dispose(),R.renderer=av(e,R.scene,n),R.renderer.setHaze(h.haze/100),R.renderer.setStage(R.core.stageAfter(R.playback.step)),R.renderer.select(h.selected,h.group),R.renderer.selectBlocking(h.picked)}function yT(n){const e=n.renderer.domElement;e.addEventListener("webglcontextlost",t=>{t.preventDefault(),R.renderer===n&&(h.contextLost=!0)}),e.addEventListener("webglcontextrestored",()=>{R.renderer===n&&(h.contextLost=!1,ov())})}function Ec(){return h.canEdit||h.canNote||h.canBlock||h.canScenery||h.canMechanics||In()}function MT(){return h.canMechanics?!0:(h.message="Je licentie laat het bewerken van lampen (messen, flappen, iris, frost, focus) niet toe (claim mechanics:edit).",!1)}function In(){return h.canEdit?!0:h.viewOnly?(h.message=sv,!1):(h.message="Je licentie laat bewerken niet toe (alleen bekijken). Open het licentievenster om er een te plakken.",!1)}function cl(n){R.licence=h.licenceInfo=n,h.canEdit=R.core?.grants("cues:edit")??!0,h.noteAreas=EE.filter(e=>R.core?.grants(`notes:write=${e}`)??!0),h.canNote=h.noteAreas.length>0,h.canReview=R.core?.grants("notes:review")??!0,h.canBlock=R.core?.grants("blocking:edit")??!0,h.canScenery=R.core?.grants("scenery:edit")??!0,h.canMechanics=R.core?.grants("mechanics:edit")??!0,h.viewOnly&&(h.canEdit=h.canNote=h.canReview=h.canBlock=h.canScenery=h.canMechanics=!1,h.noteAreas=[]),h.licenceState=n.checkActive?n.state.toLowerCase():"off",h.licence=n.checkActive?n.state==="None"?"Geen licentie (alleen bekijken)":Hu(n):"Licentiecontrole nog niet actief"}function Ot(n){const e=R.core;ST(),h.cues=e.cues(),R.scene&&(R.scene.cues=h.cues);const t=R.playback;t&&(t.cueCount=h.cues.length,t.step=Math.max(-1,Math.min(h.cues.length-1,n??t.step)),h.step=t.step,e.setCurrentStep(h.step),kd=0,t.refresh(performance.now()),R.renderer?.setStage(e.stageAfter(t.step))),Al(),ul(),Rs(),R.presentation?.projectChanged()}let Wu=0;function ST(){const n=R.core,e=R.scene;if(!n||!e)return;const t=n.lampRevision();t!==Wu&&(Wu=t,n.lamps().forEach((i,r)=>{r>=e.lamps.length||JSON.stringify(i)===JSON.stringify(e.lamps[r])||(e.lamps[r]=i,R.renderer?.updateLamp(r,i))}),h.lamps=[...e.lamps])}function Rs(){R.core&&(Ps(),h.notes=R.core.notes(),h.autosave&&h.edit.unsaved.length>0&&pr.schedule())}function Ps(){R.core&&(h.edit=R.core.editState(),Qr||vT.update(h.edit.unsaved.length>0))}function ul(){const n=h.selected===null?void 0:R.scene?.lamps[h.selected],e=R.core,t=!!n&&!!e&&h.step>=0;h.ownLevel=t?e.ownLevel(h.step,n.head):null,h.details=n&&e?e.lampDetails(h.selected,h.step):null;const i=h.group.length>1?h.group:h.selected===null?[]:[h.selected],r=t?i.map(o=>e.ownLevel(h.step,R.scene.lamps[o].head)):[];h.groupMixed=r.some(o=>o!==r[0]),h.groupOwn=r.some(o=>o!==null);const s=new Map(t?i.map(o=>[o,e.moverControls(o,h.step)]):[]),a=[...s.values()].filter(o=>o!==null);h.movers=a.map(o=>o.head),h.mover=t?s.get(h.selected)??a[0]??null:null,h.mover?.hasAim||(h.aiming=!1),h.mechanics=n&&e?e.lampMechanics(h.selected):null,h.mechanics||(h.focusing=!1)}function wT(n){const e=/[#&]license=([^&]+)/.exec(location.hash);e&&(localStorage.setItem(ll,decodeURIComponent(e[1])),history.replaceState(null,"",location.pathname+location.search)),cl(n.useLicence(localStorage.getItem(ll)??""))}function If(n,e,t,i){R.renderer?.dispose(),R.scene=t,Wu=n.lampRevision(),R.firstFrameAt=void 0,h.project=`${t.name}: ${t.lamps.length} lampen, ${t.cues.length} cues`,h.cues=t.cues,h.lamps=t.lamps,h.step=-1,h.selected=null,h.group=[],h.picked=null,h.seats=$m(t).map(s=>s.name),h.seat>=h.seats.length&&(h.seat=0);const r=av(e,t);R.renderer=r,R.playback=new A_(s=>n.looksAfter(s),s=>R.scene?.cues[s]?.fadeIn??0,t.cues.length),i!==void 0&&(h.haze=Math.round(i*100)),r.setHaze(h.haze/100),r.setStage(n.stageAfter(-1)),Al(),ul(),Rs()}async function ET(n){try{bT();const e=h.message,t=await Na.start(s=>{const a=o=>(o/1e6).toFixed(o<1e7?1:0);h.message=s.total>0?`Kloarte laden… ${a(Math.min(s.loaded,s.total))} / ${a(s.total)} MB`:`Kloarte laden… ${a(s.loaded)} MB`});h.message=e,R.download=Na.download,R.core=t,R.openFiles=(s,a)=>{const o=t.openProject(s);if(!o.scene)return o.error?nv(o.error):"Het project opent niet.";Js=void 0,Vu||(pi=void 0,Yn.release(),Ud(!1)),h.autosave=!1,pr.cancel(),Ta=a,h.writable=!!a,If(t,n,o.scene,o.haze),R.presentation?.projectChanged(),h.message=o.warnings.length?hT(o.warnings):a?"":"Deze map is alleen gelezen: opslaan kan in Chrome of Edge (map openen met schrijfrechten)."},wT(t),If(t,n,t.openDemo()),Qr?TT(t):(R.refreshStored(),ji.has("cue")&&R.goTo(Number(ji.get("cue"))),addEventListener("pagehide",()=>R.presentation?.close()),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&h.autosave&&h.edit.unsaved.length>0&&pr.flush()}));let i=0;const r=()=>{const s=performance.now(),a=R.renderer,o=R.playback;if(a.setLooks(o.looks(s),!o.fading(s)),!h.contextLost&&a.renderIfStale()&&(R.firstFrameAt??=performance.now()),R.presentation?.tick({step:o.step,goAt:kd,haze:h.haze,view:h.view,seat:h.seat,quality:h.quality,camera:VE(a.view)}),s-i>500){i=s;const l=a.stats;h.stats=`${l.cpuMs.toFixed(1)} ms cpu, ${l.drawCalls} draw calls, ${l.occlusionRenders} schaduwkaarten`}requestAnimationFrame(r)};requestAnimationFrame(r),R.ready=!0}catch(e){R.error=String(e instanceof Error?e.stack??e.message:e),h.message=`Fout: ${R.error}`,console.error(e)}}function TT(n){let e={step:-1,goAt:0};h.message="Wachten op het hoofdvenster...",XE({openProject:(t,i)=>{const r=R.openFiles(i);h.message=r?`${t} opent niet: ${r}`:"",e={step:-2,goAt:-1}},applyState:t=>{if(t.quality!==h.quality&&R.setQuality(t.quality,!1),t.haze!==h.haze&&R.setHaze(t.haze),h.view=t.view,h.seat=t.seat,R.playback&&(t.step!==e.step||t.goAt!==e.goAt)){const i=t.step===e.step+1;e={step:t.step,goAt:t.goAt};const r=GE(t.goAt,performance.now(),Date.now());R.playback.goTo(t.step,r),R.renderer?.setStage(n.stageAfter(R.playback.step),i,r),h.step=R.playback.step}t.camera&&R.renderer?.setView(t.camera,!1)},ended:()=>{h.message="Het hoofdvenster stopte de presentatie.",window.close()}})}Hv();const AT='a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';function lv(n){return[...n.querySelectorAll(AT)].filter(e=>!e.closest("[hidden]")&&e.getAttribute("aria-hidden")!=="true")}function CT(n,e,t){const i=lv(n);if(i.length===0)return n;const r=i[0],s=i[i.length-1];return!(e instanceof HTMLElement&&n.contains(e))||e===n?t?s:r:t&&e===r?s:!t&&e===s?r:null}function Rr(n,e={}){const t=document.activeElement instanceof HTMLElement&&document.activeElement!==document.body?document.activeElement:null;n.setAttribute("aria-modal","true"),n.hasAttribute("tabindex")||n.setAttribute("tabindex","-1"),n.contains(document.activeElement)||(n.querySelector("[autofocus], [data-autofocus]")??lv(n)[0]??n).focus();const i=r=>{if(r.key!=="Tab")return;const s=CT(n,document.activeElement,r.shiftKey);s&&(r.preventDefault(),s.focus())};return document.addEventListener("keydown",i),{destroy(){document.removeEventListener("keydown",i),(t?.isConnected?t:e.fallback?document.querySelector(e.fallback):null)?.focus()}}}var fa=Va(()=>h),RT=ce("<button> </button>"),PT=ce('<div class="backdrop" role="presentation"><div id="screen-dialog" class="dialog" role="dialog" aria-label="Scherm kiezen"><h2>Op welk scherm presenteren?</h2> <!> <div class="buttons"><button>Hier laten</button></div></div></div>');function DT(n,e){Wt(e,!1),Ha();var t=PT(),i=J(t),r=T(J(i),2);ht(r,1,()=>fa().screens,jr,(o,l,c)=>{var u=RT(),d=ge(u,!0);be(()=>pe(d,g(l))),K("click",u,()=>R.presentOn(c)),ne(o,u)});var s=T(r,2),a=ge(s);Cr(i,(o,l)=>Rr?.(o,l),()=>({fallback:"#present"})),K("click",t,o=>o.target===o.currentTarget&&fa(fa().dialog="")),K("click",a,()=>fa(fa().dialog="")),ne(n,t),Xt()}nn(["click"]);const LT=[{title:"Afspelen en beeld",items:[{keys:"Spatie",does:"GO: de volgende cue"},{keys:"1 / 2 / 3 / 4",does:"Camera: zaal, boven, zij, vanaf een stoel"},{keys:"F11",does:"Volledig scherm (presentatievenster)"},{keys:"F9",does:"Cuetabel tonen of verbergen"},{keys:"P",does:"Lichtplan tonen of verbergen (Esc sluit het)"}]},{title:"Bewerken",items:[{keys:"Ctrl+Z",does:"Ongedaan maken"},{keys:"Ctrl+Y of Ctrl+Shift+Z",does:"Opnieuw"},{keys:"Ctrl+S",does:"Bewaren"},{keys:"N",does:"Nieuwe notitie bij deze cue en de gekozen lamp"},{keys:"Ctrl+Enter",does:"De notitie bewaren (in het notitievenster)"},{keys:"Shift (slepen)",does:"Acteur of decorstuk op de centimeter slepen in plaats van per 5 cm"}]},{title:"Lampen kiezen",items:[{keys:"Ctrl+klik",does:"Lamp erbij of eraf (lijst of toneel)"},{keys:"Shift+klik",does:"Een reeks lampen in de lijst"},{keys:"Enter",does:"In het zoekveld: de eerste lamp die past (kanaal, DMX 1.101, trek, type)"},{keys:"Esc",does:"Geen lamp gekozen; stopt richten of focussen; sluit een venster"}]},{title:"Hulp",items:[{keys:"?",does:"Deze lijst met sneltoetsen"},{keys:"F1",does:"De handleiding in een nieuw tabblad"}]}];function NT(n){return n.key==="?"&&!n.ctrlKey&&!n.metaKey&&!n.altKey}var Do=Va(()=>h),kT=ce("<dt><kbd> </kbd></dt><dd> </dd>",1),UT=ce("<h3> </h3> <dl></dl>",1),IT=ce('<div class="backdrop" role="presentation"><div id="shortcuts-dialog" class="dialog" role="dialog" aria-label="Sneltoetsen"><h2>Sneltoetsen</h2> <!> <p class="hint">Niet terwijl je in een veld typt. Op een Mac: Cmd in plaats van Ctrl.</p> <div class="buttons"><button id="shortcuts-close">Sluiten</button></div></div></div>');function OT(n,e){Wt(e,!1),Ha();var t=IT(),i=J(t),r=T(J(i),2);ht(r,1,()=>LT,o=>o.title,(o,l)=>{var c=UT(),u=bt(c),d=ge(u,!0),f=T(u,2);ht(f,5,()=>g(l).items,p=>p.keys,(p,_)=>{var x=kT(),v=bt(x),m=J(v),w=ge(m,!0),M=T(v),y=ge(M,!0);be(()=>{pe(w,g(_).keys),pe(y,g(_).does)}),ne(p,x)}),be(()=>pe(d,g(l).title)),ne(o,c)});var s=T(r,4),a=ge(s);Cr(i,(o,l)=>Rr?.(o,l),()=>({fallback:"#shortcuts"})),K("click",t,o=>o.target===o.currentTarget&&Do(Do().dialog="")),K("click",a,()=>Do(Do().dialog="")),ne(n,t),Xt()}nn(["click"]);var FT=ce('<input class="number svelte-2avlhp" aria-label="Cuenummer"/> <input class="text" aria-label="Tekst van de cue"/> <input class="fade" aria-label="Fadetijd (s)" type="number" min="0" step="0.1"/> s',1),zT=ce('<button class="cue"><span class="n"> </span> </button>'),BT=ce("<li><!></li>"),HT=ce('<div class="cue-tools svelte-2avlhp"><button id="cue-add" title="Nieuwe cue na de huidige (zonder eigen waarden: ze volgt de cue ervoor)" class="svelte-2avlhp">Cue toevoegen</button> <button id="cue-insert" title="Nieuwe cue vóór de huidige (zonder eigen waarden)" class="svelte-2avlhp">Invoegen vóór</button> <button id="cue-delete"> </button></div> <ol id="cues" class="svelte-2avlhp"></ol>',1);function VT(n,e){Wt(e,!0);let t=st(!1),i;function r(){if(clearTimeout(i),!g(t)){$e(t,!0),i=setTimeout(()=>$e(t,!1),3e3);return}$e(t,!1),R.deleteCue()}Hn(()=>{h.step,$e(t,!1),clearTimeout(i)});var s=HT(),a=bt(s),o=J(a),l=T(o,2),c=T(l,2);let u;var d=ge(c,!0),f=T(a,2);ht(f,21,()=>h.cues,jr,(p,_,x)=>{var v=BT();let m;var w=J(v);{var M=I=>{var N=FT(),L=bt(N),P=T(L,2),S=T(P,2);be(()=>{pt(L,g(_).number),L.readOnly=!h.canEdit,pt(P,g(_).text),P.readOnly=!h.canEdit,pt(S,g(_).fadeIn),S.readOnly=!h.canEdit}),K("change",L,b=>{const C=b.currentTarget;R.setCueNumber(C.value),C.value=h.cues[x]?.number??C.value}),K("change",P,b=>R.setCueText(x,b.currentTarget.value)),K("change",S,b=>R.setCueFade(x,Number(b.currentTarget.value))),ne(I,N)},y=I=>{var N=zT(),L=J(N),P=ge(L,!0),S=T(L);be(()=>{pe(P,g(_).number),pe(S,`${g(_).text??""} (${g(_).fadeIn??""} s)`)}),K("click",N,()=>R.goTo(x)),ne(I,N)};Re(w,I=>{x===h.step?I(M):I(y,-1)})}be(()=>{je(v,"title",`Naar cue ${g(_).number}`),m=qt(v,1,"",null,m,{current:x===h.step})}),ne(p,v)}),be(()=>{o.disabled=!h.canEdit,l.disabled=!h.canEdit||h.step<0,je(c,"title",g(t)?"Klik nog eens om de huidige cue te verwijderen":"De huidige cue verwijderen (met wat ze op de scène doet)"),c.disabled=!h.canEdit||h.step<0,u=qt(c,1,"svelte-2avlhp",null,u,{confirm:g(t)}),pe(d,g(t)?"Echt verwijderen?":"Cue verwijderen")}),K("click",o,()=>R.addCue()),K("click",l,()=>R.addCue(!0)),K("click",c,r),ne(n,s),Xt()}nn(["click","change"]);const Bi=[{key:"number",title:"Cue",tip:"Cuenummer (klik: naar deze cue; Enter: nummer wijzigen)"},{key:"text",title:"Tekst",tip:"De tekst van de cue"},{key:"in",title:"In",tip:"In-tijd (s): standen die stijgen"},{key:"out",title:"Uit",tip:"Uit-tijd (s): standen die dalen (leeg = de in-tijd)"},{key:"delay",title:"Wacht",tip:"Wachttijd (s) voor de fades beginnen"}];function GT(n,e,t){const i=new Map(n.columns.map((s,a)=>[s.head,a]));if(e==="groups")return n.groups.map(s=>{const a=s.heads.map(l=>i.get(l)).filter(l=>l!==void 0),o=a.filter(l=>n.columns[l].dimmable);return{key:`g${s.number}`,title:s.name||`Groep ${s.number}`,tip:`Groep ${s.number} ${s.name} (${a.length} ${a.length===1?"lamp":"lampen"})`,heads:o.map(l=>n.columns[l].head),indices:o,lamps:a.map(l=>n.columns[l].lamp).filter(l=>l>=0),dimmable:o.length>0}});let r=n.columns.map((s,a)=>a);if(e.startsWith("group:")){const s=new Set(n.groups.find(a=>`group:${a.number}`===e)?.heads??[]);r=r.filter(a=>s.has(n.columns[a].head))}if(t){const s=new Set(n.rows.flatMap(a=>a.own));r=r.filter(a=>s.has(a))}return r.map(s=>{const a=n.columns[s];return{key:`h${a.head}`,title:String(a.head),tip:`Kop ${a.head}${a.name?` ${a.name}`:""}${a.dimmable?"":" (geen intensiteit)"}`,heads:a.dimmable?[a.head]:[],indices:[s],lamps:a.lamp>=0?[a.lamp]:[],dimmable:a.dimmable}})}function Tc(n){return n<0?"":Number.isInteger(n)?String(n):n.toFixed(1)}function Of(n,e){const t=new Set(n.own),i=e.indices.map(p=>n.levels[p]).filter(p=>p>=0),r=e.indices.filter(p=>t.has(p)),s=r.some(p=>n.palette.includes(p)),a=e.indices.some(p=>n.others.includes(p)),o=Math.min(...i),l=Math.max(...i),c=i.length===0?"":o===l?Tc(o):`${Tc(o)}–${Tc(l)}`,u=r.length>0?s?"palette":"own":i.length>0?"tracked":"none",d=e.indices.length>1;let f=u==="none"?"Nog geen stand":u==="tracked"?"Volgt een cue ervoor":d&&r.length<e.indices.length?`In deze cue gezet voor ${r.length} van de ${e.indices.length} lampen`:s?"Uit een palet, in deze cue gezet":"In deze cue gezet";return a&&(f+="; de cue zet ook andere waarden (positie, kleur, bundel)"),{text:c,state:u,others:a,tip:f}}function Ff(n,e){switch(e){case"number":return n.number;case"text":return n.text;case"in":return Ac(n.fadeIn);case"out":return Ac(n.fadeOut);default:return Ac(n.delay)}}function Ac(n){return n==null?"":String(Math.round(n*100)/100)}function cv(n){const e=n.trim().replace(",",".");return/^[+-]?(\d+\.?\d*|\.\d+)$/.test(e)?Number(e):Number.NaN}function WT(n){const e=n.trim().toLowerCase().replace(/%$/,"").trim();if(e===""||e==="-")return null;if(["fl","full","vol","ff"].includes(e))return 100;if(["uit","off"].includes(e))return 0;const t=cv(e);return Number.isNaN(t)||t<0||t>100?void 0:t}function XT(n){const e=n.trim().replace(/s$/i,"").trim();if(e==="")return null;const t=e.split(":");if(t.length>2)return;const i=t.map(cv);if(i.some(s=>Number.isNaN(s)||s<0))return;const r=i.length===2?i[0]*60+i[1]:i[0];return r>3600?void 0:r}const jT=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Home","End","PageUp","PageDown","Tab"]);function zf(n,e,t,i,r,s={}){if(!jT.has(e)||t===0||i===0)return;let{row:a,col:o}=n;switch(e){case"ArrowUp":a--;break;case"ArrowDown":a++;break;case"ArrowLeft":o--;break;case"ArrowRight":o++;break;case"Tab":o+=s.shift?-1:1;break;case"PageUp":a-=Math.max(1,r);break;case"PageDown":a+=Math.max(1,r);break;case"Home":s.ctrl?a=0:o=0;break;default:s.ctrl?a=t-1:o=i-1}return{row:Math.max(0,Math.min(t-1,a)),col:Math.max(0,Math.min(i-1,o))}}function $T(n,e,t,i,r=8){const s=Math.min(i,Math.max(0,Math.floor(n/t)-r)),a=Math.min(i,Math.ceil((n+e)/t)+r);return{first:s,last:Math.max(s,a)}}function qT(n,e,t,i){const r=n*i;return r<e?r:r+i>e+t?r+i-t:e}var YT=ce("<option> </option>"),KT=ce("<col/>"),Bf=ce('<th role="columnheader"> </th>'),Hf=ce('<tr class="spacer svelte-a7ixe1"><td class="svelte-a7ixe1"></td></tr>'),Vf=ce('<input id="ct-edit" class="svelte-a7ixe1"/>'),Gf=ce('<td role="gridcell"><!></td>'),ZT=ce('<span class="dot svelte-a7ixe1">•</span>'),JT=ce(" <!>",1),QT=ce("<tr><!><!></tr>"),e1=ce('<p class="ct-empty svelte-a7ixe1">Dit project heeft nog geen cues.</p>'),t1=ce('<section id="cue-table" aria-label="Cuetabel" class="svelte-a7ixe1"><div class="ct-bar svelte-a7ixe1"><strong>Cuetabel</strong> <label class="svelte-a7ixe1"><span class="ct-wide svelte-a7ixe1">Kolommen</span> <select aria-label="Kolommen" title="Een kolom per lamp, per groep, of de lampen van één groep"><option>Alle lampen</option><option>Groepen</option><!></select></label> <label title="Alleen de lampen die een cue een stand geeft" class="svelte-a7ixe1"><input type="checkbox"/> Alleen gebruikte</label> <span class="ct-hint svelte-a7ixe1"> </span> <button id="cue-table-close" title="De cuetabel sluiten (F9)">Sluiten</button></div> <div class="ct-scroll svelte-a7ixe1" role="grid" tabindex="0" aria-label="Cues en standen"><table class="svelte-a7ixe1"><colgroup><col/><col/><col/><col/><col/><!></colgroup><thead class="svelte-a7ixe1"><tr><!><!></tr></thead><tbody><!><!><!></tbody></table> <!></div></section>');function n1(n,e){Wt(e,!0);const t=22;let i=st("lamps"),r=st(!1),s=st(on({row:Math.max(0,h.step),col:0})),a=st(null),o=st(void 0),l=st(0),c=st(300),u=st(t),d=h.step;const f=it(()=>(h.cues,R.core?.cueTable()??{columns:[],groups:[],rows:[]})),p=it(()=>GT(g(f),g(i),g(r))),_=it(()=>Bi.length+g(p).length),x=it(()=>$T(g(l),Math.max(0,g(c)-g(u)),t,g(f).rows.length)),v=it(()=>Math.max(1,Math.floor((g(c)-g(u))/t)-1));Hn(()=>{g(i).startsWith("group:")&&!g(f).groups.some($=>`group:${$.number}`===g(i))&&$e(i,"lamps")}),Hn(()=>{const $=h.step;$!==d&&(d=$,$>=0&&y({row:$,col:g(s).col}))}),Hn(()=>{const $=g(f).rows.length;(g(s).row>=$||g(s).col>=g(_))&&$e(s,{row:Math.max(0,Math.min(g(s).row,$-1)),col:Math.max(0,Math.min(g(s).col,g(_)-1))},!0)});function m($){return $>=Bi.length?g(p)[$-Bi.length]:void 0}function w($){return h.canEdit&&($<Bi.length||!!m($)?.dimmable)}function M($,Q){const ve=g(f).rows[$];if(!ve)return"";const Ee=m(Q);return Ee?Of(ve,Ee).text:Ff(ve,Bi[Q].key)}async function y($){$e(s,$,!0),g(o)&&(g(o).scrollTop=qT($.row,g(o).scrollTop,Math.max(t,g(c)-g(u)),t),$e(l,g(o).scrollTop,!0),await Bc(),document.getElementById(I($.row,$.col))?.scrollIntoView({block:"nearest",inline:"nearest"}))}function I($,Q){return`ct-${$}-${Q}`}async function N($){const{row:Q,col:ve}=g(s);if(!g(f).rows[Q]||!w(ve))return;const Ee=M(Q,ve);$e(a,{row:Q,col:ve,text:$??(Ee.includes("–")?"":Ee)},!0),await Bc();const ke=document.getElementById("ct-edit");ke?.focus(),$===void 0&&ke?.select()}function L(){$e(a,null),g(o)?.focus()}function P($,Q=!1,ve=!0){if(!g(a))return;const{row:Ee,col:ke,text:De}=g(a),_e=m(ke);let Fe=g(s);if(De.trim()!==M(Ee,ke))if(_e){const U=WT(De);if(U===void 0){h.message=`"${De}" is geen stand: een getal van 0 tot 100, FL, uit, of leeg (volgen).`;return}R.setCueLevels(Ee,_e.heads,U)}else if(ke===0){const U=R.renumberCue(Ee,De.trim());if(U<0)return;d=h.step,Fe={row:U,col:ke}}else if(ke===1)R.setCueText(Ee,De);else{const U=XT(De);if(U===void 0){h.message=`"${De}" is geen tijd: seconden (2,5) of minuten:seconden (1:30), hoogstens een uur.`;return}R.setCueTime(Ee,Bi[ke].key,U)}if($e(a,null),!ve)return;g(o)?.focus();const qe=$?zf(Fe,$,g(f).rows.length,g(_),g(v),{shift:Q}):Fe;y(qe??Fe)}function S(){In()&&m(g(s).col)&&(h.message=`${m(g(s).col).tip}: geen stand in te stellen.`)}function b(){const{row:$,col:Q}=g(s);if(!(!g(f).rows[$]||Q===0)){if(!w(Q))return S();$e(a,{row:$,col:Q,text:""},!0),P()}}function C($){if(g(a)||$.altKey)return;const Q=$.ctrlKey||$.metaKey,ve=zf(g(s),$.key,g(f).rows.length,g(_),g(v),{ctrl:Q,shift:$.shiftKey});let Ee=!0;ve&&(!Q||$.key==="Home"||$.key==="End")?y(ve):Q?Ee=!1:$.key==="Enter"||$.key==="F2"?w(g(s).col)?N():g(s).col===0?R.goTo(g(s).row):S():$.key==="Delete"||$.key==="Backspace"?b():$.key==="Escape"?h.cueTable=!1:$.key.length===1&&$.key!==" "?w(g(s).col)?N($.key):S():Ee=!1,Ee&&($.preventDefault(),$.stopPropagation())}function H($){$.stopPropagation(),$.key==="Enter"?($.preventDefault(),P("ArrowDown")):$.key==="Tab"?($.preventDefault(),P("Tab",$.shiftKey)):$.key==="Escape"&&($.preventDefault(),L())}function B($,Q){g(a)&&(g(a).row!==$||g(a).col!==Q)&&P(),$e(s,{row:$,col:Q},!0),g(o)?.focus(),Q===0&&R.goTo($)}function k($){$.lamps.length>0&&R.selectGroup($.lamps,$.lamps[0])}var O=t1(),G=J(O),Z=T(J(G),2),W=T(J(Z),2),de=J(W);de.value=de.__value="lamps";var ue=T(de);ue.value=ue.__value="groups";var V=T(ue);ht(V,17,()=>g(f).groups,$=>$.number,($,Q)=>{var ve=YT(),Ee=ge(ve),ke={};be(()=>{pe(Ee,`Groep ${(g(Q).name||g(Q).number)??""}`),ke!==(ke=`group:${g(Q).number}`)&&(ve.value=ve.__value=ke)}),ne($,ve)}),_n(W);var te=T(Z,2),Te=J(te),ee=T(te,2),oe=ge(ee,!0),Ae=T(ee,2),le=T(G,2);let we;var Le=J(le);let Oe;var xe=J(Le),ye=J(xe);jn(ye,"",{},{width:"52px"});var We=T(ye);jn(We,"",{},{width:"228px"});var F=T(We);jn(F,"",{},{width:"44px"});var nt=T(F);jn(nt,"",{},{width:"44px"});var Xe=T(nt);jn(Xe,"",{},{width:"44px"});var Ye=T(Xe);ht(Ye,17,()=>g(p),$=>$.key,($,Q)=>{var ve=KT();jn(ve,"",{},{width:"42px"}),ne($,ve)});var He=T(xe),ot=J(He);je(ot,"aria-rowindex",1);var ze=J(ot);ht(ze,19,()=>Bi,$=>$.key,($,Q,ve)=>{var Ee=Bf();let ke;var De=ge(Ee,!0);be(()=>{ke=qt(Ee,1,`f${g(ve)??""}`,"svelte-a7ixe1",ke,{sticky:g(ve)<2}),je(Ee,"title",g(Q).tip),pe(De,g(Q).title)}),ne($,Ee)});var D=T(ze);ht(D,17,()=>g(p),$=>$.key,($,Q)=>{var ve=Bf();let Ee;var ke=ge(ve,!0);be(()=>{je(ve,"title",`${g(Q).tip} (klik: kiezen)`),Ee=qt(ve,1,"svelte-a7ixe1",null,Ee,{dim:!g(Q).dimmable}),pe(ke,g(Q).title)}),K("click",ve,()=>k(g(Q))),ne($,ve)});var E=T(He),q=J(E);{var fe=$=>{var Q=Hf();let ve;var Ee=ge(Q);be(()=>{ve=jn(Q,"",ve,{height:`${g(x).first*t}px`}),je(Ee,"colspan",g(_))}),ne($,Q)};Re(q,$=>{g(x).first>0&&$(fe)})}var me=T(q);ht(me,19,()=>g(f).rows.slice(g(x).first,g(x).last),($,Q)=>g(x).first+Q,($,Q,ve)=>{const Ee=it(()=>g(x).first+g(ve));var ke=QT();let De;var _e=J(ke);ht(_e,19,()=>Bi,qe=>qe.key,(qe,U,Se)=>{var Y=Gf();let se;var Me=J(Y);{var Ce=at=>{var dt=Vf();be(()=>je(dt,"aria-label",g(U).tip)),K("keydown",dt,H),_r("blur",dt,()=>P(void 0,!1,!1)),Er(dt,()=>g(a).text,tt=>g(a).text=tt),ne(at,dt)},et=at=>{var dt=$g();be(tt=>pe(dt,tt),[()=>Ff(g(Q),g(U).key)]),ne(at,dt)};Re(Me,at=>{g(a)&&g(a).row===g(Ee)&&g(a).col===g(Se)?at(Ce):at(et,-1)})}be(at=>{je(Y,"id",at),se=qt(Y,1,`f${g(Se)??""}`,"svelte-a7ixe1",se,{sticky:g(Se)<2,cursor:g(s).row===g(Ee)&&g(s).col===g(Se)}),je(Y,"aria-selected",g(s).row===g(Ee)&&g(s).col===g(Se)),je(Y,"title",g(Se)===0?`Naar cue ${g(Q).number}`:void 0)},[()=>I(g(Ee),g(Se))]),K("click",Y,()=>B(g(Ee),g(Se))),K("dblclick",Y,()=>void N()),ne(qe,Y)});var Fe=T(_e);ht(Fe,19,()=>g(p),qe=>qe.key,(qe,U,Se)=>{const Y=it(()=>Bi.length+g(Se)),se=it(()=>Of(g(Q),g(U)));var Me=Gf();let Ce;var et=J(Me);{var at=tt=>{var Nt=Vf();be(()=>je(Nt,"aria-label",`Stand van ${g(U).title} in cue ${g(Q).number}`)),K("keydown",Nt,H),_r("blur",Nt,()=>P(void 0,!1,!1)),Er(Nt,()=>g(a).text,kt=>g(a).text=kt),ne(tt,Nt)},dt=tt=>{var Nt=JT(),kt=bt(Nt,!0),Di=T(kt);{var ri=Zt=>{var si=ZT();ne(Zt,si)};Re(Di,Zt=>{g(se).others&&Zt(ri)})}be(()=>pe(kt,g(se).text)),ne(tt,Nt)};Re(et,tt=>{g(a)&&g(a).row===g(Ee)&&g(a).col===g(Y)?tt(at):tt(dt,-1)})}be(tt=>{je(Me,"id",tt),Ce=qt(Me,1,`level ${g(se).state??""}`,"svelte-a7ixe1",Ce,{cursor:g(s).row===g(Ee)&&g(s).col===g(Y)}),je(Me,"aria-selected",g(s).row===g(Ee)&&g(s).col===g(Y)),je(Me,"title",`Cue ${g(Q).number}, ${g(U).tip}: ${g(se).tip}`)},[()=>I(g(Ee),g(Y))]),K("click",Me,()=>B(g(Ee),g(Y))),K("dblclick",Me,()=>void N()),ne(qe,Me)}),be(()=>{je(ke,"aria-rowindex",g(Ee)+2),De=qt(ke,1,"svelte-a7ixe1",null,De,{current:g(Ee)===h.step})}),ne($,ke)});var ae=T(me);{var Be=$=>{var Q=Hf();let ve;var Ee=ge(Q);be(()=>{ve=jn(Q,"",ve,{height:`${(g(f).rows.length-g(x).last)*t}px`}),je(Ee,"colspan",g(_))}),ne($,Q)};Re(ae,$=>{g(x).last<g(f).rows.length&&$(Be)})}var Ne=T(Le,2);{var he=$=>{var Q=e1();ne($,Q)};Re(Ne,$=>{g(f).rows.length===0&&$(he)})}ts(le,$=>$e(o,$),()=>g(o)),be($=>{je(ee,"title",h.canEdit?"Pijltjes: kiezen · Enter of typen: wijzigen · Esc: annuleren · Del: volgen · klik een cuenummer: naar die cue":void 0),pe(oe,h.canEdit?"Pijltjes: kiezen · Enter of typen: wijzigen · Del: volgen · klik een cuenummer: naar die cue":"Alleen bekijken: je licentie laat bewerken niet toe (claim cues:edit)."),je(le,"aria-rowcount",g(f).rows.length+1),je(le,"aria-colcount",g(_)),je(le,"aria-readonly",!h.canEdit),je(le,"aria-activedescendant",$),we=jn(le,"",we,{"scroll-padding-top":`${g(u)??""}px`}),Oe=jn(Le,"",Oe,{width:`${280+44*3+42*g(p).length}px`})},[()=>g(f).rows.length?I(g(s).row,g(s).col):void 0]),xr(W,()=>g(i),$=>$e(i,$)),v_(Te,()=>g(r),$=>$e(r,$)),K("click",Ae,()=>h.cueTable=!1),_r("scroll",le,$=>$e(l,$.currentTarget.scrollTop,!0)),K("keydown",le,C),ih(He,"clientHeight",$=>$e(u,$)),ih(le,"clientHeight",$=>$e(c,$)),ne(n,O),Xt()}nn(["click","keydown","dblclick"]);var i1=ce('<p id="projects-ask" class="ask">Bewaar dit project in de browser of download het als zip.</p>'),r1=ce('<p id="projects-empty">Nog geen projecten bewaard.</p>'),s1=ce('<tr><td> </td><td class="when"> </td><td><button>Openen</button></td><td><button>Verwijderen</button></td></tr>'),a1=ce('<table id="projects"><tbody></tbody></table>'),o1=ce('<p id="projects-storage" class="hint"> </p>'),l1=ce(`<div class="backdrop" role="presentation"><div id="projects-dialog" class="dialog" role="dialog" aria-label="Projecten in deze browser"><h2>Projecten</h2> <!> <p class="note">Alleen op dit toestel en in deze browser, zonder cloud. Wis je de browsergegevens, dan zijn ze weg.</p> <!> <label for="projects-name">Het open project bewaren als</label> <input id="projects-name"/> <div class="buttons"><button id="projects-keep"> </button> <button id="projects-zip" title="Het open project als één zip-bestand downloaden (voor kloarte-export of een kopie)">Downloaden (.zip)</button> <label class="button" title="Een project uit een zip-bestand openen en in deze browser bewaren">Zip openen<input id="projects-unzip" type="file" accept=".zip,application/zip" hidden=""/></label> <button id="projects-close">Sluiten</button></div> <!> <p id="projects-cli" class="hint">Een project in de browser wordt na elke wijziging vanzelf bewaard. Voor MagicQ of MVR: download de zip, pak hem uit op
      de pc en gebruik <code>kloarte-export &lt;map&gt; &lt;bestand&gt;.shw</code> (met <code>--source &lt;basisshow&gt;.shw</code>,
      bv. een lege show) of <code>kloarte-export &lt;map&gt; &lt;bestand&gt;.mvr</code>.</p></div></div>`);function c1(n,e){Wt(e,!0);let t=st(on(R.scene?.name??""));const i=it(()=>h.stored.some(S=>S.name===g(t).trim()));async function r(){if(g(i)&&!g(s)){$e(s,!0);return}$e(s,!1),await R.saveToBrowser(g(t))}let s=st(!1),a=st(void 0);const o=h.saveAsk;yl(()=>{o&&(g(a)?.focus(),g(a)?.select())});var l=l1(),c=J(l),u=T(J(c),2);{var d=S=>{var b=i1();ne(S,b)};Re(u,S=>{o&&S(d)})}var f=T(u,4);{var p=S=>{var b=r1();ne(S,b)},_=S=>{var b=a1(),C=J(b);ht(C,21,()=>h.stored,H=>H.name,(H,B)=>{var k=s1(),O=J(k),G=ge(O,!0),Z=T(O),W=ge(Z,!0),de=T(Z),ue=ge(de),V=T(de),te=ge(V);be(Te=>{pe(G,g(B).name),pe(W,Te),je(ue,"title",`${g(B).name} openen`),je(te,"title",`${g(B).name} verwijderen`)},[()=>new Date(g(B).saved).toLocaleString()]),K("click",ue,()=>R.openFromBrowser(g(B).name)),K("click",te,()=>R.deleteFromBrowser(g(B).name)),ne(H,k)}),ne(S,b)};Re(f,S=>{h.stored.length===0?S(p):S(_,-1)})}var x=T(f,4);ts(x,S=>$e(a,S),()=>g(a));var v=T(x,2),m=J(v),w=ge(m,!0),M=T(m,2),y=T(M,2),I=T(J(y)),N=T(y,2),L=T(v,2);{var P=S=>{var b=o1(),C=ge(b,!0);be(()=>pe(C,h.storage)),ne(S,b)};Re(L,S=>{h.storage&&S(P)})}Cr(c,(S,b)=>Rr?.(S,b),()=>({fallback:"#project-menu"})),be((S,b)=>{m.disabled=S,pe(w,b)},[()=>!g(t).trim()||!h.canEdit,()=>g(s)?`${g(t).trim()} vervangen`:"In de browser bewaren"]),K("click",l,S=>S.target===S.currentTarget&&(h.dialog="")),K("keydown",x,S=>S.key==="Enter"&&g(t).trim()&&h.canEdit&&r()),K("input",x,()=>$e(s,!1)),Er(x,()=>g(t),S=>$e(t,S)),K("click",m,r),K("click",M,()=>R.downloadZip()),K("change",I,S=>{const b=S.currentTarget.files?.[0];b&&R.openZip(b),S.currentTarget.value=""}),K("click",N,()=>h.dialog=""),ne(n,l),Xt()}nn(["click","keydown","input","change"]);var ys=Va(()=>h),u1=ce("<li><code> </code></li>"),d1=ce('<div class="backdrop" role="presentation"><div id="conflict-dialog" class="dialog" role="dialog" aria-label="Bestand buiten Kloarte gewijzigd"><h2>Buiten Kloarte gewijzigd</h2> <p> </p> <ul id="conflict-files"></ul> <p class="hint"><em>Neem die van de schijf</em> <em>Bewaar de mijne</em>: Kloarte schrijft over wat buiten Kloarte veranderde.</p> <div class="buttons"><button id="conflict-take">Neem die van de schijf</button> <button id="conflict-mine">Bewaar de mijne</button> <button id="conflict-cancel" title="Niets opslaan (je wijzigingen blijven open)">Annuleren</button></div></div></div>');function h1(n,e){Wt(e,!1),Ha();var t=d1(),i=J(t),r=T(J(i),2),s=ge(r),a=T(r,2);ht(a,5,()=>ys().conflicts,p=>p,(p,_)=>{var x=u1(),v=J(x),m=ge(v,!0);be(()=>pe(m,g(_))),ne(p,x)});var o=T(a,2),l=T(J(o)),c=T(o,2),u=J(c),d=T(u,2),f=T(d,2);Cr(i,(p,_)=>Rr?.(p,_),()=>({fallback:"#save"})),be(()=>{pe(s,`${ys().conflicts.length===1?"Dit bestand is":"Deze bestanden zijn"} op de schijf veranderd sinds Kloarte
      ${ys().conflicts.length===1?"het":"ze"} las. Er is nog niets opgeslagen.`),pe(l,`: je wijzigingen in ${ys().conflicts.length===1?"dit bestand":"deze bestanden"} vervallen, je
      andere wijzigingen worden opgeslagen. `)}),K("click",u,()=>void R.takeFromDisk()),K("click",d,()=>void R.keepMine()),K("click",f,()=>ys(ys().dialog="")),ne(n,t),Xt()}nn(["click"]);var Ms=ce("<option> </option>"),f1=ce('<button title="Haal de acteur uit deze cue: hij volgt de cues ervoor">Laten volgen</button>'),p1=ce('<div class="fields" aria-label="Acteur"><label>Naam <input aria-label="Naam van de acteur"/></label> <label>Lengte (m) <input aria-label="Lengte" type="number" step="0.01" min="0.5" max="2.5"/></label> <label>Shirt <input aria-label="Shirtkleur" type="color"/></label> <label class="check"><input type="checkbox"/> Vrouw</label></div> <h4> <span class="own"> </span></h4> <div class="fields"><label>x (m) <input aria-label="Positie x" type="number" step="0.05"/></label> <label>z (m) <input aria-label="Positie z" type="number" step="0.05"/></label> <label>Kijkt (°) <span class="turn"><button>⟲</button><input aria-label="Kijkrichting" type="number"/><button>⟳</button></span></label> <label>Houding <select aria-label="Houding"></select></label> <label class="check"><input aria-label="Op het toneel" type="checkbox"/> Op het toneel</label></div> <div class="actions"><!> <button class="danger"> </button></div>',1),m1=ce('<label>Diepte (m) <input aria-label="Diepte" type="number" step="0.05" min="0.01" max="50"/></label>'),v1=ce('<label>Bladdikte (m) <input aria-label="Bladdikte" type="number" step="0.005" min="0.005" max="1"/></label> <label>Pootdikte (m) <input aria-label="Pootdikte" type="number" step="0.005" min="0.005" max="1"/></label>',1),g1=ce('<label title="Hoe ver het doek open is voor de eerste cue">Open bij begin (%) <input aria-label="Open bij begin" type="number" step="5" min="0" max="100"/></label>'),_1=ce('<label title="Extra doek in de plooien: 0 = vlak, 100 = twee keer de breedte aan doek">Volheid (%) <input aria-label="Volheid" type="number" step="5" min="0" max="300"/></label> <label class="check" title="Twee helften die naar de zijkanten opengaan"><input aria-label="Gesplitst" type="checkbox"/> Gesplitst</label> <!>',1),x1=ce('<label title="Het deel van het licht dat de molton terugkaatst (standaard 2 %)">Reflectie (%) <input aria-label="Reflectie" type="number" step="0.5" min="0.1" max="20"/></label>'),b1=ce('<div class="fields" aria-label="Doek in deze cue"><label>Opent tot (%) <input aria-label="Opening in deze cue" type="number" step="5" min="0" max="100"/></label> <label title="Hoe lang het openen of sluiten duurt na de GO (standaard 5 s)">In (s) <input aria-label="Openingstijd" type="number" step="0.5" min="0" max="600"/></label></div>'),y1=ce('<h4> <span class="own"> </span></h4> <label class="incue">Deze cue <select aria-label="Decor in deze cue"><option>volgt</option><option>komt op</option><option>gaat af</option></select></label> <!>',1),M1=ce('<p class="hint">Voor de eerste cue staat elk decorstuk op het toneel; ga naar een cue om het op of af te laten gaan.</p>'),S1=ce('<div class="fields" aria-label="Decorstuk"><label>Naam <input aria-label="Naam van het decorstuk"/></label> <label>Vorm <select aria-label="Vorm"></select></label> <label>x (m) <input aria-label="Decor x" type="number" step="0.05"/></label> <label>z (m) <input aria-label="Decor z" type="number" step="0.05"/></label> <label>Hoogte boven vloer (m) <input aria-label="Decor y" type="number" step="0.05" min="0"/></label> <label>Draaiing (°) <span class="turn"><button>⟲</button><input aria-label="Draaiing" type="number"/><button>⟳</button></span></label> <label>Breedte (m) <input aria-label="Breedte" type="number" step="0.05" min="0.01" max="50"/></label> <!> <label>Hoogte (m) <input aria-label="Hoogte" type="number" step="0.05" min="0.01" max="30"/></label> <!> <!> <label>Kleur <input aria-label="Kleur" type="color"/></label> <label>Materiaal <select aria-label="Materiaal"></select></label> <!></div> <!> <div class="actions"><button class="danger"> </button></div>',1),w1=ce('<p class="hint">Sleep een acteur of decorstuk over de vloer (Bovenaanzicht werkt het best); het rooster is 5 cm, Shift = vrij.</p>'),E1=ce('<section id="blocking" aria-label="Blokkering"><h3>Blokkering</h3> <select aria-label="Acteur of decorstuk kiezen"><option>(klik een acteur of decorstuk op het toneel)</option><optgroup label="Acteurs"></optgroup><optgroup label="Decor"></optgroup></select> <div class="add"><button id="add-actor" title="Een acteur toevoegen (midden op het toneel, vanaf het begin)">+ Acteur</button> <select aria-label="Vorm van het nieuwe decorstuk"></select> <button id="add-piece" title="Een decorstuk van deze vorm toevoegen (midden op het toneel)">+ Decor</button></div> <!></section>');function T1(n,e){Wt(e,!0);const t=[["block","Blok"],["pyramid","Piramide"],["table","Tafel"],["curtain","Doek"]],i=[["painted","Geschilderd"],["wood","Hout"],["molton","Molton"],["metal","Metaal"],["gauze","Gaas"]],r=[["standing","Staand"],["seated","Zittend"],["lying","Liggend"]],s=it(()=>h.picked?.kind==="actor"?h.blocking?.actors.find(k=>k.id===h.picked.id):void 0),a=it(()=>h.picked?.kind==="piece"?h.blocking?.pieces.find(k=>k.id===h.picked.id):void 0),o=it(()=>h.step>=0?`cue ${h.cues[h.step]?.number}`:"het begin");let l=st("");Hn(()=>{h.picked,$e(l,"")});let c=st("block");const u=k=>Number(k.currentTarget.value.replace(",",".")),d=it(()=>h.picked?`${h.picked.kind}:${h.picked.id}`:"");function f(k){const[O,...G]=k.split(":");ja(k?{kind:O,id:G.join(":")}:null)}function p(k,O,G){O||(k.currentTarget.value=G)}const _=k=>k.currentTarget.value.trim()===""?null:u(k),x=(k,O)=>Math.round((k+O)/Xn)*Xn;var v=E1(),m=T(J(v),2),w=J(m);w.value=w.__value="";var M=T(w);ht(M,21,()=>h.blocking?.actors??[],k=>k.id,(k,O)=>{var G=Ms(),Z=ge(G,!0),W={};be(()=>{pe(Z,g(O).name),W!==(W=`actor:${g(O).id}`)&&(G.value=G.__value=W)}),ne(k,G)});var y=T(M);ht(y,21,()=>h.blocking?.pieces??[],k=>k.id,(k,O)=>{var G=Ms(),Z=ge(G,!0),W={};be(()=>{pe(Z,g(O).name),W!==(W=`piece:${g(O).id}`)&&(G.value=G.__value=W)}),ne(k,G)});var I;_n(m);var N=T(m,2),L=J(N),P=T(L,2);ht(P,21,()=>t,([k,O])=>k,(k,O)=>{var G=it(()=>Vr(g(O),2));let Z=()=>g(G)[0],W=()=>g(G)[1];var de=Ms(),ue=ge(de,!0),V={};be(()=>{pe(ue,W()),V!==(V=Z())&&(de.value=(de.__value=V)??"")}),ne(k,de)}),_n(P);var S=T(P,2),b=T(N,2);{var C=k=>{var O=p1(),G=bt(O),Z=J(G),W=T(J(Z)),de=T(Z,2),ue=T(J(de)),V=T(de,2),te=T(J(V)),Te=T(V,2),ee=J(Te),oe=T(G,2),Ae=J(oe),le=T(Ae),we=ge(le,!0),Le=T(oe,2),Oe=J(Le),xe=T(J(Oe)),ye=T(Oe,2),We=T(J(ye)),F=T(ye,2),nt=T(J(F)),Xe=J(nt),Ye=T(Xe),He=T(Ye),ot=T(F,2),ze=T(J(ot));ht(ze,21,()=>r,([he,$])=>he,(he,$)=>{var Q=it(()=>Vr(g($),2));let ve=()=>g(Q)[0],Ee=()=>g(Q)[1];var ke=Ms(),De=ge(ke,!0),_e={};be(()=>{pe(De,Ee()),_e!==(_e=ve())&&(ke.value=(ke.__value=_e)??"")}),ne(he,ke)});var D;_n(ze);var E=T(ot,2),q=J(E),fe=T(Le,2),me=J(fe);{var ae=he=>{var $=f1();be(()=>$.disabled=!g(s).own||!h.canBlock),K("click",$,()=>KE(g(s).id)),ne(he,$)};Re(me,he=>{h.step>=0&&he(ae)})}var Be=T(me,2),Ne=ge(Be,!0);be((he,$,Q,ve)=>{pt(W,g(s).name),W.disabled=!h.canBlock,pt(ue,he),ue.disabled=!h.canBlock,pt(te,g(s).shirtColor),te.disabled=!h.canBlock,$r(ee,g(s).female),ee.disabled=!h.canBlock,pe(Ae,`In ${g(o)??""} `),pe(we,g(s).own?h.step<0?"":"gezet in deze cue":"volgt"),pt(xe,$),xe.disabled=!h.canBlock,pt(We,Q),We.disabled=!h.canBlock,je(Xe,"title",`${Xn}° naar links`),Xe.disabled=!h.canBlock,je(Ye,"step",Xn),pt(Ye,ve),Ye.disabled=!h.canBlock,je(He,"title",`${Xn}° naar rechts`),He.disabled=!h.canBlock,ze.disabled=!h.canBlock,D!==(D=g(s).place.pose)&&(ze.value=(ze.__value=D)??"",Gi(ze,D)),$r(q,g(s).place.visible),q.disabled=!h.canBlock,Be.disabled=!h.canBlock,pe(Ne,g(l)===g(s).id?"Echt verwijderen?":"Acteur verwijderen")},[()=>g(s).height.toFixed(2),()=>g(s).place.position[0].toFixed(2),()=>g(s).place.position[2].toFixed(2),()=>g(s).place.facing.toFixed(0)]),K("change",W,he=>p(he,Ro(g(s).id,{name:he.currentTarget.value}),g(s).name)),K("change",ue,he=>p(he,Ro(g(s).id,{height:u(he)}),g(s).height.toFixed(2))),K("change",te,he=>p(he,Ro(g(s).id,{shirtColor:he.currentTarget.value}),g(s).shirtColor)),K("change",ee,he=>Ro(g(s).id,{female:he.currentTarget.checked})),K("change",xe,he=>p(he,cr(g(s).id,{x:u(he)}),g(s).place.position[0].toFixed(2))),K("change",We,he=>p(he,cr(g(s).id,{z:u(he)}),g(s).place.position[2].toFixed(2))),K("click",Xe,()=>cr(g(s).id,{facing:x(g(s).place.facing,-Xn)})),K("change",Ye,he=>p(he,cr(g(s).id,{facing:u(he)}),g(s).place.facing.toFixed(0))),K("click",He,()=>cr(g(s).id,{facing:x(g(s).place.facing,Xn)})),K("change",ze,he=>cr(g(s).id,{pose:he.currentTarget.value})),K("change",q,he=>cr(g(s).id,{visible:he.currentTarget.checked})),K("click",Be,()=>g(l)===g(s).id?JE(g(s).id):$e(l,g(s).id,!0)),ne(k,O)},H=k=>{var O=S1(),G=bt(O),Z=J(G),W=T(J(Z)),de=T(Z,2),ue=T(J(de));ht(ue,21,()=>t,([_e,Fe])=>_e,(_e,Fe)=>{var qe=it(()=>Vr(g(Fe),2));let U=()=>g(qe)[0],Se=()=>g(qe)[1];var Y=Ms(),se=ge(Y,!0),Me={};be(()=>{pe(se,Se()),Me!==(Me=U())&&(Y.value=(Y.__value=Me)??"")}),ne(_e,Y)});var V;_n(ue);var te=T(de,2),Te=T(J(te)),ee=T(te,2),oe=T(J(ee)),Ae=T(ee,2),le=T(J(Ae)),we=T(Ae,2),Le=T(J(we)),Oe=J(Le),xe=T(Oe),ye=T(xe),We=T(we,2),F=T(J(We)),nt=T(We,2);{var Xe=_e=>{var Fe=m1(),qe=T(J(Fe));be(U=>{pt(qe,U),qe.disabled=!h.canScenery},[()=>g(a).depth.toFixed(2)]),K("change",qe,U=>p(U,Vt(g(a).id,{depth:u(U)}),g(a).depth.toFixed(2))),ne(_e,Fe)};Re(nt,_e=>{g(a).shape!=="curtain"&&_e(Xe)})}var Ye=T(nt,2),He=T(J(Ye)),ot=T(Ye,2);{var ze=_e=>{var Fe=v1(),qe=bt(Fe),U=T(J(qe)),Se=T(qe,2),Y=T(J(Se));be((se,Me)=>{pt(U,se),U.disabled=!h.canScenery,pt(Y,Me),Y.disabled=!h.canScenery},[()=>g(a).topThickness.toFixed(3),()=>g(a).legThickness.toFixed(3)]),K("change",U,se=>p(se,Vt(g(a).id,{topThickness:u(se)}),g(a).topThickness.toFixed(3))),K("change",Y,se=>p(se,Vt(g(a).id,{legThickness:u(se)}),g(a).legThickness.toFixed(3))),ne(_e,Fe)};Re(ot,_e=>{g(a).shape==="table"&&_e(ze)})}var D=T(ot,2);{var E=_e=>{var Fe=_1(),qe=bt(Fe),U=T(J(qe)),Se=T(qe,2),Y=J(Se),se=T(Se,2);{var Me=Ce=>{var et=g1(),at=T(J(et));be(dt=>{pt(at,dt),at.disabled=!h.canScenery},[()=>g(a).startOpen.toFixed(0)]),K("change",at,dt=>p(dt,Vt(g(a).id,{open:u(dt)}),g(a).startOpen.toFixed(0))),ne(Ce,et)};Re(se,Ce=>{g(a).split&&Ce(Me)})}be(Ce=>{pt(U,Ce),U.disabled=!h.canScenery,$r(Y,g(a).split),Y.disabled=!h.canScenery},[()=>g(a).fullness.toFixed(0)]),K("change",U,Ce=>p(Ce,Vt(g(a).id,{fullness:u(Ce)}),g(a).fullness.toFixed(0))),K("change",Y,Ce=>Vt(g(a).id,{split:Ce.currentTarget.checked})),ne(_e,Fe)};Re(D,_e=>{g(a).shape==="curtain"&&_e(E)})}var q=T(D,2),fe=T(J(q)),me=T(q,2),ae=T(J(me));ht(ae,21,()=>i,([_e,Fe])=>_e,(_e,Fe)=>{var qe=it(()=>Vr(g(Fe),2));let U=()=>g(qe)[0],Se=()=>g(qe)[1];var Y=Ms(),se=ge(Y,!0),Me={};be(()=>{pe(se,Se()),Me!==(Me=U())&&(Y.value=(Y.__value=Me)??"")}),ne(_e,Y)});var Be;_n(ae);var Ne=T(me,2);{var he=_e=>{var Fe=x1(),qe=T(J(Fe));be(U=>{pt(qe,U),qe.disabled=!h.canScenery},[()=>g(a).reflectance.toFixed(1)]),K("change",qe,U=>p(U,Vt(g(a).id,{reflectance:u(U)}),g(a).reflectance.toFixed(1))),ne(_e,Fe)};Re(Ne,_e=>{g(a).material==="molton"&&_e(he)})}var $=T(G,2);{var Q=_e=>{var Fe=y1(),qe=bt(Fe),U=J(qe),Se=T(U),Y=ge(Se,!0),se=T(qe,2),Me=T(J(se)),Ce=J(Me);Ce.value=Ce.__value="";var et=T(Ce);et.value=et.__value="in";var at=T(et);at.value=at.__value="out";var dt;_n(Me);var tt=T(se,2);{var Nt=kt=>{var Di=b1(),ri=J(Di),Zt=T(J(ri)),si=T(ri,2),Li=T(J(si));be((Vn,er,Ue,It)=>{je(ri,"title",`Leeg = het doek volgt de cues ervoor (nu ${Vn??""} % open)`),je(Zt,"placeholder",`volgt (${er??""})`),pt(Zt,Ue),Zt.disabled=!h.canScenery,pt(Li,It),Li.disabled=!h.canScenery||g(a).ownOpen===void 0||g(a).ownOpen===null},[()=>g(a).open.toFixed(0),()=>g(a).open.toFixed(0),()=>g(a).ownOpen===void 0||g(a).ownOpen===null?"":g(a).ownOpen.toFixed(0),()=>g(a).ownTime?.toFixed(1)??""]),K("change",Zt,Vn=>p(Vn,Nf(g(a).id,_(Vn),g(a).ownTime??null),g(a).ownOpen?.toFixed(0)??"")),K("change",Li,Vn=>p(Vn,Nf(g(a).id,g(a).ownOpen??g(a).open,_(Vn)),g(a).ownTime?.toFixed(1)??"")),ne(kt,Di)};Re(tt,kt=>{g(a).shape==="curtain"&&g(a).split&&kt(Nt)})}be(()=>{pe(U,`In ${g(o)??""} `),pe(Y,g(a).visible?"op het toneel":"weg"),Me.disabled=!h.canScenery,dt!==(dt=g(a).own===void 0||g(a).own===null?"":g(a).own?"in":"out")&&(Me.value=Me.__value=dt,Gi(Me,dt))}),K("change",Me,kt=>tT(g(a).id,kt.currentTarget.value===""?null:kt.currentTarget.value==="in")),ne(_e,Fe)},ve=_e=>{var Fe=M1();ne(_e,Fe)};Re($,_e=>{h.step>=0?_e(Q):_e(ve,-1)})}var Ee=T($,2),ke=J(Ee),De=ge(ke,!0);be((_e,Fe,qe,U,Se,Y)=>{pt(W,g(a).name),W.disabled=!h.canScenery,ue.disabled=!h.canScenery,V!==(V=g(a).shape)&&(ue.value=(ue.__value=V)??"",Gi(ue,V)),pt(Te,_e),Te.disabled=!h.canScenery,pt(oe,Fe),oe.disabled=!h.canScenery,pt(le,qe),le.disabled=!h.canScenery,je(Oe,"title",`${Xn}° tegen de klok in`),Oe.disabled=!h.canScenery,je(xe,"step",Xn),pt(xe,U),xe.disabled=!h.canScenery,je(ye,"title",`${Xn}° met de klok mee`),ye.disabled=!h.canScenery,pt(F,Se),F.disabled=!h.canScenery,pt(He,Y),He.disabled=!h.canScenery,pt(fe,g(a).color),fe.disabled=!h.canScenery,ae.disabled=!h.canScenery,Be!==(Be=g(a).material)&&(ae.value=(ae.__value=Be)??"",Gi(ae,Be)),ke.disabled=!h.canScenery,pe(De,g(l)===g(a).id?"Echt verwijderen?":"Decorstuk verwijderen")},[()=>g(a).position[0].toFixed(2),()=>g(a).position[2].toFixed(2),()=>g(a).position[1].toFixed(2),()=>g(a).rotation.toFixed(0),()=>g(a).width.toFixed(2),()=>g(a).height.toFixed(2)]),K("change",W,_e=>p(_e,Vt(g(a).id,{name:_e.currentTarget.value}),g(a).name)),K("change",ue,_e=>p(_e,Vt(g(a).id,{shape:_e.currentTarget.value}),g(a).shape)),K("change",Te,_e=>p(_e,Vt(g(a).id,{x:u(_e)}),g(a).position[0].toFixed(2))),K("change",oe,_e=>p(_e,Vt(g(a).id,{z:u(_e)}),g(a).position[2].toFixed(2))),K("change",le,_e=>p(_e,Vt(g(a).id,{y:u(_e)}),g(a).position[1].toFixed(2))),K("click",Oe,()=>Vt(g(a).id,{rotation:x(g(a).rotation,Xn)})),K("change",xe,_e=>p(_e,Vt(g(a).id,{rotation:u(_e)}),g(a).rotation.toFixed(0))),K("click",ye,()=>Vt(g(a).id,{rotation:x(g(a).rotation,-Xn)})),K("change",F,_e=>p(_e,Vt(g(a).id,{width:u(_e)}),g(a).width.toFixed(2))),K("change",He,_e=>p(_e,Vt(g(a).id,{height:u(_e)}),g(a).height.toFixed(2))),K("change",fe,_e=>p(_e,Vt(g(a).id,{color:_e.currentTarget.value}),g(a).color)),K("change",ae,_e=>p(_e,Vt(g(a).id,{material:_e.currentTarget.value}),g(a).material)),K("click",ke,()=>g(l)===g(a).id?eT(g(a).id):$e(l,g(a).id,!0)),ne(k,O)},B=k=>{var O=w1();ne(k,O)};Re(b,k=>{g(s)?k(C):g(a)?k(H,1):k(B,-1)})}be(()=>{I!==(I=g(d))&&(m.value=(m.__value=I)??"",Gi(m,I)),L.disabled=!h.canBlock,P.disabled=!h.canScenery,S.disabled=!h.canScenery}),K("change",m,k=>f(k.currentTarget.value)),K("click",L,()=>ZE("")),xr(P,()=>g(c),k=>$e(c,k)),K("click",S,()=>QE(g(c))),ne(n,v),Xt()}nn(["change","click"]);const A1=[["Wit","#ffffff"],["Warm wit","#ffd9a8"],["Amber","#ff9a1f"],["Rood","#ff0000"],["Magenta","#ff00c8"],["Lavendel","#b48cff"],["Blauw","#1a40ff"],["Cyaan","#00e5ff"],["Groen","#00ff40"]];function ia(){return!h.mover||h.step<0||!R.core||!In()?null:h.movers.length>0?h.movers:[h.mover.head]}function Wf(n){const e=ia();e&&R.core.setMoverColour(h.step,e,n)&&Ot()}function C1(n){const e=ia();e&&R.core.setMoverZoom(h.step,e,n)&&Ot()}function Xf(n,e){ia()&&R.core.setMoverAngles(h.step,h.mover.head,n,e)&&Ot()}function Cc(n){const e=ia();e&&R.core.trackMover(h.step,e,n)&&Ot()}function R1(){!h.aiming&&!ia()||(h.aiming=!h.aiming,h.focusing=!1,h.message=h.aiming?"Klik op het toneel (vloer, acteur of decor) om de lamp daarop te richten (Esc: stoppen).":"")}function P1(n,e){if(!h.aiming)return!1;const t=R.renderer?.aimPoint(n,e),i=ia();return!t||!i||(h.aiming=!1,R.core.aimMovers(h.step,i,t)&&(Ot(),h.message=`${i.length>1?`${i.length} koppen gericht`:"Gericht"} op x ${t[0].toFixed(2)} m, y ${t[1].toFixed(2)} m, z ${t[2].toFixed(2)} m.`)),!0}function $a(){return!h.mechanics||!R.core||!MT()?null:h.group.length>1?[...h.group]:[h.mechanics.index]}function jf(n,e){const t=$a();t&&(R.core.setMechanic(t,n,e)?Ot():h.message=`${e} kan niet voor ${n} (buiten bereik, of de lamp heeft dat niet).`)}function D1(n){const e=$a();e&&(R.core.setDiffusion(e,n.split(" ")[0]??"")?Ot():h.message=`${n} is geen Lee- of Rosco-code (bv. L220, R119).`)}function L1(){const n=$a();n&&R.core.setFocusPoint(n,null)&&Ot()}function N1(){!h.focusing&&!$a()||(h.focusing=!h.focusing,h.aiming=!1,h.message=h.focusing?"Klik op het toneel (vloer, acteur of decor) om de lamp daarop te focussen (Esc: stoppen).":"")}function k1(n,e){if(!h.focusing)return!1;const t=R.renderer?.aimPoint(n,e),i=$a();return!t||!i||(h.focusing=!1,R.core.setFocusPoint(i,t)?(Ot(),h.message=`${i.length>1?`${i.length} lampen gefocust`:"Gefocust"} op x ${t[0].toFixed(2)} m, y ${t[1].toFixed(2)} m, z ${t[2].toFixed(2)} m.`):h.message="Dat punt ligt buiten bereik."),!0}const U1={profile:"profiel",fresnel:"fresnel",pc:"PC",flood:"flood",par:"PAR",moving:"bewegende kop",ledbar:"ledbalk",ledbeam:"ledbeam"};function I1(n){return U1[n]??n}function Id(n){return!n||n<1?"":`${Math.floor((n-1)/512)+1}.${(n-1)%512+1}`}function O1(n){const e=n.name.trim();return e===""||n.model!==""&&new RegExp(`^\\d+\\s+${n.model.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}$`).test(e)}function F1(n){if(O1(n))return String(n.head||n.id);const e=n.name.trim();return n.head&&!new RegExp(`^${n.head}\\b`).test(e)?`${n.head} ${e}`:e}function Wo(n){const e=n.modelName||n.model,t=I1(n.kind);return[[F1(n),e].filter(r=>r).join(" · ")+(t?` (${t})`:""),n.support?.trim()??"",Id(n.address)].filter(r=>r).join(" · ")}function z1(n,e){const t=Id(n.address),i=/^(\d+)[./](\d+)$/.exec(e);if(i)return t===`${Number(i[1])}.${Number(i[2])}`;const r=Number(e);return r>0&&(n.head===r||n.address===r)||t!==""&&t.endsWith(`.${r}`)}function B1(n){return`${n.name} ${n.modelName??""} ${n.support??""}`.toLowerCase().split(/[^\p{L}\p{N}]+/u)}function uv(n,e){const t=e.toLowerCase().split(/\s+/).filter(r=>r),i=`${Wo(n)} ${n.name} ${n.model} ${n.kind}`.toLowerCase();return t.every(r=>/^\d+([./]\d+)?$/.test(r)?z1(n,r)||B1(n).includes(r):i.includes(r))}function H1(n,e){if(!e.trim())return null;const t=n.flatMap((i,r)=>uv(i,e)?[r]:[]);return t.length?{index:t[0],count:t.length}:{index:-1,count:0}}function V1(n,e){return n===0?"Geen lamp past bij de zoekopdracht.":n===1?"":`${n} lampen passen; de eerste is gekozen: ${e}. Typ meer om te verfijnen.`}var G1=ce("<dt>Persoonlijkheid</dt><dd> </dd>",1),W1=ce("<dt>Montage</dt><dd> </dd>",1),X1=ce('<dt>Messen</dt><dd id="lamp-shutters"> </dd>',1),j1=ce('<dt>Flappen</dt><dd id="lamp-barndoors"> </dd>',1),$1=ce('<dt>Iris</dt><dd id="lamp-iris"> </dd>',1),q1=ce("<dt>Gobo</dt><dd> </dd>",1),Y1=ce('<dt>Frost</dt><dd id="lamp-diffusion"> </dd>',1),K1=ce("<dt>PAR-lamp</dt><dd> </dd>",1),Z1=ce('<dt>Stand</dt><dd id="lamp-level"> </dd>',1),J1=ce('<dl class="details" aria-label="Lampgegevens"><dt>Kop</dt><dd id="lamp-head"> </dd> <dt>Type</dt><dd id="lamp-type"> <span class="dim"> </span></dd> <!> <dt>DMX</dt><dd id="lamp-dmx"> </dd> <dt>Hangt</dt><dd id="lamp-position"> </dd> <!> <dt>Focus</dt><dd id="lamp-focus"> </dd> <dt>Bundel</dt><dd id="lamp-beam"> </dd> <dt>Kleur</dt><dd id="lamp-colour"><span class="swatch"></span> </dd> <!> <!> <!> <!> <!> <!> <!></dl>');function Q1(n,e){Wt(e,!0);let t=__(e,"showLevel",3,!0);const i={profile:"profiel",fresnel:"fresnel",pc:"PC",flood:"flood",par:"PAR",moving:"bewegende kop",led:"LED"},r=(xe,ye=2,We=0)=>xe.toLocaleString("nl-BE",{minimumFractionDigits:We,maximumFractionDigits:ye}),s=xe=>xe.map(ye=>r(Math.abs(ye)<.005?0:ye,2,2)).join(" / ");function a(xe,ye){const We=["boven","rechts","onder","links"],F=[];for(let Xe=0;Xe<4;Xe++){const Ye=ye?xe[Xe*2]:xe[Xe],He=ye?xe[Xe*2+1]:0;Ye>0&&F.push(`${We[Xe]} ${r(Ye)}${He?` (${r(He,1)}°)`:""}`)}const nt=xe[ye?8:4];return F.length&&nt&&F.push(`gedraaid ${r(nt,1)}°`),F.join("; ")}const o={point:"focuspunt",rig:"richting in de rig",default:"richting in de rig (geen lampbestand)",cue:"per cue (bewegende kop)"},l=it(()=>e.lamp.shutters?a(e.lamp.shutters,!0)||"open":e.lamp.kind==="profile"?"open":""),c=it(()=>e.lamp.barndoors?a(e.lamp.barndoors,!1)||"open":"");var u=J1(),d=T(J(u)),f=ge(d,!0),p=T(d,3),_=J(p),x=T(_),v=ge(x),m=T(p,2);{var w=xe=>{var ye=G1(),We=T(bt(ye)),F=ge(We);be(()=>pe(F,`${e.details.type??""}${e.details.mode?`, ${e.details.mode}`:""}`)),ne(xe,ye)};Re(m,xe=>{e.details.type&&xe(w)})}var M=T(m,3),y=ge(M),I=T(M,3),N=ge(I),L=T(I,2);{var P=xe=>{var ye=W1(),We=T(bt(ye)),F=ge(We,!0);be(nt=>pe(F,nt),[()=>[e.details.mounting,e.details.turned?"180° gedraaid":""].filter(Boolean).join(", ")]),ne(xe,ye)};Re(L,xe=>{(e.details.mounting||e.details.turned)&&xe(P)})}var S=T(L,3),b=ge(S),C=T(S,3),H=ge(C),B=T(C,3),k=J(B);let O;var G=T(k,1,!0),Z=T(B,2);{var W=xe=>{var ye=X1(),We=T(bt(ye)),F=ge(We,!0);be(()=>pe(F,g(l))),ne(xe,ye)};Re(Z,xe=>{g(l)&&xe(W)})}var de=T(Z,2);{var ue=xe=>{var ye=j1(),We=T(bt(ye)),F=ge(We,!0);be(()=>pe(F,g(c))),ne(xe,ye)};Re(de,xe=>{g(c)&&xe(ue)})}var V=T(de,2);{var te=xe=>{var ye=$1(),We=T(bt(ye)),F=ge(We);be(nt=>pe(F,`${nt??""} % open`),[()=>Math.round(e.lamp.iris*100)]),ne(xe,ye)};Re(V,xe=>{e.lamp.iris<1&&xe(te)})}var Te=T(V,2);{var ee=xe=>{var ye=q1(),We=T(bt(ye)),F=ge(We);be(nt=>pe(F,`${e.details.gobo??""}${nt??""}`),[()=>e.details.goboRotation?`, ${r(e.details.goboRotation,1)}°`:""]),ne(xe,ye)};Re(Te,xe=>{e.details.gobo&&xe(ee)})}var oe=T(Te,2);{var Ae=xe=>{var ye=Y1(),We=T(bt(ye)),F=ge(We,!0);be(()=>pe(F,e.details.diffusion)),ne(xe,ye)};Re(oe,xe=>{e.details.diffusion&&xe(Ae)})}var le=T(oe,2);{var we=xe=>{var ye=K1(),We=T(bt(ye)),F=ge(We,!0);be(()=>pe(F,e.details.parLamp)),ne(xe,ye)};Re(le,xe=>{e.details.parLamp&&xe(we)})}var Le=T(le,2);{var Oe=xe=>{var ye=Z1(),We=T(bt(ye)),F=ge(We);be(nt=>pe(F,`${nt??""} %`),[()=>r(e.details.level,1)]),ne(xe,ye)};Re(Le,xe=>{t()&&xe(Oe)})}be((xe,ye,We,F,nt)=>{pe(f,e.lamp.head||"-"),pe(_,`${(e.details.modelName||e.lamp.model||"-")??""} `),pe(v,`(${i[e.lamp.kind]??e.lamp.kind??""})`),pe(y,`${xe??""}${e.details.channels>1?` (${e.details.channels} kanalen)`:""}`),pe(N,`${ye??""} m${e.details.support?`, ${e.details.support}`:""}`),pe(b,`${We??""}${e.details.moving?"":` (${o[e.details.focusFrom]})`}`),pe(H,`${F??""}°, rand ${nt??""}`),O=jn(k,"",O,{background:e.lamp.color}),pe(G,e.details.gel||"open wit")},[()=>e.details.universe?Id((e.details.universe-1)*512+e.details.channel):"niet gepatcht",()=>s(e.lamp.position),()=>e.details.moving?o.cue:`${s(e.lamp.focus)} m`,()=>r(e.lamp.fieldAngle,1),()=>r(e.lamp.softness)]),ne(n,u),Xt()}var eA=ce('<label class="slider svelte-ltzqd4"><span class="name svelte-ltzqd4"> </span> <input type="range" class="svelte-ltzqd4"/> <input type="number" class="num svelte-ltzqd4"/> </label>'),$f=ce("<!> <!>",1),tA=ce('<fieldset class="svelte-ltzqd4"><legend>Messen</legend> <!> <!></fieldset>'),nA=ce('<fieldset class="svelte-ltzqd4"><legend>Flappen</legend> <!> <!></fieldset>'),iA=ce('<fieldset class="svelte-ltzqd4"><legend>Bundel</legend> <!> <!> <!> <!></fieldset>'),rA=ce("<option></option>"),sA=ce('<div id="mechanics" class="mechanics svelte-ltzqd4"><p class="hint"> </p> <!> <!> <!> <fieldset class="svelte-ltzqd4"><legend>Frost en focus</legend> <label class="slider svelte-ltzqd4"><span class="name svelte-ltzqd4">Frost</span> <input id="mech-frost" list="mech-frosts" aria-label="Frost (Lee / Rosco)" placeholder="geen (bv. L220)" title="Diffusiefilter in het kleurraam, Lee- of Rosco-code; leeg = geen. Alleen Kloarte (op het plan), niet naar MagicQ"/></label> <datalist id="mech-frosts"></datalist> <p class="row svelte-ltzqd4">Focuspunt: <span id="mech-focus-point"> </span></p> <div class="row svelte-ltzqd4"><button id="mech-focus" title="Klik daarna op het toneel (vloer, acteur of decor) om de lamp daarop te focussen">Focus op punt</button> <button id="mech-focus-clear" title="Geen focuspunt: de lamp wijst zoals hij in de rig hangt">Rig-richting</button></div></fieldset></div>');function aA(n,e){Wt(e,!0);const t=(b,C=Or,H=Or,B=Or,k=Or,O=Or,G=Or,Z)=>{let W=Ku(()=>gv(Z?.(),""));var de=eA(),ue=J(de),V=ge(ue,!0),te=T(ue,2),Te=T(te,2),ee=T(Te,1,!0);be((oe,Ae)=>{pe(V,H()),je(te,"id",oe),je(te,"aria-label",H()),je(te,"min",k()),je(te,"max",O()),je(te,"step",G()),pt(te,B()),te.disabled=!h.canMechanics,je(Te,"aria-label",`${H()} (getal)`),je(Te,"min",k()),je(Te,"max",O()),je(Te,"step",G()),pt(Te,Ae),Te.disabled=!h.canMechanics,pe(ee,g(W))},[()=>`mech-${C().replaceAll(".","-")}`,()=>r(B())]),K("change",te,oe=>jf(C(),Number(oe.currentTarget.value))),K("change",Te,oe=>jf(C(),Number(oe.currentTarget.value))),ne(b,de)},i=[["top","Boven"],["right","Rechts"],["bottom","Onder"],["left","Links"]],r=(b,C=2)=>Math.round(b*10**C)/10**C,s=it(()=>e.mechanics.focusPoint?e.mechanics.focusPoint.map(b=>b.toFixed(2)).join(" / ")+" m":"rig-richting");var a=sA(),o=J(a),l=ge(o),c=T(o,2);{var u=b=>{var C=tA(),H=T(J(C),2);ht(H,19,()=>i,([k,O])=>k,(k,O,G)=>{var Z=it(()=>Vr(g(O),2));let W=()=>g(Z)[0],de=()=>g(Z)[1];var ue=$f(),V=bt(ue);{let Te=it(()=>`Mes ${de().toLowerCase()}`);t(V,()=>`shutters.${W()}.depth`,()=>g(Te),()=>e.mechanics.shutters[g(G)*2],()=>0,()=>2,()=>.01)}var te=T(V,2);{let Te=it(()=>`Hoek ${de().toLowerCase()}`);t(te,()=>`shutters.${W()}.angle`,()=>g(Te),()=>e.mechanics.shutters[g(G)*2+1],()=>-45,()=>45,()=>.5,()=>"°")}ne(k,ue)});var B=T(H,2);t(B,()=>"shutters.rotation",()=>"Draaiing messen",()=>e.mechanics.shutters[8],()=>-45,()=>45,()=>.5,()=>"°"),ne(b,C)};Re(c,b=>{e.mechanics.hasShutters&&b(u)})}var d=T(c,2);{var f=b=>{var C=nA(),H=T(J(C),2);ht(H,19,()=>i,([k,O])=>k,(k,O,G)=>{var Z=it(()=>Vr(g(O),2));let W=()=>g(Z)[0],de=()=>g(Z)[1];{let ue=it(()=>`Flap ${de().toLowerCase()}`);t(k,()=>`barndoors.${W()}`,()=>g(ue),()=>e.mechanics.barndoors[g(G)],()=>0,()=>1,()=>.01)}});var B=T(H,2);t(B,()=>"barndoors.rotation",()=>"Draaiing flappen",()=>e.mechanics.barndoors[4],()=>-90,()=>90,()=>.5,()=>"°"),ne(b,C)};Re(d,b=>{e.mechanics.hasBarndoors&&b(f)})}var p=T(d,2);{var _=b=>{var C=iA(),H=T(J(C),2);{var B=ue=>{t(ue,()=>"iris",()=>"Iris (1 = open)",()=>e.mechanics.iris,()=>0,()=>1,()=>.01)};Re(H,ue=>{e.mechanics.hasIris&&ue(B)})}var k=T(H,2);{var O=ue=>{t(ue,()=>"softness",()=>"Rand (0 = scherp)",()=>e.mechanics.softness,()=>0,()=>.3,()=>.001)};Re(k,ue=>{e.mechanics.hasFocus&&ue(O)})}var G=T(k,2);{var Z=ue=>{t(ue,()=>"fieldAngle",()=>"Bundelhoek",()=>e.mechanics.fieldAngle,()=>e.mechanics.zoomMin,()=>e.mechanics.zoomMax,()=>1,()=>"°")};Re(G,ue=>{e.mechanics.hasZoom&&ue(Z)})}var W=T(G,2);{var de=ue=>{var V=$f(),te=bt(V);t(te,()=>"gobo.rotation",()=>"Gobo draaiing",()=>e.mechanics.goboRotation,()=>-180,()=>180,()=>1,()=>"°");var Te=T(te,2);t(Te,()=>"gobo.size",()=>"Gobo grootte",()=>e.mechanics.goboSize,()=>.2,()=>2,()=>.01),ne(ue,V)};Re(W,ue=>{e.mechanics.hasGobo&&ue(de)})}ne(b,C)};Re(p,b=>{(e.mechanics.hasIris||e.mechanics.hasFocus||e.mechanics.hasZoom||e.mechanics.hasGobo)&&b(_)})}var x=T(p,2),v=T(J(x),2),m=T(J(v),2),w=T(v,2);ht(w,20,()=>e.mechanics.diffusions,b=>b,(b,C)=>{var H=rA(),B={};be(()=>{B!==(B=C)&&(H.value=(H.__value=B)??"")}),ne(b,H)});var M=T(w,2),y=T(J(M)),I=ge(y,!0),N=T(M,2),L=J(N);let P;var S=T(L,2);be(()=>{pe(l,`Mechaniek van de lamp: voor de hele voorstelling (niet per cue)${h.group.length>1?`, voor de ${h.group.length} lampen die het hebben`:""}.`),pt(m,e.mechanics.diffusion),m.disabled=!h.canMechanics,pe(I,g(s)),je(L,"aria-pressed",h.focusing),L.disabled=!h.canMechanics,P=qt(L,1,"svelte-ltzqd4",null,P,{active:h.focusing}),S.disabled=!e.mechanics.focusPoint||!h.canMechanics}),K("change",m,b=>D1(b.currentTarget.value.trim())),K("click",L,function(...b){N1?.apply(this,b)}),K("click",S,function(...b){L1?.apply(this,b)}),ne(n,a),Xt()}nn(["change","click"]);var oA=ce('<p class="hint" id="mover-group"> </p>'),lA=ce('<button class="swatch svelte-1a7lhw2"></button>'),cA=ce('<fieldset class="svelte-1a7lhw2"><legend> </legend> <div class="row svelte-1a7lhw2"><input id="mover-colour" type="color" aria-label="Kleur van de bewegende kop"/> <!></div> <button id="mover-track-colour" title="Haal de kleur uit deze cue: ze volgt de cues ervoor">Laten volgen</button></fieldset>'),uA=ce('<div class="row svelte-1a7lhw2"><label>Pan <input id="mover-pan" type="number" step="0.5" class="svelte-1a7lhw2"/>°</label> <label>Tilt <input id="mover-tilt" type="number" step="0.5" class="svelte-1a7lhw2"/>°</label></div>'),dA=ce('<fieldset class="svelte-1a7lhw2"><legend> </legend> <button id="mover-aim" title="Klik daarna op het toneel (vloer, acteur of decor) om de lamp daarop te richten">Richt op punt</button> <!> <button id="mover-track-position" title="Haal pan en tilt uit deze cue: ze volgen de cues ervoor">Laten volgen</button></fieldset>'),hA=ce('<fieldset class="svelte-1a7lhw2"><legend> </legend> <div class="row svelte-1a7lhw2"><input id="mover-zoom" type="range" aria-label="Zoom (bundelhoek)" step="0.1"/> <span> </span></div> <button id="mover-track-zoom" title="Haal de zoom uit deze cue: hij volgt de cues ervoor">Laten volgen</button></fieldset>'),fA=ce('<div id="mover" class="mover svelte-1a7lhw2"><!> <!> <!> <!></div>');function pA(n,e){Wt(e,!0);const t=f=>Math.round(f*10)/10;var i=fA(),r=J(i);{var s=f=>{var p=oA(),_=ge(p);be(()=>pe(_,`${h.movers.length??""} bewegende koppen: kleur, richten en zoom gelden voor allemaal.`)),ne(f,p)};Re(r,f=>{h.movers.length>1&&f(s)})}var a=T(r,2);{var o=f=>{var p=cA(),_=J(p),x=ge(_),v=T(_,2),m=J(v),w=T(m,2);ht(w,17,()=>A1,([y,I])=>I,(y,I)=>{var N=it(()=>Vr(g(I),2));let L=()=>g(N)[0],P=()=>g(N)[1];var S=lA();let b;be(()=>{je(S,"title",L()),je(S,"aria-label",`Kleur ${L()}`),S.disabled=!h.canEdit,b=jn(S,"",b,{background:P()})}),K("click",S,()=>Wf(P())),ne(y,S)});var M=T(v,2);be(()=>{pe(x,`Kleur ${e.mover.ownColour?"":"(volgt)"}`),pt(m,e.mover.colour),m.disabled=!h.canEdit,M.disabled=!e.mover.ownColour||!h.canEdit}),K("change",m,y=>Wf(y.currentTarget.value)),K("click",M,()=>Cc("colour")),ne(f,p)};Re(a,f=>{e.mover.hasColour&&f(o)})}var l=T(a,2);{var c=f=>{var p=dA(),_=J(p),x=ge(_),v=T(_,2);let m;var w=T(v,2);{var M=I=>{var N=uA(),L=J(N),P=T(J(L)),S=T(L,2),b=T(J(S));be((C,H)=>{je(P,"min",e.mover.panMin),je(P,"max",e.mover.panMax),pt(P,C),P.disabled=!h.canEdit,je(b,"min",e.mover.tiltMin),je(b,"max",e.mover.tiltMax),pt(b,H),b.disabled=!h.canEdit},[()=>t(e.mover.pan),()=>t(e.mover.tilt)]),K("change",P,C=>Xf(Number(C.currentTarget.value),e.mover.tilt)),K("change",b,C=>Xf(e.mover.pan,Number(C.currentTarget.value))),ne(I,N)};Re(w,I=>{h.movers.length<=1&&I(M)})}var y=T(w,2);be(()=>{pe(x,`Positie ${e.mover.ownAim?"":"(volgt)"}`),je(v,"aria-pressed",h.aiming),v.disabled=!h.canEdit,m=qt(v,1,"svelte-1a7lhw2",null,m,{active:h.aiming}),y.disabled=!e.mover.ownAim||!h.canEdit}),K("click",v,function(...I){R1?.apply(this,I)}),K("click",y,()=>Cc("position")),ne(f,p)};Re(l,f=>{e.mover.hasAim&&f(c)})}var u=T(l,2);{var d=f=>{var p=hA(),_=J(p),x=ge(_),v=T(_,2),m=J(v),w=T(m,2),M=ge(w),y=T(v,2);be((I,N,L)=>{pe(x,`Zoom ${e.mover.ownZoom?"":"(volgt)"}`),je(m,"min",I),je(m,"max",N),pt(m,e.mover.zoom),m.disabled=!h.canEdit,pe(M,`${L??""}°`),y.disabled=!e.mover.ownZoom||!h.canEdit},[()=>t(e.mover.zoomMin),()=>t(e.mover.zoomMax),()=>t(e.mover.zoom)]),K("change",m,I=>C1(Number(I.currentTarget.value))),K("click",y,()=>Cc("zoom")),ne(f,p)};Re(u,f=>{e.mover.hasZoom&&f(d)})}ne(n,i),Xt()}nn(["change","click"]);var mA=ce('<p class="hint" id="search-feedback" role="status"> </p>'),vA=ce("<option> </option>"),gA=ce('<p class="what" id="group-hint"> </p>'),_A=ce('<p class="what"> </p>'),xA=ce('<p class="hint">Ga naar een cue om de stand van deze lamp te zetten.</p>'),bA=ce('<label class="level"> <input id="level" type="range" min="0" max="100"/> <span id="level-text"> </span></label> <button id="track" title="Haal de stand uit deze cue: hij volgt de cues ervoor">Laten volgen</button> <!>',1),yA=ce("<!> <!> <!>",1),MA=ce('<section id="inspector"><h3 id="selection-title"> </h3> <input type="search" class="lamp-search" aria-label="Lamp zoeken" placeholder="Zoeken: kanaal, DMX (1.101), trek, type of naam" title="Toont alleen de lampen die passen (kanaal, DMX-adres zoals 1.101 of 101, trek, type, naam); Enter kiest de eerste die past"/> <!> <select aria-label="Lamp kiezen" multiple="" size="6" title="Ctrl / Cmd-klik: lamp erbij of eraf; Shift-klik: een reeks; Esc: niets gekozen"><option> </option><!></select> <!> <!></section>');function SA(n,e){Wt(e,!0);const t=it(()=>h.selected===null?void 0:h.lamps[h.selected]);let i=st("");const r=it(()=>h.lamps.map((C,H)=>({i:H,label:Wo(C),fits:uv(C,g(i))})).filter(C=>C.fits||h.group.includes(C.i)||C.i===h.selected)),s=C=>`${C.toLocaleString("nl-BE",{maximumFractionDigits:1})} %`,a=it(()=>h.group.length>1);let o=st(void 0);Hn(()=>{const C=new Set(h.group);if(g(r),!!g(o))for(const H of g(o).options)H.selected=H.value!==""&&C.has(Number(H.value))});let l=null;function c(C){const H=C.target.closest("option");l=H&&H.value!==""?Number(H.value):null}function u(C){const H=[...C.selectedOptions].map(G=>G.value);if(H.includes("")||H.length===0){R.select(null);return}const B=H.map(Number),k=B.filter(G=>!h.group.includes(G)),O=l!==null&&B.includes(l)?l:k.at(-1)??h.selected;l=null,R.selectGroup(B,O)}let d=st("");function f(C){if(C.key!=="Enter")return;C.preventDefault();const H=H1(h.lamps,g(i));if(!H){$e(d,"");return}H.index>=0&&R.select(H.index),$e(d,V1(H.count,H.index>=0?Wo(h.lamps[H.index]):""),!0)}var p=MA(),_=J(p),x=ge(_,!0),v=T(_,2),m=T(v,2);{var w=C=>{var H=mA(),B=ge(H,!0);be(()=>pe(B,g(d))),ne(C,H)};Re(m,C=>{g(d)&&C(w)})}var M=T(m,2),y=J(M),I=ge(y,!0);y.value=y.__value="";var N=T(y);ht(N,17,()=>g(r),C=>C.i,(C,H)=>{var B=vA(),k=ge(B,!0),O={};be(()=>{pe(k,g(H).label),O!==(O=g(H).i)&&(B.value=(B.__value=O)??"")}),ne(C,B)}),ts(M,C=>$e(o,C),()=>g(o));var L=T(M,2);{var P=C=>{var H=gA(),B=ge(H);be(k=>pe(B,`Stand${h.movers.length>0?", kleur, richten en zoom":""} gelden voor alle ${h.group.length??""} lampen. Details hieronder: ${k??""}.`),[()=>g(t)?Wo(g(t)):""]),ne(C,H)};Re(L,C=>{g(a)&&C(P)})}var S=T(L,2);{var b=C=>{var H=yA(),B=bt(H);{var k=V=>{{let te=it(()=>h.step<0);Q1(V,{get lamp(){return g(t)},get details(){return h.details},get showLevel(){return g(te)}})}},O=V=>{var te=_A(),Te=ge(te);be(ee=>pe(Te,`${g(t).kind??""}, ${g(t).model??""}, ${ee??""}°`),[()=>g(t).fieldAngle.toFixed(0)]),ne(V,te)};Re(B,V=>{h.details?V(k):V(O,-1)})}var G=T(B,2);{var Z=V=>{var te=xA();ne(V,te)},W=V=>{var te=bA(),Te=bt(te),ee=J(Te),oe=T(ee),Ae=T(oe,2),le=ge(Ae,!0),we=T(Te,2),Le=T(we,2);{var Oe=xe=>{pA(xe,{get mover(){return h.mover}})};Re(Le,xe=>{h.mover&&xe(Oe)})}be(xe=>{pe(ee,`Stand in cue ${h.cues[h.step]?.number??""}${g(a)?` (${h.group.length} lampen)`:""} `),pt(oe,h.ownLevel??0),oe.disabled=!h.canEdit,pe(le,xe),we.disabled=(g(a)?!h.groupOwn:h.ownLevel===null)||!h.canEdit},[()=>g(a)&&h.groupMixed?"gemengd":h.ownLevel===null?`volgt${h.details&&!g(a)?` (${s(h.details.level)})`:""}`:`${h.ownLevel} %`]),K("change",oe,xe=>R.setLevel(Number(xe.currentTarget.value))),K("click",we,()=>R.setLevel(null)),ne(V,te)};Re(G,V=>{h.step<0?V(Z):V(W,-1)})}var de=T(G,2);{var ue=V=>{aA(V,{get mechanics(){return h.mechanics}})};Re(de,V=>{h.mechanics&&V(ue)})}ne(C,H)};Re(S,C=>{g(t)&&C(b)})}be(C=>{pe(x,g(a)?`${h.group.length} lampen`:"Lamp"),pe(I,C)},[()=>g(i).trim()?`(${g(r).length} van ${h.lamps.length} lampen passen)`:"(klik een lamp op het toneel)"]),K("input",v,()=>$e(d,"")),K("keydown",v,f),Er(v,()=>g(i),C=>$e(i,C)),K("mousedown",M,c),K("change",M,C=>u(C.currentTarget)),ne(n,p),Xt()}nn(["input","keydown","mousedown","change","click"]);var wA=ce('<p class="note">Deze versie controleert nog geen licenties (er zit nog geen publieke sleutel in): alles is toegestaan.</p>'),EA=ce('<dl><dt>Toestand</dt><dd id="licence-state"> </dd> <dt>Naam</dt><dd id="licence-name"> </dd> <dt>E-mail</dt><dd> </dd> <dt>Rollen</dt><dd> </dd> <dt>Rechten</dt><dd id="licence-claims"> </dd> <dt>Uitgegeven</dt><dd> </dd> <dt>Vervalt</dt><dd> </dd> <dt>Nummer</dt><dd> </dd> <dt>Bewerken</dt><dd id="licence-edit"> </dd></dl>'),TA=ce('<p id="licence-answer"> </p>'),AA=ce('<div class="backdrop" role="presentation"><div id="licence-dialog" class="dialog" role="dialog" aria-label="Licentie"><h2>Licentie</h2> <!> <!> <label for="licence-token">Licentiecode plakken</label> <textarea id="licence-token" rows="4" placeholder="eyJ..."></textarea> <!> <div class="buttons"><button id="licence-use">Licentie gebruiken</button> <button id="licence-forget">Licentie verwijderen</button> <button id="licence-close">Sluiten</button></div></div></div>');function CA(n,e){Wt(e,!0);let t=st(""),i=st("");const r=M=>M?new Date(M).toLocaleString():"-";function s(){const M=R.useLicence(g(t));$e(i,M?Hu(M):"",!0),M&&M.state!=="Invalid"&&$e(t,"")}var a=AA(),o=J(a),l=T(J(o),2);{var c=M=>{var y=wA();ne(M,y)};Re(l,M=>{h.licenceInfo&&!h.licenceInfo.checkActive&&M(c)})}var u=T(l,2);{var d=M=>{var y=EA(),I=T(J(y)),N=ge(I,!0),L=T(I,3),P=ge(L,!0),S=T(L,3),b=ge(S,!0),C=T(S,3),H=ge(C,!0),B=T(C,3),k=ge(B,!0),O=T(B,3),G=ge(O,!0),Z=T(O,3),W=ge(Z,!0),de=T(Z,3),ue=ge(de,!0),V=T(de,3),te=ge(V,!0);be((Te,ee,oe,Ae,le)=>{pe(N,Te),pe(P,h.licenceInfo.name??"-"),pe(b,h.licenceInfo.email??"-"),pe(H,ee),pe(k,oe),pe(G,Ae),pe(W,le),pe(ue,h.licenceInfo.id??"-"),pe(te,h.canEdit?"toegestaan":"niet toegestaan (alleen bekijken)")},[()=>Hu(h.licenceInfo),()=>h.licenceInfo.roles.join(", ")||"-",()=>h.licenceInfo.claims.join(", ")||"-",()=>r(h.licenceInfo.issuedAt),()=>r(h.licenceInfo.expiresAt)]),ne(M,y)};Re(u,M=>{h.licenceInfo&&M(d)})}var f=T(u,4),p=T(f,2);{var _=M=>{var y=TA(),I=ge(y,!0);be(()=>pe(I,g(i))),ne(M,y)};Re(p,M=>{g(i)&&M(_)})}var x=T(p,2),v=J(x),m=T(v,2),w=T(m,2);Cr(o,(M,y)=>Rr?.(M,y),()=>({fallback:"#licence"})),be(M=>{v.disabled=M,m.disabled=!h.licenceInfo||h.licenceInfo.state==="None"},[()=>!g(t).trim()]),K("click",a,M=>M.target===M.currentTarget&&(h.dialog="")),Er(f,()=>g(t),M=>$e(t,M)),K("click",v,s),K("click",m,()=>R.forgetLicence()),K("click",w,()=>h.dialog=""),ne(n,a),Xt()}nn(["click"]);var qf=ce("<option> </option>"),RA=ce('<label title="Wordt bij de notitie bewaard en in deze browser onthouden">Jouw naam <input id="note-author" placeholder="bv. regie, Janne"/></label>'),PA=ce('<div class="backdrop" role="presentation"><div id="note-dialog" class="dialog" role="dialog" tabindex="-1"><h2> </h2> <p class="dim"> </p> <textarea id="note-text" rows="5" placeholder="Wat moet er gebeuren? De eerste regel is de titel."></textarea> <div class="fields"><label>Categorie <select id="note-category"></select></label> <label>Ernst <select id="note-severity"></select></label> <!></div> <div class="buttons"><button id="note-cancel">Annuleren</button> <button id="note-save" title="Notitie bewaren (Ctrl+Enter)">Bewaren</button></div></div></div>');function DA(n,e){Wt(e,!0);const t=h.notes.find(O=>O.id===h.editNote),i=h.selected===null?void 0:h.lamps[h.selected];let r=st(on(t?.text??""));function s(){const O=wE(h.view,i!==void 0);return h.noteAreas.includes(zs(O))?O:Bu.find(G=>h.noteAreas.includes(zs(G.value)))?.value??O}let a=st(on(t?.category??s())),o=st(on(t?.severity??"info")),l=st(on(R.noteAuthor())),c;const u=t?Nd(t):[h.step>=0?`cue ${h.cues[h.step]?.number}`:"voor de eerste cue",i?`lamp ${i.name}`:"",h.view==="seat"&&h.seats[h.seat]?`stoel ${h.seats[h.seat]}`:Ld(h.view)].filter(Boolean).join(", ");yl(()=>c.focus()),x_(()=>h.editNote="");function d(){h.dialog=t?"notes":""}function f(){(t?R.editNote(t.id,g(r),g(a),g(o)):R.addNote(g(r),g(a),g(o),g(l)))&&d()}function p(O){O.key==="Enter"&&(O.ctrlKey||O.metaKey)&&(O.preventDefault(),f())}var _=PA(),x=J(_),v=J(x),m=ge(v,!0),w=T(v,2),M=ge(w),y=T(w,2);ts(y,O=>c=O,()=>c);var I=T(y,2),N=J(I),L=T(J(N));ht(L,21,()=>Bu,O=>O.value,(O,G)=>{var Z=qf(),W=ge(Z,!0),de={};be(ue=>{Z.disabled=ue,pe(W,g(G).label),de!==(de=g(G).value)&&(Z.value=(Z.__value=de)??"")},[()=>!h.canReview&&!h.noteAreas.includes(zs(g(G).value))&&g(G).value!==t?.category]),ne(O,Z)}),_n(L);var P=T(N,2),S=T(J(P));ht(S,21,()=>Qm,O=>O.value,(O,G)=>{var Z=qf(),W=ge(Z,!0),de={};be(()=>{pe(W,g(G).label),de!==(de=g(G).value)&&(Z.value=(Z.__value=de)??"")}),ne(O,Z)}),_n(S);var b=T(P,2);{var C=O=>{var G=RA(),Z=T(J(G));Er(Z,()=>g(l),W=>$e(l,W)),ne(O,G)};Re(b,O=>{t||O(C)})}var H=T(I,2),B=J(H),k=T(B,2);Cr(x,(O,G)=>Rr?.(O,G),()=>({fallback:"#note"})),be(O=>{je(x,"aria-label",t?"Notitie bewerken":"Nieuwe notitie"),pe(m,t?"Notitie bewerken":"Nieuwe notitie"),pe(M,`Bij ${u??""}. "Ga naar" in de notities brengt je hier terug.`),k.disabled=O},[()=>!g(r).trim()]),K("click",_,O=>O.target===O.currentTarget&&d()),K("keydown",x,p),Er(y,()=>g(r),O=>$e(r,O)),xr(L,()=>g(a),O=>$e(a,O)),xr(S,()=>g(o),O=>$e(o,O)),K("click",B,d),K("click",k,f),ne(n,_),Xt()}nn(["click","keydown"]);var Yf=ce("<option> </option>"),LA=ce('<span class="tag sev"> </span>'),NA=ce('<div class="text"> </div>'),kA=ce('<div class="changed">Deze cue is veranderd sinds de notitie.</div>'),UA=ce('<div class="changed">De cue van deze notitie bestaat niet meer.</div>'),IA=ce('<li><div class="head"><strong> </strong> <span class="tag"> </span> <!></div> <!> <div class="meta"> </div> <!> <!> <div class="actions"><button class="goto" title="Naar de cue, het standpunt en de lamp van deze notitie">Ga naar</button> <button class="toggle"> </button> <button class="edit" title="Tekst, categorie en ernst van deze notitie veranderen">Bewerken</button> <button> </button></div></li>'),OA=ce('<li class="dim empty"> </li>'),FA=ce('<p class="dim">Het klembord is niet beschikbaar: kopieer de prompt hieronder zelf.</p> <textarea id="notes-prompt" rows="6" readonly=""></textarea>',1),zA=ce('<div class="backdrop" role="presentation"><div id="notes-dialog" class="dialog" role="dialog" aria-label="Notities"><h2>Notities <span class="dim"> </span></h2> <div class="filters"><input id="notes-search" type="search" placeholder="Zoeken in tekst, cue, lamp, auteur"/> <select id="notes-category" title="Categorie"><option>Alle categorieën</option><!></select> <select id="notes-status" title="Status"><option>Open</option><option>Afgehandeld</option><option>Alle</option></select> <select id="notes-author" title="Auteur"><option>Alle auteurs</option><!></select></div> <ul class="notelist"></ul> <!> <div class="buttons"><button id="notes-prompt-copy" title="Een prompt voor Claude om deze (gefilterde) notities te verwerken">Kopieer als prompt</button> <button id="notes-csv" title="Deze (gefilterde) notities als CSV downloaden">CSV</button> <button id="notes-close">Sluiten</button></div></div></div>');function BA(n,e){Wt(e,!0);let t=on({search:"",category:"",status:"open",author:""}),i=st(""),r=st("");const s=it(()=>TE(h.notes,t)),a=it(()=>[...new Set(h.notes.map(V=>V.category))]),o=it(()=>[...new Set(h.notes.map(V=>V.author??"").filter(Boolean))].sort()),l=it(()=>h.project.split(":")[0]);function c(){const V=[t.category?`categorie ${Jr(t.category)}`:"alle categorieën",t.status==="open"?"alleen open":t.status==="done"?"alleen afgehandeld":"open en afgehandeld"];return t.author&&V.push(`van ${t.author}`),t.search.trim()&&V.push(`zoekterm "${t.search.trim()}"`),V.join(", ")}async function u(){const V=CE(g(l),g(s),c());try{await navigator.clipboard.writeText(V),$e(r,""),h.message=`Prompt met ${g(s).length} notities gekopieerd: plak hem in Claude (met de Kloarte-MCP-server).`}catch{$e(r,V,!0)}}function d(){Vo(new Blob([PE(g(s))],{type:"text/csv;charset=utf-8"}),`${g(l)} notities.csv`),h.message=`${g(l)} notities.csv: ${g(s).length} notities.`}function f(V){if(g(i)!==V){$e(i,V,!0),setTimeout(()=>g(i)===V&&$e(i,""),4e3);return}$e(i,""),R.deleteNote(V)}var p=zA(),_=J(p),x=J(_),v=T(J(x)),m=ge(v),w=T(x,2),M=J(w),y=T(M,2),I=J(y);I.value=I.__value="";var N=T(I);ht(N,16,()=>g(a),V=>V,(V,te)=>{var Te=Yf(),ee=ge(Te,!0),oe={};be(Ae=>{pe(ee,Ae),oe!==(oe=te)&&(Te.value=(Te.__value=oe)??"")},[()=>Jr(te)]),ne(V,Te)}),_n(y);var L=T(y,2),P=J(L);P.value=P.__value="open";var S=T(P);S.value=S.__value="done";var b=T(S);b.value=b.__value="",_n(L);var C=T(L,2),H=J(C);H.value=H.__value="";var B=T(H);ht(B,16,()=>g(o),V=>V,(V,te)=>{var Te=Yf(),ee=ge(Te,!0),oe={};be(()=>{pe(ee,te),oe!==(oe=te)&&(Te.value=(Te.__value=oe)??"")}),ne(V,Te)}),_n(C);var k=T(w,2);ht(k,21,()=>g(s),V=>V.id,(V,te)=>{const Te=it(()=>g(te).text.startsWith(g(te).title)?g(te).text.slice(g(te).title.length).trim():g(te).text);var ee=IA();let oe;var Ae=J(ee),le=J(Ae),we=ge(le,!0),Le=T(le,2),Oe=ge(Le,!0),xe=T(Le,2);{var ye=he=>{var $=LA(),Q=ge($,!0);be(ve=>pe(Q,ve),[()=>Dd(g(te).severity)]),ne(he,$)};Re(xe,he=>{g(te).severity!=="info"&&he(ye)})}var We=T(Ae,2);{var F=he=>{var $=NA(),Q=ge($,!0);be(()=>pe(Q,g(Te))),ne(he,$)};Re(We,he=>{g(Te)&&he(F)})}var nt=T(We,2),Xe=ge(nt),Ye=T(nt,2);{var He=he=>{var $=kA();ne(he,$)};Re(Ye,he=>{g(te).changed&&he(He)})}var ot=T(Ye,2);{var ze=he=>{var $=UA();ne(he,$)};Re(ot,he=>{g(te).cueGone&&he(ze)})}var D=T(ot,2),E=J(D),q=T(E,2),fe=ge(q,!0),me=T(q,2),ae=T(me,2);let Be;var Ne=ge(ae,!0);be((he,$,Q)=>{oe=qt(ee,1,"noteitem",null,oe,{done:g(te).done,urgent:g(te).severity==="high"}),je(ee,"data-id",g(te).id),pe(we,g(te).title),pe(Oe,he),pe(Xe,`${$??""}${g(te).author?` · ${g(te).author}`:""}${Q??""}`),q.disabled=!h.canReview,pe(fe,g(te).done?"Heropenen":"Afgehandeld"),Be=qt(ae,1,"remove",null,Be,{confirm:g(i)===g(te).id}),pe(Ne,g(i)===g(te).id?"Echt verwijderen?":"Verwijderen")},[()=>Jr(g(te).category),()=>Nd(g(te)),()=>g(te).occurredAt?` · ${ev(g(te).occurredAt)}`:""]),K("click",E,()=>R.goToNote(g(te))),K("click",q,()=>R.setNoteDone(g(te).id,!g(te).done)),K("click",me,()=>R.startEditNote(g(te).id)),K("click",ae,()=>f(g(te).id)),ne(V,ee)},V=>{var te=OA(),Te=ge(te,!0);be(()=>pe(Te,h.notes.length?"Geen notities met deze filter.":'Nog geen notities: druk N of "Notitie" om er een te maken.')),ne(V,te)});var O=T(k,2);{var G=V=>{var te=FA(),Te=T(bt(te),2);be(()=>pt(Te,g(r))),_r("focus",Te,ee=>ee.currentTarget.select()),ne(V,te)};Re(O,V=>{g(r)&&V(G)})}var Z=T(O,2),W=J(Z),de=T(W,2),ue=T(de,2);Cr(_,(V,te)=>Rr?.(V,te),()=>({fallback:"#notes"})),be(()=>{pe(m,`(${g(s).length??""} van ${h.notes.length??""})`),W.disabled=g(s).length===0,de.disabled=g(s).length===0}),K("click",p,V=>V.target===V.currentTarget&&(h.dialog="")),Er(M,()=>t.search,V=>t.search=V),xr(y,()=>t.category,V=>t.category=V),xr(L,()=>t.status,V=>t.status=V),xr(C,()=>t.author,V=>t.author=V),K("click",W,u),K("click",de,d),K("click",ue,()=>h.dialog=""),ne(n,p),Xt()}nn(["click"]);var pa=Va(()=>h),HA=ce('<div class="row"><span> <small> </small></span> <button>CSV</button> <button>Afdrukken</button></div>'),VA=ce('<div class="backdrop" role="presentation"><div id="paperwork-dialog" class="dialog" role="dialog" aria-label="Papierwerk"><h2>Papierwerk</h2> <p class="dim"> </p> <!> <div class="buttons"><button id="paperwork-close">Sluiten</button></div></div></div>');function GA(n,e){Wt(e,!1);const t=[{kind:"hookup",title:"Hookup",about:"Per kop: naam, type, DMX-adres (universe / kanaal), gel, positie."},{kind:"focus",title:"Focuskaart",about:"Per lamp: focuspunt, bundel, iris, messen, flappen, gobo, frost (geen bewegende koppen)."},{kind:"cues",title:"Cuelijst",about:"Per cue: tekst, tijden, standen, paletten, rook, decor en acteurs."}];Ha();var i=VA(),r=J(i),s=T(J(r),2),a=ge(s),o=T(s,2);ht(o,1,()=>t,u=>u.kind,(u,d)=>{var f=HA(),p=J(f),_=J(p),x=T(_),v=ge(x,!0),m=T(p,2),w=T(m,2);be(()=>{pe(_,g(d).title),pe(v,g(d).about),je(m,"id",`paperwork-${g(d).kind??""}`),je(m,"title",`${g(d).title??""} als CSV downloaden`),je(w,"id",`print-${g(d).kind??""}`),je(w,"title",`${g(d).title??""} afdrukken`)}),K("click",m,()=>R.downloadPaperwork(g(d).kind)),K("click",w,()=>R.printPaperwork(g(d).kind)),ne(u,f)});var l=T(o,2),c=ge(l);Cr(r,(u,d)=>Rr?.(u,d),()=>({fallback:"#project-menu"})),be(u=>pe(a,`Lijsten van ${u??""} als CSV (te openen in Excel of LibreOffice), dezelfde als kloarte-export.`),[()=>pa().project.split(":")[0]]),K("click",i,u=>u.target===u.currentTarget&&pa(pa().dialog="")),K("click",c,()=>pa(pa().dialog="")),ne(n,i),Xt()}nn(["click"]);var WA=ce('<p class="dim">Geen project open.</p>'),XA=ce('<section id="plan" aria-label="Lichtplan"><div class="planbar"><strong>Lichtplan</strong> <span class="dim"> </span> <button id="plan-zoom-in" title="Inzoomen (of scrollen)">+</button> <button id="plan-zoom-out" title="Uitzoomen (of scrollen)">−</button> <button id="plan-fit" title="Het hele plan tonen">Passend</button> <select id="plan-paper" aria-label="Papierformaat" title="Papierformaat van de PDF (liggend)"><option>A3</option><option>A4</option></select> <button id="plan-pdf" title="Lichtplan als PDF downloaden (na de huidige cue, met legende en schaal)">Lichtplan als PDF</button> <button id="plan-close" title="Het lichtplan sluiten (P of Esc)">Sluiten</button></div> <div class="plancanvas" role="presentation"><!></div></section>');function jA(n,e){Wt(e,!0);let t=st(void 0),i=st(null),r=st(null),s="",a=null;Hn(()=>{h.step,h.group,h.lamps,h.picked,h.blocking,h.edit;const k=h.picked?.kind==="piece"?h.picked.id:"";$e(i,R.core?.plan(h.step,[...h.group],k)??null,!0),s!==h.project&&(s=h.project,$e(r,null))});function o(){const k=g(i)?{x:g(i).x,y:g(i).y,width:g(i).width,height:g(i).height}:{x:0,y:0,width:1,height:1};return UE(k,g(t)?.clientWidth??0,g(t)?.clientHeight??0)}let l=st(0);Hn(()=>{if(!g(t)||typeof ResizeObserver>"u")return;const k=new ResizeObserver(()=>sg(l));return k.observe(g(t)),()=>k.disconnect()}),Hn(()=>{g(i),g(l),g(t)?.querySelector("svg")?.setAttribute("viewBox",kE(g(r)??o()))});function c(k,O=.5,G=.5){$e(r,IE(g(r)??o(),k,O,G,o()),!0)}function u(k){k.preventDefault();const O=g(t).getBoundingClientRect();c(FE(k.deltaY),(k.clientX-O.left)/O.width,(k.clientY-O.top)/O.height)}function d(k){k.button===0&&(a={x:k.clientX,y:k.clientY,box:g(r)??o(),dragged:!1},g(t)?.setPointerCapture?.(k.pointerId))}function f(k){if(!a)return;const O=k.clientX-a.x,G=k.clientY-a.y;!a.dragged&&Math.hypot(O,G)<4||(a.dragged=!0,$e(r,OE(a.box,O,G,g(t).clientWidth),!0))}function p(k){const O=a;if(a=null,!O||O.dragged)return;const G=document.elementFromPoint(k.clientX,k.clientY),Z=zE(G),W=k.ctrlKey||k.metaKey;W&&Z===null||R.select(Z,W)}var _=XA(),x=J(_),v=T(J(x),2),m=ge(v,!0),w=T(v,2),M=T(w,2),y=T(M,2),I=T(y,2),N=J(I);N.value=N.__value=!0;var L=T(N);L.value=L.__value=!1,_n(I);var P=T(I,2),S=T(P,2),b=T(x,2),C=J(b);{var H=k=>{var O=nm(),G=bt(O);c_(G,()=>g(i).svg),ne(k,O)},B=k=>{var O=WA();ne(k,O)};Re(C,k=>{g(i)?k(H):k(B,-1)})}ts(b,k=>$e(t,k),()=>g(t)),be(()=>{pe(m,g(i)?`${g(i).lamps} lampen, na ${h.step<0?"de start":`cue ${h.cues[h.step]?.number??h.step+1}`}`:""),P.disabled=!g(i)}),K("click",w,()=>c(1.5)),K("click",M,()=>c(1/1.5)),K("click",y,()=>$e(r,null)),xr(I,()=>h.planA3,k=>h.planA3=k),K("click",P,()=>R.downloadPlanPdf(h.planA3)),K("click",S,()=>R.togglePlan(!1)),_r("wheel",b,u),K("pointerdown",b,d),K("pointermove",b,f),K("pointerup",b,p),ne(n,_),Xt()}nn(["click","pointerdown","pointermove","pointerup"]);function dv(n){switch(n){case"visible":return 4116314;case"hidden":return 14696512;default:return 15769648}}function Rc(n){switch(n){case"visible":return"zichtbaar";case"partly":return"deels";case"gauze":return"door gaas";default:return"verborgen"}}function $A(n,e){const t=n?.seats.find(i=>i.seat===e);return t?t.actors.flatMap(i=>i.rays.map(r=>({from:t.eye,to:r.to,color:dv(r.status)}))):[]}function qA(n,e,t){const i=n?.seats.find(r=>r.seat===t)?.eye;return!i||!e?[]:e.points.flatMap(r=>{const s=r.seats.find(a=>a.seat===t);return s?[{from:i,to:r.point,color:dv(s.verdict)}]:[]})}var YA=ce("<span> </span>"),KA=ce('<span class="muted">geen acteurs op scène</span>'),ZA=ce('<li><button class="link" title="Naar deze stoel"> </button> <span class="actors"></span></li>'),Pc=ce("<li> </li>"),Kf=ce('<ul class="lines"></ul>'),JA=ce('<p class="muted">Iedereen is overal te zien.</p>'),QA=ce('<ul class="seats"></ul> <!>',1),eC=ce('<p class="muted">Deze cue beweegt niets.</p>'),Zf=ce('<p class="muted"> </p>'),tC=ce('<p class="muted"> </p> <ul class="lines"></ul>',1),nC=ce('<div id="sightlines-during-result"><h3>Tijdens de overgang</h3> <!></div>'),iC=ce('<p class="muted">Geen lamp brandt in deze cue.</p>'),rC=ce('<div id="sightlines-focus-result"><h3>Focuspunten</h3> <!></div>'),sC=ce('<li><button class="link" title="Naar deze cue en stoel"> </button></li>'),aC=ce('<ul class="lines pass"></ul>'),oC=ce('<p id="sightlines-pass-result" class="muted"> </p> <!>',1),lC=ce(`<details><summary class="muted">Wat telt mee</summary> <p class="muted">Een geometrische zichtlijn vanaf ooghoogte, geen camerabeeld. Telt: decorstukken, voorkant podium, de afstopping van de rig
        (manteaux, fries, poten) en met de schakelaar de acteurs. Gaas is doorschijnend: of je erdoor kijkt, hangt van het licht af.</p></details>`),cC=ce('<section id="sightlines" aria-label="Zichtlijnen"><h2> <button id="sightlines-close" class="link" title="Zichtlijnen sluiten">✕</button></h2> <div class="options"><label title="Alleen de gekozen stoel, of elke stoel van de lijst (met de uiterste stoelen)"><input id="sightlines-all" type="checkbox"/> Alle stoelen</label> <label title="Acteurs verbergen wat achter hen staat (als blokken van hun lichaam)"><input id="sightlines-actors" type="checkbox"/> Acteurs verbergen elkaar</label> <label title="Ook momenten tijdens de beweging van de cue nakijken (acteurs die wandelen, decor dat op of af gaat, een gordijn dat opengaat); het ergste moment telt"><input id="sightlines-during" type="checkbox"/> Ook tijdens de overgang</label> <label title="Zijn de focuspunten van de lampen die in deze cue branden te zien (de vloer en een gezicht erboven)?"><input id="sightlines-focus" type="checkbox"/> Focuspunten</label> <button id="sightlines-pass" title="Elke cue nakijken vanaf dezelfde stoel(en)">Alle cues</button></div> <!> <!> <!> <!> <!></section>');function uC(n,e){Wt(e,!0);let t=st(!1),i=st(!1);const r=it(()=>{const V=h.step,te=h.seat;return h.cues,h.seats,h.quality,R.core?.sightlines(V,g(t)?-1:te,g(i))??null});let s=st(!1),a=st(!1);const o=it(()=>{if(!g(s))return null;const V=h.step,te=h.seat;return h.cues,h.quality,R.core?.sightlinesDuring(V,g(t)?-1:te,g(i))??null}),l=it(()=>{if(!g(a))return null;const V=h.step,te=h.seat;return h.cues,h.quality,R.core?.sightlinesAtFocus(V,g(t)?-1:te)??null});let c=st(null);Hn(()=>(R.renderer?.setSightRays([...$A(g(r),h.seat),...qA(g(r),g(l),h.seat)]),()=>R.renderer?.setSightRays([])));function u(V){V(),$e(c,null)}function d(V){R.setView("seat",V)}function f(V,te){R.goTo(V),d(te)}var p=cC(),_=J(p),x=J(_),v=T(x),m=T(_,2),w=J(m),M=J(w),y=T(w,2),I=J(y),N=T(y,2),L=J(N),P=T(N,2),S=J(P),b=T(P,2),C=T(m,2);{var H=V=>{var te=QA(),Te=bt(te);ht(Te,21,()=>g(r).seats,we=>we.seat,(we,Le)=>{var Oe=ZA();let xe;var ye=J(Oe),We=ge(ye,!0),F=T(ye,2);ht(F,21,()=>g(Le).actors,nt=>nt.id,(nt,Xe)=>{var Ye=YA(),He=ge(Ye);be((ot,ze,D)=>{qt(Ye,1,`chip ${g(Xe).verdict??""}`),je(Ye,"title",ot),pe(He,`${g(Xe).name??""}: ${ze??""}${D??""}`)},[()=>g(Xe).blockedBy.length?`${Rc(g(Xe).verdict)}: ${g(Xe).blockedBy.join(", ")}`:Rc(g(Xe).verdict),()=>Rc(g(Xe).verdict),()=>g(Xe).blockedBy.length?` (${g(Xe).blockedBy.join(", ")})`:""]),ne(nt,Ye)},nt=>{var Xe=KA();ne(nt,Xe)}),be(()=>{xe=qt(Oe,1,"seat",null,xe,{current:g(Le).seat===h.seat}),pe(We,g(Le).name)}),K("click",ye,()=>d(g(Le).seat)),ne(we,Oe)});var ee=T(Te,2);{var oe=we=>{var Le=Kf();ht(Le,21,()=>g(r).lines,jr,(Oe,xe)=>{var ye=Pc(),We=ge(ye,!0);be(()=>pe(We,g(xe))),ne(Oe,ye)}),ne(we,Le)},Ae=we=>{var Le=JA();ne(we,Le)},le=it(()=>g(r).seats.some(we=>we.actors.length>0));Re(ee,we=>{g(r).lines.length>0?we(oe):g(le)&&we(Ae,1)})}ne(V,te)};Re(C,V=>{g(r)&&V(H)})}var B=T(C,2);{var k=V=>{var te=nC(),Te=T(J(te),2);{var ee=le=>{var we=eC();ne(le,we)},oe=le=>{var we=Zf(),Le=ge(we);be(()=>pe(Le,`${g(o).moments??""} momenten nagekeken: iedereen is de hele overgang te zien.`)),ne(le,we)},Ae=le=>{var we=tC(),Le=bt(we),Oe=ge(Le),xe=T(Le,2);ht(xe,21,()=>g(o).lines,jr,(ye,We)=>{var F=Pc(),nt=ge(F,!0);be(()=>pe(nt,g(We))),ne(ye,F)}),be(ye=>pe(Oe,`${g(o).moments??""} momenten nagekeken; het ergste ${ye??""} s na de GO:`),[()=>g(o).time.toFixed(1)]),ne(le,we)};Re(Te,le=>{g(o).moments===0?le(ee):g(o).lines.length===0?le(oe,1):le(Ae,-1)})}ne(V,te)};Re(B,V=>{g(o)&&V(k)})}var O=T(B,2);{var G=V=>{var te=rC(),Te=T(J(te),2);{var ee=le=>{var we=iC();ne(le,we)},oe=le=>{var we=Zf(),Le=ge(we);be(()=>pe(Le,`Alle ${g(l).points.length??""} focuspunten zijn te zien.`)),ne(le,we)},Ae=le=>{var we=Kf();ht(we,21,()=>g(l).lines,jr,(Le,Oe)=>{var xe=Pc(),ye=ge(xe,!0);be(()=>pe(ye,g(Oe))),ne(Le,xe)}),ne(le,we)};Re(Te,le=>{g(l).points.length===0?le(ee):g(l).lines.length===0?le(oe,1):le(Ae,-1)})}ne(V,te)};Re(O,V=>{g(l)&&V(G)})}var Z=T(O,2);{var W=V=>{var te=oC(),Te=bt(te),ee=ge(Te),oe=T(Te,2);{var Ae=le=>{var we=aC();ht(we,21,()=>g(c).problems,jr,(Le,Oe)=>{var xe=sC(),ye=J(xe),We=ge(ye,!0);be(()=>pe(We,g(Oe).line)),K("click",ye,()=>f(g(Oe).step,g(Oe).seat)),ne(Le,xe)}),ne(le,we)};Re(oe,le=>{g(c).problems.length>0&&le(Ae)})}be(()=>pe(ee,`${g(c).cuesChecked??""} cues nagekeken, ${g(c).cuesClear??""} zonder probleem${g(c).problems.length?":":"."}`)),ne(V,te)};Re(Z,V=>{g(c)&&V(W)})}var de=T(Z,2);{var ue=V=>{var te=lC();ne(V,te)};Re(de,V=>{g(r)&&V(ue)})}be(()=>{pe(x,`Zichtlijnen ${g(r)?g(r).cue?`na cue ${g(r).cue}`:"voor de eerste cue":""} `),$r(M,g(t)),$r(I,g(i)),$r(L,g(s)),$r(S,g(a))}),K("click",v,()=>h.sightlines=!1),K("change",M,V=>u(()=>$e(t,V.currentTarget.checked,!0))),K("change",I,V=>u(()=>$e(i,V.currentTarget.checked,!0))),K("change",L,V=>u(()=>$e(s,V.currentTarget.checked,!0))),K("change",S,V=>$e(a,V.currentTarget.checked,!0)),K("click",b,()=>$e(c,R.core?.sightlinesOverCues(g(t)?-1:h.seat,g(i),g(s))??null,!0)),ne(n,p),Xt()}nn(["click","change"]);var kn=Va(()=>h),dC=ce("<button> </button>"),Jf=ce("<option> </option>"),hC=ce('<select id="seat" title="Welke stoel"></select>'),fC=ce('<div id="viewbar" role="toolbar" aria-label="Camerastandpunt"><!> <!> <button id="sightlines-toggle" title="Zichtlijnen: welke stoelen de acteurs niet (helemaal) zien, en waardoor; de zichtlijnen in beeld">Zichtlijnen</button> <label title="Laag: minder werk voor de grafische kaart (laptop). Hoog: scherpere bundels in de haze (presentatie).">Kwaliteit <select id="quality"></select></label></div> <!>',1);function pC(n,e){Wt(e,!1),Ha();var t=fC(),i=bt(t),r=J(i);ht(r,1,()=>Cd,_=>_.kind,(_,x)=>{var v=dC();let m;var w=ge(v,!0);be(()=>{je(v,"aria-pressed",kn().view===g(x).kind),je(v,"title",g(x).title),m=qt(v,1,"",null,m,{active:kn().view===g(x).kind}),pe(w,g(x).label)}),K("click",v,()=>R.setView(g(x).kind)),ne(_,v)});var s=T(r,2);{var a=_=>{var x=hC();ht(x,5,()=>kn().seats,jr,(m,w,M)=>{var y=Jf(),I=ge(y,!0);y.value=y.__value=M,be(()=>pe(I,g(w))),ne(m,y)});var v;_n(x),be(()=>{v!==(v=kn().seat)&&(x.value=(x.__value=v)??"",Gi(x,v))}),K("change",x,m=>R.setView("seat",Number(m.currentTarget.value))),ne(_,x)};Re(s,_=>{kn().view==="seat"&&kn().seats.length>0&&_(a)})}var o=T(s,2);let l;var c=T(o,2),u=T(J(c));ht(u,5,()=>Xm,_=>_.quality,(_,x)=>{var v=Jf(),m=ge(v,!0),w={};be(()=>{pe(m,g(x).label),w!==(w=g(x).quality)&&(v.value=(v.__value=w)??"")}),ne(_,v)});var d;_n(u);var f=T(i,2);{var p=_=>{uC(_,{})};Re(f,_=>{kn().sightlines&&_(p)})}be(()=>{je(o,"aria-pressed",kn().sightlines),l=qt(o,1,"",null,l,{active:kn().sightlines}),d!==(d=kn().quality)&&(u.value=(u.__value=d)??"",Gi(u,d))}),K("click",o,()=>kn(kn().sightlines=!kn().sightlines)),K("change",u,_=>{const x=_.currentTarget.value;Iu(x)&&R.setQuality(x)}),ne(n,t),Xt()}nn(["click","change"]);var mC=ce('<div id="present-hint" role="note"> </div>'),vC=ce('<div id="present-stage" role="presentation"></div> <!>',1),gC=ce('<div class="menu-list" role="menu" aria-label="Project"><button id="open" role="menuitem" title="Een Kloarte-projectmap openen (YAML-bestanden)">Map openen</button> <button id="browser" role="menuitem" title="Projecten in deze browser bewaren en openen, als zip downloaden of openen">Projecten (browser, zip)</button> <button id="cue-table-menu" role="menuitem" title="Alle cues met de stand van elke lamp; bewerken in de tabel (F9)"> </button> <button id="paperwork" role="menuitem" title="Hookup, focuskaart en cuelijst downloaden of afdrukken">Papierwerk</button> <button id="plan-menu" role="menuitem" title="Het lichtplan van boven, met lampen, nummers en adressen; als PDF te downloaden (P)">Lichtplan</button> <button id="help" role="menuitem" title="De handleiding in een nieuw tabblad (F1)">Help</button></div>'),_C=ce('<div id="view-only" class="notice" role="status">Dit project is open in een ander tabblad: alleen bekijken. <button id="take-over" title="Dit project hier bewerken; het andere tabblad kan het dan alleen nog bekijken">Overnemen</button></div>'),xC=ce('<div id="new-version" class="notice" role="status">Er is een nieuwe versie van Kloarte. <button id="refresh-version" title="De pagina opnieuw laden met de nieuwe versie (je werk wordt eerst bewaard)">Vernieuwen</button> <button id="refresh-later" title="Later: de nieuwe versie komt bij het volgende bezoek">Later</button></div>'),bC=ce('<div id="empty-stage" role="note"><strong>Dit project heeft nog geen lampen.</strong> <span>Open een project met een rig (Project ▸ Map openen of Projecten), of maak de rig in Kloarte op de pc of met kloarte-import (MVR) en open die map hier.</span></div>'),yC=ce('<div id="context-lost" role="alert"><button class="link" title="De pagina opnieuw laden">Het 3D-beeld is weggevallen (te weinig geheugen?). Klik om opnieuw te laden of zet de kwaliteit op laag.</button> <button title="Kwaliteit laag kiezen en de pagina opnieuw laden">Kwaliteit laag</button></div>'),MC=ce('<span class="debug"> </span>'),SC=ce('<div id="app"><header><strong class="brand">Kloarte</strong> <span id="project"> </span> <div class="menu"><button id="project-menu" aria-haspopup="menu" title="Project openen, bewaren, cuetabel, papierwerk, help">Project ▾</button> <!></div> <button id="note" title="Een notitie bij deze cue, dit standpunt en de gekozen lamp (N)">Notitie</button> <button id="notes" title="Alle notities: zoeken, filteren, ernaar teruggaan, afhandelen, als prompt voor Claude"> </button> <span class="edit"><button id="undo" title="Ongedaan maken (Ctrl+Z)">Ongedaan</button> <button id="redo" title="Opnieuw (Ctrl+Y)">Opnieuw</button> <button id="save"> </button></span> <button id="present"> </button> <button id="shortcuts" title="Sneltoetsen (?)" aria-label="Sneltoetsen">?</button> <button id="licence"> </button> <!> <!></header> <main><div><!> <div id="stage" role="presentation"></div> <!> <!> <!> <!></div> <aside><div class="controls"><button id="go" title="Volgende cue (spatie)">GO</button> <button id="back" title="Vorige cue">Terug</button> <label>Haze <input id="haze" type="range" min="0" max="100"/></label></div> <!> <!> <!></aside></main> <!> <!> <!> <!> <!> <!> <!> <!> <footer id="status"> <!></footer></div>');function wC(n,e){Wt(e,!0);let t=st(void 0),i=null;yl(()=>{ET(g(t))});let r=st(!1),s=st(on("getScreenDetails"in window?"Klik voor volledig scherm (of druk F11).":"Sleep dit venster naar het grote scherm en druk F11 (of klik hier)."));function a(P){$e(r,!1),P()}function o(P){g(r)&&!(P.target instanceof Element&&P.target.closest(".menu"))&&$e(r,!1)}function l(){$e(s,""),document.fullscreenElement||document.documentElement.requestFullscreen?.().catch(()=>{})}const c=it(()=>({valid:"Licentie",grace:"Licentie (respijt)",expired:"Licentie verlopen",invalid:"Licentie ongeldig",none:"Alleen bekijken",off:"Geen licentiecontrole"})[h.licenceState]??h.licence);let u=st(on(new URLSearchParams(location.search).has("debug")));const d=it(()=>{if(!h.project)return"";const P=h.step<0?"voor de eerste cue":`cue ${h.cues[h.step]?.number??h.step+1}${h.cues[h.step]?.text?` (${h.cues[h.step].text})`:""}`,S=h.edit.unsaved.length,b=S===0?"alles bewaard":`${S} ${S===1?"bestand":"bestanden"} niet bewaard`;return`${h.project.replace(/: \d+ lampen, \d+ cues$/,"")} · ${P} · ${b}`}),f=it(()=>h.canEdit||h.canNote||h.canBlock||h.canScenery),p=it(()=>h.edit.unsaved.length),_=it(()=>h.autosave&&h.saveState!=="failed"?g(p)?"Bewaren…":"Bewaard":`Opslaan${g(p)?` (${g(p)})`:""}`),x=it(()=>h.writable?(h.autosave?"Wordt na elke wijziging vanzelf in deze browser bewaard (Ctrl+S bewaart meteen)":`Gewijzigde bestanden bewaren in ${h.place} (Ctrl+S)`)+(g(p)?`. Niet bewaard: ${h.edit.unsaved.join(", ")}`:""):"Bewaar dit project in de browser of download het als zip (Ctrl+S)");function v(){window.open("./help.html","_blank","noopener")}function m(P){if(P.key==="Escape"&&(h.aiming||h.focusing)&&!h.dialog){h.aiming=!1,h.focusing=!1,h.message="";return}if(P.key==="Escape"&&(h.dialog||g(r))){h.dialog="",$e(r,!1);return}if(P.key==="F9"&&!Qr){P.preventDefault(),h.cueTable=!h.cueTable;return}if(P.key==="Escape"&&h.plan){R.togglePlan(!1);return}if(P.key==="F1"){P.preventDefault(),v();return}if(P.key==="Escape"&&h.selected!==null&&!(P.target instanceof HTMLInputElement||P.target instanceof HTMLTextAreaElement)){R.select(null);return}const S=P.target instanceof HTMLInputElement||P.target instanceof HTMLTextAreaElement||P.target instanceof HTMLSelectElement,b=P.ctrlKey||P.metaKey;if(b&&P.key.toLowerCase()==="s")P.preventDefault(),R.save();else{if(S)return;NT(P)&&!h.dialog?(P.preventDefault(),$e(r,!1),h.dialog="keys"):!b&&!P.altKey&&/^(Digit|Numpad)[1-4]$/.test(P.code)&&!h.dialog?(P.preventDefault(),document.activeElement instanceof HTMLElement&&document.activeElement.closest("#viewbar")&&document.activeElement.blur(),R.setView(Cd[Number(P.code.slice(-1))-1].kind)):!b&&!P.altKey&&P.key.toLowerCase()==="p"&&!h.dialog?(P.preventDefault(),R.togglePlan()):!b&&!P.altKey&&P.key.toLowerCase()==="n"&&!h.dialog?(P.preventDefault(),R.newNote()):P.code==="Space"?(P.preventDefault(),R.go()):b&&(P.key.toLowerCase()==="y"||P.shiftKey&&P.key.toLowerCase()==="z")?(P.preventDefault(),R.redo()):b&&P.key.toLowerCase()==="z"&&(P.preventDefault(),R.undo())}}function w(P){i={x:P.clientX,y:P.clientY,picked:!h.aiming&&!h.focusing&&iT(P)}}function M(P){if(!sT()&&i&&!i.picked&&Math.hypot(P.clientX-i.x,P.clientY-i.y)<4&&!P1(P.clientX,P.clientY)&&!k1(P.clientX,P.clientY)){const b=R.renderer?.pick(P.clientX,P.clientY)??null,C=P.ctrlKey||P.metaKey;if(C&&b===null){i=null;return}R.select(b,C),b===null&&ja(null)}i=null}var y=nm();_r("keydown",Zo,function(...P){(Qr?void 0:m)?.apply(this,P)}),_r("pointerdown",Zo,o);var I=bt(y);{var N=P=>{var S=vC(),b=bt(S);ts(b,B=>$e(t,B),()=>g(t));var C=T(b,2);{var H=B=>{var k=mC(),O=ge(k,!0);be(()=>pe(O,h.message||g(s))),ne(B,k)};Re(C,B=>{g(s)&&B(H)})}K("click",b,l),ne(P,S)},L=P=>{var S=SC(),b=J(S),C=T(J(b),2),H=ge(C,!0),B=T(C,2),k=J(B),O=T(k,2);{var G=Ue=>{var It=gC(),hn=J(It),Ni=T(hn,2),ra=T(Ni,2),Cl=ge(ra),qa=T(ra,2),A=T(qa,2),X=T(A,2);be(()=>pe(Cl,`${h.cueTable?"Cuetabel sluiten":"Cuetabel"} (F9)`)),K("click",hn,()=>a(()=>R.openFolder())),K("click",Ni,()=>a(()=>{R.refreshStored(),h.saveAsk=!1,h.dialog="projects"})),K("click",ra,()=>a(()=>h.cueTable=!h.cueTable)),K("click",qa,()=>a(()=>h.dialog="paperwork")),K("click",A,()=>a(()=>R.togglePlan(!0))),K("click",X,()=>a(v)),ne(Ue,It)};Re(O,Ue=>{g(r)&&Ue(G)})}var Z=T(B,2),W=T(Z,2),de=ge(W),ue=T(W,2),V=J(ue),te=T(V,2),Te=T(te,2);let ee;var oe=ge(Te,!0),Ae=T(ue,2);let le;var we=ge(Ae,!0),Le=T(Ae,2),Oe=T(Le,2),xe=ge(Oe,!0),ye=T(Oe,2);{var We=Ue=>{var It=_C(),hn=T(J(It));K("click",hn,()=>void R.takeOver()),ne(Ue,It)};Re(ye,Ue=>{h.viewOnly&&Ue(We)})}var F=T(ye,2);{var nt=Ue=>{var It=xC(),hn=T(J(It)),Ni=T(hn,2);K("click",hn,()=>void R.refreshVersion()),K("click",Ni,()=>h.newVersion=!1),ne(Ue,It)};Re(F,Ue=>{h.newVersion&&Ue(nt)})}var Xe=T(b,2),Ye=J(Xe);let He;var ot=J(Ye);pC(ot,{});var ze=T(ot,2);ts(ze,Ue=>$e(t,Ue),()=>g(t));var D=T(ze,2);{var E=Ue=>{var It=bC();ne(Ue,It)};Re(D,Ue=>{h.project&&h.lamps.length===0&&Ue(E)})}var q=T(D,2);{var fe=Ue=>{n1(Ue,{})};Re(q,Ue=>{h.cueTable&&Ue(fe)})}var me=T(q,2);{var ae=Ue=>{jA(Ue,{})};Re(me,Ue=>{h.plan&&Ue(ae)})}var Be=T(me,2);{var Ne=Ue=>{var It=yC(),hn=J(It),Ni=T(hn,2);K("click",hn,()=>location.reload()),K("click",Ni,()=>(R.setQuality("low"),location.reload())),ne(Ue,It)};Re(Be,Ue=>{h.contextLost&&Ue(Ne)})}var he=T(Ye,2),$=J(he),Q=J($),ve=T(Q,2),Ee=T(ve,2),ke=T(J(Ee)),De=T($,2);VT(De,{});var _e=T(De,2);SA(_e,{});var Fe=T(_e,2);T1(Fe,{});var qe=T(Xe,2);{var U=Ue=>{CA(Ue,{})};Re(qe,Ue=>{h.dialog==="licence"&&Ue(U)})}var Se=T(qe,2);{var Y=Ue=>{c1(Ue,{})};Re(Se,Ue=>{h.dialog==="projects"&&Ue(Y)})}var se=T(Se,2);{var Me=Ue=>{h1(Ue,{})};Re(se,Ue=>{h.dialog==="conflict"&&Ue(Me)})}var Ce=T(se,2);{var et=Ue=>{GA(Ue,{})};Re(Ce,Ue=>{h.dialog==="paperwork"&&Ue(et)})}var at=T(Ce,2);{var dt=Ue=>{DA(Ue,{})};Re(at,Ue=>{h.dialog==="note"&&Ue(dt)})}var tt=T(at,2);{var Nt=Ue=>{BA(Ue,{})};Re(tt,Ue=>{h.dialog==="notes"&&Ue(Nt)})}var kt=T(tt,2);{var Di=Ue=>{DT(Ue,{})};Re(kt,Ue=>{h.dialog==="screens"&&Ue(Di)})}var ri=T(kt,2);{var Zt=Ue=>{OT(Ue,{})};Re(ri,Ue=>{h.dialog==="keys"&&Ue(Zt)})}var si=T(ri,2),Li=J(si),Vn=T(Li);{var er=Ue=>{var It=MC(),hn=ge(It);be(()=>pe(hn,`· ${h.stats??""}`)),ne(Ue,It)};Re(Vn,Ue=>{g(u)&&h.stats&&Ue(er)})}be(Ue=>{je(C,"title",h.project),pe(H,h.project),je(k,"aria-expanded",g(r)),Z.disabled=!h.canNote,pe(de,`Notities${Ue??""}`),V.disabled=!h.edit.canUndo||!g(f),te.disabled=!h.edit.canRedo||!g(f),je(Te,"title",g(x)),Te.disabled=!g(f)||h.writable&&g(p)===0,ee=qt(Te,1,"",null,ee,{dirty:g(p)>0&&!(h.autosave&&h.saveState!=="failed")}),pe(oe,g(_)),je(Ae,"aria-pressed",h.presenting),je(Ae,"title",h.presenting?"Het presentatievenster sluiten":"Alleen het podium in een tweede venster, voor een groot scherm of projector"),le=qt(Ae,1,"",null,le,{active:h.presenting}),pe(we,h.presenting?"Stop presentatie":"Presenteren"),qt(Oe,1,n_(h.licenceState)),je(Oe,"title",`${h.licence} (licentie bekijken of plakken)`),pe(xe,g(c)),He=qt(Ye,1,"stagewrap",null,He,{"with-table":h.cueTable}),pt(ke,h.haze),je(si,"title",`${h.stats} (dubbelklik: deze cijfers op de statusbalk aan / uit)`),pe(Li,h.message||g(d)||"Kloarte laden...")},[()=>h.notes.some(Ue=>!Ue.done)?` (${h.notes.filter(Ue=>!Ue.done).length})`:""]),K("click",k,()=>$e(r,!g(r))),K("click",Z,()=>R.newNote()),K("click",W,()=>h.dialog="notes"),K("click",V,()=>R.undo()),K("click",te,()=>R.redo()),K("click",Te,()=>R.save()),K("click",Ae,()=>void R.present()),K("click",Le,()=>h.dialog="keys"),K("click",Oe,()=>h.dialog="licence"),_r("pointerdown",ze,w,!0),K("pointermove",ze,function(...Ue){rT?.apply(this,Ue)}),K("pointerup",ze,M),K("click",Q,()=>R.go()),K("click",ve,()=>R.back()),K("input",ke,Ue=>R.setHaze(Number(Ue.currentTarget.value))),K("dblclick",si,()=>$e(u,!g(u))),ne(P,S)};Re(I,P=>{Qr?P(N):P(L,-1)})}ne(n,y),Xt()}nn(["click","pointermove","pointerup","input","dblclick"]);const Qf=new URLSearchParams(location.search);if("serviceWorker"in navigator&&!Qf.has("nosw")){const n=pT(navigator.serviceWorker,()=>h.newVersion=!Qf.has("present"));navigator.serviceWorker.register("./sw.js").then(e=>{setInterval(()=>n(e),fT),document.addEventListener("visibilitychange",()=>document.visibilityState==="visible"&&n(e))}).catch(e=>console.warn("No offline cache:",e))}Kg(wC,{target:document.getElementById("root")});
