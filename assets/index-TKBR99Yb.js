(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const uf=!1;var Ho=Array.isArray,fm=Array.prototype.indexOf,ks=Array.prototype.includes,Vo=Array.from,df=Object.defineProperty,xr=Object.getOwnPropertyDescriptor,hf=Object.getOwnPropertyDescriptors,pm=Object.prototype,mm=Array.prototype,vu=Object.getPrototypeOf,rd=Object.isExtensible;const vr=()=>{};function gm(n){return n()}function tc(n){for(var e=0;e<n.length;e++)n[e]()}function vm(){var n,e,t=new Promise((i,r)=>{n=i,e=r});return{promise:t,resolve:n,reject:e}}function _m(n,e,t=!1){return n===void 0?t?e():e:n}function yr(n,e){if(Array.isArray(n))return n;if(!(Symbol.iterator in Object(n))){const i=Math.min(e,n.length);return Array.from({length:i},(r,s)=>n[s])}const t=[];for(const i of n)if(t.push(i),t.length===e)break;return t}const dt=2,Ur=4,Go=8,xm=1<<24,ai=16,Mn=32,Wn=64,ff=128,_u=256,qt=512,Xn=1024,jt=2048,Hn=4096,en=8192,$t=16384,ar=32768,oa=1<<25,Ss=65536,So=1<<17,bm=1<<18,_a=1<<19,cn=1<<25,ws=1<<21,Ji=1<<22,In=1<<23,Mm=1<<27,Kn=1<<26,tr=Symbol("$state"),pf=Symbol("component"),mf=Symbol("attributes"),nc=Symbol("class"),ic=Symbol("style"),rc=Symbol("text"),lo=Symbol("form reset"),xA=Symbol("hmr anchor"),ym=1,Sm=2,gf=4,wm=8,Em=16,Tm=1,vf={},on=Symbol("uninitialized"),Am="http://www.w3.org/1999/xhtml";function Rm(){console.warn("https://svelte.dev/e/derived_inert")}function Cm(){console.warn("https://svelte.dev/e/select_multiple_invalid_value")}function Pm(){console.warn("https://svelte.dev/e/svelte_boundary_reset_noop")}function _f(n){return n===this.v}function Dm(n,e){return n!=n?e==e:n!==e||n!==null&&typeof n=="object"||typeof n=="function"}function xf(n){return!Dm(n,this.v)}function bf(n){throw new Error("https://svelte.dev/e/lifecycle_outside_component")}function Lm(n,e,t){throw new Error("https://svelte.dev/e/each_key_duplicate")}function Um(n){throw new Error("https://svelte.dev/e/effect_in_teardown")}function Im(){throw new Error("https://svelte.dev/e/effect_in_unowned_derived")}function Nm(n){throw new Error("https://svelte.dev/e/effect_orphan")}function km(){throw new Error("https://svelte.dev/e/effect_update_depth_exceeded")}function Mf(){throw new Error("https://svelte.dev/e/invalid_bundler_config")}function Fm(){throw new Error("https://svelte.dev/e/state_descriptors_fixed")}function Om(){throw new Error("https://svelte.dev/e/state_prototype_fixed")}function zm(){throw new Error("https://svelte.dev/e/state_unsafe_mutation")}function Bm(){throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror")}let yf=!1,xa=!1,Hm=!1,xu=!1;function Vm(){xa=!0}let Sr=[];function Sf(){var n=Sr;Sr=[],tc(n)}function bu(n){if(Sr.length===0&&!ia){var e=Sr;queueMicrotask(()=>{e===Sr&&Sf()})}Sr.push(n)}function Gm(){for(;Sr.length>0;)Sf()}const Wm=-7169;function xn(n,e){n.f=n.f&Wm|e}function ba(n){n.f&qt||n.edges===null?xn(n,Xn):xn(n,Hn)}let It=null;function wo(n){It=n}function Yt(n,e=!1,t){It={p:It,i:!1,c:null,e:null,s:n,x:null,r:Tt,l:xa&&!e?{s:null,u:null,$:[]}:null}}function Kt(n){var e=It,t=e.e;if(t!==null){e.e=null;for(var i of t)Bf(i)}return e.i=!0,It=e.p,Mu(n)}function Mu(n={}){return df(n,pf,{value:!0}),n}function Ma(){return!xa||It!==null&&It.l===null}let wf=null;function Xm(n,e,t,i){var r=e.map(Ma()?Wo:yu);{i(r);return}}function jm(n){for(;n.merged!==null;)n=n.merged;return n}function Wo(n){var e=dt|jt;return Tt!==null&&(Tt.f|=_a),{ctx:It,deps:null,dv:null,edges:null,effects:null,equals:_f,f:e,fn:n,reactions:null,rv:0,v:on,wv:0,parent:Tt,ac:null}}const sd=Symbol("obsolete");function lt(n){const e=Wo(n);return Zf(e),e}function yu(n){const e=Wo(n);return e.equals=xf,e}function $m(n){var e=n.effects;if(e!==null){n.effects=null;for(var t=0;t<e.length;t+=1)oi(e[t])}}function Xo(n){var e=Tt,t=n.parent;if(!Bi&&t!==null&&n.v!==on&&t.f&($t|en))return Rm(),ba(n),n.v;lr(t);try{return $m(n),tp(n)}finally{lr(e)}}function la(n){var e=n;if(Cu(e)){var t=tn?.records,i=t?.get(e);i!==void 0&&Do(i.deps,i.dv)?(t.delete(e),rp(e,i)):Xo(e)}}function Eo(n){var e=wr,t=e.get(n);if(t!==void 0||qn!==null&&!(n.f&qt)&&(t=Ug(n),t!==void 0))return t;var i=ha,r=tn,s=At.get(n),a=s??n,o=s===void 0?(n.f&Kn)!==0:s.assigned,l=r.get_record(n);return o&&!Ru((l??n).deps,a.wv)?t=a:l!==void 0&&Do(l.deps,l.dv)?t=l:s===void 0&&!o&&n.dv!==null&&Do(n.deps,n.dv)?t=n:(Xo(n),t=r.records?.get(n)??n),n.f&qt?e.set(n,t):qn!==null&&Ig(n,t,i),t}function qm(n){if(n.effects!==null)for(const e of n.effects)(e.teardown||e.f&Mm)&&(e.teardown?.(),e.fn!==null&&(e.teardown=vr),Pu(e),wu(e))}function Ef(n){if(n.effects!==null)for(const e of n.effects)e.teardown&&e.fn!==null&&fa(e)}let nr=null,Vr=null,Ct=null,Ca=null,Nt=null;function sc(n){Nt=n}function To(n){var e=Nt={reverted_values:new Map(Nt?.reverted_values),derived_cache:new Map,parent:Nt};for(const[t,i]of n??[])e.reverted_values.set(t,i);return e}function Tf(n){for(var e=Nt;e!==null;e=e.parent)e.reverted_values.delete(n),e.derived_cache.clear()}let At=null,wr=null,tn=null,ac=null;var sl=new Set;let ia=!1,ra=null,co=null;var ad=0,ur=null,al=0;let Ym=1,ol=null,od=0;const oc=[],Ao=[];function Km(n){for(let e=Ao.length-1;e>=0;e--)n.wv>=Ao[e]&&oc[e].push(n)}class xi{id=Ym++;started=!1;linked=!0;prev=null;next=null;async_deriveds=new Map;current=new Map;previous=new Map;records=null;folded=[];#n=null;#o=null;#e=new Map;#i=[];#r=null;#s=new Map;#t=[];#a=new Set;#c=new Set;is_fork=!1;merged=null;merge_requests=new Set;#E=!1;#u=!1;constructor(){Vr===null?nr=Vr=this:(Vr.next=this,this.prev=Vr),Vr=this}#p(){return!1}#h(e){return this.#a.has(e)||(e.f&cn)!==0&&!this.#c.has(e)}is_skipped(e){for(var t=e;t!==null;t=t.parent)if(this.#h(t))return!0;return!1}is_blocked_by(e,t=null){return!1}is_boundary_ready(e){return!0}skip_effect(e){this.#a.add(e),this.#c.delete(e)}unskip_effect(e){(this.#a.delete(e)||!this.#c.has(e)&&(e.f&cn||this.folded.some(t=>t.#a.has(e))))&&this.revalidate_branch(e),this.#c.add(e)}get has_skipped_branches(){return this.#a.size>0}unskip_new_effect(e){this.#c.add(e)}revalidate_branch(e){for(var t=e.first;t!==null;t=t.next){var i=t.f;!(i&($t|en))&&!this.#h(t)&&(!(i&(Mn|Wn|So))&&t.fn!==null&&this.schedule(t,Hn),this.revalidate_branch(t))}}#m(e){var t=[];for(const a of this.#t)if(!(a.f&($t|en)||!(a.f&(jt|Hn)))){for(var i=a,r=!1;i.parent!==null;){i=i.parent;var s=i.f;if(s&(Wn|Mn)){if(i.wv===e){r=!0;break}i.wv=e}}r||t.push(i)}return this.#t=[],t}#d(){for(var e=this;e!==null;)e=e.#b()}#b(){if(Ct=Ca=this,this.#i.length>0){for(const E of this.#i){var e=this.#e.get(E)??0;e<=1?this.#e.delete(E):this.#e.set(E,e-1)}this.#i.length=0}if(Nt?.derived_cache.clear(),this.started=!0,ol=this.id,this.#s.size>0){for(const[E,w]of this.#s)this.#x(E,w);this.#s.clear()}this.activate();for(var t=ra=[],i=[],r=co=[],s=od+1;this.#t.length>0;){ad++>1e3&&(this.#f(),eg());var a=++od,o=this.#m(a);oc.push(o),Ao.push(a);try{for(let E=0;E<o.length;E++){var l=o[E];l.f&$t||this.#v(l,t,i,a)}}catch(E){const w=this.#p();if(w)this.#l(i),this.#l(t),this.#l(this.#t),this.#l(r);else{for(const y of this.#t)xn(y,Xn);for(const y of r)xn(y,Xn)}this.#t=[];for(const y of o)lc(y,0);throw w||this.discard(),E}finally{oc.pop(),Ao.pop()}if(this.#t.length>0){for(const E of i)this.#t.push(E);for(const E of t)this.#t.push(E);i.length=0,t.length=0}}if(Ct=null,r.length>0){var c=xi.ensure();for(const E of r)E.f&Xn||c.schedule(E,Hn)}if(ra=null,co=null,this.merge_requests.size>0){const E=Array.from(this.merge_requests,jm).filter(w=>w!==this&&w.linked&&!w.is_fork).sort((w,y)=>w.id-y.id);if(this.merge_requests.clear(),E.length>0){this.#l(i),this.#l(t);for(var u=this,d=E.length;d--;){var p=E[d];p!==u&&(p.#y(u),u=p)}return u}}if(this.#p()){this.#l(i),this.#l(t);for(const E of this.#a)lc(E,s);return r.length>0?Ct:null}const g=this.#M();if(g)return this.#l(i),this.#l(t),g.#y(this),g;this.#w(!0),this.#S(this.#n);var v=Pa,_=fs;try{Pa=!0;var m=ld(i);ld(t,m)}finally{Pa=v,fs=_}this.#r?.resolve();var f=Ct;if(this.#e.size===0&&(this.#t.length===0||f!==null)&&this.#f(),f!==null&&Nt!==null)for(const[E,w]of Nt.reverted_values)f.previous.get(E)?.wv!==w.wv&&Nt.reverted_values.delete(E);return f}#g(e){}#v(e,t,i,r){e.wv=r-1;for(var s=e.first;s!==null;){var a=s.f,o=(a&(Mn|Wn))!==0,l=o&&s.wv<r,c=l||(a&(en|So))!==0||this.#h(s);if(!c&&s.fn!==null){o?a&Wn&&(s.wv=r-1):a&Ur?t.push(s):Cu(s)&&fa(s);var u=s.first;if(u!==null){s=u;continue}}for(;s!==null;){var d=s.next;if(d!==null){s=d;break}s=s.parent}}}#M(){for(var e=this.prev;e!==null;e=e.prev)if(!e.is_fork&&this.#T(e))return e;return null}#T(e){for(const t of this.current.keys())if(e.current.has(t))return!0;return!1}#y(e){for(const i of e.merge_requests)this.merge_requests.add(i);e.merge_requests.clear();for(const[i,r]of e.current){if(!this.previous.has(i)){const s=e.previous.get(i);s&&this.previous.set(i,s)}this.current.set(i,r)}for(const[i,r]of e.async_deriveds){const s=this.async_deriveds.get(i);s&&s!==r&&r.promise.then(s.resolve,s.reject),this.async_deriveds.set(i,r)}for(const[i,r]of e.records??[])i.f&ai||(this.records?.get(i),(this.records??=new Map).set(i,r),e.records?.delete(i));if(e.async_deriveds.clear(),e.#e.size>0){for(const[i,r]of e.#e)this.#e.set(i,(this.#e.get(i)??0)+r);e.#e.clear()}if(e.#i.length>0){for(const i of e.#i)this.#i.push(i);e.#i.length=0}if(e.#s.size>0){for(const[i,r]of e.#s)this.#_(i,r);e.#s.clear()}const t=()=>e.discard();this.oncommit(t),this.ondiscard(t),e.merged=this,e.#f()}#_(e,t){(t===jt||this.#s.get(e)!==jt)&&this.#s.set(e,t)}#l(e){for(var t=0;t<e.length;t+=1){var i=e[t],r=i.f&(jt|Hn);r!==0&&(this.#_(i,i.dv===null?Hn:r),xn(i,Xn))}}capture(e,t,i,r=!1,s=null){var a=this.previous.get(e),o=ng(this,e);a===void 0&&(a=o?.previous.get(e),a===void 0&&(e.v!==on||!(e.f&(dt|Ji)))&&(a={v:e.v,wv:e.wv,e:(e.f&In)!==0,assigned:(e.f&Kn)!==0}),a!==void 0&&this.previous.set(e,a)),Bi?Tf(e):a!==void 0&&(Nt?.reverted_values.set(e,a),Nt?.derived_cache.clear());var l={v:t,wv:i?e.wv:Au(),e:r,assigned:(e.f&dt)!==0,async:(e.f&Ji)!==0};this.current.set(e,l),Pa&&(fs??=new Set).add(e),At?.set(e,l),i&&Tu(),wr?.delete(e),!this.is_fork&&o!==null&&o.previous.set(e,l),!this.is_fork&&!i&&o===null&&ig(e,l),i||(ur=null,al=0,this.mark(e,jt,s),ur=null)}deactivate(){Ct=Ca=At=wr=tn=null}flush(){var e=To(this.previous);try{if(this.#d(),sl.size>0)for(const t of sl)sl.delete(t),t.linked&&!t.#u&&t.#d()}finally{ad=0,ac=null,ra=null,co=null,Nt=e.parent,this.deactivate()}}discard(){this.#S(this.#o);for(const e of this.async_deriveds.values())e.reject(sd);this.#f(),this.#r?.resolve()}#A(){}commit_writes(){}increment(e){}decrement(e){}oncommit(e){(this.#n??=new Map).set(e,Qi?.size?Qi:null)}ondiscard(e){(this.#o??=new Map).set(e,Qi?.size?Qi:null)}#S(e){e===null||e.size===0||(Fs(()=>{for(const[i,r]of e){if(r===null){i(this);continue}var t=To();for(const[s,a]of r)t.reverted_values.has(s)&&t.reverted_values.set(s,a);try{i(this)}finally{Nt=t.parent}}}),e.clear())}settled(){return(this.#r??=vm()).promise}static ensure(){if(Ct===null){const e=Ct=new xi;Ca===null&&!ia&&bu(()=>{e.started||e.flush()})}return Ct}activate(){Ct=this,tn=this,ol!==this.id&&(ol=null);{At=wr=null;return}}get_record(e){for(var t=this.records?.get(e),i=this.folded.length;t===void 0&&i--;)t=this.folded[i].records?.get(e);return t}mark(e,t,i=null){var r=e.reactions;if(r!==null){var s=Ma(),a=r.length;if(al+=a,al>1e5&&ur===null&&(ur=new Set),ur!==null){if(ur.has(e))return;ur.add(e)}for(var o=0;o<a;o++){var l=r[o],c=l.f;if(!(!s&&l===Tt)){var u=(c&jt)===0;if(c&dt){u&&xn(l,t);var d=l;wr?.delete(d),this.mark(d,Hn,i)}else if(u){var p=l;c&ai&&Pi!==null&&(xn(p,t),Pi.add(p)),i!==null?(xn(p,t),i.push(p)):this.schedule(p,t)}}}}}schedule(e,t){if(ac=e,Ca===this||!this.started&&!this.is_fork&&e===ft){this.#x(e,t);return}if(!this.started&&!this.is_fork&&this.prev===null&&this.next===null&&tn===null){this.#x(e,t);return}e.f&ws||(t=Hn),this.#_(e,t)}#x(e,t){e.f&jt||xn(e,t),this.#t.push(e)}#w(e=!1){var t=this.records;if(t!==null){this.records=null;for(const[r,s]of t)if(!(r.f&(dt|$t))){var i=(r.f&Ji)!==0&&md(s)&&!md(r);if(e&&!i&&(rp(r,s),r.f&Ji))for(let a=nr;a!==null;a=a.next)a!==this&&!a.records?.has(r)&&a.async_deriveds.get(r)?.reject(sd);zg(r)}}}#R(){}#f(){if(this.linked){var e=this.prev,t=this.next;e===null?nr=t:e.next=t,t===null?Vr=e:t.prev=e,this.linked=!1,this.#w()}}}let Zm=null;function Jm(n){return Qm(n)}function Qm(n){var e=ia,t=tn!==Ct?tn:null;ia=!0;try{for(var i;;){if(Gm(),Ct===null)return i;Ct.flush()}}finally{ia=e,tn=t}}function eg(){try{km()}catch(n){qo(n,ac)}}var Pa=!1,fs=null;let Pi=null,Qi=null;function tg(n){if((n.f&(Ur|ar))!==Ur)return!1;for(var e=n.b;e!==null;e=e.parent)if(e.is_pending)return e.defer_effect(n),!0;return!1}function ld(n,e=null){var t=n.length;if(t===0)return e;for(var i=0;i<t;){var r=n[i++];if(!(r.f&($t|en))&&!Ct?.is_skipped(r)&&!tg(r)&&Cu(r)){Pi=new Set;var s=da;if(fa(r),r.edges===null&&r.first===null&&r.nodes===null&&r.teardown===null&&r.ac===null&&Eu(r),Pi?.size>0){var a=Nt;e!==null&&To(e);var o=Qi;Qi=new Map(e);try{for(const c of Pi){if(c.f&($t|en)||Ct?.is_skipped(c))continue;const u=[c];let d=c.parent;for(;d!==null;)Pi.has(d)&&(Pi.delete(d),u.push(d)),d=d.parent;for(let p=u.length-1;p>=0;p--){const g=u[p];g.f&($t|en)||Ct?.is_skipped(g)||fa(g)}}}finally{Qi=o,Pi?.clear(),Nt=a}}if(da!==s&&Ct!==null&&fs!==null)for(const c of fs){var l=Ct.current.get(c);l!==void 0&&l.wv>s&&(e??=new Map).set(c,l)}}fs?.clear()}return Pi=null,e}function ng(n,e){for(var t=n.next;t!==null&&(t.is_fork||!t.current.has(e));)t=t.next;return t}function ig(n,e){Tu(),n.v=e.v,n.wv=e.wv,n.f=e.e?n.f|In:n.f&~In,n.f&dt&&(n.f|=Kn,ba(n))}function lc(n,e){if(!(e!==0&&n.f&Mn&&n.wv<e)){xn(n,Xn);for(var t=n.first;t!==null;)lc(t,e),t=t.next}}function ca(n,e){var t={f:0,v:n,reactions:null,equals:_f,rv:0,wv:0};return t}function gt(n,e){const t=ca(n);return Zf(t),t}function rg(n,e=!1,t=!0){const i=ca(n);return e||(i.equals=xf),xa&&t&&It!==null&&It.l!==null&&(It.l.s??=[]).push(i),i}function uo(n){ft!==null&&(!ii||ft.f&So)&&Ma()&&ft.f&(dt|ai|Ji|So)&&(gi===null||!gi.has(n))&&zm()}function et(n,e,t=!1){return uo(n),Ki(n,e,t)}function Ki(n,e,t=!1){let i=t?un(e):e;return cc(n,i,co)}function cc(n,e,t=null){var i=n.equals(e)&&(n.f&In)===0,r=At?.get(n);if(!i||r!==void 0&&(r.e||!n.equals.call(r,e))){var s=xi.ensure();(n.f&(dt|jt|Kn))===(dt|jt)&&Xo(n),s.capture(n,e,i,!1,t),Ma()&&Tt!==null&&Tt.f&Xn&&!(Tt.f&(Mn|Wn))&&(Bn===null?Dg([n]):Bn.push(n))}else Bi&&Tf(n);return e}function cd(n){Ki(n,n.v+1)}function ll(n){return(At?.get(n)??n).v}function ud(n){var e=Bi&&n.wv<=Yo?Nt?.reverted_values.get(n):void 0;return(e??At?.get(n)??n).v}function un(n){if(typeof n!="object"||n===null||tr in n||pf in n)return n;const e=vu(n);if(e!==pm&&e!==mm)return n;var t=new Map,i=Ho(n),r=gt(0),s=Dr,a=l=>{if(Dr===s)return l();var c=ft,u=Dr;bi(null),pd(s);var d=l();return bi(c),pd(u),d};i&&t.set("length",gt(n.length));var o=(l,c)=>a(()=>{var u=c?.writable?c.value:on,d=gt(u);try{d.v=un(u)}catch{}return d});return new Proxy(n,{defineProperty(l,c,u){(!("value"in u)||u.configurable===!1||u.enumerable===!1||u.writable===!1)&&Fm(),uo(r);var d=t.get(c);return d===void 0?a(()=>{var p=gt(u.value);return t.set(c,p),p}):Ki(d,u.value,!0),!0},deleteProperty(l,c){uo(r);var u=t.get(c);return u===void 0&&c in l&&(u=o(c,xr(l,c)),t.set(c,u)),u!==void 0&&(Ki(u,on),cd(r)),!0},get(l,c,u){if(c===tr)return n;var d=t.get(c),p=c in l;if(d===void 0&&(!p||xr(l,c)?.writable)&&(d=a(()=>{var v=un(p?l[c]:on),_=gt(v);return _}),t.set(c,d)),d!==void 0){var g=x(d);return g===on?void 0:g}return Reflect.get(l,c,u)},getOwnPropertyDescriptor(l,c){this.has?.(l,c);var u=Reflect.getOwnPropertyDescriptor(l,c),d=t.get(c);if(d!==void 0){var p=x(d);if(p===on)return;if(u&&"value"in u)u.value=p;else return{enumerable:!0,configurable:!0,value:p,writable:!0}}return u},has(l,c){if(c===tr)return!0;var u=t.get(c),d=u===void 0&&Reflect.has(l,c);if(u!==void 0||(Tt!==null||ft!==null)&&(!d||xr(l,c)?.writable)){u===void 0&&(u=a(()=>{var g=d?un(l[c]):on,v=gt(g);return v}),t.set(c,u));var p=x(u);return p!==on}return d},set(l,c,u,d){uo(r);var p=t.get(c),g=c in l;if(i&&c==="length")for(var v=u;v<ll(p);v+=1){var _=t.get(v+"");_===void 0&&v in l&&(_=o(v+"",xr(l,v)),t.set(v+"",_)),_!==void 0&&Ki(_,on)}var m=xr(l,c);if(p===void 0)(!g||m?.writable)&&(p=o(c,m),Ki(p,un(u)),t.set(c,p));else{g=ll(p)!==on;var f=a(()=>un(u));Ki(p,f)}if(m?.set&&m.set.call(d,u),!g){if(i&&typeof c=="string"){var E=t.get("length"),w=Number(c);Number.isInteger(w)&&w>=ll(E)&&Ki(E,w+1)}cd(r)}return!0},ownKeys(l){x(r);var c=Reflect.ownKeys(l).filter(p=>{var g=t.get(p);return g===void 0||ud(g)!==on});for(var[u,d]of t)ud(d)!==on&&!(u in l)&&c.push(u);return c},setPrototypeOf(){Om()}})}function dd(n){try{if(n!==null&&typeof n=="object"&&tr in n)return n[tr]}catch{}return n}function Af(n,e){return Object.is(dd(n),dd(e))}var Ro,Rf=Mf,Cf=Mf;function sg(){if(Ro===void 0){Ro=window;var n=Element.prototype,e=Node.prototype,t=Text.prototype;Rf=xr(e,"firstChild").get,Cf=xr(e,"nextSibling").get,rd(n)&&(n[nc]=void 0,n[mf]=null,n[ic]=void 0,n.__e=void 0),rd(t)&&(t[rc]=void 0)}}function Es(){return document.createTextNode("")}function ua(n){return Rf.call(n)}function ya(n){return Cf.call(n)}function Q(n,e){return ua(n)}function Pt(n,e=!1){{var t=ua(n);return cg(t)&&kf(t)===""?ya(t):t}}function ve(n,e=!1){return ua(n)}function R(n,e=1,t=!1){let i=n;for(;e--;)i=ya(i);return i}function ag(n){n.textContent=""}function Pf(){if(Qi===null)return!1;var n=Tt.f;return(n&ar)!==0}function og(n,e,t){return t?document.createElement(n,{is:t}):document.createElement(n)}function Co(){return document.createDocumentFragment()}function lg(n=""){return document.createComment(n)}function Df(n,e,t=""){if(e.startsWith("xlink:")){n.setAttributeNS("http://www.w3.org/1999/xlink",e,t);return}return n.setAttribute(e,t)}function cg(n){return n instanceof Comment}function Lf(n){return n.nodeName}function Uf(n){return n.lastChild}function If(n){return n.parentNode}function or(n,e){return n.appendChild(e)}function jo(n,e){n.before(e)}function Nf(n){n.remove()}function ug(n,e){return n.removeChild(e)}function dg(n,e){n.nodeValue=e}function kf(n){return n.nodeValue}function hg(n,e){n.value=e??""}function fg(n,e){n.checked=e}function pg(n,e){return n.getAttribute(e)}function $o(n,e){n.removeAttribute(e)}function mg(n,e){return n.hasAttribute(e)}function gg(n,e){n.innerHTML=e}function vg(n,e){return document.importNode(n,e)}function Ff(n,e,t,i){n.addEventListener(e,t,i)}function _g(n,e,t,i){n.removeEventListener(e,t,i)}function xg(n,e,t,i){n.style.setProperty(e,t,i)}function bg(n,e){n.style.removeProperty(e)}function Mg(n,e){n.style.cssText=e}function yg(n,e,t){n.classList.toggle(e,t)}function Sg(n){var e=Tt;if(e===null)return n;if(!(e.f&ar)&&!(e.f&Ur))throw n;qo(n,e)}function qo(n,e){if(n===vf)throw n;if(!(e!==null&&e.f&$t)){for(;e!==null;){if(e.f&ff&&!(e.f&($t|oa))){if(!(e.f&ar))throw n;try{e.b.error(n);return}catch(t){n=t}}e=e.parent}throw n}}function Of(n){Tt===null&&(ft===null&&Nm(),Im()),Bi&&Um()}function wg(n,e){var t=e.last;t===null?e.last=e.first=n:(t.next=n,n.prev=t,e.last=n)}function zi(n,e){var t=Tt;t!==null&&t.f&en&&(n|=en);var i={ctx:It,deps:null,dv:null,edges:null,nodes:null,f:n|jt|qt,first:null,fn:e,last:null,next:null,parent:t,b:t&&t.b,prev:null,teardown:null,wv:0,ac:null,r:wf},r=i;if(n&Ur)ra!==null?ra.push(i):xi.ensure().schedule(i,jt);else if(e!==null){try{fa(i)}catch(a){throw oi(i),a}r.edges===null&&r.teardown===null&&r.nodes===null&&r.first===r.last&&!(r.f&_a)&&(r=r.first,n&ai&&n&Ss&&r!==null&&(r.f|=Ss))}if(r!==null&&(r.parent=t,t!==null&&wg(r,t),ft!==null&&ft.f&dt&&!(n&Wn))){var s=ft;(s.effects??=[]).push(r)}return i}function Eg(){return ft!==null&&!ii}function zf(n){const e=zi(Go,null);return xn(e,Xn),e.teardown=n,e}function Ir(n){Of();var e=Tt.f,t=!ft&&(e&Mn)!==0&&It!==null&&!It.i;if(t){var i=It;(i.e??=[]).push(n)}else return Bf(n)}function Bf(n){return zi(Ur,n)}function Tg(n){return Of(),zi(Go,n)}function Ag(n){xi.ensure();const e=zi(Wn|_a,n);return(t={})=>new Promise(i=>{t.outro?Ts(e,()=>{oi(e),i(void 0)}):(oi(e),i(void 0))})}function Hf(n){return zi(Ur,n)}function Vf(n,e=0){return zi(Go|e,n)}function Ae(n,e=[],t=[],i=[]){Xm(i,e,t,r=>{zi(Go,()=>{n(...r.map(x))})})}function Su(n,e=0){var t=zi(ai|e,n);return t}function ir(n){return zi(Mn|_a,n)}function Gf(n){var e=n.teardown;if(e!==null){n.teardown=null;const t=Bi,i=Yo,r=Nt,s=ft;fd(!0),bi(null);try{e.call(null)}catch(a){qo(a,n.parent)}finally{fd(t,i),sc(r),bi(s)}}}function wu(n,e=!1){var t=n.first;for(n.first=n.last=null;t!==null;){var i=t.next;t.f&Wn?Wf(t):oi(t,e),t=i}}function Rg(n){for(var e=n.first;e!==null;){var t=e.next;e.f&Wn?(Eu(e),Wf(e)):e.f&Mn||oi(e),e=t}}function Wf(n){n.parent=n.prev=n.next=null,Km(n)}function oi(n,e=!0){var t=!1;try{(e||n.f&bm)&&n.nodes!==null&&n.nodes.end!==null&&(Cg(n.nodes.start,n.nodes.end),t=!0),n.f|=oa,wu(n,e&&!t),Pu(n);var i=n.nodes&&n.nodes.t;if(i!==null)for(const s of i)s.stop();Gf(n)}finally{}n.f^=oa,n.f|=$t;var r=n.parent;r!==null&&r.first!==null&&Eu(n),n.next=n.prev=n.teardown=n.ctx=n.deps=n.dv=n.edges=n.fn=n.nodes=n.ac=n.b=n.r=null}function Cg(n,e){for(;n!==null;){var t=n===e?null:ya(n);Nf(n),n=t}}function Eu(n){var e=n.parent,t=n.prev,i=n.next;t!==null&&(t.next=i),i!==null&&(i.prev=t),e!==null&&(e.first===n&&(e.first=i),e.last===n&&(e.last=t))}function Ts(n,e,t=!0){var i=[];n.f|=_u,Xf(n,i,!0);var r=()=>{t&&oi(n),e&&e()},s=i.length;if(s>0){var a=Nt,o=()=>{if(!--s){var c=Nt;try{a&&(a.derived_cache.clear(),sc(a)),r()}finally{a&&sc(c)}}};for(var l of i)l.out(o)}else r()}function Xf(n,e,t){if(!(n.f&en)){n.f^=en;var i=n.nodes&&n.nodes.t;if(i!==null)for(const o of i)(o.is_global||t)&&e.push(o);for(var r=n.first;r!==null;){var s=r.next;if(!(r.f&Wn)){var a=(r.f&Ss)!==0||(r.f&Mn)!==0&&(n.f&ai)!==0;Xf(r,e,a?t:!1)}r=s}}}function Po(n){n.f&=~_u,jf(n,!0)}function jf(n,e){if(!(n.f&_u)&&n.f&en){n.f^=en;var t=yf;(!(n.f&Xn)||t)&&xi.ensure().schedule(n,Hn);for(var i=n.first;i!==null;){var r=i.next,s=(i.f&Ss)!==0||(i.f&Mn)!==0;jf(i,s?e:!1),i=r}var a=n.nodes&&n.nodes.t;if(a!==null)for(const o of a)(o.is_global||e)&&o.in()}}function $f(n,e){if(n.nodes)try{for(var t=n.nodes.start,i=n.nodes.end;t!==null;){var r=t===i?null:ya(t);or(e,t),t=r}}finally{}}let hd=!1;function Pg(){hd||(hd=!0,Ff(document,"reset",n=>{Promise.resolve().then(()=>{if(!n.defaultPrevented)for(const e of n.target.elements)e[lo]?.()})},{capture:!0}))}function qf(n){var e=ft,t=Tt;bi(null),lr(null);try{return n()}finally{bi(e),lr(t)}}function Yf(n,e,t,i=t){n.addEventListener(e,()=>qf(t));const r=n[lo];r?n[lo]=()=>{r(),i(!0)}:n[lo]=()=>i(!0),Pg()}let Bi=!1,Yo=0;function fd(n,e=da){Bi=n,Yo=e}let Kf={v:void 0,wv:0,e:!1,assigned:!1},ft=null,ii=!1;function bi(n){ft=n}let Tt=null;function lr(n){Tt=n}let gi=null;function Zf(n){ft!==null&&(ft.f&ws||ft.f&dt)&&(gi??=new Set).add(n)}let kt=null,Un=0,ps=null,Bn=null;function Dg(n){Bn=n}let da=1,Er=0,Dr=Er;function pd(n){Dr=n}let vi=0,qn=null,ha=0;function Tu(){vi!==0&&(qn?.clear(),ha++)}function Lg(){vi=0,qn=null}function Ug(n){if(qn!==null){var e=qn.get(n);if(e&&e.entry.wv===e.wv)return e.entry}}function Ig(n,e,t){qn!==null&&t===ha&&qn.set(n,{entry:e,wv:e.wv})}function Au(n=!1){return n||Tu(),++da}function Jf(n){return At===null?(la(n),n.wv):n.f&dt?Eo(n).wv:(At.get(n)??n).wv}function Do(n,e){if(n!==null){vi!==0&&At!==null&&(vi+=e.length,vi>1e5&&(qn??=new Map));for(var t=0;t<e.length;t++)if(Jf(n[t])!==e[t])return!1}return!0}function Ru(n,e,t=null){if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];if(!(r.f&dt)){if(Jf(r)>e)return!0;continue}var s=r;if(At===null?la(r):s=Eo(r),s.wv>e){var a=s===r?(r.f&Kn)!==0:!("dv"in s);if(a)return!0;if(t===null)t=new Set;else if(t.has(s))continue;if(Ru(s.deps,e,t))return!0;t.add(s)}}return!1}function Qf(n){return(n.f&(ai|Ji))!==0&&tn?.get_record(n)||n}function Cu(n){var e=n.f;if(!(e&(jt|Hn)))return!1;if(e&Kn){if(Ru(n.deps,n.wv))return!0}else{if(e&jt)return!0;var t=Qf(n),i=t.deps,r=t.dv;if(r===null)return!0;if(At===null){var s=vi!==0,a=ha;if(s&&(vi+=r.length,vi>1e5&&(qn??=new Map,!(e&qt)&&qn.get(n)===null)))return!1;for(var o=0,l=r.length;o<l;o++){var c=i[o];if(la(c),c.wv!==r[o])return!0}s&&(e&(qt|dt))===dt&&a===ha&&qn?.set(n,null)}else if(!Do(i,r))return!0}return e&qt&&xn(n,Xn),!1}function ep(n,e,t){var i=n.reactions;if(i!==null&&!(gi!==null&&gi.has(n)))for(var r=t===void 0?jt:Hn,s=0;s<i.length;s++){var a=i[s];if(a.f&dt){var o=a;if(t??=new Set,t.has(o))continue;t.add(o),ep(o,e,t)}else e===a&&xi.ensure().schedule(e,r)}}let as=null;function md({deps:n,dv:e}){return e===null||e.some((t,i)=>n[i].wv!==t)}function Ng(n){return!(n&Ji)&&(n&(ai|ar))!==(ai|ar)?!1:tn!==null&&tn===Ct}function tp(n){var e=kt,t=Un,i=ps,r=Bn,s=ft,a=gi,o=It,l=ii,c=Dr,u=n.f;kt=null,Un=0,ps=null,Bn=null,ft=u&(Mn|Wn)?null:n,gi=null,wo(n.ctx),ii=!1,Dr=++Er;var d=as;as=null;try{n.f|=ws;var p=n.fn,g=p();if(n.f|=ar,gd(n,u,g,!1),Ma()&&Bn!==null&&!ii&&(kt!==null||Un>0)&&!(n.f&(dt|Hn|jt)))for(var v=0;v<Bn.length;v++)ep(Bn[v],n);if(s!==null&&s!==n){if(Er++,s.deps!==null)for(let m=0;m<t;m+=1)s.deps[m].rv=Er;if(e!==null)for(const m of e)m.rv=Er;Bn!==null&&(r===null?r=Bn:r.push(...Bn))}return g}catch(m){var _=m;try{_=Sg(m)}finally{gd(n,u,_,_===m)}return _}finally{as?.signal,n.f^=ws,kt=e,Un=t,ps=i,Bn=r,ft=s,gi=a,wo(o),ii=l,Dr=c,as=d}}function gd(n,e,t,i){var r=n.deps,s=Un+(kt===null?0:kt.length),a=n.dv;if(!(n.f&$t)){if(e&dt&&Bi){for(var o=0,l=0;l<s;l++){var c=l<Un?r[l]:kt[l-Un];o=Math.max(o,cp(c))}Kf={v:t,wv:o,e:i,assigned:(e&Kn)!==0};return}if(e&dt&&At===null&&nr!==null&&nr.next!==null&&ip(n,e),kt===null&&At===null&&a!==null&&s===r?.length&&n.edges===r&&!(e&(ai|Ji))){for(var u=0;u<s;u++)a[u]=r[u].wv;a.length!==s&&(a.length=s),e&dt&&np(n,t,i);return}kg(n,e,s,t,i)}}function np(n,e,t){var i=n.f&~Kn;(t||i&In||!n.equals(e))&&(n.v=e,n.wv=Au(!0),i=t?i|In:i&~In),n.f=i,ba(n)}function kg(n,e,t,i,r){var s=Ng(e);if(At!==null&&e&dt){var a=At.get(n);a!==void 0&&a.wv!==n.wv&&(s=!0)}var o=n.deps,l=o;(kt!==null||Un!==o?.length)&&(l=Un===0?kt:o.slice(0,Un).concat(kt??[]));for(var c=!s&&At===null&&n.dv!==null?n.dv:[],u=0;u<t;u++){var d=l[u];c[u]=Fg(d),At!==null&&e&dt&&(c[u]!==d.wv||(d.f&(dt|Xn))===dt)&&(s=!0)}c.length!==t&&(c.length=t),!s&&At!==null&&e&dt&&ip(n,e);var p=s||sp(n),g=Eg()&&(n.f&qt)!==0,v=n.edges;if(s&&v!==null){if(kt!==null){n.edges=v=v.slice();for(d of kt)ks.call(v,d)||(v.push(d),g&&(d.reactions??=[]).push(n))}}else if(!p&&v===o){if(v!==null)for(u=Un;u<v.length;u++)Lo(n,v[u]);if(g&&kt!==null)for(d of kt)(d.reactions??=[]).push(n);n.edges=l}else{var _=new Set(l);if(p)for(var m=nr;m!==null;m=m.next)for(d of m.records?.get(n)?.deps??[])_.add(d);var f=p?Array.from(_):l;for(d of v??[])_.delete(d)||Lo(n,d);if(g)for(d of _)(d.reactions??=[]).push(n);n.edges=f}if(s){var E=tn;(E.records??=new Map).set(n,e&dt?{deps:l,dv:c,v:i,e:r,wv:Og(n,E,i,r),ac:as}:{deps:l,dv:c,ac:as})}else n.deps=l,n.dv=c,e&dt&&(np(n,i,r),tn?.records?.delete(n))}function ip(n,e){var t=n.dv;if(!(t===null||t.length===0||e&Kn))for(var i,r=nr;r!==null;r=r.next)r!==tn&&!r.records?.has(n)&&(i??={deps:n.deps,dv:t.slice(),v:n.v,wv:n.wv,e:(e&In)!==0},(r.records??=new Map).set(n,i))}function Fg(n){if(At===null)return n.wv;if(n.f&dt){var e=wr,t=e.get(n);return t!==void 0?t.wv:ps?.get(n)??-1}return(At.get(n)??n).wv}function Og(n,e,t,i){if(!i){var r=e.get_record(n);if(r!==void 0&&!r.e&&n.equals.call(r,t))return r.wv;if(!(n.f&In)&&n.equals(t))return n.wv}return Au(!0)}function rp(n,e){if(n.deps=e.deps,n.dv=n.f&dt?e.dv.slice():e.dv,n.f&dt){var t=n;t.v=e.v,t.wv=e.wv,t.f=(e.e?t.f|In:t.f&~In)&~Kn,ba(t)}n.ac=e.ac??null,e.ac=null}function sp(n){for(var e=nr;e!==null;e=e.next)if(e.records?.has(n))return!0;return!1}function zg(n){var e=n.edges,t=n.deps;if(!(e===t||sp(n))){for(var i of e)(t===null||!ks.call(t,i))&&Lo(n,i);n.edges=t}}function ap(n,e){var t=n.reactions??=[];ks.call(t,e)||t.push(e)}function Lo(n,e){let t=e.reactions;if(t!==null){var i=fm.call(t,n);if(i!==-1){var r=t.length-1;r===0?t=e.reactions=null:(t[i]=t[r],t.pop())}}if(t===null&&e.f&dt&&(kt===null||!ks.call(kt,e))){var s=e;s.f&qt&&(s.f^=qt,wr?.delete(s)),s.v!==on&&ba(s),qm(s),Pu(s)}}function Pu(n){var e=n.edges;if(e!==null)for(var t=0;t<e.length;t++)Lo(n,e[t])}function fa(n){var e=n.f;if(!(e&$t)){xn(n,Xn);var t=Tt;Tt=n;try{if(e&(ai|xm)?Rg(n):wu(n),Gf(n),n.f&$t)return;var i=tp(n);n.teardown=typeof i=="function"?i:null,e&(Mn|Wn)||(n.wv=da);var r;uf&&Hm&&n.f&jt&&n.edges}finally{Tt=t}}}async function Bg(){await Promise.resolve(),Jm()}function x(n){var e=n.f,t=(e&dt)!==0,i=!1,r=null;if(ft!==null&&!ii){var s=Tt!==null&&(Tt.f&$t)!==0;if(!s&&(gi===null||!gi.has(n))){i=t&&(n.f&qt)===0&&(ft.f&qt)!==0;var a=ft.deps;if(ft.f&ws)n.rv<Er&&(n.rv=Er,kt===null&&a!==null&&a[Un]===n?Un++:kt===null?kt=[n]:kt.push(n));else{r=ft;var o=ft.edges;(o===null||!ks.call(o,n))&&(ft.edges=o===null?[n]:[...o,n]),ap(n,ft)}}}if(Bi){var l=lp(n);if(l!==void 0){if(l.e)throw l.v;return l.v}}var c;if(t){var u=n,d=(u.f&ar)===0;if(i&&(u.f|=qt),!(e&qt)&&!d&&vi===0){vi=1;try{At===null?la(u):c=Eo(u)}finally{Lg()}}else At===null?la(u):c=Eo(u);if(c!==void 0&&!(u.f&qt)&&ft!==null&&!ii&&ft.f&ws){var p=(ps??=new Map).get(u);ps.set(u,p===void 0||p===c.wv?c.wv:-1)}i&&!d&&(Ef(u),op(u))}else At!==null&&(c=At.get(n));if(r!==null&&Hg(r,n,c===void 0?n.wv:c.wv),c!==void 0&&c!==n){if(c.e)throw c.v;return c.v}if(n.f&In)throw n.v;return n.v}function Hg(n,e,t){var i=Qf(n),r=i.deps;i.dv!==null&&(r===null||!ks.call(r,e))&&(i.deps=r===null?[e]:[...r,e],i.dv.push(t))}function op(n){if(n.f|=qt,n.edges!==null)for(const e of n.edges)ap(e,n),e.f&dt&&!(e.f&qt)&&(Ef(e),op(e))}function lp(n){var e=n.wv>Yo?void 0:Nt?.reverted_values.get(n);if(!(n.f&dt))return e;var t=n,i=(Nt??To()).derived_cache,r=i.get(t);if(r!==void 0)return r;var s=e??At?.get(t),a=s===void 0?(t.f&Kn)!==0:s.assigned,o=s===void 0&&!a?t.dv:null,l=t.deps??[],c=a||o!==null,u=o?.length??l.length;s??={v:t.v,wv:t.wv,e:(t.f&In)!==0,assigned:(t.f&Kn)!==0};for(var d=0;c&&d<u;d++){var p=cp(l[d]);c=o===null?p<=s.wv:p===o[d]}return c?r=s:(Xo(t),r=Kf,s.wv<r.wv&&!s.e&&!r.e&&t.equals.call(s,r.v)&&(r.wv=s.wv)),i.set(t,r),r}function cp(n){return(lp(n)??At?.get(n)??n).wv}function Fs(n){var e=ii;try{return ii=!0,n()}finally{ii=e}}function Vg(n){if(!(typeof n!="object"||!n||n instanceof EventTarget)){if(tr in n)uc(n);else if(!Array.isArray(n))for(let e in n){const t=n[e];typeof t=="object"&&t&&tr in t&&uc(t)}}}function uc(n,e=new Set){if(typeof n=="object"&&n!==null&&!(n instanceof EventTarget)&&!e.has(n)){e.add(n),n instanceof Date&&n.getTime();for(let i in n)try{uc(n[i],e)}catch{}const t=vu(n);if(t!==Object.prototype&&t!==Array.prototype&&t!==Map.prototype&&t!==Set.prototype&&t!==Date.prototype){const i=hf(t);for(let r in i){const s=i[r].get;if(s)try{s.call(n)}catch{}}}}}const Gg=["touchstart","touchmove"];function Wg(n){return Gg.includes(n)}const Qs=Symbol("events"),ho=Symbol("propagation stopped at"),up=new Set,dc=new Set;function Xg(n,e,t,i={}){function r(...s){var a=s[0];if(i.capture||hc.call(e,a),i.capture||a[ho]!==e)return qf(()=>t?.call(this,a))}return Ff(e,n,r,i),r}function fo(n,e,t,i,r){var s={capture:i,passive:r},a=Xg(n,e,t,s);(e===document.body||e===window||e===document||e instanceof HTMLMediaElement)&&zf(()=>{_g(e,n,a,s)})}function ee(n,e,t){(e[Qs]??={})[n]=t}function pn(n){for(var e=0;e<n.length;e++)up.add(n[e]);for(var t of dc)t(n)}const Da=new Map;function jg(n){var e=new Set,t=i=>{for(var r=0;r<i.length;r++){var s=i[r];if(!e.has(s)){e.add(s);var a=Wg(s);for(const c of[n,document]){var o=Da.get(c);o===void 0&&(o=new Map,Da.set(c,o));var l=o.get(s);l===void 0?(c.addEventListener(s,hc,{passive:a}),o.set(s,1)):o.set(s,l+1)}}}};return t(Vo(up)),dc.add(t),()=>{for(var i of e)for(const a of[n,document]){var r=Da.get(a),s=r.get(i);--s==0?(a.removeEventListener(i,hc),r.delete(i),r.size===0&&Da.delete(a)):r.set(i,s)}dc.delete(t)}}let cl=null,ul=!1;function hc(n){var e=this,t=n.cancelBubble;if(!(t&&n[ho]===e)){t||delete n[ho];var i=e.ownerDocument,r=n.type,s=n.composedPath?.()||[],a=s[0]||n.target;cl=n,ul||(ul=!0,setTimeout(()=>{ul=!1,cl=null}));var o=0,l=cl===n&&n[Qs];if(l){var c=s.indexOf(l);if(c!==-1&&(e===document||e===window)){n[Qs]=e;return}var u=s.indexOf(e);if(u===-1)return;c<=u&&(o=c)}if(a=s[o]||n.target,a!==e){df(n,"currentTarget",{configurable:!0,get(){return a||i}});var d=ft,p=Tt;bi(null),lr(null);try{for(var g,v=[];a!==null&&a!==e;){try{var _=a[Qs]?.[r];_!=null&&(!a.disabled||n.target===a)&&_.call(a,n)}catch(m){g?v.push(m):g=m}if(n.cancelBubble){t||(n[ho]=e);break}o++,a=o<s.length?s[o]:null}if(g){for(let m of v)queueMicrotask(()=>{throw m});throw g}}finally{a=null,n[Qs]=e,delete n.currentTarget,bi(d),lr(p)}}}}const $g=globalThis?.window?.trustedTypes&&globalThis.window.trustedTypes.createPolicy("svelte-trusted-html",{createHTML:n=>n});function qg(n){return $g?.createHTML(n)??n}function Yg(n){var e=og("template");return gg(e,qg(n.replaceAll("<!>","<!---->"))),e.content}function fc(n,e){var t=Tt;t.nodes===null&&(t.nodes={start:n,end:e,a:null,t:null})}function pe(n,e){var t=(e&Tm)!==0,i,r=!n.startsWith("<!>");return()=>{i===void 0&&(i=Yg(r?n:"<!>"+n),t||(i=ua(i)));var s=vg(i,!0);if(t){var a=ua(s),o=Uf(s);fc(a,o)}else fc(s,s);return s}}function Kg(){var n=Co(),e=lg(""),t=Es();return or(n,e),or(n,t),fc(e,t),n}function le(n,e){n!==null&&jo(n,e)}var Zg=Ss|_a;class Jg{parent;is_pending=!1;transform_error;#n;#o=null;#e;#i;#r;#s=null;#t=null;#a=null;#c=null;local_pending_count=0;#E=!1;#u=[];effect_pending=null;effect_pending_subscriber=null;constructor(e,t,i,r){this.#n=e,this.#e=t,this.#i=s=>{var a=Tt;a.b=this,a.f|=ff,i(s)},this.parent=Tt.b,this.transform_error=r??this.parent?.transform_error??(s=>s),this.#r=Su(()=>{this.#g()},Zg)}#p(){try{this.#s=ir(()=>this.#i(this.#n))}catch(e){this.error(e)}}#h(e){const t=this.#e.failed,{reset:i,invoke_onerror:r}=this.#m(e);bu(r),t&&(this.#a=ir(()=>{t(this.#n,()=>e,()=>i)}))}#m(e){var t=!1,i=!1;const r=()=>{if(!this.#d()){if(t){Pm();return}t=!0,i&&Bm(),this.#a!==null&&Ts(this.#a,()=>{this.#a=null}),this.#v(()=>{this.#g()})}};return{reset:r,invoke_onerror:()=>{if(!this.#d())try{i=!0,this.#e.onerror?.(e,r),i=!1}catch(a){qo(a,this.#r&&this.#r.parent)}}}}#d(){return(this.#r.f&($t|oa))!==0}#b(){this.#e.pending}#g(){try{this.local_pending_count=0,this.#s=ir(()=>{this.#i(this.#n)});const i=yf?this.#e.pending:void 0;var e=xi.ensure(),t;i&&this.is_ready(e)}catch(i){this.error(i)}}defer_effect(e){this.#u.push(e)}#v(e){var t=Tt,i=ft,r=It;lr(this.#r),bi(this.#r),wo(this.#r.ctx);try{return xi.ensure(),e()}finally{lr(t),bi(i),wo(r)}}is_ready(e){return e.is_boundary_ready(this.#s)}reveal(){if(this.is_pending=!1,this.#t&&Ts(this.#t,()=>{this.#t=null}),this.#c)try{jo(this.#n,this.#c),this.#c=null}finally{}}queue_effects(e){for(const t of this.#u)xn(t,jt),e.push(t);this.#u.length=0}update_effect_pending(e){}error(e){throw e}#M(e){}}function fe(n,e){var t=e==null?"":typeof e=="object"?`${e}`:e;t!==(n[rc]??=kf(n))&&(n[rc]=t,dg(n,`${t}`))}function Qg(n,e){return ev(n,e)}function ev(n,e){return tv(n,e)}function tv(n,{target:e,anchor:t,props:i={},events:r,context:s,intro:a=!0,transformError:o,renderer:l}){var c=void 0,u=Ag(()=>{var d=t??or(e,Es());new Jg(d,{pending:()=>{}},g=>{Yt({});var v=It;s&&(v.c=s),r&&(i.$$events=r),c=n(g,i)||Mu(),Kt()},o);var p=l?null:jg(e);return()=>{if(p?.(),d!==t){var g=If(d);g&&ug(g,d)}}});return nv.set(c,u),c}let nv=new WeakMap;class iv{anchor;#n=new Map;#o=new Map;#e=new Map;#i=new Set;#r=!0;#s=null;constructor(e,t=!0){this.anchor=e,this.#r=t,this.#s=wf}#t=e=>{if(this.#n.has(e))try{var t=this.#n.get(e),i=this.#o.get(t);if(i)Po(i),this.#i.delete(t);else{var r=this.#e.get(t);r&&(Po(r.effect),this.#o.set(t,r.effect),this.#e.delete(t),Nf(Uf(r.fragment)),jo(this.anchor,r.fragment),i=r.effect,i.f&=~cn)}this.#a(e);for(const[s,a]of this.#o){if(s===t||this.#i.has(s))continue;const o=()=>{if(Array.from(this.#n.values()).includes(s)){var c=Co();$f(a,c),or(c,Es()),this.#e.set(s,{effect:a,fragment:c})}else oi(a);this.#i.delete(s),this.#o.delete(s)};this.#r||!i?(this.#i.add(s),Ts(a,o,!1)):o()}}finally{}};#a=e=>{for(const i of this.#n.keys())(i===e||!i.linked)&&this.#n.delete(i);const t=Array.from(this.#n.values());for(const[i,r]of this.#e)t.includes(i)||(oi(r.effect),this.#e.delete(i))};ensure(e,t){var i=Ct,r=Pf();if(t&&!this.#o.has(e)&&!this.#e.has(e))if(r){var s=Co(),a=Es();or(s,a);var o=ir(()=>t(a));o.f|=cn,i.unskip_new_effect(o),this.#e.set(e,{effect:o,fragment:s})}else this.#o.set(e,ir(()=>t(this.anchor)));if(this.#n.set(i,e),r){for(const[c,u]of this.#o)c===e?i.unskip_effect(u):i.skip_effect(u);for(const[c,u]of this.#e)c===e?i.unskip_effect(u.effect):i.skip_effect(u.effect);i.oncommit(this.#t),i.ondiscard(this.#a)}else if(this.#t(i),i!==null&&i.has_skipped_branches){var l=this.#o.get(e);l!==void 0&&i.unskip_effect(l)}}}function Ue(n,e,t=!1){var i=new iv(n),r=t?Ss:0;function s(a,o){i.ensure(a,o)}Su(()=>{var a=!1;e((o,l=0)=>{a=!0,s(l,o)}),a||s(-1,null)},r)}function dp(n){var e,t,i="";if(typeof n=="string"||typeof n=="number")i+=n;else if(typeof n=="object")if(Array.isArray(n)){var r=n.length;for(e=0;e<r;e++)n[e]&&(t=dp(n[e]))&&(i&&(i+=" "),i+=t)}else for(t in n)n[t]&&(i&&(i+=" "),i+=t);return i}function rv(){for(var n,e,t=0,i="",r=arguments.length;t<r;t++)(n=arguments[t])&&(e=dp(n))&&(i&&(i+=" "),i+=e);return i}function sv(n){return typeof n=="object"?rv(n):n??""}const vd=[...` 	
\r\f \v\uFEFF`];function av(n,e,t){var i=n==null?"":""+n;if(e&&(i=i?i+" "+e:e),t){for(var r of Object.keys(t))if(t[r])i=i?i+" "+r:r;else if(i.length)for(var s=r.length,a=0;(a=i.indexOf(r,a))>=0;){var o=a+s;(a===0||vd.includes(i[a-1]))&&(o===i.length||vd.includes(i[o]))?i=(a===0?"":i.substring(0,a))+i.substring(o+1):a=o}}return i===""?null:i}function _d(n,e=!1){var t=e?" !important;":";",i="";for(var r of Object.keys(n)){var s=n[r];s!=null&&s!==""&&(i+=" "+r+": "+s+t)}return i}function ov(n,e){if(e){var t="",i,r;return Array.isArray(e)?(i=e[0],r=e[1]):i=e,i&&(t+=_d(i)),r&&(t+=_d(r,!0)),t=t.trim(),t===""?null:t}return String(n)}function Tr(n,e){return e}function lv(n,e,t){for(var i=[],r=e.length,s,a=0;a<r;a++){let u=e[a];Ts(u,()=>{if(s){if(s.pending.delete(u),s.done.add(u),s.pending.size===0){var d=n.outrogroups;pc(n,Vo(s.done)),d.delete(s),d.size===0&&(n.outrogroups=null)}}else i.push(u)},!1)}if(i.length===r){var o=t!==null&&n.pending.size===0;if(o){var l=t,c=If(l);ag(c),or(c,l),n.items.clear()}pc(n,e,!o)}else{s={pending:new Set(e),done:new Set(i)};for(const u of i)s.pending.delete(u);(n.outrogroups??=new Set).add(s)}}function hp(n){var e=new Set;for(const t of n.pending.values())for(const i of t)e.add(n.items.get(i).e);return e}function pc(n,e,t=!0){for(var i=n.pending.size>0?hp(n):void 0,r=0;r<e.length;r++){var s=e[r];if(i?.has(s)){s.f|=cn;const a=Co();$f(s,a),s!==n.effect.last&&(ti(n,s.prev,s.next),ti(n,n.effect.last,s),ti(n,s,null))}else oi(e[r],t)}}function cv(n,e){if(n.outrogroups!==null){for(const t of n.outrogroups)if(t.pending.has(e)||t.done.has(e))return!0}return!1}var xd=new WeakMap,bd={};function Md(){var n=xd.get(bd);if(n)return n;var e=Es();return xd.set(bd,e),e}function xt(n,e,t,i,r,s=null){var a=n,o=new Map,l=(e&gf)!==0;if(l){var c=n;a=or(c,Es())}var u=null,d=yu(()=>{var w=t();return Ho(w)?w:w==null?[]:Vo(w)}),p=new Map,g=!0;function v(w){if(!(E.effect.f&$t)){try{E.pending.delete(w);var y=x(d);E.fallback=u,uv(E,y,a,e,i),u!==null&&(y.length===0?u.f&cn?(u.f^=cn,ea(u,null,a)):Po(u):Ts(u,()=>{u=null}))}finally{}m()}}function _(w){E.pending.delete(w),E.effect.f&$t||m()}function m(){for(var w,y=E.effect.last;y!==null;){var k=y.prev;if(y.f&Mn&&y!==u){if(!(y.f&cn))break;w??=hp(E),!w.has(y)&&!cv(E,y)&&oi(y)}y=k}}var f=Su(()=>{for(var w=x(d),y=w.length,k=new Set,U=Ct,C=Pf(),A=0;A<y;A+=1){var M=w[A],b=i(M,A),L=g?null:o.get(b);L?(L.v&&cc(L.v,M),L.i&&cc(L.i,A),C&&U.unskip_effect(L.e)):(L=dv(o,g?a:Md(),M,b,A,r,e,t),g||(L.e.f|=cn,C&&U.unskip_new_effect(L.e)),o.set(b,L)),k.add(b)}if(y===0&&s&&!u&&(g?u=ir(()=>s(a)):(u=ir(()=>s(Md())),u.f|=cn,C&&U.unskip_new_effect(u))),C&&u!==null&&(y===0?U.unskip_effect(u):U.skip_effect(u)),y>k.size&&Lm(),!g){if(p.set(U,k),C){for(const[B,O]of o)k.has(B)||U.skip_effect(O.e);U.oncommit(v),U.ondiscard(_)}else if(v(U),U!==null&&U.has_skipped_branches){for(const B of k){var q=o.get(B);q!==void 0&&U.unskip_effect(q.e)}y===0&&u!==null&&U.unskip_effect(u)}}x(d)}),E={effect:f,flags:e,items:o,pending:p,outrogroups:null,fallback:u};g=!1}function Xs(n){for(;n!==null&&!(n.f&Mn);)n=n.next;return n}function uv(n,e,t,i,r){var s=(i&wm)!==0,a=e.length,o=n.items,l=Xs(n.effect.first),c,u=null,d,p=[],g=[],v,_,m,f;if(s)for(f=0;f<a;f+=1)v=e[f],_=r(v,f),m=o.get(_).e,m.f&cn||(m.nodes?.a?.measure(),(d??=new Set).add(m));for(f=0;f<a;f+=1){if(v=e[f],_=r(v,f),m=o.get(_).e,n.outrogroups!==null)for(const L of n.outrogroups)L.pending.delete(m),L.done.delete(m);if(m.f&en&&(Po(m),s&&(m.nodes?.a?.unfix(),(d??=new Set).delete(m))),m.f&cn)if(m.f^=cn,m===l)ea(m,null,t);else{var E=u?u.next:l;m===n.effect.last&&(n.effect.last=m.prev),m.prev&&(m.prev.next=m.next),m.next&&(m.next.prev=m.prev),ti(n,u,m),ti(n,m,E),ea(m,E,t),u=m,p=[],g=[],l=Xs(u.next);continue}if(m!==l){if(c!==void 0&&c.has(m)){if(p.length<g.length){var w=g[0],y;u=w.prev;var k=p[0],U=p[p.length-1];for(y=0;y<p.length;y+=1)ea(p[y],w,t);for(y=0;y<g.length;y+=1)c.delete(g[y]);ti(n,k.prev,U.next),ti(n,u,k),ti(n,U,w),l=w,u=U,f-=1,p=[],g=[]}else c.delete(m),ea(m,l,t),ti(n,m.prev,m.next),ti(n,m,u===null?n.effect.first:u.next),ti(n,u,m),u=m;continue}for(p=[],g=[];l!==null&&l!==m;)(c??=new Set).add(l),g.push(l),l=Xs(l.next);if(l===null)continue}m.f&cn||p.push(m),u=m,l=Xs(m.next)}if(n.outrogroups!==null){for(const L of n.outrogroups)L.pending.size===0&&(pc(n,Vo(L.done)),n.outrogroups?.delete(L));n.outrogroups.size===0&&(n.outrogroups=null)}if(l!==null||c!==void 0){var C=[];if(c!==void 0)for(m of c)m.f&en||C.push(m);for(;l!==null;)!(l.f&en)&&l!==n.fallback&&C.push(l),l=Xs(l.next);var A=C.length;if(A>0){var M=i&gf&&a===0?t:null;if(s){for(f=0;f<A;f+=1){var b=C[f].nodes?.a;b?.measure(),b?.capture_size()}for(f=0;f<A;f+=1)C[f].nodes?.a?.set_position();for(f=0;f<A;f+=1)C[f].nodes?.a?.set_transform()}lv(n,C,M)}}s&&bu(()=>{if(d!==void 0)for(m of d)m.nodes?.a?.apply()})}function dv(n,e,t,i,r,s,a,o){var l=a&ym?a&Em?ca(t):rg(t,!1,!1):null,c=a&Sm?ca(r):null;return{v:l,i:c,e:ir(()=>(s(e,l??t,c??r,o),()=>{n.delete(i)}))}}function ea(n,e,t){if(n.nodes)for(var i=n.nodes.start,r=n.nodes.end,s=e&&!(e.f&cn)?e.nodes.start:t;i!==null;){var a=ya(i);if(jo(s,i),i===r)return;i=a}}function ti(n,e,t){e===null?n.effect.first=t:e.next=t,t===null?n.effect.last=e:t.prev=e}function Nn(n,e,t,i,r,s){var a=n[nc];if(a!==t||a===void 0||xu){var o=av(t,i,s);o==null?$o(n,"class"):n.className=o,n[nc]=t}else if(s&&r!==s)for(var l in s){var c=!!s[l];(r==null||c!==!!r[l])&&yg(n,l,c)}return s}function dl(n,e={},t,i){for(var r in t){var s=t[r];e[r]!==s&&(t[r]==null?bg(n,r):xg(n,r,s,i))}}function fp(n,e,t,i){var r=n[ic];if(r!==e||xu){var s=ov(e,i);s==null?$o(n,"style"):Mg(n,s),n[ic]=e}else i&&(Array.isArray(i)?(dl(n,t?.[0],i[0]),dl(n,t?.[1],i[1],"important")):dl(n,t,i));return i}function hv(n,e){e?mg(n,"selected")||Df(n,"selected",""):$o(n,"selected")}function fv(n,e){var t=n.__defaultValue,i=n.multiple,r=i?t??[]:null;if(!(i&&!Ho(r))){n.selectedIndex;for(var s of n.options){var a=gs(s);hv(s,i?r.includes(a):Af(a,t))}}}function Li(n,e,t=!1){if(n.multiple){if(e==null)return;if(!Ho(e))return Cm();for(var i of n.options)i.selected=e.includes(gs(i));return}for(i of n.options){var r=gs(i);if(Af(r,e)){i.selected=!0;return}}(!t||e!==void 0)&&(n.selectedIndex=-1)}function Dn(n){var e=new MutationObserver(t=>{t.every(pv)||("__defaultValue"in n&&fv(n),"__value"in n&&Li(n,n.__value))});e.observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["value"]}),zf(()=>{e.disconnect()})}function ms(n,e,t=e){var i=new WeakSet,r=!0;Yf(n,"change",s=>{var a=s?"[selected]":":checked",o;if(n.multiple)o=[].map.call(n.querySelectorAll(a),gs);else{var l=n.querySelector(a)??n.querySelector("option:not([disabled])");o=l&&gs(l)}t(o),n.__value=o,Ct!==null&&i.add(Ct)}),Hf(()=>{var s=e();if(!(n===document.activeElement&&i.has(tn))){if(Li(n,s,r),r&&s===void 0){var a=n.querySelector(":checked");a!==null&&(s=gs(a),t(s))}n.__value=s,r=!1}})}function gs(n){return"__value"in n?n.__value:n.value}function pv(n){if(n.target.closest("selectedcontent")!==null)return!0;if(n.type==="childList"){var e=[...n.addedNodes,...n.removedNodes];return e.length>0&&e.every(t=>t.nodeName==="SELECTEDCONTENT")}return!1}const mv=Symbol("is custom element"),gv=Symbol("is html");function ct(n,e){var t=Du(n);t.value===(t.value=e??void 0)||typeof e=="string"&&n.value===e||hg(n,e)}function Ar(n,e){var t=Du(n);t.checked!==(t.checked=e??void 0)&&fg(n,e)}function Je(n,e,t,i){var r=Du(n),s=r[e];s!==(r[e]=t)&&(t==null?$o(n,e):typeof t!="string"&&vv(n).has(e)?n[e]=t:Df(n,e,t))}function Du(n){return n[mf]??={[mv]:Lf(n).includes("-"),[gv]:n.namespaceURI===Am}}var yd=new Map;function vv(n){var e=pg(n,"is"),t=e||Lf(n),i=yd.get(t);if(i)return i;i=new Set,(!customElements||!(e||t.includes("-"))||customElements.get(e||t.toLowerCase()))&&yd.set(t,i);for(var r,s=n,a=Element.prototype;a!==s;){r=hf(s);for(var o in r)r[o].set&&o!=="innerHTML"&&o!=="textContent"&&o!=="innerText"&&i.add(o);s=vu(s)}return i}function As(n,e,t=e){var i=new WeakSet;Yf(n,"input",async r=>{var s=r?n.defaultValue:n.value;if(s=hl(n)?fl(s):s,t(s),Ct!==null&&i.add(Ct),await Bg(),s!==(s=e())){var a=n.selectionStart,o=n.selectionEnd,l=n.value.length;if(n.value=s??"",o!==null){var c=n.value.length;a===o&&o===l&&c>l?(n.selectionStart=c,n.selectionEnd=c):(n.selectionStart=a,n.selectionEnd=Math.min(o,c))}}}),Fs(e)==null&&n.value&&(t(hl(n)?fl(n.value):n.value),Ct!==null&&i.add(Ct)),Vf(()=>{var r=e();n===document.activeElement&&i.has(tn)||hl(n)&&r===fl(n.value)||n.type==="date"&&!r&&!n.value||r!==n.value&&(n.value=r??"")})}function hl(n){var e=n.type;return e==="number"||e==="range"}function fl(n){return n===""?null:+n}function pl(n,e){return n===e||n?.[tr]===e}function pa(n=Mu(),e,t,i){var r=It.r,s=Tt;return Hf(()=>{var a,o;return Vf(()=>{a=o,o=[],Fs(()=>{pl(t(...o),n)||(e(n,...o),a&&pl(t(...a),n)&&e(null,...a))})}),()=>{let l=s;for(;l!==r&&l.parent!==null&&l.parent.f&oa;)l=l.parent;const c=()=>{o&&pl(t(...o),n)&&e(null,...o)},u=l.teardown;l.teardown=()=>{c(),u?.()}}}),n}function Ko(n=!1){const e=It,t=e.l.u;if(!t)return;let i=()=>Vg(e.s);if(n){let r=0,s={};const a=Wo(()=>{let o=!1;const l=e.s;for(const c in l)l[c]!==s[c]&&(s[c]=l[c],o=!0);return o&&r++,r});i=()=>x(a)}t.b.length&&Tg(()=>{Sd(e,i),tc(t.b)}),Ir(()=>{const r=Fs(()=>t.m.map(gm));return()=>{for(const s of r)typeof s=="function"&&s()}}),t.a.length&&Ir(()=>{Sd(e,i),tc(t.a)})}function Sd(n,e){if(n.l.s)for(const t of n.l.s)x(t);e()}function Zo(n){var e=ca(0);return function(){return arguments.length===1?(et(e,x(e)+1),arguments[0]):(x(e),n())}}function Jo(n){It===null&&bf(),xa&&It.l!==null?xv(It).m.push(n):Ir(()=>{const e=Fs(n);if(typeof e=="function")return e})}function _v(n){It===null&&bf(),Jo(()=>()=>Fs(n))}function xv(n){var e=n.l;return e.u??={a:[],b:[],m:[]}}sg();const bv="5";typeof window<"u"&&((globalThis.__svelte??={}).v??=new Set).add(bv);var wd={br:2235735,gz:2695880,raw:6787821};const mc={br:"brotli",gz:"gzip"};function Ed(n){if(typeof DecompressionStream>"u")return!1;try{return new DecompressionStream(n),!0}catch{return!1}}function Mv(){const n=new URLSearchParams(location.search).get("dotnet");return n==="raw"||n==="gz"||n==="br"?n:Ed(mc.br)?"br":Ed(mc.gz)?"gz":"raw"}async function Td(n,e,t){const i=n.headers.get("content-encoding")?Number(n.headers.get("content-length")):NaN,r=Number.isNaN(i)||i<=0,s=n.body.getReader(),a=[];let o=0;for(;;){const{done:u,value:d}=await s.read();if(u)break;a.push(d),o+=d.length,r&&(e.loaded+=d.length,t())}r||(e.loaded+=i,t());const l=new Uint8Array(o);let c=0;for(const u of a)l.set(u,c),c+=u.length;return l}async function yv(n,e){const t=new Blob([n]).stream().pipeThrough(new DecompressionStream(mc[e]));return new Uint8Array(await new Response(t).arrayBuffer())}async function Sv(n,e){const t=/^sha(256|384|512)-(.+)$/.exec(e??"");if(!t||!crypto?.subtle)return!0;const i=new Uint8Array(await crypto.subtle.digest(`SHA-${t[1]}`,n));let r="";for(const s of i)r+=String.fromCharCode(s);return btoa(r)===t[2]}function wv(n){const e=Mv(),i={loaded:0,total:(typeof wd>"u"?{br:0,gz:0,raw:0}:wd)[e]},r=()=>n(i),s=async(a,o,l)=>{const c=a==="dotnetwasm"?"application/wasm":"application/octet-stream";let u;if(e!=="raw"){const d=await fetch(`${o}.${e}`).catch(()=>{});if(d?.ok){const p=await Td(d,i,r);u=d.headers.get("content-encoding")!==null||e==="gz"&&p[0]!==31?p:await yv(p,e).catch(()=>{}),u&&!await Sv(u,l)&&(u=void 0)}}if(!u){const d=await fetch(o,l?{integrity:l}:{});if(!d.ok)throw new Error(`${o}: ${d.status} ${d.statusText}`);u=await Td(d,i,r)}return new Response(u,{headers:{"content-type":c}})};return{encoding:e,progress:i,loader:(a,o,l,c)=>a==="assembly"||a==="dotnetwasm"?s(a,l,c):void 0}}class ma{constructor(e,t){this.api=e,this.ready=t}interopBytes=0;static async start(e=()=>{}){const t=fetch(new URL("./data/fixture_catalog.json",document.baseURI)).then(c=>c.text()),i=new URL("./_framework/dotnet.js",document.baseURI).href,{dotnet:r}=await import(i),s=wv(e);ma.download=s;const l=(await(await r.withResourceLoader(s.loader).create()).getAssemblyExports("Kloarte.Web.dll")).Kloarte.Web.KloarteApi;return new ma(l,l.Start(await t))}static download;openDemo(){const e=this.api.OpenDemo();return this.interopBytes+=e.length*2,JSON.parse(e)}openProject(e){this.api.ClearProject();for(const i of e)this.interopBytes+=(i.path.length+i.text.length)*2,this.api.WriteProjectFile(i.path,i.text);const t=this.api.OpenProject();return this.interopBytes+=t.length*2,JSON.parse(t)}levelsAfter(e){const t=this.api.LevelsAfter(e);return this.interopBytes+=8+t.length*8,Float32Array.from(t)}looksAfter(e){const t=this.api.LooksAfter(e);return this.interopBytes+=8+t.length*8,Float32Array.from(t)}stageAfter(e){const t=this.api.StageAfter(e);return this.interopBytes+=t.length*2,JSON.parse(t)}setCueText(e,t){return this.api.SetCueText(e,t)}setCueFade(e,t){return this.api.SetCueFade(e,t)}setLevel(e,t,i){return this.api.SetLevel(e,t,i??Number.NaN)}setLevels(e,t,i){return this.api.SetLevels(e,t,i??Number.NaN)}ownLevel(e,t){const i=this.api.OwnLevel(e,t);return Number.isNaN(i)?null:i}addCueAfter(e){return this.api.AddCueAfter(e)}addCueBefore(e){return this.api.AddCueBefore(e)}deleteCue(e){return this.api.DeleteCue(e)}setCueNumber(e,t){return this.api.SetCueNumber(e,t)}undo(){return this.api.Undo()}redo(){return this.api.Redo()}setCurrentStep(e){this.api.SetCurrentStep(e)}currentStep(){return this.api.CurrentStep()}cues(){return JSON.parse(this.api.Cues())}editState(){return JSON.parse(this.api.EditState())}unsavedFiles(){return JSON.parse(this.api.UnsavedFiles())}projectFiles(e){return JSON.parse(this.api.ProjectFiles(e))}markSaved(){this.api.MarkSaved()}useLicence(e){return JSON.parse(this.api.UseLicence(e,Date.now()))}grants(e){return this.api.Grants(e)}lampDetails(e,t){return JSON.parse(this.api.LampDetails(e,t))}moverControls(e,t){return JSON.parse(this.api.MoverControls(e,t))}lampMechanics(e){return JSON.parse(this.api.LampMechanics(e))}setMechanic(e,t,i){return this.api.SetMechanic(e,t,i)}setDiffusion(e,t){return this.api.SetDiffusion(e,t)}setFocusPoint(e,t){return t?this.api.SetFocusPoint(e,t[0],t[1],t[2]):this.api.ClearFocusPoint(e)}lampRevision(){return this.api.LampRevision()}lamps(){return JSON.parse(this.api.Lamps())}setMoverColour(e,t,i){return this.api.SetMoverColour(e,t,i)}aimMovers(e,t,i){return this.api.AimMovers(e,t,i[0],i[1],i[2])}setMoverAngles(e,t,i,r){return this.api.SetMoverAngles(e,t,i,r)}setMoverZoom(e,t,i){return this.api.SetMoverZoom(e,t,i)}trackMover(e,t,i){return this.api.TrackMover(e,t,i)}paperwork(e){return JSON.parse(this.api.Paperwork(e))}notes(){return JSON.parse(this.api.Notes())}addNote(e){return this.api.AddNote(JSON.stringify(e))}setNoteDone(e,t){return this.api.SetNoteDone(e,t)}editNote(e,t,i,r){return this.api.EditNote(e,t,i,r)}deleteNote(e){return this.api.DeleteNote(e)}sightlines(e,t,i){const r=JSON.parse(this.api.Sightlines(e,t,i));return r.seats?r:null}sightlinesOverCues(e,t,i=!1){const r=JSON.parse(this.api.SightlinesOverCues(e,t,i));return r.problems?r:null}sightlinesDuring(e,t,i){const r=JSON.parse(this.api.SightlinesDuring(e,t,i));return r.seats?r:null}sightlinesAtFocus(e,t){const i=JSON.parse(this.api.SightlinesAtFocus(e,t));return i.points?i:null}blockingAt(e){const t=this.api.BlockingAt(e);return this.interopBytes+=t.length*2,JSON.parse(t)}addActor(e,t,i){return this.api.AddActor(JSON.stringify(e),t,i)}updateActor(e,t){return this.api.UpdateActor(e,JSON.stringify(t))}removeActor(e){return this.api.RemoveActor(e)}moveActor(e,t,i){return this.api.MoveActor(e,t,JSON.stringify(i))}trackActor(e,t){return this.api.TrackActor(e,t)}addPiece(e){return this.api.AddPiece(JSON.stringify(e))}updatePiece(e,t){return this.api.UpdatePiece(e,JSON.stringify(t))}removePiece(e){return this.api.RemovePiece(e)}setPieceInCue(e,t,i){return this.api.SetPieceInCue(e,t,i===null?-1:i?1:0)}setCurtainInCue(e,t,i,r=null){return this.api.SetCurtainInCue(e,t,i??-1,r??-1)}}const Cn=9,Mt={Level:0,Red:1,Green:2,Blue:3,DirX:4,DirY:5,DirZ:6,Field:7,Candela:8};function Ev(n,e,t,i,r){const s=i*Cn;for(const y of[Mt.Level,Mt.Red,Mt.Green,Mt.Blue,Mt.Field,Mt.Candela])r[s+y]=n[s+y]+(e[s+y]-n[s+y])*t;const a=n[s+Mt.DirX],o=n[s+Mt.DirY],l=n[s+Mt.DirZ],c=e[s+Mt.DirX],u=e[s+Mt.DirY],d=e[s+Mt.DirZ],p=Math.max(-1,Math.min(1,a*c+o*u+l*d)),g=Math.acos(p);let v=1-t,_=t;if(g>1e-4&&Math.PI-g>.001){const y=Math.sin(g);v=Math.sin((1-t)*g)/y,_=Math.sin(t*g)/y}let m=a*v+c*_,f=o*v+u*_,E=l*v+d*_;Math.hypot(m,f,E)<1e-6&&(m=a,f=o,E=l);const w=Math.hypot(m,f,E)||1;r[s+Mt.DirX]=m/w,r[s+Mt.DirY]=f/w,r[s+Mt.DirZ]=E/w}class Tv{constructor(e,t,i){this.looksAfter=e,this.fadeOf=t,this.cueCount=i,this.from=e(-1),this.to=this.from,this.mixed=new Float32Array(this.from.length)}step=-1;from;to;start=0;duration=0;mixed;goTo(e,t){this.from=Float32Array.from(this.looks(t)),this.step=Math.max(-1,Math.min(this.cueCount-1,e)),this.to=this.looksAfter(this.step),this.start=t,this.duration=this.step<0?0:this.fadeOf(this.step)*1e3}refresh(e){this.to=this.looksAfter(this.step),this.from=this.to,this.start=e,this.duration=0}fading(e){return e<this.start+this.duration}looks(e){if(!this.fading(e))return this.to;const t=Math.max(0,(e-this.start)/this.duration);this.mixed.length!==this.to.length&&(this.mixed=new Float32Array(this.to.length));for(let i=0;i<this.to.length/Cn;i++)Ev(this.from,this.to,t,i,this.mixed);return this.mixed}levels(e){const t=this.looks(e),i=new Float32Array(t.length/Cn);for(let r=0;r<i.length;r++)i[r]=t[r*Cn+Mt.Level];return i}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Lu="170",vs={ROTATE:0,DOLLY:1,PAN:2},os={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Av=0,Ad=1,Rv=2,pp=1,Cv=2,Ci=3,ki=0,dn=1,ni=2,rr=0,_s=1,gc=2,Rd=3,Cd=4,Pv=5,br=100,Dv=101,Lv=102,Uv=103,Iv=104,Nv=200,kv=201,Fv=202,Ov=203,vc=204,_c=205,zv=206,Bv=207,Hv=208,Vv=209,Gv=210,Wv=211,Xv=212,jv=213,$v=214,xc=0,bc=1,Mc=2,Rs=3,yc=4,Sc=5,wc=6,Ec=7,mp=0,qv=1,Yv=2,sr=0,Kv=1,Zv=2,Jv=3,Qv=4,e_=5,t_=6,n_=7,gp=300,Cs=301,Ps=302,Tc=303,Ac=304,Qo=306,Rc=1e3,Rr=1001,Cc=1002,nn=1003,i_=1004,La=1005,mi=1006,ml=1007,Cr=1008,Fi=1009,vp=1010,_p=1011,ga=1012,Uu=1013,cr=1014,ri=1015,Nr=1016,Iu=1017,Nu=1018,Ds=1020,xp=35902,bp=1021,Mp=1022,jn=1023,yp=1024,Sp=1025,xs=1026,Ls=1027,ku=1028,Fu=1029,wp=1030,Ou=1031,zu=1033,po=33776,mo=33777,go=33778,vo=33779,Pc=35840,Dc=35841,Lc=35842,Uc=35843,Ic=36196,Nc=37492,kc=37496,Fc=37808,Oc=37809,zc=37810,Bc=37811,Hc=37812,Vc=37813,Gc=37814,Wc=37815,Xc=37816,jc=37817,$c=37818,qc=37819,Yc=37820,Kc=37821,_o=36492,Zc=36494,Jc=36495,Ep=36283,Qc=36284,eu=36285,tu=36286,r_=3200,s_=3201,a_=0,o_=1,Zi="",Pn="srgb",Os="srgb-linear",el="linear",wt="srgb",Gr=7680,Pd=519,l_=512,c_=513,u_=514,Tp=515,d_=516,h_=517,f_=518,p_=519,Dd=35044,ls="300 es",Ui=2e3,Uo=2001;class Fr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ld=1234567;const bs=Math.PI/180,va=180/Math.PI;function zs(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]).toLowerCase()}function Qt(n,e,t){return Math.max(e,Math.min(t,n))}function Bu(n,e){return(n%e+e)%e}function m_(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function g_(n,e,t){return n!==e?(t-n)/(e-n):0}function sa(n,e,t){return(1-t)*n+t*e}function v_(n,e,t,i){return sa(n,e,1-Math.exp(-t*i))}function __(n,e=1){return e-Math.abs(Bu(n,e*2)-e)}function x_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function b_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function M_(n,e){return n+Math.floor(Math.random()*(e-n+1))}function y_(n,e){return n+Math.random()*(e-n)}function S_(n){return n*(.5-Math.random())}function w_(n){n!==void 0&&(Ld=n);let e=Ld+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function E_(n){return n*bs}function T_(n){return n*va}function A_(n){return(n&n-1)===0&&n!==0}function R_(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function C_(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function P_(n,e,t,i,r){const s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),u=a((e+i)/2),d=s((e-i)/2),p=a((e-i)/2),g=s((i-e)/2),v=a((i-e)/2);switch(r){case"XYX":n.set(o*u,l*d,l*p,o*c);break;case"YZY":n.set(l*p,o*u,l*d,o*c);break;case"ZXZ":n.set(l*d,l*p,o*u,o*c);break;case"XZX":n.set(o*u,l*v,l*g,o*c);break;case"YXY":n.set(l*g,o*u,l*v,o*c);break;case"ZYZ":n.set(l*v,l*g,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ss(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function rn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Ap={DEG2RAD:bs,RAD2DEG:va,generateUUID:zs,clamp:Qt,euclideanModulo:Bu,mapLinear:m_,inverseLerp:g_,lerp:sa,damp:v_,pingpong:__,smoothstep:x_,smootherstep:b_,randInt:M_,randFloat:y_,randFloatSpread:S_,seededRandom:w_,degToRad:E_,radToDeg:T_,isPowerOfTwo:A_,ceilPowerOfTwo:R_,floorPowerOfTwo:C_,setQuaternionFromProperEuler:P_,normalize:rn,denormalize:ss};class it{constructor(e=0,t=0){it.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class nt{constructor(e,t,i,r,s,a,o,l,c){nt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],p=i[2],g=i[5],v=i[8],_=r[0],m=r[3],f=r[6],E=r[1],w=r[4],y=r[7],k=r[2],U=r[5],C=r[8];return s[0]=a*_+o*E+l*k,s[3]=a*m+o*w+l*U,s[6]=a*f+o*y+l*C,s[1]=c*_+u*E+d*k,s[4]=c*m+u*w+d*U,s[7]=c*f+u*y+d*C,s[2]=p*_+g*E+v*k,s[5]=p*m+g*w+v*U,s[8]=p*f+g*y+v*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,p=o*l-u*s,g=c*s-a*l,v=t*d+i*p+r*g;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/v;return e[0]=d*_,e[1]=(r*c-u*i)*_,e[2]=(o*i-r*a)*_,e[3]=p*_,e[4]=(u*t-r*l)*_,e[5]=(r*s-o*t)*_,e[6]=g*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(gl.makeScale(e,t)),this}rotate(e){return this.premultiply(gl.makeRotation(-e)),this}translate(e,t){return this.premultiply(gl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const gl=new nt;function Rp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Io(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function D_(){const n=Io("canvas");return n.style.display="block",n}const Ud={};function ta(n){n in Ud||(Ud[n]=!0,console.warn(n))}function L_(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function U_(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function I_(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const ht={enabled:!0,workingColorSpace:Os,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===wt&&(n.r=Ni(n.r),n.g=Ni(n.g),n.b=Ni(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===wt&&(n.r=Ms(n.r),n.g=Ms(n.g),n.b=Ms(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Zi?el:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ni(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ms(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const Id=[.64,.33,.3,.6,.15,.06],Nd=[.2126,.7152,.0722],kd=[.3127,.329],Fd=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Od=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ht.define({[Os]:{primaries:Id,whitePoint:kd,transfer:el,toXYZ:Fd,fromXYZ:Od,luminanceCoefficients:Nd,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:Id,whitePoint:kd,transfer:wt,toXYZ:Fd,fromXYZ:Od,luminanceCoefficients:Nd,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}});let Wr;class N_{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Wr===void 0&&(Wr=Io("canvas")),Wr.width=e.width,Wr.height=e.height;const i=Wr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Wr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Io("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ni(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ni(t[i]/255)*255):t[i]=Ni(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let k_=0;class Cp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:k_++}),this.uuid=zs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(vl(r[a].image)):s.push(vl(r[a]))}else s=vl(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function vl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?N_.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let F_=0;class hn extends Fr{constructor(e=hn.DEFAULT_IMAGE,t=hn.DEFAULT_MAPPING,i=Rr,r=Rr,s=mi,a=Cr,o=jn,l=Fi,c=hn.DEFAULT_ANISOTROPY,u=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:F_++}),this.uuid=zs(),this.name="",this.source=new Cp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rc:e.x=e.x-Math.floor(e.x);break;case Rr:e.x=e.x<0?0:1;break;case Cc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rc:e.y=e.y-Math.floor(e.y);break;case Rr:e.y=e.y<0?0:1;break;case Cc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=gp;hn.DEFAULT_ANISOTROPY=1;class Ft{constructor(e=0,t=0,i=0,r=1){Ft.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],d=l[8],p=l[1],g=l[5],v=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(u-p)<.01&&Math.abs(d-_)<.01&&Math.abs(v-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(d+_)<.1&&Math.abs(v+m)<.1&&Math.abs(c+g+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(c+1)/2,y=(g+1)/2,k=(f+1)/2,U=(u+p)/4,C=(d+_)/4,A=(v+m)/4;return w>y&&w>k?w<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(w),r=U/i,s=C/i):y>k?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=U/r,s=A/r):k<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(k),i=C/s,r=A/s),this.set(i,r,s,t),this}let E=Math.sqrt((m-v)*(m-v)+(d-_)*(d-_)+(p-u)*(p-u));return Math.abs(E)<.001&&(E=1),this.x=(m-v)/E,this.y=(d-_)/E,this.z=(p-u)/E,this.w=Math.acos((c+g+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class O_ extends Fr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new hn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Cp(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _i extends O_{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Pp extends hn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=nn,this.minFilter=nn,this.wrapR=Rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class z_ extends hn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=nn,this.minFilter=nn,this.wrapR=Rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class kr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3];const p=s[a+0],g=s[a+1],v=s[a+2],_=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(o===1){e[t+0]=p,e[t+1]=g,e[t+2]=v,e[t+3]=_;return}if(d!==_||l!==p||c!==g||u!==v){let m=1-o;const f=l*p+c*g+u*v+d*_,E=f>=0?1:-1,w=1-f*f;if(w>Number.EPSILON){const k=Math.sqrt(w),U=Math.atan2(k,f*E);m=Math.sin(m*U)/k,o=Math.sin(o*U)/k}const y=o*E;if(l=l*m+p*y,c=c*m+g*y,u=u*m+v*y,d=d*m+_*y,m===1-o){const k=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=k,c*=k,u*=k,d*=k}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[a],p=s[a+1],g=s[a+2],v=s[a+3];return e[t]=o*v+u*d+l*g-c*p,e[t+1]=l*v+u*p+c*d-o*g,e[t+2]=c*v+u*g+o*p-l*d,e[t+3]=u*v-o*d-l*p-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),d=o(s/2),p=l(i/2),g=l(r/2),v=l(s/2);switch(a){case"XYZ":this._x=p*u*d+c*g*v,this._y=c*g*d-p*u*v,this._z=c*u*v+p*g*d,this._w=c*u*d-p*g*v;break;case"YXZ":this._x=p*u*d+c*g*v,this._y=c*g*d-p*u*v,this._z=c*u*v-p*g*d,this._w=c*u*d+p*g*v;break;case"ZXY":this._x=p*u*d-c*g*v,this._y=c*g*d+p*u*v,this._z=c*u*v+p*g*d,this._w=c*u*d-p*g*v;break;case"ZYX":this._x=p*u*d-c*g*v,this._y=c*g*d+p*u*v,this._z=c*u*v-p*g*d,this._w=c*u*d+p*g*v;break;case"YZX":this._x=p*u*d+c*g*v,this._y=c*g*d+p*u*v,this._z=c*u*v-p*g*d,this._w=c*u*d-p*g*v;break;case"XZY":this._x=p*u*d-c*g*v,this._y=c*g*d-p*u*v,this._z=c*u*v+p*g*d,this._w=c*u*d+p*g*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],p=i+o+d;if(p>0){const g=.5/Math.sqrt(p+1);this._w=.25/g,this._x=(u-l)*g,this._y=(s-c)*g,this._z=(a-r)*g}else if(i>o&&i>d){const g=2*Math.sqrt(1+i-o-d);this._w=(u-l)/g,this._x=.25*g,this._y=(r+a)/g,this._z=(s+c)/g}else if(o>d){const g=2*Math.sqrt(1+o-i-d);this._w=(s-c)/g,this._x=(r+a)/g,this._y=.25*g,this._z=(l+u)/g}else{const g=2*Math.sqrt(1+d-i-o);this._w=(a-r)/g,this._x=(s+c)/g,this._y=(l+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const g=1-t;return this._w=g*a+t*this._w,this._x=g*i+t*this._x,this._y=g*r+t*this._y,this._z=g*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),d=Math.sin((1-t)*u)/c,p=Math.sin(t*u)/c;return this._w=a*d+this._w*p,this._x=i*d+this._x*p,this._y=r*d+this._y*p,this._z=s*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class G{constructor(e=0,t=0,i=0){G.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*t-s*r),d=2*(s*i-a*t);return this.x=t+l*c+a*d-o*u,this.y=i+l*u+o*c-s*d,this.z=r+l*d+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return _l.copy(this).projectOnVector(e),this.sub(_l)}reflect(e){return this.sub(_l.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const _l=new G,zd=new kr;class pi{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Jn):Jn.fromBufferAttribute(s,a),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ua.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ua.copy(i.boundingBox)),Ua.applyMatrix4(e.matrixWorld),this.union(Ua)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(js),Ia.subVectors(this.max,js),Xr.subVectors(e.a,js),jr.subVectors(e.b,js),$r.subVectors(e.c,js),Gi.subVectors(jr,Xr),Wi.subVectors($r,jr),dr.subVectors(Xr,$r);let t=[0,-Gi.z,Gi.y,0,-Wi.z,Wi.y,0,-dr.z,dr.y,Gi.z,0,-Gi.x,Wi.z,0,-Wi.x,dr.z,0,-dr.x,-Gi.y,Gi.x,0,-Wi.y,Wi.x,0,-dr.y,dr.x,0];return!xl(t,Xr,jr,$r,Ia)||(t=[1,0,0,0,1,0,0,0,1],!xl(t,Xr,jr,$r,Ia))?!1:(Na.crossVectors(Gi,Wi),t=[Na.x,Na.y,Na.z],xl(t,Xr,jr,$r,Ia))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const wi=[new G,new G,new G,new G,new G,new G,new G,new G],Jn=new G,Ua=new pi,Xr=new G,jr=new G,$r=new G,Gi=new G,Wi=new G,dr=new G,js=new G,Ia=new G,Na=new G,hr=new G;function xl(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){hr.fromArray(n,s);const o=r.x*Math.abs(hr.x)+r.y*Math.abs(hr.y)+r.z*Math.abs(hr.z),l=e.dot(hr),c=t.dot(hr),u=i.dot(hr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const B_=new pi,$s=new G,bl=new G;class tl{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):B_.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$s.subVectors(e,this.center);const t=$s.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector($s,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($s.copy(e.center).add(bl)),this.expandByPoint($s.copy(e.center).sub(bl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ei=new G,Ml=new G,ka=new G,Xi=new G,yl=new G,Fa=new G,Sl=new G;class nl{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ml.copy(e).add(t).multiplyScalar(.5),ka.copy(t).sub(e).normalize(),Xi.copy(this.origin).sub(Ml);const s=e.distanceTo(t)*.5,a=-this.direction.dot(ka),o=Xi.dot(this.direction),l=-Xi.dot(ka),c=Xi.lengthSq(),u=Math.abs(1-a*a);let d,p,g,v;if(u>0)if(d=a*l-o,p=a*o-l,v=s*u,d>=0)if(p>=-v)if(p<=v){const _=1/u;d*=_,p*=_,g=d*(d+a*p+2*o)+p*(a*d+p+2*l)+c}else p=s,d=Math.max(0,-(a*p+o)),g=-d*d+p*(p+2*l)+c;else p=-s,d=Math.max(0,-(a*p+o)),g=-d*d+p*(p+2*l)+c;else p<=-v?(d=Math.max(0,-(-a*s+o)),p=d>0?-s:Math.min(Math.max(-s,-l),s),g=-d*d+p*(p+2*l)+c):p<=v?(d=0,p=Math.min(Math.max(-s,-l),s),g=p*(p+2*l)+c):(d=Math.max(0,-(a*s+o)),p=d>0?s:Math.min(Math.max(-s,-l),s),g=-d*d+p*(p+2*l)+c);else p=a>0?-s:s,d=Math.max(0,-(a*p+o)),g=-d*d+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Ml).addScaledVector(ka,p),g}intersectSphere(e,t){Ei.subVectors(e.center,this.origin);const i=Ei.dot(this.direction),r=Ei.dot(Ei)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,r=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,r=(e.min.x-p.x)*c),u>=0?(s=(e.min.y-p.y)*u,a=(e.max.y-p.y)*u):(s=(e.max.y-p.y)*u,a=(e.min.y-p.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-p.z)*d,l=(e.max.z-p.z)*d):(o=(e.max.z-p.z)*d,l=(e.min.z-p.z)*d),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,i,r,s){yl.subVectors(t,e),Fa.subVectors(i,e),Sl.crossVectors(yl,Fa);let a=this.direction.dot(Sl),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Xi.subVectors(this.origin,e);const l=o*this.direction.dot(Fa.crossVectors(Xi,Fa));if(l<0)return null;const c=o*this.direction.dot(yl.cross(Xi));if(c<0||l+c>a)return null;const u=-o*Xi.dot(Sl);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ut{constructor(e,t,i,r,s,a,o,l,c,u,d,p,g,v,_,m){Ut.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,u,d,p,g,v,_,m)}set(e,t,i,r,s,a,o,l,c,u,d,p,g,v,_,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=d,f[14]=p,f[3]=g,f[7]=v,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ut().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/qr.setFromMatrixColumn(e,0).length(),s=1/qr.setFromMatrixColumn(e,1).length(),a=1/qr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const p=a*u,g=a*d,v=o*u,_=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=g+v*c,t[5]=p-_*c,t[9]=-o*l,t[2]=_-p*c,t[6]=v+g*c,t[10]=a*l}else if(e.order==="YXZ"){const p=l*u,g=l*d,v=c*u,_=c*d;t[0]=p+_*o,t[4]=v*o-g,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=g*o-v,t[6]=_+p*o,t[10]=a*l}else if(e.order==="ZXY"){const p=l*u,g=l*d,v=c*u,_=c*d;t[0]=p-_*o,t[4]=-a*d,t[8]=v+g*o,t[1]=g+v*o,t[5]=a*u,t[9]=_-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const p=a*u,g=a*d,v=o*u,_=o*d;t[0]=l*u,t[4]=v*c-g,t[8]=p*c+_,t[1]=l*d,t[5]=_*c+p,t[9]=g*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const p=a*l,g=a*c,v=o*l,_=o*c;t[0]=l*u,t[4]=_-p*d,t[8]=v*d+g,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=g*d+v,t[10]=p-_*d}else if(e.order==="XZY"){const p=a*l,g=a*c,v=o*l,_=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=p*d+_,t[5]=a*u,t[9]=g*d-v,t[2]=v*d-g,t[6]=o*u,t[10]=_*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(H_,e,V_)}lookAt(e,t,i){const r=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),ji.crossVectors(i,En),ji.lengthSq()===0&&(Math.abs(i.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),ji.crossVectors(i,En)),ji.normalize(),Oa.crossVectors(En,ji),r[0]=ji.x,r[4]=Oa.x,r[8]=En.x,r[1]=ji.y,r[5]=Oa.y,r[9]=En.y,r[2]=ji.z,r[6]=Oa.z,r[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],p=i[9],g=i[13],v=i[2],_=i[6],m=i[10],f=i[14],E=i[3],w=i[7],y=i[11],k=i[15],U=r[0],C=r[4],A=r[8],M=r[12],b=r[1],L=r[5],q=r[9],B=r[13],O=r[2],F=r[6],X=r[10],j=r[14],z=r[3],ae=r[7],re=r[11],W=r[15];return s[0]=a*U+o*b+l*O+c*z,s[4]=a*C+o*L+l*F+c*ae,s[8]=a*A+o*q+l*X+c*re,s[12]=a*M+o*B+l*j+c*W,s[1]=u*U+d*b+p*O+g*z,s[5]=u*C+d*L+p*F+g*ae,s[9]=u*A+d*q+p*X+g*re,s[13]=u*M+d*B+p*j+g*W,s[2]=v*U+_*b+m*O+f*z,s[6]=v*C+_*L+m*F+f*ae,s[10]=v*A+_*q+m*X+f*re,s[14]=v*M+_*B+m*j+f*W,s[3]=E*U+w*b+y*O+k*z,s[7]=E*C+w*L+y*F+k*ae,s[11]=E*A+w*q+y*X+k*re,s[15]=E*M+w*B+y*j+k*W,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],p=e[10],g=e[14],v=e[3],_=e[7],m=e[11],f=e[15];return v*(+s*l*d-r*c*d-s*o*p+i*c*p+r*o*g-i*l*g)+_*(+t*l*g-t*c*p+s*a*p-r*a*g+r*c*u-s*l*u)+m*(+t*c*d-t*o*g-s*a*d+i*a*g+s*o*u-i*c*u)+f*(-r*o*u-t*l*d+t*o*p+r*a*d-i*a*p+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],p=e[10],g=e[11],v=e[12],_=e[13],m=e[14],f=e[15],E=d*m*c-_*p*c+_*l*g-o*m*g-d*l*f+o*p*f,w=v*p*c-u*m*c-v*l*g+a*m*g+u*l*f-a*p*f,y=u*_*c-v*d*c+v*o*g-a*_*g-u*o*f+a*d*f,k=v*d*l-u*_*l-v*o*p+a*_*p+u*o*m-a*d*m,U=t*E+i*w+r*y+s*k;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/U;return e[0]=E*C,e[1]=(_*p*s-d*m*s-_*r*g+i*m*g+d*r*f-i*p*f)*C,e[2]=(o*m*s-_*l*s+_*r*c-i*m*c-o*r*f+i*l*f)*C,e[3]=(d*l*s-o*p*s-d*r*c+i*p*c+o*r*g-i*l*g)*C,e[4]=w*C,e[5]=(u*m*s-v*p*s+v*r*g-t*m*g-u*r*f+t*p*f)*C,e[6]=(v*l*s-a*m*s-v*r*c+t*m*c+a*r*f-t*l*f)*C,e[7]=(a*p*s-u*l*s+u*r*c-t*p*c-a*r*g+t*l*g)*C,e[8]=y*C,e[9]=(v*d*s-u*_*s-v*i*g+t*_*g+u*i*f-t*d*f)*C,e[10]=(a*_*s-v*o*s+v*i*c-t*_*c-a*i*f+t*o*f)*C,e[11]=(u*o*s-a*d*s-u*i*c+t*d*c+a*i*g-t*o*g)*C,e[12]=k*C,e[13]=(u*_*r-v*d*r+v*i*p-t*_*p-u*i*m+t*d*m)*C,e[14]=(v*o*r-a*_*r-v*i*l+t*_*l+a*i*m-t*o*m)*C,e[15]=(a*d*r-u*o*r+u*i*l-t*d*l-a*i*p+t*o*p)*C,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,d=o+o,p=s*c,g=s*u,v=s*d,_=a*u,m=a*d,f=o*d,E=l*c,w=l*u,y=l*d,k=i.x,U=i.y,C=i.z;return r[0]=(1-(_+f))*k,r[1]=(g+y)*k,r[2]=(v-w)*k,r[3]=0,r[4]=(g-y)*U,r[5]=(1-(p+f))*U,r[6]=(m+E)*U,r[7]=0,r[8]=(v+w)*C,r[9]=(m-E)*C,r[10]=(1-(p+_))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=qr.set(r[0],r[1],r[2]).length();const a=qr.set(r[4],r[5],r[6]).length(),o=qr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Qn.copy(this);const c=1/s,u=1/a,d=1/o;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=u,Qn.elements[5]*=u,Qn.elements[6]*=u,Qn.elements[8]*=d,Qn.elements[9]*=d,Qn.elements[10]*=d,t.setFromRotationMatrix(Qn),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=Ui){const l=this.elements,c=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r);let g,v;if(o===Ui)g=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===Uo)g=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Ui){const l=this.elements,c=1/(t-e),u=1/(i-r),d=1/(a-s),p=(t+e)*c,g=(i+r)*u;let v,_;if(o===Ui)v=(a+s)*d,_=-2*d;else if(o===Uo)v=s*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-g,l[2]=0,l[6]=0,l[10]=_,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const qr=new G,Qn=new Ut,H_=new G(0,0,0),V_=new G(1,1,1),ji=new G,Oa=new G,En=new G,Bd=new Ut,Hd=new kr;class Oi{constructor(e=0,t=0,i=0,r=Oi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],d=r[2],p=r[6],g=r[10];switch(t){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Qt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,g),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Bd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hd.setFromEuler(this),this.setFromQuaternion(Hd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Oi.DEFAULT_ORDER="XYZ";class Hu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let G_=0;const Vd=new G,Yr=new kr,Ti=new Ut,za=new G,qs=new G,W_=new G,X_=new kr,Gd=new G(1,0,0),Wd=new G(0,1,0),Xd=new G(0,0,1),jd={type:"added"},j_={type:"removed"},Kr={type:"childadded",child:null},wl={type:"childremoved",child:null};class yn extends Fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:G_++}),this.uuid=zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yn.DEFAULT_UP.clone();const e=new G,t=new Oi,i=new kr,r=new G(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ut},normalMatrix:{value:new nt}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=yn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Yr.setFromAxisAngle(e,t),this.quaternion.multiply(Yr),this}rotateOnWorldAxis(e,t){return Yr.setFromAxisAngle(e,t),this.quaternion.premultiply(Yr),this}rotateX(e){return this.rotateOnAxis(Gd,e)}rotateY(e){return this.rotateOnAxis(Wd,e)}rotateZ(e){return this.rotateOnAxis(Xd,e)}translateOnAxis(e,t){return Vd.copy(e).applyQuaternion(this.quaternion),this.position.add(Vd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gd,e)}translateY(e){return this.translateOnAxis(Wd,e)}translateZ(e){return this.translateOnAxis(Xd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?za.copy(e):za.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(qs,za,this.up):Ti.lookAt(za,qs,this.up),this.quaternion.setFromRotationMatrix(Ti),r&&(Ti.extractRotation(r.matrixWorld),Yr.setFromRotationMatrix(Ti),this.quaternion.premultiply(Yr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jd),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(j_),wl.child=e,this.dispatchEvent(wl),wl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jd),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,e,W_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,X_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),p=a(e.skeletons),g=a(e.animations),v=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),p.length>0&&(i.skeletons=p),g.length>0&&(i.animations=g),v.length>0&&(i.nodes=v)}return i.object=r,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}yn.DEFAULT_UP=new G(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ei=new G,Ai=new G,El=new G,Ri=new G,Zr=new G,Jr=new G,$d=new G,Tl=new G,Al=new G,Rl=new G,Cl=new Ft,Pl=new Ft,Dl=new Ft;class Gn{constructor(e=new G,t=new G,i=new G){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ei.subVectors(e,t),r.cross(ei);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){ei.subVectors(r,t),Ai.subVectors(i,t),El.subVectors(e,t);const a=ei.dot(ei),o=ei.dot(Ai),l=ei.dot(El),c=Ai.dot(Ai),u=Ai.dot(El),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;const p=1/d,g=(c*l-o*u)*p,v=(a*u-o*l)*p;return s.set(1-g-v,v,g)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ri.x),l.addScaledVector(a,Ri.y),l.addScaledVector(o,Ri.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return Cl.setScalar(0),Pl.setScalar(0),Dl.setScalar(0),Cl.fromBufferAttribute(e,t),Pl.fromBufferAttribute(e,i),Dl.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Cl,s.x),a.addScaledVector(Pl,s.y),a.addScaledVector(Dl,s.z),a}static isFrontFacing(e,t,i,r){return ei.subVectors(i,t),Ai.subVectors(e,t),ei.cross(Ai).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),ei.cross(Ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Gn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Gn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Gn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Gn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Gn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;Zr.subVectors(r,i),Jr.subVectors(s,i),Tl.subVectors(e,i);const l=Zr.dot(Tl),c=Jr.dot(Tl);if(l<=0&&c<=0)return t.copy(i);Al.subVectors(e,r);const u=Zr.dot(Al),d=Jr.dot(Al);if(u>=0&&d<=u)return t.copy(r);const p=l*d-u*c;if(p<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(Zr,a);Rl.subVectors(e,s);const g=Zr.dot(Rl),v=Jr.dot(Rl);if(v>=0&&g<=v)return t.copy(s);const _=g*c-l*v;if(_<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(i).addScaledVector(Jr,o);const m=u*v-g*d;if(m<=0&&d-u>=0&&g-v>=0)return $d.subVectors(s,r),o=(d-u)/(d-u+(g-v)),t.copy(r).addScaledVector($d,o);const f=1/(m+_+p);return a=_*f,o=p*f,t.copy(i).addScaledVector(Zr,a).addScaledVector(Jr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Dp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},Ba={h:0,s:0,l:0};function Ll(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ut{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,ht.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=ht.workingColorSpace){if(e=Bu(e,1),t=Qt(t,0,1),i=Qt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Ll(a,s,e+1/3),this.g=Ll(a,s,e),this.b=Ll(a,s,e-1/3)}return ht.toWorkingColorSpace(this,r),this}setStyle(e,t=Pn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pn){const i=Dp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ni(e.r),this.g=Ni(e.g),this.b=Ni(e.b),this}copyLinearToSRGB(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pn){return ht.fromWorkingColorSpace(Jt.copy(this),e),Math.round(Qt(Jt.r*255,0,255))*65536+Math.round(Qt(Jt.g*255,0,255))*256+Math.round(Qt(Jt.b*255,0,255))}getHexString(e=Pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.fromWorkingColorSpace(Jt.copy(this),t);const i=Jt.r,r=Jt.g,s=Jt.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ht.workingColorSpace){return ht.fromWorkingColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=Pn){ht.fromWorkingColorSpace(Jt.copy(this),e);const t=Jt.r,i=Jt.g,r=Jt.b;return e!==Pn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL($i),this.setHSL($i.h+e,$i.s+t,$i.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL($i),e.getHSL(Ba);const i=sa($i.h,Ba.h,t),r=sa($i.s,Ba.s,t),s=sa($i.l,Ba.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Jt=new ut;ut.NAMES=Dp;let $_=0;class Sa extends Fr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$_++}),this.uuid=zs(),this.name="",this.blending=_s,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vc,this.blendDst=_c,this.blendEquation=br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gr,this.stencilZFail=Gr,this.stencilZPass=Gr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(i.blending=this.blending),this.side!==ki&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==vc&&(i.blendSrc=this.blendSrc),this.blendDst!==_c&&(i.blendDst=this.blendDst),this.blendEquation!==br&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Gr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Gr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Vu extends Sa{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=mp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ot=new G,Ha=new it;class fn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Dd,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ha.fromBufferAttribute(this,t),Ha.applyMatrix3(e),this.setXY(t,Ha.x,Ha.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ss(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=rn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ss(t,this.array)),t}setX(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ss(t,this.array)),t}setY(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ss(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ss(t,this.array)),t}setW(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),i=rn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),i=rn(i,this.array),r=rn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),i=rn(i,this.array),r=rn(r,this.array),s=rn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Dd&&(e.usage=this.usage),e}}class Lp extends fn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Up extends fn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Yn extends fn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let q_=0;const On=new Ut,Ul=new yn,Qr=new G,Tn=new pi,Ys=new pi,Xt=new G;class Sn extends Fr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:q_++}),this.uuid=zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rp(e)?Up:Lp)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new nt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,i){return On.makeTranslation(e,t,i),this.applyMatrix4(On),this}scale(e,t,i){return On.makeScale(e,t,i),this.applyMatrix4(On),this}lookAt(e){return Ul.lookAt(e),Ul.updateMatrix(),this.applyMatrix4(Ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qr).negate(),this.translate(Qr.x,Qr.y,Qr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Yn(i,3))}else{for(let i=0,r=t.count;i<r;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Tn.setFromBufferAttribute(s),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const i=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Ys.setFromBufferAttribute(o),this.morphTargetsRelative?(Xt.addVectors(Tn.min,Ys.min),Tn.expandByPoint(Xt),Xt.addVectors(Tn.max,Ys.max),Tn.expandByPoint(Xt)):(Tn.expandByPoint(Ys.min),Tn.expandByPoint(Ys.max))}Tn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Xt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Xt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Xt.fromBufferAttribute(o,c),l&&(Qr.fromBufferAttribute(e,c),Xt.add(Qr)),r=Math.max(r,i.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<i.count;A++)o[A]=new G,l[A]=new G;const c=new G,u=new G,d=new G,p=new it,g=new it,v=new it,_=new G,m=new G;function f(A,M,b){c.fromBufferAttribute(i,A),u.fromBufferAttribute(i,M),d.fromBufferAttribute(i,b),p.fromBufferAttribute(s,A),g.fromBufferAttribute(s,M),v.fromBufferAttribute(s,b),u.sub(c),d.sub(c),g.sub(p),v.sub(p);const L=1/(g.x*v.y-v.x*g.y);isFinite(L)&&(_.copy(u).multiplyScalar(v.y).addScaledVector(d,-g.y).multiplyScalar(L),m.copy(d).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(L),o[A].add(_),o[M].add(_),o[b].add(_),l[A].add(m),l[M].add(m),l[b].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let A=0,M=E.length;A<M;++A){const b=E[A],L=b.start,q=b.count;for(let B=L,O=L+q;B<O;B+=3)f(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const w=new G,y=new G,k=new G,U=new G;function C(A){k.fromBufferAttribute(r,A),U.copy(k);const M=o[A];w.copy(M),w.sub(k.multiplyScalar(k.dot(M))).normalize(),y.crossVectors(U,M);const L=y.dot(l[A])<0?-1:1;a.setXYZW(A,w.x,w.y,w.z,L)}for(let A=0,M=E.length;A<M;++A){const b=E[A],L=b.start,q=b.count;for(let B=L,O=L+q;B<O;B+=3)C(e.getX(B+0)),C(e.getX(B+1)),C(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new fn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,g=i.count;p<g;p++)i.setXYZ(p,0,0,0);const r=new G,s=new G,a=new G,o=new G,l=new G,c=new G,u=new G,d=new G;if(e)for(let p=0,g=e.count;p<g;p+=3){const v=e.getX(p+0),_=e.getX(p+1),m=e.getX(p+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,g=t.count;p<g;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,p=new c.constructor(l.length*u);let g=0,v=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?g=l[_]*o.data.stride+o.offset:g=l[_]*u;for(let f=0;f<u;f++)p[v++]=c[g++]}return new fn(p,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Sn,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,d=c.length;u<d;u++){const p=c[u],g=e(p,i);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,p=c.length;d<p;d++){const g=c[d];u.push(g.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],d=s[c];for(let p=0,g=d.length;p<g;p++)u.push(d[p].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const qd=new Ut,fr=new nl,Va=new tl,Yd=new G,Ga=new G,Wa=new G,Xa=new G,Il=new G,ja=new G,Kd=new G,$a=new G;class Bt extends yn{constructor(e=new Sn,t=new Vu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){ja.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],d=s[l];u!==0&&(Il.fromBufferAttribute(d,e),a?ja.addScaledVector(Il,u):ja.addScaledVector(Il.sub(t),u))}t.add(ja)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Va.copy(i.boundingSphere),Va.applyMatrix4(s),fr.copy(e.ray).recast(e.near),!(Va.containsPoint(fr.origin)===!1&&(fr.intersectSphere(Va,Yd)===null||fr.origin.distanceToSquared(Yd)>(e.far-e.near)**2))&&(qd.copy(s).invert(),fr.copy(e.ray).applyMatrix4(qd),!(i.boundingBox!==null&&fr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,fr)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,p=s.groups,g=s.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,_=p.length;v<_;v++){const m=p[v],f=a[m.materialIndex],E=Math.max(m.start,g.start),w=Math.min(o.count,Math.min(m.start+m.count,g.start+g.count));for(let y=E,k=w;y<k;y+=3){const U=o.getX(y),C=o.getX(y+1),A=o.getX(y+2);r=qa(this,f,e,i,c,u,d,U,C,A),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const v=Math.max(0,g.start),_=Math.min(o.count,g.start+g.count);for(let m=v,f=_;m<f;m+=3){const E=o.getX(m),w=o.getX(m+1),y=o.getX(m+2);r=qa(this,a,e,i,c,u,d,E,w,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,_=p.length;v<_;v++){const m=p[v],f=a[m.materialIndex],E=Math.max(m.start,g.start),w=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let y=E,k=w;y<k;y+=3){const U=y,C=y+1,A=y+2;r=qa(this,f,e,i,c,u,d,U,C,A),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const v=Math.max(0,g.start),_=Math.min(l.count,g.start+g.count);for(let m=v,f=_;m<f;m+=3){const E=m,w=m+1,y=m+2;r=qa(this,a,e,i,c,u,d,E,w,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Y_(n,e,t,i,r,s,a,o){let l;if(e.side===dn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===ki,o),l===null)return null;$a.copy(o),$a.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo($a);return c<t.near||c>t.far?null:{distance:c,point:$a.clone(),object:n}}function qa(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,Ga),n.getVertexPosition(l,Wa),n.getVertexPosition(c,Xa);const u=Y_(n,e,t,i,Ga,Wa,Xa,Kd);if(u){const d=new G;Gn.getBarycoord(Kd,Ga,Wa,Xa,d),r&&(u.uv=Gn.getInterpolatedAttribute(r,o,l,c,d,new it)),s&&(u.uv1=Gn.getInterpolatedAttribute(s,o,l,c,d,new it)),a&&(u.normal=Gn.getInterpolatedAttribute(a,o,l,c,d,new G),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const p={a:o,b:l,c,normal:new G,materialIndex:0};Gn.getNormal(Ga,Wa,Xa,p.normal),u.face=p,u.barycoord=d}return u}class Ln extends Sn{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],d=[];let p=0,g=0;v("z","y","x",-1,-1,i,t,e,a,s,0),v("z","y","x",1,-1,i,t,-e,a,s,1),v("x","z","y",1,1,e,i,t,r,a,2),v("x","z","y",1,-1,e,i,-t,r,a,3),v("x","y","z",1,-1,e,t,i,r,s,4),v("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Yn(c,3)),this.setAttribute("normal",new Yn(u,3)),this.setAttribute("uv",new Yn(d,2));function v(_,m,f,E,w,y,k,U,C,A,M){const b=y/C,L=k/A,q=y/2,B=k/2,O=U/2,F=C+1,X=A+1;let j=0,z=0;const ae=new G;for(let re=0;re<X;re++){const W=re*L-B;for(let te=0;te<F;te++){const Me=te*b-q;ae[_]=Me*E,ae[m]=W*w,ae[f]=O,c.push(ae.x,ae.y,ae.z),ae[_]=0,ae[m]=0,ae[f]=U>0?1:-1,u.push(ae.x,ae.y,ae.z),d.push(te/C),d.push(1-re/A),j+=1}}for(let re=0;re<A;re++)for(let W=0;W<C;W++){const te=p+W+F*re,Me=p+W+F*(re+1),Y=p+(W+1)+F*(re+1),se=p+(W+1)+F*re;l.push(te,Me,se),l.push(Me,Y,se),z+=6}o.addGroup(g,z,M),g+=z,p+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ln(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Us(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function sn(n){const e={};for(let t=0;t<n.length;t++){const i=Us(n[t]);for(const r in i)e[r]=i[r]}return e}function K_(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ip(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}const Z_={clone:Us,merge:sn};var J_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Q_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $n extends Sa{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=J_,this.fragmentShader=Q_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Us(e.uniforms),this.uniformsGroups=K_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Np extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=Ui}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const qi=new G,Zd=new it,Jd=new it;class bn extends Np{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=va*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(bs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return va*2*Math.atan(Math.tan(bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qi.x,qi.y).multiplyScalar(-e/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qi.x,qi.y).multiplyScalar(-e/qi.z)}getViewSize(e,t){return this.getViewBounds(e,Zd,Jd),t.subVectors(Jd,Zd)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(bs*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const es=-90,ts=1;class e0 extends yn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new bn(es,ts,e,t);r.layers=this.layers,this.add(r);const s=new bn(es,ts,e,t);s.layers=this.layers,this.add(s);const a=new bn(es,ts,e,t);a.layers=this.layers,this.add(a);const o=new bn(es,ts,e,t);o.layers=this.layers,this.add(o);const l=new bn(es,ts,e,t);l.layers=this.layers,this.add(l);const c=new bn(es,ts,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Ui)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Uo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(d,p,g),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class kp extends hn{constructor(e,t,i,r,s,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Cs,super(e,t,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class t0 extends _i{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new kp(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:mi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ln(5,5,5),s=new $n({name:"CubemapFromEquirect",uniforms:Us(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:dn,blending:rr});s.uniforms.tEquirect.value=t;const a=new Bt(r,s),o=t.minFilter;return t.minFilter===Cr&&(t.minFilter=mi),new e0(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}const Nl=new G,n0=new G,i0=new nt;class di{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Nl.subVectors(i,t).cross(n0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Nl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||i0.getNormalMatrix(e),r=this.coplanarPoint(Nl).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const pr=new tl,Ya=new G;class Gu{constructor(e=new di,t=new di,i=new di,r=new di,s=new di,a=new di){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ui){const i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],u=r[5],d=r[6],p=r[7],g=r[8],v=r[9],_=r[10],m=r[11],f=r[12],E=r[13],w=r[14],y=r[15];if(i[0].setComponents(l-s,p-c,m-g,y-f).normalize(),i[1].setComponents(l+s,p+c,m+g,y+f).normalize(),i[2].setComponents(l+a,p+u,m+v,y+E).normalize(),i[3].setComponents(l-a,p-u,m-v,y-E).normalize(),i[4].setComponents(l-o,p-d,m-_,y-w).normalize(),t===Ui)i[5].setComponents(l+o,p+d,m+_,y+w).normalize();else if(t===Uo)i[5].setComponents(o,d,_,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pr)}intersectsSprite(e){return pr.center.set(0,0,0),pr.radius=.7071067811865476,pr.applyMatrix4(e.matrixWorld),this.intersectsSphere(pr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Ya.x=r.normal.x>0?e.max.x:e.min.x,Ya.y=r.normal.y>0?e.max.y:e.min.y,Ya.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ya)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Fp(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function r0(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,d=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,u),o.onUploadCallback();let g;if(c instanceof Float32Array)g=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?g=n.HALF_FLOAT:g=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=n.SHORT;else if(c instanceof Uint32Array)g=n.UNSIGNED_INT;else if(c instanceof Int32Array)g=n.INT;else if(c instanceof Int8Array)g=n.BYTE;else if(c instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const u=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,u);else{d.sort((g,v)=>g.start-v.start);let p=0;for(let g=1;g<d.length;g++){const v=d[p],_=d[g];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++p,d[p]=_)}d.length=p+1;for(let g=0,v=d.length;g<v;g++){const _=d[g];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}class wa extends Sn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,d=e/o,p=t/l,g=[],v=[],_=[],m=[];for(let f=0;f<u;f++){const E=f*p-a;for(let w=0;w<c;w++){const y=w*d-s;v.push(y,-E,0),_.push(0,0,1),m.push(w/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let E=0;E<o;E++){const w=E+c*f,y=E+c*(f+1),k=E+1+c*(f+1),U=E+1+c*f;g.push(w,y,U),g.push(y,k,U)}this.setIndex(g),this.setAttribute("position",new Yn(v,3)),this.setAttribute("normal",new Yn(_,3)),this.setAttribute("uv",new Yn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wa(e.width,e.height,e.widthSegments,e.heightSegments)}}var s0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,a0=`#ifdef USE_ALPHAHASH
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
#endif`,o0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,l0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,u0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,d0=`#ifdef USE_AOMAP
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
#endif`,h0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,f0=`#ifdef USE_BATCHING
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
#endif`,p0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,m0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,g0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_0=`#ifdef USE_IRIDESCENCE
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
#endif`,x0=`#ifdef USE_BUMPMAP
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
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,w0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,E0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,T0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,A0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,R0=`#define PI 3.141592653589793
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
} // validated`,C0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,P0=`vec3 transformedNormal = objectNormal;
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
#endif`,D0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,U0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,I0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,N0="gl_FragColor = linearToOutputTexel( gl_FragColor );",k0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,F0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,z0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,H0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,G0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,W0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,j0=`#ifdef USE_GRADIENTMAP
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
}`,$0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,q0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,K0=`uniform bool receiveShadow;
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
#endif`,Z0=`#ifdef USE_ENVMAP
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
#endif`,J0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ex=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nx=`PhysicalMaterial material;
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
#endif`,ix=`struct PhysicalMaterial {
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
}`,rx=`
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
#endif`,sx=`#if defined( RE_IndirectDiffuse )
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
#endif`,ax=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ox=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ux=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,px=`#if defined( USE_POINTS_UV )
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
#endif`,mx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_x=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bx=`#ifdef USE_MORPHTARGETS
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
#endif`,Mx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ax=`#ifdef USE_NORMALMAP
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
#endif`,Rx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Px=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ux=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ix=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ox=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gx=`float getShadowMask() {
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
}`,Wx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xx=`#ifdef USE_SKINNING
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
#endif`,jx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$x=`#ifdef USE_SKINNING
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
#endif`,qx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jx=`#ifdef USE_TRANSMISSION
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
#endif`,Qx=`#ifdef USE_TRANSMISSION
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
#endif`,eb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ib=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const rb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sb=`uniform sampler2D t2D;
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
}`,ab=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ob=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ub=`#include <common>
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
}`,db=`#if DEPTH_PACKING == 3200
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
}`,hb=`#define DISTANCE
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
}`,fb=`#define DISTANCE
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
}`,pb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gb=`uniform float scale;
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
}`,vb=`uniform vec3 diffuse;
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
}`,_b=`#include <common>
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
}`,xb=`uniform vec3 diffuse;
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
}`,bb=`#define LAMBERT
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
}`,Mb=`#define LAMBERT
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
}`,yb=`#define MATCAP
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
}`,Sb=`#define MATCAP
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
}`,wb=`#define NORMAL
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
}`,Eb=`#define NORMAL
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
}`,Tb=`#define PHONG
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
}`,Ab=`#define PHONG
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
}`,Rb=`#define STANDARD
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
}`,Cb=`#define STANDARD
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
}`,Pb=`#define TOON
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
}`,Db=`#define TOON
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
}`,Lb=`uniform float size;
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
}`,Ub=`uniform vec3 diffuse;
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
}`,Ib=`#include <common>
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
}`,Nb=`uniform vec3 color;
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
}`,kb=`uniform float rotation;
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
}`,Fb=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:s0,alphahash_pars_fragment:a0,alphamap_fragment:o0,alphamap_pars_fragment:l0,alphatest_fragment:c0,alphatest_pars_fragment:u0,aomap_fragment:d0,aomap_pars_fragment:h0,batching_pars_vertex:f0,batching_vertex:p0,begin_vertex:m0,beginnormal_vertex:g0,bsdfs:v0,iridescence_fragment:_0,bumpmap_pars_fragment:x0,clipping_planes_fragment:b0,clipping_planes_pars_fragment:M0,clipping_planes_pars_vertex:y0,clipping_planes_vertex:S0,color_fragment:w0,color_pars_fragment:E0,color_pars_vertex:T0,color_vertex:A0,common:R0,cube_uv_reflection_fragment:C0,defaultnormal_vertex:P0,displacementmap_pars_vertex:D0,displacementmap_vertex:L0,emissivemap_fragment:U0,emissivemap_pars_fragment:I0,colorspace_fragment:N0,colorspace_pars_fragment:k0,envmap_fragment:F0,envmap_common_pars_fragment:O0,envmap_pars_fragment:z0,envmap_pars_vertex:B0,envmap_physical_pars_fragment:Z0,envmap_vertex:H0,fog_vertex:V0,fog_pars_vertex:G0,fog_fragment:W0,fog_pars_fragment:X0,gradientmap_pars_fragment:j0,lightmap_pars_fragment:$0,lights_lambert_fragment:q0,lights_lambert_pars_fragment:Y0,lights_pars_begin:K0,lights_toon_fragment:J0,lights_toon_pars_fragment:Q0,lights_phong_fragment:ex,lights_phong_pars_fragment:tx,lights_physical_fragment:nx,lights_physical_pars_fragment:ix,lights_fragment_begin:rx,lights_fragment_maps:sx,lights_fragment_end:ax,logdepthbuf_fragment:ox,logdepthbuf_pars_fragment:lx,logdepthbuf_pars_vertex:cx,logdepthbuf_vertex:ux,map_fragment:dx,map_pars_fragment:hx,map_particle_fragment:fx,map_particle_pars_fragment:px,metalnessmap_fragment:mx,metalnessmap_pars_fragment:gx,morphinstance_vertex:vx,morphcolor_vertex:_x,morphnormal_vertex:xx,morphtarget_pars_vertex:bx,morphtarget_vertex:Mx,normal_fragment_begin:yx,normal_fragment_maps:Sx,normal_pars_fragment:wx,normal_pars_vertex:Ex,normal_vertex:Tx,normalmap_pars_fragment:Ax,clearcoat_normal_fragment_begin:Rx,clearcoat_normal_fragment_maps:Cx,clearcoat_pars_fragment:Px,iridescence_pars_fragment:Dx,opaque_fragment:Lx,packing:Ux,premultiplied_alpha_fragment:Ix,project_vertex:Nx,dithering_fragment:kx,dithering_pars_fragment:Fx,roughnessmap_fragment:Ox,roughnessmap_pars_fragment:zx,shadowmap_pars_fragment:Bx,shadowmap_pars_vertex:Hx,shadowmap_vertex:Vx,shadowmask_pars_fragment:Gx,skinbase_vertex:Wx,skinning_pars_vertex:Xx,skinning_vertex:jx,skinnormal_vertex:$x,specularmap_fragment:qx,specularmap_pars_fragment:Yx,tonemapping_fragment:Kx,tonemapping_pars_fragment:Zx,transmission_fragment:Jx,transmission_pars_fragment:Qx,uv_pars_fragment:eb,uv_pars_vertex:tb,uv_vertex:nb,worldpos_vertex:ib,background_vert:rb,background_frag:sb,backgroundCube_vert:ab,backgroundCube_frag:ob,cube_vert:lb,cube_frag:cb,depth_vert:ub,depth_frag:db,distanceRGBA_vert:hb,distanceRGBA_frag:fb,equirect_vert:pb,equirect_frag:mb,linedashed_vert:gb,linedashed_frag:vb,meshbasic_vert:_b,meshbasic_frag:xb,meshlambert_vert:bb,meshlambert_frag:Mb,meshmatcap_vert:yb,meshmatcap_frag:Sb,meshnormal_vert:wb,meshnormal_frag:Eb,meshphong_vert:Tb,meshphong_frag:Ab,meshphysical_vert:Rb,meshphysical_frag:Cb,meshtoon_vert:Pb,meshtoon_frag:Db,points_vert:Lb,points_frag:Ub,shadow_vert:Ib,shadow_frag:Nb,sprite_vert:kb,sprite_frag:Fb},De={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},hi={basic:{uniforms:sn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:sn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new ut(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:sn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:sn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:sn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new ut(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:sn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:sn([De.points,De.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:sn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:sn([De.common,De.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:sn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:sn([De.sprite,De.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:sn([De.common,De.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:sn([De.lights,De.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};hi.physical={uniforms:sn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};const Ka={r:0,b:0,g:0},mr=new Oi,Ob=new Ut;function zb(n,e,t,i,r,s,a){const o=new ut(0);let l=s===!0?0:1,c,u,d=null,p=0,g=null;function v(E){let w=E.isScene===!0?E.background:null;return w&&w.isTexture&&(w=(E.backgroundBlurriness>0?t:e).get(w)),w}function _(E){let w=!1;const y=v(E);y===null?f(o,l):y&&y.isColor&&(f(y,1),w=!0);const k=n.xr.getEnvironmentBlendMode();k==="additive"?i.buffers.color.setClear(0,0,0,1,a):k==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(E,w){const y=v(w);y&&(y.isCubeTexture||y.mapping===Qo)?(u===void 0&&(u=new Bt(new Ln(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:Us(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(k,U,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),mr.copy(w.backgroundRotation),mr.x*=-1,mr.y*=-1,mr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(mr.y*=-1,mr.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Ob.makeRotationFromEuler(mr)),u.material.toneMapped=ht.getTransfer(y.colorSpace)!==wt,(d!==y||p!==y.version||g!==n.toneMapping)&&(u.material.needsUpdate=!0,d=y,p=y.version,g=n.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Bt(new wa(2,2),new $n({name:"BackgroundMaterial",uniforms:Us(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=ht.getTransfer(y.colorSpace)!==wt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||p!==y.version||g!==n.toneMapping)&&(c.material.needsUpdate=!0,d=y,p=y.version,g=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function f(E,w){E.getRGB(Ka,Ip(n)),i.buffers.color.setClear(Ka.r,Ka.g,Ka.b,w,a)}return{getClearColor:function(){return o},setClearColor:function(E,w=1){o.set(E),l=w,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,f(o,l)},render:_,addToRenderList:m}}function Bb(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=p(null);let s=r,a=!1;function o(b,L,q,B,O){let F=!1;const X=d(B,q,L);s!==X&&(s=X,c(s.object)),F=g(b,B,q,O),F&&v(b,B,q,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,y(b,L,q,B),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function d(b,L,q){const B=q.wireframe===!0;let O=i[b.id];O===void 0&&(O={},i[b.id]=O);let F=O[L.id];F===void 0&&(F={},O[L.id]=F);let X=F[B];return X===void 0&&(X=p(l()),F[B]=X),X}function p(b){const L=[],q=[],B=[];for(let O=0;O<t;O++)L[O]=0,q[O]=0,B[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:q,attributeDivisors:B,object:b,attributes:{},index:null}}function g(b,L,q,B){const O=s.attributes,F=L.attributes;let X=0;const j=q.getAttributes();for(const z in j)if(j[z].location>=0){const re=O[z];let W=F[z];if(W===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(W=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(W=b.instanceColor)),re===void 0||re.attribute!==W||W&&re.data!==W.data)return!0;X++}return s.attributesNum!==X||s.index!==B}function v(b,L,q,B){const O={},F=L.attributes;let X=0;const j=q.getAttributes();for(const z in j)if(j[z].location>=0){let re=F[z];re===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(re=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(re=b.instanceColor));const W={};W.attribute=re,re&&re.data&&(W.data=re.data),O[z]=W,X++}s.attributes=O,s.attributesNum=X,s.index=B}function _(){const b=s.newAttributes;for(let L=0,q=b.length;L<q;L++)b[L]=0}function m(b){f(b,0)}function f(b,L){const q=s.newAttributes,B=s.enabledAttributes,O=s.attributeDivisors;q[b]=1,B[b]===0&&(n.enableVertexAttribArray(b),B[b]=1),O[b]!==L&&(n.vertexAttribDivisor(b,L),O[b]=L)}function E(){const b=s.newAttributes,L=s.enabledAttributes;for(let q=0,B=L.length;q<B;q++)L[q]!==b[q]&&(n.disableVertexAttribArray(q),L[q]=0)}function w(b,L,q,B,O,F,X){X===!0?n.vertexAttribIPointer(b,L,q,O,F):n.vertexAttribPointer(b,L,q,B,O,F)}function y(b,L,q,B){_();const O=B.attributes,F=q.getAttributes(),X=L.defaultAttributeValues;for(const j in F){const z=F[j];if(z.location>=0){let ae=O[j];if(ae===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(ae=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(ae=b.instanceColor)),ae!==void 0){const re=ae.normalized,W=ae.itemSize,te=e.get(ae);if(te===void 0)continue;const Me=te.buffer,Y=te.type,se=te.bytesPerElement,_e=Y===n.INT||Y===n.UNSIGNED_INT||ae.gpuType===Uu;if(ae.isInterleavedBufferAttribute){const ce=ae.data,ye=ce.stride,Pe=ae.offset;if(ce.isInstancedInterleavedBuffer){for(let he=0;he<z.locationSize;he++)f(z.location+he,ce.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let he=0;he<z.locationSize;he++)m(z.location+he);n.bindBuffer(n.ARRAY_BUFFER,Me);for(let he=0;he<z.locationSize;he++)w(z.location+he,W/z.locationSize,Y,re,ye*se,(Pe+W/z.locationSize*he)*se,_e)}else{if(ae.isInstancedBufferAttribute){for(let ce=0;ce<z.locationSize;ce++)f(z.location+ce,ae.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let ce=0;ce<z.locationSize;ce++)m(z.location+ce);n.bindBuffer(n.ARRAY_BUFFER,Me);for(let ce=0;ce<z.locationSize;ce++)w(z.location+ce,W/z.locationSize,Y,re,W*se,W/z.locationSize*ce*se,_e)}}else if(X!==void 0){const re=X[j];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(z.location,re);break;case 3:n.vertexAttrib3fv(z.location,re);break;case 4:n.vertexAttrib4fv(z.location,re);break;default:n.vertexAttrib1fv(z.location,re)}}}}E()}function k(){A();for(const b in i){const L=i[b];for(const q in L){const B=L[q];for(const O in B)u(B[O].object),delete B[O];delete L[q]}delete i[b]}}function U(b){if(i[b.id]===void 0)return;const L=i[b.id];for(const q in L){const B=L[q];for(const O in B)u(B[O].object),delete B[O];delete L[q]}delete i[b.id]}function C(b){for(const L in i){const q=i[L];if(q[b.id]===void 0)continue;const B=q[b.id];for(const O in B)u(B[O].object),delete B[O];delete q[b.id]}}function A(){M(),a=!0,s!==r&&(s=r,c(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:A,resetDefaultState:M,dispose:k,releaseStatesOfGeometry:U,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:E}}function Hb(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function a(c,u,d){d!==0&&(n.drawArraysInstanced(i,c,u,d),t.update(u,i,d))}function o(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let g=0;for(let v=0;v<d;v++)g+=u[v];t.update(g,i,1)}function l(c,u,d,p){if(d===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let v=0;v<c.length;v++)a(c[v],u[v],p[v]);else{g.multiDrawArraysInstancedWEBGL(i,c,0,u,0,p,0,d);let v=0;for(let _=0;_<d;_++)v+=u[_]*p[_];t.update(v,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Vb(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(C){return!(C!==jn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const A=C===Nr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Fi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==ri&&!A)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),k=v>0,U=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:p,maxTextures:g,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:E,maxVaryings:w,maxFragmentUniforms:y,vertexTextures:k,maxSamples:U}}function Gb(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new di,o=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){const g=d.length!==0||p||i!==0||r;return r=p,i=d.length,g},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,p){t=u(d,p,0)},this.setState=function(d,p,g){const v=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,f=n.get(d);if(!r||v===null||v.length===0||s&&!m)s?u(null):c();else{const E=s?0:i,w=E*4;let y=f.clippingState||null;l.value=y,y=u(v,p,w,g);for(let k=0;k!==w;++k)y[k]=t[k];f.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,p,g,v){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=l.value,v!==!0||m===null){const f=g+_*4,E=p.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<f)&&(m=new Float32Array(f));for(let w=0,y=g;w!==_;++w,y+=4)a.copy(d[w]).applyMatrix4(E,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Wb(n){let e=new WeakMap;function t(a,o){return o===Tc?a.mapping=Cs:o===Ac&&(a.mapping=Ps),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Tc||o===Ac)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new t0(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class Op extends Np{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const cs=4,Qd=[.125,.215,.35,.446,.526,.582],Mr=20,kl=new Op,eh=new ut;let Fl=null,Ol=0,zl=0,Bl=!1;const _r=(1+Math.sqrt(5))/2,ns=1/_r,th=[new G(-_r,ns,0),new G(_r,ns,0),new G(-ns,0,_r),new G(ns,0,_r),new G(0,_r,-ns),new G(0,_r,ns),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)];class nh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Fl=this._renderer.getRenderTarget(),Ol=this._renderer.getActiveCubeFace(),zl=this._renderer.getActiveMipmapLevel(),Bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Fl,Ol,zl),this._renderer.xr.enabled=Bl,e.scissorTest=!1,Za(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Cs||e.mapping===Ps?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Fl=this._renderer.getRenderTarget(),Ol=this._renderer.getActiveCubeFace(),zl=this._renderer.getActiveMipmapLevel(),Bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:mi,minFilter:mi,generateMipmaps:!1,type:Nr,format:jn,colorSpace:Os,depthBuffer:!1},r=ih(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ih(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xb(s)),this._blurMaterial=jb(s,e,t)}return r}_compileMaterial(e){const t=new Bt(this._lodPlanes[0],e);this._renderer.compile(t,kl)}_sceneToCubeUV(e,t,i,r){const o=new bn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(eh),u.toneMapping=sr,u.autoClear=!1;const g=new Vu({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),v=new Bt(new Ln,g);let _=!1;const m=e.background;m?m.isColor&&(g.color.copy(m),e.background=null,_=!0):(g.color.copy(eh),_=!0);for(let f=0;f<6;f++){const E=f%3;E===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):E===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));const w=this._cubeSize;Za(r,E*w,f>2?w:0,w,w),u.setRenderTarget(r),_&&u.render(v,o),u.render(e,o)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Cs||e.mapping===Ps;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=sh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rh());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Bt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;Za(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,kl)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=th[(r-s-1)%th.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new Bt(this._lodPlanes[r],c),p=c.uniforms,g=this._sizeLods[i]-1,v=isFinite(s)?Math.PI/(2*g):2*Math.PI/(2*Mr-1),_=s/v,m=isFinite(s)?1+Math.floor(u*_):Mr;m>Mr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Mr}`);const f=[];let E=0;for(let C=0;C<Mr;++C){const A=C/_,M=Math.exp(-A*A/2);f.push(M),C===0?E+=M:C<m&&(E+=2*M)}for(let C=0;C<f.length;C++)f[C]=f[C]/E;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=f,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:w}=this;p.dTheta.value=v,p.mipInt.value=w-i;const y=this._sizeLods[r],k=3*y*(r>w-cs?r-w+cs:0),U=4*(this._cubeSize-y);Za(t,k,U,3*y,2*y),l.setRenderTarget(t),l.render(d,kl)}}function Xb(n){const e=[],t=[],i=[];let r=n;const s=n-cs+1+Qd.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let l=1/o;a>n-cs?l=Qd[a-n+cs-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,d=1+c,p=[u,u,d,u,d,d,u,u,d,d,u,d],g=6,v=6,_=3,m=2,f=1,E=new Float32Array(_*v*g),w=new Float32Array(m*v*g),y=new Float32Array(f*v*g);for(let U=0;U<g;U++){const C=U%3*2/3-1,A=U>2?0:-1,M=[C,A,0,C+2/3,A,0,C+2/3,A+1,0,C,A,0,C+2/3,A+1,0,C,A+1,0];E.set(M,_*v*U),w.set(p,m*v*U);const b=[U,U,U,U,U,U];y.set(b,f*v*U)}const k=new Sn;k.setAttribute("position",new fn(E,_)),k.setAttribute("uv",new fn(w,m)),k.setAttribute("faceIndex",new fn(y,f)),e.push(k),r>cs&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function ih(n,e,t){const i=new _i(n,e,t);return i.texture.mapping=Qo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Za(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function jb(n,e,t){const i=new Float32Array(Mr),r=new G(0,1,0);return new $n({name:"SphericalGaussianBlur",defines:{n:Mr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Wu(),fragmentShader:`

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
		`,blending:rr,depthTest:!1,depthWrite:!1})}function rh(){return new $n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wu(),fragmentShader:`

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
		`,blending:rr,depthTest:!1,depthWrite:!1})}function sh(){return new $n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rr,depthTest:!1,depthWrite:!1})}function Wu(){return`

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
	`}function $b(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Tc||l===Ac,u=l===Cs||l===Ps;if(c||u){let d=e.get(o);const p=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new nh(n)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const g=o.image;return c&&g&&g.height>0||u&&g&&r(g)?(t===null&&(t=new nh(n)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function r(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function qb(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&ta("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Yb(n,e,t,i){const r={},s=new WeakMap;function a(d){const p=d.target;p.index!==null&&e.remove(p.index);for(const v in p.attributes)e.remove(p.attributes[v]);for(const v in p.morphAttributes){const _=p.morphAttributes[v];for(let m=0,f=_.length;m<f;m++)e.remove(_[m])}p.removeEventListener("dispose",a),delete r[p.id];const g=s.get(p);g&&(e.remove(g),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(d,p){return r[p.id]===!0||(p.addEventListener("dispose",a),r[p.id]=!0,t.memory.geometries++),p}function l(d){const p=d.attributes;for(const v in p)e.update(p[v],n.ARRAY_BUFFER);const g=d.morphAttributes;for(const v in g){const _=g[v];for(let m=0,f=_.length;m<f;m++)e.update(_[m],n.ARRAY_BUFFER)}}function c(d){const p=[],g=d.index,v=d.attributes.position;let _=0;if(g!==null){const E=g.array;_=g.version;for(let w=0,y=E.length;w<y;w+=3){const k=E[w+0],U=E[w+1],C=E[w+2];p.push(k,U,U,C,C,k)}}else if(v!==void 0){const E=v.array;_=v.version;for(let w=0,y=E.length/3-1;w<y;w+=3){const k=w+0,U=w+1,C=w+2;p.push(k,U,U,C,C,k)}}else return;const m=new(Rp(p)?Up:Lp)(p,1);m.version=_;const f=s.get(d);f&&e.remove(f),s.set(d,m)}function u(d){const p=s.get(d);if(p){const g=d.index;g!==null&&p.version<g.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function Kb(n,e,t){let i;function r(p){i=p}let s,a;function o(p){s=p.type,a=p.bytesPerElement}function l(p,g){n.drawElements(i,g,s,p*a),t.update(g,i,1)}function c(p,g,v){v!==0&&(n.drawElementsInstanced(i,g,s,p*a,v),t.update(g,i,v))}function u(p,g,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,s,p,0,v);let m=0;for(let f=0;f<v;f++)m+=g[f];t.update(m,i,1)}function d(p,g,v,_){if(v===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<p.length;f++)c(p[f]/a,g[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(i,g,0,s,p,0,_,0,v);let f=0;for(let E=0;E<v;E++)f+=g[E]*_[E];t.update(f,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Zb(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Jb(n,e,t){const i=new WeakMap,r=new Ft;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let p=i.get(o);if(p===void 0||p.count!==d){let b=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",b)};var g=b;p!==void 0&&p.texture.dispose();const v=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],E=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let y=0;v===!0&&(y=1),_===!0&&(y=2),m===!0&&(y=3);let k=o.attributes.position.count*y,U=1;k>e.maxTextureSize&&(U=Math.ceil(k/e.maxTextureSize),k=e.maxTextureSize);const C=new Float32Array(k*U*4*d),A=new Pp(C,k,U,d);A.type=ri,A.needsUpdate=!0;const M=y*4;for(let L=0;L<d;L++){const q=f[L],B=E[L],O=w[L],F=k*U*4*L;for(let X=0;X<q.count;X++){const j=X*M;v===!0&&(r.fromBufferAttribute(q,X),C[F+j+0]=r.x,C[F+j+1]=r.y,C[F+j+2]=r.z,C[F+j+3]=0),_===!0&&(r.fromBufferAttribute(B,X),C[F+j+4]=r.x,C[F+j+5]=r.y,C[F+j+6]=r.z,C[F+j+7]=0),m===!0&&(r.fromBufferAttribute(O,X),C[F+j+8]=r.x,C[F+j+9]=r.y,C[F+j+10]=r.z,C[F+j+11]=O.itemSize===4?r.w:1)}}p={count:d,texture:A,size:new it(k,U)},i.set(o,p),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let v=0;for(let m=0;m<c.length;m++)v+=c[m];const _=o.morphTargetsRelative?1:1-v;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:s}}function Qb(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return d}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}class Xu extends hn{constructor(e,t,i,r,s,a,o,l,c,u=xs){if(u!==xs&&u!==Ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===xs&&(i=cr),i===void 0&&u===Ls&&(i=Ds),super(null,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:nn,this.minFilter=l!==void 0?l:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const zp=new hn,ah=new Xu(1,1),Bp=new Pp,Hp=new z_,Vp=new kp,oh=[],lh=[],ch=new Float32Array(16),uh=new Float32Array(9),dh=new Float32Array(4);function Bs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=oh[r];if(s===void 0&&(s=new Float32Array(r),oh[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Gt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function il(n,e){let t=lh[e];t===void 0&&(t=new Int32Array(e),lh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function eM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function tM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2fv(this.addr,e),Wt(t,e)}}function nM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;n.uniform3fv(this.addr,e),Wt(t,e)}}function iM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4fv(this.addr,e),Wt(t,e)}}function rM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,i))return;dh.set(i),n.uniformMatrix2fv(this.addr,!1,dh),Wt(t,i)}}function sM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,i))return;uh.set(i),n.uniformMatrix3fv(this.addr,!1,uh),Wt(t,i)}}function aM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,i))return;ch.set(i),n.uniformMatrix4fv(this.addr,!1,ch),Wt(t,i)}}function oM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function lM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2iv(this.addr,e),Wt(t,e)}}function cM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;n.uniform3iv(this.addr,e),Wt(t,e)}}function uM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4iv(this.addr,e),Wt(t,e)}}function dM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function hM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2uiv(this.addr,e),Wt(t,e)}}function fM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;n.uniform3uiv(this.addr,e),Wt(t,e)}}function pM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4uiv(this.addr,e),Wt(t,e)}}function mM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(ah.compareFunction=Tp,s=ah):s=zp,t.setTexture2D(e||s,r)}function gM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Hp,r)}function vM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Vp,r)}function _M(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Bp,r)}function xM(n){switch(n){case 5126:return eM;case 35664:return tM;case 35665:return nM;case 35666:return iM;case 35674:return rM;case 35675:return sM;case 35676:return aM;case 5124:case 35670:return oM;case 35667:case 35671:return lM;case 35668:case 35672:return cM;case 35669:case 35673:return uM;case 5125:return dM;case 36294:return hM;case 36295:return fM;case 36296:return pM;case 35678:case 36198:case 36298:case 36306:case 35682:return mM;case 35679:case 36299:case 36307:return gM;case 35680:case 36300:case 36308:case 36293:return vM;case 36289:case 36303:case 36311:case 36292:return _M}}function bM(n,e){n.uniform1fv(this.addr,e)}function MM(n,e){const t=Bs(e,this.size,2);n.uniform2fv(this.addr,t)}function yM(n,e){const t=Bs(e,this.size,3);n.uniform3fv(this.addr,t)}function SM(n,e){const t=Bs(e,this.size,4);n.uniform4fv(this.addr,t)}function wM(n,e){const t=Bs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function EM(n,e){const t=Bs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function TM(n,e){const t=Bs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function AM(n,e){n.uniform1iv(this.addr,e)}function RM(n,e){n.uniform2iv(this.addr,e)}function CM(n,e){n.uniform3iv(this.addr,e)}function PM(n,e){n.uniform4iv(this.addr,e)}function DM(n,e){n.uniform1uiv(this.addr,e)}function LM(n,e){n.uniform2uiv(this.addr,e)}function UM(n,e){n.uniform3uiv(this.addr,e)}function IM(n,e){n.uniform4uiv(this.addr,e)}function NM(n,e,t){const i=this.cache,r=e.length,s=il(t,r);Gt(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||zp,s[a])}function kM(n,e,t){const i=this.cache,r=e.length,s=il(t,r);Gt(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Hp,s[a])}function FM(n,e,t){const i=this.cache,r=e.length,s=il(t,r);Gt(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Vp,s[a])}function OM(n,e,t){const i=this.cache,r=e.length,s=il(t,r);Gt(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Bp,s[a])}function zM(n){switch(n){case 5126:return bM;case 35664:return MM;case 35665:return yM;case 35666:return SM;case 35674:return wM;case 35675:return EM;case 35676:return TM;case 5124:case 35670:return AM;case 35667:case 35671:return RM;case 35668:case 35672:return CM;case 35669:case 35673:return PM;case 5125:return DM;case 36294:return LM;case 36295:return UM;case 36296:return IM;case 35678:case 36198:case 36298:case 36306:case 35682:return NM;case 35679:case 36299:case 36307:return kM;case 35680:case 36300:case 36308:case 36293:return FM;case 36289:case 36303:case 36311:case 36292:return OM}}class BM{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=xM(t.type)}}class HM{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zM(t.type)}}class VM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const Hl=/(\w+)(\])?(\[|\.)?/g;function hh(n,e){n.seq.push(e),n.map[e.id]=e}function GM(n,e,t){const i=n.name,r=i.length;for(Hl.lastIndex=0;;){const s=Hl.exec(i),a=Hl.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){hh(t,c===void 0?new BM(o,n,e):new HM(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new VM(o),hh(t,d)),t=d}}}class xo{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);GM(s,a,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function fh(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const WM=37297;let XM=0;function jM(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const ph=new nt;function $M(n){ht._getMatrix(ph,ht.workingColorSpace,n);const e=`mat3( ${ph.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(n)){case el:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function mh(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+jM(n.getShaderSource(e),a)}else return r}function qM(n,e){const t=$M(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function YM(n,e){let t;switch(e){case Kv:t="Linear";break;case Zv:t="Reinhard";break;case Jv:t="Cineon";break;case Qv:t="ACESFilmic";break;case t_:t="AgX";break;case n_:t="Neutral";break;case e_:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ja=new G;function KM(){ht.getLuminanceCoefficients(Ja);const n=Ja.x.toFixed(4),e=Ja.y.toFixed(4),t=Ja.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ZM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(na).join(`
`)}function JM(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function QM(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function na(n){return n!==""}function gh(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const ey=/^[ \t]*#include +<([\w\d./]+)>/gm;function nu(n){return n.replace(ey,ny)}const ty=new Map;function ny(n,e){let t=rt[e];if(t===void 0){const i=ty.get(e);if(i!==void 0)t=rt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return nu(t)}const iy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _h(n){return n.replace(iy,ry)}function ry(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function xh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function sy(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===pp?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Cv?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ci&&(e="SHADOWMAP_TYPE_VSM"),e}function ay(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Cs:case Ps:e="ENVMAP_TYPE_CUBE";break;case Qo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function oy(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ps:e="ENVMAP_MODE_REFRACTION";break}return e}function ly(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case mp:e="ENVMAP_BLENDING_MULTIPLY";break;case qv:e="ENVMAP_BLENDING_MIX";break;case Yv:e="ENVMAP_BLENDING_ADD";break}return e}function cy(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function uy(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=sy(t),c=ay(t),u=oy(t),d=ly(t),p=cy(t),g=ZM(t),v=JM(s),_=r.createProgram();let m,f,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(na).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(na).join(`
`),f.length>0&&(f+=`
`)):(m=[xh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(na).join(`
`),f=[xh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==sr?"#define TONE_MAPPING":"",t.toneMapping!==sr?rt.tonemapping_pars_fragment:"",t.toneMapping!==sr?YM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,qM("linearToOutputTexel",t.outputColorSpace),KM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(na).join(`
`)),a=nu(a),a=gh(a,t),a=vh(a,t),o=nu(o),o=gh(o,t),o=vh(o,t),a=_h(a),o=_h(o),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===ls?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ls?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const w=E+m+a,y=E+f+o,k=fh(r,r.VERTEX_SHADER,w),U=fh(r,r.FRAGMENT_SHADER,y);r.attachShader(_,k),r.attachShader(_,U),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function C(L){if(n.debug.checkShaderErrors){const q=r.getProgramInfoLog(_).trim(),B=r.getShaderInfoLog(k).trim(),O=r.getShaderInfoLog(U).trim();let F=!0,X=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,k,U);else{const j=mh(r,k,"vertex"),z=mh(r,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+q+`
`+j+`
`+z)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(B===""||O==="")&&(X=!1);X&&(L.diagnostics={runnable:F,programLog:q,vertexShader:{log:B,prefix:m},fragmentShader:{log:O,prefix:f}})}r.deleteShader(k),r.deleteShader(U),A=new xo(r,_),M=QM(r,_)}let A;this.getUniforms=function(){return A===void 0&&C(this),A};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(_,WM)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=XM++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=k,this.fragmentShader=U,this}let dy=0;class hy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new fy(e),t.set(e,i)),i}}class fy{constructor(e){this.id=dy++,this.code=e,this.usedTimes=0}}function py(n,e,t,i,r,s,a){const o=new Hu,l=new hy,c=new Set,u=[],d=r.logarithmicDepthBuffer,p=r.vertexTextures;let g=r.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,b,L,q,B){const O=q.fog,F=B.geometry,X=M.isMeshStandardMaterial?q.environment:null,j=(M.isMeshStandardMaterial?t:e).get(M.envMap||X),z=j&&j.mapping===Qo?j.image.height:null,ae=v[M.type];M.precision!==null&&(g=r.getMaxPrecision(M.precision),g!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",g,"instead."));const re=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,W=re!==void 0?re.length:0;let te=0;F.morphAttributes.position!==void 0&&(te=1),F.morphAttributes.normal!==void 0&&(te=2),F.morphAttributes.color!==void 0&&(te=3);let Me,Y,se,_e;if(ae){const be=hi[ae];Me=be.vertexShader,Y=be.fragmentShader}else Me=M.vertexShader,Y=M.fragmentShader,l.update(M),se=l.getVertexShaderID(M),_e=l.getFragmentShaderID(M);const ce=n.getRenderTarget(),ye=n.state.buffers.depth.getReversed(),Pe=B.isInstancedMesh===!0,he=B.isBatchedMesh===!0,Ee=!!M.map,Re=!!M.matcap,Be=!!j,N=!!M.aoMap,st=!!M.lightMap,He=!!M.bumpMap,je=!!M.normalMap,Fe=!!M.displacementMap,at=!!M.emissiveMap,ze=!!M.metalnessMap,D=!!M.roughnessMap,S=M.anisotropy>0,$=M.clearcoat>0,ue=M.dispersion>0,de=M.iridescence>0,ne=M.sheen>0,Ie=M.transmission>0,Ce=S&&!!M.anisotropyMap,oe=$&&!!M.clearcoatMap,Ve=$&&!!M.clearcoatNormalMap,ge=$&&!!M.clearcoatRoughnessMap,Le=de&&!!M.iridescenceMap,Ye=de&&!!M.iridescenceThicknessMap,$e=ne&&!!M.sheenColorMap,ke=ne&&!!M.sheenRoughnessMap,me=!!M.specularMap,Oe=!!M.specularColorMap,Ke=!!M.specularIntensityMap,I=Ie&&!!M.transmissionMap,we=Ie&&!!M.thicknessMap,K=!!M.gradientMap,ie=!!M.alphaMap,xe=M.alphaTest>0,Se=!!M.alphaHash,Ze=!!M.extensions;let mt=sr;M.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(mt=n.toneMapping);const yt={shaderID:ae,shaderType:M.type,shaderName:M.name,vertexShader:Me,fragmentShader:Y,defines:M.defines,customVertexShaderID:se,customFragmentShaderID:_e,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:g,batching:he,batchingColor:he&&B._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&B.instanceColor!==null,instancingMorph:Pe&&B.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ce===null?n.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Os,alphaToCoverage:!!M.alphaToCoverage,map:Ee,matcap:Re,envMap:Be,envMapMode:Be&&j.mapping,envMapCubeUVHeight:z,aoMap:N,lightMap:st,bumpMap:He,normalMap:je,displacementMap:p&&Fe,emissiveMap:at,normalMapObjectSpace:je&&M.normalMapType===o_,normalMapTangentSpace:je&&M.normalMapType===a_,metalnessMap:ze,roughnessMap:D,anisotropy:S,anisotropyMap:Ce,clearcoat:$,clearcoatMap:oe,clearcoatNormalMap:Ve,clearcoatRoughnessMap:ge,dispersion:ue,iridescence:de,iridescenceMap:Le,iridescenceThicknessMap:Ye,sheen:ne,sheenColorMap:$e,sheenRoughnessMap:ke,specularMap:me,specularColorMap:Oe,specularIntensityMap:Ke,transmission:Ie,transmissionMap:I,thicknessMap:we,gradientMap:K,opaque:M.transparent===!1&&M.blending===_s&&M.alphaToCoverage===!1,alphaMap:ie,alphaTest:xe,alphaHash:Se,combine:M.combine,mapUv:Ee&&_(M.map.channel),aoMapUv:N&&_(M.aoMap.channel),lightMapUv:st&&_(M.lightMap.channel),bumpMapUv:He&&_(M.bumpMap.channel),normalMapUv:je&&_(M.normalMap.channel),displacementMapUv:Fe&&_(M.displacementMap.channel),emissiveMapUv:at&&_(M.emissiveMap.channel),metalnessMapUv:ze&&_(M.metalnessMap.channel),roughnessMapUv:D&&_(M.roughnessMap.channel),anisotropyMapUv:Ce&&_(M.anisotropyMap.channel),clearcoatMapUv:oe&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Ve&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ye&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:$e&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:ke&&_(M.sheenRoughnessMap.channel),specularMapUv:me&&_(M.specularMap.channel),specularColorMapUv:Oe&&_(M.specularColorMap.channel),specularIntensityMapUv:Ke&&_(M.specularIntensityMap.channel),transmissionMapUv:I&&_(M.transmissionMap.channel),thicknessMapUv:we&&_(M.thicknessMap.channel),alphaMapUv:ie&&_(M.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(je||S),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!F.attributes.uv&&(Ee||ie),fog:!!O,useFog:M.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:ye,skinning:B.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:te,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:mt,decodeVideoTexture:Ee&&M.map.isVideoTexture===!0&&ht.getTransfer(M.map.colorSpace)===wt,decodeVideoTextureEmissive:at&&M.emissiveMap.isVideoTexture===!0&&ht.getTransfer(M.emissiveMap.colorSpace)===wt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ni,flipSided:M.side===dn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ze&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&M.extensions.multiDraw===!0||he)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return yt.vertexUv1s=c.has(1),yt.vertexUv2s=c.has(2),yt.vertexUv3s=c.has(3),c.clear(),yt}function f(M){const b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(const L in M.defines)b.push(L),b.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(E(b,M),w(b,M),b.push(n.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function E(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function w(M,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),M.push(o.mask)}function y(M){const b=v[M.type];let L;if(b){const q=hi[b];L=Z_.clone(q.uniforms)}else L=M.uniforms;return L}function k(M,b){let L;for(let q=0,B=u.length;q<B;q++){const O=u[q];if(O.cacheKey===b){L=O,++L.usedTimes;break}}return L===void 0&&(L=new uy(n,b,M,s),u.push(L)),L}function U(M){if(--M.usedTimes===0){const b=u.indexOf(M);u[b]=u[u.length-1],u.pop(),M.destroy()}}function C(M){l.remove(M)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:k,releaseProgram:U,releaseShaderCache:C,programs:u,dispose:A}}function my(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function gy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function bh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Mh(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(d,p,g,v,_,m){let f=n[e];return f===void 0?(f={id:d.id,object:d,geometry:p,material:g,groupOrder:v,renderOrder:d.renderOrder,z:_,group:m},n[e]=f):(f.id=d.id,f.object=d,f.geometry=p,f.material=g,f.groupOrder=v,f.renderOrder=d.renderOrder,f.z=_,f.group=m),e++,f}function o(d,p,g,v,_,m){const f=a(d,p,g,v,_,m);g.transmission>0?i.push(f):g.transparent===!0?r.push(f):t.push(f)}function l(d,p,g,v,_,m){const f=a(d,p,g,v,_,m);g.transmission>0?i.unshift(f):g.transparent===!0?r.unshift(f):t.unshift(f)}function c(d,p){t.length>1&&t.sort(d||gy),i.length>1&&i.sort(p||bh),r.length>1&&r.sort(p||bh)}function u(){for(let d=e,p=n.length;d<p;d++){const g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function vy(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new Mh,n.set(i,[a])):r>=s.length?(a=new Mh,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function _y(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new ut};break;case"SpotLight":t={position:new G,direction:new G,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new ut,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":t={color:new ut,position:new G,halfWidth:new G,halfHeight:new G};break}return n[e.id]=t,t}}}function xy(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let by=0;function My(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function yy(n){const e=new _y,t=xy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new G);const r=new G,s=new Ut,a=new Ut;function o(c){let u=0,d=0,p=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let g=0,v=0,_=0,m=0,f=0,E=0,w=0,y=0,k=0,U=0,C=0;c.sort(My);for(let M=0,b=c.length;M<b;M++){const L=c[M],q=L.color,B=L.intensity,O=L.distance,F=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=q.r*B,d+=q.g*B,p+=q.b*B;else if(L.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(L.sh.coefficients[X],B);C++}else if(L.isDirectionalLight){const X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const j=L.shadow,z=t.get(L);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,i.directionalShadow[g]=z,i.directionalShadowMap[g]=F,i.directionalShadowMatrix[g]=L.shadow.matrix,E++}i.directional[g]=X,g++}else if(L.isSpotLight){const X=e.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(q).multiplyScalar(B),X.distance=O,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,i.spot[_]=X;const j=L.shadow;if(L.map&&(i.spotLightMap[k]=L.map,k++,j.updateMatrices(L),L.castShadow&&U++),i.spotLightMatrix[_]=j.matrix,L.castShadow){const z=t.get(L);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,i.spotShadow[_]=z,i.spotShadowMap[_]=F,y++}_++}else if(L.isRectAreaLight){const X=e.get(L);X.color.copy(q).multiplyScalar(B),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=X,m++}else if(L.isPointLight){const X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){const j=L.shadow,z=t.get(L);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,z.shadowCameraNear=j.camera.near,z.shadowCameraFar=j.camera.far,i.pointShadow[v]=z,i.pointShadowMap[v]=F,i.pointShadowMatrix[v]=L.shadow.matrix,w++}i.point[v]=X,v++}else if(L.isHemisphereLight){const X=e.get(L);X.skyColor.copy(L.color).multiplyScalar(B),X.groundColor.copy(L.groundColor).multiplyScalar(B),i.hemi[f]=X,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=De.LTC_FLOAT_1,i.rectAreaLTC2=De.LTC_FLOAT_2):(i.rectAreaLTC1=De.LTC_HALF_1,i.rectAreaLTC2=De.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=p;const A=i.hash;(A.directionalLength!==g||A.pointLength!==v||A.spotLength!==_||A.rectAreaLength!==m||A.hemiLength!==f||A.numDirectionalShadows!==E||A.numPointShadows!==w||A.numSpotShadows!==y||A.numSpotMaps!==k||A.numLightProbes!==C)&&(i.directional.length=g,i.spot.length=_,i.rectArea.length=m,i.point.length=v,i.hemi.length=f,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=y+k-U,i.spotLightMap.length=k,i.numSpotLightShadowsWithMaps=U,i.numLightProbes=C,A.directionalLength=g,A.pointLength=v,A.spotLength=_,A.rectAreaLength=m,A.hemiLength=f,A.numDirectionalShadows=E,A.numPointShadows=w,A.numSpotShadows=y,A.numSpotMaps=k,A.numLightProbes=C,i.version=by++)}function l(c,u){let d=0,p=0,g=0,v=0,_=0;const m=u.matrixWorldInverse;for(let f=0,E=c.length;f<E;f++){const w=c[f];if(w.isDirectionalLight){const y=i.directional[d];y.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),d++}else if(w.isSpotLight){const y=i.spot[g];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),g++}else if(w.isRectAreaLight){const y=i.rectArea[v];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(m),a.identity(),s.copy(w.matrixWorld),s.premultiply(m),a.extractRotation(s),y.halfWidth.set(w.width*.5,0,0),y.halfHeight.set(0,w.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),v++}else if(w.isPointLight){const y=i.point[p];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(m),p++}else if(w.isHemisphereLight){const y=i.hemi[_];y.direction.setFromMatrixPosition(w.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:i}}function yh(n){const e=new yy(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Sy(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new yh(n),e.set(r,[o])):s>=a.length?(o=new yh(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}class wy extends Sa{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=r_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Ey extends Sa{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ty=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ay=`uniform sampler2D shadow_pass;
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
}`;function Ry(n,e,t){let i=new Gu;const r=new it,s=new it,a=new Ft,o=new wy({depthPacking:s_}),l=new Ey,c={},u=t.maxTextureSize,d={[ki]:dn,[dn]:ki,[ni]:ni},p=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:Ty,fragmentShader:Ay}),g=p.clone();g.defines.HORIZONTAL_PASS=1;const v=new Sn;v.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Bt(v,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pp;let f=this.type;this.render=function(U,C,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||U.length===0)return;const M=n.getRenderTarget(),b=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),q=n.state;q.setBlending(rr),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);const B=f!==Ci&&this.type===Ci,O=f===Ci&&this.type!==Ci;for(let F=0,X=U.length;F<X;F++){const j=U[F],z=j.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const ae=z.getFrameExtents();if(r.multiply(ae),s.copy(z.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ae.x),r.x=s.x*ae.x,z.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ae.y),r.y=s.y*ae.y,z.mapSize.y=s.y)),z.map===null||B===!0||O===!0){const W=this.type!==Ci?{minFilter:nn,magFilter:nn}:{};z.map!==null&&z.map.dispose(),z.map=new _i(r.x,r.y,W),z.map.texture.name=j.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();const re=z.getViewportCount();for(let W=0;W<re;W++){const te=z.getViewport(W);a.set(s.x*te.x,s.y*te.y,s.x*te.z,s.y*te.w),q.viewport(a),z.updateMatrices(j,W),i=z.getFrustum(),y(C,A,z.camera,j,this.type)}z.isPointLightShadow!==!0&&this.type===Ci&&E(z,A),z.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(M,b,L)};function E(U,C){const A=e.update(_);p.defines.VSM_SAMPLES!==U.blurSamples&&(p.defines.VSM_SAMPLES=U.blurSamples,g.defines.VSM_SAMPLES=U.blurSamples,p.needsUpdate=!0,g.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new _i(r.x,r.y)),p.uniforms.shadow_pass.value=U.map.texture,p.uniforms.resolution.value=U.mapSize,p.uniforms.radius.value=U.radius,n.setRenderTarget(U.mapPass),n.clear(),n.renderBufferDirect(C,null,A,p,_,null),g.uniforms.shadow_pass.value=U.mapPass.texture,g.uniforms.resolution.value=U.mapSize,g.uniforms.radius.value=U.radius,n.setRenderTarget(U.map),n.clear(),n.renderBufferDirect(C,null,A,g,_,null)}function w(U,C,A,M){let b=null;const L=A.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(L!==void 0)b=L;else if(b=A.isPointLight===!0?l:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const q=b.uuid,B=C.uuid;let O=c[q];O===void 0&&(O={},c[q]=O);let F=O[B];F===void 0&&(F=b.clone(),O[B]=F,C.addEventListener("dispose",k)),b=F}if(b.visible=C.visible,b.wireframe=C.wireframe,M===Ci?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:d[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const q=n.properties.get(b);q.light=A}return b}function y(U,C,A,M,b){if(U.visible===!1)return;if(U.layers.test(C.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&b===Ci)&&(!U.frustumCulled||i.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,U.matrixWorld);const B=e.update(U),O=U.material;if(Array.isArray(O)){const F=B.groups;for(let X=0,j=F.length;X<j;X++){const z=F[X],ae=O[z.materialIndex];if(ae&&ae.visible){const re=w(U,ae,M,b);U.onBeforeShadow(n,U,C,A,B,re,z),n.renderBufferDirect(A,null,B,re,U,z),U.onAfterShadow(n,U,C,A,B,re,z)}}}else if(O.visible){const F=w(U,O,M,b);U.onBeforeShadow(n,U,C,A,B,F,null),n.renderBufferDirect(A,null,B,F,U,null),U.onAfterShadow(n,U,C,A,B,F,null)}}const q=U.children;for(let B=0,O=q.length;B<O;B++)y(q[B],C,A,M,b)}function k(U){U.target.removeEventListener("dispose",k);for(const A in c){const M=c[A],b=U.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}const Cy={[xc]:bc,[Mc]:wc,[yc]:Ec,[Rs]:Sc,[bc]:xc,[wc]:Mc,[Ec]:yc,[Sc]:Rs};function Py(n,e){function t(){let I=!1;const we=new Ft;let K=null;const ie=new Ft(0,0,0,0);return{setMask:function(xe){K!==xe&&!I&&(n.colorMask(xe,xe,xe,xe),K=xe)},setLocked:function(xe){I=xe},setClear:function(xe,Se,Ze,mt,yt){yt===!0&&(xe*=mt,Se*=mt,Ze*=mt),we.set(xe,Se,Ze,mt),ie.equals(we)===!1&&(n.clearColor(xe,Se,Ze,mt),ie.copy(we))},reset:function(){I=!1,K=null,ie.set(-1,0,0,0)}}}function i(){let I=!1,we=!1,K=null,ie=null,xe=null;return{setReversed:function(Se){if(we!==Se){const Ze=e.get("EXT_clip_control");we?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT);const mt=xe;xe=null,this.setClear(mt)}we=Se},getReversed:function(){return we},setTest:function(Se){Se?ce(n.DEPTH_TEST):ye(n.DEPTH_TEST)},setMask:function(Se){K!==Se&&!I&&(n.depthMask(Se),K=Se)},setFunc:function(Se){if(we&&(Se=Cy[Se]),ie!==Se){switch(Se){case xc:n.depthFunc(n.NEVER);break;case bc:n.depthFunc(n.ALWAYS);break;case Mc:n.depthFunc(n.LESS);break;case Rs:n.depthFunc(n.LEQUAL);break;case yc:n.depthFunc(n.EQUAL);break;case Sc:n.depthFunc(n.GEQUAL);break;case wc:n.depthFunc(n.GREATER);break;case Ec:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ie=Se}},setLocked:function(Se){I=Se},setClear:function(Se){xe!==Se&&(we&&(Se=1-Se),n.clearDepth(Se),xe=Se)},reset:function(){I=!1,K=null,ie=null,xe=null,we=!1}}}function r(){let I=!1,we=null,K=null,ie=null,xe=null,Se=null,Ze=null,mt=null,yt=null;return{setTest:function(be){I||(be?ce(n.STENCIL_TEST):ye(n.STENCIL_TEST))},setMask:function(be){we!==be&&!I&&(n.stencilMask(be),we=be)},setFunc:function(be,St,bt){(K!==be||ie!==St||xe!==bt)&&(n.stencilFunc(be,St,bt),K=be,ie=St,xe=bt)},setOp:function(be,St,bt){(Se!==be||Ze!==St||mt!==bt)&&(n.stencilOp(be,St,bt),Se=be,Ze=St,mt=bt)},setLocked:function(be){I=be},setClear:function(be){yt!==be&&(n.clearStencil(be),yt=be)},reset:function(){I=!1,we=null,K=null,ie=null,xe=null,Se=null,Ze=null,mt=null,yt=null}}}const s=new t,a=new i,o=new r,l=new WeakMap,c=new WeakMap;let u={},d={},p=new WeakMap,g=[],v=null,_=!1,m=null,f=null,E=null,w=null,y=null,k=null,U=null,C=new ut(0,0,0),A=0,M=!1,b=null,L=null,q=null,B=null,O=null;const F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,j=0;const z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(z)[1]),X=j>=1):z.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),X=j>=2);let ae=null,re={};const W=n.getParameter(n.SCISSOR_BOX),te=n.getParameter(n.VIEWPORT),Me=new Ft().fromArray(W),Y=new Ft().fromArray(te);function se(I,we,K,ie){const xe=new Uint8Array(4),Se=n.createTexture();n.bindTexture(I,Se),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ze=0;Ze<K;Ze++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(we,0,n.RGBA,1,1,ie,0,n.RGBA,n.UNSIGNED_BYTE,xe):n.texImage2D(we+Ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xe);return Se}const _e={};_e[n.TEXTURE_2D]=se(n.TEXTURE_2D,n.TEXTURE_2D,1),_e[n.TEXTURE_CUBE_MAP]=se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[n.TEXTURE_2D_ARRAY]=se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),_e[n.TEXTURE_3D]=se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(n.DEPTH_TEST),a.setFunc(Rs),He(!1),je(Ad),ce(n.CULL_FACE),N(rr);function ce(I){u[I]!==!0&&(n.enable(I),u[I]=!0)}function ye(I){u[I]!==!1&&(n.disable(I),u[I]=!1)}function Pe(I,we){return d[I]!==we?(n.bindFramebuffer(I,we),d[I]=we,I===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=we),I===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=we),!0):!1}function he(I,we){let K=g,ie=!1;if(I){K=p.get(we),K===void 0&&(K=[],p.set(we,K));const xe=I.textures;if(K.length!==xe.length||K[0]!==n.COLOR_ATTACHMENT0){for(let Se=0,Ze=xe.length;Se<Ze;Se++)K[Se]=n.COLOR_ATTACHMENT0+Se;K.length=xe.length,ie=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,ie=!0);ie&&n.drawBuffers(K)}function Ee(I){return v!==I?(n.useProgram(I),v=I,!0):!1}const Re={[br]:n.FUNC_ADD,[Dv]:n.FUNC_SUBTRACT,[Lv]:n.FUNC_REVERSE_SUBTRACT};Re[Uv]=n.MIN,Re[Iv]=n.MAX;const Be={[Nv]:n.ZERO,[kv]:n.ONE,[Fv]:n.SRC_COLOR,[vc]:n.SRC_ALPHA,[Gv]:n.SRC_ALPHA_SATURATE,[Hv]:n.DST_COLOR,[zv]:n.DST_ALPHA,[Ov]:n.ONE_MINUS_SRC_COLOR,[_c]:n.ONE_MINUS_SRC_ALPHA,[Vv]:n.ONE_MINUS_DST_COLOR,[Bv]:n.ONE_MINUS_DST_ALPHA,[Wv]:n.CONSTANT_COLOR,[Xv]:n.ONE_MINUS_CONSTANT_COLOR,[jv]:n.CONSTANT_ALPHA,[$v]:n.ONE_MINUS_CONSTANT_ALPHA};function N(I,we,K,ie,xe,Se,Ze,mt,yt,be){if(I===rr){_===!0&&(ye(n.BLEND),_=!1);return}if(_===!1&&(ce(n.BLEND),_=!0),I!==Pv){if(I!==m||be!==M){if((f!==br||y!==br)&&(n.blendEquation(n.FUNC_ADD),f=br,y=br),be)switch(I){case _s:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gc:n.blendFunc(n.ONE,n.ONE);break;case Rd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Cd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case _s:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Rd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Cd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}E=null,w=null,k=null,U=null,C.set(0,0,0),A=0,m=I,M=be}return}xe=xe||we,Se=Se||K,Ze=Ze||ie,(we!==f||xe!==y)&&(n.blendEquationSeparate(Re[we],Re[xe]),f=we,y=xe),(K!==E||ie!==w||Se!==k||Ze!==U)&&(n.blendFuncSeparate(Be[K],Be[ie],Be[Se],Be[Ze]),E=K,w=ie,k=Se,U=Ze),(mt.equals(C)===!1||yt!==A)&&(n.blendColor(mt.r,mt.g,mt.b,yt),C.copy(mt),A=yt),m=I,M=!1}function st(I,we){I.side===ni?ye(n.CULL_FACE):ce(n.CULL_FACE);let K=I.side===dn;we&&(K=!K),He(K),I.blending===_s&&I.transparent===!1?N(rr):N(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);const ie=I.stencilWrite;o.setTest(ie),ie&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),at(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ce(n.SAMPLE_ALPHA_TO_COVERAGE):ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function He(I){b!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),b=I)}function je(I){I!==Av?(ce(n.CULL_FACE),I!==L&&(I===Ad?n.cullFace(n.BACK):I===Rv?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ye(n.CULL_FACE),L=I}function Fe(I){I!==q&&(X&&n.lineWidth(I),q=I)}function at(I,we,K){I?(ce(n.POLYGON_OFFSET_FILL),(B!==we||O!==K)&&(n.polygonOffset(we,K),B=we,O=K)):ye(n.POLYGON_OFFSET_FILL)}function ze(I){I?ce(n.SCISSOR_TEST):ye(n.SCISSOR_TEST)}function D(I){I===void 0&&(I=n.TEXTURE0+F-1),ae!==I&&(n.activeTexture(I),ae=I)}function S(I,we,K){K===void 0&&(ae===null?K=n.TEXTURE0+F-1:K=ae);let ie=re[K];ie===void 0&&(ie={type:void 0,texture:void 0},re[K]=ie),(ie.type!==I||ie.texture!==we)&&(ae!==K&&(n.activeTexture(K),ae=K),n.bindTexture(I,we||_e[I]),ie.type=I,ie.texture=we)}function $(){const I=re[ae];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ue(){try{n.compressedTexImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function de(){try{n.compressedTexImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ne(){try{n.texSubImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ie(){try{n.texSubImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ce(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function oe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ve(){try{n.texStorage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ge(){try{n.texStorage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Le(){try{n.texImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ye(){try{n.texImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function $e(I){Me.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),Me.copy(I))}function ke(I){Y.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),Y.copy(I))}function me(I,we){let K=c.get(we);K===void 0&&(K=new WeakMap,c.set(we,K));let ie=K.get(I);ie===void 0&&(ie=n.getUniformBlockIndex(we,I.name),K.set(I,ie))}function Oe(I,we){const ie=c.get(we).get(I);l.get(we)!==ie&&(n.uniformBlockBinding(we,ie,I.__bindingPointIndex),l.set(we,ie))}function Ke(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ae=null,re={},d={},p=new WeakMap,g=[],v=null,_=!1,m=null,f=null,E=null,w=null,y=null,k=null,U=null,C=new ut(0,0,0),A=0,M=!1,b=null,L=null,q=null,B=null,O=null,Me.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ce,disable:ye,bindFramebuffer:Pe,drawBuffers:he,useProgram:Ee,setBlending:N,setMaterial:st,setFlipSided:He,setCullFace:je,setLineWidth:Fe,setPolygonOffset:at,setScissorTest:ze,activeTexture:D,bindTexture:S,unbindTexture:$,compressedTexImage2D:ue,compressedTexImage3D:de,texImage2D:Le,texImage3D:Ye,updateUBOMapping:me,uniformBlockBinding:Oe,texStorage2D:Ve,texStorage3D:ge,texSubImage2D:ne,texSubImage3D:Ie,compressedTexSubImage2D:Ce,compressedTexSubImage3D:oe,scissor:$e,viewport:ke,reset:Ke}}function Sh(n,e,t,i){const r=Dy(i);switch(t){case bp:return n*e;case yp:return n*e;case Sp:return n*e*2;case ku:return n*e/r.components*r.byteLength;case Fu:return n*e/r.components*r.byteLength;case wp:return n*e*2/r.components*r.byteLength;case Ou:return n*e*2/r.components*r.byteLength;case Mp:return n*e*3/r.components*r.byteLength;case jn:return n*e*4/r.components*r.byteLength;case zu:return n*e*4/r.components*r.byteLength;case po:case mo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case go:case vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dc:case Uc:return Math.max(n,16)*Math.max(e,8)/4;case Pc:case Lc:return Math.max(n,8)*Math.max(e,8)/2;case Ic:case Nc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case kc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Oc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case zc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Wc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Xc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case jc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case $c:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case qc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Yc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Kc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case _o:case Zc:case Jc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ep:case Qc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case eu:case tu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dy(n){switch(n){case Fi:case vp:return{byteLength:1,components:1};case ga:case _p:case Nr:return{byteLength:2,components:1};case Iu:case Nu:return{byteLength:2,components:4};case cr:case Uu:case ri:return{byteLength:4,components:1};case xp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Ly(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,u=new WeakMap;let d;const p=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(D,S){return g?new OffscreenCanvas(D,S):Io("canvas")}function _(D,S,$){let ue=1;const de=ze(D);if((de.width>$||de.height>$)&&(ue=$/Math.max(de.width,de.height)),ue<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const ne=Math.floor(ue*de.width),Ie=Math.floor(ue*de.height);d===void 0&&(d=v(ne,Ie));const Ce=S?v(ne,Ie):d;return Ce.width=ne,Ce.height=Ie,Ce.getContext("2d").drawImage(D,0,0,ne,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+ne+"x"+Ie+")."),Ce}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),D;return D}function m(D){return D.generateMipmaps}function f(D){n.generateMipmap(D)}function E(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(D,S,$,ue,de=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ne=S;if(S===n.RED&&($===n.FLOAT&&(ne=n.R32F),$===n.HALF_FLOAT&&(ne=n.R16F),$===n.UNSIGNED_BYTE&&(ne=n.R8)),S===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(ne=n.R8UI),$===n.UNSIGNED_SHORT&&(ne=n.R16UI),$===n.UNSIGNED_INT&&(ne=n.R32UI),$===n.BYTE&&(ne=n.R8I),$===n.SHORT&&(ne=n.R16I),$===n.INT&&(ne=n.R32I)),S===n.RG&&($===n.FLOAT&&(ne=n.RG32F),$===n.HALF_FLOAT&&(ne=n.RG16F),$===n.UNSIGNED_BYTE&&(ne=n.RG8)),S===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(ne=n.RG8UI),$===n.UNSIGNED_SHORT&&(ne=n.RG16UI),$===n.UNSIGNED_INT&&(ne=n.RG32UI),$===n.BYTE&&(ne=n.RG8I),$===n.SHORT&&(ne=n.RG16I),$===n.INT&&(ne=n.RG32I)),S===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(ne=n.RGB8UI),$===n.UNSIGNED_SHORT&&(ne=n.RGB16UI),$===n.UNSIGNED_INT&&(ne=n.RGB32UI),$===n.BYTE&&(ne=n.RGB8I),$===n.SHORT&&(ne=n.RGB16I),$===n.INT&&(ne=n.RGB32I)),S===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(ne=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(ne=n.RGBA16UI),$===n.UNSIGNED_INT&&(ne=n.RGBA32UI),$===n.BYTE&&(ne=n.RGBA8I),$===n.SHORT&&(ne=n.RGBA16I),$===n.INT&&(ne=n.RGBA32I)),S===n.RGB&&$===n.UNSIGNED_INT_5_9_9_9_REV&&(ne=n.RGB9_E5),S===n.RGBA){const Ie=de?el:ht.getTransfer(ue);$===n.FLOAT&&(ne=n.RGBA32F),$===n.HALF_FLOAT&&(ne=n.RGBA16F),$===n.UNSIGNED_BYTE&&(ne=Ie===wt?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT_4_4_4_4&&(ne=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(ne=n.RGB5_A1)}return(ne===n.R16F||ne===n.R32F||ne===n.RG16F||ne===n.RG32F||ne===n.RGBA16F||ne===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function y(D,S){let $;return D?S===null||S===cr||S===Ds?$=n.DEPTH24_STENCIL8:S===ri?$=n.DEPTH32F_STENCIL8:S===ga&&($=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===cr||S===Ds?$=n.DEPTH_COMPONENT24:S===ri?$=n.DEPTH_COMPONENT32F:S===ga&&($=n.DEPTH_COMPONENT16),$}function k(D,S){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==nn&&D.minFilter!==mi?Math.log2(Math.max(S.width,S.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?S.mipmaps.length:1}function U(D){const S=D.target;S.removeEventListener("dispose",U),A(S),S.isVideoTexture&&u.delete(S)}function C(D){const S=D.target;S.removeEventListener("dispose",C),b(S)}function A(D){const S=i.get(D);if(S.__webglInit===void 0)return;const $=D.source,ue=p.get($);if(ue){const de=ue[S.__cacheKey];de.usedTimes--,de.usedTimes===0&&M(D),Object.keys(ue).length===0&&p.delete($)}i.remove(D)}function M(D){const S=i.get(D);n.deleteTexture(S.__webglTexture);const $=D.source,ue=p.get($);delete ue[S.__cacheKey],a.memory.textures--}function b(D){const S=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(S.__webglFramebuffer[ue]))for(let de=0;de<S.__webglFramebuffer[ue].length;de++)n.deleteFramebuffer(S.__webglFramebuffer[ue][de]);else n.deleteFramebuffer(S.__webglFramebuffer[ue]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[ue])}else{if(Array.isArray(S.__webglFramebuffer))for(let ue=0;ue<S.__webglFramebuffer.length;ue++)n.deleteFramebuffer(S.__webglFramebuffer[ue]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ue=0;ue<S.__webglColorRenderbuffer.length;ue++)S.__webglColorRenderbuffer[ue]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[ue]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const $=D.textures;for(let ue=0,de=$.length;ue<de;ue++){const ne=i.get($[ue]);ne.__webglTexture&&(n.deleteTexture(ne.__webglTexture),a.memory.textures--),i.remove($[ue])}i.remove(D)}let L=0;function q(){L=0}function B(){const D=L;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),L+=1,D}function O(D){const S=[];return S.push(D.wrapS),S.push(D.wrapT),S.push(D.wrapR||0),S.push(D.magFilter),S.push(D.minFilter),S.push(D.anisotropy),S.push(D.internalFormat),S.push(D.format),S.push(D.type),S.push(D.generateMipmaps),S.push(D.premultiplyAlpha),S.push(D.flipY),S.push(D.unpackAlignment),S.push(D.colorSpace),S.join()}function F(D,S){const $=i.get(D);if(D.isVideoTexture&&Fe(D),D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){const ue=D.image;if(ue===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y($,D,S);return}}t.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+S)}function X(D,S){const $=i.get(D);if(D.version>0&&$.__version!==D.version){Y($,D,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+S)}function j(D,S){const $=i.get(D);if(D.version>0&&$.__version!==D.version){Y($,D,S);return}t.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+S)}function z(D,S){const $=i.get(D);if(D.version>0&&$.__version!==D.version){se($,D,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+S)}const ae={[Rc]:n.REPEAT,[Rr]:n.CLAMP_TO_EDGE,[Cc]:n.MIRRORED_REPEAT},re={[nn]:n.NEAREST,[i_]:n.NEAREST_MIPMAP_NEAREST,[La]:n.NEAREST_MIPMAP_LINEAR,[mi]:n.LINEAR,[ml]:n.LINEAR_MIPMAP_NEAREST,[Cr]:n.LINEAR_MIPMAP_LINEAR},W={[l_]:n.NEVER,[p_]:n.ALWAYS,[c_]:n.LESS,[Tp]:n.LEQUAL,[u_]:n.EQUAL,[f_]:n.GEQUAL,[d_]:n.GREATER,[h_]:n.NOTEQUAL};function te(D,S){if(S.type===ri&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===mi||S.magFilter===ml||S.magFilter===La||S.magFilter===Cr||S.minFilter===mi||S.minFilter===ml||S.minFilter===La||S.minFilter===Cr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,ae[S.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,ae[S.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,ae[S.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,re[S.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,re[S.minFilter]),S.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,W[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===nn||S.minFilter!==La&&S.minFilter!==Cr||S.type===ri&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Me(D,S){let $=!1;D.__webglInit===void 0&&(D.__webglInit=!0,S.addEventListener("dispose",U));const ue=S.source;let de=p.get(ue);de===void 0&&(de={},p.set(ue,de));const ne=O(S);if(ne!==D.__cacheKey){de[ne]===void 0&&(de[ne]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,$=!0),de[ne].usedTimes++;const Ie=de[D.__cacheKey];Ie!==void 0&&(de[D.__cacheKey].usedTimes--,Ie.usedTimes===0&&M(S)),D.__cacheKey=ne,D.__webglTexture=de[ne].texture}return $}function Y(D,S,$){let ue=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ue=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ue=n.TEXTURE_3D);const de=Me(D,S),ne=S.source;t.bindTexture(ue,D.__webglTexture,n.TEXTURE0+$);const Ie=i.get(ne);if(ne.version!==Ie.__version||de===!0){t.activeTexture(n.TEXTURE0+$);const Ce=ht.getPrimaries(ht.workingColorSpace),oe=S.colorSpace===Zi?null:ht.getPrimaries(S.colorSpace),Ve=S.colorSpace===Zi||Ce===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let ge=_(S.image,!1,r.maxTextureSize);ge=at(S,ge);const Le=s.convert(S.format,S.colorSpace),Ye=s.convert(S.type);let $e=w(S.internalFormat,Le,Ye,S.colorSpace,S.isVideoTexture);te(ue,S);let ke;const me=S.mipmaps,Oe=S.isVideoTexture!==!0,Ke=Ie.__version===void 0||de===!0,I=ne.dataReady,we=k(S,ge);if(S.isDepthTexture)$e=y(S.format===Ls,S.type),Ke&&(Oe?t.texStorage2D(n.TEXTURE_2D,1,$e,ge.width,ge.height):t.texImage2D(n.TEXTURE_2D,0,$e,ge.width,ge.height,0,Le,Ye,null));else if(S.isDataTexture)if(me.length>0){Oe&&Ke&&t.texStorage2D(n.TEXTURE_2D,we,$e,me[0].width,me[0].height);for(let K=0,ie=me.length;K<ie;K++)ke=me[K],Oe?I&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,ke.width,ke.height,Le,Ye,ke.data):t.texImage2D(n.TEXTURE_2D,K,$e,ke.width,ke.height,0,Le,Ye,ke.data);S.generateMipmaps=!1}else Oe?(Ke&&t.texStorage2D(n.TEXTURE_2D,we,$e,ge.width,ge.height),I&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge.width,ge.height,Le,Ye,ge.data)):t.texImage2D(n.TEXTURE_2D,0,$e,ge.width,ge.height,0,Le,Ye,ge.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Oe&&Ke&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,$e,me[0].width,me[0].height,ge.depth);for(let K=0,ie=me.length;K<ie;K++)if(ke=me[K],S.format!==jn)if(Le!==null)if(Oe){if(I)if(S.layerUpdates.size>0){const xe=Sh(ke.width,ke.height,S.format,S.type);for(const Se of S.layerUpdates){const Ze=ke.data.subarray(Se*xe/ke.data.BYTES_PER_ELEMENT,(Se+1)*xe/ke.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,Se,ke.width,ke.height,1,Le,Ze)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,ke.width,ke.height,ge.depth,Le,ke.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,K,$e,ke.width,ke.height,ge.depth,0,ke.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Oe?I&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,ke.width,ke.height,ge.depth,Le,Ye,ke.data):t.texImage3D(n.TEXTURE_2D_ARRAY,K,$e,ke.width,ke.height,ge.depth,0,Le,Ye,ke.data)}else{Oe&&Ke&&t.texStorage2D(n.TEXTURE_2D,we,$e,me[0].width,me[0].height);for(let K=0,ie=me.length;K<ie;K++)ke=me[K],S.format!==jn?Le!==null?Oe?I&&t.compressedTexSubImage2D(n.TEXTURE_2D,K,0,0,ke.width,ke.height,Le,ke.data):t.compressedTexImage2D(n.TEXTURE_2D,K,$e,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?I&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,ke.width,ke.height,Le,Ye,ke.data):t.texImage2D(n.TEXTURE_2D,K,$e,ke.width,ke.height,0,Le,Ye,ke.data)}else if(S.isDataArrayTexture)if(Oe){if(Ke&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,$e,ge.width,ge.height,ge.depth),I)if(S.layerUpdates.size>0){const K=Sh(ge.width,ge.height,S.format,S.type);for(const ie of S.layerUpdates){const xe=ge.data.subarray(ie*K/ge.data.BYTES_PER_ELEMENT,(ie+1)*K/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ie,ge.width,ge.height,1,Le,Ye,xe)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Le,Ye,ge.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,$e,ge.width,ge.height,ge.depth,0,Le,Ye,ge.data);else if(S.isData3DTexture)Oe?(Ke&&t.texStorage3D(n.TEXTURE_3D,we,$e,ge.width,ge.height,ge.depth),I&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Le,Ye,ge.data)):t.texImage3D(n.TEXTURE_3D,0,$e,ge.width,ge.height,ge.depth,0,Le,Ye,ge.data);else if(S.isFramebufferTexture){if(Ke)if(Oe)t.texStorage2D(n.TEXTURE_2D,we,$e,ge.width,ge.height);else{let K=ge.width,ie=ge.height;for(let xe=0;xe<we;xe++)t.texImage2D(n.TEXTURE_2D,xe,$e,K,ie,0,Le,Ye,null),K>>=1,ie>>=1}}else if(me.length>0){if(Oe&&Ke){const K=ze(me[0]);t.texStorage2D(n.TEXTURE_2D,we,$e,K.width,K.height)}for(let K=0,ie=me.length;K<ie;K++)ke=me[K],Oe?I&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,Le,Ye,ke):t.texImage2D(n.TEXTURE_2D,K,$e,Le,Ye,ke);S.generateMipmaps=!1}else if(Oe){if(Ke){const K=ze(ge);t.texStorage2D(n.TEXTURE_2D,we,$e,K.width,K.height)}I&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Le,Ye,ge)}else t.texImage2D(n.TEXTURE_2D,0,$e,Le,Ye,ge);m(S)&&f(ue),Ie.__version=ne.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function se(D,S,$){if(S.image.length!==6)return;const ue=Me(D,S),de=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+$);const ne=i.get(de);if(de.version!==ne.__version||ue===!0){t.activeTexture(n.TEXTURE0+$);const Ie=ht.getPrimaries(ht.workingColorSpace),Ce=S.colorSpace===Zi?null:ht.getPrimaries(S.colorSpace),oe=S.colorSpace===Zi||Ie===Ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);const Ve=S.isCompressedTexture||S.image[0].isCompressedTexture,ge=S.image[0]&&S.image[0].isDataTexture,Le=[];for(let ie=0;ie<6;ie++)!Ve&&!ge?Le[ie]=_(S.image[ie],!0,r.maxCubemapSize):Le[ie]=ge?S.image[ie].image:S.image[ie],Le[ie]=at(S,Le[ie]);const Ye=Le[0],$e=s.convert(S.format,S.colorSpace),ke=s.convert(S.type),me=w(S.internalFormat,$e,ke,S.colorSpace),Oe=S.isVideoTexture!==!0,Ke=ne.__version===void 0||ue===!0,I=de.dataReady;let we=k(S,Ye);te(n.TEXTURE_CUBE_MAP,S);let K;if(Ve){Oe&&Ke&&t.texStorage2D(n.TEXTURE_CUBE_MAP,we,me,Ye.width,Ye.height);for(let ie=0;ie<6;ie++){K=Le[ie].mipmaps;for(let xe=0;xe<K.length;xe++){const Se=K[xe];S.format!==jn?$e!==null?Oe?I&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,xe,0,0,Se.width,Se.height,$e,Se.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,xe,me,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,xe,0,0,Se.width,Se.height,$e,ke,Se.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,xe,me,Se.width,Se.height,0,$e,ke,Se.data)}}}else{if(K=S.mipmaps,Oe&&Ke){K.length>0&&we++;const ie=ze(Le[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,we,me,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(ge){Oe?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Le[ie].width,Le[ie].height,$e,ke,Le[ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,me,Le[ie].width,Le[ie].height,0,$e,ke,Le[ie].data);for(let xe=0;xe<K.length;xe++){const Ze=K[xe].image[ie].image;Oe?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,xe+1,0,0,Ze.width,Ze.height,$e,ke,Ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,xe+1,me,Ze.width,Ze.height,0,$e,ke,Ze.data)}}else{Oe?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,$e,ke,Le[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,me,$e,ke,Le[ie]);for(let xe=0;xe<K.length;xe++){const Se=K[xe];Oe?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,xe+1,0,0,$e,ke,Se.image[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,xe+1,me,$e,ke,Se.image[ie])}}}m(S)&&f(n.TEXTURE_CUBE_MAP),ne.__version=de.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function _e(D,S,$,ue,de,ne){const Ie=s.convert($.format,$.colorSpace),Ce=s.convert($.type),oe=w($.internalFormat,Ie,Ce,$.colorSpace),Ve=i.get(S),ge=i.get($);if(ge.__renderTarget=S,!Ve.__hasExternalTextures){const Le=Math.max(1,S.width>>ne),Ye=Math.max(1,S.height>>ne);de===n.TEXTURE_3D||de===n.TEXTURE_2D_ARRAY?t.texImage3D(de,ne,oe,Le,Ye,S.depth,0,Ie,Ce,null):t.texImage2D(de,ne,oe,Le,Ye,0,Ie,Ce,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),je(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,de,ge.__webglTexture,0,He(S)):(de===n.TEXTURE_2D||de>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ue,de,ge.__webglTexture,ne),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(D,S,$){if(n.bindRenderbuffer(n.RENDERBUFFER,D),S.depthBuffer){const ue=S.depthTexture,de=ue&&ue.isDepthTexture?ue.type:null,ne=y(S.stencilBuffer,de),Ie=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=He(S);je(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ce,ne,S.width,S.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce,ne,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ne,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ie,n.RENDERBUFFER,D)}else{const ue=S.textures;for(let de=0;de<ue.length;de++){const ne=ue[de],Ie=s.convert(ne.format,ne.colorSpace),Ce=s.convert(ne.type),oe=w(ne.internalFormat,Ie,Ce,ne.colorSpace),Ve=He(S);$&&je(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve,oe,S.width,S.height):je(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ve,oe,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,oe,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ye(D,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ue=i.get(S.depthTexture);ue.__renderTarget=S,(!ue.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),F(S.depthTexture,0);const de=ue.__webglTexture,ne=He(S);if(S.depthTexture.format===xs)je(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,de,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,de,0);else if(S.depthTexture.format===Ls)je(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,de,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function Pe(D){const S=i.get(D),$=D.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==D.depthTexture){const ue=D.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ue){const de=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ue.removeEventListener("dispose",de)};ue.addEventListener("dispose",de),S.__depthDisposeCallback=de}S.__boundDepthTexture=ue}if(D.depthTexture&&!S.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");ye(S.__webglFramebuffer,D)}else if($){S.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[ue]),S.__webglDepthbuffer[ue]===void 0)S.__webglDepthbuffer[ue]=n.createRenderbuffer(),ce(S.__webglDepthbuffer[ue],D,!1);else{const de=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=S.__webglDepthbuffer[ue];n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,ne)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),ce(S.__webglDepthbuffer,D,!1);else{const ue=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,de)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function he(D,S,$){const ue=i.get(D);S!==void 0&&_e(ue.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&Pe(D)}function Ee(D){const S=D.texture,$=i.get(D),ue=i.get(S);D.addEventListener("dispose",C);const de=D.textures,ne=D.isWebGLCubeRenderTarget===!0,Ie=de.length>1;if(Ie||(ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture()),ue.__version=S.version,a.memory.textures++),ne){$.__webglFramebuffer=[];for(let Ce=0;Ce<6;Ce++)if(S.mipmaps&&S.mipmaps.length>0){$.__webglFramebuffer[Ce]=[];for(let oe=0;oe<S.mipmaps.length;oe++)$.__webglFramebuffer[Ce][oe]=n.createFramebuffer()}else $.__webglFramebuffer[Ce]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){$.__webglFramebuffer=[];for(let Ce=0;Ce<S.mipmaps.length;Ce++)$.__webglFramebuffer[Ce]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(Ie)for(let Ce=0,oe=de.length;Ce<oe;Ce++){const Ve=i.get(de[Ce]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=n.createTexture(),a.memory.textures++)}if(D.samples>0&&je(D)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Ce=0;Ce<de.length;Ce++){const oe=de[Ce];$.__webglColorRenderbuffer[Ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[Ce]);const Ve=s.convert(oe.format,oe.colorSpace),ge=s.convert(oe.type),Le=w(oe.internalFormat,Ve,ge,oe.colorSpace,D.isXRRenderTarget===!0),Ye=He(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ye,Le,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,$.__webglColorRenderbuffer[Ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),ce($.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ne){t.bindTexture(n.TEXTURE_CUBE_MAP,ue.__webglTexture),te(n.TEXTURE_CUBE_MAP,S);for(let Ce=0;Ce<6;Ce++)if(S.mipmaps&&S.mipmaps.length>0)for(let oe=0;oe<S.mipmaps.length;oe++)_e($.__webglFramebuffer[Ce][oe],D,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,oe);else _e($.__webglFramebuffer[Ce],D,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0);m(S)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let Ce=0,oe=de.length;Ce<oe;Ce++){const Ve=de[Ce],ge=i.get(Ve);t.bindTexture(n.TEXTURE_2D,ge.__webglTexture),te(n.TEXTURE_2D,Ve),_e($.__webglFramebuffer,D,Ve,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,0),m(Ve)&&f(n.TEXTURE_2D)}t.unbindTexture()}else{let Ce=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Ce=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ce,ue.__webglTexture),te(Ce,S),S.mipmaps&&S.mipmaps.length>0)for(let oe=0;oe<S.mipmaps.length;oe++)_e($.__webglFramebuffer[oe],D,S,n.COLOR_ATTACHMENT0,Ce,oe);else _e($.__webglFramebuffer,D,S,n.COLOR_ATTACHMENT0,Ce,0);m(S)&&f(Ce),t.unbindTexture()}D.depthBuffer&&Pe(D)}function Re(D){const S=D.textures;for(let $=0,ue=S.length;$<ue;$++){const de=S[$];if(m(de)){const ne=E(D),Ie=i.get(de).__webglTexture;t.bindTexture(ne,Ie),f(ne),t.unbindTexture()}}}const Be=[],N=[];function st(D){if(D.samples>0){if(je(D)===!1){const S=D.textures,$=D.width,ue=D.height;let de=n.COLOR_BUFFER_BIT;const ne=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=i.get(D),Ce=S.length>1;if(Ce)for(let oe=0;oe<S.length;oe++)t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let oe=0;oe<S.length;oe++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(de|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(de|=n.STENCIL_BUFFER_BIT)),Ce){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[oe]);const Ve=i.get(S[oe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ve,0)}n.blitFramebuffer(0,0,$,ue,0,0,$,ue,de,n.NEAREST),l===!0&&(Be.length=0,N.length=0,Be.push(n.COLOR_ATTACHMENT0+oe),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Be.push(ne),N.push(ne),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Be))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ce)for(let oe=0;oe<S.length;oe++){t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[oe]);const Ve=i.get(S[oe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.TEXTURE_2D,Ve,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const S=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function He(D){return Math.min(r.maxSamples,D.samples)}function je(D){const S=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Fe(D){const S=a.render.frame;u.get(D)!==S&&(u.set(D,S),D.update())}function at(D,S){const $=D.colorSpace,ue=D.format,de=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||$!==Os&&$!==Zi&&(ht.getTransfer($)===wt?(ue!==jn||de!==Fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),S}function ze(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=q,this.setTexture2D=F,this.setTexture2DArray=X,this.setTexture3D=j,this.setTextureCube=z,this.rebindTextures=he,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=Re,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=je}function Uy(n,e){function t(i,r=Zi){let s;const a=ht.getTransfer(r);if(i===Fi)return n.UNSIGNED_BYTE;if(i===Iu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Nu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===xp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===vp)return n.BYTE;if(i===_p)return n.SHORT;if(i===ga)return n.UNSIGNED_SHORT;if(i===Uu)return n.INT;if(i===cr)return n.UNSIGNED_INT;if(i===ri)return n.FLOAT;if(i===Nr)return n.HALF_FLOAT;if(i===bp)return n.ALPHA;if(i===Mp)return n.RGB;if(i===jn)return n.RGBA;if(i===yp)return n.LUMINANCE;if(i===Sp)return n.LUMINANCE_ALPHA;if(i===xs)return n.DEPTH_COMPONENT;if(i===Ls)return n.DEPTH_STENCIL;if(i===ku)return n.RED;if(i===Fu)return n.RED_INTEGER;if(i===wp)return n.RG;if(i===Ou)return n.RG_INTEGER;if(i===zu)return n.RGBA_INTEGER;if(i===po||i===mo||i===go||i===vo)if(a===wt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===po)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===mo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===go)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===vo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===po)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===mo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===go)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===vo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Pc||i===Dc||i===Lc||i===Uc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Pc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Dc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Lc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Uc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ic||i===Nc||i===kc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ic||i===Nc)return a===wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===kc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Fc||i===Oc||i===zc||i===Bc||i===Hc||i===Vc||i===Gc||i===Wc||i===Xc||i===jc||i===$c||i===qc||i===Yc||i===Kc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Fc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Oc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Hc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Vc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Gc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Wc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$c)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===qc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Kc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_o||i===Zc||i===Jc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===_o)return a===wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ep||i===Qc||i===eu||i===tu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===_o)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Qc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===eu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===tu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ds?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class Iy extends bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class us extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ny={type:"move"};class Vl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new us,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new us,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new us,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,i),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=u.position.distanceTo(d.position),g=.02,v=.005;c.inputState.pinching&&p>g+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=g-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ny)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new us;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const ky=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fy=`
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

}`;class Oy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new hn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new $n({vertexShader:ky,fragmentShader:Fy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Bt(new wa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zy extends Fr{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,p=null,g=null,v=null;const _=new Oy,m=t.getContextAttributes();let f=null,E=null;const w=[],y=[],k=new it;let U=null;const C=new bn;C.viewport=new Ft;const A=new bn;A.viewport=new Ft;const M=[C,A],b=new Iy;let L=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let se=w[Y];return se===void 0&&(se=new Vl,w[Y]=se),se.getTargetRaySpace()},this.getControllerGrip=function(Y){let se=w[Y];return se===void 0&&(se=new Vl,w[Y]=se),se.getGripSpace()},this.getHand=function(Y){let se=w[Y];return se===void 0&&(se=new Vl,w[Y]=se),se.getHandSpace()};function B(Y){const se=y.indexOf(Y.inputSource);if(se===-1)return;const _e=w[se];_e!==void 0&&(_e.update(Y.inputSource,Y.frame,c||a),_e.dispatchEvent({type:Y.type,data:Y.inputSource}))}function O(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",F);for(let Y=0;Y<w.length;Y++){const se=y[Y];se!==null&&(y[Y]=null,w[Y].disconnect(se))}L=null,q=null,_.reset(),e.setRenderTarget(f),g=null,p=null,d=null,r=null,E=null,Me.stop(),i.isPresenting=!1,e.setPixelRatio(U),e.setSize(k.width,k.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return p!==null?p:g},this.getBinding=function(){return d},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(f=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",O),r.addEventListener("inputsourceschange",F),m.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(k),r.renderState.layers===void 0){const se={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,t,se),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),E=new _i(g.framebufferWidth,g.framebufferHeight,{format:jn,type:Fi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let se=null,_e=null,ce=null;m.depth&&(ce=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=m.stencil?Ls:xs,_e=m.stencil?Ds:cr);const ye={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:s};d=new XRWebGLBinding(r,t),p=d.createProjectionLayer(ye),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),E=new _i(p.textureWidth,p.textureHeight,{format:jn,type:Fi,depthTexture:new Xu(p.textureWidth,p.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Me.setContext(r),Me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function F(Y){for(let se=0;se<Y.removed.length;se++){const _e=Y.removed[se],ce=y.indexOf(_e);ce>=0&&(y[ce]=null,w[ce].disconnect(_e))}for(let se=0;se<Y.added.length;se++){const _e=Y.added[se];let ce=y.indexOf(_e);if(ce===-1){for(let Pe=0;Pe<w.length;Pe++)if(Pe>=y.length){y.push(_e),ce=Pe;break}else if(y[Pe]===null){y[Pe]=_e,ce=Pe;break}if(ce===-1)break}const ye=w[ce];ye&&ye.connect(_e)}}const X=new G,j=new G;function z(Y,se,_e){X.setFromMatrixPosition(se.matrixWorld),j.setFromMatrixPosition(_e.matrixWorld);const ce=X.distanceTo(j),ye=se.projectionMatrix.elements,Pe=_e.projectionMatrix.elements,he=ye[14]/(ye[10]-1),Ee=ye[14]/(ye[10]+1),Re=(ye[9]+1)/ye[5],Be=(ye[9]-1)/ye[5],N=(ye[8]-1)/ye[0],st=(Pe[8]+1)/Pe[0],He=he*N,je=he*st,Fe=ce/(-N+st),at=Fe*-N;if(se.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(at),Y.translateZ(Fe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),ye[10]===-1)Y.projectionMatrix.copy(se.projectionMatrix),Y.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{const ze=he+Fe,D=Ee+Fe,S=He-at,$=je+(ce-at),ue=Re*Ee/D*ze,de=Be*Ee/D*ze;Y.projectionMatrix.makePerspective(S,$,ue,de,ze,D),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ae(Y,se){se===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(se.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let se=Y.near,_e=Y.far;_.texture!==null&&(_.depthNear>0&&(se=_.depthNear),_.depthFar>0&&(_e=_.depthFar)),b.near=A.near=C.near=se,b.far=A.far=C.far=_e,(L!==b.near||q!==b.far)&&(r.updateRenderState({depthNear:b.near,depthFar:b.far}),L=b.near,q=b.far),C.layers.mask=Y.layers.mask|2,A.layers.mask=Y.layers.mask|4,b.layers.mask=C.layers.mask|A.layers.mask;const ce=Y.parent,ye=b.cameras;ae(b,ce);for(let Pe=0;Pe<ye.length;Pe++)ae(ye[Pe],ce);ye.length===2?z(b,C,A):b.projectionMatrix.copy(C.projectionMatrix),re(Y,b,ce)};function re(Y,se,_e){_e===null?Y.matrix.copy(se.matrixWorld):(Y.matrix.copy(_e.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(se.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(se.projectionMatrix),Y.projectionMatrixInverse.copy(se.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=va*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(p===null&&g===null))return l},this.setFoveation=function(Y){l=Y,p!==null&&(p.fixedFoveation=Y),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let W=null;function te(Y,se){if(u=se.getViewerPose(c||a),v=se,u!==null){const _e=u.views;g!==null&&(e.setRenderTargetFramebuffer(E,g.framebuffer),e.setRenderTarget(E));let ce=!1;_e.length!==b.cameras.length&&(b.cameras.length=0,ce=!0);for(let Pe=0;Pe<_e.length;Pe++){const he=_e[Pe];let Ee=null;if(g!==null)Ee=g.getViewport(he);else{const Be=d.getViewSubImage(p,he);Ee=Be.viewport,Pe===0&&(e.setRenderTargetTextures(E,Be.colorTexture,p.ignoreDepthValues?void 0:Be.depthStencilTexture),e.setRenderTarget(E))}let Re=M[Pe];Re===void 0&&(Re=new bn,Re.layers.enable(Pe),Re.viewport=new Ft,M[Pe]=Re),Re.matrix.fromArray(he.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(he.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),Pe===0&&(b.matrix.copy(Re.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ce===!0&&b.cameras.push(Re)}const ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")){const Pe=d.getDepthInformation(_e[0]);Pe&&Pe.isValid&&Pe.texture&&_.init(e,Pe,r.renderState)}}for(let _e=0;_e<w.length;_e++){const ce=y[_e],ye=w[_e];ce!==null&&ye!==void 0&&ye.update(ce,se,c||a)}W&&W(Y,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),v=null}const Me=new Fp;Me.setAnimationLoop(te),this.setAnimationLoop=function(Y){W=Y},this.dispose=function(){}}}const gr=new Oi,By=new Ut;function Hy(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Ip(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,E,w,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),d(m,f)):f.isMeshPhongMaterial?(s(m,f),u(m,f)):f.isMeshStandardMaterial?(s(m,f),p(m,f),f.isMeshPhysicalMaterial&&g(m,f,y)):f.isMeshMatcapMaterial?(s(m,f),v(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),_(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,E,w):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===dn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===dn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const E=e.get(f),w=E.envMap,y=E.envMapRotation;w&&(m.envMap.value=w,gr.copy(y),gr.x*=-1,gr.y*=-1,gr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(gr.y*=-1,gr.z*=-1),m.envMapRotation.value.setFromMatrix4(By.makeRotationFromEuler(gr)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,E,w){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*E,m.scale.value=w*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function g(m,f,E){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===dn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const E=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Vy(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,w){const y=w.program;i.uniformBlockBinding(E,y)}function c(E,w){let y=r[E.id];y===void 0&&(v(E),y=u(E),r[E.id]=y,E.addEventListener("dispose",m));const k=w.program;i.updateUBOMapping(E,k);const U=e.render.frame;s[E.id]!==U&&(p(E),s[E.id]=U)}function u(E){const w=d();E.__bindingPointIndex=w;const y=n.createBuffer(),k=E.__size,U=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,k,U),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,y),y}function d(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(E){const w=r[E.id],y=E.uniforms,k=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let U=0,C=y.length;U<C;U++){const A=Array.isArray(y[U])?y[U]:[y[U]];for(let M=0,b=A.length;M<b;M++){const L=A[M];if(g(L,U,M,k)===!0){const q=L.__offset,B=Array.isArray(L.value)?L.value:[L.value];let O=0;for(let F=0;F<B.length;F++){const X=B[F],j=_(X);typeof X=="number"||typeof X=="boolean"?(L.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,q+O,L.__data)):X.isMatrix3?(L.__data[0]=X.elements[0],L.__data[1]=X.elements[1],L.__data[2]=X.elements[2],L.__data[3]=0,L.__data[4]=X.elements[3],L.__data[5]=X.elements[4],L.__data[6]=X.elements[5],L.__data[7]=0,L.__data[8]=X.elements[6],L.__data[9]=X.elements[7],L.__data[10]=X.elements[8],L.__data[11]=0):(X.toArray(L.__data,O),O+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,q,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function g(E,w,y,k){const U=E.value,C=w+"_"+y;if(k[C]===void 0)return typeof U=="number"||typeof U=="boolean"?k[C]=U:k[C]=U.clone(),!0;{const A=k[C];if(typeof U=="number"||typeof U=="boolean"){if(A!==U)return k[C]=U,!0}else if(A.equals(U)===!1)return A.copy(U),!0}return!1}function v(E){const w=E.uniforms;let y=0;const k=16;for(let C=0,A=w.length;C<A;C++){const M=Array.isArray(w[C])?w[C]:[w[C]];for(let b=0,L=M.length;b<L;b++){const q=M[b],B=Array.isArray(q.value)?q.value:[q.value];for(let O=0,F=B.length;O<F;O++){const X=B[O],j=_(X),z=y%k,ae=z%j.boundary,re=z+ae;y+=ae,re!==0&&k-re<j.storage&&(y+=k-re),q.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=y,y+=j.storage}}}const U=y%k;return U>0&&(y+=k-U),E.__size=y,E.__cache={},this}function _(E){const w={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(w.boundary=4,w.storage=4):E.isVector2?(w.boundary=8,w.storage=8):E.isVector3||E.isColor?(w.boundary=16,w.storage=12):E.isVector4?(w.boundary=16,w.storage=16):E.isMatrix3?(w.boundary=48,w.storage=48):E.isMatrix4?(w.boundary=64,w.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),w}function m(E){const w=E.target;w.removeEventListener("dispose",m);const y=a.indexOf(w.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function f(){for(const E in r)n.deleteBuffer(r[E]);a=[],r={},s={}}return{bind:l,update:c,dispose:f}}class Gy{constructor(e={}){const{canvas:t=D_(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const v=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const E=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pn,this.toneMapping=sr,this.toneMappingExposure=1;const y=this;let k=!1,U=0,C=0,A=null,M=-1,b=null;const L=new Ft,q=new Ft;let B=null;const O=new ut(0);let F=0,X=t.width,j=t.height,z=1,ae=null,re=null;const W=new Ft(0,0,X,j),te=new Ft(0,0,X,j);let Me=!1;const Y=new Gu;let se=!1,_e=!1;const ce=new Ut,ye=new Ut,Pe=new G,he=new Ft,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Re=!1;function Be(){return A===null?z:1}let N=i;function st(T,H){return t.getContext(T,H)}try{const T={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Lu}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",Se,!1),N===null){const H="webgl2";if(N=st(H,T),N===null)throw st(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let He,je,Fe,at,ze,D,S,$,ue,de,ne,Ie,Ce,oe,Ve,ge,Le,Ye,$e,ke,me,Oe,Ke,I;function we(){He=new qb(N),He.init(),Oe=new Uy(N,He),je=new Vb(N,He,e,Oe),Fe=new Py(N,He),je.reverseDepthBuffer&&p&&Fe.buffers.depth.setReversed(!0),at=new Zb(N),ze=new my,D=new Ly(N,He,Fe,ze,je,Oe,at),S=new Wb(y),$=new $b(y),ue=new r0(N),Ke=new Bb(N,ue),de=new Yb(N,ue,at,Ke),ne=new Qb(N,de,ue,at),$e=new Jb(N,je,D),ge=new Gb(ze),Ie=new py(y,S,$,He,je,Ke,ge),Ce=new Hy(y,ze),oe=new vy,Ve=new Sy(He),Ye=new zb(y,S,$,Fe,ne,g,l),Le=new Ry(y,ne,je),I=new Vy(N,at,je,Fe),ke=new Hb(N,He,at),me=new Kb(N,He,at),at.programs=Ie.programs,y.capabilities=je,y.extensions=He,y.properties=ze,y.renderLists=oe,y.shadowMap=Le,y.state=Fe,y.info=at}we();const K=new zy(y,N);this.xr=K,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const T=He.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=He.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(T){T!==void 0&&(z=T,this.setSize(X,j,!1))},this.getSize=function(T){return T.set(X,j)},this.setSize=function(T,H,Z=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=T,j=H,t.width=Math.floor(T*z),t.height=Math.floor(H*z),Z===!0&&(t.style.width=T+"px",t.style.height=H+"px"),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(X*z,j*z).floor()},this.setDrawingBufferSize=function(T,H,Z){X=T,j=H,z=Z,t.width=Math.floor(T*Z),t.height=Math.floor(H*Z),this.setViewport(0,0,T,H)},this.getCurrentViewport=function(T){return T.copy(L)},this.getViewport=function(T){return T.copy(W)},this.setViewport=function(T,H,Z,J){T.isVector4?W.set(T.x,T.y,T.z,T.w):W.set(T,H,Z,J),Fe.viewport(L.copy(W).multiplyScalar(z).round())},this.getScissor=function(T){return T.copy(te)},this.setScissor=function(T,H,Z,J){T.isVector4?te.set(T.x,T.y,T.z,T.w):te.set(T,H,Z,J),Fe.scissor(q.copy(te).multiplyScalar(z).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(T){Fe.setScissorTest(Me=T)},this.setOpaqueSort=function(T){ae=T},this.setTransparentSort=function(T){re=T},this.getClearColor=function(T){return T.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor.apply(Ye,arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha.apply(Ye,arguments)},this.clear=function(T=!0,H=!0,Z=!0){let J=0;if(T){let V=!1;if(A!==null){const Te=A.texture.format;V=Te===zu||Te===Ou||Te===Fu}if(V){const Te=A.texture.type,Ne=Te===Fi||Te===cr||Te===ga||Te===Ds||Te===Iu||Te===Nu,Ge=Ye.getClearColor(),We=Ye.getClearAlpha(),Qe=Ge.r,tt=Ge.g,Xe=Ge.b;Ne?(v[0]=Qe,v[1]=tt,v[2]=Xe,v[3]=We,N.clearBufferuiv(N.COLOR,0,v)):(_[0]=Qe,_[1]=tt,_[2]=Xe,_[3]=We,N.clearBufferiv(N.COLOR,0,_))}else J|=N.COLOR_BUFFER_BIT}H&&(J|=N.DEPTH_BUFFER_BIT),Z&&(J|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),oe.dispose(),Ve.dispose(),ze.dispose(),S.dispose(),$.dispose(),ne.dispose(),Ke.dispose(),I.dispose(),Ie.dispose(),K.dispose(),K.removeEventListener("sessionstart",kn),K.removeEventListener("sessionend",yi),mn.stop()};function ie(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),k=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),k=!1;const T=at.autoReset,H=Le.enabled,Z=Le.autoUpdate,J=Le.needsUpdate,V=Le.type;we(),at.autoReset=T,Le.enabled=H,Le.autoUpdate=Z,Le.needsUpdate=J,Le.type=V}function Se(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ze(T){const H=T.target;H.removeEventListener("dispose",Ze),mt(H)}function mt(T){yt(T),ze.remove(T)}function yt(T){const H=ze.get(T).programs;H!==void 0&&(H.forEach(function(Z){Ie.releaseProgram(Z)}),T.isShaderMaterial&&Ie.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,Z,J,V,Te){H===null&&(H=Ee);const Ne=V.isMesh&&V.matrixWorld.determinant()<0,Ge=um(T,H,Z,J,V);Fe.setMaterial(J,Ne);let We=Z.index,Qe=1;if(J.wireframe===!0){if(We=de.getWireframeAttribute(Z),We===void 0)return;Qe=2}const tt=Z.drawRange,Xe=Z.attributes.position;let pt=tt.start*Qe,Rt=(tt.start+tt.count)*Qe;Te!==null&&(pt=Math.max(pt,Te.start*Qe),Rt=Math.min(Rt,(Te.start+Te.count)*Qe)),We!==null?(pt=Math.max(pt,0),Rt=Math.min(Rt,We.count)):Xe!=null&&(pt=Math.max(pt,0),Rt=Math.min(Rt,Xe.count));const Dt=Rt-pt;if(Dt<0||Dt===1/0)return;Ke.setup(V,J,Ge,Z,We);let gn,vt=ke;if(We!==null&&(gn=ue.get(We),vt=me,vt.setIndex(gn)),V.isMesh)J.wireframe===!0?(Fe.setLineWidth(J.wireframeLinewidth*Be()),vt.setMode(N.LINES)):vt.setMode(N.TRIANGLES);else if(V.isLine){let qe=J.linewidth;qe===void 0&&(qe=1),Fe.setLineWidth(qe*Be()),V.isLineSegments?vt.setMode(N.LINES):V.isLineLoop?vt.setMode(N.LINE_LOOP):vt.setMode(N.LINE_STRIP)}else V.isPoints?vt.setMode(N.POINTS):V.isSprite&&vt.setMode(N.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)vt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(He.get("WEBGL_multi_draw"))vt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const qe=V._multiDrawStarts,Si=V._multiDrawCounts,_t=V._multiDrawCount,Zn=We?ue.get(We).bytesPerElement:1,Hr=ze.get(J).currentProgram.getUniforms();for(let wn=0;wn<_t;wn++)Hr.setValue(N,"_gl_DrawID",wn),vt.render(qe[wn]/Zn,Si[wn])}else if(V.isInstancedMesh)vt.renderInstances(pt,Dt,V.count);else if(Z.isInstancedBufferGeometry){const qe=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Si=Math.min(Z.instanceCount,qe);vt.renderInstances(pt,Dt,Si)}else vt.render(pt,Dt)};function be(T,H,Z){T.transparent===!0&&T.side===ni&&T.forceSinglePass===!1?(T.side=dn,T.needsUpdate=!0,Br(T,H,Z),T.side=ki,T.needsUpdate=!0,Br(T,H,Z),T.side=ni):Br(T,H,Z)}this.compile=function(T,H,Z=null){Z===null&&(Z=T),f=Ve.get(Z),f.init(H),w.push(f),Z.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(f.pushLight(V),V.castShadow&&f.pushShadow(V))}),T!==Z&&T.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(f.pushLight(V),V.castShadow&&f.pushShadow(V))}),f.setupLights();const J=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const Te=V.material;if(Te)if(Array.isArray(Te))for(let Ne=0;Ne<Te.length;Ne++){const Ge=Te[Ne];be(Ge,Z,V),J.add(Ge)}else be(Te,Z,V),J.add(Te)}),w.pop(),f=null,J},this.compileAsync=function(T,H,Z=null){const J=this.compile(T,H,Z);return new Promise(V=>{function Te(){if(J.forEach(function(Ne){ze.get(Ne).currentProgram.isReady()&&J.delete(Ne)}),J.size===0){V(T);return}setTimeout(Te,10)}He.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let St=null;function bt(T){St&&St(T)}function kn(){mn.stop()}function yi(){mn.start()}const mn=new Fp;mn.setAnimationLoop(bt),typeof self<"u"&&mn.setContext(self),this.setAnimationLoop=function(T){St=T,K.setAnimationLoop(T),T===null?mn.stop():mn.start()},K.addEventListener("sessionstart",kn),K.addEventListener("sessionend",yi),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(H),H=K.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,H,A),f=Ve.get(T,w.length),f.init(H),w.push(f),ye.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Y.setFromProjectionMatrix(ye),_e=this.localClippingEnabled,se=ge.init(this.clippingPlanes,_e),m=oe.get(T,E.length),m.init(),E.push(m),K.enabled===!0&&K.isPresenting===!0){const Te=y.xr.getDepthSensingMesh();Te!==null&&Vs(Te,H,-1/0,y.sortObjects)}Vs(T,H,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ae,re),Re=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Re&&Ye.addToRenderList(m,T),this.info.render.frame++,se===!0&&ge.beginShadows();const Z=f.state.shadowsArray;Le.render(Z,T,H),se===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=m.opaque,V=m.transmissive;if(f.setupLights(),H.isArrayCamera){const Te=H.cameras;if(V.length>0)for(let Ne=0,Ge=Te.length;Ne<Ge;Ne++){const We=Te[Ne];ci(J,V,T,We)}Re&&Ye.render(T);for(let Ne=0,Ge=Te.length;Ne<Ge;Ne++){const We=Te[Ne];Or(m,T,We,We.viewport)}}else V.length>0&&ci(J,V,T,H),Re&&Ye.render(T),Or(m,T,H);A!==null&&(D.updateMultisampleRenderTarget(A),D.updateRenderTargetMipmap(A)),T.isScene===!0&&T.onAfterRender(y,T,H),Ke.resetDefaultState(),M=-1,b=null,w.pop(),w.length>0?(f=w[w.length-1],se===!0&&ge.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function Vs(T,H,Z,J){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)f.pushLight(T),T.castShadow&&f.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Y.intersectsSprite(T)){J&&he.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ye);const Ne=ne.update(T),Ge=T.material;Ge.visible&&m.push(T,Ne,Ge,Z,he.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Y.intersectsObject(T))){const Ne=ne.update(T),Ge=T.material;if(J&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),he.copy(T.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),he.copy(Ne.boundingSphere.center)),he.applyMatrix4(T.matrixWorld).applyMatrix4(ye)),Array.isArray(Ge)){const We=Ne.groups;for(let Qe=0,tt=We.length;Qe<tt;Qe++){const Xe=We[Qe],pt=Ge[Xe.materialIndex];pt&&pt.visible&&m.push(T,Ne,pt,Z,he.z,Xe)}}else Ge.visible&&m.push(T,Ne,Ge,Z,he.z,null)}}const Te=T.children;for(let Ne=0,Ge=Te.length;Ne<Ge;Ne++)Vs(Te[Ne],H,Z,J)}function Or(T,H,Z,J){const V=T.opaque,Te=T.transmissive,Ne=T.transparent;f.setupLightsView(Z),se===!0&&ge.setGlobalState(y.clippingPlanes,Z),J&&Fe.viewport(L.copy(J)),V.length>0&&zr(V,H,Z),Te.length>0&&zr(Te,H,Z),Ne.length>0&&zr(Ne,H,Z),Fe.buffers.depth.setTest(!0),Fe.buffers.depth.setMask(!0),Fe.buffers.color.setMask(!0),Fe.setPolygonOffset(!1)}function ci(T,H,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[J.id]===void 0&&(f.state.transmissionRenderTarget[J.id]=new _i(1,1,{generateMipmaps:!0,type:He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float")?Nr:Fi,minFilter:Cr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));const Te=f.state.transmissionRenderTarget[J.id],Ne=J.viewport||L;Te.setSize(Ne.z,Ne.w);const Ge=y.getRenderTarget();y.setRenderTarget(Te),y.getClearColor(O),F=y.getClearAlpha(),F<1&&y.setClearColor(16777215,.5),y.clear(),Re&&Ye.render(Z);const We=y.toneMapping;y.toneMapping=sr;const Qe=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),f.setupLightsView(J),se===!0&&ge.setGlobalState(y.clippingPlanes,J),zr(T,Z,J),D.updateMultisampleRenderTarget(Te),D.updateRenderTargetMipmap(Te),He.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let Xe=0,pt=H.length;Xe<pt;Xe++){const Rt=H[Xe],Dt=Rt.object,gn=Rt.geometry,vt=Rt.material,qe=Rt.group;if(vt.side===ni&&Dt.layers.test(J.layers)){const Si=vt.side;vt.side=dn,vt.needsUpdate=!0,Ra(Dt,Z,J,gn,vt,qe),vt.side=Si,vt.needsUpdate=!0,tt=!0}}tt===!0&&(D.updateMultisampleRenderTarget(Te),D.updateRenderTargetMipmap(Te))}y.setRenderTarget(Ge),y.setClearColor(O,F),Qe!==void 0&&(J.viewport=Qe),y.toneMapping=We}function zr(T,H,Z){const J=H.isScene===!0?H.overrideMaterial:null;for(let V=0,Te=T.length;V<Te;V++){const Ne=T[V],Ge=Ne.object,We=Ne.geometry,Qe=J===null?Ne.material:J,tt=Ne.group;Ge.layers.test(Z.layers)&&Ra(Ge,H,Z,We,Qe,tt)}}function Ra(T,H,Z,J,V,Te){T.onBeforeRender(y,H,Z,J,V,Te),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(y,H,Z,J,T,Te),V.transparent===!0&&V.side===ni&&V.forceSinglePass===!1?(V.side=dn,V.needsUpdate=!0,y.renderBufferDirect(Z,H,J,V,T,Te),V.side=ki,V.needsUpdate=!0,y.renderBufferDirect(Z,H,J,V,T,Te),V.side=ni):y.renderBufferDirect(Z,H,J,V,T,Te),T.onAfterRender(y,H,Z,J,V,Te)}function Br(T,H,Z){H.isScene!==!0&&(H=Ee);const J=ze.get(T),V=f.state.lights,Te=f.state.shadowsArray,Ne=V.state.version,Ge=Ie.getParameters(T,V.state,Te,H,Z),We=Ie.getProgramCacheKey(Ge);let Qe=J.programs;J.environment=T.isMeshStandardMaterial?H.environment:null,J.fog=H.fog,J.envMap=(T.isMeshStandardMaterial?$:S).get(T.envMap||J.environment),J.envMapRotation=J.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,Qe===void 0&&(T.addEventListener("dispose",Ze),Qe=new Map,J.programs=Qe);let tt=Qe.get(We);if(tt!==void 0){if(J.currentProgram===tt&&J.lightsStateVersion===Ne)return nd(T,Ge),tt}else Ge.uniforms=Ie.getUniforms(T),T.onBeforeCompile(Ge,y),tt=Ie.acquireProgram(Ge,We),Qe.set(We,tt),J.uniforms=Ge.uniforms;const Xe=J.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Xe.clippingPlanes=ge.uniform),nd(T,Ge),J.needsLights=hm(T),J.lightsStateVersion=Ne,J.needsLights&&(Xe.ambientLightColor.value=V.state.ambient,Xe.lightProbe.value=V.state.probe,Xe.directionalLights.value=V.state.directional,Xe.directionalLightShadows.value=V.state.directionalShadow,Xe.spotLights.value=V.state.spot,Xe.spotLightShadows.value=V.state.spotShadow,Xe.rectAreaLights.value=V.state.rectArea,Xe.ltc_1.value=V.state.rectAreaLTC1,Xe.ltc_2.value=V.state.rectAreaLTC2,Xe.pointLights.value=V.state.point,Xe.pointLightShadows.value=V.state.pointShadow,Xe.hemisphereLights.value=V.state.hemi,Xe.directionalShadowMap.value=V.state.directionalShadowMap,Xe.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Xe.spotShadowMap.value=V.state.spotShadowMap,Xe.spotLightMatrix.value=V.state.spotLightMatrix,Xe.spotLightMap.value=V.state.spotLightMap,Xe.pointShadowMap.value=V.state.pointShadowMap,Xe.pointShadowMatrix.value=V.state.pointShadowMatrix),J.currentProgram=tt,J.uniformsList=null,tt}function td(T){if(T.uniformsList===null){const H=T.currentProgram.getUniforms();T.uniformsList=xo.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function nd(T,H){const Z=ze.get(T);Z.outputColorSpace=H.outputColorSpace,Z.batching=H.batching,Z.batchingColor=H.batchingColor,Z.instancing=H.instancing,Z.instancingColor=H.instancingColor,Z.instancingMorph=H.instancingMorph,Z.skinning=H.skinning,Z.morphTargets=H.morphTargets,Z.morphNormals=H.morphNormals,Z.morphColors=H.morphColors,Z.morphTargetsCount=H.morphTargetsCount,Z.numClippingPlanes=H.numClippingPlanes,Z.numIntersection=H.numClipIntersection,Z.vertexAlphas=H.vertexAlphas,Z.vertexTangents=H.vertexTangents,Z.toneMapping=H.toneMapping}function um(T,H,Z,J,V){H.isScene!==!0&&(H=Ee),D.resetTextureUnits();const Te=H.fog,Ne=J.isMeshStandardMaterial?H.environment:null,Ge=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Os,We=(J.isMeshStandardMaterial?$:S).get(J.envMap||Ne),Qe=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,tt=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Xe=!!Z.morphAttributes.position,pt=!!Z.morphAttributes.normal,Rt=!!Z.morphAttributes.color;let Dt=sr;J.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Dt=y.toneMapping);const gn=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,vt=gn!==void 0?gn.length:0,qe=ze.get(J),Si=f.state.lights;if(se===!0&&(_e===!0||T!==b)){const Fn=T===b&&J.id===M;ge.setState(J,T,Fn)}let _t=!1;J.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==Si.state.version||qe.outputColorSpace!==Ge||V.isBatchedMesh&&qe.batching===!1||!V.isBatchedMesh&&qe.batching===!0||V.isBatchedMesh&&qe.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&qe.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&qe.instancing===!1||!V.isInstancedMesh&&qe.instancing===!0||V.isSkinnedMesh&&qe.skinning===!1||!V.isSkinnedMesh&&qe.skinning===!0||V.isInstancedMesh&&qe.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&qe.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&qe.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&qe.instancingMorph===!1&&V.morphTexture!==null||qe.envMap!==We||J.fog===!0&&qe.fog!==Te||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==ge.numPlanes||qe.numIntersection!==ge.numIntersection)||qe.vertexAlphas!==Qe||qe.vertexTangents!==tt||qe.morphTargets!==Xe||qe.morphNormals!==pt||qe.morphColors!==Rt||qe.toneMapping!==Dt||qe.morphTargetsCount!==vt)&&(_t=!0):(_t=!0,qe.__version=J.version);let Zn=qe.currentProgram;_t===!0&&(Zn=Br(J,H,V));let Hr=!1,wn=!1,Gs=!1;const Lt=Zn.getUniforms(),ui=qe.uniforms;if(Fe.useProgram(Zn.program)&&(Hr=!0,wn=!0,Gs=!0),J.id!==M&&(M=J.id,wn=!0),Hr||b!==T){Fe.buffers.depth.getReversed()?(ce.copy(T.projectionMatrix),U_(ce),I_(ce),Lt.setValue(N,"projectionMatrix",ce)):Lt.setValue(N,"projectionMatrix",T.projectionMatrix),Lt.setValue(N,"viewMatrix",T.matrixWorldInverse);const Hi=Lt.map.cameraPosition;Hi!==void 0&&Hi.setValue(N,Pe.setFromMatrixPosition(T.matrixWorld)),je.logarithmicDepthBuffer&&Lt.setValue(N,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Lt.setValue(N,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,wn=!0,Gs=!0)}if(V.isSkinnedMesh){Lt.setOptional(N,V,"bindMatrix"),Lt.setOptional(N,V,"bindMatrixInverse");const Fn=V.skeleton;Fn&&(Fn.boneTexture===null&&Fn.computeBoneTexture(),Lt.setValue(N,"boneTexture",Fn.boneTexture,D))}V.isBatchedMesh&&(Lt.setOptional(N,V,"batchingTexture"),Lt.setValue(N,"batchingTexture",V._matricesTexture,D),Lt.setOptional(N,V,"batchingIdTexture"),Lt.setValue(N,"batchingIdTexture",V._indirectTexture,D),Lt.setOptional(N,V,"batchingColorTexture"),V._colorsTexture!==null&&Lt.setValue(N,"batchingColorTexture",V._colorsTexture,D));const Ws=Z.morphAttributes;if((Ws.position!==void 0||Ws.normal!==void 0||Ws.color!==void 0)&&$e.update(V,Z,Zn),(wn||qe.receiveShadow!==V.receiveShadow)&&(qe.receiveShadow=V.receiveShadow,Lt.setValue(N,"receiveShadow",V.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(ui.envMap.value=We,ui.flipEnvMap.value=We.isCubeTexture&&We.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&H.environment!==null&&(ui.envMapIntensity.value=H.environmentIntensity),wn&&(Lt.setValue(N,"toneMappingExposure",y.toneMappingExposure),qe.needsLights&&dm(ui,Gs),Te&&J.fog===!0&&Ce.refreshFogUniforms(ui,Te),Ce.refreshMaterialUniforms(ui,J,z,j,f.state.transmissionRenderTarget[T.id]),xo.upload(N,td(qe),ui,D)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(xo.upload(N,td(qe),ui,D),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Lt.setValue(N,"center",V.center),Lt.setValue(N,"modelViewMatrix",V.modelViewMatrix),Lt.setValue(N,"normalMatrix",V.normalMatrix),Lt.setValue(N,"modelMatrix",V.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const Fn=J.uniformsGroups;for(let Hi=0,Vi=Fn.length;Hi<Vi;Hi++){const id=Fn[Hi];I.update(id,Zn),I.bind(id,Zn)}}return Zn}function dm(T,H){T.ambientLightColor.needsUpdate=H,T.lightProbe.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function hm(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(T,H,Z){ze.get(T.texture).__webglTexture=H,ze.get(T.depthTexture).__webglTexture=Z;const J=ze.get(T);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=Z===void 0,J.__autoAllocateDepthBuffer||He.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,H){const Z=ze.get(T);Z.__webglFramebuffer=H,Z.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(T,H=0,Z=0){A=T,U=H,C=Z;let J=!0,V=null,Te=!1,Ne=!1;if(T){const We=ze.get(T);if(We.__useDefaultFramebuffer!==void 0)Fe.bindFramebuffer(N.FRAMEBUFFER,null),J=!1;else if(We.__webglFramebuffer===void 0)D.setupRenderTarget(T);else if(We.__hasExternalTextures)D.rebindTextures(T,ze.get(T.texture).__webglTexture,ze.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Xe=T.depthTexture;if(We.__boundDepthTexture!==Xe){if(Xe!==null&&ze.has(Xe)&&(T.width!==Xe.image.width||T.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(T)}}const Qe=T.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Ne=!0);const tt=ze.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(tt[H])?V=tt[H][Z]:V=tt[H],Te=!0):T.samples>0&&D.useMultisampledRTT(T)===!1?V=ze.get(T).__webglMultisampledFramebuffer:Array.isArray(tt)?V=tt[Z]:V=tt,L.copy(T.viewport),q.copy(T.scissor),B=T.scissorTest}else L.copy(W).multiplyScalar(z).floor(),q.copy(te).multiplyScalar(z).floor(),B=Me;if(Fe.bindFramebuffer(N.FRAMEBUFFER,V)&&J&&Fe.drawBuffers(T,V),Fe.viewport(L),Fe.scissor(q),Fe.setScissorTest(B),Te){const We=ze.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+H,We.__webglTexture,Z)}else if(Ne){const We=ze.get(T.texture),Qe=H||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,We.__webglTexture,Z||0,Qe)}M=-1},this.readRenderTargetPixels=function(T,H,Z,J,V,Te,Ne){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=ze.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ge=Ge[Ne]),Ge){Fe.bindFramebuffer(N.FRAMEBUFFER,Ge);try{const We=T.texture,Qe=We.format,tt=We.type;if(!je.textureFormatReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!je.textureTypeReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-J&&Z>=0&&Z<=T.height-V&&N.readPixels(H,Z,J,V,Oe.convert(Qe),Oe.convert(tt),Te)}finally{const We=A!==null?ze.get(A).__webglFramebuffer:null;Fe.bindFramebuffer(N.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(T,H,Z,J,V,Te,Ne){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=ze.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ge=Ge[Ne]),Ge){const We=T.texture,Qe=We.format,tt=We.type;if(!je.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!je.textureTypeReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=T.width-J&&Z>=0&&Z<=T.height-V){Fe.bindFramebuffer(N.FRAMEBUFFER,Ge);const Xe=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Xe),N.bufferData(N.PIXEL_PACK_BUFFER,Te.byteLength,N.STREAM_READ),N.readPixels(H,Z,J,V,Oe.convert(Qe),Oe.convert(tt),0);const pt=A!==null?ze.get(A).__webglFramebuffer:null;Fe.bindFramebuffer(N.FRAMEBUFFER,pt);const Rt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await L_(N,Rt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Xe),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Te),N.deleteBuffer(Xe),N.deleteSync(Rt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,H=null,Z=0){T.isTexture!==!0&&(ta("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,T=arguments[1]);const J=Math.pow(2,-Z),V=Math.floor(T.image.width*J),Te=Math.floor(T.image.height*J),Ne=H!==null?H.x:0,Ge=H!==null?H.y:0;D.setTexture2D(T,0),N.copyTexSubImage2D(N.TEXTURE_2D,Z,0,0,Ne,Ge,V,Te),Fe.unbindTexture()},this.copyTextureToTexture=function(T,H,Z=null,J=null,V=0){T.isTexture!==!0&&(ta("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,T=arguments[1],H=arguments[2],V=arguments[3]||0,Z=null);let Te,Ne,Ge,We,Qe,tt,Xe,pt,Rt;const Dt=T.isCompressedTexture?T.mipmaps[V]:T.image;Z!==null?(Te=Z.max.x-Z.min.x,Ne=Z.max.y-Z.min.y,Ge=Z.isBox3?Z.max.z-Z.min.z:1,We=Z.min.x,Qe=Z.min.y,tt=Z.isBox3?Z.min.z:0):(Te=Dt.width,Ne=Dt.height,Ge=Dt.depth||1,We=0,Qe=0,tt=0),J!==null?(Xe=J.x,pt=J.y,Rt=J.z):(Xe=0,pt=0,Rt=0);const gn=Oe.convert(H.format),vt=Oe.convert(H.type);let qe;H.isData3DTexture?(D.setTexture3D(H,0),qe=N.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(D.setTexture2DArray(H,0),qe=N.TEXTURE_2D_ARRAY):(D.setTexture2D(H,0),qe=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,H.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,H.unpackAlignment);const Si=N.getParameter(N.UNPACK_ROW_LENGTH),_t=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Zn=N.getParameter(N.UNPACK_SKIP_PIXELS),Hr=N.getParameter(N.UNPACK_SKIP_ROWS),wn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Dt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Dt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,We),N.pixelStorei(N.UNPACK_SKIP_ROWS,Qe),N.pixelStorei(N.UNPACK_SKIP_IMAGES,tt);const Gs=T.isDataArrayTexture||T.isData3DTexture,Lt=H.isDataArrayTexture||H.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const ui=ze.get(T),Ws=ze.get(H),Fn=ze.get(ui.__renderTarget),Hi=ze.get(Ws.__renderTarget);Fe.bindFramebuffer(N.READ_FRAMEBUFFER,Fn.__webglFramebuffer),Fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,Hi.__webglFramebuffer);for(let Vi=0;Vi<Ge;Vi++)Gs&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ze.get(T).__webglTexture,V,tt+Vi),T.isDepthTexture?(Lt&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ze.get(H).__webglTexture,V,Rt+Vi),N.blitFramebuffer(We,Qe,Te,Ne,Xe,pt,Te,Ne,N.DEPTH_BUFFER_BIT,N.NEAREST)):Lt?N.copyTexSubImage3D(qe,V,Xe,pt,Rt+Vi,We,Qe,Te,Ne):N.copyTexSubImage2D(qe,V,Xe,pt,Rt+Vi,We,Qe,Te,Ne);Fe.bindFramebuffer(N.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Lt?T.isDataTexture||T.isData3DTexture?N.texSubImage3D(qe,V,Xe,pt,Rt,Te,Ne,Ge,gn,vt,Dt.data):H.isCompressedArrayTexture?N.compressedTexSubImage3D(qe,V,Xe,pt,Rt,Te,Ne,Ge,gn,Dt.data):N.texSubImage3D(qe,V,Xe,pt,Rt,Te,Ne,Ge,gn,vt,Dt):T.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,V,Xe,pt,Te,Ne,gn,vt,Dt.data):T.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,V,Xe,pt,Dt.width,Dt.height,gn,Dt.data):N.texSubImage2D(N.TEXTURE_2D,V,Xe,pt,Te,Ne,gn,vt,Dt);N.pixelStorei(N.UNPACK_ROW_LENGTH,Si),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,_t),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Zn),N.pixelStorei(N.UNPACK_SKIP_ROWS,Hr),N.pixelStorei(N.UNPACK_SKIP_IMAGES,wn),V===0&&H.generateMipmaps&&N.generateMipmap(qe),Fe.unbindTexture()},this.copyTextureToTexture3D=function(T,H,Z=null,J=null,V=0){return T.isTexture!==!0&&(ta("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,J=arguments[1]||null,T=arguments[2],H=arguments[3],V=arguments[4]||0),ta('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,H,Z,J,V)},this.initRenderTarget=function(T){ze.get(T).__webglFramebuffer===void 0&&D.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?D.setTextureCube(T,0):T.isData3DTexture?D.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?D.setTexture2DArray(T,0):D.setTexture2D(T,0),Fe.unbindTexture()},this.resetState=function(){U=0,C=0,A=null,Fe.reset(),Ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}}class Qa extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Wy extends hn{constructor(e=null,t=1,i=1,r,s,a,o,l,c=nn,u=nn,d,p){super(null,a,o,l,c,u,r,s,d,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class No extends Sa{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ko=new G,Fo=new G,wh=new Ut,Ks=new nl,eo=new tl,Gl=new G,Eh=new G;class Xy extends yn{constructor(e=new Sn,t=new No){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)ko.fromBufferAttribute(t,r-1),Fo.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=ko.distanceTo(Fo);e.setAttribute("lineDistance",new Yn(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),eo.copy(i.boundingSphere),eo.applyMatrix4(r),eo.radius+=s,e.ray.intersectsSphere(eo)===!1)return;wh.copy(r).invert(),Ks.copy(e.ray).applyMatrix4(wh);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,p=i.attributes.position;if(u!==null){const g=Math.max(0,a.start),v=Math.min(u.count,a.start+a.count);for(let _=g,m=v-1;_<m;_+=c){const f=u.getX(_),E=u.getX(_+1),w=to(this,e,Ks,l,f,E);w&&t.push(w)}if(this.isLineLoop){const _=u.getX(v-1),m=u.getX(g),f=to(this,e,Ks,l,_,m);f&&t.push(f)}}else{const g=Math.max(0,a.start),v=Math.min(p.count,a.start+a.count);for(let _=g,m=v-1;_<m;_+=c){const f=to(this,e,Ks,l,_,_+1);f&&t.push(f)}if(this.isLineLoop){const _=to(this,e,Ks,l,v-1,g);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function to(n,e,t,i,r,s){const a=n.geometry.attributes.position;if(ko.fromBufferAttribute(a,r),Fo.fromBufferAttribute(a,s),t.distanceSqToSegment(ko,Fo,Gl,Eh)>i)return;Gl.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Gl);if(!(l<e.near||l>e.far))return{distance:l,point:Eh.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const Th=new G,Ah=new G;class bo extends Xy{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Th.fromBufferAttribute(t,r),Ah.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Th.distanceTo(Ah);e.setAttribute("lineDistance",new Yn(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}const no=new G,io=new G,Wl=new G,ro=new Gn;class jy extends Sn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const r=Math.pow(10,4),s=Math.cos(bs*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],u=["a","b","c"],d=new Array(3),p={},g=[];for(let v=0;v<l;v+=3){a?(c[0]=a.getX(v),c[1]=a.getX(v+1),c[2]=a.getX(v+2)):(c[0]=v,c[1]=v+1,c[2]=v+2);const{a:_,b:m,c:f}=ro;if(_.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),f.fromBufferAttribute(o,c[2]),ro.getNormal(Wl),d[0]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,d[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,d[2]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let E=0;E<3;E++){const w=(E+1)%3,y=d[E],k=d[w],U=ro[u[E]],C=ro[u[w]],A=`${y}_${k}`,M=`${k}_${y}`;M in p&&p[M]?(Wl.dot(p[M].normal)<=s&&(g.push(U.x,U.y,U.z),g.push(C.x,C.y,C.z)),p[M]=null):A in p||(p[A]={index0:c[E],index1:c[w],normal:Wl.clone()})}}for(const v in p)if(p[v]){const{index0:_,index1:m}=p[v];no.fromBufferAttribute(o,_),io.fromBufferAttribute(o,m),g.push(no.x,no.y,no.z),g.push(io.x,io.y,io.z)}this.setAttribute("position",new Yn(g,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}const Rh=new Ut;class Ch{constructor(e,t,i=0,r=1/0){this.ray=new nl(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Hu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Rh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rh),this}intersectObject(e,t=!0,i=[]){return iu(e,this,i,t),i.sort(Ph),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)iu(e[r],this,i,t);return i.sort(Ph),i}}function Ph(n,e){return n.distance-e.distance}function iu(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let a=0,o=s.length;a<o;a++)iu(s[a],e,t,!0)}}class Dh{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Qt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class $y extends bo{constructor(e,t=16776960){const i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],s=new Sn;s.setIndex(new fn(i,1)),s.setAttribute("position",new Yn(r,3)),super(s,new No({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){const t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}}class qy extends Fr{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Lu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Lu);const Lh={type:"change"},ju={type:"start"},Gp={type:"end"},so=new nl,Uh=new di,Yy=Math.cos(70*Ap.DEG2RAD),Ht=new G,vn=2*Math.PI,Et={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Xl=1e-6;class Ky extends qy{constructor(e,t=null){super(e,t),this.state=Et.NONE,this.enabled=!0,this.target=new G,this.cursor=new G,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:vs.ROTATE,MIDDLE:vs.DOLLY,RIGHT:vs.PAN},this.touches={ONE:os.ROTATE,TWO:os.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new G,this._lastQuaternion=new kr,this._lastTargetPosition=new G,this._quat=new kr().setFromUnitVectors(e.up,new G(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Dh,this._sphericalDelta=new Dh,this._scale=1,this._panOffset=new G,this._rotateStart=new it,this._rotateEnd=new it,this._rotateDelta=new it,this._panStart=new it,this._panEnd=new it,this._panDelta=new it,this._dollyStart=new it,this._dollyEnd=new it,this._dollyDelta=new it,this._dollyDirection=new G,this._mouse=new it,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Jy.bind(this),this._onPointerDown=Zy.bind(this),this._onPointerUp=Qy.bind(this),this._onContextMenu=aS.bind(this),this._onMouseWheel=nS.bind(this),this._onKeyDown=iS.bind(this),this._onTouchStart=rS.bind(this),this._onTouchMove=sS.bind(this),this._onMouseDown=eS.bind(this),this._onMouseMove=tS.bind(this),this._interceptControlDown=oS.bind(this),this._interceptControlUp=lS.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Lh),this.update(),this.state=Et.NONE}update(e=null){const t=this.object.position;Ht.copy(t).sub(this.target),Ht.applyQuaternion(this._quat),this._spherical.setFromVector3(Ht),this.autoRotate&&this.state===Et.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=vn:i>Math.PI&&(i-=vn),r<-Math.PI?r+=vn:r>Math.PI&&(r-=vn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Ht.setFromSpherical(this._spherical),Ht.applyQuaternion(this._quatInverse),t.copy(this.target).add(Ht),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Ht.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const o=new G(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new G(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Ht.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(so.origin.copy(this.object.position),so.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(so.direction))<Yy?this.object.lookAt(this.target):(Uh.setFromNormalAndCoplanarPoint(this.object.up,this.target),so.intersectPlane(Uh,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Xl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Xl||this._lastTargetPosition.distanceToSquared(this.target)>Xl?(this.dispatchEvent(Lh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?vn/60*this.autoRotateSpeed*e:vn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Ht.setFromMatrixColumn(t,0),Ht.multiplyScalar(-e),this._panOffset.add(Ht)}_panUp(e,t){this.screenSpacePanning===!0?Ht.setFromMatrixColumn(t,1):(Ht.setFromMatrixColumn(t,0),Ht.crossVectors(this.object.up,Ht)),Ht.multiplyScalar(e),this._panOffset.add(Ht)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;Ht.copy(r).sub(this.target);let s=Ht.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=e-i.left,s=t-i.top,a=i.width,o=i.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new it,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Zy(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function Jy(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Qy(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Gp),this.state=Et.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function eS(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case vs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Et.DOLLY;break;case vs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Et.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Et.ROTATE}break;case vs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Et.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Et.PAN}break;default:this.state=Et.NONE}this.state!==Et.NONE&&this.dispatchEvent(ju)}function tS(n){switch(this.state){case Et.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Et.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Et.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function nS(n){this.enabled===!1||this.enableZoom===!1||this.state!==Et.NONE||(n.preventDefault(),this.dispatchEvent(ju),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Gp))}function iS(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function rS(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case os.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Et.TOUCH_ROTATE;break;case os.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Et.TOUCH_PAN;break;default:this.state=Et.NONE}break;case 2:switch(this.touches.TWO){case os.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Et.TOUCH_DOLLY_PAN;break;case os.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Et.TOUCH_DOLLY_ROTATE;break;default:this.state=Et.NONE}break;default:this.state=Et.NONE}this.state!==Et.NONE&&this.dispatchEvent(ju)}function sS(n){switch(this._trackPointer(n),this.state){case Et.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Et.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Et.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Et.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Et.NONE}}function aS(n){this.enabled!==!1&&n.preventDefault()}function oS(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function lS(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const ot={Position:0,Direction:1,Right:2,Up:3,Light:4,ShutterDepth:5,ShutterAngle:6,Barndoor:7,Extra:8},_n=9,Rn=16,Mo=1.1,Ih=`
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
  l.pos = lampAt(i, ${ot.Position});
  l.dir = lampAt(i, ${ot.Direction});
  l.right = lampAt(i, ${ot.Right});
  l.up = lampAt(i, ${ot.Up});
  l.light = lampAt(i, ${ot.Light});
  l.depth = lampAt(i, ${ot.ShutterDepth});
  l.angle = lampAt(i, ${ot.ShutterAngle});
  l.door = lampAt(i, ${ot.Barndoor});
  l.extra = lampAt(i, ${ot.Extra});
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
  vec2 uv = p / ${Mo.toFixed(2)} * 0.5 + 0.5;
  if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) return 1.0;
  vec2 cell = vec2(mod(tile, ${Rn}.0), floor(tile / ${Rn}.0));
  float stored = textureLod(occlusionAtlas, (cell + uv) / ${Rn}.0, 0.0).r * l.extra.w;
  return z <= stored + 0.03 + 0.01 * z ? 1.0 : 0.0;
}

// A world point in the lamp's beam space: xy = mask position (field edge = 1), z = depth along the axis.
vec3 lampSpace(Lamp l, vec3 world) {
  vec3 v = world - l.pos.xyz;
  float z = dot(v, l.dir.xyz);
  vec2 q = vec2(dot(v, l.right.xyz), dot(v, l.up.xyz));
  return vec3(q / max(z * l.pos.w, 1e-4), z);
}
`;function cS(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,l=new Sn;let c=0;for(let u=0;u<n.length;++u){const d=n[u];let p=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in d.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(d.attributes[g]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in d.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[g]===void 0&&(a[g]=[]),a[g].push(d.morphAttributes[g])}if(e){let g;if(t)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,u),c+=g}}if(t){let u=0;const d=[];for(let p=0;p<n.length;++p){const g=n[p].index;for(let v=0;v<g.count;++v)d.push(g.getX(v)+u);u+=n[p].attributes.position.count}l.setIndex(d)}for(const u in s){const d=Nh(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(const u in a){const d=a[u][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let p=0;p<d;++p){const g=[];for(let _=0;_<a[u].length;++_)g.push(a[u][_][p]);const v=Nh(g);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(v)}}return l}function Nh(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const a=new e(s),o=new fn(a,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const d=l/t;for(let p=0,g=u.count;p<g;p++)for(let v=0;v<t;v++){const _=u.getComponent(p,v);o.setComponent(p+d,v,_)}}else a.set(u.array,l);l+=u.count*t}return r!==void 0&&(o.gpuType=r),o}const uS=16;function dS(n,e){const i=2*Math.PI/e;let r=0;for(let s=0;s<64;s++){const a=n*i*Math.cos(i*(s+.5)*e/64);r+=Math.sqrt(1+a*a)}return r/64}function hS(n,e){if(n<=0)return 0;let t=0,i=e*8;for(let r=0;r<40;r++){const s=(t+i)/2;dS(s,e)<1+n?t=s:i=s}return t}function ru(n,e){return Math.max(1,Math.round(n/e))}function kh(n,e,t,i){const r=(1+t)*n/e;if(r<=1.0001)return 0;const s=e/ru(n,i);return hS(r-1,i)*s/i}function Wp(n,e){const t=Math.max(n.width,.01),i=Math.max(n.fullness,0)/100,r=n.pleatSpacing;if(!n.split)return[{x0:-t/2,width:t,periods:ru(t,r),amplitude:kh(t,t,i,r),fromLeft:!0}];const s=t/2,a=Math.min(100,Math.max(0,e))/100,o=s*(1-(1-n.gatheredWidth)*a),l=kh(s,o,i,r),c=ru(s,r);return[{x0:-s,width:o,periods:c,amplitude:l,fromLeft:!0},{x0:s-o,width:o,periods:c,amplitude:l,fromLeft:!1}]}function fS(n,e){return e||n.amplitude>0?n.periods*uS+1:2}function pS(n,e,t,i){const r=2*Math.PI*t.periods/t.width;for(let s=0;s<e;s++){const a=s/(e-1),o=t.x0+a*t.width,l=r*(t.fromLeft?o-t.x0:t.x0+t.width-o),c=t.amplitude*Math.sin(l);n.set([o,0,c,o,i,c],s*6)}}function mS(n){const e=[];for(let t=0;t<n-1;t++){const i=2*t,r=i+1,s=i+2,a=i+3;e.push(i,s,a,i,a,r)}return e}function gS(n){const e=Math.max(0,n.width/2-n.legThickness/2),t=Math.max(0,n.depth/2-n.legThickness/2);return[[-e,-t],[e,-t],[e,t],[-e,t]]}const fi=.005;function vS(n,e,t){const i=n/2,r=e/2,s=[-i,0,-r],a=[i,0,-r],o=[i,0,r],l=[-i,0,r],c=[0,t,0],u=[o,a,c,a,s,c,s,l,c,l,o,c,s,a,o,s,o,l],d=new Sn;return d.setAttribute("position",new Yn(u.flat(),3)),d.computeVertexNormals(),d}function _S(n){const e=Math.max(n.width,fi),t=Math.max(n.depth,fi),i=Math.max(n.height,fi),r=Math.min(Math.max(n.topThickness,fi),i),s=Math.max(n.legThickness,fi),a=Math.max(i-r,fi),o=[new Ln(e,r,t).translate(0,i-r/2,0)];for(const[c,u]of gS(n))o.push(new Ln(s,a,s).translate(c,a/2,u));const l=cS(o);for(const c of o)c.dispose();return l}function xS(n){const e=new Sn;return e.setAttribute("position",new fn(new Float32Array(n*6),3)),e.setIndex(mS(n)),e}function bS(n,e){const t=Math.max(n.width,fi),i=Math.max(n.depth,fi),r=Math.max(n.height,fi);switch(n.shape){case"pyramid":return{geometries:[vS(t,i,r)],cloths:[]};case"table":return{geometries:[_S(n)],cloths:[]};case"curtain":{const s=Wp(n,e).map(a=>{const o=fS(a,n.split);return{geometry:xS(o),columns:o}});return su(s,n,e),{geometries:s.map(a=>a.geometry),cloths:s}}default:return{geometries:[new Ln(t,r,i).translate(0,r/2,0)],cloths:[]}}}function su(n,e,t){const i=Wp(e,t),r=Math.max(e.height,fi);n.forEach((s,a)=>{const o=s.geometry.getAttribute("position");pS(o.array,s.columns,i[a],r),o.needsUpdate=!0,s.geometry.computeVertexNormals(),s.geometry.computeBoundingBox(),s.geometry.computeBoundingSphere()})}function Fh(n,e){const t=Math.PI/180;n.position.set(...e.position),n.rotation.set(e.rotationX*t,e.rotation*t,e.rotationZ*t,"YXZ"),n.updateMatrixWorld(!0)}const $u=[{kind:"hall",label:"Zaal",title:"Vanuit de zaal, achter het publiek (toets 1)"},{kind:"top",label:"Bovenaanzicht",title:"Recht van boven, zoals het plan: publiek onderaan (toets 2)"},{kind:"side",label:"Zijaanzicht",title:"Van opzij, vanaf jardin (links vanuit de zaal), publiek rechts (toets 3)"},{kind:"seat",label:"Vanaf een stoel",title:"Wat een toeschouwer op een stoel ziet (toets 4)"}];function Xp(n){return $u.some(e=>e.kind===n)}const jp=[{quality:"low",label:"laag"},{quality:"normal",label:"normaal"},{quality:"high",label:"hoog"}];function au(n){return jp.some(e=>e.quality===n)}function MS(n){return n.mobile||n.cores!==void 0&&n.cores<=4||n.memoryGb!==void 0&&n.memoryGb<=4||!n.floatTargets?"low":"normal"}function yS(n,e,t){return au(n)?n:au(e)?e:MS(t())}const SS={low:{pixelRatioCap:1,beamDivisor:4,beamSteps:8,tileSize:128},normal:{pixelRatioCap:2,beamDivisor:2,beamSteps:16,tileSize:256},high:{pixelRatioCap:2,beamDivisor:1,beamSteps:32,tileSize:256}},ou={position:[0,3.2,17],target:[0,1.6,-3],fov:45},Oh=30,wS=45;function $p(n){const e={minX:-7,maxX:7,minZ:-9,maxZ:2,maxY:8},t=n.boxes.filter(i=>!i.piece);t.length>0&&(e.minX=Math.min(...t.map(i=>i.center[0]-i.size[0]/2)),e.maxX=Math.max(...t.map(i=>i.center[0]+i.size[0]/2)),e.minZ=Math.min(...t.map(i=>i.center[2]-i.size[2]/2)),e.maxZ=Math.max(...t.map(i=>i.center[2]+i.size[2]/2)),e.maxY=Math.max(...t.map(i=>i.center[1]+i.size[1]/2)));for(const i of n.lamps)e.maxY=Math.max(e.maxY,i.position[1]);return e}function zh(n,e,t,i){const r=Math.tan(t*Math.PI/360);return Math.max(e/r,n/(r*i))*1.08}function qp(n){if(n.seats&&n.seats.length>0)return n.seats;const e=$p(n),t=e.maxZ,i=[0,1.2,Math.min(0,e.minZ)*.4],r=o=>t+.5+o+.5,s=o=>-1+o*.27+1.2,a=Math.min(e.maxX-e.minX,13)/2-.26;return[{name:"Eerste rij midden",eye:[0,s(0),r(0)],lookAt:i,fromVenue:!1},{name:"Laatste rij midden",eye:[0,s(14),r(14)],lookAt:i,fromVenue:!1},{name:"Eerste rij uiterst links",eye:[-a,s(0),r(0)],lookAt:i,fromVenue:!1},{name:"Eerste rij uiterst rechts",eye:[a,s(0),r(0)],lookAt:i,fromVenue:!1}]}function Yp(n,e,t,i=0){const r=$p(e),s=(r.minX+r.maxX)/2,a=(r.minZ+r.maxZ)/2;switch(n){case"top":{const o=Math.max(zh((r.maxX-r.minX)/2,(r.maxZ-r.minZ)/2,Oh,t),r.maxY+2);return{position:[s,o,a+o*.001],target:[s,0,a],fov:Oh}}case"side":{const o=ou.fov,l=zh((r.maxZ-r.minZ)/2,r.maxY/2,o,t);return{position:[r.minX-l,r.maxY/2,a],target:[s,r.maxY/2,a],fov:o}}case"seat":{const o=qp(e),l=o[Math.min(Math.max(0,i),o.length-1)];return{position:[...l.eye],target:[...l.lookAt],fov:wS}}default:return ou}}const Bh=1/2e3,ES=.6,Hh=4;function TS(n){const e=parseInt(n.replace("#","").slice(0,6),16);return Number.isNaN(e)?[1,1,1]:[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255]}const AS=450;function RS(n,e,t){const i=Math.asin(Ap.clamp(e.y,-1,1))+t;return i>=-.02||n.y<=0?40:Math.min(40,n.y/-Math.sin(i)*Math.cos(t)+.5)}class an{constructor(e,t,i={}){this.host=e,this.lamps=t.lamps,this.looks=new Float32Array(this.lamps.length*Cn),this.lamps.forEach((a,o)=>{const l=o*Cn,c=new G(...a.focus).sub(new G(...a.position)).normalize();this.looks.set([0,...TS(a.color),c.x,c.y,c.z,a.fieldAngle,a.candela],l)}),this.quality=i.quality??"normal",this.settings=SS[this.quality],this.renderer=new Gy({antialias:!1,preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(i.pixelRatio??Math.min(window.devicePixelRatio,this.settings.pixelRatioCap)),this.renderer.info.autoReset=!1,this.renderer.autoClear=!1,e.appendChild(this.renderer.domElement),this.camera=new bn(45,16/9,.1,100),this.controls=new Ky(this.camera,this.renderer.domElement),this.placeCamera(i.view??ou),this.controls.addEventListener("change",()=>this.stale=!0),this.controls.addEventListener("start",()=>this.move=null);const r=Math.max(1,this.lamps.length);this.lampData=new Float32Array(_n*r*4),this.lampTable=new Wy(this.lampData,_n,r,jn,ri),this.lampTable.minFilter=this.lampTable.magFilter=nn;const s=this.settings.tileSize;this.occlusion=new _i(s*Rn,s*Rn,{type:ri,format:ku,minFilter:nn,magFilter:nn,depthBuffer:!0}),this.occlusionMaterial=new $n({glslVersion:ls,uniforms:{range:{value:30}},vertexShader:`
        out float viewDepth;
        void main() {
          vec4 view = modelViewMatrix * vec4(position, 1.0);
          viewDepth = -view.z;
          gl_Position = projectionMatrix * view;
        }`,fragmentShader:`
        uniform float range;
        in float viewDepth;
        out vec4 color;
        void main() { color = vec4(viewDepth / range, 0.0, 0.0, 1.0); }`,side:ni}),this.sceneTarget=this.makeSceneTarget(1,1),this.beamTarget=this.makeBeamTarget(1,1),this.composite=new Bt(new wa(2,2),this.compositeMaterial()),this.compositeScene.add(this.composite),this.fillLampTable(),this.buildStage(t),this.buildBeams(),this.lamps.forEach((a,o)=>this.dirtyOcclusion.add(o)),this.resize(),this.observer=new ResizeObserver(()=>this.resize()),this.observer.observe(e)}stats={frames:0,drawCalls:0,occlusionRenders:0,maskRenders:0,tableUploads:0,cpuMs:0};renderer;camera;controls;world=new Qa;occluders=new Qa;beams=new Qa;lampTable;lampData;occlusion;occlusionMaterial;sceneTarget;beamTarget;composite;compositeScene=new Qa;screenCamera=new Op(-1,1,1,-1,0,1);surfaceMaterials=[];beamMaterials=[];bodies=[];marker=new bo(new jy(new Ln(.45,.45,.6)),new No({color:5088255}));groupMarkers=[];sightRays=null;pieces=new Map;curtains=new Map;staleScenery=new Set;pieceBoxes=new Map;actors=new Map;figure=new Ln(1,1,1).translate(0,.5,0);blockingMarker=new $y(new pi,5227511);blockingSelected=null;beamMeshes=[];lamps;looks;staleAim=new Set;dirtyOcclusion=new Set;levelsDirty=!0;haze=.4;stale=!0;quality;settings;move=null;observer;dispose(){this.setSightRays([]),this.observer.disconnect(),this.controls.dispose();for(const e of[this.world,this.occluders,this.beams,this.compositeScene])e.traverse(t=>{t instanceof Bt&&(t.geometry.dispose(),(Array.isArray(t.material)?t.material:[t.material]).forEach(i=>i.dispose()))});this.lampTable.dispose(),this.occlusion.dispose(),this.sceneTarget.dispose(),this.beamTarget.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}setHaze(e){this.haze=e,this.stale=!0;for(const t of this.beamMaterials)t.uniforms.haze.value=e}setLevels(e){const t=Float32Array.from(this.looks);for(let i=0;i<this.lamps.length;i++)t[i*Cn+Mt.Level]=e[i]??0;this.setLooks(t)}setLooks(e,t=!0){const i=new ut;for(let s=0;s<this.lamps.length;s++){const a=s*Cn;let o=!1,l=!1;for(let c=0;c<Cn;c++){const u=e[a+c]??this.looks[a+c];this.looks[a+c]!==u&&(this.looks[a+c]=u,c>=Mt.DirX&&c<=Mt.Field&&(l=!0),c!==Mt.Field&&(o=!0))}if(o){i.setRGB(this.looks[a+Mt.Red],this.looks[a+Mt.Green],this.looks[a+Mt.Blue],Pn);const c=this.looks[a+Mt.Candela]*this.looks[a+Mt.Level];this.beamMeshes[s]&&(this.beamMeshes[s].visible=c>0),this.lampData.set([i.r*c,i.g*c,i.b*c],(s*_n+ot.Light)*4),this.levelsDirty=!0}l&&(this.writeGeometry(s),this.placeBeam(s),this.staleAim.add(s),this.lampData[(s*_n+ot.Extra)*4+2]=-1,this.levelsDirty=!0)}let r=t?1/0:Hh;for(const s of this.staleAim){if(r--<=0)break;this.staleAim.delete(s),this.dirtyOcclusion.add(s)}}lookOf(e){return Array.from(this.looks.subarray(e*Cn,(e+1)*Cn))}get view(){const e=this.camera.position,t=this.controls.target;return{position:[e.x,e.y,e.z],target:[t.x,t.y,t.z],fov:this.camera.fov}}get aspect(){return this.camera.aspect}setView(e,t=!0){this.move=t?{from:this.view,to:e,start:performance.now()}:null,t||this.placeCamera(e),this.stale=!0}get moving(){return this.move!==null}placeCamera(e){this.camera.position.set(...e.position),this.controls.target.set(...e.target),this.camera.fov!==e.fov&&(this.camera.fov=e.fov,this.camera.updateProjectionMatrix()),this.controls.update(),this.stale=!0}stepMove(e){if(!this.move)return;const{from:t,to:i,start:r}=this.move,s=Math.min(1,(e-r)/AS),a=s*s*(3-2*s),o=(l,c)=>l.map((u,d)=>u+(c[d]-u)*a);this.placeCamera({position:o(t.position,i.position),target:o(t.target,i.target),fov:t.fov+(i.fov-t.fov)*a}),s>=1&&(this.move=null)}curtainOpen(e){return this.curtains.get(e)?.open}get curtainsMoving(){return[...this.curtains.values()].some(e=>e.duration>0)}stepCurtains(e){let t=!1;for(const[r,s]of this.curtains){if(s.duration<=0)continue;const a=Math.min(1,Math.max(0,(e-s.start)/s.duration)),o=a>=1?s.to:s.from+(s.to-s.from)*a*a*(3-2*a);if(a>=1?s.duration=0:t=!0,o===s.open)continue;const l=this.pieces.get(r),c=[an.boundsOf(l)];s.open=o,su(s.cloths,s.shape,o),c.push(an.boundsOf(l)),this.dirtyLampsSeeing(c.filter(u=>!!u),this.staleScenery),this.stale=!0,this.blockingSelected?.id===r&&this.updateBlockingMarker()}let i=t?Hh:1/0;for(const r of this.staleScenery){if(i--<=0)break;this.staleScenery.delete(r),this.dirtyOcclusion.add(r)}}renderIfStale(){return this.stepMove(performance.now()),this.curtains.size>0&&this.stepCurtains(performance.now()),!this.stale&&!this.levelsDirty&&this.dirtyOcclusion.size===0?!1:(this.render(),!0)}render(){this.stale=!1;const e=performance.now();this.renderer.info.reset(),this.stats.tableUploads=0,this.levelsDirty&&(this.lampTable.needsUpdate=!0,this.levelsDirty=!1,this.stats.tableUploads=1),this.renderOcclusion(),this.renderer.setRenderTarget(this.sceneTarget),this.renderer.setClearColor(0,1),this.renderer.clear(),this.renderer.render(this.world,this.camera);for(const t of this.beamMaterials)t.uniforms.sceneDepth.value=this.sceneTarget.depthTexture,t.uniforms.inverseProjection.value.copy(this.camera.projectionMatrixInverse),t.uniforms.cameraWorld.value.copy(this.camera.matrixWorld);this.renderer.setRenderTarget(this.beamTarget),this.renderer.setClearColor(0,0),this.renderer.clear(),this.haze>0&&this.renderer.render(this.beams,this.camera),this.renderer.setRenderTarget(null),this.renderer.clear(),this.renderer.render(this.compositeScene,this.screenCamera),this.stats.drawCalls=this.renderer.info.render.calls,this.stats.frames++,this.stats.cpuMs=performance.now()-e}pick(e,t){const i=this.renderer.domElement.getBoundingClientRect(),r=new it((e-i.left)/i.width*2-1,-((t-i.top)/i.height)*2+1),s=new Ch;s.setFromCamera(r,this.camera);let a=null,o=1/0;const l=new pi,c=new G;for(const u of this.bodies)if(l.setFromObject(u).expandByScalar(.2),s.ray.intersectBox(l,c)){const d=c.distanceTo(this.camera.position);d<o&&(o=d,a=u.userData.lamp)}return a}select(e,t=[]){const i=e===null?void 0:this.bodies[e];this.marker.visible=!!i,i&&(this.marker.position.copy(i.position),this.marker.quaternion.copy(i.quaternion));for(const r of this.groupMarkers)this.world.remove(r);this.groupMarkers=t.filter(r=>r!==e&&this.bodies[r]).map(r=>{const s=new bo(this.marker.geometry,this.marker.material);return s.position.copy(this.bodies[r].position),s.quaternion.copy(this.bodies[r].quaternion),s.userData.groupMarker=r,this.world.add(s),s}),this.stale=!0}get groupOutlined(){return this.groupMarkers.length}setStage(e,t=!1,i=performance.now()){const r=[];for(const[s,a]of this.curtains){const o=e.opens?.[s];if(o===void 0)continue;const l=t?e.openTimes?.[s]??0:0;if(l>0&&o!==a.open){Object.assign(a,{from:a.open,to:o,start:i,duration:l*1e3}),this.stale=!0;continue}if(a.duration>0&&a.to===o||(a.duration=0,a.to=o,a.open===o))continue;const c=an.boundsOf(this.pieces.get(s));c&&r.push(c),a.open=o,su(a.cloths,a.shape,o);const u=an.boundsOf(this.pieces.get(s));u&&r.push(u),this.stale=!0}for(const[s,a]of this.pieces){const o=e.pieces?.[s]??!0;if(a[0].visible===o)continue;const l=an.boundsOf(a)??(a[0].updateMatrixWorld(),new pi().setFromObject(a[0]));r.push(l);for(const c of a)c.visible=o}for(const s of e.actors??[]){const a=this.actors.get(s.id);if(!a)continue;const[o,l,c]=s.pose==="lying"?[.45,.3,a.height]:s.pose==="seated"?[.45,a.height*.72,.6]:[.45,a.height,.3],u=an.boundsOf(a.meshes);let d=!1;for(const g of a.meshes){const v=g.matrix.clone(),_=g.visible;g.visible=s.visible,g.position.set(...s.position),g.rotation.y=s.facing*Math.PI/180,g.scale.set(o,l,c),g.updateMatrix(),g.updateMatrixWorld(),(_!==g.visible||!v.equals(g.matrix))&&(d=!0)}if(!d)continue;u&&r.push(u);const p=an.boundsOf(a.meshes);p&&r.push(p)}this.dirtyLampsSeeing(r),this.updateBlockingMarker()}setSightRays(e){if(this.sightRays&&(this.world.remove(this.sightRays),this.sightRays.geometry.dispose(),this.sightRays.material.dispose(),this.sightRays=null,this.stale=!0),e.length===0)return;const t=new Float32Array(e.length*6),i=new Float32Array(e.length*6);e.forEach((a,o)=>{t.set([...a.from,...a.to],o*6);const l=new ut(a.color);i.set([l.r,l.g,l.b,l.r,l.g,l.b],o*6)});const r=new Sn;r.setAttribute("position",new fn(t,3)),r.setAttribute("color",new fn(i,3));const s=new No({vertexColors:!0,depthTest:!1,transparent:!0,opacity:.9});this.sightRays=new bo(r,s),this.sightRays.renderOrder=10,this.world.add(this.sightRays),this.stale=!0}get sightRayCount(){return this.sightRays?this.sightRays.geometry.getAttribute("position").count/2:0}occludersChanged(){this.lamps.forEach((e,t)=>this.dirtyOcclusion.add(t)),this.stale=!0}addPiece(e,t,i){const{geometries:r,cloths:s}=bS(t,i),a=t.shape==="curtain",o=this.surfaceMaterial(new ut(e.color),t.opacity,a),l=new us;for(const u of r){const d=new Bt(u,o);d.userData.piece=e.piece,l.add(d)}Fh(l,t),this.world.add(l);const c=[l];if(e.occluder){const u=new us;for(const d of r)u.add(new Bt(d,this.occlusionMaterial));Fh(u,t),this.occluders.add(u),c.push(u)}this.pieces.set(e.piece,c),this.pieceBoxes.set(e.piece,JSON.stringify(e)),t.split?this.curtains.set(e.piece,{shape:t,cloths:s,open:i,from:i,to:i,start:0,duration:0}):this.curtains.delete(e.piece)}addBox(e,t=0){if(e.piece&&e.shape){this.addPiece(e,e.shape,t);return}const i=new Ln(...e.size),r=new Bt(i,this.surfaceMaterial(new ut(e.color)));r.position.set(...e.center),r.rotation.y=e.rotationY*Math.PI/180,r.updateMatrixWorld(),this.world.add(r);const s=[r];if(e.occluder){const a=new Bt(i,this.occlusionMaterial);a.position.copy(r.position),a.rotation.copy(r.rotation),a.updateMatrixWorld(),this.occluders.add(a),s.push(a)}e.piece&&(r.userData.piece=e.piece,this.pieces.set(e.piece,s),this.pieceBoxes.set(e.piece,JSON.stringify(e)))}addFigure(e){const t=new Bt(this.figure,this.surfaceMaterial(new ut(e.color))),i=new Bt(this.figure,this.occlusionMaterial);t.visible=i.visible=!1,t.userData.actor=e.id,this.world.add(t),this.occluders.add(i),this.actors.set(e.id,{height:e.height,color:e.color,meshes:[t,i]})}removeMeshes(e,t){for(const i of e)i.removeFromParent(),i.traverse(r=>{r instanceof Bt&&(r.material!==this.occlusionMaterial&&r.material.dispose(),t&&r.geometry.dispose())})}static boundsOf(e){const t=e[0];return t?.visible?(t.updateMatrixWorld(),new pi().setFromObject(t)):null}syncBlocking(e,t){const i=[],r=new Set(e.map(a=>a.piece));for(const[a,o]of[...this.pieces]){if(r.has(a))continue;const l=an.boundsOf(o);l&&i.push(l),this.removeMeshes(o,!0),this.pieces.delete(a),this.pieceBoxes.delete(a),this.curtains.delete(a)}for(const a of e){if(!a.piece||this.pieceBoxes.get(a.piece)===JSON.stringify(a))continue;const o=this.pieces.get(a.piece);let l=!0;const c=this.curtains.get(a.piece)?.to??0;if(o){l=o[0].visible;const p=an.boundsOf(o);p&&i.push(p),this.removeMeshes(o,!0)}this.addBox(a,c);const u=this.pieces.get(a.piece);for(const p of u)p.visible=l;const d=an.boundsOf(u);d&&i.push(d)}const s=new Set(t.map(a=>a.id));for(const[a,o]of[...this.actors]){if(s.has(a))continue;const l=an.boundsOf(o.meshes);l&&i.push(l),this.removeMeshes(o.meshes,!1),this.actors.delete(a)}for(const a of t){const o=this.actors.get(a.id);if(!o)this.addFigure(a);else{if(o.color!==a.color){const l=new ut(a.color);o.meshes[0].material.uniforms.albedo.value.set(l.r,l.g,l.b),o.color=a.color}o.height=a.height}}this.dirtyLampsSeeing(i),this.updateBlockingMarker(),this.stale=!0}pickBlocking(e,t){const i=this.rayAt(e,t),r=[...[...this.actors.values()].map(o=>o.meshes[0]),...[...this.pieces.values()].map(o=>o[0])].filter(o=>o.visible),s=i.intersectObjects(r,!0)[0];if(!s)return null;const a=s.object.userData;return a.actor?{kind:"actor",id:a.actor,distance:s.distance}:{kind:"piece",id:a.piece,distance:s.distance}}floorPoint(e,t){const i=new G;return this.rayAt(e,t).ray.intersectPlane(new di(new G(0,1,0),0),i)?[i.x,i.z]:null}aimPoint(e,t){const i=this.rayAt(e,t),r=[...[...this.actors.values()].map(o=>o.meshes[0]),...[...this.pieces.values()].map(o=>o[0])].filter(o=>o.visible),s=i.intersectObjects(r,!0)[0];if(s)return[s.point.x,s.point.y,s.point.z];const a=new G;return i.ray.intersectPlane(new di(new G(0,1,0),0),a)?[a.x,0,a.z]:null}lampDistance(e,t,i){const r=this.bodies[i],s=new G;return!r||!this.rayAt(e,t).ray.intersectBox(new pi().setFromObject(r),s)?1/0:s.distanceTo(this.camera.position)}dragTo(e,t,i){const r=e.kind==="actor"?this.actors.get(e.id)?.meshes:this.pieces.get(e.id);if(!r)return;const s=[],a=an.boundsOf(r);a&&s.push(a);for(const l of r)l.position.x=t,l.position.z=i,l.updateMatrix(),l.updateMatrixWorld();const o=an.boundsOf(r);o&&s.push(o),this.dirtyLampsSeeing(s),this.updateBlockingMarker(),this.stale=!0}set cameraControls(e){this.controls.enabled=e}selectBlocking(e){this.blockingSelected=e,this.updateBlockingMarker(),this.stale=!0}updateBlockingMarker(){const e=this.blockingSelected,t=e?e.kind==="actor"?this.actors.get(e.id)?.meshes[0]:this.pieces.get(e.id)?.[0]:void 0;this.blockingMarker.visible=!!t?.visible,t?.visible&&(t.updateMatrixWorld(),this.blockingMarker.box.setFromObject(t).expandByScalar(.03))}rayAt(e,t){const i=this.renderer.domElement.getBoundingClientRect(),r=new it((e-i.left)/i.width*2-1,-((t-i.top)/i.height)*2+1),s=new Ch;return s.setFromCamera(r,this.camera),s}dirtyLampsSeeing(e,t=this.dirtyOcclusion){if(e.length===0)return;const i=new bn(90,1,.05,40),r=new Gu,s=new Ut;this.lamps.forEach((a,o)=>{this.dirtyOcclusion.has(o)||t.has(o)||(this.occlusionCamera(o,i),r.setFromProjectionMatrix(s.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse)),e.some(l=>r.intersectsBox(l))&&t.add(o))}),this.stale=!0}occlusionCamera(e,t){const i=e*_n*4,r=this.lampData[i+ot.Position*4+3],s=this.lampData[i+ot.Extra*4+3],a=this.lamps[e];return t.fov=2*Math.atan(r*Mo)*180/Math.PI,t.far=s,t.position.set(...a.position),t.up.set(this.lampData[i+ot.Up*4],this.lampData[i+ot.Up*4+1],this.lampData[i+ot.Up*4+2]),t.lookAt(new G(...a.position).add(this.direction(e))),t.updateProjectionMatrix(),t.updateMatrixWorld(),s}resize(){const e=Math.max(1,this.host.clientWidth),t=Math.max(1,this.host.clientHeight);this.renderer.setSize(e,t,!0),this.camera.aspect=e/t,this.camera.updateProjectionMatrix();const i=this.renderer.getPixelRatio();this.sceneTarget.dispose(),this.beamTarget.dispose(),this.sceneTarget=this.makeSceneTarget(Math.round(e*i),Math.round(t*i));const r=this.settings.beamDivisor;this.beamTarget=this.makeBeamTarget(Math.max(1,Math.round(e*i/r)),Math.max(1,Math.round(t*i/r)));const s=this.composite.material;s.uniforms.sceneColor.value=this.sceneTarget.texture,s.uniforms.beamColor.value=this.beamTarget.texture;for(const a of this.beamMaterials)a.uniforms.screenSize.value.set(e*i,t*i);this.stale=!0}makeSceneTarget(e,t){const i=new _i(e,t,{type:Nr});return i.depthTexture=new Xu(e,t,cr),i}makeBeamTarget(e,t){return new _i(e,t,{type:Nr,depthBuffer:!1})}fillLampTable(){this.lamps.forEach((e,t)=>this.writeMechanics(t)),this.lampTable.needsUpdate=!0}updateLamp(e,t){if(e<0||e>=this.lamps.length)return;this.lamps[e]=t;const i=(e*_n+ot.Light)*4,r=Array.from(this.lampData.subarray(i,i+3)),s=(e*_n+ot.Extra)*4+2,a=this.lampData[s];this.writeMechanics(e),this.lampData.set(r,i),this.lampData[s]=a,this.levelsDirty=!0,this.stale=!0}writeMechanics(e){const t=this.lamps[e],i=t.shutters,r=t.barndoors,s=(a,o)=>this.lampData.set(o,(e*_n+a)*4);s(ot.Right,[0,0,0,t.falloff]),s(ot.Up,[0,0,0,t.iris]),s(ot.Light,[0,0,0,i?1:0]),s(ot.ShutterDepth,i?[i[0],i[2],i[4],i[6]]:[0,0,0,0]),s(ot.ShutterAngle,i?[i[1],i[3],i[5],i[7]]:[0,0,0,0]),s(ot.Barndoor,r?[r[0],r[1],r[2],r[3]]:[0,0,0,0]),s(ot.Extra,[i?i[8]:0,r?r[4]:0,e<Rn*Rn?e:-1,0]),this.writeGeometry(e)}lampRow(e){return Array.from(this.lampData.subarray(e*_n*4,(e+1)*_n*4))}direction(e){const t=e*Cn;return new G(this.looks[t+Mt.DirX],this.looks[t+Mt.DirY],this.looks[t+Mt.DirZ]).normalize()}writeGeometry(e){const t=this.lamps[e],i=new G(0,1,0),r=new G(...t.position),s=this.direction(e),a=this.looks[e*Cn+Mt.Field],o=new G().crossVectors(s,Math.abs(s.y)>.999?new G(0,0,-1):i).normalize(),l=new G().crossVectors(o,s).normalize(),c=Math.tan(a/2*Math.PI/180),u=RS(r,s,a*Math.PI/360),d=e*_n*4;this.lampData.set([r.x,r.y,r.z,c],d+ot.Position*4),this.lampData.set([s.x,s.y,s.z,t.softness],d+ot.Direction*4),this.lampData.set([o.x,o.y,o.z],d+ot.Right*4),this.lampData.set([l.x,l.y,l.z],d+ot.Up*4),this.lampData[d+ot.Extra*4+3]=u}placeBeam(e){const t=e*_n*4,i=this.lampData[t+ot.Position*4+3],r=this.lampData[t+ot.Extra*4+3],s=new G(...this.lamps[e].position).add(this.direction(e)),a=this.beamMeshes[e];if(a){a.lookAt(s);const o=i*Mo*r;a.scale.set(o,o,r)}this.bodies[e]?.lookAt(s)}buildStage(e){for(const r of e.boxes)this.addBox(r);for(const r of e.actors??[])this.addFigure(r);this.blockingMarker.visible=!1,this.world.add(this.blockingMarker);const t=new Ln(.25,.25,.4),i=new Vu({color:723723});this.lamps.forEach((r,s)=>{const a=new Bt(t,i);a.position.set(...r.position),a.lookAt(new G(...r.position).add(this.direction(s))),a.userData.lamp=s,this.bodies.push(a),this.world.add(a)}),this.marker.visible=!1,this.world.add(this.marker)}surfaceMaterial(e,t=1,i=!1){const r=new $n({glslVersion:ls,side:i?ni:ki,transparent:t<1,depthWrite:t>=1,uniforms:{lampData:{value:this.lampTable},lampCount:{value:this.lamps.length},occlusionAtlas:{value:this.occlusion.texture},albedo:{value:new G(e.r,e.g,e.b)},exposure:{value:Bh},opacity:{value:t}},vertexShader:`
        out vec3 worldPos;
        out vec3 worldNormal;
        void main() {
          vec4 w = modelMatrix * vec4(position, 1.0);
          worldPos = w.xyz;
          worldNormal = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,fragmentShader:`
        precision highp float;
        ${Ih}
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
            vec4 light = lampAt(i, ${ot.Light});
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
        }`});return this.surfaceMaterials.push(r),r}buildBeams(){const e=new Ln(2,2,1);e.translate(0,0,.5),this.lamps.forEach((t,i)=>{const r=i*_n*4,s=this.lampData[r+ot.Position*4+3],a=this.lampData[r+ot.Extra*4+3],o=this.beamMaterial(i),l=new Bt(e,o);l.position.set(...t.position),l.lookAt(new G(...t.position).add(this.direction(i)));const c=s*Mo*a;l.scale.set(c,c,a),l.frustumCulled=!1,l.visible=!1,this.beamMeshes.push(l),this.beams.add(l)})}beamMaterial(e){const t=new $n({glslVersion:ls,uniforms:{lampData:{value:this.lampTable},lampCount:{value:this.lamps.length},occlusionAtlas:{value:this.occlusion.texture},lampIndex:{value:e},haze:{value:this.haze},gain:{value:ES},sceneDepth:{value:null},screenSize:{value:new it(1,1)},inverseProjection:{value:new Ut},cameraWorld:{value:new Ut}},vertexShader:`
        out vec3 worldPos;
        void main() {
          vec4 w = modelMatrix * vec4(position, 1.0);
          worldPos = w.xyz;
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,fragmentShader:`
        precision highp float;
        ${Ih}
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
        }`,side:dn,transparent:!0,depthTest:!1,depthWrite:!1,blending:gc});return this.beamMaterials.push(t),t}compositeMaterial(){return new $n({glslVersion:ls,uniforms:{sceneColor:{value:null},beamColor:{value:null},exposure:{value:Bh}},vertexShader:`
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
        }`,depthTest:!1,depthWrite:!1})}renderOcclusion(){if(this.dirtyOcclusion.size===0)return;const e=new bn(90,1,.05,40),t=this.settings.tileSize;this.renderer.setRenderTarget(this.occlusion),this.occlusion.scissorTest=!0;for(const i of this.dirtyOcclusion){if(i>=Rn*Rn)continue;const r=i*_n*4,s=this.occlusionCamera(i,e);this.occlusionMaterial.uniforms.range.value=s;const a=i%Rn*t,o=Math.floor(i/Rn)*t;this.occlusion.viewport.set(a,o,t,t),this.occlusion.scissor.set(a,o,t,t),this.renderer.setRenderTarget(this.occlusion),this.renderer.setClearColor(16777215,1),this.renderer.clear(!0,!0,!1),this.renderer.render(this.occluders,e),this.stats.occlusionRenders++,this.lampData[r+ot.Extra*4+2]!==i&&(this.lampData[r+ot.Extra*4+2]=i,this.lampTable.needsUpdate=!0)}this.occlusion.scissorTest=!1,this.occlusion.viewport.set(0,0,t*Rn,t*Rn),this.dirtyOcclusion.clear()}}const CS="kloarte",PS=1,DS=/magicq|\.shw$|\.xhw$|status\.dat$/i;let jl;function LS(){return jl??=new Promise((n,e)=>{const t=indexedDB.open(CS,PS);t.onupgradeneeded=()=>{const i=t.result;i.createObjectStore("projects",{keyPath:"name"}),i.createObjectStore("files",{keyPath:["project","path"]}).createIndex("project","project")},t.onsuccess=()=>{t.result.onversionchange=()=>{t.result.close(),jl=void 0},n(t.result)},t.onerror=()=>e(t.error)}),jl}async function Ea(n,e){const t=await LS();return new Promise((i,r)=>{const s=t.transaction(["projects","files"],n),a=e(s.objectStore("projects"),s.objectStore("files"));s.oncomplete=()=>i(a),s.onerror=()=>r(s.error),s.onabort=()=>r(s.error??new Error("Transaction aborted"))})}function Kp(n){return{get result(){return n.result}}}let Vh=!1;async function Zp(){if(!Vh){Vh=!0;try{await navigator.storage?.persist?.()}catch{}}}function lu(n,e){if(!n.trim()||/[\\/]/.test(n))throw new Error(`Not a project name: ${n}`);if(e!==void 0&&(DS.test(e)||e.startsWith("/")||e.split("/").includes("..")))throw new Error(`Kloarte keeps no ${e}`)}async function US(){return[...(await Ea("readonly",e=>Kp(e.getAll()))).result].sort((e,t)=>e.name.localeCompare(t.name))}async function IS(n){return(await Ea("readonly",(t,i)=>Kp(i.index("project").getAll(IDBKeyRange.only(n))))).result}async function Gh(n,e){lu(n),e.forEach(t=>lu(n,t.path)),await Zp(),await Ea("readwrite",(t,i)=>{const r=i.index("project").getAllKeys(IDBKeyRange.only(n));r.onsuccess=()=>{for(const s of r.result)i.delete(s);for(const s of e)i.put(Jp(n,s.path,s.content));t.put({name:n,saved:new Date().toISOString(),files:e.length})}})}async function NS(n,e,t){lu(n,e),await Zp(),await Ea("readwrite",(i,r)=>{r.put(Jp(n,e,t));const s=r.index("project").count(IDBKeyRange.only(n));s.onsuccess=()=>i.put({name:n,saved:new Date().toISOString(),files:s.result})})}async function kS(n){await Ea("readwrite",(e,t)=>{const i=t.index("project").getAllKeys(IDBKeyRange.only(n));i.onsuccess=()=>i.result.forEach(r=>t.delete(r)),e.delete(n)})}function Jp(n,e,t){return typeof t=="string"?{project:n,path:e,text:t}:{project:n,path:e,blob:t}}const Qp=/\.(ya?ml|json)$/i,qu=/(^|\/)(\.git|\.vscode|node_modules)(\/|$)|magicq|\.shw$|\.xhw$|status\.dat$/i,FS=8*1024*1024;function Yu(n,e){return Qp.test(n)&&!qu.test(n)&&e<=FS}const OS=typeof window<"u"&&typeof window.showDirectoryPicker=="function";async function cu(n,e,t){for await(const[i,r]of n.entries()){const s=e+i;if(r.kind==="directory")qu.test(s+"/")||await cu(r,s+"/",t);else{const a=await r.getFile();Yu(s,a.size)&&t.push({path:s,text:await a.text()})}}}async function zS(n,e){const t=e.split("/");try{let i=n;for(const s of t.slice(0,-1))i=await i.getDirectoryHandle(s);return await(await(await i.getFileHandle(t[t.length-1])).getFile()).text()}catch(i){if(i.name==="NotFoundError")return;throw i}}async function BS(n,e,t){if(qu.test(e)||!Qp.test(e))throw new Error(`Kloarte writes no ${e}`);const i=e.split("/");let r=n;for(const o of i.slice(0,-1))r=await r.getDirectoryHandle(o,{create:!0});const a=await(await r.getFileHandle(i[i.length-1],{create:!0})).createWritable();await a.write(t),await a.close()}async function HS(){if(OS)try{const n=await window.showDirectoryPicker({id:"kloarte-project",mode:"readwrite"}),e=[];return await cu(n,"",e),{name:n.name,files:e,write:(t,i)=>BS(n,t,i),read:t=>zS(n,t),reread:async()=>{const t=[];return await cu(n,"",t),t}}}catch(n){if(n.name==="AbortError")return null;throw n}return new Promise(n=>{const e=document.createElement("input");e.type="file",e.webkitdirectory=!0,e.addEventListener("change",async()=>{const t=[...e.files??[]];if(t.length===0)return n(null);const i=t[0].webkitRelativePath.split("/")[0],r=[];for(const s of t){const a=s.webkitRelativePath.split("/").slice(1).join("/");Yu(a,s.size)&&r.push({path:a,text:await s.text()})}n({name:i,files:r})}),e.addEventListener("cancel",()=>n(null)),e.click()})}const VS=(()=>{const n=new Uint32Array(256);for(let e=0;e<256;e++){let t=e;for(let i=0;i<8;i++)t=t&1?3988292384^t>>>1:t>>>1;n[e]=t>>>0}return n})();function GS(n){let e=4294967295;for(let t=0;t<n.length;t++)e=VS[(e^n[t])&255]^e>>>8;return(e^4294967295)>>>0}function WS(n){const e=n.getHours()<<11|n.getMinutes()<<5|n.getSeconds()>>1,t=Math.max(1980,n.getFullYear())-1980<<9|n.getMonth()+1<<5|n.getDate();return[e,t]}function XS(n,e,t=new Date){const i=new TextEncoder,[r,s]=WS(t),a=[],o=[];let l=0;for(const p of e){const g=i.encode(`${n}/${p.path}`),v=i.encode(p.text),_=GS(v),m=new Uint8Array(30+g.length),f=new DataView(m.buffer);f.setUint32(0,67324752,!0),f.setUint16(4,20,!0),f.setUint16(6,2048,!0),f.setUint16(8,0,!0),f.setUint16(10,r,!0),f.setUint16(12,s,!0),f.setUint32(14,_,!0),f.setUint32(18,v.length,!0),f.setUint32(22,v.length,!0),f.setUint16(26,g.length,!0),m.set(g,30);const E=new Uint8Array(46+g.length),w=new DataView(E.buffer);w.setUint32(0,33639248,!0),w.setUint16(4,20,!0),w.setUint16(6,20,!0),w.setUint16(8,2048,!0),w.setUint16(10,0,!0),w.setUint16(12,r,!0),w.setUint16(14,s,!0),w.setUint32(16,_,!0),w.setUint32(20,v.length,!0),w.setUint32(24,v.length,!0),w.setUint16(28,g.length,!0),w.setUint32(42,l,!0),E.set(g,46),a.push(m,v),o.push(E),l+=m.length+v.length}const c=o.reduce((p,g)=>p+g.length,0),u=new Uint8Array(22),d=new DataView(u.buffer);return d.setUint32(0,101010256,!0),d.setUint16(8,e.length,!0),d.setUint16(10,e.length,!0),d.setUint32(12,c,!0),d.setUint32(16,l,!0),new Blob([...a,...o,u],{type:"application/zip"})}async function jS(n){const e=new Blob([n]).stream().pipeThrough(new DecompressionStream("deflate-raw"));return new Uint8Array(await new Response(e).arrayBuffer())}async function $S(n){const e=new Uint8Array(await n.arrayBuffer()),t=new DataView(e.buffer);let i=e.length-22;for(;i>=0&&t.getUint32(i,!0)!==101010256;)i--;if(i<0)throw new Error("Dit is geen zip-bestand.");const r=t.getUint16(i+10,!0);let s=t.getUint32(i+16,!0);const a=new TextDecoder,o=[];for(let u=0;u<r;u++){if(t.getUint32(s,!0)!==33639248)throw new Error("Het zip-bestand is beschadigd.");const d=t.getUint16(s+10,!0),p=t.getUint32(s+20,!0),g=t.getUint32(s+24,!0),v=t.getUint16(s+28,!0),_=t.getUint16(s+30,!0),m=t.getUint16(s+32,!0),f=t.getUint32(s+42,!0),E=a.decode(e.subarray(s+46,s+46+v)).replace(/\\/g,"/");if(s+=46+v+_+m,E.endsWith("/")||!Yu(E,g))continue;const w=f+30+t.getUint16(f+26,!0)+t.getUint16(f+28,!0),y=e.subarray(w,w+p);d!==0&&d!==8||o.push({path:E,text:a.decode(d===8?await jS(y):y)})}const l=new Set(o.map(u=>u.path.includes("/")?u.path.split("/")[0]:""));if(l.size===1&&!l.has("")){const[u]=l;return{name:u,files:o.map(d=>({path:d.path.slice(u.length+1),text:d.text}))}}const c=o.find(u=>!u.path.includes("/")&&u.path.endsWith(".kloarte.yaml"));return{name:c?c.path.replace(/\.kloarte\.yaml$/,""):"Project",files:o}}function uu(n,e){const t=URL.createObjectURL(n),i=document.createElement("a");i.href=t,i.download=e,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(t),1e4)}class qS{constructor(e){this.target=e}handler;get active(){return!!this.handler}update(e){e&&!this.handler?(this.handler=t=>{t.preventDefault(),t.returnValue=""},this.target.addEventListener("beforeunload",this.handler)):!e&&this.handler&&(this.target.removeEventListener("beforeunload",this.handler),this.handler=void 0)}}const YS={set:(n,e)=>setTimeout(n,e),clear:n=>clearTimeout(n)};class KS{constructor(e,t=()=>{},i=1e3,r=YS){this.save=e,this.changed=t,this.delay=i,this.timers=r}timer;running;again=!1;state="idle";schedule(){this.stopTimer(),this.timer=this.timers.set(()=>{this.timer=void 0,this.flush()},this.delay),this.running||this.set("pending")}flush(){return this.stopTimer(),this.running?(this.again=!0,this.running):(this.set("saving"),this.running=(async()=>{let e=!1;do{this.again=!1;try{await this.save(),e=!1}catch{e=!0}}while(this.again);this.running=void 0,this.set(e?"failed":this.timer!==void 0?"pending":"idle")})(),this.running)}cancel(){this.stopTimer(),this.again=!1,this.running||this.set("idle")}async idle(){for(;this.running;)await this.running}stopTimer(){this.timer!==void 0&&this.timers.clear(this.timer),this.timer=void 0}set(e){e!==this.state&&(this.state=e,this.changed(e))}}class ZS{constructor(e,t){this.folder=e;for(const i of t)this.known.set(i.path,i.text)}known=new Map;async changedOutside(e){const t=[];for(const i of e){const r=await this.folder.read(i);r!==void 0&&r!==this.known.get(i)&&t.push(i)}return t}async write(e,t){await this.folder.write(e,t),this.known.set(e,t)}}async function JS(n){const e=await n?.persisted?.().catch(()=>{}),t=await n?.estimate?.().catch(()=>{});return{persisted:e,usage:t?.usage,quota:t?.quota}}function Wh(n){return n<1024*1024?`${Math.max(0,Math.round(n/1024))} kB`:n<1024**3?`${(n/1024**2).toFixed(1).replace(".",",")} MB`:`${(n/1024**3).toFixed(1).replace(".",",")} GB`}function QS(n){const e=n.usage!==void 0&&n.quota?` Gebruikt: ${Wh(n.usage)} van ${Wh(n.quota)}.`:"";return n.persisted===!0?`De browser bewaart deze projecten blijvend (niet gewist bij plaatsgebrek).${e}`:`${n.persisted===!1?"De browser gaf geen blijvende opslag":"Deze browser zegt niet of de opslag blijvend is"}: bij plaatsgebrek of na een tijd niet gebruiken kan hij deze projecten wissen.${e} Download geregeld een zip als reservekopie.`}function Xh(n){return`kloarte-project:${n}`}class ew{constructor(e,t){this.locks=e,this.lost=t}held;waiting;get project(){return this.held?.project}get awaited(){return this.waiting?.project}async acquire(e,t){if(!this.locks)return this.release(),this.held={project:e,release:()=>{},abort:new AbortController},!0;if(this.held?.project===e)return!0;this.stopWaiting();let i;const r=new Promise(o=>i=o),s={project:e,release:i,abort:new AbortController};t==="wait"&&(this.waiting=s);const a=t==="try"?{ifAvailable:!0}:t==="steal"?{steal:!0}:{signal:s.abort.signal};return new Promise(o=>{this.locks.request(Xh(e),a,l=>{if(!l||s.abort.signal.aborted){o(!1);return}return this.waiting===s&&(this.waiting=void 0),this.dropHeld(),this.held=s,o(!0),r}).catch(()=>{this.waiting===s&&(this.waiting=void 0),this.held===s&&(this.held=void 0,this.lost(e)),o(!1)})})}async heldElsewhere(e){return!this.locks?.query||this.held?.project===e?!1:!!(await this.locks.query().catch(()=>{}))?.held?.some(i=>i.name===Xh(e))}release(){this.stopWaiting(),this.dropHeld()}dropHeld(){const e=this.held;this.held=void 0,e?.release()}stopWaiting(){const e=this.waiting;this.waiting=void 0,e?.abort.abort()}}const tw="kloarte-projects";class nw{channel;constructor(e,t){this.channel=e?.(),this.channel&&(this.channel.onmessage=i=>{const r=i.data;r&&typeof r.saved=="string"&&t(r.saved)})}saved(e){this.channel?.postMessage({saved:e})}close(){this.channel?.close()}}const h=un({project:"",cues:[],step:-1,lamps:[],selected:null,group:[],groupMixed:!1,groupOwn:!1,movers:[],ownLevel:null,details:null,mover:null,mechanics:null,focusing:!1,canMechanics:!0,aiming:!1,haze:40,licence:"Geen licentie (alleen bekijken)",licenceState:"none",licenceInfo:void 0,edit:{canUndo:!1,canRedo:!1,canSave:!1,unsaved:[]},writable:!1,autosave:!1,saveState:"idle",saveAsk:!1,conflicts:[],storage:"",place:"demo",canEdit:!0,stored:[],dialog:"",newVersion:!1,viewOnly:!1,editNote:"",presenting:!1,screens:[],notes:[],canNote:!0,noteAreas:[],canReview:!0,blocking:null,picked:null,canBlock:!0,canScenery:!0,view:"hall",seat:0,seats:[],sightlines:!1,contextLost:!1,quality:"normal",message:"",stats:""}),du=[{value:"direction",label:"Regie"},{value:"acting",label:"Spel"},{value:"lighting",label:"Licht"},{value:"scenery",label:"Decor"},{value:"sightline",label:"Zichtlijnen"},{value:"venue",label:"Zaal en techniek"},{value:"accessSafety",label:"Veiligheid en toegang"},{value:"other",label:"Overig"}],iw={rigging:"Ophanging",dimmingPower:"Dimmers en stroom",console:"Lichttafel",artNetSacn:"Art-Net / sACN",networking:"Netwerk",stageGeometry:"Podium"},em=[{value:"info",label:"Info"},{value:"medium",label:"Te doen"},{value:"high",label:"Veiligheid / dringend"}];function Lr(n){return du.find(e=>e.value===n)?.label??iw[n]??n}function Ku(n){return em.find(e=>e.value===n)?.label??(n==="low"?"Laag":n)}function Zu(n){return{hall:"zaal",top:"bovenaanzicht",side:"zijaanzicht",seat:"stoel"}[n??""]??n??""}function rw(n,e){return e?"lighting":n==="seat"?"sightline":n==="top"||n==="side"?"scenery":"direction"}const sw=["direction","acting","lighting","scenery","sightline","venue"];function ys(n){return["direction","acting","lighting","scenery","sightline"].includes(n)?n:"venue"}function aw(n,e){const t=e.search.toLowerCase().split(/\s+/).filter(Boolean);return n.filter(i=>{if(e.category&&i.category!==e.category||e.status==="open"&&i.done||e.status==="done"&&!i.done||e.author&&(i.author??"")!==e.author)return!1;const r=[i.title,i.text,i.author,i.cueNumber&&`cue ${i.cueNumber}`,i.lampName,i.seat,Lr(i.category)].filter(Boolean).join(" ").toLowerCase();return t.every(s=>r.includes(s))})}function Ju(n){const e=[];return n.cueNumber?e.push(n.cueGone?`cue ${n.cueNumber} (verwijderd)`:`cue ${n.cueNumber}`):e.push("voor de eerste cue"),n.lampName&&e.push(`lamp ${n.lampName}`),n.camera==="seat"&&n.seat?e.push(`stoel ${n.seat}`):n.camera&&e.push(Zu(n.camera)),e.join(", ")}function tm(n){if(!n)return"";const e=new Date(n);return Number.isNaN(e.getTime())?n:e.toLocaleString("nl-BE",{dateStyle:"short",timeStyle:"short"})}const ow={direction:"regie: maak er een lijst van voor de regisseur, per scène / cue; licht verander je hier niet voor.",acting:"spel: maak er een lijst van voor de spelers en de regie; ga na of de blocking (acteurs per cue) moet veranderen.",lighting:"licht: stel per notitie de wijziging van cuewaarden, focus of mechaniek van de lamp voor.",scenery:"decor: stel de wijziging van decorstukken of van wat ze per cue doen voor.",sightline:"zichtlijnen: controleer het zicht vanaf de genoemde stoelen (review_sightlines) en stel een oplossing voor.",venue:"zaal en techniek: maak er een technische actielijst van voor de zaaltechnicus.",accessSafety:"veiligheid: zet deze bovenaan; stel geen oplossing voor zonder ze uitdrukkelijk te laten bevestigen."};function lw(n,e,t){const i=[...new Set(e.map(s=>s.category))],r=[`Verwerk de notities van het Kloarte-project "${n}" (${e.length} notities, ${t}).`,"Kloarte is een lichtvisualisatie voor theater; het open project is bereikbaar via de Kloarte-MCP-server (list_venue_records, update_venue_record, cuetools).","","Werkwijze:","1. Groepeer de notities per categorie en per cue, met de dringende (veiligheid) eerst.","2. Stel per notitie een concrete actie voor. Per categorie:",...i.map(s=>`   - ${ow[s]??`${Lr(s)}: stel een actie voor.`}`),'3. Staat er "veranderd sinds de notitie" bij een cue, ga dan eerst na of de notitie nog geldt.',"4. Verander niets in het project en bewaar niets (save_project) zonder mijn bevestiging; zet een notitie pas op afgehandeld (status resolved) als ik dat zeg.","5. Eindig met een korte lijst van open vragen.","","Notities:"];for(const s of e){const a=[Lr(s.category),Ku(s.severity),s.done?"afgehandeld":"open",Ju(s)+(s.changed?" (cue veranderd sinds de notitie)":""),[s.author,tm(s.occurredAt)].filter(Boolean).join(", ")].filter(Boolean);r.push(`- [${s.id}] ${a.join(" | ")}`);for(const o of s.text.split(`
`))r.push(`  ${o}`)}return r.join(`
`)+`
`}function cw(n){const e=n??"";return/[",\r\n]/.test(e)?`"${e.replace(/"/g,'""')}"`:e}function uw(n){const e=["id","categorie","ernst","status","cue","veranderd","lamp","zicht","stoel","auteur","datum","titel","tekst"],t=n.map(i=>[i.id,Lr(i.category),Ku(i.severity),i.done?"afgehandeld":"open",i.cueNumber??"",i.changed?"ja":"",i.lampName??"",Zu(i.camera),i.seat??"",i.author??"",i.occurredAt??"",i.title,i.text]);return[e,...t].map(i=>i.map(cw).join(",")).join(`\r
`)+`\r
`}function dw(n,e){const t=(n??"").trim().toLowerCase();return t!==""&&t===e.name.trim().toLowerCase()}function $l(n,e,t,i=e){return t.review?"":dw(n,t)?!t.areas.includes(ys(e))||!t.areas.includes(ys(i))?"Je licentie laat geen notities in deze categorie toe.":"":"Je licentie laat niet toe notities van anderen te veranderen (claim notes:review)."}function hw(n){const e=[];let t=[],i="",r=!1;for(let s=0;s<n.length;s++){const a=n[s];r?a==='"'&&n[s+1]==='"'?(i+='"',s++):a==='"'?r=!1:i+=a:a==='"'?r=!0:a===","?(t.push(i),i=""):a===`
`||a==="\r"?(a==="\r"&&n[s+1]===`
`&&s++,t.push(i),e.push(t),t=[],i=""):i+=a}return(i||t.length)&&(t.push(i),e.push(t)),e}function fw(n,e){document.getElementById("print-view")?.remove();const[t=[],...i]=hw(e),r=document.createElement("div");r.id="print-view";const s=document.createElement("h1");s.textContent=n;const a=document.createElement("table"),o=a.createTHead().insertRow();for(const u of t){const d=document.createElement("th");d.textContent=u,o.appendChild(d)}const l=a.createTBody();for(const u of i){const d=l.insertRow();for(const p of u)d.insertCell().textContent=p}r.append(s,a),document.body.appendChild(r),document.body.classList.add("printing");const c=()=>{document.body.classList.remove("printing"),r.remove(),window.removeEventListener("afterprint",c)};window.addEventListener("afterprint",c),window.print()}const nm="kloarte",pw="kloarte-present";function mw(n){const e=t=>Math.round(t*1e3)/1e3;return{position:n.position.map(e),target:n.target.map(e),fov:Math.round(n.fov*100)/100}}function gw(n,e,t){return n>0?e-Math.max(0,t-n):e-1e9}class vw{constructor(e,t,i=new BroadcastChannel(nm)){this.source=e,this.window=t,this.channel=i,this.channel.onmessage=r=>this.receive(r.data)}channel;last="";projectTimer;connected=!1;get open(){return this.channel!==null}tick(e){if(!this.channel)return;if(this.window?.closed){this.close(!1);return}if(!this.connected)return;const t=JSON.stringify(e);t!==this.last&&(this.last=t,this.post({type:"state",state:e}))}projectChanged(){!this.channel||!this.connected||this.projectTimer!==void 0||(this.projectTimer=setTimeout(()=>{this.projectTimer=void 0,this.sendProject()},300))}close(e=!0){this.channel&&(e&&this.post({type:"bye",from:"main"}),clearTimeout(this.projectTimer),this.projectTimer=void 0,this.channel.onmessage=null,this.channel.close(),this.channel=null,this.connected=!1,e&&this.window&&!this.window.closed&&this.window.close(),this.window=null,this.source.ended())}receive(e){e.type==="hello"?(this.connected=!0,this.last="",this.sendProject()):e.type==="bye"&&e.from==="present"&&this.close(!1)}sendProject(){const e=this.source.project();e&&this.post({type:"project",...e}),this.last=""}post(e){this.channel?.postMessage(e)}}function _w(n,e=new BroadcastChannel(nm),t=window){let i,r=!0;const s=o=>{r&&(r=!1,o&&e.postMessage({type:"bye",from:"present"}),e.onmessage=null,e.close(),t.removeEventListener("pagehide",a))},a=()=>s(!0);return e.onmessage=o=>{const l=o.data;l.type==="project"?(n.openProject(l.name,l.files),i&&n.applyState(i)):l.type==="state"?(i=l.state,n.applyState(i)):l.type==="bye"&&l.from==="main"&&(s(!1),n.ended())},t.addEventListener("pagehide",a),e.postMessage({type:"hello"}),()=>s(!0)}async function xw(n=4e3){const e=window;if(typeof e.getScreenDetails!="function")return[];try{const t=await Promise.race([e.getScreenDetails(),new Promise((i,r)=>setTimeout(()=>r(new Error("timeout")),n))]);return t.screens.filter(i=>i!==t.currentScreen)}catch{return[]}}function bw(n){const e=new URLSearchParams(n.search),t=new URLSearchParams;for(const i of["dpr","nosw"])e.has(i)&&t.set(i,e.get(i));return t.set("present","1"),`${n.pathname}?${t.toString()}`}function Mw(n){return window.open(n,pw,"popup,width=960,height=540")}function jh(n,e){try{n.moveTo(e.availLeft,e.availTop),n.resizeTo(e.availWidth,e.availHeight)}catch{}}const yw=.05,zn=15;let ln=null;function $h(n,e=!1){const t=e?.01:yw;return Math.round(Math.round(n/t)*t*100)/100}function li(n,e=!1){const t=n==="actor"?h.canBlock:h.canScenery;return!t&&!e&&(h.message=n==="actor"?"Je licentie laat de blokkering niet toe (claim blocking:edit).":"Je licentie laat het decor bewerken niet toe (claim scenery:edit)."),t}function rl(){if(!P.core)return;const n=P.core.blockingAt(h.step);n.actors&&(h.blocking=n,h.picked&&!(h.picked.kind==="actor"?n.actors:n.pieces).some(e=>e.id===h.picked.id)&&(h.picked=null),P.renderer?.syncBlocking(n.boxes,n.figures),P.renderer?.setStage(P.core.stageAfter(h.step)),P.renderer?.selectBlocking(h.picked),P.scene&&(P.scene.boxes=[...P.scene.boxes.filter(e=>!e.piece),...n.boxes],P.scene.actors=n.figures))}function Ta(n){h.picked=n,n&&h.selected!==null&&P.select(null),P.renderer?.selectBlocking(n)}function Mi(n,e="Die waarde kan niet (buiten bereik of ongeldig)."){return n?Vt():(h.message=e,rl()),n}function Yi(n,e){return!!P.core&&li("actor")&&Mi(P.core.moveActor(h.step,n,e))}function Sw(n){return!!P.core&&h.step>=0&&li("actor")&&Mi(P.core.trackActor(h.step,n))}function ww(n){if(!P.core||!li("actor"))return"";const e=P.core.addActor({name:n.trim()||`Acteur ${(h.blocking?.actors.length??0)+1}`},0,0);return Mi(!!e,"Een acteur heeft een naam nodig.")&&(Ta({kind:"actor",id:e}),h.message=`Acteur toegevoegd (id ${e}); hij staat vanaf het begin op het toneel.`),e}function ao(n,e){return!!P.core&&li("actor")&&Mi(P.core.updateActor(n,e))}function Ew(n){if(!P.core||!li("actor"))return!1;const e=Mi(P.core.removeActor(n));return e&&(h.message="Acteur verwijderd (ongedaan maken brengt hem terug)."),e}function Tw(n){if(!P.core||!li("piece"))return"";const e=P.core.addPiece({shape:n});return Mi(!!e)&&(Ta({kind:"piece",id:e}),h.message=`Decorstuk toegevoegd (id ${e}).`),e}function zt(n,e){return!!P.core&&li("piece")&&Mi(P.core.updatePiece(n,e))}function Aw(n){if(!P.core||!li("piece"))return!1;const e=Mi(P.core.removePiece(n));return e&&(h.message="Decorstuk verwijderd (ongedaan maken brengt het terug)."),e}function Rw(n,e){return!!P.core&&h.step>=0&&li("piece")&&Mi(P.core.setPieceInCue(h.step,n,e))}function qh(n,e,t=null){return!!P.core&&h.step>=0&&li("piece")&&Mi(P.core.setCurtainInCue(h.step,n,e,t))}function Cw(n){if(n.kind==="actor"){const t=h.blocking?.actors.find(i=>i.id===n.id)?.place.position;return t?[t[0],t[2]]:null}const e=h.blocking?.pieces.find(t=>t.id===n.id)?.position;return e?[e[0],e[2]]:null}function Pw(n){const e=P.renderer;if(!e||n.button!==0)return!1;const t=e.pickBlocking(n.clientX,n.clientY);if(!t)return!1;const i=e.pick(n.clientX,n.clientY);if(i!==null&&e.lampDistance(n.clientX,n.clientY,i)<t.distance)return!1;const r={kind:t.kind,id:t.id};Ta(r);const s=e.floorPoint(n.clientX,n.clientY),a=Cw(r);return!s||!a||!li(r.kind,!0)||(e.cameraControls=!1,ln={pick:r,offset:[a[0]-s[0],a[1]-s[1]],at:a,start:a,moved:!1},n.currentTarget?.setPointerCapture?.(n.pointerId)),!0}function Dw(n){if(!ln||!P.renderer)return;const e=P.renderer.floorPoint(n.clientX,n.clientY);if(!e)return;const t=[$h(e[0]+ln.offset[0],n.shiftKey),$h(e[1]+ln.offset[1],n.shiftKey)];t[0]===ln.at[0]&&t[1]===ln.at[1]||(ln.at=t,ln.moved=t[0]!==ln.start[0]||t[1]!==ln.start[1],P.renderer.dragTo(ln.pick,t[0],t[1]),h.message=`${ln.pick.kind==="actor"?"Acteur":"Decorstuk"} naar x ${t[0].toFixed(2)} m, z ${t[1].toFixed(2)} m${n.shiftKey?"":" (Shift: vrij)"}`)}function Lw(){if(!ln)return!1;const{pick:n,at:e,moved:t}=ln;return ln=null,P.renderer&&(P.renderer.cameraControls=!0),t&&((n.kind==="actor"?Yi(n.id,{x:e[0],z:e[1]}):zt(n.id,{x:e[0],z:e[1]}))||Vt()),!0}const Uw=14;function oo(n){return n?new Date(n).toISOString().slice(0,10):"?"}const Iw=[[/^not a licence token/,()=>"geen licentiecode (drie delen gescheiden door punten verwacht)"],[/^the token is damaged/,()=>"de code is beschadigd"],[/^not signed with Ed25519/,()=>"niet ondertekend met Ed25519"],[/^signed with an unknown key \((.*)\)$/,n=>`ondertekend met een onbekende sleutel (${n[1]==="no key id"?"geen sleutel-id":n[1]})`],[/^the signature is wrong/,()=>"de handtekening klopt niet (de licentie werd veranderd of niet door Kloarte gemaakt)"],[/^not a Kloarte licence/,()=>"geen Kloarte-licentie"],[/^the licence misses a field/,()=>"er ontbreekt een veld in de licentie"],[/^this build has no licence key yet/,()=>"deze versie heeft nog geen licentiesleutel"]];function Nw(n){for(const[e,t]of Iw){const i=n.match(e);if(i)return t(i)}return n}function hu(n){if(n.state==="Invalid")return`Licentie niet geldig: ${Nw(n.message.replace(/^Licence not valid:\s*/,""))}.`;if(!n.checkActive)return"Deze versie controleert geen licenties: alles is toegestaan.";const e=n.name??"onbekend";switch(n.state){case"None":return"Geen licentie: alleen bekijken.";case"Valid":return`Licentie van ${e} tot ${oo(n.expiresAt)}.`;case"Grace":{const t=n.expiresAt?new Date(new Date(n.expiresAt).getTime()+Uw*864e5).toISOString():void 0;return`De licentie van ${e} verviel op ${oo(n.expiresAt)}; ze werkt nog tot ${oo(t)}. Vraag een nieuwe.`}case"Expired":return`De licentie van ${e} verviel op ${oo(n.expiresAt)}: alleen bekijken. Vraag een nieuwe.`;default:return n.message}}function kw(n){const e=/^([^\s:]+\.(?:ya?ml|json))(?::(\d+):(\d+))?: (warning: )?([\s\S]*)$/.exec(n.trim());return e?{place:e[2]?`${e[1]}:${e[2]}:${e[3]}`:e[1],warning:!!e[4],message:e[5]}:{place:"",warning:!1,message:n.trim()}}const Fw=[[/^No Kloarte project document \(\*([^)]+)\) in (.*?)\.?$/,n=>`geen Kloarte-projectbestand (*${n[1]}) in ${n[2]}`],[/^Could not find (?:a part of the path|file) '(.*)'\.?$/,n=>`bestand ontbreekt: ${n[1]}`],[/^(.*) is not a native Kloarte project \(its show is (.*)\): make one with kloarte-import first\.?$/,n=>`${n[1]} is nog geen eigen Kloarte-project (de show is ${n[2]}): maak er eerst een met kloarte-import`],[/^the file is empty$/,()=>"het bestand is leeg"],[/^the file can't be read: (.*)$/,n=>`het bestand is niet te lezen: ${n[1]}`],[/^unknown key '(.*)' \(ignored; known here: (.*)\)$/,n=>`onbekende sleutel '${n[1]}' (genegeerd; hier bekend: ${n[2]})`],[/^(\S+) (\S+) is outside (.*)$/,n=>`${n[1]} ${n[2]} ligt buiten ${n[3]}`],[/^(\S+) '(.*)' is not one of (.*)$/,n=>`${n[1]} '${n[2]}' is niet een van ${n[3]}`],[/^(\S+) '(.*)' is not valid: (.*)$/,n=>`${n[1]} '${n[2]}' is niet geldig: ${n[3]}`],[/^two files have lamp (.*) \(neither is applied\)$/,n=>`twee bestanden hebben lamp ${n[1]} (geen van beide toegepast)`],[/^no lamp (.*) in the show \(not applied\)$/,n=>`geen lamp ${n[1]} in de show (niet toegepast)`],[/^(.*) \(left out\)$/,n=>`${n[1]} (weggelaten)`]],Ow=/^(While (?:scanning|parsing)|Did not find expected|Mapping values are not allowed|found (?:character|unexpected)|Expected|Invalid|Duplicate key)/i;function im(n){const{place:e,warning:t,message:i}=kw(n),r=e?`${e}: `:"",s=t?"waarschuwing: ":"";for(const[a,o]of Fw){const l=i.match(a);if(l)return`${r}${s}${o(l)}`}if(Ow.test(i)){const a=/:(\d+):(\d+)$/.exec(e),o=a?` op regel ${a[1]}, kolom ${a[2]}`:"";return`${r}YAML-fout${o} (${i})`}return`${r}${t?"waarschuwing (Engels): ":"probleem (Engels): "}${i}`}function zw(n){if(n.length===0)return"";const e=im(n[0]);return n.length===1?`1 waarschuwing: ${e}`:`${n.length} waarschuwingen, de eerste: ${e}`}const Bw=60*60*1e3;function Hw(n,e){let t=n.controller!==null&&n.controller!==void 0;return n.addEventListener("controllerchange",()=>{t&&e(),t=!0}),i=>void i?.update().catch(()=>{})}function Vw(n,e){return n===0?"reload":e?"save-then-reload":"save-first"}const Oo="kloarte.licence",rm="kloarte.quality",ql="kloarte.author",sm="kloarte.view",Ii=new URLSearchParams(location.search),Is=Ii.has("present");let Qu=0,aa,Ns;const Gw=new qS(window),am='Dit project is open in een ander tabblad: alleen bekijken. "Overnemen" laat je het hier bewerken.';let si,fu=!1;const Vn=new ew(navigator.locks,n=>{si===n&&(h.autosave=!1,er.cancel(),Pr(n,"view",!0).then(()=>{h.message="Een ander tabblad nam dit project over: hier alleen bekijken."}))}),pu=new nw(typeof BroadcastChannel>"u"||Is?void 0:()=>new BroadcastChannel(tw),n=>{si===n&&h.viewOnly&&Pr(n,"view",!0,!0)});async function Pr(n,e,t=!1,i=!1){const r=e==="held"||e!=="view"&&await Vn.acquire(n,e),s=h.step,o=(await IS(n)).filter(u=>u.text!==void 0).map(u=>({path:u.path,text:u.text})),l=h.message;fu=!0;const c=P.openFiles(o,r?(u,d)=>NS(n,u,d):void 0);return fu=!1,c?(h.message=`${n} opent niet: ${c}`,!1):(si=n,h.place="browser",t&&s>=0&&(P.goTo(s),P.playback?.refresh(performance.now())),ed(!r),r?h.autosave=!0:(Vn.project!==void 0&&Vn.release(),h.message=i?l:am,Vn.awaited!==n&&Vn.acquire(n,"wait").then(async u=>{if(u){if(si!==n){Vn.release();return}await Pr(n,"held",!0)&&(h.message="Het andere tabblad sloot dit project: je kunt het hier nu bewerken.")}})),!0)}function ed(n){h.viewOnly!==n&&(h.viewOnly=n,P.licence&&zo(P.licence))}const er=new KS(async()=>{try{(await yo(!0))?.length&&si&&pu.saved(si)}catch(n){throw h.message=`Automatisch bewaren in de browser mislukt: ${n instanceof Error?n.message:String(n)}. Download een zip (Project > Projecten).`,n}finally{hs()}},n=>h.saveState=n);async function yo(n=!1,e=[]){const t=P.core,i=aa,r=t.unsavedFiles().filter(a=>!e.includes(a.path));if(Ns&&!n){const a=await Ns.guard.changedOutside(r.map(o=>o.path));if(a.length)return h.conflicts=a,h.dialog="conflict",h.message=`Niet opgeslagen: ${a.join(", ")} veranderde buiten Kloarte.`,null}for(const a of r)await i(a.path,a.text);const s=t.unsavedFiles();return e.length===0&&s.length===r.length&&s.every((a,o)=>a.path===r[o].path&&a.text===r[o].text)&&t.markSaved(),r.map(a=>a.path)}function Yh(n,e){Vn.release();const t=n.write&&n.read?new ZS({read:n.read,write:n.write},e):void 0,i=P.openFiles(e,t?(r,s)=>t.write(r,s):n.write);return!i&&t&&(Ns={picked:n,guard:t}),i}function Yl(){return{name:P.noteAuthor(),areas:h.noteAreas,review:h.canReview}}function Ww(){P.refreshStored(),h.saveAsk=!0,h.dialog="projects"}const P={ready:!1,go:()=>P.goTo((P.playback?.step??-1)+1),back:()=>P.goTo((P.playback?.step??0)-1),goTo:n=>{if(!P.playback||!P.core)return;const e=P.playback.step,t=performance.now();P.playback.goTo(n,t),P.renderer?.setStage(P.core.stageAfter(P.playback.step),P.playback.step===e+1,t),h.step=P.playback.step,P.core.setCurrentStep(h.step),Qu=Date.now(),rl(),Bo()},openFiles:()=>"not started",openFolder:async()=>{try{const n=await HS();if(!n)return;h.message=`${n.name} openen (${n.files.length} bestanden)...`;const e=Yh(n,n.files);e?h.message=`${n.name} opent niet: ${e}`:h.place=n.write?`map ${n.name}`:`map ${n.name} (alleen lezen)`}catch(n){h.message=`Map openen mislukt: ${n instanceof Error?n.message:String(n)}`}},save:async()=>{if(!(!P.core||!Zl())){if(!aa)return Ww();if(h.autosave)return er.flush();try{const n=await yo();n&&(h.message=n.length?`Opgeslagen: ${n.join(", ")}`:"Niets te bewaren")}catch(n){h.message=`Opslaan mislukt: ${n instanceof Error?n.message:String(n)}`}hs()}},takeFromDisk:async()=>{const n=h.conflicts;if(h.dialog="",h.conflicts=[],!P.core||!Ns?.picked.reread)return;const e=Ns.picked;try{await yo(!0,n);const t=h.step,i=Yh(e,await e.reread());if(i){h.message=`Van de schijf nemen lukt niet (${i}); je wijzigingen staan nog open.`;return}h.place=`map ${e.name}`,t>=0&&P.goTo(Math.min(t,h.cues.length-1)),h.message=`Van de schijf genomen: ${n.join(", ")}. Je andere wijzigingen zijn opgeslagen.`}catch(t){h.message=`Opslaan mislukt: ${t instanceof Error?t.message:String(t)}`,hs()}},keepMine:async()=>{const n=h.conflicts;if(h.dialog="",h.conflicts=[],!(!P.core||!aa)){try{const e=await yo(!0);h.message=`Opgeslagen: ${e.join(", ")} (${n.join(", ")} overschreven).`}catch(e){h.message=`Opslaan mislukt: ${e instanceof Error?e.message:String(e)}`}hs()}},undo:()=>Zl()&&P.core?.undo()&&Vt(P.core.currentStep()),redo:()=>Zl()&&P.core?.redo()&&Vt(P.core.currentStep()),select:(n,e=!1)=>{if(!e||n===null){P.selectGroup(n===null?[]:[n],n);return}const t=h.group.includes(n)?h.group.filter(i=>i!==n):[...h.group,n];P.selectGroup(t,t.includes(n)?n:h.selected!==n?h.selected:t.at(-1)??null)},selectGroup:(n,e)=>{const t=[...new Set(n)].filter(r=>r>=0&&r<h.lamps.length),i=e!==null&&t.includes(e)?e:t.at(-1)??null;h.group=t,h.selected=i,i!==null&&h.picked&&(h.picked=null,P.renderer?.selectBlocking(null)),P.renderer?.select(i,t),Bo()},setHaze:n=>{h.haze=n,P.renderer?.setHaze(n/100)},setView:(n,e)=>{h.view=n,e!==void 0&&(h.seat=Math.max(0,Math.min(e,Math.max(0,h.seats.length-1)))),Xw(),P.renderer&&P.scene&&P.renderer.setView(Yp(n,P.scene,P.renderer.aspect,h.seat))},setQuality:(n,e=!0)=>{if(n!==h.quality){h.quality=n;try{e&&localStorage.setItem(rm,n)}catch{}lm()}},setCueText:(n,e)=>Di()&&P.core?.setCueText(n,e)&&Vt(),setCueFade:(n,e)=>Di()&&P.core?.setCueFade(n,e)&&Vt(),addCue:n=>{if(!P.core||!Di())return;const e=n?P.core.addCueBefore(Math.max(0,h.step)):P.core.addCueAfter(h.step);if(e<0){h.message="Geen vrij cuenummer meer op die plaats (3 decimalen).";return}Vt(e),h.message=`Cue ${h.cues[e]?.number} toegevoegd (volgt de cue ervoor).`},deleteCue:()=>{if(!P.core||h.step<0||!Di())return;const n=h.cues[h.step]?.number;P.core.deleteCue(h.step)&&(Vt(h.step-1),h.message=`Cue ${n} verwijderd (ongedaan maken brengt ze terug).`)},setCueNumber:n=>{if(!P.core||h.step<0||!Di())return;const e=P.core.setCueNumber(h.step,n);if(e<0){h.message=`"${n}" kan dit cuenummer niet zijn (geen getal, meer dan 3 decimalen of al in gebruik).`;return}Vt(e)},setLevel:n=>{const e=h.selected===null?void 0:P.scene?.lamps[h.selected];if(!e||h.step<0||!Di())return;const t=h.group.length>1?h.group.map(i=>P.scene.lamps[i].head):[e.head];P.core?.setLevels(h.step,t,n)&&Vt()},useLicence:n=>{if(!P.core)return;const e=P.core.useLicence(n);return e.state!=="Invalid"&&n.trim()&&localStorage.setItem(Oo,n.trim()),zo(e),e},forgetLicence:()=>{localStorage.removeItem(Oo),P.core&&zo(P.core.useLicence(""))},refreshStored:async()=>{try{h.stored=await US(),h.stored.length>0&&(h.storage=QS(await JS(navigator.storage)))}catch(n){h.message=`De browseropslag is niet beschikbaar: ${n instanceof Error?n.message:String(n)}`}},saveToBrowser:async n=>{if(!P.core||!Di())return;n=n.trim();const e=P.core.projectFiles(n);if(e.length===0){h.message=`"${n}" kan geen projectnaam zijn.`;return}try{if(!await Vn.acquire(n,"try")){h.message=`${n} is open in een ander tabblad: kies een andere naam (of neem het daar over).`;return}await Gh(n,e.map(t=>({path:t.path,content:t.text}))),pu.saved(n),await Pr(n,"held",!0)&&(h.dialog="",h.message=`${n} bewaard in deze browser (${e.length} bestanden).`)}catch(t){h.message=`Bewaren in de browser mislukt: ${t instanceof Error?t.message:String(t)}`}await P.refreshStored()},openFromBrowser:async n=>{await Pr(n,"try")&&(h.dialog="")},refreshVersion:async()=>{const n=Vw(h.edit.unsaved.length,h.autosave);if(n==="save-first"){h.message="Er zijn wijzigingen die nog niet bewaard zijn: bewaar ze eerst (Opslaan), dan Vernieuwen.";return}if(n==="save-then-reload"&&(await er.flush(),h.edit.unsaved.length>0)){h.message="Bewaren mislukte: de pagina is niet vernieuwd.";return}location.reload()},takeOver:async()=>{!si||!h.viewOnly||await Pr(si,"steal",!0)&&(h.message="Overgenomen: je bewerkt dit project hier; het andere tabblad kan het nu alleen bekijken.")},deleteFromBrowser:async n=>{if(await Vn.heldElsewhere(n)){h.message=`${n} is open in een ander tabblad: sluit het daar eerst.`;return}h.place==="browser"&&si===n&&(h.autosave=!1,er.cancel(),await er.idle(),aa=void 0,h.writable=!1,h.place="demo",si=void 0,Vn.release(),ed(!1),hs()),await kS(n),await P.refreshStored()},downloadZip:()=>{if(!P.core||!P.scene)return;const n=P.scene.name,e=P.core.projectFiles(n);uu(XS(n,e),`${n}.zip`),h.message=`${n}.zip: ${e.length} bestanden.`},openZip:async n=>{try{const{name:e,files:t}=await $S(n);if(!t.some(i=>i.path.endsWith(".kloarte.yaml"))){h.message="In dit zip-bestand zit geen Kloarte-project (geen .kloarte.yaml).";return}if(!await Vn.acquire(e,"try")){h.message=`${e} is open in een ander tabblad: sluit het daar eerst of geef het zip-bestand een andere naam.`;return}if(await Gh(e,t.map(i=>({path:i.path,content:i.text}))),pu.saved(e),await P.refreshStored(),!await Pr(e,"held"))return;h.dialog="",h.message=`${e} uit het zip-bestand geopend en in deze browser bewaard (${t.length} bestanden).`}catch(e){h.message=`Zip openen mislukt: ${e instanceof Error?e.message:String(e)}`}},downloadPaperwork:n=>{const e=P.core?.paperwork(n);e?.name&&(uu(new Blob([e.text],{type:"text/csv;charset=utf-8"}),e.name),h.message=e.movingHeads?`${e.name}: ${e.movingHeads} bewegende koppen niet opgenomen (hun focus staat per cue).`:`${e.name} gedownload.`)},printPaperwork:n=>{const e=P.core?.paperwork(n);e?.name&&fw(e.name.replace(/\.csv$/,""),e.text)},newNote:()=>{if(!h.canNote){h.message="Je licentie laat geen notities toe (claim notes:write).";return}h.dialog="note"},addNote:(n,e,t,i)=>{if(!P.core||!n.trim())return!1;if(!(P.core.grants(`notes:write=${ys(e)}`)??!0))return h.message="Je licentie laat geen notities in deze categorie toe.",!1;i=i.trim();try{i?localStorage.setItem(ql,i):localStorage.removeItem(ql)}catch{}const r=P.renderer?.view,s=h.selected===null?void 0:P.scene?.lamps[h.selected];return P.core.addNote({text:n,category:e,severity:t,author:i,step:h.step,camera:h.view,seat:h.view==="seat"?h.seats[h.seat]??null:null,lamp:s?.id??null,position:r?[...r.position]:null,target:r?[...r.target]:null,occurredAt:new Date().toISOString()})?(ds(),h.message="Notitie toegevoegd (ongedaan maken haalt ze weg; Opslaan bewaart ze in venue/records.yaml).",!0):(h.message="De notitie kon niet bewaard worden.",!1)},noteAuthor:()=>{try{return localStorage.getItem(ql)??""}catch{return""}},setNoteDone:(n,e)=>{if(!h.canReview){h.message="Je licentie laat niet toe notities af te handelen (claim notes:review).";return}P.core?.setNoteDone(n,e)&&ds()},deleteNote:n=>{const e=h.notes.find(i=>i.id===n),t=e?$l(e.author,e.category,Yl()):"";if(t){h.message=t;return}P.core?.deleteNote(n)&&(ds(),h.message="Notitie verwijderd (ongedaan maken brengt ze terug).")},startEditNote:n=>{const e=h.notes.find(i=>i.id===n),t=e?$l(e.author,e.category,Yl()):"Die notitie bestaat niet meer.";if(t){h.message=t;return}h.editNote=n,h.dialog="note"},editNote:(n,e,t,i)=>{const r=h.notes.find(a=>a.id===n);if(!P.core||!r||!e.trim())return!1;const s=$l(r.author,r.category,Yl(),t);return s?(h.message=s,!1):P.core.editNote(n,e,t,i)?(ds(),h.message="Notitie veranderd (ongedaan maken zet ze terug).",!0):(h.message="De notitie kon niet veranderd worden.",!1)},present:async()=>{if(P.presentation){P.presentation.close();return}const n=Mw(bw(location));if(!n){h.message="De browser hield het presentatievenster tegen: sta pop-ups toe voor deze pagina.";return}P.presentation=new vw({project:()=>P.core&&P.scene?{name:P.scene.name,files:P.core.projectFiles(P.scene.name)}:void 0,ended:()=>{P.presentation=void 0,h.presenting=!1,h.screens=[],h.dialog==="screens"&&(h.dialog="")}},n),h.presenting=!0,h.message="Presentatievenster geopend.";const e=await xw();if(!P.presentation||e.length===0){P.presentation&&(h.message="Presentatievenster geopend: sleep het naar het scherm en druk F11.");return}e.length===1?(jh(n,e[0]),h.message=`Presentatievenster op ${Kl(e[0],0)}.`):(Kh=e,h.screens=e.map(Kl),h.dialog="screens")},presentOn:n=>{const e=Kh[n],t=P.presentation?.window;e&&t&&(jh(t,e),h.message=`Presentatievenster op ${Kl(e,n)}.`),h.dialog=""},goToNote:n=>{if(n.step>=0?P.goTo(n.step):n.cueGone||P.goTo(-1),n.camera&&Xp(n.camera)){const e=n.seat?h.seats.indexOf(n.seat):-1;P.setView(n.camera,e>=0?e:void 0),n.position&&n.target&&P.renderer&&P.renderer.setView({position:n.position,target:n.target,fov:P.renderer.view.fov})}P.select(n.lamp??null),h.dialog="",h.message=n.cueGone?`De cue van deze notitie (${n.cueNumber??"?"}) bestaat niet meer.`:n.changed?`Deze cue is veranderd sinds de notitie: ${n.title}`:`Notitie: ${n.title}`}};window.kloarte=P;let Kh=[];function Kl(n,e){return`${n.label||`Scherm ${e+1}`} (${n.availWidth}×${n.availHeight})`}function Xw(){const n=new URLSearchParams(location.search);h.view==="hall"?n.delete("view"):n.set("view",h.view),h.view==="seat"?n.set("seat",String(h.seat)):n.delete("seat");const e=n.toString();history.replaceState(history.state,"",location.pathname+(e?`?${e}`:"")+location.hash);try{localStorage.setItem(sm,JSON.stringify({view:h.view,seat:h.seat}))}catch{}}function jw(){const n=navigator,e=matchMedia("(pointer: coarse) and (hover: none)").matches||/Mobi|Android|iPhone|iPad/i.test(n.userAgent);let t=!1;try{const i=document.createElement("canvas").getContext("webgl2");t=!!i?.getExtension("EXT_color_buffer_float"),i?.getExtension("WEBGL_lose_context")?.loseContext()}catch{}return{mobile:e,cores:n.hardwareConcurrency||void 0,memoryGb:n.deviceMemory,floatTargets:t}}function $w(){let n={},e=null;try{n=JSON.parse(localStorage.getItem(sm)??"{}"),e=localStorage.getItem(rm)}catch{}h.quality=yS(e,Ii.get("quality"),jw),h.quality==="low"&&e===null&&!Ii.has("quality")&&!Is&&(h.message="Kwaliteit automatisch op laag (dit toestel lijkt licht); kies zelf hoger in de lijst Kwaliteit.");const t=Ii.get("view")??n.view;Xp(t)&&(h.view=t);const i=Number(Ii.get("seat")??n.seat??0);h.seat=Number.isInteger(i)&&i>=0?i:0}function om(n,e,t){const i=Ii.has("dpr")?Number(Ii.get("dpr")):void 0,r=Math.max(1,n.clientWidth)/Math.max(1,n.clientHeight),s=new an(n,e,{pixelRatio:i,quality:h.quality,view:t??Yp(h.view,e,r,h.seat)});return qw(s),s}function lm(){if(!P.renderer||!P.scene||!P.core||!P.playback)return;const n=P.renderer.view,e=P.renderer.renderer.domElement.parentElement;P.renderer.dispose(),P.renderer=om(e,P.scene,n),P.renderer.setHaze(h.haze/100),P.renderer.setStage(P.core.stageAfter(P.playback.step)),P.renderer.select(h.selected,h.group),P.renderer.selectBlocking(h.picked)}function qw(n){const e=n.renderer.domElement;e.addEventListener("webglcontextlost",t=>{t.preventDefault(),P.renderer===n&&(h.contextLost=!0)}),e.addEventListener("webglcontextrestored",()=>{P.renderer===n&&(h.contextLost=!1,lm())})}function Zl(){return h.canEdit||h.canNote||h.canBlock||h.canScenery||h.canMechanics||Di()}function Yw(){return h.canMechanics?!0:(h.message="Je licentie laat het bewerken van lampen (messen, flappen, iris, frost, focus) niet toe (claim mechanics:edit).",!1)}function Di(){return h.canEdit?!0:h.viewOnly?(h.message=am,!1):(h.message="Je licentie laat bewerken niet toe (alleen bekijken). Open het licentievenster om er een te plakken.",!1)}function zo(n){P.licence=h.licenceInfo=n,h.canEdit=P.core?.grants("cues:edit")??!0,h.noteAreas=sw.filter(e=>P.core?.grants(`notes:write=${e}`)??!0),h.canNote=h.noteAreas.length>0,h.canReview=P.core?.grants("notes:review")??!0,h.canBlock=P.core?.grants("blocking:edit")??!0,h.canScenery=P.core?.grants("scenery:edit")??!0,h.canMechanics=P.core?.grants("mechanics:edit")??!0,h.viewOnly&&(h.canEdit=h.canNote=h.canReview=h.canBlock=h.canScenery=h.canMechanics=!1,h.noteAreas=[]),h.licenceState=n.checkActive?n.state.toLowerCase():"off",h.licence=n.checkActive?n.state==="None"?"Geen licentie (alleen bekijken)":hu(n):"Licentiecontrole nog niet actief"}function Vt(n){const e=P.core;Kw(),h.cues=e.cues(),P.scene&&(P.scene.cues=h.cues);const t=P.playback;t&&(t.cueCount=h.cues.length,t.step=Math.max(-1,Math.min(h.cues.length-1,n??t.step)),h.step=t.step,e.setCurrentStep(h.step),Qu=0,t.refresh(performance.now()),P.renderer?.setStage(e.stageAfter(t.step))),rl(),Bo(),ds(),P.presentation?.projectChanged()}let mu=0;function Kw(){const n=P.core,e=P.scene;if(!n||!e)return;const t=n.lampRevision();t!==mu&&(mu=t,n.lamps().forEach((i,r)=>{r>=e.lamps.length||JSON.stringify(i)===JSON.stringify(e.lamps[r])||(e.lamps[r]=i,P.renderer?.updateLamp(r,i))}),h.lamps=[...e.lamps])}function ds(){P.core&&(hs(),h.notes=P.core.notes(),h.autosave&&h.edit.unsaved.length>0&&er.schedule())}function hs(){P.core&&(h.edit=P.core.editState(),Is||Gw.update(h.edit.unsaved.length>0))}function Bo(){const n=h.selected===null?void 0:P.scene?.lamps[h.selected],e=P.core,t=!!n&&!!e&&h.step>=0;h.ownLevel=t?e.ownLevel(h.step,n.head):null,h.details=n&&e?e.lampDetails(h.selected,h.step):null;const i=h.group.length>1?h.group:h.selected===null?[]:[h.selected],r=t?i.map(o=>e.ownLevel(h.step,P.scene.lamps[o].head)):[];h.groupMixed=r.some(o=>o!==r[0]),h.groupOwn=r.some(o=>o!==null);const s=new Map(t?i.map(o=>[o,e.moverControls(o,h.step)]):[]),a=[...s.values()].filter(o=>o!==null);h.movers=a.map(o=>o.head),h.mover=t?s.get(h.selected)??a[0]??null:null,h.mover?.hasAim||(h.aiming=!1),h.mechanics=n&&e?e.lampMechanics(h.selected):null,h.mechanics||(h.focusing=!1)}function Zw(n){const e=/[#&]license=([^&]+)/.exec(location.hash);e&&(localStorage.setItem(Oo,decodeURIComponent(e[1])),history.replaceState(null,"",location.pathname+location.search)),zo(n.useLicence(localStorage.getItem(Oo)??""))}function Zh(n,e,t,i){P.renderer?.dispose(),P.scene=t,mu=n.lampRevision(),P.firstFrameAt=void 0,h.project=`${t.name}: ${t.lamps.length} lampen, ${t.cues.length} cues`,h.cues=t.cues,h.lamps=t.lamps,h.step=-1,h.selected=null,h.group=[],h.picked=null,h.seats=qp(t).map(s=>s.name),h.seat>=h.seats.length&&(h.seat=0);const r=om(e,t);P.renderer=r,P.playback=new Tv(s=>n.looksAfter(s),s=>P.scene?.cues[s]?.fadeIn??0,t.cues.length),i!==void 0&&(h.haze=Math.round(i*100)),r.setHaze(h.haze/100),r.setStage(n.stageAfter(-1)),rl(),Bo(),ds()}async function Jw(n){try{$w();const e=h.message,t=await ma.start(s=>{const a=o=>(o/1e6).toFixed(o<1e7?1:0);h.message=s.total>0?`Kloarte laden… ${a(Math.min(s.loaded,s.total))} / ${a(s.total)} MB`:`Kloarte laden… ${a(s.loaded)} MB`});h.message=e,P.download=ma.download,P.core=t,P.openFiles=(s,a)=>{const o=t.openProject(s);if(!o.scene)return o.error?im(o.error):"Het project opent niet.";Ns=void 0,fu||(si=void 0,Vn.release(),ed(!1)),h.autosave=!1,er.cancel(),aa=a,h.writable=!!a,Zh(t,n,o.scene,o.haze),P.presentation?.projectChanged(),h.message=o.warnings.length?zw(o.warnings):a?"":"Deze map is alleen gelezen: opslaan kan in Chrome of Edge (map openen met schrijfrechten)."},Zw(t),Zh(t,n,t.openDemo()),Is?Qw(t):(P.refreshStored(),Ii.has("cue")&&P.goTo(Number(Ii.get("cue"))),addEventListener("pagehide",()=>P.presentation?.close()),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&h.autosave&&h.edit.unsaved.length>0&&er.flush()}));let i=0;const r=()=>{const s=performance.now(),a=P.renderer,o=P.playback;if(a.setLooks(o.looks(s),!o.fading(s)),!h.contextLost&&a.renderIfStale()&&(P.firstFrameAt??=performance.now()),P.presentation?.tick({step:o.step,goAt:Qu,haze:h.haze,view:h.view,seat:h.seat,quality:h.quality,camera:mw(a.view)}),s-i>500){i=s;const l=a.stats;h.stats=`${l.cpuMs.toFixed(1)} ms cpu, ${l.drawCalls} draw calls, ${l.occlusionRenders} schaduwkaarten`}requestAnimationFrame(r)};requestAnimationFrame(r),P.ready=!0}catch(e){P.error=String(e instanceof Error?e.stack??e.message:e),h.message=`Fout: ${P.error}`,console.error(e)}}function Qw(n){let e={step:-1,goAt:0};h.message="Wachten op het hoofdvenster...",_w({openProject:(t,i)=>{const r=P.openFiles(i);h.message=r?`${t} opent niet: ${r}`:"",e={step:-2,goAt:-1}},applyState:t=>{if(t.quality!==h.quality&&P.setQuality(t.quality,!1),t.haze!==h.haze&&P.setHaze(t.haze),h.view=t.view,h.seat=t.seat,P.playback&&(t.step!==e.step||t.goAt!==e.goAt)){const i=t.step===e.step+1;e={step:t.step,goAt:t.goAt};const r=gw(t.goAt,performance.now(),Date.now());P.playback.goTo(t.step,r),P.renderer?.setStage(n.stageAfter(P.playback.step),i,r),h.step=P.playback.step}t.camera&&P.renderer?.setView(t.camera,!1)},ended:()=>{h.message="Het hoofdvenster stopte de presentatie.",window.close()}})}Vm();var Zs=Zo(()=>h),eE=pe("<button> </button>"),tE=pe('<div class="backdrop" role="presentation"><div id="screen-dialog" class="dialog" role="dialog" aria-label="Scherm kiezen"><h2>Op welk scherm presenteren?</h2> <!> <div class="buttons"><button>Hier laten</button></div></div></div>');function nE(n,e){Yt(e,!1),Ko();var t=tE(),i=Q(t),r=R(Q(i),2);xt(r,1,()=>Zs().screens,Tr,(o,l,c)=>{var u=eE(),d=ve(u,!0);Ae(()=>fe(d,x(l))),ee("click",u,()=>P.presentOn(c)),le(o,u)});var s=R(r,2),a=ve(s);ee("click",t,o=>o.target===o.currentTarget&&Zs(Zs().dialog="")),ee("click",a,()=>Zs(Zs().dialog="")),le(n,t),Kt()}pn(["click"]);var iE=pe('<input class="number svelte-2avlhp" aria-label="Cuenummer"/> <input class="text" aria-label="Tekst van de cue"/> <input class="fade" aria-label="Fadetijd (s)" type="number" min="0" step="0.1"/> s',1),rE=pe('<button class="cue"><span class="n"> </span> </button>'),sE=pe("<li><!></li>"),aE=pe('<div class="cue-tools svelte-2avlhp"><button id="cue-add" title="Nieuwe cue na de huidige (zonder eigen waarden: ze volgt de cue ervoor)" class="svelte-2avlhp">Cue toevoegen</button> <button id="cue-insert" title="Nieuwe cue vóór de huidige (zonder eigen waarden)" class="svelte-2avlhp">Invoegen vóór</button> <button id="cue-delete"> </button></div> <ol id="cues" class="svelte-2avlhp"></ol>',1);function oE(n,e){Yt(e,!0);let t=gt(!1),i;function r(){if(clearTimeout(i),!x(t)){et(t,!0),i=setTimeout(()=>et(t,!1),3e3);return}et(t,!1),P.deleteCue()}Ir(()=>{h.step,et(t,!1),clearTimeout(i)});var s=aE(),a=Pt(s),o=Q(a),l=R(o,2),c=R(l,2);let u;var d=ve(c,!0),p=R(a,2);xt(p,21,()=>h.cues,Tr,(g,v,_)=>{var m=sE();let f;var E=Q(m);{var w=k=>{var U=iE(),C=Pt(U),A=R(C,2),M=R(A,2);Ae(()=>{ct(C,x(v).number),C.readOnly=!h.canEdit,ct(A,x(v).text),A.readOnly=!h.canEdit,ct(M,x(v).fadeIn),M.readOnly=!h.canEdit}),ee("change",C,b=>{const L=b.currentTarget;P.setCueNumber(L.value),L.value=h.cues[_]?.number??L.value}),ee("change",A,b=>P.setCueText(_,b.currentTarget.value)),ee("change",M,b=>P.setCueFade(_,Number(b.currentTarget.value))),le(k,U)},y=k=>{var U=rE(),C=Q(U),A=ve(C,!0),M=R(C);Ae(()=>{fe(A,x(v).number),fe(M,`${x(v).text??""} (${x(v).fadeIn??""} s)`)}),ee("click",U,()=>P.goTo(_)),le(k,U)};Ue(E,k=>{_===h.step?k(w):k(y,-1)})}Ae(()=>{Je(m,"title",`Naar cue ${x(v).number}`),f=Nn(m,1,"",null,f,{current:_===h.step})}),le(g,m)}),Ae(()=>{o.disabled=!h.canEdit,l.disabled=!h.canEdit||h.step<0,Je(c,"title",x(t)?"Klik nog eens om de huidige cue te verwijderen":"De huidige cue verwijderen (met wat ze op de scène doet)"),c.disabled=!h.canEdit||h.step<0,u=Nn(c,1,"svelte-2avlhp",null,u,{confirm:x(t)}),fe(d,x(t)?"Echt verwijderen?":"Cue verwijderen")}),ee("click",o,()=>P.addCue()),ee("click",l,()=>P.addCue(!0)),ee("click",c,r),le(n,s),Kt()}pn(["click","change"]);var lE=pe('<p id="projects-ask" class="ask">Bewaar dit project in de browser of download het als zip.</p>'),cE=pe('<p id="projects-empty">Nog geen projecten bewaard.</p>'),uE=pe('<tr><td> </td><td class="when"> </td><td><button>Openen</button></td><td><button>Verwijderen</button></td></tr>'),dE=pe('<table id="projects"><tbody></tbody></table>'),hE=pe('<p id="projects-storage" class="hint"> </p>'),fE=pe(`<div class="backdrop" role="presentation"><div id="projects-dialog" class="dialog" role="dialog" aria-label="Projecten in deze browser"><h2>Projecten</h2> <!> <p class="note">Alleen op dit toestel en in deze browser, zonder cloud. Wis je de browsergegevens, dan zijn ze weg.</p> <!> <label for="projects-name">Het open project bewaren als</label> <input id="projects-name"/> <div class="buttons"><button id="projects-keep"> </button> <button id="projects-zip" title="Het open project als één zip-bestand downloaden (voor kloarte-export of een kopie)">Downloaden (.zip)</button> <label class="button" title="Een project uit een zip-bestand openen en in deze browser bewaren">Zip openen<input id="projects-unzip" type="file" accept=".zip,application/zip" hidden=""/></label> <button id="projects-close">Sluiten</button></div> <!> <p id="projects-cli" class="hint">Een project in de browser wordt na elke wijziging vanzelf bewaard. Voor MagicQ of MVR: download de zip, pak hem uit op
      de pc en gebruik <code>kloarte-export &lt;map&gt; &lt;bestand&gt;.shw</code> (met <code>--source &lt;basisshow&gt;.shw</code>,
      bv. een lege show) of <code>kloarte-export &lt;map&gt; &lt;bestand&gt;.mvr</code>.</p></div></div>`);function pE(n,e){Yt(e,!0);let t=gt(un(P.scene?.name??""));const i=lt(()=>h.stored.some(M=>M.name===x(t).trim()));async function r(){if(x(i)&&!x(s)){et(s,!0);return}et(s,!1),await P.saveToBrowser(x(t))}let s=gt(!1),a=gt(void 0);const o=h.saveAsk;Jo(()=>{o&&(x(a)?.focus(),x(a)?.select())});var l=fE(),c=Q(l),u=R(Q(c),2);{var d=M=>{var b=lE();le(M,b)};Ue(u,M=>{o&&M(d)})}var p=R(u,4);{var g=M=>{var b=cE();le(M,b)},v=M=>{var b=dE(),L=Q(b);xt(L,21,()=>h.stored,q=>q.name,(q,B)=>{var O=uE(),F=Q(O),X=ve(F,!0),j=R(F),z=ve(j,!0),ae=R(j),re=ve(ae),W=R(ae),te=ve(W);Ae(Me=>{fe(X,x(B).name),fe(z,Me),Je(re,"title",`${x(B).name} openen`),Je(te,"title",`${x(B).name} verwijderen`)},[()=>new Date(x(B).saved).toLocaleString()]),ee("click",re,()=>P.openFromBrowser(x(B).name)),ee("click",te,()=>P.deleteFromBrowser(x(B).name)),le(q,O)}),le(M,b)};Ue(p,M=>{h.stored.length===0?M(g):M(v,-1)})}var _=R(p,4);pa(_,M=>et(a,M),()=>x(a));var m=R(_,2),f=Q(m),E=ve(f,!0),w=R(f,2),y=R(w,2),k=R(Q(y)),U=R(y,2),C=R(m,2);{var A=M=>{var b=hE(),L=ve(b,!0);Ae(()=>fe(L,h.storage)),le(M,b)};Ue(C,M=>{h.storage&&M(A)})}Ae((M,b)=>{f.disabled=M,fe(E,b)},[()=>!x(t).trim()||!h.canEdit,()=>x(s)?`${x(t).trim()} vervangen`:"In de browser bewaren"]),ee("click",l,M=>M.target===M.currentTarget&&(h.dialog="")),ee("keydown",_,M=>M.key==="Enter"&&x(t).trim()&&h.canEdit&&r()),ee("input",_,()=>et(s,!1)),As(_,()=>x(t),M=>et(t,M)),ee("click",f,r),ee("click",w,()=>P.downloadZip()),ee("change",k,M=>{const b=M.currentTarget.files?.[0];b&&P.openZip(b),M.currentTarget.value=""}),ee("click",U,()=>h.dialog=""),le(n,l),Kt()}pn(["click","keydown","input","change"]);var is=Zo(()=>h),mE=pe("<li><code> </code></li>"),gE=pe('<div class="backdrop" role="presentation"><div id="conflict-dialog" class="dialog" role="dialog" aria-label="Bestand buiten Kloarte gewijzigd"><h2>Buiten Kloarte gewijzigd</h2> <p> </p> <ul id="conflict-files"></ul> <p class="hint"><em>Neem die van de schijf</em> <em>Bewaar de mijne</em>: Kloarte schrijft over wat buiten Kloarte veranderde.</p> <div class="buttons"><button id="conflict-take">Neem die van de schijf</button> <button id="conflict-mine">Bewaar de mijne</button> <button id="conflict-cancel" title="Niets opslaan (je wijzigingen blijven open)">Annuleren</button></div></div></div>');function vE(n,e){Yt(e,!1),Ko();var t=gE(),i=Q(t),r=R(Q(i),2),s=ve(r),a=R(r,2);xt(a,5,()=>is().conflicts,g=>g,(g,v)=>{var _=mE(),m=Q(_),f=ve(m,!0);Ae(()=>fe(f,x(v))),le(g,_)});var o=R(a,2),l=R(Q(o)),c=R(o,2),u=Q(c),d=R(u,2),p=R(d,2);Ae(()=>{fe(s,`${is().conflicts.length===1?"Dit bestand is":"Deze bestanden zijn"} op de schijf veranderd sinds Kloarte
      ${is().conflicts.length===1?"het":"ze"} las. Er is nog niets opgeslagen.`),fe(l,`: je wijzigingen in ${is().conflicts.length===1?"dit bestand":"deze bestanden"} vervallen, je
      andere wijzigingen worden opgeslagen. `)}),ee("click",u,()=>void P.takeFromDisk()),ee("click",d,()=>void P.keepMine()),ee("click",p,()=>is(is().dialog="")),le(n,t),Kt()}pn(["click"]);var rs=pe("<option> </option>"),_E=pe('<button title="Haal de acteur uit deze cue: hij volgt de cues ervoor">Laten volgen</button>'),xE=pe('<div class="fields" aria-label="Acteur"><label>Naam <input aria-label="Naam van de acteur"/></label> <label>Lengte (m) <input aria-label="Lengte" type="number" step="0.01" min="0.5" max="2.5"/></label> <label>Shirt <input aria-label="Shirtkleur" type="color"/></label> <label class="check"><input type="checkbox"/> Vrouw</label></div> <h4> <span class="own"> </span></h4> <div class="fields"><label>x (m) <input aria-label="Positie x" type="number" step="0.05"/></label> <label>z (m) <input aria-label="Positie z" type="number" step="0.05"/></label> <label>Kijkt (°) <span class="turn"><button>⟲</button><input aria-label="Kijkrichting" type="number"/><button>⟳</button></span></label> <label>Houding <select aria-label="Houding"></select></label> <label class="check"><input aria-label="Op het toneel" type="checkbox"/> Op het toneel</label></div> <div class="actions"><!> <button class="danger"> </button></div>',1),bE=pe('<label>Diepte (m) <input aria-label="Diepte" type="number" step="0.05" min="0.01" max="50"/></label>'),ME=pe('<label>Bladdikte (m) <input aria-label="Bladdikte" type="number" step="0.005" min="0.005" max="1"/></label> <label>Pootdikte (m) <input aria-label="Pootdikte" type="number" step="0.005" min="0.005" max="1"/></label>',1),yE=pe('<label title="Hoe ver het doek open is voor de eerste cue">Open bij begin (%) <input aria-label="Open bij begin" type="number" step="5" min="0" max="100"/></label>'),SE=pe('<label title="Extra doek in de plooien: 0 = vlak, 100 = twee keer de breedte aan doek">Volheid (%) <input aria-label="Volheid" type="number" step="5" min="0" max="300"/></label> <label class="check" title="Twee helften die naar de zijkanten opengaan"><input aria-label="Gesplitst" type="checkbox"/> Gesplitst</label> <!>',1),wE=pe('<label title="Het deel van het licht dat de molton terugkaatst (standaard 2 %)">Reflectie (%) <input aria-label="Reflectie" type="number" step="0.5" min="0.1" max="20"/></label>'),EE=pe('<div class="fields" aria-label="Doek in deze cue"><label>Opent tot (%) <input aria-label="Opening in deze cue" type="number" step="5" min="0" max="100"/></label> <label title="Hoe lang het openen of sluiten duurt na de GO (standaard 5 s)">In (s) <input aria-label="Openingstijd" type="number" step="0.5" min="0" max="600"/></label></div>'),TE=pe('<h4> <span class="own"> </span></h4> <label class="incue">Deze cue <select aria-label="Decor in deze cue"><option>volgt</option><option>komt op</option><option>gaat af</option></select></label> <!>',1),AE=pe('<p class="hint">Voor de eerste cue staat elk decorstuk op het toneel; ga naar een cue om het op of af te laten gaan.</p>'),RE=pe('<div class="fields" aria-label="Decorstuk"><label>Naam <input aria-label="Naam van het decorstuk"/></label> <label>Vorm <select aria-label="Vorm"></select></label> <label>x (m) <input aria-label="Decor x" type="number" step="0.05"/></label> <label>z (m) <input aria-label="Decor z" type="number" step="0.05"/></label> <label>Hoogte boven vloer (m) <input aria-label="Decor y" type="number" step="0.05" min="0"/></label> <label>Draaiing (°) <span class="turn"><button>⟲</button><input aria-label="Draaiing" type="number"/><button>⟳</button></span></label> <label>Breedte (m) <input aria-label="Breedte" type="number" step="0.05" min="0.01" max="50"/></label> <!> <label>Hoogte (m) <input aria-label="Hoogte" type="number" step="0.05" min="0.01" max="30"/></label> <!> <!> <label>Kleur <input aria-label="Kleur" type="color"/></label> <label>Materiaal <select aria-label="Materiaal"></select></label> <!></div> <!> <div class="actions"><button class="danger"> </button></div>',1),CE=pe('<p class="hint">Sleep een acteur of decorstuk over de vloer (Bovenaanzicht werkt het best); het rooster is 5 cm, Shift = vrij.</p>'),PE=pe('<section id="blocking" aria-label="Blokkering"><h3>Blokkering</h3> <select aria-label="Acteur of decorstuk kiezen"><option>(klik een acteur of decorstuk op het toneel)</option><optgroup label="Acteurs"></optgroup><optgroup label="Decor"></optgroup></select> <div class="add"><button id="add-actor" title="Een acteur toevoegen (midden op het toneel, vanaf het begin)">+ Acteur</button> <select aria-label="Vorm van het nieuwe decorstuk"></select> <button id="add-piece" title="Een decorstuk van deze vorm toevoegen (midden op het toneel)">+ Decor</button></div> <!></section>');function DE(n,e){Yt(e,!0);const t=[["block","Blok"],["pyramid","Piramide"],["table","Tafel"],["curtain","Doek"]],i=[["painted","Geschilderd"],["wood","Hout"],["molton","Molton"],["metal","Metaal"],["gauze","Gaas"]],r=[["standing","Staand"],["seated","Zittend"],["lying","Liggend"]],s=lt(()=>h.picked?.kind==="actor"?h.blocking?.actors.find(O=>O.id===h.picked.id):void 0),a=lt(()=>h.picked?.kind==="piece"?h.blocking?.pieces.find(O=>O.id===h.picked.id):void 0),o=lt(()=>h.step>=0?`cue ${h.cues[h.step]?.number}`:"het begin");let l=gt("");Ir(()=>{h.picked,et(l,"")});let c=gt("block");const u=O=>Number(O.currentTarget.value.replace(",",".")),d=lt(()=>h.picked?`${h.picked.kind}:${h.picked.id}`:"");function p(O){const[F,...X]=O.split(":");Ta(O?{kind:F,id:X.join(":")}:null)}function g(O,F,X){F||(O.currentTarget.value=X)}const v=O=>O.currentTarget.value.trim()===""?null:u(O),_=(O,F)=>Math.round((O+F)/zn)*zn;var m=PE(),f=R(Q(m),2),E=Q(f);E.value=E.__value="";var w=R(E);xt(w,21,()=>h.blocking?.actors??[],O=>O.id,(O,F)=>{var X=rs(),j=ve(X,!0),z={};Ae(()=>{fe(j,x(F).name),z!==(z=`actor:${x(F).id}`)&&(X.value=X.__value=z)}),le(O,X)});var y=R(w);xt(y,21,()=>h.blocking?.pieces??[],O=>O.id,(O,F)=>{var X=rs(),j=ve(X,!0),z={};Ae(()=>{fe(j,x(F).name),z!==(z=`piece:${x(F).id}`)&&(X.value=X.__value=z)}),le(O,X)});var k;Dn(f);var U=R(f,2),C=Q(U),A=R(C,2);xt(A,21,()=>t,([O,F])=>O,(O,F)=>{var X=lt(()=>yr(x(F),2));let j=()=>x(X)[0],z=()=>x(X)[1];var ae=rs(),re=ve(ae,!0),W={};Ae(()=>{fe(re,z()),W!==(W=j())&&(ae.value=(ae.__value=W)??"")}),le(O,ae)}),Dn(A);var M=R(A,2),b=R(U,2);{var L=O=>{var F=xE(),X=Pt(F),j=Q(X),z=R(Q(j)),ae=R(j,2),re=R(Q(ae)),W=R(ae,2),te=R(Q(W)),Me=R(W,2),Y=Q(Me),se=R(X,2),_e=Q(se),ce=R(_e),ye=ve(ce,!0),Pe=R(se,2),he=Q(Pe),Ee=R(Q(he)),Re=R(he,2),Be=R(Q(Re)),N=R(Re,2),st=R(Q(N)),He=Q(st),je=R(He),Fe=R(je),at=R(N,2),ze=R(Q(at));xt(ze,21,()=>r,([oe,Ve])=>oe,(oe,Ve)=>{var ge=lt(()=>yr(x(Ve),2));let Le=()=>x(ge)[0],Ye=()=>x(ge)[1];var $e=rs(),ke=ve($e,!0),me={};Ae(()=>{fe(ke,Ye()),me!==(me=Le())&&($e.value=($e.__value=me)??"")}),le(oe,$e)});var D;Dn(ze);var S=R(at,2),$=Q(S),ue=R(Pe,2),de=Q(ue);{var ne=oe=>{var Ve=_E();Ae(()=>Ve.disabled=!x(s).own||!h.canBlock),ee("click",Ve,()=>Sw(x(s).id)),le(oe,Ve)};Ue(de,oe=>{h.step>=0&&oe(ne)})}var Ie=R(de,2),Ce=ve(Ie,!0);Ae((oe,Ve,ge,Le)=>{ct(z,x(s).name),z.disabled=!h.canBlock,ct(re,oe),re.disabled=!h.canBlock,ct(te,x(s).shirtColor),te.disabled=!h.canBlock,Ar(Y,x(s).female),Y.disabled=!h.canBlock,fe(_e,`In ${x(o)??""} `),fe(ye,x(s).own?h.step<0?"":"gezet in deze cue":"volgt"),ct(Ee,Ve),Ee.disabled=!h.canBlock,ct(Be,ge),Be.disabled=!h.canBlock,Je(He,"title",`${zn}° naar links`),He.disabled=!h.canBlock,Je(je,"step",zn),ct(je,Le),je.disabled=!h.canBlock,Je(Fe,"title",`${zn}° naar rechts`),Fe.disabled=!h.canBlock,ze.disabled=!h.canBlock,D!==(D=x(s).place.pose)&&(ze.value=(ze.__value=D)??"",Li(ze,D)),Ar($,x(s).place.visible),$.disabled=!h.canBlock,Ie.disabled=!h.canBlock,fe(Ce,x(l)===x(s).id?"Echt verwijderen?":"Acteur verwijderen")},[()=>x(s).height.toFixed(2),()=>x(s).place.position[0].toFixed(2),()=>x(s).place.position[2].toFixed(2),()=>x(s).place.facing.toFixed(0)]),ee("change",z,oe=>g(oe,ao(x(s).id,{name:oe.currentTarget.value}),x(s).name)),ee("change",re,oe=>g(oe,ao(x(s).id,{height:u(oe)}),x(s).height.toFixed(2))),ee("change",te,oe=>g(oe,ao(x(s).id,{shirtColor:oe.currentTarget.value}),x(s).shirtColor)),ee("change",Y,oe=>ao(x(s).id,{female:oe.currentTarget.checked})),ee("change",Ee,oe=>g(oe,Yi(x(s).id,{x:u(oe)}),x(s).place.position[0].toFixed(2))),ee("change",Be,oe=>g(oe,Yi(x(s).id,{z:u(oe)}),x(s).place.position[2].toFixed(2))),ee("click",He,()=>Yi(x(s).id,{facing:_(x(s).place.facing,-zn)})),ee("change",je,oe=>g(oe,Yi(x(s).id,{facing:u(oe)}),x(s).place.facing.toFixed(0))),ee("click",Fe,()=>Yi(x(s).id,{facing:_(x(s).place.facing,zn)})),ee("change",ze,oe=>Yi(x(s).id,{pose:oe.currentTarget.value})),ee("change",$,oe=>Yi(x(s).id,{visible:oe.currentTarget.checked})),ee("click",Ie,()=>x(l)===x(s).id?Ew(x(s).id):et(l,x(s).id,!0)),le(O,F)},q=O=>{var F=RE(),X=Pt(F),j=Q(X),z=R(Q(j)),ae=R(j,2),re=R(Q(ae));xt(re,21,()=>t,([me,Oe])=>me,(me,Oe)=>{var Ke=lt(()=>yr(x(Oe),2));let I=()=>x(Ke)[0],we=()=>x(Ke)[1];var K=rs(),ie=ve(K,!0),xe={};Ae(()=>{fe(ie,we()),xe!==(xe=I())&&(K.value=(K.__value=xe)??"")}),le(me,K)});var W;Dn(re);var te=R(ae,2),Me=R(Q(te)),Y=R(te,2),se=R(Q(Y)),_e=R(Y,2),ce=R(Q(_e)),ye=R(_e,2),Pe=R(Q(ye)),he=Q(Pe),Ee=R(he),Re=R(Ee),Be=R(ye,2),N=R(Q(Be)),st=R(Be,2);{var He=me=>{var Oe=bE(),Ke=R(Q(Oe));Ae(I=>{ct(Ke,I),Ke.disabled=!h.canScenery},[()=>x(a).depth.toFixed(2)]),ee("change",Ke,I=>g(I,zt(x(a).id,{depth:u(I)}),x(a).depth.toFixed(2))),le(me,Oe)};Ue(st,me=>{x(a).shape!=="curtain"&&me(He)})}var je=R(st,2),Fe=R(Q(je)),at=R(je,2);{var ze=me=>{var Oe=ME(),Ke=Pt(Oe),I=R(Q(Ke)),we=R(Ke,2),K=R(Q(we));Ae((ie,xe)=>{ct(I,ie),I.disabled=!h.canScenery,ct(K,xe),K.disabled=!h.canScenery},[()=>x(a).topThickness.toFixed(3),()=>x(a).legThickness.toFixed(3)]),ee("change",I,ie=>g(ie,zt(x(a).id,{topThickness:u(ie)}),x(a).topThickness.toFixed(3))),ee("change",K,ie=>g(ie,zt(x(a).id,{legThickness:u(ie)}),x(a).legThickness.toFixed(3))),le(me,Oe)};Ue(at,me=>{x(a).shape==="table"&&me(ze)})}var D=R(at,2);{var S=me=>{var Oe=SE(),Ke=Pt(Oe),I=R(Q(Ke)),we=R(Ke,2),K=Q(we),ie=R(we,2);{var xe=Se=>{var Ze=yE(),mt=R(Q(Ze));Ae(yt=>{ct(mt,yt),mt.disabled=!h.canScenery},[()=>x(a).startOpen.toFixed(0)]),ee("change",mt,yt=>g(yt,zt(x(a).id,{open:u(yt)}),x(a).startOpen.toFixed(0))),le(Se,Ze)};Ue(ie,Se=>{x(a).split&&Se(xe)})}Ae(Se=>{ct(I,Se),I.disabled=!h.canScenery,Ar(K,x(a).split),K.disabled=!h.canScenery},[()=>x(a).fullness.toFixed(0)]),ee("change",I,Se=>g(Se,zt(x(a).id,{fullness:u(Se)}),x(a).fullness.toFixed(0))),ee("change",K,Se=>zt(x(a).id,{split:Se.currentTarget.checked})),le(me,Oe)};Ue(D,me=>{x(a).shape==="curtain"&&me(S)})}var $=R(D,2),ue=R(Q($)),de=R($,2),ne=R(Q(de));xt(ne,21,()=>i,([me,Oe])=>me,(me,Oe)=>{var Ke=lt(()=>yr(x(Oe),2));let I=()=>x(Ke)[0],we=()=>x(Ke)[1];var K=rs(),ie=ve(K,!0),xe={};Ae(()=>{fe(ie,we()),xe!==(xe=I())&&(K.value=(K.__value=xe)??"")}),le(me,K)});var Ie;Dn(ne);var Ce=R(de,2);{var oe=me=>{var Oe=wE(),Ke=R(Q(Oe));Ae(I=>{ct(Ke,I),Ke.disabled=!h.canScenery},[()=>x(a).reflectance.toFixed(1)]),ee("change",Ke,I=>g(I,zt(x(a).id,{reflectance:u(I)}),x(a).reflectance.toFixed(1))),le(me,Oe)};Ue(Ce,me=>{x(a).material==="molton"&&me(oe)})}var Ve=R(X,2);{var ge=me=>{var Oe=TE(),Ke=Pt(Oe),I=Q(Ke),we=R(I),K=ve(we,!0),ie=R(Ke,2),xe=R(Q(ie)),Se=Q(xe);Se.value=Se.__value="";var Ze=R(Se);Ze.value=Ze.__value="in";var mt=R(Ze);mt.value=mt.__value="out";var yt;Dn(xe);var be=R(ie,2);{var St=bt=>{var kn=EE(),yi=Q(kn),mn=R(Q(yi)),Vs=R(yi,2),Or=R(Q(Vs));Ae((ci,zr,Ra,Br)=>{Je(yi,"title",`Leeg = het doek volgt de cues ervoor (nu ${ci??""} % open)`),Je(mn,"placeholder",`volgt (${zr??""})`),ct(mn,Ra),mn.disabled=!h.canScenery,ct(Or,Br),Or.disabled=!h.canScenery||x(a).ownOpen===void 0||x(a).ownOpen===null},[()=>x(a).open.toFixed(0),()=>x(a).open.toFixed(0),()=>x(a).ownOpen===void 0||x(a).ownOpen===null?"":x(a).ownOpen.toFixed(0),()=>x(a).ownTime?.toFixed(1)??""]),ee("change",mn,ci=>g(ci,qh(x(a).id,v(ci),x(a).ownTime??null),x(a).ownOpen?.toFixed(0)??"")),ee("change",Or,ci=>g(ci,qh(x(a).id,x(a).ownOpen??x(a).open,v(ci)),x(a).ownTime?.toFixed(1)??"")),le(bt,kn)};Ue(be,bt=>{x(a).shape==="curtain"&&x(a).split&&bt(St)})}Ae(()=>{fe(I,`In ${x(o)??""} `),fe(K,x(a).visible?"op het toneel":"weg"),xe.disabled=!h.canScenery,yt!==(yt=x(a).own===void 0||x(a).own===null?"":x(a).own?"in":"out")&&(xe.value=xe.__value=yt,Li(xe,yt))}),ee("change",xe,bt=>Rw(x(a).id,bt.currentTarget.value===""?null:bt.currentTarget.value==="in")),le(me,Oe)},Le=me=>{var Oe=AE();le(me,Oe)};Ue(Ve,me=>{h.step>=0?me(ge):me(Le,-1)})}var Ye=R(Ve,2),$e=Q(Ye),ke=ve($e,!0);Ae((me,Oe,Ke,I,we,K)=>{ct(z,x(a).name),z.disabled=!h.canScenery,re.disabled=!h.canScenery,W!==(W=x(a).shape)&&(re.value=(re.__value=W)??"",Li(re,W)),ct(Me,me),Me.disabled=!h.canScenery,ct(se,Oe),se.disabled=!h.canScenery,ct(ce,Ke),ce.disabled=!h.canScenery,Je(he,"title",`${zn}° tegen de klok in`),he.disabled=!h.canScenery,Je(Ee,"step",zn),ct(Ee,I),Ee.disabled=!h.canScenery,Je(Re,"title",`${zn}° met de klok mee`),Re.disabled=!h.canScenery,ct(N,we),N.disabled=!h.canScenery,ct(Fe,K),Fe.disabled=!h.canScenery,ct(ue,x(a).color),ue.disabled=!h.canScenery,ne.disabled=!h.canScenery,Ie!==(Ie=x(a).material)&&(ne.value=(ne.__value=Ie)??"",Li(ne,Ie)),$e.disabled=!h.canScenery,fe(ke,x(l)===x(a).id?"Echt verwijderen?":"Decorstuk verwijderen")},[()=>x(a).position[0].toFixed(2),()=>x(a).position[2].toFixed(2),()=>x(a).position[1].toFixed(2),()=>x(a).rotation.toFixed(0),()=>x(a).width.toFixed(2),()=>x(a).height.toFixed(2)]),ee("change",z,me=>g(me,zt(x(a).id,{name:me.currentTarget.value}),x(a).name)),ee("change",re,me=>g(me,zt(x(a).id,{shape:me.currentTarget.value}),x(a).shape)),ee("change",Me,me=>g(me,zt(x(a).id,{x:u(me)}),x(a).position[0].toFixed(2))),ee("change",se,me=>g(me,zt(x(a).id,{z:u(me)}),x(a).position[2].toFixed(2))),ee("change",ce,me=>g(me,zt(x(a).id,{y:u(me)}),x(a).position[1].toFixed(2))),ee("click",he,()=>zt(x(a).id,{rotation:_(x(a).rotation,zn)})),ee("change",Ee,me=>g(me,zt(x(a).id,{rotation:u(me)}),x(a).rotation.toFixed(0))),ee("click",Re,()=>zt(x(a).id,{rotation:_(x(a).rotation,-zn)})),ee("change",N,me=>g(me,zt(x(a).id,{width:u(me)}),x(a).width.toFixed(2))),ee("change",Fe,me=>g(me,zt(x(a).id,{height:u(me)}),x(a).height.toFixed(2))),ee("change",ue,me=>g(me,zt(x(a).id,{color:me.currentTarget.value}),x(a).color)),ee("change",ne,me=>g(me,zt(x(a).id,{material:me.currentTarget.value}),x(a).material)),ee("click",$e,()=>x(l)===x(a).id?Aw(x(a).id):et(l,x(a).id,!0)),le(O,F)},B=O=>{var F=CE();le(O,F)};Ue(b,O=>{x(s)?O(L):x(a)?O(q,1):O(B,-1)})}Ae(()=>{k!==(k=x(d))&&(f.value=(f.__value=k)??"",Li(f,k)),C.disabled=!h.canBlock,A.disabled=!h.canScenery,M.disabled=!h.canScenery}),ee("change",f,O=>p(O.currentTarget.value)),ee("click",C,()=>ww("")),ms(A,()=>x(c),O=>et(c,O)),ee("click",M,()=>Tw(x(c))),le(n,m),Kt()}pn(["change","click"]);const LE=[["Wit","#ffffff"],["Warm wit","#ffd9a8"],["Amber","#ff9a1f"],["Rood","#ff0000"],["Magenta","#ff00c8"],["Lavendel","#b48cff"],["Blauw","#1a40ff"],["Cyaan","#00e5ff"],["Groen","#00ff40"]];function Hs(){return!h.mover||h.step<0||!P.core||!Di()?null:h.movers.length>0?h.movers:[h.mover.head]}function Jh(n){const e=Hs();e&&P.core.setMoverColour(h.step,e,n)&&Vt()}function UE(n){const e=Hs();e&&P.core.setMoverZoom(h.step,e,n)&&Vt()}function Qh(n,e){Hs()&&P.core.setMoverAngles(h.step,h.mover.head,n,e)&&Vt()}function Jl(n){const e=Hs();e&&P.core.trackMover(h.step,e,n)&&Vt()}function IE(){!h.aiming&&!Hs()||(h.aiming=!h.aiming,h.focusing=!1,h.message=h.aiming?"Klik op het toneel (vloer, acteur of decor) om de lamp daarop te richten (Esc: stoppen).":"")}function NE(n,e){if(!h.aiming)return!1;const t=P.renderer?.aimPoint(n,e),i=Hs();return!t||!i||(h.aiming=!1,P.core.aimMovers(h.step,i,t)&&(Vt(),h.message=`${i.length>1?`${i.length} koppen gericht`:"Gericht"} op x ${t[0].toFixed(2)} m, y ${t[1].toFixed(2)} m, z ${t[2].toFixed(2)} m.`)),!0}function Aa(){return!h.mechanics||!P.core||!Yw()?null:h.group.length>1?[...h.group]:[h.mechanics.index]}function ef(n,e){const t=Aa();t&&(P.core.setMechanic(t,n,e)?Vt():h.message=`${e} kan niet voor ${n} (buiten bereik, of de lamp heeft dat niet).`)}function kE(n){const e=Aa();e&&(P.core.setDiffusion(e,n.split(" ")[0]??"")?Vt():h.message=`${n} is geen Lee- of Rosco-code (bv. L220, R119).`)}function FE(){const n=Aa();n&&P.core.setFocusPoint(n,null)&&Vt()}function OE(){!h.focusing&&!Aa()||(h.focusing=!h.focusing,h.aiming=!1,h.message=h.focusing?"Klik op het toneel (vloer, acteur of decor) om de lamp daarop te focussen (Esc: stoppen).":"")}function zE(n,e){if(!h.focusing)return!1;const t=P.renderer?.aimPoint(n,e),i=Aa();return!t||!i||(h.focusing=!1,P.core.setFocusPoint(i,t)?(Vt(),h.message=`${i.length>1?`${i.length} lampen gefocust`:"Gefocust"} op x ${t[0].toFixed(2)} m, y ${t[1].toFixed(2)} m, z ${t[2].toFixed(2)} m.`):h.message="Dat punt ligt buiten bereik."),!0}const BE={profile:"profiel",fresnel:"fresnel",pc:"PC",flood:"flood",par:"PAR",moving:"bewegende kop",ledbar:"ledbalk",ledbeam:"ledbeam"};function HE(n){return BE[n]??n}function VE(n){const e=n.name.trim();return e===""||n.model!==""&&new RegExp(`^\\d+\\s+${n.model.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}$`).test(e)}function gu(n){const e=VE(n)?String(n.head||n.id):n.name.trim(),t=n.modelName||n.model,i=HE(n.kind);return[e,t].filter(r=>r).join(" · ")+(i?` (${i})`:"")}function tf(n,e){const t=e.toLowerCase().split(/\s+/).filter(r=>r),i=`${gu(n)} ${n.name} ${n.model} ${n.kind}`.toLowerCase();return t.every(r=>i.includes(r))}var GE=pe("<dt>Persoonlijkheid</dt><dd> </dd>",1),WE=pe("<dt>Montage</dt><dd> </dd>",1),XE=pe('<dt>Messen</dt><dd id="lamp-shutters"> </dd>',1),jE=pe('<dt>Flappen</dt><dd id="lamp-barndoors"> </dd>',1),$E=pe('<dt>Iris</dt><dd id="lamp-iris"> </dd>',1),qE=pe("<dt>Gobo</dt><dd> </dd>",1),YE=pe('<dt>Frost</dt><dd id="lamp-diffusion"> </dd>',1),KE=pe("<dt>PAR-lamp</dt><dd> </dd>",1),ZE=pe('<dl class="details" aria-label="Lampgegevens"><dt>Kop</dt><dd id="lamp-head"> </dd> <dt>Type</dt><dd id="lamp-type"> <span class="dim"> </span></dd> <!> <dt>DMX</dt><dd id="lamp-dmx"> </dd> <dt>Hangt</dt><dd id="lamp-position"> </dd> <!> <dt>Focus</dt><dd id="lamp-focus"> </dd> <dt>Bundel</dt><dd id="lamp-beam"> </dd> <dt>Kleur</dt><dd id="lamp-colour"><span class="swatch"></span> </dd> <!> <!> <!> <!> <!> <!> <dt>Stand</dt><dd id="lamp-level"> </dd></dl>');function JE(n,e){Yt(e,!0);const t={profile:"profiel",fresnel:"fresnel",pc:"PC",flood:"flood",par:"PAR",moving:"bewegende kop",led:"LED"},i=(he,Ee=2,Re=0)=>he.toLocaleString("nl-BE",{minimumFractionDigits:Re,maximumFractionDigits:Ee}),r=he=>he.map(Ee=>i(Math.abs(Ee)<.005?0:Ee,2,2)).join(" / ");function s(he,Ee){const Re=["boven","rechts","onder","links"],Be=[];for(let st=0;st<4;st++){const He=Ee?he[st*2]:he[st],je=Ee?he[st*2+1]:0;He>0&&Be.push(`${Re[st]} ${i(He)}${je?` (${i(je,1)}°)`:""}`)}const N=he[Ee?8:4];return Be.length&&N&&Be.push(`gedraaid ${i(N,1)}°`),Be.join("; ")}const a={point:"focuspunt",rig:"richting in de rig",default:"richting in de rig (geen lampbestand)",cue:"per cue (bewegende kop)"},o=lt(()=>e.lamp.shutters?s(e.lamp.shutters,!0)||"open":e.lamp.kind==="profile"?"open":""),l=lt(()=>e.lamp.barndoors?s(e.lamp.barndoors,!1)||"open":"");var c=ZE(),u=R(Q(c)),d=ve(u,!0),p=R(u,3),g=Q(p),v=R(g),_=ve(v),m=R(p,2);{var f=he=>{var Ee=GE(),Re=R(Pt(Ee)),Be=ve(Re);Ae(()=>fe(Be,`${e.details.type??""}${e.details.mode?`, ${e.details.mode}`:""}`)),le(he,Ee)};Ue(m,he=>{e.details.type&&he(f)})}var E=R(m,3),w=ve(E),y=R(E,3),k=ve(y),U=R(y,2);{var C=he=>{var Ee=WE(),Re=R(Pt(Ee)),Be=ve(Re,!0);Ae(N=>fe(Be,N),[()=>[e.details.mounting,e.details.turned?"180° gedraaid":""].filter(Boolean).join(", ")]),le(he,Ee)};Ue(U,he=>{(e.details.mounting||e.details.turned)&&he(C)})}var A=R(U,3),M=ve(A),b=R(A,3),L=ve(b),q=R(b,3),B=Q(q);let O;var F=R(B,1,!0),X=R(q,2);{var j=he=>{var Ee=XE(),Re=R(Pt(Ee)),Be=ve(Re,!0);Ae(()=>fe(Be,x(o))),le(he,Ee)};Ue(X,he=>{x(o)&&he(j)})}var z=R(X,2);{var ae=he=>{var Ee=jE(),Re=R(Pt(Ee)),Be=ve(Re,!0);Ae(()=>fe(Be,x(l))),le(he,Ee)};Ue(z,he=>{x(l)&&he(ae)})}var re=R(z,2);{var W=he=>{var Ee=$E(),Re=R(Pt(Ee)),Be=ve(Re);Ae(N=>fe(Be,`${N??""} % open`),[()=>Math.round(e.lamp.iris*100)]),le(he,Ee)};Ue(re,he=>{e.lamp.iris<1&&he(W)})}var te=R(re,2);{var Me=he=>{var Ee=qE(),Re=R(Pt(Ee)),Be=ve(Re);Ae(N=>fe(Be,`${e.details.gobo??""}${N??""}`),[()=>e.details.goboRotation?`, ${i(e.details.goboRotation,1)}°`:""]),le(he,Ee)};Ue(te,he=>{e.details.gobo&&he(Me)})}var Y=R(te,2);{var se=he=>{var Ee=YE(),Re=R(Pt(Ee)),Be=ve(Re,!0);Ae(()=>fe(Be,e.details.diffusion)),le(he,Ee)};Ue(Y,he=>{e.details.diffusion&&he(se)})}var _e=R(Y,2);{var ce=he=>{var Ee=KE(),Re=R(Pt(Ee)),Be=ve(Re,!0);Ae(()=>fe(Be,e.details.parLamp)),le(he,Ee)};Ue(_e,he=>{e.details.parLamp&&he(ce)})}var ye=R(_e,3),Pe=ve(ye);Ae((he,Ee,Re,Be,N)=>{fe(d,e.lamp.head||"-"),fe(g,`${(e.details.modelName||e.lamp.model||"-")??""} `),fe(_,`(${t[e.lamp.kind]??e.lamp.kind??""})`),fe(w,`${e.details.universe?`${e.details.universe}/${e.details.channel}`:"niet gepatcht"}${e.details.channels>1?` (${e.details.channels} kanalen)`:""}`),fe(k,`${he??""} m${e.details.support?`, ${e.details.support}`:""}`),fe(M,`${Ee??""}${e.details.moving?"":` (${a[e.details.focusFrom]})`}`),fe(L,`${Re??""}°, rand ${Be??""}`),O=fp(B,"",O,{background:e.lamp.color}),fe(F,e.details.gel||"open wit"),fe(Pe,`${N??""} %`)},[()=>r(e.lamp.position),()=>e.details.moving?a.cue:`${r(e.lamp.focus)} m`,()=>i(e.lamp.fieldAngle,1),()=>i(e.lamp.softness),()=>i(e.details.level,1)]),le(n,c),Kt()}var QE=pe('<label class="slider svelte-ltzqd4"><span class="name svelte-ltzqd4"> </span> <input type="range" class="svelte-ltzqd4"/> <input type="number" class="num svelte-ltzqd4"/> </label>'),nf=pe("<!> <!>",1),eT=pe('<fieldset class="svelte-ltzqd4"><legend>Messen</legend> <!> <!></fieldset>'),tT=pe('<fieldset class="svelte-ltzqd4"><legend>Flappen</legend> <!> <!></fieldset>'),nT=pe('<fieldset class="svelte-ltzqd4"><legend>Bundel</legend> <!> <!> <!> <!></fieldset>'),iT=pe("<option></option>"),rT=pe('<div id="mechanics" class="mechanics svelte-ltzqd4"><p class="hint"> </p> <!> <!> <!> <fieldset class="svelte-ltzqd4"><legend>Frost en focus</legend> <label class="slider svelte-ltzqd4"><span class="name svelte-ltzqd4">Frost</span> <input id="mech-frost" list="mech-frosts" aria-label="Frost (Lee / Rosco)" placeholder="geen (bv. L220)" title="Diffusiefilter in het kleurraam, Lee- of Rosco-code; leeg = geen. Alleen Kloarte (op het plan), niet naar MagicQ"/></label> <datalist id="mech-frosts"></datalist> <p class="row svelte-ltzqd4">Focuspunt: <span id="mech-focus-point"> </span></p> <div class="row svelte-ltzqd4"><button id="mech-focus" title="Klik daarna op het toneel (vloer, acteur of decor) om de lamp daarop te focussen">Focus op punt</button> <button id="mech-focus-clear" title="Geen focuspunt: de lamp wijst zoals hij in de rig hangt">Rig-richting</button></div></fieldset></div>');function sT(n,e){Yt(e,!0);const t=(b,L=vr,q=vr,B=vr,O=vr,F=vr,X=vr,j)=>{let z=yu(()=>_m(j?.(),""));var ae=QE(),re=Q(ae),W=ve(re,!0),te=R(re,2),Me=R(te,2),Y=R(Me,1,!0);Ae((se,_e)=>{fe(W,q()),Je(te,"id",se),Je(te,"aria-label",q()),Je(te,"min",O()),Je(te,"max",F()),Je(te,"step",X()),ct(te,B()),te.disabled=!h.canMechanics,Je(Me,"aria-label",`${q()} (getal)`),Je(Me,"min",O()),Je(Me,"max",F()),Je(Me,"step",X()),ct(Me,_e),Me.disabled=!h.canMechanics,fe(Y,x(z))},[()=>`mech-${L().replaceAll(".","-")}`,()=>r(B())]),ee("change",te,se=>ef(L(),Number(se.currentTarget.value))),ee("change",Me,se=>ef(L(),Number(se.currentTarget.value))),le(b,ae)},i=[["top","Boven"],["right","Rechts"],["bottom","Onder"],["left","Links"]],r=(b,L=2)=>Math.round(b*10**L)/10**L,s=lt(()=>e.mechanics.focusPoint?e.mechanics.focusPoint.map(b=>b.toFixed(2)).join(" / ")+" m":"rig-richting");var a=rT(),o=Q(a),l=ve(o),c=R(o,2);{var u=b=>{var L=eT(),q=R(Q(L),2);xt(q,19,()=>i,([O,F])=>O,(O,F,X)=>{var j=lt(()=>yr(x(F),2));let z=()=>x(j)[0],ae=()=>x(j)[1];var re=nf(),W=Pt(re);{let Me=lt(()=>`Mes ${ae().toLowerCase()}`);t(W,()=>`shutters.${z()}.depth`,()=>x(Me),()=>e.mechanics.shutters[x(X)*2],()=>0,()=>2,()=>.01)}var te=R(W,2);{let Me=lt(()=>`Hoek ${ae().toLowerCase()}`);t(te,()=>`shutters.${z()}.angle`,()=>x(Me),()=>e.mechanics.shutters[x(X)*2+1],()=>-45,()=>45,()=>.5,()=>"°")}le(O,re)});var B=R(q,2);t(B,()=>"shutters.rotation",()=>"Draaiing messen",()=>e.mechanics.shutters[8],()=>-45,()=>45,()=>.5,()=>"°"),le(b,L)};Ue(c,b=>{e.mechanics.hasShutters&&b(u)})}var d=R(c,2);{var p=b=>{var L=tT(),q=R(Q(L),2);xt(q,19,()=>i,([O,F])=>O,(O,F,X)=>{var j=lt(()=>yr(x(F),2));let z=()=>x(j)[0],ae=()=>x(j)[1];{let re=lt(()=>`Flap ${ae().toLowerCase()}`);t(O,()=>`barndoors.${z()}`,()=>x(re),()=>e.mechanics.barndoors[x(X)],()=>0,()=>1,()=>.01)}});var B=R(q,2);t(B,()=>"barndoors.rotation",()=>"Draaiing flappen",()=>e.mechanics.barndoors[4],()=>-90,()=>90,()=>.5,()=>"°"),le(b,L)};Ue(d,b=>{e.mechanics.hasBarndoors&&b(p)})}var g=R(d,2);{var v=b=>{var L=nT(),q=R(Q(L),2);{var B=re=>{t(re,()=>"iris",()=>"Iris (1 = open)",()=>e.mechanics.iris,()=>0,()=>1,()=>.01)};Ue(q,re=>{e.mechanics.hasIris&&re(B)})}var O=R(q,2);{var F=re=>{t(re,()=>"softness",()=>"Rand (0 = scherp)",()=>e.mechanics.softness,()=>0,()=>.3,()=>.001)};Ue(O,re=>{e.mechanics.hasFocus&&re(F)})}var X=R(O,2);{var j=re=>{t(re,()=>"fieldAngle",()=>"Bundelhoek",()=>e.mechanics.fieldAngle,()=>e.mechanics.zoomMin,()=>e.mechanics.zoomMax,()=>1,()=>"°")};Ue(X,re=>{e.mechanics.hasZoom&&re(j)})}var z=R(X,2);{var ae=re=>{var W=nf(),te=Pt(W);t(te,()=>"gobo.rotation",()=>"Gobo draaiing",()=>e.mechanics.goboRotation,()=>-180,()=>180,()=>1,()=>"°");var Me=R(te,2);t(Me,()=>"gobo.size",()=>"Gobo grootte",()=>e.mechanics.goboSize,()=>.2,()=>2,()=>.01),le(re,W)};Ue(z,re=>{e.mechanics.hasGobo&&re(ae)})}le(b,L)};Ue(g,b=>{(e.mechanics.hasIris||e.mechanics.hasFocus||e.mechanics.hasZoom||e.mechanics.hasGobo)&&b(v)})}var _=R(g,2),m=R(Q(_),2),f=R(Q(m),2),E=R(m,2);xt(E,20,()=>e.mechanics.diffusions,b=>b,(b,L)=>{var q=iT(),B={};Ae(()=>{B!==(B=L)&&(q.value=(q.__value=B)??"")}),le(b,q)});var w=R(E,2),y=R(Q(w)),k=ve(y,!0),U=R(w,2),C=Q(U);let A;var M=R(C,2);Ae(()=>{fe(l,`Mechaniek van de lamp: voor de hele voorstelling (niet per cue)${h.group.length>1?`, voor de ${h.group.length} lampen die het hebben`:""}.`),ct(f,e.mechanics.diffusion),f.disabled=!h.canMechanics,fe(k,x(s)),Je(C,"aria-pressed",h.focusing),C.disabled=!h.canMechanics,A=Nn(C,1,"svelte-ltzqd4",null,A,{active:h.focusing}),M.disabled=!e.mechanics.focusPoint||!h.canMechanics}),ee("change",f,b=>kE(b.currentTarget.value.trim())),ee("click",C,function(...b){OE?.apply(this,b)}),ee("click",M,function(...b){FE?.apply(this,b)}),le(n,a),Kt()}pn(["change","click"]);var aT=pe('<p class="hint" id="mover-group"> </p>'),oT=pe('<button class="swatch svelte-1a7lhw2"></button>'),lT=pe('<fieldset class="svelte-1a7lhw2"><legend> </legend> <div class="row svelte-1a7lhw2"><input id="mover-colour" type="color" aria-label="Kleur van de bewegende kop"/> <!></div> <button id="mover-track-colour" title="Haal de kleur uit deze cue: ze volgt de cues ervoor">Laten volgen</button></fieldset>'),cT=pe('<div class="row svelte-1a7lhw2"><label>Pan <input id="mover-pan" type="number" step="0.5" class="svelte-1a7lhw2"/>°</label> <label>Tilt <input id="mover-tilt" type="number" step="0.5" class="svelte-1a7lhw2"/>°</label></div>'),uT=pe('<fieldset class="svelte-1a7lhw2"><legend> </legend> <button id="mover-aim" title="Klik daarna op het toneel (vloer, acteur of decor) om de lamp daarop te richten">Richt op punt</button> <!> <button id="mover-track-position" title="Haal pan en tilt uit deze cue: ze volgen de cues ervoor">Laten volgen</button></fieldset>'),dT=pe('<fieldset class="svelte-1a7lhw2"><legend> </legend> <div class="row svelte-1a7lhw2"><input id="mover-zoom" type="range" aria-label="Zoom (bundelhoek)" step="0.1"/> <span> </span></div> <button id="mover-track-zoom" title="Haal de zoom uit deze cue: hij volgt de cues ervoor">Laten volgen</button></fieldset>'),hT=pe('<div id="mover" class="mover svelte-1a7lhw2"><!> <!> <!> <!></div>');function fT(n,e){Yt(e,!0);const t=p=>Math.round(p*10)/10;var i=hT(),r=Q(i);{var s=p=>{var g=aT(),v=ve(g);Ae(()=>fe(v,`${h.movers.length??""} bewegende koppen: kleur, richten en zoom gelden voor allemaal.`)),le(p,g)};Ue(r,p=>{h.movers.length>1&&p(s)})}var a=R(r,2);{var o=p=>{var g=lT(),v=Q(g),_=ve(v),m=R(v,2),f=Q(m),E=R(f,2);xt(E,17,()=>LE,([y,k])=>k,(y,k)=>{var U=lt(()=>yr(x(k),2));let C=()=>x(U)[0],A=()=>x(U)[1];var M=oT();let b;Ae(()=>{Je(M,"title",C()),Je(M,"aria-label",`Kleur ${C()}`),M.disabled=!h.canEdit,b=fp(M,"",b,{background:A()})}),ee("click",M,()=>Jh(A())),le(y,M)});var w=R(m,2);Ae(()=>{fe(_,`Kleur ${e.mover.ownColour?"":"(volgt)"}`),ct(f,e.mover.colour),f.disabled=!h.canEdit,w.disabled=!e.mover.ownColour||!h.canEdit}),ee("change",f,y=>Jh(y.currentTarget.value)),ee("click",w,()=>Jl("colour")),le(p,g)};Ue(a,p=>{e.mover.hasColour&&p(o)})}var l=R(a,2);{var c=p=>{var g=uT(),v=Q(g),_=ve(v),m=R(v,2);let f;var E=R(m,2);{var w=k=>{var U=cT(),C=Q(U),A=R(Q(C)),M=R(C,2),b=R(Q(M));Ae((L,q)=>{Je(A,"min",e.mover.panMin),Je(A,"max",e.mover.panMax),ct(A,L),A.disabled=!h.canEdit,Je(b,"min",e.mover.tiltMin),Je(b,"max",e.mover.tiltMax),ct(b,q),b.disabled=!h.canEdit},[()=>t(e.mover.pan),()=>t(e.mover.tilt)]),ee("change",A,L=>Qh(Number(L.currentTarget.value),e.mover.tilt)),ee("change",b,L=>Qh(e.mover.pan,Number(L.currentTarget.value))),le(k,U)};Ue(E,k=>{h.movers.length<=1&&k(w)})}var y=R(E,2);Ae(()=>{fe(_,`Positie ${e.mover.ownAim?"":"(volgt)"}`),Je(m,"aria-pressed",h.aiming),m.disabled=!h.canEdit,f=Nn(m,1,"svelte-1a7lhw2",null,f,{active:h.aiming}),y.disabled=!e.mover.ownAim||!h.canEdit}),ee("click",m,function(...k){IE?.apply(this,k)}),ee("click",y,()=>Jl("position")),le(p,g)};Ue(l,p=>{e.mover.hasAim&&p(c)})}var u=R(l,2);{var d=p=>{var g=dT(),v=Q(g),_=ve(v),m=R(v,2),f=Q(m),E=R(f,2),w=ve(E),y=R(m,2);Ae((k,U,C)=>{fe(_,`Zoom ${e.mover.ownZoom?"":"(volgt)"}`),Je(f,"min",k),Je(f,"max",U),ct(f,e.mover.zoom),f.disabled=!h.canEdit,fe(w,`${C??""}°`),y.disabled=!e.mover.ownZoom||!h.canEdit},[()=>t(e.mover.zoomMin),()=>t(e.mover.zoomMax),()=>t(e.mover.zoom)]),ee("change",f,k=>UE(Number(k.currentTarget.value))),ee("click",y,()=>Jl("zoom")),le(p,g)};Ue(u,p=>{e.mover.hasZoom&&p(d)})}le(n,i),Kt()}pn(["change","click"]);var pT=pe("<option> </option>"),mT=pe('<p class="what" id="group-hint"> </p>'),gT=pe('<p class="what"> </p>'),vT=pe('<p class="hint">Ga naar een cue om de stand van deze lamp te zetten.</p>'),_T=pe('<label class="level"> <input id="level" type="range" min="0" max="100"/> <span> </span></label> <button id="track" title="Haal de stand uit deze cue: hij volgt de cues ervoor">Laten volgen</button> <!>',1),xT=pe("<!> <!> <!>",1),bT=pe('<section id="inspector"><h3 id="selection-title"> </h3> <input type="search" class="lamp-search" aria-label="Lamp zoeken" placeholder="Zoeken: nummer, type of naam" title="Toont alleen de lampen die passen; Enter kiest de enige die past"/> <select aria-label="Lamp kiezen" multiple="" size="6" title="Ctrl / Cmd-klik: lamp erbij of eraf; Shift-klik: een reeks; Esc: niets gekozen"><option> </option><!></select> <!> <!></section>');function MT(n,e){Yt(e,!0);const t=lt(()=>h.selected===null?void 0:h.lamps[h.selected]);let i=gt("");const r=lt(()=>h.lamps.map((C,A)=>({i:A,label:gu(C),fits:tf(C,x(i))})).filter(C=>C.fits||h.group.includes(C.i)||C.i===h.selected)),s=lt(()=>h.group.length>1);let a=gt(void 0);Ir(()=>{const C=new Set(h.group);if(x(r),!!x(a))for(const A of x(a).options)A.selected=A.value!==""&&C.has(Number(A.value))});let o=null;function l(C){const A=C.target.closest("option");o=A&&A.value!==""?Number(A.value):null}function c(C){const A=[...C.selectedOptions].map(q=>q.value);if(A.includes("")||A.length===0){P.select(null);return}const M=A.map(Number),b=M.filter(q=>!h.group.includes(q)),L=o!==null&&M.includes(o)?o:b.at(-1)??h.selected;o=null,P.selectGroup(M,L)}function u(C){if(C.key!=="Enter")return;const A=x(r).filter(M=>M.i!==h.selected||tf(h.lamps[M.i],x(i)));A.length===1&&P.select(A[0].i)}var d=bT(),p=Q(d),g=ve(p,!0),v=R(p,2),_=R(v,2),m=Q(_),f=ve(m,!0);m.value=m.__value="";var E=R(m);xt(E,17,()=>x(r),C=>C.i,(C,A)=>{var M=pT(),b=ve(M,!0),L={};Ae(()=>{fe(b,x(A).label),L!==(L=x(A).i)&&(M.value=(M.__value=L)??"")}),le(C,M)}),pa(_,C=>et(a,C),()=>x(a));var w=R(_,2);{var y=C=>{var A=mT(),M=ve(A);Ae(b=>fe(M,`Stand${h.movers.length>0?", kleur, richten en zoom":""} gelden voor alle ${h.group.length??""} lampen. Details hieronder: ${b??""}.`),[()=>x(t)?gu(x(t)):""]),le(C,A)};Ue(w,C=>{x(s)&&C(y)})}var k=R(w,2);{var U=C=>{var A=xT(),M=Pt(A);{var b=j=>{JE(j,{get lamp(){return x(t)},get details(){return h.details}})},L=j=>{var z=gT(),ae=ve(z);Ae(re=>fe(ae,`${x(t).kind??""}, ${x(t).model??""}, ${re??""}°`),[()=>x(t).fieldAngle.toFixed(0)]),le(j,z)};Ue(M,j=>{h.details?j(b):j(L,-1)})}var q=R(M,2);{var B=j=>{var z=vT();le(j,z)},O=j=>{var z=_T(),ae=Pt(z),re=Q(ae),W=R(re),te=R(W,2),Me=ve(te,!0),Y=R(ae,2),se=R(Y,2);{var _e=ce=>{fT(ce,{get mover(){return h.mover}})};Ue(se,ce=>{h.mover&&ce(_e)})}Ae(()=>{fe(re,`Stand in cue ${h.cues[h.step]?.number??""}${x(s)?` (${h.group.length} lampen)`:""} `),ct(W,h.ownLevel??0),W.disabled=!h.canEdit,fe(Me,x(s)&&h.groupMixed?"gemengd":h.ownLevel===null?"volgt":`${h.ownLevel} %`),Y.disabled=(x(s)?!h.groupOwn:h.ownLevel===null)||!h.canEdit}),ee("change",W,ce=>P.setLevel(Number(ce.currentTarget.value))),ee("click",Y,()=>P.setLevel(null)),le(j,z)};Ue(q,j=>{h.step<0?j(B):j(O,-1)})}var F=R(q,2);{var X=j=>{sT(j,{get mechanics(){return h.mechanics}})};Ue(F,j=>{h.mechanics&&j(X)})}le(C,A)};Ue(k,C=>{x(t)&&C(U)})}Ae(C=>{fe(g,x(s)?`${h.group.length} lampen`:"Lamp"),fe(f,C)},[()=>x(i).trim()?`(${x(r).length} van ${h.lamps.length} lampen passen)`:"(klik een lamp op het toneel)"]),ee("keydown",v,u),As(v,()=>x(i),C=>et(i,C)),ee("mousedown",_,l),ee("change",_,C=>c(C.currentTarget)),le(n,d),Kt()}pn(["keydown","mousedown","change","click"]);var yT=pe('<p class="note">Deze versie controleert nog geen licenties (er zit nog geen publieke sleutel in): alles is toegestaan.</p>'),ST=pe('<dl><dt>Toestand</dt><dd id="licence-state"> </dd> <dt>Naam</dt><dd id="licence-name"> </dd> <dt>E-mail</dt><dd> </dd> <dt>Rollen</dt><dd> </dd> <dt>Rechten</dt><dd id="licence-claims"> </dd> <dt>Uitgegeven</dt><dd> </dd> <dt>Vervalt</dt><dd> </dd> <dt>Nummer</dt><dd> </dd> <dt>Bewerken</dt><dd id="licence-edit"> </dd></dl>'),wT=pe('<p id="licence-answer"> </p>'),ET=pe('<div class="backdrop" role="presentation"><div id="licence-dialog" class="dialog" role="dialog" aria-label="Licentie"><h2>Licentie</h2> <!> <!> <label for="licence-token">Licentiecode plakken</label> <textarea id="licence-token" rows="4" placeholder="eyJ..."></textarea> <!> <div class="buttons"><button id="licence-use">Licentie gebruiken</button> <button id="licence-forget">Licentie verwijderen</button> <button id="licence-close">Sluiten</button></div></div></div>');function TT(n,e){Yt(e,!0);let t=gt(""),i=gt("");const r=w=>w?new Date(w).toLocaleString():"-";function s(){const w=P.useLicence(x(t));et(i,w?hu(w):"",!0),w&&w.state!=="Invalid"&&et(t,"")}var a=ET(),o=Q(a),l=R(Q(o),2);{var c=w=>{var y=yT();le(w,y)};Ue(l,w=>{h.licenceInfo&&!h.licenceInfo.checkActive&&w(c)})}var u=R(l,2);{var d=w=>{var y=ST(),k=R(Q(y)),U=ve(k,!0),C=R(k,3),A=ve(C,!0),M=R(C,3),b=ve(M,!0),L=R(M,3),q=ve(L,!0),B=R(L,3),O=ve(B,!0),F=R(B,3),X=ve(F,!0),j=R(F,3),z=ve(j,!0),ae=R(j,3),re=ve(ae,!0),W=R(ae,3),te=ve(W,!0);Ae((Me,Y,se,_e,ce)=>{fe(U,Me),fe(A,h.licenceInfo.name??"-"),fe(b,h.licenceInfo.email??"-"),fe(q,Y),fe(O,se),fe(X,_e),fe(z,ce),fe(re,h.licenceInfo.id??"-"),fe(te,h.canEdit?"toegestaan":"niet toegestaan (alleen bekijken)")},[()=>hu(h.licenceInfo),()=>h.licenceInfo.roles.join(", ")||"-",()=>h.licenceInfo.claims.join(", ")||"-",()=>r(h.licenceInfo.issuedAt),()=>r(h.licenceInfo.expiresAt)]),le(w,y)};Ue(u,w=>{h.licenceInfo&&w(d)})}var p=R(u,4),g=R(p,2);{var v=w=>{var y=wT(),k=ve(y,!0);Ae(()=>fe(k,x(i))),le(w,y)};Ue(g,w=>{x(i)&&w(v)})}var _=R(g,2),m=Q(_),f=R(m,2),E=R(f,2);Ae(w=>{m.disabled=w,f.disabled=!h.licenceInfo||h.licenceInfo.state==="None"},[()=>!x(t).trim()]),ee("click",a,w=>w.target===w.currentTarget&&(h.dialog="")),As(p,()=>x(t),w=>et(t,w)),ee("click",m,s),ee("click",f,()=>P.forgetLicence()),ee("click",E,()=>h.dialog=""),le(n,a),Kt()}pn(["click"]);var rf=pe("<option> </option>"),AT=pe('<label title="Wordt bij de notitie bewaard en in deze browser onthouden">Jouw naam <input id="note-author" placeholder="bv. regie, Janne"/></label>'),RT=pe('<div class="backdrop" role="presentation"><div id="note-dialog" class="dialog" role="dialog" tabindex="-1"><h2> </h2> <p class="dim"> </p> <textarea id="note-text" rows="5" placeholder="Wat moet er gebeuren? De eerste regel is de titel."></textarea> <div class="fields"><label>Categorie <select id="note-category"></select></label> <label>Ernst <select id="note-severity"></select></label> <!></div> <div class="buttons"><button id="note-cancel">Annuleren</button> <button id="note-save" title="Notitie bewaren (Ctrl+Enter)">Bewaren</button></div></div></div>');function CT(n,e){Yt(e,!0);const t=h.notes.find(F=>F.id===h.editNote),i=h.selected===null?void 0:h.lamps[h.selected];let r=gt(un(t?.text??""));function s(){const F=rw(h.view,i!==void 0);return h.noteAreas.includes(ys(F))?F:du.find(X=>h.noteAreas.includes(ys(X.value)))?.value??F}let a=gt(un(t?.category??s())),o=gt(un(t?.severity??"info")),l=gt(un(P.noteAuthor())),c;const u=t?Ju(t):[h.step>=0?`cue ${h.cues[h.step]?.number}`:"voor de eerste cue",i?`lamp ${i.name}`:"",h.view==="seat"&&h.seats[h.seat]?`stoel ${h.seats[h.seat]}`:Zu(h.view)].filter(Boolean).join(", ");Jo(()=>c.focus()),_v(()=>h.editNote="");function d(){h.dialog=t?"notes":""}function p(){(t?P.editNote(t.id,x(r),x(a),x(o)):P.addNote(x(r),x(a),x(o),x(l)))&&d()}function g(F){F.key==="Enter"&&(F.ctrlKey||F.metaKey)&&(F.preventDefault(),p())}var v=RT(),_=Q(v),m=Q(_),f=ve(m,!0),E=R(m,2),w=ve(E),y=R(E,2);pa(y,F=>c=F,()=>c);var k=R(y,2),U=Q(k),C=R(Q(U));xt(C,21,()=>du,F=>F.value,(F,X)=>{var j=rf(),z=ve(j,!0),ae={};Ae(re=>{j.disabled=re,fe(z,x(X).label),ae!==(ae=x(X).value)&&(j.value=(j.__value=ae)??"")},[()=>!h.canReview&&!h.noteAreas.includes(ys(x(X).value))&&x(X).value!==t?.category]),le(F,j)}),Dn(C);var A=R(U,2),M=R(Q(A));xt(M,21,()=>em,F=>F.value,(F,X)=>{var j=rf(),z=ve(j,!0),ae={};Ae(()=>{fe(z,x(X).label),ae!==(ae=x(X).value)&&(j.value=(j.__value=ae)??"")}),le(F,j)}),Dn(M);var b=R(A,2);{var L=F=>{var X=AT(),j=R(Q(X));As(j,()=>x(l),z=>et(l,z)),le(F,X)};Ue(b,F=>{t||F(L)})}var q=R(k,2),B=Q(q),O=R(B,2);Ae(F=>{Je(_,"aria-label",t?"Notitie bewerken":"Nieuwe notitie"),fe(f,t?"Notitie bewerken":"Nieuwe notitie"),fe(w,`Bij ${u??""}. "Ga naar" in de notities brengt je hier terug.`),O.disabled=F},[()=>!x(r).trim()]),ee("click",v,F=>F.target===F.currentTarget&&d()),ee("keydown",_,g),As(y,()=>x(r),F=>et(r,F)),ms(C,()=>x(a),F=>et(a,F)),ms(M,()=>x(o),F=>et(o,F)),ee("click",B,d),ee("click",O,p),le(n,v),Kt()}pn(["click","keydown"]);var sf=pe("<option> </option>"),PT=pe('<span class="tag sev"> </span>'),DT=pe('<div class="text"> </div>'),LT=pe('<div class="changed">Deze cue is veranderd sinds de notitie.</div>'),UT=pe('<div class="changed">De cue van deze notitie bestaat niet meer.</div>'),IT=pe('<li><div class="head"><strong> </strong> <span class="tag"> </span> <!></div> <!> <div class="meta"> </div> <!> <!> <div class="actions"><button class="goto" title="Naar de cue, het standpunt en de lamp van deze notitie">Ga naar</button> <button class="toggle"> </button> <button class="edit" title="Tekst, categorie en ernst van deze notitie veranderen">Bewerken</button> <button> </button></div></li>'),NT=pe('<li class="dim empty"> </li>'),kT=pe('<p class="dim">Het klembord is niet beschikbaar: kopieer de prompt hieronder zelf.</p> <textarea id="notes-prompt" rows="6" readonly=""></textarea>',1),FT=pe('<div class="backdrop" role="presentation"><div id="notes-dialog" class="dialog" role="dialog" aria-label="Notities"><h2>Notities <span class="dim"> </span></h2> <div class="filters"><input id="notes-search" type="search" placeholder="Zoeken in tekst, cue, lamp, auteur"/> <select id="notes-category" title="Categorie"><option>Alle categorieën</option><!></select> <select id="notes-status" title="Status"><option>Open</option><option>Afgehandeld</option><option>Alle</option></select> <select id="notes-author" title="Auteur"><option>Alle auteurs</option><!></select></div> <ul class="notelist"></ul> <!> <div class="buttons"><button id="notes-prompt-copy" title="Een prompt voor Claude om deze (gefilterde) notities te verwerken">Kopieer als prompt</button> <button id="notes-csv" title="Deze (gefilterde) notities als CSV downloaden">CSV</button> <button id="notes-close">Sluiten</button></div></div></div>');function OT(n,e){Yt(e,!0);let t=un({search:"",category:"",status:"open",author:""}),i=gt(""),r=gt("");const s=lt(()=>aw(h.notes,t)),a=lt(()=>[...new Set(h.notes.map(W=>W.category))]),o=lt(()=>[...new Set(h.notes.map(W=>W.author??"").filter(Boolean))].sort()),l=lt(()=>h.project.split(":")[0]);function c(){const W=[t.category?`categorie ${Lr(t.category)}`:"alle categorieën",t.status==="open"?"alleen open":t.status==="done"?"alleen afgehandeld":"open en afgehandeld"];return t.author&&W.push(`van ${t.author}`),t.search.trim()&&W.push(`zoekterm "${t.search.trim()}"`),W.join(", ")}async function u(){const W=lw(x(l),x(s),c());try{await navigator.clipboard.writeText(W),et(r,""),h.message=`Prompt met ${x(s).length} notities gekopieerd: plak hem in Claude (met de Kloarte-MCP-server).`}catch{et(r,W,!0)}}function d(){uu(new Blob([uw(x(s))],{type:"text/csv;charset=utf-8"}),`${x(l)} notities.csv`),h.message=`${x(l)} notities.csv: ${x(s).length} notities.`}function p(W){if(x(i)!==W){et(i,W,!0),setTimeout(()=>x(i)===W&&et(i,""),4e3);return}et(i,""),P.deleteNote(W)}var g=FT(),v=Q(g),_=Q(v),m=R(Q(_)),f=ve(m),E=R(_,2),w=Q(E),y=R(w,2),k=Q(y);k.value=k.__value="";var U=R(k);xt(U,16,()=>x(a),W=>W,(W,te)=>{var Me=sf(),Y=ve(Me,!0),se={};Ae(_e=>{fe(Y,_e),se!==(se=te)&&(Me.value=(Me.__value=se)??"")},[()=>Lr(te)]),le(W,Me)}),Dn(y);var C=R(y,2),A=Q(C);A.value=A.__value="open";var M=R(A);M.value=M.__value="done";var b=R(M);b.value=b.__value="",Dn(C);var L=R(C,2),q=Q(L);q.value=q.__value="";var B=R(q);xt(B,16,()=>x(o),W=>W,(W,te)=>{var Me=sf(),Y=ve(Me,!0),se={};Ae(()=>{fe(Y,te),se!==(se=te)&&(Me.value=(Me.__value=se)??"")}),le(W,Me)}),Dn(L);var O=R(E,2);xt(O,21,()=>x(s),W=>W.id,(W,te)=>{const Me=lt(()=>x(te).text.startsWith(x(te).title)?x(te).text.slice(x(te).title.length).trim():x(te).text);var Y=IT();let se;var _e=Q(Y),ce=Q(_e),ye=ve(ce,!0),Pe=R(ce,2),he=ve(Pe,!0),Ee=R(Pe,2);{var Re=oe=>{var Ve=PT(),ge=ve(Ve,!0);Ae(Le=>fe(ge,Le),[()=>Ku(x(te).severity)]),le(oe,Ve)};Ue(Ee,oe=>{x(te).severity!=="info"&&oe(Re)})}var Be=R(_e,2);{var N=oe=>{var Ve=DT(),ge=ve(Ve,!0);Ae(()=>fe(ge,x(Me))),le(oe,Ve)};Ue(Be,oe=>{x(Me)&&oe(N)})}var st=R(Be,2),He=ve(st),je=R(st,2);{var Fe=oe=>{var Ve=LT();le(oe,Ve)};Ue(je,oe=>{x(te).changed&&oe(Fe)})}var at=R(je,2);{var ze=oe=>{var Ve=UT();le(oe,Ve)};Ue(at,oe=>{x(te).cueGone&&oe(ze)})}var D=R(at,2),S=Q(D),$=R(S,2),ue=ve($,!0),de=R($,2),ne=R(de,2);let Ie;var Ce=ve(ne,!0);Ae((oe,Ve,ge)=>{se=Nn(Y,1,"noteitem",null,se,{done:x(te).done,urgent:x(te).severity==="high"}),Je(Y,"data-id",x(te).id),fe(ye,x(te).title),fe(he,oe),fe(He,`${Ve??""}${x(te).author?` · ${x(te).author}`:""}${ge??""}`),$.disabled=!h.canReview,fe(ue,x(te).done?"Heropenen":"Afgehandeld"),Ie=Nn(ne,1,"remove",null,Ie,{confirm:x(i)===x(te).id}),fe(Ce,x(i)===x(te).id?"Echt verwijderen?":"Verwijderen")},[()=>Lr(x(te).category),()=>Ju(x(te)),()=>x(te).occurredAt?` · ${tm(x(te).occurredAt)}`:""]),ee("click",S,()=>P.goToNote(x(te))),ee("click",$,()=>P.setNoteDone(x(te).id,!x(te).done)),ee("click",de,()=>P.startEditNote(x(te).id)),ee("click",ne,()=>p(x(te).id)),le(W,Y)},W=>{var te=NT(),Me=ve(te,!0);Ae(()=>fe(Me,h.notes.length?"Geen notities met deze filter.":'Nog geen notities: druk N of "Notitie" om er een te maken.')),le(W,te)});var F=R(O,2);{var X=W=>{var te=kT(),Me=R(Pt(te),2);Ae(()=>ct(Me,x(r))),fo("focus",Me,Y=>Y.currentTarget.select()),le(W,te)};Ue(F,W=>{x(r)&&W(X)})}var j=R(F,2),z=Q(j),ae=R(z,2),re=R(ae,2);Ae(()=>{fe(f,`(${x(s).length??""} van ${h.notes.length??""})`),z.disabled=x(s).length===0,ae.disabled=x(s).length===0}),ee("click",g,W=>W.target===W.currentTarget&&(h.dialog="")),As(w,()=>t.search,W=>t.search=W),ms(y,()=>t.category,W=>t.category=W),ms(C,()=>t.status,W=>t.status=W),ms(L,()=>t.author,W=>t.author=W),ee("click",z,u),ee("click",ae,d),ee("click",re,()=>h.dialog=""),le(n,g),Kt()}pn(["click"]);var Js=Zo(()=>h),zT=pe('<div class="row"><span> <small> </small></span> <button>CSV</button> <button>Afdrukken</button></div>'),BT=pe('<div class="backdrop" role="presentation"><div id="paperwork-dialog" class="dialog" role="dialog" aria-label="Papierwerk"><h2>Papierwerk</h2> <p class="dim"> </p> <!> <div class="buttons"><button id="paperwork-close">Sluiten</button></div></div></div>');function HT(n,e){Yt(e,!1);const t=[{kind:"hookup",title:"Hookup",about:"Per kop: naam, type, DMX-adres (universe / kanaal), gel, positie."},{kind:"focus",title:"Focuskaart",about:"Per lamp: focuspunt, bundel, iris, messen, flappen, gobo, frost (geen bewegende koppen)."},{kind:"cues",title:"Cuelijst",about:"Per cue: tekst, tijden, standen, paletten, rook, decor en acteurs."}];Ko();var i=BT(),r=Q(i),s=R(Q(r),2),a=ve(s),o=R(s,2);xt(o,1,()=>t,u=>u.kind,(u,d)=>{var p=zT(),g=Q(p),v=Q(g),_=R(v),m=ve(_,!0),f=R(g,2),E=R(f,2);Ae(()=>{fe(v,x(d).title),fe(m,x(d).about),Je(f,"id",`paperwork-${x(d).kind??""}`),Je(f,"title",`${x(d).title??""} als CSV downloaden`),Je(E,"id",`print-${x(d).kind??""}`),Je(E,"title",`${x(d).title??""} afdrukken`)}),ee("click",f,()=>P.downloadPaperwork(x(d).kind)),ee("click",E,()=>P.printPaperwork(x(d).kind)),le(u,p)});var l=R(o,2),c=ve(l);Ae(u=>fe(a,`Lijsten van ${u??""} als CSV (te openen in Excel of LibreOffice), dezelfde als kloarte-export.`),[()=>Js().project.split(":")[0]]),ee("click",i,u=>u.target===u.currentTarget&&Js(Js().dialog="")),ee("click",c,()=>Js(Js().dialog="")),le(n,i),Kt()}pn(["click"]);function cm(n){switch(n){case"visible":return 4116314;case"hidden":return 14696512;default:return 15769648}}function Ql(n){switch(n){case"visible":return"zichtbaar";case"partly":return"deels";case"gauze":return"door gaas";default:return"verborgen"}}function VT(n,e){const t=n?.seats.find(i=>i.seat===e);return t?t.actors.flatMap(i=>i.rays.map(r=>({from:t.eye,to:r.to,color:cm(r.status)}))):[]}function GT(n,e,t){const i=n?.seats.find(r=>r.seat===t)?.eye;return!i||!e?[]:e.points.flatMap(r=>{const s=r.seats.find(a=>a.seat===t);return s?[{from:i,to:r.point,color:cm(s.verdict)}]:[]})}var WT=pe("<span> </span>"),XT=pe('<span class="muted">geen acteurs op scène</span>'),jT=pe('<li><button class="link" title="Naar deze stoel"> </button> <span class="actors"></span></li>'),ec=pe("<li> </li>"),af=pe('<ul class="lines"></ul>'),$T=pe('<p class="muted">Iedereen is overal te zien.</p>'),qT=pe('<ul class="seats"></ul> <!>',1),YT=pe('<p class="muted">Deze cue beweegt niets.</p>'),of=pe('<p class="muted"> </p>'),KT=pe('<p class="muted"> </p> <ul class="lines"></ul>',1),ZT=pe('<div id="sightlines-during-result"><h3>Tijdens de overgang</h3> <!></div>'),JT=pe('<p class="muted">Geen lamp brandt in deze cue.</p>'),QT=pe('<div id="sightlines-focus-result"><h3>Focuspunten</h3> <!></div>'),eA=pe('<li><button class="link" title="Naar deze cue en stoel"> </button></li>'),tA=pe('<ul class="lines pass"></ul>'),nA=pe('<p id="sightlines-pass-result" class="muted"> </p> <!>',1),iA=pe(`<details><summary class="muted">Wat telt mee</summary> <p class="muted">Een geometrische zichtlijn vanaf ooghoogte, geen camerabeeld. Telt: decorstukken, voorkant podium, de afstopping van de rig
        (manteaux, fries, poten) en met de schakelaar de acteurs. Gaas is doorschijnend: of je erdoor kijkt, hangt van het licht af.</p></details>`),rA=pe('<section id="sightlines" aria-label="Zichtlijnen"><h2> <button id="sightlines-close" class="link" title="Zichtlijnen sluiten">✕</button></h2> <div class="options"><label title="Alleen de gekozen stoel, of elke stoel van de lijst (met de uiterste stoelen)"><input id="sightlines-all" type="checkbox"/> Alle stoelen</label> <label title="Acteurs verbergen wat achter hen staat (als blokken van hun lichaam)"><input id="sightlines-actors" type="checkbox"/> Acteurs verbergen elkaar</label> <label title="Ook momenten tijdens de beweging van de cue nakijken (acteurs die wandelen, decor dat op of af gaat, een gordijn dat opengaat); het ergste moment telt"><input id="sightlines-during" type="checkbox"/> Ook tijdens de overgang</label> <label title="Zijn de focuspunten van de lampen die in deze cue branden te zien (de vloer en een gezicht erboven)?"><input id="sightlines-focus" type="checkbox"/> Focuspunten</label> <button id="sightlines-pass" title="Elke cue nakijken vanaf dezelfde stoel(en)">Alle cues</button></div> <!> <!> <!> <!> <!></section>');function sA(n,e){Yt(e,!0);let t=gt(!1),i=gt(!1);const r=lt(()=>{const W=h.step,te=h.seat;return h.cues,h.seats,h.quality,P.core?.sightlines(W,x(t)?-1:te,x(i))??null});let s=gt(!1),a=gt(!1);const o=lt(()=>{if(!x(s))return null;const W=h.step,te=h.seat;return h.cues,h.quality,P.core?.sightlinesDuring(W,x(t)?-1:te,x(i))??null}),l=lt(()=>{if(!x(a))return null;const W=h.step,te=h.seat;return h.cues,h.quality,P.core?.sightlinesAtFocus(W,x(t)?-1:te)??null});let c=gt(null);Ir(()=>(P.renderer?.setSightRays([...VT(x(r),h.seat),...GT(x(r),x(l),h.seat)]),()=>P.renderer?.setSightRays([])));function u(W){W(),et(c,null)}function d(W){P.setView("seat",W)}function p(W,te){P.goTo(W),d(te)}var g=rA(),v=Q(g),_=Q(v),m=R(_),f=R(v,2),E=Q(f),w=Q(E),y=R(E,2),k=Q(y),U=R(y,2),C=Q(U),A=R(U,2),M=Q(A),b=R(A,2),L=R(f,2);{var q=W=>{var te=qT(),Me=Pt(te);xt(Me,21,()=>x(r).seats,ye=>ye.seat,(ye,Pe)=>{var he=jT();let Ee;var Re=Q(he),Be=ve(Re,!0),N=R(Re,2);xt(N,21,()=>x(Pe).actors,st=>st.id,(st,He)=>{var je=WT(),Fe=ve(je);Ae((at,ze,D)=>{Nn(je,1,`chip ${x(He).verdict??""}`),Je(je,"title",at),fe(Fe,`${x(He).name??""}: ${ze??""}${D??""}`)},[()=>x(He).blockedBy.length?`${Ql(x(He).verdict)}: ${x(He).blockedBy.join(", ")}`:Ql(x(He).verdict),()=>Ql(x(He).verdict),()=>x(He).blockedBy.length?` (${x(He).blockedBy.join(", ")})`:""]),le(st,je)},st=>{var He=XT();le(st,He)}),Ae(()=>{Ee=Nn(he,1,"seat",null,Ee,{current:x(Pe).seat===h.seat}),fe(Be,x(Pe).name)}),ee("click",Re,()=>d(x(Pe).seat)),le(ye,he)});var Y=R(Me,2);{var se=ye=>{var Pe=af();xt(Pe,21,()=>x(r).lines,Tr,(he,Ee)=>{var Re=ec(),Be=ve(Re,!0);Ae(()=>fe(Be,x(Ee))),le(he,Re)}),le(ye,Pe)},_e=ye=>{var Pe=$T();le(ye,Pe)},ce=lt(()=>x(r).seats.some(ye=>ye.actors.length>0));Ue(Y,ye=>{x(r).lines.length>0?ye(se):x(ce)&&ye(_e,1)})}le(W,te)};Ue(L,W=>{x(r)&&W(q)})}var B=R(L,2);{var O=W=>{var te=ZT(),Me=R(Q(te),2);{var Y=ce=>{var ye=YT();le(ce,ye)},se=ce=>{var ye=of(),Pe=ve(ye);Ae(()=>fe(Pe,`${x(o).moments??""} momenten nagekeken: iedereen is de hele overgang te zien.`)),le(ce,ye)},_e=ce=>{var ye=KT(),Pe=Pt(ye),he=ve(Pe),Ee=R(Pe,2);xt(Ee,21,()=>x(o).lines,Tr,(Re,Be)=>{var N=ec(),st=ve(N,!0);Ae(()=>fe(st,x(Be))),le(Re,N)}),Ae(Re=>fe(he,`${x(o).moments??""} momenten nagekeken; het ergste ${Re??""} s na de GO:`),[()=>x(o).time.toFixed(1)]),le(ce,ye)};Ue(Me,ce=>{x(o).moments===0?ce(Y):x(o).lines.length===0?ce(se,1):ce(_e,-1)})}le(W,te)};Ue(B,W=>{x(o)&&W(O)})}var F=R(B,2);{var X=W=>{var te=QT(),Me=R(Q(te),2);{var Y=ce=>{var ye=JT();le(ce,ye)},se=ce=>{var ye=of(),Pe=ve(ye);Ae(()=>fe(Pe,`Alle ${x(l).points.length??""} focuspunten zijn te zien.`)),le(ce,ye)},_e=ce=>{var ye=af();xt(ye,21,()=>x(l).lines,Tr,(Pe,he)=>{var Ee=ec(),Re=ve(Ee,!0);Ae(()=>fe(Re,x(he))),le(Pe,Ee)}),le(ce,ye)};Ue(Me,ce=>{x(l).points.length===0?ce(Y):x(l).lines.length===0?ce(se,1):ce(_e,-1)})}le(W,te)};Ue(F,W=>{x(l)&&W(X)})}var j=R(F,2);{var z=W=>{var te=nA(),Me=Pt(te),Y=ve(Me),se=R(Me,2);{var _e=ce=>{var ye=tA();xt(ye,21,()=>x(c).problems,Tr,(Pe,he)=>{var Ee=eA(),Re=Q(Ee),Be=ve(Re,!0);Ae(()=>fe(Be,x(he).line)),ee("click",Re,()=>p(x(he).step,x(he).seat)),le(Pe,Ee)}),le(ce,ye)};Ue(se,ce=>{x(c).problems.length>0&&ce(_e)})}Ae(()=>fe(Y,`${x(c).cuesChecked??""} cues nagekeken, ${x(c).cuesClear??""} zonder probleem${x(c).problems.length?":":"."}`)),le(W,te)};Ue(j,W=>{x(c)&&W(z)})}var ae=R(j,2);{var re=W=>{var te=iA();le(W,te)};Ue(ae,W=>{x(r)&&W(re)})}Ae(()=>{fe(_,`Zichtlijnen ${x(r)?x(r).cue?`na cue ${x(r).cue}`:"voor de eerste cue":""} `),Ar(w,x(t)),Ar(k,x(i)),Ar(C,x(s)),Ar(M,x(a))}),ee("click",m,()=>h.sightlines=!1),ee("change",w,W=>u(()=>et(t,W.currentTarget.checked,!0))),ee("change",k,W=>u(()=>et(i,W.currentTarget.checked,!0))),ee("change",C,W=>u(()=>et(s,W.currentTarget.checked,!0))),ee("change",M,W=>et(a,W.currentTarget.checked,!0)),ee("click",b,()=>et(c,P.core?.sightlinesOverCues(x(t)?-1:h.seat,x(i),x(s))??null,!0)),le(n,g),Kt()}pn(["click","change"]);var An=Zo(()=>h),aA=pe("<button> </button>"),lf=pe("<option> </option>"),oA=pe('<select id="seat" title="Welke stoel"></select>'),lA=pe('<div id="viewbar" role="toolbar" aria-label="Camerastandpunt"><!> <!> <button id="sightlines-toggle" title="Zichtlijnen: welke stoelen de acteurs niet (helemaal) zien, en waardoor; de zichtlijnen in beeld">Zichtlijnen</button> <label title="Laag: minder werk voor de grafische kaart (laptop). Hoog: scherpere bundels in de haze (presentatie).">Kwaliteit <select id="quality"></select></label></div> <!>',1);function cA(n,e){Yt(e,!1),Ko();var t=lA(),i=Pt(t),r=Q(i);xt(r,1,()=>$u,v=>v.kind,(v,_)=>{var m=aA();let f;var E=ve(m,!0);Ae(()=>{Je(m,"aria-pressed",An().view===x(_).kind),Je(m,"title",x(_).title),f=Nn(m,1,"",null,f,{active:An().view===x(_).kind}),fe(E,x(_).label)}),ee("click",m,()=>P.setView(x(_).kind)),le(v,m)});var s=R(r,2);{var a=v=>{var _=oA();xt(_,5,()=>An().seats,Tr,(f,E,w)=>{var y=lf(),k=ve(y,!0);y.value=y.__value=w,Ae(()=>fe(k,x(E))),le(f,y)});var m;Dn(_),Ae(()=>{m!==(m=An().seat)&&(_.value=(_.__value=m)??"",Li(_,m))}),ee("change",_,f=>P.setView("seat",Number(f.currentTarget.value))),le(v,_)};Ue(s,v=>{An().view==="seat"&&An().seats.length>0&&v(a)})}var o=R(s,2);let l;var c=R(o,2),u=R(Q(c));xt(u,5,()=>jp,v=>v.quality,(v,_)=>{var m=lf(),f=ve(m,!0),E={};Ae(()=>{fe(f,x(_).label),E!==(E=x(_).quality)&&(m.value=(m.__value=E)??"")}),le(v,m)});var d;Dn(u);var p=R(i,2);{var g=v=>{sA(v,{})};Ue(p,v=>{An().sightlines&&v(g)})}Ae(()=>{Je(o,"aria-pressed",An().sightlines),l=Nn(o,1,"",null,l,{active:An().sightlines}),d!==(d=An().quality)&&(u.value=(u.__value=d)??"",Li(u,d))}),ee("click",o,()=>An(An().sightlines=!An().sightlines)),ee("change",u,v=>{const _=v.currentTarget.value;au(_)&&P.setQuality(_)}),le(n,t),Kt()}pn(["click","change"]);var uA=pe('<div id="present-hint" role="note"> </div>'),dA=pe('<div id="present-stage" role="presentation"></div> <!>',1),hA=pe('<div class="menu-list" role="menu" aria-label="Project"><button id="open" role="menuitem" title="Een Kloarte-projectmap openen (YAML-bestanden)">Map openen</button> <button id="browser" role="menuitem" title="Projecten in deze browser bewaren en openen, als zip downloaden of openen">Projecten (browser, zip)</button> <button id="paperwork" role="menuitem" title="Hookup, focuskaart en cuelijst downloaden of afdrukken">Papierwerk</button> <button id="help" role="menuitem" title="De handleiding in een nieuw tabblad (F1)">Help</button></div>'),fA=pe('<div id="view-only" class="notice" role="status">Dit project is open in een ander tabblad: alleen bekijken. <button id="take-over" title="Dit project hier bewerken; het andere tabblad kan het dan alleen nog bekijken">Overnemen</button></div>'),pA=pe('<div id="new-version" class="notice" role="status">Er is een nieuwe versie van Kloarte. <button id="refresh-version" title="De pagina opnieuw laden met de nieuwe versie (je werk wordt eerst bewaard)">Vernieuwen</button> <button id="refresh-later" title="Later: de nieuwe versie komt bij het volgende bezoek">Later</button></div>'),mA=pe('<div id="context-lost" role="alert"><button class="link" title="De pagina opnieuw laden">Het 3D-beeld is weggevallen (te weinig geheugen?). Klik om opnieuw te laden of zet de kwaliteit op laag.</button> <button title="Kwaliteit laag kiezen en de pagina opnieuw laden">Kwaliteit laag</button></div>'),gA=pe('<span class="debug"> </span>'),vA=pe('<div id="app"><header><strong class="brand">Kloarte</strong> <span id="project"> </span> <div class="menu"><button id="project-menu" aria-haspopup="menu" title="Project openen, bewaren, papierwerk, help">Project ▾</button> <!></div> <button id="note" title="Een notitie bij deze cue, dit standpunt en de gekozen lamp (N)">Notitie</button> <button id="notes" title="Alle notities: zoeken, filteren, ernaar teruggaan, afhandelen, als prompt voor Claude"> </button> <span class="edit"><button id="undo" title="Ongedaan maken (Ctrl+Z)">Ongedaan</button> <button id="redo" title="Opnieuw (Ctrl+Y)">Opnieuw</button> <button id="save"> </button></span> <button id="present"> </button> <button id="licence"> </button> <!> <!></header> <main><div class="stagewrap"><!> <div id="stage" role="presentation"></div> <!></div> <aside><div class="controls"><button id="go" title="Volgende cue (spatie)">GO</button> <button id="back" title="Vorige cue">Terug</button> <label>Haze <input id="haze" type="range" min="0" max="100"/></label></div> <!> <!> <!></aside></main> <!> <!> <!> <!> <!> <!> <!> <footer id="status"> <!></footer></div>');function _A(n,e){Yt(e,!0);let t=gt(void 0),i=null;Jo(()=>{Jw(x(t))});let r=gt(!1),s=gt(un("getScreenDetails"in window?"Klik voor volledig scherm (of druk F11).":"Sleep dit venster naar het grote scherm en druk F11 (of klik hier)."));function a(A){et(r,!1),A()}function o(A){x(r)&&!(A.target instanceof Element&&A.target.closest(".menu"))&&et(r,!1)}function l(){et(s,""),document.fullscreenElement||document.documentElement.requestFullscreen?.().catch(()=>{})}const c=lt(()=>({valid:"Licentie",grace:"Licentie (respijt)",expired:"Licentie verlopen",invalid:"Licentie ongeldig",none:"Alleen bekijken",off:"Geen licentiecontrole"})[h.licenceState]??h.licence);let u=gt(un(new URLSearchParams(location.search).has("debug")));const d=lt(()=>{if(!h.project)return"";const A=h.step<0?"voor de eerste cue":`cue ${h.cues[h.step]?.number??h.step+1}${h.cues[h.step]?.text?` (${h.cues[h.step].text})`:""}`,M=h.edit.unsaved.length,b=M===0?"alles bewaard":`${M} ${M===1?"bestand":"bestanden"} niet bewaard`;return`${h.project.replace(/: \d+ lampen, \d+ cues$/,"")} · ${A} · ${b}`}),p=lt(()=>h.canEdit||h.canNote||h.canBlock||h.canScenery),g=lt(()=>h.edit.unsaved.length),v=lt(()=>h.autosave&&h.saveState!=="failed"?x(g)?"Bewaren…":"Bewaard":`Opslaan${x(g)?` (${x(g)})`:""}`),_=lt(()=>h.writable?(h.autosave?"Wordt na elke wijziging vanzelf in deze browser bewaard (Ctrl+S bewaart meteen)":`Gewijzigde bestanden bewaren in ${h.place} (Ctrl+S)`)+(x(g)?`. Niet bewaard: ${h.edit.unsaved.join(", ")}`:""):"Bewaar dit project in de browser of download het als zip (Ctrl+S)");function m(){window.open("./help.html","_blank","noopener")}function f(A){if(A.key==="Escape"&&(h.aiming||h.focusing)&&!h.dialog){h.aiming=!1,h.focusing=!1,h.message="";return}if(A.key==="Escape"&&(h.dialog||x(r))){h.dialog="",et(r,!1);return}if(A.key==="F1"){A.preventDefault(),m();return}if(A.key==="Escape"&&h.selected!==null&&!(A.target instanceof HTMLInputElement||A.target instanceof HTMLTextAreaElement)){P.select(null);return}const M=A.target instanceof HTMLInputElement||A.target instanceof HTMLTextAreaElement||A.target instanceof HTMLSelectElement,b=A.ctrlKey||A.metaKey;if(b&&A.key.toLowerCase()==="s")A.preventDefault(),P.save();else{if(M)return;!b&&!A.altKey&&/^(Digit|Numpad)[1-4]$/.test(A.code)&&!h.dialog?(A.preventDefault(),document.activeElement instanceof HTMLElement&&document.activeElement.closest("#viewbar")&&document.activeElement.blur(),P.setView($u[Number(A.code.slice(-1))-1].kind)):!b&&!A.altKey&&A.key.toLowerCase()==="n"&&!h.dialog?(A.preventDefault(),P.newNote()):A.code==="Space"?(A.preventDefault(),P.go()):b&&(A.key.toLowerCase()==="y"||A.shiftKey&&A.key.toLowerCase()==="z")?(A.preventDefault(),P.redo()):b&&A.key.toLowerCase()==="z"&&(A.preventDefault(),P.undo())}}function E(A){i={x:A.clientX,y:A.clientY,picked:!h.aiming&&!h.focusing&&Pw(A)}}function w(A){if(!Lw()&&i&&!i.picked&&Math.hypot(A.clientX-i.x,A.clientY-i.y)<4&&!NE(A.clientX,A.clientY)&&!zE(A.clientX,A.clientY)){const b=P.renderer?.pick(A.clientX,A.clientY)??null,L=A.ctrlKey||A.metaKey;if(L&&b===null){i=null;return}P.select(b,L),b===null&&Ta(null)}i=null}var y=Kg();fo("keydown",Ro,function(...A){(Is?void 0:f)?.apply(this,A)}),fo("pointerdown",Ro,o);var k=Pt(y);{var U=A=>{var M=dA(),b=Pt(M);pa(b,B=>et(t,B),()=>x(t));var L=R(b,2);{var q=B=>{var O=uA(),F=ve(O,!0);Ae(()=>fe(F,h.message||x(s))),le(B,O)};Ue(L,B=>{x(s)&&B(q)})}ee("click",b,l),le(A,M)},C=A=>{var M=vA(),b=Q(M),L=R(Q(b),2),q=ve(L,!0),B=R(L,2),O=Q(B),F=R(O,2);{var X=be=>{var St=hA(),bt=Q(St),kn=R(bt,2),yi=R(kn,2),mn=R(yi,2);ee("click",bt,()=>a(()=>P.openFolder())),ee("click",kn,()=>a(()=>{P.refreshStored(),h.saveAsk=!1,h.dialog="projects"})),ee("click",yi,()=>a(()=>h.dialog="paperwork")),ee("click",mn,()=>a(m)),le(be,St)};Ue(F,be=>{x(r)&&be(X)})}var j=R(B,2),z=R(j,2),ae=ve(z),re=R(z,2),W=Q(re),te=R(W,2),Me=R(te,2);let Y;var se=ve(Me,!0),_e=R(re,2);let ce;var ye=ve(_e,!0),Pe=R(_e,2),he=ve(Pe,!0),Ee=R(Pe,2);{var Re=be=>{var St=fA(),bt=R(Q(St));ee("click",bt,()=>void P.takeOver()),le(be,St)};Ue(Ee,be=>{h.viewOnly&&be(Re)})}var Be=R(Ee,2);{var N=be=>{var St=pA(),bt=R(Q(St)),kn=R(bt,2);ee("click",bt,()=>void P.refreshVersion()),ee("click",kn,()=>h.newVersion=!1),le(be,St)};Ue(Be,be=>{h.newVersion&&be(N)})}var st=R(b,2),He=Q(st),je=Q(He);cA(je,{});var Fe=R(je,2);pa(Fe,be=>et(t,be),()=>x(t));var at=R(Fe,2);{var ze=be=>{var St=mA(),bt=Q(St),kn=R(bt,2);ee("click",bt,()=>location.reload()),ee("click",kn,()=>(P.setQuality("low"),location.reload())),le(be,St)};Ue(at,be=>{h.contextLost&&be(ze)})}var D=R(He,2),S=Q(D),$=Q(S),ue=R($,2),de=R(ue,2),ne=R(Q(de)),Ie=R(S,2);oE(Ie,{});var Ce=R(Ie,2);MT(Ce,{});var oe=R(Ce,2);DE(oe,{});var Ve=R(st,2);{var ge=be=>{TT(be,{})};Ue(Ve,be=>{h.dialog==="licence"&&be(ge)})}var Le=R(Ve,2);{var Ye=be=>{pE(be,{})};Ue(Le,be=>{h.dialog==="projects"&&be(Ye)})}var $e=R(Le,2);{var ke=be=>{vE(be,{})};Ue($e,be=>{h.dialog==="conflict"&&be(ke)})}var me=R($e,2);{var Oe=be=>{HT(be,{})};Ue(me,be=>{h.dialog==="paperwork"&&be(Oe)})}var Ke=R(me,2);{var I=be=>{CT(be,{})};Ue(Ke,be=>{h.dialog==="note"&&be(I)})}var we=R(Ke,2);{var K=be=>{OT(be,{})};Ue(we,be=>{h.dialog==="notes"&&be(K)})}var ie=R(we,2);{var xe=be=>{nE(be,{})};Ue(ie,be=>{h.dialog==="screens"&&be(xe)})}var Se=R(ie,2),Ze=Q(Se),mt=R(Ze);{var yt=be=>{var St=gA(),bt=ve(St);Ae(()=>fe(bt,`· ${h.stats??""}`)),le(be,St)};Ue(mt,be=>{x(u)&&h.stats&&be(yt)})}Ae(be=>{Je(L,"title",h.project),fe(q,h.project),Je(O,"aria-expanded",x(r)),j.disabled=!h.canNote,fe(ae,`Notities${be??""}`),W.disabled=!h.edit.canUndo||!x(p),te.disabled=!h.edit.canRedo||!x(p),Je(Me,"title",x(_)),Me.disabled=!x(p)||h.writable&&x(g)===0,Y=Nn(Me,1,"",null,Y,{dirty:x(g)>0&&!(h.autosave&&h.saveState!=="failed")}),fe(se,x(v)),Je(_e,"aria-pressed",h.presenting),Je(_e,"title",h.presenting?"Het presentatievenster sluiten":"Alleen het podium in een tweede venster, voor een groot scherm of projector"),ce=Nn(_e,1,"",null,ce,{active:h.presenting}),fe(ye,h.presenting?"Stop presentatie":"Presenteren"),Nn(Pe,1,sv(h.licenceState)),Je(Pe,"title",`${h.licence} (licentie bekijken of plakken)`),fe(he,x(c)),ct(ne,h.haze),Je(Se,"title",`${h.stats} (dubbelklik: deze cijfers op de statusbalk aan / uit)`),fe(Ze,h.message||x(d)||"Kloarte laden...")},[()=>h.notes.some(be=>!be.done)?` (${h.notes.filter(be=>!be.done).length})`:""]),ee("click",O,()=>et(r,!x(r))),ee("click",j,()=>P.newNote()),ee("click",z,()=>h.dialog="notes"),ee("click",W,()=>P.undo()),ee("click",te,()=>P.redo()),ee("click",Me,()=>P.save()),ee("click",_e,()=>void P.present()),ee("click",Pe,()=>h.dialog="licence"),fo("pointerdown",Fe,E,!0),ee("pointermove",Fe,function(...be){Dw?.apply(this,be)}),ee("pointerup",Fe,w),ee("click",$,()=>P.go()),ee("click",ue,()=>P.back()),ee("input",ne,be=>P.setHaze(Number(be.currentTarget.value))),ee("dblclick",Se,()=>et(u,!x(u))),le(A,M)};Ue(k,A=>{Is?A(U):A(C,-1)})}le(n,y),Kt()}pn(["click","pointermove","pointerup","input","dblclick"]);const cf=new URLSearchParams(location.search);if("serviceWorker"in navigator&&!cf.has("nosw")){const n=Hw(navigator.serviceWorker,()=>h.newVersion=!cf.has("present"));navigator.serviceWorker.register("./sw.js").then(e=>{setInterval(()=>n(e),Bw),document.addEventListener("visibilitychange",()=>document.visibilityState==="visible"&&n(e))}).catch(e=>console.warn("No offline cache:",e))}Qg(_A,{target:document.getElementById("root")});
