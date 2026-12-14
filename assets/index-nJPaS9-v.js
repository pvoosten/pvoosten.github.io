(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const Fd=!1;var Ka=Array.isArray,Gf=Array.prototype.indexOf,es=Array.prototype.includes,Za=Array.from,Od=Object.defineProperty,Zi=Object.getOwnPropertyDescriptor,kd=Object.getOwnPropertyDescriptors,Wf=Object.prototype,Xf=Array.prototype,uc=Object.getPrototypeOf,Jc=Object.isExtensible;const qf=()=>{};function jf(n){return n()}function tl(n){for(var e=0;e<n.length;e++)n[e]()}function Yf(){var n,e,t=new Promise((i,r)=>{n=i,e=r});return{promise:t,resolve:n,reject:e}}const tt=2,or=4,Ja=8,$f=1<<24,Fn=16,tn=32,xn=64,Bd=128,dc=256,kt=512,Mn=1024,It=2048,gn=4096,Gt=8192,Nt=16384,ki=32768,ys=1<<25,Vr=65536,Na=1<<17,Kf=1<<18,Is=1<<19,$t=1<<25,Gr=1<<21,Pi=1<<22,fn=1<<23,Zf=1<<27,Tn=1<<26,Li=Symbol("$state"),zd=Symbol("component"),Hd=Symbol("attributes"),nl=Symbol("class"),il=Symbol("style"),rl=Symbol("text"),Ea=Symbol("form reset"),ME=Symbol("hmr anchor"),Jf=1,Qf=2,Vd=4,ep=8,tp=16,np=1,Gd={},Yt=Symbol("uninitialized"),ip="http://www.w3.org/1999/xhtml";function rp(){console.warn("https://svelte.dev/e/derived_inert")}function sp(){console.warn("https://svelte.dev/e/select_multiple_invalid_value")}function ap(){console.warn("https://svelte.dev/e/svelte_boundary_reset_noop")}function Wd(n){return n===this.v}function op(n,e){return n!=n?e==e:n!==e||n!==null&&typeof n=="object"||typeof n=="function"}function Xd(n){return!op(n,this.v)}function lp(n){throw new Error("https://svelte.dev/e/lifecycle_outside_component")}function cp(n,e,t){throw new Error("https://svelte.dev/e/each_key_duplicate")}function up(n){throw new Error("https://svelte.dev/e/effect_in_teardown")}function dp(){throw new Error("https://svelte.dev/e/effect_in_unowned_derived")}function hp(n){throw new Error("https://svelte.dev/e/effect_orphan")}function fp(){throw new Error("https://svelte.dev/e/effect_update_depth_exceeded")}function qd(){throw new Error("https://svelte.dev/e/invalid_bundler_config")}function pp(){throw new Error("https://svelte.dev/e/state_descriptors_fixed")}function mp(){throw new Error("https://svelte.dev/e/state_prototype_fixed")}function _p(){throw new Error("https://svelte.dev/e/state_unsafe_mutation")}function gp(){throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror")}let jd=!1,Ns=!1,vp=!1,hc=!1;function xp(){Ns=!0}let er=[];function Yd(){var n=er;er=[],tl(n)}function fc(n){if(er.length===0&&!vs){var e=er;queueMicrotask(()=>{e===er&&Yd()})}er.push(n)}function Mp(){for(;er.length>0;)Yd()}const Sp=-7169;function en(n,e){n.f=n.f&Sp|e}function Fs(n){n.f&kt||n.edges===null?en(n,Mn):en(n,gn)}let yt=null;function Fa(n){yt=n}function kn(n,e=!1,t){yt={p:yt,i:!1,c:null,e:null,s:n,x:null,r:ft,l:Ns&&!e?{s:null,u:null,$:[]}:null}}function Bn(n){var e=yt,t=e.e;if(t!==null){e.e=null;for(var i of t)hh(i)}return e.i=!0,yt=e.p,pc(n)}function pc(n={}){return Od(n,zd,{value:!0}),n}function Os(){return!Ns||yt!==null&&yt.l===null}let $d=null;function yp(n,e,t,i){var r=e.map(Os()?Qa:Kd);{i(r);return}}function Ep(n){for(;n.merged!==null;)n=n.merged;return n}function Qa(n){var e=tt|It;return ft!==null&&(ft.f|=Is),{ctx:yt,deps:null,dv:null,edges:null,effects:null,equals:Wd,f:e,fn:n,reactions:null,rv:0,v:Yt,wv:0,parent:ft,ac:null}}const Qc=Symbol("obsolete");function Vn(n){const e=Qa(n);return Eh(e),e}function Kd(n){const e=Qa(n);return e.equals=Xd,e}function bp(n){var e=n.effects;if(e!==null){n.effects=null;for(var t=0;t<e.length;t+=1)On(e[t])}}function eo(n){var e=ft,t=n.parent;if(!pi&&t!==null&&n.v!==Yt&&t.f&(Nt|Gt))return rp(),Fs(n),n.v;Bi(t);try{return bp(n),Ah(n)}finally{Bi(e)}}function Es(n){var e=n;if(Sc(e)){var t=Wt?.records,i=t?.get(e);i!==void 0&&Va(i.deps,i.dv)?(t.delete(e),Ph(e,i)):eo(e)}}function Oa(n){var e=tr,t=e.get(n);if(t!==void 0||bn!==null&&!(n.f&kt)&&(t=lm(n),t!==void 0))return t;var i=Rs,r=Wt,s=mt.get(n),a=s??n,o=s===void 0?(n.f&Tn)!==0:s.assigned,l=r.get_record(n);return o&&!Mc((l??n).deps,a.wv)?t=a:l!==void 0&&Va(l.deps,l.dv)?t=l:s===void 0&&!o&&n.dv!==null&&Va(n.deps,n.dv)?t=n:(eo(n),t=r.records?.get(n)??n),n.f&kt?e.set(n,t):bn!==null&&cm(n,t,i),t}function wp(n){if(n.effects!==null)for(const e of n.effects)(e.teardown||e.f&Zf)&&(e.teardown?.(),e.fn!==null&&(e.teardown=qf),yc(e),_c(e))}function Zd(n){if(n.effects!==null)for(const e of n.effects)e.teardown&&e.fn!==null&&Cs(e)}let Ui=null,hr=null,vt=null,Xs=null,wt=null;function sl(n){wt=n}function ka(n){var e=wt={reverted_values:new Map(wt?.reverted_values),derived_cache:new Map,parent:wt};for(const[t,i]of n??[])e.reverted_values.set(t,i);return e}function Jd(n){for(var e=wt;e!==null;e=e.parent)e.reverted_values.delete(n),e.derived_cache.clear()}let mt=null,tr=null,Wt=null,al=null;var ho=new Set;let vs=!1,xs=null,ba=null;var eu=0,Gi=null,fo=0;let Tp=1,po=null,tu=0;const ol=[],Ba=[];function Ap(n){for(let e=Ba.length-1;e>=0;e--)n.wv>=Ba[e]&&ol[e].push(n)}class Zn{id=Tp++;started=!1;linked=!0;prev=null;next=null;async_deriveds=new Map;current=new Map;previous=new Map;records=null;folded=[];#n=null;#o=null;#e=new Map;#i=[];#r=null;#s=new Map;#t=[];#a=new Set;#c=new Set;is_fork=!1;merged=null;merge_requests=new Set;#w=!1;#u=!1;constructor(){hr===null?Ui=hr=this:(hr.next=this,this.prev=hr),hr=this}#p(){return!1}#h(e){return this.#a.has(e)||(e.f&$t)!==0&&!this.#c.has(e)}is_skipped(e){for(var t=e;t!==null;t=t.parent)if(this.#h(t))return!0;return!1}is_blocked_by(e,t=null){return!1}is_boundary_ready(e){return!0}skip_effect(e){this.#a.add(e),this.#c.delete(e)}unskip_effect(e){(this.#a.delete(e)||!this.#c.has(e)&&(e.f&$t||this.folded.some(t=>t.#a.has(e))))&&this.revalidate_branch(e),this.#c.add(e)}get has_skipped_branches(){return this.#a.size>0}unskip_new_effect(e){this.#c.add(e)}revalidate_branch(e){for(var t=e.first;t!==null;t=t.next){var i=t.f;!(i&(Nt|Gt))&&!this.#h(t)&&(!(i&(tn|xn|Na))&&t.fn!==null&&this.schedule(t,gn),this.revalidate_branch(t))}}#m(e){var t=[];for(const a of this.#t)if(!(a.f&(Nt|Gt)||!(a.f&(It|gn)))){for(var i=a,r=!1;i.parent!==null;){i=i.parent;var s=i.f;if(s&(xn|tn)){if(i.wv===e){r=!0;break}i.wv=e}}r||t.push(i)}return this.#t=[],t}#d(){for(var e=this;e!==null;)e=e.#M()}#M(){if(vt=Xs=this,this.#i.length>0){for(const E of this.#i){var e=this.#e.get(E)??0;e<=1?this.#e.delete(E):this.#e.set(E,e-1)}this.#i.length=0}if(wt?.derived_cache.clear(),this.started=!0,po=this.id,this.#s.size>0){for(const[E,v]of this.#s)this.#x(E,v);this.#s.clear()}this.activate();for(var t=xs=[],i=[],r=ba=[],s=tu+1;this.#t.length>0;){eu++>1e3&&(this.#f(),Dp());var a=++tu,o=this.#m(a);ol.push(o),Ba.push(a);try{for(let E=0;E<o.length;E++){var l=o[E];l.f&Nt||this.#g(l,t,i,a)}}catch(E){const v=this.#p();if(v)this.#l(i),this.#l(t),this.#l(this.#t),this.#l(r);else{for(const x of this.#t)en(x,Mn);for(const x of r)en(x,Mn)}this.#t=[];for(const x of o)ll(x,0);throw v||this.discard(),E}finally{ol.pop(),Ba.pop()}if(this.#t.length>0){for(const E of i)this.#t.push(E);for(const E of t)this.#t.push(E);i.length=0,t.length=0}}if(vt=null,r.length>0){var c=Zn.ensure();for(const E of r)E.f&Mn||c.schedule(E,gn)}if(xs=null,ba=null,this.merge_requests.size>0){const E=Array.from(this.merge_requests,Ep).filter(v=>v!==this&&v.linked&&!v.is_fork).sort((v,x)=>v.id-x.id);if(this.merge_requests.clear(),E.length>0){this.#l(i),this.#l(t);for(var u=this,d=E.length;d--;){var f=E[d];f!==u&&(f.#y(u),u=f)}return u}}if(this.#p()){this.#l(i),this.#l(t);for(const E of this.#a)ll(E,s);return r.length>0?vt:null}const m=this.#S();if(m)return this.#l(i),this.#l(t),m.#y(this),m;this.#b(!0),this.#E(this.#n);var _=qs,g=Ur;try{qs=!0;var p=nu(i);nu(t,p)}finally{qs=_,Ur=g}this.#r?.resolve();var h=vt;if(this.#e.size===0&&(this.#t.length===0||h!==null)&&this.#f(),h!==null&&wt!==null)for(const[E,v]of wt.reverted_values)h.previous.get(E)?.wv!==v.wv&&wt.reverted_values.delete(E);return h}#_(e){}#g(e,t,i,r){e.wv=r-1;for(var s=e.first;s!==null;){var a=s.f,o=(a&(tn|xn))!==0,l=o&&s.wv<r,c=l||(a&(Gt|Na))!==0||this.#h(s);if(!c&&s.fn!==null){o?a&xn&&(s.wv=r-1):a&or?t.push(s):Sc(s)&&Cs(s);var u=s.first;if(u!==null){s=u;continue}}for(;s!==null;){var d=s.next;if(d!==null){s=d;break}s=s.parent}}}#S(){for(var e=this.prev;e!==null;e=e.prev)if(!e.is_fork&&this.#T(e))return e;return null}#T(e){for(const t of this.current.keys())if(e.current.has(t))return!0;return!1}#y(e){for(const i of e.merge_requests)this.merge_requests.add(i);e.merge_requests.clear();for(const[i,r]of e.current){if(!this.previous.has(i)){const s=e.previous.get(i);s&&this.previous.set(i,s)}this.current.set(i,r)}for(const[i,r]of e.async_deriveds){const s=this.async_deriveds.get(i);s&&s!==r&&r.promise.then(s.resolve,s.reject),this.async_deriveds.set(i,r)}for(const[i,r]of e.records??[])i.f&Fn||(this.records?.get(i),(this.records??=new Map).set(i,r),e.records?.delete(i));if(e.async_deriveds.clear(),e.#e.size>0){for(const[i,r]of e.#e)this.#e.set(i,(this.#e.get(i)??0)+r);e.#e.clear()}if(e.#i.length>0){for(const i of e.#i)this.#i.push(i);e.#i.length=0}if(e.#s.size>0){for(const[i,r]of e.#s)this.#v(i,r);e.#s.clear()}const t=()=>e.discard();this.oncommit(t),this.ondiscard(t),e.merged=this,e.#f()}#v(e,t){(t===It||this.#s.get(e)!==It)&&this.#s.set(e,t)}#l(e){for(var t=0;t<e.length;t+=1){var i=e[t],r=i.f&(It|gn);r!==0&&(this.#v(i,i.dv===null?gn:r),en(i,Mn))}}capture(e,t,i,r=!1,s=null){var a=this.previous.get(e),o=Up(this,e);a===void 0&&(a=o?.previous.get(e),a===void 0&&(e.v!==Yt||!(e.f&(tt|Pi)))&&(a={v:e.v,wv:e.wv,e:(e.f&fn)!==0,assigned:(e.f&Tn)!==0}),a!==void 0&&this.previous.set(e,a)),pi?Jd(e):a!==void 0&&(wt?.reverted_values.set(e,a),wt?.derived_cache.clear());var l={v:t,wv:i?e.wv:xc(),e:r,assigned:(e.f&tt)!==0,async:(e.f&Pi)!==0};this.current.set(e,l),qs&&(Ur??=new Set).add(e),mt?.set(e,l),i&&vc(),tr?.delete(e),!this.is_fork&&o!==null&&o.previous.set(e,l),!this.is_fork&&!i&&o===null&&Ip(e,l),i||(Gi=null,fo=0,this.mark(e,It,s),Gi=null)}deactivate(){vt=Xs=mt=tr=Wt=null}flush(){var e=ka(this.previous);try{if(this.#d(),ho.size>0)for(const t of ho)ho.delete(t),t.linked&&!t.#u&&t.#d()}finally{eu=0,al=null,xs=null,ba=null,wt=e.parent,this.deactivate()}}discard(){this.#E(this.#o);for(const e of this.async_deriveds.values())e.reject(Qc);this.#f(),this.#r?.resolve()}#A(){}commit_writes(){}increment(e){}decrement(e){}oncommit(e){(this.#n??=new Map).set(e,Di?.size?Di:null)}ondiscard(e){(this.#o??=new Map).set(e,Di?.size?Di:null)}#E(e){e===null||e.size===0||(Bs(()=>{for(const[i,r]of e){if(r===null){i(this);continue}var t=ka();for(const[s,a]of r)t.reverted_values.has(s)&&t.reverted_values.set(s,a);try{i(this)}finally{wt=t.parent}}}),e.clear())}settled(){return(this.#r??=Yf()).promise}static ensure(){if(vt===null){const e=vt=new Zn;Xs===null&&!vs&&fc(()=>{e.started||e.flush()})}return vt}activate(){vt=this,Wt=this,po!==this.id&&(po=null);{mt=tr=null;return}}get_record(e){for(var t=this.records?.get(e),i=this.folded.length;t===void 0&&i--;)t=this.folded[i].records?.get(e);return t}mark(e,t,i=null){var r=e.reactions;if(r!==null){var s=Os(),a=r.length;if(fo+=a,fo>1e5&&Gi===null&&(Gi=new Set),Gi!==null){if(Gi.has(e))return;Gi.add(e)}for(var o=0;o<a;o++){var l=r[o],c=l.f;if(!(!s&&l===ft)){var u=(c&It)===0;if(c&tt){u&&en(l,t);var d=l;tr?.delete(d),this.mark(d,gn,i)}else if(u){var f=l;c&Fn&&li!==null&&(en(f,t),li.add(f)),i!==null?(en(f,t),i.push(f)):this.schedule(f,t)}}}}}schedule(e,t){if(al=e,Xs===this||!this.started&&!this.is_fork&&e===it){this.#x(e,t);return}if(!this.started&&!this.is_fork&&this.prev===null&&this.next===null&&Wt===null){this.#x(e,t);return}e.f&Gr||(t=gn),this.#v(e,t)}#x(e,t){e.f&It||en(e,t),this.#t.push(e)}#b(e=!1){var t=this.records;if(t!==null){this.records=null;for(const[r,s]of t)if(!(r.f&(tt|Nt))){var i=(r.f&Pi)!==0&&cu(s)&&!cu(r);if(e&&!i&&(Ph(r,s),r.f&Pi))for(let a=Ui;a!==null;a=a.next)a!==this&&!a.records?.has(r)&&a.async_deriveds.get(r)?.reject(Qc);pm(r)}}}#R(){}#f(){if(this.linked){var e=this.prev,t=this.next;e===null?Ui=t:e.next=t,t===null?hr=e:t.prev=e,this.linked=!1,this.#b()}}}let Rp=null;function Cp(n){return Pp(n)}function Pp(n){var e=vs,t=Wt!==vt?Wt:null;vs=!0;try{for(var i;;){if(Mp(),vt===null)return i;vt.flush()}}finally{vs=e,Wt=t}}function Dp(){try{fp()}catch(n){io(n,al)}}var qs=!1,Ur=null;let li=null,Di=null;function Lp(n){if((n.f&(or|ki))!==or)return!1;for(var e=n.b;e!==null;e=e.parent)if(e.is_pending)return e.defer_effect(n),!0;return!1}function nu(n,e=null){var t=n.length;if(t===0)return e;for(var i=0;i<t;){var r=n[i++];if(!(r.f&(Nt|Gt))&&!vt?.is_skipped(r)&&!Lp(r)&&Sc(r)){li=new Set;var s=As;if(Cs(r),r.edges===null&&r.first===null&&r.nodes===null&&r.teardown===null&&r.ac===null&&gc(r),li?.size>0){var a=wt;e!==null&&ka(e);var o=Di;Di=new Map(e);try{for(const c of li){if(c.f&(Nt|Gt)||vt?.is_skipped(c))continue;const u=[c];let d=c.parent;for(;d!==null;)li.has(d)&&(li.delete(d),u.push(d)),d=d.parent;for(let f=u.length-1;f>=0;f--){const m=u[f];m.f&(Nt|Gt)||vt?.is_skipped(m)||Cs(m)}}}finally{Di=o,li?.clear(),wt=a}}if(As!==s&&vt!==null&&Ur!==null)for(const c of Ur){var l=vt.current.get(c);l!==void 0&&l.wv>s&&(e??=new Map).set(c,l)}}Ur?.clear()}return li=null,e}function Up(n,e){for(var t=n.next;t!==null&&(t.is_fork||!t.current.has(e));)t=t.next;return t}function Ip(n,e){vc(),n.v=e.v,n.wv=e.wv,n.f=e.e?n.f|fn:n.f&~fn,n.f&tt&&(n.f|=Tn,Fs(n))}function ll(n,e){if(!(e!==0&&n.f&tn&&n.wv<e)){en(n,Mn);for(var t=n.first;t!==null;)ll(t,e),t=t.next}}function bs(n,e){var t={f:0,v:n,reactions:null,equals:Wd,rv:0,wv:0};return t}function Ot(n,e){const t=bs(n);return Eh(t),t}function Np(n,e=!1,t=!0){const i=bs(n);return e||(i.equals=Xd),Ns&&t&&yt!==null&&yt.l!==null&&(yt.l.s??=[]).push(i),i}function wa(n){it!==null&&(!In||it.f&Na)&&Os()&&it.f&(tt|Fn|Pi|Na)&&(qn===null||!qn.has(n))&&_p()}function At(n,e,t=!1){return wa(n),Ai(n,e,t)}function Ai(n,e,t=!1){let i=t?Un(e):e;return cl(n,i,ba)}function cl(n,e,t=null){var i=n.equals(e)&&(n.f&fn)===0,r=mt?.get(n);if(!i||r!==void 0&&(r.e||!n.equals.call(r,e))){var s=Zn.ensure();(n.f&(tt|It|Tn))===(tt|It)&&eo(n),s.capture(n,e,i,!1,t),Os()&&ft!==null&&ft.f&Mn&&!(ft.f&(tn|xn))&&(_n===null?am([n]):_n.push(n))}else pi&&Jd(n);return e}function iu(n){Ai(n,n.v+1)}function mo(n){return(mt?.get(n)??n).v}function ru(n){var e=pi&&n.wv<=ro?wt?.reverted_values.get(n):void 0;return(e??mt?.get(n)??n).v}function Un(n){if(typeof n!="object"||n===null||Li in n||zd in n)return n;const e=uc(n);if(e!==Wf&&e!==Xf)return n;var t=new Map,i=Ka(n),r=Ot(0),s=sr,a=l=>{if(sr===s)return l();var c=it,u=sr;Jn(null),lu(s);var d=l();return Jn(c),lu(u),d};i&&t.set("length",Ot(n.length));var o=(l,c)=>a(()=>{var u=c?.writable?c.value:Yt,d=Ot(u);try{d.v=Un(u)}catch{}return d});return new Proxy(n,{defineProperty(l,c,u){(!("value"in u)||u.configurable===!1||u.enumerable===!1||u.writable===!1)&&pp(),wa(r);var d=t.get(c);return d===void 0?a(()=>{var f=Ot(u.value);return t.set(c,f),f}):Ai(d,u.value,!0),!0},deleteProperty(l,c){wa(r);var u=t.get(c);return u===void 0&&c in l&&(u=o(c,Zi(l,c)),t.set(c,u)),u!==void 0&&(Ai(u,Yt),iu(r)),!0},get(l,c,u){if(c===Li)return n;var d=t.get(c),f=c in l;if(d===void 0&&(!f||Zi(l,c)?.writable)&&(d=a(()=>{var _=Un(f?l[c]:Yt),g=Ot(_);return g}),t.set(c,d)),d!==void 0){var m=W(d);return m===Yt?void 0:m}return Reflect.get(l,c,u)},getOwnPropertyDescriptor(l,c){this.has?.(l,c);var u=Reflect.getOwnPropertyDescriptor(l,c),d=t.get(c);if(d!==void 0){var f=W(d);if(f===Yt)return;if(u&&"value"in u)u.value=f;else return{enumerable:!0,configurable:!0,value:f,writable:!0}}return u},has(l,c){if(c===Li)return!0;var u=t.get(c),d=u===void 0&&Reflect.has(l,c);if(u!==void 0||(ft!==null||it!==null)&&(!d||Zi(l,c)?.writable)){u===void 0&&(u=a(()=>{var m=d?Un(l[c]):Yt,_=Ot(m);return _}),t.set(c,u));var f=W(u);return f!==Yt}return d},set(l,c,u,d){wa(r);var f=t.get(c),m=c in l;if(i&&c==="length")for(var _=u;_<mo(f);_+=1){var g=t.get(_+"");g===void 0&&_ in l&&(g=o(_+"",Zi(l,_)),t.set(_+"",g)),g!==void 0&&Ai(g,Yt)}var p=Zi(l,c);if(f===void 0)(!m||p?.writable)&&(f=o(c,p),Ai(f,Un(u)),t.set(c,f));else{m=mo(f)!==Yt;var h=a(()=>Un(u));Ai(f,h)}if(p?.set&&p.set.call(d,u),!m){if(i&&typeof c=="string"){var E=t.get("length"),v=Number(c);Number.isInteger(v)&&v>=mo(E)&&Ai(E,v+1)}iu(r)}return!0},ownKeys(l){W(r);var c=Reflect.ownKeys(l).filter(f=>{var m=t.get(f);return m===void 0||ru(m)!==Yt});for(var[u,d]of t)ru(d)!==Yt&&!(u in l)&&c.push(u);return c},setPrototypeOf(){mp()}})}function su(n){try{if(n!==null&&typeof n=="object"&&Li in n)return n[Li]}catch{}return n}function Qd(n,e){return Object.is(su(n),su(e))}var ul,eh=qd,th=qd;function Fp(){if(ul===void 0){ul=window;var n=Element.prototype,e=Node.prototype,t=Text.prototype;eh=Zi(e,"firstChild").get,th=Zi(e,"nextSibling").get,Jc(n)&&(n[nl]=void 0,n[Hd]=null,n[il]=void 0,n.__e=void 0),Jc(t)&&(t[rl]=void 0)}}function ws(){return document.createTextNode("")}function Ts(n){return eh.call(n)}function ks(n){return th.call(n)}function Fe(n,e){return Ts(n)}function cn(n,e=!1){{var t=Ts(n);return Bp(t)&&lh(t)===""?ks(t):t}}function Ee(n,e=!1){return Ts(n)}function X(n,e=1,t=!1){let i=n;for(;e--;)i=ks(i);return i}function Op(n){n.textContent=""}function nh(){if(Di===null)return!1;var n=ft.f;return(n&ki)!==0}function kp(n,e,t){return t?document.createElement(n,{is:t}):document.createElement(n)}function dl(){return document.createDocumentFragment()}function ih(n,e,t=""){if(e.startsWith("xlink:")){n.setAttributeNS("http://www.w3.org/1999/xlink",e,t);return}return n.setAttribute(e,t)}function Bp(n){return n instanceof Comment}function rh(n){return n.nodeName}function sh(n){return n.lastChild}function ah(n){return n.parentNode}function Wr(n,e){return n.appendChild(e)}function to(n,e){n.before(e)}function oh(n){n.remove()}function zp(n,e){return n.removeChild(e)}function Hp(n,e){n.nodeValue=e}function lh(n){return n.nodeValue}function Vp(n,e){n.value=e??""}function Gp(n,e){return n.getAttribute(e)}function no(n,e){n.removeAttribute(e)}function Wp(n,e){return n.hasAttribute(e)}function Xp(n,e){n.innerHTML=e}function qp(n,e){return document.importNode(n,e)}function ch(n,e,t,i){n.addEventListener(e,t,i)}function jp(n,e,t,i){n.removeEventListener(e,t,i)}function Yp(n,e,t,i){n.style.setProperty(e,t,i)}function $p(n,e){n.style.removeProperty(e)}function Kp(n,e){n.style.cssText=e}function Zp(n,e,t){n.classList.toggle(e,t)}function Jp(n){var e=ft;if(e===null)return n;if(!(e.f&ki)&&!(e.f&or))throw n;io(n,e)}function io(n,e){if(n===Gd)throw n;if(!(e!==null&&e.f&Nt)){for(;e!==null;){if(e.f&Bd&&!(e.f&(Nt|ys))){if(!(e.f&ki))throw n;try{e.b.error(n);return}catch(t){n=t}}e=e.parent}throw n}}function uh(n){ft===null&&(it===null&&hp(),dp()),pi&&up()}function Qp(n,e){var t=e.last;t===null?e.last=e.first=n:(t.next=n,n.prev=t,e.last=n)}function fi(n,e){var t=ft;t!==null&&t.f&Gt&&(n|=Gt);var i={ctx:yt,deps:null,dv:null,edges:null,nodes:null,f:n|It|kt,first:null,fn:e,last:null,next:null,parent:t,b:t&&t.b,prev:null,teardown:null,wv:0,ac:null,r:$d},r=i;if(n&or)xs!==null?xs.push(i):Zn.ensure().schedule(i,It);else if(e!==null){try{Cs(i)}catch(a){throw On(i),a}r.edges===null&&r.teardown===null&&r.nodes===null&&r.first===r.last&&!(r.f&Is)&&(r=r.first,n&Fn&&n&Vr&&r!==null&&(r.f|=Vr))}if(r!==null&&(r.parent=t,t!==null&&Qp(r,t),it!==null&&it.f&tt&&!(n&xn))){var s=it;(s.effects??=[]).push(r)}return i}function em(){return it!==null&&!In}function dh(n){const e=fi(Ja,null);return en(e,Mn),e.teardown=n,e}function za(n){uh();var e=ft.f,t=!it&&(e&tn)!==0&&yt!==null&&!yt.i;if(t){var i=yt;(i.e??=[]).push(n)}else return hh(n)}function hh(n){return fi(or,n)}function tm(n){return uh(),fi(Ja,n)}function nm(n){Zn.ensure();const e=fi(xn|Is,n);return(t={})=>new Promise(i=>{t.outro?Xr(e,()=>{On(e),i(void 0)}):(On(e),i(void 0))})}function fh(n){return fi(or,n)}function ph(n,e=0){return fi(Ja|e,n)}function qe(n,e=[],t=[],i=[]){yp(i,e,t,r=>{fi(Ja,()=>{n(...r.map(W))})})}function mc(n,e=0){var t=fi(Fn|e,n);return t}function Ii(n){return fi(tn|Is,n)}function mh(n){var e=n.teardown;if(e!==null){n.teardown=null;const t=pi,i=ro,r=wt,s=it;ou(!0),Jn(null);try{e.call(null)}catch(a){io(a,n.parent)}finally{ou(t,i),sl(r),Jn(s)}}}function _c(n,e=!1){var t=n.first;for(n.first=n.last=null;t!==null;){var i=t.next;t.f&xn?_h(t):On(t,e),t=i}}function im(n){for(var e=n.first;e!==null;){var t=e.next;e.f&xn?(gc(e),_h(e)):e.f&tn||On(e),e=t}}function _h(n){n.parent=n.prev=n.next=null,Ap(n)}function On(n,e=!0){var t=!1;try{(e||n.f&Kf)&&n.nodes!==null&&n.nodes.end!==null&&(rm(n.nodes.start,n.nodes.end),t=!0),n.f|=ys,_c(n,e&&!t),yc(n);var i=n.nodes&&n.nodes.t;if(i!==null)for(const s of i)s.stop();mh(n)}finally{}n.f^=ys,n.f|=Nt;var r=n.parent;r!==null&&r.first!==null&&gc(n),n.next=n.prev=n.teardown=n.ctx=n.deps=n.dv=n.edges=n.fn=n.nodes=n.ac=n.b=n.r=null}function rm(n,e){for(;n!==null;){var t=n===e?null:ks(n);oh(n),n=t}}function gc(n){var e=n.parent,t=n.prev,i=n.next;t!==null&&(t.next=i),i!==null&&(i.prev=t),e!==null&&(e.first===n&&(e.first=i),e.last===n&&(e.last=t))}function Xr(n,e,t=!0){var i=[];n.f|=dc,gh(n,i,!0);var r=()=>{t&&On(n),e&&e()},s=i.length;if(s>0){var a=wt,o=()=>{if(!--s){var c=wt;try{a&&(a.derived_cache.clear(),sl(a)),r()}finally{a&&sl(c)}}};for(var l of i)l.out(o)}else r()}function gh(n,e,t){if(!(n.f&Gt)){n.f^=Gt;var i=n.nodes&&n.nodes.t;if(i!==null)for(const o of i)(o.is_global||t)&&e.push(o);for(var r=n.first;r!==null;){var s=r.next;if(!(r.f&xn)){var a=(r.f&Vr)!==0||(r.f&tn)!==0&&(n.f&Fn)!==0;gh(r,e,a?t:!1)}r=s}}}function Ha(n){n.f&=~dc,vh(n,!0)}function vh(n,e){if(!(n.f&dc)&&n.f&Gt){n.f^=Gt;var t=jd;(!(n.f&Mn)||t)&&Zn.ensure().schedule(n,gn);for(var i=n.first;i!==null;){var r=i.next,s=(i.f&Vr)!==0||(i.f&tn)!==0;vh(i,s?e:!1),i=r}var a=n.nodes&&n.nodes.t;if(a!==null)for(const o of a)(o.is_global||e)&&o.in()}}function xh(n,e){if(n.nodes)try{for(var t=n.nodes.start,i=n.nodes.end;t!==null;){var r=t===i?null:ks(t);Wr(e,t),t=r}}finally{}}let au=!1;function sm(){au||(au=!0,ch(document,"reset",n=>{Promise.resolve().then(()=>{if(!n.defaultPrevented)for(const e of n.target.elements)e[Ea]?.()})},{capture:!0}))}function Mh(n){var e=it,t=ft;Jn(null),Bi(null);try{return n()}finally{Jn(e),Bi(t)}}function Sh(n,e,t,i=t){n.addEventListener(e,()=>Mh(t));const r=n[Ea];r?n[Ea]=()=>{r(),i(!0)}:n[Ea]=()=>i(!0),sm()}let pi=!1,ro=0;function ou(n,e=As){pi=n,ro=e}let yh={v:void 0,wv:0,e:!1,assigned:!1},it=null,In=!1;function Jn(n){it=n}let ft=null;function Bi(n){ft=n}let qn=null;function Eh(n){it!==null&&(it.f&Gr||it.f&tt)&&(qn??=new Set).add(n)}let Tt=null,hn=0,Ir=null,_n=null;function am(n){_n=n}let As=1,nr=0,sr=nr;function lu(n){sr=n}let jn=0,bn=null,Rs=0;function vc(){jn!==0&&(bn?.clear(),Rs++)}function om(){jn=0,bn=null}function lm(n){if(bn!==null){var e=bn.get(n);if(e&&e.entry.wv===e.wv)return e.entry}}function cm(n,e,t){bn!==null&&t===Rs&&bn.set(n,{entry:e,wv:e.wv})}function xc(n=!1){return n||vc(),++As}function bh(n){return mt===null?(Es(n),n.wv):n.f&tt?Oa(n).wv:(mt.get(n)??n).wv}function Va(n,e){if(n!==null){jn!==0&&mt!==null&&(jn+=e.length,jn>1e5&&(bn??=new Map));for(var t=0;t<e.length;t++)if(bh(n[t])!==e[t])return!1}return!0}function Mc(n,e,t=null){if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];if(!(r.f&tt)){if(bh(r)>e)return!0;continue}var s=r;if(mt===null?Es(r):s=Oa(r),s.wv>e){var a=s===r?(r.f&Tn)!==0:!("dv"in s);if(a)return!0;if(t===null)t=new Set;else if(t.has(s))continue;if(Mc(s.deps,e,t))return!0;t.add(s)}}return!1}function wh(n){return(n.f&(Fn|Pi))!==0&&Wt?.get_record(n)||n}function Sc(n){var e=n.f;if(!(e&(It|gn)))return!1;if(e&Tn){if(Mc(n.deps,n.wv))return!0}else{if(e&It)return!0;var t=wh(n),i=t.deps,r=t.dv;if(r===null)return!0;if(mt===null){var s=jn!==0,a=Rs;if(s&&(jn+=r.length,jn>1e5&&(bn??=new Map,!(e&kt)&&bn.get(n)===null)))return!1;for(var o=0,l=r.length;o<l;o++){var c=i[o];if(Es(c),c.wv!==r[o])return!0}s&&(e&(kt|tt))===tt&&a===Rs&&bn?.set(n,null)}else if(!Va(i,r))return!0}return e&kt&&en(n,Mn),!1}function Th(n,e,t){var i=n.reactions;if(i!==null&&!(qn!==null&&qn.has(n)))for(var r=t===void 0?It:gn,s=0;s<i.length;s++){var a=i[s];if(a.f&tt){var o=a;if(t??=new Set,t.has(o))continue;t.add(o),Th(o,e,t)}else e===a&&Zn.ensure().schedule(e,r)}}let Rr=null;function cu({deps:n,dv:e}){return e===null||e.some((t,i)=>n[i].wv!==t)}function um(n){return!(n&Pi)&&(n&(Fn|ki))!==(Fn|ki)?!1:Wt!==null&&Wt===vt}function Ah(n){var e=Tt,t=hn,i=Ir,r=_n,s=it,a=qn,o=yt,l=In,c=sr,u=n.f;Tt=null,hn=0,Ir=null,_n=null,it=u&(tn|xn)?null:n,qn=null,Fa(n.ctx),In=!1,sr=++nr;var d=Rr;Rr=null;try{n.f|=Gr;var f=n.fn,m=f();if(n.f|=ki,uu(n,u,m,!1),Os()&&_n!==null&&!In&&(Tt!==null||hn>0)&&!(n.f&(tt|gn|It)))for(var _=0;_<_n.length;_++)Th(_n[_],n);if(s!==null&&s!==n){if(nr++,s.deps!==null)for(let p=0;p<t;p+=1)s.deps[p].rv=nr;if(e!==null)for(const p of e)p.rv=nr;_n!==null&&(r===null?r=_n:r.push(..._n))}return m}catch(p){var g=p;try{g=Jp(p)}finally{uu(n,u,g,g===p)}return g}finally{Rr?.signal,n.f^=Gr,Tt=e,hn=t,Ir=i,_n=r,it=s,qn=a,Fa(o),In=l,sr=c,Rr=d}}function uu(n,e,t,i){var r=n.deps,s=hn+(Tt===null?0:Tt.length),a=n.dv;if(!(n.f&Nt)){if(e&tt&&pi){for(var o=0,l=0;l<s;l++){var c=l<hn?r[l]:Tt[l-hn];o=Math.max(o,Nh(c))}yh={v:t,wv:o,e:i,assigned:(e&Tn)!==0};return}if(e&tt&&mt===null&&Ui!==null&&Ui.next!==null&&Ch(n,e),Tt===null&&mt===null&&a!==null&&s===r?.length&&n.edges===r&&!(e&(Fn|Pi))){for(var u=0;u<s;u++)a[u]=r[u].wv;a.length!==s&&(a.length=s),e&tt&&Rh(n,t,i);return}dm(n,e,s,t,i)}}function Rh(n,e,t){var i=n.f&~Tn;(t||i&fn||!n.equals(e))&&(n.v=e,n.wv=xc(!0),i=t?i|fn:i&~fn),n.f=i,Fs(n)}function dm(n,e,t,i,r){var s=um(e);if(mt!==null&&e&tt){var a=mt.get(n);a!==void 0&&a.wv!==n.wv&&(s=!0)}var o=n.deps,l=o;(Tt!==null||hn!==o?.length)&&(l=hn===0?Tt:o.slice(0,hn).concat(Tt??[]));for(var c=!s&&mt===null&&n.dv!==null?n.dv:[],u=0;u<t;u++){var d=l[u];c[u]=hm(d),mt!==null&&e&tt&&(c[u]!==d.wv||(d.f&(tt|Mn))===tt)&&(s=!0)}c.length!==t&&(c.length=t),!s&&mt!==null&&e&tt&&Ch(n,e);var f=s||Dh(n),m=em()&&(n.f&kt)!==0,_=n.edges;if(s&&_!==null){if(Tt!==null){n.edges=_=_.slice();for(d of Tt)es.call(_,d)||(_.push(d),m&&(d.reactions??=[]).push(n))}}else if(!f&&_===o){if(_!==null)for(u=hn;u<_.length;u++)Ga(n,_[u]);if(m&&Tt!==null)for(d of Tt)(d.reactions??=[]).push(n);n.edges=l}else{var g=new Set(l);if(f)for(var p=Ui;p!==null;p=p.next)for(d of p.records?.get(n)?.deps??[])g.add(d);var h=f?Array.from(g):l;for(d of _??[])g.delete(d)||Ga(n,d);if(m)for(d of g)(d.reactions??=[]).push(n);n.edges=h}if(s){var E=Wt;(E.records??=new Map).set(n,e&tt?{deps:l,dv:c,v:i,e:r,wv:fm(n,E,i,r),ac:Rr}:{deps:l,dv:c,ac:Rr})}else n.deps=l,n.dv=c,e&tt&&(Rh(n,i,r),Wt?.records?.delete(n))}function Ch(n,e){var t=n.dv;if(!(t===null||t.length===0||e&Tn))for(var i,r=Ui;r!==null;r=r.next)r!==Wt&&!r.records?.has(n)&&(i??={deps:n.deps,dv:t.slice(),v:n.v,wv:n.wv,e:(e&fn)!==0},(r.records??=new Map).set(n,i))}function hm(n){if(mt===null)return n.wv;if(n.f&tt){var e=tr,t=e.get(n);return t!==void 0?t.wv:Ir?.get(n)??-1}return(mt.get(n)??n).wv}function fm(n,e,t,i){if(!i){var r=e.get_record(n);if(r!==void 0&&!r.e&&n.equals.call(r,t))return r.wv;if(!(n.f&fn)&&n.equals(t))return n.wv}return xc(!0)}function Ph(n,e){if(n.deps=e.deps,n.dv=n.f&tt?e.dv.slice():e.dv,n.f&tt){var t=n;t.v=e.v,t.wv=e.wv,t.f=(e.e?t.f|fn:t.f&~fn)&~Tn,Fs(t)}n.ac=e.ac??null,e.ac=null}function Dh(n){for(var e=Ui;e!==null;e=e.next)if(e.records?.has(n))return!0;return!1}function pm(n){var e=n.edges,t=n.deps;if(!(e===t||Dh(n))){for(var i of e)(t===null||!es.call(t,i))&&Ga(n,i);n.edges=t}}function Lh(n,e){var t=n.reactions??=[];es.call(t,e)||t.push(e)}function Ga(n,e){let t=e.reactions;if(t!==null){var i=Gf.call(t,n);if(i!==-1){var r=t.length-1;r===0?t=e.reactions=null:(t[i]=t[r],t.pop())}}if(t===null&&e.f&tt&&(Tt===null||!es.call(Tt,e))){var s=e;s.f&kt&&(s.f^=kt,tr?.delete(s)),s.v!==Yt&&Fs(s),wp(s),yc(s)}}function yc(n){var e=n.edges;if(e!==null)for(var t=0;t<e.length;t++)Ga(n,e[t])}function Cs(n){var e=n.f;if(!(e&Nt)){en(n,Mn);var t=ft;ft=n;try{if(e&(Fn|$f)?im(n):_c(n),mh(n),n.f&Nt)return;var i=Ah(n);n.teardown=typeof i=="function"?i:null,e&(tn|xn)||(n.wv=As);var r;Fd&&vp&&n.f&It&&n.edges}finally{ft=t}}}async function mm(){await Promise.resolve(),Cp()}function W(n){var e=n.f,t=(e&tt)!==0,i=!1,r=null;if(it!==null&&!In){var s=ft!==null&&(ft.f&Nt)!==0;if(!s&&(qn===null||!qn.has(n))){i=t&&(n.f&kt)===0&&(it.f&kt)!==0;var a=it.deps;if(it.f&Gr)n.rv<nr&&(n.rv=nr,Tt===null&&a!==null&&a[hn]===n?hn++:Tt===null?Tt=[n]:Tt.push(n));else{r=it;var o=it.edges;(o===null||!es.call(o,n))&&(it.edges=o===null?[n]:[...o,n]),Lh(n,it)}}}if(pi){var l=Ih(n);if(l!==void 0){if(l.e)throw l.v;return l.v}}var c;if(t){var u=n,d=(u.f&ki)===0;if(i&&(u.f|=kt),!(e&kt)&&!d&&jn===0){jn=1;try{mt===null?Es(u):c=Oa(u)}finally{om()}}else mt===null?Es(u):c=Oa(u);if(c!==void 0&&!(u.f&kt)&&it!==null&&!In&&it.f&Gr){var f=(Ir??=new Map).get(u);Ir.set(u,f===void 0||f===c.wv?c.wv:-1)}i&&!d&&(Zd(u),Uh(u))}else mt!==null&&(c=mt.get(n));if(r!==null&&_m(r,n,c===void 0?n.wv:c.wv),c!==void 0&&c!==n){if(c.e)throw c.v;return c.v}if(n.f&fn)throw n.v;return n.v}function _m(n,e,t){var i=wh(n),r=i.deps;i.dv!==null&&(r===null||!es.call(r,e))&&(i.deps=r===null?[e]:[...r,e],i.dv.push(t))}function Uh(n){if(n.f|=kt,n.edges!==null)for(const e of n.edges)Lh(e,n),e.f&tt&&!(e.f&kt)&&(Zd(e),Uh(e))}function Ih(n){var e=n.wv>ro?void 0:wt?.reverted_values.get(n);if(!(n.f&tt))return e;var t=n,i=(wt??ka()).derived_cache,r=i.get(t);if(r!==void 0)return r;var s=e??mt?.get(t),a=s===void 0?(t.f&Tn)!==0:s.assigned,o=s===void 0&&!a?t.dv:null,l=t.deps??[],c=a||o!==null,u=o?.length??l.length;s??={v:t.v,wv:t.wv,e:(t.f&fn)!==0,assigned:(t.f&Tn)!==0};for(var d=0;c&&d<u;d++){var f=Nh(l[d]);c=o===null?f<=s.wv:f===o[d]}return c?r=s:(eo(t),r=yh,s.wv<r.wv&&!s.e&&!r.e&&t.equals.call(s,r.v)&&(r.wv=s.wv)),i.set(t,r),r}function Nh(n){return(Ih(n)??mt?.get(n)??n).wv}function Bs(n){var e=In;try{return In=!0,n()}finally{In=e}}function gm(n){if(!(typeof n!="object"||!n||n instanceof EventTarget)){if(Li in n)hl(n);else if(!Array.isArray(n))for(let e in n){const t=n[e];typeof t=="object"&&t&&Li in t&&hl(t)}}}function hl(n,e=new Set){if(typeof n=="object"&&n!==null&&!(n instanceof EventTarget)&&!e.has(n)){e.add(n),n instanceof Date&&n.getTime();for(let i in n)try{hl(n[i],e)}catch{}const t=uc(n);if(t!==Object.prototype&&t!==Array.prototype&&t!==Map.prototype&&t!==Set.prototype&&t!==Date.prototype){const i=kd(t);for(let r in i){const s=i[r].get;if(s)try{s.call(n)}catch{}}}}}const vm=["touchstart","touchmove"];function xm(n){return vm.includes(n)}const ps=Symbol("events"),Ta=Symbol("propagation stopped at"),Fh=new Set,fl=new Set;function Mm(n,e,t,i={}){function r(...s){var a=s[0];if(i.capture||pl.call(e,a),i.capture||a[Ta]!==e)return Mh(()=>t?.call(this,a))}return ch(e,n,r,i),r}function Oh(n,e,t,i,r){var s={capture:i,passive:r},a=Mm(n,e,t,s);(e===document.body||e===window||e===document||e instanceof HTMLMediaElement)&&dh(()=>{jp(e,n,a,s)})}function Pe(n,e,t){(e[ps]??={})[n]=t}function mi(n){for(var e=0;e<n.length;e++)Fh.add(n[e]);for(var t of fl)t(n)}const js=new Map;function Sm(n){var e=new Set,t=i=>{for(var r=0;r<i.length;r++){var s=i[r];if(!e.has(s)){e.add(s);var a=xm(s);for(const c of[n,document]){var o=js.get(c);o===void 0&&(o=new Map,js.set(c,o));var l=o.get(s);l===void 0?(c.addEventListener(s,pl,{passive:a}),o.set(s,1)):o.set(s,l+1)}}}};return t(Za(Fh)),fl.add(t),()=>{for(var i of e)for(const a of[n,document]){var r=js.get(a),s=r.get(i);--s==0?(a.removeEventListener(i,pl),r.delete(i),r.size===0&&js.delete(a)):r.set(i,s)}fl.delete(t)}}let _o=null,go=!1;function pl(n){var e=this,t=n.cancelBubble;if(!(t&&n[Ta]===e)){t||delete n[Ta];var i=e.ownerDocument,r=n.type,s=n.composedPath?.()||[],a=s[0]||n.target;_o=n,go||(go=!0,setTimeout(()=>{go=!1,_o=null}));var o=0,l=_o===n&&n[ps];if(l){var c=s.indexOf(l);if(c!==-1&&(e===document||e===window)){n[ps]=e;return}var u=s.indexOf(e);if(u===-1)return;c<=u&&(o=c)}if(a=s[o]||n.target,a!==e){Od(n,"currentTarget",{configurable:!0,get(){return a||i}});var d=it,f=ft;Jn(null),Bi(null);try{for(var m,_=[];a!==null&&a!==e;){try{var g=a[ps]?.[r];g!=null&&(!a.disabled||n.target===a)&&g.call(a,n)}catch(p){m?_.push(p):m=p}if(n.cancelBubble){t||(n[Ta]=e);break}o++,a=o<s.length?s[o]:null}if(m){for(let p of _)queueMicrotask(()=>{throw p});throw m}}finally{a=null,n[ps]=e,delete n.currentTarget,Jn(d),Bi(f)}}}}const ym=globalThis?.window?.trustedTypes&&globalThis.window.trustedTypes.createPolicy("svelte-trusted-html",{createHTML:n=>n});function Em(n){return ym?.createHTML(n)??n}function bm(n){var e=kp("template");return Xp(e,Em(n.replaceAll("<!>","<!---->"))),e.content}function du(n,e){var t=ft;t.nodes===null&&(t.nodes={start:n,end:e,a:null,t:null})}function He(n,e){var t=(e&np)!==0,i,r=!n.startsWith("<!>");return()=>{i===void 0&&(i=bm(r?n:"<!>"+n),t||(i=Ts(i)));var s=qp(i,!0);if(t){var a=Ts(s),o=sh(s);du(a,o)}else du(s,s);return s}}function Be(n,e){n!==null&&to(n,e)}var wm=Vr|Is;class Tm{parent;is_pending=!1;transform_error;#n;#o=null;#e;#i;#r;#s=null;#t=null;#a=null;#c=null;local_pending_count=0;#w=!1;#u=[];effect_pending=null;effect_pending_subscriber=null;constructor(e,t,i,r){this.#n=e,this.#e=t,this.#i=s=>{var a=ft;a.b=this,a.f|=Bd,i(s)},this.parent=ft.b,this.transform_error=r??this.parent?.transform_error??(s=>s),this.#r=mc(()=>{this.#_()},wm)}#p(){try{this.#s=Ii(()=>this.#i(this.#n))}catch(e){this.error(e)}}#h(e){const t=this.#e.failed,{reset:i,invoke_onerror:r}=this.#m(e);fc(r),t&&(this.#a=Ii(()=>{t(this.#n,()=>e,()=>i)}))}#m(e){var t=!1,i=!1;const r=()=>{if(!this.#d()){if(t){ap();return}t=!0,i&&gp(),this.#a!==null&&Xr(this.#a,()=>{this.#a=null}),this.#g(()=>{this.#_()})}};return{reset:r,invoke_onerror:()=>{if(!this.#d())try{i=!0,this.#e.onerror?.(e,r),i=!1}catch(a){io(a,this.#r&&this.#r.parent)}}}}#d(){return(this.#r.f&(Nt|ys))!==0}#M(){this.#e.pending}#_(){try{this.local_pending_count=0,this.#s=Ii(()=>{this.#i(this.#n)});const i=jd?this.#e.pending:void 0;var e=Zn.ensure(),t;i&&this.is_ready(e)}catch(i){this.error(i)}}defer_effect(e){this.#u.push(e)}#g(e){var t=ft,i=it,r=yt;Bi(this.#r),Jn(this.#r),Fa(this.#r.ctx);try{return Zn.ensure(),e()}finally{Bi(t),Jn(i),Fa(r)}}is_ready(e){return e.is_boundary_ready(this.#s)}reveal(){if(this.is_pending=!1,this.#t&&Xr(this.#t,()=>{this.#t=null}),this.#c)try{to(this.#n,this.#c),this.#c=null}finally{}}queue_effects(e){for(const t of this.#u)en(t,It),e.push(t);this.#u.length=0}update_effect_pending(e){}error(e){throw e}#S(e){}}function ye(n,e){var t=e==null?"":typeof e=="object"?`${e}`:e;t!==(n[rl]??=lh(n))&&(n[rl]=t,Hp(n,`${t}`))}function Am(n,e){return Rm(n,e)}function Rm(n,e){return Cm(n,e)}function Cm(n,{target:e,anchor:t,props:i={},events:r,context:s,intro:a=!0,transformError:o,renderer:l}){var c=void 0,u=nm(()=>{var d=t??Wr(e,ws());new Tm(d,{pending:()=>{}},m=>{kn({});var _=yt;s&&(_.c=s),r&&(i.$$events=r),c=n(m,i)||pc(),Bn()},o);var f=l?null:Sm(e);return()=>{if(f?.(),d!==t){var m=ah(d);m&&zp(m,d)}}});return Pm.set(c,u),c}let Pm=new WeakMap;class Dm{anchor;#n=new Map;#o=new Map;#e=new Map;#i=new Set;#r=!0;#s=null;constructor(e,t=!0){this.anchor=e,this.#r=t,this.#s=$d}#t=e=>{if(this.#n.has(e))try{var t=this.#n.get(e),i=this.#o.get(t);if(i)Ha(i),this.#i.delete(t);else{var r=this.#e.get(t);r&&(Ha(r.effect),this.#o.set(t,r.effect),this.#e.delete(t),oh(sh(r.fragment)),to(this.anchor,r.fragment),i=r.effect,i.f&=~$t)}this.#a(e);for(const[s,a]of this.#o){if(s===t||this.#i.has(s))continue;const o=()=>{if(Array.from(this.#n.values()).includes(s)){var c=dl();xh(a,c),Wr(c,ws()),this.#e.set(s,{effect:a,fragment:c})}else On(a);this.#i.delete(s),this.#o.delete(s)};this.#r||!i?(this.#i.add(s),Xr(a,o,!1)):o()}}finally{}};#a=e=>{for(const i of this.#n.keys())(i===e||!i.linked)&&this.#n.delete(i);const t=Array.from(this.#n.values());for(const[i,r]of this.#e)t.includes(i)||(On(r.effect),this.#e.delete(i))};ensure(e,t){var i=vt,r=nh();if(t&&!this.#o.has(e)&&!this.#e.has(e))if(r){var s=dl(),a=ws();Wr(s,a);var o=Ii(()=>t(a));o.f|=$t,i.unskip_new_effect(o),this.#e.set(e,{effect:o,fragment:s})}else this.#o.set(e,Ii(()=>t(this.anchor)));if(this.#n.set(i,e),r){for(const[c,u]of this.#o)c===e?i.unskip_effect(u):i.skip_effect(u);for(const[c,u]of this.#e)c===e?i.unskip_effect(u.effect):i.skip_effect(u.effect);i.oncommit(this.#t),i.ondiscard(this.#a)}else if(this.#t(i),i!==null&&i.has_skipped_branches){var l=this.#o.get(e);l!==void 0&&i.unskip_effect(l)}}}function pt(n,e,t=!1){var i=new Dm(n),r=t?Vr:0;function s(a,o){i.ensure(a,o)}mc(()=>{var a=!1;e((o,l=0)=>{a=!0,s(l,o)}),a||s(-1,null)},r)}function kh(n){var e,t,i="";if(typeof n=="string"||typeof n=="number")i+=n;else if(typeof n=="object")if(Array.isArray(n)){var r=n.length;for(e=0;e<r;e++)n[e]&&(t=kh(n[e]))&&(i&&(i+=" "),i+=t)}else for(t in n)n[t]&&(i&&(i+=" "),i+=t);return i}function Lm(){for(var n,e,t=0,i="",r=arguments.length;t<r;t++)(n=arguments[t])&&(e=kh(n))&&(i&&(i+=" "),i+=e);return i}function Um(n){return typeof n=="object"?Lm(n):n??""}const hu=[...` 	
\r\f \v\uFEFF`];function Im(n,e,t){var i=n==null?"":""+n;if(e&&(i=i?i+" "+e:e),t){for(var r of Object.keys(t))if(t[r])i=i?i+" "+r:r;else if(i.length)for(var s=r.length,a=0;(a=i.indexOf(r,a))>=0;){var o=a+s;(a===0||hu.includes(i[a-1]))&&(o===i.length||hu.includes(i[o]))?i=(a===0?"":i.substring(0,a))+i.substring(o+1):a=o}}return i===""?null:i}function fu(n,e=!1){var t=e?" !important;":";",i="";for(var r of Object.keys(n)){var s=n[r];s!=null&&s!==""&&(i+=" "+r+": "+s+t)}return i}function Nm(n,e){if(e){var t="",i,r;return Array.isArray(e)?(i=e[0],r=e[1]):i=e,i&&(t+=fu(i)),r&&(t+=fu(r,!0)),t=t.trim(),t===""?null:t}return String(n)}function Ec(n,e){return e}function Fm(n,e,t){for(var i=[],r=e.length,s,a=0;a<r;a++){let u=e[a];Xr(u,()=>{if(s){if(s.pending.delete(u),s.done.add(u),s.pending.size===0){var d=n.outrogroups;ml(n,Za(s.done)),d.delete(s),d.size===0&&(n.outrogroups=null)}}else i.push(u)},!1)}if(i.length===r){var o=t!==null&&n.pending.size===0;if(o){var l=t,c=ah(l);Op(c),Wr(c,l),n.items.clear()}ml(n,e,!o)}else{s={pending:new Set(e),done:new Set(i)};for(const u of i)s.pending.delete(u);(n.outrogroups??=new Set).add(s)}}function Bh(n){var e=new Set;for(const t of n.pending.values())for(const i of t)e.add(n.items.get(i).e);return e}function ml(n,e,t=!0){for(var i=n.pending.size>0?Bh(n):void 0,r=0;r<e.length;r++){var s=e[r];if(i?.has(s)){s.f|=$t;const a=dl();xh(s,a),s!==n.effect.last&&(Ln(n,s.prev,s.next),Ln(n,n.effect.last,s),Ln(n,s,null))}else On(e[r],t)}}function Om(n,e){if(n.outrogroups!==null){for(const t of n.outrogroups)if(t.pending.has(e)||t.done.has(e))return!0}return!1}var pu=new WeakMap,mu={};function _u(){var n=pu.get(mu);if(n)return n;var e=ws();return pu.set(mu,e),e}function wn(n,e,t,i,r,s=null){var a=n,o=new Map,l=(e&Vd)!==0;if(l){var c=n;a=Wr(c,ws())}var u=null,d=Kd(()=>{var v=t();return Ka(v)?v:v==null?[]:Za(v)}),f=new Map,m=!0;function _(v){if(!(E.effect.f&Nt)){try{E.pending.delete(v);var x=W(d);E.fallback=u,km(E,x,a,e,i),u!==null&&(x.length===0?u.f&$t?(u.f^=$t,ms(u,null,a)):Ha(u):Xr(u,()=>{u=null}))}finally{}p()}}function g(v){E.pending.delete(v),E.effect.f&Nt||p()}function p(){for(var v,x=E.effect.last;x!==null;){var U=x.prev;if(x.f&tn&&x!==u){if(!(x.f&$t))break;v??=Bh(E),!v.has(x)&&!Om(E,x)&&On(x)}x=U}}var h=mc(()=>{for(var v=W(d),x=v.length,U=new Set,C=vt,R=nh(),P=0;P<x;P+=1){var b=v[P],S=i(b,P),T=m?null:o.get(S);T?(T.v&&cl(T.v,b),T.i&&cl(T.i,P),R&&C.unskip_effect(T.e)):(T=Bm(o,m?a:_u(),b,S,P,r,e,t),m||(T.e.f|=$t,R&&C.unskip_new_effect(T.e)),o.set(S,T)),U.add(S)}if(x===0&&s&&!u&&(m?u=Ii(()=>s(a)):(u=Ii(()=>s(_u())),u.f|=$t,R&&C.unskip_new_effect(u))),R&&u!==null&&(x===0?C.unskip_effect(u):C.skip_effect(u)),x>U.size&&cp(),!m){if(f.set(C,U),R){for(const[k,K]of o)U.has(k)||C.skip_effect(K.e);C.oncommit(_),C.ondiscard(g)}else if(_(C),C!==null&&C.has_skipped_branches){for(const k of U){var V=o.get(k);V!==void 0&&C.unskip_effect(V.e)}x===0&&u!==null&&C.unskip_effect(u)}}W(d)}),E={effect:h,flags:e,items:o,pending:f,outrogroups:null,fallback:u};m=!1}function os(n){for(;n!==null&&!(n.f&tn);)n=n.next;return n}function km(n,e,t,i,r){var s=(i&ep)!==0,a=e.length,o=n.items,l=os(n.effect.first),c,u=null,d,f=[],m=[],_,g,p,h;if(s)for(h=0;h<a;h+=1)_=e[h],g=r(_,h),p=o.get(g).e,p.f&$t||(p.nodes?.a?.measure(),(d??=new Set).add(p));for(h=0;h<a;h+=1){if(_=e[h],g=r(_,h),p=o.get(g).e,n.outrogroups!==null)for(const T of n.outrogroups)T.pending.delete(p),T.done.delete(p);if(p.f&Gt&&(Ha(p),s&&(p.nodes?.a?.unfix(),(d??=new Set).delete(p))),p.f&$t)if(p.f^=$t,p===l)ms(p,null,t);else{var E=u?u.next:l;p===n.effect.last&&(n.effect.last=p.prev),p.prev&&(p.prev.next=p.next),p.next&&(p.next.prev=p.prev),Ln(n,u,p),Ln(n,p,E),ms(p,E,t),u=p,f=[],m=[],l=os(u.next);continue}if(p!==l){if(c!==void 0&&c.has(p)){if(f.length<m.length){var v=m[0],x;u=v.prev;var U=f[0],C=f[f.length-1];for(x=0;x<f.length;x+=1)ms(f[x],v,t);for(x=0;x<m.length;x+=1)c.delete(m[x]);Ln(n,U.prev,C.next),Ln(n,u,U),Ln(n,C,v),l=v,u=C,h-=1,f=[],m=[]}else c.delete(p),ms(p,l,t),Ln(n,p.prev,p.next),Ln(n,p,u===null?n.effect.first:u.next),Ln(n,u,p),u=p;continue}for(f=[],m=[];l!==null&&l!==p;)(c??=new Set).add(l),m.push(l),l=os(l.next);if(l===null)continue}p.f&$t||f.push(p),u=p,l=os(p.next)}if(n.outrogroups!==null){for(const T of n.outrogroups)T.pending.size===0&&(ml(n,Za(T.done)),n.outrogroups?.delete(T));n.outrogroups.size===0&&(n.outrogroups=null)}if(l!==null||c!==void 0){var R=[];if(c!==void 0)for(p of c)p.f&Gt||R.push(p);for(;l!==null;)!(l.f&Gt)&&l!==n.fallback&&R.push(l),l=os(l.next);var P=R.length;if(P>0){var b=i&Vd&&a===0?t:null;if(s){for(h=0;h<P;h+=1){var S=R[h].nodes?.a;S?.measure(),S?.capture_size()}for(h=0;h<P;h+=1)R[h].nodes?.a?.set_position();for(h=0;h<P;h+=1)R[h].nodes?.a?.set_transform()}Fm(n,R,b)}}s&&fc(()=>{if(d!==void 0)for(p of d)p.nodes?.a?.apply()})}function Bm(n,e,t,i,r,s,a,o){var l=a&Jf?a&tp?bs(t):Np(t,!1,!1):null,c=a&Qf?bs(r):null;return{v:l,i:c,e:Ii(()=>(s(e,l??t,c??r,o),()=>{n.delete(i)}))}}function ms(n,e,t){if(n.nodes)for(var i=n.nodes.start,r=n.nodes.end,s=e&&!(e.f&$t)?e.nodes.start:t;i!==null;){var a=ks(i);if(to(s,i),i===r)return;i=a}}function Ln(n,e,t){e===null?n.effect.first=t:e.next=t,t===null?n.effect.last=e:t.prev=e}function qr(n,e,t,i,r,s){var a=n[nl];if(a!==t||a===void 0||hc){var o=Im(t,i,s);o==null?no(n,"class"):n.className=o,n[nl]=t}else if(s&&r!==s)for(var l in s){var c=!!s[l];(r==null||c!==!!r[l])&&Zp(n,l,c)}return s}function vo(n,e={},t,i){for(var r in t){var s=t[r];e[r]!==s&&(t[r]==null?$p(n,r):Yp(n,r,s,i))}}function zm(n,e,t,i){var r=n[il];if(r!==e||hc){var s=Nm(e,i);s==null?no(n,"style"):Kp(n,s),n[il]=e}else i&&(Array.isArray(i)?(vo(n,t?.[0],i[0]),vo(n,t?.[1],i[1],"important")):vo(n,t,i));return i}function Hm(n,e){e?Wp(n,"selected")||ih(n,"selected",""):no(n,"selected")}function Vm(n,e){var t=n.__defaultValue,i=n.multiple,r=i?t??[]:null;if(!(i&&!Ka(r))){n.selectedIndex;for(var s of n.options){var a=Nr(s);Hm(s,i?r.includes(a):Qd(a,t))}}}function Ps(n,e,t=!1){if(n.multiple){if(e==null)return;if(!Ka(e))return sp();for(var i of n.options)i.selected=e.includes(Nr(i));return}for(i of n.options){var r=Nr(i);if(Qd(r,e)){i.selected=!0;return}}(!t||e!==void 0)&&(n.selectedIndex=-1)}function Ni(n){var e=new MutationObserver(t=>{t.every(Gm)||("__defaultValue"in n&&Vm(n),"__value"in n&&Ps(n,n.__value))});e.observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["value"]}),dh(()=>{e.disconnect()})}function Ms(n,e,t=e){var i=new WeakSet,r=!0;Sh(n,"change",s=>{var a=s?"[selected]":":checked",o;if(n.multiple)o=[].map.call(n.querySelectorAll(a),Nr);else{var l=n.querySelector(a)??n.querySelector("option:not([disabled])");o=l&&Nr(l)}t(o),n.__value=o,vt!==null&&i.add(vt)}),fh(()=>{var s=e();if(!(n===document.activeElement&&i.has(Wt))){if(Ps(n,s,r),r&&s===void 0){var a=n.querySelector(":checked");a!==null&&(s=Nr(a),t(s))}n.__value=s,r=!1}})}function Nr(n){return"__value"in n?n.__value:n.value}function Gm(n){if(n.target.closest("selectedcontent")!==null)return!0;if(n.type==="childList"){var e=[...n.addedNodes,...n.removedNodes];return e.length>0&&e.every(t=>t.nodeName==="SELECTEDCONTENT")}return!1}const Wm=Symbol("is custom element"),Xm=Symbol("is html");function Fr(n,e){var t=zh(n);t.value===(t.value=e??void 0)||typeof e=="string"&&n.value===e||Vp(n,e)}function Sn(n,e,t,i){var r=zh(n),s=r[e];s!==(r[e]=t)&&(t==null?no(n,e):typeof t!="string"&&qm(n).has(e)?n[e]=t:ih(n,e,t))}function zh(n){return n[Hd]??={[Wm]:rh(n).includes("-"),[Xm]:n.namespaceURI===ip}}var gu=new Map;function qm(n){var e=Gp(n,"is"),t=e||rh(n),i=gu.get(t);if(i)return i;i=new Set,(!customElements||!(e||t.includes("-"))||customElements.get(e||t.toLowerCase()))&&gu.set(t,i);for(var r,s=n,a=Element.prototype;a!==s;){r=kd(s);for(var o in r)r[o].set&&o!=="innerHTML"&&o!=="textContent"&&o!=="innerText"&&i.add(o);s=uc(s)}return i}function Ds(n,e,t=e){var i=new WeakSet;Sh(n,"input",async r=>{var s=r?n.defaultValue:n.value;if(s=xo(n)?Mo(s):s,t(s),vt!==null&&i.add(vt),await mm(),s!==(s=e())){var a=n.selectionStart,o=n.selectionEnd,l=n.value.length;if(n.value=s??"",o!==null){var c=n.value.length;a===o&&o===l&&c>l?(n.selectionStart=c,n.selectionEnd=c):(n.selectionStart=a,n.selectionEnd=Math.min(o,c))}}}),Bs(e)==null&&n.value&&(t(xo(n)?Mo(n.value):n.value),vt!==null&&i.add(vt)),ph(()=>{var r=e();n===document.activeElement&&i.has(Wt)||xo(n)&&r===Mo(n.value)||n.type==="date"&&!r&&!n.value||r!==n.value&&(n.value=r??"")})}function xo(n){var e=n.type;return e==="number"||e==="range"}function Mo(n){return n===""?null:+n}function So(n,e){return n===e||n?.[Li]===e}function Hh(n=pc(),e,t,i){var r=yt.r,s=ft;return fh(()=>{var a,o;return ph(()=>{a=o,o=[],Bs(()=>{So(t(...o),n)||(e(n,...o),a&&So(t(...a),n)&&e(null,...a))})}),()=>{let l=s;for(;l!==r&&l.parent!==null&&l.parent.f&ys;)l=l.parent;const c=()=>{o&&So(t(...o),n)&&e(null,...o)},u=l.teardown;l.teardown=()=>{c(),u?.()}}}),n}function Vh(n=!1){const e=yt,t=e.l.u;if(!t)return;let i=()=>gm(e.s);if(n){let r=0,s={};const a=Qa(()=>{let o=!1;const l=e.s;for(const c in l)l[c]!==s[c]&&(s[c]=l[c],o=!0);return o&&r++,r});i=()=>W(a)}t.b.length&&tm(()=>{vu(e,i),tl(t.b)}),za(()=>{const r=Bs(()=>t.m.map(jf));return()=>{for(const s of r)typeof s=="function"&&s()}}),t.a.length&&za(()=>{vu(e,i),tl(t.a)})}function vu(n,e){if(n.l.s)for(const t of n.l.s)W(t);e()}function jm(n){var e=bs(0);return function(){return arguments.length===1?(At(e,W(e)+1),arguments[0]):(W(e),n())}}function Gh(n){yt===null&&lp(),Ns&&yt.l!==null?Ym(yt).m.push(n):za(()=>{const e=Bs(n);if(typeof e=="function")return e})}function Ym(n){var e=n.l;return e.u??={a:[],b:[],m:[]}}Fp();const $m="5";typeof window<"u"&&((globalThis.__svelte??={}).v??=new Set).add($m);class bc{constructor(e,t){this.api=e,this.ready=t}interopBytes=0;static async start(){const e=new URL("./_framework/dotnet.js",document.baseURI).href,{dotnet:t}=await import(e),s=(await(await t.create()).getAssemblyExports("Kloarte.Web.dll")).Kloarte.Web.KloarteApi,a=await(await fetch(new URL("./data/fixture_catalog.json",document.baseURI))).text();return new bc(s,s.Start(a))}openDemo(){const e=this.api.OpenDemo();return this.interopBytes+=e.length*2,JSON.parse(e)}openProject(e){this.api.ClearProject();for(const i of e)this.interopBytes+=(i.path.length+i.text.length)*2,this.api.WriteProjectFile(i.path,i.text);const t=this.api.OpenProject();return this.interopBytes+=t.length*2,JSON.parse(t)}levelsAfter(e){const t=this.api.LevelsAfter(e);return this.interopBytes+=8+t.length*8,Float32Array.from(t)}looksAfter(e){const t=this.api.LooksAfter(e);return this.interopBytes+=8+t.length*8,Float32Array.from(t)}stageAfter(e){const t=this.api.StageAfter(e);return this.interopBytes+=t.length*2,JSON.parse(t)}setCueText(e,t){return this.api.SetCueText(e,t)}setCueFade(e,t){return this.api.SetCueFade(e,t)}setLevel(e,t,i){return this.api.SetLevel(e,t,i??Number.NaN)}ownLevel(e,t){const i=this.api.OwnLevel(e,t);return Number.isNaN(i)?null:i}addCueAfter(e){return this.api.AddCueAfter(e)}addCueBefore(e){return this.api.AddCueBefore(e)}deleteCue(e){return this.api.DeleteCue(e)}setCueNumber(e,t){return this.api.SetCueNumber(e,t)}undo(){return this.api.Undo()}redo(){return this.api.Redo()}cues(){return JSON.parse(this.api.Cues())}editState(){return JSON.parse(this.api.EditState())}unsavedFiles(){return JSON.parse(this.api.UnsavedFiles())}projectFiles(e){return JSON.parse(this.api.ProjectFiles(e))}markSaved(){this.api.MarkSaved()}useLicence(e){return JSON.parse(this.api.UseLicence(e,Date.now()))}grants(e){return this.api.Grants(e)}lampDetails(e,t){return JSON.parse(this.api.LampDetails(e,t))}paperwork(e){return JSON.parse(this.api.Paperwork(e))}notes(){return JSON.parse(this.api.Notes())}addNote(e){return this.api.AddNote(JSON.stringify(e))}setNoteDone(e,t){return this.api.SetNoteDone(e,t)}deleteNote(e){return this.api.DeleteNote(e)}}const ln=9,ct={Level:0,Red:1,Green:2,Blue:3,DirX:4,DirY:5,DirZ:6,Field:7,Candela:8};function Km(n,e,t,i,r){const s=i*ln;for(const x of[ct.Level,ct.Red,ct.Green,ct.Blue,ct.Field,ct.Candela])r[s+x]=n[s+x]+(e[s+x]-n[s+x])*t;const a=n[s+ct.DirX],o=n[s+ct.DirY],l=n[s+ct.DirZ],c=e[s+ct.DirX],u=e[s+ct.DirY],d=e[s+ct.DirZ],f=Math.max(-1,Math.min(1,a*c+o*u+l*d)),m=Math.acos(f);let _=1-t,g=t;if(m>1e-4&&Math.PI-m>.001){const x=Math.sin(m);_=Math.sin((1-t)*m)/x,g=Math.sin(t*m)/x}let p=a*_+c*g,h=o*_+u*g,E=l*_+d*g;Math.hypot(p,h,E)<1e-6&&(p=a,h=o,E=l);const v=Math.hypot(p,h,E)||1;r[s+ct.DirX]=p/v,r[s+ct.DirY]=h/v,r[s+ct.DirZ]=E/v}class Zm{constructor(e,t,i){this.looksAfter=e,this.fadeOf=t,this.cueCount=i,this.from=e(-1),this.to=this.from,this.mixed=new Float32Array(this.from.length)}step=-1;from;to;start=0;duration=0;mixed;goTo(e,t){this.from=Float32Array.from(this.looks(t)),this.step=Math.max(-1,Math.min(this.cueCount-1,e)),this.to=this.looksAfter(this.step),this.start=t,this.duration=this.step<0?0:this.fadeOf(this.step)*1e3}refresh(e){this.to=this.looksAfter(this.step),this.from=this.to,this.start=e,this.duration=0}fading(e){return e<this.start+this.duration}looks(e){if(!this.fading(e))return this.to;const t=Math.max(0,(e-this.start)/this.duration);this.mixed.length!==this.to.length&&(this.mixed=new Float32Array(this.to.length));for(let i=0;i<this.to.length/ln;i++)Km(this.from,this.to,t,i,this.mixed);return this.mixed}levels(e){const t=this.looks(e),i=new Float32Array(t.length/ln);for(let r=0;r<i.length;r++)i[r]=t[r*ln+ct.Level];return i}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const wc="170",Or={ROTATE:0,DOLLY:1,PAN:2},Cr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Jm=0,xu=1,Qm=2,Wh=1,e_=2,oi=3,zi=0,Kt=1,Gn=2,Fi=0,kr=1,_l=2,Mu=3,Su=4,t_=5,Ji=100,n_=101,i_=102,r_=103,s_=104,a_=200,o_=201,l_=202,c_=203,gl=204,vl=205,u_=206,d_=207,h_=208,f_=209,p_=210,m_=211,__=212,g_=213,v_=214,xl=0,Ml=1,Sl=2,jr=3,yl=4,El=5,bl=6,wl=7,Xh=0,x_=1,M_=2,Oi=0,S_=1,y_=2,E_=3,b_=4,w_=5,T_=6,A_=7,qh=300,Yr=301,$r=302,Tl=303,Al=304,so=306,Rl=1e3,ir=1001,Cl=1002,Xt=1003,R_=1004,Ys=1005,Xn=1006,yo=1007,rr=1008,di=1009,jh=1010,Yh=1011,Ls=1012,Tc=1013,Hi=1014,Nn=1015,lr=1016,Ac=1017,Rc=1018,Kr=1020,$h=35902,Kh=1021,Zh=1022,yn=1023,Jh=1024,Qh=1025,Br=1026,Zr=1027,Cc=1028,Pc=1029,ef=1030,Dc=1031,Lc=1033,Aa=33776,Ra=33777,Ca=33778,Pa=33779,Pl=35840,Dl=35841,Ll=35842,Ul=35843,Il=36196,Nl=37492,Fl=37496,Ol=37808,kl=37809,Bl=37810,zl=37811,Hl=37812,Vl=37813,Gl=37814,Wl=37815,Xl=37816,ql=37817,jl=37818,Yl=37819,$l=37820,Kl=37821,Da=36492,Zl=36494,Jl=36495,tf=36283,Ql=36284,ec=36285,tc=36286,C_=3200,P_=3201,D_=0,L_=1,Ci="",un="srgb",ts="srgb-linear",ao="linear",dt="srgb",fr=7680,yu=519,U_=512,I_=513,N_=514,nf=515,F_=516,O_=517,k_=518,B_=519,Eu=35044,Pr="300 es",ci=2e3,Wa=2001;class ur{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let bu=1234567;const zr=Math.PI/180,Us=180/Math.PI;function ns(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[i&255]+zt[i>>8&255]+zt[i>>16&255]+zt[i>>24&255]).toLowerCase()}function Vt(n,e,t){return Math.max(e,Math.min(t,n))}function Uc(n,e){return(n%e+e)%e}function z_(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function H_(n,e,t){return n!==e?(t-n)/(e-n):0}function Ss(n,e,t){return(1-t)*n+t*e}function V_(n,e,t,i){return Ss(n,e,1-Math.exp(-t*i))}function G_(n,e=1){return e-Math.abs(Uc(n,e*2)-e)}function W_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function X_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function q_(n,e){return n+Math.floor(Math.random()*(e-n+1))}function j_(n,e){return n+Math.random()*(e-n)}function Y_(n){return n*(.5-Math.random())}function $_(n){n!==void 0&&(bu=n);let e=bu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function K_(n){return n*zr}function Z_(n){return n*Us}function J_(n){return(n&n-1)===0&&n!==0}function Q_(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function eg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function tg(n,e,t,i,r){const s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),u=a((e+i)/2),d=s((e-i)/2),f=a((e-i)/2),m=s((i-e)/2),_=a((i-e)/2);switch(r){case"XYX":n.set(o*u,l*d,l*f,o*c);break;case"YZY":n.set(l*f,o*u,l*d,o*c);break;case"ZXZ":n.set(l*d,l*f,o*u,o*c);break;case"XZX":n.set(o*u,l*_,l*m,o*c);break;case"YXY":n.set(l*m,o*u,l*_,o*c);break;case"ZYZ":n.set(l*_,l*m,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ar(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function qt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const rf={DEG2RAD:zr,RAD2DEG:Us,generateUUID:ns,clamp:Vt,euclideanModulo:Uc,mapLinear:z_,inverseLerp:H_,lerp:Ss,damp:V_,pingpong:G_,smoothstep:W_,smootherstep:X_,randInt:q_,randFloat:j_,randFloatSpread:Y_,seededRandom:$_,degToRad:K_,radToDeg:Z_,isPowerOfTwo:J_,ceilPowerOfTwo:Q_,floorPowerOfTwo:eg,setQuaternionFromProperEuler:tg,normalize:qt,denormalize:Ar};class Ke{constructor(e=0,t=0){Ke.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xe{constructor(e,t,i,r,s,a,o,l,c){Xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],m=i[5],_=i[8],g=r[0],p=r[3],h=r[6],E=r[1],v=r[4],x=r[7],U=r[2],C=r[5],R=r[8];return s[0]=a*g+o*E+l*U,s[3]=a*p+o*v+l*C,s[6]=a*h+o*x+l*R,s[1]=c*g+u*E+d*U,s[4]=c*p+u*v+d*C,s[7]=c*h+u*x+d*R,s[2]=f*g+m*E+_*U,s[5]=f*p+m*v+_*C,s[8]=f*h+m*x+_*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,f=o*l-u*s,m=c*s-a*l,_=t*d+i*f+r*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return e[0]=d*g,e[1]=(r*c-u*i)*g,e[2]=(o*i-r*a)*g,e[3]=f*g,e[4]=(u*t-r*l)*g,e[5]=(r*s-o*t)*g,e[6]=m*g,e[7]=(i*l-c*t)*g,e[8]=(a*t-i*s)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Eo.makeScale(e,t)),this}rotate(e){return this.premultiply(Eo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Eo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Eo=new Xe;function sf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Xa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ng(){const n=Xa("canvas");return n.style.display="block",n}const wu={};function _s(n){n in wu||(wu[n]=!0,console.warn(n))}function ig(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function rg(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function sg(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const nt={enabled:!0,workingColorSpace:ts,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===dt&&(n.r=ui(n.r),n.g=ui(n.g),n.b=ui(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===dt&&(n.r=Hr(n.r),n.g=Hr(n.g),n.b=Hr(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ci?ao:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ui(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Hr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const Tu=[.64,.33,.3,.6,.15,.06],Au=[.2126,.7152,.0722],Ru=[.3127,.329],Cu=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pu=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);nt.define({[ts]:{primaries:Tu,whitePoint:Ru,transfer:ao,toXYZ:Cu,fromXYZ:Pu,luminanceCoefficients:Au,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:Tu,whitePoint:Ru,transfer:dt,toXYZ:Cu,fromXYZ:Pu,luminanceCoefficients:Au,outputColorSpaceConfig:{drawingBufferColorSpace:un}}});let pr;class ag{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{pr===void 0&&(pr=Xa("canvas")),pr.width=e.width,pr.height=e.height;const i=pr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=pr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Xa("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ui(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ui(t[i]/255)*255):t[i]=ui(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let og=0;class af{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=ns(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(bo(r[a].image)):s.push(bo(r[a]))}else s=bo(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function bo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ag.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let lg=0;class Zt extends ur{constructor(e=Zt.DEFAULT_IMAGE,t=Zt.DEFAULT_MAPPING,i=ir,r=ir,s=Xn,a=rr,o=yn,l=di,c=Zt.DEFAULT_ANISOTROPY,u=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=ns(),this.name="",this.source=new af(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rl:e.x=e.x-Math.floor(e.x);break;case ir:e.x=e.x<0?0:1;break;case Cl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rl:e.y=e.y-Math.floor(e.y);break;case ir:e.y=e.y<0?0:1;break;case Cl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=qh;Zt.DEFAULT_ANISOTROPY=1;class Rt{constructor(e=0,t=0,i=0,r=1){Rt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],m=l[5],_=l[9],g=l[2],p=l[6],h=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-g)<.01&&Math.abs(_-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+g)<.1&&Math.abs(_+p)<.1&&Math.abs(c+m+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(c+1)/2,x=(m+1)/2,U=(h+1)/2,C=(u+f)/4,R=(d+g)/4,P=(_+p)/4;return v>x&&v>U?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=C/i,s=R/i):x>U?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=C/r,s=P/r):U<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(U),i=R/s,r=P/s),this.set(i,r,s,t),this}let E=Math.sqrt((p-_)*(p-_)+(d-g)*(d-g)+(f-u)*(f-u));return Math.abs(E)<.001&&(E=1),this.x=(p-_)/E,this.y=(d-g)/E,this.z=(f-u)/E,this.w=Math.acos((c+m+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class cg extends ur{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Zt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new af(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yn extends cg{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class of extends Zt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ug extends Zt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class cr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3];const f=s[a+0],m=s[a+1],_=s[a+2],g=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(o===1){e[t+0]=f,e[t+1]=m,e[t+2]=_,e[t+3]=g;return}if(d!==g||l!==f||c!==m||u!==_){let p=1-o;const h=l*f+c*m+u*_+d*g,E=h>=0?1:-1,v=1-h*h;if(v>Number.EPSILON){const U=Math.sqrt(v),C=Math.atan2(U,h*E);p=Math.sin(p*C)/U,o=Math.sin(o*C)/U}const x=o*E;if(l=l*p+f*x,c=c*p+m*x,u=u*p+_*x,d=d*p+g*x,p===1-o){const U=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=U,c*=U,u*=U,d*=U}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[a],f=s[a+1],m=s[a+2],_=s[a+3];return e[t]=o*_+u*d+l*m-c*f,e[t+1]=l*_+u*f+c*d-o*m,e[t+2]=c*_+u*m+o*f-l*d,e[t+3]=u*_-o*d-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),d=o(s/2),f=l(i/2),m=l(r/2),_=l(s/2);switch(a){case"XYZ":this._x=f*u*d+c*m*_,this._y=c*m*d-f*u*_,this._z=c*u*_+f*m*d,this._w=c*u*d-f*m*_;break;case"YXZ":this._x=f*u*d+c*m*_,this._y=c*m*d-f*u*_,this._z=c*u*_-f*m*d,this._w=c*u*d+f*m*_;break;case"ZXY":this._x=f*u*d-c*m*_,this._y=c*m*d+f*u*_,this._z=c*u*_+f*m*d,this._w=c*u*d-f*m*_;break;case"ZYX":this._x=f*u*d-c*m*_,this._y=c*m*d+f*u*_,this._z=c*u*_-f*m*d,this._w=c*u*d+f*m*_;break;case"YZX":this._x=f*u*d+c*m*_,this._y=c*m*d+f*u*_,this._z=c*u*_-f*m*d,this._w=c*u*d-f*m*_;break;case"XZY":this._x=f*u*d-c*m*_,this._y=c*m*d-f*u*_,this._z=c*u*_+f*m*d,this._w=c*u*d+f*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=i+o+d;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-l)*m,this._y=(s-c)*m,this._z=(a-r)*m}else if(i>o&&i>d){const m=2*Math.sqrt(1+i-o-d);this._w=(u-l)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+c)/m}else if(o>d){const m=2*Math.sqrt(1+o-i-d);this._w=(s-c)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+d-i-o);this._w=(a-r)/m,this._x=(s+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Vt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-t;return this._w=m*a+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),d=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=a*d+this._w*f,this._x=i*d+this._x*f,this._y=r*d+this._y*f,this._z=s*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(e=0,t=0,i=0){F.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Du.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Du.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*t-s*r),d=2*(s*i-a*t);return this.x=t+l*c+a*d-o*u,this.y=i+l*u+o*c-s*d,this.z=r+l*d+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return wo.copy(this).projectOnVector(e),this.sub(wo)}reflect(e){return this.sub(wo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wo=new F,Du=new cr;class is{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Cn):Cn.fromBufferAttribute(s,a),Cn.applyMatrix4(e.matrixWorld),this.expandByPoint(Cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$s.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$s.copy(i.boundingBox)),$s.applyMatrix4(e.matrixWorld),this.union($s)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ls),Ks.subVectors(this.max,ls),mr.subVectors(e.a,ls),_r.subVectors(e.b,ls),gr.subVectors(e.c,ls),xi.subVectors(_r,mr),Mi.subVectors(gr,_r),Wi.subVectors(mr,gr);let t=[0,-xi.z,xi.y,0,-Mi.z,Mi.y,0,-Wi.z,Wi.y,xi.z,0,-xi.x,Mi.z,0,-Mi.x,Wi.z,0,-Wi.x,-xi.y,xi.x,0,-Mi.y,Mi.x,0,-Wi.y,Wi.x,0];return!To(t,mr,_r,gr,Ks)||(t=[1,0,0,0,1,0,0,0,1],!To(t,mr,_r,gr,Ks))?!1:(Zs.crossVectors(xi,Mi),t=[Zs.x,Zs.y,Zs.z],To(t,mr,_r,gr,Ks))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ti=[new F,new F,new F,new F,new F,new F,new F,new F],Cn=new F,$s=new is,mr=new F,_r=new F,gr=new F,xi=new F,Mi=new F,Wi=new F,ls=new F,Ks=new F,Zs=new F,Xi=new F;function To(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Xi.fromArray(n,s);const o=r.x*Math.abs(Xi.x)+r.y*Math.abs(Xi.y)+r.z*Math.abs(Xi.z),l=e.dot(Xi),c=t.dot(Xi),u=i.dot(Xi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const dg=new is,cs=new F,Ao=new F;class oo{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):dg.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cs.subVectors(e,this.center);const t=cs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(cs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ao.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cs.copy(e.center).add(Ao)),this.expandByPoint(cs.copy(e.center).sub(Ao))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ni=new F,Ro=new F,Js=new F,Si=new F,Co=new F,Qs=new F,Po=new F;class lo{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ni.copy(this.origin).addScaledVector(this.direction,t),ni.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ro.copy(e).add(t).multiplyScalar(.5),Js.copy(t).sub(e).normalize(),Si.copy(this.origin).sub(Ro);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Js),o=Si.dot(this.direction),l=-Si.dot(Js),c=Si.lengthSq(),u=Math.abs(1-a*a);let d,f,m,_;if(u>0)if(d=a*l-o,f=a*o-l,_=s*u,d>=0)if(f>=-_)if(f<=_){const g=1/u;d*=g,f*=g,m=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=s,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+c;else f<=-_?(d=Math.max(0,-(-a*s+o)),f=d>0?-s:Math.min(Math.max(-s,-l),s),m=-d*d+f*(f+2*l)+c):f<=_?(d=0,f=Math.min(Math.max(-s,-l),s),m=f*(f+2*l)+c):(d=Math.max(0,-(a*s+o)),f=d>0?s:Math.min(Math.max(-s,-l),s),m=-d*d+f*(f+2*l)+c);else f=a>0?-s:s,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Ro).addScaledVector(Js,f),m}intersectSphere(e,t){ni.subVectors(e.center,this.origin);const i=ni.dot(this.direction),r=ni.dot(ni)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ni)!==null}intersectTriangle(e,t,i,r,s){Co.subVectors(t,e),Qs.subVectors(i,e),Po.crossVectors(Co,Qs);let a=this.direction.dot(Po),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Si.subVectors(this.origin,e);const l=o*this.direction.dot(Qs.crossVectors(Si,Qs));if(l<0)return null;const c=o*this.direction.dot(Co.cross(Si));if(c<0||l+c>a)return null;const u=-o*Si.dot(Po);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class St{constructor(e,t,i,r,s,a,o,l,c,u,d,f,m,_,g,p){St.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,u,d,f,m,_,g,p)}set(e,t,i,r,s,a,o,l,c,u,d,f,m,_,g,p){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=s,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=u,h[10]=d,h[14]=f,h[3]=m,h[7]=_,h[11]=g,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new St().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/vr.setFromMatrixColumn(e,0).length(),s=1/vr.setFromMatrixColumn(e,1).length(),a=1/vr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const f=a*u,m=a*d,_=o*u,g=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=m+_*c,t[5]=f-g*c,t[9]=-o*l,t[2]=g-f*c,t[6]=_+m*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*u,m=l*d,_=c*u,g=c*d;t[0]=f+g*o,t[4]=_*o-m,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=m*o-_,t[6]=g+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*u,m=l*d,_=c*u,g=c*d;t[0]=f-g*o,t[4]=-a*d,t[8]=_+m*o,t[1]=m+_*o,t[5]=a*u,t[9]=g-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*u,m=a*d,_=o*u,g=o*d;t[0]=l*u,t[4]=_*c-m,t[8]=f*c+g,t[1]=l*d,t[5]=g*c+f,t[9]=m*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,m=a*c,_=o*l,g=o*c;t[0]=l*u,t[4]=g-f*d,t[8]=_*d+m,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=m*d+_,t[10]=f-g*d}else if(e.order==="XZY"){const f=a*l,m=a*c,_=o*l,g=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+g,t[5]=a*u,t[9]=m*d-_,t[2]=_*d-m,t[6]=o*u,t[10]=g*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hg,e,fg)}lookAt(e,t,i){const r=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),yi.crossVectors(i,sn),yi.lengthSq()===0&&(Math.abs(i.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),yi.crossVectors(i,sn)),yi.normalize(),ea.crossVectors(sn,yi),r[0]=yi.x,r[4]=ea.x,r[8]=sn.x,r[1]=yi.y,r[5]=ea.y,r[9]=sn.y,r[2]=yi.z,r[6]=ea.z,r[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],m=i[13],_=i[2],g=i[6],p=i[10],h=i[14],E=i[3],v=i[7],x=i[11],U=i[15],C=r[0],R=r[4],P=r[8],b=r[12],S=r[1],T=r[5],V=r[9],k=r[13],K=r[2],Z=r[6],Y=r[10],Q=r[14],G=r[3],ce=r[7],pe=r[11],ne=r[15];return s[0]=a*C+o*S+l*K+c*G,s[4]=a*R+o*T+l*Z+c*ce,s[8]=a*P+o*V+l*Y+c*pe,s[12]=a*b+o*k+l*Q+c*ne,s[1]=u*C+d*S+f*K+m*G,s[5]=u*R+d*T+f*Z+m*ce,s[9]=u*P+d*V+f*Y+m*pe,s[13]=u*b+d*k+f*Q+m*ne,s[2]=_*C+g*S+p*K+h*G,s[6]=_*R+g*T+p*Z+h*ce,s[10]=_*P+g*V+p*Y+h*pe,s[14]=_*b+g*k+p*Q+h*ne,s[3]=E*C+v*S+x*K+U*G,s[7]=E*R+v*T+x*Z+U*ce,s[11]=E*P+v*V+x*Y+U*pe,s[15]=E*b+v*k+x*Q+U*ne,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],m=e[14],_=e[3],g=e[7],p=e[11],h=e[15];return _*(+s*l*d-r*c*d-s*o*f+i*c*f+r*o*m-i*l*m)+g*(+t*l*m-t*c*f+s*a*f-r*a*m+r*c*u-s*l*u)+p*(+t*c*d-t*o*m-s*a*d+i*a*m+s*o*u-i*c*u)+h*(-r*o*u-t*l*d+t*o*f+r*a*d-i*a*f+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],m=e[11],_=e[12],g=e[13],p=e[14],h=e[15],E=d*p*c-g*f*c+g*l*m-o*p*m-d*l*h+o*f*h,v=_*f*c-u*p*c-_*l*m+a*p*m+u*l*h-a*f*h,x=u*g*c-_*d*c+_*o*m-a*g*m-u*o*h+a*d*h,U=_*d*l-u*g*l-_*o*f+a*g*f+u*o*p-a*d*p,C=t*E+i*v+r*x+s*U;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/C;return e[0]=E*R,e[1]=(g*f*s-d*p*s-g*r*m+i*p*m+d*r*h-i*f*h)*R,e[2]=(o*p*s-g*l*s+g*r*c-i*p*c-o*r*h+i*l*h)*R,e[3]=(d*l*s-o*f*s-d*r*c+i*f*c+o*r*m-i*l*m)*R,e[4]=v*R,e[5]=(u*p*s-_*f*s+_*r*m-t*p*m-u*r*h+t*f*h)*R,e[6]=(_*l*s-a*p*s-_*r*c+t*p*c+a*r*h-t*l*h)*R,e[7]=(a*f*s-u*l*s+u*r*c-t*f*c-a*r*m+t*l*m)*R,e[8]=x*R,e[9]=(_*d*s-u*g*s-_*i*m+t*g*m+u*i*h-t*d*h)*R,e[10]=(a*g*s-_*o*s+_*i*c-t*g*c-a*i*h+t*o*h)*R,e[11]=(u*o*s-a*d*s-u*i*c+t*d*c+a*i*m-t*o*m)*R,e[12]=U*R,e[13]=(u*g*r-_*d*r+_*i*f-t*g*f-u*i*p+t*d*p)*R,e[14]=(_*o*r-a*g*r-_*i*l+t*g*l+a*i*p-t*o*p)*R,e[15]=(a*d*r-u*o*r+u*i*l-t*d*l-a*i*f+t*o*f)*R,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,d=o+o,f=s*c,m=s*u,_=s*d,g=a*u,p=a*d,h=o*d,E=l*c,v=l*u,x=l*d,U=i.x,C=i.y,R=i.z;return r[0]=(1-(g+h))*U,r[1]=(m+x)*U,r[2]=(_-v)*U,r[3]=0,r[4]=(m-x)*C,r[5]=(1-(f+h))*C,r[6]=(p+E)*C,r[7]=0,r[8]=(_+v)*R,r[9]=(p-E)*R,r[10]=(1-(f+g))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=vr.set(r[0],r[1],r[2]).length();const a=vr.set(r[4],r[5],r[6]).length(),o=vr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Pn.copy(this);const c=1/s,u=1/a,d=1/o;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=u,Pn.elements[5]*=u,Pn.elements[6]*=u,Pn.elements[8]*=d,Pn.elements[9]*=d,Pn.elements[10]*=d,t.setFromRotationMatrix(Pn),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=ci){const l=this.elements,c=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),f=(i+r)/(i-r);let m,_;if(o===ci)m=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===Wa)m=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=ci){const l=this.elements,c=1/(t-e),u=1/(i-r),d=1/(a-s),f=(t+e)*c,m=(i+r)*u;let _,g;if(o===ci)_=(a+s)*d,g=-2*d;else if(o===Wa)_=s*d,g=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=g,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const vr=new F,Pn=new St,hg=new F(0,0,0),fg=new F(1,1,1),yi=new F,ea=new F,sn=new F,Lu=new St,Uu=new cr;class hi{constructor(e=0,t=0,i=0,r=hi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],d=r[2],f=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Vt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Lu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Uu.setFromEuler(this),this.setFromQuaternion(Uu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hi.DEFAULT_ORDER="XYZ";class Ic{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let pg=0;const Iu=new F,xr=new cr,ii=new St,ta=new F,us=new F,mg=new F,_g=new cr,Nu=new F(1,0,0),Fu=new F(0,1,0),Ou=new F(0,0,1),ku={type:"added"},gg={type:"removed"},Mr={type:"childadded",child:null},Do={type:"childremoved",child:null};class nn extends ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=nn.DEFAULT_UP.clone();const e=new F,t=new hi,i=new cr,r=new F(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new St},normalMatrix:{value:new Xe}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=nn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ic,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(Nu,e)}rotateY(e){return this.rotateOnAxis(Fu,e)}rotateZ(e){return this.rotateOnAxis(Ou,e)}translateOnAxis(e,t){return Iu.copy(e).applyQuaternion(this.quaternion),this.position.add(Iu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nu,e)}translateY(e){return this.translateOnAxis(Fu,e)}translateZ(e){return this.translateOnAxis(Ou,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ta.copy(e):ta.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(us,ta,this.up):ii.lookAt(ta,us,this.up),this.quaternion.setFromRotationMatrix(ii),r&&(ii.extractRotation(r.matrixWorld),xr.setFromRotationMatrix(ii),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ku),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gg),Do.child=e,this.dispatchEvent(Do),Do.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ku),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,e,mg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,_g,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),f=a(e.skeletons),m=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=r,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}nn.DEFAULT_UP=new F(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Dn=new F,ri=new F,Lo=new F,si=new F,Sr=new F,yr=new F,Bu=new F,Uo=new F,Io=new F,No=new F,Fo=new Rt,Oo=new Rt,ko=new Rt;class vn{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Dn.subVectors(e,t),r.cross(Dn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Dn.subVectors(r,t),ri.subVectors(i,t),Lo.subVectors(e,t);const a=Dn.dot(Dn),o=Dn.dot(ri),l=Dn.dot(Lo),c=ri.dot(ri),u=ri.dot(Lo),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;const f=1/d,m=(c*l-o*u)*f,_=(a*u-o*l)*f;return s.set(1-m-_,_,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,si.x),l.addScaledVector(a,si.y),l.addScaledVector(o,si.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return Fo.setScalar(0),Oo.setScalar(0),ko.setScalar(0),Fo.fromBufferAttribute(e,t),Oo.fromBufferAttribute(e,i),ko.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Fo,s.x),a.addScaledVector(Oo,s.y),a.addScaledVector(ko,s.z),a}static isFrontFacing(e,t,i,r){return Dn.subVectors(i,t),ri.subVectors(e,t),Dn.cross(ri).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Dn.cross(ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return vn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return vn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return vn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return vn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return vn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;Sr.subVectors(r,i),yr.subVectors(s,i),Uo.subVectors(e,i);const l=Sr.dot(Uo),c=yr.dot(Uo);if(l<=0&&c<=0)return t.copy(i);Io.subVectors(e,r);const u=Sr.dot(Io),d=yr.dot(Io);if(u>=0&&d<=u)return t.copy(r);const f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(Sr,a);No.subVectors(e,s);const m=Sr.dot(No),_=yr.dot(No);if(_>=0&&m<=_)return t.copy(s);const g=m*c-l*_;if(g<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(i).addScaledVector(yr,o);const p=u*_-m*d;if(p<=0&&d-u>=0&&m-_>=0)return Bu.subVectors(s,r),o=(d-u)/(d-u+(m-_)),t.copy(r).addScaledVector(Bu,o);const h=1/(p+g+f);return a=g*h,o=f*h,t.copy(i).addScaledVector(Sr,a).addScaledVector(yr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},na={h:0,s:0,l:0};function Bo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class st{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,nt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=nt.workingColorSpace){if(e=Uc(e,1),t=Vt(t,0,1),i=Vt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Bo(a,s,e+1/3),this.g=Bo(a,s,e),this.b=Bo(a,s,e-1/3)}return nt.toWorkingColorSpace(this,r),this}setStyle(e,t=un){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){const i=lf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}copyLinearToSRGB(e){return this.r=Hr(e.r),this.g=Hr(e.g),this.b=Hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return nt.fromWorkingColorSpace(Ht.copy(this),e),Math.round(Vt(Ht.r*255,0,255))*65536+Math.round(Vt(Ht.g*255,0,255))*256+Math.round(Vt(Ht.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.fromWorkingColorSpace(Ht.copy(this),t);const i=Ht.r,r=Ht.g,s=Ht.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=nt.workingColorSpace){return nt.fromWorkingColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=un){nt.fromWorkingColorSpace(Ht.copy(this),e);const t=Ht.r,i=Ht.g,r=Ht.b;return e!==un?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ei),this.setHSL(Ei.h+e,Ei.s+t,Ei.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ei),e.getHSL(na);const i=Ss(Ei.h,na.h,t),r=Ss(Ei.s,na.s,t),s=Ss(Ei.l,na.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ht=new st;st.NAMES=lf;let vg=0;class zs extends ur{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=ns(),this.name="",this.blending=kr,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gl,this.blendDst=vl,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fr,this.stencilZFail=fr,this.stencilZPass=fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==kr&&(i.blending=this.blending),this.side!==zi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==gl&&(i.blendSrc=this.blendSrc),this.blendDst!==vl&&(i.blendDst=this.blendDst),this.blendEquation!==Ji&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==jr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==fr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==fr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Nc extends zs{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=Xh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ct=new F,ia=new Ke;class $n{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Eu,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ia.fromBufferAttribute(this,t),ia.applyMatrix3(e),this.setXY(t,ia.x,ia.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ar(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=qt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ar(t,this.array)),t}setX(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ar(t,this.array)),t}setY(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ar(t,this.array)),t}setZ(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ar(t,this.array)),t}setW(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),i=qt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),i=qt(i,this.array),r=qt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),i=qt(i,this.array),r=qt(r,this.array),s=qt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Eu&&(e.usage=this.usage),e}}class cf extends $n{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class uf extends $n{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Kn extends $n{constructor(e,t,i){super(new Float32Array(e),t,i)}}let xg=0;const mn=new St,zo=new nn,Er=new F,an=new is,ds=new is,Ut=new F;class _i extends ur{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sf(e)?uf:cf)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Xe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return mn.makeRotationFromQuaternion(e),this.applyMatrix4(mn),this}rotateX(e){return mn.makeRotationX(e),this.applyMatrix4(mn),this}rotateY(e){return mn.makeRotationY(e),this.applyMatrix4(mn),this}rotateZ(e){return mn.makeRotationZ(e),this.applyMatrix4(mn),this}translate(e,t,i){return mn.makeTranslation(e,t,i),this.applyMatrix4(mn),this}scale(e,t,i){return mn.makeScale(e,t,i),this.applyMatrix4(mn),this}lookAt(e){return zo.lookAt(e),zo.updateMatrix(),this.applyMatrix4(zo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kn(i,3))}else{for(let i=0,r=t.count;i<r;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];an.setFromBufferAttribute(s),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const i=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];ds.setFromBufferAttribute(o),this.morphTargetsRelative?(Ut.addVectors(an.min,ds.min),an.expandByPoint(Ut),Ut.addVectors(an.max,ds.max),an.expandByPoint(Ut)):(an.expandByPoint(ds.min),an.expandByPoint(ds.max))}an.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Ut.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ut));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ut.fromBufferAttribute(o,c),l&&(Er.fromBufferAttribute(e,c),Ut.add(Er)),r=Math.max(r,i.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $n(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<i.count;P++)o[P]=new F,l[P]=new F;const c=new F,u=new F,d=new F,f=new Ke,m=new Ke,_=new Ke,g=new F,p=new F;function h(P,b,S){c.fromBufferAttribute(i,P),u.fromBufferAttribute(i,b),d.fromBufferAttribute(i,S),f.fromBufferAttribute(s,P),m.fromBufferAttribute(s,b),_.fromBufferAttribute(s,S),u.sub(c),d.sub(c),m.sub(f),_.sub(f);const T=1/(m.x*_.y-_.x*m.y);isFinite(T)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(T),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(T),o[P].add(g),o[b].add(g),o[S].add(g),l[P].add(p),l[b].add(p),l[S].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let P=0,b=E.length;P<b;++P){const S=E[P],T=S.start,V=S.count;for(let k=T,K=T+V;k<K;k+=3)h(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const v=new F,x=new F,U=new F,C=new F;function R(P){U.fromBufferAttribute(r,P),C.copy(U);const b=o[P];v.copy(b),v.sub(U.multiplyScalar(U.dot(b))).normalize(),x.crossVectors(C,b);const T=x.dot(l[P])<0?-1:1;a.setXYZW(P,v.x,v.y,v.z,T)}for(let P=0,b=E.length;P<b;++P){const S=E[P],T=S.start,V=S.count;for(let k=T,K=T+V;k<K;k+=3)R(e.getX(k+0)),R(e.getX(k+1)),R(e.getX(k+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new $n(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);const r=new F,s=new F,a=new F,o=new F,l=new F,c=new F,u=new F,d=new F;if(e)for(let f=0,m=e.count;f<m;f+=3){const _=e.getX(f+0),g=e.getX(f+1),p=e.getX(f+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,p),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,p),o.add(u),l.add(u),c.add(u),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u);let m=0,_=0;for(let g=0,p=l.length;g<p;g++){o.isInterleavedBufferAttribute?m=l[g]*o.data.stride+o.offset:m=l[g]*u;for(let h=0;h<u;h++)f[_++]=c[m++]}return new $n(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new _i,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,d=c.length;u<d;u++){const f=c[u],m=e(f,i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){const m=c[d];u.push(m.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],d=s[c];for(let f=0,m=d.length;f<m;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const zu=new St,qi=new lo,ra=new oo,Hu=new F,sa=new F,aa=new F,oa=new F,Ho=new F,la=new F,Vu=new F,ca=new F;class Ft extends nn{constructor(e=new _i,t=new Nc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){la.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],d=s[l];u!==0&&(Ho.fromBufferAttribute(d,e),a?la.addScaledVector(Ho,u):la.addScaledVector(Ho.sub(t),u))}t.add(la)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ra.copy(i.boundingSphere),ra.applyMatrix4(s),qi.copy(e.ray).recast(e.near),!(ra.containsPoint(qi.origin)===!1&&(qi.intersectSphere(ra,Hu)===null||qi.origin.distanceToSquared(Hu)>(e.far-e.near)**2))&&(zu.copy(s).invert(),qi.copy(e.ray).applyMatrix4(zu),!(i.boundingBox!==null&&qi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,qi)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,g=f.length;_<g;_++){const p=f[_],h=a[p.materialIndex],E=Math.max(p.start,m.start),v=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let x=E,U=v;x<U;x+=3){const C=o.getX(x),R=o.getX(x+1),P=o.getX(x+2);r=ua(this,h,e,i,c,u,d,C,R,P),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const _=Math.max(0,m.start),g=Math.min(o.count,m.start+m.count);for(let p=_,h=g;p<h;p+=3){const E=o.getX(p),v=o.getX(p+1),x=o.getX(p+2);r=ua(this,a,e,i,c,u,d,E,v,x),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,g=f.length;_<g;_++){const p=f[_],h=a[p.materialIndex],E=Math.max(p.start,m.start),v=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let x=E,U=v;x<U;x+=3){const C=x,R=x+1,P=x+2;r=ua(this,h,e,i,c,u,d,C,R,P),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const _=Math.max(0,m.start),g=Math.min(l.count,m.start+m.count);for(let p=_,h=g;p<h;p+=3){const E=p,v=p+1,x=p+2;r=ua(this,a,e,i,c,u,d,E,v,x),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function Mg(n,e,t,i,r,s,a,o){let l;if(e.side===Kt?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===zi,o),l===null)return null;ca.copy(o),ca.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ca);return c<t.near||c>t.far?null:{distance:c,point:ca.clone(),object:n}}function ua(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,sa),n.getVertexPosition(l,aa),n.getVertexPosition(c,oa);const u=Mg(n,e,t,i,sa,aa,oa,Vu);if(u){const d=new F;vn.getBarycoord(Vu,sa,aa,oa,d),r&&(u.uv=vn.getInterpolatedAttribute(r,o,l,c,d,new Ke)),s&&(u.uv1=vn.getInterpolatedAttribute(s,o,l,c,d,new Ke)),a&&(u.normal=vn.getInterpolatedAttribute(a,o,l,c,d,new F),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new F,materialIndex:0};vn.getNormal(sa,aa,oa,f.normal),u.face=f,u.barycoord=d}return u}class Wn extends _i{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],d=[];let f=0,m=0;_("z","y","x",-1,-1,i,t,e,a,s,0),_("z","y","x",1,-1,i,t,-e,a,s,1),_("x","z","y",1,1,e,i,t,r,a,2),_("x","z","y",1,-1,e,i,-t,r,a,3),_("x","y","z",1,-1,e,t,i,r,s,4),_("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Kn(c,3)),this.setAttribute("normal",new Kn(u,3)),this.setAttribute("uv",new Kn(d,2));function _(g,p,h,E,v,x,U,C,R,P,b){const S=x/R,T=U/P,V=x/2,k=U/2,K=C/2,Z=R+1,Y=P+1;let Q=0,G=0;const ce=new F;for(let pe=0;pe<Y;pe++){const ne=pe*T-k;for(let ue=0;ue<Z;ue++){const Ue=ue*S-V;ce[g]=Ue*E,ce[p]=ne*v,ce[h]=K,c.push(ce.x,ce.y,ce.z),ce[g]=0,ce[p]=0,ce[h]=C>0?1:-1,u.push(ce.x,ce.y,ce.z),d.push(ue/R),d.push(1-pe/P),Q+=1}}for(let pe=0;pe<P;pe++)for(let ne=0;ne<R;ne++){const ue=f+ne+Z*pe,Ue=f+ne+Z*(pe+1),q=f+(ne+1)+Z*(pe+1),re=f+(ne+1)+Z*pe;l.push(ue,Ue,re),l.push(Ue,q,re),G+=6}o.addGroup(m,G,b),m+=G,f+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Jr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function jt(n){const e={};for(let t=0;t<n.length;t++){const i=Jr(n[t]);for(const r in i)e[r]=i[r]}return e}function Sg(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function df(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const yg={clone:Jr,merge:jt};var Eg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class En extends zs{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Eg,this.fragmentShader=bg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Jr(e.uniforms),this.uniformsGroups=Sg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class hf extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=ci}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const bi=new F,Gu=new Ke,Wu=new Ke;class dn extends hf{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Us*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(zr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Us*2*Math.atan(Math.tan(zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bi.x,bi.y).multiplyScalar(-e/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(bi.x,bi.y).multiplyScalar(-e/bi.z)}getViewSize(e,t){return this.getViewBounds(e,Gu,Wu),t.subVectors(Wu,Gu)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(zr*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const br=-90,wr=1;class wg extends nn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new dn(br,wr,e,t);r.layers=this.layers,this.add(r);const s=new dn(br,wr,e,t);s.layers=this.layers,this.add(s);const a=new dn(br,wr,e,t);a.layers=this.layers,this.add(a);const o=new dn(br,wr,e,t);o.layers=this.layers,this.add(o);const l=new dn(br,wr,e,t);l.layers=this.layers,this.add(l);const c=new dn(br,wr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===ci)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Wa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(d,f,m),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class ff extends Zt{constructor(e,t,i,r,s,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Yr,super(e,t,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Tg extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ff(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Xn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Wn(5,5,5),s=new En({name:"CubemapFromEquirect",uniforms:Jr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Kt,blending:Fi});s.uniforms.tEquirect.value=t;const a=new Ft(r,s),o=t.minFilter;return t.minFilter===rr&&(t.minFilter=Xn),new wg(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}const Vo=new F,Ag=new F,Rg=new Xe;class Ri{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Vo.subVectors(i,t).cross(Ag.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Vo),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Rg.getNormalMatrix(e),r=this.coplanarPoint(Vo).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ji=new oo,da=new F;class pf{constructor(e=new Ri,t=new Ri,i=new Ri,r=new Ri,s=new Ri,a=new Ri){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ci){const i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],u=r[5],d=r[6],f=r[7],m=r[8],_=r[9],g=r[10],p=r[11],h=r[12],E=r[13],v=r[14],x=r[15];if(i[0].setComponents(l-s,f-c,p-m,x-h).normalize(),i[1].setComponents(l+s,f+c,p+m,x+h).normalize(),i[2].setComponents(l+a,f+u,p+_,x+E).normalize(),i[3].setComponents(l-a,f-u,p-_,x-E).normalize(),i[4].setComponents(l-o,f-d,p-g,x-v).normalize(),t===ci)i[5].setComponents(l+o,f+d,p+g,x+v).normalize();else if(t===Wa)i[5].setComponents(o,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(e){return ji.center.set(0,0,0),ji.radius=.7071067811865476,ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(da.x=r.normal.x>0?e.max.x:e.min.x,da.y=r.normal.y>0?e.max.y:e.min.y,da.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(da)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function mf(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Cg(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),o.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const u=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,u);else{d.sort((m,_)=>m.start-_.start);let f=0;for(let m=1;m<d.length;m++){const _=d[f],g=d[m];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,d[f]=g)}d.length=f+1;for(let m=0,_=d.length;m<_;m++){const g=d[m];n.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}class Hs extends _i{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,d=e/o,f=t/l,m=[],_=[],g=[],p=[];for(let h=0;h<u;h++){const E=h*f-a;for(let v=0;v<c;v++){const x=v*d-s;_.push(x,-E,0),g.push(0,0,1),p.push(v/o),p.push(1-h/l)}}for(let h=0;h<l;h++)for(let E=0;E<o;E++){const v=E+c*h,x=E+c*(h+1),U=E+1+c*(h+1),C=E+1+c*h;m.push(v,x,C),m.push(x,U,C)}this.setIndex(m),this.setAttribute("position",new Kn(_,3)),this.setAttribute("normal",new Kn(g,3)),this.setAttribute("uv",new Kn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hs(e.width,e.height,e.widthSegments,e.heightSegments)}}var Pg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dg=`#ifdef USE_ALPHAHASH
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
#endif`,Lg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ug=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ig=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ng=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fg=`#ifdef USE_AOMAP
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
#endif`,Og=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kg=`#ifdef USE_BATCHING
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
#endif`,Bg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gg=`#ifdef USE_IRIDESCENCE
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
#endif`,Wg=`#ifdef USE_BUMPMAP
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
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$g=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Kg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Jg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Qg=`#define PI 3.141592653589793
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
} // validated`,ev=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tv=`vec3 transformedNormal = objectNormal;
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
#endif`,nv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,iv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,av="gl_FragColor = linearToOutputTexel( gl_FragColor );",ov=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lv=`#ifdef USE_ENVMAP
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
#endif`,cv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,uv=`#ifdef USE_ENVMAP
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
#endif`,dv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hv=`#ifdef USE_ENVMAP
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
#endif`,fv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_v=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gv=`#ifdef USE_GRADIENTMAP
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
}`,vv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sv=`uniform bool receiveShadow;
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
#endif`,yv=`#ifdef USE_ENVMAP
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
#endif`,Ev=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Av=`PhysicalMaterial material;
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
#endif`,Rv=`struct PhysicalMaterial {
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
}`,Cv=`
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
#endif`,Pv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Uv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Iv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ov=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bv=`#if defined( USE_POINTS_UV )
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
#endif`,zv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xv=`#ifdef USE_MORPHTARGETS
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
#endif`,qv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$v=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jv=`#ifdef USE_NORMALMAP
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
#endif`,Qv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,s0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,u0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p0=`float getShadowMask() {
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
}`,m0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_0=`#ifdef USE_SKINNING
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
#endif`,g0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v0=`#ifdef USE_SKINNING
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
#endif`,x0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,M0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,y0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E0=`#ifdef USE_TRANSMISSION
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
#endif`,b0=`#ifdef USE_TRANSMISSION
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
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const C0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P0=`uniform sampler2D t2D;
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N0=`#include <common>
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
}`,F0=`#if DEPTH_PACKING == 3200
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
}`,O0=`#define DISTANCE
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
}`,k0=`#define DISTANCE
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
}`,B0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H0=`uniform float scale;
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
}`,V0=`uniform vec3 diffuse;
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
}`,G0=`#include <common>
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
}`,W0=`uniform vec3 diffuse;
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
}`,X0=`#define LAMBERT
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
}`,q0=`#define LAMBERT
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
}`,j0=`#define MATCAP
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
}`,Y0=`#define MATCAP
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
}`,$0=`#define NORMAL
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
}`,K0=`#define NORMAL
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
}`,Z0=`#define PHONG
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
}`,J0=`#define PHONG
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
}`,Q0=`#define STANDARD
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
}`,ex=`#define STANDARD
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
}`,tx=`#define TOON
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
}`,nx=`#define TOON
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
}`,ix=`uniform float size;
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
}`,rx=`uniform vec3 diffuse;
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
}`,sx=`#include <common>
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
}`,ax=`uniform vec3 color;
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
}`,ox=`uniform float rotation;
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
}`,lx=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:Pg,alphahash_pars_fragment:Dg,alphamap_fragment:Lg,alphamap_pars_fragment:Ug,alphatest_fragment:Ig,alphatest_pars_fragment:Ng,aomap_fragment:Fg,aomap_pars_fragment:Og,batching_pars_vertex:kg,batching_vertex:Bg,begin_vertex:zg,beginnormal_vertex:Hg,bsdfs:Vg,iridescence_fragment:Gg,bumpmap_pars_fragment:Wg,clipping_planes_fragment:Xg,clipping_planes_pars_fragment:qg,clipping_planes_pars_vertex:jg,clipping_planes_vertex:Yg,color_fragment:$g,color_pars_fragment:Kg,color_pars_vertex:Zg,color_vertex:Jg,common:Qg,cube_uv_reflection_fragment:ev,defaultnormal_vertex:tv,displacementmap_pars_vertex:nv,displacementmap_vertex:iv,emissivemap_fragment:rv,emissivemap_pars_fragment:sv,colorspace_fragment:av,colorspace_pars_fragment:ov,envmap_fragment:lv,envmap_common_pars_fragment:cv,envmap_pars_fragment:uv,envmap_pars_vertex:dv,envmap_physical_pars_fragment:yv,envmap_vertex:hv,fog_vertex:fv,fog_pars_vertex:pv,fog_fragment:mv,fog_pars_fragment:_v,gradientmap_pars_fragment:gv,lightmap_pars_fragment:vv,lights_lambert_fragment:xv,lights_lambert_pars_fragment:Mv,lights_pars_begin:Sv,lights_toon_fragment:Ev,lights_toon_pars_fragment:bv,lights_phong_fragment:wv,lights_phong_pars_fragment:Tv,lights_physical_fragment:Av,lights_physical_pars_fragment:Rv,lights_fragment_begin:Cv,lights_fragment_maps:Pv,lights_fragment_end:Dv,logdepthbuf_fragment:Lv,logdepthbuf_pars_fragment:Uv,logdepthbuf_pars_vertex:Iv,logdepthbuf_vertex:Nv,map_fragment:Fv,map_pars_fragment:Ov,map_particle_fragment:kv,map_particle_pars_fragment:Bv,metalnessmap_fragment:zv,metalnessmap_pars_fragment:Hv,morphinstance_vertex:Vv,morphcolor_vertex:Gv,morphnormal_vertex:Wv,morphtarget_pars_vertex:Xv,morphtarget_vertex:qv,normal_fragment_begin:jv,normal_fragment_maps:Yv,normal_pars_fragment:$v,normal_pars_vertex:Kv,normal_vertex:Zv,normalmap_pars_fragment:Jv,clearcoat_normal_fragment_begin:Qv,clearcoat_normal_fragment_maps:e0,clearcoat_pars_fragment:t0,iridescence_pars_fragment:n0,opaque_fragment:i0,packing:r0,premultiplied_alpha_fragment:s0,project_vertex:a0,dithering_fragment:o0,dithering_pars_fragment:l0,roughnessmap_fragment:c0,roughnessmap_pars_fragment:u0,shadowmap_pars_fragment:d0,shadowmap_pars_vertex:h0,shadowmap_vertex:f0,shadowmask_pars_fragment:p0,skinbase_vertex:m0,skinning_pars_vertex:_0,skinning_vertex:g0,skinnormal_vertex:v0,specularmap_fragment:x0,specularmap_pars_fragment:M0,tonemapping_fragment:S0,tonemapping_pars_fragment:y0,transmission_fragment:E0,transmission_pars_fragment:b0,uv_pars_fragment:w0,uv_pars_vertex:T0,uv_vertex:A0,worldpos_vertex:R0,background_vert:C0,background_frag:P0,backgroundCube_vert:D0,backgroundCube_frag:L0,cube_vert:U0,cube_frag:I0,depth_vert:N0,depth_frag:F0,distanceRGBA_vert:O0,distanceRGBA_frag:k0,equirect_vert:B0,equirect_frag:z0,linedashed_vert:H0,linedashed_frag:V0,meshbasic_vert:G0,meshbasic_frag:W0,meshlambert_vert:X0,meshlambert_frag:q0,meshmatcap_vert:j0,meshmatcap_frag:Y0,meshnormal_vert:$0,meshnormal_frag:K0,meshphong_vert:Z0,meshphong_frag:J0,meshphysical_vert:Q0,meshphysical_frag:ex,meshtoon_vert:tx,meshtoon_frag:nx,points_vert:ix,points_frag:rx,shadow_vert:sx,shadow_frag:ax,sprite_vert:ox,sprite_frag:lx},fe={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Hn={basic:{uniforms:jt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:jt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new st(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:jt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:jt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:jt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new st(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:jt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:jt([fe.points,fe.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:jt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:jt([fe.common,fe.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:jt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:jt([fe.sprite,fe.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:jt([fe.common,fe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:jt([fe.lights,fe.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Hn.physical={uniforms:jt([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const ha={r:0,b:0,g:0},Yi=new hi,cx=new St;function ux(n,e,t,i,r,s,a){const o=new st(0);let l=s===!0?0:1,c,u,d=null,f=0,m=null;function _(E){let v=E.isScene===!0?E.background:null;return v&&v.isTexture&&(v=(E.backgroundBlurriness>0?t:e).get(v)),v}function g(E){let v=!1;const x=_(E);x===null?h(o,l):x&&x.isColor&&(h(x,1),v=!0);const U=n.xr.getEnvironmentBlendMode();U==="additive"?i.buffers.color.setClear(0,0,0,1,a):U==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(E,v){const x=_(v);x&&(x.isCubeTexture||x.mapping===so)?(u===void 0&&(u=new Ft(new Wn(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:Jr(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(U,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Yi.copy(v.backgroundRotation),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(cx.makeRotationFromEuler(Yi)),u.material.toneMapped=nt.getTransfer(x.colorSpace)!==dt,(d!==x||f!==x.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,d=x,f=x.version,m=n.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Ft(new Hs(2,2),new En({name:"BackgroundMaterial",uniforms:Jr(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=nt.getTransfer(x.colorSpace)!==dt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||f!==x.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,d=x,f=x.version,m=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function h(E,v){E.getRGB(ha,df(n)),i.buffers.color.setClear(ha.r,ha.g,ha.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(E,v=1){o.set(E),l=v,h(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,h(o,l)},render:g,addToRenderList:p}}function dx(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,a=!1;function o(S,T,V,k,K){let Z=!1;const Y=d(k,V,T);s!==Y&&(s=Y,c(s.object)),Z=m(S,k,V,K),Z&&_(S,k,V,K),K!==null&&e.update(K,n.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,x(S,T,V,k),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function d(S,T,V){const k=V.wireframe===!0;let K=i[S.id];K===void 0&&(K={},i[S.id]=K);let Z=K[T.id];Z===void 0&&(Z={},K[T.id]=Z);let Y=Z[k];return Y===void 0&&(Y=f(l()),Z[k]=Y),Y}function f(S){const T=[],V=[],k=[];for(let K=0;K<t;K++)T[K]=0,V[K]=0,k[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:V,attributeDivisors:k,object:S,attributes:{},index:null}}function m(S,T,V,k){const K=s.attributes,Z=T.attributes;let Y=0;const Q=V.getAttributes();for(const G in Q)if(Q[G].location>=0){const pe=K[G];let ne=Z[G];if(ne===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(ne=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(ne=S.instanceColor)),pe===void 0||pe.attribute!==ne||ne&&pe.data!==ne.data)return!0;Y++}return s.attributesNum!==Y||s.index!==k}function _(S,T,V,k){const K={},Z=T.attributes;let Y=0;const Q=V.getAttributes();for(const G in Q)if(Q[G].location>=0){let pe=Z[G];pe===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(pe=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(pe=S.instanceColor));const ne={};ne.attribute=pe,pe&&pe.data&&(ne.data=pe.data),K[G]=ne,Y++}s.attributes=K,s.attributesNum=Y,s.index=k}function g(){const S=s.newAttributes;for(let T=0,V=S.length;T<V;T++)S[T]=0}function p(S){h(S,0)}function h(S,T){const V=s.newAttributes,k=s.enabledAttributes,K=s.attributeDivisors;V[S]=1,k[S]===0&&(n.enableVertexAttribArray(S),k[S]=1),K[S]!==T&&(n.vertexAttribDivisor(S,T),K[S]=T)}function E(){const S=s.newAttributes,T=s.enabledAttributes;for(let V=0,k=T.length;V<k;V++)T[V]!==S[V]&&(n.disableVertexAttribArray(V),T[V]=0)}function v(S,T,V,k,K,Z,Y){Y===!0?n.vertexAttribIPointer(S,T,V,K,Z):n.vertexAttribPointer(S,T,V,k,K,Z)}function x(S,T,V,k){g();const K=k.attributes,Z=V.getAttributes(),Y=T.defaultAttributeValues;for(const Q in Z){const G=Z[Q];if(G.location>=0){let ce=K[Q];if(ce===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(ce=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(ce=S.instanceColor)),ce!==void 0){const pe=ce.normalized,ne=ce.itemSize,ue=e.get(ce);if(ue===void 0)continue;const Ue=ue.buffer,q=ue.type,re=ue.bytesPerElement,ve=q===n.INT||q===n.UNSIGNED_INT||ce.gpuType===Tc;if(ce.isInterleavedBufferAttribute){const de=ce.data,De=de.stride,Oe=ce.offset;if(de.isInstancedInterleavedBuffer){for(let le=0;le<G.locationSize;le++)h(G.location+le,de.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let le=0;le<G.locationSize;le++)p(G.location+le);n.bindBuffer(n.ARRAY_BUFFER,Ue);for(let le=0;le<G.locationSize;le++)v(G.location+le,ne/G.locationSize,q,pe,De*re,(Oe+ne/G.locationSize*le)*re,ve)}else{if(ce.isInstancedBufferAttribute){for(let de=0;de<G.locationSize;de++)h(G.location+de,ce.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let de=0;de<G.locationSize;de++)p(G.location+de);n.bindBuffer(n.ARRAY_BUFFER,Ue);for(let de=0;de<G.locationSize;de++)v(G.location+de,ne/G.locationSize,q,pe,ne*re,ne/G.locationSize*de*re,ve)}}else if(Y!==void 0){const pe=Y[Q];if(pe!==void 0)switch(pe.length){case 2:n.vertexAttrib2fv(G.location,pe);break;case 3:n.vertexAttrib3fv(G.location,pe);break;case 4:n.vertexAttrib4fv(G.location,pe);break;default:n.vertexAttrib1fv(G.location,pe)}}}}E()}function U(){P();for(const S in i){const T=i[S];for(const V in T){const k=T[V];for(const K in k)u(k[K].object),delete k[K];delete T[V]}delete i[S]}}function C(S){if(i[S.id]===void 0)return;const T=i[S.id];for(const V in T){const k=T[V];for(const K in k)u(k[K].object),delete k[K];delete T[V]}delete i[S.id]}function R(S){for(const T in i){const V=i[T];if(V[S.id]===void 0)continue;const k=V[S.id];for(const K in k)u(k[K].object),delete k[K];delete V[S.id]}}function P(){b(),a=!0,s!==r&&(s=r,c(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:b,dispose:U,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:g,enableAttribute:p,disableUnusedAttributes:E}}function hx(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function a(c,u,d){d!==0&&(n.drawArraysInstanced(i,c,u,d),t.update(u,i,d))}function o(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let m=0;for(let _=0;_<d;_++)m+=u[_];t.update(m,i,1)}function l(c,u,d,f){if(d===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<c.length;_++)a(c[_],u[_],f[_]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,d);let _=0;for(let g=0;g<d;g++)_+=u[g]*f[g];t.update(_,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function fx(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(R){return!(R!==yn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const P=R===lr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==di&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Nn&&!P)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),U=_>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:E,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:U,maxSamples:C}}function px(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new Ri,o=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const m=d.length!==0||f||i!==0||r;return r=f,i=d.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,m){const _=d.clippingPlanes,g=d.clipIntersection,p=d.clipShadows,h=n.get(d);if(!r||_===null||_.length===0||s&&!p)s?u(null):c();else{const E=s?0:i,v=E*4;let x=h.clippingState||null;l.value=x,x=u(_,f,v,m);for(let U=0;U!==v;++U)x[U]=t[U];h.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,m,_){const g=d!==null?d.length:0;let p=null;if(g!==0){if(p=l.value,_!==!0||p===null){const h=m+g*4,E=f.matrixWorldInverse;o.getNormalMatrix(E),(p===null||p.length<h)&&(p=new Float32Array(h));for(let v=0,x=m;v!==g;++v,x+=4)a.copy(d[v]).applyMatrix4(E,o),a.normal.toArray(p,x),p[x+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function mx(n){let e=new WeakMap;function t(a,o){return o===Tl?a.mapping=Yr:o===Al&&(a.mapping=$r),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Tl||o===Al)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Tg(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class _f extends hf{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Dr=4,Xu=[.125,.215,.35,.446,.526,.582],Qi=20,Go=new _f,qu=new st;let Wo=null,Xo=0,qo=0,jo=!1;const Ki=(1+Math.sqrt(5))/2,Tr=1/Ki,ju=[new F(-Ki,Tr,0),new F(Ki,Tr,0),new F(-Tr,0,Ki),new F(Tr,0,Ki),new F(0,Ki,-Tr),new F(0,Ki,Tr),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)];class Yu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Wo=this._renderer.getRenderTarget(),Xo=this._renderer.getActiveCubeFace(),qo=this._renderer.getActiveMipmapLevel(),jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ku(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Wo,Xo,qo),this._renderer.xr.enabled=jo,e.scissorTest=!1,fa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Yr||e.mapping===$r?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wo=this._renderer.getRenderTarget(),Xo=this._renderer.getActiveCubeFace(),qo=this._renderer.getActiveMipmapLevel(),jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Xn,minFilter:Xn,generateMipmaps:!1,type:lr,format:yn,colorSpace:ts,depthBuffer:!1},r=$u(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$u(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_x(s)),this._blurMaterial=gx(s,e,t)}return r}_compileMaterial(e){const t=new Ft(this._lodPlanes[0],e);this._renderer.compile(t,Go)}_sceneToCubeUV(e,t,i,r){const o=new dn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(qu),u.toneMapping=Oi,u.autoClear=!1;const m=new Nc({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1}),_=new Ft(new Wn,m);let g=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,g=!0):(m.color.copy(qu),g=!0);for(let h=0;h<6;h++){const E=h%3;E===0?(o.up.set(0,l[h],0),o.lookAt(c[h],0,0)):E===1?(o.up.set(0,0,l[h]),o.lookAt(0,c[h],0)):(o.up.set(0,l[h],0),o.lookAt(0,0,c[h]));const v=this._cubeSize;fa(r,E*v,h>2?v:0,v,v),u.setRenderTarget(r),g&&u.render(_,o),u.render(e,o)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=p}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Yr||e.mapping===$r;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ku());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Ft(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;fa(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Go)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ju[(r-s-1)%ju.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new Ft(this._lodPlanes[r],c),f=c.uniforms,m=this._sizeLods[i]-1,_=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Qi-1),g=s/_,p=isFinite(s)?1+Math.floor(u*g):Qi;p>Qi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Qi}`);const h=[];let E=0;for(let R=0;R<Qi;++R){const P=R/g,b=Math.exp(-P*P/2);h.push(b),R===0?E+=b:R<p&&(E+=2*b)}for(let R=0;R<h.length;R++)h[R]=h[R]/E;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=h,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:v}=this;f.dTheta.value=_,f.mipInt.value=v-i;const x=this._sizeLods[r],U=3*x*(r>v-Dr?r-v+Dr:0),C=4*(this._cubeSize-x);fa(t,U,C,3*x,2*x),l.setRenderTarget(t),l.render(d,Go)}}function _x(n){const e=[],t=[],i=[];let r=n;const s=n-Dr+1+Xu.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let l=1/o;a>n-Dr?l=Xu[a-n+Dr-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,_=6,g=3,p=2,h=1,E=new Float32Array(g*_*m),v=new Float32Array(p*_*m),x=new Float32Array(h*_*m);for(let C=0;C<m;C++){const R=C%3*2/3-1,P=C>2?0:-1,b=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];E.set(b,g*_*C),v.set(f,p*_*C);const S=[C,C,C,C,C,C];x.set(S,h*_*C)}const U=new _i;U.setAttribute("position",new $n(E,g)),U.setAttribute("uv",new $n(v,p)),U.setAttribute("faceIndex",new $n(x,h)),e.push(U),r>Dr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function $u(n,e,t){const i=new Yn(n,e,t);return i.texture.mapping=so,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fa(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function gx(n,e,t){const i=new Float32Array(Qi),r=new F(0,1,0);return new En({name:"SphericalGaussianBlur",defines:{n:Qi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Fc(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Ku(){return new En({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fc(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Zu(){return new En({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Fc(){return`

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
	`}function vx(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Tl||l===Al,u=l===Yr||l===$r;if(c||u){let d=e.get(o);const f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Yu(n)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const m=o.image;return c&&m&&m.height>0||u&&m&&r(m)?(t===null&&(t=new Yu(n)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function r(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function xx(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&_s("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Mx(n,e,t,i){const r={},s=new WeakMap;function a(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const _ in f.attributes)e.remove(f.attributes[_]);for(const _ in f.morphAttributes){const g=f.morphAttributes[_];for(let p=0,h=g.length;p<h;p++)e.remove(g[p])}f.removeEventListener("dispose",a),delete r[f.id];const m=s.get(f);m&&(e.remove(m),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function l(d){const f=d.attributes;for(const _ in f)e.update(f[_],n.ARRAY_BUFFER);const m=d.morphAttributes;for(const _ in m){const g=m[_];for(let p=0,h=g.length;p<h;p++)e.update(g[p],n.ARRAY_BUFFER)}}function c(d){const f=[],m=d.index,_=d.attributes.position;let g=0;if(m!==null){const E=m.array;g=m.version;for(let v=0,x=E.length;v<x;v+=3){const U=E[v+0],C=E[v+1],R=E[v+2];f.push(U,C,C,R,R,U)}}else if(_!==void 0){const E=_.array;g=_.version;for(let v=0,x=E.length/3-1;v<x;v+=3){const U=v+0,C=v+1,R=v+2;f.push(U,C,C,R,R,U)}}else return;const p=new(sf(f)?uf:cf)(f,1);p.version=g;const h=s.get(d);h&&e.remove(h),s.set(d,p)}function u(d){const f=s.get(d);if(f){const m=d.index;m!==null&&f.version<m.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function Sx(n,e,t){let i;function r(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,m){n.drawElements(i,m,s,f*a),t.update(m,i,1)}function c(f,m,_){_!==0&&(n.drawElementsInstanced(i,m,s,f*a,_),t.update(m,i,_))}function u(f,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,f,0,_);let p=0;for(let h=0;h<_;h++)p+=m[h];t.update(p,i,1)}function d(f,m,_,g){if(_===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<f.length;h++)c(f[h]/a,m[h],g[h]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,s,f,0,g,0,_);let h=0;for(let E=0;E<_;E++)h+=m[E]*g[E];t.update(h,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function yx(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Ex(n,e,t){const i=new WeakMap,r=new Rt;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let f=i.get(o);if(f===void 0||f.count!==d){let S=function(){P.dispose(),i.delete(o),o.removeEventListener("dispose",S)};var m=S;f!==void 0&&f.texture.dispose();const _=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],E=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let x=0;_===!0&&(x=1),g===!0&&(x=2),p===!0&&(x=3);let U=o.attributes.position.count*x,C=1;U>e.maxTextureSize&&(C=Math.ceil(U/e.maxTextureSize),U=e.maxTextureSize);const R=new Float32Array(U*C*4*d),P=new of(R,U,C,d);P.type=Nn,P.needsUpdate=!0;const b=x*4;for(let T=0;T<d;T++){const V=h[T],k=E[T],K=v[T],Z=U*C*4*T;for(let Y=0;Y<V.count;Y++){const Q=Y*b;_===!0&&(r.fromBufferAttribute(V,Y),R[Z+Q+0]=r.x,R[Z+Q+1]=r.y,R[Z+Q+2]=r.z,R[Z+Q+3]=0),g===!0&&(r.fromBufferAttribute(k,Y),R[Z+Q+4]=r.x,R[Z+Q+5]=r.y,R[Z+Q+6]=r.z,R[Z+Q+7]=0),p===!0&&(r.fromBufferAttribute(K,Y),R[Z+Q+8]=r.x,R[Z+Q+9]=r.y,R[Z+Q+10]=r.z,R[Z+Q+11]=K.itemSize===4?r.w:1)}}f={count:d,texture:P,size:new Ke(U,C)},i.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let _=0;for(let p=0;p<c.length;p++)_+=c[p];const g=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function bx(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return d}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}class Oc extends Zt{constructor(e,t,i,r,s,a,o,l,c,u=Br){if(u!==Br&&u!==Zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Br&&(i=Hi),i===void 0&&u===Zr&&(i=Kr),super(null,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Xt,this.minFilter=l!==void 0?l:Xt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const gf=new Zt,Ju=new Oc(1,1),vf=new of,xf=new ug,Mf=new ff,Qu=[],ed=[],td=new Float32Array(16),nd=new Float32Array(9),id=new Float32Array(4);function rs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Qu[r];if(s===void 0&&(s=new Float32Array(r),Qu[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Dt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Lt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function co(n,e){let t=ed[e];t===void 0&&(t=new Int32Array(e),ed[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function wx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Tx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2fv(this.addr,e),Lt(t,e)}}function Ax(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;n.uniform3fv(this.addr,e),Lt(t,e)}}function Rx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4fv(this.addr,e),Lt(t,e)}}function Cx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Dt(t,i))return;id.set(i),n.uniformMatrix2fv(this.addr,!1,id),Lt(t,i)}}function Px(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Dt(t,i))return;nd.set(i),n.uniformMatrix3fv(this.addr,!1,nd),Lt(t,i)}}function Dx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Dt(t,i))return;td.set(i),n.uniformMatrix4fv(this.addr,!1,td),Lt(t,i)}}function Lx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ux(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2iv(this.addr,e),Lt(t,e)}}function Ix(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;n.uniform3iv(this.addr,e),Lt(t,e)}}function Nx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4iv(this.addr,e),Lt(t,e)}}function Fx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ox(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2uiv(this.addr,e),Lt(t,e)}}function kx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;n.uniform3uiv(this.addr,e),Lt(t,e)}}function Bx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4uiv(this.addr,e),Lt(t,e)}}function zx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Ju.compareFunction=nf,s=Ju):s=gf,t.setTexture2D(e||s,r)}function Hx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||xf,r)}function Vx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Mf,r)}function Gx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||vf,r)}function Wx(n){switch(n){case 5126:return wx;case 35664:return Tx;case 35665:return Ax;case 35666:return Rx;case 35674:return Cx;case 35675:return Px;case 35676:return Dx;case 5124:case 35670:return Lx;case 35667:case 35671:return Ux;case 35668:case 35672:return Ix;case 35669:case 35673:return Nx;case 5125:return Fx;case 36294:return Ox;case 36295:return kx;case 36296:return Bx;case 35678:case 36198:case 36298:case 36306:case 35682:return zx;case 35679:case 36299:case 36307:return Hx;case 35680:case 36300:case 36308:case 36293:return Vx;case 36289:case 36303:case 36311:case 36292:return Gx}}function Xx(n,e){n.uniform1fv(this.addr,e)}function qx(n,e){const t=rs(e,this.size,2);n.uniform2fv(this.addr,t)}function jx(n,e){const t=rs(e,this.size,3);n.uniform3fv(this.addr,t)}function Yx(n,e){const t=rs(e,this.size,4);n.uniform4fv(this.addr,t)}function $x(n,e){const t=rs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Kx(n,e){const t=rs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Zx(n,e){const t=rs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Jx(n,e){n.uniform1iv(this.addr,e)}function Qx(n,e){n.uniform2iv(this.addr,e)}function eM(n,e){n.uniform3iv(this.addr,e)}function tM(n,e){n.uniform4iv(this.addr,e)}function nM(n,e){n.uniform1uiv(this.addr,e)}function iM(n,e){n.uniform2uiv(this.addr,e)}function rM(n,e){n.uniform3uiv(this.addr,e)}function sM(n,e){n.uniform4uiv(this.addr,e)}function aM(n,e,t){const i=this.cache,r=e.length,s=co(t,r);Dt(i,s)||(n.uniform1iv(this.addr,s),Lt(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||gf,s[a])}function oM(n,e,t){const i=this.cache,r=e.length,s=co(t,r);Dt(i,s)||(n.uniform1iv(this.addr,s),Lt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||xf,s[a])}function lM(n,e,t){const i=this.cache,r=e.length,s=co(t,r);Dt(i,s)||(n.uniform1iv(this.addr,s),Lt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Mf,s[a])}function cM(n,e,t){const i=this.cache,r=e.length,s=co(t,r);Dt(i,s)||(n.uniform1iv(this.addr,s),Lt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||vf,s[a])}function uM(n){switch(n){case 5126:return Xx;case 35664:return qx;case 35665:return jx;case 35666:return Yx;case 35674:return $x;case 35675:return Kx;case 35676:return Zx;case 5124:case 35670:return Jx;case 35667:case 35671:return Qx;case 35668:case 35672:return eM;case 35669:case 35673:return tM;case 5125:return nM;case 36294:return iM;case 36295:return rM;case 36296:return sM;case 35678:case 36198:case 36298:case 36306:case 35682:return aM;case 35679:case 36299:case 36307:return oM;case 35680:case 36300:case 36308:case 36293:return lM;case 36289:case 36303:case 36311:case 36292:return cM}}class dM{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Wx(t.type)}}class hM{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=uM(t.type)}}class fM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const Yo=/(\w+)(\])?(\[|\.)?/g;function rd(n,e){n.seq.push(e),n.map[e.id]=e}function pM(n,e,t){const i=n.name,r=i.length;for(Yo.lastIndex=0;;){const s=Yo.exec(i),a=Yo.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){rd(t,c===void 0?new dM(o,n,e):new hM(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new fM(o),rd(t,d)),t=d}}}class La{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);pM(s,a,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function sd(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const mM=37297;let _M=0;function gM(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const ad=new Xe;function vM(n){nt._getMatrix(ad,nt.workingColorSpace,n);const e=`mat3( ${ad.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(n)){case ao:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function od(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+gM(n.getShaderSource(e),a)}else return r}function xM(n,e){const t=vM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function MM(n,e){let t;switch(e){case S_:t="Linear";break;case y_:t="Reinhard";break;case E_:t="Cineon";break;case b_:t="ACESFilmic";break;case T_:t="AgX";break;case A_:t="Neutral";break;case w_:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const pa=new F;function SM(){nt.getLuminanceCoefficients(pa);const n=pa.x.toFixed(4),e=pa.y.toFixed(4),t=pa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gs).join(`
`)}function EM(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function bM(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function gs(n){return n!==""}function ld(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function cd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const wM=/^[ \t]*#include +<([\w\d./]+)>/gm;function nc(n){return n.replace(wM,AM)}const TM=new Map;function AM(n,e){let t=$e[e];if(t===void 0){const i=TM.get(e);if(i!==void 0)t=$e[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return nc(t)}const RM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ud(n){return n.replace(RM,CM)}function CM(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function dd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function PM(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Wh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===e_?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===oi&&(e="SHADOWMAP_TYPE_VSM"),e}function DM(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Yr:case $r:e="ENVMAP_TYPE_CUBE";break;case so:e="ENVMAP_TYPE_CUBE_UV";break}return e}function LM(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case $r:e="ENVMAP_MODE_REFRACTION";break}return e}function UM(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Xh:e="ENVMAP_BLENDING_MULTIPLY";break;case x_:e="ENVMAP_BLENDING_MIX";break;case M_:e="ENVMAP_BLENDING_ADD";break}return e}function IM(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function NM(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=PM(t),c=DM(t),u=LM(t),d=UM(t),f=IM(t),m=yM(t),_=EM(s),g=r.createProgram();let p,h,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(gs).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(gs).join(`
`),h.length>0&&(h+=`
`)):(p=[dd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gs).join(`
`),h=[dd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Oi?"#define TONE_MAPPING":"",t.toneMapping!==Oi?$e.tonemapping_pars_fragment:"",t.toneMapping!==Oi?MM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,xM("linearToOutputTexel",t.outputColorSpace),SM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(gs).join(`
`)),a=nc(a),a=ld(a,t),a=cd(a,t),o=nc(o),o=ld(o,t),o=cd(o,t),a=ud(a),o=ud(o),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",t.glslVersion===Pr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const v=E+p+a,x=E+h+o,U=sd(r,r.VERTEX_SHADER,v),C=sd(r,r.FRAGMENT_SHADER,x);r.attachShader(g,U),r.attachShader(g,C),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function R(T){if(n.debug.checkShaderErrors){const V=r.getProgramInfoLog(g).trim(),k=r.getShaderInfoLog(U).trim(),K=r.getShaderInfoLog(C).trim();let Z=!0,Y=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,U,C);else{const Q=od(r,U,"vertex"),G=od(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+V+`
`+Q+`
`+G)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(k===""||K==="")&&(Y=!1);Y&&(T.diagnostics={runnable:Z,programLog:V,vertexShader:{log:k,prefix:p},fragmentShader:{log:K,prefix:h}})}r.deleteShader(U),r.deleteShader(C),P=new La(r,g),b=bM(r,g)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(g,mM)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_M++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=U,this.fragmentShader=C,this}let FM=0;class OM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new kM(e),t.set(e,i)),i}}class kM{constructor(e){this.id=FM++,this.code=e,this.usedTimes=0}}function BM(n,e,t,i,r,s,a){const o=new Ic,l=new OM,c=new Set,u=[],d=r.logarithmicDepthBuffer,f=r.vertexTextures;let m=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,S,T,V,k){const K=V.fog,Z=k.geometry,Y=b.isMeshStandardMaterial?V.environment:null,Q=(b.isMeshStandardMaterial?t:e).get(b.envMap||Y),G=Q&&Q.mapping===so?Q.image.height:null,ce=_[b.type];b.precision!==null&&(m=r.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));const pe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ne=pe!==void 0?pe.length:0;let ue=0;Z.morphAttributes.position!==void 0&&(ue=1),Z.morphAttributes.normal!==void 0&&(ue=2),Z.morphAttributes.color!==void 0&&(ue=3);let Ue,q,re,ve;if(ce){const lt=Hn[ce];Ue=lt.vertexShader,q=lt.fragmentShader}else Ue=b.vertexShader,q=b.fragmentShader,l.update(b),re=l.getVertexShaderID(b),ve=l.getFragmentShaderID(b);const de=n.getRenderTarget(),De=n.state.buffers.depth.getReversed(),Oe=k.isInstancedMesh===!0,le=k.isBatchedMesh===!0,$=!!b.map,be=!!b.matcap,Le=!!Q,D=!!b.aoMap,Et=!!b.lightMap,Ze=!!b.bumpMap,je=!!b.normalMap,Ne=!!b.displacementMap,ut=!!b.emissiveMap,Ie=!!b.metalnessMap,w=!!b.roughnessMap,M=b.anisotropy>0,B=b.clearcoat>0,ee=b.dispersion>0,ie=b.iridescence>0,J=b.sheen>0,we=b.transmission>0,se=M&&!!b.anisotropyMap,he=B&&!!b.clearcoatMap,Je=B&&!!b.clearcoatNormalMap,ae=B&&!!b.clearcoatRoughnessMap,Me=ie&&!!b.iridescenceMap,ke=ie&&!!b.iridescenceThicknessMap,ze=J&&!!b.sheenColorMap,Se=J&&!!b.sheenRoughnessMap,et=!!b.specularMap,Ye=!!b.specularColorMap,_t=!!b.specularIntensityMap,L=we&&!!b.transmissionMap,me=we&&!!b.thicknessMap,j=!!b.gradientMap,te=!!b.alphaMap,xe=b.alphaTest>0,_e=!!b.alphaHash,Ge=!!b.extensions;let bt=Oi;b.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(bt=n.toneMapping);const Bt={shaderID:ce,shaderType:b.type,shaderName:b.name,vertexShader:Ue,fragmentShader:q,defines:b.defines,customVertexShaderID:re,customFragmentShaderID:ve,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:le,batchingColor:le&&k._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&k.instanceColor!==null,instancingMorph:Oe&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:de===null?n.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:ts,alphaToCoverage:!!b.alphaToCoverage,map:$,matcap:be,envMap:Le,envMapMode:Le&&Q.mapping,envMapCubeUVHeight:G,aoMap:D,lightMap:Et,bumpMap:Ze,normalMap:je,displacementMap:f&&Ne,emissiveMap:ut,normalMapObjectSpace:je&&b.normalMapType===L_,normalMapTangentSpace:je&&b.normalMapType===D_,metalnessMap:Ie,roughnessMap:w,anisotropy:M,anisotropyMap:se,clearcoat:B,clearcoatMap:he,clearcoatNormalMap:Je,clearcoatRoughnessMap:ae,dispersion:ee,iridescence:ie,iridescenceMap:Me,iridescenceThicknessMap:ke,sheen:J,sheenColorMap:ze,sheenRoughnessMap:Se,specularMap:et,specularColorMap:Ye,specularIntensityMap:_t,transmission:we,transmissionMap:L,thicknessMap:me,gradientMap:j,opaque:b.transparent===!1&&b.blending===kr&&b.alphaToCoverage===!1,alphaMap:te,alphaTest:xe,alphaHash:_e,combine:b.combine,mapUv:$&&g(b.map.channel),aoMapUv:D&&g(b.aoMap.channel),lightMapUv:Et&&g(b.lightMap.channel),bumpMapUv:Ze&&g(b.bumpMap.channel),normalMapUv:je&&g(b.normalMap.channel),displacementMapUv:Ne&&g(b.displacementMap.channel),emissiveMapUv:ut&&g(b.emissiveMap.channel),metalnessMapUv:Ie&&g(b.metalnessMap.channel),roughnessMapUv:w&&g(b.roughnessMap.channel),anisotropyMapUv:se&&g(b.anisotropyMap.channel),clearcoatMapUv:he&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:Je&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:Se&&g(b.sheenRoughnessMap.channel),specularMapUv:et&&g(b.specularMap.channel),specularColorMapUv:Ye&&g(b.specularColorMap.channel),specularIntensityMapUv:_t&&g(b.specularIntensityMap.channel),transmissionMapUv:L&&g(b.transmissionMap.channel),thicknessMapUv:me&&g(b.thicknessMap.channel),alphaMapUv:te&&g(b.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(je||M),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!Z.attributes.uv&&($||te),fog:!!K,useFog:b.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:De,skinning:k.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:ue,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:bt,decodeVideoTexture:$&&b.map.isVideoTexture===!0&&nt.getTransfer(b.map.colorSpace)===dt,decodeVideoTextureEmissive:ut&&b.emissiveMap.isVideoTexture===!0&&nt.getTransfer(b.emissiveMap.colorSpace)===dt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Gn,flipSided:b.side===Kt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ge&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&b.extensions.multiDraw===!0||le)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Bt.vertexUv1s=c.has(1),Bt.vertexUv2s=c.has(2),Bt.vertexUv3s=c.has(3),c.clear(),Bt}function h(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const T in b.defines)S.push(T),S.push(b.defines[T]);return b.isRawShaderMaterial===!1&&(E(S,b),v(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function E(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function v(b,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),b.push(o.mask)}function x(b){const S=_[b.type];let T;if(S){const V=Hn[S];T=yg.clone(V.uniforms)}else T=b.uniforms;return T}function U(b,S){let T;for(let V=0,k=u.length;V<k;V++){const K=u[V];if(K.cacheKey===S){T=K,++T.usedTimes;break}}return T===void 0&&(T=new NM(n,S,b,s),u.push(T)),T}function C(b){if(--b.usedTimes===0){const S=u.indexOf(b);u[S]=u[u.length-1],u.pop(),b.destroy()}}function R(b){l.remove(b)}function P(){l.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:x,acquireProgram:U,releaseProgram:C,releaseShaderCache:R,programs:u,dispose:P}}function zM(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function HM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function hd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function fd(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(d,f,m,_,g,p){let h=n[e];return h===void 0?(h={id:d.id,object:d,geometry:f,material:m,groupOrder:_,renderOrder:d.renderOrder,z:g,group:p},n[e]=h):(h.id=d.id,h.object=d,h.geometry=f,h.material=m,h.groupOrder=_,h.renderOrder=d.renderOrder,h.z=g,h.group=p),e++,h}function o(d,f,m,_,g,p){const h=a(d,f,m,_,g,p);m.transmission>0?i.push(h):m.transparent===!0?r.push(h):t.push(h)}function l(d,f,m,_,g,p){const h=a(d,f,m,_,g,p);m.transmission>0?i.unshift(h):m.transparent===!0?r.unshift(h):t.unshift(h)}function c(d,f){t.length>1&&t.sort(d||HM),i.length>1&&i.sort(f||hd),r.length>1&&r.sort(f||hd)}function u(){for(let d=e,f=n.length;d<f;d++){const m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function VM(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new fd,n.set(i,[a])):r>=s.length?(a=new fd,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function GM(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new st};break;case"SpotLight":t={position:new F,direction:new F,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function WM(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let XM=0;function qM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function jM(n){const e=new GM,t=WM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);const r=new F,s=new St,a=new St;function o(c){let u=0,d=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let m=0,_=0,g=0,p=0,h=0,E=0,v=0,x=0,U=0,C=0,R=0;c.sort(qM);for(let b=0,S=c.length;b<S;b++){const T=c[b],V=T.color,k=T.intensity,K=T.distance,Z=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=V.r*k,d+=V.g*k,f+=V.b*k;else if(T.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(T.sh.coefficients[Y],k);R++}else if(T.isDirectionalLight){const Y=e.get(T);if(Y.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const Q=T.shadow,G=t.get(T);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,i.directionalShadow[m]=G,i.directionalShadowMap[m]=Z,i.directionalShadowMatrix[m]=T.shadow.matrix,E++}i.directional[m]=Y,m++}else if(T.isSpotLight){const Y=e.get(T);Y.position.setFromMatrixPosition(T.matrixWorld),Y.color.copy(V).multiplyScalar(k),Y.distance=K,Y.coneCos=Math.cos(T.angle),Y.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),Y.decay=T.decay,i.spot[g]=Y;const Q=T.shadow;if(T.map&&(i.spotLightMap[U]=T.map,U++,Q.updateMatrices(T),T.castShadow&&C++),i.spotLightMatrix[g]=Q.matrix,T.castShadow){const G=t.get(T);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,i.spotShadow[g]=G,i.spotShadowMap[g]=Z,x++}g++}else if(T.isRectAreaLight){const Y=e.get(T);Y.color.copy(V).multiplyScalar(k),Y.halfWidth.set(T.width*.5,0,0),Y.halfHeight.set(0,T.height*.5,0),i.rectArea[p]=Y,p++}else if(T.isPointLight){const Y=e.get(T);if(Y.color.copy(T.color).multiplyScalar(T.intensity),Y.distance=T.distance,Y.decay=T.decay,T.castShadow){const Q=T.shadow,G=t.get(T);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,G.shadowCameraNear=Q.camera.near,G.shadowCameraFar=Q.camera.far,i.pointShadow[_]=G,i.pointShadowMap[_]=Z,i.pointShadowMatrix[_]=T.shadow.matrix,v++}i.point[_]=Y,_++}else if(T.isHemisphereLight){const Y=e.get(T);Y.skyColor.copy(T.color).multiplyScalar(k),Y.groundColor.copy(T.groundColor).multiplyScalar(k),i.hemi[h]=Y,h++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=fe.LTC_FLOAT_1,i.rectAreaLTC2=fe.LTC_FLOAT_2):(i.rectAreaLTC1=fe.LTC_HALF_1,i.rectAreaLTC2=fe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;const P=i.hash;(P.directionalLength!==m||P.pointLength!==_||P.spotLength!==g||P.rectAreaLength!==p||P.hemiLength!==h||P.numDirectionalShadows!==E||P.numPointShadows!==v||P.numSpotShadows!==x||P.numSpotMaps!==U||P.numLightProbes!==R)&&(i.directional.length=m,i.spot.length=g,i.rectArea.length=p,i.point.length=_,i.hemi.length=h,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=x+U-C,i.spotLightMap.length=U,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=R,P.directionalLength=m,P.pointLength=_,P.spotLength=g,P.rectAreaLength=p,P.hemiLength=h,P.numDirectionalShadows=E,P.numPointShadows=v,P.numSpotShadows=x,P.numSpotMaps=U,P.numLightProbes=R,i.version=XM++)}function l(c,u){let d=0,f=0,m=0,_=0,g=0;const p=u.matrixWorldInverse;for(let h=0,E=c.length;h<E;h++){const v=c[h];if(v.isDirectionalLight){const x=i.directional[d];x.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(p),d++}else if(v.isSpotLight){const x=i.spot[m];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(p),m++}else if(v.isRectAreaLight){const x=i.rectArea[_];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),a.identity(),s.copy(v.matrixWorld),s.premultiply(p),a.extractRotation(s),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){const x=i.point[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){const x=i.hemi[g];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:i}}function pd(n){const e=new jM(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function YM(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new pd(n),e.set(r,[o])):s>=a.length?(o=new pd(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}class $M extends zs{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=C_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class KM extends zs{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ZM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,JM=`uniform sampler2D shadow_pass;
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
}`;function QM(n,e,t){let i=new pf;const r=new Ke,s=new Ke,a=new Rt,o=new $M({depthPacking:P_}),l=new KM,c={},u=t.maxTextureSize,d={[zi]:Kt,[Kt]:zi,[Gn]:Gn},f=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:ZM,fragmentShader:JM}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const _=new _i;_.setAttribute("position",new $n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Ft(_,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wh;let h=this.type;this.render=function(C,R,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||C.length===0)return;const b=n.getRenderTarget(),S=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),V=n.state;V.setBlending(Fi),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const k=h!==oi&&this.type===oi,K=h===oi&&this.type!==oi;for(let Z=0,Y=C.length;Z<Y;Z++){const Q=C[Z],G=Q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const ce=G.getFrameExtents();if(r.multiply(ce),s.copy(G.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ce.x),r.x=s.x*ce.x,G.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ce.y),r.y=s.y*ce.y,G.mapSize.y=s.y)),G.map===null||k===!0||K===!0){const ne=this.type!==oi?{minFilter:Xt,magFilter:Xt}:{};G.map!==null&&G.map.dispose(),G.map=new Yn(r.x,r.y,ne),G.map.texture.name=Q.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();const pe=G.getViewportCount();for(let ne=0;ne<pe;ne++){const ue=G.getViewport(ne);a.set(s.x*ue.x,s.y*ue.y,s.x*ue.z,s.y*ue.w),V.viewport(a),G.updateMatrices(Q,ne),i=G.getFrustum(),x(R,P,G.camera,Q,this.type)}G.isPointLightShadow!==!0&&this.type===oi&&E(G,P),G.needsUpdate=!1}h=this.type,p.needsUpdate=!1,n.setRenderTarget(b,S,T)};function E(C,R){const P=e.update(g);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,m.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Yn(r.x,r.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(R,null,P,f,g,null),m.uniforms.shadow_pass.value=C.mapPass.texture,m.uniforms.resolution.value=C.mapSize,m.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(R,null,P,m,g,null)}function v(C,R,P,b){let S=null;const T=P.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(T!==void 0)S=T;else if(S=P.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const V=S.uuid,k=R.uuid;let K=c[V];K===void 0&&(K={},c[V]=K);let Z=K[k];Z===void 0&&(Z=S.clone(),K[k]=Z,R.addEventListener("dispose",U)),S=Z}if(S.visible=R.visible,S.wireframe=R.wireframe,b===oi?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:d[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const V=n.properties.get(S);V.light=P}return S}function x(C,R,P,b,S){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&S===oi)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,C.matrixWorld);const k=e.update(C),K=C.material;if(Array.isArray(K)){const Z=k.groups;for(let Y=0,Q=Z.length;Y<Q;Y++){const G=Z[Y],ce=K[G.materialIndex];if(ce&&ce.visible){const pe=v(C,ce,b,S);C.onBeforeShadow(n,C,R,P,k,pe,G),n.renderBufferDirect(P,null,k,pe,C,G),C.onAfterShadow(n,C,R,P,k,pe,G)}}}else if(K.visible){const Z=v(C,K,b,S);C.onBeforeShadow(n,C,R,P,k,Z,null),n.renderBufferDirect(P,null,k,Z,C,null),C.onAfterShadow(n,C,R,P,k,Z,null)}}const V=C.children;for(let k=0,K=V.length;k<K;k++)x(V[k],R,P,b,S)}function U(C){C.target.removeEventListener("dispose",U);for(const P in c){const b=c[P],S=C.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const eS={[xl]:Ml,[Sl]:bl,[yl]:wl,[jr]:El,[Ml]:xl,[bl]:Sl,[wl]:yl,[El]:jr};function tS(n,e){function t(){let L=!1;const me=new Rt;let j=null;const te=new Rt(0,0,0,0);return{setMask:function(xe){j!==xe&&!L&&(n.colorMask(xe,xe,xe,xe),j=xe)},setLocked:function(xe){L=xe},setClear:function(xe,_e,Ge,bt,Bt){Bt===!0&&(xe*=bt,_e*=bt,Ge*=bt),me.set(xe,_e,Ge,bt),te.equals(me)===!1&&(n.clearColor(xe,_e,Ge,bt),te.copy(me))},reset:function(){L=!1,j=null,te.set(-1,0,0,0)}}}function i(){let L=!1,me=!1,j=null,te=null,xe=null;return{setReversed:function(_e){if(me!==_e){const Ge=e.get("EXT_clip_control");me?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT);const bt=xe;xe=null,this.setClear(bt)}me=_e},getReversed:function(){return me},setTest:function(_e){_e?de(n.DEPTH_TEST):De(n.DEPTH_TEST)},setMask:function(_e){j!==_e&&!L&&(n.depthMask(_e),j=_e)},setFunc:function(_e){if(me&&(_e=eS[_e]),te!==_e){switch(_e){case xl:n.depthFunc(n.NEVER);break;case Ml:n.depthFunc(n.ALWAYS);break;case Sl:n.depthFunc(n.LESS);break;case jr:n.depthFunc(n.LEQUAL);break;case yl:n.depthFunc(n.EQUAL);break;case El:n.depthFunc(n.GEQUAL);break;case bl:n.depthFunc(n.GREATER);break;case wl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}te=_e}},setLocked:function(_e){L=_e},setClear:function(_e){xe!==_e&&(me&&(_e=1-_e),n.clearDepth(_e),xe=_e)},reset:function(){L=!1,j=null,te=null,xe=null,me=!1}}}function r(){let L=!1,me=null,j=null,te=null,xe=null,_e=null,Ge=null,bt=null,Bt=null;return{setTest:function(lt){L||(lt?de(n.STENCIL_TEST):De(n.STENCIL_TEST))},setMask:function(lt){me!==lt&&!L&&(n.stencilMask(lt),me=lt)},setFunc:function(lt,An,Qn){(j!==lt||te!==An||xe!==Qn)&&(n.stencilFunc(lt,An,Qn),j=lt,te=An,xe=Qn)},setOp:function(lt,An,Qn){(_e!==lt||Ge!==An||bt!==Qn)&&(n.stencilOp(lt,An,Qn),_e=lt,Ge=An,bt=Qn)},setLocked:function(lt){L=lt},setClear:function(lt){Bt!==lt&&(n.clearStencil(lt),Bt=lt)},reset:function(){L=!1,me=null,j=null,te=null,xe=null,_e=null,Ge=null,bt=null,Bt=null}}}const s=new t,a=new i,o=new r,l=new WeakMap,c=new WeakMap;let u={},d={},f=new WeakMap,m=[],_=null,g=!1,p=null,h=null,E=null,v=null,x=null,U=null,C=null,R=new st(0,0,0),P=0,b=!1,S=null,T=null,V=null,k=null,K=null;const Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,Q=0;const G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(G)[1]),Y=Q>=1):G.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),Y=Q>=2);let ce=null,pe={};const ne=n.getParameter(n.SCISSOR_BOX),ue=n.getParameter(n.VIEWPORT),Ue=new Rt().fromArray(ne),q=new Rt().fromArray(ue);function re(L,me,j,te){const xe=new Uint8Array(4),_e=n.createTexture();n.bindTexture(L,_e),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ge=0;Ge<j;Ge++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(me,0,n.RGBA,1,1,te,0,n.RGBA,n.UNSIGNED_BYTE,xe):n.texImage2D(me+Ge,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xe);return _e}const ve={};ve[n.TEXTURE_2D]=re(n.TEXTURE_2D,n.TEXTURE_2D,1),ve[n.TEXTURE_CUBE_MAP]=re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[n.TEXTURE_2D_ARRAY]=re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ve[n.TEXTURE_3D]=re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(n.DEPTH_TEST),a.setFunc(jr),Ze(!1),je(xu),de(n.CULL_FACE),D(Fi);function de(L){u[L]!==!0&&(n.enable(L),u[L]=!0)}function De(L){u[L]!==!1&&(n.disable(L),u[L]=!1)}function Oe(L,me){return d[L]!==me?(n.bindFramebuffer(L,me),d[L]=me,L===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=me),L===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=me),!0):!1}function le(L,me){let j=m,te=!1;if(L){j=f.get(me),j===void 0&&(j=[],f.set(me,j));const xe=L.textures;if(j.length!==xe.length||j[0]!==n.COLOR_ATTACHMENT0){for(let _e=0,Ge=xe.length;_e<Ge;_e++)j[_e]=n.COLOR_ATTACHMENT0+_e;j.length=xe.length,te=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,te=!0);te&&n.drawBuffers(j)}function $(L){return _!==L?(n.useProgram(L),_=L,!0):!1}const be={[Ji]:n.FUNC_ADD,[n_]:n.FUNC_SUBTRACT,[i_]:n.FUNC_REVERSE_SUBTRACT};be[r_]=n.MIN,be[s_]=n.MAX;const Le={[a_]:n.ZERO,[o_]:n.ONE,[l_]:n.SRC_COLOR,[gl]:n.SRC_ALPHA,[p_]:n.SRC_ALPHA_SATURATE,[h_]:n.DST_COLOR,[u_]:n.DST_ALPHA,[c_]:n.ONE_MINUS_SRC_COLOR,[vl]:n.ONE_MINUS_SRC_ALPHA,[f_]:n.ONE_MINUS_DST_COLOR,[d_]:n.ONE_MINUS_DST_ALPHA,[m_]:n.CONSTANT_COLOR,[__]:n.ONE_MINUS_CONSTANT_COLOR,[g_]:n.CONSTANT_ALPHA,[v_]:n.ONE_MINUS_CONSTANT_ALPHA};function D(L,me,j,te,xe,_e,Ge,bt,Bt,lt){if(L===Fi){g===!0&&(De(n.BLEND),g=!1);return}if(g===!1&&(de(n.BLEND),g=!0),L!==t_){if(L!==p||lt!==b){if((h!==Ji||x!==Ji)&&(n.blendEquation(n.FUNC_ADD),h=Ji,x=Ji),lt)switch(L){case kr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _l:n.blendFunc(n.ONE,n.ONE);break;case Mu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Su:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case kr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _l:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Mu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Su:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}E=null,v=null,U=null,C=null,R.set(0,0,0),P=0,p=L,b=lt}return}xe=xe||me,_e=_e||j,Ge=Ge||te,(me!==h||xe!==x)&&(n.blendEquationSeparate(be[me],be[xe]),h=me,x=xe),(j!==E||te!==v||_e!==U||Ge!==C)&&(n.blendFuncSeparate(Le[j],Le[te],Le[_e],Le[Ge]),E=j,v=te,U=_e,C=Ge),(bt.equals(R)===!1||Bt!==P)&&(n.blendColor(bt.r,bt.g,bt.b,Bt),R.copy(bt),P=Bt),p=L,b=!1}function Et(L,me){L.side===Gn?De(n.CULL_FACE):de(n.CULL_FACE);let j=L.side===Kt;me&&(j=!j),Ze(j),L.blending===kr&&L.transparent===!1?D(Fi):D(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),s.setMask(L.colorWrite);const te=L.stencilWrite;o.setTest(te),te&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ut(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?de(n.SAMPLE_ALPHA_TO_COVERAGE):De(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(L){S!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),S=L)}function je(L){L!==Jm?(de(n.CULL_FACE),L!==T&&(L===xu?n.cullFace(n.BACK):L===Qm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):De(n.CULL_FACE),T=L}function Ne(L){L!==V&&(Y&&n.lineWidth(L),V=L)}function ut(L,me,j){L?(de(n.POLYGON_OFFSET_FILL),(k!==me||K!==j)&&(n.polygonOffset(me,j),k=me,K=j)):De(n.POLYGON_OFFSET_FILL)}function Ie(L){L?de(n.SCISSOR_TEST):De(n.SCISSOR_TEST)}function w(L){L===void 0&&(L=n.TEXTURE0+Z-1),ce!==L&&(n.activeTexture(L),ce=L)}function M(L,me,j){j===void 0&&(ce===null?j=n.TEXTURE0+Z-1:j=ce);let te=pe[j];te===void 0&&(te={type:void 0,texture:void 0},pe[j]=te),(te.type!==L||te.texture!==me)&&(ce!==j&&(n.activeTexture(j),ce=j),n.bindTexture(L,me||ve[L]),te.type=L,te.texture=me)}function B(){const L=pe[ce];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function ee(){try{n.compressedTexImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ie(){try{n.compressedTexImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J(){try{n.texSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function we(){try{n.texSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function se(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function he(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Je(){try{n.texStorage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ae(){try{n.texStorage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Me(){try{n.texImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ke(){try{n.texImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ze(L){Ue.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),Ue.copy(L))}function Se(L){q.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),q.copy(L))}function et(L,me){let j=c.get(me);j===void 0&&(j=new WeakMap,c.set(me,j));let te=j.get(L);te===void 0&&(te=n.getUniformBlockIndex(me,L.name),j.set(L,te))}function Ye(L,me){const te=c.get(me).get(L);l.get(me)!==te&&(n.uniformBlockBinding(me,te,L.__bindingPointIndex),l.set(me,te))}function _t(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ce=null,pe={},d={},f=new WeakMap,m=[],_=null,g=!1,p=null,h=null,E=null,v=null,x=null,U=null,C=null,R=new st(0,0,0),P=0,b=!1,S=null,T=null,V=null,k=null,K=null,Ue.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:de,disable:De,bindFramebuffer:Oe,drawBuffers:le,useProgram:$,setBlending:D,setMaterial:Et,setFlipSided:Ze,setCullFace:je,setLineWidth:Ne,setPolygonOffset:ut,setScissorTest:Ie,activeTexture:w,bindTexture:M,unbindTexture:B,compressedTexImage2D:ee,compressedTexImage3D:ie,texImage2D:Me,texImage3D:ke,updateUBOMapping:et,uniformBlockBinding:Ye,texStorage2D:Je,texStorage3D:ae,texSubImage2D:J,texSubImage3D:we,compressedTexSubImage2D:se,compressedTexSubImage3D:he,scissor:ze,viewport:Se,reset:_t}}function md(n,e,t,i){const r=nS(i);switch(t){case Kh:return n*e;case Jh:return n*e;case Qh:return n*e*2;case Cc:return n*e/r.components*r.byteLength;case Pc:return n*e/r.components*r.byteLength;case ef:return n*e*2/r.components*r.byteLength;case Dc:return n*e*2/r.components*r.byteLength;case Zh:return n*e*3/r.components*r.byteLength;case yn:return n*e*4/r.components*r.byteLength;case Lc:return n*e*4/r.components*r.byteLength;case Aa:case Ra:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ca:case Pa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dl:case Ul:return Math.max(n,16)*Math.max(e,8)/4;case Pl:case Ll:return Math.max(n,8)*Math.max(e,8)/2;case Il:case Nl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Fl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case zl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Xl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ql:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case jl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Yl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case $l:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Da:case Zl:case Jl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case tf:case Ql:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ec:case tc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function nS(n){switch(n){case di:case jh:return{byteLength:1,components:1};case Ls:case Yh:case lr:return{byteLength:2,components:1};case Ac:case Rc:return{byteLength:2,components:4};case Hi:case Tc:case Nn:return{byteLength:4,components:1};case $h:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function iS(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ke,u=new WeakMap;let d;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(w,M){return m?new OffscreenCanvas(w,M):Xa("canvas")}function g(w,M,B){let ee=1;const ie=Ie(w);if((ie.width>B||ie.height>B)&&(ee=B/Math.max(ie.width,ie.height)),ee<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const J=Math.floor(ee*ie.width),we=Math.floor(ee*ie.height);d===void 0&&(d=_(J,we));const se=M?_(J,we):d;return se.width=J,se.height=we,se.getContext("2d").drawImage(w,0,0,J,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+J+"x"+we+")."),se}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),w;return w}function p(w){return w.generateMipmaps}function h(w){n.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(w,M,B,ee,ie=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let J=M;if(M===n.RED&&(B===n.FLOAT&&(J=n.R32F),B===n.HALF_FLOAT&&(J=n.R16F),B===n.UNSIGNED_BYTE&&(J=n.R8)),M===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(J=n.R8UI),B===n.UNSIGNED_SHORT&&(J=n.R16UI),B===n.UNSIGNED_INT&&(J=n.R32UI),B===n.BYTE&&(J=n.R8I),B===n.SHORT&&(J=n.R16I),B===n.INT&&(J=n.R32I)),M===n.RG&&(B===n.FLOAT&&(J=n.RG32F),B===n.HALF_FLOAT&&(J=n.RG16F),B===n.UNSIGNED_BYTE&&(J=n.RG8)),M===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(J=n.RG8UI),B===n.UNSIGNED_SHORT&&(J=n.RG16UI),B===n.UNSIGNED_INT&&(J=n.RG32UI),B===n.BYTE&&(J=n.RG8I),B===n.SHORT&&(J=n.RG16I),B===n.INT&&(J=n.RG32I)),M===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(J=n.RGB8UI),B===n.UNSIGNED_SHORT&&(J=n.RGB16UI),B===n.UNSIGNED_INT&&(J=n.RGB32UI),B===n.BYTE&&(J=n.RGB8I),B===n.SHORT&&(J=n.RGB16I),B===n.INT&&(J=n.RGB32I)),M===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),B===n.UNSIGNED_INT&&(J=n.RGBA32UI),B===n.BYTE&&(J=n.RGBA8I),B===n.SHORT&&(J=n.RGBA16I),B===n.INT&&(J=n.RGBA32I)),M===n.RGB&&B===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),M===n.RGBA){const we=ie?ao:nt.getTransfer(ee);B===n.FLOAT&&(J=n.RGBA32F),B===n.HALF_FLOAT&&(J=n.RGBA16F),B===n.UNSIGNED_BYTE&&(J=we===dt?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(w,M){let B;return w?M===null||M===Hi||M===Kr?B=n.DEPTH24_STENCIL8:M===Nn?B=n.DEPTH32F_STENCIL8:M===Ls&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Hi||M===Kr?B=n.DEPTH_COMPONENT24:M===Nn?B=n.DEPTH_COMPONENT32F:M===Ls&&(B=n.DEPTH_COMPONENT16),B}function U(w,M){return p(w)===!0||w.isFramebufferTexture&&w.minFilter!==Xt&&w.minFilter!==Xn?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function C(w){const M=w.target;M.removeEventListener("dispose",C),P(M),M.isVideoTexture&&u.delete(M)}function R(w){const M=w.target;M.removeEventListener("dispose",R),S(M)}function P(w){const M=i.get(w);if(M.__webglInit===void 0)return;const B=w.source,ee=f.get(B);if(ee){const ie=ee[M.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&b(w),Object.keys(ee).length===0&&f.delete(B)}i.remove(w)}function b(w){const M=i.get(w);n.deleteTexture(M.__webglTexture);const B=w.source,ee=f.get(B);delete ee[M.__cacheKey],a.memory.textures--}function S(w){const M=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(M.__webglFramebuffer[ee]))for(let ie=0;ie<M.__webglFramebuffer[ee].length;ie++)n.deleteFramebuffer(M.__webglFramebuffer[ee][ie]);else n.deleteFramebuffer(M.__webglFramebuffer[ee]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[ee])}else{if(Array.isArray(M.__webglFramebuffer))for(let ee=0;ee<M.__webglFramebuffer.length;ee++)n.deleteFramebuffer(M.__webglFramebuffer[ee]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ee=0;ee<M.__webglColorRenderbuffer.length;ee++)M.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[ee]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const B=w.textures;for(let ee=0,ie=B.length;ee<ie;ee++){const J=i.get(B[ee]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),a.memory.textures--),i.remove(B[ee])}i.remove(w)}let T=0;function V(){T=0}function k(){const w=T;return w>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+r.maxTextures),T+=1,w}function K(w){const M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function Z(w,M){const B=i.get(w);if(w.isVideoTexture&&Ne(w),w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){const ee=w.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(B,w,M);return}}t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+M)}function Y(w,M){const B=i.get(w);if(w.version>0&&B.__version!==w.version){q(B,w,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+M)}function Q(w,M){const B=i.get(w);if(w.version>0&&B.__version!==w.version){q(B,w,M);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+M)}function G(w,M){const B=i.get(w);if(w.version>0&&B.__version!==w.version){re(B,w,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+M)}const ce={[Rl]:n.REPEAT,[ir]:n.CLAMP_TO_EDGE,[Cl]:n.MIRRORED_REPEAT},pe={[Xt]:n.NEAREST,[R_]:n.NEAREST_MIPMAP_NEAREST,[Ys]:n.NEAREST_MIPMAP_LINEAR,[Xn]:n.LINEAR,[yo]:n.LINEAR_MIPMAP_NEAREST,[rr]:n.LINEAR_MIPMAP_LINEAR},ne={[U_]:n.NEVER,[B_]:n.ALWAYS,[I_]:n.LESS,[nf]:n.LEQUAL,[N_]:n.EQUAL,[k_]:n.GEQUAL,[F_]:n.GREATER,[O_]:n.NOTEQUAL};function ue(w,M){if(M.type===Nn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Xn||M.magFilter===yo||M.magFilter===Ys||M.magFilter===rr||M.minFilter===Xn||M.minFilter===yo||M.minFilter===Ys||M.minFilter===rr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,ce[M.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,ce[M.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,ce[M.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,pe[M.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,pe[M.minFilter]),M.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,ne[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Xt||M.minFilter!==Ys&&M.minFilter!==rr||M.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Ue(w,M){let B=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",C));const ee=M.source;let ie=f.get(ee);ie===void 0&&(ie={},f.set(ee,ie));const J=K(M);if(J!==w.__cacheKey){ie[J]===void 0&&(ie[J]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,B=!0),ie[J].usedTimes++;const we=ie[w.__cacheKey];we!==void 0&&(ie[w.__cacheKey].usedTimes--,we.usedTimes===0&&b(M)),w.__cacheKey=J,w.__webglTexture=ie[J].texture}return B}function q(w,M,B){let ee=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ee=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ee=n.TEXTURE_3D);const ie=Ue(w,M),J=M.source;t.bindTexture(ee,w.__webglTexture,n.TEXTURE0+B);const we=i.get(J);if(J.version!==we.__version||ie===!0){t.activeTexture(n.TEXTURE0+B);const se=nt.getPrimaries(nt.workingColorSpace),he=M.colorSpace===Ci?null:nt.getPrimaries(M.colorSpace),Je=M.colorSpace===Ci||se===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je);let ae=g(M.image,!1,r.maxTextureSize);ae=ut(M,ae);const Me=s.convert(M.format,M.colorSpace),ke=s.convert(M.type);let ze=v(M.internalFormat,Me,ke,M.colorSpace,M.isVideoTexture);ue(ee,M);let Se;const et=M.mipmaps,Ye=M.isVideoTexture!==!0,_t=we.__version===void 0||ie===!0,L=J.dataReady,me=U(M,ae);if(M.isDepthTexture)ze=x(M.format===Zr,M.type),_t&&(Ye?t.texStorage2D(n.TEXTURE_2D,1,ze,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,ze,ae.width,ae.height,0,Me,ke,null));else if(M.isDataTexture)if(et.length>0){Ye&&_t&&t.texStorage2D(n.TEXTURE_2D,me,ze,et[0].width,et[0].height);for(let j=0,te=et.length;j<te;j++)Se=et[j],Ye?L&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,Se.width,Se.height,Me,ke,Se.data):t.texImage2D(n.TEXTURE_2D,j,ze,Se.width,Se.height,0,Me,ke,Se.data);M.generateMipmaps=!1}else Ye?(_t&&t.texStorage2D(n.TEXTURE_2D,me,ze,ae.width,ae.height),L&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ae.width,ae.height,Me,ke,ae.data)):t.texImage2D(n.TEXTURE_2D,0,ze,ae.width,ae.height,0,Me,ke,ae.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ye&&_t&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,ze,et[0].width,et[0].height,ae.depth);for(let j=0,te=et.length;j<te;j++)if(Se=et[j],M.format!==yn)if(Me!==null)if(Ye){if(L)if(M.layerUpdates.size>0){const xe=md(Se.width,Se.height,M.format,M.type);for(const _e of M.layerUpdates){const Ge=Se.data.subarray(_e*xe/Se.data.BYTES_PER_ELEMENT,(_e+1)*xe/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,_e,Se.width,Se.height,1,Me,Ge)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,Se.width,Se.height,ae.depth,Me,Se.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,j,ze,Se.width,Se.height,ae.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ye?L&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,Se.width,Se.height,ae.depth,Me,ke,Se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,j,ze,Se.width,Se.height,ae.depth,0,Me,ke,Se.data)}else{Ye&&_t&&t.texStorage2D(n.TEXTURE_2D,me,ze,et[0].width,et[0].height);for(let j=0,te=et.length;j<te;j++)Se=et[j],M.format!==yn?Me!==null?Ye?L&&t.compressedTexSubImage2D(n.TEXTURE_2D,j,0,0,Se.width,Se.height,Me,Se.data):t.compressedTexImage2D(n.TEXTURE_2D,j,ze,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?L&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,Se.width,Se.height,Me,ke,Se.data):t.texImage2D(n.TEXTURE_2D,j,ze,Se.width,Se.height,0,Me,ke,Se.data)}else if(M.isDataArrayTexture)if(Ye){if(_t&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,ze,ae.width,ae.height,ae.depth),L)if(M.layerUpdates.size>0){const j=md(ae.width,ae.height,M.format,M.type);for(const te of M.layerUpdates){const xe=ae.data.subarray(te*j/ae.data.BYTES_PER_ELEMENT,(te+1)*j/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,te,ae.width,ae.height,1,Me,ke,xe)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Me,ke,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ze,ae.width,ae.height,ae.depth,0,Me,ke,ae.data);else if(M.isData3DTexture)Ye?(_t&&t.texStorage3D(n.TEXTURE_3D,me,ze,ae.width,ae.height,ae.depth),L&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Me,ke,ae.data)):t.texImage3D(n.TEXTURE_3D,0,ze,ae.width,ae.height,ae.depth,0,Me,ke,ae.data);else if(M.isFramebufferTexture){if(_t)if(Ye)t.texStorage2D(n.TEXTURE_2D,me,ze,ae.width,ae.height);else{let j=ae.width,te=ae.height;for(let xe=0;xe<me;xe++)t.texImage2D(n.TEXTURE_2D,xe,ze,j,te,0,Me,ke,null),j>>=1,te>>=1}}else if(et.length>0){if(Ye&&_t){const j=Ie(et[0]);t.texStorage2D(n.TEXTURE_2D,me,ze,j.width,j.height)}for(let j=0,te=et.length;j<te;j++)Se=et[j],Ye?L&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,Me,ke,Se):t.texImage2D(n.TEXTURE_2D,j,ze,Me,ke,Se);M.generateMipmaps=!1}else if(Ye){if(_t){const j=Ie(ae);t.texStorage2D(n.TEXTURE_2D,me,ze,j.width,j.height)}L&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,ke,ae)}else t.texImage2D(n.TEXTURE_2D,0,ze,Me,ke,ae);p(M)&&h(ee),we.__version=J.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function re(w,M,B){if(M.image.length!==6)return;const ee=Ue(w,M),ie=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+B);const J=i.get(ie);if(ie.version!==J.__version||ee===!0){t.activeTexture(n.TEXTURE0+B);const we=nt.getPrimaries(nt.workingColorSpace),se=M.colorSpace===Ci?null:nt.getPrimaries(M.colorSpace),he=M.colorSpace===Ci||we===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);const Je=M.isCompressedTexture||M.image[0].isCompressedTexture,ae=M.image[0]&&M.image[0].isDataTexture,Me=[];for(let te=0;te<6;te++)!Je&&!ae?Me[te]=g(M.image[te],!0,r.maxCubemapSize):Me[te]=ae?M.image[te].image:M.image[te],Me[te]=ut(M,Me[te]);const ke=Me[0],ze=s.convert(M.format,M.colorSpace),Se=s.convert(M.type),et=v(M.internalFormat,ze,Se,M.colorSpace),Ye=M.isVideoTexture!==!0,_t=J.__version===void 0||ee===!0,L=ie.dataReady;let me=U(M,ke);ue(n.TEXTURE_CUBE_MAP,M);let j;if(Je){Ye&&_t&&t.texStorage2D(n.TEXTURE_CUBE_MAP,me,et,ke.width,ke.height);for(let te=0;te<6;te++){j=Me[te].mipmaps;for(let xe=0;xe<j.length;xe++){const _e=j[xe];M.format!==yn?ze!==null?Ye?L&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,xe,0,0,_e.width,_e.height,ze,_e.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,xe,et,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,xe,0,0,_e.width,_e.height,ze,Se,_e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,xe,et,_e.width,_e.height,0,ze,Se,_e.data)}}}else{if(j=M.mipmaps,Ye&&_t){j.length>0&&me++;const te=Ie(Me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,me,et,te.width,te.height)}for(let te=0;te<6;te++)if(ae){Ye?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Me[te].width,Me[te].height,ze,Se,Me[te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,et,Me[te].width,Me[te].height,0,ze,Se,Me[te].data);for(let xe=0;xe<j.length;xe++){const Ge=j[xe].image[te].image;Ye?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,xe+1,0,0,Ge.width,Ge.height,ze,Se,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,xe+1,et,Ge.width,Ge.height,0,ze,Se,Ge.data)}}else{Ye?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,ze,Se,Me[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,et,ze,Se,Me[te]);for(let xe=0;xe<j.length;xe++){const _e=j[xe];Ye?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,xe+1,0,0,ze,Se,_e.image[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,xe+1,et,ze,Se,_e.image[te])}}}p(M)&&h(n.TEXTURE_CUBE_MAP),J.__version=ie.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function ve(w,M,B,ee,ie,J){const we=s.convert(B.format,B.colorSpace),se=s.convert(B.type),he=v(B.internalFormat,we,se,B.colorSpace),Je=i.get(M),ae=i.get(B);if(ae.__renderTarget=M,!Je.__hasExternalTextures){const Me=Math.max(1,M.width>>J),ke=Math.max(1,M.height>>J);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,J,he,Me,ke,M.depth,0,we,se,null):t.texImage2D(ie,J,he,Me,ke,0,we,se,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),je(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,ie,ae.__webglTexture,0,Ze(M)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ee,ie,ae.__webglTexture,J),t.bindFramebuffer(n.FRAMEBUFFER,null)}function de(w,M,B){if(n.bindRenderbuffer(n.RENDERBUFFER,w),M.depthBuffer){const ee=M.depthTexture,ie=ee&&ee.isDepthTexture?ee.type:null,J=x(M.stencilBuffer,ie),we=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=Ze(M);je(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se,J,M.width,M.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,se,J,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,J,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,we,n.RENDERBUFFER,w)}else{const ee=M.textures;for(let ie=0;ie<ee.length;ie++){const J=ee[ie],we=s.convert(J.format,J.colorSpace),se=s.convert(J.type),he=v(J.internalFormat,we,se,J.colorSpace),Je=Ze(M);B&&je(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Je,he,M.width,M.height):je(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Je,he,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,he,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function De(w,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=i.get(M.depthTexture);ee.__renderTarget=M,(!ee.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Z(M.depthTexture,0);const ie=ee.__webglTexture,J=Ze(M);if(M.depthTexture.format===Br)je(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(M.depthTexture.format===Zr)je(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Oe(w){const M=i.get(w),B=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){const ee=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ee){const ie=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ee.removeEventListener("dispose",ie)};ee.addEventListener("dispose",ie),M.__depthDisposeCallback=ie}M.__boundDepthTexture=ee}if(w.depthTexture&&!M.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");De(M.__webglFramebuffer,w)}else if(B){M.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[ee]),M.__webglDepthbuffer[ee]===void 0)M.__webglDepthbuffer[ee]=n.createRenderbuffer(),de(M.__webglDepthbuffer[ee],w,!1);else{const ie=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=M.__webglDepthbuffer[ee];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,J)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),de(M.__webglDepthbuffer,w,!1);else{const ee=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,ie)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function le(w,M,B){const ee=i.get(w);M!==void 0&&ve(ee.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Oe(w)}function $(w){const M=w.texture,B=i.get(w),ee=i.get(M);w.addEventListener("dispose",R);const ie=w.textures,J=w.isWebGLCubeRenderTarget===!0,we=ie.length>1;if(we||(ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture()),ee.__version=M.version,a.memory.textures++),J){B.__webglFramebuffer=[];for(let se=0;se<6;se++)if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer[se]=[];for(let he=0;he<M.mipmaps.length;he++)B.__webglFramebuffer[se][he]=n.createFramebuffer()}else B.__webglFramebuffer[se]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer=[];for(let se=0;se<M.mipmaps.length;se++)B.__webglFramebuffer[se]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(we)for(let se=0,he=ie.length;se<he;se++){const Je=i.get(ie[se]);Je.__webglTexture===void 0&&(Je.__webglTexture=n.createTexture(),a.memory.textures++)}if(w.samples>0&&je(w)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let se=0;se<ie.length;se++){const he=ie[se];B.__webglColorRenderbuffer[se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[se]);const Je=s.convert(he.format,he.colorSpace),ae=s.convert(he.type),Me=v(he.internalFormat,Je,ae,he.colorSpace,w.isXRRenderTarget===!0),ke=Ze(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,ke,Me,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,B.__webglColorRenderbuffer[se])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),de(B.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),ue(n.TEXTURE_CUBE_MAP,M);for(let se=0;se<6;se++)if(M.mipmaps&&M.mipmaps.length>0)for(let he=0;he<M.mipmaps.length;he++)ve(B.__webglFramebuffer[se][he],w,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,he);else ve(B.__webglFramebuffer[se],w,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);p(M)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let se=0,he=ie.length;se<he;se++){const Je=ie[se],ae=i.get(Je);t.bindTexture(n.TEXTURE_2D,ae.__webglTexture),ue(n.TEXTURE_2D,Je),ve(B.__webglFramebuffer,w,Je,n.COLOR_ATTACHMENT0+se,n.TEXTURE_2D,0),p(Je)&&h(n.TEXTURE_2D)}t.unbindTexture()}else{let se=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(se=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,ee.__webglTexture),ue(se,M),M.mipmaps&&M.mipmaps.length>0)for(let he=0;he<M.mipmaps.length;he++)ve(B.__webglFramebuffer[he],w,M,n.COLOR_ATTACHMENT0,se,he);else ve(B.__webglFramebuffer,w,M,n.COLOR_ATTACHMENT0,se,0);p(M)&&h(se),t.unbindTexture()}w.depthBuffer&&Oe(w)}function be(w){const M=w.textures;for(let B=0,ee=M.length;B<ee;B++){const ie=M[B];if(p(ie)){const J=E(w),we=i.get(ie).__webglTexture;t.bindTexture(J,we),h(J),t.unbindTexture()}}}const Le=[],D=[];function Et(w){if(w.samples>0){if(je(w)===!1){const M=w.textures,B=w.width,ee=w.height;let ie=n.COLOR_BUFFER_BIT;const J=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=i.get(w),se=M.length>1;if(se)for(let he=0;he<M.length;he++)t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let he=0;he<M.length;he++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,we.__webglColorRenderbuffer[he]);const Je=i.get(M[he]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Je,0)}n.blitFramebuffer(0,0,B,ee,0,0,B,ee,ie,n.NEAREST),l===!0&&(Le.length=0,D.length=0,Le.push(n.COLOR_ATTACHMENT0+he),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Le.push(J),D.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,D)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Le))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),se)for(let he=0;he<M.length;he++){t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,we.__webglColorRenderbuffer[he]);const Je=i.get(M[he]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,Je,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const M=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Ze(w){return Math.min(r.maxSamples,w.samples)}function je(w){const M=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ne(w){const M=a.render.frame;u.get(w)!==M&&(u.set(w,M),w.update())}function ut(w,M){const B=w.colorSpace,ee=w.format,ie=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||B!==ts&&B!==Ci&&(nt.getTransfer(B)===dt?(ee!==yn||ie!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),M}function Ie(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=V,this.setTexture2D=Z,this.setTexture2DArray=Y,this.setTexture3D=Q,this.setTextureCube=G,this.rebindTextures=le,this.setupRenderTarget=$,this.updateRenderTargetMipmap=be,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=je}function rS(n,e){function t(i,r=Ci){let s;const a=nt.getTransfer(r);if(i===di)return n.UNSIGNED_BYTE;if(i===Ac)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Rc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$h)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===jh)return n.BYTE;if(i===Yh)return n.SHORT;if(i===Ls)return n.UNSIGNED_SHORT;if(i===Tc)return n.INT;if(i===Hi)return n.UNSIGNED_INT;if(i===Nn)return n.FLOAT;if(i===lr)return n.HALF_FLOAT;if(i===Kh)return n.ALPHA;if(i===Zh)return n.RGB;if(i===yn)return n.RGBA;if(i===Jh)return n.LUMINANCE;if(i===Qh)return n.LUMINANCE_ALPHA;if(i===Br)return n.DEPTH_COMPONENT;if(i===Zr)return n.DEPTH_STENCIL;if(i===Cc)return n.RED;if(i===Pc)return n.RED_INTEGER;if(i===ef)return n.RG;if(i===Dc)return n.RG_INTEGER;if(i===Lc)return n.RGBA_INTEGER;if(i===Aa||i===Ra||i===Ca||i===Pa)if(a===dt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Aa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ra)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ca)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Aa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ra)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ca)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Pa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Pl||i===Dl||i===Ll||i===Ul)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Pl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Dl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ll)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ul)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Il||i===Nl||i===Fl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Il||i===Nl)return a===dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Fl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ol||i===kl||i===Bl||i===zl||i===Hl||i===Vl||i===Gl||i===Wl||i===Xl||i===ql||i===jl||i===Yl||i===$l||i===Kl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ol)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===kl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Bl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===zl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Hl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Vl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Gl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Wl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ql)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===jl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$l)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Kl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Da||i===Zl||i===Jl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Da)return a===dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===tf||i===Ql||i===ec||i===tc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Da)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ql)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ec)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===tc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Kr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class sS extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class ma extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const aS={type:"move"};class $o{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ma,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ma,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ma,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const g of e.hand.values()){const p=t.getJointPose(g,i),h=this._getHandJoint(c,g);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),m=.02,_=.005;c.inputState.pinching&&f>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(aS)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new ma;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const oS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lS=`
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

}`;class cS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new Zt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new En({vertexShader:oS,fragmentShader:lS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ft(new Hs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class uS extends ur{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,f=null,m=null,_=null;const g=new cS,p=t.getContextAttributes();let h=null,E=null;const v=[],x=[],U=new Ke;let C=null;const R=new dn;R.viewport=new Rt;const P=new dn;P.viewport=new Rt;const b=[R,P],S=new sS;let T=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let re=v[q];return re===void 0&&(re=new $o,v[q]=re),re.getTargetRaySpace()},this.getControllerGrip=function(q){let re=v[q];return re===void 0&&(re=new $o,v[q]=re),re.getGripSpace()},this.getHand=function(q){let re=v[q];return re===void 0&&(re=new $o,v[q]=re),re.getHandSpace()};function k(q){const re=x.indexOf(q.inputSource);if(re===-1)return;const ve=v[re];ve!==void 0&&(ve.update(q.inputSource,q.frame,c||a),ve.dispatchEvent({type:q.type,data:q.inputSource}))}function K(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",K),r.removeEventListener("inputsourceschange",Z);for(let q=0;q<v.length;q++){const re=x[q];re!==null&&(x[q]=null,v[q].disconnect(re))}T=null,V=null,g.reset(),e.setRenderTarget(h),m=null,f=null,d=null,r=null,E=null,Ue.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(U.width,U.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(h=e.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",K),r.addEventListener("inputsourceschange",Z),p.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(U),r.renderState.layers===void 0){const re={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,re),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new Yn(m.framebufferWidth,m.framebufferHeight,{format:yn,type:di,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let re=null,ve=null,de=null;p.depth&&(de=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=p.stencil?Zr:Br,ve=p.stencil?Kr:Hi);const De={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:s};d=new XRWebGLBinding(r,t),f=d.createProjectionLayer(De),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),E=new Yn(f.textureWidth,f.textureHeight,{format:yn,type:di,depthTexture:new Oc(f.textureWidth,f.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Ue.setContext(r),Ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(q){for(let re=0;re<q.removed.length;re++){const ve=q.removed[re],de=x.indexOf(ve);de>=0&&(x[de]=null,v[de].disconnect(ve))}for(let re=0;re<q.added.length;re++){const ve=q.added[re];let de=x.indexOf(ve);if(de===-1){for(let Oe=0;Oe<v.length;Oe++)if(Oe>=x.length){x.push(ve),de=Oe;break}else if(x[Oe]===null){x[Oe]=ve,de=Oe;break}if(de===-1)break}const De=v[de];De&&De.connect(ve)}}const Y=new F,Q=new F;function G(q,re,ve){Y.setFromMatrixPosition(re.matrixWorld),Q.setFromMatrixPosition(ve.matrixWorld);const de=Y.distanceTo(Q),De=re.projectionMatrix.elements,Oe=ve.projectionMatrix.elements,le=De[14]/(De[10]-1),$=De[14]/(De[10]+1),be=(De[9]+1)/De[5],Le=(De[9]-1)/De[5],D=(De[8]-1)/De[0],Et=(Oe[8]+1)/Oe[0],Ze=le*D,je=le*Et,Ne=de/(-D+Et),ut=Ne*-D;if(re.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ut),q.translateZ(Ne),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),De[10]===-1)q.projectionMatrix.copy(re.projectionMatrix),q.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{const Ie=le+Ne,w=$+Ne,M=Ze-ut,B=je+(de-ut),ee=be*$/w*Ie,ie=Le*$/w*Ie;q.projectionMatrix.makePerspective(M,B,ee,ie,Ie,w),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ce(q,re){re===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(re.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let re=q.near,ve=q.far;g.texture!==null&&(g.depthNear>0&&(re=g.depthNear),g.depthFar>0&&(ve=g.depthFar)),S.near=P.near=R.near=re,S.far=P.far=R.far=ve,(T!==S.near||V!==S.far)&&(r.updateRenderState({depthNear:S.near,depthFar:S.far}),T=S.near,V=S.far),R.layers.mask=q.layers.mask|2,P.layers.mask=q.layers.mask|4,S.layers.mask=R.layers.mask|P.layers.mask;const de=q.parent,De=S.cameras;ce(S,de);for(let Oe=0;Oe<De.length;Oe++)ce(De[Oe],de);De.length===2?G(S,R,P):S.projectionMatrix.copy(R.projectionMatrix),pe(q,S,de)};function pe(q,re,ve){ve===null?q.matrix.copy(re.matrixWorld):(q.matrix.copy(ve.matrixWorld),q.matrix.invert(),q.matrix.multiply(re.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(re.projectionMatrix),q.projectionMatrixInverse.copy(re.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Us*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(S)};let ne=null;function ue(q,re){if(u=re.getViewerPose(c||a),_=re,u!==null){const ve=u.views;m!==null&&(e.setRenderTargetFramebuffer(E,m.framebuffer),e.setRenderTarget(E));let de=!1;ve.length!==S.cameras.length&&(S.cameras.length=0,de=!0);for(let Oe=0;Oe<ve.length;Oe++){const le=ve[Oe];let $=null;if(m!==null)$=m.getViewport(le);else{const Le=d.getViewSubImage(f,le);$=Le.viewport,Oe===0&&(e.setRenderTargetTextures(E,Le.colorTexture,f.ignoreDepthValues?void 0:Le.depthStencilTexture),e.setRenderTarget(E))}let be=b[Oe];be===void 0&&(be=new dn,be.layers.enable(Oe),be.viewport=new Rt,b[Oe]=be),be.matrix.fromArray(le.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(le.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set($.x,$.y,$.width,$.height),Oe===0&&(S.matrix.copy(be.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),de===!0&&S.cameras.push(be)}const De=r.enabledFeatures;if(De&&De.includes("depth-sensing")){const Oe=d.getDepthInformation(ve[0]);Oe&&Oe.isValid&&Oe.texture&&g.init(e,Oe,r.renderState)}}for(let ve=0;ve<v.length;ve++){const de=x[ve],De=v[ve];de!==null&&De!==void 0&&De.update(de,re,c||a)}ne&&ne(q,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),_=null}const Ue=new mf;Ue.setAnimationLoop(ue),this.setAnimationLoop=function(q){ne=q},this.dispose=function(){}}}const $i=new hi,dS=new St;function hS(n,e){function t(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function i(p,h){h.color.getRGB(p.fogColor.value,df(n)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function r(p,h,E,v,x){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(p,h):h.isMeshToonMaterial?(s(p,h),d(p,h)):h.isMeshPhongMaterial?(s(p,h),u(p,h)):h.isMeshStandardMaterial?(s(p,h),f(p,h),h.isMeshPhysicalMaterial&&m(p,h,x)):h.isMeshMatcapMaterial?(s(p,h),_(p,h)):h.isMeshDepthMaterial?s(p,h):h.isMeshDistanceMaterial?(s(p,h),g(p,h)):h.isMeshNormalMaterial?s(p,h):h.isLineBasicMaterial?(a(p,h),h.isLineDashedMaterial&&o(p,h)):h.isPointsMaterial?l(p,h,E,v):h.isSpriteMaterial?c(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,t(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===Kt&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,t(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===Kt&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,t(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,t(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);const E=e.get(h),v=E.envMap,x=E.envMapRotation;v&&(p.envMap.value=v,$i.copy(x),$i.x*=-1,$i.y*=-1,$i.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),p.envMapRotation.value.setFromMatrix4(dS.makeRotationFromEuler($i)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,p.aoMapTransform))}function a(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform))}function o(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function l(p,h,E,v){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*E,p.scale.value=v*.5,h.map&&(p.map.value=h.map,t(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function c(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function u(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function d(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function f(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function m(p,h,E){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Kt&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,h){h.matcap&&(p.matcap.value=h.matcap)}function g(p,h){const E=e.get(h).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function fS(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,v){const x=v.program;i.uniformBlockBinding(E,x)}function c(E,v){let x=r[E.id];x===void 0&&(_(E),x=u(E),r[E.id]=x,E.addEventListener("dispose",p));const U=v.program;i.updateUBOMapping(E,U);const C=e.render.frame;s[E.id]!==C&&(f(E),s[E.id]=C)}function u(E){const v=d();E.__bindingPointIndex=v;const x=n.createBuffer(),U=E.__size,C=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,U,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,x),x}function d(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){const v=r[E.id],x=E.uniforms,U=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let C=0,R=x.length;C<R;C++){const P=Array.isArray(x[C])?x[C]:[x[C]];for(let b=0,S=P.length;b<S;b++){const T=P[b];if(m(T,C,b,U)===!0){const V=T.__offset,k=Array.isArray(T.value)?T.value:[T.value];let K=0;for(let Z=0;Z<k.length;Z++){const Y=k[Z],Q=g(Y);typeof Y=="number"||typeof Y=="boolean"?(T.__data[0]=Y,n.bufferSubData(n.UNIFORM_BUFFER,V+K,T.__data)):Y.isMatrix3?(T.__data[0]=Y.elements[0],T.__data[1]=Y.elements[1],T.__data[2]=Y.elements[2],T.__data[3]=0,T.__data[4]=Y.elements[3],T.__data[5]=Y.elements[4],T.__data[6]=Y.elements[5],T.__data[7]=0,T.__data[8]=Y.elements[6],T.__data[9]=Y.elements[7],T.__data[10]=Y.elements[8],T.__data[11]=0):(Y.toArray(T.__data,K),K+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,V,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(E,v,x,U){const C=E.value,R=v+"_"+x;if(U[R]===void 0)return typeof C=="number"||typeof C=="boolean"?U[R]=C:U[R]=C.clone(),!0;{const P=U[R];if(typeof C=="number"||typeof C=="boolean"){if(P!==C)return U[R]=C,!0}else if(P.equals(C)===!1)return P.copy(C),!0}return!1}function _(E){const v=E.uniforms;let x=0;const U=16;for(let R=0,P=v.length;R<P;R++){const b=Array.isArray(v[R])?v[R]:[v[R]];for(let S=0,T=b.length;S<T;S++){const V=b[S],k=Array.isArray(V.value)?V.value:[V.value];for(let K=0,Z=k.length;K<Z;K++){const Y=k[K],Q=g(Y),G=x%U,ce=G%Q.boundary,pe=G+ce;x+=ce,pe!==0&&U-pe<Q.storage&&(x+=U-pe),V.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=x,x+=Q.storage}}}const C=x%U;return C>0&&(x+=U-C),E.__size=x,E.__cache={},this}function g(E){const v={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(v.boundary=4,v.storage=4):E.isVector2?(v.boundary=8,v.storage=8):E.isVector3||E.isColor?(v.boundary=16,v.storage=12):E.isVector4?(v.boundary=16,v.storage=16):E.isMatrix3?(v.boundary=48,v.storage=48):E.isMatrix4?(v.boundary=64,v.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),v}function p(E){const v=E.target;v.removeEventListener("dispose",p);const x=a.indexOf(v.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function h(){for(const E in r)n.deleteBuffer(r[E]);a=[],r={},s={}}return{bind:l,update:c,dispose:h}}class pS{constructor(e={}){const{canvas:t=ng(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const _=new Uint32Array(4),g=new Int32Array(4);let p=null,h=null;const E=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=un,this.toneMapping=Oi,this.toneMappingExposure=1;const x=this;let U=!1,C=0,R=0,P=null,b=-1,S=null;const T=new Rt,V=new Rt;let k=null;const K=new st(0);let Z=0,Y=t.width,Q=t.height,G=1,ce=null,pe=null;const ne=new Rt(0,0,Y,Q),ue=new Rt(0,0,Y,Q);let Ue=!1;const q=new pf;let re=!1,ve=!1;const de=new St,De=new St,Oe=new F,le=new Rt,$={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let be=!1;function Le(){return P===null?G:1}let D=i;function Et(y,I){return t.getContext(y,I)}try{const y={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${wc}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",_e,!1),D===null){const I="webgl2";if(D=Et(I,y),D===null)throw Et(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Ze,je,Ne,ut,Ie,w,M,B,ee,ie,J,we,se,he,Je,ae,Me,ke,ze,Se,et,Ye,_t,L;function me(){Ze=new xx(D),Ze.init(),Ye=new rS(D,Ze),je=new fx(D,Ze,e,Ye),Ne=new tS(D,Ze),je.reverseDepthBuffer&&f&&Ne.buffers.depth.setReversed(!0),ut=new yx(D),Ie=new zM,w=new iS(D,Ze,Ne,Ie,je,Ye,ut),M=new mx(x),B=new vx(x),ee=new Cg(D),_t=new dx(D,ee),ie=new Mx(D,ee,ut,_t),J=new bx(D,ie,ee,ut),ze=new Ex(D,je,w),ae=new px(Ie),we=new BM(x,M,B,Ze,je,_t,ae),se=new hS(x,Ie),he=new VM,Je=new YM(Ze),ke=new ux(x,M,B,Ne,J,m,l),Me=new QM(x,J,je),L=new fS(D,ut,je,Ne),Se=new hx(D,Ze,ut),et=new Sx(D,Ze,ut),ut.programs=we.programs,x.capabilities=je,x.extensions=Ze,x.properties=Ie,x.renderLists=he,x.shadowMap=Me,x.state=Ne,x.info=ut}me();const j=new uS(x,D);this.xr=j,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const y=Ze.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=Ze.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(y){y!==void 0&&(G=y,this.setSize(Y,Q,!1))},this.getSize=function(y){return y.set(Y,Q)},this.setSize=function(y,I,z=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=y,Q=I,t.width=Math.floor(y*G),t.height=Math.floor(I*G),z===!0&&(t.style.width=y+"px",t.style.height=I+"px"),this.setViewport(0,0,y,I)},this.getDrawingBufferSize=function(y){return y.set(Y*G,Q*G).floor()},this.setDrawingBufferSize=function(y,I,z){Y=y,Q=I,G=z,t.width=Math.floor(y*z),t.height=Math.floor(I*z),this.setViewport(0,0,y,I)},this.getCurrentViewport=function(y){return y.copy(T)},this.getViewport=function(y){return y.copy(ne)},this.setViewport=function(y,I,z,H){y.isVector4?ne.set(y.x,y.y,y.z,y.w):ne.set(y,I,z,H),Ne.viewport(T.copy(ne).multiplyScalar(G).round())},this.getScissor=function(y){return y.copy(ue)},this.setScissor=function(y,I,z,H){y.isVector4?ue.set(y.x,y.y,y.z,y.w):ue.set(y,I,z,H),Ne.scissor(V.copy(ue).multiplyScalar(G).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(y){Ne.setScissorTest(Ue=y)},this.setOpaqueSort=function(y){ce=y},this.setTransparentSort=function(y){pe=y},this.getClearColor=function(y){return y.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor.apply(ke,arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha.apply(ke,arguments)},this.clear=function(y=!0,I=!0,z=!0){let H=0;if(y){let N=!1;if(P!==null){const oe=P.texture.format;N=oe===Lc||oe===Dc||oe===Pc}if(N){const oe=P.texture.type,ge=oe===di||oe===Hi||oe===Ls||oe===Kr||oe===Ac||oe===Rc,Te=ke.getClearColor(),Ae=ke.getClearAlpha(),Ve=Te.r,We=Te.g,Re=Te.b;ge?(_[0]=Ve,_[1]=We,_[2]=Re,_[3]=Ae,D.clearBufferuiv(D.COLOR,0,_)):(g[0]=Ve,g[1]=We,g[2]=Re,g[3]=Ae,D.clearBufferiv(D.COLOR,0,g))}else H|=D.COLOR_BUFFER_BIT}I&&(H|=D.DEPTH_BUFFER_BIT),z&&(H|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),he.dispose(),Je.dispose(),Ie.dispose(),M.dispose(),B.dispose(),J.dispose(),_t.dispose(),L.dispose(),we.dispose(),j.dispose(),j.removeEventListener("sessionstart",Wc),j.removeEventListener("sessionend",Xc),Vi.stop()};function te(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const y=ut.autoReset,I=Me.enabled,z=Me.autoUpdate,H=Me.needsUpdate,N=Me.type;me(),ut.autoReset=y,Me.enabled=I,Me.autoUpdate=z,Me.needsUpdate=H,Me.type=N}function _e(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Ge(y){const I=y.target;I.removeEventListener("dispose",Ge),bt(I)}function bt(y){Bt(y),Ie.remove(y)}function Bt(y){const I=Ie.get(y).programs;I!==void 0&&(I.forEach(function(z){we.releaseProgram(z)}),y.isShaderMaterial&&we.releaseShaderCache(y))}this.renderBufferDirect=function(y,I,z,H,N,oe){I===null&&(I=$);const ge=N.isMesh&&N.matrixWorld.determinant()<0,Te=zf(y,I,z,H,N);Ne.setMaterial(H,ge);let Ae=z.index,Ve=1;if(H.wireframe===!0){if(Ae=ie.getWireframeAttribute(z),Ae===void 0)return;Ve=2}const We=z.drawRange,Re=z.attributes.position;let rt=We.start*Ve,gt=(We.start+We.count)*Ve;oe!==null&&(rt=Math.max(rt,oe.start*Ve),gt=Math.min(gt,(oe.start+oe.count)*Ve)),Ae!==null?(rt=Math.max(rt,0),gt=Math.min(gt,Ae.count)):Re!=null&&(rt=Math.max(rt,0),gt=Math.min(gt,Re.count));const xt=gt-rt;if(xt<0||xt===1/0)return;_t.setup(N,H,Te,z,Ae);let Jt,at=Se;if(Ae!==null&&(Jt=ee.get(Ae),at=et,at.setIndex(Jt)),N.isMesh)H.wireframe===!0?(Ne.setLineWidth(H.wireframeLinewidth*Le()),at.setMode(D.LINES)):at.setMode(D.TRIANGLES);else if(N.isLine){let Ce=H.linewidth;Ce===void 0&&(Ce=1),Ne.setLineWidth(Ce*Le()),N.isLineSegments?at.setMode(D.LINES):N.isLineLoop?at.setMode(D.LINE_LOOP):at.setMode(D.LINE_STRIP)}else N.isPoints?at.setMode(D.POINTS):N.isSprite&&at.setMode(D.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)at.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Ze.get("WEBGL_multi_draw"))at.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Ce=N._multiDrawStarts,ei=N._multiDrawCounts,ot=N._multiDrawCount,Rn=Ae?ee.get(Ae).bytesPerElement:1,dr=Ie.get(H).currentProgram.getUniforms();for(let rn=0;rn<ot;rn++)dr.setValue(D,"_gl_DrawID",rn),at.render(Ce[rn]/Rn,ei[rn])}else if(N.isInstancedMesh)at.renderInstances(rt,xt,N.count);else if(z.isInstancedBufferGeometry){const Ce=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,ei=Math.min(z.instanceCount,Ce);at.renderInstances(rt,xt,ei)}else at.render(rt,xt)};function lt(y,I,z){y.transparent===!0&&y.side===Gn&&y.forceSinglePass===!1?(y.side=Kt,y.needsUpdate=!0,Ws(y,I,z),y.side=zi,y.needsUpdate=!0,Ws(y,I,z),y.side=Gn):Ws(y,I,z)}this.compile=function(y,I,z=null){z===null&&(z=y),h=Je.get(z),h.init(I),v.push(h),z.traverseVisible(function(N){N.isLight&&N.layers.test(I.layers)&&(h.pushLight(N),N.castShadow&&h.pushShadow(N))}),y!==z&&y.traverseVisible(function(N){N.isLight&&N.layers.test(I.layers)&&(h.pushLight(N),N.castShadow&&h.pushShadow(N))}),h.setupLights();const H=new Set;return y.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const oe=N.material;if(oe)if(Array.isArray(oe))for(let ge=0;ge<oe.length;ge++){const Te=oe[ge];lt(Te,z,N),H.add(Te)}else lt(oe,z,N),H.add(oe)}),v.pop(),h=null,H},this.compileAsync=function(y,I,z=null){const H=this.compile(y,I,z);return new Promise(N=>{function oe(){if(H.forEach(function(ge){Ie.get(ge).currentProgram.isReady()&&H.delete(ge)}),H.size===0){N(y);return}setTimeout(oe,10)}Ze.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let An=null;function Qn(y){An&&An(y)}function Wc(){Vi.stop()}function Xc(){Vi.start()}const Vi=new mf;Vi.setAnimationLoop(Qn),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(y){An=y,j.setAnimationLoop(y),y===null?Vi.stop():Vi.start()},j.addEventListener("sessionstart",Wc),j.addEventListener("sessionend",Xc),this.render=function(y,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(I),I=j.getCamera()),y.isScene===!0&&y.onBeforeRender(x,y,I,P),h=Je.get(y,v.length),h.init(I),v.push(h),De.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),q.setFromProjectionMatrix(De),ve=this.localClippingEnabled,re=ae.init(this.clippingPlanes,ve),p=he.get(y,E.length),p.init(),E.push(p),j.enabled===!0&&j.isPresenting===!0){const oe=x.xr.getDepthSensingMesh();oe!==null&&uo(oe,I,-1/0,x.sortObjects)}uo(y,I,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(ce,pe),be=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,be&&ke.addToRenderList(p,y),this.info.render.frame++,re===!0&&ae.beginShadows();const z=h.state.shadowsArray;Me.render(z,y,I),re===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=p.opaque,N=p.transmissive;if(h.setupLights(),I.isArrayCamera){const oe=I.cameras;if(N.length>0)for(let ge=0,Te=oe.length;ge<Te;ge++){const Ae=oe[ge];jc(H,N,y,Ae)}be&&ke.render(y);for(let ge=0,Te=oe.length;ge<Te;ge++){const Ae=oe[ge];qc(p,y,Ae,Ae.viewport)}}else N.length>0&&jc(H,N,y,I),be&&ke.render(y),qc(p,y,I);P!==null&&(w.updateMultisampleRenderTarget(P),w.updateRenderTargetMipmap(P)),y.isScene===!0&&y.onAfterRender(x,y,I),_t.resetDefaultState(),b=-1,S=null,v.pop(),v.length>0?(h=v[v.length-1],re===!0&&ae.setGlobalState(x.clippingPlanes,h.state.camera)):h=null,E.pop(),E.length>0?p=E[E.length-1]:p=null};function uo(y,I,z,H){if(y.visible===!1)return;if(y.layers.test(I.layers)){if(y.isGroup)z=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(I);else if(y.isLight)h.pushLight(y),y.castShadow&&h.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||q.intersectsSprite(y)){H&&le.setFromMatrixPosition(y.matrixWorld).applyMatrix4(De);const ge=J.update(y),Te=y.material;Te.visible&&p.push(y,ge,Te,z,le.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||q.intersectsObject(y))){const ge=J.update(y),Te=y.material;if(H&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),le.copy(y.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),le.copy(ge.boundingSphere.center)),le.applyMatrix4(y.matrixWorld).applyMatrix4(De)),Array.isArray(Te)){const Ae=ge.groups;for(let Ve=0,We=Ae.length;Ve<We;Ve++){const Re=Ae[Ve],rt=Te[Re.materialIndex];rt&&rt.visible&&p.push(y,ge,rt,z,le.z,Re)}}else Te.visible&&p.push(y,ge,Te,z,le.z,null)}}const oe=y.children;for(let ge=0,Te=oe.length;ge<Te;ge++)uo(oe[ge],I,z,H)}function qc(y,I,z,H){const N=y.opaque,oe=y.transmissive,ge=y.transparent;h.setupLightsView(z),re===!0&&ae.setGlobalState(x.clippingPlanes,z),H&&Ne.viewport(T.copy(H)),N.length>0&&Gs(N,I,z),oe.length>0&&Gs(oe,I,z),ge.length>0&&Gs(ge,I,z),Ne.buffers.depth.setTest(!0),Ne.buffers.depth.setMask(!0),Ne.buffers.color.setMask(!0),Ne.setPolygonOffset(!1)}function jc(y,I,z,H){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[H.id]===void 0&&(h.state.transmissionRenderTarget[H.id]=new Yn(1,1,{generateMipmaps:!0,type:Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float")?lr:di,minFilter:rr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));const oe=h.state.transmissionRenderTarget[H.id],ge=H.viewport||T;oe.setSize(ge.z,ge.w);const Te=x.getRenderTarget();x.setRenderTarget(oe),x.getClearColor(K),Z=x.getClearAlpha(),Z<1&&x.setClearColor(16777215,.5),x.clear(),be&&ke.render(z);const Ae=x.toneMapping;x.toneMapping=Oi;const Ve=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),h.setupLightsView(H),re===!0&&ae.setGlobalState(x.clippingPlanes,H),Gs(y,z,H),w.updateMultisampleRenderTarget(oe),w.updateRenderTargetMipmap(oe),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let Re=0,rt=I.length;Re<rt;Re++){const gt=I[Re],xt=gt.object,Jt=gt.geometry,at=gt.material,Ce=gt.group;if(at.side===Gn&&xt.layers.test(H.layers)){const ei=at.side;at.side=Kt,at.needsUpdate=!0,Yc(xt,z,H,Jt,at,Ce),at.side=ei,at.needsUpdate=!0,We=!0}}We===!0&&(w.updateMultisampleRenderTarget(oe),w.updateRenderTargetMipmap(oe))}x.setRenderTarget(Te),x.setClearColor(K,Z),Ve!==void 0&&(H.viewport=Ve),x.toneMapping=Ae}function Gs(y,I,z){const H=I.isScene===!0?I.overrideMaterial:null;for(let N=0,oe=y.length;N<oe;N++){const ge=y[N],Te=ge.object,Ae=ge.geometry,Ve=H===null?ge.material:H,We=ge.group;Te.layers.test(z.layers)&&Yc(Te,I,z,Ae,Ve,We)}}function Yc(y,I,z,H,N,oe){y.onBeforeRender(x,I,z,H,N,oe),y.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),N.onBeforeRender(x,I,z,H,y,oe),N.transparent===!0&&N.side===Gn&&N.forceSinglePass===!1?(N.side=Kt,N.needsUpdate=!0,x.renderBufferDirect(z,I,H,N,y,oe),N.side=zi,N.needsUpdate=!0,x.renderBufferDirect(z,I,H,N,y,oe),N.side=Gn):x.renderBufferDirect(z,I,H,N,y,oe),y.onAfterRender(x,I,z,H,N,oe)}function Ws(y,I,z){I.isScene!==!0&&(I=$);const H=Ie.get(y),N=h.state.lights,oe=h.state.shadowsArray,ge=N.state.version,Te=we.getParameters(y,N.state,oe,I,z),Ae=we.getProgramCacheKey(Te);let Ve=H.programs;H.environment=y.isMeshStandardMaterial?I.environment:null,H.fog=I.fog,H.envMap=(y.isMeshStandardMaterial?B:M).get(y.envMap||H.environment),H.envMapRotation=H.environment!==null&&y.envMap===null?I.environmentRotation:y.envMapRotation,Ve===void 0&&(y.addEventListener("dispose",Ge),Ve=new Map,H.programs=Ve);let We=Ve.get(Ae);if(We!==void 0){if(H.currentProgram===We&&H.lightsStateVersion===ge)return Kc(y,Te),We}else Te.uniforms=we.getUniforms(y),y.onBeforeCompile(Te,x),We=we.acquireProgram(Te,Ae),Ve.set(Ae,We),H.uniforms=Te.uniforms;const Re=H.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Re.clippingPlanes=ae.uniform),Kc(y,Te),H.needsLights=Vf(y),H.lightsStateVersion=ge,H.needsLights&&(Re.ambientLightColor.value=N.state.ambient,Re.lightProbe.value=N.state.probe,Re.directionalLights.value=N.state.directional,Re.directionalLightShadows.value=N.state.directionalShadow,Re.spotLights.value=N.state.spot,Re.spotLightShadows.value=N.state.spotShadow,Re.rectAreaLights.value=N.state.rectArea,Re.ltc_1.value=N.state.rectAreaLTC1,Re.ltc_2.value=N.state.rectAreaLTC2,Re.pointLights.value=N.state.point,Re.pointLightShadows.value=N.state.pointShadow,Re.hemisphereLights.value=N.state.hemi,Re.directionalShadowMap.value=N.state.directionalShadowMap,Re.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Re.spotShadowMap.value=N.state.spotShadowMap,Re.spotLightMatrix.value=N.state.spotLightMatrix,Re.spotLightMap.value=N.state.spotLightMap,Re.pointShadowMap.value=N.state.pointShadowMap,Re.pointShadowMatrix.value=N.state.pointShadowMatrix),H.currentProgram=We,H.uniformsList=null,We}function $c(y){if(y.uniformsList===null){const I=y.currentProgram.getUniforms();y.uniformsList=La.seqWithValue(I.seq,y.uniforms)}return y.uniformsList}function Kc(y,I){const z=Ie.get(y);z.outputColorSpace=I.outputColorSpace,z.batching=I.batching,z.batchingColor=I.batchingColor,z.instancing=I.instancing,z.instancingColor=I.instancingColor,z.instancingMorph=I.instancingMorph,z.skinning=I.skinning,z.morphTargets=I.morphTargets,z.morphNormals=I.morphNormals,z.morphColors=I.morphColors,z.morphTargetsCount=I.morphTargetsCount,z.numClippingPlanes=I.numClippingPlanes,z.numIntersection=I.numClipIntersection,z.vertexAlphas=I.vertexAlphas,z.vertexTangents=I.vertexTangents,z.toneMapping=I.toneMapping}function zf(y,I,z,H,N){I.isScene!==!0&&(I=$),w.resetTextureUnits();const oe=I.fog,ge=H.isMeshStandardMaterial?I.environment:null,Te=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ts,Ae=(H.isMeshStandardMaterial?B:M).get(H.envMap||ge),Ve=H.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,We=!!z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Re=!!z.morphAttributes.position,rt=!!z.morphAttributes.normal,gt=!!z.morphAttributes.color;let xt=Oi;H.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(xt=x.toneMapping);const Jt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,at=Jt!==void 0?Jt.length:0,Ce=Ie.get(H),ei=h.state.lights;if(re===!0&&(ve===!0||y!==S)){const pn=y===S&&H.id===b;ae.setState(H,y,pn)}let ot=!1;H.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==ei.state.version||Ce.outputColorSpace!==Te||N.isBatchedMesh&&Ce.batching===!1||!N.isBatchedMesh&&Ce.batching===!0||N.isBatchedMesh&&Ce.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ce.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ce.instancing===!1||!N.isInstancedMesh&&Ce.instancing===!0||N.isSkinnedMesh&&Ce.skinning===!1||!N.isSkinnedMesh&&Ce.skinning===!0||N.isInstancedMesh&&Ce.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ce.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ce.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ce.instancingMorph===!1&&N.morphTexture!==null||Ce.envMap!==Ae||H.fog===!0&&Ce.fog!==oe||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==ae.numPlanes||Ce.numIntersection!==ae.numIntersection)||Ce.vertexAlphas!==Ve||Ce.vertexTangents!==We||Ce.morphTargets!==Re||Ce.morphNormals!==rt||Ce.morphColors!==gt||Ce.toneMapping!==xt||Ce.morphTargetsCount!==at)&&(ot=!0):(ot=!0,Ce.__version=H.version);let Rn=Ce.currentProgram;ot===!0&&(Rn=Ws(H,I,N));let dr=!1,rn=!1,ss=!1;const Mt=Rn.getUniforms(),zn=Ce.uniforms;if(Ne.useProgram(Rn.program)&&(dr=!0,rn=!0,ss=!0),H.id!==b&&(b=H.id,rn=!0),dr||S!==y){Ne.buffers.depth.getReversed()?(de.copy(y.projectionMatrix),rg(de),sg(de),Mt.setValue(D,"projectionMatrix",de)):Mt.setValue(D,"projectionMatrix",y.projectionMatrix),Mt.setValue(D,"viewMatrix",y.matrixWorldInverse);const gi=Mt.map.cameraPosition;gi!==void 0&&gi.setValue(D,Oe.setFromMatrixPosition(y.matrixWorld)),je.logarithmicDepthBuffer&&Mt.setValue(D,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Mt.setValue(D,"isOrthographic",y.isOrthographicCamera===!0),S!==y&&(S=y,rn=!0,ss=!0)}if(N.isSkinnedMesh){Mt.setOptional(D,N,"bindMatrix"),Mt.setOptional(D,N,"bindMatrixInverse");const pn=N.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),Mt.setValue(D,"boneTexture",pn.boneTexture,w))}N.isBatchedMesh&&(Mt.setOptional(D,N,"batchingTexture"),Mt.setValue(D,"batchingTexture",N._matricesTexture,w),Mt.setOptional(D,N,"batchingIdTexture"),Mt.setValue(D,"batchingIdTexture",N._indirectTexture,w),Mt.setOptional(D,N,"batchingColorTexture"),N._colorsTexture!==null&&Mt.setValue(D,"batchingColorTexture",N._colorsTexture,w));const as=z.morphAttributes;if((as.position!==void 0||as.normal!==void 0||as.color!==void 0)&&ze.update(N,z,Rn),(rn||Ce.receiveShadow!==N.receiveShadow)&&(Ce.receiveShadow=N.receiveShadow,Mt.setValue(D,"receiveShadow",N.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(zn.envMap.value=Ae,zn.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&I.environment!==null&&(zn.envMapIntensity.value=I.environmentIntensity),rn&&(Mt.setValue(D,"toneMappingExposure",x.toneMappingExposure),Ce.needsLights&&Hf(zn,ss),oe&&H.fog===!0&&se.refreshFogUniforms(zn,oe),se.refreshMaterialUniforms(zn,H,G,Q,h.state.transmissionRenderTarget[y.id]),La.upload(D,$c(Ce),zn,w)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(La.upload(D,$c(Ce),zn,w),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Mt.setValue(D,"center",N.center),Mt.setValue(D,"modelViewMatrix",N.modelViewMatrix),Mt.setValue(D,"normalMatrix",N.normalMatrix),Mt.setValue(D,"modelMatrix",N.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const pn=H.uniformsGroups;for(let gi=0,vi=pn.length;gi<vi;gi++){const Zc=pn[gi];L.update(Zc,Rn),L.bind(Zc,Rn)}}return Rn}function Hf(y,I){y.ambientLightColor.needsUpdate=I,y.lightProbe.needsUpdate=I,y.directionalLights.needsUpdate=I,y.directionalLightShadows.needsUpdate=I,y.pointLights.needsUpdate=I,y.pointLightShadows.needsUpdate=I,y.spotLights.needsUpdate=I,y.spotLightShadows.needsUpdate=I,y.rectAreaLights.needsUpdate=I,y.hemisphereLights.needsUpdate=I}function Vf(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(y,I,z){Ie.get(y.texture).__webglTexture=I,Ie.get(y.depthTexture).__webglTexture=z;const H=Ie.get(y);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=z===void 0,H.__autoAllocateDepthBuffer||Ze.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(y,I){const z=Ie.get(y);z.__webglFramebuffer=I,z.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(y,I=0,z=0){P=y,C=I,R=z;let H=!0,N=null,oe=!1,ge=!1;if(y){const Ae=Ie.get(y);if(Ae.__useDefaultFramebuffer!==void 0)Ne.bindFramebuffer(D.FRAMEBUFFER,null),H=!1;else if(Ae.__webglFramebuffer===void 0)w.setupRenderTarget(y);else if(Ae.__hasExternalTextures)w.rebindTextures(y,Ie.get(y.texture).__webglTexture,Ie.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Re=y.depthTexture;if(Ae.__boundDepthTexture!==Re){if(Re!==null&&Ie.has(Re)&&(y.width!==Re.image.width||y.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(y)}}const Ve=y.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(ge=!0);const We=Ie.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(We[I])?N=We[I][z]:N=We[I],oe=!0):y.samples>0&&w.useMultisampledRTT(y)===!1?N=Ie.get(y).__webglMultisampledFramebuffer:Array.isArray(We)?N=We[z]:N=We,T.copy(y.viewport),V.copy(y.scissor),k=y.scissorTest}else T.copy(ne).multiplyScalar(G).floor(),V.copy(ue).multiplyScalar(G).floor(),k=Ue;if(Ne.bindFramebuffer(D.FRAMEBUFFER,N)&&H&&Ne.drawBuffers(y,N),Ne.viewport(T),Ne.scissor(V),Ne.setScissorTest(k),oe){const Ae=Ie.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+I,Ae.__webglTexture,z)}else if(ge){const Ae=Ie.get(y.texture),Ve=I||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ae.__webglTexture,z||0,Ve)}b=-1},this.readRenderTargetPixels=function(y,I,z,H,N,oe,ge){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Ie.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ge!==void 0&&(Te=Te[ge]),Te){Ne.bindFramebuffer(D.FRAMEBUFFER,Te);try{const Ae=y.texture,Ve=Ae.format,We=Ae.type;if(!je.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!je.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=y.width-H&&z>=0&&z<=y.height-N&&D.readPixels(I,z,H,N,Ye.convert(Ve),Ye.convert(We),oe)}finally{const Ae=P!==null?Ie.get(P).__webglFramebuffer:null;Ne.bindFramebuffer(D.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(y,I,z,H,N,oe,ge){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Ie.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ge!==void 0&&(Te=Te[ge]),Te){const Ae=y.texture,Ve=Ae.format,We=Ae.type;if(!je.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!je.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=y.width-H&&z>=0&&z<=y.height-N){Ne.bindFramebuffer(D.FRAMEBUFFER,Te);const Re=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Re),D.bufferData(D.PIXEL_PACK_BUFFER,oe.byteLength,D.STREAM_READ),D.readPixels(I,z,H,N,Ye.convert(Ve),Ye.convert(We),0);const rt=P!==null?Ie.get(P).__webglFramebuffer:null;Ne.bindFramebuffer(D.FRAMEBUFFER,rt);const gt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await ig(D,gt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Re),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,oe),D.deleteBuffer(Re),D.deleteSync(gt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(y,I=null,z=0){y.isTexture!==!0&&(_s("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,y=arguments[1]);const H=Math.pow(2,-z),N=Math.floor(y.image.width*H),oe=Math.floor(y.image.height*H),ge=I!==null?I.x:0,Te=I!==null?I.y:0;w.setTexture2D(y,0),D.copyTexSubImage2D(D.TEXTURE_2D,z,0,0,ge,Te,N,oe),Ne.unbindTexture()},this.copyTextureToTexture=function(y,I,z=null,H=null,N=0){y.isTexture!==!0&&(_s("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,y=arguments[1],I=arguments[2],N=arguments[3]||0,z=null);let oe,ge,Te,Ae,Ve,We,Re,rt,gt;const xt=y.isCompressedTexture?y.mipmaps[N]:y.image;z!==null?(oe=z.max.x-z.min.x,ge=z.max.y-z.min.y,Te=z.isBox3?z.max.z-z.min.z:1,Ae=z.min.x,Ve=z.min.y,We=z.isBox3?z.min.z:0):(oe=xt.width,ge=xt.height,Te=xt.depth||1,Ae=0,Ve=0,We=0),H!==null?(Re=H.x,rt=H.y,gt=H.z):(Re=0,rt=0,gt=0);const Jt=Ye.convert(I.format),at=Ye.convert(I.type);let Ce;I.isData3DTexture?(w.setTexture3D(I,0),Ce=D.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(w.setTexture2DArray(I,0),Ce=D.TEXTURE_2D_ARRAY):(w.setTexture2D(I,0),Ce=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,I.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,I.unpackAlignment);const ei=D.getParameter(D.UNPACK_ROW_LENGTH),ot=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Rn=D.getParameter(D.UNPACK_SKIP_PIXELS),dr=D.getParameter(D.UNPACK_SKIP_ROWS),rn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,xt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,xt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ae),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ve),D.pixelStorei(D.UNPACK_SKIP_IMAGES,We);const ss=y.isDataArrayTexture||y.isData3DTexture,Mt=I.isDataArrayTexture||I.isData3DTexture;if(y.isRenderTargetTexture||y.isDepthTexture){const zn=Ie.get(y),as=Ie.get(I),pn=Ie.get(zn.__renderTarget),gi=Ie.get(as.__renderTarget);Ne.bindFramebuffer(D.READ_FRAMEBUFFER,pn.__webglFramebuffer),Ne.bindFramebuffer(D.DRAW_FRAMEBUFFER,gi.__webglFramebuffer);for(let vi=0;vi<Te;vi++)ss&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ie.get(y).__webglTexture,N,We+vi),y.isDepthTexture?(Mt&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ie.get(I).__webglTexture,N,gt+vi),D.blitFramebuffer(Ae,Ve,oe,ge,Re,rt,oe,ge,D.DEPTH_BUFFER_BIT,D.NEAREST)):Mt?D.copyTexSubImage3D(Ce,N,Re,rt,gt+vi,Ae,Ve,oe,ge):D.copyTexSubImage2D(Ce,N,Re,rt,gt+vi,Ae,Ve,oe,ge);Ne.bindFramebuffer(D.READ_FRAMEBUFFER,null),Ne.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Mt?y.isDataTexture||y.isData3DTexture?D.texSubImage3D(Ce,N,Re,rt,gt,oe,ge,Te,Jt,at,xt.data):I.isCompressedArrayTexture?D.compressedTexSubImage3D(Ce,N,Re,rt,gt,oe,ge,Te,Jt,xt.data):D.texSubImage3D(Ce,N,Re,rt,gt,oe,ge,Te,Jt,at,xt):y.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,N,Re,rt,oe,ge,Jt,at,xt.data):y.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,N,Re,rt,xt.width,xt.height,Jt,xt.data):D.texSubImage2D(D.TEXTURE_2D,N,Re,rt,oe,ge,Jt,at,xt);D.pixelStorei(D.UNPACK_ROW_LENGTH,ei),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ot),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Rn),D.pixelStorei(D.UNPACK_SKIP_ROWS,dr),D.pixelStorei(D.UNPACK_SKIP_IMAGES,rn),N===0&&I.generateMipmaps&&D.generateMipmap(Ce),Ne.unbindTexture()},this.copyTextureToTexture3D=function(y,I,z=null,H=null,N=0){return y.isTexture!==!0&&(_s("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,H=arguments[1]||null,y=arguments[2],I=arguments[3],N=arguments[4]||0),_s('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,I,z,H,N)},this.initRenderTarget=function(y){Ie.get(y).__webglFramebuffer===void 0&&w.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?w.setTextureCube(y,0):y.isData3DTexture?w.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?w.setTexture2DArray(y,0):w.setTexture2D(y,0),Ne.unbindTexture()},this.resetState=function(){C=0,R=0,P=null,Ne.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}class _a extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class mS extends Zt{constructor(e=null,t=1,i=1,r,s,a,o,l,c=Xt,u=Xt,d,f){super(null,a,o,l,c,u,r,s,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Sf extends zs{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new st(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const qa=new F,ja=new F,_d=new St,hs=new lo,ga=new oo,Ko=new F,gd=new F;class _S extends nn{constructor(e=new _i,t=new Sf){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)qa.fromBufferAttribute(t,r-1),ja.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=qa.distanceTo(ja);e.setAttribute("lineDistance",new Kn(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ga.copy(i.boundingSphere),ga.applyMatrix4(r),ga.radius+=s,e.ray.intersectsSphere(ga)===!1)return;_d.copy(r).invert(),hs.copy(e.ray).applyMatrix4(_d);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const m=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let g=m,p=_-1;g<p;g+=c){const h=u.getX(g),E=u.getX(g+1),v=va(this,e,hs,l,h,E);v&&t.push(v)}if(this.isLineLoop){const g=u.getX(_-1),p=u.getX(m),h=va(this,e,hs,l,g,p);h&&t.push(h)}}else{const m=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count);for(let g=m,p=_-1;g<p;g+=c){const h=va(this,e,hs,l,g,g+1);h&&t.push(h)}if(this.isLineLoop){const g=va(this,e,hs,l,_-1,m);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function va(n,e,t,i,r,s){const a=n.geometry.attributes.position;if(qa.fromBufferAttribute(a,r),ja.fromBufferAttribute(a,s),t.distanceSqToSegment(qa,ja,Ko,gd)>i)return;Ko.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Ko);if(!(l<e.near||l>e.far))return{distance:l,point:gd.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const vd=new F,xd=new F;class gS extends _S{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)vd.fromBufferAttribute(t,r),xd.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+vd.distanceTo(xd);e.setAttribute("lineDistance",new Kn(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}const xa=new F,Ma=new F,Zo=new F,Sa=new vn;class vS extends _i{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const r=Math.pow(10,4),s=Math.cos(zr*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],u=["a","b","c"],d=new Array(3),f={},m=[];for(let _=0;_<l;_+=3){a?(c[0]=a.getX(_),c[1]=a.getX(_+1),c[2]=a.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);const{a:g,b:p,c:h}=Sa;if(g.fromBufferAttribute(o,c[0]),p.fromBufferAttribute(o,c[1]),h.fromBufferAttribute(o,c[2]),Sa.getNormal(Zo),d[0]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,d[1]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,d[2]=`${Math.round(h.x*r)},${Math.round(h.y*r)},${Math.round(h.z*r)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let E=0;E<3;E++){const v=(E+1)%3,x=d[E],U=d[v],C=Sa[u[E]],R=Sa[u[v]],P=`${x}_${U}`,b=`${U}_${x}`;b in f&&f[b]?(Zo.dot(f[b].normal)<=s&&(m.push(C.x,C.y,C.z),m.push(R.x,R.y,R.z)),f[b]=null):P in f||(f[P]={index0:c[E],index1:c[v],normal:Zo.clone()})}}for(const _ in f)if(f[_]){const{index0:g,index1:p}=f[_];xa.fromBufferAttribute(o,g),Ma.fromBufferAttribute(o,p),m.push(xa.x,xa.y,xa.z),m.push(Ma.x,Ma.y,Ma.z)}this.setAttribute("position",new Kn(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}const Md=new St;class xS{constructor(e,t,i=0,r=1/0){this.ray=new lo(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Ic,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Md.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Md),this}intersectObject(e,t=!0,i=[]){return ic(e,this,i,t),i.sort(Sd),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)ic(e[r],this,i,t);return i.sort(Sd),i}}function Sd(n,e){return n.distance-e.distance}function ic(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let a=0,o=s.length;a<o;a++)ic(s[a],e,t,!0)}}class yd{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Vt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class MS extends ur{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wc);const Ed={type:"change"},kc={type:"start"},yf={type:"end"},ya=new lo,bd=new Ri,SS=Math.cos(70*rf.DEG2RAD),Pt=new F,Qt=2*Math.PI,ht={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Jo=1e-6;class yS extends MS{constructor(e,t=null){super(e,t),this.state=ht.NONE,this.enabled=!0,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Or.ROTATE,MIDDLE:Or.DOLLY,RIGHT:Or.PAN},this.touches={ONE:Cr.ROTATE,TWO:Cr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new cr,this._lastTargetPosition=new F,this._quat=new cr().setFromUnitVectors(e.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new yd,this._sphericalDelta=new yd,this._scale=1,this._panOffset=new F,this._rotateStart=new Ke,this._rotateEnd=new Ke,this._rotateDelta=new Ke,this._panStart=new Ke,this._panEnd=new Ke,this._panDelta=new Ke,this._dollyStart=new Ke,this._dollyEnd=new Ke,this._dollyDelta=new Ke,this._dollyDirection=new F,this._mouse=new Ke,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=bS.bind(this),this._onPointerDown=ES.bind(this),this._onPointerUp=wS.bind(this),this._onContextMenu=LS.bind(this),this._onMouseWheel=RS.bind(this),this._onKeyDown=CS.bind(this),this._onTouchStart=PS.bind(this),this._onTouchMove=DS.bind(this),this._onMouseDown=TS.bind(this),this._onMouseMove=AS.bind(this),this._interceptControlDown=US.bind(this),this._interceptControlUp=IS.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ed),this.update(),this.state=ht.NONE}update(e=null){const t=this.object.position;Pt.copy(t).sub(this.target),Pt.applyQuaternion(this._quat),this._spherical.setFromVector3(Pt),this.autoRotate&&this.state===ht.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=Qt:i>Math.PI&&(i-=Qt),r<-Math.PI?r+=Qt:r>Math.PI&&(r-=Qt),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Pt.setFromSpherical(this._spherical),Pt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Pt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Pt.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const o=new F(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Pt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(ya.origin.copy(this.object.position),ya.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ya.direction))<SS?this.object.lookAt(this.target):(bd.setFromNormalAndCoplanarPoint(this.object.up,this.target),ya.intersectPlane(bd,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Jo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Jo||this._lastTargetPosition.distanceToSquared(this.target)>Jo?(this.dispatchEvent(Ed),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Qt/60*this.autoRotateSpeed*e:Qt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Pt.setFromMatrixColumn(t,0),Pt.multiplyScalar(-e),this._panOffset.add(Pt)}_panUp(e,t){this.screenSpacePanning===!0?Pt.setFromMatrixColumn(t,1):(Pt.setFromMatrixColumn(t,0),Pt.crossVectors(this.object.up,Pt)),Pt.multiplyScalar(e),this._panOffset.add(Pt)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;Pt.copy(r).sub(this.target);let s=Pt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=e-i.left,s=t-i.top,a=i.width,o=i.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Qt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Qt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Qt*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Qt*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Qt*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Qt*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Qt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Qt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ke,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function ES(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function bS(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function wS(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(yf),this.state=ht.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function TS(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Or.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ht.DOLLY;break;case Or.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ht.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ht.ROTATE}break;case Or.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ht.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ht.PAN}break;default:this.state=ht.NONE}this.state!==ht.NONE&&this.dispatchEvent(kc)}function AS(n){switch(this.state){case ht.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ht.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ht.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function RS(n){this.enabled===!1||this.enableZoom===!1||this.state!==ht.NONE||(n.preventDefault(),this.dispatchEvent(kc),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(yf))}function CS(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function PS(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Cr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ht.TOUCH_ROTATE;break;case Cr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ht.TOUCH_PAN;break;default:this.state=ht.NONE}break;case 2:switch(this.touches.TWO){case Cr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ht.TOUCH_DOLLY_PAN;break;case Cr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ht.TOUCH_DOLLY_ROTATE;break;default:this.state=ht.NONE}break;default:this.state=ht.NONE}this.state!==ht.NONE&&this.dispatchEvent(kc)}function DS(n){switch(this._trackPointer(n),this.state){case ht.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ht.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ht.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ht.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ht.NONE}}function LS(n){this.enabled!==!1&&n.preventDefault()}function US(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function IS(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Qe={Position:0,Direction:1,Right:2,Up:3,Light:4,ShutterDepth:5,ShutterAngle:6,Barndoor:7,Extra:8},ai=9,on=16,Ua=1.1,wd=`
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
  l.pos = lampAt(i, ${Qe.Position});
  l.dir = lampAt(i, ${Qe.Direction});
  l.right = lampAt(i, ${Qe.Right});
  l.up = lampAt(i, ${Qe.Up});
  l.light = lampAt(i, ${Qe.Light});
  l.depth = lampAt(i, ${Qe.ShutterDepth});
  l.angle = lampAt(i, ${Qe.ShutterAngle});
  l.door = lampAt(i, ${Qe.Barndoor});
  l.extra = lampAt(i, ${Qe.Extra});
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
  vec2 uv = p / ${Ua.toFixed(2)} * 0.5 + 0.5;
  if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) return 1.0;
  vec2 cell = vec2(mod(tile, ${on}.0), floor(tile / ${on}.0));
  float stored = textureLod(occlusionAtlas, (cell + uv) / ${on}.0, 0.0).r * l.extra.w;
  return z <= stored + 0.03 + 0.01 * z ? 1.0 : 0.0;
}

// A world point in the lamp's beam space: xy = mask position (field edge = 1), z = depth along the axis.
vec3 lampSpace(Lamp l, vec3 world) {
  vec3 v = world - l.pos.xyz;
  float z = dot(v, l.dir.xyz);
  vec2 q = vec2(dot(v, l.right.xyz), dot(v, l.up.xyz));
  return vec3(q / max(z * l.pos.w, 1e-4), z);
}
`,Bc=[{kind:"hall",label:"Zaal",title:"Vanuit de zaal, achter het publiek (toets 1)"},{kind:"top",label:"Bovenaanzicht",title:"Recht van boven, zoals het plan: publiek onderaan (toets 2)"},{kind:"side",label:"Zijaanzicht",title:"Van opzij, vanaf jardin (links vanuit de zaal), publiek rechts (toets 3)"},{kind:"seat",label:"Vanaf een stoel",title:"Wat een toeschouwer op een stoel ziet (toets 4)"}];function Ef(n){return Bc.some(e=>e.kind===n)}const bf=[{quality:"low",label:"laag"},{quality:"normal",label:"normaal"},{quality:"high",label:"hoog"}];function wf(n){return bf.some(e=>e.quality===n)}const NS={low:{pixelRatioCap:1,beamDivisor:4,beamSteps:8,tileSize:128},normal:{pixelRatioCap:2,beamDivisor:2,beamSteps:16,tileSize:256},high:{pixelRatioCap:2,beamDivisor:1,beamSteps:32,tileSize:256}},rc={position:[0,3.2,17],target:[0,1.6,-3],fov:45},Td=30,FS=45;function Tf(n){const e={minX:-7,maxX:7,minZ:-9,maxZ:2,maxY:8},t=n.boxes.filter(i=>!i.piece);t.length>0&&(e.minX=Math.min(...t.map(i=>i.center[0]-i.size[0]/2)),e.maxX=Math.max(...t.map(i=>i.center[0]+i.size[0]/2)),e.minZ=Math.min(...t.map(i=>i.center[2]-i.size[2]/2)),e.maxZ=Math.max(...t.map(i=>i.center[2]+i.size[2]/2)),e.maxY=Math.max(...t.map(i=>i.center[1]+i.size[1]/2)));for(const i of n.lamps)e.maxY=Math.max(e.maxY,i.position[1]);return e}function Ad(n,e,t,i){const r=Math.tan(t*Math.PI/360);return Math.max(e/r,n/(r*i))*1.08}function Af(n){if(n.seats&&n.seats.length>0)return n.seats;const e=Tf(n),t=e.maxZ,i=[0,1.2,Math.min(0,e.minZ)*.4],r=o=>t+.5+o+.5,s=o=>-1+o*.27+1.2,a=Math.min(e.maxX-e.minX,13)/2-.26;return[{name:"Eerste rij midden",eye:[0,s(0),r(0)],lookAt:i,fromVenue:!1},{name:"Laatste rij midden",eye:[0,s(14),r(14)],lookAt:i,fromVenue:!1},{name:"Eerste rij uiterst links",eye:[-a,s(0),r(0)],lookAt:i,fromVenue:!1}]}function Rf(n,e,t,i=0){const r=Tf(e),s=(r.minX+r.maxX)/2,a=(r.minZ+r.maxZ)/2;switch(n){case"top":{const o=Math.max(Ad((r.maxX-r.minX)/2,(r.maxZ-r.minZ)/2,Td,t),r.maxY+2);return{position:[s,o,a+o*.001],target:[s,0,a],fov:Td}}case"side":{const o=rc.fov,l=Ad((r.maxZ-r.minZ)/2,r.maxY/2,o,t);return{position:[r.minX-l,r.maxY/2,a],target:[s,r.maxY/2,a],fov:o}}case"seat":{const o=Af(e),l=o[Math.min(Math.max(0,i),o.length-1)];return{position:[...l.eye],target:[...l.lookAt],fov:FS}}default:return rc}}const Rd=1/2e3,OS=.6,kS=4;function BS(n){const e=parseInt(n.replace("#","").slice(0,6),16);return Number.isNaN(e)?[1,1,1]:[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255]}const zS=450;function HS(n,e,t){const i=Math.asin(rf.clamp(e.y,-1,1))+t;return i>=-.02||n.y<=0?40:Math.min(40,n.y/-Math.sin(i)*Math.cos(t)+.5)}class VS{constructor(e,t,i={}){this.host=e,this.lamps=t.lamps,this.looks=new Float32Array(this.lamps.length*ln),this.lamps.forEach((a,o)=>{const l=o*ln,c=new F(...a.focus).sub(new F(...a.position)).normalize();this.looks.set([0,...BS(a.color),c.x,c.y,c.z,a.fieldAngle,a.candela],l)}),this.quality=i.quality??"normal",this.settings=NS[this.quality],this.renderer=new pS({antialias:!1,preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(i.pixelRatio??Math.min(window.devicePixelRatio,this.settings.pixelRatioCap)),this.renderer.info.autoReset=!1,this.renderer.autoClear=!1,e.appendChild(this.renderer.domElement),this.camera=new dn(45,16/9,.1,100),this.controls=new yS(this.camera,this.renderer.domElement),this.placeCamera(i.view??rc),this.controls.addEventListener("change",()=>this.stale=!0),this.controls.addEventListener("start",()=>this.move=null);const r=Math.max(1,this.lamps.length);this.lampData=new Float32Array(ai*r*4),this.lampTable=new mS(this.lampData,ai,r,yn,Nn),this.lampTable.minFilter=this.lampTable.magFilter=Xt;const s=this.settings.tileSize;this.occlusion=new Yn(s*on,s*on,{type:Nn,format:Cc,minFilter:Xt,magFilter:Xt,depthBuffer:!0}),this.occlusionMaterial=new En({glslVersion:Pr,uniforms:{range:{value:30}},vertexShader:`
        out float viewDepth;
        void main() {
          vec4 view = modelViewMatrix * vec4(position, 1.0);
          viewDepth = -view.z;
          gl_Position = projectionMatrix * view;
        }`,fragmentShader:`
        uniform float range;
        in float viewDepth;
        out vec4 color;
        void main() { color = vec4(viewDepth / range, 0.0, 0.0, 1.0); }`,side:Gn}),this.sceneTarget=this.makeSceneTarget(1,1),this.beamTarget=this.makeBeamTarget(1,1),this.composite=new Ft(new Hs(2,2),this.compositeMaterial()),this.compositeScene.add(this.composite),this.fillLampTable(),this.buildStage(t),this.buildBeams(),this.lamps.forEach((a,o)=>this.dirtyOcclusion.add(o)),this.resize(),this.observer=new ResizeObserver(()=>this.resize()),this.observer.observe(e)}stats={frames:0,drawCalls:0,occlusionRenders:0,maskRenders:0,tableUploads:0,cpuMs:0};renderer;camera;controls;world=new _a;occluders=new _a;beams=new _a;lampTable;lampData;occlusion;occlusionMaterial;sceneTarget;beamTarget;composite;compositeScene=new _a;screenCamera=new _f(-1,1,1,-1,0,1);surfaceMaterials=[];beamMaterials=[];bodies=[];marker=new gS(new vS(new Wn(.45,.45,.6)),new Sf({color:5088255}));pieces=new Map;actors=new Map;beamMeshes=[];lamps;looks;staleAim=new Set;dirtyOcclusion=new Set;levelsDirty=!0;haze=.4;stale=!0;quality;settings;move=null;observer;dispose(){this.observer.disconnect(),this.controls.dispose();for(const e of[this.world,this.occluders,this.beams,this.compositeScene])e.traverse(t=>{t instanceof Ft&&(t.geometry.dispose(),(Array.isArray(t.material)?t.material:[t.material]).forEach(i=>i.dispose()))});this.lampTable.dispose(),this.occlusion.dispose(),this.sceneTarget.dispose(),this.beamTarget.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}setHaze(e){this.haze=e,this.stale=!0;for(const t of this.beamMaterials)t.uniforms.haze.value=e}setLevels(e){const t=Float32Array.from(this.looks);for(let i=0;i<this.lamps.length;i++)t[i*ln+ct.Level]=e[i]??0;this.setLooks(t)}setLooks(e,t=!0){const i=new st;for(let s=0;s<this.lamps.length;s++){const a=s*ln;let o=!1,l=!1;for(let c=0;c<ln;c++){const u=e[a+c]??this.looks[a+c];this.looks[a+c]!==u&&(this.looks[a+c]=u,c>=ct.DirX&&c<=ct.Field&&(l=!0),c!==ct.Field&&(o=!0))}if(o){i.setRGB(this.looks[a+ct.Red],this.looks[a+ct.Green],this.looks[a+ct.Blue],un);const c=this.looks[a+ct.Candela]*this.looks[a+ct.Level];this.beamMeshes[s]&&(this.beamMeshes[s].visible=c>0),this.lampData.set([i.r*c,i.g*c,i.b*c],(s*ai+Qe.Light)*4),this.levelsDirty=!0}l&&(this.writeGeometry(s),this.placeBeam(s),this.staleAim.add(s),this.lampData[(s*ai+Qe.Extra)*4+2]=-1,this.levelsDirty=!0)}let r=t?1/0:kS;for(const s of this.staleAim){if(r--<=0)break;this.staleAim.delete(s),this.dirtyOcclusion.add(s)}}lookOf(e){return Array.from(this.looks.subarray(e*ln,(e+1)*ln))}get view(){const e=this.camera.position,t=this.controls.target;return{position:[e.x,e.y,e.z],target:[t.x,t.y,t.z],fov:this.camera.fov}}get aspect(){return this.camera.aspect}setView(e,t=!0){this.move=t?{from:this.view,to:e,start:performance.now()}:null,t||this.placeCamera(e),this.stale=!0}get moving(){return this.move!==null}placeCamera(e){this.camera.position.set(...e.position),this.controls.target.set(...e.target),this.camera.fov!==e.fov&&(this.camera.fov=e.fov,this.camera.updateProjectionMatrix()),this.controls.update(),this.stale=!0}stepMove(e){if(!this.move)return;const{from:t,to:i,start:r}=this.move,s=Math.min(1,(e-r)/zS),a=s*s*(3-2*s),o=(l,c)=>l.map((u,d)=>u+(c[d]-u)*a);this.placeCamera({position:o(t.position,i.position),target:o(t.target,i.target),fov:t.fov+(i.fov-t.fov)*a}),s>=1&&(this.move=null)}renderIfStale(){return this.stepMove(performance.now()),!this.stale&&!this.levelsDirty&&this.dirtyOcclusion.size===0?!1:(this.render(),!0)}render(){this.stale=!1;const e=performance.now();this.renderer.info.reset(),this.stats.tableUploads=0,this.levelsDirty&&(this.lampTable.needsUpdate=!0,this.levelsDirty=!1,this.stats.tableUploads=1),this.renderOcclusion(),this.renderer.setRenderTarget(this.sceneTarget),this.renderer.setClearColor(0,1),this.renderer.clear(),this.renderer.render(this.world,this.camera);for(const t of this.beamMaterials)t.uniforms.sceneDepth.value=this.sceneTarget.depthTexture,t.uniforms.inverseProjection.value.copy(this.camera.projectionMatrixInverse),t.uniforms.cameraWorld.value.copy(this.camera.matrixWorld);this.renderer.setRenderTarget(this.beamTarget),this.renderer.setClearColor(0,0),this.renderer.clear(),this.haze>0&&this.renderer.render(this.beams,this.camera),this.renderer.setRenderTarget(null),this.renderer.clear(),this.renderer.render(this.compositeScene,this.screenCamera),this.stats.drawCalls=this.renderer.info.render.calls,this.stats.frames++,this.stats.cpuMs=performance.now()-e}pick(e,t){const i=this.renderer.domElement.getBoundingClientRect(),r=new Ke((e-i.left)/i.width*2-1,-((t-i.top)/i.height)*2+1),s=new xS;s.setFromCamera(r,this.camera);let a=null,o=1/0;const l=new is,c=new F;for(const u of this.bodies)if(l.setFromObject(u).expandByScalar(.2),s.ray.intersectBox(l,c)){const d=c.distanceTo(this.camera.position);d<o&&(o=d,a=u.userData.lamp)}return a}select(e){const t=e===null?void 0:this.bodies[e];this.marker.visible=!!t,t&&(this.marker.position.copy(t.position),this.marker.quaternion.copy(t.quaternion)),this.stale=!0}setStage(e){let t=!1;for(const[i,r]of this.pieces){const s=e.pieces?.[i]??!0;for(const a of r)a.visible!==s&&(a.visible=s,t=!0)}for(const i of e.actors??[]){const r=this.actors.get(i.id);if(!r)continue;const[s,a,o]=i.pose==="lying"?[.45,.3,r.height]:i.pose==="seated"?[.45,r.height*.72,.6]:[.45,r.height,.3];for(const l of r.meshes){const c=l.matrix.clone(),u=l.visible;l.visible=i.visible,l.position.set(...i.position),l.rotation.y=i.facing*Math.PI/180,l.scale.set(s,a,o),l.updateMatrix(),(u!==l.visible||!c.equals(l.matrix))&&(t=!0)}}t&&this.occludersChanged()}occludersChanged(){this.lamps.forEach((e,t)=>this.dirtyOcclusion.add(t)),this.stale=!0}resize(){const e=Math.max(1,this.host.clientWidth),t=Math.max(1,this.host.clientHeight);this.renderer.setSize(e,t,!0),this.camera.aspect=e/t,this.camera.updateProjectionMatrix();const i=this.renderer.getPixelRatio();this.sceneTarget.dispose(),this.beamTarget.dispose(),this.sceneTarget=this.makeSceneTarget(Math.round(e*i),Math.round(t*i));const r=this.settings.beamDivisor;this.beamTarget=this.makeBeamTarget(Math.max(1,Math.round(e*i/r)),Math.max(1,Math.round(t*i/r)));const s=this.composite.material;s.uniforms.sceneColor.value=this.sceneTarget.texture,s.uniforms.beamColor.value=this.beamTarget.texture;for(const a of this.beamMaterials)a.uniforms.screenSize.value.set(e*i,t*i);this.stale=!0}makeSceneTarget(e,t){const i=new Yn(e,t,{type:lr});return i.depthTexture=new Oc(e,t,Hi),i}makeBeamTarget(e,t){return new Yn(e,t,{type:lr,depthBuffer:!1})}fillLampTable(){this.lamps.forEach((e,t)=>{const i=e.shutters,r=e.barndoors,s=(a,o)=>this.lampData.set(o,(t*ai+a)*4);s(Qe.Right,[0,0,0,e.falloff]),s(Qe.Up,[0,0,0,e.iris]),s(Qe.Light,[0,0,0,i?1:0]),s(Qe.ShutterDepth,i?[i[0],i[2],i[4],i[6]]:[0,0,0,0]),s(Qe.ShutterAngle,i?[i[1],i[3],i[5],i[7]]:[0,0,0,0]),s(Qe.Barndoor,r?[r[0],r[1],r[2],r[3]]:[0,0,0,0]),s(Qe.Extra,[i?i[8]:0,r?r[4]:0,t<on*on?t:-1,0]),this.writeGeometry(t)}),this.lampTable.needsUpdate=!0}direction(e){const t=e*ln;return new F(this.looks[t+ct.DirX],this.looks[t+ct.DirY],this.looks[t+ct.DirZ]).normalize()}writeGeometry(e){const t=this.lamps[e],i=new F(0,1,0),r=new F(...t.position),s=this.direction(e),a=this.looks[e*ln+ct.Field],o=new F().crossVectors(s,Math.abs(s.y)>.999?new F(0,0,-1):i).normalize(),l=new F().crossVectors(o,s).normalize(),c=Math.tan(a/2*Math.PI/180),u=HS(r,s,a*Math.PI/360),d=e*ai*4;this.lampData.set([r.x,r.y,r.z,c],d+Qe.Position*4),this.lampData.set([s.x,s.y,s.z,t.softness],d+Qe.Direction*4),this.lampData.set([o.x,o.y,o.z],d+Qe.Right*4),this.lampData.set([l.x,l.y,l.z],d+Qe.Up*4),this.lampData[d+Qe.Extra*4+3]=u}placeBeam(e){const t=e*ai*4,i=this.lampData[t+Qe.Position*4+3],r=this.lampData[t+Qe.Extra*4+3],s=new F(...this.lamps[e].position).add(this.direction(e)),a=this.beamMeshes[e];if(a){a.lookAt(s);const o=i*Ua*r;a.scale.set(o,o,r)}this.bodies[e]?.lookAt(s)}buildStage(e){for(const s of e.boxes){const a=new Wn(...s.size),o=this.surfaceMaterial(new st(s.color)),l=new Ft(a,o);l.position.set(...s.center),l.rotation.y=s.rotationY*Math.PI/180,this.world.add(l);const c=[l];if(s.occluder){const u=new Ft(a,this.occlusionMaterial);u.position.copy(l.position),u.rotation.copy(l.rotation),this.occluders.add(u),c.push(u)}s.piece&&this.pieces.set(s.piece,c)}const t=new Wn(1,1,1);t.translate(0,.5,0);for(const s of e.actors??[]){const a=new Ft(t,this.surfaceMaterial(new st(s.color))),o=new Ft(t,this.occlusionMaterial);a.visible=o.visible=!1,this.world.add(a),this.occluders.add(o),this.actors.set(s.id,{height:s.height,meshes:[a,o]})}const i=new Wn(.25,.25,.4),r=new Nc({color:723723});this.lamps.forEach((s,a)=>{const o=new Ft(i,r);o.position.set(...s.position),o.lookAt(new F(...s.position).add(this.direction(a))),o.userData.lamp=a,this.bodies.push(o),this.world.add(o)}),this.marker.visible=!1,this.world.add(this.marker)}surfaceMaterial(e){const t=new En({glslVersion:Pr,uniforms:{lampData:{value:this.lampTable},lampCount:{value:this.lamps.length},occlusionAtlas:{value:this.occlusion.texture},albedo:{value:new F(e.r,e.g,e.b)},exposure:{value:Rd}},vertexShader:`
        out vec3 worldPos;
        out vec3 worldNormal;
        void main() {
          vec4 w = modelMatrix * vec4(position, 1.0);
          worldPos = w.xyz;
          worldNormal = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,fragmentShader:`
        precision highp float;
        ${wd}
        uniform vec3 albedo;
        uniform float exposure;
        in vec3 worldPos;
        in vec3 worldNormal;
        out vec4 color;
        void main() {
          vec3 n = normalize(worldNormal);
          vec3 lux = vec3(0.0);
          for (int i = 0; i < lampCount; i++) {
            vec4 light = lampAt(i, ${Qe.Light});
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
        }`});return this.surfaceMaterials.push(t),t}buildBeams(){const e=new Wn(2,2,1);e.translate(0,0,.5),this.lamps.forEach((t,i)=>{const r=i*ai*4,s=this.lampData[r+Qe.Position*4+3],a=this.lampData[r+Qe.Extra*4+3],o=this.beamMaterial(i),l=new Ft(e,o);l.position.set(...t.position),l.lookAt(new F(...t.position).add(this.direction(i)));const c=s*Ua*a;l.scale.set(c,c,a),l.frustumCulled=!1,l.visible=!1,this.beamMeshes.push(l),this.beams.add(l)})}beamMaterial(e){const t=new En({glslVersion:Pr,uniforms:{lampData:{value:this.lampTable},lampCount:{value:this.lamps.length},occlusionAtlas:{value:this.occlusion.texture},lampIndex:{value:e},haze:{value:this.haze},gain:{value:OS},sceneDepth:{value:null},screenSize:{value:new Ke(1,1)},inverseProjection:{value:new St},cameraWorld:{value:new St}},vertexShader:`
        out vec3 worldPos;
        void main() {
          vec4 w = modelMatrix * vec4(position, 1.0);
          worldPos = w.xyz;
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,fragmentShader:`
        precision highp float;
        ${wd}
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
        }`,side:Kt,transparent:!0,depthTest:!1,depthWrite:!1,blending:_l});return this.beamMaterials.push(t),t}compositeMaterial(){return new En({glslVersion:Pr,uniforms:{sceneColor:{value:null},beamColor:{value:null},exposure:{value:Rd}},vertexShader:`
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
        }`,depthTest:!1,depthWrite:!1})}renderOcclusion(){if(this.dirtyOcclusion.size===0)return;const e=new dn(90,1,.05,40),t=this.settings.tileSize;this.renderer.setRenderTarget(this.occlusion),this.occlusion.scissorTest=!0;for(const i of this.dirtyOcclusion){if(i>=on*on)continue;const r=i*ai*4,s=this.lampData[r+Qe.Position*4+3],a=this.lampData[r+Qe.Extra*4+3],o=this.lamps[i];e.fov=2*Math.atan(s*Ua)*180/Math.PI,e.far=a,e.position.set(...o.position),e.up.set(this.lampData[r+Qe.Up*4],this.lampData[r+Qe.Up*4+1],this.lampData[r+Qe.Up*4+2]),e.lookAt(new F(...o.position).add(this.direction(i))),e.updateProjectionMatrix(),e.updateMatrixWorld(),this.occlusionMaterial.uniforms.range.value=a;const l=i%on*t,c=Math.floor(i/on)*t;this.occlusion.viewport.set(l,c,t,t),this.occlusion.scissor.set(l,c,t,t),this.renderer.setRenderTarget(this.occlusion),this.renderer.setClearColor(16777215,1),this.renderer.clear(!0,!0,!1),this.renderer.render(this.occluders,e),this.stats.occlusionRenders++,this.lampData[r+Qe.Extra*4+2]!==i&&(this.lampData[r+Qe.Extra*4+2]=i,this.lampTable.needsUpdate=!0)}this.occlusion.scissorTest=!1,this.occlusion.viewport.set(0,0,t*on,t*on),this.dirtyOcclusion.clear()}}const GS="kloarte",WS=1,XS=/magicq|\.shw$|\.xhw$|status\.dat$/i;let Cd;function qS(){return Cd??=new Promise((n,e)=>{const t=indexedDB.open(GS,WS);t.onupgradeneeded=()=>{const i=t.result;i.createObjectStore("projects",{keyPath:"name"}),i.createObjectStore("files",{keyPath:["project","path"]}).createIndex("project","project")},t.onsuccess=()=>n(t.result),t.onerror=()=>e(t.error)}),Cd}async function Vs(n,e){const t=await qS();return new Promise((i,r)=>{const s=t.transaction(["projects","files"],n),a=e(s.objectStore("projects"),s.objectStore("files"));s.oncomplete=()=>i(a),s.onerror=()=>r(s.error),s.onabort=()=>r(s.error??new Error("Transaction aborted"))})}function Cf(n){return{get result(){return n.result}}}let Pd=!1;async function Pf(){if(!Pd){Pd=!0;try{await navigator.storage?.persist?.()}catch{}}}function sc(n,e){if(!n.trim()||/[\\/]/.test(n))throw new Error(`Not a project name: ${n}`);if(e!==void 0&&(XS.test(e)||e.startsWith("/")||e.split("/").includes("..")))throw new Error(`Kloarte keeps no ${e}`)}async function jS(){return[...(await Vs("readonly",e=>Cf(e.getAll()))).result].sort((e,t)=>e.name.localeCompare(t.name))}async function YS(n){return(await Vs("readonly",(t,i)=>Cf(i.index("project").getAll(IDBKeyRange.only(n))))).result}async function Dd(n,e){sc(n),e.forEach(t=>sc(n,t.path)),await Pf(),await Vs("readwrite",(t,i)=>{const r=i.index("project").getAllKeys(IDBKeyRange.only(n));r.onsuccess=()=>{for(const s of r.result)i.delete(s);for(const s of e)i.put(Df(n,s.path,s.content));t.put({name:n,saved:new Date().toISOString(),files:e.length})}})}async function $S(n,e,t){sc(n,e),await Pf(),await Vs("readwrite",(i,r)=>{r.put(Df(n,e,t));const s=r.index("project").count(IDBKeyRange.only(n));s.onsuccess=()=>i.put({name:n,saved:new Date().toISOString(),files:s.result})})}async function KS(n){await Vs("readwrite",(e,t)=>{const i=t.index("project").getAllKeys(IDBKeyRange.only(n));i.onsuccess=()=>i.result.forEach(r=>t.delete(r)),e.delete(n)})}function Df(n,e,t){return typeof t=="string"?{project:n,path:e,text:t}:{project:n,path:e,blob:t}}const Lf=/\.(ya?ml|json)$/i,zc=/(^|\/)(\.git|\.vscode|node_modules)(\/|$)|magicq|\.shw$|\.xhw$|status\.dat$/i,ZS=8*1024*1024;function Hc(n,e){return Lf.test(n)&&!zc.test(n)&&e<=ZS}const JS=typeof window<"u"&&typeof window.showDirectoryPicker=="function";async function Uf(n,e,t){for await(const[i,r]of n.entries()){const s=e+i;if(r.kind==="directory")zc.test(s+"/")||await Uf(r,s+"/",t);else{const a=await r.getFile();Hc(s,a.size)&&t.push({path:s,text:await a.text()})}}}async function QS(n,e,t){if(zc.test(e)||!Lf.test(e))throw new Error(`Kloarte writes no ${e}`);const i=e.split("/");let r=n;for(const o of i.slice(0,-1))r=await r.getDirectoryHandle(o,{create:!0});const a=await(await r.getFileHandle(i[i.length-1],{create:!0})).createWritable();await a.write(t),await a.close()}async function ey(){if(JS)try{const n=await window.showDirectoryPicker({id:"kloarte-project",mode:"readwrite"}),e=[];return await Uf(n,"",e),{name:n.name,files:e,write:(t,i)=>QS(n,t,i)}}catch(n){if(n.name==="AbortError")return null;throw n}return new Promise(n=>{const e=document.createElement("input");e.type="file",e.webkitdirectory=!0,e.addEventListener("change",async()=>{const t=[...e.files??[]];if(t.length===0)return n(null);const i=t[0].webkitRelativePath.split("/")[0],r=[];for(const s of t){const a=s.webkitRelativePath.split("/").slice(1).join("/");Hc(a,s.size)&&r.push({path:a,text:await s.text()})}n({name:i,files:r})}),e.addEventListener("cancel",()=>n(null)),e.click()})}const ty=(()=>{const n=new Uint32Array(256);for(let e=0;e<256;e++){let t=e;for(let i=0;i<8;i++)t=t&1?3988292384^t>>>1:t>>>1;n[e]=t>>>0}return n})();function ny(n){let e=4294967295;for(let t=0;t<n.length;t++)e=ty[(e^n[t])&255]^e>>>8;return(e^4294967295)>>>0}function iy(n){const e=n.getHours()<<11|n.getMinutes()<<5|n.getSeconds()>>1,t=Math.max(1980,n.getFullYear())-1980<<9|n.getMonth()+1<<5|n.getDate();return[e,t]}function ry(n,e,t=new Date){const i=new TextEncoder,[r,s]=iy(t),a=[],o=[];let l=0;for(const f of e){const m=i.encode(`${n}/${f.path}`),_=i.encode(f.text),g=ny(_),p=new Uint8Array(30+m.length),h=new DataView(p.buffer);h.setUint32(0,67324752,!0),h.setUint16(4,20,!0),h.setUint16(6,2048,!0),h.setUint16(8,0,!0),h.setUint16(10,r,!0),h.setUint16(12,s,!0),h.setUint32(14,g,!0),h.setUint32(18,_.length,!0),h.setUint32(22,_.length,!0),h.setUint16(26,m.length,!0),p.set(m,30);const E=new Uint8Array(46+m.length),v=new DataView(E.buffer);v.setUint32(0,33639248,!0),v.setUint16(4,20,!0),v.setUint16(6,20,!0),v.setUint16(8,2048,!0),v.setUint16(10,0,!0),v.setUint16(12,r,!0),v.setUint16(14,s,!0),v.setUint32(16,g,!0),v.setUint32(20,_.length,!0),v.setUint32(24,_.length,!0),v.setUint16(28,m.length,!0),v.setUint32(42,l,!0),E.set(m,46),a.push(p,_),o.push(E),l+=p.length+_.length}const c=o.reduce((f,m)=>f+m.length,0),u=new Uint8Array(22),d=new DataView(u.buffer);return d.setUint32(0,101010256,!0),d.setUint16(8,e.length,!0),d.setUint16(10,e.length,!0),d.setUint32(12,c,!0),d.setUint32(16,l,!0),new Blob([...a,...o,u],{type:"application/zip"})}async function sy(n){const e=new Blob([n]).stream().pipeThrough(new DecompressionStream("deflate-raw"));return new Uint8Array(await new Response(e).arrayBuffer())}async function ay(n){const e=new Uint8Array(await n.arrayBuffer()),t=new DataView(e.buffer);let i=e.length-22;for(;i>=0&&t.getUint32(i,!0)!==101010256;)i--;if(i<0)throw new Error("Dit is geen zip-bestand.");const r=t.getUint16(i+10,!0);let s=t.getUint32(i+16,!0);const a=new TextDecoder,o=[];for(let u=0;u<r;u++){if(t.getUint32(s,!0)!==33639248)throw new Error("Het zip-bestand is beschadigd.");const d=t.getUint16(s+10,!0),f=t.getUint32(s+20,!0),m=t.getUint32(s+24,!0),_=t.getUint16(s+28,!0),g=t.getUint16(s+30,!0),p=t.getUint16(s+32,!0),h=t.getUint32(s+42,!0),E=a.decode(e.subarray(s+46,s+46+_)).replace(/\\/g,"/");if(s+=46+_+g+p,E.endsWith("/")||!Hc(E,m))continue;const v=h+30+t.getUint16(h+26,!0)+t.getUint16(h+28,!0),x=e.subarray(v,v+f);d!==0&&d!==8||o.push({path:E,text:a.decode(d===8?await sy(x):x)})}const l=new Set(o.map(u=>u.path.includes("/")?u.path.split("/")[0]:""));if(l.size===1&&!l.has("")){const[u]=l;return{name:u,files:o.map(d=>({path:d.path.slice(u.length+1),text:d.text}))}}const c=o.find(u=>!u.path.includes("/")&&u.path.endsWith(".kloarte.yaml"));return{name:c?c.path.replace(/\.kloarte\.yaml$/,""):"Project",files:o}}function ac(n,e){const t=URL.createObjectURL(n),i=document.createElement("a");i.href=t,i.download=e,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(t),1e4)}const A=Un({project:"",cues:[],step:-1,lamps:[],selected:null,ownLevel:null,details:null,haze:40,licence:"Geen licentie (alleen bekijken)",licenceState:"none",licenceInfo:void 0,edit:{canUndo:!1,canRedo:!1,canSave:!1,unsaved:[]},writable:!1,place:"demo",canEdit:!0,stored:[],dialog:"",notes:[],canNote:!0,noteAreas:[],canReview:!0,view:"hall",seat:0,seats:[],quality:"normal",message:"",stats:""}),oc=[{value:"direction",label:"Regie"},{value:"acting",label:"Spel"},{value:"lighting",label:"Licht"},{value:"scenery",label:"Decor"},{value:"sightline",label:"Zichtlijnen"},{value:"venue",label:"Zaal en techniek"},{value:"accessSafety",label:"Veiligheid en toegang"},{value:"other",label:"Overig"}],oy={rigging:"Ophanging",dimmingPower:"Dimmers en stroom",console:"Lichttafel",artNetSacn:"Art-Net / sACN",networking:"Netwerk",stageGeometry:"Podium"},If=[{value:"info",label:"Info"},{value:"medium",label:"Te doen"},{value:"high",label:"Veiligheid / dringend"}];function ar(n){return oc.find(e=>e.value===n)?.label??oy[n]??n}function Vc(n){return If.find(e=>e.value===n)?.label??(n==="low"?"Laag":n)}function Gc(n){return{hall:"zaal",top:"bovenaanzicht",side:"zijaanzicht",seat:"stoel"}[n??""]??n??""}function ly(n,e){return e?"lighting":n==="seat"?"sightline":n==="top"||n==="side"?"scenery":"direction"}const cy=["direction","acting","lighting","scenery","sightline","venue"];function Ia(n){return["direction","acting","lighting","scenery","sightline"].includes(n)?n:"venue"}function uy(n,e){const t=e.search.toLowerCase().split(/\s+/).filter(Boolean);return n.filter(i=>{if(e.category&&i.category!==e.category||e.status==="open"&&i.done||e.status==="done"&&!i.done||e.author&&(i.author??"")!==e.author)return!1;const r=[i.title,i.text,i.author,i.cueNumber&&`cue ${i.cueNumber}`,i.lampName,i.seat,ar(i.category)].filter(Boolean).join(" ").toLowerCase();return t.every(s=>r.includes(s))})}function Nf(n){const e=[];return n.cueNumber?e.push(n.cueGone?`cue ${n.cueNumber} (verwijderd)`:`cue ${n.cueNumber}`):e.push("voor de eerste cue"),n.lampName&&e.push(`lamp ${n.lampName}`),n.camera==="seat"&&n.seat?e.push(`stoel ${n.seat}`):n.camera&&e.push(Gc(n.camera)),e.join(", ")}function Ff(n){if(!n)return"";const e=new Date(n);return Number.isNaN(e.getTime())?n:e.toLocaleString("nl-BE",{dateStyle:"short",timeStyle:"short"})}const dy={direction:"regie: maak er een lijst van voor de regisseur, per scène / cue; licht verander je hier niet voor.",acting:"spel: maak er een lijst van voor de spelers en de regie; ga na of de blocking (acteurs per cue) moet veranderen.",lighting:"licht: stel per notitie de wijziging van cuewaarden, focus of mechaniek van de lamp voor.",scenery:"decor: stel de wijziging van decorstukken of van wat ze per cue doen voor.",sightline:"zichtlijnen: controleer het zicht vanaf de genoemde stoelen (review_sightlines) en stel een oplossing voor.",venue:"zaal en techniek: maak er een technische actielijst van voor de zaaltechnicus.",accessSafety:"veiligheid: zet deze bovenaan; stel geen oplossing voor zonder ze uitdrukkelijk te laten bevestigen."};function hy(n,e,t){const i=[...new Set(e.map(s=>s.category))],r=[`Verwerk de notities van het Kloarte-project "${n}" (${e.length} notities, ${t}).`,"Kloarte is een lichtvisualisatie voor theater; het open project is bereikbaar via de Kloarte-MCP-server (list_venue_records, update_venue_record, cuetools).","","Werkwijze:","1. Groepeer de notities per categorie en per cue, met de dringende (veiligheid) eerst.","2. Stel per notitie een concrete actie voor. Per categorie:",...i.map(s=>`   - ${dy[s]??`${ar(s)}: stel een actie voor.`}`),'3. Staat er "veranderd sinds de notitie" bij een cue, ga dan eerst na of de notitie nog geldt.',"4. Verander niets in het project en bewaar niets (save_project) zonder mijn bevestiging; zet een notitie pas op afgehandeld (status resolved) als ik dat zeg.","5. Eindig met een korte lijst van open vragen.","","Notities:"];for(const s of e){const a=[ar(s.category),Vc(s.severity),s.done?"afgehandeld":"open",Nf(s)+(s.changed?" (cue veranderd sinds de notitie)":""),[s.author,Ff(s.occurredAt)].filter(Boolean).join(", ")].filter(Boolean);r.push(`- [${s.id}] ${a.join(" | ")}`);for(const o of s.text.split(`
`))r.push(`  ${o}`)}return r.join(`
`)+`
`}function fy(n){const e=n??"";return/[",\r\n]/.test(e)?`"${e.replace(/"/g,'""')}"`:e}function py(n){const e=["id","categorie","ernst","status","cue","veranderd","lamp","zicht","stoel","auteur","datum","titel","tekst"],t=n.map(i=>[i.id,ar(i.category),Vc(i.severity),i.done?"afgehandeld":"open",i.cueNumber??"",i.changed?"ja":"",i.lampName??"",Gc(i.camera),i.seat??"",i.author??"",i.occurredAt??"",i.title,i.text]);return[e,...t].map(i=>i.map(fy).join(",")).join(`\r
`)+`\r
`}function my(n){const e=[];let t=[],i="",r=!1;for(let s=0;s<n.length;s++){const a=n[s];r?a==='"'&&n[s+1]==='"'?(i+='"',s++):a==='"'?r=!1:i+=a:a==='"'?r=!0:a===","?(t.push(i),i=""):a===`
`||a==="\r"?(a==="\r"&&n[s+1]===`
`&&s++,t.push(i),e.push(t),t=[],i=""):i+=a}return(i||t.length)&&(t.push(i),e.push(t)),e}function _y(n,e){document.getElementById("print-view")?.remove();const[t=[],...i]=my(e),r=document.createElement("div");r.id="print-view";const s=document.createElement("h1");s.textContent=n;const a=document.createElement("table"),o=a.createTHead().insertRow();for(const u of t){const d=document.createElement("th");d.textContent=u,o.appendChild(d)}const l=a.createTBody();for(const u of i){const d=l.insertRow();for(const f of u)d.insertCell().textContent=f}r.append(s,a),document.body.appendChild(r),document.body.classList.add("printing");const c=()=>{document.body.classList.remove("printing"),r.remove(),window.removeEventListener("afterprint",c)};window.addEventListener("afterprint",c),window.print()}const Ya="kloarte.licence",Of="kloarte.quality",Qo="kloarte.author",kf="kloarte.view",Qr=new URLSearchParams(location.search);let lc;const O={ready:!1,go:()=>O.goTo((O.playback?.step??-1)+1),back:()=>O.goTo((O.playback?.step??0)-1),goTo:n=>{!O.playback||!O.core||(O.playback.goTo(n,performance.now()),O.renderer?.setStage(O.core.stageAfter(O.playback.step)),A.step=O.playback.step,$a())},openFiles:()=>"not started",openFolder:async()=>{try{const n=await ey();if(!n)return;A.message=`${n.name} openen (${n.files.length} bestanden)...`;const e=O.openFiles(n.files,n.write);e?A.message=`${n.name} opent niet: ${e}`:A.place=n.write?`map ${n.name}`:`map ${n.name} (alleen lezen)`}catch(n){A.message=`Map openen mislukt: ${n instanceof Error?n.message:String(n)}`}},save:async()=>{if(!O.core||!lc||!el())return;const n=O.core.unsavedFiles();try{for(const e of n)await lc(e.path,e.text);O.core.markSaved(),A.message=n.length?`Opgeslagen: ${n.map(e=>e.path).join(", ")}`:"Niets te bewaren"}catch(e){A.message=`Opslaan mislukt: ${e instanceof Error?e.message:String(e)}`}Lr()},undo:()=>el()&&O.core?.undo()&&wi(),redo:()=>el()&&O.core?.redo()&&wi(),select:n=>{A.selected=n,O.renderer?.select(n),$a()},setHaze:n=>{A.haze=n,O.renderer?.setHaze(n/100)},setView:(n,e)=>{A.view=n,e!==void 0&&(A.seat=Math.max(0,Math.min(e,Math.max(0,A.seats.length-1)))),gy(),O.renderer&&O.scene&&O.renderer.setView(Rf(n,O.scene,O.renderer.aspect,A.seat))},setQuality:n=>{if(n!==A.quality){A.quality=n;try{localStorage.setItem(Of,n)}catch{}if(O.renderer&&O.scene&&O.core&&O.playback){const e=O.renderer.view,t=O.renderer.renderer.domElement.parentElement;O.renderer.dispose(),O.renderer=Bf(t,O.scene,e),O.renderer.setHaze(A.haze/100),O.renderer.setStage(O.core.stageAfter(O.playback.step)),O.renderer.select(A.selected)}}},setCueText:(n,e)=>Ti()&&O.core?.setCueText(n,e)&&wi(),setCueFade:(n,e)=>Ti()&&O.core?.setCueFade(n,e)&&wi(),addCue:n=>{if(!O.core||!Ti())return;const e=n?O.core.addCueBefore(Math.max(0,A.step)):O.core.addCueAfter(A.step);if(e<0){A.message="Geen vrij cuenummer meer op die plaats (3 decimalen).";return}wi(e),A.message=`Cue ${A.cues[e]?.number} toegevoegd (volgt de cue ervoor).`},deleteCue:()=>{if(!O.core||A.step<0||!Ti())return;const n=A.cues[A.step]?.number;O.core.deleteCue(A.step)&&(wi(A.step-1),A.message=`Cue ${n} verwijderd (ongedaan maken brengt ze terug).`)},setCueNumber:n=>{if(!O.core||A.step<0||!Ti())return;const e=O.core.setCueNumber(A.step,n);if(e<0){A.message=`"${n}" kan dit cuenummer niet zijn (geen getal, meer dan 3 decimalen of al in gebruik).`;return}wi(e)},setLevel:n=>{const e=A.selected===null?void 0:O.scene?.lamps[A.selected];!e||A.step<0||!Ti()||O.core?.setLevel(A.step,e.head,n)&&wi()},useLicence:n=>{if(!O.core)return;const e=O.core.useLicence(n);return e.state!=="Invalid"&&n.trim()&&localStorage.setItem(Ya,n.trim()),cc(e),e},forgetLicence:()=>{localStorage.removeItem(Ya),O.core&&cc(O.core.useLicence(""))},refreshStored:async()=>{try{A.stored=await jS()}catch(n){A.message=`De browseropslag is niet beschikbaar: ${n instanceof Error?n.message:String(n)}`}},saveToBrowser:async n=>{if(!O.core||!Ti())return;n=n.trim();const e=O.core.projectFiles(n);if(e.length===0){A.message=`"${n}" kan geen projectnaam zijn.`;return}try{await Dd(n,e.map(i=>({path:i.path,content:i.text})));const t=A.step;await O.openFromBrowser(n),t>=0&&O.goTo(t),A.message=`${n} bewaard in deze browser (${e.length} bestanden).`}catch(t){A.message=`Bewaren in de browser mislukt: ${t instanceof Error?t.message:String(t)}`}await O.refreshStored()},openFromBrowser:async n=>{const t=(await YS(n)).filter(r=>r.text!==void 0).map(r=>({path:r.path,text:r.text})),i=O.openFiles(t,(r,s)=>$S(n,r,s));i?A.message=`${n} opent niet: ${i}`:(A.place="browser",A.dialog="")},deleteFromBrowser:async n=>{await KS(n),await O.refreshStored()},downloadZip:()=>{if(!O.core||!O.scene)return;const n=O.scene.name,e=O.core.projectFiles(n);ac(ry(n,e),`${n}.zip`),A.message=`${n}.zip: ${e.length} bestanden.`},openZip:async n=>{try{const{name:e,files:t}=await ay(n);if(!t.some(i=>i.path.endsWith(".kloarte.yaml"))){A.message="In dit zip-bestand zit geen Kloarte-project (geen .kloarte.yaml).";return}await Dd(e,t.map(i=>({path:i.path,content:i.text}))),await O.refreshStored(),await O.openFromBrowser(e),A.message=`${e} uit het zip-bestand geopend en in deze browser bewaard (${t.length} bestanden).`}catch(e){A.message=`Zip openen mislukt: ${e instanceof Error?e.message:String(e)}`}},downloadPaperwork:n=>{const e=O.core?.paperwork(n);e?.name&&(ac(new Blob([e.text],{type:"text/csv;charset=utf-8"}),e.name),A.message=e.movingHeads?`${e.name}: ${e.movingHeads} bewegende koppen niet opgenomen (hun focus staat per cue).`:`${e.name} gedownload.`)},printPaperwork:n=>{const e=O.core?.paperwork(n);e?.name&&_y(e.name.replace(/\.csv$/,""),e.text)},newNote:()=>{if(!A.canNote){A.message="Je licentie laat geen notities toe (claim notes:write).";return}A.dialog="note"},addNote:(n,e,t,i)=>{if(!O.core||!n.trim())return!1;if(!(O.core.grants(`notes:write=${Ia(e)}`)??!0))return A.message="Je licentie laat geen notities in deze categorie toe.",!1;i=i.trim();try{i?localStorage.setItem(Qo,i):localStorage.removeItem(Qo)}catch{}const r=O.renderer?.view,s=A.selected===null?void 0:O.scene?.lamps[A.selected];return O.core.addNote({text:n,category:e,severity:t,author:i,step:A.step,camera:A.view,seat:A.view==="seat"?A.seats[A.seat]??null:null,lamp:s?.id??null,position:r?[...r.position]:null,target:r?[...r.target]:null,occurredAt:new Date().toISOString()})?(Lr(),A.message="Notitie toegevoegd (ongedaan maken haalt ze weg; Opslaan bewaart ze in venue/records.yaml).",!0):(A.message="De notitie kon niet bewaard worden.",!1)},noteAuthor:()=>{try{return localStorage.getItem(Qo)??""}catch{return""}},setNoteDone:(n,e)=>{if(!A.canReview){A.message="Je licentie laat niet toe notities af te handelen (claim notes:review).";return}O.core?.setNoteDone(n,e)&&Lr()},deleteNote:n=>{const e=A.notes.find(i=>i.id===n),t=!!e?.author&&e.author===O.noteAuthor()&&A.canNote;if(!A.canReview&&!t){A.message="Je licentie laat niet toe notities van anderen te verwijderen (claim notes:review).";return}O.core?.deleteNote(n)&&(Lr(),A.message="Notitie verwijderd (ongedaan maken brengt ze terug).")},goToNote:n=>{if(n.step>=0?O.goTo(n.step):n.cueGone||O.goTo(-1),n.camera&&Ef(n.camera)){const e=n.seat?A.seats.indexOf(n.seat):-1;O.setView(n.camera,e>=0?e:void 0),n.position&&n.target&&O.renderer&&O.renderer.setView({position:n.position,target:n.target,fov:O.renderer.view.fov})}O.select(n.lamp??null),A.dialog="",A.message=n.cueGone?`De cue van deze notitie (${n.cueNumber??"?"}) bestaat niet meer.`:n.changed?`Deze cue is veranderd sinds de notitie: ${n.title}`:`Notitie: ${n.title}`}};window.kloarte=O;function gy(){const n=new URLSearchParams(location.search);A.view==="hall"?n.delete("view"):n.set("view",A.view),A.view==="seat"?n.set("seat",String(A.seat)):n.delete("seat");const e=n.toString();history.replaceState(history.state,"",location.pathname+(e?`?${e}`:"")+location.hash);try{localStorage.setItem(kf,JSON.stringify({view:A.view,seat:A.seat}))}catch{}}function vy(){let n={};try{n=JSON.parse(localStorage.getItem(kf)??"{}");const i=localStorage.getItem(Of);wf(i)&&(A.quality=i)}catch{}const e=Qr.get("view")??n.view;Ef(e)&&(A.view=e);const t=Number(Qr.get("seat")??n.seat??0);A.seat=Number.isInteger(t)&&t>=0?t:0}function Bf(n,e,t){const i=Qr.has("dpr")?Number(Qr.get("dpr")):void 0,r=Math.max(1,n.clientWidth)/Math.max(1,n.clientHeight);return new VS(n,e,{pixelRatio:i,quality:A.quality,view:t??Rf(A.view,e,r,A.seat)})}function el(){return A.canEdit||A.canNote||Ti()}function Ti(){return A.canEdit?!0:(A.message="Je licentie laat bewerken niet toe (alleen bekijken). Open het licentievenster om er een te plakken.",!1)}function cc(n){O.licence=A.licenceInfo=n,A.canEdit=O.core?.grants("cues:edit")??!0,A.noteAreas=cy.filter(e=>O.core?.grants(`notes:write=${e}`)??!0),A.canNote=A.noteAreas.length>0,A.canReview=O.core?.grants("notes:review")??!0,A.licenceState=n.checkActive?n.state.toLowerCase():"off",A.licence=n.checkActive?n.state==="None"?"Geen licentie (alleen bekijken)":n.name?`${n.name}: ${n.message}`:n.message:"Licentiecontrole nog niet actief"}function wi(n){const e=O.core;A.cues=e.cues(),O.scene&&(O.scene.cues=A.cues);const t=O.playback;t&&(t.cueCount=A.cues.length,t.step=Math.max(-1,Math.min(A.cues.length-1,n??t.step)),A.step=t.step,t.refresh(performance.now()),O.renderer?.setStage(e.stageAfter(t.step))),$a(),Lr()}function Lr(){O.core&&(A.edit=O.core.editState(),A.notes=O.core.notes())}function $a(){const n=A.selected===null?void 0:O.scene?.lamps[A.selected];A.ownLevel=n&&O.core&&A.step>=0?O.core.ownLevel(A.step,n.head):null,A.details=n&&O.core?O.core.lampDetails(A.selected,A.step):null}function xy(n){const e=/[#&]license=([^&]+)/.exec(location.hash);e&&(localStorage.setItem(Ya,decodeURIComponent(e[1])),history.replaceState(null,"",location.pathname+location.search)),cc(n.useLicence(localStorage.getItem(Ya)??""))}function Ld(n,e,t,i){O.renderer?.dispose(),O.scene=t,O.firstFrameAt=void 0,A.project=`${t.name}: ${t.lamps.length} lampen, ${t.cues.length} cues`,A.cues=t.cues,A.lamps=t.lamps,A.step=-1,A.selected=null,A.seats=Af(t).map(s=>s.name),A.seat>=A.seats.length&&(A.seat=0);const r=Bf(e,t);O.renderer=r,O.playback=new Zm(s=>n.looksAfter(s),s=>O.scene?.cues[s]?.fadeIn??0,t.cues.length),i!==void 0&&(A.haze=Math.round(i*100)),r.setHaze(A.haze/100),r.setStage(n.stageAfter(-1)),$a(),Lr()}async function My(n){try{vy();const e=await bc.start();O.core=e,O.openFiles=(r,s)=>{const a=e.openProject(r);if(!a.scene)return a.error??"Het project opent niet.";lc=s,A.writable=!!s,Ld(e,n,a.scene,a.haze),A.message=a.warnings.length?`${a.warnings.length} waarschuwing(en): ${a.warnings[0]}`:s?"":"Deze map is alleen gelezen: opslaan kan in Chrome of Edge (map openen met schrijfrechten)."},xy(e),Ld(e,n,e.openDemo()),O.refreshStored(),Qr.has("cue")&&O.goTo(Number(Qr.get("cue")));let t=0;const i=()=>{const r=performance.now(),s=O.renderer,a=O.playback;if(s.setLooks(a.looks(r),!a.fading(r)),s.renderIfStale()&&(O.firstFrameAt??=performance.now()),r-t>500){t=r;const o=s.stats;A.stats=`${o.cpuMs.toFixed(1)} ms cpu, ${o.drawCalls} draw calls, ${o.occlusionRenders} schaduwkaarten`}requestAnimationFrame(i)};requestAnimationFrame(i),O.ready=!0}catch(e){O.error=String(e instanceof Error?e.stack??e.message:e),A.message=`Fout: ${O.error}`,console.error(e)}}var Sy=He('<input class="number svelte-2avlhp" aria-label="Cuenummer"/> <input class="text" aria-label="Tekst van de cue"/> <input class="fade" aria-label="Fadetijd (s)" type="number" min="0" step="0.1"/> s',1),yy=He('<button class="cue"><span class="n"> </span> </button>'),Ey=He("<li><!></li>"),by=He('<div class="cue-tools svelte-2avlhp"><button id="cue-add" title="Nieuwe cue na de huidige (zonder eigen waarden: ze volgt de cue ervoor)" class="svelte-2avlhp">Cue toevoegen</button> <button id="cue-insert" title="Nieuwe cue vóór de huidige (zonder eigen waarden)" class="svelte-2avlhp">Invoegen vóór</button> <button id="cue-delete"> </button></div> <ol id="cues" class="svelte-2avlhp"></ol>',1);function wy(n,e){kn(e,!0);let t=Ot(!1),i;function r(){if(clearTimeout(i),!W(t)){At(t,!0),i=setTimeout(()=>At(t,!1),3e3);return}At(t,!1),O.deleteCue()}za(()=>{A.step,At(t,!1),clearTimeout(i)});var s=by(),a=cn(s),o=Fe(a),l=X(o,2),c=X(l,2);let u;var d=Ee(c,!0),f=X(a,2);wn(f,21,()=>A.cues,Ec,(m,_,g)=>{var p=Ey();let h;var E=Fe(p);{var v=U=>{var C=Sy(),R=cn(C),P=X(R,2),b=X(P,2);qe(()=>{Fr(R,W(_).number),R.readOnly=!A.canEdit,Fr(P,W(_).text),P.readOnly=!A.canEdit,Fr(b,W(_).fadeIn),b.readOnly=!A.canEdit}),Pe("change",R,S=>{const T=S.currentTarget;O.setCueNumber(T.value),T.value=A.cues[g]?.number??T.value}),Pe("change",P,S=>O.setCueText(g,S.currentTarget.value)),Pe("change",b,S=>O.setCueFade(g,Number(S.currentTarget.value))),Be(U,C)},x=U=>{var C=yy(),R=Fe(C),P=Ee(R,!0),b=X(R);qe(()=>{ye(P,W(_).number),ye(b,`${W(_).text??""} (${W(_).fadeIn??""} s)`)}),Pe("click",C,()=>O.goTo(g)),Be(U,C)};pt(E,U=>{g===A.step?U(v):U(x,-1)})}qe(()=>{Sn(p,"title",`Naar cue ${W(_).number}`),h=qr(p,1,"",null,h,{current:g===A.step})}),Be(m,p)}),qe(()=>{o.disabled=!A.canEdit,l.disabled=!A.canEdit||A.step<0,Sn(c,"title",W(t)?"Klik nog eens om de huidige cue te verwijderen":"De huidige cue verwijderen (met wat ze op de scène doet)"),c.disabled=!A.canEdit||A.step<0,u=qr(c,1,"svelte-2avlhp",null,u,{confirm:W(t)}),ye(d,W(t)?"Echt verwijderen?":"Cue verwijderen")}),Pe("click",o,()=>O.addCue()),Pe("click",l,()=>O.addCue(!0)),Pe("click",c,r),Be(n,s),Bn()}mi(["click","change"]);var Ty=He('<p id="projects-empty">Nog geen projecten bewaard.</p>'),Ay=He('<tr><td> </td><td class="when"> </td><td><button>Openen</button></td><td><button>Verwijderen</button></td></tr>'),Ry=He('<table id="projects"><tbody></tbody></table>'),Cy=He('<div class="backdrop" role="presentation"><div id="projects-dialog" class="dialog" role="dialog" aria-label="Projecten in deze browser"><h2>Projecten</h2> <p class="note">Alleen op dit toestel en in deze browser, zonder cloud. Wis je de browsergegevens, dan zijn ze weg.</p> <!> <label for="projects-name">Het open project bewaren als</label> <input id="projects-name"/> <div class="buttons"><button id="projects-keep"> </button> <button id="projects-zip" title="Het open project als één zip-bestand downloaden (voor kloarte-export of een kopie)">Downloaden (.zip)</button> <label class="button" title="Een project uit een zip-bestand openen en in deze browser bewaren">Zip openen<input id="projects-unzip" type="file" accept=".zip,application/zip" hidden=""/></label> <button id="projects-close">Sluiten</button></div></div></div>');function Py(n,e){kn(e,!0);let t=Ot(Un(O.scene?.name??""));const i=Vn(()=>A.stored.some(v=>v.name===W(t).trim()));async function r(){if(W(i)&&!W(s)){At(s,!0);return}At(s,!1),await O.saveToBrowser(W(t))}let s=Ot(!1);var a=Cy(),o=Fe(a),l=X(Fe(o),4);{var c=v=>{var x=Ty();Be(v,x)},u=v=>{var x=Ry(),U=Fe(x);wn(U,21,()=>A.stored,C=>C.name,(C,R)=>{var P=Ay(),b=Fe(P),S=Ee(b,!0),T=X(b),V=Ee(T,!0),k=X(T),K=Ee(k),Z=X(k),Y=Ee(Z);qe(Q=>{ye(S,W(R).name),ye(V,Q),Sn(K,"title",`${W(R).name} openen`),Sn(Y,"title",`${W(R).name} verwijderen`)},[()=>new Date(W(R).saved).toLocaleString()]),Pe("click",K,()=>O.openFromBrowser(W(R).name)),Pe("click",Y,()=>O.deleteFromBrowser(W(R).name)),Be(C,P)}),Be(v,x)};pt(l,v=>{A.stored.length===0?v(c):v(u,-1)})}var d=X(l,4),f=X(d,2),m=Fe(f),_=Ee(m,!0),g=X(m,2),p=X(g,2),h=X(Fe(p)),E=X(p,2);qe((v,x)=>{m.disabled=v,ye(_,x)},[()=>!W(t).trim()||!A.canEdit,()=>W(s)?`${W(t).trim()} vervangen`:"In de browser bewaren"]),Pe("click",a,v=>v.target===v.currentTarget&&(A.dialog="")),Pe("input",d,()=>At(s,!1)),Ds(d,()=>W(t),v=>At(t,v)),Pe("click",m,r),Pe("click",g,()=>O.downloadZip()),Pe("change",h,v=>{const x=v.currentTarget.files?.[0];x&&O.openZip(x),v.currentTarget.value=""}),Pe("click",E,()=>A.dialog=""),Be(n,a),Bn()}mi(["click","input","change"]);var Dy=He("<dt>Persoonlijkheid</dt><dd> </dd>",1),Ly=He("<dt>Montage</dt><dd> </dd>",1),Uy=He('<dt>Messen</dt><dd id="lamp-shutters"> </dd>',1),Iy=He('<dt>Flappen</dt><dd id="lamp-barndoors"> </dd>',1),Ny=He('<dt>Iris</dt><dd id="lamp-iris"> </dd>',1),Fy=He("<dt>Gobo</dt><dd> </dd>",1),Oy=He('<dt>Frost</dt><dd id="lamp-diffusion"> </dd>',1),ky=He("<dt>PAR-lamp</dt><dd> </dd>",1),By=He('<dl class="details" aria-label="Lampgegevens"><dt>Kop</dt><dd id="lamp-head"> </dd> <dt>Type</dt><dd id="lamp-type"> <span class="dim"> </span></dd> <!> <dt>DMX</dt><dd id="lamp-dmx"> </dd> <dt>Hangt</dt><dd id="lamp-position"> </dd> <!> <dt>Focus</dt><dd id="lamp-focus"> </dd> <dt>Bundel</dt><dd id="lamp-beam"> </dd> <dt>Kleur</dt><dd id="lamp-colour"><span class="swatch"></span> </dd> <!> <!> <!> <!> <!> <!> <dt>Stand</dt><dd id="lamp-level"> </dd></dl>');function zy(n,e){kn(e,!0);const t={profile:"profiel",fresnel:"fresnel",pc:"PC",flood:"flood",par:"PAR",moving:"bewegende kop",led:"LED"},i=(le,$=2,be=0)=>le.toLocaleString("nl-BE",{minimumFractionDigits:be,maximumFractionDigits:$}),r=le=>le.map($=>i(Math.abs($)<.005?0:$,2,2)).join(" / ");function s(le,$){const be=["boven","rechts","onder","links"],Le=[];for(let Et=0;Et<4;Et++){const Ze=$?le[Et*2]:le[Et],je=$?le[Et*2+1]:0;Ze>0&&Le.push(`${be[Et]} ${i(Ze)}${je?` (${i(je,1)}°)`:""}`)}const D=le[$?8:4];return Le.length&&D&&Le.push(`gedraaid ${i(D,1)}°`),Le.join("; ")}const a={point:"focuspunt",rig:"richting in de rig",default:"richting in de rig (geen lampbestand)",cue:"per cue (bewegende kop)"},o=Vn(()=>e.lamp.shutters?s(e.lamp.shutters,!0)||"open":e.lamp.kind==="profile"?"open":""),l=Vn(()=>e.lamp.barndoors?s(e.lamp.barndoors,!1)||"open":"");var c=By(),u=X(Fe(c)),d=Ee(u,!0),f=X(u,3),m=Fe(f),_=X(m),g=Ee(_),p=X(f,2);{var h=le=>{var $=Dy(),be=X(cn($)),Le=Ee(be);qe(()=>ye(Le,`${e.details.type??""}${e.details.mode?`, ${e.details.mode}`:""}`)),Be(le,$)};pt(p,le=>{e.details.type&&le(h)})}var E=X(p,3),v=Ee(E),x=X(E,3),U=Ee(x),C=X(x,2);{var R=le=>{var $=Ly(),be=X(cn($)),Le=Ee(be,!0);qe(D=>ye(Le,D),[()=>[e.details.mounting,e.details.turned?"180° gedraaid":""].filter(Boolean).join(", ")]),Be(le,$)};pt(C,le=>{(e.details.mounting||e.details.turned)&&le(R)})}var P=X(C,3),b=Ee(P),S=X(P,3),T=Ee(S),V=X(S,3),k=Fe(V);let K;var Z=X(k,1,!0),Y=X(V,2);{var Q=le=>{var $=Uy(),be=X(cn($)),Le=Ee(be,!0);qe(()=>ye(Le,W(o))),Be(le,$)};pt(Y,le=>{W(o)&&le(Q)})}var G=X(Y,2);{var ce=le=>{var $=Iy(),be=X(cn($)),Le=Ee(be,!0);qe(()=>ye(Le,W(l))),Be(le,$)};pt(G,le=>{W(l)&&le(ce)})}var pe=X(G,2);{var ne=le=>{var $=Ny(),be=X(cn($)),Le=Ee(be);qe(D=>ye(Le,`${D??""} % open`),[()=>Math.round(e.lamp.iris*100)]),Be(le,$)};pt(pe,le=>{e.lamp.iris<1&&le(ne)})}var ue=X(pe,2);{var Ue=le=>{var $=Fy(),be=X(cn($)),Le=Ee(be);qe(D=>ye(Le,`${e.details.gobo??""}${D??""}`),[()=>e.details.goboRotation?`, ${i(e.details.goboRotation,1)}°`:""]),Be(le,$)};pt(ue,le=>{e.details.gobo&&le(Ue)})}var q=X(ue,2);{var re=le=>{var $=Oy(),be=X(cn($)),Le=Ee(be,!0);qe(()=>ye(Le,e.details.diffusion)),Be(le,$)};pt(q,le=>{e.details.diffusion&&le(re)})}var ve=X(q,2);{var de=le=>{var $=ky(),be=X(cn($)),Le=Ee(be,!0);qe(()=>ye(Le,e.details.parLamp)),Be(le,$)};pt(ve,le=>{e.details.parLamp&&le(de)})}var De=X(ve,3),Oe=Ee(De);qe((le,$,be,Le,D)=>{ye(d,e.lamp.head||"-"),ye(m,`${(e.details.modelName||e.lamp.model||"-")??""} `),ye(g,`(${t[e.lamp.kind]??e.lamp.kind??""})`),ye(v,`${e.details.universe?`${e.details.universe}/${e.details.channel}`:"niet gepatcht"}${e.details.channels>1?` (${e.details.channels} kanalen)`:""}`),ye(U,`${le??""} m${e.details.support?`, ${e.details.support}`:""}`),ye(b,`${$??""}${e.details.moving?"":` (${a[e.details.focusFrom]})`}`),ye(T,`${be??""}°, rand ${Le??""}`),K=zm(k,"",K,{background:e.lamp.color}),ye(Z,e.details.gel||"open wit"),ye(Oe,`${D??""} %`)},[()=>r(e.lamp.position),()=>e.details.moving?a.cue:`${r(e.lamp.focus)} m`,()=>i(e.lamp.fieldAngle,1),()=>i(e.lamp.softness),()=>i(e.details.level,1)]),Be(n,c),Bn()}var Hy=He("<option> </option>"),Vy=He('<p class="what"> </p>'),Gy=He('<p class="hint">Ga naar een cue om de stand van deze lamp te zetten.</p>'),Wy=He('<label class="level"> <input id="level" type="range" min="0" max="100"/> <span> </span></label> <button id="track" title="Haal de stand uit deze cue: hij volgt de cues ervoor">Laten volgen</button>',1),Xy=He("<!> <!>",1),qy=He('<section id="inspector"><h3>Lamp</h3> <select aria-label="Lamp kiezen"><option>(klik een lamp op het toneel)</option><!></select> <!></section>');function jy(n,e){kn(e,!0);const t=Vn(()=>A.selected===null?void 0:A.lamps[A.selected]);var i=qy(),r=X(Fe(i),2),s=Fe(r);s.value=s.__value="";var a=X(s);wn(a,17,()=>A.lamps,Ec,(u,d,f)=>{var m=Hy(),_=Ee(m,!0);m.value=m.__value=f,qe(()=>ye(_,W(d).name)),Be(u,m)});var o;Ni(r);var l=X(r,2);{var c=u=>{var d=Xy(),f=cn(d);{var m=E=>{zy(E,{get lamp(){return W(t)},get details(){return A.details}})},_=E=>{var v=Vy(),x=Ee(v);qe(U=>ye(x,`${W(t).kind??""}, ${W(t).model??""}, ${U??""}°`),[()=>W(t).fieldAngle.toFixed(0)]),Be(E,v)};pt(f,E=>{A.details?E(m):E(_,-1)})}var g=X(f,2);{var p=E=>{var v=Gy();Be(E,v)},h=E=>{var v=Wy(),x=cn(v),U=Fe(x),C=X(U),R=X(C,2),P=Ee(R,!0),b=X(x,2);qe(()=>{ye(U,`Stand in cue ${A.cues[A.step]?.number??""} `),Fr(C,A.ownLevel??0),C.disabled=!A.canEdit,ye(P,A.ownLevel===null?"volgt":`${A.ownLevel} %`),b.disabled=A.ownLevel===null||!A.canEdit}),Pe("change",C,S=>O.setLevel(Number(S.currentTarget.value))),Pe("click",b,()=>O.setLevel(null)),Be(E,v)};pt(g,E=>{A.step<0?E(p):E(h,-1)})}Be(u,d)};pt(l,u=>{W(t)&&u(c)})}qe(()=>{o!==(o=A.selected??"")&&(r.value=(r.__value=o)??"",Ps(r,o))}),Pe("change",r,u=>O.select(u.currentTarget.value===""?null:Number(u.currentTarget.value))),Be(n,i),Bn()}mi(["change","click"]);var Yy=He('<p class="note">Deze versie controleert nog geen licenties (er zit nog geen publieke sleutel in): alles is toegestaan.</p>'),$y=He('<dl><dt>Toestand</dt><dd id="licence-state"> </dd> <dt>Naam</dt><dd id="licence-name"> </dd> <dt>E-mail</dt><dd> </dd> <dt>Rollen</dt><dd> </dd> <dt>Rechten</dt><dd id="licence-claims"> </dd> <dt>Uitgegeven</dt><dd> </dd> <dt>Vervalt</dt><dd> </dd> <dt>Nummer</dt><dd> </dd> <dt>Bewerken</dt><dd id="licence-edit"> </dd></dl>'),Ky=He('<p id="licence-answer"> </p>'),Zy=He('<div class="backdrop" role="presentation"><div id="licence-dialog" class="dialog" role="dialog" aria-label="Licentie"><h2>Licentie</h2> <!> <!> <label for="licence-token">Licentiecode plakken</label> <textarea id="licence-token" rows="4" placeholder="eyJ..."></textarea> <!> <div class="buttons"><button id="licence-use">Licentie gebruiken</button> <button id="licence-forget">Licentie verwijderen</button> <button id="licence-close">Sluiten</button></div></div></div>');function Jy(n,e){kn(e,!0);let t=Ot(""),i=Ot("");const r=v=>v?new Date(v).toLocaleString():"-";function s(){const v=O.useLicence(W(t));At(i,v?v.message:"",!0),v&&v.state!=="Invalid"&&At(t,"")}var a=Zy(),o=Fe(a),l=X(Fe(o),2);{var c=v=>{var x=Yy();Be(v,x)};pt(l,v=>{A.licenceInfo&&!A.licenceInfo.checkActive&&v(c)})}var u=X(l,2);{var d=v=>{var x=$y(),U=X(Fe(x)),C=Ee(U,!0),R=X(U,3),P=Ee(R,!0),b=X(R,3),S=Ee(b,!0),T=X(b,3),V=Ee(T,!0),k=X(T,3),K=Ee(k,!0),Z=X(k,3),Y=Ee(Z,!0),Q=X(Z,3),G=Ee(Q,!0),ce=X(Q,3),pe=Ee(ce,!0),ne=X(ce,3),ue=Ee(ne,!0);qe((Ue,q,re,ve)=>{ye(C,A.licenceInfo.message),ye(P,A.licenceInfo.name??"-"),ye(S,A.licenceInfo.email??"-"),ye(V,Ue),ye(K,q),ye(Y,re),ye(G,ve),ye(pe,A.licenceInfo.id??"-"),ye(ue,A.canEdit?"toegestaan":"niet toegestaan (alleen bekijken)")},[()=>A.licenceInfo.roles.join(", ")||"-",()=>A.licenceInfo.claims.join(", ")||"-",()=>r(A.licenceInfo.issuedAt),()=>r(A.licenceInfo.expiresAt)]),Be(v,x)};pt(u,v=>{A.licenceInfo&&v(d)})}var f=X(u,4),m=X(f,2);{var _=v=>{var x=Ky(),U=Ee(x,!0);qe(()=>ye(U,W(i))),Be(v,x)};pt(m,v=>{W(i)&&v(_)})}var g=X(m,2),p=Fe(g),h=X(p,2),E=X(h,2);qe(v=>{p.disabled=v,h.disabled=!A.licenceInfo||A.licenceInfo.state==="None"},[()=>!W(t).trim()]),Pe("click",a,v=>v.target===v.currentTarget&&(A.dialog="")),Ds(f,()=>W(t),v=>At(t,v)),Pe("click",p,s),Pe("click",h,()=>O.forgetLicence()),Pe("click",E,()=>A.dialog=""),Be(n,a),Bn()}mi(["click"]);var Ud=He("<option> </option>"),Qy=He('<div class="backdrop" role="presentation"><div id="note-dialog" class="dialog" role="dialog" tabindex="-1" aria-label="Nieuwe notitie"><h2>Nieuwe notitie</h2> <p class="dim"> </p> <textarea id="note-text" rows="5" placeholder="Wat moet er gebeuren? De eerste regel is de titel."></textarea> <div class="fields"><label>Categorie <select id="note-category"></select></label> <label>Ernst <select id="note-severity"></select></label> <label title="Wordt bij de notitie bewaard en in deze browser onthouden">Jouw naam <input id="note-author" placeholder="bv. regie, Janne"/></label></div> <div class="buttons"><button id="note-cancel">Annuleren</button> <button id="note-save" title="Notitie bewaren (Ctrl+Enter)">Bewaren</button></div></div></div>');function eE(n,e){kn(e,!0);const t=A.selected===null?void 0:A.lamps[A.selected];let i=Ot("");function r(){const T=ly(A.view,t!==void 0);return A.noteAreas.includes(Ia(T))?T:oc.find(V=>A.noteAreas.includes(Ia(V.value)))?.value??T}let s=Ot(Un(r())),a=Ot("info"),o=Ot(Un(O.noteAuthor())),l;const c=[A.step>=0?`cue ${A.cues[A.step]?.number}`:"voor de eerste cue",t?`lamp ${t.name}`:"",A.view==="seat"&&A.seats[A.seat]?`stoel ${A.seats[A.seat]}`:Gc(A.view)].filter(Boolean).join(", ");Gh(()=>l.focus());function u(){O.addNote(W(i),W(s),W(a),W(o))&&(A.dialog="")}function d(T){T.key==="Enter"&&(T.ctrlKey||T.metaKey)&&(T.preventDefault(),u())}var f=Qy(),m=Fe(f),_=X(Fe(m),2),g=Ee(_),p=X(_,2);Hh(p,T=>l=T,()=>l);var h=X(p,2),E=Fe(h),v=X(Fe(E));wn(v,21,()=>oc,T=>T.value,(T,V)=>{var k=Ud(),K=Ee(k,!0),Z={};qe(Y=>{k.disabled=Y,ye(K,W(V).label),Z!==(Z=W(V).value)&&(k.value=(k.__value=Z)??"")},[()=>!A.noteAreas.includes(Ia(W(V).value))]),Be(T,k)}),Ni(v);var x=X(E,2),U=X(Fe(x));wn(U,21,()=>If,T=>T.value,(T,V)=>{var k=Ud(),K=Ee(k,!0),Z={};qe(()=>{ye(K,W(V).label),Z!==(Z=W(V).value)&&(k.value=(k.__value=Z)??"")}),Be(T,k)}),Ni(U);var C=X(x,2),R=X(Fe(C)),P=X(h,2),b=Fe(P),S=X(b,2);qe(T=>{ye(g,`Bij ${c??""}. "Ga naar" in de notities brengt je hier terug.`),S.disabled=T},[()=>!W(i).trim()]),Pe("click",f,T=>T.target===T.currentTarget&&(A.dialog="")),Pe("keydown",m,d),Ds(p,()=>W(i),T=>At(i,T)),Ms(v,()=>W(s),T=>At(s,T)),Ms(U,()=>W(a),T=>At(a,T)),Ds(R,()=>W(o),T=>At(o,T)),Pe("click",b,()=>A.dialog=""),Pe("click",S,u),Be(n,f),Bn()}mi(["click","keydown"]);var Id=He("<option> </option>"),tE=He('<span class="tag sev"> </span>'),nE=He('<div class="text"> </div>'),iE=He('<div class="changed">Deze cue is veranderd sinds de notitie.</div>'),rE=He('<div class="changed">De cue van deze notitie bestaat niet meer.</div>'),sE=He('<li><div class="head"><strong> </strong> <span class="tag"> </span> <!></div> <!> <div class="meta"> </div> <!> <!> <div class="actions"><button class="goto" title="Naar de cue, het standpunt en de lamp van deze notitie">Ga naar</button> <button class="toggle"> </button> <button> </button></div></li>'),aE=He('<li class="dim empty"> </li>'),oE=He('<p class="dim">Het klembord is niet beschikbaar: kopieer de prompt hieronder zelf.</p> <textarea id="notes-prompt" rows="6" readonly=""></textarea>',1),lE=He('<div class="backdrop" role="presentation"><div id="notes-dialog" class="dialog" role="dialog" aria-label="Notities"><h2>Notities <span class="dim"> </span></h2> <div class="filters"><input id="notes-search" type="search" placeholder="Zoeken in tekst, cue, lamp, auteur"/> <select id="notes-category" title="Categorie"><option>Alle categorieën</option><!></select> <select id="notes-status" title="Status"><option>Open</option><option>Afgehandeld</option><option>Alle</option></select> <select id="notes-author" title="Auteur"><option>Alle auteurs</option><!></select></div> <ul class="notelist"></ul> <!> <div class="buttons"><button id="notes-prompt-copy" title="Een prompt voor Claude om deze (gefilterde) notities te verwerken">Kopieer als prompt</button> <button id="notes-csv" title="Deze (gefilterde) notities als CSV downloaden">CSV</button> <button id="notes-close">Sluiten</button></div></div></div>');function cE(n,e){kn(e,!0);let t=Un({search:"",category:"",status:"open",author:""}),i=Ot(""),r=Ot("");const s=Vn(()=>uy(A.notes,t)),a=Vn(()=>[...new Set(A.notes.map(ne=>ne.category))]),o=Vn(()=>[...new Set(A.notes.map(ne=>ne.author??"").filter(Boolean))].sort()),l=Vn(()=>A.project.split(":")[0]);function c(){const ne=[t.category?`categorie ${ar(t.category)}`:"alle categorieën",t.status==="open"?"alleen open":t.status==="done"?"alleen afgehandeld":"open en afgehandeld"];return t.author&&ne.push(`van ${t.author}`),t.search.trim()&&ne.push(`zoekterm "${t.search.trim()}"`),ne.join(", ")}async function u(){const ne=hy(W(l),W(s),c());try{await navigator.clipboard.writeText(ne),At(r,""),A.message=`Prompt met ${W(s).length} notities gekopieerd: plak hem in Claude (met de Kloarte-MCP-server).`}catch{At(r,ne,!0)}}function d(){ac(new Blob([py(W(s))],{type:"text/csv;charset=utf-8"}),`${W(l)} notities.csv`),A.message=`${W(l)} notities.csv: ${W(s).length} notities.`}function f(ne){if(W(i)!==ne){At(i,ne,!0),setTimeout(()=>W(i)===ne&&At(i,""),4e3);return}At(i,""),O.deleteNote(ne)}var m=lE(),_=Fe(m),g=Fe(_),p=X(Fe(g)),h=Ee(p),E=X(g,2),v=Fe(E),x=X(v,2),U=Fe(x);U.value=U.__value="";var C=X(U);wn(C,16,()=>W(a),ne=>ne,(ne,ue)=>{var Ue=Id(),q=Ee(Ue,!0),re={};qe(ve=>{ye(q,ve),re!==(re=ue)&&(Ue.value=(Ue.__value=re)??"")},[()=>ar(ue)]),Be(ne,Ue)}),Ni(x);var R=X(x,2),P=Fe(R);P.value=P.__value="open";var b=X(P);b.value=b.__value="done";var S=X(b);S.value=S.__value="",Ni(R);var T=X(R,2),V=Fe(T);V.value=V.__value="";var k=X(V);wn(k,16,()=>W(o),ne=>ne,(ne,ue)=>{var Ue=Id(),q=Ee(Ue,!0),re={};qe(()=>{ye(q,ue),re!==(re=ue)&&(Ue.value=(Ue.__value=re)??"")}),Be(ne,Ue)}),Ni(T);var K=X(E,2);wn(K,21,()=>W(s),ne=>ne.id,(ne,ue)=>{const Ue=Vn(()=>W(ue).text.startsWith(W(ue).title)?W(ue).text.slice(W(ue).title.length).trim():W(ue).text);var q=sE();let re;var ve=Fe(q),de=Fe(ve),De=Ee(de,!0),Oe=X(de,2),le=Ee(Oe,!0),$=X(Oe,2);{var be=se=>{var he=tE(),Je=Ee(he,!0);qe(ae=>ye(Je,ae),[()=>Vc(W(ue).severity)]),Be(se,he)};pt($,se=>{W(ue).severity!=="info"&&se(be)})}var Le=X(ve,2);{var D=se=>{var he=nE(),Je=Ee(he,!0);qe(()=>ye(Je,W(Ue))),Be(se,he)};pt(Le,se=>{W(Ue)&&se(D)})}var Et=X(Le,2),Ze=Ee(Et),je=X(Et,2);{var Ne=se=>{var he=iE();Be(se,he)};pt(je,se=>{W(ue).changed&&se(Ne)})}var ut=X(je,2);{var Ie=se=>{var he=rE();Be(se,he)};pt(ut,se=>{W(ue).cueGone&&se(Ie)})}var w=X(ut,2),M=Fe(w),B=X(M,2),ee=Ee(B,!0),ie=X(B,2);let J;var we=Ee(ie,!0);qe((se,he,Je)=>{re=qr(q,1,"noteitem",null,re,{done:W(ue).done,urgent:W(ue).severity==="high"}),Sn(q,"data-id",W(ue).id),ye(De,W(ue).title),ye(le,se),ye(Ze,`${he??""}${W(ue).author?` · ${W(ue).author}`:""}${Je??""}`),B.disabled=!A.canReview,ye(ee,W(ue).done?"Heropenen":"Afgehandeld"),J=qr(ie,1,"remove",null,J,{confirm:W(i)===W(ue).id}),ye(we,W(i)===W(ue).id?"Echt verwijderen?":"Verwijderen")},[()=>ar(W(ue).category),()=>Nf(W(ue)),()=>W(ue).occurredAt?` · ${Ff(W(ue).occurredAt)}`:""]),Pe("click",M,()=>O.goToNote(W(ue))),Pe("click",B,()=>O.setNoteDone(W(ue).id,!W(ue).done)),Pe("click",ie,()=>f(W(ue).id)),Be(ne,q)},ne=>{var ue=aE(),Ue=Ee(ue,!0);qe(()=>ye(Ue,A.notes.length?"Geen notities met deze filter.":'Nog geen notities: druk N of "Notitie" om er een te maken.')),Be(ne,ue)});var Z=X(K,2);{var Y=ne=>{var ue=oE(),Ue=X(cn(ue),2);qe(()=>Fr(Ue,W(r))),Oh("focus",Ue,q=>q.currentTarget.select()),Be(ne,ue)};pt(Z,ne=>{W(r)&&ne(Y)})}var Q=X(Z,2),G=Fe(Q),ce=X(G,2),pe=X(ce,2);qe(()=>{ye(h,`(${W(s).length??""} van ${A.notes.length??""})`),G.disabled=W(s).length===0,ce.disabled=W(s).length===0}),Pe("click",m,ne=>ne.target===ne.currentTarget&&(A.dialog="")),Ds(v,()=>t.search,ne=>t.search=ne),Ms(x,()=>t.category,ne=>t.category=ne),Ms(R,()=>t.status,ne=>t.status=ne),Ms(T,()=>t.author,ne=>t.author=ne),Pe("click",G,u),Pe("click",ce,d),Pe("click",pe,()=>A.dialog=""),Be(n,m),Bn()}mi(["click"]);xp();var fs=jm(()=>A),uE=He('<div class="row"><span> <small> </small></span> <button>CSV</button> <button>Afdrukken</button></div>'),dE=He('<div class="backdrop" role="presentation"><div id="paperwork-dialog" class="dialog" role="dialog" aria-label="Papierwerk"><h2>Papierwerk</h2> <p class="dim"> </p> <!> <div class="buttons"><button id="paperwork-close">Sluiten</button></div></div></div>');function hE(n,e){kn(e,!1);const t=[{kind:"hookup",title:"Hookup",about:"Per kop: naam, type, DMX-adres (universe / kanaal), gel, positie."},{kind:"focus",title:"Focuskaart",about:"Per lamp: focuspunt, bundel, iris, messen, flappen, gobo, frost (geen bewegende koppen)."},{kind:"cues",title:"Cuelijst",about:"Per cue: tekst, tijden, standen, paletten, rook, decor en acteurs."}];Vh();var i=dE(),r=Fe(i),s=X(Fe(r),2),a=Ee(s),o=X(s,2);wn(o,1,()=>t,u=>u.kind,(u,d)=>{var f=uE(),m=Fe(f),_=Fe(m),g=X(_),p=Ee(g,!0),h=X(m,2),E=X(h,2);qe(()=>{ye(_,W(d).title),ye(p,W(d).about),Sn(h,"id",`paperwork-${W(d).kind??""}`),Sn(h,"title",`${W(d).title??""} als CSV downloaden`),Sn(E,"id",`print-${W(d).kind??""}`),Sn(E,"title",`${W(d).title??""} afdrukken`)}),Pe("click",h,()=>O.downloadPaperwork(W(d).kind)),Pe("click",E,()=>O.printPaperwork(W(d).kind)),Be(u,f)});var l=X(o,2),c=Ee(l);qe(u=>ye(a,`Lijsten van ${u??""} als CSV (te openen in Excel of LibreOffice), dezelfde als kloarte-export.`),[()=>fs().project.split(":")[0]]),Pe("click",i,u=>u.target===u.currentTarget&&fs(fs().dialog="")),Pe("click",c,()=>fs(fs().dialog="")),Be(n,i),Bn()}mi(["click"]);var fE=He("<button> </button>"),Nd=He("<option> </option>"),pE=He('<select id="seat" title="Welke stoel"></select>'),mE=He('<div id="viewbar" role="toolbar" aria-label="Camerastandpunt"><!> <!> <label title="Laag: minder werk voor de grafische kaart (laptop). Hoog: scherpere bundels in de haze (presentatie).">Kwaliteit <select id="quality"></select></label></div>');function _E(n,e){kn(e,!1),Vh();var t=mE(),i=Fe(t);wn(i,1,()=>Bc,c=>c.kind,(c,u)=>{var d=fE();let f;var m=Ee(d,!0);qe(()=>{Sn(d,"aria-pressed",A.view===W(u).kind),Sn(d,"title",W(u).title),f=qr(d,1,"",null,f,{active:A.view===W(u).kind}),ye(m,W(u).label)}),Pe("click",d,()=>O.setView(W(u).kind)),Be(c,d)});var r=X(i,2);{var s=c=>{var u=pE();wn(u,5,()=>A.seats,Ec,(f,m,_)=>{var g=Nd(),p=Ee(g,!0);g.value=g.__value=_,qe(()=>ye(p,W(m))),Be(f,g)});var d;Ni(u),qe(()=>{d!==(d=A.seat)&&(u.value=(u.__value=d)??"",Ps(u,d))}),Pe("change",u,f=>O.setView("seat",Number(f.currentTarget.value))),Be(c,u)};pt(r,c=>{A.view==="seat"&&A.seats.length>0&&c(s)})}var a=X(r,2),o=X(Fe(a));wn(o,5,()=>bf,c=>c.quality,(c,u)=>{var d=Nd(),f=Ee(d,!0),m={};qe(()=>{ye(f,W(u).label),m!==(m=W(u).quality)&&(d.value=(d.__value=m)??"")}),Be(c,d)});var l;Ni(o),qe(()=>{l!==(l=A.quality)&&(o.value=(o.__value=l)??"",Ps(o,l))}),Pe("change",o,c=>{const u=c.currentTarget.value;wf(u)&&O.setQuality(u)}),Be(n,t),Bn()}mi(["click","change"]);var gE=He('<div id="app"><header><strong>Kloarte</strong> <span id="project"> </span> <button id="open" title="Een Kloarte-projectmap openen (YAML-bestanden)">Map openen</button> <button id="browser" title="Projecten in deze browser bewaren en openen, als zip downloaden of openen">Projecten</button> <button id="paperwork" title="Hookup, focuskaart en cuelijst downloaden of afdrukken">Papierwerk</button> <button id="note" title="Een notitie bij deze cue, dit standpunt en de gekozen lamp (N)">Notitie</button> <button id="notes" title="Alle notities: zoeken, filteren, ernaar teruggaan, afhandelen, als prompt voor Claude"> </button> <button id="undo" title="Ongedaan maken (Ctrl+Z)">Ongedaan</button> <button id="redo" title="Opnieuw (Ctrl+Y)">Opnieuw</button> <button id="save"> </button> <button id="licence" title="Licentie bekijken of plakken"> </button></header> <main><div class="stagewrap"><!> <div id="stage" role="presentation"></div></div> <aside><div class="controls"><button id="go" title="Volgende cue (spatie)">GO</button> <button id="back" title="Vorige cue">Terug</button> <label>Haze <input id="haze" type="range" min="0" max="100"/></label></div> <!> <!></aside></main> <!> <!> <!> <!> <!> <footer id="status"> </footer></div>');function vE(n,e){kn(e,!0);let t,i=null;Gh(()=>{My(t)});const r=Vn(()=>A.canEdit||A.canNote);function s($){if($.key==="Escape"&&A.dialog){A.dialog="";return}const be=$.target instanceof HTMLInputElement||$.target instanceof HTMLTextAreaElement||$.target instanceof HTMLSelectElement,Le=$.ctrlKey||$.metaKey;if(Le&&$.key.toLowerCase()==="s")$.preventDefault(),O.save();else{if(be)return;!Le&&!$.altKey&&/^(Digit|Numpad)[1-4]$/.test($.code)&&!A.dialog?($.preventDefault(),document.activeElement instanceof HTMLElement&&document.activeElement.closest("#viewbar")&&document.activeElement.blur(),O.setView(Bc[Number($.code.slice(-1))-1].kind)):!Le&&!$.altKey&&$.key.toLowerCase()==="n"&&!A.dialog?($.preventDefault(),O.newNote()):$.code==="Space"?($.preventDefault(),O.go()):Le&&($.key.toLowerCase()==="y"||$.shiftKey&&$.key.toLowerCase()==="z")?($.preventDefault(),O.redo()):Le&&$.key.toLowerCase()==="z"&&($.preventDefault(),O.undo())}}function a($){i&&Math.hypot($.clientX-i.x,$.clientY-i.y)<4&&O.select(O.renderer?.pick($.clientX,$.clientY)??null),i=null}var o=gE();Oh("keydown",ul,s);var l=Fe(o),c=X(Fe(l),2),u=Ee(c,!0),d=X(c,2),f=X(d,2),m=X(f,2),_=X(m,2),g=X(_,2),p=Ee(g),h=X(g,2),E=X(h,2),v=X(E,2),x=Ee(v),U=X(v,2),C=Ee(U,!0),R=X(l,2),P=Fe(R),b=Fe(P);_E(b,{});var S=X(b,2);Hh(S,$=>t=$,()=>t);var T=X(P,2),V=Fe(T),k=Fe(V),K=X(k,2),Z=X(K,2),Y=X(Fe(Z)),Q=X(V,2);wy(Q,{});var G=X(Q,2);jy(G,{});var ce=X(R,2);{var pe=$=>{Jy($,{})};pt(ce,$=>{A.dialog==="licence"&&$(pe)})}var ne=X(ce,2);{var ue=$=>{Py($,{})};pt(ne,$=>{A.dialog==="projects"&&$(ue)})}var Ue=X(ne,2);{var q=$=>{hE($,{})};pt(Ue,$=>{A.dialog==="paperwork"&&$(q)})}var re=X(Ue,2);{var ve=$=>{eE($,{})};pt(re,$=>{A.dialog==="note"&&$(ve)})}var de=X(re,2);{var De=$=>{cE($,{})};pt(de,$=>{A.dialog==="notes"&&$(De)})}var Oe=X(de,2),le=Ee(Oe,!0);qe($=>{ye(u,A.project),_.disabled=!A.canNote,ye(p,`Notities${$??""}`),h.disabled=!A.edit.canUndo||!W(r),E.disabled=!A.edit.canRedo||!W(r),Sn(v,"title",A.writable?`Gewijzigde bestanden bewaren in ${A.place} (Ctrl+S)`:"Open een map met schrijfrechten, of bewaar het project in de browser"),v.disabled=!A.writable||!W(r)||A.edit.unsaved.length===0,ye(x,`Opslaan${A.edit.unsaved.length?` (${A.edit.unsaved.length})`:""}`),qr(U,1,Um(A.licenceState)),ye(C,A.licence),Fr(Y,A.haze),ye(le,A.message||A.stats||"Kloarte laden...")},[()=>A.notes.some($=>!$.done)?` (${A.notes.filter($=>!$.done).length})`:""]),Pe("click",d,()=>O.openFolder()),Pe("click",f,()=>{O.refreshStored(),A.dialog="projects"}),Pe("click",m,()=>A.dialog="paperwork"),Pe("click",_,()=>O.newNote()),Pe("click",g,()=>A.dialog="notes"),Pe("click",h,()=>O.undo()),Pe("click",E,()=>O.redo()),Pe("click",v,()=>O.save()),Pe("click",U,()=>A.dialog="licence"),Pe("pointerdown",S,$=>i={x:$.clientX,y:$.clientY}),Pe("pointerup",S,a),Pe("click",k,()=>O.go()),Pe("click",K,()=>O.back()),Pe("input",Y,$=>O.setHaze(Number($.currentTarget.value))),Be(n,o),Bn()}mi(["click","pointerdown","pointerup","input"]);const xE=new URLSearchParams(location.search);"serviceWorker"in navigator&&!xE.has("nosw")&&navigator.serviceWorker.register("./sw.js").catch(n=>console.warn("No offline cache:",n));Am(vE,{target:document.getElementById("root")});
